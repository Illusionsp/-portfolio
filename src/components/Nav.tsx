import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Github, Menu, X } from 'lucide-react';
import { navLinks, profile } from '../data/portfolio';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = navLinks.map((link) => link.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(`#${visible[0].target.id}`);
      },
      { rootMargin: '-28% 0px -58% 0px', threshold: [0, 0.1, 0.3] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="wrap nav-wrap">
        <a className="brand" href="#top" aria-label="Aschalew Getahun — back to top" onClick={() => setOpen(false)}>
          <span className="brand-mark">
            <img src="/avatar.png" alt="" width="36" height="36" />
          </span>
          <span className="brand-text">
            <strong>Aschalew Getahun</strong>
            <small>AI Engineer</small>
          </span>
        </a>

        <nav className="nav-links" id="site-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={active === link.href ? 'is-active' : ''}
              aria-current={active === link.href ? 'true' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            className="github-pill"
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Aschalew on GitHub — 28 public repositories"
          >
            <Github size={16} aria-hidden="true" />
            <span className="github-handle">{profile.githubHandle}</span>
            <span className="github-stats">28 repos</span>
          </a>
          <a className="nav-cv" href={profile.cv} download>
            <Download size={15} aria-hidden="true" />
            <span>CV</span>
          </a>
          <a className="btn btn-primary btn-sm nav-hire" href="#contact">
            Let’s talk
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button
            className="nav-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} hidden={!open}>
        <nav className="wrap mobile-links" aria-label="Mobile navigation">
          {navLinks.map((link, index) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              <span className="mono">{String(index + 1).padStart(2, '0')}</span>
              {link.label}
            </a>
          ))}
          <div className="mobile-menu-actions">
            <a className="btn btn-outline btn-sm" href={profile.cv} download onClick={() => setOpen(false)}>
              <Download size={15} aria-hidden="true" />
              Download CV
            </a>
            <a className="btn btn-primary btn-sm" href="#contact" onClick={() => setOpen(false)}>
              Start a project
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="mobile-menu-meta">
            <a href={profile.github} target="_blank" rel="noreferrer noopener">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer noopener">
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        </nav>
      </div>
    </header>
  );
}
