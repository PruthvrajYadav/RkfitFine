// import React from 'react'
// import { Container, Dropdown, Nav, Navbar } from 'react-bootstrap'
// import { useDispatch, useSelector } from 'react-redux'
// import { Link, useNavigate } from 'react-router-dom'
// import { logout } from '../slice/userSlice'
// import ProtectedRout from './ProtectedRout'


// function NavBar1() {
//     const navigate = useNavigate()
//     const dispatch = useDispatch()
//     const user = useSelector(state => state.user.user)
//     const token = localStorage.getItem("token")

//     return (

//         <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
//             <div className="container">

//                 {/* <Link className='navbar-brand fw-bold text-danger' to="/">RK fitFine </Link> */}
//                  <Link className="navbar-brand fw-bold text-danger d-flex align-items-center" to="/">
//           {/* Logo */}
//           <img
//             src="https://cdn-icons-png.flaticon.com/512/2964/2964514.png"
//             alt="Fitness Logo"
//             style={{
//               height: "40px",
//               width: "40px",
//               marginRight: "10px",
//               borderRadius: "50%",
//               objectFit: "cover",
//             }}
//           />
//           RK fitFine
//         </Link>
//                 <button
//                     className="navbar-toggler"
//                     type="button"
//                     data-bs-toggle="collapse"
//                     data-bs-target="#navbarNav"
//                 >
//                     <span className="navbar-toggler-icon"></span>
//                 </button>

//                 <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
//                     <ul className="navbar-nav">
//                         <li className="nav-item">
//                             <Link className='nav-link' to="/">Home</Link>
//                         </li>

//                         {user && (
//                             <>
//                                 <li className="nav-item">
//                                     <Link className='nav-link' to="/menu">Blog</Link>
//                                 </li>
//                                 <li className="nav-item">
//                                     <Link className='nav-link' to="/book-table">Book</Link>
//                                 </li>

//                             </>

//                         )}

//                         <li className="nav-item">
//                             <Link className='nav-link' to="/contact">Contact</Link>
//                         </li>

//                         {!user && (
//                             <>
//                                 <li className="nav-item">
//                                     <Link className='nav-link' to="/login">Login</Link>
//                                 </li>
//                                 <li className="nav-item">
//                                     <Link className='nav-link' to="/register">Register</Link>
//                                 </li>
//                             </>
//                         )}
//                         {user && (
//                             <><li className="nav-item">
//                                     <button className="btn btn-outline-primary" onClick={()=>{dispatch(logout()); navigate("/")} }>Log-Out</button>
//                                 </li>
//                             </>
//                         )}

//                     </ul>
//                 </div>
//             </div>
//         </nav>


//     )
// }

// export default NavBar1

import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../slice/userSlice";

function NavBar1() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.user);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow-sm">
      <div className="container">
        {/* Logo + Brand */}
        <Link
          className="navbar-brand fw-bold d-flex align-items-center"
          to="/"
          style={{
            fontSize: "1.5rem",
            letterSpacing: "1px",
            background: "linear-gradient(90deg, #6e8efb, #a777e3)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/2964/2964514.png"
            alt="Fitness Logo"
            style={{
              height: "40px",
              width: "40px",
              marginRight: "10px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />
          RK FitFine
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav align-items-center">
            <li className="nav-item">
              <Link className="nav-link px-3" to="/">
                Home
              </Link>
            </li>

            {user && (
              <>
                <li className="nav-item">
                  <Link className="nav-link px-3" to="/menu">
                    Blog
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link px-3" to="/book-table">
                    Book
                  </Link>
                </li>
              </>
            )}

            <li className="nav-item">
              <Link className="nav-link px-3" to="/contact">
                Contact
              </Link>
            </li>

            {/* Login/Register or Logout */}
            {!user ? (
              <>
                <li className="nav-item">
                  <Link
                    to="/login"
                    className="btn btn-outline-light me-2 px-3 py-2 fw-semibold"
                    style={{
                      borderRadius: "0.6rem",
                      borderColor: "#6e8efb",
                      color: "#6e8efb",
                      transition: "all 0.3s ease",
                    }}
                  >
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    to="/register"
                    className="btn fw-semibold text-white px-3 py-2"
                    style={{
                      background: "linear-gradient(90deg,#6e8efb,#a777e3)",
                      borderRadius: "0.6rem",
                      transition: "all 0.3s ease",
                    }}
                  >
                    Register
                  </Link>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <button
                  className="btn fw-semibold text-white px-3 py-2"
                  style={{
                    background: "linear-gradient(90deg,#ff6a6a,#ff3d3d)",
                    borderRadius: "0.6rem",
                  }}
                  onClick={() => {
                    dispatch(logout());
                    navigate("/login");
                  }}
                >
                  Logout
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default NavBar1;

