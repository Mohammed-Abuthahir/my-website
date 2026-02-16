import './Project.css';
import Amazon from "../../assets/Amazon.png";
import employee from "../../assets/employee.png";
import hotalweb from "../../assets/hotalweb.png";
import eyeimage from "../../assets/eyeimage.png";
import Yield from "../../assets/Yield.png";
import port from "../../assets/port.png";

const Project = () => {
  const projectList = [
    { img: Amazon, title: "Amazon Clone", tech: "React • CSS • Spring Boot • SQL" },
    { img: Yield, title: "Yield Analysis", tech: "Python • ML • React" },
    { img: employee, title: "Employee Management", tech: "Full Stack Development " },
    { img: hotalweb, title: "Hotel WebSite", tech: "HTML • CSS • JavaScript" },
    { img: eyeimage, title: "Eye Disese Detection using Images", tech: "DataSet • Python • HTML • CSS" },
    { img: port, title: "PortFolio WebSites Using React JS",tech : "React Js • CSS"}
  ];
  return (
    <>
    <section className="projects-container">
      <div className="projects-header">
        <h2 className="projects-title">Featured <span className="highlight">Projects</span></h2>
        <p className="projects-subtitle">A collection of my recent works and technical experiments.</p>
      </div>
      <div className="projects-grid">
        {projectList.map((project, index) => (
          <div className="project-card" key={index} style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="project-image-wrapper">
              <img src={project.img} alt={project.title} className="project-img" />
              <div className="project-overlay">
              
              </div>
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.tech}</p>
            </div>
          </div>
        ))}
      </div>
      
    </section>
    
    </>
  );
}

export default Project;