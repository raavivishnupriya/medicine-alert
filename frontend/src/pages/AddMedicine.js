import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../styles/components/Navbar";

function AddMedicine() {
  const navigate = useNavigate();

  const [medicine, setMedicine] = useState({
    medicine_name: "",
    manufacturer: "",
    batch_number: "",
    expiry_date: "",
    quantity: ""
  });

  const handleChange = (e) => {
    setMedicine({
      ...medicine,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/medicine", {
        user_id: 1,
        medicine_name: medicine.medicine_name,
        manufacturer: medicine.manufacturer,
        batch_number: medicine.batch_number,
        expiry_date: medicine.expiry_date,
        quantity: Number(medicine.quantity)
      });

      alert("Medicine Added Successfully!");

      navigate("/medicines");

    } catch (error) {
      console.error("Error adding medicine:", error);
      alert("Failed to Add Medicine");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <div className="card shadow mx-auto" style={{ maxWidth: "600px" }}>

          <div className="card-header bg-success text-white text-center">
            <h2>Add New Medicine</h2>
          </div>

          <div className="card-body">

            <form onSubmit={handleSubmit}>

              {/* Medicine Name */}
              <div className="mb-3">
                <label className="form-label">
                  Medicine Name
                </label>

                <input
                  type="text"
                  name="medicine_name"
                  className="form-control"
                  value={medicine.medicine_name}
                  onChange={handleChange}
                  placeholder="Enter medicine name"
                  required
                />
              </div>

              {/* Manufacturer */}
              <div className="mb-3">
                <label className="form-label">
                  Manufacturer
                </label>

                <input
                  type="text"
                  name="manufacturer"
                  className="form-control"
                  value={medicine.manufacturer}
                  onChange={handleChange}
                  placeholder="Enter manufacturer"
                  required
                />
              </div>

              {/* Batch Number */}
              <div className="mb-3">
                <label className="form-label">
                  Batch Number
                </label>

                <input
                  type="text"
                  name="batch_number"
                  className="form-control"
                  value={medicine.batch_number}
                  onChange={handleChange}
                  placeholder="Enter batch number"
                  required
                />
              </div>

              {/* Expiry Date */}
              <div className="mb-3">
                <label className="form-label">
                  Expiry Date
                </label>

                <input
                  type="date"
                  name="expiry_date"
                  className="form-control"
                  value={medicine.expiry_date}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Quantity */}
              <div className="mb-3">
                <label className="form-label">
                  Quantity
                </label>

                <input
                  type="number"
                  name="quantity"
                  className="form-control"
                  value={medicine.quantity}
                  onChange={handleChange}
                  placeholder="Enter quantity"
                  min="1"
                  required
                />
              </div>

              {/* Buttons */}
              <div className="d-flex justify-content-between">

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate(-1)}
                >
                  ← Back
                </button>

                <button
                  type="submit"
                  className="btn btn-success"
                >
                  💊 Add Medicine
                </button>

              </div>

            </form>

          </div>
        </div>

      </div>
    </>
  );
}

export default AddMedicine;