const bcrypt = require("bcryptjs");
const mysql = require("mysql2");
require("dotenv").config();

// Set up your MySQL connection
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});

console.log(process.env.DB_PASSWORD);

connection.connect((err) => {
  if (err) throw err;
  console.log("Connected to the database!");

  // Fetch all users with plaintext passwords
  connection.query(
    "SELECT username, password FROM 12A_students",
    async (err, users) => {
      if (err) throw err;

      for (const user of users) {
        const hashedPassword = await bcrypt.hash(user.password, 10); // Hash the plaintext password
        connection.query(
          "UPDATE 12A_students SET password = ? WHERE username = ?",
          [hashedPassword, user.username],
          (err) => {
            if (err) throw err;
            console.log(
              `Password for user ID ${user.username} hashed successfully!`
            );
          }
        );
      }
      console.log("All passwords have been hashed!");
      connection.end();
    }
  );
});
