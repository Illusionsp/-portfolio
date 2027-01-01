# Aschalew Getahun — AI Engineer Portfolio

**Live:** https://aschalew-portfolio-mu.vercel.app

A portfolio for **Aschalew Getahun**, an AI engineer building evidence-first RAG assistants,
multi-agent workflows and self-healing data pipelines. Built with Vite, React 19 and TypeScript.

The design is a **monochrome editorial** theme: warm off-white grid background, a floating centered
nav pill, white framed windows and hairline-bordered cards, large two-tone Outfit display headings with
Plus Jakarta Sans body text, mono technical labels and a restrained olive-gold accent. The story band
uses the portrait card as its sticky left rail.

## What’s inside

- **Hero** — positioning, availability, CV download, two rotated evidence notes and a dark
  EvidenceGate window paired with a “Company Brain” featured-file preview.
- **EvidenceGate** — a live retrieval trace (retrieve → gate → cited answer) that runs on-device and
  refuses out-of-scope questions instead of guessing.
- **Recent Developments** — eight case files with category filters, a sticky live preview stage on desktop,
  diagrams, metrics, stacks and full case-study modals.
- **Process & principles** — four process cards (icon, numbered badge, step box), a 2×2 check-style
  principles grid and an approach strip.
- **Story** — a sticky profile band (portrait card, credential rows, socials, “Connect with me”) beside a
  “01 About” facts grid and three numbered story chapters.
- **Services** — one large white panel with a 2-column service grid, badges and CTAs.
- **Experience & toolkit** — roles, education, a “currently” card and a grouped skill matrix.
- **Contact** — a bordered panel with copy-to-clipboard email, direct links, availability and a `mailto:`
  enquiry form.
- **“Ask my work”** — an on-device retrieval demo (bottom-center pill) that searches 24 curated notes
  with BM25-style keyword scoring, shows matched sources and refuses out-of-scope questions. No backend,
  API key or LLM call is involved.

## Tech

Vite · React 19 · TypeScript · lucide-react · plain CSS with design tokens (no UI framework).
Fonts: Outfit, Plus Jakarta Sans, JetBrains Mono, self-hosted via Fontsource.

## Quick start

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # type-check, then build to dist/
npm run preview  # serve the production build
npm run lint     # TypeScript check only (tsc --noEmit)
```

Requires Node.js 20+.

## Editing content

| What | Where |
| --- | --- |
| Profile, links, stats, case studies, services, story, experience, skills | `src/data/portfolio.ts` |
| Notes and suggested questions for “Ask my work” | `src/data/knowledge.ts` |
| Retrieval scoring, synonyms and fallback rules | `src/lib/ask.ts` |
| Page sections | `src/components/` |
| Design tokens and styles | `src/styles/` (imported in `src/styles.css`) |
| CV, portrait, avatars, OG image | `public/` |

`labProjects` in `portfolio.ts` is kept for later but is not currently rendered on the page.

### “Ask my work” behaviour

Queries are tokenized, stop words dropped, terms lightly normalised, then every note is scored with BM25
plus a small synonym expansion and a title-match boost. If the question introduces a word the notes and
synonyms never mention, or the top score falls below the relevance threshold, the widget returns a
fallback answer with no sources. Answers are pre-written per note — the demo is deterministic and
retrieval-only by design.

## Deployment

The site is a static SPA, deployed manually to Vercel from the repository root:

```bash
npx --yes vercel@latest deploy --prod --yes
```

Build command `npm run build`, output directory `dist`, Node 20+. Any static host (Netlify, Cloudflare
Pages) works the same way. GitHub auto-deploy is not wired up, so push to `main` first, then run the
deploy command.
