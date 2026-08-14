import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="hero">
      <h1>💊 Medicine Expiry Alert System</h1>
      <p>Manage medicines and receive expiry alerts.</p>

      <div className="hero-buttons">
        <Link to="/register">
          <button>Get Started</button>
        </Link>

        <Link to="/login">
          <button>Login</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;