import React from 'react';
import Typewriter from '../components/Typewriter';
import Counter from '../components/Counter';
import Marquee from '../components/Marquee';
import { portfolioData } from '../data/portfolioData';

const roles = ['Java full-stack developer', 'Backend engineer', 'React interface builder', 'Problem solver'];
const headline = 'I build the parts of web apps that have to keep working.'.split(' ');

export default function Hero({ onOpenResume }) {
  const { socials } = portfolioData.personal;
  const { projects, techStack, codingProfiles } = portfolioData;

  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            Open to internships and first roles
          </p>
          <h1 className="hero-title">
            {headline.map((word, i) => (
              <React.Fragment key={`${word}-${i}`}>
                <span className="hero-word">
                  <span className="hero-word-inner" style={{ '--i': i }}>{word}</span>
                </span>{' '}
              </React.Fragment>
            ))}
          </h1>
          <p className="hero-role">
            Prajwal S A, <Typewriter words={roles} />
          </p>
          <p className="hero-lede">
            I'm a computer science student at REVA University in Bengaluru. I write Java backends,
            MySQL schemas and React interfaces.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#work" data-magnetic>See my projects</a>
            <a className="btn btn-ghost" href={socials.github} target="_blank" rel="noopener noreferrer" data-magnetic>
              GitHub profile
            </a>
            <button
              type="button"
              className="btn btn-ghost btn-icon"
              onClick={onOpenResume}
              data-magnetic
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
              Resume
            </button>
          </div>
          <div className="stats">
            <Counter to={projects.length} label="projects" />
            <Counter to={techStack.length} label="technologies" />
            <Counter to={codingProfiles.length} label="coding profiles" />
          </div>
        </div>

        <div className="hero-visual">
          <span className="orbit orbit-1" aria-hidden="true" />
          <span className="orbit orbit-2" aria-hidden="true" />
          <span className="chip chip-a" aria-hidden="true">Java</span>
          <span className="chip chip-b" aria-hidden="true">React</span>
          <span className="chip chip-c" aria-hidden="true">MySQL</span>
          <span className="chip chip-d" aria-hidden="true">Spring Boot</span>
          <figure className="portrait" data-fx data-tilt>
            <span className="hud hud-tl" aria-hidden="true" />
            <span className="hud hud-tr" aria-hidden="true" />
            <span className="hud hud-bl" aria-hidden="true" />
            <span className="hud hud-br" aria-hidden="true" />
            <img
              src="/prajwal.webp"
              alt="Portrait of Prajwal S A"
              width="960"
              height="960"
              fetchpriority="high"
              decoding="async"
            />
            <figcaption className="portrait-tag">
              <span className="portrait-dot" aria-hidden="true" />
              Prajwal S A, Bengaluru
            </figcaption>
          </figure>
        </div>
      </div>
      <Marquee items={techStack.map((t) => t.name)} />
    </section>
  );
}
