export interface KnowledgeEntry {
  id: string;
  title: string;
  tags: string[];
  text: string;
  answer: string;
}

export const suggestedQuestions = [
  'Can he build a RAG system?',
  'What scraping experience does he have?',
  'Tell me about Company Brain',
  'Is he available for freelance work?',
  'What is his tech stack?',
];

export const knowledgeBase: KnowledgeEntry[] = [
  {
    id: 'availability',
    title: 'Availability, freelance and contract work',
    tags: ['available', 'availability', 'freelance', 'hire', 'contract', 'upwork', 'toptal', 'djinni', 'remote', 'work', 'job', 'open'],
    text:
      'Aschalew is available for freelance and contract engagements, from focused RAG, agent or scraping pilots to end-to-end AI product builds. He works remotely from Addis Ababa, Ethiopia (GMT+3) and usually overlaps with European hours and US mornings. He is open to short projects, longer builds and ongoing fractional support.',
    answer:
      'Yes — Aschalew is available for freelance and contract work. That ranges from a focused RAG, agent or scraping pilot to an end-to-end AI product build, plus ongoing support after handover. He works remotely from Addis Ababa (GMT+3), with good overlap for Europe and US mornings. Email aschalewgetahun238@gmail.com with your data source, users and the outcome you need.',
  },
  {
    id: 'engagements',
    title: 'Pricing and how engagements work',
    tags: ['engagement', 'process', 'pricing', 'price', 'rate', 'charge', 'fee', 'quote', 'budget', 'start', 'timeline', 'scope', 'work', 'hire', 'client'],
    text:
      'Engagements usually start with a short scoping conversation and a written scope covering the user, data, failure modes and definition of done. Delivery runs in vertical slices with weekly demos and async updates. Pricing depends on scope and is agreed after the scoping conversation; there is no public rate card. Typical shapes are a fixed-scope pilot, a production build or ongoing improvement.',
    answer:
      'It starts with a short scoping conversation and a written scope: the user, the data, the failure modes and what “done” looks like. Work ships in vertical slices with demos and async notes, then tests, evals and a clean handover. Pricing depends on scope, so there is no public rate card — send a short brief to aschalewgetahun238@gmail.com and you will get an honest estimate, or a clear no if it is not a fit.',
  },
  {
    id: 'contact',
    title: 'Contact details and email',
    tags: ['contact', 'email', 'reach', 'phone', 'whatsapp', 'linkedin', 'github', 'x', 'twitter', 'call', 'message', 'hire', 'based', 'location'],
    text:
      'Email: aschalewgetahun238@gmail.com. Phone: +251 962 889 059. GitHub: github.com/Illusionsp. LinkedIn: linkedin.com/in/aschalew-getahun-435b7032a. X: @AschalewGe813. Based in Addis Ababa, Ethiopia.',
    answer:
      'The fastest way to reach Aschalew is email: aschalewgetahun238@gmail.com. You can also call or WhatsApp +251 962 889 059. On GitHub he is @Illusionsp, on LinkedIn it is linkedin.com/in/aschalew-getahun-435b7032a, and on X he is @AschalewGe813. He is based in Addis Ababa, Ethiopia (GMT+3).',
  },
  {
    id: 'overview',
    title: 'Who is Aschalew Getahun?',
    tags: ['aschalew', 'getahun', 'who', 'about', 'bio', 'background', 'introduction', 'engineer', 'profile', 'overview'],
    text:
      'Aschalew Getahun is an AI engineer in Addis Ababa, Ethiopia. He builds evidence-first RAG knowledge assistants, multi-agent workflows, self-healing web scrapers and full-stack AI applications. He is a Software Engineering student at Addis Ababa Science and Technology University and a graduate of INSA’s Cyber Talent Summer Camp, fifth round. He has published 28 public repositories on GitHub.',
    answer:
      'Aschalew Getahun is an AI engineer based in Addis Ababa, Ethiopia. He builds evidence-first RAG assistants, multi-agent workflows, self-healing scrapers and full-stack AI products. He is studying Software Engineering at Addis Ababa Science and Technology University, is a graduate of INSA’s Cyber Talent Summer Camp (5th round), and builds in public — 28 repositories on GitHub.',
  },
  {
    id: 'education',
    title: 'Education',
    tags: ['education', 'study', 'studying', 'university', 'aastu', 'degree', 'insa', 'camp', 'cyber', 'student', 'school'],
    text:
      'Aschalew is studying Software Engineering at Addis Ababa Science and Technology University. He is a graduate of the INSA Cyber Talent Summer Camp, 5th Round. He learns by building and publishing AI and LLM projects on GitHub while studying.',
    answer:
      'Aschalew is in progress on a BSc in Software Engineering at Addis Ababa Science and Technology University. He is also a graduate of the INSA Cyber Talent Summer Camp (5th Round) and builds and publishes AI systems on GitHub alongside his studies.',
  },
  {
    id: 'experience',
    title: 'Work experience',
    tags: ['experience', 'background', 'career', 'worked', 'job', 'client', 'cafe', 'restaurant', 'konditeri', 'attendance', 'full-stack', 'history'],
    text:
      'Aschalew works independently as an AI and LLM engineer, publishing open-source systems. Earlier, he worked as a full-stack developer for cafés and restaurants in Ethiopia, building management systems, digital menus and an attendance system with KPI tracking and overtime for Konditeri Café. He has built for real businesses as well as open-source AI projects.',
    answer:
      'Aschalew’s work has two chapters. He started as a full-stack developer for cafés and restaurants in Ethiopia — management systems, digital menus and an attendance platform with KPI and overtime tracking for Konditeri Café. Today he works independently as an AI and LLM engineer, building RAG systems, agents and data pipelines in the open on GitHub.',
  },
  {
    id: 'cafe-work',
    title: 'Café and restaurant systems',
    tags: ['cafe', 'restaurant', 'konditeri', 'attendance', 'menu', 'management', 'full-stack', 'client', 'kpi', 'overtime'],
    text:
      'For café and restaurant clients, Aschalew built full-stack management systems covering the web interface, backend and database, plus digital menus. For Konditeri Café he built an attendance system with KPI tracking and overtime management.',
    answer:
      'For cafés and restaurants, Aschalew built full-stack management systems — web interface, backend and database — plus digital menus. For Konditeri Café he built an attendance system with KPI tracking and overtime management. It is the same end-to-end ownership he brings to AI products today.',
  },
  {
    id: 'stack',
    title: 'Tech stack and tools',
    tags: ['stack', 'tech', 'technology', 'technologies', 'tools', 'language', 'languages', 'python', 'fastapi', 'framework', 'use', 'skills'],
    text:
      'Languages: Python, JavaScript, TypeScript. AI and LLM: RAG pipelines, AI agents, LLM integration, reranking, LangChain, LlamaIndex, LangGraph, CrewAI, OpenAI, Anthropic, Llama, QLoRA, AI safety and guardrails. Backend: FastAPI, Django, Flask, Pydantic, Streamlit. Data: Qdrant, ChromaDB, Redis, SQLite, PostgreSQL, Supabase, Firebase, Pinecone, Milvus. Scraping: Playwright, Selenium, Scrapy, BeautifulSoup, HTTPX, n8n. Frontend: React, Next.js, Tailwind CSS. ML and infra: PyTorch, TensorFlow, scikit-learn, Pandas, NumPy, Docker, Linux, Git and GitHub.',
    answer:
      'Aschalew’s core stack is Python and FastAPI for AI services, React and Next.js on the frontend, and Qdrant, ChromaDB, Redis, SQLite and PostgreSQL for data. For LLM work he uses RAG, reranking, agents and frameworks such as LangChain, LlamaIndex, LangGraph and CrewAI. For data collection he uses Playwright, Selenium, Scrapy, BeautifulSoup and HTTPX. Everything ships with Docker and Linux.',
  },
  {
    id: 'rag-approach',
    title: 'How Aschalew builds RAG systems',
    tags: ['rag', 'retrieval', 'augmented', 'generation', 'knowledge', 'assistant', 'citation', 'citations', 'grounded', 'hybrid', 'rerank', 'reranking', 'chatbot', 'documents', 'pdf'],
    text:
      'For RAG, Aschalew uses markdown-aware ingestion and header-aware chunking, hybrid retrieval combining dense vector search with BM25 keyword scoring, cross-encoder reranking, and strict grounding. A confidence gate checks the top rerank score before calling an LLM; if confidence is low, the system returns a grounded “I don’t know.” Caching, citations, offline tests and per-stage tracing are part of the build.',
    answer:
      'His RAG pattern is: parse documents with structure intact, chunk by heading, then retrieve with hybrid dense + BM25 search and rerank with a cross-encoder. A confidence gate sits before the LLM — if the top score is too low, no generation call happens and the system says it does not know. Answers carry citations, and the pipeline keeps caches, offline tests and per-stage traces. You can see it in Company Brain, Self-Correcting RAG and Multimodal RAG.',
  },
  {
    id: 'agent-approach',
    title: 'How Aschalew builds AI agents',
    tags: ['agent', 'agents', 'multi-agent', 'workflow', 'automation', 'orchestration', 'autonomous', 'crewai', 'langgraph', 'review'],
    text:
      'Aschalew builds multi-agent workflows with an orchestrator and specialist agents: research, extraction, writing, review and synthesis. Agents get structured outputs, review loops, rate limits, deduplication and graceful failure. B2B Sales Agent uses five cooperating agents; Roundtable runs a three-stage multi-model council with anonymous peer review.',
    answer:
      'He builds agents as small, cooperating specialists around an orchestrator — research, extraction, writing, review and synthesis. The important parts are the guardrails around them: structured outputs, review-and-rewrite loops, rate limits, deduplication, real citations and graceful failure. B2B Sales Agent (5 cooperating agents) and Roundtable (a 3-stage model council) are the clearest examples.',
  },
  {
    id: 'scraping-approach',
    title: 'Scraping and data pipeline experience',
    tags: ['scraping', 'scrape', 'scraper', 'scrapers', 'crawl', 'extract', 'extraction', 'data', 'playwright', 'selenium', 'scrapy', 'httpx', 'dynamic', 'website'],
    text:
      'Aschalew has built a self-healing multi-site scraper that fingerprints DOM structure, detects layout drift and repairs extraction in two tiers: free heuristics first, then an LLM returning validated JSON. He has also built a resumable Selenium pipeline covering 430+ listing pages and 5,000+ products, and works with Playwright, Scrapy, BeautifulSoup and HTTPX.',
    answer:
      'Scraping is one of his strongest areas. For change-prone sites he built a self-healing pipeline: DOM fingerprinting detects drift, Pydantic validates records and a two-tier repair path tries heuristics before a free LLM fallback. For large static jobs he built a resumable Selenium pipeline over 430+ pages and 5,000+ products. He works with Playwright, Selenium, Scrapy, BeautifulSoup and HTTPX.',
  },
  {
    id: 'evals',
    title: 'Testing and evaluation',
    tags: ['test', 'tests', 'testing', 'eval', 'evals', 'evaluation', 'quality', 'reliable', 'reliability', 'benchmark', 'pytest', 'offline'],
    text:
      'Aschalew treats evaluation as part of the product. Company Brain has 44 offline tests and a golden-dataset benchmark measuring Recall@20, Precision@4, MRR and p95 latency. Self-Correcting RAG only promotes a reranker if it beats the active model on a held-out split. Quality gates include Pydantic validation and agent self-review.',
    answer:
      'Quality is measured, not asserted. Company Brain ships with 44 offline tests plus a golden-dataset benchmark for Recall@20, Precision@4, MRR and p95 latency. Self-Correcting RAG only promotes a new reranker if it beats the active model on held-out data. Agents self-review against explicit criteria, and every scraped record passes Pydantic validation before storage.',
  },
  {
    id: 'cost',
    title: 'Cost and performance engineering',
    tags: ['cost', 'cheap', 'free', 'latency', 'fast', 'performance', 'cache', 'caching', 'quota', 'limit'],
    text:
      'Aschalew designs for low cost and low latency: free-tier models where they meet the quality bar, two-layer Redis caching for answers and embeddings, confidence gates that skip LLM calls, per-query token and USD tracing, request rate limits and deduplication. Company Brain caches answers for one hour and embeddings for 24 hours; B2B Sales Agent caps requests at 10 per minute; Roundtable runs on free OpenRouter models.',
    answer:
      'Cost is treated as an engineering constraint. He uses free-tier models where they meet the bar, caches answers and embeddings, skips LLM calls when retrieval confidence is low, deduplicates work and caps request rates. Every query in Company Brain carries a trace with latency, cache status, tokens and estimated USD cost; Roundtable’s full council runs at $0 on free OpenRouter models.',
  },
  {
    id: 'safety',
    title: 'Safety, security and guardrails',
    tags: ['safety', 'security', 'guardrail', 'guardrails', 'safe', 'privacy', 'hallucination', 'hallucinate', 'trust', 'secure', 'confidence'],
    text:
      'Aschalew builds safety into AI systems: grounded citations, confidence thresholds that prevent weak-context generation, deterministic emergency routing in health use cases, and no-call guardrails. Tena LeAdam bypasses the LLM entirely for red-flag symptoms and returns a 912 prompt. Company Brain refuses to answer when rerank confidence is too low.',
    answer:
      'Safety shows up as concrete system behaviour: answer only from retrieved evidence, show sources, refuse when confidence is low, and use deterministic paths for high-stakes cases. In Tena LeAdam, red-flag symptoms bypass the LLM completely and return a 912 emergency prompt; in Company Brain, weak retrieval produces a grounded “I don’t know” with no LLM call.',
  },
  {
    id: 'company-brain',
    title: 'Company Brain — internal RAG knowledge base',
    tags: ['company', 'brain', 'company-brain', 'knowledge', 'base', 'internal', 'qdrant', 'redis', 'bm25', 'rag', 'cited', 'citations', '44', 'tests'],
    text:
      'Company Brain is an internal RAG knowledge base. PDFs and documents are uploaded through a web dashboard; team members ask questions in the browser or Telegram. Ingestion is markdown-aware with heading-based chunking. Retrieval combines Qdrant dense search with BM25, then a cross-encoder reranks 20 candidates down to 4. A confidence gate skips the LLM when evidence is weak. Redis caches answers for 1 hour and embeddings for 24 hours. SHA-256 deduplicates uploads. 44 offline tests pass.',
    answer:
      'Company Brain is his flagship RAG system: upload PDFs via a dashboard, ask in the browser or Telegram, and get answers grounded in the documents with citations. It parses with PyMuPDF4LLM, chunks by heading, retrieves with Qdrant + BM25, and reranks 20 candidates down to 4. If the top cross-encoder score is too low, no LLM is called. Redis caches answers for 1h and embeddings for 24h, while every query is traced for cost and latency. It has 44 passing offline tests.',
  },
  {
    id: 'b2b-sales-agent',
    title: 'B2B Sales Agent — multi-agent cold email generator',
    tags: ['b2b', 'sales', 'agent', 'email', 'cold', 'outreach', 'lead', 'leads', 'multi-agent', 'groq', 'tavily', 'research', 'review'],
    text:
      'B2B Sales Agent is a multi-agent cold email generator with 5 cooperating agents: Research, Hook Extractor, Writer, Reviewer and Orchestrator. Research pulls live data via Tavily; the writer keeps emails to 4 sentences or fewer; the reviewer grades against 5 pass/fail criteria and allows up to 3 attempts. It deduplicates leads and caps requests at 10 per minute. Built with FastAPI, Groq Llama 3.3 70B, Tavily, SQLite and Streamlit, with CSV batch mode.',
    answer:
      'B2B Sales Agent turns a company name and URL into a personalized cold email. Four specialist agents plus an orchestrator research the company with live search, extract three hook angles, write a ≤4-sentence email, and review it against five pass/fail criteria — rewriting up to three times. It enforces real citations, deduplication and a 10 requests/minute cap, and includes a Streamlit demo plus CSV batch mode for lead lists.',
  },
  {
    id: 'self-healing',
    title: 'Self-Healing Scraper & price intelligence pipeline',
    tags: ['self-healing', 'healing', 'scraper', 'scraping', 'price', 'prices', 'drift', 'dom', 'fingerprint', 'repair', 'pydantic', 'sqlite', 'http'],
    text:
      'The Self-Healing Scraper is a multi-site scraping and price intelligence pipeline. It fingerprints DOM structure with a hash, detects drift, and if completeness drops below 90% or validation fails, runs Tier 1 heuristics then Tier 2 LLM extraction via OpenRouter. Pydantic validates records. SQLite stores products, price history, checkpoints and heal events. Async HTTPX with retries and jitter. Includes an HTML dashboard and Telegram/console alerts.',
    answer:
      'The Self-Healing Scraper is built for sites that change. It hashes the page structure, detects drift, and when extraction completeness drops below 90% it tries cheap heuristics first, then a free OpenRouter model returning strict JSON. Pydantic rejects bad records, SQLite keeps price history and checkpoints, and async HTTPX handles retries and jitter. It ships with a dashboard, alerts and a chaos command that deliberately breaks selectors to prove the repair loop.',
  },
  {
    id: 'tena-leadam',
    title: 'Tena LeAdam — multimodal Amharic health assistant',
    tags: ['tena', 'leadam', 'health', 'healthcare', 'medical', 'amharic', 'ethiopia', 'ethio-healthbridge', 'healthbridge', 'voice', 'multimodal', 'doctor', 'triage', 'gemini', 'chromadb'],
    text:
      'Tena LeAdam (Ethio-HealthBridge) is an Amharic-first multimodal health assistant. It accepts Amharic voice, text and medicine-label images and replies with natural Amharic speech. Answers are grounded in Ethiopian Ministry of Health guidelines stored in ChromaDB via LlamaIndex and Gemini. A red-flag triage layer detects emergencies and returns a 912 prompt without calling the LLM. Conversations can be escalated automatically or on demand to a Telegram group of doctors. An admin dashboard aggregates symptoms by Addis Ababa sub-city. It is a research and hackathon prototype, not a medical device.',
    answer:
      'Tena LeAdam is an Amharic-first health assistant: patients can speak, type or photograph a medicine label, and receive an Amharic voice answer grounded in Ethiopian Ministry of Health guidelines via RAG. Red-flag symptoms bypass the LLM and return an immediate 912 prompt; doctors can be looped in through Telegram automatically or on demand, and a sub-city dashboard tracks symptom hotspots. It is an impressive full-stack prototype — Next.js, FastAPI, Gemini, LlamaIndex, ChromaDB — and explicitly not a substitute for professional care.',
  },
  {
    id: 'csa-scraper',
    title: 'CSA IoT Product Database Scraper',
    tags: ['csa', 'iot', 'scraper', 'database', 'selenium', '430', '5000', 'products', 'sqlite', 'dashboard', 'apexcharts', 'certification'],
    text:
      'The CSA IoT scraper uses Selenium to walk 430+ listing pages with 12 products each, discovering 5,000+ products and 72k+ detail links. It extracts manufacturer, category, certification number and date, TLS/TRP testing and image status into SQLite and CSV. It resumes from the last completed page and waits a random 1–2.5 seconds between requests. An ApexCharts dashboard shows certifications per month, product types, companies and image coverage.',
    answer:
      'The CSA IoT scraper is a resumable Selenium pipeline covering 430+ listing pages — 5,000+ products and 72k+ detail links. It extracts certification, manufacturer, category, testing and image fields into SQLite and CSV, resumes from the last completed page after interruptions, and uses randomised 1–2.5s delays. It finishes with a self-contained ApexCharts dashboard for certifications, product types and coverage.',
  },
  {
    id: 'roundtable',
    title: 'Roundtable — multi-LLM council',
    tags: ['roundtable', 'round-table', 'council', 'multi-llm', 'models', 'peer', 'review', 'chairman', 'debate', 'openrouter', 'free'],
    text:
      'Roundtable runs a multi-LLM council in 3 stages: independent answers from several models, anonymous peer review, then a chairman synthesizes the final answer. Responses are anonymized as A/B/C for review. It runs on free OpenRouter models — Llama 3.1 8B, Mistral 7B, Gemma 2 9B and Qwen 2.5 7B — at $0 per run. A React + Vite UI exposes every stage, and failed models degrade gracefully.',
    answer:
      'Roundtable is a 3-stage council: every model answers independently, responses are anonymised for peer ranking, then a chairman model synthesizes the final answer. The React UI keeps all three stages inspectable. It runs on free OpenRouter models, so a full council costs $0, and it keeps going if one model times out.',
  },
  {
    id: 'self-correcting',
    title: 'Self-Correcting RAG',
    tags: ['self-correcting', 'correcting', 'rag', 'rewrite', 'query', 'gate', 'reranker', 'hard', 'negatives', 'fine-tune', 'nightly', 'eval'],
    text:
      'Self-Correcting RAG checks retrieval quality with a cross-encoder before allowing generation. If the relevance gate fails, it rewrites the query and retries up to 2 times. Every retrieval is logged in SQLite; near-miss documents become hard negatives. A nightly job fine-tunes a candidate reranker on fresh negatives and activates it only if it beats the active model on held-out data. Includes a seeded knowledge base, offline stub LLM and explainability dashboard.',
    answer:
      'Self-Correcting RAG adds a pre-LLM relevance gate. If retrieval scores below threshold, the query is rewritten and retried up to twice. It logs every attempt, mines near-miss documents as hard negatives, and runs a nightly job that fine-tunes a candidate reranker — promoting it only if it beats the current model on held-out data. The demo runs offline with one command and no API keys.',
  },
  {
    id: 'multimodal-rag',
    title: 'Multimodal RAG for PDF reports',
    tags: ['multimodal', 'rag', 'pdf', 'report', 'reports', 'financial', 'table', 'tables', 'chart', 'charts', 'ocr', 'blip', 'unstructured', 'scanned', 'citations'],
    text:
      'Multimodal RAG turns dense PDF reports into a cited chat interface. It extracts text, tables as HTML and chart images with Unstructured, uses OCR fallback for scans and BLIP captions plus chart heuristics for visuals. Text, table and chart chunks share one embedding space, retrieved with BM25 + semantic search and reranked with a cross-encoder. Answers cite the exact page, table or chart. Built with Streamlit, ChromaDB, Tesseract and Docker.',
    answer:
      'Multimodal RAG is for reports where the answer hides in a table, chart or scanned appendix. It extracts text, HTML tables and images with Unstructured, OCRs scans, captions charts with BLIP, then indexes all three content types in one embedding space. Hybrid BM25 + semantic retrieval and a cross-encoder reranker feed an LLM that must cite the exact page, table or chart.',
  },
  {
    id: 'other-projects',
    title: 'Other projects and experiments',
    tags: ['face', 'authentication', 'biometric', 'medlex', 'medicine', 'pharmacy', 'fake', 'news', 'tank', 'arena', 'game', 'three.js', 'slm', 'qlora', 'fine-tuning', 'function', 'calling', 'lab', 'other', 'projects'],
    text:
      'Other public projects include FaceAuth (KNN biometric login with liveness HUD, audit logs and analytics), MedLex Ethiopia (multilingual medicine information and pharmacy discovery), a QLoRA tool-calling SLM fine-tune, Fake News Detection with TensorFlow, Tank Arena with Three.js, Event Ticketing in C++17 with X11, and the AASTU Hall Booking System in C++.',
    answer:
      'Beyond the eight case studies, his GitHub lab includes FaceAuth (KNN biometric login with liveness and analytics), MedLex Ethiopia (medicine information and pharmacy discovery), a QLoRA fine-tune for reliable tool-calling, a TensorFlow fake-news classifier, a Three.js tank game and C++ systems projects. All 28 public repositories are at github.com/Illusionsp.',
  },
  {
    id: 'client-fit',
    title: 'What kind of client problems fit best',
    tags: ['client', 'fit', 'problem', 'help', 'need', 'build', 'project', 'idea', 'documents', 'leads', 'website', 'scrape'],
    text:
      'Aschalew fits best on problems where the data is messy and reliability matters: internal document search, lead research and outreach automation, extracting data from hard-to-scrape websites, or turning an AI prototype into a tested product. Send a short description of the data source, who will use it and what a good outcome looks like.',
    answer:
      'He fits best where the data is messy and reliability matters: internal document search, research-and-outreach automation, hard-to-scrape product or pricing data, or turning an AI prototype into a tested, handover-ready product. A useful first email describes the data source, who will use the result and what a good outcome looks like.',
  },
];

