import React from 'react';
import Reveal from '../components/Reveal';
import Scramble from '../components/Scramble';
import { about } from '../data/about';

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="wrap">
        <Reveal>
          <Scramble text="About me" className="section-title" />
          <p className="about-tagline">{about.tagline}</p>
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-text">
            {about.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <h3 className="about-h3">My journey</h3>
            {about.journey.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <h3 className="about-h3">Beyond the code</h3>
            {about.beyond.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <Reveal as="aside" className="about-side" delay={120}>
            <div className="about-card about-focus" data-fx>
              <h3>Currently focused on</h3>
              <p>{about.focus}</p>
            </div>
            <div className="about-card about-heading" data-fx>
              <h3>Where I'm heading</h3>
              <p>{about.heading}</p>
            </div>
          </Reveal>
        </div>

        <Reveal className="about-block">
          <h3 className="about-h3">What I'm passionate about</h3>
          <ul className="passions">
            {about.passions.map((item) => (
              <li key={item.title} className="passion" data-fx>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="about-block">
          <h3 className="about-h3">My approach</h3>
          <p className="about-sub">I approach software development with three core principles.</p>
          <ul className="principles">
            {about.approach.map((item) => (
              <li key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
