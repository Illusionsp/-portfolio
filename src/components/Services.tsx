import { ArrowUpRight, Check } from 'lucide-react';
import { services } from '../data/portfolio';
import Reveal from './Reveal';

export default function Services() {
  return (
    <section className="section services-section" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <Reveal className="section-head section-head-split">
          <div>
            <span className="eyebrow">02 / Capabilities</span>
            <h2 id="services-title">
              What I can <em>build for you.</em>
            </h2>
          </div>
          <div className="section-head-side">
            <p className="section-lead">
              I work on the unglamorous parts that decide whether an AI feature is useful: the data
              underneath it, the guardrails around it and the handover after it ships.
            </p>
          </div>
        </Reveal>

        <div className="service-rows">
          {services.map((service, index) => (
            <Reveal key={service.key} delay={index * 45}>
              <article className="service-row">
                <div className="service-head">
                  <span className="service-num mono">{service.number}</span>
                  <h3>{service.title}</h3>
                </div>
                <div className="service-detail">
                  <p className="service-summary">{service.summary}</p>
                  <ul className="service-outcomes">
                    {service.outcomes.map((outcome) => (
                      <li key={outcome}>
                        <Check size={14} aria-hidden="true" />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="service-fit">
                  <span className="mono">Best for</span>
                  <p>{service.bestFor}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="services-cta" delay={60}>
          <p>
            <strong>Not sure which fits?</strong> Send a two-line description of the problem. I’ll
            reply with an honest read on whether I’m the right person — and what I’d try first.
          </p>
          <a className="btn btn-primary" href="#contact">
            Start a conversation
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
