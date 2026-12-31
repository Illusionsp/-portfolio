import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Check, Github, Mail, X } from 'lucide-react';
import { profile, type CaseStudy } from '../data/portfolio';
import ProjectVisual from './ProjectVisual';

interface CaseStudyModalProps {
  project: CaseStudy | null;
  onClose: () => void;
}

export default function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Project inquiry — something like ${project.title}`,
  )}&body=${encodeURIComponent(
    `Hi Aschalew,\n\nI saw the ${project.title} case study on your portfolio and I'd like to talk about something similar.\n\nWhat I'm building:\n\n\nTimeline / constraints:\n\n`,
  )}`;

  return createPortal(
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="case-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        ref={dialogRef}
      >
        <div className="case-modal-bar">
          <span className="mono case-modal-index">Case study {project.number} / 08</span>
          <button
            ref={closeRef}
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close case study"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="case-modal-scroll">
          <header className="case-modal-head">
            <div className="case-modal-title-row">
              <div>
                <div className="tag-row">
                  {project.categories.map((category) => (
                    <span className="tag" key={category}>
                      {category}
                    </span>
                  ))}
                </div>
                <h2 id="case-study-title">{project.title}</h2>
                <p className="case-kicker">{project.kicker}</p>
              </div>
              <div className="case-modal-links">
                <a className="btn btn-primary btn-sm" href={project.repo} target="_blank" rel="noreferrer noopener">
                  <Github size={15} aria-hidden="true" />
                  View source
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
            <p className="case-summary">{project.summary}</p>
            <div className="case-visual">
              <ProjectVisual type={project.visual} />
            </div>
          </header>

          <div className="case-grid">
            <div className="case-main">
              <section>
                <h3>
                  <span className="mono">01</span> The problem
                </h3>
                <p>{project.problem}</p>
              </section>
              <section>
                <h3>
                  <span className="mono">02</span> How I built it
                </h3>
                <ol className="case-built">
                  {project.built.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </section>
            </div>

            <aside className="case-side">
              <div className="case-metrics">
                {project.metrics.map((metric) => (
                  <div className="case-metric" key={metric.label}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>

              <div className="case-note">
                <h3>
                  <span className="mono">03</span> Engineering notes
                </h3>
                <p>{project.notes}</p>
              </div>

              <div className="case-stack">
                <h4>Stack</h4>
                <div className="tag-row">
                  {project.stack.map((item) => (
                    <span className="tag tag-soft" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          <footer className="case-modal-foot">
            <div>
              <span className="eyebrow">Have a similar problem?</span>
              <h3>Let’s talk about your version of it.</h3>
            </div>
            <div className="case-foot-actions">
              <a className="btn btn-primary" href={mailto}>
                <Mail size={16} aria-hidden="true" />
                Discuss a similar project
              </a>
              <button type="button" className="btn btn-outline" onClick={onClose}>
                <Check size={16} aria-hidden="true" />
                Back to work
              </button>
            </div>
          </footer>
        </div>
      </div>
    </div>,
    document.body,
  );
}
