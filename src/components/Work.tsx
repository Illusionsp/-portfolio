import { useCallback, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Github } from 'lucide-react';
import { caseStudies, labProjects, profile, type CaseStudy, type Category } from '../data/portfolio';
import CaseStudyModal from './CaseStudyModal';
import ProjectVisual from './ProjectVisual';
import Reveal from './Reveal';

const filters: Category[] = ['All', 'RAG', 'Agents', 'Scraping', 'Full-stack'];

export default function Work() {
  const [activeFilter, setActiveFilter] = useState<Category>('All');
  const [activeId, setActiveId] = useState(caseStudies[0].id);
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

  const active = visible.find((project) => project.id === activeId) ?? visible[0];

  const handleRowClick = (project: CaseStudy) => {
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 960px)').matches) {
      setSelected(project);
      return;
    }
    setActiveId(project.id);
  };

  return (
    <section className="section work-section" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <Reveal className="section-head section-head-split">
          <div>
            <span className="eyebrow">01 / Selected work</span>
            <h2 id="work-title">
              Case files, <em>not demos.</em>
            </h2>
          </div>
          <div className="section-head-side">
            <p className="section-lead">
              Eight systems from my GitHub, each with the problem, the architecture and the engineering
              calls behind it. Hover a file to preview it, then open the full brief.
            </p>
            <a className="ghost-link" href={profile.github} target="_blank" rel="noreferrer noopener">
              <Github size={16} aria-hidden="true" />
              All 28 repositories
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal className="filter-row" delay={50}>
          <div className="filter-tabs" role="group" aria-label="Filter case files by type">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`filter-pill ${activeFilter === filter ? 'is-active' : ''}`}
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
                <span className="filter-count mono">{String(counts[filter]).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
          <span className="filter-result mono" aria-live="polite">
            showing {String(visible.length).padStart(2, '0')} / {String(caseStudies.length).padStart(2, '0')}
          </span>
        </Reveal>

        <div className="work-layout">
          <div className={`case-index ${activeFilter !== 'All' ? 'is-filtered' : ''}`}>
            {visible.map((project, index) => {
              const isActive = project.id === active?.id;
              return (
                <Reveal
                  key={project.id}
                  delay={Math.min(index * 40, 160)}
                  className="case-cell"
                >
                  <article className={`case-card case-row ${isActive ? 'is-active' : ''}`}>
                    <button
                      type="button"
                      className="case-row-hit"
                      aria-label={`Preview ${project.title} case file`}
                      onClick={() => handleRowClick(project)}
                      onMouseEnter={() => setActiveId(project.id)}
                      onFocus={() => setActiveId(project.id)}
                    />
                    <span className="case-row-num mono" aria-hidden="true">
                      {project.number}
                    </span>
                    <div className="case-row-info">
                      <span className="case-cat mono">{project.categories.join(' / ')}</span>
                      <h3>{project.title}</h3>
                      <p className="case-row-summary">{project.summary}</p>
                    </div>
                    <div className="case-row-actions">
                      <button
                        type="button"
                        className="case-row-open"
                        aria-label={`Read case file: ${project.title}`}
                        title="Read case file"
                        onClick={() => setSelected(project)}
                      >
                        <BookOpen size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {active && (
            <aside className="case-stage" aria-label={`Case file preview: ${active.title}`}>
              <div className="case-stage-bar" aria-hidden="true">
                <span className="gate-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span>lab preview · live</span>
                <span>case {active.number} / 08</span>
              </div>
              <div className="case-stage-inner" key={active.id}>
                <div className="case-stage-frame">
                  <div className={`case-visual visual-${active.visual}`}>
                    <div className="case-visual-bar mono">
                      <span>fig. {active.number}</span>
                      <span>{active.kicker}</span>
                    </div>
                    <ProjectVisual type={active.visual} />
                  </div>
                </div>

                <div className="case-stage-body">
                  <div className="case-meta">
                    <span className="case-cat mono">{active.categories.join(' / ')}</span>
                    <span className="case-num mono">{active.number} / 08</span>
                  </div>
                  <h3>{active.title}</h3>
                  <p className="case-summary">{active.summary}</p>

                  <div className="case-metrics">
                    {active.metrics.slice(0, 3).map((metric) => (
                      <div key={metric.label}>
                        <strong>{metric.value}</strong>
                        <span>{metric.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="case-stack" aria-label="Tech stack">
                    {active.stack.slice(0, 4).map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                    {active.stack.length > 4 && <span>+{active.stack.length - 4}</span>}
                  </div>

                  <div className="case-actions">
                    <button
                      type="button"
                      className="case-link case-stage-open"
                      onClick={() => setSelected(active)}
                    >
                      <BookOpen size={16} aria-hidden="true" />
                      Read case file
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                    <a
                      className="case-repo"
                      href={active.repo}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${active.title} source code on GitHub`}
                    >
                      <Github size={17} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          )}
        </div>

        <Reveal className="lab-block">
          <div className="lab-head">
            <div>
              <span className="eyebrow">Lab notes</span>
              <h3>More from the workbench.</h3>
            </div>
            <a className="ghost-link" href={profile.github} target="_blank" rel="noreferrer noopener">
              Browse GitHub
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="lab-list">
            {labProjects.map((project, index) => (
              <a
                key={project.title}
                className="lab-item"
                href={project.repo}
                target="_blank"
                rel="noreferrer noopener"
              >
                <span className="mono lab-num">{String(index + 1).padStart(2, '0')}</span>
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
