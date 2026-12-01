import React from 'react';
import Reveal from '../components/Reveal';
import { portfolioData } from '../data/portfolioData';

export default function Toolbox() {
  const groups = portfolioData.skills.categories;
  return (
    <section id="toolbox" className="section">
      <div className="wrap">
        <Reveal>
          <h2 className="section-title">Toolbox</h2>
          <p className="section-intro">What I reach for, grouped by the job it does.</p>
        </Reveal>
        <div className="toolbox-grid">
          {groups.map((g, i) => (
            <Reveal key={g.id} delay={i * 80} className="toolbox-group">
              <h3>{g.name}</h3>
              <ul>
                {g.skills.map((s) => (
                  <li key={s.name}>{s.name}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
