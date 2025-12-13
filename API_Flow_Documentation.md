# EduTrack API Flow and Code Structure Documentation

## Project Overview
EduTrack is a comprehensive educational management system built with a multi-backend architecture:
- **Frontend**: React.js application
- **Backend1**: Node.js/Express server (Primary API server)
- **Backend2**: Flask/Python server (Analytics and Visualization)
- **Database**: MySQL with dynamic table creation

## System Architecture

### 1. Frontend Structure (React.js)
```
frontend/src/
├── Components/           # Reusable UI components
│   ├── Layout.js        # Main layout wrapper
│   ├── Nav.js           # Navigation component
│   ├── Popup.js         # Modal/popup component
│   ├── DropdownComp.js  # Dropdown selector
│   ├── UploadMarks.js   # Marks upload functionality
│   └── UpdateMarks.js   # Marks update functionality
├── Pages/               # Page components
│   ├── Login.js         # Authentication page
│   ├── Tportal.js       # Teacher portal
│   ├── Pportal.js       # Parent portal
│   ├── Cportal.js       # Class teacher portal
│   ├── StudentManage.js # Student management
│   └── TeacherManage.js # Teacher management
└── utils/               # Utility functions
    └── isJWTokenValid.js # JWT validation
```

### 2. Backend1 Structure (Node.js/Express)
```
backend1/
├── server.js            # Main Express server
├── package.json         # Dependencies
├── Dockerfile          # Container configuration
└── files/              # File storage directory
    └── exports/        # Generated Excel files
```

### 3. Backend2 Structure (Flask/Python)
```
backend2/
├── app.py              # Main Flask application
├── requirement.txt     # Python dependencies
└── Dockerfile         # Container configuration
```

## API Endpoints Flow

### Authentication Flow

#### 1. Class Teacher Login (`/CTlogin`)
```
Frontend → POST /CTlogin
├── Validates username/password against MySQL
├── Checks teacher table for CT_NAME, classSection
├── Generates JWT token with teacher data
├── Returns token for authenticated session
└── Frontend stores token in localStorage
```

#### 2. Teacher Login (`/Tlogin`)
```
Frontend → POST /Tlogin
├── Validates username/password against MySQL
├── Checks teachers table for ROLES, isAdmin
├── Generates JWT token with extended permissions
├── Returns token for authenticated session
└── Frontend stores token in localStorage
```

#### 3. Parent Login (`/Plogin`)
```
Frontend → POST /Plogin
├── Parses username format: {classname}{section}_{rollno}
├── Validates against dynamic student tables
├── Checks password against student record
├── Generates JWT token with student data
├── Returns token for authenticated session
└── Frontend stores token in localStorage
```

### Protected Route Flow
```
Frontend → GET /tdata (Protected)
├── Frontend includes JWT token in Authorization header
├── Backend validates JWT token
├── Extracts user data from token
├── Returns teacher profile data
└── Frontend displays personalized dashboard
```

### Student Management Flow

#### 1. Student Data Retrieval (`/get-students`)
```
Frontend → POST /get-students
├── Receives className and section
├── Constructs dynamic table name: {className}{section}_students
├── Queries MySQL for student records
├── Returns student list with contact information
└── Frontend populates student management table
```

#### 2. Student Data Update (`/updateStudentsData`)
```
Frontend → POST /updateStudentsData
├── Receives classSection and student data array
├── Deletes existing records from student table
├── Assigns sequential IDs to new records
├── Hashes passwords using bcrypt
├── Generates default passwords based on DOB
├── Inserts new records with username format
└── Returns success confirmation
```

### Marks Management Flow

#### 1. Marks Upload (`/upload-marks`)
```
Frontend → POST /upload-marks
├── Receives preparedData with:
│   ├── CLASS, SECTION, EXAM details
│   ├── SUBJECTS array
│   └── STUDENTS array with marks
├── Constructs dynamic table: exam_{EXAM}_{CLASS}{SECTION}
├── Creates table with subject-specific columns
├── Inserts student marks data
└── Returns upload confirmation
```

#### 2. Table Analysis (`/tableAnalysis`)
```
Frontend → POST /tableAnalysis
├── Receives testdetail (table name)
├── Queries dynamic exam table
├── Returns complete student results
└── Frontend displays results in tabular format
```

### Analytics Flow (Backend2 Integration)

#### 1. EDA Visualization (`/eda`)
```
Frontend → POST /eda (Backend2)
├── Receives Curr_test (table name)
├── Fetches table schema and column names
├── Extracts subject columns (8th column onward)
├── Generates multiple visualizations:
│   ├── Failures vs Subjects bar chart
│   ├── Average Marks per Subject
│   ├── Box plot distribution
│   ├── Correlation heatmap
│   └── Class average trend line
├── Converts plots to base64 images
└── Returns array of base64-encoded graphs
```

#### 2. Individual Analytics (`/getIndAnalytics`)
```
Frontend → POST /getIndAnalytics (Backend2)
├── Receives studentRollNo and studentTest
├── Fetches student's marks from exam table
├── Generates comparative visualizations:
│   ├── Student's Marks vs Subjects
│   ├── Student vs Class Average
│   └── Student vs Highest Marks
├── Converts plots to base64 images
└── Returns array of visualization graphs
```

