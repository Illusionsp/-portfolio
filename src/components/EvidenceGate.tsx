import { useMemo, useState, type FormEvent } from 'react';
import { RotateCcw } from 'lucide-react';
import { askWork } from '../lib/ask';

const presets = [
  { label: 'RAG approach', query: 'Can he build a RAG system?' },
  { label: 'Company Brain', query: 'Tell me about Company Brain' },
  { label: 'Pricing', query: 'How much does he charge?' },
  { label: 'Refusal test', query: 'Does he know Rust?' },
];

function formatMs(ms: number): string {
  return ms < 1 ? '<1 ms' : `${ms.toFixed(1)} ms`;
}

export default function EvidenceGate() {
  const [input, setInput] = useState(presets[0].query);
  const [submitted, setSubmitted] = useState(presets[0].query);
  const [run, setRun] = useState(0);

  const result = useMemo(() => askWork(submitted), [submitted, run]);

  const choose = (query: string) => {
    setInput(query);
    setSubmitted(query);
    setRun((value) => value + 1);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = input.trim();
    if (!next) return;
    setSubmitted(next);
    setRun((value) => value + 1);
  };

  return (
    <div className="gate" role="group" aria-label="Live retrieval trace demo">
      <div className="gate-head">
        <span className="gate-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="gate-live">
          <span className="status-dot" aria-hidden="true" />
          Live trace
        </span>
        <span className="gate-id mono">ask-my-work / on-device</span>
      </div>

      <div className="gate-body" key={run}>
        <div className="gate-presets" role="group" aria-label="Example questions">
          {presets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              className={`gate-chip ${submitted === preset.query ? 'is-active' : ''}`}
              aria-pressed={submitted === preset.query}
              onClick={() => choose(preset.query)}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <form className="gate-form" onSubmit={onSubmit}>
          <label className="sr-only" htmlFor="gate-query">
            Ask a question about Aschalew’s work
          </label>
          <span className="gate-prompt mono" aria-hidden="true">
            &gt;
          </span>
          <input
            id="gate-query"
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about RAG, scraping, pricing…"
            autoComplete="off"
            maxLength={160}
          />
          <button type="submit" aria-label="Run trace">
            <RotateCcw size={14} aria-hidden="true" />
            Run
          </button>
        </form>

        <div className="gate-pipeline" aria-hidden="true">
          <span className="gate-stage">
            <small className="mono">01</small>
            Retrieve
            <b>{result.docsSearched} notes</b>
          </span>
          <span className="gate-arrow">→</span>
          <span className={`gate-stage ${result.fallback ? 'is-refused' : 'is-pass'}`}>
            <small className="mono">02</small>
            Gate
            <b>{result.fallback ? 'REFUSED' : 'PASS'}</b>
          </span>
          <span className="gate-arrow">→</span>
          <span className="gate-stage">
            <small className="mono">03</small>
            Answer
            <b>{result.fallback ? 'abstain' : `${result.sources.length} cited`}</b>
          </span>
        </div>

        {!result.fallback && result.sources.length > 0 && (
          <div className="gate-evidence">
            <div className="gate-evidence-head mono">
              <span>Retrieved evidence</span>
              <span>match / top</span>
            </div>
            {result.sources.slice(0, 3).map((source, index) => (
              <div className="gate-source" key={source.id}>
                <div className="gate-source-top">
                  <span className="mono">{String(index + 1).padStart(2, '0')}</span>
                  <strong>{source.title}</strong>
                  <span className="mono">{source.match}%</span>
                </div>
                <span className="gate-meter" aria-hidden="true">
                  <i style={{ width: `${source.match}%` }} />
                </span>
              </div>
            ))}
          </div>
        )}

        <div className={`gate-answer ${result.fallback ? 'is-refused' : ''}`} aria-live="polite">
          <div className="gate-answer-meta mono">
            <span>{result.fallback ? 'abstain' : 'grounded answer'}</span>
            <span>
              top score {result.topScore.toFixed(2)} {result.fallback ? '<' : '≥'} {result.threshold.toFixed(1)}
              {' · '}
              {formatMs(result.elapsedMs)}
            </span>
          </div>
          <p>{result.answer}</p>
          {!result.fallback && (
            <div className="gate-cite mono">
              matched: {result.matchedTerms.slice(0, 4).join(' · ') || result.terms.slice(0, 4).join(' · ')}
            </div>
          )}
        </div>
      </div>

      <div className="gate-foot mono">
        <span>24 curated notes · BM25 + synonyms</span>
        <span>no network · no LLM call</span>
      </div>
    </div>
  );
}
