import './certificate.css';
import { FaAward, FaUniversity, FaCode, FaDatabase } from 'react-icons/fa';
import { SiUdemy } from 'react-icons/si';

const Certificates = () => {
  const certs = [
    {
      title: "PostgreSQL Certification",
      provider: "IIT Bombay",
      icon: <FaDatabase />,
      date: "Spoken Tutorial Project",
      color: "#FFD700" // Gold
    },
    {
      title: "Java Full Stack Development",
      provider: "Professional Certification",
      icon: <FaCode />,
      date: "Comprehensive Course",
      color: "#3b82f6" // Blue
    },
    {
      title: "Full Stack Development",
      provider: "upGrad",
      icon: <FaAward />,
      date: "Industry Accredited",
      color: "#e11d48" // Red
    },
    {
      title: "Java Programming Language",
      provider: "Udemy",
      icon: <SiUdemy />,
      date: "Expert Level",
      color: "#a855f7" // Purple
    },
    {
      title: "C & C++ Programming",
      provider: "APEX",
      icon: <FaUniversity />,
      date: "Foundation Level",
      color: "#10b981" // Green
    }
  ];

  return (
    <section className="certs-container">
      <div className="certs-header">
        <h2 className="certs-title">My <span className="highlight">Certificates</span></h2>
        <p className="certs-subtitle">Professional certifications and academic honors.</p>
      </div>

      <div className="certs-grid">
        {certs.map((cert, index) => (
          <div className="cert-card" key={index} style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="cert-glow" style={{ background: cert.color }}></div>
            <div className="cert-content">
              <div className="cert-icon" style={{ color: cert.color }}>
                {cert.icon}
              </div>
              <div className="cert-info">
                <h3>{cert.title}</h3>
                <p className="provider">{cert.provider}</p>
                <span className="date">{cert.date}</span>
              </div>
            </div>
            <div className="cert-footer">
              <button className="verify-btn">View Certificate</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;