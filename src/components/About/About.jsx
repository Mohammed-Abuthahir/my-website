
import './About.css';
import { FaUserAlt, FaGraduationCap, FaCode, FaCoffee, FaRocket } from 'react-icons/fa';
import myPhoto from '../../assets/myphoto.jpeg'; 

const About = () => {
  return (
    <section className="about-container">
      <div className="about-header">
        <h2 className="about-title">About <span className="highlight">Me</span></h2>
        <p className="about-subtitle">Transforming complex problems into elegant software solutions.</p>
      </div>

      <div className="about-content">
        <div className="about-image-side">
          <div className="image-wrapper">
            <img src={myPhoto} alt="Mohammed Abuthahir" />
            <div className="experience-badge">
              <span>Software</span>
              <p>Developer</p>
            </div>
          </div>
        </div>
        <div className="about-text-side">
          <div className="bio-card">
            <h3><FaUserAlt className="blue-icon" /> Who am I  ?</h3>
            <p>
              I am a passionate <strong>Software Developer</strong> based in Madurai. 
              I specialize in building high-quality web applications using <strong>Java, React, and Spring Boot</strong>. 
              I love the process of turning a blank screen into a functional product that solves real-world problems.
            </p>
          </div>

          <div className="about-stats">
            <div className="stat-item">
              <FaGraduationCap className="stat-icon" />
              <div>
                <h4>Education</h4>
                <p>Computer Science Engineering</p>
              </div>
            </div>
            <div className="stat-item">
              <FaCode className="stat-icon" />
              <div>
                <h4>Coding</h4>
                <p>Java Full Stack</p>
              </div>
            </div>
          </div>

          <div className="fun-facts">
            <h3 style={{color:"white"}}>My Daily Fuel</h3>
            <div className="fact-icons">
              <span title="Coding"><FaCode /> Code</span>
              <span title="Coffee"><FaCoffee /> Coffee</span>
              <span title="Innovation"><FaRocket /> Innovation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;