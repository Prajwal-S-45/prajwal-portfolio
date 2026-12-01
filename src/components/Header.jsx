import React from 'react';

const links = [
  { href: '#work', label: 'Projects' },
  { href: '#toolbox', label: 'Toolbox' },
  { href: '#path', label: 'Path' },
  { href: '#contact', label: 'Contact' }
];

export default function Header() {
  return (
    <header className="header">
      <div className="wrap header-inner">
        <a href="#top" className="brand" aria-label="Prajwal S A, back to top">
          Prajwal S A
        </a>
        <nav aria-label="Main">
          <ul className="nav-list">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
