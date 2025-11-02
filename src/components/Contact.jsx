import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Github, Send } from 'lucide-react';
import '../styles/Contact.css';
import { contactInfo } from '../mockData';
// import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    // toast.success('Message sent successfully! We\'ll get back to you soon.');
    setFormData({
      name: '',
      email: '',
      company: '',
      message: ''
    });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <h2 className="heading-1">Let's Build Together</h2>
          <p className="body-large section-description">
            Ready to transform your digital presence? Get in touch with us today.
          </p>
        </div>
        
        <div className="contact-wrapper">
          <div className="contact-info">
            <div className="contact-item">
              <Mail className="contact-icon" size={24} />
              <div>
                <p className="caption">Email</p>
                <a href={`mailto:${contactInfo.email}`} className="body-medium contact-link">
                  {contactInfo.email}
                </a>
              </div>
            </div>
            
            <div className="contact-item">
              <Phone className="contact-icon" size={24} />
              <div>
                <p className="caption">Phone</p>
                <a href={`tel:${contactInfo.phone}`} className="body-medium contact-link">
                  {contactInfo.phone}
                </a>
              </div>
            </div>
            
            <div className="contact-item">
              <MapPin className="contact-icon" size={24} />
              <div>
                <p className="caption">Address</p>
                <p className="body-medium">{contactInfo.address}</p>
              </div>
            </div>
            
            <div className="social-links">
              <a href={contactInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">
                <Linkedin size={24} />
              </a>
              <a href={contactInfo.social.twitter} target="_blank" rel="noopener noreferrer" className="social-link">
                <Twitter size={24} />
              </a>
              <a href={contactInfo.social.instagram} target="_blank" rel="noopener noreferrer" className="social-link">
                <Instagram size={24} />
              </a>
              <a href={contactInfo.social.github} target="_blank" rel="noopener noreferrer" className="social-link">
                <Github size={24} />
              </a>
            </div>
          </div>
          
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name" className="caption">Your Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="John Doe"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email" className="caption">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="john@example.com"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="company" className="caption">Company</label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="form-input"
                placeholder="Your Company"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="message" className="caption">Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                className="form-textarea"
                placeholder="Tell us about your project..."
                rows="5"
              ></textarea>
            </div>
            
            <button type="submit" className="btn-primary submit-btn">
              Send Message <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
