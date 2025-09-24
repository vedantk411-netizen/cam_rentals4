import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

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

  return (
    <div className="register-container">
      <h2>Register</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="user">User</option>
          <option value="photographer">Photographer</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default RegisterPage;




// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './Login.css';

// const RegisterPage = () => {
//     const navigate = useNavigate();
//     const [formData, setFormData] = useState({
//         username: '',
//         email: '',
//         password: '',
//         confirmPassword: ''
//     });
//     const [error, setError] = useState('');
//     const [loading, setLoading] = useState(false);

//     const handleChange = (e) => {
//         setFormData({
//             ...formData,
//             [e.target.name]: e.target.value
//         });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setError('');
//         setLoading(true);

//         // Basic validation
//         if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
//             setError('All fields are required');
//             setLoading(false);
//             return;
//         }

//         if (formData.password !== formData.confirmPassword) {
//             setError('Passwords do not match');
//             setLoading(false);
//             return;
//         }

//         try {
//             console.log('Attempting to register user:', { 
//                 username: formData.username, 
//                 email: formData.email 
//             });

//             const response = await fetch('http://localhost:5000/api/users/register', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                     'Accept': 'application/json'
//                 },
//                 body: JSON.stringify({
//                     username: formData.username,
//                     email: formData.email,
//                     password: formData.password
//                 })
//             });

//             console.log('Response status:', response.status);
            
//             const data = await response.json();
//             console.log('Response data:', data);

//             if (response.ok) {
//                 // Registration successful
//                 console.log('Registration successful');
//                 navigate('/login');
//             } else {
//                 // Registration failed
//                 console.error('Registration failed:', data);
//                 setError(data.message || 'Registration failed. Please try again.');
//             }
//         } catch (err) {
//             console.error('Registration error details:', err);
//             setError('An error occurred during registration. Please check your connection and try again.');
//         }

//         setLoading(false);
//     };

//     return (
//         <div className="auth-container">
//             <div className="auth-box">
//                 <h2>Register</h2>
//                 {error && <div className="error-message">{error}</div>}
//                 <form onSubmit={handleSubmit}>
//                     <div className="form-group">
//                         <label htmlFor="username">Username</label>
//                         <input
//                             type="text"
//                             id="username"
//                             name="username"
//                             value={formData.username}
//                             onChange={handleChange}
//                             placeholder="Enter username"
//                             required
//                         />
//                     </div>
//                     <div className="form-group">
//                         <label htmlFor="email">Email</label>
//                         <input
//                             type="email"
//                             id="email"
//                             name="email"
//                             value={formData.email}
//                             onChange={handleChange}
//                             placeholder="Enter email"
//                             required
//                         />
//                     </div>
//                     <div className="form-group">
//                         <label htmlFor="password">Password</label>
//                         <input
//                             type="password"
//                             id="password"
//                             name="password"
//                             value={formData.password}
//                             onChange={handleChange}
//                             placeholder="Enter password"
//                             required
//                         />
//                     </div>
//                     <div className="form-group">
//                         <label htmlFor="confirmPassword">Confirm Password</label>
//                         <input
//                             type="password"
//                             id="confirmPassword"
//                             name="confirmPassword"
//                             value={formData.confirmPassword}
//                             onChange={handleChange}
//                             placeholder="Confirm password"
//                             required
//                         />
//                     </div>
//                     <button type="submit" disabled={loading}>
//                         {loading ? 'Registering...' : 'Register'}
//                     </button>
//                 </form>
//                 <p className="auth-link">
//                     Already have an account? <span onClick={() => navigate('/login')}>Login here</span>
//                 </p>
//             </div>
//         </div>
//     );
// };

// export default RegisterPage;


// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './Login.css';

// const RegisterPage = () => {
//     const navigate = useNavigate();
//     const [formData, setFormData] = useState({
//         username: '',
//         email: '',
//         password: '',
//         confirmPassword: ''
//     });
//     const [error, setError] = useState('');
//     const [loading, setLoading] = useState(false);

//     const handleChange = (e) => {
//         setFormData({
//             ...formData,
//             [e.target.name]: e.target.value
//         });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setError('');
//         setLoading(true);

//         // Basic validation
//         if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
//             setError('All fields are required');
//             setLoading(false);
//             return;
//         }

//         if (formData.password !== formData.confirmPassword) {
//             setError('Passwords do not match');
//             setLoading(false);
//             return;
//         }

//         try {
//             console.log('Attempting to register user:', { 
//                 username: formData.username, 
//                 email: formData.email 
//             });

//             // ✅ Corrected API route
//             const response = await fetch('http://localhost:5000/api/auth/register', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                     'Accept': 'application/json'
//                 },
//                 body: JSON.stringify({
//                     username: formData.username,
//                     email: formData.email,
//                     password: formData.password
//                 })
//             });

//             const data = await response.json();
//             console.log('Response:', data);

//             if (response.ok) {
//                 alert("Registration successful ✅");
//                 navigate('/login');
//             } else {
//                 setError(data.message || 'Registration failed. Please try again.');
//             }
//         } catch (err) {
//             console.error('Registration error details:', err);
//             setError('An error occurred during registration. Please check your connection and try again.');
//         }

//         setLoading(false);
//     };

//     return (
//         <div className="auth-container">
//             <div className="auth-box">
//                 <h2>Register</h2>
//                 {error && <div className="error-message">{error}</div>}
//                 <form onSubmit={handleSubmit}>
//                     <div className="form-group">
//                         <label htmlFor="username">Username</label>
//                         <input
//                             type="text"
//                             id="username"
//                             name="username"
//                             value={formData.username}
//                             onChange={handleChange}
//                             placeholder="Enter username"
//                             required
//                         />
//                     </div>
//                     <div className="form-group">
//                         <label htmlFor="email">Email</label>
//                         <input
//                             type="email"
//                             id="email"
//                             name="email"
//                             value={formData.email}
//                             onChange={handleChange}
//                             placeholder="Enter email"
//                             required
//                         />
//                     </div>
//                     <div className="form-group">
//                         <label htmlFor="password">Password</label>
//                         <input
//                             type="password"
//                             id="password"
//                             name="password"
//                             value={formData.password}
//                             onChange={handleChange}
//                             placeholder="Enter password"
//                             required
//                         />
//                     </div>
//                     <div className="form-group">
//                         <label htmlFor="confirmPassword">Confirm Password</label>
//                         <input
//                             type="password"
//                             id="confirmPassword"
//                             name="confirmPassword"
//                             value={formData.confirmPassword}
//                             onChange={handleChange}
//                             placeholder="Confirm password"
//                             required
//                         />
//                     </div>
//                     <button type="submit" disabled={loading}>
//                         {loading ? 'Registering...' : 'Register'}
//                     </button>
//                 </form>
//                 <p className="auth-link">
//                     Already have an account? <span onClick={() => navigate('/login')}>Login here</span>
//                 </p>
//             </div>
//         </div>
//     );
// };

// export default RegisterPage;
