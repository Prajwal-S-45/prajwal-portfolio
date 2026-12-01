import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Work() {
  const { projects } = portfolioData;
  const [open, setOpen] = useState(projects[0].id);

  return (
    <section id="work" className="section">
      <div className="wrap">
        <h2 className="section-title">Projects</h2>
        <p className="section-intro">
          Six things I've built. Open one to see what problem it solves and how it's put together.
        </p>
        <ul className="work-list">
          {projects.map((p) => {
            const isOpen = open === p.id;
            return (
              <li key={p.id} className={`work-item${isOpen ? ' is-open' : ''}`}>
                <h3 className="work-heading">
                  <button
                    type="button"
                    className="work-toggle"
                    aria-expanded={isOpen}
                    aria-controls={`panel-${p.id}`}
                    onClick={() => setOpen(isOpen ? null : p.id)}
                  >
                    <span className="work-name">{p.title}</span>
                    <span className="work-kind">{p.category}</span>
                    <span className="work-icon" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`panel-${p.id}`} className="work-panel" hidden={!isOpen}>
                  <p className="work-summary">{p.shortDescription}</p>
                  <dl className="work-facts">
                    <div>
                      <dt>The problem</dt>
                      <dd>{p.problemSolved}</dd>
                    </div>
                    <div>
                      <dt>How it's built</dt>
                      <dd>{p.architecture}</dd>
                    </div>
                  </dl>
                  <ul className="chips" aria-label="Technologies">
                    {p.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <a
                    className="text-link"
                    href={p.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View the code on GitHub
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
