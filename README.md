# Matheus Góes — Developer Portfolio

Live site: **https://matheusbgoes.github.io/**

Bilingual (`EN` / `PT-BR`) editorial portfolio engineered with **React 18**, **TypeScript**, **Tailwind CSS**, **GSAP ScrollTrigger**, and **Vite**, deployed automatically to **GitHub Pages** via GitHub Actions.

## Features & Architecture

- **Editorial Light UI & Smooth Motion:** `#FAFAF8` warm canvas, `Instrument Serif` + `Inter` + `JetBrains Mono` typography, floating pill navigation, isometric 3D Rubik's cube hero, SVG milestone path drawing, stacked project showcase, and fanning skills deck.
- **Live GitHub Integration (`src/components/MetricsSection.tsx`):** Fetches live profile, repository stars, and recent public push events from the GitHub REST API (`api.github.com/users/matheusbgoes`) with verified fallback data, plus tabs for **Experience & Impact** and a configurable **LeetCode (`LEETCODE_CONFIG`)** slot.
- **Multi-Track ATS Resume Selector (`public/resumes/`):** Bundles single-page Backend, Data Engineering, and AI & Cloud PDFs in both English and Portuguese.
- **Zero-Backend Contact Form (`src/components/Contact.tsx`):** Submits inquiries through FormSubmit AJAX with JSON response verification, `1000`-char counter, click-to-copy email, and `mailto:` fallback.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
