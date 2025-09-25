// // // // import React, { useEffect, useState } from "react";
// // // // import { Bar } from "react-chartjs-2";
// // // // import {
// // // //   Chart as ChartJS,
// // // //   CategoryScale,
// // // //   LinearScale,
// // // //   BarElement,
// // // //   Title,
// // // //   Tooltip,
// // // //   Legend,
// // // // } from "chart.js";
// // // // import { useNavigate } from "react-router-dom";
// // // // import axios from "axios";

// // // // ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// // // // export default function HomePage() {
// // // //   const navigate = useNavigate();

// // // //   // States for dynamic data
// // // //   const [users, setUsers] = useState([]);
// // // //   const [cameras, setCameras] = useState([]);
// // // //   const [bookings, setBookings] = useState([]);
// // // //   const [notifications, setNotifications] = useState([]);

// // // //   useEffect(() => {
// // // //     // Fetch Users
// // // //     axios.get("http://localhost:5000/api/users")
// // // //       .then(res => setUsers(res.data))
// // // //       .catch(err => console.error("Users fetch error:", err));

// // // //     // Fetch Cameras
// // // //     axios.get("http://localhost:5000/api/cameras")
// // // //       .then(res => setCameras(res.data))
// // // //       .catch(err => console.error("Cameras fetch error:", err));

// // // //     // Fetch Bookings (if API exists)
// // // //     axios.get("http://localhost:5000/api/bookings")
// // // //       .then(res => setBookings(res.data))
// // // //       .catch(err => console.error("Bookings fetch error:", err));

// // // //     // Example notifications (replace with real API if available)
// // // //     setNotifications([
// // // //       "📢 5 cameras due for return today",
// // // //       "✅ Payment of ₹5,000 received from Neha",
// // // //       "📷 New camera added: Sony ZV-E1",
// // // //     ]);
// // // //   }, []);

// // // //   // Example Revenue Data (replace with backend aggregation later)
// // // //   const revenueData = {
// // // //     labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
// // // //     datasets: [
// // // //       {
// // // //         label: "Revenue (₹)",
// // // //         data: [20000, 30000, 25000, 40000, 45000, 50000, 75000],
// // // //         backgroundColor: "#0d6efd",
// // // //       },
// // // //     ],
// // // //   };

// // // //   return (
// // // //     <div className="container-fluid">
// // // //       <div className="row min-vh-100">
// // // //         {/* Sidebar */}
// // // //         <aside className="col-md-2 bg-dark text-white p-3">
// // // //           <h2 className="mb-4">CameraRent</h2>
// // // //           <ul className="nav flex-column">
// // // //             {[
// // // //               { label: "Dashboard", path: "/dashboard" },
// // // //               { label: "Manage Cameras", path: "/manage" },
// // // //               { label: "Add Cameras", path: "/add" },
// // // //               { label: "Bookings", path: "/bookings" },
// // // //               { label: "Customers", path: "/customers" },
// // // //               { label: "Reports", path: "/reports" },
// // // //             ].map((item, index) => (
// // // //               <li className="nav-item mb-2" key={index}>
// // // //                 <a
// // // //                   className="nav-link text-white"
// // // //                   href="#"
// // // //                   onClick={() => navigate(item.path)}
// // // //                 >
// // // //                   {item.label}
// // // //                 </a>
// // // //               </li>
// // // //             ))}
// // // //           </ul>
// // // //         </aside>

// // // //         {/* Main Content */}
// // // //         <main className="col-md-10 p-4">
// // // //           {/* Stats */}
// // // //           <div className="row mb-4">
// // // //             {[
// // // //               { title: "Total Cameras", value: cameras.length },
// // // //               { title: "Active Rentals", value: bookings.filter(b => b.status === "active").length },
// // // //               { title: "Pending Returns", value: bookings.filter(b => b.status === "pending").length, color: "text-warning" },
// // // //               { title: "Total Customers", value: users.length },
             
// // // //             ].map((card, i) => (
// // // //               <div className="col-md-3 mb-4" key={i}>
// // // //                 <div className="card text-center">
// // // //                   <div className="card-body">
// // // //                     <h6 className="card-subtitle mb-2 text-muted">{card.title}</h6>
// // // //                     <h4 className={`card-title ${card.color || ""}`}>{card.value}</h4>
// // // //                   </div>
// // // //                 </div>
// // // //               </div>
// // // //             ))}
// // // //           </div>

// // // //           {/* Quick Actions */}
// // // //           <div className="row mb-4">
// // // //             {[
// // // //               {
// // // //                 title: "➕ Add New Camera",
// // // //                 desc: "Quickly add new inventory",
// // // //                 class: "primary",
// // // //                 path: "/Add",
// // // //               },
// // // //               {
// // // //                 title: "📄 View All Bookings",
// // // //                 desc: "Manage current & past bookings",
// // // //                 class: "success",
// // // //                 path: "/bookings",
// // // //               },
// // // //               {
// // // //                 title: "👥 Manage Customers",
// // // //                 desc: "View and manage customer details",
// // // //                 class: "warning",
// // // //                 path: '/customers'
// // // //               },
// // // //             ].map((card, i) => (
// // // //               <div className="col-md-4 mb-3" key={i}>
// // // //                 <div
// // // //                   className={`card bg-${card.class} text-white`}
// // // //                   style={{ cursor: "pointer" }}
// // // //                   onClick={() => navigate(card.path)}
// // // //                 >
// // // //                   <div className="card-body">
// // // //                     <h5 className="card-title">{card.title}</h5>
// // // //                     <p className="card-text">{card.desc}</p>
// // // //                   </div>
// // // //                 </div>
// // // //               </div>
// // // //             ))}
// // // //           </div>

