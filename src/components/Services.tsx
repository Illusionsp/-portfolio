import { ArrowUpRight, BookOpenCheck, Check, Layers3, Radar, Workflow } from 'lucide-react';
import { services, type Service } from '../data/portfolio';
import Reveal from './Reveal';

const icons: Record<Service['key'], typeof BookOpenCheck> = {
  rag: BookOpenCheck,
  agents: Workflow,
  scraping: Radar,
  fullstack: Layers3,
};

export default function Services() {
  return (
    <section className="section services-section" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <Reveal className="section-head section-head-center">
          <span className="eyebrow">What I can build for you</span>
          <h2 id="services-title">AI that earns its place in the product.</h2>
          <p className="section-lead">
            I work on the unglamorous parts that decide whether an AI feature is useful: the data
            underneath it, the guardrails around it and the handover after it ships.
          </p>
        </Reveal>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = icons[service.key];
            return (
              <Reveal key={service.key} delay={index * 70}>
                <article className="service-card">
                  <div className="service-top">
                    <span className="service-icon">
                      <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="mono service-num">{service.number}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p className="service-summary">{service.summary}</p>
                  <ul className="service-list">
                    {service.outcomes.map((outcome) => (
                      <li key={outcome}>
                        <Check size={15} aria-hidden="true" />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                  <p className="service-fit">
                    <span>Best for</span>
                    {service.bestFor}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="services-cta" delay={80}>
          <p>
            <strong>Not sure which fits?</strong> Send a two-line description of the problem. I’ll
            reply with a honest read on whether I’m the right person — and what I’d try first.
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
