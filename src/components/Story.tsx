import { ArrowRight, Check, Clock3, ShieldCheck, Timer, TriangleAlert } from 'lucide-react';
import { storyActs } from '../data/portfolio';
import Reveal from './Reveal';

function StoryVisual({ kind }: { kind: (typeof storyActs)[number]['visual'] }) {
  if (kind === 'shift') {
    return (
      <div className="story-card shift-card" aria-hidden="true">
        <div className="story-card-head">
          <span className="mono">
            <Clock3 size={13} /> konditeri-cafe / attendance
          </span>
          <span className="mini-tag">illustrative UI</span>
        </div>
        <div className="shift-person">
          <span className="shift-avatar">M</span>
          <div>
            <strong>Morning shift</strong>
            <small>Clock-in 08:02 · On floor</small>
          </div>
          <span className="shift-live">On shift</span>
        </div>
        <div className="shift-kpis">
          <div>
            <span>
              Sales target <b>82%</b>
            </span>
            <i>
              <em style={{ width: '82%' }} />
            </i>
          </div>
          <div>
            <span>
              Table turns <b>74%</b>
            </span>
            <i>
              <em style={{ width: '74%' }} />
            </i>
          </div>
        </div>
        <div className="shift-foot">
          <span>
            <Timer size={13} /> Overtime this week
          </span>
          <strong>2h 15m</strong>
        </div>
      </div>
    );
  }

  if (kind === 'flow') {
    return (
      <div className="story-card trace-card" aria-hidden="true">
        <div className="story-card-head">
          <span className="mono">trace.jsonl</span>
          <span className="mini-tag">illustrative trace</span>
        </div>
        <pre className="trace-code">
          <code>
            <span className="c-dim">{'{'}</span>
            {'\n  '}
            <span className="c-key">"step"</span>: <span className="c-str">"retrieve"</span>,{' '}
            <span className="c-key">"candidates"</span>: <span className="c-num">20</span>
            {'\n'}
            <span className="c-dim">{'}'}</span>
            {'\n'}
            <span className="c-dim">{'{'}</span>
            {'\n  '}
            <span className="c-key">"step"</span>: <span className="c-str">"rerank"</span>,{' '}
            <span className="c-key">"kept"</span>: <span className="c-num">4</span>,{' '}
            <span className="c-key">"top"</span>: <span className="c-num">0.31</span>
            {'\n'}
            <span className="c-dim">{'}'}</span>
            {'\n'}
            <span className="c-dim">{'{'}</span>
            {'\n  '}
            <span className="c-key">"step"</span>: <span className="c-str">"guardrail"</span>,{' '}
            <span className="c-key">"llm_call"</span>: <span className="c-bool">false</span>,{' '}
            <span className="c-key">"reason"</span>: <span className="c-str">"low evidence"</span>
            {'\n'}
            <span className="c-dim">{'}'}</span>
          </code>
        </pre>
        <div className="trace-foot">
          <TriangleAlert size={14} />
          No confident context — the system says “I don’t know” instead of guessing.
        </div>
      </div>
    );
  }

  return (
    <div className="story-card handover-card" aria-hidden="true">
      <div className="story-card-head">
        <span className="mono">
          <ShieldCheck size={13} /> handover.pack
        </span>
        <span className="handover-seal">Shipped</span>
      </div>
      <ul className="handover-list">
        {[
          ['Tests & eval set', 'quality is measurable'],
          ['Per-stage traces', 'latency, cache, tokens, cost'],
          ['Docker + docs', 'runs without guesswork'],
          ['Walkthrough', 'your team owns it'],
        ].map(([title, note]) => (
          <li key={title}>
            <span className="handover-check">
              <Check size={12} strokeWidth={3} />
            </span>
            <div>
              <strong>{title}</strong>
              <small>{note}</small>
            </div>
          </li>
        ))}
      </ul>
      <div className="handover-foot">
        <span>Repo, deployment notes and a recorded walkthrough are part of every build.</span>
      </div>
    </div>
  );
}

export default function Story() {
  return (
    <section className="section story-section" id="story" aria-labelledby="story-title">
      <div className="wrap">
        <Reveal className="section-head section-head-center">
          <span className="eyebrow">The short version</span>
          <h2 id="story-title">From café back offices to AI systems.</h2>
          <p className="section-lead">
            Three chapters that explain how I work — and why I care more about reliability than
            hype.
          </p>
        </Reveal>

        <div className="story-track">
          {storyActs.map((act) => (
            <Reveal key={act.act} className={`story-row is-${act.visual === 'flow' ? 'right' : 'left'}`}>
              <div className="story-copy">
                <span className="story-kicker">
                  <span className="mono">{act.act}</span>
                  {act.kicker}
                </span>
                <h3>{act.title}</h3>
                <p>{act.body}</p>
                <p className="story-body2">{act.body2}</p>
                <a className="text-link" href={act.link.href}>
                  {act.link.label}
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
              <div className="story-visual">
                <StoryVisual kind={act.visual} />
              </div>
              <span className="story-dot" aria-hidden="true" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