// // // //           {/* Revenue Chart & Notifications */}
// // // //           <div className="row mb-4">
// // // //             <div className="col-md-6 mb-3">
// // // //               <div className="card">
// // // //                 <div className="card-body">
// // // //                   <h5 className="card-title">Monthly Revenue</h5>
// // // //                   <Bar data={revenueData} />
// // // //                 </div>
// // // //               </div>
// // // //             </div>

// // // //             <div className="col-md-6 mb-3">
// // // //               <div className="card">
// // // //                 <div className="card-body">
// // // //                   <h5 className="card-title">Notifications</h5>
// // // //                   <ul className="list-group">
// // // //                     {notifications.map((note, i) => (
// // // //                       <li className="list-group-item" key={i}>{note}</li>
// // // //                     ))}
// // // //                   </ul>
// // // //                 </div>
// // // //               </div>
// // // //             </div>
// // // //           </div>

// // // //           {/* Customers & Top Cameras */}
// // // //           <div className="row">
// // // //             {/* Customers */}
// // // //             <div className="col-md-6 mb-3">
// // // //               <div className="card">
// // // //                 <div className="card-body">
// // // //                   <h5 className="card-title">Latest Customers</h5>
// // // //                   <table className="table">
// // // //                     <thead>
// // // //                       <tr>
// // // //                         <th>Name</th>
// // // //                         <th>Email</th>
// // // //                         <th>Joined</th>
// // // //                       </tr>
// // // //                     </thead>
// // // //                     <tbody>
// // // //                       {users.slice(-5).map((u, i) => (
// // // //                         <tr key={i}>
// // // //                           <td>{u.name}</td>
// // // //                           <td>{u.email}</td>
// // // //                           <td>{new Date(u.createdAt).toLocaleDateString()}</td>
// // // //                         </tr>
// // // //                       ))}
// // // //                     </tbody>
// // // //                   </table>
// // // //                 </div>
// // // //               </div>
// // // //             </div>

// // // //             {/* Top Cameras */}
// // // //             <div className="col-md-6 mb-3">
// // // //               <div className="card">
// // // //                 <div className="card-body">
// // // //                   <h5 className="card-title">Top Rented Cameras</h5>
// // // //                   <ul className="list-group">
// // // //                     {cameras.slice(0, 3).map((cam, i) => (
// // // //                       <li className="list-group-item d-flex justify-content-between" key={i}>
// // // //                         <span>{cam.model}</span>
// // // //                         <span className="fw-bold">{cam.rentals || 0} Rentals</span>
// // // //                       </li>
// // // //                     ))}
// // // //                   </ul>
// // // //                 </div>
// // // //               </div>
// // // //             </div>
// // // //           </div>
// // // //         </main>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }






// // // import React, { useEffect, useState } from "react";
// // // import { Bar } from "react-chartjs-2";
// // // import {
// // //   Chart as ChartJS,
// // //   CategoryScale,
// // //   LinearScale,
// // //   BarElement,
// // //   Title,
// // //   Tooltip,
// // //   Legend,
// // // } from "chart.js";
// // // import { useNavigate } from "react-router-dom";
// // // import axios from "axios";

// // // ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// // // export default function HomePage() {
// // //   const navigate = useNavigate();

// // //   // States for dynamic data
// // //   const [photographers, setPhotographers] = useState([]);
// // //   const [cameras, setCameras] = useState([]);
// // //   const [bookings, setBookings] = useState([]);
// // //   const [notifications, setNotifications] = useState([]);

// // //   useEffect(() => {
// // //     // Fetch Photographers
// // //     axios
// // //       .get("http://localhost:5000/api/photographers")
// // //       .then((res) => setPhotographers(res.data))
// // //       .catch((err) => console.error("Photographers fetch error:", err));

// // //     // Fetch Cameras
// // //     axios
// // //       .get("http://localhost:5000/api/cameras")
// // //       .then((res) => setCameras(res.data))
// // //       .catch((err) => console.error("Cameras fetch error:", err));

// // //     // Fetch Bookings
// // //     axios
// // //       .get("http://localhost:5000/api/bookings")
// // //       .then((res) => setBookings(res.data))
// // //       .catch((err) => console.error("Bookings fetch error:", err));

// // //     // Example notifications
// // //     setNotifications([
// // //       "📢 5 cameras due for return today",
// // //       "✅ Payment of ₹5,000 received from Neha",
// // //       "📷 New camera added: Sony ZV-E1",
// // //     ]);
// // //   }, []);

// // //   // Example Revenue Data (replace with backend aggregation later)
// // //   const revenueData = {
// // //     labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
// // //     datasets: [
// // //       {
// // //         label: "Revenue (₹)",
// // //         data: [20000, 30000, 25000, 40000, 45000, 50000, 75000],
// // //         backgroundColor: "#0d6efd",
// // //       },
// // //     ],
// // //   };

