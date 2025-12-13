# EduTrack System Architecture & API Flow Diagram

## Complete System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                              EDUTRACK ECOSYSTEM                                  │
│                                                                                 │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐            │
│  │   FRONTEND      │    │   BACKEND1      │    │   BACKEND2      │            │
│  │   (React.js)    │    │  (Node.js)      │    │   (Flask)       │            │
│  │                 │    │                 │    │                 │            │
│  │ ┌─────────────┐ │    │ ┌─────────────┐ │    │ ┌─────────────┐ │            │
│  │ │  Login.js   │ │◄──►│ │  /CTlogin   │ │    │ │   /eda      │ │            │
│  │ │  Tportal.js │ │    │ │  /Tlogin    │ │    │ │/getIndAnaly │ │            │
│  │ │  Pportal.js │ │    │ │  /Plogin    │ │    │ │  /getIndMar │ │            │
│  │ │  Cportal.js │ │    │ │             │ │    │ │             │ │            │
│  │ │             │ │    │ │ /upload-mark│ │    │ │             │ │            │
│  │ └─────────────┘ │    │ │ /tableAnaly │ │    │ └─────────────┘ │            │
│  │                 │    │ │ /sendFailed │ │    │                 │            │
│  │ ┌─────────────┐ │    │ │ /sendTop5   │ │    │ ┌─────────────┐ │            │
│  │ │  Components │ │    │ │ /export     │ │    │ │  Analytics  │ │            │
│  │ │  - Layout   │ │    │ │             │ │    │ │  Engine     │ │            │
│  │ │  - Nav      │ │    │ └─────────────┘ │    │ └─────────────┘ │            │
│  │ │  - Popup    │ │    │                 │    │                 │            │
│  │ │  - Dropdown │ │    │ ┌─────────────┐ │    │ ┌─────────────┐ │            │
│  │ │  - Upload   │ │    │ │  JWT Auth   │ │    │ │  Visualization│          │
│  │ └─────────────┘ │    │ │ Middleware  │ │    │ │  - Matplotlib│         │
│  │                 │    │ └─────────────┘ │    │ │  - Plotly   │ │            │
│  └─────────────────┘    └─────────────────┘    └─────────────────┘            │
│           │                       │                       │                   │
│           │                       │                       │                   │
│           ▼                       ▼                       ▼                   │
│  ┌─────────────────────────────────────────────────────────────────────────┐  │
│  │                        MySQL DATABASE                                    │  │
│  │                                                                         │  │
│  │  ┌─────────────┐  ┌─────────────────────┐  ┌─────────────────────────┐  │  │
│  │  │  teachers   │  │   {class}{section}  │  │   exam_{exam}_{class}   │  │  │
│  │  │             │  │      _students      │  │                         │  │  │
│  │  │ - id        │  │                     │  │ - id                    │  │  │
│  │  │ - username  │  │ - id                │  │ - rollno                │  │  │
│  │  │ - password  │  │ - rollno            │  │ - name                  │  │  │
│  │  │ - ct_name   │  │ - name              │  │ - fathermno             │  │  │
│  │  │ - roles     │  │ - email             │  │ - email                 │  │  │
│  │  │ - isAdmin   │  │ - fathername        │  │ - totalMarks            │  │  │
│  │  │ - classSec  │  │ - mothername        │  │ - passMarks             │  │  │
│  │  │ - classes   │  │ - fathermno         │  │ - obtainedMarks         │  │  │
│  │  └─────────────┘  │ - mothermno         │  │ - [Dynamic Subjects]    │  │  │
│  │                   │ - DOB               │  └─────────────────────────┘  │  │
│  │                   │ - username          │                                 │  │
│  │                   │ - password          │  ┌─────────────────────────┐  │  │
│  │                   └─────────────────────┘  │     Generated Files     │  │  │
│  │                                              │                         │  │  │
│  │                                              │ - Excel Exports        │  │  │
│  │                                              │ - PDF Reports          │  │  │
│  │                                              │ - Analysis Charts      │  │  │
│  │                                              └─────────────────────────┘  │  │
│  └─────────────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────────┘
```

## Authentication Flow Diagram

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Teacher   │    │   Parent    │    │ ClassTeacher│    │  Principal  │
│             │    │             │    │             │    │             │
└──────┬──────┘    └──────┬──────┘    └──────┬──────┘    └──────┬──────┘
       │                  │                  │                  │
       │                  │                  │                  │
       ▼                  ▼                  ▼                  ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        LOGIN ENDPOINTS                                   │
│                                                                         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐   │
│  │ /Tlogin     │  │ /Plogin     │  │ /CTlogin    │  │ /Tlogin     │   │
│  │             │  │             │  │             │  │             │   │
│  │ - username  │  │ - username  │  │ - username  │  │ - username  │   │
│  │ - password  │  │ - password  │  │ - password  │  │ - password  │   │
│  │ - JWT Token │  │ - JWT Token │  │ - JWT Token │  │ - JWT Token │   │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘   │
└─────────┼────────────────┼────────────────┼────────────────┼─────────┘
          │                │                │                │
          ▼                ▼                ▼                ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                     JWT TOKEN VALIDATION                                 │
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ Middleware: authenticateToken                                    │   │
│  │                                                                 │   │
│  │ 1. Extract token from Authorization header                      │   │
│  │ 2. Verify token signature using SECRET_KEY                      │   │
│  │ 3. Check token expiration (1 hour)                              │   │
│  │ 4. Attach user data to request object                           │   │
│  │ 5. Proceed to protected route OR return 403                     │   │
│  └─────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                      PROTECTED ROUTES                                    │
│                                                                         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐   │
│  │ /tdata      │  │ /teacher_cls│  │ /tablesName │  │ /Alltables  │   │
│  │ (GET)       │  │ (POST)      │  │ (POST)      │  │ (POST)      │   │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘   │
│         │                │                │                │          │
│         ▼                ▼                ▼                ▼          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐   │
│  │ Teacher     │  │ Classes     │  │ Exam Tables │  │ All Tables  │   │
│  │ Profile     │  │ Handled     │  │ by Class    │  │ for School  │   │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
```

