import React, { useEffect, useState } from 'react';

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Types and deletes each phrase in turn. Screen readers get the first phrase once.
export default function Typewriter({ words }) {
  const [text, setText] = useState(reduced() ? words[0] : '');

  useEffect(() => {
    if (reduced()) return undefined;
    let word = 0;
    let char = 0;
    let deleting = false;
    let timer;

    const tick = () => {
      const current = words[word];
      char += deleting ? -1 : 1;
      setText(current.slice(0, char));
      let wait = deleting ? 35 : 75;
      if (!deleting && char === current.length) {
        deleting = true;
        wait = 1500;
      } else if (deleting && char === 0) {
        deleting = false;
        word = (word + 1) % words.length;
        wait = 350;
      }
      timer = setTimeout(tick, wait);
    };
    timer = setTimeout(tick, 600);
    return () => clearTimeout(timer);
  }, [words]);

  return (
    <span className="typewriter">
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden="true">{text}</span>
      <span className="caret" aria-hidden="true" />
    </span>
  );
}