// // //   return (
// // //     <div className="container-fluid">
// // //       <div className="row min-vh-100">
// // //         {/* Sidebar */}
// // //         <aside className="col-md-2 bg-dark text-white p-3">
// // //           <h2 className="mb-4">CameraRent</h2>
// // //           <ul className="nav flex-column">
// // //             {[
// // //               { label: "Dashboard", path: "/dashboard" },
// // //               { label: "Manage Cameras", path: "/manage" },
// // //               { label: "Add Cameras", path: "/add-camera" },
// // //               { label: "Bookings", path: "/bookings" },
// // //               { label: "Reports", path: "/reports" },
// // //             ].map((item, index) => (
// // //               <li className="nav-item mb-2" key={index}>
// // //                 <a
// // //                   className="nav-link text-white"
// // //                   href="#"
// // //                   onClick={() => navigate(item.path)}
// // //                 >
// // //                   {item.label}
// // //                 </a>
// // //               </li>
// // //             ))}
// // //           </ul>
// // //         </aside>

// // //         {/* Main Content */}
// // //         <main className="col-md-10 p-4">
// // //           {/* Stats */}
// // //           <div className="row mb-4">
// // //             {[
// // //               { title: "Total Cameras", value: cameras.length },
// // //               {
// // //                 title: "Active Rentals",
// // //                 value: bookings.filter((b) => b.status === "active").length,
// // //               },
// // //               {
// // //                 title: "Pending Returns",
// // //                 value: bookings.filter((b) => b.status === "pending").length,
// // //                 color: "text-warning",
// // //               },
// // //               {
// // //                 title: "Total Photographers",
// // //                 value: photographers.length,
// // //               },
// // //             ].map((card, i) => (
// // //               <div className="col-md-3 mb-4" key={i}>
// // //                 <div className="card text-center">
// // //                   <div className="card-body">
// // //                     <h6 className="card-subtitle mb-2 text-muted">
// // //                       {card.title}
// // //                     </h6>
// // //                     <h4 className={`card-title ${card.color || ""}`}>
// // //                       {card.value}
// // //                     </h4>
// // //                   </div>
// // //                 </div>
// // //               </div>
// // //             ))}
// // //           </div>

// // //           {/* Quick Actions */}
// // //           <div className="row mb-4">
// // //             {[
// // //               {
// // //                 title: "➕ Add New Camera",
// // //                 desc: "Quickly add new inventory",
// // //                 class: "primary",
// // //                 path: "/add-camera",
// // //               },
// // //               {
// // //                 title: "📄 View All Bookings",
// // //                 desc: "Manage current & past bookings",
// // //                 class: "success",
// // //                 path: "/bookings",
// // //               },
// // //               {
// // //                 title: "👤 Manage Photographers",
// // //                 desc: "View and manage photographer details",
// // //                 class: "warning",
// // //                 path: "/photographers",
// // //               },
// // //             ].map((card, i) => (
// // //               <div className="col-md-4 mb-3" key={i}>
// // //                 <div
// // //                   className={`card bg-${card.class} text-white`}
// // //                   style={{ cursor: "pointer" }}
// // //                   onClick={() => navigate(card.path)}
// // //                 >
// // //                   <div className="card-body">
// // //                     <h5 className="card-title">{card.title}</h5>
// // //                     <p className="card-text">{card.desc}</p>
// // //                   </div>
// // //                 </div>
// // //               </div>
// // //             ))}
// // //           </div>

// // //           {/* Revenue Chart & Notifications */}
// // //           <div className="row mb-4">
// // //             <div className="col-md-6 mb-3">
// // //               <div className="card">
// // //                 <div className="card-body">
// // //                   <h5 className="card-title">Monthly Revenue</h5>
// // //                   <Bar data={revenueData} />
// // //                 </div>
// // //               </div>
// // //             </div>

// // //             <div className="col-md-6 mb-3">
// // //               <div className="card">
// // //                 <div className="card-body">
// // //                   <h5 className="card-title">Notifications</h5>
// // //                   <ul className="list-group">
// // //                     {notifications.map((note, i) => (
// // //                       <li className="list-group-item" key={i}>
// // //                         {note}
// // //                       </li>
// // //                     ))}
// // //                   </ul>
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           </div>

// // //           {/* Top Cameras */}
// // //           <div className="row">
// // //             <div className="col-md-6 mb-3">
// // //               <div className="card">
// // //                 <div className="card-body">
// // //                   <h5 className="card-title">Top Rented Cameras</h5>
// // //                   <ul className="list-group">
// // //                     {cameras.slice(0, 3).map((cam, i) => (
// // //                       <li
// // //                         className="list-group-item d-flex justify-content-between"
// // //                         key={i}
// // //                       >
// // //                         <span>{cam.model}</span>
// // //                         <span className="fw-bold">
// // //                           {cam.rentals || 0} Rentals
// // //                         </span>
// // //                       </li>
// // //                     ))}
// // //                   </ul>
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </main>
// // //       </div>
// // //     </div>
// // //   );
// // // }




// // // import React, { useEffect, useState } from "react";
// // // import { useNavigate } from "react-router-dom";
// // // import axios from "axios";

// // // export default function HomePage() {
// // //   const navigate = useNavigate();

// // //   const [users, setUsers] = useState([]);
// // //   const [cameras, setCameras] = useState([]);
// // //   const [bookings, setBookings] = useState([]);
// // //   const [notifications, setNotifications] = useState([]);
// // //   const [photographers, setPhotographers] = useState([]);

// // //   useEffect(() => {
// // //     axios.get("http://localhost:5000/api/users")
// // //       .then(res => setUsers(res.data))
// // //       .catch(err => console.error("Users fetch error:", err));

// // //     axios.get("http://localhost:5000/api/cameras")
// // //       .then(res => setCameras(res.data))
// // //       .catch(err => console.error("Cameras fetch error:", err));

// // //     axios.get("http://localhost:5000/api/bookings")
// // //       .then(res => setBookings(res.data))
// // //       .catch(err => console.error("Bookings fetch error:", err));

