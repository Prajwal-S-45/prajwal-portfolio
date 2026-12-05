import React from 'react';
import useActiveSection from '../hooks/useActiveSection';

const sections = [
  { id: 'top', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Projects' },
  { id: 'toolbox', label: 'Tech stack' },
  { id: 'path', label: 'Path' },
  { id: 'contact', label: 'Contact' }
];

// Vertical progress dots on the right edge (wide screens only). The header already
// provides the accessible navigation, so these are hidden from keyboard and screen readers.
export default function SectionRail() {
  const active = useActiveSection(sections.map((s) => s.id));
  return (
    <nav className="rail" aria-hidden="true">
      {sections.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          tabIndex={-1}
          className={`rail-dot${active === s.id ? ' is-active' : ''}`}
        >
          <span className="rail-label">{s.label}</span>
        </a>
      ))}
    </nav>
  );
}
