import React, { useEffect, useState } from 'react';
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
import About from './sections/About';
import Work from './sections/Work';
import Toolbox from './sections/Toolbox';
import Path from './sections/Path';
import Contact from './sections/Contact';
import ProjectsPage from './pages/ProjectsPage';

const getPageFromHash = () => (window.location.hash === '#/projects' ? 'projects' : 'home');

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [page, setPage] = useState(getPageFromHash);

  useEffect(() => {
    const onHashChange = () => {
      const next = getPageFromHash();
      setPage(next);
      if (next === 'projects') {
        window.scrollTo(0, 0);
      } else {
        const id = window.location.hash.replace(/^#/, '');
        requestAnimationFrame(() => {
          if (id) {
            document.getElementById(id)?.scrollIntoView();
          } else {
            window.scrollTo(0, 0);
          }
        });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <Aurora />
      <NetworkBackground />
      <CustomCursor />
      <PointerFx routeKey={page} />
      <ScrollBar />
      {page === 'home' && <SectionRail />}
      <Header onOpenResume={() => setResumeOpen(true)} page={page} />
      <main id="main">
        {page === 'projects' ? (
          <ProjectsPage />
        ) : (
          <>
            <Hero onOpenResume={() => setResumeOpen(true)} />
            <About />
            <Work />
            <Toolbox />
            <Path />
            <Contact />
          </>
        )}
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
