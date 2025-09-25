// // import React, { useEffect, useState } from "react";
// // import axios from "axios";
// // import { FaSearch, FaCheckCircle, FaTimesCircle, FaTools } from "react-icons/fa";

// // const CameraStatus = ({ status }) => {
// //   let badgeClass = "status-badge secondary";
// //   let icon = null;

// //   switch (status) {
// //     case "Available":
// //       badgeClass = "status-badge success";
// //       icon = <FaCheckCircle className="me-1" />;
// //       break;
// //     case "Unavailable":
// //       badgeClass = "status-badge danger";
// //       icon = <FaTimesCircle className="me-1" />;
// //       break;
// //     case "In Service":
// //       badgeClass = "status-badge warning";
// //       icon = <FaTools className="me-1" />;
// //       break;
// //     default:
// //       badgeClass = "status-badge secondary";
// //   }

// //   return (
// //     <span className={`${badgeClass} d-inline-flex align-items-center`}>
// //       {icon} {status}
// //     </span>
// //   );
// // };

// // const UserCameras = () => {
// //   const [cameras, setCameras] = useState([]);
// //   const [search, setSearch] = useState("");
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);

// //   useEffect(() => {
// //     setLoading(true);
// //     axios
// //       .get("http://localhost:5000/api/cameras")
// //       .then((res) => {
// //         setCameras(res.data);
// //         setLoading(false);
// //       })
// //       .catch(() => {
// //         setError("Failed to fetch cameras.");
// //         setLoading(false);
// //       });
// //   }, []);

// //   const filteredCameras = cameras.filter(
// //     (camera) =>
// //       camera.name.toLowerCase().includes(search.toLowerCase()) ||
// //       camera.brand.toLowerCase().includes(search.toLowerCase())
// //   );

// //   if (loading) return <p className="text-center text-light mt-5">Loading cameras...</p>;
// //   if (error) return <p className="text-center text-danger mt-5">{error}</p>;

// //   return (
// //     <div className="dark-container">
// //       {/* Header */}
// //       <div className="text-center mb-5">
// //         <h2 className="fw-bold text-gradient">📷 Browse Cameras</h2>
// //         <div className="position-relative mx-auto mt-3" style={{ maxWidth: "400px" }}>
// //           <input
// //             type="text"
// //             placeholder="Search cameras..."
// //             className="search-bar ps-5"
// //             value={search}
// //             onChange={(e) => setSearch(e.target.value)}
// //           />
// //           <FaSearch
// //             className="position-absolute top-50 translate-middle-y text-muted"
// //             style={{ left: "15px", pointerEvents: "none" }}
// //           />
// //         </div>
// //       </div>

// //       {/* Camera Cards */}
// //       <div className="row g-4">
// //         {filteredCameras.length > 0 ? (
// //           filteredCameras.map((camera) => (
// //             <div className="col-sm-6 col-md-4 col-lg-3" key={camera._id}>
// //               <div className="card camera-card h-100">
// //                 <img
// //                   src={camera.image || "download.jpg"}
// //                   className="card-img-top"
// //                   alt={camera.name}
// //                   style={{ height: "180px", objectFit: "cover" }}
// //                 />
// //                 <div className="card-body d-flex flex-column">
// //                   <h5 className="card-title fw-bold text-white">{camera.name}</h5>
// //                   <p className="brand-text">{camera.brand}</p>
// //                   <p className="fw-semibold fs-5 text-warning">₹{camera.price} / day</p>
// //                   <p className="small text-light">Quantity: {camera.quantity}</p>
// //                   <CameraStatus status={camera.status} />
// //                   <div className="mt-auto">
// //                     <button
// //                       className={`btn w-100 mt-3 rounded-pill ${
// //                         camera.status === "Available" ? "btn-gradient" : "btn-disabled"
// //                       }`}
// //                       disabled={camera.status !== "Available"}
// //                     >
// //                       {camera.status === "Available" ? "Book Now" : "Not Available"}
// //                     </button>
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>
// //           ))
// //         ) : (
// //           <p className="text-center text-light">No cameras found.</p>
// //         )}
// //       </div>

