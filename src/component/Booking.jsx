import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { createBooking } from "../slice/bookingSlice";

function Booking() {
  const [formData, setFormData] = useState({ date: "", time: "", service: "" });
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.booking.loading);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(createBooking(formData));
    alert("🎉 Booking request submitted successfully!");
    setFormData({ date: "", time: "", service: "" });
  };

  return (
    <div
      className="min-vh-100 d-flex justify-content-center align-items-center"
      style={{
        background: "linear-gradient(135deg, #6e8efb, #a777e3)",
        padding: "20px",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="card shadow-lg p-4 rounded-4"
        style={{ maxWidth: "500px", width: "100%", backgroundColor: "#fff" }}
      >
        <motion.h2
          className="text-center mb-4 fw-bold"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          style={{ color: "#6e8efb" }}
        >
          Book an Appointment
        </motion.h2>

        <form onSubmit={handleSubmit}>
          {/* Date */}
          <motion.div
            className="mb-3"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <label className="form-label fw-semibold">Date</label>
            <input
              type="date"
              name="date"
              className="form-control form-control-lg rounded-3"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </motion.div>

          {/* Time */}
          <motion.div
            className="mb-3"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <label className="form-label fw-semibold">Time</label>
            <input
              type="time"
              name="time"
              className="form-control form-control-lg rounded-3"
              value={formData.time}
              onChange={handleChange}
              required
            />
          </motion.div>

          {/* Service */}
          <motion.div
            className="mb-3"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <label className="form-label fw-semibold">Service</label>
            <select
              name="service"
              className="form-select form-select-lg rounded-3"
              value={formData.service}
              onChange={handleChange}
              required
            >
              <option value="">Select Service</option>
              <option value="Consultation">Consultation</option>
              <option value="Therapy">Therapy</option>
              <option value="Checkup">Checkup</option>
            </select>
          </motion.div>

          {/* Button */}
          <motion.div
            className="d-grid"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <button
              type="submit"
              className="btn btn-lg text-white rounded-3"
              style={{
                background: "linear-gradient(90deg, #6e8efb, #a777e3)",
                boxShadow: "0 4px 15px rgba(110, 142, 251, 0.3)",
                transition: "0.3s",
              }}
              disabled={loading}
            >
              {loading ? "Booking..." : "Book Now"}
            </button>
          </motion.div>
        </form>
      </motion.div>
    </div>
  );
}

export default Booking;
