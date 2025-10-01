import React from "react";
import { motion } from "framer-motion";

function Contact() {
  return (
    <section className="py-5" style={{ background: "linear-gradient(to bottom right, #ffe5e5, #fff1cc, #ffe6cc)" }}>
      <div className="container">
        {/* Header */}
        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="display-4 fw-bold text-dark mb-3">Get in Touch</h2>
          <p className="lead text-dark">
            Have a question or feedback? Fill out the form or contact us directly and we’ll get back to you.
          </p>
        </motion.div>

        <div className="row g-4">
          {/* Contact Info */}
          <motion.div
            className="col-md-5"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="card shadow-lg border-0 rounded-4 p-4 h-100">
              <h3 className="card-title mb-4">Contact Information</h3>
              <p className="text-muted mb-4">
                Reach out via email, phone, or visit our location. We are happy to assist you.
              </p>
              <ul className="list-unstyled">
                <li className="mb-3 d-flex align-items-center">
                  <span className="bg-danger text-white rounded-circle p-3 me-3 fs-4 shadow-sm">📧</span>
                  <span>rsasane258@gmail.com</span>
                </li>
                <li className="mb-3 d-flex align-items-center">
                  <span className="bg-danger text-white rounded-circle p-3 me-3 fs-4 shadow-sm">📞</span>
                  <span>+91 8088247751</span>
                </li>
                <li className="d-flex align-items-center">
                  <span className="bg-danger text-white rounded-circle p-3 me-3 fs-4 shadow-sm">📍</span>
                  <span>123 Sangli, Khatav, Maharashtra</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="col-md-7"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="card shadow-lg border-0 rounded-4 p-4">
              <h3 className="card-title mb-4">Send a Message</h3>
              <form>
                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control form-control-lg rounded-pill shadow-sm"
                    placeholder="Your Name"
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="email"
                    className="form-control form-control-lg rounded-pill shadow-sm"
                    placeholder="Your Email"
                  />
                </div>
                <div className="mb-3">
                  <textarea
                    className="form-control form-control-lg rounded-4 shadow-sm"
                    rows="5"
                    placeholder="Your Message"
                  ></textarea>
                </div>
                <motion.button
                  type="submit"
                  className="btn btn-danger btn-lg w-100 rounded-pill shadow-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Send Message
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;





