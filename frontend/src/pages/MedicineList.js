import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../styles/components/Navbar";

function MedicineList() {
  const [medicines, setMedicines] = useState([]);
  const navigate = useNavigate();

  // Get medicines from backend
  const fetchMedicines = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/medicine"
      );

      setMedicines(response.data);
    } catch (error) {
      console.error("Error fetching medicines:", error);
      alert("Failed to load medicines");
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  // Delete medicine
  const deleteMedicine = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this medicine?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:5000/api/medicine/${id}`
      );

      alert("Medicine Deleted Successfully!");

      fetchMedicines();
    } catch (error) {
      console.error("Error deleting medicine:", error);
      alert("Failed to delete medicine");
    }
  };

  // Check medicine status
  const getStatus = (expiryDate) => {
    const today = new Date();
    const expiry = new Date(expiryDate);

    if (expiry < today) {
      return {
        text: "❌ Expired",
        className: "text-danger fw-bold"
      };
    }

    const difference =
      expiry.getTime() - today.getTime();

    const days =
      Math.ceil(difference / (1000 * 60 * 60 * 24));

    if (days <= 30) {
      return {
        text: "⚠️ Expiring Soon",
        className: "text-warning fw-bold"
      };
    }

    return {
      text: "✅ Safe",
      className: "text-success fw-bold"
    };
  };

  return (
    <>
      <Navbar />

      <div className="container mt-5">

        {/* Page Heading */}
        <div className="d-flex justify-content-between align-items-center mb-4">

          <h1 className="text-primary">
            💊 Medicine List
          </h1>

          <Link
            to="/add-medicine"
            className="btn btn-success"
          >
            + Add Medicine
          </Link>

        </div>

        {/* Medicine Table */}
        <div className="card shadow">

          <div className="card-body">

            {medicines.length === 0 ? (
              <div className="text-center p-5">
                <h4>No medicines found</h4>

                <p className="text-muted">
                  Add your first medicine to the list.
                </p>

                <Link
                  to="/add-medicine"
                  className="btn btn-success"
                >
                  + Add Medicine
                </Link>
              </div>
            ) : (

              <div className="table-responsive">

                <table className="table table-bordered table-hover align-middle">

                  <thead className="table-primary">

                    <tr>
                      <th>ID</th>
                      <th>Medicine Name</th>
                      <th>Manufacturer</th>
                      <th>Batch No</th>
                      <th>Quantity</th>
                      <th>Expiry Date</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>

                  </thead>

                  <tbody>

                    {medicines.map((medicine) => {

                      const status = getStatus(
                        medicine.expiry_date
                      );

                      return (

                        <tr key={medicine.id}>

                          <td>
                            {medicine.id}
                          </td>

                          <td className="fw-bold">
                            {medicine.medicine_name}
                          </td>

                          <td>
                            {medicine.manufacturer}
                          </td>

                          <td>
                            {medicine.batch_number}
                          </td>

                          <td>
                            {medicine.quantity}
                          </td>

                          <td>
                            {new Date(
                              medicine.expiry_date
                            ).toLocaleDateString("en-IN")}
                          </td>

                          <td className={status.className}>
                            {status.text}
                          </td>

                          <td>

                            <Link
                              to={`/edit-medicine/${medicine.id}`}
                              className="btn btn-warning btn-sm me-2"
                            >
                              ✏️ Edit
                            </Link>

                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() =>
                                deleteMedicine(
                                  medicine.id
                                )
                              }
                            >
                              🗑️ Delete
                            </button>

                          </td>

                        </tr>

                      );
                    })}

                  </tbody>

                </table>

              </div>

            )}

          </div>

        </div>

        {/* Navigation Buttons */}
        <div className="d-flex justify-content-between mt-4">

          <button
            className="btn btn-secondary"
            onClick={() => navigate(-1)}
          >
            ← Back
          </button>

          <Link
            to="/dashboard"
            className="btn btn-primary"
          >
            Dashboard →
          </Link>

        </div>

      </div>
    </>
  );
}

export default MedicineList;