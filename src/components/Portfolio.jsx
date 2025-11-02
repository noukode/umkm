import React from 'react';
import '../styles/Portfolio.css';
import { portfolio } from '../mockData';

const Portfolio = () => {
  return (
    <section id="portfolio" className="portfolio-section">
      <div className="container">
        <div className="section-header">
          <h2 className="heading-1">Our Work</h2>
          <p className="body-large section-description">
          Mengubah visi menjadi pengalaman digital yang luar biasa
          </p>
        </div>
        
        <div className="portfolio-grid">
          {portfolio.map((project) => (
            <div key={project.id} className="portfolio-card">
              <div className="portfolio-image-wrapper">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="portfolio-image"
                />
                <div className="portfolio-overlay">
                  <span className="caption">{project.category}</span>
                </div>
              </div>
              <div className="portfolio-content">
                <h3 className="heading-4">{project.title}</h3>
                <p className="body-small">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