// // //     axios.get("http://localhost:5000/api/photographers")
// // //       .then(res => setPhotographers(res.data))
// // //       .catch(err => console.error("Photographers fetch error:", err));

// // //     setNotifications([
// // //       "📢 5 cameras due for return today",
// // //       "✅ Payment of ₹5,000 received from Neha",
// // //       "📷 New camera added: Sony ZV-E1",
// // //     ]);
// // //   }, []);

// // //   return (
// // //     <div className="d-flex">
// // //       {/* Sidebar */}
// // //       <div className="bg-dark text-white p-3" style={{ width: "220px", minHeight: "100vh" }}>
// // //         <h4 className="mb-4">📸 Admin Panel</h4>
// // //         <ul className="nav flex-column">
// // //           {[
// // //             { label: "Dashboard", path: "/" },
// // //             { label: "Manage Cameras", path: "/cameras" },
// // //             { label: "Add Cameras", path: "/add-camera" },
// // //             { label: "Manage Bookings", path: "/bookings" },
// // //             { label: "Reports", path: "/reports" },
// // //             { label: "Settings", path: "/settings" },
// // //           ].map((item, idx) => (
// // //             <li className="nav-item mb-2" key={idx}>
// // //               <button
// // //                 className="btn btn-link text-white text-start w-100"
// // //                 onClick={() => navigate(item.path)}
// // //               >
// // //                 {item.label}
// // //               </button>
// // //             </li>
// // //           ))}
// // //         </ul>
// // //       </div>

// // //       {/* Main Content */}
// // //       <div className="p-4 flex-grow-1">
// // //         <h2 className="mb-4">📊 Dashboard Overview</h2>

// // //         {/* Stats */}
// // //         <div className="row mb-4">
// // //           {[
// // //             { title: "Total Users", value: users.length },
// // //             { title: "Total Cameras", value: cameras.length },
// // //             { title: "Active Rentals", value: bookings.filter(b => b.status === "active").length },
// // //             { title: "Pending Returns", value: bookings.filter(b => b.status === "pending").length, color: "text-warning" },
// // //             { title: "Total Photographers", value: photographers.length },
// // //           ].map((stat, idx) => (
// // //             <div className="col-md-3 mb-3" key={idx}>
// // //               <div className="card shadow-sm">
// // //                 <div className="card-body">
// // //                   <h6 className="card-title">{stat.title}</h6>
// // //                   <h3 className={`card-text ${stat.color || "text-primary"}`}>
// // //                     {stat.value}
// // //                   </h3>
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           ))}
// // //         </div>

// // //         {/* Notifications */}
// // //         <div className="card mb-4 shadow-sm">
// // //           <div className="card-header">🔔 Notifications</div>
// // //           <ul className="list-group list-group-flush">
// // //             {notifications.map((note, idx) => (
// // //               <li className="list-group-item" key={idx}>{note}</li>
// // //             ))}
// // //           </ul>
// // //         </div>

// // //         {/* Photographers Table */}
// // //         <div className="card shadow-sm">
// // //           <div className="card-header">📷 Photographers</div>
// // //           <div className="card-body">
// // //             <table className="table table-striped">
// // //               <thead>
// // //                 <tr>
// // //                   <th>#</th>
// // //                   <th>Name</th>
// // //                   <th>Email</th>
// // //                 </tr>
// // //               </thead>
// // //               <tbody>
// // //                 {photographers.map((p, index) => (
// // //                   <tr key={p._id}>
// // //                     <td>{index + 1}</td>
// // //                     <td>{p.name}</td>
// // //                     <td>{p.email}</td>
// // //                   </tr>
// // //                 ))}
// // //                 {photographers.length === 0 && (
// // //                   <tr>
// // //                     <td colSpan="3" className="text-center text-muted">No photographers found</td>
// // //                   </tr>
// // //                 )}
// // //               </tbody>
// // //             </table>
// // //           </div>
// // //         </div>

// // //       </div>
// // //     </div>
// // //   );
// // // }





// // // import React, { useEffect, useState } from "react";
// // // import axios from "axios";

// // // export default function HomePage() {
// // //   const [users, setUsers] = useState([]);
// // //   const [cameras, setCameras] = useState([]);
// // //   const [bookings, setBookings] = useState([]);
// // //   const [notifications, setNotifications] = useState([]);
// // //   const [photographers, setPhotographers] = useState([]);

// // //   useEffect(() => {
// // //     axios.get("http://localhost:5000/api/users")
// // //       .then(res => setUsers(res.data))
// // //       .catch(err => console.error("Users fetch error:", err));

// // //     axios.get("http://localhost:5000/api/cameras")
// // //       .then(res => setCameras(res.data))
// // //       .catch(err => console.error("Cameras fetch error:", err));

// // //     axios.get("http://localhost:5000/api/bookings")
// // //       .then(res => setBookings(res.data))
// // //       .catch(err => console.error("Bookings fetch error:", err));

// // //     axios.get("http://localhost:5000/api/photographers")
// // //       .then(res => setPhotographers(res.data))
// // //       .catch(err => console.error("Photographers fetch error:", err));

// // //     setNotifications([
// // //       "📢 5 cameras due for return today",
// // //       "✅ Payment of ₹5,000 received from Neha",
// // //       "📷 New camera added: Sony ZV-E1",
// // //     ]);
// // //   }, []);

// // //   return (
// // //     <div className="p-4">
// // //       <h2 className="mb-4">📊 Dashboard Overview</h2>

