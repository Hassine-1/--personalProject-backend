const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const userRoutes = require("./src/routes/user");
const opeRoutes = require("./src/routes/ope");
const app = express();
require("dotenv").config();

app.use(cors());
app.use(express.json());
app.use("/", userRoutes);
app.use("/", opeRoutes);
// connection MySQL
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) {
    console.log("DB error", err);
  } else {
    console.log("MySQL connected");
  }
});

// test route
app.get("/", (req, res) => {
  res.send("Backend is working");
});

app.listen(3001, () => {
  console.log("Server running on port 3001");
});