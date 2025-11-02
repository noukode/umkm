import React from 'react';
import './App.css';
// import { Toaster } from '@/components/ui/sonner';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Quotes from './components/Quotes';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Services />
      <Portfolio />
      <Quotes />
      <Testimonials />
      <Contact />
      <Footer />
      {/* <Toaster position="top-right" richColors /> */}
    </div>
  );
}

export default App;
