// import React from "react";
// import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./Components/Navbar.css";

// // Import your components
// import LoginPage from "./Components/Login";
// import AddPage from "./Components/Add";
// import HomePage from "./Components/HomePage";
// import Home from "./Components/Home";
// import RegisterPage from "./Components/RegisterPage";
// import ManagePage from "./Components/Mange"; 
// import Customers from "./Components/customers";
// import Camera from "./Components/Camera";
// import Photographer from "./Components/Photographers";
// import UserPhotographers from "./Components/UserPhotographers";
// import PhotographerProfile from "./Components/PhotographerProfile";

// // New dashboards
// import AdminDashboard from "./Components/AdminDashboard";
// import PhotographerDashboard from "./Components/PhotographerDashboard";
// // import CustomerDashboard from "./Components/CustomerDashboard";

// // Protected Route component
// const ProtectedRoute = ({ children, role }) => {
//   const loggedInUser = JSON.parse(localStorage.getItem("user"));

//   if (!loggedInUser) {
//     return <Navigate to="/login" replace />;
//   }

//   if (role && loggedInUser.role !== role) {
//     return <Navigate to="/login" replace />;
//   }

//   return children;
// };

// const App = () => {
//   return (
//     <Router>
//       {/* Navbar */}
//       <nav className="navbar navbar-expand-lg navbar-dark sticky-top" style={{
//         background: 'rgba(22, 28, 36, 0.95)',
//         backdropFilter: 'blur(8px)',
//         boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
//       }}>
//         <div className="container">
//           <Link className="navbar-brand d-flex align-items-center" to="/" style={{ gap: '8px' }}>
//             <img 
//               src="/camera-icon.png" 
//               alt="LensRent" 
//               style={{ width: '32px', height: '32px', filter: 'brightness(0) invert(1)' }} 
//             />
//             <span className="fw-bold fs-4" style={{ color: '#fff', letterSpacing: '0.5px' }}>
//               ITS_CAPTURED
//             </span>
//           </Link>
          
//           <button
//             className="navbar-toggler"
//             type="button"
//             data-bs-toggle="collapse"
//             data-bs-target="#navbarNav"
//             style={{ border: 'none' }}
//           >
//             <span className="navbar-toggler-icon"></span>
//           </button>

//           <div className="collapse navbar-collapse" id="navbarNav">
//             <ul className="navbar-nav ms-auto" style={{ gap: '8px' }}>
//               <li className="nav-item">
//                 <Link className="nav-link px-3" to="/" style={{ color: '#fff', fontWeight: '500' }}>
//                   Home
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link className="nav-link px-3" to="/admin-dashboard" style={{ color: '#fff', fontWeight: '500' }}>
//                   Dashboard
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link className="nav-link px-3" to="/add" style={{ color: '#fff', fontWeight: '500' }}>
//                   Add 
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link className="nav-link px-3" to="/manage" style={{ color: '#fff', fontWeight: '500' }}>
//                   Manage
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link className="nav-link px-3" to="/customers" style={{ color: '#fff', fontWeight: '500' }}>
//                   Customers
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link className="nav-link px-3" to="/camera" style={{ color: '#fff', fontWeight: '500' }}>
//                   Camera
//                 </Link>
//               </li>
//                <li className="nav-item">
//                 <Link className="nav-link px-3" to="/photographer" style={{ color: '#fff', fontWeight: '500' }}>
//                   Photographer 
//                 </Link>
//               </li>
//                <li className="nav-item">
//                 <Link className="nav-link px-3" to="/user-photographers" style={{ color: '#fff', fontWeight: '500' }}>
//                    user-photographers
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link 
//                   className="nav-link px-3" 
//                   to="/login"
//                   style={{ 
//                     color: '#fff',
//                     fontWeight: '500',
//                     background: 'rgba(255, 255, 255, 0.1)',
//                     borderRadius: '8px',
//                     marginLeft: '8px'
//                   }}
//                 >
//                   Login
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link 
//                   className="nav-link px-3" 
//                   to="/register"
//                   style={{ 
//                     color: '#fff',
//                     fontWeight: '500',
//                     background: 'rgba(99, 102, 241, 0.9)',
//                     borderRadius: '8px',
//                     marginLeft: '4px'
//                   }}
//                 >
//                   Register
//                 </Link>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </nav>

