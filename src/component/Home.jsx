import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function Home() {
  // Initialize AOS when component mounts
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true, // animate only once
      easing: "ease-in-out",
    });
  }, []);

  // List of hero images
  const heroImages = [
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1920&q=80",
    "https://cdn.pixabay.com/photo/2017/03/13/21/20/farmer-walks-2141221_960_720.jpg",
  ];

  return (
    <>
      {/* HERO SECTION - Bootstrap Carousel */}
      <section id="home" className="hero position-relative">
        <div
          id="heroCarousel"
          className="carousel slide carousel-fade"
          data-bs-ride="carousel"
          data-bs-interval="4000"
        >
          {/* Carousel Slides */}
          <div className="carousel-inner">
            {heroImages.map((image, index) => (
              <div
                key={index}
                className={`carousel-item ${index === 0 ? "active" : ""}`}
              >
                <div
                  className="d-block w-100 position-relative"
                  style={{
                    backgroundImage: `url(${image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "100vh",
                  }}
                >
                  {/* Overlay */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      background: "rgba(0, 0, 0, 0.6)",
                      zIndex: 0,
                    }}
                  ></div>

                  {/* Text Content */}
                  <div
                    className="position-absolute top-50 start-50 translate-middle text-center text-white"
                    style={{ zIndex: 1 }}
                    data-aos="zoom-in"
                  >
                    <h1 className="display-3 fw-bold">
                      Transform Your Body, Transform Your Life
                    </h1>
                    <p className="lead mb-4">
                      Personal Training Tailored Just For You
                    </p>
                    <a href="login" className="btn btn-danger btn-lg">
                      Start Your Journey
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Prev Button */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide="prev"
          >
            <span
              className="carousel-control-prev-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Previous</span>
          </button>

          {/* Next Button */}
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide="next"
          >
            <span
              className="carousel-control-next-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-5 bg-light">
        <div className="container">
          <h2 className="fw-bold text-center mb-5" data-aos="fade-down">
            About Me
          </h2>
          <div className="row justify-content-center">
            <div className="col-md-8">
              <div
                className="card shadow-lg border-0 rounded-4 overflow-hidden about-card"
                data-aos="fade-up"
              >
                <div className="row g-0 align-items-center">
                  {/* Profile Image */}
                  <div className="col-md-5">
                    <img
                      src="https://cdn.pixabay.com/photo/2017/06/07/00/54/man-2378982_1280.jpg"
                      className="img-fluid h-100 w-100"
                      style={{ objectFit: "cover" }}
                      alt="Trainer"
                    />
                  </div>

                  {/* About Text */}
                  <div className="col-md-7">
                    <div className="card-body p-4">
                      <h4
                        className="card-title fw-bold text-danger mb-3"
                        data-aos="fade-right"
                      >
                        John Doe
                      </h4>
                      <p className="card-text lead" data-aos="fade-left">
                        I’m a certified fitness trainer with over{" "}
                        <strong>8 years of experience</strong> helping clients
                        achieve their fitness goals. Whether you want to{" "}
                        <em>lose weight, build muscle, or improve health</em>, I
                        create <span className="fw-bold">custom training</span>{" "}
                        and nutrition plans just for you.
                      </p>
                      <ul className="list-unstyled mt-3" data-aos="fade-up">
                        <li className="mb-2">✅ Certified Personal Trainer</li>
                        <li className="mb-2">✅ 8+ Years Experience</li>
                        <li className="mb-2">
                          ✅ Specialized in Weight Loss & Muscle Gain
                        </li>
                      </ul>
                      <a
                        href="#programs"
                        className="btn btn-danger mt-3"
                        data-aos="zoom-in"
                      >
                        View My Programs
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
<section id="programs" className="py-5">
  <div className="container text-center">
    <h2 className="fw-bold mb-5" data-aos="fade-down">
      Training Programs
    </h2>
    <div className="row">
      {/* Weight Loss */}
      <div className="col-md-4 mb-4" data-aos="zoom-in">
        <div className="card shadow-lg p-3 h-100">
          <img
            src="https://cdn.pixabay.com/photo/2017/04/26/09/44/sport-2262083_960_720.jpg"
            className="card-img-top rounded"
            alt="Weight Loss"
          />
          <div className="card-body d-flex flex-column">
            <h5 className="card-title">Weight Loss Program</h5>
            <p className="card-text">
              Burn fat and tone your body with personalized training and diet plans.
            </p>
            <a href="#" className="btn read-more-btn mt-auto" data-aos="zoom-in" data-aos-delay="100">
              Read More
            </a>
          </div>
        </div>
      </div>

      {/* Muscle Building */}
      <div className="col-md-4 mb-4" data-aos="zoom-in" data-aos-delay="200">
        <div className="card shadow-lg p-3 h-100">
          <img
            src="https://cdn.pixabay.com/photo/2018/03/24/14/24/man-3256751_960_720.jpg"
            className="card-img-top rounded"
            alt="Muscle Building"
          />
          <div className="card-body d-flex flex-column">
            <h5 className="card-title">Muscle Building Program</h5>
            <p className="card-text">
              Gain strength and build lean muscle with a proven workout strategy.
            </p>
            <a href="#" className="btn read-more-btn mt-auto" data-aos="zoom-in" data-aos-delay="200">
              Read More
            </a>
          </div>
        </div>
      </div>

      {/* General Fitness */}
      <div className="col-md-4 mb-4" data-aos="zoom-in" data-aos-delay="300">
        <div className="card shadow-lg p-3 h-100">
          <img
            src="https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=800&q=80"
            className="card-img-top rounded"
            alt="General Fitness"
          />
          <div className="card-body d-flex flex-column">
            <h5 className="card-title">General Fitness</h5>
            <p className="card-text">
              Improve stamina, flexibility, and overall health with guided sessions.
            </p>
            <a href="#" className="btn read-more-btn mt-auto" data-aos="zoom-in" data-aos-delay="300">
              Read More
            </a>
          </div>
        </div>
      </div>

      {/* Yoga */}
      <div className="col-md-4 mb-4" data-aos="flip-left">
        <div className="card shadow-lg p-3 h-100">
          <img
            src="https://cdn.pixabay.com/photo/2016/11/22/23/29/meditate-1851165_960_720.jpg"
            className="card-img-top rounded"
            alt="Yoga"
          />
          <div className="card-body d-flex flex-column">
            <h5 className="card-title">Yoga & Flexibility</h5>
            <p className="card-text">
              Enhance flexibility, reduce stress, and improve balance with guided yoga sessions.
            </p>
            <a href="#" className="btn read-more-btn mt-auto" data-aos="zoom-in" data-aos-delay="400">
              Read More
            </a>
          </div>
        </div>
      </div>

      {/* Cardio Training */}
      <div className="col-md-4 mb-4" data-aos="flip-right">
        <div className="card shadow-lg p-3 h-100">
          <img
            src="https://cdn.pixabay.com/photo/2016/11/22/22/24/adult-1850925_1280.jpg"
            className="card-img-top rounded"
            alt="Cardio"
          />
          <div className="card-body d-flex flex-column">
            <h5 className="card-title">Cardio Training</h5>
            <p className="card-text">
              Boost endurance, burn calories, and strengthen your heart with intensive cardio workouts.
            </p>
            <a href="#" className="btn read-more-btn mt-auto" data-aos="zoom-in" data-aos-delay="500">
              Read More
            </a>
          </div>
        </div>
      </div>

      {/* Nutrition Guidance */}
      <div className="col-md-4 mb-4" data-aos="fade-up">
        <div className="card shadow-lg p-3 h-100">
          <img
            src="https://cdn.pixabay.com/photo/2018/09/23/09/31/smoothie-3697014_960_720.jpg"
            className="card-img-top rounded"
            alt="Nutrition"
          />
          <div className="card-body d-flex flex-column">
            <h5 className="card-title">Nutrition Guidance</h5>
            <p className="card-text">
              Learn healthy eating habits and get diet plans tailored for your goals.
            </p>
            <a href="#" className="btn read-more-btn mt-auto" data-aos="zoom-in" data-aos-delay="600">
              Read More
            </a>
          </div>
        </div>
      </div>
    </div>

    {/* Inline Button Styles */}
    <style jsx>{`
      .read-more-btn {
        position: relative;
        font-weight: 600;
        letter-spacing: 0.5px;
        border-radius: 30px;
        padding: 10px 20px;
        border: 2px solid #dc3545;
        color: #dc3545;
        transition: all 0.3s ease-in-out;
        overflow: hidden;
      }

      .read-more-btn:hover {
        background-color: #dc3545;
        color: #fff;
        transform: translateY(-3px) scale(1.05);
        box-shadow: 0 6px 15px rgba(220, 53, 69, 0.3);
      }

      .read-more-btn::after {
        content: "→";
        position: absolute;
        right: -20px;
        opacity: 0;
        transition: all 0.3s ease-in-out;
      }

      .read-more-btn:hover::after {
        right: 10px;
        opacity: 1;
      }
    `}</style>
  </div>
</section>


    </>
  );
}

export default Home;



// import React from "react";

// {/* <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>,
// <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet"></link>,
// <script src="app.js"></script> */}

// function Home() {
//   // List of hero images
//   const heroImages = [
//     "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1920&q=80",
//     "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1920&q=80",
//     "https://cdn.pixabay.com/photo/2017/03/13/21/20/farmer-walks-2141221_960_720.jpg",
//   ];

//   return (
//     <>
//       {/* HERO SECTION - Bootstrap Carousel */}
//       <section id="home" className="hero position-relative">
//         <div
//           id="heroCarousel"
//           className="carousel slide carousel-fade"
//           data-bs-ride="carousel"
//           data-bs-interval="4000" // Slide every 4 seconds
//         >
//           {/* Carousel Slides */}
//           <div className="carousel-inner">
//             {heroImages.map((image, index) => (
//               <div
//                 key={index}
//                 className={`carousel-item ${index === 0 ? "active" : ""}`}
//               >
//                 {/* Fullscreen Background Image */}
//                 <div
//                   className="d-block w-100 position-relative"
//                   style={{
//                     backgroundImage: `url(${image})`,
//                     backgroundSize: "cover",
//                     backgroundPosition: "center",
//                     height: "100vh",
//                   }}
//                 >
//                   {/* Overlay for better text contrast */}
//                   <div
//                     style={{
//                       position: "absolute",
//                       top: 0,
//                       left: 0,
//                       width: "100%",
//                       height: "100%",
//                       background: "rgba(0, 0, 0, 0.6)",
//                       zIndex: 0,
//                     }}
//                   ></div>

//                   {/* Text Content */}
//                   <div
//                     className="position-absolute top-50 start-50 translate-middle text-center text-white"
//                     style={{ zIndex: 1 }}
//                   >
//                     <h1 className="display-3 fw-bold">
//                       Transform Your Body, Transform Your Life
//                     </h1>
//                     <p className="lead mb-4">
//                       Personal Training Tailored Just For You
//                     </p>
//                     <a href="login" className="btn btn-danger btn-lg">
//                       Start Your Journey
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Prev Button */}
//           <button
//             className="carousel-control-prev"
//             type="button"
//             data-bs-target="#heroCarousel"
//             data-bs-slide="prev"
//           >
//             <span
//               className="carousel-control-prev-icon"
//               aria-hidden="true"
//             ></span>
//             <span className="visually-hidden">Previous</span>
//           </button>

//           {/* Next Button */}
//           <button
//             className="carousel-control-next"
//             type="button"
//             data-bs-target="#heroCarousel"
//             data-bs-slide="next"
//           >
//             <span
//               className="carousel-control-next-icon"
//               aria-hidden="true"
//             ></span>
//             <span className="visually-hidden">Next</span>
//           </button>
//         </div>
//       </section>
      
      
//       {/* About Section// */}
//       {/* <section id="about" className="py-5 bg-light">
//         <div className="container text-center">
//           <h2 className="fw-bold mb-4">About Me</h2>
//           <p className="lead mx-auto" style={{ maxWidth: "700px" }}>
//             Hi, I'm <strong>John Doe</strong>, a certified fitness trainer with
//             over 8 years of experience helping clients achieve their fitness
//             goals. Whether you're looking to lose weight, build muscle, or
//             improve overall health, I provide customized workout plans and
//             nutrition guidance to ensure your success.
//           </p>
//         </div>
//       </section> */}

// {/* About Section */}
// <section id="about" className="py-5 bg-light">
//   <div className="container">
//     <h2 className="fw-bold text-center mb-5">About Me</h2>
//     <div className="row justify-content-center">
//       <div className="col-md-8">
//         <div className="card shadow-lg border-0 rounded-4 overflow-hidden about-card animate__animated animate__fadeInUp">
//           <div className="row g-0 align-items-center">
//             {/* Profile Image */}
//             <div className="col-md-5">
//               <img
//                 src="https://cdn.pixabay.com/photo/2017/06/07/00/54/man-2378982_1280.jpg"
//                 className="img-fluid h-100 w-100"
//                 style={{ objectFit: "cover" }}
//                 alt="Trainer"
//               />
//             </div>

//             {/* About Text */}
//             <div className="col-md-7">
//               <div className="card-body p-4">
//                 <h4 className="card-title fw-bold text-danger mb-3">
//                   John Doe
//                 </h4>
//                 <p className="card-text lead">
//                   I’m a certified fitness trainer with over{" "}
//                   <strong>8 years of experience</strong> helping clients achieve
//                   their fitness goals. Whether you want to{" "}
//                   <em>lose weight, build muscle, or improve overall health</em>,
//                   I create <span className="fw-bold">customized training</span>{" "}
//                   and nutrition plans designed just for you.
//                 </p>
//                 <ul className="list-unstyled mt-3">
//                   <li className="mb-2">✅ Certified Personal Trainer</li>
//                   <li className="mb-2">✅ 8+ Years Experience</li>
//                   <li className="mb-2">✅ Specialized in Weight Loss & Muscle Gain</li>
//                 </ul>
//                 <a href="#programs" className="btn btn-danger mt-3">
//                   View My Programs
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   </div>
// </section>

      

//       {/* Services / Programs Section */}
//       <section id="programs" className="py-5">
//         <div className="container text-center">
//           <h2 className="fw-bold mb-5">Training Programs</h2>
//           <div className="row">
//             {/* Weight Loss */}
//             <div className="col-md-4 mb-4">
//               <div className="card shadow-lg p-3">
//                 <img
//                   src="https://cdn.pixabay.com/photo/2017/04/26/09/44/sport-2262083_960_720.jpg"
//                   className="card-img-top rounded"
//                   alt="Weight Loss"
//                 />
//                 <div className="card-body">
//                   <h5 className="card-title">Weight Loss Program</h5>
//                   <p className="card-text">
//                     Burn fat and tone your body with personalized training and
//                     diet plans.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Muscle Building */}
//             <div className="col-md-4 mb-4">
//               <div className="card shadow-lg p-3">
//                 <img
//                   src="https://cdn.pixabay.com/photo/2018/03/24/14/24/man-3256751_960_720.jpg"
//                   className="card-img-top rounded"
//                   alt="Muscle Building"
//                 />
//                 <div className="card-body">
//                   <h5 className="card-title">Muscle Building Program</h5>
//                   <p className="card-text">
//                     Gain strength and build lean muscle with a proven workout
//                     strategy.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* General Fitness */}
//             <div data-aos="fade-up" className="col-md-4 mb-4">
//               <div className="card shadow-lg p-3">
//                 <img
//                   src="https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=800&q=80"
//                   className="card-img-top rounded"
//                   alt="General Fitness"
//                 />
//                 <div className="card-body">
//                   <h5 className="card-title">General Fitness</h5>
//                   <p className="card-text">
//                     Improve your stamina, flexibility, and overall health with
//                     guided sessions.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//     </>
//   );
// }
// <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>

// export default Home; 