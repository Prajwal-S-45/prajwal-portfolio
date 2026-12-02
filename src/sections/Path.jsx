import React from 'react';
import Reveal from '../components/Reveal';
import Scramble from '../components/Scramble';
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
          <Reveal>
            <Scramble text="How I got here" className="section-title" />
            <p className="section-intro">
              Studying Computer Science and Engineering at REVA University, Bengaluru, and learning
              by building.
            </p>
          </Reveal>
          <Reveal as="ol" className="path-list">
            <span className="path-line" aria-hidden="true" />
            {steps.map((s, i) => (
              <li key={s.title} style={{ '--i': i }}>
                <span className="path-step" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
        <Reveal as="aside" className="practice" aria-labelledby="practice-title" delay={120} data-fx>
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
        </Reveal>
      </div>
    </section>
  );
}
