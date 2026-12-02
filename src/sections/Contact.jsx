import React, { useState } from 'react';
import Reveal from '../components/Reveal';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { contact, personal } = portfolioData;
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = personal.socials.email;
    }
  };

  return (
    <section id="contact" className="contact">
      <span className="contact-glow contact-glow-a" aria-hidden="true" />
      <span className="contact-glow contact-glow-b" aria-hidden="true" />
      <Reveal className="wrap contact-inner">
        <h2 className="contact-title">Let's talk about your next opening.</h2>
        <p className="section-intro">
          I'm looking for internship and entry-level roles in Java and full-stack development.
          Email is the quickest way to reach me.
        </p>
        <div className="hero-actions">
          <a className="btn btn-light" href={personal.socials.email} data-magnetic>Email me</a>
          <button type="button" className="btn btn-outline-light" onClick={copyEmail} data-magnetic>
            {copied ? 'Email copied' : 'Copy email address'}
          </button>
        </div>
        <ul className="contact-links">
          <li><a href={personal.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href={personal.socials.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a href={personal.socials.leetcode} target="_blank" rel="noopener noreferrer">LeetCode</a></li>
          <li><a href={personal.socials.hackerrank} target="_blank" rel="noopener noreferrer">HackerRank</a></li>
        </ul>
      </Reveal>
      <div className="outline-marquee" aria-hidden="true">
        <div className="outline-track">
          <span>Let's build something together</span>
          <span>Let's build something together</span>
        </div>
      </div>
    </section>
  );
}
