
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { register } from "../slice/userSlice";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Register() {
  const [user, setUser] = useState({ name: "", email: "", password: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();

   const { error, loading } = useSelector((state) => state.user);
  

  // Handle input changes
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(register(user)).then((res) => {
      // console.log("Response:", res); // Debugging log
      if (res.payload.errors) {
        alert(res.payload.message);
      } else {
        alert("Registration Successful!");
        navigate("/login");
      }
    });
  };

  return (
    <div
      className="min-vh-100 d-flex justify-content-center align-items-center"
      style={{
        background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
        overflow: "hidden",
      }}
    >
      {/* Registration Card */}
      <motion.div
        className="card shadow-lg p-4"
        style={{
          width: "100%",
          maxWidth: "400px",
          borderRadius: "20px",
          background: "rgba(255, 255, 255, 0.15)",
          backdropFilter: "blur(10px)",
          zIndex: 1,
        }}
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-center mb-4 text-white">Create an Account</h2>
        <form onSubmit={handleSubmit}>
          {/* Name */}
          <motion.input
            type="text"
            name="name"
            placeholder="Enter your name"
            className="form-control my-3 shadow-sm"
            value={user.name}
            onChange={handleChange}
            required
          />

          {/* Email */}
          <motion.input
            type="email"
            name="email"
            placeholder="Enter your email"
            className="form-control my-3 shadow-sm"
            value={user.email}
            onChange={handleChange}
            required
          />

          {/* Password */}
          <motion.input
            type="password"
            name="password"
            placeholder="Enter your password"
            className="form-control my-3 shadow-sm"
            value={user.password}
            onChange={handleChange}
            required
          />

          {/* Submit Button */}
          <motion.button
            type="submit"
            className="btn btn-primary w-100 mt-3 py-2"
            disabled={loading}
            style={{
              background: "linear-gradient(90deg, #6a11cb 0%, #2575fc 100%)",
              border: "none",
              borderRadius: "12px",
              fontWeight: "bold",
            }}
          >
            {loading ? "Registering..." : "Register"}
          </motion.button>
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

        {/* Login redirect */}
        <p className="text-center mt-3 text-light">
          Already have an account?{" "}
          <span
            className="text-warning"
            style={{ cursor: "pointer", textDecoration: "underline" }}
            onClick={() => navigate("/login")}
          >
            Login here
          </span>
        </p>
      </motion.div>
    </div>
  );
}

export default Register;

// import React, { useState } from "react";
// // import ClipLoader from "react-spinners/ClipLoader";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { register } from "../slice/userSlice";
// // import Footer from "../Components/Footer";
// // import { toast } from "react-toastify";

// // If image is inside "src/assets"
// // import heroImg from "../../public/img/stay.jpg";
// // import dumbbellImg from "../../public/img/strength.jpg";
// // import cardioImg from "../../public/img/stimana.jpg";
// // import nutritionImg from "../../public/img/stay.jpg";

// function Register() {
//   const [user, setUser] = useState({ name: "", email: "", password: "" });
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const isLoading = useSelector((state) => state.user.isLoading);
//   const errorMessage = useSelector((state) => state.user.errorMessage);

//   function handleChange(e) {
//     setUser({ ...user, [e.target.name]: e.target.value });
//   }

//   function handleConfirmPasswordChange(e) {
//     setConfirmPassword(e.target.value);
//   }

//   function handleSubmit(e) {
//     e.preventDefault();
//     if (user.password.length < 8) {
//       toast.error("Password must be at least 8 characters");
//       return;
//     }
//     if (!/[!@#$%*<>(),."]/.test(user.password)) {
//       toast.error("Password must contain at least one special character");
//       return;
//     }

//     if (confirmPassword && confirmPassword === user.password) {
//       dispatch(register(user)).then((res) => {
//         if (res.type === "user/register/fulfilled") {
//           toast.success("Registration successful 🎉");
//           navigate("/login");
//         } else {
//           toast.error(res.payload || "Registration failed");
//         }
//       });
//     } else {
//       toast.error("Passwords do not match!");
//     }

//     cls();
//   }

//   function cls() {
//     setUser({ name: "", email: "", password: "" });
//     setConfirmPassword("");
//   }

//   return (
//     <div className="register-page bg-dark text-white" id="register">
//       {/* Hero Section */}
//       <div className="contact" id="contact">
//         <div className="row">
//           <div className="col-md-12">
//             <h1
//               className="text-white px-5"
//               style={{ fontSize: "80px", textAlign: "center" }}
//             >
//               Register
//             </h1>
//           </div>
//         </div>
//       </div>
//       <div id="register"
//         className="con hero-section d-flex justify-content-center align-items-center text-center"
//       // style={{
//       //   backgroundImage: `url(${heroImg})`,
//       //   backgroundSize: "cover",
//       //   backgroundPosition: "center",
//       //   minHeight: "60vh",
//       // }}
//       >
//         <h1
//           className="fw-bold px-2"
//           style={{
//             fontSize: "70px",
//             textShadow: "3px 3px 10px rgba(0,0,0,0.8)",
//           }}
//         >
//           Join GymFit Today
//         </h1>
//       </div>

//       {/* Loader */}
//       <div className="d-flex justify-content-center my-3 ">
//         {isLoading && <ClipLoader size={100} loading={isLoading} color="white" />}
//       </div>

//       {errorMessage && (
//         <h5 className="text-danger text-center fw-bold">{errorMessage}</h5>
//       )}

//       {/* Register Form */}
//       <div className="container my-5">
//         <div className="row justify-content-center">
//           <div className="col-md-6 col-lg-5">
//             <div
//               className="card shadow-lg p-4"
//               style={{
//                 background: "rgba(0,0,0,0.85)",
//                 borderRadius: "20px",
//                 color: "white",
//               }}
//             >
//               <h2 className="text-center mb-4">Create Your Account</h2>
//               <form onSubmit={handleSubmit}>
//                 <input
//                   type="text"
//                   placeholder="Enter your name"
//                   onChange={handleChange}
//                   name="name"
//                   className="form-control my-3 p-3"
//                   value={user.name}
//                 />
//                 <input
//                   type="email"
//                   placeholder="Enter your email"
//                   onChange={handleChange}
//                   name="email"
//                   className="form-control my-3 p-3"
//                   value={user.email}
//                 />
//                 <input
//                   type="password"
//                   placeholder="Enter your password"
//                   onChange={handleChange}
//                   name="password"
//                   className="form-control my-3 p-3"
//                   value={user.password}
//                 />
//                 <input
//                   type="password"
//                   placeholder="Confirm your password"
//                   onChange={handleConfirmPasswordChange}
//                   className="form-control my-3 p-3"
//                   value={confirmPassword}
//                 />
//                 <button
//                   type="submit"
//                   className="btn btn-primary w-100 py-2 fw-bold"
//                   style={{ borderRadius: "10px", fontSize: "18px" }}
//                 >
//                   Register
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Motivation Section */}
//       <div className="container my-5 con">
//         <div className="row text-center">
//           <div className="col-md-4 mb-4">
//             <img
//               src={dumbbellImg}
//               alt="Strength"
//               className="img-fluid rounded shadow"
//             />
//             <h3 className="mt-3">Build Strength</h3>
//             <p className="text-white-50">
//               Access top equipment and boost your endurance.
//             </p>
//           </div>
//           <div className="col-md-4 mb-4">
//             <img
//               src={cardioImg}
//               alt="Cardio"
//               className="img-fluid rounded shadow"
//             />
//             <h3 className="mt-3">Improve Stamina</h3>
//             <p className="text-white-50">
//               Join cardio programs tailored for all levels.
//             </p>
//           </div>
//           <div className="col-md-4 mb-4">
//             <img
//               src={nutritionImg}
//               alt="Nutrition"
//               className="img-fluid rounded shadow"
//             />
//             <h3 className="mt-3">Stay Healthy</h3>
//             <p className="text-white-50">
//               Get nutrition tips to support your fitness journey.
//             </p>
//           </div>
//         </div>
//       </div>
//       <div className="address bg-dark py-5">
//         <div className="container">
//           <div className="row text-center text-md-start">

//             {/* Location */}
//             <div className="col-md-4 d-flex flex-column align-items-center mb-4">
//               <i className="fas fa-map-marker-alt text-primary mb-3" style={{ fontSize: "50px" }}></i>
//               <h4 className="text-white">Location</h4>
//               <p className="text-white-50 mb-0">
//                 123 Fitness Street <br />
//                 Pune, Maharashtra, India
//               </p>
//             </div>

//             {/* Phone */}
//             <div className="col-md-4 d-flex flex-column align-items-center mb-4">
//               <i className="fas fa-phone text-success mb-3" style={{ fontSize: "45px" }}></i>
//               <h4 className="text-white">Phone</h4>
//               <p className="text-white-50 mb-0">
//                 +91 98765 43210 <br />
//                 +91 91234 56789
//               </p>
//             </div>

//             {/* Email */}
//             <div className="col-md-4 d-flex flex-column align-items-center mb-4">
//               <i className="fas fa-envelope text-danger mb-3" style={{ fontSize: "40px" }}></i>
//               <h4 className="text-white">Email</h4>
//               <p className="text-white-50 mb-0">
//                 support@gymfit.com <br />
//                 info@gymfit.com
//               </p>
//             </div>

//           </div>
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// }

// export default Register;
