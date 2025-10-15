const express = require("express");
const router = express.Router();
const db = require("../db");
const jwt = require("jsonwebtoken");

// ✅ Login API
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE username = ?",
    [username],
    (err, results) => {
      if (err) return res.status(500).json({ message: "Database error", error: err });
      if (results.length === 0) return res.status(400).json({ message: "User not found" });

      const user = results[0];

      // ✅ Compare plain password (not hashed)
      if (password !== user.password) {
        return res.status(400).json({ message: "Wrong password" });
      }

      // ✅ Generate JWT token
      const token = jwt.sign(
        { id: user.user_id, role: user.role },
        "secret123", // secret key
        { expiresIn: "1h" }
      );

      res.json({ token, role: user.role });
    }
  );
});

// ✅ Register new user (optional, for testing)
router.post("/register", (req, res) => {
  const { username, password, role } = req.body;

  if (!username || !password || !role) {
    return res.status(400).json({ message: "All fields required" });
  }

  db.query(
    "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
    [username, password, role],
    (err, result) => {
      if (err) return res.status(500).json({ message: "Error creating user", error: err });

      res.json({ message: "User registered successfully", userId: result.insertId });
    }
  );
});

module.exports = router;
