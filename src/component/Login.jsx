// import React, { useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { login } from '../slice/user';
// import { Navigate, useNavigate } from 'react-router-dom';
// import { motion } from 'framer-motion';

// function Login() {
//   const [user, setUser] = useState({ email: "", password: "" });
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const error = useSelector(state => state.user.error);
//   const loading = useSelector(state => state.user.loading);
//   const token = localStorage.getItem("token");

//   const handleChange = (e) => {
//     setUser({ ...user, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     dispatch(login(user)).then((res) => {
//       if (error) {
//         alert(error);
//       } else if (token) {
//         alert("Logged in successfully!");
//         Navigate("/menu");
//       }
//     });
//   };

//   return (
//     <div
//       className="d-flex justify-content-center align-items-center vh-100"
//       style={{
//         background: "linear-gradient(135deg, #ff6b6b, #f06595, #845ef7)",
//         backgroundSize: "400% 400%",
//         animation: "gradientBG 10s ease infinite",
//       }}
//     >
//       <motion.div
//         className="card shadow-lg p-5 border-0 rounded-4"
//         style={{
//           width: "100%",
//           maxWidth: "420px",
//           background: "rgba(255,255,255,0.9)",
//           backdropFilter: "blur(10px)",
//         }}
//         initial={{ opacity: 0, y: -50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//       >
//         <motion.h2
//           className="text-center mb-4 fw-bold text-dark"
//           initial={{ scale: 0.8 }}
//           animate={{ scale: 1 }}
//           transition={{ duration: 0.5 }}
//         >
//           Welcome Back
//         </motion.h2>

//         {/* Login Form */}
//         <form onSubmit={handleSubmit}>
//           {/* Email */}
//           <motion.div
//             className="mb-3"
//             initial={{ opacity: 0, x: -30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.2 }}
//           >
//             <input
//               type="email"
//               name="email"
//               placeholder="Enter your email"
//               className="form-control shadow-sm rounded-3"
//               value={user.email}
//               onChange={handleChange}
//               required
//               style={{
//                 padding: "12px",
//                 border: "1px solid #ddd",
//                 transition: "0.3s",
//               }}
//             />
//           </motion.div>

//           {/* Password */}
//           <motion.div
//             className="mb-3"
//             initial={{ opacity: 0, x: 30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.4 }}
//           >
//             <input
//               type="password"
//               name="password"
//               placeholder="Enter your password"
//               className="form-control shadow-sm rounded-3"
//               value={user.password}
//               onChange={handleChange}
//               required
//               style={{
//                 padding: "12px",
//                 border: "1px solid #ddd",
//                 transition: "0.3s",
//               }}
//             />
//           </motion.div>

//           {/* Submit Button */}
//           <motion.div
//             className="text-center"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.6 }}
//           >
//             <button
//               type="submit"
//               className="btn btn-danger w-100 rounded-3 shadow-sm fw-bold"
//               style={{
//                 padding: "12px",
//                 background: "#ff6b6b",
//                 border: "none",
//                 transition: "0.3s",
//               }}
//               disabled={loading}
//             >
//               {loading ? (
//                 <motion.div
//                   animate={{ rotate: 360 }}
//                   transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
//                   style={{
//                     width: "20px",
//                     height: "20px",
//                     border: "3px solid #fff",
//                     borderTop: "3px solid transparent",
//                     borderRadius: "50%",
//                     margin: "0 auto",
//                   }}
//                 />
//               ) : (
//                 "Login"
//               )}
//             </button>
//           </motion.div>
//         </form>

//         {/* Error Message */}
//         {error && (
//           <motion.p
//             className="text-danger text-center mt-3"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//           >
//             {error}
//           </motion.p>
//         )}

//         {/* Extra Links */}
//         <motion.div
//           className="text-center mt-4"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.8 }}
//         >
//           <p className="mb-1">
//             Don't have an account?{" "}
//             <a href="/register" className="text-danger fw-bold">
//               Register
//             </a>
//           </p>
//           <a href="/forgot-password" className="text-secondary">
//             Forgot Password?
//           </a>
//         </motion.div>
//       </motion.div>

//       {/* Gradient Background Animation */}
//       <style>
//         {`
//           @keyframes gradientBG {
//             0% {background-position: 0% 50%;}
//             50% {background-position: 100% 50%;}
//             100% {background-position: 0% 50%;}
//           }
//         `}
//       </style>
//     </div>
//   );
// }

// export default Login;


import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../slice/userSlice";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Login() {
  const [user, setUser] = useState({ email: "", password: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { error, loading } = useSelector((state) => state.user);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(user)).then((res) => {
      if (res.payload.errors) {
        alert(res.payload.message);
      } else {
        alert("Logged in successfully!");
        navigate("/menu"); // <-- Correct navigation
      }
    });
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background: "linear-gradient(135deg, #ff6b6b, #f06595, #845ef7)",
        backgroundSize: "400% 400%",
        animation: "gradientBG 10s ease infinite",
      }}
    >
      <motion.div
        className="card shadow-lg p-5 border-0 rounded-4"
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "rgba(255,255,255,0.9)",
          backdropFilter: "blur(10px)",
        }}
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h2
          className="text-center mb-4 fw-bold text-dark"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          login
        </motion.h2>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <motion.div
            className="mb-3"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="form-control shadow-sm rounded-3"
              value={user.email}
              onChange={handleChange}
              required
              style={{
                padding: "12px",
                border: "1px solid #ddd",
                transition: "0.3s",
              }}
            />
          </motion.div>

          {/* Password */}
          <motion.div
            className="mb-3"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              className="form-control shadow-sm rounded-3"
              value={user.password}
              onChange={handleChange}
              required
              style={{
                padding: "12px",
                border: "1px solid #ddd",
                transition: "0.3s",
              }}
            />
          </motion.div>

          {/* Submit Button */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <button
              type="submit"
              className="btn btn-danger w-100 rounded-3 shadow-sm fw-bold"
              style={{
                padding: "12px",
                background: "#ff6b6b",
                border: "none",
                transition: "0.3s",
              }}
              disabled={loading}
            >
              {loading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  style={{
                    width: "20px",
                    height: "20px",
                    border: "3px solid #fff",
                    borderTop: "3px solid transparent",
                    borderRadius: "50%",
                    margin: "0 auto",
                  }}
                />
              ) : (
                "Login"
              )}
            </button>
          </motion.div>
        </form>

        {/* Error Message */}
        {error && (
          <motion.p
            className="text-danger text-center mt-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {error}
          </motion.p>
        )}

        {/* Extra Links */}
        <motion.div
          className="text-center mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p className="mb-1">
            Don't have an account?{" "}
            <a href="Register" className="text-danger fw-bold">
              Register
            </a>
          </p>
          <a href="/forgot-password" className="text-secondary">
            Forgot Password?
          </a>
        </motion.div>
      </motion.div>

      {/* Gradient Background Animation */}
      <style>
        {`
          @keyframes gradientBG {
            0% {background-position: 0% 50%;}
            50% {background-position: 100% 50%;}
            100% {background-position: 0% 50%;}
          }
        `}
      </style>
    </div>
  );
}

export default Login;