//       {/* Routes */}
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/admin-dashboard" element={<HomePage />} />
//         <Route path="/add" element={<AddPage />} />
//         <Route path="/manage" element={<ManagePage />} />
//         <Route path="/customers" element={<Customers />} />
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/register" element={<RegisterPage />} />
//         <Route path="/camera" element={<Camera />} />
//         <Route path="/photographer" element={<Photographer />} />
//         <Route path="/user-photographers" element={<UserPhotographers />} />
//         <Route path="/photographer/:id" element={<PhotographerProfile />} />
//         <Route path="/photographer-dashboard" element={<PhotographerDashboard />} />

//         {/* Role-based dashboards */}
//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoute role="admin">
//               <HomePage />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/photographer"
//           element={
//             <ProtectedRoute role="photographer">
//              <Photographer />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/"
//           element={
//             <ProtectedRoute role="customer">
//              <Home />
//             </ProtectedRoute>
//           }
//         />

//         {/* Fallback */}
//         <Route path="*" element={<Navigate to="/" />} />
//       </Routes>
//     </Router>
//   );
// };

// export default App;







// // import React from "react";
// // import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
// // import "bootstrap/dist/css/bootstrap.min.css";
// // import "./Components/Navbar.css";

// // // Import your components
// // import LoginPage from "./Components/Login";
// // import AddPage from "./Components/Add";
// // import HomePage from "./Components/HomePage";
// // import Home from "./Components/Home";
// // import RegisterPage from "./Components/RegisterPage";
// // import ManagePage from "./Components/Mange"; // Fixed: Using correct file name
// // import Customers from "./Components/customers";
// // import AdminDashboard from "./components/AdminDashboard";
// // import PhotographerDashboard from "./components/PhotographerDashboard";
// // import CustomerDashboard from "./components/CustomerDashboard";

// // const App = () => {
// //   return (
// //     <Router>
// //       {/* Navbar */}
// //       <nav className="navbar navbar-expand-lg navbar-dark sticky-top" style={{
// //         background: 'rgba(22, 28, 36, 0.95)',
// //         backdropFilter: 'blur(8px)',
// //         boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
// //       }}>
// //         <div className="container">
// //           <Link className="navbar-brand d-flex align-items-center" to="/" style={{ gap: '8px' }}>
// //             <img 
// //               src="/camera-icon.png" 
// //               alt="LensRent" 
// //               style={{ 
// //                 width: '32px', 
// //                 height: '32px',
// //                 filter: 'brightness(0) invert(1)'
// //               }} 
// //             />
// //             <span className="fw-bold fs-4" style={{ color: '#fff', letterSpacing: '0.5px' }}>
// //               ITS_CAPTURED
// //             </span>
// //           </Link>
          
// //           <button
// //             className="navbar-toggler"
// //             type="button"
// //             data-bs-toggle="collapse"
// //             data-bs-target="#navbarNav"
// //             style={{ border: 'none' }}
// //           >
// //             <span className="navbar-toggler-icon"></span>
// //           </button>

