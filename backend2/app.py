from flask import Flask, request, jsonify, Response
from flask_mysqldb import MySQL
from flask_cors import CORS
import bcrypt
from datetime import datetime, timedelta
from dotenv import load_dotenv
import os
import logging
import matplotlib.pyplot as plt
import io

load_dotenv()

app = Flask(__name__)

# Enable CORS and restrict to localhost:5000
CORS(app, origins=["http://localhost:3000"])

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
        print(f"Request data: {data}")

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
        print(tables)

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
    print(data)
    class_section_roll = data['username'].split('_')  # Splits '12A_1' into ['12A', '1']
    student_class = class_section_roll[0][:-1]  # Extract class (excluding the last character)
    section = data.get('section')        # Extract section (last character of class_section_roll[0])
    rollno = class_section_roll[1] 
    exam = data.get('exam')

    if not exam or not student_class or not section or not rollno:
        return jsonify({"message": "Exam, class, section, and roll_no are required"}), 400

    try:
        # Generate dynamic table name
        table_name = f"EXAM_{exam}_{student_class}{section}"
        print(f"Table Name: {table_name}, Roll No: {rollno}")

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


@app.route('/getStudentPerformance', methods=['POST'])
def get_student_performance():
    try:
        # Get data from the request
        data = request.get_json()
        rollno = data.get('rollno')
        curr_test = data.get('Curr_test')  # Table name

        # Validate inputs
        if not rollno or not curr_test:
            return jsonify({"error": "Roll number and Current Test are required"}), 400

        # Query the database
        cur = mysql.connection.cursor()
        query = f"SELECT * FROM `{curr_test}` WHERE rollno = %s"
        cur.execute(query, (rollno,))
        row = cur.fetchone()

        # Close the cursor
        cur.close()

        if not row:
            return jsonify({"error": "No data found for the given Roll Number"}), 404

        # Fetch subject data dynamically (starting from the 7th column)
        cur = mysql.connection.cursor()
        cur.execute(f"DESCRIBE `{curr_test}`")
        columns = cur.fetchall()
        subject_names = [col[0] for col in columns[6:]]
        scores = list(row[6:])  # Marks starting from the 7th column
        print(subject_names,scores)

        # Generate bar graph
        plt.bar(subject_names, scores)
        plt.xlabel('Subjects')
        plt.ylabel('Marks')
        plt.title(f'Performance of Roll No: {rollno} in {curr_test}')
        plt.tight_layout()

        # Save the graph to an in-memory buffer
        buffer = io.BytesIO()
        plt.savefig(buffer, format='png')
        buffer.seek(0)
        plt.close()

        # Return the graph as a response
        return Response(buffer, mimetype='image/png')

    except Exception as e:
        logger.error(f"Error occurred: {e}")
        return jsonify({"error": "An unexpected error occurred", "details": str(e)}), 500




if __name__ == '__main__':
    app.run(debug=True, port=int(os.getenv('PORT', 4060)))
