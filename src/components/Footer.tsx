import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { navLinks, profile } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-top">
        <a className="brand" href="#top" aria-label="Aschalew Getahun — back to top">
          <span className="brand-mark">
            <img src="/avatar.png" alt="" width="36" height="36" />
          </span>
          <span className="brand-text">
            <strong>Aschalew Getahun</strong>
            <small>AI Engineer · Addis Ababa</small>
          </span>
        </a>

        <nav className="footer-links" aria-label="Footer navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a href={profile.cv} download>
            CV
          </a>
        </nav>

        <div className="footer-socials">
          <a href={profile.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub">
            <Github size={17} aria-hidden="true" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
            <Linkedin size={17} aria-hidden="true" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email Aschalew">
            <Mail size={17} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <p>© {new Date().getFullYear()} Aschalew Getahun. Built with React, TypeScript and care.</p>
        <a className="back-top" href="#top">
          Back to top
          <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
