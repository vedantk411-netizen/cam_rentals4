// // import React, { useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import axios from "axios";

// // const LoginPage = () => {
// //   const [form, setForm] = useState({ email: "", password: "" });
// //   const [error, setError] = useState("");
// //   const navigate = useNavigate();

// //   const handleChange = (e) => {
// //     setForm({ ...form, [e.target.name]: e.target.value });
// //   };

// //   const handleLogin = async (e) => {
// //     e.preventDefault();
// //     setError("");

// //     try {
// //       const res = await axios.post("http://localhost:5000/api/auth/login", form);

// //       if (res.data.success) {
// //         // Save user + token
// //         localStorage.setItem("user", JSON.stringify(res.data.user));
// //         localStorage.setItem("token", res.data.token);

// //         // Redirect based on role
// //         switch (res.data.user.role) {
// //           case "admin":
// //             navigate("/admin");
// //             break;
// //           case "photographer":
// //             navigate("/photographer");
// //             break;
// //           case "customer":
// //             navigate("/customer");
// //             break;
// //           default:
// //             navigate("/");
// //         }
// //       } else {
// //         setError(res.data.message || "Invalid credentials");
// //       }
// //     } catch (err) {
// //       console.error(err);
// //       setError(err.response?.data?.message || "Something went wrong. Please try again.");
// //     }
// //   };

// //   return (
// //     <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
// //       <div className="card shadow-lg p-4" style={{ width: "400px" }}>
// //         <h3 className="text-center mb-3">Login</h3>
// //         {error && <div className="alert alert-danger">{error}</div>}

// //         <form onSubmit={handleLogin}>
// //           <div className="mb-3">
// //             <label>Email</label>
// //             <input
// //               type="email"
// //               name="email"
// //               className="form-control"
// //               value={form.email}
// //               onChange={handleChange}
// //               required
// //             />
// //           </div>

// //           <div className="mb-3">
// //             <label>Password</label>
// //             <input
// //               type="password"
// //               name="password"
// //               className="form-control"
// //               value={form.password}
// //               onChange={handleChange}
// //               required
// //             />
// //           </div>

// //           <button className="btn btn-primary w-100" type="submit">
// //             Login
// //           </button>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // };

// // export default LoginPage;




// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     try {
//       const res = await axios.post("http://localhost:5000/api/auth/login", form);

//       // Save token + role
//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("role", res.data.role);

//       // Redirect based on role
//       if (res.data.role === "admin") {
//         navigate("/admin-dashboard");
//       } else if (res.data.role === "photographer") {
//         navigate("/photographer-dashboard");
//       } else {
//         navigate("/user-dashboard");
//       }
//     } catch (err) {
//       setError(err.response?.data?.error || "Login failed");
//     }
//   };

//   return (
//     <div className="login-container">
//       <h2>Login</h2>
//       {error && <p style={{ color: "red" }}>{error}</p>}
//       <form onSubmit={handleSubmit}>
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
//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// };

// export default Login;





// // import React, { useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import axios from "axios";

// // const LoginPage = () => {
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [error, setError] = useState("");
// //   const navigate = useNavigate();

// //   const handleLogin = async (e) => {
// //     e.preventDefault();
// //     setError("");

// //     try {
// //       const res = await axios.post("http://localhost:5000/api/auth/login", {
// //         email,
// //         password,
// //       });

// //       if (res.data.success) {
// //         // Save user in localStorage
// //         localStorage.setItem("user", JSON.stringify(res.data.user));
// //         localStorage.setItem("token", res.data.token);

// //         // Redirect based on role
// //         switch (res.data.user.role) {
// //           case "admin":
// //             navigate("/admin");
// //             break;
// //           case "photographer":
// //             navigate("/photographer");
// //             break;
// //           case "customer":
// //             navigate("/customer");
// //             break;
// //           default:
// //             navigate("/");
// //         }
// //       } else {
// //         setError(res.data.message || "Invalid credentials");
// //       }
// //     } catch (err) {
// //       console.error(err);
// //       setError("Something went wrong. Please try again.");
// //     }
// //   };

// //   return (
// //     <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
// //       <div className="card shadow-lg p-4" style={{ width: "400px" }}>
// //         <h3 className="text-center mb-3">Login</h3>
// //         {error && <div className="alert alert-danger">{error}</div>}
// //         <form onSubmit={handleLogin}>
// //           <div className="mb-3">
// //             <label>Email</label>
// //             <input
// //               type="email"
// //               className="form-control"
// //               value={email}
// //               onChange={(e) => setEmail(e.target.value)}
// //               required
// //             />
// //           </div>

// //           <div className="mb-3">
// //             <label>Password</label>
// //             <input
// //               type="password"
// //               className="form-control"
// //               value={password}
// //               onChange={(e) => setPassword(e.target.value)}
// //               required
// //             />
// //           </div>

// //           <button className="btn btn-primary w-100" type="submit">
// //             Login
// //           </button>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // };

// // export default LoginPage;  ispe bhi edit kar same 

import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaSignInAlt } from "react-icons/fa"; // Import icons

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);

      // Save token + role
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      // Redirect based on role
      if (res.data.role === "admin") {
        navigate("/admin-dashboard");
      } else if (res.data.role === "photographer") {
        navigate("/photographer-dashboard");
      } else {
        navigate("/user-dashboard");
      }
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    }
  };

  const handleRegisterRedirect = () => {
    navigate("/register");
  };

  return (
    <>
      <style jsx>{`
        .login-container {
          background: linear-gradient(135deg, #a8edea 0%, #fed6e3 50%, #667eea 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .login-card {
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
        .login-card:hover {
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
        .form-control {
          border-radius: 10px;
          border: 2px solid #e0e0e0;
          padding: 12px 12px 12px 45px; /* Space for icon */
          transition: all 0.3s ease;
          background-color: #fafafa;
        }
        .form-control:focus {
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
      <div className="login-container">
        <div className="login-card">
          <FaSignInAlt className="header-icon" />
          <h2 className="form-title">Welcome Back!</h2>
          <p className="subtitle">Sign in to your account to continue</p>
          {error && <div className="alert alert-danger" role="alert">{error}</div>}
          <form onSubmit={handleSubmit}>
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
            <div className="mb-4">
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
            <button type="submit" className="btn btn-primary w-100 btn-lg mb-3">
              Sign In
            </button>
          </form>
          <div className="text-center">
            <small className="text-muted">
              Don't have an account? 
            </small>
            <button onClick={handleRegisterRedirect} className="btn btn-secondary ms-2">
              Register Here
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;


