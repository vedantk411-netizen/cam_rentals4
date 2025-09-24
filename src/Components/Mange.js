import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faPen, faTrash } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';

const CameraStatus = ({ status }) => {
  let badgeClass = '';
  switch (status) {
    case 'Available':
      badgeClass = 'bg-success';
      break;
    case 'Unavailable':
      badgeClass = 'bg-danger';
      break;
    case 'In Service':
      badgeClass = 'bg-warning text-dark';
      break;
    default:
      badgeClass = 'bg-secondary';
  }

  return <span className={`badge ${badgeClass}`}>{status}</span>;
};

const ManageCameras = () => {
  const [cameras, setCameras] = useState([]);

  // Fetch cameras from MongoDB
  useEffect(() => {
    fetchCameras();
  }, []);

  const fetchCameras = () => {
    axios
      .get("http://localhost:5000/api/cameras")
      .then((res) => setCameras(res.data))
      .catch((err) => console.error("Error fetching cameras:", err));
  };

  // ✅ Delete function
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this camera?")) {
      try {
        await axios.delete(`http://localhost:5000/api/cameras/${id}`);
        setCameras(cameras.filter((camera) => camera._id !== id)); // remove from UI
        alert("Camera deleted successfully!");
      } catch (err) {
        alert("Error deleting camera: " + err.message);
      }
    }
  };

  return (
    <div className="d-flex min-vh-100 bg-light">
      {/* Sidebar */}
      <aside className="bg-dark text-white p-3" style={{ width: "250px" }}>
        <h2 className="fw-bold mb-4">CameraRent</h2>
        <nav>
          <ul className="nav flex-column">
            <li className="nav-item mb-2">
              <a href="/Home" className="nav-link text-white">Dashboard</a>
            </li>
            <li className="nav-item mb-2">
              <a href="/manage" className="nav-link text-white">Manage Cameras</a>
            </li>
            <li className="nav-item mb-2">
              <a href="/add" className="nav-link bg-secondary rounded text-white">Add Camera</a>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-grow-1 p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1>Manage Cameras</h1>
          <div>
            <a href="/add" className="btn btn-primary me-3">
              <FontAwesomeIcon icon={faPlus} className="me-2" /> Add New Camera
            </a>
            <input type="text" placeholder="Search camera..." className="form-control d-inline-block w-auto" />
          </div>
        </div>

        <div className="card p-3 shadow-sm">
          <div className="table-responsive">
            <table className="table table-bordered table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Brand</th>
                  <th>Price/Day</th>
                  <th>Quantity</th>
                  <th>Status</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {cameras.length > 0 ? (
                  cameras.map((camera, index) => (
                    <tr key={camera._id}>
                      <td>{index + 1}</td>
                      <td className="fw-semibold">{camera.name}</td>
                      <td>{camera.brand}</td>
                      <td>{camera.price}</td>
                      <td>{camera.quantity}</td>
                      <td><CameraStatus status={camera.status} /></td>
                      <td className="text-end">
                        <button className="btn btn-warning btn-sm me-2">
                          <FontAwesomeIcon icon={faPen} />
                        </button>
                        <button 
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(camera._id)} // ✅ Delete button
                        >
                          <FontAwesomeIcon icon={faTrash} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center">No cameras found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ManageCameras;
