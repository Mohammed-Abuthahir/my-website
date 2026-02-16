import React from 'react';
import './Skill.css';
import { 
  FaHtml5, FaCss3Alt, FaBootstrap, FaJs, 
  FaReact, FaJava, FaDatabase,FaCode
} from 'react-icons/fa';

import { 
  SiSpringboot, 
  SiMongodb, 
  SiPostman, 
  SiDocker,
  SiLeetcode
} from 'react-icons/si';

const Skill = () => {
  const skills = [
    { name: "HTML", icon: <FaHtml5 />, color: "#E34F26" },
    { name: "CSS", icon: <FaCss3Alt />, color: "#1572B6" },
    { name: "BootStrap", icon: <FaBootstrap />, color: "#7952B3" },
    { name: "JavaScript", icon: <FaJs />, color: "#F7DF1E" },
    { name: "React Js", icon: <FaReact />, color: "#61DAFB" },
    { name: "Java", icon: <FaJava />, color: "#007396" },
    { name: "Spring Boot", icon: <SiSpringboot />, color: "#6DB33F" },
    { name: "SQL", icon: <FaDatabase />, color: "#336791" },
    { name: "Mongo DB", icon: <SiMongodb />, color: "#47A248" },
    { name: "Postman", icon: <SiPostman />, color: "#FF6C37" }, 
    { name: "Docker", icon: <SiDocker />, color: "#2496ED" },  
    { name : "Leetcode",icon: <SiLeetcode/>,color :"#47A248"}
  ];

  return (
    <section className="skills-container">
      <div className="skills-header">
        <h2 className="skills-title">Technical <span className="highlight">Proficiency</span></h2>
        <p className="skills-subtitle">The tools and technologies I use to bring ideas to life.</p>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index} style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="skill-icon" style={{ color: skill.color }}>
              {skill.icon}
            </div>
            <p className="skill-name">{skill.name}</p>
            <div className="skill-progress-bg">
              <div className="skill-progress-fill" style={{ width: '85%', backgroundColor: skill.color }}></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skill;