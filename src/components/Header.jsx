import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import '../styles/Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo">
          <span className="logo-text">NouKode</span>
        </div>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            <button className="nav-link" onClick={() => scrollToSection('services')}>Layanan</button>
            <button className="nav-link" onClick={() => scrollToSection('portfolio')}>Portofolio</button>
            <button className="nav-link" onClick={() => scrollToSection('testimonials')}>Testimoni</button>
            <button className="nav-link" onClick={() => scrollToSection('contact')}>Kontak</button>
        </nav>
        
        <button className="btn-primary header-cta" onClick={() => scrollToSection('contact')}>
          Get Started
        </button>
        
        <button 
          className="mobile-menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