// //           <div className="collapse navbar-collapse" id="navbarNav">
// //             <ul className="navbar-nav ms-auto" style={{ gap: '8px' }}>
// //               <li className="nav-item">
// //                 <Link className="nav-link px-3" to="/" style={{ color: '#fff', fontWeight: '500' }}>
// //                   Home
// //                 </Link>
// //               </li>
// //               <li className="nav-item">
// //                 <Link className="nav-link px-3" to="/dashboard" style={{ color: '#fff', fontWeight: '500' }}>
// //                   Dashboard
// //                 </Link>
// //               </li>
// //               <li className="nav-item">
// //                 <Link className="nav-link px-3" to="/add" style={{ color: '#fff', fontWeight: '500' }}>
// //                   Add Camera
// //                 </Link>
// //               </li>
// //               <li className="nav-item">
// //                 <Link className="nav-link px-3" to="/manage" style={{ color: '#fff', fontWeight: '500' }}>
// //                   Manage
// //                 </Link>
// //               </li>
// //               <li className="nav-item">
// //                 <Link 
// //                   className="nav-link px-3" 
// //                   to="/login"
// //                   style={{ 
// //                     color: '#fff',
// //                     fontWeight: '500',
// //                     background: 'rgba(255, 255, 255, 0.1)',
// //                     borderRadius: '8px',
// //                     marginLeft: '8px'
// //                   }}
// //                 >
// //                   Login
// //                 </Link>
// //               </li>
// //               <li className="nav-item">
// //                 <Link 
// //                   className="nav-link px-3" 
// //                   to="/register"
// //                   style={{ 
// //                     color: '#fff',
// //                     fontWeight: '500',
// //                     background: 'rgba(99, 102, 241, 0.9)',
// //                     borderRadius: '8px',
// //                     marginLeft: '4px'
// //                   }}
// //                 >
// //                   Register
// //                 </Link>
// //               </li>
// //             </ul>
// //           </div>
// //         </div>
// //       </nav>

// //       {/* Routes */}
// //       <Routes>
// //         <Route path="/" element={<Home />} />
// //         <Route path="/dashboard" element={<HomePage />} />
// //         <Route path="/add" element={<AddPage />} />
// //         <Route path="/manage" element={<ManagePage />} />
// //         <Route path="/login" element={<LoginPage />} />
// //         <Route path="/register" element={<RegisterPage />} />
// //         <Route path="/customers" element={<Customers />} />
// //       </Routes>
// //     </Router>
// //   );
// // };

// // export default App;






// import React from "react";
// import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./Components/Navbar.css";

// // Import components
// import LoginPage from "./Components/Login";
// import AddPage from "./Components/Add";
// import HomePage from "./Components/HomePage";
// import Home from "./Components/Home";
// import RegisterPage from "./Components/RegisterPage";
// import ManagePage from "./Components/Mange"; 
// import Customers from "./Components/customers";
// import Camera from "./Components/Camera";
// import Photographer from "./Components/Photographers";
// import UserPhotographers from "./Components/UserPhotographers";
// import PhotographerProfile from "./Components/PhotographerProfile";
// import AdminDashboard from "./Components/AdminDashboard";
// import PhotographerDashboard from "./Components/PhotographerDashboard";

// // ProtectedRoute
// import ProtectedRoute from "./ProtectedRoute";

// const App = () => {
//   return (
//     <Router>
//       {/* Navbar */}
//       <nav
//         className="navbar navbar-expand-lg navbar-dark sticky-top"
//         style={{
//           background: "rgba(22, 28, 36, 0.95)",
//           backdropFilter: "blur(8px)",
//           boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
//         }}
//       >
//         <div className="container">
//           <Link
//             className="navbar-brand d-flex align-items-center"
//             to="/"
//             style={{ gap: "8px" }}
//           >
//             <img
//               src="/camera-icon.png"
//               alt="LensRent"
//               style={{
//                 width: "32px",
//                 height: "32px",
//                 filter: "brightness(0) invert(1)",
//               }}
//             />
//             <span
//               className="fw-bold fs-4"
//               style={{ color: "#fff", letterSpacing: "0.5px" }}
//             >
//               ITS_CAPTURED
//             </span>
//           </Link>

//           <button
//             className="navbar-toggler"
//             type="button"
//             data-bs-toggle="collapse"
//             data-bs-target="#navbarNav"
//             style={{ border: "none" }}
//           >
//             <span className="navbar-toggler-icon"></span>
//           </button>

