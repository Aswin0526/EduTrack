from flask import Flask, request, jsonify, Response
from flask_mysqldb import MySQL
from flask_cors import CORS
import bcrypt
from datetime import datetime, timedelta
from dotenv import load_dotenv
import os
import logging
import matplotlib
import matplotlib.pyplot as plt
matplotlib.use('Agg') 
import base64
import io
import pandas as pd
from ydata_profiling import ProfileReport
import sweetviz as sv
import numpy as np
import plotly.graph_objects as go
import plotly.express as px

load_dotenv()

app = Flask(__name__)


CORS(app, origins=["http://localhost:3000","https://edu-track-delta.vercel.app/","https://edu-track-git-main-aswin0526s-projects.vercel.app","https://edu-track-cb924mf63-aswin0526s-projects.vercel.app"])

# print(os.getenv('DB_HOST'),os.getenv('DB_USER'),os.getenv('DB_PASSWORD'),os.getenv('DB_NAME'),os.getenv('DB_PORT'))

# Configure MySQL connection using environment variables
app.config['MYSQL_HOST'] = os.getenv('DB_HOST')
app.config['MYSQL_USER'] = os.getenv('DB_USER')
app.config['MYSQL_PASSWORD'] = os.getenv('DB_PASSWORD')
app.config['MYSQL_DB'] = os.getenv('DB_NAME')
app.config['MYSQL_PORT'] = int(os.getenv('DB_PORT'))

mysql = MySQL(app)


# Secret key for JWT
SECRET_KEY = os.getenv('SECRET_KEY')

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Check MySQL connection
try:
    with app.app_context():
        cursor = mysql.connection.cursor()
        cursor.execute("SELECT 1")  # Simple query to check connection
        cursor.close()
        print("MySQL connection established successfully.")
except Exception as e:
    print(f"Failed to connect to MySQL: {e}")
#login logic switched to node

# @app.route('/Plogin', methods=['POST'])
# def plogin():
#     data = request.json
#     username = data.get('username')
#     password = data.get('password')

#     if not username or not password:
#         return jsonify({"message": "Username and password are required"}), 400

#     try:
#         # Query to get user data
#         cursor = mysql.connection.cursor()
#         query = """
#             SELECT username, student_name, password, roll_no, class, section
#             FROM parentslogin
#             WHERE username = %s
#         """
#         cursor.execute(query, (username,))
#         user = cursor.fetchone()
#         cursor.close()

#         if not user:
#             logger.warning(f"Invalid login attempt for username: {username}")
#             return jsonify({"message": "Invalid credentials"}), 401

#         # Map the result to proper keys
#         user_data = {
#             "username": user[0],
#             "student_name": user[1],
#             "password": user[2],
#             "roll_no": user[3],
#             "class": user[4],
#             "section": user[5],
#         }

#         data = {
#             "username": user[0],
#             "student_name": user[1],
#             "roll_no": user[3],
#             "student_class": user[4],
#             "section": user[5],
#         }
#         print(data)

#         # Validate password
#         if not bcrypt.checkpw(password.encode('utf-8'), user_data["password"].encode('utf-8')):
#             logger.warning(f"Invalid password for username: {username}")
#             return jsonify({"message": "Invalid credentials"}), 401

#         logger.info(f"Successful login for username: {username}")
#         return jsonify({"message": "Login successful" , "userdata": data}), 200

#     except Exception as e:
#         logger.error(f"Server Error: {e}")
#         return jsonify({"message": "Server Error"}), 500

@app.route('/exams', methods=['POST'])
def exams():
    try:
        # Parse the JSON request
        data = request.json
        # print(f"Request data: {data}")

        # Extract class and section
        student_class = data.get('student_class')
        student_section = data.get('student_section')

        # Validate inputs
        if not student_class or not student_section:
            return jsonify({"message": "Class and Section are required"}), 400

        # Combine class and section
        class_section = (f"{student_class}{student_section}").lower()

        # Query to get all table names
        cursor = mysql.connection.cursor()
        cursor.execute("SHOW TABLES")
        tables = cursor.fetchall()
        cursor.close()
        # print(tables)

        matched_exams = []

        for (table,) in tables:
            table = table.lower()
            if(table.startswith('exam_') and table.endswith(class_section)):
                exam , exam_name , cs = table.split('_')
                matched_exams.append(exam_name)

        if not matched_exams:
            print("No matching tables found")
            return jsonify({"message": "No matching tables found"}), 404

        return jsonify(matched_exams), 200

    except Exception as e:
        # Log the error for debugging purposes
        print(f"Server Error: {e}")
        return jsonify({"message": "Server Error"}), 500


