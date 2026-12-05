import React, { useEffect, useState } from 'react';
import useActiveSection from '../hooks/useActiveSection';

const links = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Projects' },
  { id: 'toolbox', label: 'Toolbox' },
  { id: 'path', label: 'Path' },
  { id: 'contact', label: 'Contact' }
];

export default function Header({ onOpenResume, page }) {
  const active = useActiveSection(['top', ...links.map((l) => l.id)], page);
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
              <li key={l.id} className={l.id === 'toolbox' || l.id === 'about' ? 'nav-optional' : undefined}>
                <a
                  href={`#${l.id}`}
                  aria-current={
                    (page === 'projects' && l.id === 'work') || (page === 'home' && active === l.id)
                      ? 'true'
                      : undefined
                  }
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          onClick={onOpenResume}
          className="header-resume"
          aria-label="Preview and download resume"
        >
          <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
          </svg>
          <span>Resume</span>
        </button>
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
