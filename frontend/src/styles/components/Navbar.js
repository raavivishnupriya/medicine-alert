import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark">
      <div className="container-fluid">

        <Link className="navbar-brand" to="/">
          💊 Medicine Expiry Alert
        </Link>

        <div className="d-flex gap-2">

          <Link to="/" className="btn btn-light btn-sm">
            Home
          </Link>

          <Link to="/dashboard" className="btn btn-light btn-sm">
            Dashboard
          </Link>

          <Link to="/medicines" className="btn btn-light btn-sm">
            Medicines
          </Link>

          <Link to="/add-medicine" className="btn btn-warning btn-sm">
            + Add Medicine
          </Link>

          <Link to="/login" className="btn btn-success btn-sm">
            Login
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;