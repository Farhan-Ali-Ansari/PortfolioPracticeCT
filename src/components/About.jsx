import React from "react";
import "./About.css";
import profileImg from "../assets/IMG_20220919_163152_673.jpg";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        {/* Left Side - Image */}
        <div className="about-img">
          <img src={profileImg} alt="Farhan Ali" />
        </div>

        {/* Right Side - Text */}
        <div className="about-text">
          <h2 className="about-title">About Me</h2>
          <p className="about-desc">
            I’m <span>Farhan Ali</span>, a passionate WordPress and Front-End Developer.
            I enjoy transforming ideas into reality through clean, responsive,
            and visually appealing websites. I focus on delivering fast,
            user-friendly, and pixel-perfect web experiences.
          </p>
          <p className="about-desc">
            I’ve worked on projects including eCommerce stores, educational
            sites, and creative landing pages — always ensuring a blend of
            performance and design.
          </p>
          <button className="about-btn">Download CV</button>
        </div>
      </div>
    </section>
  );
};

export default About;
