import React from 'react';

// Endless strip of technology names. Decorative: the same list appears in the Toolbox section.
export default function Marquee({ items }) {
  const row = (key) => (
    <ul className="marquee-row" key={key} aria-hidden="true">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
  return (
    <div className="marquee" role="presentation">
      <div className="marquee-track">
        {row('a')}
        {row('b')}
      </div>
    </div>
  );
}
