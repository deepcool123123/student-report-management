const express = require("express");
const db = require("../db");
const auth = require("../middleware/auth");

const router = express.Router();

// ✅ Get all students
router.get("/", auth, (req, res) => {
  db.query("SELECT * FROM students", (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

// ✅ Add student
router.post("/", auth, (req, res) => {
  if (req.user.role !== "teacher") return res.status(403).json({ message: "Forbidden" });

  const { name, class: studentClass, roll_no, tamil, english, maths, science, social_science } = req.body;
  db.query(
    `INSERT INTO students (name, class, roll_no, tamil, english, maths, science, social_science) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [name, studentClass, roll_no, tamil, english, maths, science, social_science],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ id: result.insertId, name, class: studentClass, roll_no, tamil, english, maths, science, social_science });
    }
  );
});

// ✅ Update student
router.put("/:id", auth, (req, res) => {
  if (req.user.role !== "teacher") return res.status(403).json({ message: "Forbidden" });

  const { id } = req.params;
  const { name, class: studentClass, roll_no, tamil, english, maths, science, social_science } = req.body;

  db.query(
    `UPDATE students 
     SET name=?, class=?, roll_no=?, tamil=?, english=?, maths=?, science=?, social_science=? 
     WHERE student_id=?`,
    [name, studentClass, roll_no, tamil, english, maths, science, social_science, id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ id, name, class: studentClass, roll_no, tamil, english, maths, science, social_science });
    }
  );
});

// ✅ Delete student
router.delete("/:id", auth, (req, res) => {
  if (req.user.role !== "teacher") return res.status(403).json({ message: "Forbidden" });

  db.query("DELETE FROM students WHERE student_id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Deleted" });
  });
});

module.exports = router;
