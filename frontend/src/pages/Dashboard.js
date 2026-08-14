import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const logout = () => {
    navigate("/login");
  };

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">
        💊 Medicine Expiry Alert Dashboard
      </h2>

      <div className="d-flex justify-content-center flex-wrap gap-3">

        <button
          className="btn btn-secondary"
          onClick={() => navigate(-1)}
        >
          ⬅ Back
        </button>

        <Link to="/dashboard">
          <button className="btn btn-primary">
            🏠 Home
          </button>
        </Link>

        <Link to="/add-medicine">
          <button className="btn btn-success">
            ➕ Add Medicine
          </button>
        </Link>

        <Link to="/medicines">
          <button className="btn btn-warning">
            📋 View Medicines
          </button>
        </Link>

        <button
          className="btn btn-danger"
          onClick={logout}
        >
          🚪 Logout
        </button>

      </div>

    </div>
  );
}

export default Dashboard;