import React, { useState } from "react";
import axios from "axios";

const PhotographerRegister = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    specialization: "",
    portfolioUrl: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/photographers",
        formData,
        { headers: { "Content-Type": "application/json" } }
      );
      alert("Photographer registered successfully!");
      setFormData({ name: "", email: "", phone: "", specialization: "", portfolioUrl: "" });
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Failed to register");
    }
  };

  return (
    <div className="container py-5">
      <h4 className="fw-bold mb-5 text-center">📸 Register Photographer</h4>

      <div className="card shadow-sm p-4 rounded-4 mx-auto" style={{ maxWidth: "600px" }}>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="form-control form-control-lg"
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="form-control form-control-lg"
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
              className="form-control form-control-lg"
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="text"
              name="specialization"
              placeholder="Specialization (e.g., Wedding, Nature)"
              value={formData.specialization}
              onChange={handleChange}
              className="form-control form-control-lg"
            />
          </div>

          <div className="mb-3">
            <input
              type="text"
              name="portfolioUrl"
              placeholder="Portfolio URL"
              value={formData.portfolioUrl}
              onChange={handleChange}
              className="form-control form-control-lg"
            />
          </div>

          <button className="btn btn-primary btn-lg w-100 mt-3">Register</button>
        </form>
      </div>
    </div>
  );
};

export default PhotographerRegister;
