import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav style={{ display: "flex", gap: "20px", padding: "10px", background: "#ddd" }}>
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/todos">Todos</Link>
      <button onClick={handleLogout}>Sign Out</button>
    </nav>
  );
};

export default Navbar;
