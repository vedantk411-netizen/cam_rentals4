// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const RegisterPage = () => {
//   const [form, setForm] = useState({
//     username: "",
//     email: "",
//     password: "",
//     role: "user", // default role
//   });
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     try {
//       const res = await axios.post("http://localhost:5000/api/auth/register", form);
//       alert("Registration successful! Please login.");
//       navigate("/login");
//     } catch (err) {
//       setError(err.response?.data?.error || "Registration failed");
//     }
//   };

//   return (
//     <div className="register-container">
//       <h2>Register</h2>
//       {error && <p style={{ color: "red" }}>{error}</p>}
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           name="username"
//           placeholder="Username"
//           value={form.username}
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={form.email}
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={form.password}
//           onChange={handleChange}
//           required
//         />
//         <select name="role" value={form.role} onChange={handleChange}>
//           <option value="user">User</option>
//           <option value="photographer">Photographer</option>
//           <option value="admin">Admin</option>
//         </select>
//         <button type="submit">Register</button>
//       </form>
//     </div>
//   );
// };

// export default RegisterPage;




// // import React, { useState } from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import './Login.css';

// // const RegisterPage = () => {
// //     const navigate = useNavigate();
// //     const [formData, setFormData] = useState({
// //         username: '',
// //         email: '',
// //         password: '',
// //         confirmPassword: ''
// //     });
// //     const [error, setError] = useState('');
// //     const [loading, setLoading] = useState(false);

// //     const handleChange = (e) => {
// //         setFormData({
// //             ...formData,
// //             [e.target.name]: e.target.value
// //         });
// //     };

// //     const handleSubmit = async (e) => {
// //         e.preventDefault();
// //         setError('');
// //         setLoading(true);

// //         // Basic validation
// //         if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
// //             setError('All fields are required');
// //             setLoading(false);
// //             return;
// //         }

// //         if (formData.password !== formData.confirmPassword) {
// //             setError('Passwords do not match');
// //             setLoading(false);
// //             return;
// //         }

// //         try {
// //             console.log('Attempting to register user:', { 
// //                 username: formData.username, 
// //                 email: formData.email 
// //             });

// //             const response = await fetch('http://localhost:5000/api/users/register', {
// //                 method: 'POST',
// //                 headers: {
// //                     'Content-Type': 'application/json',
// //                     'Accept': 'application/json'
// //                 },
// //                 body: JSON.stringify({
// //                     username: formData.username,
// //                     email: formData.email,
// //                     password: formData.password
// //                 })
// //             });

// //             console.log('Response status:', response.status);
            
// //             const data = await response.json();
// //             console.log('Response data:', data);

// //             if (response.ok) {
// //                 // Registration successful
// //                 console.log('Registration successful');
// //                 navigate('/login');
// //             } else {
// //                 // Registration failed
// //                 console.error('Registration failed:', data);
// //                 setError(data.message || 'Registration failed. Please try again.');
// //             }
// //         } catch (err) {
// //             console.error('Registration error details:', err);
// //             setError('An error occurred during registration. Please check your connection and try again.');
// //         }

// //         setLoading(false);
// //     };

// //     return (
// //         <div className="auth-container">
// //             <div className="auth-box">
// //                 <h2>Register</h2>
// //                 {error && <div className="error-message">{error}</div>}
// //                 <form onSubmit={handleSubmit}>
// //                     <div className="form-group">
// //                         <label htmlFor="username">Username</label>
// //                         <input
// //                             type="text"
// //                             id="username"
// //                             name="username"
// //                             value={formData.username}
// //                             onChange={handleChange}
// //                             placeholder="Enter username"
// //                             required
// //                         />
// //                     </div>
// //                     <div className="form-group">
// //                         <label htmlFor="email">Email</label>
// //                         <input
// //                             type="email"
// //                             id="email"
// //                             name="email"
// //                             value={formData.email}
// //                             onChange={handleChange}
// //                             placeholder="Enter email"
// //                             required
// //                         />
// //                     </div>
// //                     <div className="form-group">
// //                         <label htmlFor="password">Password</label>
// //                         <input
// //                             type="password"
// //                             id="password"
// //                             name="password"
// //                             value={formData.password}
// //                             onChange={handleChange}
// //                             placeholder="Enter password"
// //                             required
// //                         />
// //                     </div>
// //                     <div className="form-group">
// //                         <label htmlFor="confirmPassword">Confirm Password</label>
// //                         <input
// //                             type="password"
// //                             id="confirmPassword"
// //                             name="confirmPassword"
// //                             value={formData.confirmPassword}
// //                             onChange={handleChange}
// //                             placeholder="Confirm password"
// //                             required
// //                         />
// //                     </div>
// //                     <button type="submit" disabled={loading}>
// //                         {loading ? 'Registering...' : 'Register'}
// //                     </button>
// //                 </form>
// //                 <p className="auth-link">
// //                     Already have an account? <span onClick={() => navigate('/login')}>Login here</span>
// //                 </p>
// //             </div>
// //         </div>
// //     );
// // };

// // export default RegisterPage;


// // import React, { useState } from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import './Login.css';

// // const RegisterPage = () => {
// //     const navigate = useNavigate();
// //     const [formData, setFormData] = useState({
// //         username: '',
// //         email: '',
// //         password: '',
// //         confirmPassword: ''
// //     });
// //     const [error, setError] = useState('');
// //     const [loading, setLoading] = useState(false);

// //     const handleChange = (e) => {
// //         setFormData({
// //             ...formData,
// //             [e.target.name]: e.target.value
// //         });
// //     };

// //     const handleSubmit = async (e) => {
// //         e.preventDefault();
// //         setError('');
// //         setLoading(true);

// //         // Basic validation
// //         if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
// //             setError('All fields are required');
// //             setLoading(false);
// //             return;
// //         }

// //         if (formData.password !== formData.confirmPassword) {
// //             setError('Passwords do not match');
// //             setLoading(false);
// //             return;
// //         }

// //         try {
// //             console.log('Attempting to register user:', { 
// //                 username: formData.username, 
// //                 email: formData.email 
// //             });

// //             // ✅ Corrected API route
// //             const response = await fetch('http://localhost:5000/api/auth/register', {
// //                 method: 'POST',
// //                 headers: {
// //                     'Content-Type': 'application/json',
// //                     'Accept': 'application/json'
// //                 },
// //                 body: JSON.stringify({
// //                     username: formData.username,
// //                     email: formData.email,
// //                     password: formData.password
// //                 })
// //             });

// //             const data = await response.json();
// //             console.log('Response:', data);

// //             if (response.ok) {
// //                 alert("Registration successful ✅");
// //                 navigate('/login');
// //             } else {
// //                 setError(data.message || 'Registration failed. Please try again.');
// //             }
// //         } catch (err) {
// //             console.error('Registration error details:', err);
// //             setError('An error occurred during registration. Please check your connection and try again.');
// //         }

// //         setLoading(false);
// //     };

// //     return (
// //         <div className="auth-container">
// //             <div className="auth-box">
// //                 <h2>Register</h2>
// //                 {error && <div className="error-message">{error}</div>}
// //                 <form onSubmit={handleSubmit}>
// //                     <div className="form-group">
// //                         <label htmlFor="username">Username</label>
// //                         <input
// //                             type="text"
// //                             id="username"
// //                             name="username"
// //                             value={formData.username}
// //                             onChange={handleChange}
// //                             placeholder="Enter username"
// //                             required
// //                         />
// //                     </div>
// //                     <div className="form-group">
// //                         <label htmlFor="email">Email</label>
// //                         <input
// //                             type="email"
// //                             id="email"
// //                             name="email"
// //                             value={formData.email}
// //                             onChange={handleChange}
// //                             placeholder="Enter email"
// //                             required
// //                         />
// //                     </div>
// //                     <div className="form-group">
// //                         <label htmlFor="password">Password</label>
// //                         <input
// //                             type="password"
// //                             id="password"
// //                             name="password"
// //                             value={formData.password}
// //                             onChange={handleChange}
// //                             placeholder="Enter password"
// //                             required
// //                         />
// //                     </div>
// //                     <div className="form-group">
// //                         <label htmlFor="confirmPassword">Confirm Password</label>
// //                         <input
// //                             type="password"
// //                             id="confirmPassword"
// //                             name="confirmPassword"
// //                             value={formData.confirmPassword}
// //                             onChange={handleChange}
// //                             placeholder="Confirm password"
// //                             required
// //                         />
// //                     </div>
// //                     <button type="submit" disabled={loading}>
// //                         {loading ? 'Registering...' : 'Register'}
// //                     </button>
// //                 </form>
// //                 <p className="auth-link">
// //                     Already have an account? <span onClick={() => navigate('/login')}>Login here</span>
// //                 </p>
// //             </div>
// //         </div>
// //     );
// // };

// // export default RegisterPage;
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaUser , FaEnvelope, FaLock } from "react-icons/fa"; // Corrected imports (no spaces, camelCase)

