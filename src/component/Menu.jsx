import React from "react";
import { motion } from "framer-motion";

function FitnessBlogs() {
  // Animation Variants
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: i * 0.2 },
    }),
    hover: { scale: 1.05, boxShadow: "0px 15px 40px rgba(110,142,251,0.3)" },
  };

  const blogs = [
    {
      title: "Top 10 Exercises for Building Strength",
      category: "Workout",
      img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1",
      desc: "Discover the best strength-building exercises to help you get fit and build muscle effectively.",
    },
    {
      title: "Healthy Meal Prep Ideas",
      category: "Nutrition",
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
      desc: "Learn how to prepare nutritious meals that support your fitness goals without spending hours in the kitchen.",
    },
    {
      title: "Yoga for Stress Relief",
      category: "Wellness",
      img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b",
      desc: "Explore yoga poses and breathing techniques to reduce stress and improve overall well-being.",
    },
    {
      title: "Cardio Workouts That Burn Fat Fast",
      category: "Workout",
      img: "https://cdn.pixabay.com/photo/2017/01/16/15/28/boxer-1984344_960_720.jpg",
      desc: "Maximize calorie burn with these high-intensity cardio exercises designed for rapid fat loss.",
    },
    {
      title: "Supplements You Actually Need",
      category: "Nutrition",
      img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
      desc: "Cut through the noise and find out which supplements are worth your money and which to avoid.",
    },
    {
      title: "Morning Routines for Peak Performance",
      category: "Lifestyle",
      img: "https://cdn.pixabay.com/photo/2015/07/02/10/22/training-828726_1280.jpg",
      desc: "Kickstart your day with a powerful morning routine that sets you up for success.",
    },
  ];

  return (
    <section id="blogs" className="py-5" style={{ background: "#f9f9ff" }}>
      <div className="container">
        {/* Section Heading */}
        <motion.h2
          className="text-center mb-4 fw-bold pt-3"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            background: "linear-gradient(90deg, #6e8efb, #a777e3)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontSize: "2.6rem",
          }}
        >
          Fitness Trainer Blogs
        </motion.h2>

        {/* Trainer Info Section */}
        <motion.div
          className="row align-items-center mb-5"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="col-md-5 text-center">
            <motion.img
              src="https://cdn.pixabay.com/photo/2017/06/12/12/01/man-2395371_1280."
              alt="Trainer"
              className="img-fluid rounded-4 shadow-lg"
              style={{ maxHeight: "350px", objectFit: "cover" }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
            />
          </div>
          <div className="col-md-7 mt-4 mt-md-0">
            <motion.h3
              className="fw-bold mb-3"
              style={{ color: "#333" }}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              Meet Your Trainer – Rohit sasane
            </motion.h3>

            <motion.p
              className="text-muted mb-3"
              style={{ fontSize: "1rem" }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
            >
          Rohit is a certified fitness coach with over 10 years of
              experience helping clients transform their lives. His expertise
              covers strength training, nutrition planning, yoga, and lifestyle
              coaching. He believes in a holistic approach that combines both
              physical and mental well-being.
            </motion.p>

            <motion.ul
              className="list-unstyled text-muted mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <li>✅ Certified Personal Trainer (ACE)</li>
              <li>✅ Specialist in Nutrition & Meal Planning</li>
              <li>✅ 500+ Clients Transformed</li>
              <li>✅ Expert in Yoga & Stress Management</li>
            </motion.ul>

            <motion.a
              href="contact"
              className="fw-semibold btn shadow-sm"
              style={{
                background: "linear-gradient(90deg, #6e8efb, #a777e3)",
                color: "white",
                borderRadius: "0.6rem",
                padding: "0.7rem 1.5rem",
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Trainer
            </motion.a>
          </div>
        </motion.div>

        {/* Blog Cards */}
        <div className="row g-4">
          {blogs.map((blog, index) => (
            <div key={index} className="col-md-4">
              <motion.div
                className="card h-100 border-0 rounded-4 overflow-hidden"
                variants={cardVariants}
                custom={index}
                initial="hidden"
                whileInView="visible"
                whileHover="hover"
                viewport={{ once: true }}
                style={{
                  background: "white",
                  transition: "all 0.3s ease",
                  borderRadius: "1.2rem",
                }}
              >
                {/* Image with Overlay */}
                <motion.div
                  className="position-relative"
                  style={{ height: "240px", overflow: "hidden" }}
                >
                  <motion.img
                    src={blog.img}
                    loading="lazy"
                    className="w-100 h-100"
                    alt={blog.title}
                    style={{
                      objectFit: "cover",
                      transition: "transform 0.6s ease",
                    }}
                    whileHover={{ scale: 1.1 }}
                  />

                  {/* Gradient Overlay */}
                  <motion.div
                    className="position-absolute top-0 start-0 w-100 h-100"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0,0,0,0.2), rgba(0,0,0,0.6))",
                      transition: "opacity 0.3s ease",
                    }}
                  />

                  {/* Category Badge */}
                  <motion.span
                    className="badge position-absolute top-0 start-0 m-3 px-3 py-2 shadow-sm"
                    style={{
                      background: "linear-gradient(90deg,#6e8efb,#a777e3)",
                      color: "white",
                      fontSize: "0.8rem",
                      borderRadius: "0.5rem",
                      boxShadow: "0 0 10px rgba(110,142,251,0.6)",
                    }}
                    whileHover={{ scale: 1.1 }}
                  >
                    {blog.category}
                  </motion.span>
                </motion.div>

                {/* Card Body */}
                <div className="card-body d-flex flex-column">
                  <h5
                    className="fw-bold"
                    style={{ color: "#333", fontSize: "1.2rem" }}
                  >
                    {blog.title}
                  </h5>
                  <p className="text-muted" style={{ fontSize: "0.95rem" }}>
                    {blog.desc}
                  </p>

                  {/* Stylish Read More */}
                  <motion.a
                    href="#"
                    className="mt-auto fw-semibold"
                    style={{
                      color: "#6e8efb",
                      textDecoration: "none",
                      position: "relative",
                      width: "fit-content",
                    }}
                    whileHover={{ x: 5 }}
                  >
                    Read More →
                    <motion.span
                      className="d-block"
                      style={{
                        height: "2px",
                        background: "linear-gradient(90deg, #6e8efb, #a777e3)",
                        width: "0%",
                        position: "absolute",
                        bottom: "-4px",
                        left: "0",
                      }}
                      whileHover={{ width: "100%" }}
                      transition={{ duration: 0.4 }}
                    />
                  </motion.a>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FitnessBlogs;



