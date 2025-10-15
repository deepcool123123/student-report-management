import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import TeacherDashboard from "./pages/TeacherDashboard";
import ParentDashboard from "./pages/ParentDashboard";
import Home from "./pages/Home";
import Layout from "./components/Layout"; // 👈 new layout

function App() {
  const role = localStorage.getItem("role");

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        
        {/* Wrap pages with Layout */}
        <Route path="/home" element={<Layout><Home /></Layout>} />
        <Route
          path="/teacher"
          element={role === "teacher" ? <Layout><TeacherDashboard /></Layout> : <Navigate to="/" />}
        />
        <Route
          path="/parent"
          element={role === "parent" ? <Layout><ParentDashboard /></Layout> : <Navigate to="/" />}
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