const RegisterPage = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "user", // default role
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", form);
      alert("Registration successful! Please login.");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.error || "Registration failed");
    }
  };

  const handleLoginRedirect = () => {
    navigate("/login");
  };

  return (
    <>
      <style jsx>{`
        .register-container {
          background: linear-gradient(135deg, #a8edea 0%, #fed6e3 50%, #667eea 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .register-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
          padding: 2.5rem;
          width: 100%;
          max-width: 500px;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        .register-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.15);
        }
        .header-icon {
          font-size: 3rem;
          color: #4facfe;
          display: block;
          margin: 0 auto 1rem;
          transition: color 0.3s ease;
          cursor: pointer;
        }
        .header-icon:hover {
          color: #00f2fe;
        }
        .form-title {
          color: #333;
          font-weight: bold;
          margin-bottom: 0.5rem;
          text-align: center;
        }
        .subtitle {
          text-align: center;
          color: #6c757d;
          margin-bottom: 2rem;
        }
        .btn-primary {
          background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
          border: none;
          border-radius: 12px;
          padding: 12px 20px;
          font-weight: 600;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(79, 172, 254, 0.3);
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(79, 172, 254, 0.4);
          background: linear-gradient(135deg, #00f2fe 0%, #4facfe 100%);
        }
        .btn-secondary {
          background: transparent;
          border: 2px solid #4facfe;
          color: #4facfe;
          border-radius: 12px;
          padding: 8px 20px;
          font-weight: 500;
          transition: all 0.3s ease;
        }
        .btn-secondary:hover {
          background: #4facfe;
          color: white;
          transform: translateY(-1px);
        }
        .form-control, .form-select {
          border-radius: 10px;
          border: 2px solid #e0e0e0;
          padding: 12px 12px 12px 45px; /* Space for icon */
          transition: all 0.3s ease;
          background-color: #fafafa;
        }
        .form-control:focus, .form-select:focus {
          border-color: #00f2fe;
          box-shadow: 0 0 0 0.2rem rgba(0, 242, 254, 0.25);
          background-color: white;
          transform: scale(1.02);
        }
        .input-group-text {
          background: transparent;
          border: none;
          color: #667eea;
          font-size: 1.2rem;
          padding: 12px 10px;
          border-right: 1px solid #e0e0e0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .input-group-text svg {
          transition: color 0.3s ease;
        }
        .input-group:focus-within .input-group-text svg {
          color: #00f2fe;
        }
        .alert {
          border-radius: 12px;
          border: none;
          font-size: 0.9rem;
          box-shadow: 0 2px 10px rgba(220, 53, 69, 0.1);
          background: linear-gradient(135deg, #f8d7da 0%, #f5c6cb 100%);
        }
        .form-label {
          color: #333;
          font-weight: 500;
          margin-bottom: 0.5rem;
        }
        .text-muted {
          color: #6c757d !important;
        }
      `}</style>
      <div className="register-container">
        <div className="register-card">
          <FaUser Plus className="header-icon" />
          <h2 className="form-title">Create Your Account</h2>
          <p className="subtitle">Join us as a user, photographer, or admin!</p>
          {error && <div className="alert alert-danger" role="alert">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="username" className="form-label">Username</label>
              <div className="input-group">
                <span className="input-group-text">
                  <FaUser  />
                </span>
                <input
                  id="username"
                  type="text"
                  name="username"
                  className="form-control"
                  placeholder="Enter your username"
                  value={form.username}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email</label>
              <div className="input-group">
                <span className="input-group-text">
                  <FaEnvelope />
                </span>
                <input
                  id="email"
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label">Password</label>
              <div className="input-group">
                <span className="input-group-text">
                  <FaLock />
                </span>
                <input
                  id="password"
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="mb-4">
              <label htmlFor="role" className="form-label">Role</label>
              <div className="input-group">
                <span className="input-group-text">
                  <FaUser Check />
                </span>
                <select
                  id="role"
                  name="role"
                  className="form-select"
                  value={form.role}
                  onChange={handleChange}
                >
                  <option value="user">User </option>
                  {/* <option value="photographer">Photographer</option> */}
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>
            <button type="submit" className="btn btn-primary w-100 btn-lg mb-3">
              Register Now
            </button>
          </form>
          <div className="text-center">
            <small className="text-muted">
              Already have an account? 
            </small>
            <button onClick={handleLoginRedirect} className="btn btn-secondary ms-2">
              Login Here
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default RegisterPage;
