import React from 'react';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import AmbientBackground from './components/AmbientBackground';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import TechnicalSkills from './sections/TechnicalSkills';
import TechStack from './sections/TechStack';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Journey from './sections/Journey';
import Certifications from './sections/Certifications';
import CodingProfiles from './sections/CodingProfiles';
import Resume from './sections/Resume';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <div className="portfolio-app-root">
      {/* 1. Viewport Top Neon Scroll Progress Bar */}
      <ScrollProgress />

      {/* 2. Custom Glowing Cursor (Desktop Only) */}
      <CustomCursor />

      {/* 3. Futuristic Ambient Dynamic Lighting, Particles & Spotlight */}
      <AmbientBackground />

      {/* 4. Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main id="main-content">
        {/* Hero */}
        <Hero />

        {/* About Me */}
        <About />

        {/* Technical Skills */}
        <TechnicalSkills />

        {/* Tech Stack */}
        <TechStack />

        {/* Featured Projects */}
        <Projects />

        {/* Education */}
        <Education />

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

      {/* Footer */}
      <Footer />

      {/* Floating Scroll To Top Button */}
      <ScrollToTop />
    </div>
  );
}

export default App;