// //       {/* Extra Styles */}
// //       <style>{`
// //         body {
// //           background: #0d0d0d !important;
// //         }
// //         .dark-container {
// //           background: #0d0d0d;
// //           color: #fff;
// //           min-height: 100vh;
// //           padding: 2rem;
// //           font-family: "Inter", sans-serif;
// //         }
// //         .text-gradient {
// //           background: linear-gradient(90deg, #ff6a00, #ee0979);
// //           -webkit-background-clip: text;
// //           -webkit-text-fill-color: transparent;
// //         }
// //         .search-bar {
// //           background: #1a1a1a;
// //           border: 1px solid #333;
// //           color: #fff;
// //           padding: 0.6rem 1rem;
// //           border-radius: 25px;
// //           width: 100%;
// //           outline: none;
// //           transition: border 0.3s, box-shadow 0.3s;
// //         }
// //         .search-bar:focus {
// //           border-color: #ff6a00;
// //           box-shadow: 0 0 8px rgba(255, 106, 0, 0.5);
// //         }
// //         .camera-card {
// //           background: #1a1a1a;
// //           border: 1px solid #222;
// //           border-radius: 12px;
// //           box-shadow: 0 4px 15px rgba(0,0,0,0.6);
// //           transition: transform 0.3s, box-shadow 0.3s;
// //           color: #fff;
// //         }
// //         .camera-card:hover {
// //           transform: translateY(-6px);
// //           box-shadow: 0 6px 20px rgba(255, 106, 0, 0.4);
// //           border-color: #ff6a00;
// //         }
// //         .status-badge {
// //           display: inline-flex;
// //           align-items: center;
// //           gap: 4px;
// //           font-size: 0.8rem;
// //           padding: 0.25rem 0.6rem;
// //           border-radius: 20px;
// //           font-weight: 500;
// //         }
// //         .status-badge.success {
// //           background: #1e4620;
// //           color: #4caf50;
// //         }
// //         .status-badge.danger {
// //           background: #4a1e1e;
// //           color: #f44336;
// //         }
// //         .status-badge.warning {
// //           background: #4a3b1e;
// //           color: #ffc107;
// //         }
// //         .status-badge.secondary {
// //           background: #2c2c2c;
// //           color: #aaa;
// //         }
// //         .btn-gradient {
// //           background: linear-gradient(135deg, #ff6a00, #ee0979);
// //           border: none;
// //           color: #fff;
// //           font-weight: bold;
// //           transition: opacity 0.3s, transform 0.2s;
// //         }
// //         .btn-gradient:hover {
// //           opacity: 0.9;
// //           transform: scale(1.02);
// //         }
// //         .btn-disabled {
// //           background: #444;
// //           color: #aaa;
// //           border: none;
// //           font-weight: bold;
// //         }
// //         /* Brand text forced white */
// //         .brand-text {
// //           color: #fff !important;
// //           opacity: 0.9;
// //           margin-bottom: 0.5rem;
// //         }
// //       `}</style>
// //     </div>
// //   );
// // };

// // export default UserCameras;



// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { FaSearch, FaCheckCircle, FaTimesCircle, FaTools } from "react-icons/fa";

// const CameraStatus = ({ status }) => {
//   let badgeClass = "status-badge secondary";
//   let icon = null;
//   const st = status.toLowerCase();

//   switch (st) {
//     case "available":
//       badgeClass = "status-badge success";
//       icon = <FaCheckCircle className="me-1" />;
//       break;
//     case "unavailable":
//       badgeClass = "status-badge danger";
//       icon = <FaTimesCircle className="me-1" />;
//       break;
//     case "in service":
//       badgeClass = "status-badge warning";
//       icon = <FaTools className="me-1" />;
//       break;
//     default:
//       badgeClass = "status-badge secondary";
//   }

//   return (
//     <span className={`${badgeClass} d-inline-flex align-items-center`}>
//       {icon} {status}
//     </span>
//   );
// };

// const UserCameras = () => {
//   const [cameras, setCameras] = useState([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     setLoading(true);
//     axios
//       .get("http://localhost:5000/api/cameras")
//       .then((res) => {
//         setCameras(res.data);
//         setLoading(false);
//       })
//       .catch(() => {
//         setError("Failed to fetch cameras.");
//         setLoading(false);
//       });
//   }, []);

//   const handleBookNow = (camera) => {
//     const name = prompt(`Enter your name to book ${camera.name}:`);
//     if (name && name.trim() !== "") {
//       alert(`Thank you, ${name}! The price for ${camera.name} is ₹${camera.price} per day.`);
//     }
//   };