//           <div className="collapse navbar-collapse" id="navbarNav">
//             <ul className="navbar-nav ms-auto" style={{ gap: "8px" }}>
//               <li className="nav-item">
//                 <Link
//                   className="nav-link px-3"
//                   to="/"
//                   style={{ color: "#fff", fontWeight: "500" }}
//                 >
//                   Home
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link
//                   className="nav-link px-3"
//                   to="/admin-dashboard"
//                   style={{ color: "#fff", fontWeight: "500" }}
//                 >
//                   Dashboard
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link
//                   className="nav-link px-3"
//                   to="/add"
//                   style={{ color: "#fff", fontWeight: "500" }}
//                 >
//                   Add
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link
//                   className="nav-link px-3"
//                   to="/manage"
//                   style={{ color: "#fff", fontWeight: "500" }}
//                 >
//                   Manage
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link
//                   className="nav-link px-3"
//                   to="/customers"
//                   style={{ color: "#fff", fontWeight: "500" }}
//                 >
//                   Customers
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link
//                   className="nav-link px-3"
//                   to="/camera"
//                   style={{ color: "#fff", fontWeight: "500" }}
//                 >
//                   Camera
//                 </Link>
//               </li>
//               <li className="nav-item">
//               </li>
//               <li className="nav-item">
//                 <Link
//                   className="nav-link px-3"
//                   to="/user-photographers"
//                   style={{ color: "#fff", fontWeight: "500" }}
//                 >
//                   photographers
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link
//                   className="nav-link px-3"
//                   to="/login"
//                   style={{
//                     color: "#fff",
//                     fontWeight: "500",
//                     background: "rgba(255, 255, 255, 0.1)",
//                     borderRadius: "8px",
//                     marginLeft: "8px",
//                   }}
//                 >
//                   Login
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link
//                   className="nav-link px-3"
//                   to="/register"
//                   style={{
//                     color: "#fff",
//                     fontWeight: "500",
//                     background: "rgba(99, 102, 241, 0.9)",
//                     borderRadius: "8px",
//                     marginLeft: "4px",
//                   }}
//                 >
//                   Register
//                 </Link>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </nav>

//       {/* Routes */}
//       <Routes>
//         {/* Public */}
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/register" element={<RegisterPage />} />
//         <Route path="/camera" element={<Camera />} />
//         <Route path="/user-photographers" element={<UserPhotographers />} />
//         <Route path="/photographer/:id" element={<PhotographerProfile />} />

//         {/* Admin Only */}
//         <Route
//           path="/admin-dashboard"
//           element={
//             <ProtectedRoute role="admin">
//               <HomePage />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/add"
//           element={
//             <ProtectedRoute role="admin">
//               <AddPage />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/manage"
//           element={
//             <ProtectedRoute role="admin">
//               <ManagePage />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/customers"
//           element={
//             <ProtectedRoute role="admin">
//               <Customers />
//             </ProtectedRoute>
//           }
//         />

//         {/* Photographer Only
//         <Route
//           path="/photographerDashboard"
//           element={
//             <ProtectedRoute role="photographer">
//               <PhotographerDashboard />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/photographer"
//           element={
//             <ProtectedRoute role="photographer">
//               <Photographer />
//             </ProtectedRoute>
//           } */}
//         {/* /> */}

//         {/* Fallback */}
//         <Route path="*" element={<Navigate to="/" />} />
//       </Routes>
//     </Router>
//   );
// };

// export default App;


// import React from "react";
// import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./Components/Navbar.css";

