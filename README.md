# EduTrack

EduTrack is a comprehensive school management system that enables teachers to record attendance, evaluate student performance, and generate progress reports.

## Features

- Student Management
- Attendance Tracking
- Marks Management
- Progress Reports
- Parent Portal
- Admin Dashboard

## App Demo Videos

The following video clips demonstrate all the features of the EduTrack application:

### Video Clips

| #   | Video Title                                                                             | Feature                     | Link                                                                                                                                 |
| --- | --------------------------------------------------------------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | ![Login](https://img.shields.io/badge/Login-blue?style=flat)                            | Login & Credential Test     | [📹 clip1(login-ct).mp4](<https://github.com/Aswin0526/EduTrack/blob/main/Appweb/clip1(login-ct).mp4>)                               |
| 2   | ![ManageStudents](https://img.shields.io/badge/ManageStudents-green?style=flat)         | Manage Students             | [📹 clip-2(managestudents).mp4](<https://github.com/Aswin0526/EduTrack/blob/main/Appweb/clip-2(managestudents).mp4>)                 |
| 3   | ![CompleteManage](https://img.shields.io/badge/Complete%20Management-orange?style=flat) | Complete Student Management | [📹 clip-3(completemanagestudents).mp4](<https://github.com/Aswin0526/EduTrack/blob/main/Appweb/clip-3(completemanagestudents).mp4>) |
| 4   | ![StudentUpdate](https://img.shields.io/badge/Student%20Update-red?style=flat)          | Complete Student Update     | [📹 clip-4(completestudentupdate).mp4](<https://github.com/Aswin0526/EduTrack/blob/main/Appweb/clip-4(completestudentupdate).mp4>)   |
| 5   | ![UploadMarks](https://img.shields.io/badge/Upload%20Marks-yellow?style=flat)           | Upload Marks                | [📹 clip-5(uploadmarks).mp4](<https://github.com/Aswin0526/EduTrack/blob/main/Appweb/clip-5(uploadmarks).mp4>)                       |
| 6   | ![MarksComplete](https://img.shields.io/badge/Marks%20Complete-brightgreen?style=flat)  | Upload Marks Complete       | [📹 clip-6(uploadmarkscomplete).mp4](<https://github.com/Aswin0526/EduTrack/blob/main/Appweb/clip-6(uploadmarkscomplete).mp4>)       |
| 7   | ![MarksView](https://img.shields.io/badge/Marks%20View-lightblue?style=flat)            | Marks View                  | [📹 clip-7(marksview).mp4](<https://github.com/Aswin0526/EduTrack/blob/main/Appweb/clip-7(marksview).mp4>)                           |
| 8   | ![UpdateMarks](https://img.shields.io/badge/Update%20Marks-purple?style=flat)           | Update Marks                | [📹 clip-8(updatemarks).mp4](<https://github.com/Aswin0526/EduTrack/blob/main/Appweb/clip-8(updatemarks).mp4>)                       |
| 9   | ![SignOut](https://img.shields.io/badge/Sign%20Out-gray?style=flat)                     | Sign Out                    | [📹 clip-9(signout).mp4](<https://github.com/Aswin0526/EduTrack/blob/main/Appweb/clip-9(signout).mp4>)                               |
| 10  | ![TeacherPortal](https://img.shields.io/badge/Teacher%20Portal-cyan?style=flat)         | Teacher Portal              | [📹 clip-10(tportal).mp4](<https://github.com/Aswin0526/EduTrack/blob/main/Appweb/clip-10(tportal).mp4>)                             |
| 11  | ![Principal](https://img.shields.io/badge/Principal%20Dashboard-darkred?style=flat)     | Principal Dashboard         | [📹 clip-11(principal).mp4](<https://github.com/Aswin0526/EduTrack/blob/main/Appweb/clip-11(principal).mp4>)                         |
| 12  | ![Parents](https://img.shields.io/badge/Parent%20Portal-darkgreen?style=flat)           | Parent Portal               | [📹 clip-12(parents).mp4](<https://github.com/Aswin0526/EduTrack/blob/main/Appweb/clip-12(parents).mp4>)                             |


All video clips are stored in the `/Appweb` directory. Click on any video link above to download and view the demonstration.

## User Interaction Flow Diagram

```mermaid
flowchart TD
    START([System Entry]) --> LOGIN[Login Page]
    
    LOGIN --> CHOOSE{Choose User Type}
    
    CHOOSE -->|Teacher/Class Teacher| TLOGIN[Teacher Login Form]
    CHOOSE -->|Parent| PLOGIN[Parent Login Form]
    
    TLOGIN --> TAUTH{Authentication}
    PLOGIN --> PAUTH{Authentication}
    
    TAUTH -->|Success| TDASH[Teacher Dashboard<br/>Tportal]
    TAUTH -->|Failure| LOGIN
    
    PAUTH -->|Success| PDASH[Parent Dashboard<br/>Pportal]
    PAUTH -->|Failure| LOGIN
    
    TDASH --> TCHOOSE{Teacher Actions}
    PDASH --> PCHOOSE{Parent Actions}
    
    %% Teacher Flow
    TCHOOSE -->|Student Management| TSM[Student Management<br/>- Add Students<br/>- Update Records<br/>- View List]
    TCHOOSE -->|Marks Management| TMARK[Marks Management<br/>- Upload Marks<br/>- View Marks<br/>- Update Marks]
    TCHOOSE -->|Password Change| TPASS[Change Password]
    TCHOOSE -->|Logout| TLOGOUT[Logout]
    
    TSM --> TCONFIRM{Confirm Action}
    TMARK --> TCONFIRM
    TPASS --> TCONFIRM
    
    TCONFIRM -->|Save/Update| TDASH
    TCONFIRM -->|Cancel| TDASH
    TLOGOUT --> LOGIN
    
    %% Parent Flow
    PCHOOSE -->|View Child Progress| PPVIEW[View Child Progress<br/>- Exam Results<br/>- Performance Analytics]
    PCHOOSE -->|Password Change| PPASS[Change Password]
    PCHOOSE -->|Logout| PLOGOUT[Logout]
    
    PPVIEW --> PDASH
    PPASS --> PCONFIRM{Confirm Change}
    
    PCONFIRM -->|Save| PDASH
    PCONFIRM -->|Cancel| PDASH
    PLOGOUT --> LOGIN
    
    %% Additional Teacher Flows
    TMARK --> EXPORT[Export Data<br/>- Excel Reports<br/>- Statistical Analysis]
    EXPORT --> TDASH
    
    TSM --> VALIDATE[Data Validation<br/>- Input Checks<br/>- Duplicate Prevention]
    VALIDATE --> TDASH
    
    %% Admin/Principal Flow (extending from Teacher)
    TCHOOSE -->|Admin Access| ADMIN[Admin Panel<br/>- Teacher Management<br/>- School Overview]
    ADMIN --> TDASH
    
    %% Class Teacher Additional Features
    TCHOOSE -->|Class Management| CLASS[Class Management<br/>- Class-specific Operations<br/>- Bulk Actions]
    CLASS --> TDASH
    
    %% Styling
    classDef userType fill:#e1f5fe,stroke:#01579b,stroke-width:2px
    classDef process fill:#f3e5f5,stroke:#4a148c,stroke-width:2px
    classDef decision fill:#fff3e0,stroke:#e65100,stroke-width:2px
    classDef dashboard fill:#e8f5e8,stroke:#2e7d32,stroke-width:2px
    classDef auth fill:#ffebee,stroke:#c62828,stroke-width:2px
    classDef end fill:#f1f8e9,stroke:#558b2f,stroke-width:2px
    
    class TLOGIN,PLOGIN auth
    class TDASH,PDASH dashboard
    class TSM,TMARK,TPASS,PPVIEW,PPASS,EXPORT,VALIDATE,ADMIN,CLASS process
    class CHOOSE,TAUTH,PAUTH,TCHOOSE,PCHOOSE,TCONFIRM,PCONFIRM decision
    class TLOGOUT,PLOGOUT,START end
```

## Technologies and tools Used

<div align="center">
  <img src="https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Flask-000000?style=flat-square&logo=flask&logoColor=white" alt="Flask" />
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white" alt="MySQL" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel" />
  <img src="https://img.shields.io/badge/Render-46E3B7?style=flat-square&logo=render&logoColor=white" alt="Render" />
</div>

### Frontend

- **React.js** - UI framework

### Backend

- **Node.js with Express** - REST API Server
- **Flask** - Additional backend services

### Database

- **MySQL** - Relational database

### Deployment

- **Vercel** - Frontend hosting and deployment
- **Render** - Backend services hosting
-

## File structure

```
EduTrack/
├─ Appweb/
│  ├─ clip-10(tportal).mp4
│  ├─ clip-11(principal).mp4
│  ├─ clip-12(parents).mp4
│  ├─ clip-2(managestudents).mp4
│  ├─ clip-3(completemanagestudents).mp4
│  ├─ clip-4(completestudentupdate).mp4
│  ├─ clip-5(uploadmarks).mp4
│  ├─ clip-6(uploadmarkscomplete).mp4
│  ├─ clip-7(marksview).mp4
│  ├─ clip-8(updatemarks).mp4
│  ├─ clip-9(signout).mp4
│  └─ clip1(login-ct).mp4
├─ backend1/
│  ├─ files/
│  │  ├─ exports/
│  │  │  └─ exam_midterm1_12A_1736958057833.xlsx
│  │  └─ Exam_midterm1_12_A_Data.xlsx
│  ├─ .env
│  ├─ Dockerfile
│  ├─ hashedscript.js
│  ├─ package-lock.json
│  ├─ package.json
│  ├─ server.js
│  └─ updatePass.js
├─ backend2/
│  ├─ .env
│  ├─ app.py
│  ├─ Dockerfile
│  └─ requirement.txt
├─ frontend/
│  ├─ public/
│  │  └─ index.html
│  ├─ src/
│  │  ├─ assets/
│  │  │  ├─ b9.jpg
│  │  │  ├─ bg1.jpg
│  │  │  ├─ bg2.jpg
│  │  │  ├─ bg3.jpg
│  │  │  ├─ bg4.jpg
│  │  │  ├─ bg5.jpg
│  │  │  ├─ bg6.jpg
│  │  │  ├─ bg7.jpg
│  │  │  ├─ bg8.jpg
│  │  │  ├─ cat_not_allowed.png
│  │  │  ├─ ERROR_404.png
│  │  │  ├─ logo.png
│  │  │  └─ wee2xl.xlsx
│  │  ├─ Components/
│  │  │  ├─ ColorToggleButton.js
│  │  │  ├─ DropdownComp.js
│  │  │  ├─ JwtProtectedRoute.js
│  │  │  ├─ Layout.js
│  │  │  ├─ Main.css
│  │  │  ├─ Main.js
│  │  │  ├─ Nav.css
│  │  │  ├─ Nav.js
│  │  │  ├─ Popup.js
│  │  │  ├─ ProtectedRoute.js
│  │  │  ├─ Ufooter.js
│  │  │  ├─ Uheader.css
│  │  │  ├─ Uheader.js
│  │  │  ├─ UpdateMarks.js
│  │  │  └─ UploadMarks.js
│  │  ├─ Pages/
│  │  │  ├─ Cportal.js
│  │  │  ├─ Error404.js
│  │  │  ├─ Login.css
│  │  │  ├─ Login.js
│  │  │  ├─ PassChange.js
│  │  │  ├─ Pportal.js
│  │  │  ├─ StudentManage.css
│  │  │  ├─ StudentManage.js
│  │  │  ├─ TeacherManage.js
│  │  │  └─ Tportal.js
│  │  ├─ utils/
│  │  │  └─ isJWTokenValid.js
│  │  ├─ App.css
│  │  ├─ App.js
│  │  ├─ index.css
│  │  └─ index.js
│  ├─ .env
│  ├─ .gitignore
│  ├─ Dockerfile
│  ├─ package-lock.json
│  ├─ package.json
│  ├─ README.md
│  └─ tailwind.config.js
├─ .gitignore
├─ backup.sql
└─ README.md
```

## User Interaction Flow Diagram

```mermaid
flowchart TD
    START([System Entry]) --> LOGIN[Login Page]
    
    LOGIN --> CHOOSE{Choose User Type}
    
    CHOOSE -->|Teacher/Class Teacher| TLOGIN[Teacher Login Form]
    CHOOSE -->|Parent| PLOGIN[Parent Login Form]
    
    TLOGIN --> TAUTH{Authentication}
    PLOGIN --> PAUTH{Authentication}
    
    TAUTH -->|Success| TDASH[Teacher Dashboard<br/>Tportal]
    TAUTH -->|Failure| LOGIN
    
    PAUTH -->|Success| PDASH[Parent Dashboard<br/>Pportal]
    PAUTH -->|Failure| LOGIN
    
    TDASH --> TCHOOSE{Teacher Actions}
    PDASH --> PCHOOSE{Parent Actions}
    
    %% Teacher Flow
    TCHOOSE -->|Student Management| TSM[Student Management<br/>- Add Students<br/>- Update Records<br/>- View List]
    TCHOOSE -->|Marks Management| TMARK[Marks Management<br/>- Upload Marks<br/>- View Marks<br/>- Update Marks]
    TCHOOSE -->|Password Change| TPASS[Change Password]
    TCHOOSE -->|Logout| TLOGOUT[Logout]
    
    TSM --> TCONFIRM{Confirm Action}
    TMARK --> TCONFIRM
    TPASS --> TCONFIRM
    
    TCONFIRM -->|Save/Update| TDASH
    TCONFIRM -->|Cancel| TDASH
    TLOGOUT --> LOGIN
    
    %% Parent Flow
    PCHOOSE -->|View Child Progress| PPVIEW[View Child Progress<br/>- Exam Results<br/>- Performance Analytics]
    PCHOOSE -->|Password Change| PPASS[Change Password]
    PCHOOSE -->|Logout| PLOGOUT[Logout]
    
    PPVIEW --> PDASH
    PPASS --> PCONFIRM{Confirm Change}
    
    PCONFIRM -->|Save| PDASH
    PCONFIRM -->|Cancel| PDASH
    PLOGOUT --> LOGIN
    
    %% Additional Teacher Flows
    TMARK --> EXPORT[Export Data<br/>- Excel Reports<br/>- Statistical Analysis]
    EXPORT --> TDASH
    
    TSM --> VALIDATE[Data Validation<br/>- Input Checks<br/>- Duplicate Prevention]
    VALIDATE --> TDASH
    
    %% Admin/Principal Flow (extending from Teacher)
    TCHOOSE -->|Admin Access| ADMIN[Admin Panel<br/>- Teacher Management<br/>- School Overview]
    ADMIN --> TDASH
    
    %% Class Teacher Additional Features
    TCHOOSE -->|Class Management| CLASS[Class Management<br/>- Class-specific Operations<br/>- Bulk Actions]
    CLASS --> TDASH
    
    %% Styling
    classDef userType fill:#e1f5fe,stroke:#01579b,stroke-width:2px
    classDef process fill:#f3e5f5,stroke:#4a148c,stroke-width:2px
    classDef decision fill:#fff3e0,stroke:#e65100,stroke-width:2px
    classDef dashboard fill:#e8f5e8,stroke:#2e7d32,stroke-width:2px
    classDef auth fill:#ffebee,stroke:#c62828,stroke-width:2px

    classDef endpoint fill:#f1f8e9,stroke:#558b2f,stroke-width:2px
    
    class TLOGIN,PLOGIN auth
    class TDASH,PDASH dashboard
    class TSM,TMARK,TPASS,PPVIEW,PPASS,EXPORT,VALIDATE,ADMIN,CLASS process
    class CHOOSE,TAUTH,PAUTH,TCHOOSE,PCHOOSE,TCONFIRM,PCONFIRM decision
    class TLOGOUT,PLOGOUT,START endpoint
```

## Database schema

![Database Schema](./DB.jpg)

## System Integration Overview

```
┌─────────────────────────────────────────────────────────────────────── ┐
│                    COMPLETE SYSTEM INTEGRATION                         │
│                                                                        │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐                 │
│  │   Users     │    │ Frontend    │    │  Backend1   │                 │
│  │             │    │  React.js   │    │  Node.js    │                 │
│  │ - Teachers  │◄──►│             │◄──►│             │                 │
│  │ - Parents   │    │ - Components│    │ - Express   │                 │
│  │ - Students  │    │ - Pages     │    │ - MySQL     │                 │
│  │ - Admin     │    │ - Routing   │    │ - JWT Auth  │                 │
│  └─────────────┘    └──────┬──────┘    └──────┬──────┘                 │
│                            │                  │                        │
│                            ▼                  ▼                        │
│                    ┌─────────────────────────────────────┐             │
│                    │         Authentication              │             │
│                    │         & Authorization             │             │
│                    └─────────────────────────────────────┘             │
│                            │                  │                        │
│                            ▼                  ▼                        │
│                    ┌─────────────────────────────────────┐             │
│                    │         Data Management             │             │
│                    │         - Student Records           │             │
│                    │         - Teacher Profiles          │             │
│                    │         - Exam Results              │             │
│                    └─────────────────────────────────────┘             │
│                            │                  │                        │
│                            ▼                  ▼                        │
│                    ┌─────────────────────────────────────┐             │
│                    │       Backend2 (Analytics)          │             │
│                    │       - Flask/Python                │             │
│                    │       - Visualization               │             │
│                    │       - Statistical Analysis        │             │
│                    └─────────────────────────────────────┘             │
│                                                                        │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                        MySQL Database                           │   │
│  │  - teachers table           - Dynamic student tables            │   │
│  │  - Authentication           - Dynamic exam tables               │   │
│  │  - Authorization            - Generated files storage           │   │
│  └─────────────────────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────────────────┘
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
┌───────────────────────────────────────────────────────────────────────┐
│                        LOGIN ENDPOINTS                                │
│                                                                       │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐   │
│  │ /Tlogin     │  │ /Plogin     │  │ /CTlogin    │  │ /Tlogin     │   │
│  │             │  │             │  │             │  │             │   │
│  │ - username  │  │ - username  │  │ - username  │  │ - username  │   │
│  │ - password  │  │ - password  │  │ - password  │  │ - password  │   │
│  │ - JWT Token │  │ - JWT Token │  │ - JWT Token │  │ - JWT Token │   │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘   │
└─────────┼────────────────┼────────────────┼────────────────┼───────── ┘
          │                │                │                │
          ▼                ▼                ▼                ▼
┌────────────────────────────────────────────────────────────────────────┐
│                     JWT TOKEN VALIDATION                               │
│                                                                        │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ Middleware: authenticateToken                                   │   │
│  │                                                                 │   │
│  │ 1. Extract token from Authorization header                      │   │
│  │ 2. Verify token signature using SECRET_KEY                      │   │
│  │ 3. Check token expiration (1 hour)                              │   │
│  │ 4. Attach user data to request object                           │   │
│  │ 5. Proceed to protected route OR return 403                     │   │
│  └─────────────────────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────────────────┘
          │
          ▼
┌───────────────────────────────────────────────────────────────────────┐
│                      PROTECTED ROUTES                                 │
│                                                                       │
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
└───────────────────────────────────────────────────────────────────────┘
```

## Installation

### Prerequisites

Before setting up EduTrack, ensure you have the following installed on your system:

- **Node.js** (v14 or higher) - For frontend and backend1
- **Python** (v3.8 or higher) - For backend2
- **MySQL** (v5.7 or higher) - For database
- **Git** - For cloning the repository

### Setup Instructions

#### 1. Clone the Repository

```bash
git clone https://github.com/Aswin0526/EduTrack.git
cd EduTrack
```

#### 2. Frontend Setup (React)

```bash
cd frontend
npm install
```

#### 3. Backend1 Setup (Node.js + Express)

```bash
cd ../backend1
npm install
```

#### 4. Backend2 Setup (Python + Flask)

```bash
cd ../backend2
pip install -r requirements.txt
```

### Running the Application

You will need to open three separate terminals to run all components simultaneously:

**Terminal 1 - Frontend (React):**

```bash
cd frontend
npm start
```

**Terminal 2 - Backend1 (Node.js + Express):**

```bash
cd backend1
node server.js
```

**Terminal 3 - Backend2 (Python + Flask):**

```bash
cd backend2
python app.py
```

For database -

Use the backup.sql

## License

This project is licensed under the MIT License.
