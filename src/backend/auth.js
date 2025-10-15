const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("./db");

const router = express.Router();

//  Register
router.post("/register", async (req, res) => {
  const { username, password, role } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
    [username, hashed, role],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "User registered" });
    }
  );
});

//  Login
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.query("SELECT * FROM users WHERE username=?", [username], async (err, rows) => {
    if (err || rows.length === 0) return res.status(400).json({ message: "Invalid credentials" });

    const user = rows[0];
    // const match = await bcrypt.compare(password, user.password);
    // if (!match) return res.status(400).json({ message: "Invalid credentials" });
    if (password !== user.password) {
        return res.status(400).json({ message: "Wrong password" });
      }
    const token = jwt.sign({ id: user.user_id, role: user.role }, "secretkey", { expiresIn: "1h" });
    res.json({ token, role: user.role });
  });
});

module.exports = router;
