const env = require("dotenv");
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const app = express();
const mysql = require("mysql2");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const ExcelJS = require("exceljs");
const path = require("path");
const fs = require("fs");
const nodemailer = require("nodemailer");

env.config();

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://edu-track-delta.vercel.app",
      "https://edu-track-git-main-aswin0526s-projects.vercel.app",
      "https://edu-track-cb924mf63-aswin0526s-projects.vercel.app",
    ],
  })
);

app.use(bodyParser.json());

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  connectTimeout: 60000,
});

connection.connect((err) => {
  if (err) {
    console.error("Error connecting to the database: ", err.message);
    process.exit(1);
  } else {
    console.log("Connected to the MySQL database successfully!");
  }
});

app.post("/CTlogin", (req, res) => {
  const { username, password } = req.body;

  connection.query(
    "SELECT username, password, ID, CT_NAME,classSection FROM teachers WHERE username = ?",
    [username],
    async (err, results) => {
      if (err) return res.status(500).send("Server error");
      if (results.length === 0)
        return res.status(401).send({ message: "invalid credentials" });

      const user = results[0];

      if (!user.password) {
        return res
          .status(500)
          .send({ message: "Password not found in the database." });
      }

      try {
        // Compare plaintext and hashed password
        const isValidPassword = await bcrypt.compare(password, user.password);

        if (!isValidPassword) {
          return res.status(401).send({ message: "Invalid credentials." });
        }

        // Generate JWT Token
        const token = jwt.sign(
          {
            id: user.ID,
            username: user.username,
            ct_name: user.CT_NAME,
            role: user.ROLES,
            classSection: user.classSection,
          },
          process.env.SECRET_KEY,
          { expiresIn: "1h" } // Token expires in 1 hour
        );

        res.json({ token: token });
      } catch (err) {
        console.error("Error validating password:", err);
        res.status(500).send({ message: "Server Error" });
      }
    }
  );
});

app.post("/Tlogin", (req, res) => {
  const { username, password } = req.body;

  connection.query(
    "SELECT username, password, ID, CT_NAME,ROLES,isAdmin,classSection FROM teachers WHERE username = ?",
    [username],
    async (err, results) => {
      if (err) return res.status(500).send({ message: "Server Error" });

      if (results.length === 0) {
        return res.status(401).send({ message: "Invalid credentials." });
      }

      const user = results[0];

      // Check if the password column is present and not undefined
      if (!user.password) {
        return res
          .status(500)
          .send({ message: "Password not found in the database." });
      }

      try {
        // Compare plaintext and hashed password
        const isValidPassword = await bcrypt.compare(password, user.password);

        if (!isValidPassword) {
          return res.status(401).send({ message: "Invalid credentials." });
        }

        // Generate JWT Token
        const token = jwt.sign(
          {
            id: user.ID,
            username: user.username,
            ct_name: user.CT_NAME,
            role: user.ROLES,
            isAdmin: user.isAdmin,
            classSection: user.classSection,
          },
          process.env.SECRET_KEY,
          { expiresIn: "1h" } // Token expires in 1 hour
        );

        res.json({ token: token });
      } catch (err) {
        console.error("Error validating password:", err);
        res.status(500).send({ message: "Server Error" });
      }
    }
  );
});

// const handleUpload = async (rows) => {
//   try {
//     // Get list of tables
//     console.log(rows);
//     const [tables] = await connection.promise().query("SHOW TABLES");
//     const tablesList = tables.map((field) =>
//       Object.values(field)[0].toLowerCase()
//     );

//     const examName = rows[rows.length - 1][0];
//     const className = rows[rows.length - 1][1];
//     const section = rows[rows.length - 1][2];
//     const tableName = `EXAM_${examName}_${className}${section}`.toUpperCase();

