import React, { useState } from 'react';
import Scramble from '../components/Scramble';
import ProjectModal from '../components/ProjectModal';
import { portfolioData } from '../data/portfolioData';

const bars = [38, 62, 46, 80, 58, 92, 70];

// Complete standalone page listing every project (including the 5 shown on the landing page).
export default function ProjectsPage() {
  const { projects } = portfolioData;
  const [selected, setSelected] = useState(null);

  return (
    <section className="projects-page">
      <div className="wrap">
        <div className="projects-page-top">
          <a className="btn btn-ghost btn-icon projects-back-btn" href="#work" data-magnetic>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M11 19l-7-7 7-7" />
            </svg>
            Back to home
          </a>
          <p className="projects-page-count">{projects.length} total projects</p>
        </div>

        <div className="projects-page-head">
          <div>
            <Scramble text="All Projects" className="section-title" as="h1" />
            <p className="section-intro">
              Complete collection of my work — including the 5 featured projects on the landing
              page and everything else I've built.
            </p>
          </div>
        </div>

        <ul className="all-projects-grid">
          {projects.map((p) => (
            <li key={p.id} className="all-project-item" style={{ '--accent': p.accentColor }}>
              <article className="all-project-card" data-fx data-cursor="Open">
                <div className="stack-visual all-project-visual" aria-hidden="true">
                  <div className="mock">
                    <span className="mock-top"><i /><i /><i /></span>
                    <span className="mock-line mock-line-1" />
                    <span className="mock-line mock-line-2" />
                    <div className="mock-chart">
                      {bars.map((h, k) => (
                        <i key={k} style={{ '--h': `${h}%`, '--k': k }} />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="all-project-info">
                  <h2 className="all-project-title">
                    <button
                      type="button"
                      className="card-btn"
                      onClick={() => setSelected(p)}
                    >
                      {p.title}
                    </button>
                  </h2>
                  <p className="all-project-text">{p.shortDescription}</p>
                  <ul className="card-tags" aria-label="Main technologies">
                    {p.tags.slice(0, 4).map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <div className="all-project-footer">
                    <span className="stack-cta" aria-hidden="true">Open details</span>
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="all-project-github"
                      onClick={(e) => e.stopPropagation()}
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