// // //       {/* Stats */}
// // //       <div className="row mb-4">
// // //         {[
// // //           { title: "Total Users", value: users.length },
// // //           { title: "Total Cameras", value: cameras.length },
// // //           { title: "Active Rentals", value: bookings.filter(b => b.status === "active").length },
// // //           { title: "Pending Returns", value: bookings.filter(b => b.status === "pending").length, color: "text-warning" },
// // //           { title: "Total Photographers", value: photographers.length },
// // //         ].map((stat, idx) => (
// // //           <div className="col-md-3 mb-3" key={idx}>
// // //             <div className="card shadow-sm">
// // //               <div className="card-body">
// // //                 <h6 className="card-title">{stat.title}</h6>
// // //                 <h3 className={`card-text ${stat.color || "text-primary"}`}>
// // //                   {stat.value}
// // //                 </h3>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         ))}
// // //       </div>

// // //       {/* Notifications */}
// // //       <div className="card mb-4 shadow-sm">
// // //         <div className="card-header">🔔 Notifications</div>
// // //         <ul className="list-group list-group-flush">
// // //           {notifications.map((note, idx) => (
// // //             <li className="list-group-item" key={idx}>{note}</li>
// // //           ))}
// // //         </ul>
// // //       </div>

// // //       {/* Photographers Table */}
// // //       <div className="card shadow-sm">
// // //         <div className="card-header">📷 Photographers</div>
// // //         <div className="card-body">
// // //           <table className="table table-striped">
// // //             <thead>
// // //               <tr>
// // //                 <th>#</th>
// // //                 <th>Name</th>
// // //                 <th>Email</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {photographers.map((p, index) => (
// // //                 <tr key={p._id}>
// // //                   <td>{index + 1}</td>
// // //                   <td>{p.name}</td>
// // //                   <td>{p.email}</td>
// // //                 </tr>
// // //               ))}
// // //               {photographers.length === 0 && (
// // //                 <tr>
// // //                   <td colSpan="3" className="text-center text-muted">No photographers found</td>
// // //                 </tr>
// // //               )}
// // //             </tbody>
// // //           </table>
// // //         </div>
// // //       </div>

// // //     </div>
// // //   );
// // // }



// // // import React, { useEffect, useState } from "react";
// // // import axios from "axios";

// // // export default function HomePage() {
// // //   const [users, setUsers] = useState([]);
// // //   const [cameras, setCameras] = useState([]);
// // //   const [bookings, setBookings] = useState([]);
// // //   const [photographers, setPhotographers] = useState([]);
// // //   const [notifications, setNotifications] = useState([]);

// // //   useEffect(() => {
// // //     // Fetch all data
// // //     axios.get("http://localhost:5000/api/users")
// // //       .then(res => setUsers(res.data))
// // //       .catch(err => console.error("Users fetch error:", err));

// // //     axios.get("http://localhost:5000/api/cameras")
// // //       .then(res => setCameras(res.data))
// // //       .catch(err => console.error("Cameras fetch error:", err));

// // //     axios.get("http://localhost:5000/api/bookings")
// // //       .then(res => setBookings(res.data))
// // //       .catch(err => console.error("Bookings fetch error:", err));

// // //     axios.get("http://localhost:5000/api/photographers")
// // //       .then(res => setPhotographers(res.data))
// // //       .catch(err => console.error("Photographers fetch error:", err));
// // //   }, []);

// // //   // Generate notifications whenever users, photographers, or cameras change
// // //   useEffect(() => {
// // //     const userNotes = users.slice(-5).map(u => `🆕 New user joined: ${u.name}`);
// // //     const photographerNotes = photographers.slice(-5).map(p => `📷 New photographer added: ${p.name}`);
// // //     const cameraNotes = cameras.slice(-5).map(c => `📸 New camera added: ${c.name || c.model}`);

// // //     // Merge and sort by recency (latest first)
// // //     const combinedNotifications = [...userNotes, ...photographerNotes, ...cameraNotes].slice(0, 10);

// // //     setNotifications(combinedNotifications);
// // //   }, [users, photographers, cameras]);

// // //   return (
// // //     <div className="p-4">
// // //       <h2 className="mb-4">📊 Dashboard Overview</h2>

// // //       {/* Stats */}
// // //       <div className="row mb-4">
// // //         {[
// // //           { title: "Total Users", value: users.length },
// // //           { title: "Total Cameras", value: cameras.length },
// // //           { title: "Active Rentals", value: bookings.filter(b => b.status === "active").length },
// // //           { title: "Pending Returns", value: bookings.filter(b => b.status === "pending").length, color: "text-warning" },
// // //           { title: "Total Photographers", value: photographers.length },
// // //         ].map((stat, idx) => (
// // //           <div className="col-md-3 mb-3" key={idx}>
// // //             <div className="card shadow-sm">
// // //               <div className="card-body">
// // //                 <h6 className="card-title">{stat.title}</h6>
// // //                 <h3 className={`card-text ${stat.color || "text-primary"}`}>
// // //                   {stat.value}
// // //                 </h3>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         ))}
// // //       </div>

// // //       {/* Notifications */}
// // //       <div className="card mb-4 shadow-sm">
// // //         <div className="card-header">🔔 Notifications</div>
// // //         <ul className="list-group list-group-flush">
// // //           {notifications.length > 0 ? (
// // //             notifications.map((note, idx) => (
// // //               <li className="list-group-item" key={idx}>{note}</li>
// // //             ))
// // //           ) : (
// // //             <li className="list-group-item text-muted">No notifications</li>
// // //           )}
// // //         </ul>
// // //       </div>

