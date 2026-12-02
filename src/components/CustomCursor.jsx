import React, { useEffect, useRef, useState } from 'react';

const TRAIL = 8;

// Dot that tracks the pointer exactly, a softly following ring, and a short comet trail.
// Only on devices with a real mouse, and never when the person prefers reduced motion.
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dot = useRef(null);
  const ring = useRef(null);
  const label = useRef(null);
  const trail = useRef([]);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (fine && !reduced) setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;
    const root = document.documentElement;
    root.classList.add('has-cursor');

    const target = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    const points = Array.from({ length: TRAIL }, () => ({ x: -100, y: -100 }));
    let raf = 0;
    let seen = false;

    const frame = () => {
      ringPos.x += (target.x - ringPos.x) * 0.2;
      ringPos.y += (target.y - ringPos.y) * 0.2;
      if (dot.current) dot.current.style.transform = `translate3d(${target.x}px,${target.y}px,0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${ringPos.x}px,${ringPos.y}px,0)`;

      let prev = target;
      points.forEach((pt, i) => {
        pt.x += (prev.x - pt.x) * 0.38;
        pt.y += (prev.y - pt.y) * 0.38;
        const el = trail.current[i];
        if (el) el.style.transform = `translate3d(${pt.x}px,${pt.y}px,0) scale(${1 - i / (TRAIL + 2)})`;
        prev = pt;
      });
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!seen) {
        seen = true;
        ringPos.x = target.x;
        ringPos.y = target.y;
        points.forEach((pt) => Object.assign(pt, target));
        ring.current?.classList.remove('is-hidden');
        dot.current?.classList.remove('is-hidden');
      }
    };

    const onOver = (e) => {
      const el = e.target.closest?.('a, button, [data-cursor]');
      const text = el?.dataset?.cursor || '';
      const r = ring.current;
      if (!r) return;
      r.classList.toggle('is-link', !!el && !text);
      r.classList.toggle('is-label', !!text);
      if (label.current) label.current.textContent = text;
    };
    const onDown = () => ring.current?.classList.add('is-down');
    const onUp = () => ring.current?.classList.remove('is-down');
    const onOut = (e) => {
      if (!e.relatedTarget) {
        ring.current?.classList.add('is-hidden');
        dot.current?.classList.add('is-hidden');
        seen = false;
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('pointerup', onUp);
    document.addEventListener('mouseout', onOut);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove('has-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseout', onOut);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div className="cursor" aria-hidden="true">
      {Array.from({ length: TRAIL }, (_, i) => (
        <span
          key={i}
          className="cursor-trail"
          ref={(el) => (trail.current[i] = el)}
          style={{ '--t': i / TRAIL }}
        />
      ))}
      <span ref={ring} className="cursor-ring is-hidden">
        <span className="cursor-ring-shape" />
        <span ref={label} className="cursor-label" />
      </span>
      <span ref={dot} className="cursor-dot is-hidden" />
    </div>
  );
}