@app.route('/view-results', methods=['POST'])
def view_results():
    data = request.json

    class_section_roll = data['username'].split('_')  # Splits '12A_1' into ['12A', '1']
    student_class = class_section_roll[0][:-1].lower()  # Extract class (excluding the last character)
    section = data.get('section')        # Extract section (last character of class_section_roll[0])
    rollno = class_section_roll[1] 
    exam = data.get('exam')

    if not exam or not student_class or not section or not rollno:
        return jsonify({"message": "Exam, class, section, and roll_no are required"}), 400

    try:
        # Generate dynamic table name
        table_name = f"exam_{exam}_{student_class}{section}".lower()
        print(table_name)
        # print(f"Table Name: {table_name}, Roll No: {rollno}")

        # Get column names from the table schema
        cursor = mysql.connection.cursor()
        cursor.execute(f"DESCRIBE {table_name}")
        columns = [column[0] for column in cursor.fetchall()]
        cursor.close()

        # print(columns)

        # Fetch student details by roll number
        cursor = mysql.connection.cursor()
        query = f"SELECT * FROM {table_name} WHERE id = %s"
        cursor.execute(query, (rollno,))
        result1 = cursor.fetchone()
        cursor.close()

        # print(result1)

        # Calculate rank and total marks
        cursor = mysql.connection.cursor()
        query = f"""
        SELECT rollno, total_marks, total_rank
        FROM (
            SELECT rollno, SUM(obtainedMarks) AS total_marks,
                   RANK() OVER (ORDER BY SUM(obtainedMarks) DESC) AS total_rank
            FROM {table_name}
            GROUP BY rollno
        ) AS ranked_results
        WHERE rollno = %s;
        """
        cursor.execute(query, (rollno,))
        result2 = cursor.fetchone()
        cursor.close()

        # print(result2)

        # If no results found
        if not result1:
            return jsonify({"message": f"No results found for rollno {rollno} in {table_name}"}), 404

        # Map the result1 data with column names
        results_data = dict(zip(columns, result1))
        # print(results_data)

        # Add rank and total marks
        if result2:
            results_data["Rank"] = result2[2]


        logger.info(f"Results fetched successfully for table: {table_name}")
        print(results_data)

        return jsonify({"message": "Results fetched successfully", "results": results_data}), 200

    except Exception as e:
        logger.error(f"Error fetching results: {e}")
        return jsonify({"message": "Server Error"}), 500


@app.route('/getStudentData', methods=['POST'])
def get_student_data():
    data = request.json
    student_id = data.get('studentId')
    student_class = data.get('studentClass').lower()
    print(student_id, student_class)
    if not student_id or not student_class:
        return jsonify({"error": "Student ID and Student Class are required"}), 400

    try:
        cursor = mysql.connection.cursor()

        # Use formatted query string for table name
        query = f"SELECT rollno,name,fathername,mothername,mothermno,fathermno,email,username FROM {student_class}_students WHERE rollno = %s"
        cursor.execute(query, (student_id,))
        result = cursor.fetchone()
        cursor.close()

        if not result:
            return jsonify({"message": "No Results Found"}), 404

        return jsonify(result), 200

    except Exception as e:
        print("Error:", e)
        return jsonify({"error": "Server error"}), 500

def plot_to_base64():
    """Converts the current plot to a base64-encoded string."""
    img = io.BytesIO()
    plt.savefig(img, format='png', bbox_inches='tight')
    img.seek(0)
    base64_img = base64.b64encode(img.read()).decode('utf-8')
    plt.close()
    return base64_img

