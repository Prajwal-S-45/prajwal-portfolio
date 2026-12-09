import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Hide the loading screen once the page, fonts and the hero portrait have loaded.
// It stays up for at least 900ms so it does not flash, and never longer than 6s.
const loader = document.getElementById('loader');
if (loader) {
  const fill = document.getElementById('ld-fill');
  const started = performance.now();
  const setProgress = (n) => {
    if (fill) fill.style.transform = `scaleX(${n})`;
  };
  setProgress(0.35);

  const pageLoaded = new Promise((resolve) => {
    if (document.readyState === 'complete') resolve();
    else window.addEventListener('load', resolve, { once: true });
  });
  const fontsReady = document.fonts ? document.fonts.ready.catch(() => {}) : Promise.resolve();
  const portrait = new Promise((resolve) => {
    const img = new Image();
    img.onload = img.onerror = resolve;
    img.src = '/prajwal.webp';
  });

  let done = 0;
  const tick = (p) => p.then(() => setProgress(0.35 + (++done / 3) * 0.6));
  const ready = Promise.all([tick(pageLoaded), tick(fontsReady), tick(portrait)]);
  const timeout = new Promise((resolve) => setTimeout(resolve, 6000));

  Promise.race([ready, timeout]).then(() => {
    const wait = Math.max(0, 900 - (performance.now() - started));
    setTimeout(() => {
      setProgress(1);
      loader.classList.add('is-done');
      loader.addEventListener('transitionend', () => loader.remove(), { once: true });
      setTimeout(() => loader.remove(), 1200);
    }, wait);
  });
}