// // //       {/* Photographers Table */}
// // //       <div className="card shadow-sm">
// // //         <div className="card-header">📷 Photographers</div>
// // //         <div className="card-body">
// // //           <table className="table table-striped">
// // //             <thead>
// // //               <tr>
// // //                 <th>#</th>
// // //                 <th>Name</th>
// // //                 <th>Email</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {photographers.map((p, index) => (
// // //                 <tr key={p._id}>
// // //                   <td>{index + 1}</td>
// // //                   <td>{p.name}</td>
// // //                   <td>{p.email}</td>
// // //                 </tr>
// // //               ))}
// // //               {photographers.length === 0 && (
// // //                 <tr>
// // //                   <td colSpan="3" className="text-center text-muted">No photographers found</td>
// // //                 </tr>
// // //               )}
// // //             </tbody>
// // //           </table>
// // //         </div>
// // //       </div>

// // //     </div>
// // //   );
// // // }




// // import React, { useEffect, useState } from "react";
// // import axios from "axios";

// // export default function HomePage() {
// //   const [users, setUsers] = useState([]);
// //   const [cameras, setCameras] = useState([]);
// //   const [bookings, setBookings] = useState([]);
// //   const [photographers, setPhotographers] = useState([]);
// //   const [notifications, setNotifications] = useState([]);

// //   useEffect(() => {
// //     // Fetch all data
// //     axios.get("http://localhost:5000/api/users")
// //       .then(res => setUsers(res.data))
// //       .catch(err => console.error("Users fetch error:", err));

// //     axios.get("http://localhost:5000/api/cameras")
// //       .then(res => setCameras(res.data))
// //       .catch(err => console.error("Cameras fetch error:", err));

// //     axios.get("http://localhost:5000/api/bookings")
// //       .then(res => setBookings(res.data))
// //       .catch(err => console.error("Bookings fetch error:", err));

// //     axios.get("http://localhost:5000/api/photographers")
// //       .then(res => setPhotographers(res.data))
// //       .catch(err => console.error("Photographers fetch error:", err));
// //   }, []);

// //   // Generate notifications whenever users, photographers, cameras, or bookings change
// //   useEffect(() => {
// //     const userNotes = users.slice(-5).map(u => `🆕 New user joined: ${u.name}`);
// //     const photographerNotes = photographers.slice(-5).map(p => `📷 New photographer added: ${p.name}`);
// //     const cameraNotes = cameras.slice(-5).map(c => `📸 New camera added: ${c.name || c.model}`);
// //     const bookingNotes = bookings.slice(-5).map(b => `📄 New booking by ${b.userName || b.user || "Unknown"}`);

// //     // Merge all notifications (latest first)
// //     const combinedNotifications = [...userNotes, ...photographerNotes, ...cameraNotes, ...bookingNotes]
// //       .slice(0, 10);

// //     setNotifications(combinedNotifications);
// //   }, [users, photographers, cameras, bookings]);

// //   return (
// //     <div className="p-4">
// //       <h2 className="mb-4">📊 Dashboard Overview</h2>

// //       {/* Stats */}
// //       <div className="row mb-4">
// //         {[
// //           { title: "Total Users", value: users.length },
// //           { title: "Total Cameras", value: cameras.length },
// //           { title: "Active Rentals", value: bookings.filter(b => b.status === "active").length },
// //           { title: "Pending Returns", value: bookings.filter(b => b.status === "pending").length, color: "text-warning" },
// //           { title: "Total Photographers", value: photographers.length },
// //         ].map((stat, idx) => (
// //           <div className="col-md-3 mb-3" key={idx}>
// //             <div className="card shadow-sm">
// //               <div className="card-body">
// //                 <h6 className="card-title">{stat.title}</h6>
// //                 <h3 className={`card-text ${stat.color || "text-primary"}`}>
// //                   {stat.value}
// //                 </h3>
// //               </div>
// //             </div>
// //           </div>
// //         ))}
// //       </div>

// //       {/* Notifications */}
// //       <div className="card mb-4 shadow-sm">
// //         <div className="card-header">🔔 Notifications</div>
// //         <ul className="list-group list-group-flush">
// //           {notifications.length > 0 ? (
// //             notifications.map((note, idx) => (
// //               <li className="list-group-item" key={idx}>{note}</li>
// //             ))
// //           ) : (
// //             <li className="list-group-item text-muted">No notifications</li>
// //           )}
// //         </ul>
// //       </div>

// //       {/* Photographers Table */}
// //       <div className="card shadow-sm">
// //         <div className="card-header">📷 Photographers</div>
// //         <div className="card-body">
// //           <table className="table table-striped">
// //             <thead>
// //               <tr>
// //                 <th>#</th>
// //                 <th>Name</th>
// //                 <th>Email</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {photographers.map((p, index) => (
// //                 <tr key={p._id}>
// //                   <td>{index + 1}</td>
// //                   <td>{p.name}</td>
// //                   <td>{p.email}</td>
// //                 </tr>
// //               ))}
// //               {photographers.length === 0 && (
// //                 <tr>
// //                   <td colSpan="3" className="text-center text-muted">No photographers found</td>
// //                 </tr>
// //               )}
// //             </tbody>
// //           </table>
// //         </div>
// //       </div>

// //     </div>
// //   );
// // }



// // import React, { useEffect, useState } from "react";
// // import axios from "axios";

