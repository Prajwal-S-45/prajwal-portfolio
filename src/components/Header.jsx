import React, { useEffect, useState } from 'react';

const links = [
  { id: 'work', label: 'Projects' },
  { id: 'toolbox', label: 'Toolbox' },
  { id: 'path', label: 'Path' },
  { id: 'contact', label: 'Contact' }
];

export default function Header() {
  const [active, setActive] = useState('');

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id === 'top' ? '' : e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ['top', ...links.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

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
      </div>
    </header>
  );
}
