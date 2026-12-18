# Soldium Landing — Site vitrine en arabe

> Une page d'accueil animée, en arabe et de droite à gauche (RTL), pour la boutique SMM Soldium sur Telegram, construite avec Next.js, React 19, Tailwind CSS 4, Framer Motion et GSAP.

[![Démo en ligne](https://img.shields.io/badge/démo-en%20ligne-success?logo=vercel)](https://soldium-landing.vercel.app)
![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

**🔗 En ligne : [soldium-landing.vercel.app](https://soldium-landing.vercel.app)**

Fait partie de la plateforme **Soldium** :
[🤖 Bot](https://github.com/anasselmouman/soldium-bot) ·
[🛠 Tableau de bord](https://github.com/anasselmouman/soldium-dashboard) ·
[🌐 Site vitrine](https://github.com/anasselmouman/soldium-landing)

---

## Aperçu

| Ordinateur | Mobile |
|:---:|:---:|
| <img src="docs/preview-desktop.jpg" width="560" alt="Section d'accueil sur ordinateur"/> | <img src="docs/preview-mobile.jpg" width="200" alt="Section d'accueil sur mobile"/> |

## Points forts

- 🌍 **Arabe de droite à gauche** — mise en page et typographie RTL sur tout le site.
- 🎬 **Section d'accueil animée au défilement** — scène de robot en couches, particules et noyau d'énergie, avec des scènes distinctes pour ordinateur et mobile.
- ♿ **Respect de `prefers-reduced-motion`** — les animations sont réduites pour les utilisateurs qui le demandent.
- 📱 **Vitrine du produit** — de vraies captures du bot affichées dans des cadres de téléphone.
- ⚡ **Performance** — images WebP générées avec `sharp` et couches visuelles lourdes chargées à la demande avec `next/dynamic`.
- 🧩 **Contenu séparé de l'interface** — tous les textes sont dans `lib/content/`, faciles à modifier ou à traduire.

## Structure du projet

```
app/                 # Point d'entrée Next.js App Router (layout, page, styles globaux)
components/
├── hero/            # Scène d'accueil, particules, hooks de défilement et de breakpoint
├── sections/        # Sections de la page (histoire, fonctionnement, confiance, CTA, pied de page…)
├── motion/          # Animations réutilisables (apparition, décalage)
├── visual/ ui/      # Briques visuelles et composants d'interface
lib/
├── content/         # Textes en arabe
└── motion.ts        # Préréglages d'animation partagés
scripts/optimize-assets.mjs   # Optimisation des images (sharp)
```

## Démarrage

```bash
git clone https://github.com/anasselmouman/soldium-landing.git
cd soldium-landing
npm install
npm run dev          # http://localhost:3000
```

| Script | Description |
|---|---|
| `npm run dev` | Lancer le serveur de développement |
| `npm run build` | Build de production |
| `npm run lint` | ESLint |
| `npm run optimize:assets` | Régénérer les images optimisées |

Déployé sur **Vercel**.

## Auteur

**Anass El Mouman** — [GitHub](https://github.com/anasselmouman)
