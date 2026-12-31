import { ArrowRight } from 'lucide-react';
import { principles, processSteps } from '../data/portfolio';
import Reveal from './Reveal';

export default function Approach() {
  return (
    <section className="section approach-section" id="approach" aria-labelledby="approach-title">
      <div className="wrap">
        <Reveal className="section-head section-head-split">
          <div>
            <span className="eyebrow eyebrow-light">03 / How I work</span>
            <h2 id="approach-title">
              Evidence first. <em>Then automation.</em>
            </h2>
          </div>
          <div className="section-head-side">
            <p className="section-lead section-lead-light">
              The demo is the easy part. What clients pay for is the system around it — retrieval
              that admits uncertainty, agents that check their own work, pipelines that notice when
              the world changes, and costs you can see.
            </p>
          </div>
        </Reveal>

        <div className="principles-grid">
          {principles.map((principle, index) => (
            <Reveal key={principle.number} delay={index * 55}>
              <article className="principle-card">
                <div className="principle-head">
                  <span className="principle-number mono">{principle.number}</span>
                  <span className="principle-tag mono">{principle.tag}</span>
                </div>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
                <div className="principle-proof">
                  {principle.proofs.map((proof) => (
                    <div key={proof.label}>
                      <strong>{proof.value}</strong>
                      <span>{proof.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="process-board" delay={50}>
          <div className="process-head">
            <div>
              <span className="eyebrow eyebrow-light">From brief to handover</span>
              <h3>A calm, visible process.</h3>
            </div>
            <a className="ghost-link ghost-link-light" href="#contact">
              Have a brief? Start here
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
          <ol className="process-steps">
            {processSteps.map((step) => (
              <li key={step.number} className="process-step">
                <span className="mono process-num">{step.number}</span>
                <h4>{step.title}</h4>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
