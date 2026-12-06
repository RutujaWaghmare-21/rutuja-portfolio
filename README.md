# Rutuja Waghmare — Portfolio v2.0

A fast, accessible, editorial-grade portfolio built with **React 18**, **Vite**, and **Lucide Icons**.

## What's New in v2.0
- **Editorial + Systems Aesthetic:** Pairs `Instrument Serif` display italics with `Plus Jakarta Sans` and `JetBrains Mono` technical metadata.
- **Interactive Command Palette (`⌘K` / `Ctrl+K`):** Instant keyboard-driven search and jump menu across sections, project case studies, theme toggling, and social links.
- **Project Case-Study Modal & Custom SVG Blueprints:** Every project renders a bespoke system architecture diagram until you drop in real screenshots, plus a full case-study modal detailing *The Challenge*, *Engineering Approach*, *Capabilities*, and *Stack*.
- **One-Click Email Copy & Live Scroll Progress:** Instant clipboard copy with confirmation state and a subtle top reading progress bar.

## Local Development
```bash
npm install
npm run dev
```

## Customizing Content
All personal info, projects, achievements, skills, and links live in `src/data.js`.
- Add your resume PDF at `public/resume/Rutuja_Waghmare_Resume.pdf`.
- Add project or certificate images in `public/certs/` (or `public/projects/`) and reference them in `src/data.js` (e.g., `'/certs/infosys.jpg'`).
- Add `public/og-image.png` (`1200x630`) for social sharing previews.


## Portfolio content update
- Added SurakshaSphere as a fifth featured project with its live deployment. Its cover is an original illustration, not an application screenshot.
- Added the EcoPackAI live deployment link.
- Updated Infosys internship dates to Dec 2025 – Mar 2026.
- Updated McKinsey Forward issue date to Jun 23, 2026 and added its public Credly verification link.
