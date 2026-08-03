# Northumberland Humane Society — Pitch/Demo Site

A redesigned, static pitch/demo website for Northumberland Humane Society (est.
1966, Northumberland County, Ontario) — built to show a "before vs. after" of
what the organization's site could look like. **This is a demo, not the live
site.** All pet listings, stats, partners, team members, and the testimonial
are placeholder content clearly marked `PLACEHOLDER — CLIENT TO PROVIDE REAL
DATA` in `data/`.

## Stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS**, with a custom design system in `tailwind.config.ts`
- **Framer Motion** for scroll fade-ins and micro-interactions
- **Static export** (`output: "export"`) — no backend, no database, no CMS

## Design system

Colors and fonts live in `tailwind.config.ts` (source of truth) and are
mirrored in `lib/design-tokens.ts` for any non-Tailwind use (inline styles,
SVG fills, etc.):

| Token | Hex | Use |
|---|---|---|
| `burnt-terracotta` | `#C1602C` | Primary actions / Adopt CTAs |
| `deep-pine-teal` | `#16443F` | Trust / Donate CTAs / nav & footer |
| `golden-amber` | `#E2A33D` | Stats / accents |
| `warm-paper` | `#F6EFE2` | Page canvas |
| `teal-ink` | `#1E2B27` | Body text |
| `sage-mist` | `#8A9A7E` | Dividers / tag backgrounds (decorative only) |
| `sage-mist-ink` | `#5C6B52` | Darkened sage for text/labels — AA-safe on warm-paper |

Fonts, loaded via `next/font/google` in `app/layout.tsx`:

- **Fraunces** — headlines only (`font-display` / `.text-headline`), used sparingly
- **Karla** — body text and UI (`font-body`, the default)
- **IBM Plex Mono** — stat numbers and status tags/badges (`font-mono` / `.text-stat` / `.text-tag`)

Reusable utility classes live in `app/globals.css` (`@layer components`):
`bg-canvas`, `text-headline`, `text-stat`, `text-tag`, `.badge`, `.btn-adopt`,
`.btn-donate`, `.btn-outline`.

## Project structure

```
app/                  Routes: / (home), /adopt, /about, /get-involved, /services, /contact
components/           Navbar, Footer, Hero, PetCard, StatsCounter, etc.
data/                 Placeholder content — pets, stats, partners, testimonial, team, history
lib/design-tokens.ts  Color tokens for non-Tailwind use
```

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Building the static site

```bash
npm run build
```

This outputs a fully static site to `out/` (via `output: "export"` in
`next.config.mjs`) — no server required. You can preview it with any static
file server, e.g. `npx serve out`.

## Deploying to Vercel

1. Push this repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects Next.js — no config needed. Framework preset: **Next.js**.
4. Deploy. Since the site is a static export, it will also work on any static
   host (Netlify, GitHub Pages, S3 + CloudFront) by serving the `out/` folder.

## Replacing placeholder content

Before this goes anywhere near production:

- Swap every Unsplash URL in `data/*.ts` and `components/Hero.tsx` for real
  shelter photography.
- Replace all data in `data/pets.ts`, `data/stats.ts`, `data/partners.ts`,
  `data/testimonial.ts`, `data/team.ts`, `data/history.ts` with real,
  client-provided content.
- Confirm the land acknowledgment wording on `/about` with the client.
- Wire `components/ContactForm.tsx` up to a real email/CRM endpoint (it's
  frontend-only right now — submitting just shows a confirmation message).
