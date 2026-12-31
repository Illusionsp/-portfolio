import { knowledgeBase, STOP_WORDS, type KnowledgeEntry } from '../data/knowledge';

export interface SourceMatch {
  id: string;
  title: string;
  match: number;
  excerpt: string;
}

export interface AskResult {
  query: string;
  answer: string;
  sources: SourceMatch[];
  terms: string[];
  matchedTerms: string[];
  fallback: boolean;
  elapsedMs: number;
  docsSearched: number;
  topScore: number;
  threshold: number;
}

export const RELEVANCE_THRESHOLD = 2.1;

const SYNONYM_GROUPS: string[][] = [
  ['rag', 'retrieval', 'augmented', 'vector', 'grounded', 'citation', 'citations'],
  ['scrape', 'scraping', 'scraper', 'scrapers', 'crawl', 'crawling', 'extract', 'extraction'],
  ['agent', 'agents', 'autonomous', 'multiagent', 'orchestration', 'automation'],
  ['freelance', 'hire', 'available', 'availability', 'contract', 'upwork', 'toptal', 'djinni', 'engage', 'job'],
  ['cost', 'price', 'pricing', 'budget', 'cheap', 'rate', 'charge', 'fee', 'quote', 'quota'],
  ['contact', 'email', 'reach', 'message', 'call', 'linkedin', 'phone', 'whatsapp'],
  ['experience', 'background', 'career', 'history', 'worked'],
  ['education', 'study', 'university', 'aastu', 'degree', 'insa', 'student', 'school'],
  ['test', 'tests', 'testing', 'eval', 'evals', 'evaluation', 'quality', 'reliable', 'reliability'],
  ['safety', 'security', 'guardrail', 'guardrails', 'hallucination', 'hallucinate', 'privacy', 'trust'],
  ['stack', 'tech', 'technology', 'tools', 'skill', 'skills', 'python', 'framework', 'frameworks', 'langchain', 'llamaindex', 'langgraph', 'crewai', 'fastapi'],
  ['health', 'healthcare', 'medical', 'amharic', 'doctor', 'doctors', 'clinic'],
  ['lead', 'leads', 'outreach', 'sales', 'cold', 'prospect', 'prospects'],
  ['pdf', 'document', 'documents', 'docs', 'report', 'reports'],
  ['fast', 'speed', 'latency', 'performance'],
  ['build', 'built', 'create', 'develop', 'development', 'ship'],
  ['project', 'projects', 'portfolio', 'work', 'case'],
  ['client', 'clients', 'customer', 'customers', 'business', 'businesses'],
  ['frontend', 'backend', 'fullstack', 'full', 'app', 'application'],
  ['data', 'database', 'pipeline', 'pipelines'],
  ['service', 'services', 'offer', 'offers', 'engagement', 'engagements', 'process', 'scope'],
  ['best', 'fit', 'problem', 'help', 'need', 'idea'],
  ['aschalew', 'getahun', 'profile', 'overview', 'bio', 'introduction', 'introduce'],
];

interface PreparedDoc {
  entry: KnowledgeEntry;
  tokens: string[];
  titleTokens: Set<string>;
  tf: Map<string, number>;
  length: number;
}