//     // Check if the table exists
//     if (tablesList.includes(tableName.toLowerCase())) {
//       await connection.promise().query(`DELETE FROM ${tableName}`);
//     } else {
//       const createTableQuery = `
//         CREATE TABLE ${tableName} (
//         SNO INT,
//         ROLLNO INT PRIMARY KEY,
//         STUDENTNAME VARCHAR(255),
//         FATHERNAME VARCHAR(255),
//         MOTHERNAME VARCHAR(255),
//         FATHERMNO BIGINT,
//         MOTHERMNO BIGINT,
//         EMAIL VARCHAR(255),
//         SCIENCE FLOAT,
//         MATHS FLOAT,
//         L1 FLOAT,
//         L2 FLOAT,
//         SOCIALSTUDIES FLOAT,
//         PASSMARK FLOAT,
//         OBTAINEDMARK FLOAT,
//         TOTALMARK FLOAT,
//         ATTENDANCE FLOAT
//       );
//       `;
//       await connection.promise().query(createTableQuery);
//     }

//     // Prepare the data rows for insertion (exclude metadata row)
//     const dataRows = rows.slice(2, -1);

//     // Insert rows into the table
//     const insertQuery = `
//       INSERT INTO ${tableName}
//       (SNO, ROLLNO, STUDENTNAME, FATHERNAME, MOTHERNAME, FATHERMNO, MOTHERMNO, EMAIL,
//        SCIENCE, MATHS, L1, L2, SOCIALSTUDIES, PASSMARK, OBTAINEDMARK, TOTALMARK, ATTENDANCE)
//       VALUES ?
//     `;

//     await connection.promise().beginTransaction();
//     await connection.promise().query(insertQuery, [dataRows]);
//     await connection.promise().commit();

//     return true;
//   } catch (error) {
//     console.error("Error in handleUpload:", error);

//     if (connection.promise().inTransaction) {
//       await connection.promise().rollback();
//     }
//     return false;
//   }
// };

