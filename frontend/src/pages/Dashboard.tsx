import React from "react";

const Dashboard: React.FC = () => {
  const token = localStorage.getItem("token");

  return (
    <div>
      <h1>Dashboard</h1>
      {token ? <p>Welcome! You are logged in ✅</p> : <p>Please login</p>}
    </div>
  );
};

export default Dashboard;
