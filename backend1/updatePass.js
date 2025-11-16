const bcrypt = require("bcryptjs");
const mysql = require("mysql2");
require("dotenv").config();

// Set up MySQL connection
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});

// Change these values as needed
const username = "12a_11"; // replace with your actual TL username
const newPassword = "12a_11"; // replace with new password

async function updatePassword() {
  try {
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    connection.query(
      "UPDATE 12a_students SET password = ? WHERE username = ?",
      [hashedPassword, username],
      (err, result) => {
        if (err) throw err;

        if (result.affectedRows > 0) {
          console.log(`✅ Password updated successfully for ${username}`);
        } else {
          console.log(`⚠️ No user found with username: ${username}`);
        }
        connection.end();
      }
    );
  } catch (err) {
    console.error("Error:", err);
    connection.end();
  }
}

updatePassword();
