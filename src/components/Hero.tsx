import { ArrowDown, ArrowUpRight, Download, Sparkles } from 'lucide-react';
import { profile } from '../data/portfolio';
import EvidenceGate from './EvidenceGate';
import ProjectVisual from './ProjectVisual';

interface HeroProps {
  onOpenAsk: () => void;
}

export default function Hero({ onOpenAsk }: HeroProps) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-stage">
          <div className="hero-copy">
            <div className="hero-meta-row">
              <span className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                Available for freelance &amp; contract
              </span>
              <span className="hero-meta mono">
                {profile.location} · {profile.timezone} · Remote worldwide
              </span>
            </div>

            <h1 className="hero-title" id="hero-title">
              AI systems that <em>show their work.</em>
            </h1>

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
              <button type="button" className="hero-ask" onClick={onOpenAsk}>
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

          <aside className="hero-notes" aria-label="Evidence from recent builds">
            <figure className="note note-a">
              <span className="note-tape" aria-hidden="true" />
              <blockquote>“It cites its sources — or refuses to answer.”</blockquote>
              <figcaption className="mono">fig. 01 · confidence gate · threshold 2.1</figcaption>
            </figure>
            <figure className="note note-b">
              <span className="note-tape" aria-hidden="true" />
              <blockquote>“20 candidates in, 4 ranked. The model only reads what survives.”</blockquote>
              <figcaption className="mono">fig. 02 · hybrid retrieval · Qdrant + BM25</figcaption>
            </figure>
            <svg
              className="hero-scribble"
              viewBox="0 0 120 92"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M113 6C80 9 38 26 17 78"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M17 78 14 55M17 78l22-9"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </aside>
        </div>

        <div className="hero-bench">
          <div className="hero-window">
            <EvidenceGate />
          </div>

          <a className="hero-case" href="#work" aria-label="Company Brain — open the case files">
            <div className="hero-case-top mono">
              <span>Featured file · 01 / 08</span>
              <span className="hero-case-arrow" aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
            </div>
            <div className="hero-case-visual">
              <ProjectVisual type="brain" />
            </div>
            <div className="hero-case-body">
              <span className="case-cat mono">RAG · Internal knowledge base</span>
              <h3>Company Brain</h3>
              <p>Cited answers over company documents, with a confidence gate that refuses to guess.</p>
              <div className="hero-case-metrics mono">
                <span>20 → 4 reranked</span>
                <span>44 tests</span>
                <span>0 LLM calls when unsure</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
