# Prajwal — Interactive Illustrated Portfolio

A responsive Vite + React landing page built around the **provided** morning/evening illustrated room assets. First reference informs the blue/cyan palette and pixel-display typography. The scene illustrations already contain many headings and card labels, so the app **does not duplicate these baked-in labels**.

## Run locally

```bash
npm install
npm run dev
```

Open the address printed by Vite (normally http://localhost:5173).

## Build for Vercel

```bash
npm run build
```

Import the folder or push it to GitHub and import that repo into Vercel. Framework preset: **Vite**, build command **npm run build**, output directory **dist**. The site requires no paid API or backend.

## Where to customize

- `src/data.js`: edit profile, social URLs, resume path, project descriptions, categories and hotspot coordinates.
- `public/assets/room-day.webp`: the original morning artwork.
- `public/assets/room-night.webp`: the evening artwork.
- `src/style.css`: reference-inspired colors, pixel font, scene, hover effects, responsive rules.
- `src/main.jsx`: modal/terminal/search/audio interaction logic.

**Resume:** add `public/resume.pdf`, then set `resume: '/resume.pdf'` in `src/data.js`. The CTA intentionally shows a setup message until that file is provided.

**Socials:** GitHub is configured to `pb1803`. LinkedIn, X and email remain **unconfigured**; change these in `src/data.js`. No fabricated personal profiles are linked.

**Research papers:** no verified PDF was supplied. To add files, place PDFs in `public/papers/`, then add an iframe or document links to the `research` case in `src/main.jsx`.

**Hotspots:** coordinates are percentages of the unaltered **2048 × 1152** source illustration. Press **H** (while not typing in an input) for debugging borders. All hotspots are real accessible `<button>` elements.

**Audio:** user-activated, low-volume, locally synthesized rain-like noise made with Web Audio API; no copyrighted music or external audio feed. Browser interaction is required to start sound.

**GitHub:** repository/profile info is read from the public GitHub REST API. It may be rate-limited; failure is handled gracefully. The contribution calendar printed in the background illustration is not dynamically updated.

**Terminal:** type `help`, `about`, `projects`, `github`, `education`, `research`, `timeline`, `theme`, `whoami`, `ls`, `clear`. Click the terminal label to expand/collapse output. Search sections with Ctrl/Cmd+K, close modals with Escape.

**Mobile:** the illustrated room remains horizontally explorable so its printed text stays legible. A separate quick-nav and accessible project card grid are provided below the illustration.

## Asset fidelity note

The day and evening pictures already contain the toolbar, welcome heading, and bottom console as pixels. The site overlays functional browser controls on top of these regions; precise alignment can differ slightly by viewport. For a completely seamless production design, export the room background **without UI text and buttons** and render those as HTML instead. Also consider splitting the illustration into depth layers for parallax.
