import {
  ArrowRight,
  ArrowUpRight,
  AtSign,
  Briefcase,
  Clock,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { education, profile, stats, storyActs } from '../data/portfolio';
import Reveal from './Reveal';

export default function Story() {
  return (
    <section className="section about-section" id="story" aria-labelledby="story-title">
      <div className="wrap">
        <Reveal className="section-head section-head-center">
          <h2 id="story-title">
            Aschalew Getahun, <em>Your AI Engineer</em>
          </h2>
          <p className="section-lead">
            A brief introduction to how I got here, how I build, and where it was learned.
          </p>
        </Reveal>

        <div className="about-grid">
          <aside className="about-side">
            <Reveal className="about-card">
              <div className="about-photo">
                <picture>
                  <source srcSet="/aschalew-portrait.webp" type="image/webp" />
                  <img
                    src="/aschalew-portrait.jpg"
                    alt="Portrait of Aschalew Getahun"
                    width="880"
                    height="880"
                    loading="lazy"
                  />
                </picture>
                <span className="status-pill status-pill-overlay">
                  <span className="status-dot" aria-hidden="true" />
                  Available for work
                </span>
              </div>
              <div className="about-card-cap">
                <h3>Hello, I am Aschalew Getahun</h3>
                <p>AI Engineer building evidence-first systems from Addis Ababa, Ethiopia.</p>
              </div>
            </Reveal>

            <Reveal className="about-cred" delay={50}>
              <div className="about-cred-row">
                <span className="cred-icon">
                  <MapPin size={17} aria-hidden="true" />
                </span>
                <div>
                  <small>Based in</small>
                  <strong>{profile.location}</strong>
                  <span className="cred-meta">{profile.timezone} · overlaps EU &amp; US mornings</span>
                </div>
                <ArrowUpRight size={15} aria-hidden="true" />
              </div>
              <div className="about-cred-row">
                <span className="cred-icon">
                  <GraduationCap size={17} aria-hidden="true" />
                </span>
                <div>
                  <small>Studying</small>
                  <strong>{education[0].title}</strong>
                  <span className="cred-meta">Addis Ababa Science and Technology University</span>
                </div>
                <ArrowUpRight size={15} aria-hidden="true" />
              </div>
              <div className="about-cred-row">
                <span className="cred-icon">
                  <Github size={17} aria-hidden="true" />
                </span>
                <div>
                  <small>Building in public</small>
                  <strong>{stats[0].value} public repositories</strong>
                  <span className="cred-meta">Open-source RAG, agents and data pipelines</span>
                </div>
                <ArrowUpRight size={15} aria-hidden="true" />
              </div>
              <div className="about-cred-row">
                <span className="cred-icon">
                  <Briefcase size={17} aria-hidden="true" />
                </span>
                <div>
                  <small>Engagements</small>
                  <strong>Freelance &amp; contract</strong>
                  <span className="cred-meta">Remote-friendly · clear async communication</span>
                </div>
                <ArrowUpRight size={15} aria-hidden="true" />
              </div>
            </Reveal>

            <Reveal className="about-side-actions" delay={80}>
              <div className="about-socials">
                <a href={profile.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub">
                  <Github size={18} aria-hidden="true" />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
                  <Linkedin size={18} aria-hidden="true" />
                </a>
                <a href={profile.x} target="_blank" rel="noreferrer noopener" aria-label="X / Twitter">
                  <AtSign size={18} aria-hidden="true" />
                </a>
                <a href={`mailto:${profile.email}`} aria-label="Email Aschalew">
                  <Mail size={18} aria-hidden="true" />
                </a>
              </div>
              <a className="btn btn-outline about-connect" href="#contact">
                Connect with me
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a className="btn btn-outline about-cv" href={profile.cv} download>
                <Download size={15} aria-hidden="true" />
                Download CV
              </a>
            </Reveal>
          </aside>

          <div className="about-main">
            <Reveal className="panel-card about-about">
              <div className="numbered-head">
                <span className="numbered-num">01</span>
                <h3>About</h3>
              </div>
              <p className="about-intro">
                I’m Aschalew Getahun, an AI engineer based in Addis Ababa. I build cited RAG
                assistants, multi-agent workflows and resilient data pipelines — the unglamorous
                parts that decide whether an AI feature is useful, affordable and safe to depend on.
              </p>
              <dl className="about-facts">
                <div className="about-fact">
                  <dt>
                    <span className="fact-icon">
                      <MapPin size={15} aria-hidden="true" />
                    </span>
                    Based in
                  </dt>
                  <dd>{profile.location}</dd>
                </div>
                <div className="about-fact">
                  <dt>
                    <span className="fact-icon">
                      <Clock size={15} aria-hidden="true" />
                    </span>
                    Working hours
                  </dt>
                  <dd>{profile.timezone} · overlaps EU &amp; US mornings</dd>
                </div>
                <div className="about-fact">
                  <dt>
                    <span className="fact-icon">
                      <span className="status-dot" aria-hidden="true" />
                    </span>
                    Status
                  </dt>
                  <dd>Open to freelance &amp; contract</dd>
                </div>
                <div className="about-fact">
                  <dt>
                    <span className="fact-icon">
                      <Briefcase size={15} aria-hidden="true" />
                    </span>
                    Engagements
                  </dt>
                  <dd>Freelance, contract &amp; part-time</dd>
                </div>
              </dl>
            </Reveal>

            <div className="about-chapters">
              {storyActs.map((act, index) => (
                <Reveal key={act.act} delay={index * 55}>
                  <article className="about-chapter">
                    <div className="chapter-aside">
                      <span className="chapter-num">{String(index + 2).padStart(2, '0')}</span>
                      <div>
                        <h3>{act.title}</h3>
                        <span className="chapter-kicker">{act.kicker}</span>
                      </div>
                    </div>
                    <div className="chapter-body">
                      <p>{act.body}</p>
                      <p className="chapter-body2">{act.body2}</p>
                      <a className="text-link" href={act.link.href}>
                        {act.link.label}
                        <ArrowRight size={15} aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
