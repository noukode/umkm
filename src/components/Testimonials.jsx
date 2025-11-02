import React from 'react';
import { Star } from 'lucide-react';
import '../styles/Testimonials.css';
import { testimonials } from '../mockData';

const Testimonials = () => {
  return (
    <section id="testimonials" className="testimonials-section">
      <div className="container">
        <div className="section-header">
          <h2 className="heading-1">What Clients Say</h2>
          <p className="body-large section-description">
            Don't just take our word for it
          </p>
        </div>
        
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} fill="var(--brand-primary)" stroke="var(--brand-primary)" />
                ))}
              </div>
              <p className="body-medium testimonial-content">
                "{testimonial.content}"
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="author-info">
                  <p className="heading-6">{testimonial.name}</p>
                  <p className="caption">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
