import React, { useRef, useState } from 'react';
import Reveal from '../components/Reveal';
import Scramble from '../components/Scramble';
import { stackLayers } from '../data/stack';

// Dark text on light brand colours (yellow, cyan), white text otherwise.
const markInk = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? '#14142b' : '#fff';
};

// Layers read like an app: frontend on top, tools underneath. Pick a layer, then a
// technology to see what it is used for.
export default function Toolbox() {
  const [layerId, setLayerId] = useState(stackLayers[0].id);
  const [techName, setTechName] = useState(stackLayers[0].tech[0].name);
  const tabRefs = useRef([]);

  const layer = stackLayers.find((l) => l.id === layerId);
  const tech = layer.tech.find((t) => t.name === techName) || layer.tech[0];

  const selectLayer = (l) => {
    setLayerId(l.id);
    setTechName(l.tech[0].name);
  };

  const onKey = (e, i) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (i + step + stackLayers.length) % stackLayers.length;
    selectLayer(stackLayers[next]);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="toolbox" className="section">
      <div className="wrap">
        <Reveal>
          <Scramble text="Tech stack" className="section-title" />
          <p className="section-intro">The layers of an app, and what I use in each one.</p>
        </Reveal>

        <Reveal className="stack-ui" delay={80}>
          <div className="layer-tabs" role="tablist" aria-label="Stack layers" aria-orientation="vertical">
            {stackLayers.map((l, i) => (
              <button
                key={l.id}
                ref={(el) => (tabRefs.current[i] = el)}
                type="button"
                role="tab"
                id={`tab-${l.id}`}
                aria-selected={l.id === layerId}
                aria-controls="stack-panel"
                tabIndex={l.id === layerId ? 0 : -1}
                className="layer-tab"
                onClick={() => selectLayer(l)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <span className="layer-name">{l.name}</span>
                <span className="layer-count">{l.tech.length}</span>
              </button>
            ))}
          </div>

          <div className="stack-panel" id="stack-panel" role="tabpanel" aria-labelledby={`tab-${layerId}`}>
            <p className="stack-line">{layer.line}</p>
            <ul className="tech-grid" key={layer.id}>
              {layer.tech.map((t, i) => (
                <li key={t.name} style={{ '--i': i, '--brand': t.color, '--ink-mark': markInk(t.color) }}>
                  <button
                    type="button"
                    className="tech-tile"
                    aria-pressed={t.name === tech.name}
                    onClick={() => setTechName(t.name)}
                    onMouseEnter={() => setTechName(t.name)}
                    onFocus={() => setTechName(t.name)}
                  >
                    <span className="tech-mark">{t.mark}</span>
                    <span className="tech-name">{t.name}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="tech-detail" style={{ '--brand': tech.color, '--ink-mark': markInk(tech.color) }} aria-live="polite">
              <span className="tech-mark tech-mark-lg">{tech.mark}</span>
              <div>
                <h3>{tech.name}</h3>
                <p>{tech.note}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
