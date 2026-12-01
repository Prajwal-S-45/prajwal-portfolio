import React from 'react';
import RequestTrace from '../components/RequestTrace';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { socials } = portfolioData.personal;
  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 className="hero-title">
            I build the parts of web apps that have to keep working.
          </h1>
          <p className="hero-lede">
            I'm Prajwal, a computer science student at REVA University in Bengaluru. I write Java
            backends, MySQL schemas and React interfaces, and I'm looking for a software
            engineering internship or first role.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#work">See my projects</a>
            <a className="btn btn-ghost" href={socials.github} target="_blank" rel="noopener noreferrer">
              GitHub profile
            </a>
          </div>
        </div>
        <RequestTrace />
      </div>
    </section>
  );
}