@app.route('/eda', methods=['POST'])
def eda():
    print("Visualization Route Called")
    try:
        # Fetch the Curr_test value from the request
        data = request.get_json()
        Curr_test = data.get('Curr_test')

        if not Curr_test:
            return jsonify({"error": "Curr_test is required"}), 400

        # Fetch the column names dynamically
        cursor = mysql.connection.cursor()
        cursor.execute(f"SHOW COLUMNS FROM {Curr_test}")
        columns = [row[0] for row in cursor.fetchall()]

        if len(columns) < 8:
            return jsonify({"error": "The table does not have enough columns"}), 400

        # Slice to get the subject columns (from 8th column onward)
        subject_columns = columns[8:]  # From the 8th column to the end

        # Initialize the graphs array
        graphs = []

        # 1. Number of Failures vs Subjects
        failures = []
        for subject in subject_columns:
            fail_query = f"SELECT COUNT(*) FROM {Curr_test} WHERE `{subject}` < PassMarks"
            cursor.execute(fail_query)
            fail_count = cursor.fetchone()[0]
            failures.append(fail_count)

        plt.figure(figsize=(20, 10))
        plt.bar(subject_columns, failures, color='salmon')
        plt.xlabel('Subjects', fontsize=20,fontweight='bold')
        plt.ylabel('Number of Failures', fontsize=20,fontweight='bold')
        plt.title('Number of Failures vs Subjects', fontsize=20,fontweight='bold')
        plt.xticks(fontweight='bold',fontsize=20)
        plt.yticks(fontsize=20,fontweight='bold')
        img1 = io.BytesIO()
        plt.savefig(img1, format='png')
        img1.seek(0)
        graphs.append(base64.b64encode(img1.read()).decode('utf-8'))
        plt.close()

        # 2. Average Marks per Subject
        subject_avg_query = f"SELECT {', '.join(subject_columns)} FROM {Curr_test}"
        df_subjects = pd.read_sql(subject_avg_query, mysql.connection)
        subject_avg = df_subjects.mean()

        plt.figure(figsize=(20, 10))
        subject_avg.plot(kind='bar', color=np.random.rand(len(subject_avg), 3))  # Random colors for each bar
        plt.xlabel('Subjects' ,fontsize=25,fontweight='bold')
        plt.ylabel('Average Marks' ,fontsize=25,fontweight='bold')
        plt.title('Average Marks per Subject' ,fontsize=25,fontweight='bold')
        plt.xticks(fontsize=25,fontweight='bold')
        plt.yticks(fontsize=25,fontweight='bold')
        img2 = io.BytesIO()
        plt.savefig(img2, format='png')
        img2.seek(0)
        graphs.append(base64.b64encode(img2.read()).decode('utf-8'))
        plt.close()

        # 3. Box Plot: Distribution of Marks per Subject
        plt.figure(figsize=(20, 10))
        df_subjects.boxplot()
        plt.title('Distribution of Marks per Subject',fontsize=24,fontweight='bold')
        plt.ylabel('Marks' ,fontsize=24,fontweight='bold')
        plt.xlabel('Subjects',fontsize=24,fontweight='bold')
        plt.xticks(fontsize=20,fontweight='bold')
        plt.yticks(fontsize=20,fontweight='bold')
        img3 = io.BytesIO()
        plt.savefig(img3, format='png')
        img3.seek(0)
        graphs.append(base64.b64encode(img3.read()).decode('utf-8'))
        plt.close()

        # 4. Heatmap of Marks Correlation
        corr = df_subjects.corr()
        plt.figure(figsize=(12, 8))
        plt.imshow(corr, cmap='coolwarm', interpolation='none')
        plt.colorbar()
        plt.xticks(range(len(corr.columns)), corr.columns,fontsize=20,fontweight='bold')
        plt.yticks(range(len(corr.columns)), corr.columns,fontsize=20,fontweight='bold')
        plt.title('Correlation Heatmap',fontsize=20,fontweight='bold')
        img4 = io.BytesIO()
        plt.savefig(img4, format='png')
        img4.seek(0)
        graphs.append(base64.b64encode(img4.read()).decode('utf-8'))
        plt.close()

        parts = Curr_test.split('_')
        print(parts)
        if len(parts) < 3:
            return jsonify({"error": "Invalid Curr_test format. Expected format: exam_<exam_name>_<class_section>"}), 400

        exam_name = parts[1]  # Middle part of the table name (e.g., "midterm1")
        class_section = parts[2]  # Last part (e.g., "12a")

        print(exam_name,class_section)

        # Find tables matching the current class section
        cursor = mysql.connection.cursor()
        like_pattern = f"exam_%_{class_section}"
        cursor.execute(f"SHOW TABLES LIKE '{like_pattern}'")
        matching_tables = [row[0] for row in cursor.fetchall()]
        print(matching_tables)

        if not matching_tables:
            return jsonify({"error": f"No tables found for class section '{class_section}'"}), 404

        # Prepare data for the line graph
        exam_names = []
        class_averages = []

        for table in matching_tables:
            # Extract exam_name dynamically from the table name
            table_parts = table.split('_')
            if len(table_parts) >= 3:
                current_exam_name = table_parts[1]
                exam_names.append(current_exam_name)

                # Calculate the class average
                cursor.execute(f"SELECT AVG(obtainedMarks) FROM {table}")
                class_average = cursor.fetchone()[0] or 0  # Handle NULL values
                class_averages.append(class_average)

        print(exam_names,class_averages)

        # Plot the line graph: Class Average Scores vs Exam Names
        plt.figure(figsize=(12, 8))
        plt.plot(exam_names, class_averages, marker='o', linestyle='-', color='blue', label='Class Average')
        plt.xlabel('Exam Names', fontsize=20 , fontweight='bold')
        plt.ylabel('Class Average Score', fontsize=20 , fontweight='bold' ) 
        plt.title(f'Class Average Scores for {class_section}', fontsize=20 , fontweight='bold')
        plt.xticks(fontsize=20 , fontweight='bold'  )
        plt.legend()

        # Save the graph to a buffer and encode it in Base64
        img5 = io.BytesIO()
        plt.savefig(img5, format='png')
        img5.seek(0)
        graphs.append(base64.b64encode(img5.read()).decode('utf-8'))
        plt.close()

        
        # Return the visualizations
        return jsonify({
            "graphs": graphs
        }), 200

    except Exception as e:
        print("Error:", e)
        return jsonify({"error": "Server error", "details": str(e)}), 500