export const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'been', 'being', 'but', 'by', 'can', 'could', 'did', 'do', 'does', 'doing', 'for', 'from', 'had', 'has', 'have', 'having', 'he', 'her', 'here', 'hers', 'him', 'his', 'how', 'i', 'if', 'in', 'into', 'is', 'it', 'its', 'just', 'me', 'more', 'most', 'my', 'no', 'not', 'of', 'on', 'once', 'only', 'or', 'other', 'our', 'out', 'over', 'own', 'please', 'same', 'she', 'should', 'so', 'some', 'such', 'tell', 'than', 'that', 'the', 'their', 'theirs', 'them', 'then', 'there', 'these', 'they', 'this', 'those', 'through', 'to', 'too', 'under', 'until', 'up', 'very', 'was', 'we', 'were', 'what', 'when', 'where', 'which', 'while', 'who', 'whom', 'why', 'will', 'with', 'would', 'you', 'your', 'yours', 'about', 'against', 'between', 'during', 'before', 'after', 'above', 'below', 'again', 'further', 'any', 'all', 'both', 'each', 'few', 'many', 'much', 'know', 'show', 'explain', 'describe', 'give', 'list', 'looking', 'look', 'want', 'interested', 'interest', 'something', 'anything', 'thing', 'things', 'stuff', 'example', 'examples', 'kind', 'good', 'hi', 'hello', 'hey', 'thanks', 'thank', 'ok', 'okay',
]);
