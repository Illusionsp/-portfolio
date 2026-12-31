import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUp, RotateCcw, Sparkles, X } from 'lucide-react';
import { knowledgeBase, suggestedQuestions } from '../data/knowledge';
import { askWork, type AskResult } from '../lib/ask';
import { profile } from '../data/portfolio';

interface AskWidgetProps {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}

interface ChatMessage {
  id: number;
  role: 'user' | 'assistant';
  text: string;
  result?: AskResult;
}

const GREETING: ChatMessage = {
  id: 1,
  role: 'assistant',
  text: `Hi — I’m a small retrieval demo, not an LLM wrapper. Ask about Aschalew’s work and I’ll search ${knowledgeBase.length} notes in your browser, then show you the sources I used.`,
};

function formatMs(ms: number): string {
  return ms < 1 ? '<1 ms' : `${ms.toFixed(1)} ms`;
}

export default function AskWidget({ open, onOpen, onClose }: AskWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([GREETING]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [pendingQuery, setPendingQuery] = useState('');

  const nextIdRef = useRef(2);
  const timerRef = useRef<number | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const hasOpenedRef = useRef(false);

  useEffect(() => {
    if (open) {
      hasOpenedRef.current = true;
      return;
    }
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setLoading(false);
    if (hasOpenedRef.current) {
      const focusTimer = window.setTimeout(() => fabRef.current?.focus(), 30);
      return () => window.clearTimeout(focusTimer);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 140);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !bodyRef.current) return;
    const body = bodyRef.current;
    const scrollTimer = window.setTimeout(() => {
      body.scrollTo({ top: body.scrollHeight, behavior: messages.length > 1 ? 'smooth' : 'auto' });
    }, 40);
    return () => window.clearTimeout(scrollTimer);
  }, [messages, loading, open]);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const submit = (rawText: string) => {
    const question = rawText.trim();
    if (!question || loading) return;
    setInput('');
    setPendingQuery(question);
    setLoading(true);
    setMessages((previous) => [
      ...previous,
      { id: nextIdRef.current++, role: 'user', text: question },
    ]);

    timerRef.current = window.setTimeout(() => {
      const result = askWork(question);
      setMessages((previous) => [
        ...previous,
        { id: nextIdRef.current++, role: 'assistant', text: result.answer, result },
      ]);
      setLoading(false);
      timerRef.current = null;
    }, 520);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submit(input);
  };

  const reset = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setLoading(false);
    setInput('');
    setMessages([GREETING]);
    nextIdRef.current = 2;
    inputRef.current?.focus();
  };

  return (
    <>
      {!open && (
        <button
          ref={fabRef}
          type="button"
          className="ask-fab"
          onClick={onOpen}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label="Open Ask my work — on-device RAG demo"
        >
          <span className="ask-fab-icon">
            <Sparkles size={15} aria-hidden="true" />
          </span>
          <span className="ask-fab-label">Ask my work</span>
          <span className="ask-fab-bars" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
        </button>
      )}

      {open && (
        <>
          <div className="ask-backdrop" onClick={onClose} aria-hidden="true" />
          <aside className="ask-panel" role="dialog" aria-modal="true" aria-labelledby="ask-title">
            <header className="ask-head">
              <div className="ask-head-title">
                <span className="ask-head-icon">
                  <Sparkles size={17} aria-hidden="true" />
                </span>
                <div>
                  <strong id="ask-title">Ask my work</strong>
                  <small>On-device retrieval demo</small>
                </div>
              </div>
              <div className="ask-head-actions">
                <button
                  type="button"
                  className="icon-btn"
                  onClick={reset}
                  aria-label="Clear conversation"
                  title="Start over"
                  disabled={messages.length <= 1 && !loading}
                >
                  <RotateCcw size={16} aria-hidden="true" />
                </button>
                <button type="button" className="icon-btn" onClick={onClose} aria-label="Close Ask my work">
                  <X size={19} aria-hidden="true" />
                </button>
              </div>
            </header>

            <div className="ask-ribbon" aria-hidden="true">
              <span className="ask-ribbon-live">
                <span className="status-dot" /> Runs in your browser
              </span>
              <span>no LLM call</span>
              <span>{knowledgeBase.length} notes</span>
            </div>

            <div className="ask-body" ref={bodyRef}>
              <div className="ask-suggestions" aria-label="Suggested questions">
                {suggestedQuestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    className="ask-chip"
                    onClick={() => submit(question)}
                    disabled={loading}
                  >
                    {question}
                  </button>
                ))}
              </div>

              <div className="ask-messages" aria-live="polite">
                {messages.map((message) =>
                  message.role === 'user' ? (
                    <div className="ask-msg ask-msg-user" key={message.id}>
                      <div className="ask-bubble">{message.text}</div>
                    </div>
                  ) : (
                    <div className="ask-msg ask-msg-assistant" key={message.id}>
                      <span className="ask-avatar" aria-hidden="true">
                        <Sparkles size={13} />
                      </span>
                      <div className="ask-bubble">
                        <p>{message.text}</p>

                        {message.result && !message.result.fallback && message.result.sources.length > 0 && (
                          <div className="ask-evidence">
                            <div className="ask-evidence-head">
                              <span>Evidence</span>
                              <span className="mono">
                                {message.result.sources.length} sources · {formatMs(message.result.elapsedMs)}
                              </span>
                            </div>
                            {message.result.sources.map((source, index) => (
                              <div className="ask-source" key={source.id}>
                                <div className="ask-source-top">
                                  <span className="ask-source-title">
                                    <b>{index + 1}</b>
                                    {source.title}
                                  </span>
                                  <span className="mono ask-match">{source.match}%</span>
                                </div>
                                <span className="ask-bar" aria-hidden="true">
                                  <i style={{ width: `${source.match}%` }} />
                                </span>
                                <p>{source.excerpt}</p>
                              </div>
                            ))}
                            <div className="ask-trace-foot mono">
                              <span>
                                matched: {message.result.matchedTerms.slice(0, 5).join(', ') || message.result.terms.join(', ')}
                              </span>
                              <span>{message.result.docsSearched} notes scored</span>
                            </div>
                          </div>
                        )}

                        {message.result?.fallback && (
                          <div className="ask-fallback-note">
                            No note cleared the relevance threshold, so the demo did not guess. Try one
                            of the suggestions or email{' '}
                            <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                          </div>
                        )}
                      </div>
                    </div>
                  ),
                )}

                {loading && (
                  <div className="ask-msg ask-msg-assistant">
                    <span className="ask-avatar" aria-hidden="true">
                      <Sparkles size={13} />
                    </span>
                    <div className="ask-bubble ask-typing">
                      <span className="ask-typing-dots" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span>
                        Scoring {knowledgeBase.length} notes for “{pendingQuery}”…
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <form className="ask-form" onSubmit={handleSubmit}>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about RAG, scraping, availability…"
                aria-label="Ask a question about Aschalew’s work"
                maxLength={240}
                autoComplete="off"
              />
              <button
                type="submit"
                className="ask-send"
                disabled={!input.trim() || loading}
                aria-label="Send question"
              >
                <ArrowUp size={18} aria-hidden="true" />
              </button>
            </form>
            <p className="ask-disclaimer">
              Curated answers, retrieved locally with BM25-style keyword scoring — a demo of the
              transparency I build into real RAG systems.
            </p>
          </aside>
        </>
      )}
    </>
  );
}
