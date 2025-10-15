
import React, { useState, useEffect } from "react";
import StudentForm from "./StudentForm";
import "./TeacherDashboard.css";

function TeacherDashboard() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const token = localStorage.getItem("token");

  // Fetch all students
  const fetchStudents = () => {
    fetch("http://localhost:5000/api/students", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(setStudents)
      .catch(console.error);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Add student → show empty form
  const handleAdd = () => {
    setSelectedStudent(null);
    setShowForm(true);
  };

  // Edit student → show pre-filled form
  const handleEdit = (student) => {
    setSelectedStudent(student);
    setShowForm(true);
  };

  // Delete student
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    fetch(`http://localhost:5000/api/students/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(() => fetchStudents())
      .catch(console.error);
  };

  // Close form & reload list
  const handleFormClose = () => {
    setShowForm(false);
    fetchStudents();
  };

  return (
    <div className="teacher-dashboard">
      <h2>Teacher Dashboard</h2>

      {/* If form is active → show only form */}
      {showForm ? (
        <StudentForm student={selectedStudent} onClose={handleFormClose} />
      ) : (
        <>
          <button className="add-student-btn" onClick={handleAdd}>
            Add Student
          </button>

          <table className="student-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Class</th>
                <th>Roll No</th>
                <th>Tamil</th>
                <th>English</th>
                <th>Maths</th>
                <th>Science</th>
                <th>Social Science</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.student_id}>
                  <td>{s.name}</td>
                  <td>{s.class}</td>
                  <td>{s.roll_no}</td>
                  <td>{s.tamil}</td>
                  <td>{s.english}</td>
                  <td>{s.maths}</td>
                  <td>{s.science}</td>
                  <td>{s.social_science}</td>
                  <td>
                    <button onClick={() => handleEdit(s)}>Edit</button>
                    <button onClick={() => handleDelete(s.student_id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

export default TeacherDashboard;


