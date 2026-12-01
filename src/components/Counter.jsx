import React, { useEffect, useRef, useState } from 'react';

// Counts up from zero the first time it scrolls into view.
export default function Counter({ to, label }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    const instant = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!el || instant || !('IntersectionObserver' in window)) {
      setValue(to);
      return undefined;
    }
    let frame;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const run = (now) => {
        const t = Math.min((now - start) / 1300, 1);
        setValue(Math.round(to * (1 - Math.pow(1 - t, 3))));
        if (t < 1) frame = requestAnimationFrame(run);
      };
      frame = requestAnimationFrame(run);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to]);

  return (
    <div ref={ref} className="stat">
      <span className="stat-num">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}
