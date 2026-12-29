# Battu Narayana — Portfolio

A production-ready personal portfolio built with React, TypeScript, Vite, Tailwind CSS v4, and Framer Motion.

## Design

- **Signature visual:** the hero shows an animated dependency graph — a literal nod to the
  "Dependency Graph Reconstruction & Change Impact Analysis" major project and the broader
  theme of the portfolio (developer tooling, graph analysis, code migration).
- **Palette:** near-black slate background (`#0a0c10`), single indigo accent (`#5b6ef5`), no
  gradients-everywhere, no neon.
- **Type:** Manrope (display) + Inter (body) + JetBrains Mono (data/code/labels).
- **Structure:** single-page app with smooth-scroll navigation (no router needed for a
  portfolio of this size — simpler, faster, and avoids client-side routing overhead).

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Before you ship this — customize these

Everything content-related lives in **`src/data/portfolio.ts`**. Open it and update:

- [ ] `profile.email` — confirm the configured public contact address
- [ ] `profile.socials.linkedin` / `.twitter` — confirm/replace handles
- [ ] `profile.resumeUrl` — drop your real resume PDF into `public/resume.pdf`
- [ ] `projects` — five selected projects; add verified repository and demo links when available
- [ ] `testimonials` — now contains personal engineering principles, not third-party endorsements
- [ ] `src/sections/LeetCode.tsx` — verify the historical solved count against your current profile; no simulated activity or difficulty statistics are displayed.
- [ ] `src/sections/Contact.tsx` — the contact form falls back to a `mailto:` link until
      you add EmailJS credentials (`EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`,
      `EMAILJS_PUBLIC_KEY`) — free account at emailjs.com
- [ ] `index.html` — swap `narayanabattu.dev` for your real domain in the meta/OG tags,
      and add a real `public/og-image.png` (1200×630) for social share previews
- [ ] `public/favicon.svg` — currently a generated mark matching the dependency-graph motif

The GitHub stats section (`src/sections/GithubStats.tsx`) is **fully live** — it calls the
public GitHub REST API directly using the username in `profile.socials.github`, no setup
required.

## Deploying to Vercel

```bash
npm i -g vercel
vercel
```

Or connect the GitHub repo directly in the Vercel dashboard — it auto-detects Vite and
needs no extra configuration. Build command: `npm run build`, output directory: `dist`.

## Notes on scope

- Built as a single-page app rather than multi-route; all "pages" are sections with
  anchor navigation, which is the standard pattern for a portfolio this size.
- A custom cursor and confetti-style particle effects were deliberately left out — they
  tend to read as noise on a serious engineering portfolio. Everything else from the
  brief (command palette, scroll progress, theme toggle + persistence, animated hero,
  project filtering/search, live GitHub stats, back-to-top, loading screen, console
  easter egg) is implemented.
