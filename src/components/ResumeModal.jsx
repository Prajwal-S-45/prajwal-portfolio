import React, { useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';

// Modal overlay previewing the resume PDF while keeping the custom cursor active over controls.
export default function ResumeModal({ open, onClose }) {
  const closeBtnRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const { resumeUrl, fullName } = portfolioData.personal;

  useEffect(() => {
    if (!open) return undefined;
    const prevFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      document.documentElement.classList.remove('cursor-paused');
      if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="resume-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${fullName} Resume`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-resume"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <button
          ref={closeBtnRef}
          type="button"
          className="modal-close resume-close-btn"
          onClick={onClose}
          aria-label="Close"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
          <span className="resume-close-tip" aria-hidden="true">Close</span>
        </button>
        <div className="resume-modal-shell">
          <div
            className="resume-frame-wrap"
            onMouseEnter={() => document.documentElement.classList.add('cursor-paused')}
            onMouseLeave={() => document.documentElement.classList.remove('cursor-paused')}
          >
            <iframe
              src={`${resumeUrl}#view=FitH`}
              title={`${fullName} Resume`}
              className="resume-frame"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
