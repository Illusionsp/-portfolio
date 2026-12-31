import { ArrowUpRight } from 'lucide-react';
import { skillGroups } from '../data/portfolio';
import Reveal from './Reveal';

export default function Skills() {
  return (
    <section className="section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <Reveal className="section-head section-head-center">
          <span className="eyebrow">Toolkit</span>
          <h2 id="skills-title">The stack behind the systems.</h2>
          <p className="section-lead">
            I choose tools for the job, not for the logo wall. These are the ones I reach for most —
            from document parsing and retrieval to APIs, UI and deployment.
          </p>
        </Reveal>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <Reveal key={group.key} className={`skill-cell skill-${group.size}`} delay={index * 55}>
              <article className="skill-card">
                <div className="skill-head">
                  <h3>{group.title}</h3>
                  <span className="mono skill-count">{String(group.tags.length).padStart(2, '0')}</span>
                </div>
                <div className="skill-tags">
                  {group.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="skills-note" delay={60}>
          <p>
            Also comfortable with: Git &amp; GitHub workflows, REST API design, technical
            documentation, data annotation pipelines and reading source code when docs run out.
          </p>
          <a className="ghost-link" href="#contact">
            Missing a tool? Ask me
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
