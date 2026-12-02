import React, { useEffect, useState } from 'react';
import useActiveSection from '../hooks/useActiveSection';

const links = [
  { id: 'work', label: 'Projects' },
  { id: 'toolbox', label: 'Toolbox' },
  { id: 'path', label: 'Path' },
  { id: 'contact', label: 'Contact' }
];

export default function Header() {
  const active = useActiveSection(['top', ...links.map((l) => l.id)]);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage can be blocked; the choice just won't persist */
    }
  };

  return (
    <header className="header">
      <div className="header-pill">
        <a href="#top" className="brand" aria-label="Prajwal S A, back to top">
          <span className="brand-mark" aria-hidden="true">P</span>
          <span className="brand-name">Prajwal S A</span>
        </a>
        <nav aria-label="Main">
          <ul className="nav-list">
            {links.map((l) => (
              <li key={l.id} className={l.id === 'toolbox' ? 'nav-optional' : undefined}>
                <a href={`#${l.id}`} aria-current={active === l.id ? 'true' : undefined}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {theme === 'dark' ? (
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
