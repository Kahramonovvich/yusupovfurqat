import React from 'react';
import Nav from './Components/Nav';
import About from './Components/About';
import Projects from './Components/Projects';
import Technologies from './Components/Technologies';
import Contact from './Components/Contact';

export default function App() {
  return (
    <div className="relative" style={{ background: '#070A0F', minHeight: '100vh' }}>
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
      <div className="grid-overlay" />
      <div className="relative z-10">
        <Nav />
        <About />
        <div className="w-full h-px mx-auto" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)', maxWidth: '900px' }} />
        <Projects />
        <div className="w-full h-px mx-auto" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)', maxWidth: '900px' }} />
        <Technologies />
        <div className="w-full h-px mx-auto" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)', maxWidth: '900px' }} />
        <Contact />
      </div>
    </div>
  );
}
