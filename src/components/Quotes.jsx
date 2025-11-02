import React from 'react';
import { Quote } from 'lucide-react';
import '../styles/Quotes.css';
import { quotes } from '../mockData';

const Quotes = () => {
  return (
    <section className="quotes-section">
      <div className="container">
        <div className="quotes-grid">
          {quotes.map((quote) => (
            <div key={quote.id} className="quote-card">
              <Quote className="quote-icon" size={48} strokeWidth={1.5} />
              <blockquote className="body-large quote-text">
                "{quote.text}"
              </blockquote>
              <cite className="caption quote-author">— {quote.author}</cite>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Quotes;
