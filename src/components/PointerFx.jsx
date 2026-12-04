import { useEffect } from 'react';

const TILT_MAX = 7;
const MAGNET_RADIUS = 110;

// One pointer listener for the whole page, driving three effects through CSS variables:
//   [data-fx]       a glow that follows the pointer across the element
//   [data-tilt]     a gentle 3D tilt (use together with data-fx)
//   [data-magnetic] buttons that lean toward the pointer
export default function PointerFx({ routeKey }) {
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return undefined;

    const magnets = Array.from(document.querySelectorAll('[data-magnetic]'));
    let active = null;
    let last = null;
    let raf = 0;

    const resetTilt = (el) => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    };

    const apply = () => {
      raf = 0;
      const e = last;
      if (!e) return;
      const fx = e.target.closest?.('[data-fx]') || null;

      if (active && active !== fx && active.hasAttribute('data-tilt')) resetTilt(active);
      active = fx;

      if (fx) {
        const r = fx.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        fx.style.setProperty('--mx', `${x}px`);
        fx.style.setProperty('--my', `${y}px`);
        if (fx.hasAttribute('data-tilt')) {
          fx.style.setProperty('--ry', `${(x / r.width - 0.5) * TILT_MAX * 2}deg`);
          fx.style.setProperty('--rx', `${-(y / r.height - 0.5) * TILT_MAX * 2}deg`);
        }
      }

      magnets.forEach((m) => {
        const r = m.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const near = Math.hypot(dx, dy) < MAGNET_RADIUS + r.width / 2;
        m.style.setProperty('--tx', near ? `${Math.max(-10, Math.min(10, dx * 0.22))}px` : '0px');
        m.style.setProperty('--ty', near ? `${Math.max(-8, Math.min(8, dy * 0.3))}px` : '0px');
      });
    };

    const onMove = (e) => {
      last = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      if (active?.hasAttribute('data-tilt')) resetTilt(active);
      magnets.forEach((m) => {
        m.style.setProperty('--tx', '0px');
        m.style.setProperty('--ty', '0px');
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [routeKey]);

  return null;
}
