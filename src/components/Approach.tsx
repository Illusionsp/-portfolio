import {
  ArrowUpRight,
  Check,
  ClipboardList,
  FlaskConical,
  Layers,
  PackageCheck,
  Smile,
} from 'lucide-react';
import { principles, processSteps } from '../data/portfolio';
import Reveal from './Reveal';

const stepIcons = [ClipboardList, Layers, FlaskConical, PackageCheck];

export default function Approach() {
  return (
    <section className="section approach-section" id="approach" aria-labelledby="approach-title">
      <div className="wrap">
        <Reveal className="section-head section-head-center">
          <h2 id="approach-title">
            Process Is <em>Everything</em>
            <span className="title-arrow" aria-hidden="true">
              <ArrowUpRight size={19} />
            </span>
          </h2>
          <p className="section-lead">
            A calm, visible process from brief to handover — evidence first, then automation.
          </p>
        </Reveal>

        <div className="process-cards">
          {processSteps.map((step, index) => {
            const Icon = stepIcons[index] ?? ClipboardList;
            return (
              <Reveal key={step.number} delay={index * 55}>
                <article className="process-card">
                  <div className="process-card-top">
                    <Icon size={22} aria-hidden="true" />
                    <span className="process-num">{step.number}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                  <div className="process-step-box">Step {Number(step.number)}</div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="section-head section-head-center approach-sub" delay={40}>
          <h3 className="sub-title">
            Why work <em>with me</em>
          </h3>
          <p className="section-lead">
            Four engineering habits that show up in every system I ship.
          </p>
        </Reveal>

        <div className="principles-grid">
          {principles.map((principle, index) => (
            <Reveal key={principle.number} delay={index * 45}>
              <article className="principle-card">
                <div className="principle-head">
                  <span className="principle-check" aria-hidden="true">
                    <Check size={16} />
                  </span>
                  <span className="principle-tag">{principle.tag}</span>
                  <span className="principle-number">{principle.number}</span>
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

        <Reveal className="approach-strip" delay={50}>
          <div className="approach-strip-copy">
            <span className="approach-strip-icon" aria-hidden="true">
              <Smile size={19} />
            </span>
            <div>
              <strong>I am with you in every step</strong>
              <span>alongside you at each stage for a seamless experience</span>
            </div>
          </div>
          <div className="approach-strip-actions">
            <a className="btn btn-outline" href="#work">
              See All Projects
            </a>
            <a className="btn btn-primary" href="#contact">
              Contact Now
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
