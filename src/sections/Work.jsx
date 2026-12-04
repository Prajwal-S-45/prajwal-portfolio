import React, { useState } from 'react';
import Reveal from '../components/Reveal';
import Scramble from '../components/Scramble';
import ProjectModal from '../components/ProjectModal';
import { portfolioData } from '../data/portfolioData';

// Heights for the little animated chart on each project preview.
const bars = [38, 62, 46, 80, 58, 92, 70];
const FEATURED_LIMIT = 5;

export default function Work() {
  const { projects } = portfolioData;
  const [selected, setSelected] = useState(null);
  const visibleProjects = projects.slice(0, FEATURED_LIMIT);

  return (
    <section id="work" className="section">
      <div className="wrap">
        <Reveal>
          <Scramble text="Projects" className="section-title" />
          <p className="section-intro">
            Five featured projects from my work. Scroll to stack them up, select one to see the
            problem it solves, or view all {projects.length} projects on the full page.
          </p>
        </Reveal>
        <ul className="stack">
          {visibleProjects.map((p, i) => (
            <li key={p.id} className="stack-item" style={{ '--i': i, '--accent': p.accentColor }}>
              <article className="stack-card" data-fx data-cursor="Open">
                <div className="stack-visual">
                  <div className="shot">
                    <img
                      src={`/projects/${p.id}.webp`}
                      alt={`Illustrative web interface for ${p.title}`}
                      width="1100"
                      height="688"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
                <div className="stack-info">
                  <h3 className="stack-title">
                    <button type="button" className="card-btn" onClick={() => setSelected(p)}>
                      {p.title}
                    </button>
                  </h3>
                  <p className="stack-text">{p.shortDescription}</p>
                  <ul className="card-tags" aria-label="Main technologies">
                    {p.tags.slice(0, 4).map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <span className="stack-cta" aria-hidden="true">Open details</span>
                </div>
              </article>
            </li>
          ))}
        </ul>
        <div className="work-more">
          <a className="btn btn-primary btn-icon" href="#/projects" data-magnetic>
            View more
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
