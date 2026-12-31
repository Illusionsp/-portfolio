export type Category = 'All' | 'RAG' | 'Agents' | 'Scraping' | 'Full-stack';

export type VisualKey =
  | 'brain'
  | 'sales'
  | 'healer'
  | 'health'
  | 'csa'
  | 'council'
  | 'loop'
  | 'multimodal';

export interface Metric {
  value: string;
  label: string;
}

export interface CaseStudy {
  id: string;
  number: string;
  title: string;
  kicker: string;
  categories: Exclude<Category, 'All'>[];
  summary: string;
  problem: string;
  built: string[];
  notes: string;
  metrics: Metric[];
  stack: string[];
  repo: string;
  visual: VisualKey;
}

export const profile = {
  name: 'Aschalew Getahun',
  shortName: 'Aschalew',
  role: 'AI Engineer',
  email: 'aschalewgetahun238@gmail.com',
  phone: '+251 962 889 059',
  phoneHref: '+251962889059',
  location: 'Addis Ababa, Ethiopia',
  timezone: 'GMT+3',
  github: 'https://github.com/Illusionsp',
  githubHandle: '@Illusionsp',
  linkedin: 'https://linkedin.com/in/aschalew-getahun-435b7032a',
  x: 'https://x.com/AschalewGe813',
  xHandle: '@AschalewGe813',
  cv: '/Aschalew_Getahun_CV.pdf',
};