## Student Management Flow Diagram

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│ Teacher     │    │ Frontend    │    │ Backend1    │    │ MySQL       │
│ Portal      │    │ Component   │    │ API         │    │ Database    │
└──────┬──────┘    └──────┬──────┘    └──────┬──────┘    └──────┬──────┘
       │                  │                  │                  │
       │  1. Select Class │                  │                  │
       │◄─────────────────│                  │                  │
       │                  │                  │                  │
       │  2. POST /get-students              │                  │
       │─────────────────►│                  │                  │
       │                  │                  │                  │
       │                  │  3. POST /get-students               │
       │                  │─────────────────────────────────────►│
       │                  │                  │                  │
       │                  │                  │  4. Query:       │
       │                  │                  │ SELECT * FROM    │
       │                  │                  │ {class}{sec}_stu │
       │                  │                  │ dents            │
       │                  │                  │◄─────────────────│
       │                  │                  │                  │
       │  5. Return Students Data             │                  │
       │◄─────────────────────────────────────│                  │
       │                  │                  │                  │
       │  6. Display in Table│                  │                  │
       │◄─────────────────│                  │                  │
       │                  │                  │                  │
       │  7. Edit/Update  │                  │                  │
       │◄─────────────────│                  │                  │
       │                  │                  │                  │
       │  8. POST /updateStudentsData         │                  │
       │─────────────────►│                  │                  │
       │                  │                  │                  │
       │                  │  9. DELETE FROM {class}{sec}_students │
       │                  │─────────────────────────────────────►│
       │                  │                  │                  │
       │                  │ 10. INSERT new records               │
       │                  │─────────────────────────────────────►│
       │                  │                  │                  │
       │ 11. Confirmation │                  │                  │
       │◄─────────────────│                  │                  │
       │                  │                  │                  │
       └──────────────────┴──────────────────┴──────────────────┘
