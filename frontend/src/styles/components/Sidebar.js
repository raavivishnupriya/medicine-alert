import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      className="bg-white shadow p-3"
      style={{
        width: "220px",
        minHeight: "100vh"
      }}
    >
      <h5 className="mb-4">Menu</h5>

      <div className="d-grid gap-2">

        <Link className="btn btn-primary" to="/dashboard">
          🏠 Dashboard
        </Link>

        <Link className="btn btn-success" to="/add-medicine">
          ➕ Add Medicine
        </Link>

        <Link className="btn btn-info text-white" to="/medicines">
          📋 Medicine List
        </Link>

        <Link className="btn btn-secondary" to="/login">
          🚪 Logout
        </Link>

      </div>
    </div>
  );
}

export default Sidebar;