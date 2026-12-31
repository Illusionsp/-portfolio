import {
  ArrowRight,
  Check,
  FileText,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Waves,
} from 'lucide-react';
import type { VisualKey } from '../data/portfolio';

const bars = [38, 52, 44, 68, 58, 78, 64, 88, 72, 92, 60, 80];

export default function ProjectVisual({ type }: { type: VisualKey }) {
  if (type === 'brain') {
    return (
      <div className="pv pv-brain" aria-hidden="true">
        <div className="pv-doc">
          <div className="pv-doc-head">
            <FileText size={12} /> handbook.pdf
          </div>
          <span className="pv-line" style={{ width: '86%' }} />
          <span className="pv-line" style={{ width: '70%' }} />
          <span className="pv-line" style={{ width: '78%' }} />
          <span className="pv-line accent" style={{ width: '54%' }} />
          <span className="pv-line" style={{ width: '64%' }} />
          <span className="pv-doc-tag">chunk 07 · Leave</span>
        </div>
        <div className="pv-flow-col">
          <div className="pv-mini-row">
            <span className="pv-chip">Hybrid retrieval</span>
            <span className="pv-num">20</span>
          </div>
          <div className="pv-mini-row">
            <span className="pv-chip">Cross-encoder</span>
            <span className="pv-num">4</span>
          </div>
          <div className="pv-gate-row">
            <span className="pv-chip amber">Gate · 0.92</span>
            <span className="pv-chip ghost">LLM called only if sure</span>
          </div>
          <div className="pv-answer-mini">
            <span className="pv-check">
              <Check size={11} strokeWidth={3} />
            </span>
            <span>Cited answer</span>
            <span className="pv-cite">p. 12</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'sales') {
    return (
      <div className="pv pv-sales" aria-hidden="true">
        <div className="pv-agent-flow">
          <span className="pv-agent">Research</span>
          <ArrowRight size={11} />
          <span className="pv-agent">Hooks</span>
          <ArrowRight size={11} />
          <span className="pv-agent">Writer</span>
          <ArrowRight size={11} />
          <span className="pv-agent">Reviewer</span>
          <span className="pv-check">
            <Check size={10} strokeWidth={3} />
          </span>
        </div>
        <div className="pv-email">
          <div className="pv-email-head">
            <span className="mono">to: ops@northwind.co</span>
            <span className="pv-stamp">PASS · try 2/3</span>
          </div>
          <span className="pv-line" style={{ width: '88%' }} />
          <span className="pv-line" style={{ width: '72%' }} />
          <span className="pv-line" style={{ width: '56%' }} />
          <div className="pv-email-foot">
            <span className="pv-chip">≤ 4 sentences</span>
            <span className="pv-chip">real citations</span>
            <span className="pv-chip amber">10 req/min</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'healer') {
    return (
      <div className="pv pv-healer" aria-hidden="true">
        <div className="pv-table">
          <div className="pv-table-row pv-table-head">
            <span>Product</span>
            <span>Price</span>
            <span>Stock</span>
          </div>
          <div className="pv-table-row broken">
            <span>Laptop stand</span>
            <span className="pv-skeleton">— — —</span>
            <span>In stock</span>
          </div>
          <div className="pv-table-row healed">
            <span>Laptop stand</span>
            <span>$49.00</span>
            <span>In stock</span>
          </div>
        </div>
        <div className="pv-heal-strip">
          <span className="pv-chip amber">Drift detected</span>
          <ArrowRight size={11} />
          <span className="pv-chip">Tier 1 · heuristics</span>
          <ArrowRight size={11} />
          <span className="pv-chip teal">Tier 2 · LLM JSON</span>
          <span className="pv-check">
            <Check size={10} strokeWidth={3} />
          </span>
        </div>
      </div>
    );
  }

  if (type === 'health') {
    return (
      <div className="pv pv-health" aria-hidden="true">
        <div className="pv-phone">
          <div className="pv-phone-head">
            <span className="pv-brand-dot" />
            <span lang="am">ጤናለአዳም</span>
            <small>Tena LeAdam</small>
          </div>
          <div className="pv-bubble user">
            <Waves size={13} />
            <span lang="am">ሰላም</span>
            <small>voice · Amharic</small>
          </div>
          <div className="pv-bubble bot">
            <span lang="am">እንዴት ልረዳዎት?</span>
            <small>grounded in MoH guidelines</small>
          </div>
          <div className="pv-alert">
            <ShieldAlert size={13} />
            Red flag → 912, no LLM call
          </div>
        </div>
      </div>
    );
  }

  if (type === 'csa') {
    return (
      <div className="pv pv-csa" aria-hidden="true">
        <div className="pv-funnel">
          <div className="pv-funnel-item">
            <strong>430+</strong>
            <small>pages</small>
          </div>
          <ArrowRight size={13} />
          <div className="pv-funnel-item">
            <strong>5,000+</strong>
            <small>products</small>
          </div>
          <ArrowRight size={13} />
          <div className="pv-funnel-item">
            <strong>72k+</strong>
            <small>links</small>
          </div>
        </div>
        <div className="pv-chart">
          <div className="pv-bars">
            {bars.map((height, index) => (
              <span key={index} style={{ height: `${height}%` }} />
            ))}
          </div>
          <div className="pv-chart-foot">
            <span>SQLite</span>
            <span>CSV</span>
            <span>HTML dashboard</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'council') {
    return (
      <div className="pv pv-council" aria-hidden="true">
        <div className="pv-council-top">
          <div className="pv-model">
            <span>A</span>
            <small>Llama 8B</small>
          </div>
          <div className="pv-model">
            <span>B</span>
            <small>Mistral 7B</small>
          </div>
          <div className="pv-model">
            <span>C</span>
            <small>Qwen 7B</small>
          </div>
          <div className="pv-model">
            <span>D</span>
            <small>Gemma 9B</small>
          </div>
        </div>
        <div className="pv-rank">
          <span className="mono">anonymous peer review</span>
          <span className="pv-rank-order">B › A › C</span>
        </div>
        <div className="pv-synthesis">
          <span className="pv-synthesis-icon">
            <Sparkles size={13} />
          </span>
          <div>
            <strong>Chairman synthesis</strong>
            <small>every answer + every review, in one final response</small>
          </div>
          <span className="pv-chip amber">$0</span>
        </div>
      </div>
    );
  }

  if (type === 'loop') {
    return (
      <div className="pv pv-loop" aria-hidden="true">
        <div className="pv-loop-track">
          <span className="pv-loop-node">Retrieve</span>
          <ArrowRight size={11} />
          <span className="pv-loop-node warn">Relevance gate</span>
          <ArrowRight size={11} />
          <span className="pv-loop-node ok">Generate</span>
        </div>
        <div className="pv-rewrite">
          <RotateCcw size={12} />
          <span>On fail: rewrite query, retry ≤ 2</span>
        </div>
        <div className="pv-promo">
          <span className="mono">nightly reranker</span>
          <span className="pv-promo-score">
            candidate <b>84%</b>
          </span>
          <ArrowRight size={11} />
          <span className="pv-promo-score">
            active <b>79%</b>
          </span>
          <span className="pv-stamp">PROMOTE</span>
        </div>
      </div>
    );
  }

  return (
    <div className="pv pv-multimodal" aria-hidden="true">
      <div className="pv-page">
        <div className="pv-page-head">
          <FileText size={12} />
          <span>Q3-report.pdf</span>
          <small>p. 12</small>
        </div>
        <div className="pv-page-grid">
          <div className="pv-mini-table">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="pv-mini-chart">
            <i style={{ height: '38%' }} />
            <i style={{ height: '58%' }} />
            <i style={{ height: '48%' }} />
            <i style={{ height: '82%' }} />
            <i style={{ height: '70%' }} />
          </div>
        </div>
      </div>
      <div className="pv-tags-col">
        <span className="pv-chip">text</span>
        <span className="pv-chip">tables</span>
        <span className="pv-chip">charts</span>
        <span className="pv-chip teal">1 vector space</span>
        <span className="pv-cite">cite: p.12 · table 3</span>
      </div>
    </div>
  );
}
