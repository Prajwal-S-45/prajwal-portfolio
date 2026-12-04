import React, { useEffect, useRef } from 'react';

// Native <dialog>: focus is trapped, Escape closes it, and focus returns to the card.
export default function ProjectModal({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return undefined;
    if (project && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = 'hidden';
      document.documentElement.classList.add('modal-open');
    }
    if (!project && dialog.open) dialog.close();
    return () => {
      document.body.style.overflow = '';
      document.documentElement.classList.remove('modal-open');
    };
  }, [project]);

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="modal-title"
      onClose={() => {
        document.documentElement.classList.remove('modal-open');
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close();
      }}
      style={project ? { '--accent': project.accentColor } : undefined}
    >
      {project && (
        <div className="modal-body">
          <button type="button" className="modal-close" onClick={() => ref.current.close()}>
            Close
          </button>
          <img
            className="modal-shot"
            src={`/projects/${project.id}.webp`}
            alt={`Illustrative web interface for ${project.title}`}
            width="1100"
            height="688"
          />
          <p className="modal-kind">{project.category}</p>
          <h3 id="modal-title" className="modal-title">{project.title}</h3>
          <p className="modal-summary">{project.shortDescription}</p>
          <h4>The problem</h4>
          <p>{project.problemSolved}</p>
          <h4>How it's built</h4>
          <p>{project.architecture}</p>
          <h4>What it does</h4>
          <ul className="modal-features">
            {project.keyFeatures.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <ul className="chips" aria-label="Technologies">
            {project.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="modal-actions">
            <a className="btn btn-primary" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              View the code on GitHub
            </a>
            {project.liveUrl && (
              <a className="btn btn-ghost" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                Live demo
              </a>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
