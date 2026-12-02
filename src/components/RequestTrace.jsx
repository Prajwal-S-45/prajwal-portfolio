import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

// Illustrative walk-through of one request in a typical Java full-stack app.
const layers = [
  { name: 'Browser', tech: 'React', note: 'Submits the order form' },
  { name: 'API', tech: 'Spring Boot controller', note: 'Validates the JSON body' },
  { name: 'Service', tech: 'Java business logic', note: 'Opens a transaction, checks stock' },
  { name: 'Database', tech: 'MySQL', note: 'Writes the order row and commits' }
];

// Down through the layers, then back up with the response.
const steps = [0, 1, 2, 3, 2, 1, 0];
const stepText = [
  'POST /api/orders',
  'Controller maps the request to a DTO',
  'Service starts a transaction',
  'INSERT committed',
  'Service returns the saved order',
  'Controller wraps it as JSON',
  '201 Created'
];

export default function RequestTrace() {
  const [step, setStep] = useState(-1);
  const [dotY, setDotY] = useState(0);
  const listRef = useRef(null);
  const itemRefs = useRef([]);
  const running = step >= 0 && step < steps.length - 1;
  const done = step === steps.length - 1;
  const active = step >= 0 ? steps[step] : 0;

  useEffect(() => {
    if (!running) return undefined;
    const timer = setTimeout(() => setStep((s) => s + 1), 750);
    return () => clearTimeout(timer);
  }, [step, running]);

  // Keep the glowing dot centred on the active layer, even after a resize.
  useLayoutEffect(() => {
    const place = () => {
      const el = itemRefs.current[active];
      if (el) setDotY(el.offsetTop + el.offsetHeight / 2);
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [active]);

  return (
    <figure className="trace" data-fx data-tilt>
      <span className="hud hud-tl" aria-hidden="true" />
      <span className="hud hud-tr" aria-hidden="true" />
      <span className="hud hud-bl" aria-hidden="true" />
      <span className="hud hud-br" aria-hidden="true" />
      <figcaption className="trace-title">
        <span className="trace-live" aria-hidden="true" />
        One request through a typical full-stack app
      </figcaption>
      <ol className="trace-layers" ref={listRef}>
        <span className="trace-rail" aria-hidden="true" />
        <span
          className={`trace-dot${running ? ' is-moving' : ''}`}
          style={{ transform: `translateY(${dotY}px)` }}
          aria-hidden="true"
        />
        {layers.map((layer, i) => (
          <li
            key={layer.name}
            ref={(el) => (itemRefs.current[i] = el)}
            className={`trace-layer${step >= 0 && active === i ? ' is-active' : ''}`}
          >
            <span className="trace-name">{layer.name}</span>
            <span className="trace-tech">{layer.tech}</span>
            <span className="trace-note">{layer.note}</span>
          </li>
        ))}
      </ol>
      <div className="trace-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${step < 0 ? 0 : (step + 1) / steps.length})` }} />
      </div>
      <div className="trace-footer">
        <p className={`trace-log${done ? ' is-done' : ''}`} aria-live="polite">
          {step >= 0 ? stepText[step] : 'Press the button to send a request.'}
        </p>
        <button type="button" className="btn btn-primary" onClick={() => setStep(0)} disabled={running} data-magnetic>
          {done ? 'Send again' : running ? 'Sending' : 'Send request'}
        </button>
      </div>
    </figure>
  );
}
