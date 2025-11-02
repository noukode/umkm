import React from 'react';
import { Code, Workflow, MapPin, FileText, ShoppingCart, TrendingUp } from 'lucide-react';
import '../styles/Services.css';
import { services } from '../mockData';

const iconMap = {
  Code,
  Workflow,
  MapPin,
  FileText,
  ShoppingCart,
  TrendingUp
};

const Services = () => {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header">
          <h2 className="heading-1">Our Services</h2>
          <p className="body-large section-description">
            Solusi digital komprehensif yang disesuaikan untuk mengangkat bisnis Anda
          </p>
        </div>
        
        <div className="services-grid">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <div key={service.id} className="service-card">
                <div className="service-icon">
                  <Icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className="heading-4">{service.title}</h3>
                <p className="body-small">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