app.post("/marksheet", async (req, res) => {
  const rows = req.body;
  try {
    const result = await handleUpload(rows);
    if (result) {
      res.status(200).json({ message: "Data uploaded successfully!" });
    } else {
      res.status(500).json({ message: "Failed to upload data!" });
    }
  } catch (error) {
    console.error("Error handling /marksheet endpoint:", error);
    res.status(500).json({ message: "Server error" });
  }
});
//jwt auth
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Extract token

  if (!token) return res.status(403).json({ message: "Token required" });

  jwt.verify(token, process.env.SECRET_KEY, (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    req.user = user; // Add user info to request object
    next();
  });
};
app.get("/tdata", authenticateToken, (req, res) => {
  res.json(req.user);
});
app.post("/teacher_classes", (req, res) => {
  const { username } = req.body;
  connection.query(
    "SELECT classesHandled FROM teachers WHERE username = ?",
    [username],
    (err, results) => {
      if (err) return res.status(500).send({ message: "Server Error" });
      if (results.length === 0)
        return res.status(404).send({ message: "No classes found:(" });
      res.json(results);
    }
  );
});
//class test tables
app.post("/tablesName", (req, res) => {
  console.log("in");
  const { Classdetail } = req.body;
  const searchPattern = `exam%${Classdetail.toLowerCase()}%`;
  console.log(searchPattern);
  connection.query(
    "SELECT table_name FROM information_schema.tables WHERE table_name LIKE ?;",
    [searchPattern],
    (err, results) => {
      if (err) return res.status(500).send({ message: "Server Error" });
      if (results.length === 0)
        return res.status(404).send({ message: "No tests found:(" });
      res.json(results);
    }
  );
});
//All test tables for principal
app.post("/AlltablesName", (req, res) => {
  const searchPattern = `Exam%`;
  connection.query(
    "SELECT table_name FROM information_schema.tables WHERE table_name LIKE ?;",
    [searchPattern],
    (err, results) => {
      if (err) return res.status(500).send({ message: "Server Error" });
      if (results.length === 0)
        return res.status(404).send({ message: "No tests found:(" });
      res.json(results);
    }
  );
});
//retrieving the final test data for analysis purpose
app.post("/tableAnalysis", (req, res) => {
  const { testdetail } = req.body;
  if (!testdetail || typeof testdetail !== "string") {
    return res.status(400).send({ message: "Invalid table name" });
  }
  connection.query(
    `SELECT * FROM \`${testdetail}\`;`,
    [testdetail],
    (err, results) => {
      if (err) return res.status(500).send({ message: "Server Error" });
      if (results.length === 0)
        return res.status(404).send({ message: "No test data found:(" });
      res.json(results);
    }
  );
});
app.post("/teachers", (req, res) => {
  connection.query(
    `SELECT id,username,ct_name,roles,classSection,classesHandled,isAdmin FROM teachers;`,
    (err, results) => {
      if (err) return res.status(500).send({ message: "Server Error" });
      if (results.length === 0)
        return res.status(404).send({ message: "No test data found:(" });
      res.json(results);
    }
  );
});
//search teacher
app.post("/teacher/:id", (req, res) => {
  const id = req.params.id;
  if (!id) {
    return res.status(404).send({ message: "cannot read id" });
  }
  connection.query(
    `Select id,username,ct_name,roles,classSection,classesHandled,isAdmin from teachers
    where id= ? `,
    [id],
    async (err, results) => {
      if (err) return res.status(500).send({ message: "Server error" });
      if (results.length === 0)
        return res.status(401).send({ message: "No Teacher found" });

      const user = results[0];
      res.json(user);
    }
  );
});
function generateRandomPassword(length = 6) {
  const charset =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = crypto.randomInt(0, charset.length);
    password += charset[randomIndex];
  }
  return password;
}
//pass change teachers
app.post("/TpassChange/:id", async (req, res) => {
  const id = req.params.id;

  if (!id) {
    return res.status(404).send({ message: "Cannot read ID" });
  }

  try {
    // Generate and hash the password
    const password = generateRandomPassword();
    const hashedPassword = await bcrypt.hash(password, 10);

    // Update the teacher's password in the database
    connection.query(
      `UPDATE teachers SET password = ? WHERE id = ?`,
      [hashedPassword, id],
      (err, results) => {
        if (err) {
          return res.status(500).send({ message: "Server error" });
        }

        // Check if the update affected any rows
        if (results.affectedRows === 0) {
          return res.status(404).send({ message: "No teacher found" });
        }

        // Send success response
        res.json({ password });
      }
    );
  } catch (error) {
    console.error("Error updating password:", error);
    res.status(500).send({ message: "Internal server error" });
  }
});
//Own pass change
app.post("/passChangeOwn", async (req, res) => {
  const { oldPassword, newPassword, id } = req.body;

  try {
    // Step 1: Fetch the current hashed password for the given ID
    const getOldPassword = () => {
      return new Promise((resolve, reject) => {
        connection.query(
          `SELECT password FROM teachers WHERE id = ?`,
          [id],
          (err, results) => {
            if (err) return reject({ status: 500, message: "Server error" });
            if (results.length === 0)
              return reject({ status: 404, message: "ID not found" });

            resolve(results[0].password);
          }
        );
      });
    };

    const oldHashedPassword = await getOldPassword();

    // Step 2: Compare the provided old password with the stored hashed password
    const isMatch = await bcrypt.compare(oldPassword, oldHashedPassword);
    if (!isMatch) {
      return res.status(403).send({ message: "Old password doesn't match." });
    }

    // Step 3: Hash the new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Step 4: Update the password in the database
    const updatePassword = () => {
      return new Promise((resolve, reject) => {
        connection.query(
          `UPDATE teachers SET password = ? WHERE id = ?`,
          [hashedPassword, id],
          (err, results) => {
            if (err) return reject({ status: 500, message: "Server error" });
            if (results.affectedRows === 0)
              return reject({ status: 404, message: "ID not found" });

            resolve();
          }
        );
      });
    };

    await updatePassword();

    // Step 5: Send a success response
    res
      .status(200)
      .send({ message: `Password updated successfully: ${newPassword}` });
  } catch (error) {
    console.error(error);
    if (error.status) {
      res.status(error.status).send({ message: error.message });
    } else {
      res.status(500).send({ message: "Internal server error" });
    }
  }
});

