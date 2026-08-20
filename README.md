# Arul Gilbert — Portfolio Website

Next.js 15 · TypeScript · Tailwind CSS · Framer Motion.
Statically exported and hosted free on **GitHub Pages** via `.github/workflows/deploy.yml`.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export -> ./out
```

Don't run `npm run dev` and `npm run build` at the same time — both write to `.next` and
will corrupt each other's cache. If the dev server ever starts 500-ing for no reason,
stop it, delete the `.next` folder, and restart:

```bash
rm -rf .next && npm run dev
```

## How to update the site (and see it live)

Everything is edit → commit → push. GitHub Actions rebuilds and republishes
automatically on every push to `main` — usually live within a minute or two. There is no
CMS and no separate admin tool; the file you edit **is** the site.

| What to change | Where |
|---|---|
| Bio, tagline, stats, "what I do" cards, career timeline | `content/site-data.ts` → `site`, `about`, `stats`, `pillars`, `highlights` |
| Work experience | `content/site-data.ts` → `experience` |
| Projects (each gets a case-study page at `/projects/<slug>`) | `content/site-data.ts` → `projects` |
| Skills & education | `content/site-data.ts` → `skillGroups`, `education`, `certifications` |
| **Journal** (`/updates`) | `content/site-data.ts` → `updates`. Add a new `{ date, title, text }` entry to the **top** of the array (newest first). |
| **Beyond Work gallery** (`/beyond-work`) | 1) Drop the image in `public/gallery/photography/` or `public/gallery/sketching/`. 2) Add a matching entry to that category's `items` array in `content/site-data.ts` under `hobbies`. See `public/gallery/README.txt` for the exact field format. |

## Custom art assets

These are plain files in `public/` — no code changes needed to swap them, the components
already look for these exact paths and gracefully fall back to a built-in placeholder if
a file is missing:

| File | Used for | Notes |
|---|---|---|
| `public/hero-light.png` | Hero illustration, light theme | Landscape, ~3:2 ratio works best |
| `public/hero-dark.png` | Hero illustration, dark theme | Same ratio as the light version |
| `public/mascot-icon.png` | Small nav badge | Square, transparent background |
| `public/mascot-full.png` | Character on the trail-path (hero, desktop only) | Tall/portrait, transparent background |
| `public/resume.pdf` | Résumé download | — |

## One-time setup

1. **GitHub username** — set `github` and `url` in `content/site-data.ts`
   (`url` is `https://YOUR_USERNAME.github.io`).
2. **Contact form** — `/contact` currently opens the visitor's email client
   (`mailto:`) on submit, which needs no backend and works out of the box. To collect
   messages via a hosted form instead, swap the `handleSubmit` in
   `app/contact/page.tsx` for a POST to a service like Formspree or Resend.

## Deploy free on GitHub Pages

This repo contains `.github/workflows/deploy.yml`. Push to `main` on a repo named
`YOUR_USERNAME.github.io`, set **Settings → Pages → Source: GitHub Actions**, and it
builds and publishes automatically to `https://YOUR_USERNAME.github.io/`.

## Structure

```
app/            App Router pages: home, about, experience, projects/[slug], skills,
                certifications, updates, beyond-work, contact, resume, sitemap, robots
components/     nav, footer, motion, section components, ui primitives
content/        site-data.ts — ALL content
lib/            utils
public/         hero/mascot art, résumé PDF, gallery/photography, gallery/sketching
.github/        GitHub Actions deploy workflow
PROGRESS.md     running log — one entry per round of changes
```

## Built in

- Dark / light mode (dark default), system-aware, with a day↔night crossfade on toggle
- Fully responsive, mobile-first
- Accessibility-minded: skip link, focus rings, semantic landmarks, reduced-motion support
- SEO: per-page metadata, OpenGraph / Twitter cards, JSON-LD Person schema, sitemap, robots
- Static rendering for fast loads
