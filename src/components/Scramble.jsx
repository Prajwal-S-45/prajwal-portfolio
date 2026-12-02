import React, { useEffect, useRef, useState } from 'react';

const GLYPHS = '!<>-_\\/[]{}=+*^?#%&';

// A heading that "decodes" from random symbols the first time it scrolls into view.
export default function Scramble({ text, as: Tag = 'h2', className = '' }) {
  const ref = useRef(null);
  const [out, setOut] = useState(text);

  useEffect(() => {
    const el = ref.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!el || reduced || !('IntersectionObserver' in window)) return undefined;

    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const chars = text.split('');
        const order = chars.map((_, i) => Math.random() * 0.55 + (i / chars.length) * 0.45);
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min((now - start) / 950, 1);
          setOut(
            chars
              .map((ch, i) =>
                ch === ' ' || t >= order[i] ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
              )
              .join('')
          );
          if (t < 1) raf = requestAnimationFrame(tick);
          else setOut(text);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text]);

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </Tag>
  );
}
