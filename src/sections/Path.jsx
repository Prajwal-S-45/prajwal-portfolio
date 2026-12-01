import React from 'react';
import { portfolioData } from '../data/portfolioData';

// Only the steps that read as a real progression; step 08 was generic filler.
const steps = portfolioData.journey.slice(0, 7);

export default function Path() {
  const { codingProfiles } = portfolioData;
  const practice = codingProfiles.filter((p) => ['LeetCode', 'HackerRank'].includes(p.platform));

  return (
    <section id="path" className="section">
      <div className="wrap path-grid">
        <div>
          <h2 className="section-title">How I got here</h2>
          <p className="section-intro">
            Studying Computer Science and Engineering at REVA University, Bengaluru, and learning by
            building.
          </p>
          <ol className="path-list">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="path-step" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <aside className="practice" aria-labelledby="practice-title">
          <h3 id="practice-title">Practice profiles</h3>
          <ul>
            {practice.map((p) => (
              <li key={p.platform}>
                <a href={p.url} target="_blank" rel="noopener noreferrer">
                  <span className="practice-name">{p.platform}</span>
                  <span className="practice-focus">{p.focus}</span>
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