// // export default function HomePage() {
// //   const [users, setUsers] = useState([]);
// //   const [cameras, setCameras] = useState([]);
// //   const [bookings, setBookings] = useState([]);
// //   const [photographers, setPhotographers] = useState([]);
// //   const [notifications, setNotifications] = useState([]);

// //   // Fetch users, cameras, photographers once
// //   useEffect(() => {
// //     axios.get("http://localhost:5000/api/users")
// //       .then(res => setUsers(res.data))
// //       .catch(err => console.error("Users fetch error:", err));

// //     axios.get("http://localhost:5000/api/cameras")
// //       .then(res => setCameras(res.data))
// //       .catch(err => console.error("Cameras fetch error:", err));

// //     axios.get("http://localhost:5000/api/photographers")
// //       .then(res => setPhotographers(res.data))
// //       .catch(err => console.error("Photographers fetch error:", err));
// //   }, []);

// //   // Fetch bookings periodically to catch new ones
// //   useEffect(() => {
// //     const fetchBookings = () => {
// //       axios.get("http://localhost:5000/api/bookings")
// //         .then(res => setBookings(res.data))
// //         .catch(err => console.error("Bookings fetch error:", err));
// //     };

// //     fetchBookings(); // initial fetch
// //     const interval = setInterval(fetchBookings, 5000); // every 5 seconds
// //     return () => clearInterval(interval);
// //   }, []);

// //   // Generate notifications whenever users, photographers, cameras, or bookings change
// //   useEffect(() => {
// //     const userNotes = users.slice(-5).map(u => `🆕 New user joined: ${u.name}`);
// //     const photographerNotes = photographers.slice(-5).map(p => `📷 New photographer added: ${p.name}`);
// //     const cameraNotes = cameras.slice(-5).map(c => `📸 New camera added: ${c.name || c.model}`);
// //     const bookingNotes = bookings.slice(-5).map(b => `📄 New booking by ${b.customerName || b.userName || "Unknown"}`);

// //     const combinedNotifications = [...userNotes, ...photographerNotes, ...cameraNotes, ...bookingNotes]
// //       .slice(0, 10);

// //     setNotifications(combinedNotifications);
// //   }, [users, photographers, cameras, bookings]);

// //   return (
// //     <div className="p-4">
// //       <h2 className="mb-4">📊 Dashboard Overview</h2>

// //       {/* Stats */}
// //       <div className="row mb-4">
// //         {[
// //           { title: "Total Users", value: users.length },
// //           { title: "Total Cameras", value: cameras.length },
// //           { title: "Active Rentals", value: bookings.filter(b => b.status === "active").length },
// //           { title: "Pending Returns", value: bookings.filter(b => b.status === "pending").length, color: "text-warning" },
// //           { title: "Total Photographers", value: photographers.length },
// //         ].map((stat, idx) => (
// //           <div className="col-md-3 mb-3" key={idx}>
// //             <div className="card shadow-sm">
// //               <div className="card-body">
// //                 <h6 className="card-title">{stat.title}</h6>
// //                 <h3 className={`card-text ${stat.color || "text-primary"}`}>
// //                   {stat.value}
// //                 </h3>
// //               </div>
// //             </div>
// //           </div>
// //         ))}
// //       </div>

// //       {/* Notifications */}
// //       <div className="card mb-4 shadow-sm">
// //         <div className="card-header">🔔 Notifications</div>
// //         <ul className="list-group list-group-flush">
// //           {notifications.length > 0 ? (
// //             notifications.map((note, idx) => (
// //               <li className="list-group-item" key={idx}>{note}</li>
// //             ))
// //           ) : (
// //             <li className="list-group-item text-muted">No notifications</li>
// //           )}
// //         </ul>
// //       </div>
// //     </div>
// //   );
// // }



// import React, { useEffect, useState } from "react";
// import axios from "axios";

// export default function HomePage() {
//   const [users, setUsers] = useState([]);
//   const [cameras, setCameras] = useState([]);
//   const [bookings, setBookings] = useState([]);
//   const [photographers, setPhotographers] = useState([]);
//   const [notifications, setNotifications] = useState([]);

//   // Fetch users, cameras, photographers once
//   useEffect(() => {
//     axios.get("http://localhost:5000/api/users")
//       .then(res => setUsers(res.data))
//       .catch(err => console.error("Users fetch error:", err));

//     axios.get("http://localhost:5000/api/cameras")
//       .then(res => setCameras(res.data))
//       .catch(err => console.error("Cameras fetch error:", err));

//     axios.get("http://localhost:5000/api/photographers")
//       .then(res => setPhotographers(res.data))
//       .catch(err => console.error("Photographers fetch error:", err));
//   }, []);

//   // Fetch bookings periodically to catch new ones
//   useEffect(() => {
//     const fetchBookings = () => {
//       axios.get("http://localhost:5000/api/bookings")
//         .then(res => setBookings(res.data))
//         .catch(err => console.error("Bookings fetch error:", err));
//     };

//     fetchBookings(); // initial fetch
//     const interval = setInterval(fetchBookings, 5000); // every 5 seconds
//     return () => clearInterval(interval);
//   }, []);

//   // Generate notifications whenever users, photographers, cameras, or bookings change
//   useEffect(() => {
//     const userNotes = users.slice(-5).map(u => `🆕 New user joined: ${u.name}`);
//     const photographerNotes = photographers.slice(-5).map(p => `📷 New photographer added: ${p.name}`);
//     const cameraNotes = cameras.slice(-5).map(c => `📸 New camera added: ${c.name || c.model}`);
//     const bookingNotes = bookings.slice(-5).map(b => `📄 New booking by ${b.customerName || b.userName || "Unknown"}`);

