import React, { useState } from 'react';
import './Contact.css';
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Message Sent:", formData);
    alert("Thanks for reaching out! This is a demo. Integrate EmailJS to receive emails.");
  };

  return (
    <section className="contact-container">
      <div className="contact-header">
        <h2 className="contact-title">Get In <span className="highlight">Touch</span></h2>
        <p className="contact-subtitle">Have a project in mind or just want to say hi? My inbox is always open.</p>
      </div>

      <div className="contact-content">
        {/* Left Side: Contact Info */}
        <div className="contact-info">
          <div className="info-item">
            <div className="info-icon"><FaEnvelope /></div>
            <div className="info-text">
              <label>Email</label>
              <p>mohammedabuthahir214@gmail.com</p>
            </div>
          </div>
          <div className="info-item">
            <div className="info-icon"><FaPhoneAlt /></div>
            <div className="info-text">
              <label>Phone</label>
              <p>+91 8682096578</p>
            </div>
          </div>
          <div className="info-item">
            <div className="info-icon"><FaMapMarkerAlt /></div>
            <div className="info-text">
              <label>Location</label>
              <p>Madurai, Tamil Nadu</p>
            </div>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <input 
              type="text" 
              placeholder="Your Name" 
              required 
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="input-group">
            <input 
              type="email" 
              placeholder="Your Email" 
              required 
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div className="input-group">
            <textarea 
              placeholder="Your Message" 
              rows="5" 
              required 
              onChange={(e) => setFormData({...formData, message: e.target.value})}
            ></textarea>
          </div>
          <button type="submit" className="submit-btn">
            Send Message <FaPaperPlane />
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;