// // Import components
// import LoginPage from "./Components/Login";
// import AddPage from "./Components/Add";
// import HomePage from "./Components/HomePage";
// import Home from "./Components/Home";
// import RegisterPage from "./Components/RegisterPage";
// import ManagePage from "./Components/Mange"; 
// import Customers from "./Components/customers";
// import Camera from "./Components/Camera";
// import Photographer from "./Components/Photographers";
// import UserPhotographers from "./Components/UserPhotographers";
// import PhotographerProfile from "./Components/PhotographerProfile";
// import AdminDashboard from "./Components/AdminDashboard";
// import PhotographerDashboard from "./Components/PhotographerDashboard";

// // ProtectedRoute
// import ProtectedRoute from "./ProtectedRoute";

// const App = () => {
//   return (
//     <Router>
//       {/* Navbar */}
//       <nav
//         className="navbar navbar-expand-lg navbar-dark sticky-top"
//         style={{
//           background: "rgba(22, 28, 36, 0.95)",
//           backdropFilter: "blur(8px)",
//           boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
//         }}
//       >
//         <div className="container">
//           <Link
//             className="navbar-brand d-flex align-items-center"
//             to="/"
//             style={{ gap: "8px" }}
//           >
//             <img
//               src="/camera-icon.png"
//               alt="LensRent"
//               style={{
//                 width: "32px",
//                 height: "32px",
//                 filter: "brightness(0) invert(1)",
//               }}
//             />
//             <span
//               className="fw-bold fs-4"
//               style={{ color: "#fff", letterSpacing: "0.5px" }}
//             >
//               ITS_CAPTURED
//             </span>
//           </Link>

//           <button
//             className="navbar-toggler"
//             type="button"
//             data-bs-toggle="collapse"
//             data-bs-target="#navbarNav"
//             style={{ border: "none" }}
//           >
//             <span className="navbar-toggler-icon"></span>
//           </button>

//           <div className="collapse navbar-collapse" id="navbarNav">
//             <ul className="navbar-nav ms-auto" style={{ gap: "8px" }}>
//               <li className="nav-item">
//                 <Link
//                   className="nav-link px-3"
//                   to="/"
//                   style={{ color: "#fff", fontWeight: "500" }}
//                 >
//                   Home
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link
//                   className="nav-link px-3"
//                   to="/admin-dashboard"
//                   style={{ color: "#fff", fontWeight: "500" }}
//                 >
//                   Dashboard
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link
//                   className="nav-link px-3"
//                   to="/add"
//                   style={{ color: "#fff", fontWeight: "500" }}
//                 >
//                   Add
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link
//                   className="nav-link px-3"
//                   to="/manage"
//                   style={{ color: "#fff", fontWeight: "500" }}
//                 >
//                   Manage
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link
//                   className="nav-link px-3"
//                   to="/customers"
//                   style={{ color: "#fff", fontWeight: "500" }}
//                 >
//                   Customers
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link
//                   className="nav-link px-3"
//                   to="/camera"
//                   style={{ color: "#fff", fontWeight: "500" }}
//                 >
//                   Camera
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link
//                   className="nav-link px-3"
//                   to="/user-photographers"
//                   style={{ color: "#fff", fontWeight: "500" }}
//                 >
//                   Photographers
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link
//                   className="nav-link px-3"
//                   to="/login"
//                   style={{
//                     color: "#fff",
//                     fontWeight: "500",
//                     background: "rgba(255, 255, 255, 0.1)",
//                     borderRadius: "8px",
//                     marginLeft: "8px",
//                   }}
//                 >
//                   Login
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link
//                   className="nav-link px-3"
//                   to="/register"
//                   style={{
//                     color: "#fff",
//                     fontWeight: "500",
//                     background: "rgba(99, 102, 241, 0.9)",
//                     borderRadius: "8px",
//                     marginLeft: "4px",
//                   }}
//                 >
//                   Register
//                 </Link>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </nav>

//       {/* Routes */}
//       <Routes>
//         {/* Public */}
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/register" element={<RegisterPage />} />
//         <Route path="/camera" element={<Camera />} />
//         <Route path="/user-photographers" element={<UserPhotographers />} />
//         <Route path="/photographer/:id" element={<PhotographerProfile />} />

