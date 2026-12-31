import {
  ArrowRight,
  ArrowUpRight,
  AtSign,
  Briefcase,
  Clock,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { education, profile, stats, storyActs } from '../data/portfolio';
import Reveal from './Reveal';

const SEAL_TEXT = 'ASCHALEW GETAHUN · AI ENGINEER · ADDIS ABABA · OPEN TO WORK · ';

export default function Story() {
  return (
    <section className="section about-section" id="story" aria-labelledby="story-title">
      <div className="wrap">
        <div className="about-grid">
          <aside className="about-side">
            <Reveal className="about-card">
              <div className="about-seal">
                <div className="seal-ring" aria-hidden="true">
                  <svg viewBox="0 0 200 200">
                    <defs>
                      <path
                        id="seal-circle"
                        d="M 100,100 m -82,0 a 82,82 0 1,1 164,0 a 82,82 0 1,1 -164,0"
                      />
                    </defs>
                    <text>
                      <textPath href="#seal-circle" startOffset="0">
                        {SEAL_TEXT}
                      </textPath>
                    </text>
                  </svg>
                </div>
                <div className="seal-photo">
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
                </div>
                <span className="seal-stamp" aria-hidden="true">
                  A.
                </span>
              </div>
              <div className="about-card-cap">
                <span className="status-pill status-pill-dark">
                  <span className="status-dot" aria-hidden="true" />
                  Available for work
                </span>
                <h3>Aschalew Getahun</h3>
                <p>AI Engineer — cited, tested, inspectable systems.</p>
              </div>
            </Reveal>

            <Reveal className="about-cred" delay={50}>
              <div className="about-cred-row">
                <span className="cred-icon">
                  <MapPin size={16} aria-hidden="true" />
                </span>
                <div>
                  <small className="mono">Based in</small>
                  <strong>{profile.location}</strong>
                </div>
                <span className="cred-tag mono">GMT+3</span>
              </div>
              <div className="about-cred-row">
                <span className="cred-icon">
                  <GraduationCap size={16} aria-hidden="true" />
                </span>
                <div>
                  <small className="mono">Studying</small>
                  <strong>{education[0].title}</strong>
                </div>
                <span className="cred-tag mono">AASTU</span>
              </div>
              <div className="about-cred-row">
                <span className="cred-icon">
                  <Github size={16} aria-hidden="true" />
                </span>
                <div>
                  <small className="mono">Building in public</small>
                  <strong>{stats[0].value} public repositories</strong>
                </div>
                <span className="cred-tag mono">Open source</span>
              </div>
              <div className="about-cred-row">
                <span className="cred-icon">
                  <Briefcase size={16} aria-hidden="true" />
                </span>
                <div>
                  <small className="mono">Engagements</small>
                  <strong>Freelance &amp; contract</strong>
                </div>
                <span className="cred-tag mono">Remote</span>
              </div>
            </Reveal>

            <Reveal className="about-side-actions" delay={80}>
              <div className="about-socials">
                <a href={profile.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub">
                  <Github size={17} aria-hidden="true" />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
                  <Linkedin size={17} aria-hidden="true" />
                </a>
                <a href={profile.x} target="_blank" rel="noreferrer noopener" aria-label="X / Twitter">
                  <AtSign size={17} aria-hidden="true" />
                </a>
                <a href={`mailto:${profile.email}`} aria-label="Email Aschalew">
                  <Mail size={17} aria-hidden="true" />
                </a>
              </div>
              <a className="btn btn-outline about-connect" href="#contact">
                Connect with me
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </Reveal>
          </aside>

          <div className="about-main">
            <Reveal className="section-head about-head">
              <span className="eyebrow">04 / About</span>
              <h2 id="story-title">
                From café back offices to <em>retrieval pipelines.</em>
              </h2>
              <p className="section-lead">
                Three chapters that explain how I work — and why I care more about reliability than
                hype.
              </p>
            </Reveal>

            <Reveal delay={60}>
              <dl className="about-facts">
                <div className="about-fact">
                  <dt className="mono">
                    <span className="fact-icon">
                      <MapPin size={15} aria-hidden="true" />
                    </span>
                    Based in
                  </dt>
                  <dd>{profile.location}</dd>
                </div>
                <div className="about-fact">
                  <dt className="mono">
                    <span className="fact-icon">
                      <Clock size={15} aria-hidden="true" />
                    </span>
                    Timezone
                  </dt>
                  <dd>{profile.timezone} · overlaps EU &amp; US mornings</dd>
                </div>
                <div className="about-fact">
                  <dt className="mono">
                    <span className="fact-icon">
                      <span className="status-dot" aria-hidden="true" />
                    </span>
                    Status
                  </dt>
                  <dd>Open to freelance &amp; contract</dd>
                </div>
                <div className="about-fact">
                  <dt className="mono">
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
                      <span className="chapter-num mono">{act.act}</span>
                      <span className="chapter-kicker mono">{act.kicker}</span>
                    </div>
                    <div className="chapter-body">
                      <h3>{act.title}</h3>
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
