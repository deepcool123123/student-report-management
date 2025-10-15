import React, { useEffect, useState } from "react";

function ParentDashboard() {
  const [students, setStudents] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("http://localhost:5000/api/students", { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => res.json())
      .then(setStudents);
  }, [token]);

  return (
    <div className="dashboard">
      <h2>Parent Dashboard</h2>
      <table className="student-table">
        <thead>
          <tr>
            <th>Name</th><th>Class</th><th>Roll No</th>
            <th>Tamil</th><th>English</th><th>Maths</th><th>Science</th><th>Social Science</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.student_id}>
              <td>{s.name}</td><td>{s.class}</td><td>{s.roll_no}</td>
              <td>{s.tamil}</td><td>{s.english}</td><td>{s.maths}</td><td>{s.science}</td><td>{s.social_science}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

 export default ParentDashboard;

