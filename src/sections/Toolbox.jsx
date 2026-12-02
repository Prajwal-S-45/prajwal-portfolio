import React from 'react';
import Reveal from '../components/Reveal';
import Scramble from '../components/Scramble';
import { portfolioData } from '../data/portfolioData';

export default function Toolbox() {
  const groups = portfolioData.skills.categories;
  return (
    <section id="toolbox" className="section">
      <div className="wrap">
        <Reveal>
          <Scramble text="Toolbox" className="section-title" />
          <p className="section-intro">What I reach for, grouped by the job it does.</p>
        </Reveal>
        <div className="toolbox-grid">
          {groups.map((g, i) => (
            <Reveal key={g.id} delay={i * 80} className="toolbox-group" data-fx>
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