```

## Marks Upload & Analysis Flow Diagram

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Teacher   │    │ Frontend    │    │ Backend1    │    │ Backend2    │
│             │    │ Upload UI   │    │ API Server  │    │ Analytics   │
└──────┬──────┘    └──────┬──────┘    └──────┬──────┘    └──────┬──────┘
       │                  │                  │                  │
       │  1. Upload Excel │                  │                  │
       │◄─────────────────│                  │                  │
       │                  │                  │                  │
       │  2. Parse & Validate Data           │                  │
       │◄─────────────────│                  │                  │
       │                  │                  │                  │
       │  3. POST /upload-marks              │                  │
       │─────────────────►│                  │                  │
       │                  │                  │                  │
       │                  │ 4. CREATE TABLE exam_{exam}_{class} │
       │                  │─────────────────────────────────────►│
       │                  │                  │                  │
       │                  │ 5. INSERT student marks data        │
       │                  │─────────────────────────────────────►│
       │                  │                  │                  │
       │  6. Success Confirmation             │                  │
       │◄─────────────────│                  │                  │
       │                  │                  │                  │
       │  7. Select Test for Analysis         │                  │
       │◄─────────────────│                  │                  │
       │                  │                  │                  │
       │  8. POST /tableAnalysis              │                  │
       │─────────────────►│                  │                  │
       │                  │                  │                  │
       │                  │ 9. SELECT * FROM exam_{exam}_{class} │
       │                  │─────────────────────────────────────►│
       │                  │                  │                  │
       │ 10. Display Results Table           │                  │
       │◄─────────────────│                  │                  │
       │                  │                  │                  │
       │ 11. Request Analytics               │                  │
       │◄─────────────────│                  │                  │
       │                  │                  │                  │
       │ 12. POST /eda (Backend2)            │                  │
       │─────────────────────────►│                  │                  │
       │                  │                  │                  │
       │                  │ 13. Generate Visualizations:        │
       │                  │     - Failures Chart               │
       │                  │     - Average Marks                │
       │                  │     - Box Plot Distribution        │
       │                  │     - Correlation Heatmap          │
       │                  │     - Trend Analysis               │
       │                  │                  │                  │
       │                  │ 14. Convert to Base64 Images       │
       │                  │◄────────────────────────────────────│
       │                  │                  │                  │
       │ 15. Display Charts │                  │                  │
       │◄─────────────────│                  │                  │
       │                  │                  │                  │
       └──────────────────┴──────────────────┴──────────────────┘
```

## Communication & Reporting Flow Diagram

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Teacher   │    │   Parent    │    │   Backend   │    │ Email/Gmail │
│   Portal    │    │   Portal    │    │    API      │    │   Service   │
└──────┬──────┘    └──────┬──────┘    └──────┬──────┘    └──────┬──────┘
       │                  │                  │                  │
       │  1. Select Failed Students           │                  │
       │◄─────────────────│                  │                  │
       │                  │                  │                  │
       │  2. POST /sendFailedStudents         │                  │
       │─────────────────►│                  │                  │
       │                  │                  │                  │
       │                  │ 3. Analyze Each Subject              │
       │                  │─────────────────────────────────────►│
       │                  │                  │                  │
       │                  │ 4. Query: SELECT WHERE marks < pass  │
       │                  │─────────────────────────────────────►│
       │                  │                  │                  │
       │  5. Return Failure Report            │                  │
       │◄─────────────────│                  │                  │
       │                  │                  │                  │
       │  6. Send Email to Parents            │                  │
       │◄─────────────────│                  │                  │
       │                  │                  │                  │
       │  7. POST /sendMsgToParent            │                  │
       │─────────────────►│                  │                  │
       │                  │                  │                  │
       │                  │ 8. Nodemailer Gmail SMTP             │
       │                  │─────────────────────────────────────►│
       │                  │                  │                  │
       │  9. Email Sent Confirmation          │                  │
       │◄─────────────────│                  │                  │
       │                  │                  │                  │
       │ 10. Get Top 5 Performers             │                  │
       │◄─────────────────│                  │                  │
       │                  │                  │                  │
       │ 11. POST /sendTop5List               │                  │
       │─────────────────►│                  │                  │
       │                  │                  │                  │
       │                  │ 12. Query Top 5 by Subject          │
       │                  │─────────────────────────────────────►│
       │                  │                  │                  │
       │ 13. Display Rankings │                  │                  │
       │◄─────────────────│                  │                  │
       │                  │                  │                  │
       └──────────────────┴──────────────────┴──────────────────┘
