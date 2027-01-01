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
    let frame = 0;

    const update = () => {
      frame = 0;
      const marker = window.innerHeight * 0.42;
      let current = '';
      for (const id of ids) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= marker) current = `#${id}`;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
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
      <div className="nav-shell">
        <div className="nav-wrap">
          <a className="brand" href="#top" aria-label="Aschalew Getahun — back to top" onClick={() => setOpen(false)}>
            <span className="brand-avatar" aria-hidden="true">
              <img src="/aschalew-portrait.webp" alt="" width="40" height="40" />
            </span>
            <span className="brand-text">
              <strong>Aschalew</strong>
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
              title="GitHub — 28 public repositories"
            >
              <Github size={16} aria-hidden="true" />
            </a>
            <a className="nav-cv" href={profile.cv} download aria-label="Download CV" title="Download CV">
              <Download size={16} aria-hidden="true" />
            </a>
            <a className="btn btn-primary btn-sm nav-hire" href="#contact">
              Contact me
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
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} hidden={!open}>
          <nav className="mobile-links" aria-label="Mobile navigation">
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
                Contact me
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
            <div className="mobile-menu-meta mono">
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
      </div>
    </header>
  );
}
