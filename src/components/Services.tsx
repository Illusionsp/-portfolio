import { ArrowUpRight, Check } from 'lucide-react';
import { services } from '../data/portfolio';
import Reveal from './Reveal';

export default function Services() {
  return (
    <section className="section services-section" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <Reveal className="services-panel">
          <div className="services-head">
            <div>
              <h2 id="services-title">
                What I can <em>build for you.</em>
                <span className="title-arrow" aria-hidden="true">
                  <ArrowUpRight size={19} />
                </span>
              </h2>
              <p className="section-lead">
                I work on the unglamorous parts that decide whether an AI feature is useful: the
                data underneath it, the guardrails around it and the handover after it ships.
              </p>
            </div>
            <a className="btn btn-primary services-top-cta" href="#contact">
              Get Started Now
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="service-rows">
            {services.map((service, index) => (
              <Reveal key={service.key} delay={index * 45}>
                <article className="service-row">
                  <div className="service-head">
                    <div>
                      <span className="service-num">{service.number}</span>
                      <h3>{service.title}</h3>
                    </div>
                    <span className="service-badge">{service.bestFor}</span>
                  </div>
                  <p className="service-summary">{service.summary}</p>
                  <ul className="service-outcomes">
                    {service.outcomes.map((outcome) => (
                      <li key={outcome}>
                        <Check size={14} aria-hidden="true" />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="services-cta" delay={60}>
            <p>
              <strong>Not sure which fits?</strong> Send a two-line description of the problem. I’ll
              reply with an honest read on whether I’m the right person — and what I’d try first.
            </p>
            <div className="services-cta-actions">
              <a className="btn btn-outline" href="#work">
                See All Projects
              </a>
              <a className="btn btn-primary" href="#contact">
                Start a conversation
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </Reveal>
      </div>
    </section>
  );
}
