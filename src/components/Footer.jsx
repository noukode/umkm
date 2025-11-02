import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import '../styles/Footer.css';
import { contactInfo, companyInfo } from '../mockData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3 className="heading-4 footer-logo">{companyInfo.name}</h3>
            <p className="body-small footer-description">
              Transforming ideas into digital reality through innovative solutions.
            </p>
          </div>
          
          <div className="footer-col">
            <h4 className="caption footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#services" className="footer-link">Layanan</a></li>
              <li><a href="#portfolio" className="footer-link">Portofolio</a></li>
              <li><a href="#testimonials" className="footer-link">Testimoni</a></li>
              <li><a href="#contact" className="footer-link">Kontak</a></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4 className="caption footer-heading">Kontak</h4>
            <ul className="footer-contact">
              <li className="footer-contact-item">
                <Mail size={16} />
                <a href={`mailto:${contactInfo.email}`} className="footer-link">
                  {contactInfo.email}
                </a>
              </li>
              <li className="footer-contact-item">
                <Phone size={16} />
                <a href={`tel:${contactInfo.phone}`} className="footer-link">
                  {contactInfo.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="body-small">
            &copy; {currentYear} {companyInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
