import React from 'react';

// Slow drifting colour glows and a faint grid behind the whole page.
export default function Aurora() {
  return (
    <div className="aurora" aria-hidden="true">
      <span className="orb orb-a" />
      <span className="orb orb-b" />
      <span className="orb orb-c" />
      <span className="aurora-grid" />
    </div>
  );
}
