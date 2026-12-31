import { ArrowRight } from 'lucide-react';
import { profile, storyActs } from '../data/portfolio';
import Reveal from './Reveal';

export default function Story() {
  return (
    <section className="section about-section" id="story" aria-labelledby="story-title">
      <div className="wrap about-grid">
        <Reveal className="about-visual">
          <div className="about-photo">
            <div className="about-photo-back" aria-hidden="true" />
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
            <span className="about-photo-tag mono">Aschalew Getahun · Addis Ababa</span>
          </div>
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

        <div className="about-content">
          <Reveal className="section-head">
            <span className="eyebrow">04 / About</span>
            <h2 id="story-title">
              From café back offices to <em>retrieval pipelines.</em>
            </h2>
            <p className="section-lead">
              Three chapters that explain how I work — and why I care more about reliability than
              hype.
            </p>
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
      </div>
    </section>
  );
}
