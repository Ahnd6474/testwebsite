import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">The Singularity</h1>
        <p className="hero-subtitle">특이점은 온다</p>
        <div className="hero-divider"></div>
        <p className="hero-description">
          A new era of intelligence and consciousness.
        </p>
      </div>
      <div className="hero-background">
        <div className="hero-glow"></div>
      </div>
    </section>
  );
};

export default Hero;
