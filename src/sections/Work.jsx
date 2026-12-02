import React, { useState } from 'react';
import Reveal from '../components/Reveal';
import Scramble from '../components/Scramble';
import ProjectModal from '../components/ProjectModal';
import { portfolioData } from '../data/portfolioData';

// Heights for the little animated chart on each project preview.
const bars = [38, 62, 46, 80, 58, 92, 70];

export default function Work() {
  const { projects } = portfolioData;
  const [selected, setSelected] = useState(null);

  return (
    <section id="work" className="section">
      <div className="wrap">
        <Reveal>
          <Scramble text="Projects" className="section-title" />
          <p className="section-intro">
            Six things I've built. Scroll to stack them up, and select one to see the problem it
            solves and how it's put together.
          </p>
        </Reveal>
        <ul className="stack">
          {projects.map((p, i) => (
            <li key={p.id} className="stack-item" style={{ '--i': i, '--accent': p.accentColor }}>
              <article className="stack-card" data-fx data-cursor="Open">
                <div className="stack-visual" aria-hidden="true">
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
                  <span className="stack-kind">{p.category}</span>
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
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
