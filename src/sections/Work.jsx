import React, { useState } from 'react';
import Reveal from '../components/Reveal';
import ProjectModal from '../components/ProjectModal';
import { portfolioData } from '../data/portfolioData';

export default function Work() {
  const { projects } = portfolioData;
  const [selected, setSelected] = useState(null);

  return (
    <section id="work" className="section">
      <div className="wrap">
        <Reveal>
          <h2 className="section-title">Projects</h2>
          <p className="section-intro">
            Six things I've built. Select one to see the problem it solves and how it's put together.
          </p>
        </Reveal>
        <ul className="work-grid">
          {projects.map((p, i) => (
            <Reveal
              as="li"
              key={p.id}
              delay={(i % 3) * 90}
              className={`card-wrap card-${i + 1}`}
            >
              <article className="card" style={{ '--accent': p.accentColor }}>
                <div className="card-preview" aria-hidden="true">
                  <span className="card-dots"><i /><i /><i /></span>
                  <span className="card-bar card-bar-1" />
                  <span className="card-bar card-bar-2" />
                  <span className="card-bar card-bar-3" />
                  <span className="card-kind">{p.category}</span>
                </div>
                <div className="card-body">
                  <h3 className="card-title">
                    <button type="button" className="card-btn" onClick={() => setSelected(p)}>
                      {p.title}
                    </button>
                  </h3>
                  <p className="card-text">{p.shortDescription}</p>
                  <ul className="card-tags" aria-label="Main technologies">
                    {p.tags.slice(0, 3).map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