export function normalizeToken(raw: string): string {
  let t = raw.toLowerCase().replace(/^[^a-z0-9+#]+|[^a-z0-9+#]+$/g, '');
  if (!t) return '';
  if (t.endsWith("'s")) t = t.slice(0, -2);
  if (t.length > 4 && t.endsWith('ies')) t = `${t.slice(0, -3)}y`;
  else if (t.length > 4 && /(ches|ses|xes|zes)$/.test(t)) t = t.slice(0, -2);
  else if (t.length > 3 && t.endsWith('s') && !t.endsWith('ss') && !t.endsWith('us')) t = t.slice(0, -1);
  return t;
}

export function tokenize(text: string, dropStopWords = true): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9+#]+/)
    .filter((raw) => raw.length > 1 && (!dropStopWords || !STOP_WORDS.has(raw)))
    .map(normalizeToken)
    .filter((t) => t.length > 1 && (!dropStopWords || !STOP_WORDS.has(t)));
}

const synonymIndex = new Map<string, string[]>();
for (const group of SYNONYM_GROUPS) {
  const canonical = group.flatMap((phrase) => phrase.split(/[^a-z0-9+#]+/)).map(normalizeToken).filter(Boolean);
  const unique = Array.from(new Set(canonical));
  for (const term of unique) synonymIndex.set(term, unique);
}

function foldTokens(text: string): string[] {
  return tokenize(text, false);
}

const preparedDocs: PreparedDoc[] = knowledgeBase.map((entry) => {
  // Repeating title and tags gives those fields more weight while keeping one BM25 model.
  const tokens = [
    ...foldTokens(entry.title),
    ...foldTokens(entry.title),
    ...foldTokens(entry.tags.join(' ')),
    ...foldTokens(entry.tags.join(' ')),
    ...foldTokens(entry.text),
    ...foldTokens(entry.answer),
  ];
  const tf = new Map<string, number>();
  for (const token of tokens) tf.set(token, (tf.get(token) ?? 0) + 1);
  const titleTokens = new Set(tokenize(entry.title));
  return { entry, tokens, titleTokens, tf, length: tokens.length };
});

const N = preparedDocs.length;
const avgdl = preparedDocs.reduce((sum, doc) => sum + doc.length, 0) / N;

// Words the corpus can actually speak to: every document token plus every known alias.
const vocabulary = new Set<string>();
for (const doc of preparedDocs) for (const token of doc.tokens) vocabulary.add(token);
for (const alias of synonymIndex.keys()) vocabulary.add(alias);

function idf(term: string): number {
  let df = 0;
  for (const doc of preparedDocs) if (doc.tf.has(term)) df += 1;
  return Math.log(1 + (N - df + 0.5) / (df + 0.5));
}

function bm25(doc: PreparedDoc, term: string, k1 = 1.4, b = 0.65): number {
  const tf = doc.tf.get(term) ?? 0;
  if (!tf) return 0;
  const denom = tf + k1 * (1 - b + (b * doc.length) / avgdl);
  return idf(term) * ((tf * (k1 + 1)) / denom);
}

function excerptFor(entry: KnowledgeEntry): string {
  const first = entry.text.split(/(?<=[.!?])\s/)[0] ?? entry.text;
  return first.length > 165 ? `${first.slice(0, 162).trimEnd()}…` : first;
}

export function askWork(query: string): AskResult {
  const started = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const queryTerms = Array.from(new Set(tokenize(query)));

  if (queryTerms.length === 0) {
    return {
      query,
      answer:
        'Ask me something about Aschalew’s work — for example, “Can he build a RAG system?”, “What scraping experience does he have?” or “Is he available for freelance work?”',
      sources: [],
      terms: [],
      matchedTerms: [],
      fallback: true,
      elapsedMs: Math.max(0.1, (typeof performance !== 'undefined' ? performance.now() : Date.now()) - started),
      docsSearched: N,
      topScore: 0,
      threshold: RELEVANCE_THRESHOLD,
    };
  }

  // A question that introduces a term the notes and aliases never mention (e.g. "Rust",
  // "football") is out of scope. Refuse it instead of forcing a confident match on a
  // neighbouring word like "team" or "does".
  const unknownTerms = queryTerms.filter((term) => !vocabulary.has(term));
  if (unknownTerms.length > 0) {
    return {
      query,
      answer:
        'I don’t have enough evidence for that in this short on-device knowledge base. Try asking about RAG, AI agents, scraping, a specific project, pricing, or how to get in touch — or email Aschalew directly at aschalewgetahun238@gmail.com.',
      sources: [],
      terms: queryTerms,
      matchedTerms: [],
      fallback: true,
      elapsedMs: Math.max(0.1, (typeof performance !== 'undefined' ? performance.now() : Date.now()) - started),
      docsSearched: N,
      topScore: 0,
      threshold: RELEVANCE_THRESHOLD,
    };
  }

  // Direct query terms carry full weight; synonym expansions carry a discount.
  const weights = new Map<string, number>();
  for (const term of queryTerms) weights.set(term, 1);
  for (const term of queryTerms) {
    const synonyms = synonymIndex.get(term) ?? [];
    for (const synonym of synonyms) {
      if (weights.has(synonym)) continue;
      const current = weights.get(synonym) ?? 0;
      weights.set(synonym, Math.max(current, 0.38));
    }
  }

  const scored = preparedDocs
    .map((doc) => {
      let score = 0;
      const directTerms: string[] = [];
      for (const [term, weight] of weights) {
        const contribution = weight * bm25(doc, term);
        if (contribution > 0) {
          score += contribution;
          if (weight === 1) directTerms.push(term);
        }
      }
      // A note whose title uses the question's own words ("Self-Correcting RAG",
      // "Multimodal RAG") is a stronger answer than a general note that only shares "RAG".
      for (const term of queryTerms) {
        if (doc.titleTokens.has(term)) score += 2.5;
      }
      return { doc, score, directTerms };
    })
    .sort((a, b) => b.score - a.score || a.doc.entry.id.localeCompare(b.doc.entry.id));

  const top = scored[0];
  const THRESHOLD = RELEVANCE_THRESHOLD;
  const elapsed = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - started;

  if (!top || top.score < THRESHOLD) {
    return {
      query,
      answer:
        'I don’t have enough evidence for that in this short on-device knowledge base. Try asking about RAG, AI agents, scraping, a specific project, pricing, or how to get in touch — or email Aschalew directly at aschalewgetahun238@gmail.com.',
      sources: [],
      terms: queryTerms,
      matchedTerms: [],
      fallback: true,
      elapsedMs: Math.max(0.1, elapsed),
      docsSearched: N,
      topScore: Math.round((top?.score ?? 0) * 100) / 100,
      threshold: THRESHOLD,
    };
  }

  const sources: SourceMatch[] = scored
    .slice(0, 3)
    .filter((item) => item.score >= Math.max(THRESHOLD * 0.55, top.score * 0.2))
    .map((item) => ({
      id: item.doc.entry.id,
      title: item.doc.entry.title,
      match: Math.max(1, Math.min(100, Math.round((item.score / top.score) * 100))),
      excerpt: excerptFor(item.doc.entry),
    }));

  return {
    query,
    answer: top.doc.entry.answer,
    sources,
    terms: queryTerms,
    matchedTerms: top.directTerms.length ? top.directTerms : queryTerms,
    fallback: false,
    elapsedMs: Math.max(0.1, elapsed),
    docsSearched: N,
    topScore: Math.round(top.score * 100) / 100,
    threshold: THRESHOLD,
  };
}
