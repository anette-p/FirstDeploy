import React, { useState } from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import "./Contact.css";

export default function Contact() {
  const [alertMessage, setAlertMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setAlertMessage("Message sent successfully!");
    e.target.reset();
    setTimeout(() => setAlertMessage(""), 3000);
  };

  return (
    <div className="contact-container">
      <h2>Contact Me</h2>
      <div className="contact-content">
        <div className="contact-info">
          <h3 className="contact-info-title">Get in Touch</h3>
          <a href="tel:+1234567890" className="info-item">
            <FaPhone className="info-icon" />
            +63 962 635 3317
          </a>
          <a href="mailto:example@email.com" className="info-item">
            <FaEnvelope className="info-icon" />
            mpalomares@gbox.ncf.edu.ph
          </a>
          <div className="info-item">
            <FaMapMarkerAlt className="info-icon" />
            Naga City, Philippines
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} autoComplete="off">
          {alertMessage && <div className="contact-alert">{alertMessage}</div>}

          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Your Name"
            required
            autoComplete="name"
          />

          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Your Email"
            required
            autoComplete="email"
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            placeholder="Your Message"
            required
            rows="5"
            autoComplete="off"
          />

          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}