export const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#approach' },
  { label: 'Story', href: '#story' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const stats = [
  { value: '28', label: 'public repositories', note: 'Built in the open on GitHub' },
  { value: '8', label: 'flagship AI builds', note: 'RAG, agents, scraping, full-stack' },
  { value: '44', label: 'offline tests passing', note: 'In the Company Brain suite' },
  { value: '430+', label: 'listing pages scraped', note: '5,000+ products, 72k+ links' },
];

export const caseStudies: CaseStudy[] = [
  {
    id: 'company-brain',
    number: '01',
    title: 'Company Brain',
    kicker: 'Internal RAG knowledge base',
    categories: ['RAG'],
    summary:
      'A workspace knowledge base that answers from company documents with citations, confidence gates, and a cost trace for every query.',
    problem:
      'Teams keep policies, handbooks and process docs in PDFs that nobody wants to read. A generic chatbot over those files is worse than useless if it invents answers — or sends sensitive text to an LLM when the evidence is weak.',
    built: [
      'Markdown-aware ingestion: PDFs are converted with PyMuPDF4LLM, split on heading hierarchy with overlap, and prefixed with their section path so chunks keep their meaning.',
      'Hybrid retrieval in Qdrant: dense BGE embeddings plus BM25 keyword scoring narrow the corpus to 20 candidates; a cross-encoder reranks them down to the best 4.',
      'Confidence guardrail: if the top rerank score falls below the threshold, no LLM call is made and the API returns a grounded “I don’t know based on the uploaded documents.”',
      'Two-layer Redis cache — answers for 1 hour, embeddings for 24 hours — with corpus-version invalidation, SHA-256 duplicate detection, per-query JSONL traces and a golden-dataset evaluation harness.',
    ],
    notes:
      '44 offline tests pass. Re-uploading an identical file is detected and skipped, deterministic point IDs overwrite old chunks cleanly, and GET /metrics exposes cache hit rate, retrieval latency and cumulative cost. Ships with a Streamlit UI, FastAPI dashboard and Telegram bot.',
    metrics: [
      { value: '20 → 4', label: 'candidates reranked per query' },
      { value: '44', label: 'offline tests passing' },
      { value: '1h / 24h', label: 'answer / embedding cache' },
      { value: '0', label: 'LLM calls when confidence is low' },
    ],
    stack: [
      'Python',
      'FastAPI',
      'Qdrant',
      'Redis',
      'sentence-transformers',
      'PyMuPDF',
      'Streamlit',
      'Telegram',
      'Docker',
    ],
    repo: 'https://github.com/Illusionsp/company-brain',
    visual: 'brain',
  },
  {
    id: 'b2b-sales-agent',
    number: '02',
    title: 'B2B Sales Agent',
    kicker: 'Multi-agent cold email generator',
    categories: ['Agents'],
    summary:
      'Five cooperating agents research a company, pick the sharpest hook, write a short email, and review it until it passes.',
    problem:
      'Generic cold outreach gets ignored, and manual research does not scale past a few leads a day. The brief: personalized emails grounded in live facts, without an LLM quietly burning through API quota.',
    built: [
      'An orchestrator runs four specialist agents: Research pulls up to 16 live results across four searches via Tavily; Hook Extractor ranks three personalization angles; Writer keeps the email to four sentences; Reviewer grades it against five pass/fail criteria and sends failures back for up to three attempts.',
      'Every claim must be backed by a real search result. A SQLite ledger deduplicates leads and enforces a 10-requests-per-minute cap to protect free-tier quotas.',
      'FastAPI service with a Streamlit demo and CSV batch mode, so a client can upload a lead list and watch research → hooks → draft → review run in real time.',
    ],
    notes:
      'Runs on Groq’s free tier (Llama 3.3 70B) plus Tavily. Every response includes processing time, hooks considered, the selected hook and reviewer feedback, so cost and quality are visible per lead.',
    metrics: [
      { value: '5', label: 'cooperating agents' },
      { value: '≤ 4', label: 'sentences per email' },
      { value: '3', label: 'review-then-rewrite attempts' },
      { value: '16', label: 'live search results max' },
    ],
    stack: ['Python', 'FastAPI', 'Groq', 'Llama 3.3', 'Tavily', 'SQLite', 'Streamlit'],
    repo: 'https://github.com/Illusionsp/B2B-Sales-Agent',
    visual: 'sales',
  },
  {
    id: 'self-healing-scraper',
    number: '03',
    title: 'Self-Healing Scraper',
    kicker: 'Price intelligence that repairs itself',
    categories: ['Scraping'],
    summary:
      'A multi-site scraping pipeline that fingerprints page structure, detects layout drift, and repairs extraction before bad data gets through.',
    problem:
      'Scrapers fail silently when a site changes a class name or moves a price. You find out weeks later, when the spreadsheet is already wrong.',
    built: [
      'DOM fingerprinting: a structural hash ignores scripts and styles. When a baseline changes, the run logs DOM_DRIFT_DETECTED and moves into repair mode instead of writing garbage.',
      'Two-tier healing: free heuristics try common price, title and availability patterns first. Only if Pydantic validation still fails does a free OpenRouter model see compressed HTML and return strict JSON.',
      'SQLite stores products, price history, checkpoints, run telemetry and heal events. Async HTTPX fetching adds jitter and retries; successful heal events can be written back as selectors for the next run.',
    ],
    notes:
      'Zero paid dependencies by default. A chaos command deliberately breaks selectors to exercise detection → Tier 1 heal → validation → telemetry end to end. Ships with an HTML dashboard, run history and Telegram/console alerts.',
    metrics: [
      { value: '< 90%', label: 'completeness triggers repair' },
      { value: '2', label: 'repair tiers before giving up' },
      { value: 'Per run', label: 'telemetry, checkpoints & alerts' },
    ],
    stack: ['Python', 'HTTPX', 'Playwright', 'Pydantic', 'SQLite', 'OpenRouter', 'Tenacity'],
    repo: 'https://github.com/Illusionsp/Self-healing-multi-site-scraper-pipeline',
    visual: 'healer',
  },
  {
    id: 'tena-leadam',
    number: '04',
    title: 'Tena LeAdam',
    kicker: 'Multimodal Amharic health assistant',
    categories: ['RAG', 'Full-stack'],
    summary:
      'An Amharic-first assistant that accepts voice, text, or a photo of a medicine label, answers from Ethiopian MoH guidelines, and escalates red flags to doctors.',
    problem:
      'Patients in Ethiopia often receive medical instructions in English and face long waits before seeing a clinician. A useful assistant has to work in Amharic, accept voice and images, and know when to stop guessing.',
    built: [
      'Voice-first chat: Amharic speech is transcribed through Gemini audio, grounded in a ChromaDB index of Ethiopian Ministry of Health clinical guidelines via LlamaIndex, and answered with natural Amharic speech through edge-tts.',
      'Medicine-label vision module extracts name, dosage, expiry, manufacturer and warnings from a photo. A deterministic red-flag layer catches emergency symptoms and returns a 912 prompt without calling the LLM.',
      'Doctor escalation pushes a structured clinical summary to a Telegram group automatically on red flags or on demand. A Next.js admin dashboard aggregates reported symptoms by Addis Ababa sub-city for outbreak hotspot tracking.',
    ],
    notes:
      'Research and hackathon prototype — not a medical device or a substitute for professional care. The LLM only answers from retrieved Ministry of Health guidance, and emergency paths bypass generation entirely.',
    metrics: [
      { value: '3', label: 'input modes: voice, text, image' },
      { value: '912', label: 'emergency path bypasses the LLM' },
      { value: '2-way', label: 'automatic + on-demand doctor escalation' },
      { value: 'Sub-city', label: 'symptom hotspot dashboard' },
    ],
    stack: [
      'Next.js 14',
      'TypeScript',
      'FastAPI',
      'Gemini',
      'LlamaIndex',
      'ChromaDB',
      'edge-tts',
      'Telegram',
    ],
    repo: 'https://github.com/Illusionsp/ethio-healthbridge',
    visual: 'health',
  },
  {
    id: 'csa-iot-scraper',
    number: '05',
    title: 'CSA IoT Product Database',
    kicker: '430+ pages → one clean dataset',
    categories: ['Scraping'],
    summary:
      'A resumable Selenium pipeline that turns a public certification database into structured records, CSVs and an interactive analytics dashboard.',
    problem:
      'The CSA IoT certification database spreads thousands of products across hundreds of paginated listings. Manual collection is slow, and an interrupted scrape usually means starting over.',
    built: [
      'Selenium walks listing pages and discovers product detail links, extracting manufacturer, category, certification number and date, TLS/TRP testing, device type and image status.',
      'Progress is tracked page by page in SQLite, so an interrupted run resumes where it stopped. Randomised 1–2.5 second delays keep the request rate polite and the scraper low-maintenance.',
      'Generates a self-contained ApexCharts dashboard covering certifications per month, product types, companies and image coverage.',
    ],
    notes:
      'Deliberately simple architecture: single process, SQLite and no queue or Redis. Scaled to 430+ listing pages, 12 products each, 5,000+ product records and 72k+ detail links. Docker and a demo-data seeder are included.',
    metrics: [
      { value: '430+', label: 'listing pages covered' },
      { value: '5,000+', label: 'products structured' },
      { value: '72k+', label: 'detail links discovered' },
      { value: '1–2.5s', label: 'randomised request delay' },
    ],
    stack: ['Python', 'Selenium', 'SQLite', 'CSV', 'ApexCharts', 'Docker'],
    repo: 'https://github.com/Illusionsp/csa-iot-scraper',
    visual: 'csa',
  },
  {
    id: 'round-table',
    number: '06',
    title: 'Roundtable',
    kicker: 'A multi-LLM council that debates',
    categories: ['Agents'],
    summary:
      'A three-stage council that collects independent answers, runs anonymous peer review, then has a chairman synthesize the final response — with the whole deliberation on display.',
    problem:
      'One model’s answer carries its blind spots, and a single confident response gives no signal about where it is guessing. The goal was a more reliable answer without paying for premium models.',
    built: [
      'Stage 1 queries every council model in parallel. Responses are anonymised as A/B/C before Stage 2, so no model can favour its own answer or a famous rival’s.',
      'Peer rankings are aggregated into a consensus order. A chairman model then reads every answer and every review, and writes one final synthesis drawing on the strongest ideas.',
      'Graceful degradation keeps the council running if some models fail or time out. The React UI keeps every stage inspectable in tabs rather than hiding the deliberation.',
    ],
    notes:
      'Runs entirely on OpenRouter free-tier models — Llama 3.1 8B, Mistral 7B, Gemma 2 9B and Qwen 2.5 7B — so a full council costs $0. Per-conversation traces are stored as JSON; no database required.',
    metrics: [
      { value: '3', label: 'deliberation stages' },
      { value: '$0', label: 'model cost on free tier' },
      { value: '4', label: 'council models by default' },
      { value: '100%', label: 'reasoning visible in the UI' },
    ],
    stack: ['Python', 'FastAPI', 'OpenRouter', 'React', 'Vite', 'asyncio'],
    repo: 'https://github.com/Illusionsp/round-table',
    visual: 'council',
  },
  {
    id: 'self-correcting-rag',
    number: '07',
    title: 'Self-Correcting RAG',
    kicker: 'Retrieval that checks itself',
    categories: ['RAG'],
    summary:
      'A RAG backend that gates retrieval before generation, rewrites weak queries, and only promotes a fine-tuned reranker if it beats the current one.',
    problem:
      'Naive RAG answers confidently from weak context. Adding a bigger model does not fix missing evidence; the system has to detect bad retrieval before spending a generation call.',
    built: [
      'A pre-LLM relevance gate scores retrieval with a cross-encoder. On a fail, the query is rewritten and retrieval is retried up to a configured limit instead of answering from weak context.',
      'Every retrieval is logged in SQLite. Near-miss documents become hard negatives automatically, with no manual labelling queue.',
      'A nightly job fine-tunes a candidate reranker on fresh negatives, evaluates it against the active model on a held-out split, and only activates the candidate if it wins. Rejected candidates are logged, not deployed.',
    ],
    notes:
      'Ships with a seeded internal knowledge base and an offline stub LLM, so the full retrieve → rewrite → evaluate → nightly-job loop runs with one command and zero API keys. Qdrant, Redis and Celery are optional production backends.',
    metrics: [
      { value: '≤ 2', label: 'rewrite-and-retry rounds' },
      { value: '2', label: 'rerankers: active vs candidate' },
      { value: '1', label: 'command for the offline demo' },
      { value: '0', label: 'API keys needed to test' },
    ],
    stack: ['Python', 'FastAPI', 'Qdrant', 'SQLite', 'sentence-transformers', 'Celery', 'Streamlit', 'Docker'],
    repo: 'https://github.com/Illusionsp/self-correcting-rag',
    visual: 'loop',
  },
  {
    id: 'multimodal-rag',
    number: '08',
    title: 'Multimodal RAG for Reports',
    kicker: 'Tables, charts and scans — searchable',
    categories: ['RAG'],
    summary:
      'Turns financial reports and board decks into a cited Q&A interface, including the tables and charts that plain-text extraction usually destroys.',
    problem:
      'Quarterly reports bury the answer in merged-cell tables, chart images and scanned appendices. Text-only RAG misses those, and uncited summaries are not acceptable for financial or procurement decisions.',
    built: [
      'Parsing with Unstructured (hi-res) extracts text, tables as HTML and images. OCR fallback handles scanned pages, while BLIP captions and chart heuristics turn visuals into searchable text.',
      'Text, table and chart chunks share one embedding space, retrieved with hybrid BM25 + semantic search and reranked with a cross-encoder.',
      'The LLM is instructed to answer only from retrieved context and cite the exact page, table or chart. A sample report and offline test suite keep the demo reproducible.',
    ],
    notes:
      'Streamlit interface and Docker setup. Built entirely on free and open-source tools with free-tier generation endpoints. Strict grounding is enforced in the prompt and surfaced in citations.',
    metrics: [
      { value: '3', label: 'content types: text, tables, charts' },
      { value: '1', label: 'shared retrieval space' },
      { value: 'Page + table', label: 'citations on every answer' },
      { value: '0', label: 'paid tools required' },
    ],
    stack: ['Python', 'Streamlit', 'Unstructured', 'Tesseract', 'BLIP', 'ChromaDB', 'BM25', 'Docker'],
    repo: 'https://github.com/Illusionsp/multimodal_rag',
    visual: 'multimodal',
  },
];

export const labProjects = [
  {
    title: 'Face Authentication System',
    summary: 'A KNN-powered biometric login with a live liveness HUD, audit logging and an insights dashboard.',
    stack: 'Python · Streamlit · OpenCV · scikit-learn',
    repo: 'https://github.com/Illusionsp/face-authentication-system',
  },
  {
    title: 'MedLex Ethiopia',
    summary: 'A multilingual medicine information and pharmacy discovery platform for Ethiopian patients.',
    stack: 'JavaScript · full-stack',
    repo: 'https://github.com/Illusionsp/MedLex-Ethiopia',
  },
  {
    title: 'Tool-Calling SLM Fine-Tune',
    summary: 'QLoRA fine-tuning a 1–3B model for reliable JSON function calls, with an eval-gated publishing pipeline.',
    stack: 'Python · QLoRA · FastAPI · Hugging Face',
    repo: 'https://github.com/Illusionsp/tool-calling-slm-finetuning',
  },
  {
    title: 'Fake News Detection',
    summary: 'A TensorFlow neural network that classifies news headlines as real or fake, with dataset-bias cleaning.',
    stack: 'Python · TensorFlow · scikit-learn',
    repo: 'https://github.com/Illusionsp/Fake-News-Detection-Using-a-Neural-Network',
  },
  {
    title: 'Tank Arena',
    summary: 'A 3D browser tank game built on Three.js with shrinking fence arenas and phrase-based puzzles.',
    stack: 'JavaScript · Three.js · WebGL',
    repo: 'https://github.com/Illusionsp/tank-arena',
  },
  {
    title: 'AASTU Hall Booking System',
    summary: 'A C++ reservation system with role-based access, conflict detection and real-time schedule stats.',
    stack: 'C++ · fundamentals project',
    repo: 'https://github.com/Illusionsp/AASTU-Hall-Booking-System',
  },
];

export interface Service {
  key: 'rag' | 'agents' | 'scraping' | 'fullstack';
  number: string;
  title: string;
  summary: string;
  outcomes: string[];
  bestFor: string;
}

export const services: Service[] = [
  {
    key: 'rag',
    number: '01',
    title: 'RAG & knowledge assistants',
    summary:
      'Internal search that answers from your documents with citations, confidence checks and a cost you can actually see.',
    outcomes: ['Document ingestion & hybrid retrieval', 'Grounded answers with sources', 'Eval set + cost/latency traces'],
    bestFor: 'Teams drowning in PDFs, policies, tickets or reports',
  },
  {
    key: 'agents',
    number: '02',
    title: 'AI agents & workflow automation',
    summary:
      'Multi-step workflows that research, draft, review and route work — with guardrails and an audit trail, not just a prompt chain.',
    outcomes: ['Tool-using agents & orchestration', 'Self-review & structured outputs', 'Rate limits, dedupe and fallbacks'],
    bestFor: 'Repetitive research, outreach and back-office processes',
  },
  {
    key: 'scraping',
    number: '03',
    title: 'Scraping & data pipelines',
    summary:
      'Resilient extraction that notices when a site changes, resumes after failures and lands clean, validated data in your database.',
    outcomes: ['Dynamic sites, logins & pagination', 'Self-healing selectors & checkpoints', 'Clean exports, dashboards & alerts'],
    bestFor: 'Hard-to-reach data, price intelligence and lead enrichment',
  },
  {
    key: 'fullstack',
    number: '04',
    title: 'Full-stack AI products',
    summary:
      'The interface, API, database and deployment around the model — built as one product your customers can use on day one.',
    outcomes: ['FastAPI / Next.js product builds', 'Auth, data models & dashboards', 'Docker, docs and clean handover'],
    bestFor: 'Turning a working prototype into a product people can use',
  },
];

export const principles = [
  {
    number: '01',
    title: 'Ground it.',
    tag: 'Evidence before generation',
    body:
      'Hybrid retrieval and reranking surface the right context first. If the evidence is weak, the system says so instead of letting the model improvise.',
    proofs: [
      { value: '20 → 4', label: 'candidates reranked' },
      { value: 'No-call gate', label: 'below confidence threshold' },
    ],
  },
  {
    number: '02',
    title: 'Check it.',
    tag: 'Review loops & evals',
    body:
      'Agents grade their own work, schemas validate every record, and tests pin down the behaviour that matters. “It looked fine in the demo” is not a release criterion.',
    proofs: [
      { value: '5-point review', label: 'before an email leaves' },
      { value: '44 tests', label: 'offline on Company Brain' },
    ],
  },
  {
    number: '03',
    title: 'Watch the cost.',
    tag: 'Built for real budgets',
    body:
      'Cache what can be cached, cap request rates, trace cost per query and use the cheapest path that still meets the quality bar. Free tiers are a design constraint, not an accident.',
    proofs: [
      { value: '1h / 24h', label: 'answer / embedding cache' },
      { value: '10 req/min', label: 'quota-protecting cap' },
    ],
  },
  {
    number: '04',
    title: 'Keep it running.',
    tag: 'Self-healing & observable',
    body:
      'Pipelines fingerprint their inputs, checkpoint their progress and report what happened. When a site changes or a model fails, the system degrades gracefully and tells you.',
    proofs: [
      { value: '2-tier repair', label: 'heuristics, then LLM fallback' },
      { value: 'Per-stage traces', label: 'latency, cache, tokens, cost' },
    ],
  },
];

export const processSteps = [
  {
    number: '01',
    title: 'Scope',
    body: 'A short call, then a written scope: the user, the data, the failure modes and what “done” looks like.',
  },
  {
    number: '02',
    title: 'Build in slices',
    body: 'A working vertical slice early, then weekly demos and async notes. No black box and no surprise reveal.',
  },
  {
    number: '03',
    title: 'Prove it',
    body: 'An eval set, offline tests and real traces on your data — so quality and cost are numbers, not opinions.',
  },
  {
    number: '04',
    title: 'Hand it over',
    body: 'Repo, docs, Docker setup and a walkthrough. You own the system; I stay available if you want me to keep improving it.',
  },
];

export const storyActs = [
  {
    act: '01',
    kicker: 'First, real businesses',
    title: 'I learned to ship where downtime has a cost.',
    body:
      'Before AI, I built full-stack systems for cafés and restaurants across Ethiopia: management dashboards, digital menus, and an attendance system with KPI tracking and overtime for Konditeri Café. Those clients did not care about clever code. They cared that the screen worked during a busy shift and the numbers matched at closing time.',
    body2:
      'That is still how I judge software: does it hold up when a real person depends on it?',
    visual: 'shift' as const,
    link: { label: 'See the full-stack work', href: '#services' },
  },
  {
    act: '02',
    kicker: 'Then, retrieval and agents',
    title: 'I went deep on systems that reason in stages.',
    body:
      'I moved into AI and started building in public: a five-agent sales researcher, a council of models that peer-review each other, and a RAG pipeline that refuses to answer from weak evidence. Each project taught me the same lesson — the model is only one component.',
    body2:
      'The real work is around it: parsing, retrieval, guardrails, evaluation, cost and observability.',
    visual: 'flow' as const,
    link: { label: 'Read the case studies', href: '#work' },
  },
  {
    act: '03',
    kicker: 'Now, evidence-first AI',
    title: 'I build AI that shows its work.',
    body:
      'Today I pair Software Engineering studies at Addis Ababa Science and Technology University with independent AI engineering. I am a graduate of INSA’s Cyber Talent Summer Camp, and I learn by shipping in the open — 28 public repositories so far.',
    body2:
      'For clients, that means a partner who is comfortable with the whole stack: the data pipeline, the retrieval layer, the API, the interface and the handover.',
    visual: 'handover' as const,
    link: { label: 'See how I work', href: '#approach' },
  },
];

export const experience = [
  {
    role: 'AI & LLM Engineer',
    org: 'Independent · Open source',
    meta: 'Addis Ababa · Remote',
    period: 'Present',
    body:
      'I design and ship AI systems in Python and FastAPI: hybrid RAG, multi-agent workflows and self-healing data pipelines. Every project is published on GitHub with setup docs, tests where it counts and a free-tier path so the work is easy to inspect and run.',
    highlights: [
      '8 flagship AI builds: RAG, agents, scraping and full-stack',
      'Cost-first engineering with free-tier models, caching and rate limits',
      'Security and safety built in: confidence gates, deterministic emergency paths and grounded citations',
    ],
  },
  {
    role: 'Full-Stack Developer',
    org: 'Cafés & restaurant clients',
    meta: 'Ethiopia',
    period: 'Client work',
    body:
      'I built full-stack management systems, digital menus and an attendance platform for cafés and restaurants — owning the interface, backend and database from first conversation to daily use.',
    highlights: [
      'Attendance system with KPI tracking and overtime for Konditeri Café',
      'Digital menu and management systems for café and restaurant clients',
      'Hands-on ownership across UI, API and database',
    ],
  },
];

export const education = [
  {
    title: 'BSc Software Engineering',
    org: 'Addis Ababa Science and Technology University',
    meta: 'Addis Ababa · In progress',
    note: 'Studying while building and publishing AI and LLM systems on GitHub.',
  },
  {
    title: 'Cyber Talent Summer Camp',
    org: 'INSA · 5th Round',
    meta: 'Graduate',
    note: 'Selected for the Information Network Security Administration’s cyber talent programme.',
  },
];

export interface SkillGroup {
  key: string;
  title: string;
  size: 'wide' | 'normal' | 'third';
  tags: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    key: 'ai',
    title: 'AI & LLM systems',
    size: 'wide',
    tags: [
      'RAG pipelines',
      'AI agents',
      'LLM integration',
      'Reranking',
      'Hybrid search',
      'LangChain',
      'LlamaIndex',
      'LangGraph',
      'CrewAI',
      'OpenAI',
      'Anthropic',
      'Llama',
      'QLoRA',
      'AI safety & guardrails',
    ],
  },
  {
    key: 'retrieval',
    title: 'Retrieval & data',
    size: 'normal',
    tags: ['Qdrant', 'ChromaDB', 'BM25', 'Redis', 'SQLite', 'PostgreSQL', 'Supabase', 'Firebase', 'Pinecone', 'Milvus'],
  },
  {
    key: 'scraping',
    title: 'Scraping & automation',
    size: 'normal',
    tags: ['Playwright', 'Selenium', 'Scrapy', 'BeautifulSoup', 'HTTPX', 'n8n', 'Telegram bots', 'OCR / Tesseract'],
  },
  {
    key: 'backend',
    title: 'Backend & APIs',
    size: 'third',
    tags: ['Python', 'FastAPI', 'Django', 'Flask', 'Pydantic', 'REST APIs', 'Streamlit'],
  },
  {
    key: 'frontend',
    title: 'Frontend',
    size: 'third',
    tags: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'Vite'],
  },
  {
    key: 'ml',
    title: 'ML, infra & tools',
    size: 'wide',
    tags: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Pandas', 'NumPy', 'SciPy', 'Matplotlib', 'Docker', 'Linux', 'Git / GitHub'],
  },
];
