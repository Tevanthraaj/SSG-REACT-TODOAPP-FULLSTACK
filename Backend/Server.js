const express = require("express");
const mysql = require("mysql");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(bodyParser.json());
app.use(cors());
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "password",
  database: "todo_app",
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Connected to database.");
  }
});

app.post("/add_task", (req, res) => {
  const { task, createdat, dueat } = req.body;
  const sql = "INSERT INTO tasks (task,createdat,dueat) values (?,?,?)";
  db.query(sql, [task, createdat, dueat], (err, result) => {
    if (err) {
      console.error("Error inserting task:", err);
      res.status(500).send("Error inserting task");
    } else {
      res.status(200).send("Task added successfully");
    }
  });
});

app.get("/show_task", (req, res) => {
  const sql = "SELECT * from tasks";
  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error fetching tasks:", err);
      res.status(500).send("Error fetching tasks");
    } else {
      res.status(200).json(result);
    }
  });
});

app.put("/update_task/:id", (req, res) => {
  const { id } = req.params;
  const { task, createdat, dueat } = req.body;
  const sql = "UPDATE tasks SET task=?, createdat=?, dueat=? WHERE id=?";
  db.query(sql, [task, createdat, dueat, id], (err, result) => {
    if (err) {
      console.error("Error updating task:", err);
      res.status(500).send("Error updating task");
    } else {
      res.status(200).send("Task updated successfully");
    }
  });
});

app.delete("/delete_task/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM tasks WHERE id=?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error deleting Task:", err);
      res.status(500).send("Error deleting Task");
    } else {
      res.status(200).send("Task deleted successfully");
    }
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
