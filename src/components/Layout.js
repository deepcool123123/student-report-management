
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Layout.css"; // custom styles

function Layout({ children }) {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <div className="layout">
      {/* Header */}
      <header className="header">
        <h2>Student Report Management</h2>
      </header>

      <div className="body">
        {/* Sidebar */}
        <aside className="sidebar">
          <ul>
            <li><Link to="/home">Home</Link></li>
            {role === "teacher" && <li><Link to="/teacher">Dashboard</Link></li>}
            {role === "parent" && <li><Link to="/parent">Dashboard</Link></li>}
            <li><button onClick={handleLogout}>Logout</button></li>
          </ul>
        </aside>

        {/* Main content */}
        <main className="main">{children}</main>
      </div>
    </div>
  );
}

export default Layout;

