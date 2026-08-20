# Progress Log

Newest entry first. One entry per round of changes — what changed and why, not a line-by-line diff.

---

## 2026-08-20 — Indie-game design pivot, content cleanup

- Reworked the color system and theme toggle: warm paper/grass-green light theme, deep
  indigo-navy/starfield dark theme, crossfading on toggle instead of a flat swap.
- Added an illustrated hero (film-strip photography treatment, notebook-style sketch
  cards, a trail-path motif, retro "window chrome" project cards) — subtle nods to
  photography, sketching, astronomy, and trekking without a literal "Interests" section.
- Wired in real custom art: `hero-light.png` (illustrated workspace scene), `mascot-icon.png`
  (nav badge), `mascot-full.png` (trail-path character). All three degrade gracefully to a
  built-in placeholder if a file is ever removed. `hero-dark.png` still pending.
- Rewrote the hero headline to be a generalist AI/ML statement (RAG, agents, computer
  vision, voice) rather than RAG/voice-only; added Computer Vision as a homepage "what I
  do" pillar and as its own skills group; added Machine Learning + Computer Vision to the
  Expert skill list.
- Removed the "Beyond the Code" text labels for Astronomy/Trekking/Anime on the homepage
  (icon-only now) and deleted the mood-card section from `/beyond-work` entirely —
  personality stays atmospheric, not listed.
- Removed the "Professional philosophy" section from `/about`.
- Removed personal location from every visible surface (hero, about, contact, SEO
  metadata, JSON-LD) and deleted a fabricated "B1 US visa" line from the contact page that
  didn't come from the résumé.
- Moved developer-facing notes (contact-form swap instructions) out of the visible page
  and into this repo's README.
- Cleaned up dead assets: removed the placeholder pixel-art "batman cowl" avatar
  (`photo.png`, `gen_avatar.py`) now that real hero/mascot art exists.

## 2026-08-19 — Initial build, persona cleanup, content pass

- Stood up the Next.js portfolio from the résumé content (Experience, Projects, Skills,
  Education, Beyond Work gallery).
- Found and removed a leftover demo persona ("Mano Dharmalingam", an ERP/Dynamics 365
  architect) baked into several component files by the original template; replaced with
  real content throughout.
- Added the Retail Behavioral Analytics computer vision project as a featured case study.
- Renamed professional title to "AI-ML Engineer" across the site.
- Added the `/updates` Journal page and split the gallery into `photography/` and
  `sketching/` subfolders.
- Fixed a missing GitHub Actions deploy workflow so pushes actually publish to Pages.