```

## Data Export Flow Diagram

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Teacher   │    │ Frontend    │    │ Backend1    │    │ MySQL       │
│   Portal    │    │ Component   │    │ API         │    │ Database    │
└──────┬──────┘    └──────┬──────┘    └──────┬──────┘    └──────┬──────┘
       │                  │                  │                  │
       │  1. Request Export│                  │                  │
       │◄─────────────────│                  │                  │
       │                  │                  │                  │
       │  2. GET /export?Class=X&Section=Y&test=Z              │
       │─────────────────►│                  │                  │
       │                  │                  │                  │
       │                  │ 3. SELECT * FROM exam_{test}_{class} │
       │                  │─────────────────────────────────────►│
       │                  │                  │                  │
       │                  │ 4. Create ExcelJS Workbook          │
       │                  │◄────────────────────────────────────│
       │                  │                  │                  │
       │                  │ 5. Add Headers & Data               │
       │                  │◄────────────────────────────────────│
       │                  │                  │                  │
       │                  │ 6. Set Response Headers             │
       │                  │◄────────────────────────────────────│
       │                  │                  │                  │
       │  7. Download Excel File             │                  │
       │◄─────────────────│                  │                  │
       │                  │                  │                  │
       └──────────────────┴──────────────────┴──────────────────┘

                        ┌─────────────┐
                        │ Excel File  │
                        │             │
                        │ - Student   │
                        │   Data      │
                        │ - Marks     │
                        │ - Analysis  │
                        └─────────────┘
```

## System Integration Overview

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    COMPLETE SYSTEM INTEGRATION                           │
│                                                                         │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐                │
│  │   Users     │    │ Frontend    │    │  Backend1   │                │
│  │             │    │  React.js   │    │  Node.js    │                │
│  │ - Teachers  │◄──►│             │◄──►│             │                │
│  │ - Parents   │    │ - Components│    │ - Express   │                │
│  │ - Students  │    │ - Pages     │    │ - MySQL     │                │
│  │ - Admin     │    │ - Routing   │    │ - JWT Auth  │                │
│  └─────────────┘    └──────┬──────┘    └──────┬──────┘                │
│                            │                  │                        │
│                            ▼                  ▼                        │
│                    ┌─────────────────────────────────────┐             │
│                    │         Authentication              │             │
│                    │         & Authorization             │             │
│                    └─────────────────────────────────────┘             │
│                            │                  │                        │
│                            ▼                  ▼                        │
│                    ┌─────────────────────────────────────┐             │
│                    │         Data Management              │             │
│                    │         - Student Records           │             │
│                    │         - Teacher Profiles          │             │
│                    │         - Exam Results              │             │
│                    └─────────────────────────────────────┘             │
│                            │                  │                        │
│                            ▼                  ▼                        │
│                    ┌─────────────────────────────────────┐             │
│                    │       Backend2 (Analytics)           │             │
│                    │       - Flask/Python                │             │
│                    │       - Visualization               │             │
│                    │       - Statistical Analysis        │             │
│                    └─────────────────────────────────────┘             │
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                        MySQL Database                             │   │
│  │  - teachers table           - Dynamic student tables              │   │
│  │  - Authentication           - Dynamic exam tables                 │   │
│  │  - Authorization            - Generated files storage             │   │
│  └─────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
```

## Security Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                          SECURITY LAYERS                                │
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                    FRONTEND SECURITY                             │   │
│  │                                                                 │   │
│  │  - JWT Token Storage (localStorage)                              │   │
│  │  - Protected Routes (React Router)                               │   │
│  │  - Input Validation & Sanitization                              │   │
│  │  - HTTPS Communication                                          │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                │                                       │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                    BACKEND SECURITY                              │   │
│  │                                                                 │   │
│  │  - JWT Middleware Authentication                                │   │
│  │  - Password Hashing (bcryptjs)                                  │   │
│  │  - SQL Injection Prevention                                     │   │
│  │  - CORS Configuration                                           │   │
│  │  - Environment Variables                                        │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                │                                       │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                    DATABASE SECURITY                             │   │
│  │                                                                 │   │
│  │  - Encrypted Password Storage                                   │   │
│  │  - Dynamic Table Creation                                       │   │
│  │  - Parameterized Queries                                        │   │
│  │  - Connection Timeout Management                                │   │
│  └─────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
```

This comprehensive diagram illustrates the complete EduTrack system architecture, showing all components, their interactions, data flows, security measures, and integration points across the entire application ecosystem.
