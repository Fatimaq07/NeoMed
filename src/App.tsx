import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import InteractiveDemo from './components/InteractiveDemo';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';

function App() {
  return (
    <div className="min-h-screen bg-gray-900 relative">
      <ParticleBackground />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <InteractiveDemo />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;