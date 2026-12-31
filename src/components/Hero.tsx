import { ArrowDown, ArrowUpRight, Download, Sparkles } from 'lucide-react';
import { profile } from '../data/portfolio';
import EvidenceGate from './EvidenceGate';

interface HeroProps {
  onOpenAsk: () => void;
}

export default function Hero({ onOpenAsk }: HeroProps) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-top">
          <span className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            Available for freelance &amp; contract
          </span>
          <span className="hero-meta mono">
            {profile.location} · {profile.timezone} · Remote worldwide
          </span>
        </div>

        <h1 className="hero-title" id="hero-title">
          <span>AI systems that</span>
          <em>show their work.</em>
        </h1>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-lead">
              I’m <strong>Aschalew Getahun</strong>, an AI engineer building cited RAG assistants,
              multi-agent workflows and self-healing data pipelines — systems that check their own
              work and tell you when the evidence is thin.
            </p>

            <div className="hero-ctas">
              <a className="btn btn-primary" href="#work">
                Explore case files
                <ArrowDown size={17} aria-hidden="true" />
              </a>
              <a className="btn btn-outline" href={profile.cv} download>
                <Download size={16} aria-hidden="true" />
                Download CV
              </a>
              <button type="button" className="text-link" onClick={onOpenAsk}>
                <Sparkles size={15} aria-hidden="true" />
                Ask my work
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>
            </div>

            <ul className="hero-points" aria-label="How I work">
              <li>Grounded, cited answers</li>
              <li>Tested, observable pipelines</li>
              <li>Clean handover, no lock-in</li>
            </ul>
          </div>

          <div className="hero-demo">
            <EvidenceGate />
          </div>
        </div>
      </div>
    </section>
  );
}
