import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddCamera = () => {
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    price: "",
    quantity: "2",
    description: "",
    status: "available",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
        quantity: Number(formData.quantity),
      };

      const res = await axios.post("http://localhost:5000/api/cameras", payload);
      alert(res.data.message);

      setFormData({
        name: "",
        brand: "",
        price: "",
        quantity: "",
        description: "",
        status: "available",
      });
    } catch (err) {
      alert("Error adding camera: " + err.message);
    }
  };

  return (
    <div className="container-fluid">
      <div className="row min-vh-100">
        {/* Sidebar (same as HomePage) */}
        <aside className="col-md-2 bg-dark text-white p-3">
          <h2 className="mb-4">CameraRent</h2>
          <ul className="nav flex-column">
            {[
              { label: "Dashboard", path: "/dashboard" },
              { label: "Manage Cameras", path: "/manage" },
              { label: "Add Cameras", path: "/add-camera" },
              { label: "Bookings", path: "/bookings" },
              { label: "Customers", path: "/customers" },
              { label: "Reports", path: "/reports" },
            ].map((item, index) => (
              <li className="nav-item mb-2" key={index}>
                <a
                  className={`nav-link ${
                    item.path === "/add-camera"
                      ? "bg-secondary rounded text-white"
                      : "text-white"
                  }`}
                  href="#"
                  onClick={() => navigate(item.path)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Content */}
        <main className="col-md-10 p-4">
          <h1 className="mb-4">➕ Add New Camera</h1>

          <div className="card p-4 shadow-sm">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Camera Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Brand</label>
                <input
                  type="text"
                  name="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Price Per Day (₹)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Quantity Available</label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  className="form-control"
                ></textarea>
              </div>
              <div className="mb-4">
                <label className="form-label">Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="available">Available</option>
                  <option value="unavailable">Unavailable</option>
                </select>
              </div>
              <div className="d-flex gap-3">
                <button type="submit" className="btn btn-primary">
                  Save Camera
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate("/dashboard")}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AddCamera;
