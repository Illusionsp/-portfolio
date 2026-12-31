import { ArrowUpRight } from 'lucide-react';
import { skillGroups } from '../data/portfolio';
import Reveal from './Reveal';

export default function Skills() {
  return (
    <section className="section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <Reveal className="section-head section-head-split">
          <div>
            <span className="eyebrow">06 / Toolkit</span>
            <h2 id="skills-title">
              The stack behind <em>the systems.</em>
            </h2>
          </div>
          <div className="section-head-side">
            <p className="section-lead">
              I choose tools for the job, not for the logo wall. These are the ones I reach for most —
              from document parsing and retrieval to APIs, UI and deployment.
            </p>
          </div>
        </Reveal>

        <div className="skill-matrix">
          {skillGroups.map((group, index) => (
            <Reveal key={group.key} delay={index * 40}>
              <article className="skill-row">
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

        <Reveal className="skills-note" delay={50}>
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