//new teacher addition
app.post("/newteacher", async (req, res) => {
  let hashedPassword;
  const {
    ct_name,
    username,
    password,
    roles,
    isAdmin,
    classhandled,
    classteacher,
  } = req.body;
  if (password) {
    hashedPassword = await bcrypt.hash(password, 10);
  }
  if (!ct_name || !username || !hashedPassword || !roles || !classhandled) {
    return res.status(400).send({ message: "Missing required fields" });
  }
  connection.query(
    `INSERT INTO teachers (ct_name, username, password, roles, isAdmin, classesHandled, classSection) 
    VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      ct_name,
      username,
      hashedPassword,
      roles,
      isAdmin,
      classhandled,
      classteacher,
    ],
    (err, results) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).send({ message: "Server Error" });
      }

      // Successful insertion
      res.status(201).send({
        message: "Teacher added successfully",
        teacherId: results.insertId, // Return the inserted ID (if auto-increment is used)
      });
    }
  );
});
app.post("/updateTeacher", (req, res) => {
  const { id, roles, isAdmin, classhandled, classteacher } = req.body;
  if (!id || !roles || !classhandled) {
    return res.status(400).send({ message: "Missing required fields" });
  }
  connection.query(
    `update teachers set ROLES=?,isAdmin=? , classesHandled=?,
    classSection=? where id=?`,
    [roles, isAdmin, classhandled, classteacher, id],
    (err, results) => {
      if (err) {
        console.error("Database Error:", err);
        return res.status(500).send({ message: "Server Error" });
      }

      if (results.affectedRows === 0) {
        return res.status(404).send({ message: "username not found" });
      }

      res.status(200).send({ message: "Teacher updated successfully" });
    }
  );
});

//parents login
app.post("/Plogin", (req, res) => {
  const { username, password } = req.body;

  // Extract classname, section, and rollno from username
  const usernameRegex = /^([a-zA-Z0-9]+)([a-zA-Z])_([0-9]+)$/;
  const match = username.match(usernameRegex);

  if (!match) {
    return res.status(400).send({ message: "Invalid username format." });
  }

  const classname = match[1];
  const section = match[2];
  const id = match[3];
  let tableName = `${classname}${section}_students`;
  tableName = tableName.toLowerCase();
  const query = `
    SELECT id,username, password, name, fathername, mothername, rollno, email 
    FROM ?? 
    WHERE username = ? AND id = ?
  `;

  connection.query(query, [tableName, username, id], async (err, results) => {
    if (err) {
      console.error("Error querying the database:", err);
      return res.status(500).send({ message: "Server Error" });
    }

    if (results.length === 0) {
      return res.status(401).send({ message: "Invalid credentials." });
    }

    const user = results[0];

    if (!user.password) {
      return res
        .status(500)
        .send({ message: "Password not found in the database." });
    }

    try {
      // Validate password
      const isValidPassword = await bcrypt.compare(password, user.password);

      if (!isValidPassword) {
        return res.status(401).send({ message: "Invalid credentials." });
      }

      // Generate JWT token with additional info
      const token = jwt.sign(
        {
          id: user.id,
          username: user.username,
          name: user.name,
          fathername: user.fathername,
          mothername: user.mothername,
          rollno: user.rollno,
          email: user.email,
          classname: classname,
          section: section,
        },
        process.env.SECRET_KEY,
        { expiresIn: "1h" }
      );

      res.json({ token: token });
    } catch (err) {
      console.error("Error validating password:", err);
      res.status(500).send({ message: "Server Error" });
    }
  });
});

// Endpoint to retrieve student data
app.post("/get-students", (req, res) => {
  const { className, section } = req.body;
  let tableName = `${className}${section}_students`;
  tableName = tableName.toLowerCase();
  console.log(tableName);
  const query = `SELECT id,rollno, name, fathermno, email FROM ${tableName}`;

  connection.query(query, (err, results) => {
    if (err) {
      console.error("Error retrieving student data:", err);
      res.status(500).send("Error retrieving student data");
    } else {
      res.json(results);
    }
  });
});

app.post("/upload-marks", (req, res) => {
  const preparedData = req.body.preparedData;

  const CLASS = preparedData.CLASS;
  const SECTION = preparedData.section;
  const EXAM = preparedData.exam;
  const SUBJECTS = preparedData.subjects;
  const STUDENTS = preparedData.students;

  // Construct the table name dynamically
  let tableName = `exam_${EXAM}_${CLASS}${SECTION}`;
  tableName = tableName.toLowerCase();
  // Generate the columns for each subject dynamically based on the subject names
  const subjectColumns = SUBJECTS.map((subject) => `${subject} INT`).join(", ");

  // Create the table query
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS \`${tableName}\` (
      id int unique not null,
      rollno INT PRIMARY KEY,
      name VARCHAR(255),
      fathermno VARCHAR(10),
      email VARCHAR(255),
      totalMarks FLOAT,
      passMarks FLOAT,
      obtainedMarks FLOAT,
      ${subjectColumns}
    );
  `;

  // Execute the table creation query
  connection.query(createTableQuery, (err, result) => {
    if (err) {
      console.error("Error creating table:", err);
      return res.status(500).send({ message: "Error creating table." });
    }

    console.log(`Table ${tableName} created successfully.`);

    // Prepare the data for insertion
    const insertDataQuery = `
      INSERT INTO \`${tableName}\` (id,rollno, name, fathermno, email, totalMarks,PassMarks, obtainedMarks, ${SUBJECTS.join(
      ", "
    )})
      VALUES ?
    `;

    const studentData = STUDENTS.map((student) => [
      student.id,
      student.rollno,
      student.name,
      student.fathermno,
      student.email,
      student.totalMarks,
      student.passMarks,
      student.obtainedMarks,
      ...student.individualMarks,
    ]);

    // Execute the insertion query
    connection.query(insertDataQuery, [studentData], (err, result) => {
      if (err) {
        console.error("Error inserting data:", err);
        return res.status(500).send({ message: "Error inserting data." });
      }

      console.log("Data inserted successfully!");
      res.status(200).send({ message: "Marks uploaded successfully!" });
    });
  });
});

app.post("/update-studentdata", (req, res) => {
  try {
    const { CLASS, SECTION } = req.body;

    // Validate input
    if (!CLASS || !SECTION) {
      return res
        .status(400)
        .send({ message: "CLASS and SECTION are required" });
    }

    // Use backticks for table name
    const TABLE_NAME = `${CLASS}${SECTION}_students`;
    const QUERY = `SELECT email,fathermno,fathername,mothermno,mothername,name,rollno FROM ${TABLE_NAME}`; // Use backticks here

    connection.query(QUERY, (err, result) => {
      if (err) {
        console.error("Error fetching students data:", err);
        return res.status(500).send({ message: "Error fetching data" });
      }

      // Send result as JSON
      return res.status(200).send(result);
    });

    console.log("Query executed for table:", TABLE_NAME);
  } catch (error) {
    console.error("Server error:", error);
    res.status(500).send({ message: "Server failed to process the request" });
  }
});

//get data of student for parents login using route
app.get("/pdata", authenticateToken, (req, res) => {
  res.json(req.user);
});

// Endpoint to generate and send the Excel file
app.get("/export", async (req, res) => {
  const { Class, Section, test } = req.query;
  try {
    // Query the MySQL database
    const [rows] = await connection
      .promise()
      .query(`Select * from exam_${test}_${Class}${Section}`);

    // Create a new workbook and worksheet
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("MySQL Data");

    // Add header row
    worksheet.columns = Object.keys(rows[0]).map((key) => ({
      header: key,
      key: key,
      width: 20,
    }));

    // Add rows to the worksheet
    rows.forEach((row) => {
      worksheet.addRow(row);
    });

    // Set response headers for file download
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="exam_${test}_${Class}${Section}.xlsx"`
    );
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    // Send the Excel file as a stream
    await workbook.xlsx.write(res);
    //logic for saving
    // const timestamp = Date.now();
    // const savePath = path.join(
    //   __dirname,
    //   "files",
    //   "exports",
    //   `exam_${test}_${Class}${Section}_${timestamp}.xlsx`
    // );
    // if (!fs.existsSync(path.dirname(savePath))) {
    //   fs.mkdirSync(path.dirname(savePath), { recursive: true });
    // }
    // await workbook.xlsx.writeFile(savePath);
    res.end();
  } catch (error) {
    console.error("Error exporting to Excel:", error.message);
    res.status(500).send("Error generating the Excel file");
  }
});
app.get("/download/:filename", (req, res) => {
  const filePath = path.join(__dirname, "exports", req.params.filename);
  res.download(filePath);
});
app.post("/studentsData", (req, res) => {
  let { classSection } = req.body;
  classSection = classSection.toLowerCase();

  if (!classSection) {
    return res.status(400).send({ message: "Class section is required." });
  }

  try {
    connection.query(
      `SELECT rollno, name,email, fathername, mothername, fathermno, mothermno,DOB,id,password  FROM ??`,
      [`${classSection}_students`],
      (err, results) => {
        if (err) {
          if (err.code === "ER_NO_SUCH_TABLE") {
            // Create the table if it doesn't exist
            connection.query(
              `CREATE TABLE ?? (
                id int unique not null, 
                rollno INT PRIMARY KEY,
                name VARCHAR(255) not null CHECK (name != ''),
                email VARCHAR(255),
                fathername VARCHAR(255),
                mothername VARCHAR(255),
                fathermno CHAR(10),
                mothermno CHAR(10),
                DOB date,
                username VARCHAR(10) not null unique,
                password VARCHAR(255),
                CHECK (fathermno REGEXP '^[0-9]{10}$'),
                CHECK (mothermno REGEXP '^[0-9]{10}$')
              )`,
              [`${classSection}_students`],
              (err2) => {
                if (err2) {
                  console.error("Error creating table:", err2);
                  return res
                    .status(500)
                    .send({ message: "Error creating the table." });
                }

                console.log("Table created successfully.");
                return res.send({
                  message: "Table created successfully.",
                  columns: [],
                  data: [],
                });
              }
            );
          } else {
            console.error("Database error:", err);
            return res.status(500).send({ message: "Internal server error." });
          }
          return;
        }

        // Handle case where table exists but no rows
        if (results.length === 0) {
          connection.query(
            `SHOW COLUMNS FROM ??`,
            [`${classSection}_students`],
            (columnErr, columns) => {
              if (columnErr) {
                console.error("Error fetching column names:", columnErr);
                return res
                  .status(500)
                  .send({ message: "Internal server error." });
              }

              const columnNames = columns.map((col) => col.Field);
              return res.send({ columns: columnNames, data: [] });
            }
          );
        } else {
          // Return data and column names
          const columnNames = Object.keys(results[0]);
          res.send({ columns: columnNames, data: results });
        }
      }
    );
  } catch (err) {
    console.error("Server error:", err);
    res.status(500).send({ message: "Internal server error." });
  }
});

const dateFormat = (date) => {
  if (!date) return "";
  const localDate = new Date(date); // Create a date object
  localDate.setMinutes(localDate.getMinutes() - localDate.getTimezoneOffset()); // Adjust to UTC+0
  return localDate.toISOString().split("T")[0]; // Return date portion only
};
const assignSequentialIDs = (data) => {
  // Extract existing IDs and find the maximum
  let nextID = Math.max(0, ...data.map((item) => item.id || 0)) + 1;
  return data.map((item) => {
    if (!item.id) {
      // Assign a new ID to rows without an existing ID
      return { ...item, id: nextID++ };
    }
    return item; // Retain rows with existing IDs
  });
};
app.post("/updateStudentsData", (req, res) => {
  let { classSection, data } = req.body; // Receive the data
  classSection = classSection.toLowerCase();
  if (data) {
    // Start by deleting all existing rows in the table
    connection.query(
      `DELETE FROM ??`,
      [`${classSection}_students`],
      (err, deleteResults) => {
        if (err) {
          console.error("Error deleting rows:", err);
          return res.status(500).send({ message: "Failed to clear table." });
        }

        console.log("Deleted rows:", deleteResults.affectedRows);
        const updatedData = assignSequentialIDs(data);
        // Insert new rows sequentially after clearing the table
        const insertPromises = updatedData.map((item) => {
          return new Promise(async (resolve, reject) => {
            const values = [
              item.id,
              item.rollno,
              item.name,
              dateFormat(item.DOB),
              item.email,
              item.fathername,
              item.mothername,
              item.fathermno,
              item.mothermno,
              `${classSection}_${item.id}`, // Username
            ];
            let password;
            if (item.password) {
              password = item.password;
            } else {
              password = await bcrypt.hash(
                `password_${dateFormat(item.DOB)}`,
                10
              );
            } // Default password
            console.log(`${item.password} ${password}`);
            connection.query(
              `INSERT INTO ?? (id,rollno, name,DOB, email, fathername, mothername, fathermno, mothermno, username, password) 
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?,?,?)`,
              [`${classSection}_students`, ...values, password],
              (err1, insertResults) => {
                if (err1) {
                  console.error("Error inserting row:", err1);
                  return reject(err1);
                }
                console.log("Row inserted successfully:", insertResults);
                resolve(insertResults);
              }
            );
          });
        });

        // Wait for all insertions to complete
        Promise.all(insertPromises)
          .then(() => {
            res
              .status(200)
              .send({ message: "Students data updated successfully." });
          })
          .catch((error) => {
            console.error("Error during insertion:", error);
            res.status(500).send({ message: "Failed to insert student data." });
          });
      }
    );
  } else {
    res.status(400).send({ message: "Invalid data format." });
  }
});
app.post("/resetStudentPassword/", async (req, res) => {
  const { rollno, id, classSection } = req.body;

  if (!id || !classSection) {
    return res
      .status(400)
      .send({ message: "Id or class section is not valid" });
  }

  try {
    const password = generateRandomPassword();
    const hashedPassword = await bcrypt.hash(password, 10);

    // Use template literals for table name
    const tableName = `${classSection}_students`.toLowerCase();

    connection.query(
      `UPDATE ${connection.escapeId(tableName)} SET password = ? WHERE id = ?`,
      [hashedPassword, id],
      (err, results) => {
        if (err) {
          console.error("Error updating password:", err);
          return res.status(500).send({ message: "Internal server error." });
        }

        if (results.affectedRows === 1) {
          res.send({
            message: "Password reset successfully.",
            newPassword: password,
          });
        } else {
          res.status(404).send({
            message: "Id not found in the specified class section.",
          });
        }
      }
    );
  } catch (err) {
    console.error("Error hashing password:", err);
    res.status(500).send({ message: "Internal server error." });
  }
});

const transporter = nodemailer.createTransport({
  service: "gmail", // Use your email service here (Gmail, Outlook, etc.)
  auth: {
    user: "sec23cs156@sairamtap.edu.in", // Your email
    pass: process.env.GMAIL_PASS,
  },
});

const sendEmail = (toEmail, subject, message) => {
  const mailOptions = {
    from: "sec23cs156@sairamtap.edu.in", // Your email address
    to: "aswin0526as@gmail.com", // Recipient email address
    subject: subject, // Subject of the email
    text: message, // Email message body
  };

  return transporter.sendMail(mailOptions);
};

app.post("/sendMsgToParent", (req, res) => {
  const { teacherEmail, teacherMessage, subject } = req.body;

  if (!teacherEmail || !teacherMessage) {
    return res.status(400).json({ error: "Email and message are required" });
  }

  sendEmail(teacherEmail, subject, teacherMessage)
    .then(() => {
      res.json({ message: "Email sent successfully!" });
    })
    .catch((error) => {
      console.error("Error sending email:", error);
      res.status(500).json({ error: "Failed to send email" });
    });
});

app.post("/sendFailedStudents", (req, res) => {
  const tableName = req.body.tableName.toLowerCase();
  console.log("Inside sendFailedStudents", tableName);

  if (!tableName) {
    return res.status(400).json({ error: "Table name is required" });
  }

  try {
    const columnQuery = `SHOW COLUMNS FROM ${tableName}`;
    connection.query(columnQuery, (err, columns) => {
      if (err) {
        console.error("Database query error:", err);
        return res.status(500).json({ error: "Failed to fetch table columns" });
      }

      const subjectColumns = columns.slice(8).map((column) => column.Field);
      console.log("Subjects:", subjectColumns);

      const failedData = {};
      let completedQueries = 0;

      // Loop through each subject and fetch failed students
      subjectColumns.forEach((subject) => {
        const query = `SELECT name, rollno, fathermno, email FROM ${tableName} WHERE ${subject} < passMarks`;

        connection.query(query, (err, results) => {
          if (err) {
            console.error(`Query failed for subject ${subject}:`, err);
            return res
              .status(500)
              .json({ error: `Failed to fetch data for ${subject}` });
          }

          failedData[subject] = results;

          completedQueries++;

          // Once all queries are done, send the response
          if (completedQueries === subjectColumns.length) {
            console.log("Final Failed Data:", failedData);
            return res.json(failedData);
          }
        });
      });
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({ error: "Server error occurred" });
  }
});

app.post("/sendTop5List", (req, res) => {
  const { tableName } = req.body;

  // Validate input
  if (!tableName) {
    return res.status(400).json({ error: "Table name is required" });
  }

  try {
    // Step 1: Fetch column names
    const query = `SHOW COLUMNS FROM ${tableName};`;
    connection.query(query, (err, results) => {
      if (err) {
        console.error("Error fetching column names:", err);
        return res.status(500).json({ error: "Failed to fetch column names" });
      }

      // Extract column names and slice to get subjects
      const columnNames = results.map((row) => row.Field);
      const subjects = columnNames.slice(8); // Adjust the slice index as per table structure

      if (!subjects.includes("obtainedmarks")) {
        subjects.push("obtainedmarks"); // Ensure 'obtainedmarks' is included
      }

      // Initialize the result object
      const formattedResults = {};

      // Function to fetch top 5 performers for a subject
      const fetchTop5ForSubject = (subject, callback) => {
        const query = `
          SELECT name, rollno, ${subject} AS marks, email 
          FROM ${tableName} 
          ORDER BY ${subject} DESC 
          LIMIT 5;
        `;
        connection.query(query, (err, result) => {
          if (err) {
            console.error(`Error fetching top 5 for ${subject}:`, err);
            return callback(err);
          }
          callback(null, { subject, top5: result });
        });
      };

      // Step 2: Iterate over subjects and populate the results
      let completed = 0;

      subjects.forEach((subject) => {
        fetchTop5ForSubject(subject, (err, { subject, top5 }) => {
          if (err) {
            return res
              .status(500)
              .json({ error: `Failed to fetch top 5 for ${subject}` });
          }

          // Append results to formattedResults
          formattedResults[subject] = top5;

          // Check if all subjects are processed
          completed++;
          if (completed === subjects.length) {
            // All subjects processed, send the response
            res.json(formattedResults);
          }
        });
      });
    });
  } catch (error) {
    console.error("Server error occurred:", error);
    return res.status(500).json({ error: "Server error occurred" });
  }
});

// Get exam data
app.post("/getExamData", async (req, res) => {
  try {
    const examTable = req.body.exam.toLowerCase();
    console.log(examTable);
    if (!examTable) {
      return res.status(400).json({ error: "Exam parameter is required" });
    }

    const query = `SELECT * FROM ${examTable}`; // Adjust table/column names as needed
    connection.execute(query, (err, results) => {
      if (err) {
        res.status(500).json({ error: "Server Error" });
      }
      res.status(200).json(results);
      console.log(results);
    });
  } catch (error) {
    console.error("Error fetching exam data:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/updateExamData", async (req, res) => {
  try {
    let { exam, students } = req.body;
    exam = exam.toLowerCase();
    console.log(exam, students);
    if (!exam || !students || students.length === 0) {
      return res.status(400).json({ message: "Invalid request data." });
    }

    // Delete existing records for the given exam
    const deleteQuery = `DELETE FROM \`${exam}\``;
    connection.query(deleteQuery, (deleteErr) => {
      if (deleteErr) {
        console.error("Error deleting existing records:", deleteErr);
        return res
          .status(500)
          .json({ message: "Error deleting existing records." });
      }

      // Extract dynamic columns from the first student entry
      const sampleStudent = students[0];
      const columnNames = Object.keys(sampleStudent); // Extract column names dynamically

      // Construct SQL query dynamically
      const insertQuery = `
        INSERT INTO \`${exam}\` (${columnNames.join(", ")}) 
        VALUES ?`;

      // Generate values dynamically
      const values = students.map((student) =>
        columnNames.map((col) =>
          typeof student[col] === "object"
            ? JSON.stringify(student[col])
            : student[col]
        )
      );

      connection.query(insertQuery, [values], (insertErr) => {
        if (insertErr) {
          console.error("Error inserting new records:", insertErr);
          return res
            .status(500)
            .json({ message: "Error inserting new records." });
        }
        res.status(200).json({ message: "Exam data updated successfully." });
      });
    });
  } catch (error) {
    console.error("Error updating exam data:", error);
    res.status(500).json({ message: "Server error." });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});