//         {/* Admin Only */}
//         <Route
//           path="/admin-dashboard"
//           element={
//             <ProtectedRoute role="admin">
//               <HomePage />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/add"
//           element={
//             <ProtectedRoute role="admin">
//               <AddPage />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/manage"
//           element={
//             <ProtectedRoute role="admin">
//               <ManagePage />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/customers"
//           element={
//             <ProtectedRoute role="admin">
//               <Customers />
//             </ProtectedRoute>
//           }
//         />

//         {/* Photographer routes - now PUBLIC */}
//         <Route path="/photographer-dashboard" element={<PhotographerDashboard />} />
//         <Route path="/photographer" element={<Photographer />} />

//         {/* Fallback */}
//         <Route path="*" element={<Navigate to="/" />} />
//       </Routes>
//     </Router>
//   );
// };

// export default App;




import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Components/Navbar.css";

// Import components
import LoginPage from "./Components/Login";
import AddPage from "./Components/Add";
import HomePage from "./Components/HomePage";
import Home from "./Components/Home";
import RegisterPage from "./Components/RegisterPage";
import ManagePage from "./Components/Mange"; 
import Customers from "./Components/customers";
import Camera from "./Components/Camera";
import Photographer from "./Components/Photographers";
import UserPhotographers from "./Components/UserPhotographers";
import PhotographerProfile from "./Components/PhotographerProfile";

// ProtectedRoute
import ProtectedRoute from "./ProtectedRoute";

const Navbar = () => {
  const role = localStorage.getItem("role"); // 'admin' or null

  return (
    <nav className="navbar navbar-expand-lg navbar-dark sticky-top"
         style={{ background: "rgba(22, 28, 36, 0.95)", backdropFilter: "blur(8px)", boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)" }}>
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/" style={{ gap: "8px" }}>
          <img src="/camera-icon.png" alt="LensRent" style={{ width: "32px", height: "32px", filter: "brightness(0) invert(1)" }} />
          <span className="fw-bold fs-4" style={{ color: "#fff", letterSpacing: "0.5px" }}>ITS_CAPTURED</span>
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" style={{ border: "none" }}>
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto" style={{ gap: "8px" }}>
            {/* Public links */}
            <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/camera">Rentals</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/user-photographers">Photographers</Link></li>

            {/* Admin-only links */}
            {role === "admin" && (
              <>
                <li className="nav-item"><Link className="nav-link" to="/admin-dashboard">Dashboard</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/add">Add</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/manage">Manage</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/customers">Customers</Link></li>
              </>
            )}

            {/* Auth links */}
            {!role ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link btn btn-outline-light ms-2" to="/login">Login</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link btn btn-primary ms-2" to="/register">Register</Link>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <button className="nav-link btn btn-danger ms-2" onClick={() => {
                  localStorage.removeItem("role");
                  localStorage.removeItem("token");
                  window.location.href = "/";
                }}>Logout</button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

const App = () => {
  return (
    <Router>
      <Navbar />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/camera" element={<Camera />} />
        <Route path="/photographer" element={<Photographer />} /> {/* Public */}
        <Route path="/user-photographers" element={<UserPhotographers />} /> {/* Public */}
        <Route path="/photographer/:id" element={<PhotographerProfile />} /> {/* Public */}

        {/* Admin Routes */}
        <Route path="/admin-dashboard" element={
          <ProtectedRoute role="admin"><HomePage /></ProtectedRoute>
        } />
        <Route path="/add" element={
          <ProtectedRoute role="admin"><AddPage /></ProtectedRoute>
        } />
        <Route path="/manage" element={
          <ProtectedRoute role="admin"><ManagePage /></ProtectedRoute>
        } />
        <Route path="/customers" element={
          <ProtectedRoute role="admin"><Customers /></ProtectedRoute>
        } />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default App;
