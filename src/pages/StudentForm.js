// // import React, { useState, useEffect } from "react";
// // import "./TeacherDashboard.css"; // use same CSS for simplicity

// // function StudentForm({ student, onClose }) {
// //   const [form, setForm] = useState({
// //     name: "",
// //     class: "",
// //     roll_no: "",
// //     tamil: "",
// //     english: "",
// //     maths: "",
// //     science: "",
// //     social_science: "",
// //   });

// //   const token = localStorage.getItem("token");

// //   useEffect(() => {
// //     if (student) setForm(student); // prefill form for edit
// //   }, [student]);

// //   const handleChange = (e) => {
// //     setForm({ ...form, [e.target.name]: e.target.value });
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();

// //     const url = student
// //       ? `http://localhost:5000/api/students/${student.student_id}`
// //       : "http://localhost:5000/api/students";

// //     fetch(url, {
// //       method: student ? "PUT" : "POST",
// //       headers: {
// //         "Content-Type": "application/json",
// //         Authorization: `Bearer ${token}`,
// //       },
// //       body: JSON.stringify(form),
// //     })
// //       .then((res) => res.json())
// //       .then(() => onClose()) // close form after submit
// //       .catch((err) => {
// //         console.error(err);
// //         alert("Error saving student");
// //       });
// //   };

// //   return (
// //     <div className="student-form-container">
// //       <h3>{student ? "Edit Student" : "Add Student"}</h3>
// //       <form onSubmit={handleSubmit}>
// //         {[
// //           "name",
// //           "class",
// //           "roll_no",
// //           "tamil",
// //           "english",
// //           "maths",
// //           "science",
// //           "social_science",
// //         ].map((field) => (
// //           <div className="form-group" key={field}>
// //             <label>{field.replace("_", " ").toUpperCase()}</label>
// //             <input
// //               name={field}
// //               value={form[field]}
// //               onChange={handleChange}
// //               required
// //             />
// //           </div>
// //         ))}

// //         <button type="submit">{student ? "Update" : "Add"} Student</button>
// //         <button
// //           type="button"
// //           onClick={onClose}
// //           style={{ marginLeft: "10px" }}
// //         >
// //           Cancel
// //         </button>
// //       </form>
// //     </div>
// //   );
// // }

// // export default StudentForm;

// import React, { useState, useEffect } from "react";
// import "./TeacherDashboard.css";

// function StudentForm({ student, onClose }) {
//   const [form, setForm] = useState({
//     name: "",
//     class: "",
//     roll_no: "",
//     tamil: "",
//     english: "",
//     maths: "",
//     science: "",
//     social_science: "",
//   });

//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     if (student) setForm(student); // prefill form if editing
//   }, [student]);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const url = student
//       ? `http://localhost:5000/api/students/${student.student_id}`
//       : "http://localhost:5000/api/students";

//     fetch(url, {
//       method: student ? "PUT" : "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//       body: JSON.stringify(form),
//     })
//       .then((res) => res.json())
//       .then(() => onClose()) // close form after submit
//       .catch((err) => {
//         console.error(err);
//         alert("Error saving student");
//       });
//   };

//   return (
//     <div className="student-form-container">
//       <h3>{student ? "Edit Student" : "Add Student"}</h3>

//       <form onSubmit={handleSubmit}>
//         {[
//           "name",
//           "class",
//           "roll_no",
//           "tamil",
//           "english",
//           "maths",
//           "science",
//           "social_science",
//         ].map((field) => (
//           <div className="form-group" key={field}>
//             <label>{field.replace("_", " ").toUpperCase()}</label>
//             <input
//               type="text"
//               name={field}
//               value={form[field]}
//               onChange={handleChange}
//               required
//             />
//           </div>
//         ))}

//         <div className="form-buttons">
//           <button type="submit" className="btn-primary">
//             {student ? "Update" : "Add"} Student
//           </button>
//           <button
//             type="button"
//             className="btn-secondary"
//             onClick={onClose}
//           >
//             Cancel
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }

// export default StudentForm;

import React, { useState, useEffect } from "react";
import "./TeacherDashboard.css";

function StudentForm({ student, onClose }) {
  const [form, setForm] = useState({
    name: "",
    class: "",
    roll_no: "",
    tamil: "",
    english: "",
    maths: "",
    science: "",
    social_science: "",
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (student) setForm(student); // pre-fill for editing
  }, [student]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const url = student
      ? `http://localhost:5000/api/students/${student.student_id}`
      : "http://localhost:5000/api/students";

    fetch(url, {
      method: student ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then(() => onClose()) // close and refresh
      .catch((err) => {
        console.error(err);
        alert("Error saving student");
      });
  };

  return (
    <div className="student-form-container">
      <h3>{student ? "Edit Student" : "Add Student"}</h3>
      <form onSubmit={handleSubmit}>
        {[
          "name",
          "class",
          "roll_no",
          "tamil",
          "english",
          "maths",
          "science",
          "social_science",
        ].map((field) => (
          <div className="form-group" key={field}>
            <label>{field.replace("_", " ").toUpperCase()}</label>
            <input
              type="text"
              name={field}
              value={form[field]}
              onChange={handleChange}
              required
            />
          </div>
        ))}

        <div className="form-buttons">
          <button type="submit">{student ? "Update" : "Add"} Student</button>
          <button type="button" onClick={onClose} style={{ marginLeft: "10px" }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default StudentForm;