//     const combinedNotifications = [...userNotes, ...photographerNotes, ...cameraNotes, ...bookingNotes]
//       .slice(0, 10);

//     setNotifications(combinedNotifications);
//   }, [users, photographers, cameras, bookings]);

//   return (
//     <div className="p-4">
//       <h2 className="mb-4">📊 Dashboard Overview</h2>

//       {/* Stats */}
//       <div className="row mb-4">
//         {[
//           { title: "Total Cameras", value: cameras.length },
//           {
//             title: "Active Rentals",
//             // ✅ Treat missing status as active
//             value: bookings.filter(b => !b.status || b.status === "active").length
//           },
//           {
//             title: "Pending Returns",
//             value: bookings.filter(b => b.status === "pending").length,
//             color: "text-warning"
//           },
//           { title: "Total Photographers", value: photographers.length },
//         ].map((stat, idx) => (
//           <div className="col-md-3 mb-3" key={idx}>
//             <div className="card shadow-sm">
//               <div className="card-body">
//                 <h6 className="card-title">{stat.title}</h6>
//                 <h3 className={`card-text ${stat.color || "text-primary"}`}>
//                   {stat.value}
//                 </h3>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Notifications */}
//       <div className="card mb-4 shadow-sm">
//         <div className="card-header">🔔 Notifications</div>
//         <ul className="list-group list-group-flush">
//           {notifications.length > 0 ? (
//             notifications.map((note, idx) => (
//               <li className="list-group-item" key={idx}>{note}</li>
//             ))
//           ) : (
//             <li className="list-group-item text-muted">No notifications</li>
//           )}
//         </ul>
//       </div>
//     </div>
//   );
// }



import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const [users, setUsers] = useState([]);
  const [cameras, setCameras] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [photographers, setPhotographers] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const navigate = useNavigate();

  // Fetch users periodically
  useEffect(() => {
    const fetchUsers = () => {
      axios.get("http://localhost:5000/api/users")
        .then(res => setUsers(res.data))
        .catch(err => console.error("Users fetch error:", err));
    };
    fetchUsers();
    const interval = setInterval(fetchUsers, 5000);
    return () => clearInterval(interval);
  }, []);

  // Fetch cameras & photographers once
  useEffect(() => {
    axios.get("http://localhost:5000/api/cameras")
      .then(res => setCameras(res.data))
      .catch(err => console.error("Cameras fetch error:", err));

    axios.get("http://localhost:5000/api/photographers")
      .then(res => setPhotographers(res.data))
      .catch(err => console.error("Photographers fetch error:", err));
  }, []);

  // Fetch bookings periodically
  useEffect(() => {
    const fetchBookings = () => {
      axios.get("http://localhost:5000/api/bookings")
        .then(res => setBookings(res.data))
        .catch(err => console.error("Bookings fetch error:", err));
    };
    fetchBookings();
    const interval = setInterval(fetchBookings, 5000);
    return () => clearInterval(interval);
  }, []);

  // Notifications
  useEffect(() => {
    const userNotes = users.slice(-5).map(u => `🆕 New user joined: ${u.name}`);
    const photographerNotes = photographers.slice(-5).map(p => `📷 New photographer added: ${p.name}`);
    const cameraNotes = cameras.slice(-5).map(c => `📸 New camera added: ${c.name || c.model}`);
    const bookingNotes = bookings.slice(-5).map(b => `📄 New booking by ${b.customerName || b.userName || "Unknown"}`);

    const combinedNotifications = [...userNotes, ...photographerNotes, ...cameraNotes, ...bookingNotes]
      .slice(0, 10);

    setNotifications(combinedNotifications);
  }, [users, photographers, cameras, bookings]);

  return (
    <div className="p-4">
      <h2 className="mb-4">📊 Dashboard Overview</h2>

      {/* Stats */}
      <div className="row mb-4">
        {[
          { title: "Total Cameras", value: cameras.length },
          {
            title: "Active Rentals",
            value: bookings.filter(b => !b.status || b.status === "active").length
          },
          { title: "Total Photographers", value: photographers.length },
        ].map((stat, idx) => (
          <div className="col-md-4 mb-3" key={idx}>
            <div className="card shadow-sm">
              <div className="card-body text-center">
                <h6 className="card-title">{stat.title}</h6>
                <h3 className="card-text text-primary">{stat.value}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions - placed in center */}
      <h4 className="text-center mb-3">⚡ Quick Actions</h4>
      <div className="row justify-content-center mb-4">
        {[
          { title: "➕ Add Camera", route: "/add", color: "bg-success text-white" },
          { title: "🛠️ Manage Cameras", route: "/manage", color: "bg-info text-white" },
          { title: "💬 Manage Customer Messages", route: "/customers", color: "bg-warning text-dark" },
        ].map((action, idx) => (
          <div className="col-md-3 mb-3" key={idx}>
            <div
              className={`card shadow-sm ${action.color}`}
              style={{ cursor: "pointer" }}
              onClick={() => navigate(action.route)}
            >
              <div className="card-body text-center">
                <h5 className="card-title">{action.title}</h5>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Notifications */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header">🔔 Notifications</div>
        <ul className="list-group list-group-flush">
          {notifications.length > 0 ? (
            notifications.map((note, idx) => (
              <li className="list-group-item" key={idx}>{note}</li>
            ))
          ) : (
            <li className="list-group-item text-muted">No notifications</li>
          )}
        </ul>
      </div>
    </div>
  );
}
