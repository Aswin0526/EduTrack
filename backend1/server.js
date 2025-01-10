const env = require("dotenv");
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const app = express();
const mysql = require("mysql2");
const axios = require("axios");

env.config();

app.use(cors({ origin: "http://localhost:3000" }));
app.use(bodyParser.json());

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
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
    "SELECT * FROM class_teacher WHERE username = ?",
    [username],
    (err, results) => {
      if (err) return res.status(500).send("Server error");
      if (results.length === 0) return res.status(401).send("Invalid username");

      const user = results[0];
      const CLASS = user.CLASS;
      const SECTION = user.SECTION;

      if (password !== user.PASSWORD) {
        return res.status(401).send("Invalid password");
      }

      res.status(200).send({
        message: "Login successful!",
        class: CLASS,
        section: SECTION,
      });
    }
  );
});

app.post("/Tlogin", (req, res) => {
  const { username, password } = req.body;

  connection.query(
    "SELECT * FROM teachers WHERE username = ?",
    [username],
    (err, results) => {
      if (err) return res.status(500).send("Server error");
      if (results.length === 0) return res.status(401).send("Invalid username");

      const user = results[0];

      if (password !== user.PASSWORD) {
        return res.status(401).send("Invalid password");
      }

      res.status(200).send("Login successful!");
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

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});
