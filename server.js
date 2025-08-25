const express = require("express");
const bodyParser = require("body-parser");
const mysql = require("mysql2");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());

// Database Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",        // default user in XAMPP
  password: "",        // default is empty (leave blank unless you set a password)
  database: "gamesdb"
});

db.connect(err => {
  if (err) throw err;
  console.log("✅ Connected to MySQL Database");
});

// CREATE (Add Game)
app.post("/games", (req, res) => {
  const { title, genre, platform, release_year, rating } = req.body;
  const sql = "INSERT INTO games (title, genre, platform, release_year, rating) VALUES (?,?,?,?,?)";
  db.query(sql, [title, genre, platform, release_year, rating], (err, result) => {
    if (err) throw err;
    res.json({ id: result.insertId, title, genre, platform, release_year, rating });
  });
});

// READ (All Games)
app.get("/games", (req, res) => {
  db.query("SELECT * FROM games", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

// READ (Single Game)
app.get("/games/:id", (req, res) => {
  db.query("SELECT * FROM games WHERE id = ?", [req.params.id], (err, result) => {
    if (err) throw err;
    res.json(result[0]);
  });
});

// UPDATE
app.put("/games/:id", (req, res) => {
  const { title, genre, platform, release_year, rating } = req.body;
  const sql = "UPDATE games SET title=?, genre=?, platform=?, release_year=?, rating=? WHERE id=?";
  db.query(sql, [title, genre, platform, release_year, rating, req.params.id], (err, result) => {
    if (err) throw err;
    res.json({ updated: result.affectedRows });
  });
});

// DELETE
app.delete("/games/:id", (req, res) => {
  db.query("DELETE FROM games WHERE id=?", [req.params.id], (err, result) => {
    if (err) throw err;
    res.json({ deleted: result.affectedRows });
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🎮 Games API running at http://localhost:${PORT}`);
});
