const bcrypt = require("bcryptjs");
const mysql = require("mysql2");

// Set up your MySQL connection
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

connection.connect((err) => {
  if (err) throw err;
  console.log("Connected to the database!");

  // Fetch all users with plaintext passwords
  connection.query(
    "SELECT id, password FROM class_teacher",
    async (err, users) => {
      if (err) throw err;

      for (const user of users) {
        const hashedPassword = await bcrypt.hash(user.password, 10); // Hash the plaintext password
        connection.query(
          "UPDATE class_teacher SET password = ? WHERE id = ?",
          [hashedPassword, user.id],
          (err) => {
            if (err) throw err;
            console.log(`Password for user ID ${user.id} hashed successfully!`);
          }
        );
      }
      console.log("All passwords have been hashed!");
      connection.end();
    }
  );
});
