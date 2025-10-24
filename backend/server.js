const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
    host: "localhost",
    port: 3306,
    user: "root",
    password: "",
    database: "praktikum_web",
});

db.connect((err) => {
    if (err) {
        console.error("Error connecting to MySQL:", err);
    } else {
        console.log("Connected to MySQL!");
    }
});

app.get("/students", (req, res) => {
    db.query("SELECT * FROM students", (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
});

app.post("/students", (req, res) => {
    console.log("Request body:", req.body);

    const { nim, name } = req.body;

    if (!nim || !name) {
        console.error("Missing fields in request body");
        return res.status(400).json({ error: "NIM and Name are required" });
    }

    db.query("INSERT INTO students (nim, name) VALUES (?, ?)", [nim, name], (err, result) => {
        if (err) {
            console.error("Database error:", err);
            return res.status(500).json({ error: "Database error", details: err.message });
        }
        res.status(201).json({ id: result.insertId, nim, name });
    });
});

app.put("/students/:id", (req, res) => {
    const { id } = req.params;
    const { nim, name } = req.body;

    if (!nim || !name) {
        return res.status(400).json({ error: "NIM and Name are required" });
    }

    db.query("UPDATE students SET nim = ?, name = ? WHERE id = ?", [nim, name, id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ id, nim, name });
    });
});

app.delete("/students/:id", (req, res) => {
    const { id } = req.params;

    db.query("DELETE FROM students WHERE id = ?", [id], (err) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(204).send();
    });
});

const PORT = 5000;

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));