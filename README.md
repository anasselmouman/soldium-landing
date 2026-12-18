# Soldium Landing — Arabic Marketing Website

> An animated, RTL Arabic landing page for the Soldium Telegram SMM store, built with Next.js, React 19, Tailwind CSS 4, Framer Motion and GSAP.

[![Live demo](https://img.shields.io/badge/demo-live-success?logo=vercel)](https://soldium-landing.vercel.app)
![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

**🔗 Live: [soldium-landing.vercel.app](https://soldium-landing.vercel.app)**

Part of the **Soldium** platform:
[🤖 Bot](https://github.com/anasselmouman/soldium-bot) ·
[🛠 Admin Dashboard](https://github.com/anasselmouman/soldium-dashboard) ·
[🌐 Landing Page](https://github.com/anasselmouman/soldium-landing)

---

<!-- Add a screenshot of the hero section here, e.g.:
![Soldium landing](docs/preview.png)
-->

## Highlights

- 🌍 **Right-to-left Arabic** layout and typography throughout.
- 🎬 **Scroll-driven hero** — layered robot scene, particles and energy core with separate desktop and mobile scenes.
- ♿ **Respects `prefers-reduced-motion`** — animations are scaled down for users who ask for it.
- 📱 **Product showcase** — real bot screens displayed inside phone frames.
- ⚡ **Performance** — WebP assets generated with `sharp` and heavy visual layers loaded lazily with `next/dynamic`.
- 🧩 **Content separated from UI** — all copy lives in `lib/content/`, making text easy to edit or translate.

## Project structure

```
app/                 # Next.js App Router entry (layout, page, global styles)
components/
├── hero/            # Hero scene, particles, scroll & breakpoint hooks
├── sections/        # Page sections (story, how it works, trust, CTA, footer…)
├── motion/          # Reusable reveal / stagger animations
├── visual/ ui/      # Visual building blocks and UI primitives
lib/
├── content/         # Arabic copy
└── motion.ts        # Shared animation presets
scripts/optimize-assets.mjs   # Image optimization (sharp)
```

## Getting started

```bash
git clone https://github.com/anasselmouman/soldium-landing.git
cd soldium-landing
npm install
npm run dev          # http://localhost:3000
```

| Script | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run optimize:assets` | Regenerate optimized images |

Deployed on **Vercel**.

## Author

**Anass El Mouman** — [GitHub](https://github.com/anasselmouman)
