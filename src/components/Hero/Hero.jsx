import React from 'react';
import './Hero.css';
// 1. IMPORT your image here (Assuming it's in src/assets)
import myPhoto from '../../assets/myphoto.jpeg'; 
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa';

const Hero = () => {
  const tags = [
    "Java Enthusiast", 
    "Software Engineer", 
    "Web Development", 
    "Backend Developer", 
  ];

  return (
    <section className="hero-container">
      <div className="hero-main">
        {/* Profile Image with Glow */}
        <div className="profile-wrapper">
          <div className="glow-effect"></div>
          {/* 2. USE the imported variable here */}
          <img src={myPhoto} alt="Mohammed Abuthahir" className="profile-img" />
        </div>

        {/* Text Content */}
        <div className="hero-content">
          <h1 className="hero-title">
            Hi, I'm <span className="name-highlight">Mohammed Abuthahir</span>
          </h1>
          <p className="hero-subtitle">Software Engineer | Frontend Developer</p>
          <div className="tags-grid">
            {tags.map((tag) => (
              <span key={tag} className="hero-tag">{tag}</span>
            ))}
          </div>

          <div className="info-cards-row">
            <div className="info-card">
              <span className="icon">📍</span>
              <div className="card-txt">
                <label>Location</label>
                <p>Madurai, India</p>
              </div>
            </div>
            <div className="info-card">
              <span className="icon">🎯</span>
              <div className="card-txt">
                <label>Expertise</label>
                <p>Java FullStack Development</p>
              </div>
            </div>
            <div className="info-card">
              <span className="icon">✉️</span>
              <div className="card-txt">
                <label>Contact</label>
                <p className="email" style={{fontSize:"20px"}}>mohammedabuthahir214@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="connect-section">
        <h3>Connect</h3>
        <div className="social-links">
          <a href="https://github.com" target="_blank" rel="noreferrer"><FaGithub /></a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer"><FaLinkedin /></a>
          <a href="mailto:kunjd2803@gmail.com"><FaEnvelope /></a>
          <a href="#"><FaWhatsapp /></a>
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaFacebook /></a>
        </div>
      </div>
    </section>
  );
};

export default Hero;