import React, { useState } from 'react';
import './Navbar.css';
import { NavLink } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isMobile, setIsMobile] = useState(false);
  const navItems = ["Home", "Projects", "Skills", "Certificates", "Resume", "About me", "Contact"];
  const getPath = (item) => {
    switch (item) {
      case "Home": return "/";
      case "Skills": return "/skill";
      case "Certificates": return "/certificate";
      case "About me": return "/about"; 
      default: return `/${item.toLowerCase()}`;
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <span className="logo-kd">MA</span>
        <div className="logo-details">
          <span className="logo-name">Mohammed Abuthahir</span>
          <span className="logo-role">Software Developer</span>
        </div>
      </div>

      <div className="mobile-menu-icon" onClick={() => setIsMobile(!isMobile)}>
        {isMobile ? <FaTimes /> : <FaBars />}
      </div>

      <ul className={isMobile ? "nav-menu nav-links-mobile" : "nav-menu"}>
        {navItems.map((item) => (
          <li key={item} onClick={() => setIsMobile(false)}>
            <NavLink style={{fontSize:"18px", textDecoration:"none", color:"white"}}
              to={getPath(item)}
              className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
              {item}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;