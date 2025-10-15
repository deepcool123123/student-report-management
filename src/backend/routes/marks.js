const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/:student_id', (req,res)=>{
    const student_id = req.params.student_id;
    const query = `
        SELECT m.mark_id, s.subject_name, e.exam_name, m.score, m.grade
        FROM marks m
        JOIN subjects s ON m.subject_id = s.subject_id
        JOIN exams e ON m.exam_id = e.exam_id
        WHERE m.student_id=?`;
    db.query(query,[student_id], (err,results)=>{
        if(err) return res.status(500).json(err);
        res.json(results);
    });
});

router.post('/add', (req,res)=>{
    const {student_id,subject_id,exam_id,score,grade} = req.body;
    db.query('INSERT INTO marks (student_id,subject_id,exam_id,score,grade) VALUES (?,?,?,?,?)', [student_id,subject_id,exam_id,score,grade], (err,result)=>{
        if(err) return res.status(500).json(err);
        res.json({message:'Marks added', markId: result.insertId});
    });
});

module.exports = router;
