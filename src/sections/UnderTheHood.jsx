import React from 'react';
import Reveal from '../components/Reveal';
import Scramble from '../components/Scramble';
import RequestTrace from '../components/RequestTrace';

export default function UnderTheHood() {
  return (
    <section id="trace" className="section trace-section">
      <div className="wrap trace-grid">
        <Reveal>
          <Scramble text="Under the hood" className="section-title" />
          <p className="section-intro">
            Most of what I build happens behind the screen. Press the button to follow a single
            order request from the browser down to the database and back.
          </p>
          <ul className="trace-points">
            <li>The controller validates input before anything touches data.</li>
            <li>The service wraps the work in one transaction.</li>
            <li>The database commits or rolls back, never half of each.</li>
          </ul>
        </Reveal>
        <Reveal delay={120}>
          <RequestTrace />
        </Reveal>
      </div>
    </section>
  );
}
