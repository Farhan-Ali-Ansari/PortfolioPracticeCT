import React, { useEffect } from "react";
import "./Projects.css";
import AOS from "aos";
import "aos/dist/aos.css";
import royal from "../assets/royal.png";
import maamta from "../assets/mamta.jpeg";
import bits from "../assets/bits.png";
import itair from "../assets/it.png";
import queens from "../assets/queens.png";
import Email from "../assets/Email Subs.png";
import Generate from "../assets/Generate Random Pass.png";


const Projects = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const wordpressProjects = [
    { id: 1, title: "Royal Collections", image: royal, link: "#" },
    { id: 2, title: "Maamta Kids Store", image: maamta, link: "#" },
    { id: 3, title: "BITS School", image: bits, link: "#" },
    { id: 4, title: "IT Air Travel", image: itair, link: "#" },
    { id: 5, title: "Queens Beanery Burger Store", image: queens, link: "#" },
  ];

  const otherProjects = [
    { id: 6, title: "Email Subscription with GSheets", image: Email, link: "#" },
    { id: 7, title: "Generate Random Password", image: Generate, link: "#" },
  ];

  return (
    <section className="projects" id="projects">
      <h2 className="projects-title" data-aos="fade-down">My Projects</h2>

      {/* WordPress Projects */}
      <div className="projects-section">
        <h3 className="category-title" data-aos="zoom-in">WordPress Projects</h3>
        <div className="projects-container">
          {wordpressProjects.map((project, index) => (
            <div
              className="project-card"
              key={project.id}
              data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
            >
              <img src={project.image} alt={project.title} />
              <h4>{project.title}</h4>
              <a href={project.link} className="project-btn" target="_blank" rel="noreferrer">
                Visit Site
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Other Projects */}
      <div className="projects-section">
        <h3 className="category-title" data-aos="zoom-in">Other Projects</h3>
        <div className="projects-container">
          {otherProjects.map((project, index) => (
            <div
              className="project-card"
              key={project.id}
              data-aos={index % 2 === 0 ? "fade-up" : "fade-down"}
            >
              <img src={project.image} alt={project.title} />
              <h4>{project.title}</h4>
              <a href={project.link} className="project-btn" target="_blank" rel="noreferrer">
                View Project
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
