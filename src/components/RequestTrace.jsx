import React, { useEffect, useRef, useState } from 'react';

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
  const timer = useRef(null);
  const running = step >= 0 && step < steps.length - 1;

  useEffect(() => {
    if (!running) return undefined;
    timer.current = setTimeout(() => setStep((s) => s + 1), 650);
    return () => clearTimeout(timer.current);
  }, [step, running]);

  const active = step >= 0 ? steps[step] : -1;

  return (
    <figure className="trace">
      <figcaption className="trace-title">One request through a typical full-stack app</figcaption>
      <ol className="trace-layers">
        {layers.map((layer, i) => (
          <li key={layer.name} className={`trace-layer${active === i ? ' is-active' : ''}`}>
            <span className="trace-name">{layer.name}</span>
            <span className="trace-tech">{layer.tech}</span>
            <span className="trace-note">{layer.note}</span>
          </li>
        ))}
      </ol>
      <div className="trace-footer">
        <p className="trace-log" aria-live="polite">
          {step >= 0 ? stepText[step] : 'Press the button to send a request.'}
        </p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setStep(0)}
          disabled={running}
        >
          {step === steps.length - 1 ? 'Send again' : running ? 'Sending' : 'Send request'}
        </button>
      </div>
    </figure>
  );
}
