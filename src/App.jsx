import React, { useState, useEffect, lazy, Suspense } from 'react';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import AmbientBackground from './components/AmbientBackground';
import CursorSpotlight from './components/CursorSpotlight';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';

// Below-the-fold sections are code-split so the hero paints quickly
const sectionLoaders = [
  () => import('./sections/About'),
  () => import('./sections/ProfessionalSummary'),
  () => import('./sections/TechnicalSkills'),
  () => import('./sections/TechStack'),
  () => import('./sections/Projects'),
  () => import('./sections/Journey'),
  () => import('./sections/Certifications'),
  () => import('./sections/CodingProfiles'),
  () => import('./sections/Resume'),
  () => import('./sections/Contact')
];
const [About, ProfessionalSummary, TechnicalSkills, TechStack, Projects, Journey, Certifications, CodingProfiles, Resume, Contact] =
  sectionLoaders.map((load) => lazy(load));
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

  // After first paint, fetch the remaining sections in idle time, then honour any deep link (e.g. /#projects)
  useEffect(() => {
    let cancelled = false;
    const prefetch = () => {
      Promise.all(sectionLoaders.map((load) => load())).then(() => {
        const id = window.location.hash.slice(1);
        if (cancelled || !id || id === 'education') return;
        requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
      });
    };
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 300));
    const handle = idle(prefetch);
    return () => {
      cancelled = true;
      if (window.cancelIdleCallback && typeof handle === 'number') window.cancelIdleCallback(handle);
    };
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
      <a href="#main-content" className="skip-link">Skip to main content</a>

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

        <Suspense fallback={<div className="section-loading" aria-hidden="true" />}>
          <About />
          <ProfessionalSummary />
          <TechnicalSkills />
          <TechStack />
          <Projects />
          <Journey />
          <Certifications />
          <CodingProfiles />
          <Resume />
          <Contact />
        </Suspense>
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
