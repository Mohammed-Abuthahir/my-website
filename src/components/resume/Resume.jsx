import React from 'react';
import './Resume.css';
import { FaDownload, FaEye, FaFilePdf } from 'react-icons/fa';
import MyResume from '../../assets/resume.pdf'; // Make sure your PDF is in the assets folder

const Resume = () => {
  return (
    <section className="resume-container">
      <div className="resume-header">
        <h2 className="resume-title">My <span className="highlight">Resume</span></h2>
        <p className="resume-subtitle">View or download my professional experience and technical skills.</p>
      </div>

      <div className="resume-card">
        <div className="resume-icon-box">
          <FaFilePdf className="pdf-icon" />
        </div>
        
        <div className="resume-details">
          <h3>Mohammed Abuthahir_CV</h3>
          <p>Software Developer • React & Java Specialist</p>
        </div>

        <div className="resume-actions">
          <a href={MyResume} target="_blank" rel="noreferrer" className="resume-btn preview">
            View Resume <FaEye />
          </a>
          <a href={MyResume} download="Mohammed_Abuthahir_Resume.pdf" className="resume-btn download">
            Download <FaDownload />
          </a>
        </div>
      </div>
      <div className="resume-preview-area">
        <p>Click "View Resume" to see the full document</p>
      </div>
    </section>
  );
};

export default Resume;