import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  AtSign,
  Check,
  Clock,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { profile } from '../data/portfolio';
import Reveal from './Reveal';

const projectTypes = [
  'RAG / knowledge assistant',
  'AI agents / workflow automation',
  'Web scraping / data pipeline',
  'Full-stack AI product',
  'Something else',
];

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(projectTypes[0]);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'opened'>('idle');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = `Project inquiry — ${projectType} — ${name.trim()}`;
    const body = [
      `Hi Aschalew,`,
      '',
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Project type: ${projectType}`,
      '',
      `What I'm building:`,
      message.trim(),
      '',
      'Thanks!',
    ].join('\n');
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('opened');
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact-shell">
          <Reveal className="contact-copy">
            <span className="eyebrow">Let’s talk</span>
            <h2 id="contact-title">
              Have a messy data source or an AI idea? <span>Let’s make it useful.</span>
            </h2>
            <p className="contact-lead">
              Tell me what you’re building, who it’s for and where it’s stuck. I’ll reply with an
              honest read on whether I can help — and a clear next step if I can.
            </p>

            <div className="contact-details">
              <div className="contact-detail">
                <span className="contact-icon">
                  <Mail size={18} aria-hidden="true" />
                </span>
                <div>
                  <small>Email</small>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={copyEmail}
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                >
                  {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                  <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <div className="contact-detail">
                <span className="contact-icon">
                  <Phone size={18} aria-hidden="true" />
                </span>
                <div>
                  <small>Phone / WhatsApp</small>
                  <a href={`tel:${profile.phoneHref}`}>{profile.phone}</a>
                </div>
              </div>
              <div className="contact-detail">
                <span className="contact-icon">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <div>
                  <small>Based in</small>
                  <span>{profile.location}</span>
                </div>
              </div>
              <div className="contact-detail">
                <span className="contact-icon">
                  <Clock size={18} aria-hidden="true" />
                </span>
                <div>
                  <small>Working hours</small>
                  <span>{profile.timezone} · overlaps EU &amp; US mornings</span>
                </div>
              </div>
            </div>

            <div className="contact-socials">
              <a href={profile.github} target="_blank" rel="noreferrer noopener">
                <Github size={17} aria-hidden="true" />
                GitHub
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer noopener">
                <Linkedin size={17} aria-hidden="true" />
                LinkedIn
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href={profile.x} target="_blank" rel="noreferrer noopener">
                <AtSign size={17} aria-hidden="true" />
                X / Twitter
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>

            <div className="availability-card">
              <span className="status-dot" aria-hidden="true" />
              <div>
                <strong>Open to freelance, contract and part-time work</strong>
                <span>Remote-friendly · GMT+3 · Clear async communication</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="contact-form-wrap" delay={90}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-head">
                <h3>Tell me what you’re building</h3>
                <p>I read every message myself.</p>
              </div>

              <div className="form-row">
                <label>
                  <span>Name</span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </label>
                <label>
                  <span>Email</span>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </label>
              </div>

              <label>
                <span>What do you need?</span>
                <select
                  name="projectType"
                  value={projectType}
                  onChange={(event) => setProjectType(event.target.value)}
                >
                  {projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                <span>Message</span>
                <textarea
                  name="message"
                  rows={6}
                  placeholder="A few lines about the data, the users and what success looks like…"
                  required
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                />
              </label>

              <button className="btn btn-primary btn-submit" type="submit">
                Send message
                <Send size={16} aria-hidden="true" />
              </button>

              <p className="form-hint">
                This opens your email app with the message ready to send. Prefer to write directly?{' '}
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </p>

              {status === 'opened' && (
                <p className="form-status" role="status">
                  <Check size={15} aria-hidden="true" />
                  Your email app should now be open with the message ready. If nothing happened,
                  email me directly at {profile.email}.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