#### 3. Individual Marks (`/getIndMarks`)
```
Frontend → POST /getIndMarks (Backend2)
├── Receives studentRollNo and studentTest
├── Fetches student data from exam table
├── Calculates rank using window functions
├── Returns detailed marks with ranking
└── Frontend displays individual performance
```

### Communication Flow

#### 1. Email to Parents (`/sendMsgToParent`)
```
Frontend → POST /sendMsgToParent
├── Receives teacherEmail, teacherMessage, subject
├── Uses nodemailer with Gmail SMTP
├── Sends email to parent email address
└── Returns delivery confirmation
```

#### 2. Failed Students Report (`/sendFailedStudents`)
```
Frontend → POST /sendFailedStudents
├── Receives tableName (exam table)
├── Analyzes table schema to identify subjects
├── Queries each subject for failing students (< passMarks)
├── Compiles failure data by subject
└── Returns structured failure report
```

#### 3. Top Performers (`/sendTop5List`)
```
Frontend → POST /sendTop5List
├── Receives tableName (exam table)
├── Fetches column names to identify subjects
├── Queries top 5 performers for each subject
├── Orders by marks in descending order
└── Returns ranked performer lists
```

### Export Functionality

#### Excel Export (`/export`)
```
Frontend → GET /export
├── Receives Class, Section, test as query params
├── Queries MySQL for exam data
├── Creates Excel workbook using ExcelJS
├── Adds data to worksheet with proper headers
├── Sets response headers for file download
└── Streams Excel file to client
```

## Database Schema Design

### Teacher Table Structure
```sql
teachers:
- id (INT, PRIMARY KEY)
- username (VARCHAR, UNIQUE)
- password (VARCHAR, HASHED)
- ct_name (VARCHAR)
- roles (VARCHAR) -- "ClassTeacher", "Teacher", "Principal"
- isAdmin (BOOLEAN)
- classSection (VARCHAR) -- For class teachers
- classesHandled (VARCHAR) -- Comma-separated list
```

### Dynamic Student Tables
```sql
{className}{section}_students:
- id (INT, UNIQUE)
- rollno (INT, PRIMARY KEY)
- name (VARCHAR)
- email (VARCHAR)
- fathername (VARCHAR)
- mothername (VARCHAR)
- fathermno (CHAR, 10)
- mothermno (CHAR, 10)
- DOB (DATE)
- username (VARCHAR, UNIQUE)
- password (VARCHAR, HASHED)
```

### Dynamic Exam Tables
```sql
exam_{examName}_{classSection}:
- id (INT, UNIQUE)
- rollno (INT, PRIMARY KEY)
- name (VARCHAR)
- fathermno (VARCHAR)
- email (VARCHAR)
- totalMarks (FLOAT)
- passMarks (FLOAT)
- obtainedMarks (FLOAT)
- [Dynamic Subject Columns] (INT)
```

## Security Implementation

### JWT Authentication
```
1. Token Generation:
   ├── Payload includes user ID, username, role, permissions
   ├── Signed with SECRET_KEY from environment variables
   ├── Expires in 1 hour
   └── Returned to frontend for storage

2. Token Validation:
   ├── Middleware extracts token from Authorization header
   ├── Verifies token signature and expiration
   ├── Attaches user data to request object
   └── Proceeds to protected route or returns 403
```

### Password Security
```
1. Hashing:
   ├── Uses bcryptjs with salt rounds = 10
   ├── Default password generation for new students
   └── Custom password hashing for teacher updates

2. Validation:
   ├── Plaintext comparison with hashed passwords
   ├── Separate validation for different user types
   └── Secure password change workflows
```

## Data Flow Summary

### User Session Flow
```
1. Login → JWT Token Storage
2. Token Validation → Protected Route Access
3. User Data Fetching → Dashboard Population
4. Action Execution → API Calls
5. Response Processing → UI Updates
```

### Student Management Flow
```
1. Class Selection → Dynamic Table Identification
2. Student Data Fetching → Table Population
3. Data Editing → Form Validation
4. Update Submission → Database Transaction
5. Success Confirmation → UI Feedback
```

### Marks Processing Flow
```
1. Excel Upload → Data Parsing
2. Table Creation → Dynamic Schema
3. Data Validation → Marks Processing
4. Database Insertion → Record Creation
5. Analysis Generation → Visualization Creation
```

## Integration Points

### Frontend-Backend1 Communication
- RESTful API calls using fetch/axios
- JWT token authentication
- JSON request/response format
- Error handling and user feedback

### Frontend-Backend2 Communication
- Visualization API calls
- Base64 image response handling
- Chart rendering in React components
- Analytics dashboard updates

### Backend1-Backend2 Communication
- Not directly connected
- Both serve different frontend endpoints
- Share same MySQL database
- Complementary functionality

## Error Handling Strategy

### Frontend Error Handling
```
1. Try-catch blocks around API calls
2. User-friendly error messages
3. Loading states during API requests
4. Network error detection and handling
```

### Backend Error Handling
```
1. Database connection error recovery
2. SQL injection prevention
3. Input validation and sanitization
4. Graceful error responses with status codes
```

This comprehensive documentation provides a detailed understanding of the EduTrack system's API flow, code structure, and architectural decisions.
