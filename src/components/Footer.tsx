import { ArrowUp, Download, Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { navLinks, profile } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <a className="brand" href="#top" aria-label="Aschalew Getahun — back to top">
            <span className="brand-avatar" aria-hidden="true">
              <img src="/aschalew-portrait.webp" alt="" width="40" height="40" />
            </span>
            <span className="brand-text">
              <strong>Aschalew</strong>
            </span>
          </a>
          <div className="footer-socials">
            <a href={profile.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub">
              <Github size={17} aria-hidden="true" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
              <Linkedin size={17} aria-hidden="true" />
            </a>
            <a href={profile.x} target="_blank" rel="noreferrer noopener" aria-label="X / Twitter">
              <Twitter size={17} aria-hidden="true" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email Aschalew">
              <Mail size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-mid">
          <nav className="footer-links" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            <a href="#skills">Toolkit</a>
          </nav>
          <a className="footer-cv" href={profile.cv} download>
            <Download size={16} aria-hidden="true" />
            Download CV
          </a>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Aschalew Getahun</p>
          <div className="footer-bottom-right">
            <span>All rights reserved</span>
            <a className="back-top" href="#top">
              Back to top
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
