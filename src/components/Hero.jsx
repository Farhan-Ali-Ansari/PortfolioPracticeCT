import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1 className="fade-in">
          Hi, I’m <span className="name-animate">Farhan Ali</span>
        </h1>
        <h2 className="slide-up">WordPress & Front-End Developer</h2>
        <p className="fade-in-delay">
          I create modern, responsive, and user-friendly websites using
          WordPress and React.
        </p>
        <div className="hero-buttons">
          <button className="btn-primary">Hire Me</button>
          <button className="btn-secondary">View Projects</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