//   const filteredCameras = cameras.filter(
//     (camera) =>
//       camera.name.toLowerCase().includes(search.toLowerCase()) ||
//       camera.brand.toLowerCase().includes(search.toLowerCase())
//   );

//   if (loading) return <p className="text-center text-light mt-5">Loading cameras...</p>;
//   if (error) return <p className="text-center text-danger mt-5">{error}</p>;

//   return (
//     <div className="dark-container">
//       {/* Header */}
//       <div className="text-center mb-5">
//         <h2 className="fw-bold text-gradient">📷 Browse Cameras</h2>
//         <div className="position-relative mx-auto mt-3" style={{ maxWidth: "400px" }}>
//           <input
//             type="text"
//             placeholder="Search cameras..."
//             className="search-bar ps-5"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//           <FaSearch
//             className="position-absolute top-50 translate-middle-y text-muted"
//             style={{ left: "15px", pointerEvents: "none" }}
//           />
//         </div>
//       </div>

//       {/* Camera Cards */}
//       <div className="row g-4">
//         {filteredCameras.length > 0 ? (
//           filteredCameras.map((camera) => (
//             <div className="col-sm-6 col-md-4 col-lg-3" key={camera._id}>
//               <div className="card camera-card h-100">
//                 <img
//                   src={camera.image || "download.jpg"}
//                   className="card-img-top"
//                   alt={camera.name}
//                   style={{ height: "180px", objectFit: "cover" }}
//                 />
//                 <div className="card-body d-flex flex-column">
//                   <h5 className="card-title fw-bold text-white">{camera.name}</h5>
//                   <p className="brand-text">{camera.brand}</p>
//                   <p className="fw-semibold fs-5 text-warning">₹{camera.price} / day</p>
//                   <p className="small text-light">Quantity: {camera.quantity}</p>
//                   <CameraStatus status={camera.status} />
//                   <div className="mt-auto">
//                     <button
//                       className="btn w-100 mt-3 rounded-pill btn-gradient"
//                       onClick={() => handleBookNow(camera)}
//                     >
//                       Book Now
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))
//         ) : (
//           <p className="text-center text-light">No cameras found.</p>
//         )}
//       </div>

//       {/* Styles */}
//       <style>{`
//         .dark-container { background: #0d0d0d; color: #fff; min-height: 100vh; padding: 2rem; }
//         .text-gradient { background: linear-gradient(90deg, #ff6a00, #ee0979); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
//         .search-bar { background: #1a1a1a; border: 1px solid #333; color: #fff; padding: 0.6rem 1rem; border-radius: 25px; width: 100%; outline: none; }
//         .camera-card { background: #1a1a1a; border: 1px solid #222; border-radius: 12px; }
//         .status-badge { display: inline-flex; align-items: center; gap: 4px; font-size: 0.8rem; padding: 0.25rem 0.6rem; border-radius: 20px; font-weight: 500; }
//         .status-badge.success { background: #1e4620; color: #4caf50; }
//         .status-badge.danger { background: #4a1e1e; color: #f44336; }
//         .status-badge.warning { background: #4a3b1e; color: #ffc107; }
//         .status-badge.secondary { background: #2c2c2c; color: #aaa; }
//         .btn-gradient { background: linear-gradient(135deg, #ff6a00, #ee0979); border: none; color: #fff; font-weight: bold; }
//       `}</style>
//     </div>
//   );
// };

// export default UserCameras;



import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaSearch, FaCheckCircle, FaTimesCircle, FaTools } from "react-icons/fa";

const CameraStatus = ({ status }) => {
  let badgeClass = "status-badge secondary";
  let icon = null;
  const st = status.toLowerCase();

  switch (st) {
    case "available":
      badgeClass = "status-badge success";
      icon = <FaCheckCircle className="me-1" />;
      break;
    case "unavailable":
      badgeClass = "status-badge danger";
      icon = <FaTimesCircle className="me-1" />;
      break;
    case "in service":
      badgeClass = "status-badge warning";
      icon = <FaTools className="me-1" />;
      break;
    default:
      badgeClass = "status-badge secondary";
  }

  return (
    <span className={`${badgeClass} d-inline-flex align-items-center`}>
      {icon} {status}
    </span>
  );
};

