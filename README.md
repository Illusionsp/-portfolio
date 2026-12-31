# Aschalew Getahun — AI Engineer Portfolio

A freelance-focused portfolio for **Aschalew Getahun**, built with Vite, React 19 and TypeScript.
Design language: warm grid paper, deep teal, lamp/circuit motifs, and an evidence-first tone aimed at
clients on Djinni, Upwork and Toptal.

## What is inside

- **Hero & proof bar** — positioning, availability, key numbers and CV download.
- **Selected work** — eight case studies with filterable cards, live mini-visuals and full case-study modals.
- **Services, approach & process** — RAG, AI agents, scraping/data pipelines and full-stack AI builds.
- **Story, experience & skills** — the café/restaurant full-stack chapter through to evidence-first AI.
- **Contact** — copy-to-clipboard email, direct links, availability card and a `mailto:` enquiry form.
- **“Ask my work”** — an on-device retrieval demo that searches 24 curated notes in the browser using
  BM25-style keyword scoring. It shows the matched sources and refuses out-of-scope questions instead of
  guessing. No backend, API key or LLM call is involved.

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
| Profile links, stats, case studies, services, story, experience, skills | `src/data/portfolio.ts` |
| Notes and suggested questions for the “Ask my work” demo | `src/data/knowledge.ts` |
| Retrieval scoring, synonyms and fallback rules | `src/lib/ask.ts` |
| Page sections | `src/components/` |
| Styles (design tokens, sections, visuals, widget, responsive) | `src/styles/` |
| CV, portrait, avatars, OG image, robots.txt | `public/` |

### “Ask my work” behaviour

- Text is lowercased, stop words are dropped, then tokens are lightly normalised and scored with BM25
  plus a small synonym expansion.
- A question containing a word that appears in neither the notes nor the synonym list (for example
  “Rust” or “football”) gets a fallback answer with no sources.
- Titles are boosted so project questions (“What is Multimodal RAG?”) return the matching project note.
- To add a note, append an entry to `knowledgeBase` in `src/data/knowledge.ts` and, if it introduces new
  vocabulary, add relevant synonyms in `SYNONYM_GROUPS` in `src/lib/ask.ts`.

## Assets

- `public/Aschalew_Getahun_CV.pdf` — downloadable CV (also linked from the nav and hero).
- `public/og-cover.png` — 1200×630 social preview image.
- `public/aschalew-portrait.webp` / `.jpg` — hero and OG portrait.
- `public/avatar.png`, `public/avatar-64.png` — nav/footer avatar and favicon.

## Deployment

This is a static single-page site. On Vercel, Netlify or Cloudflare Pages use:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node version:** 20+

After attaching a custom domain, update the absolute URLs in `index.html` (`og:url`, etc.) and add a
`sitemap.xml` if you want one listed in `robots.txt`.
