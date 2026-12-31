import { useCallback, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Github } from 'lucide-react';
import { caseStudies, labProjects, profile, type CaseStudy, type Category } from '../data/portfolio';
import CaseStudyModal from './CaseStudyModal';
import ProjectVisual from './ProjectVisual';
import Reveal from './Reveal';

const filters: Category[] = ['All', 'RAG', 'Agents', 'Scraping', 'Full-stack'];

export default function Work() {
  const [activeFilter, setActiveFilter] = useState<Category>('All');
  const [selected, setSelected] = useState<CaseStudy | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);

  const counts = useMemo(() => {
    const result: Record<Category, number> = { All: caseStudies.length, RAG: 0, Agents: 0, Scraping: 0, 'Full-stack': 0 };
    for (const project of caseStudies) {
      for (const category of project.categories) result[category] += 1;
    }
    return result;
  }, []);

  const visible = useMemo(
    () =>
      activeFilter === 'All'
        ? caseStudies
        : caseStudies.filter((project) => project.categories.includes(activeFilter)),
    [activeFilter],
  );

  return (
    <section className="section work-section" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <Reveal className="section-head section-head-split">
          <div>
            <span className="eyebrow">Selected work</span>
            <h2 id="work-title">Systems built to earn trust.</h2>
            <p className="section-lead">
              Eight case studies from my GitHub — each with the problem, the architecture and the
              engineering choices behind it. No “demo-only” magic.
            </p>
          </div>
          <a className="ghost-link head-link" href={profile.github} target="_blank" rel="noreferrer noopener">
            <Github size={17} aria-hidden="true" />
            All 28 repositories
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal className="filter-row" delay={60}>
          <div className="filter-pills" role="group" aria-label="Filter case studies by type">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`filter-pill ${activeFilter === filter ? 'is-active' : ''}`}
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
                <span className="filter-count">{counts[filter]}</span>
              </button>
            ))}
          </div>
          <span className="filter-result mono" aria-live="polite">
            showing {String(visible.length).padStart(2, '0')} / {String(caseStudies.length).padStart(2, '0')}
          </span>
        </Reveal>

        <div className="project-grid">
          {visible.map((project, index) => (
            <Reveal key={project.id} delay={Math.min(index * 55, 220)} className="project-reveal">
              <article className="project-card">
                <div className={`project-visual visual-${project.visual}`}>
                  <span className="project-num mono" aria-hidden="true">
                    {project.number}
                  </span>
                  <ProjectVisual type={project.visual} />
                </div>
                <div className="project-body">
                  <div className="project-meta">
                    <span className="project-cat">{project.categories.join(' · ')}</span>
                    <span className="project-kicker">{project.kicker}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>

                  <div className="project-metrics">
                    {project.metrics.slice(0, 2).map((metric) => (
                      <div key={metric.label}>
                        <strong>{metric.value}</strong>
                        <span>{metric.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="project-stack" aria-label="Tech stack">
                    {project.stack.slice(0, 4).map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                    {project.stack.length > 4 && <span>+{project.stack.length - 4} more</span>}
                  </div>

                  <div className="project-actions">
                    <button type="button" className="project-case-btn" onClick={() => setSelected(project)}>
                      <BookOpen size={16} aria-hidden="true" />
                      Read case study
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                    <a
                      className="icon-link"
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${project.title} source code on GitHub`}
                    >
                      <Github size={18} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="lab-block">
          <div className="lab-head">
            <div>
              <span className="eyebrow">More from the lab</span>
              <h3>Experiments, side quests and fundamentals.</h3>
            </div>
            <a className="ghost-link" href={profile.github} target="_blank" rel="noreferrer noopener">
              Browse GitHub
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="lab-list">
            {labProjects.map((project) => (
              <a
                key={project.title}
                className="lab-item"
                href={project.repo}
                target="_blank"
                rel="noreferrer noopener"
              >
                <div>
                  <strong>{project.title}</strong>
                  <p>{project.summary}</p>
                  <span className="mono lab-stack">{project.stack}</span>
                </div>
                <span className="lab-arrow" aria-hidden="true">
                  <ArrowUpRight size={17} />
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      <CaseStudyModal project={selected} onClose={closeModal} />
    </section>
  );
}
