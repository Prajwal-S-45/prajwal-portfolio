import React from 'react';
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
      {/* Futuristic Ambient Dynamic Lighting & Grid */}
      <AmbientBackground />

      {/* 1. Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main id="main-content">
        {/* 2. Hero */}
        <Hero />

        {/* 3. About Me */}
        <About />

        {/* 4. Technical Skills */}
        <TechnicalSkills />

        {/* 5. Tech Stack */}
        <TechStack />

        {/* 6. Featured Projects */}
        <Projects />

        {/* 7. Education */}
        <Education />

        {/* 8. Professional Journey */}
        <Journey />

        {/* 9. Certifications and Achievements */}
        <Certifications />

        {/* 10. Coding Profiles */}
        <CodingProfiles />

        {/* 11. Resume */}
        <Resume />

        {/* 12. Contact */}
        <Contact />
      </main>

      {/* 13. Footer */}
      <Footer />

      {/* Floating Scroll To Top Button */}
      <ScrollToTop />
    </div>
  );
}

export default App;

