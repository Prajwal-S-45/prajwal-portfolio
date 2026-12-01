import React from 'react';
import Aurora from './components/Aurora';
import ScrollBar from './components/ScrollBar';
import Header from './components/Header';
import Hero from './sections/Hero';
import Work from './sections/Work';
import Toolbox from './sections/Toolbox';
import Path from './sections/Path';
import Contact from './sections/Contact';

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <Aurora />
      <ScrollBar />
      <Header />
      <main id="main">
        <Hero />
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
    </>
  );
}