const UserCameras = () => {
  const [cameras, setCameras] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch cameras from backend
  useEffect(() => {
    setLoading(true);
    axios
      .get("http://localhost:5000/api/cameras")
      .then((res) => {
        setCameras(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch cameras.");
        setLoading(false);
      });
  }, []);

  // Handle booking
  const handleBookNow = async (camera) => {
    const customerName = prompt(`Enter your name to book ${camera.name}:`);
    if (!customerName || customerName.trim() === "") return;

    try {
      // POST request to backend bookings route
      await axios.post("http://localhost:5000/api/bookings", {
        cameraId: camera._id,
        customerName,
      });

      alert(`Booking successful!\n${customerName}, the price for ${camera.name} is ₹${camera.price} per day.`);

      // Update camera quantity and status locally
      setCameras((prev) =>
        prev.map((c) =>
          c._id === camera._id
            ? {
                ...c,
                quantity: c.quantity - 1,
                status: c.quantity - 1 === 0 ? "Unavailable" : "Available",
              }
            : c
        )
      );
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Booking failed!");
    }
  };

  const filteredCameras = cameras.filter(
    (camera) =>
      camera.name.toLowerCase().includes(search.toLowerCase()) ||
      camera.brand.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="text-center text-light mt-5">Loading cameras...</p>;
  if (error) return <p className="text-center text-danger mt-5">{error}</p>;

  return (
    <div className="dark-container">
      {/* Header */}
      <div className="text-center mb-5">
        <h2 className="fw-bold text-gradient">📷 Browse Cameras</h2>
        <div className="position-relative mx-auto mt-3" style={{ maxWidth: "400px" }}>
          <input
            type="text"
            placeholder="Search cameras..."
            className="search-bar ps-5"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <FaSearch
            className="position-absolute top-50 translate-middle-y text-muted"
            style={{ left: "15px", pointerEvents: "none" }}
          />
        </div>
      </div>

      {/* Camera Cards */}
      <div className="row g-4">
        {filteredCameras.length > 0 ? (
          filteredCameras.map((camera) => (
            <div className="col-sm-6 col-md-4 col-lg-3" key={camera._id}>
              <div className="card camera-card h-100">
                <img
                  src={camera.image || "download.jpg"}
                  className="card-img-top"
                  alt={camera.name}
                  style={{ height: "180px", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold text-white">{camera.name}</h5>
                  <p className="brand-text">{camera.brand}</p>
                  <p className="fw-semibold fs-5 text-warning">₹{camera.price} / day</p>
                  <p className="small text-light">Quantity: {camera.quantity}</p>
                  <CameraStatus status={camera.status} />
                  <div className="mt-auto">
                    <button
                      className="btn w-100 mt-3 rounded-pill btn-gradient"
                      onClick={() => handleBookNow(camera)}
                      disabled={camera.status.toLowerCase() !== "available"}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-light">No cameras found.</p>
        )}
      </div>

      {/* Styles */}
      <style>{`
        .dark-container { background: #0d0d0d; color: #fff; min-height: 100vh; padding: 2rem; }
        .text-gradient { background: linear-gradient(90deg, #ff6a00, #ee0979); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .search-bar { background: #1a1a1a; border: 1px solid #333; color: #fff; padding: 0.6rem 1rem; border-radius: 25px; width: 100%; outline: none; }
        .camera-card { background: #1a1a1a; border: 1px solid #222; border-radius: 12px; }
        .status-badge { display: inline-flex; align-items: center; gap: 4px; font-size: 0.8rem; padding: 0.25rem 0.6rem; border-radius: 20px; font-weight: 500; }
        .status-badge.success { background: #1e4620; color: #4caf50; }
        .status-badge.danger { background: #4a1e1e; color: #f44336; }
        .status-badge.warning { background: #4a3b1e; color: #ffc107; }
        .status-badge.secondary { background: #2c2c2c; color: #aaa; }
        .btn-gradient { background: linear-gradient(135deg, #ff6a00, #ee0979); border: none; color: #fff; font-weight: bold; }
        .btn-gradient:disabled { background: #444; color: #aaa; cursor: not-allowed; }
        .brand-text { color: #fff; opacity: 0.9; margin-bottom: 0.5rem; }
      `}</style>
    </div>
  );
};

export default UserCameras;
