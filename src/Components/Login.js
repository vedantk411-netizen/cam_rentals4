// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// const LoginPage = () => {
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       const res = await axios.post("http://localhost:5000/api/auth/login", form);

//       if (res.data.success) {
//         // Save user + token
//         localStorage.setItem("user", JSON.stringify(res.data.user));
//         localStorage.setItem("token", res.data.token);

//         // Redirect based on role
//         switch (res.data.user.role) {
//           case "admin":
//             navigate("/admin");
//             break;
//           case "photographer":
//             navigate("/photographer");
//             break;
//           case "customer":
//             navigate("/customer");
//             break;
//           default:
//             navigate("/");
//         }
//       } else {
//         setError(res.data.message || "Invalid credentials");
//       }
//     } catch (err) {
//       console.error(err);
//       setError(err.response?.data?.message || "Something went wrong. Please try again.");
//     }
//   };

//   return (
//     <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
//       <div className="card shadow-lg p-4" style={{ width: "400px" }}>
//         <h3 className="text-center mb-3">Login</h3>
//         {error && <div className="alert alert-danger">{error}</div>}

//         <form onSubmit={handleLogin}>
//           <div className="mb-3">
//             <label>Email</label>
//             <input
//               type="email"
//               name="email"
//               className="form-control"
//               value={form.email}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="mb-3">
//             <label>Password</label>
//             <input
//               type="password"
//               name="password"
//               className="form-control"
//               value={form.password}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <button className="btn btn-primary w-100" type="submit">
//             Login
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;




import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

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

  return (
    <div className="login-container">
      <h2>Login</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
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
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;





// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// const LoginPage = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       const res = await axios.post("http://localhost:5000/api/auth/login", {
//         email,
//         password,
//       });

//       if (res.data.success) {
//         // Save user in localStorage
//         localStorage.setItem("user", JSON.stringify(res.data.user));
//         localStorage.setItem("token", res.data.token);

//         // Redirect based on role
//         switch (res.data.user.role) {
//           case "admin":
//             navigate("/admin");
//             break;
//           case "photographer":
//             navigate("/photographer");
//             break;
//           case "customer":
//             navigate("/customer");
//             break;
//           default:
//             navigate("/");
//         }
//       } else {
//         setError(res.data.message || "Invalid credentials");
//       }
//     } catch (err) {
//       console.error(err);
//       setError("Something went wrong. Please try again.");
//     }
//   };

//   return (
//     <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
//       <div className="card shadow-lg p-4" style={{ width: "400px" }}>
//         <h3 className="text-center mb-3">Login</h3>
//         {error && <div className="alert alert-danger">{error}</div>}
//         <form onSubmit={handleLogin}>
//           <div className="mb-3">
//             <label>Email</label>
//             <input
//               type="email"
//               className="form-control"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//           </div>

//           <div className="mb-3">
//             <label>Password</label>
//             <input
//               type="password"
//               className="form-control"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//           </div>

//           <button className="btn btn-primary w-100" type="submit">
//             Login
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;  ispe bhi edit kar same 