@app.route('/getIndAnalytics', methods=['POST'])
def get_marks():
    data = request.json
    table_name = data.get('studentTest').lower()
    roll_no = data.get('studentRollNo')
    print(roll_no,table_name)

    try:
        cursor = mysql.connection.cursor()
        query = f"SELECT * FROM {table_name} WHERE rollno = %s"
        cursor.execute(query, (roll_no,))
        result = cursor.fetchone()
        
        print(result)

        if not result:
            return jsonify({'error': 'No data found for the given roll number'}), 404

        # Column names (excluding the first few fixed columns)
        column_query = f"SHOW COLUMNS FROM {table_name}"
        cursor.execute(column_query)
        columns = cursor.fetchall()

        # Extract subject names and marks (from 8th column onward)
        subject_names = [col[0] for col in columns[8:]]
        marks = list(result[8:])

        print(subject_names,marks)

        # Set global font properties for bold text
        plt.rc('font', size=14, weight='bold')  # Increase font size and set bold

        # 1. First Graph: Student's Marks vs Subjects
        plt.figure(figsize=(12, 8))  # Larger figure size
        plt.bar(subject_names, marks, color='blue')
        plt.xlabel('Subjects', fontsize=20, fontweight='bold')  # Bold x-axis label
        plt.ylabel('Marks', fontsize=20, fontweight='bold')  # Bold y-axis label
        plt.title('Marks vs Subjects', fontsize=25, fontweight='bold')  # Bold title
        plt.xticks(rotation=45, fontsize=20, fontweight='bold')  # Rotate x-ticks for clarity
        plt.tight_layout()

        img1 = io.BytesIO()
        plt.savefig(img1, format='png')
        img1.seek(0)
        base64_img1 = base64.b64encode(img1.read()).decode('utf-8')
        plt.close()

        # 2. Second Graph: Student vs Class Average
        class_avg_query = f"SELECT {', '.join([col[0] for col in columns[8:]])} FROM {table_name}"
        cursor.execute(class_avg_query)
        class_data = cursor.fetchall()
        class_averages = [sum(col) / len(class_data) for col in zip(*class_data)]

        plt.figure(figsize=(12, 8))
        bar_width = 0.35
        x = range(len(subject_names))
        plt.bar(x, marks, width=bar_width, color='blue', label='Student Marks')
        plt.bar([p + bar_width for p in x], class_averages, width=bar_width, color='orange', label='Class Average')
        plt.xlabel('Subjects', fontsize=20, fontweight='bold')
        plt.ylabel('Marks', fontsize=20, fontweight='bold')
        plt.title('Student vs Class Average', fontsize=25, fontweight='bold')
        plt.xticks([p + bar_width / 2 for p in x], subject_names, rotation=45, fontsize=25, fontweight='bold')
        plt.legend(fontsize=25)
        plt.tight_layout()

        img2 = io.BytesIO()
        plt.savefig(img2, format='png')
        img2.seek(0)
        base64_img2 = base64.b64encode(img2.read()).decode('utf-8')
        plt.close()

        # 3. Third Graph: Student Marks vs Highest Marks in Class
        highest_marks_query = f"SELECT {', '.join([col[0] for col in columns[8:]])} FROM {table_name}"
        cursor.execute(highest_marks_query)
        class_data = cursor.fetchall()
        highest_marks = [max(col) for col in zip(*class_data)]

        plt.figure(figsize=(12, 8))
        plt.bar(x, marks, width=bar_width, color='blue', label='Student Marks')
        plt.bar([p + bar_width for p in x], highest_marks, width=bar_width, color='red', label='Highest Marks in Class')
        plt.xlabel('Subjects', fontsize=20, fontweight='bold')
        plt.ylabel('Marks', fontsize=20, fontweight='bold')
        plt.title('Student Marks vs Highest Marks in Class', fontsize=25, fontweight='bold')
        plt.xticks([p + bar_width / 2 for p in x], subject_names, rotation=45, fontsize=20, fontweight='bold')
        plt.legend(fontsize=20)
        plt.tight_layout()

        img3 = io.BytesIO()
        plt.savefig(img3, format='png')
        img3.seek(0)
        base64_img3 = base64.b64encode(img3.read()).decode('utf-8')
        plt.close()

        # Return all three graphs as Base64 in the response
        return jsonify({
            'graphs': [base64_img1, base64_img2, base64_img3]
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if 'cursor' in locals():
            cursor.close()



@app.route('/getIndMarks', methods=['POST'])
def get_individual_marks():
    data = request.json
    table_name = data.get('studentTest')
    rollno = data.get('studentRollNo')

    try:
        # Get column names from the table schema
        cursor = mysql.connection.cursor()
        cursor.execute(f"DESCRIBE {table_name}")
        columns = [column[0] for column in cursor.fetchall()]
        cursor.close()

        print(columns)

        # Fetch student details by roll number
        cursor = mysql.connection.cursor()
        query = f"SELECT * FROM {table_name} WHERE rollno = %s"
        cursor.execute(query, (rollno,))
        result1 = cursor.fetchone()
        cursor.close()

        print(result1)

        # Calculate rank and total marks
        cursor = mysql.connection.cursor()
        query = f"""
        SELECT rollno, total_marks, total_rank
        FROM (
            SELECT rollno, SUM(obtainedMarks) AS total_marks,
                   RANK() OVER (ORDER BY SUM(obtainedMarks) DESC) AS total_rank
            FROM {table_name}
            GROUP BY rollno
        ) AS ranked_results
        WHERE rollno = %s;
        """
        cursor.execute(query, (rollno,))
        result2 = cursor.fetchone()
        cursor.close()

        print(result2)

        # If no results found
        if not result1:
            return jsonify({"message": f"No results found for rollno {rollno} in {table_name}"}), 404

        # Map the result1 data with column names
        results_data = dict(zip(columns, result1))
        print(results_data)

        # Add rank and total marks
        if result2:
            results_data["Rank"] = result2[2]


        logger.info(f"Results fetched successfully for table: {table_name}")
        print(results_data)

        return jsonify({"message": "Results fetched successfully", "results": results_data}), 200

    except Exception as e:
        logger.error(f"Error fetching results: {e}")
        return jsonify({"message": "Server Error"}), 500

            
if __name__ == '__main__':
    app.run(host = "0.0.0.0",debug=True, port=int(os.getenv('PORT', 4060)))
