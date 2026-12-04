import React, { useState } from 'react';
import Aurora from './components/Aurora';
import NetworkBackground from './components/NetworkBackground';
import CustomCursor from './components/CustomCursor';
import PointerFx from './components/PointerFx';
import ScrollBar from './components/ScrollBar';
import SectionRail from './components/SectionRail';
import Header from './components/Header';
import ResumeModal from './components/ResumeModal';
import Hero from './sections/Hero';
import UnderTheHood from './sections/UnderTheHood';
import Work from './sections/Work';
import Toolbox from './sections/Toolbox';
import Path from './sections/Path';
import Contact from './sections/Contact';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <Aurora />
      <NetworkBackground />
      <CustomCursor />
      <PointerFx />
      <ScrollBar />
      <SectionRail />
      <Header onOpenResume={() => setResumeOpen(true)} />
      <main id="main">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <UnderTheHood />
        <Work />
        <Toolbox />
        <Path />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <p>Prajwal S A, Bengaluru</p>
          <p>Built with React and plain CSS.</p>
        </div>
      </footer>
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
