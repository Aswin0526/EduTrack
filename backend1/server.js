const env = require("dotenv");
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const app = express();
const mysql = require("mysql2");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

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
    "SELECT username, password, ID, CT_NAME FROM teachers WHERE username = ?",
    [username],
    async (err, results) => {
      if (err) return res.status(500).send("Server error");
      if (results.length === 0)
        return res.status(401).send({ message: "invalid credentials" });

      const user = results[0];
      const CLASS = user.CLASS;
      const SECTION = user.SECTION;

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
      console.log(user);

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
    const [tables] = await connection.promise().query("show tables");
    const tablesList = tables.map((field) =>
      field["Tables_in_wee2b_project1"].toLowerCase()
    );

    const TABLE = `EXAM_${rows[rows.length - 1][0]}_${
      rows[rows.length - 1][1]
    }${rows[rows.length - 1][2]}`;

    if (tablesList.includes(TABLE.toLowerCase())) {
      await connection.promise().query(`DELETE FROM ${TABLE}`);
    } else {
      const createTable = `CREATE TABLE ${TABLE} (
        SNO INT,
        ROLLNO INT PRIMARY KEY,
        STUDENTNAME VARCHAR(255),
        FATHERNAME VARCHAR(255),
        MOTHERNAME VARCHAR(255),
        FATHERMNO VARCHAR(255),
        EMAIL VARCHAR(255),
        SCIENCE INT,
        MATHS INT,
        L1 INT,
        L2 INT,
        SOCIALSTUDIES INT
      )`;
      await connection.promise().query(createTable);
    }

    const INSERT_DATA = `INSERT INTO ${TABLE} (SNO, ROLLNO, STUDENTNAME, FATHERNAME, MOTHERNAME, FATHERMNO, EMAIL, SCIENCE, MATHS, L1, L2, SOCIALSTUDIES) VALUES ?`;

    const dataRows = rows.slice(2, -1);

    await connection.promise().beginTransaction();

    for (const row of dataRows) {
      await connection.promise().query(INSERT_DATA, [[row]]);
    }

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
  try {
    const rows = req.body;
    const success = await handleUpload(rows);

    if (success) {
      res.sendStatus(200);
    } else {
      res.sendStatus(500);
    }
  } catch (error) {
    console.error("Error in /marksheet endpoint:", error);
    res.sendStatus(500);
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
  const searchPattern = `%Exam%`;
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
  const { username, roles, isAdmin, classhandled, classteacher } = req.body;
  if (!username || !roles || !classhandled) {
    return res.status(400).send({ message: "Missing required fields" });
  }
  connection.query(
    `update teachers set ROLES=?,isAdmin=? , classesHandled=?,
    classSection=? where username=?`,
    [roles, isAdmin, classhandled, classteacher, username],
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

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});
