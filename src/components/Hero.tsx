import { useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Download,
  FileText,
  Sparkles,
  Waves,
} from 'lucide-react';
import { profile } from '../data/portfolio';

interface HeroProps {
  onOpenAsk: () => void;
}

export default function Hero({ onOpenAsk }: HeroProps) {
  const [lampOn, setLampOn] = useState(true);

  return (
    <section className={`hero ${lampOn ? 'lamp-lit' : ''}`} id="top" aria-labelledby="hero-title">
      <button
        type="button"
        className="lamp"
        aria-pressed={lampOn}
        aria-label={lampOn ? 'Turn the lamp off' : 'Turn the lamp on'}
        title="Pull the lamp"
        onClick={() => setLampOn((value) => !value)}
      >
        <span className="lamp-cord" />
        <span className="lamp-shade" />
        <span className="lamp-bulb" />
        <span className="lamp-rod" />
        <span className="lamp-knob" />
        <span className="lamp-label">Pull</span>
      </button>

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              Available for freelance &amp; contract
            </span>
            <span className="hero-loc">{profile.location} · {profile.timezone}</span>
          </div>

          <h1 className="hero-title" id="hero-title">
            <span className="hero-hi">Hi, I’m Aschalew.</span>{' '}
            I build <span className="hero-highlight">AI systems</span> that show their work.
          </h1>

          <p className="hero-lead">
            I’m an AI engineer helping teams turn messy documents and difficult websites into
            reliable <strong>RAG assistants</strong>, <strong>autonomous agents</strong> and{' '}
            <strong>clean data pipelines</strong> — systems that cite their sources, check their own
            work, and tell you when they’re not sure.
          </p>

          <div className="hero-ctas">
            <a className="btn btn-primary" href="#work">
              See selected work
              <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a className="btn btn-outline" href={profile.cv} download>
              <Download size={16} aria-hidden="true" />
              Download CV
            </a>
            <button type="button" className="text-link ask-link" onClick={onOpenAsk}>
              <Sparkles size={16} aria-hidden="true" />
              Ask my work
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </div>

          <ul className="hero-points" aria-label="How I work">
            <li>
              <CheckCircle2 size={16} aria-hidden="true" />
              Grounded, cited answers
            </li>
            <li>
              <CheckCircle2 size={16} aria-hidden="true" />
              Tested, observable pipelines
            </li>
            <li>
              <CheckCircle2 size={16} aria-hidden="true" />
              Clean handover, no lock-in
            </li>
          </ul>
        </div>

        <div className="hero-visual">
          <div className="portrait-stage">
            <span className="orbit orbit-outer" aria-hidden="true" />
            <span className="orbit orbit-inner" aria-hidden="true" />
            <span className="orbit-node node-a" aria-hidden="true" />
            <span className="orbit-node node-b" aria-hidden="true" />
            <span className="orbit-node node-c" aria-hidden="true" />
            <div className="portrait-ring">
              <picture>
                <source srcSet="/aschalew-portrait.webp" type="image/webp" />
                <img
                  src="/aschalew-portrait.jpg"
                  alt="Portrait of Aschalew Getahun"
                  width="880"
                  height="880"
                  fetchPriority="high"
                />
              </picture>
            </div>

            <div className="float-chip chip-available">
              <span className="status-dot" aria-hidden="true" />
              Open to work
            </div>
            <div className="float-chip chip-stack" aria-hidden="true">
              <Waves size={13} />
              <span className="mono">RAG · Agents · Data</span>
            </div>
          </div>

          <div className="pipeline-card" aria-hidden="true">
            <div className="pipeline-head">
              <span className="mono pipeline-file">pipeline.trace</span>
              <span className="pipeline-tag">illustrative</span>
            </div>
            <div className="pipeline-query">
              <span className="mono">query</span>
              <span>“What does our leave policy say?”</span>
            </div>
            <div className="pipeline-flow">
              <div className="pipe-step">
                <span className="pipe-dot" />
                <small>Retrieve</small>
                <strong>20</strong>
                <em>hybrid</em>
              </div>
              <div className="pipe-step">
                <span className="pipe-dot" />
                <small>Rerank</small>
                <strong>4</strong>
                <em>cross-enc.</em>
              </div>
              <div className="pipe-step is-gate">
                <span className="pipe-dot" />
                <small>Gate</small>
                <strong>0.92</strong>
                <em>pass</em>
              </div>
              <div className="pipe-step">
                <span className="pipe-dot" />
                <small>Answer</small>
                <strong>✓</strong>
                <em>cited</em>
              </div>
            </div>
            <div className="pipeline-answer">
              <div className="answer-top">
                <span className="answer-check">
                  <Check size={11} strokeWidth={3} />
                </span>
                <span className="mono">answer + citations</span>
              </div>
              <p>“25 days of annual leave, plus public holidays.”</p>
              <div className="cite-row">
                <span>
                  <FileText size={11} /> handbook.pdf
                </span>
                <span>p. 12</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
