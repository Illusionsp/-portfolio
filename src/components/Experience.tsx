import { ArrowUpRight, Briefcase, Check, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { education, experience, profile } from '../data/portfolio';
import Reveal from './Reveal';

export default function Experience() {
  return (
    <section className="section experience-section" id="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <Reveal className="section-head section-head-split">
          <div>
            <span className="eyebrow">Experience &amp; education</span>
            <h2 id="experience-title">Where I’ve done the work.</h2>
            <p className="section-lead">
              Client delivery taught me to finish. Open-source AI taught me to measure. I bring both
              to every engagement.
            </p>
          </div>
          <a className="ghost-link head-link" href={profile.github} target="_blank" rel="noreferrer noopener">
            See the code on GitHub
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </Reveal>

        <div className="experience-grid">
          <div className="exp-main">
            {experience.map((job, index) => (
              <Reveal key={job.role} delay={index * 80}>
                <article className="exp-card">
                  <div className="exp-top">
                    <h3>{job.role}</h3>
                    <span className="exp-period mono">{job.period}</span>
                  </div>
                  <div className="exp-org">
                    <Briefcase size={15} aria-hidden="true" />
                    <strong>{job.org}</strong>
                    <span className="exp-meta">{job.meta}</span>
                  </div>
                  <p>{job.body}</p>
                  <ul>
                    {job.highlights.map((highlight) => (
                      <li key={highlight}>
                        <Check size={15} aria-hidden="true" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <aside className="exp-side">
            <Reveal delay={60}>
              <div className="now-card">
                <div className="now-head">
                  <span className="status-pill status-pill-dark">
                    <span className="status-dot" aria-hidden="true" />
                    Currently
                  </span>
                  <Sparkles size={17} aria-hidden="true" />
                </div>
                <h3>Building in public, studying, and taking on client work.</h3>
                <p>
                  I’m completing a Software Engineering degree at AASTU while shipping AI systems
                  openly on GitHub. I’m available for freelance, contract and part-time AI
                  engineering engagements.
                </p>
                <div className="now-meta">
                  <MapPin size={14} aria-hidden="true" />
                  {profile.location} · {profile.timezone} · Remote worldwide
                </div>
              </div>
            </Reveal>

            <div className="edu-block">
              <h3 className="edu-heading">Education</h3>
              {education.map((item, index) => (
                <Reveal key={item.title} delay={100 + index * 70}>
                  <article className="edu-card">
                    <span className="edu-icon">
                      <GraduationCap size={19} aria-hidden="true" />
                    </span>
                    <div>
                      <h4>{item.title}</h4>
                      <p className="edu-org">{item.org}</p>
                      <span className="mono edu-meta">{item.meta}</span>
                      <p className="edu-note">{item.note}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
