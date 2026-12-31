import { ArrowRight } from 'lucide-react';
import { profile, storyActs } from '../data/portfolio';
import Reveal from './Reveal';

const SEAL_TEXT = 'ASCHALEW GETAHUN · AI ENGINEER · ADDIS ABABA · OPEN TO WORK · ';

export default function Story() {
  return (
    <section className="section about-section" id="story" aria-labelledby="story-title">
      <div className="wrap">
        <div className="about-top">
          <Reveal className="about-seal">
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
          </Reveal>

          <Reveal className="about-heading" delay={60}>
            <div className="section-head">
              <span className="eyebrow">04 / About</span>
              <h2 id="story-title">
                From café back offices to <em>retrieval pipelines.</em>
              </h2>
              <p className="section-lead">
                Three chapters that explain how I work — and why I care more about reliability than
                hype.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={90}>
          <dl className="about-facts">
            <div>
              <dt className="mono">Based</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt className="mono">Timezone</dt>
              <dd>{profile.timezone} · overlaps EU &amp; US mornings</dd>
            </div>
            <div>
              <dt className="mono">Status</dt>
              <dd>
                <span className="status-dot" aria-hidden="true" /> Open to freelance &amp; contract
              </dd>
            </div>
          </dl>
        </Reveal>

        <div className="about-chapters">
          {storyActs.map((act, index) => (
            <Reveal key={act.act} delay={index * 55}>
              <article className="about-chapter">
                <div className="chapter-head">
                  <span className="chapter-num mono">{act.act}</span>
                  <span className="chapter-kicker mono">{act.kicker}</span>
                </div>
                <h3>{act.title}</h3>
                <p>{act.body}</p>
                <p className="chapter-body2">{act.body2}</p>
                <a className="text-link" href={act.link.href}>
                  {act.link.label}
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
