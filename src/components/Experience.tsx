import { ArrowUpRight, Briefcase, Check, GraduationCap, MapPin } from 'lucide-react';
import { education, experience, profile } from '../data/portfolio';
import Reveal from './Reveal';

export default function Experience() {
  return (
    <section className="section experience-section" id="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <Reveal className="section-head section-head-split">
          <div>
            <span className="eyebrow">05 / Experience</span>
            <h2 id="experience-title">
              Where I’ve <em>done the work.</em>
            </h2>
          </div>
          <div className="section-head-side">
            <p className="section-lead">
              Client delivery taught me to finish. Open-source AI taught me to measure. I bring both
              to every engagement.
            </p>
            <a className="ghost-link" href={profile.github} target="_blank" rel="noreferrer noopener">
              See the code on GitHub
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <div className="experience-grid">
          <div className="exp-main">
            {experience.map((job, index) => (
              <Reveal key={job.role} delay={index * 70}>
                <article className="exp-card">
                  <div className="exp-top">
                    <h3>{job.role}</h3>
                    <span className="exp-period mono">{job.period}</span>
                  </div>
                  <div className="exp-org">
                    <Briefcase size={14} aria-hidden="true" />
                    <span className="exp-org-text">
                      <strong>{job.org}</strong>
                      <span className="exp-meta">{job.meta}</span>
                    </span>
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
            <Reveal delay={50}>
              <div className="now-card">
                <span className="status-pill status-pill-dark">
                  <span className="status-dot" aria-hidden="true" />
                  Currently
                </span>
                <h3>Building in public, studying, and taking on client work.</h3>
                <p>
                  I’m completing a Software Engineering degree at AASTU while shipping AI systems
                  openly on GitHub. I’m available for freelance, contract and part-time AI
                  engineering engagements.
                </p>
                <div className="now-meta mono">
                  <MapPin size={13} aria-hidden="true" />
                  {profile.location} · {profile.timezone}
                </div>
              </div>
            </Reveal>

            <div className="edu-block">
              <h3 className="edu-heading mono">Education</h3>
              {education.map((item, index) => (
                <Reveal key={item.title} delay={90 + index * 55}>
                  <article className="edu-card">
                    <span className="edu-icon">
                      <GraduationCap size={17} aria-hidden="true" />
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
