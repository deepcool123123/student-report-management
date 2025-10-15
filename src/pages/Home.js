
import React from "react";

function Home() {
  const role = localStorage.getItem("role");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome to Student Report Management</h1>
      <p>You are logged in as: <b>{role}</b></p>
    </div>
  );
}

export default Home;

