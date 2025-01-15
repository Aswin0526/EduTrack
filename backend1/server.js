const env = require("dotenv");
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const app = express();
const mysql = require("mysql2");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");

env.config();

app.use(cors({ origin: "http://localhost:3000" }));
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

const handleUpload = async (rows) => {
  try {
    // Get list of tables
    console.log(rows);
    const [tables] = await connection.promise().query("SHOW TABLES");
    const tablesList = tables.map((field) =>
      Object.values(field)[0].toLowerCase()
    );

    const examName = rows[rows.length - 1][0];
    const className = rows[rows.length - 1][1];
    const section = rows[rows.length - 1][2];
    const tableName = `EXAM_${examName}_${className}${section}`.toUpperCase();

    // Check if the table exists
    if (tablesList.includes(tableName.toLowerCase())) {
      await connection.promise().query(`DELETE FROM ${tableName}`);
    } else {
      const createTableQuery = `
        CREATE TABLE ${tableName} (
        SNO INT,
        ROLLNO INT PRIMARY KEY,
        STUDENTNAME VARCHAR(255),
        FATHERNAME VARCHAR(255),
        MOTHERNAME VARCHAR(255),
        FATHERMNO BIGINT,
        MOTHERMNO BIGINT,
        EMAIL VARCHAR(255),
        SCIENCE FLOAT,
        MATHS FLOAT,       
        L1 FLOAT,
        L2 FLOAT,
        SOCIALSTUDIES FLOAT,
        PASSMARK FLOAT,
        OBTAINEDMARK FLOAT,
        TOTALMARK FLOAT,
        ATTENDANCE FLOAT
      );
      `;
      await connection.promise().query(createTableQuery);
    }

    // Prepare the data rows for insertion (exclude metadata row)
    const dataRows = rows.slice(2, -1);

    // Insert rows into the table
    const insertQuery = `
      INSERT INTO ${tableName} 
      (SNO, ROLLNO, STUDENTNAME, FATHERNAME, MOTHERNAME, FATHERMNO, MOTHERMNO, EMAIL, 
       SCIENCE, MATHS, L1, L2, SOCIALSTUDIES, PASSMARK, OBTAINEDMARK, TOTALMARK, ATTENDANCE) 
      VALUES ?
    `;

    await connection.promise().beginTransaction();
    await connection.promise().query(insertQuery, [dataRows]);
    await connection.promise().commit();

    return true;
  } catch (error) {
    console.error("Error in handleUpload:", error);

    if (connection.promise().inTransaction) {
      await connection.promise().rollback();
    }
    return false;
  }
};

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
  const { Classdetail } = req.body;
  const searchPattern = `%${Classdetail}%`;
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

  connection.query(
    "SELECT username, password, student_name,roll_no,class,section FROM parentslogin WHERE username = ?",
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
            username: user.username,
            student_name: user.student_name,
            roll_no: user.roll_no,
            student_class: user.class,
            section: user.section,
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
//get data of student for parents login using route
app.get("/pdata", authenticateToken, (req, res) => {
  res.json(req.user);
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});
