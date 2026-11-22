import React, { useState, useEffect } from 'react';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import AmbientBackground from './components/AmbientBackground';
import CursorSpotlight from './components/CursorSpotlight';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import ProfessionalSummary from './sections/ProfessionalSummary';
import TechnicalSkills from './sections/TechnicalSkills';
import TechStack from './sections/TechStack';
import Projects from './sections/Projects';
import Journey from './sections/Journey';
import Certifications from './sections/Certifications';
import CodingProfiles from './sections/CodingProfiles';
import Resume from './sections/Resume';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import EducationModal from './components/EducationModal';

function App() {
  const [isEducationModalOpen, setIsEducationModalOpen] = useState(false);

  // Automatically open education modal if URL hash is #education
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#education') {
        setIsEducationModalOpen(true);
      }
    };

    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  const handleCloseEducation = () => {
    setIsEducationModalOpen(false);
    // Clear hash if it was #education without jumping
    if (window.location.hash === '#education') {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
  };

  return (
    <div className="portfolio-app-root">
      {/* 1. Viewport Top Neon Scroll Progress Bar */}
      <ScrollProgress />

      {/* 2. Custom Glowing Cursor (Desktop Only) */}
      <CustomCursor />

      {/* 3. Futuristic Ambient Dynamic Lighting & Particles */}
      <AmbientBackground />

      {/* 3.1. Interactive Cursor-Following Ambient Spotlight (Multi-Layer Lerp) */}
      <CursorSpotlight />

      {/* 4. Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main id="main-content">
        {/* Hero */}
        <Hero />

        {/* About Me */}
        <About />

        {/* Professional Summary */}
        <ProfessionalSummary />

        {/* Technical Skills */}
        <TechnicalSkills />

        {/* Tech Stack */}
        <TechStack />

        {/* Featured Projects */}
        <Projects />

        {/* Professional Journey */}
        <Journey />

        {/* Certifications and Achievements */}
        <Certifications />

        {/* Coding Profiles & Stats */}
        <CodingProfiles />

        {/* Resume */}
        <Resume />

        {/* Contact */}
        <Contact />
      </main>

      {/* Footer with Education Modal Trigger */}
      <Footer onOpenEducation={() => setIsEducationModalOpen(true)} />

      {/* Floating Scroll To Top Button */}
      <ScrollToTop />

      {/* Dedicated Education Modal */}
      <EducationModal
        isOpen={isEducationModalOpen}
        onClose={handleCloseEducation}
      />
    </div>
  );
}

export default App;
