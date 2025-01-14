from flask import Flask, request, jsonify
from flask_mysqldb import MySQL
from flask_cors import CORS
import bcrypt
from datetime import datetime, timedelta
from dotenv import load_dotenv
import os
import logging

# Load environment variables from .env file
load_dotenv()

app = Flask(__name__)

# Enable CORS and restrict to localhost:5000
CORS(app, origins=["http://localhost:3000"])

# Configure MySQL connection using environment variables
app.config['MYSQL_HOST'] = os.getenv('DB_HOST')
app.config['MYSQL_USER'] = os.getenv('DB_USER')
app.config['MYSQL_PASSWORD'] = os.getenv('DB_PASSWORD')
app.config['MYSQL_DB'] = os.getenv('DB_NAME')
app.config['MYSQL_PORT'] = int(os.getenv('DB_PORT', 3306))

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

@app.route('/exams', methods=['GET'])
def exams():
    try:
        # Query to get all exam names from the 'completed_exam' table
        cursor = mysql.connection.cursor()
        query = "SELECT exam FROM completed_exam"
        cursor.execute(query)
        exams = cursor.fetchall()
        cursor.close()

        # Extract exam names from the query result
        exam_names = [exam[0] for exam in exams]

        if not exam_names:
            return jsonify({"message": "No exams found"}), 404

        logger.info("Exams fetched successfully.")
        return jsonify(exam_names), 200

    except Exception as e:
        logger.error(f"Server Error: {e}")
        return jsonify({"message": "Server Error"}), 500

@app.route('/view-results', methods=['POST'])
def view_results():
    data = request.json
    exam = data.get('exam')
    student_class = data.get('student_class')
    section = data.get('section')

    if not exam or not student_class or not section:
        return jsonify({"message": "Exam, class, and section are required"}), 400

    try:
        # Generate table name dynamically
        table_name = f"EXAM_{exam}_{student_class}{section}"
        print(table_name)

        # Query to fetch student results from the dynamically generated table
        cursor = mysql.connection.cursor()
        query = f"SELECT * FROM {table_name} where rollno = {data.get('roll_no')}"
        cursor.execute(query)
        results = cursor.fetchall()
        cursor.close()

        # If no results found
        if not results:
            return jsonify({"message": f"No results found for {table_name}"}), 404

        # Get column names from the table schema
        cursor = mysql.connection.cursor()
        cursor.execute(f"DESCRIBE {table_name}")
        columns = [column[0] for column in cursor.fetchall()]
        cursor.close()

        # Map the results with column names
        results_data = [dict(zip(columns, row)) for row in results]

        logger.info(f"Results fetched successfully for table: {table_name}")
        print(results_data)
        return jsonify({"message": "Results fetched successfully", "results": results_data}), 200

    except Exception as e:
        logger.error(f"Error fetching results: {e}")
        return jsonify({"message": "Server Error"}), 500

if __name__ == '__main__':
    app.run(debug=True, port=int(os.getenv('PORT', 4060)))
