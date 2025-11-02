import React from 'react';
import { ArrowRight } from 'lucide-react';
import '../styles/Hero.css';
import { companyInfo } from '../mockData';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section">
      <div className="hero-background">
        <img 
          src="https://images.unsplash.com/photo-1632910121591-29e2484c0259?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHx0ZWNobm9sb2d5JTIwY29sbGFib3JhdGlvbnxlbnwwfHx8fDE3NjIwOTE2NzJ8MA&ixlib=rb-4.1.0&q=85"
          alt="NouKode workspace"
          className="hero-image"
        />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container hero-content">
        <div className="hero-text">
          <h1 className="brand-display">{companyInfo.tagline}</h1>
          <p className="body-large hero-description">
            {companyInfo.description}
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={scrollToContact}>
              Start Your Project <ArrowRight size={20} />
            </button>
            <button className="btn-secondary" onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}>
              Explore Services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
