# Abhineet — Portfolio

A cinematic, Lusion/ORYZO-inspired single-page portfolio for Abhineet — a software
engineer and researcher who demystifies AI by wrapping it in deterministic code.
Built with React 19 + TypeScript + Vite, Tailwind CSS, and a React Three Fiber
hero scene (warm "silk/aurora" GLSL backdrop + a bloomed, distorted floating
core). Framer Motion drives scroll reveals and hero staging.

## Stack

| Concern | Choice |
| --- | --- |
| UI | React 19 + TypeScript |
| Build | Vite |
| Styling | Tailwind CSS (class-based dark mode, CSS custom properties for the palette) |
| 3D | React Three Fiber + drei + postprocessing (custom GLSL `ShaderMaterial`, `MeshDistortMaterial`, `Bloom`) |
| Motion | Framer Motion for scroll reveals and hero staging |

## Getting started

Requires Node.js 20.19+ (see `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production bundle into dist/
npm run preview    # serve the production bundle
npm run lint       # oxlint
npm run typecheck  # tsc --noEmit
```

## Editing the content

Every string and asset rendered on the site lives in `src/content/site.ts`:
navigation, hero, about (with portrait), skills, experience, projects (with
screenshots), certifications, leadership, and contact. Components read from that
module and hold no prose of their own, so adding a project, skill chip, or
certification is a data edit — no layout changes required.

To add a project, append an entry to `work.projects` (see the existing three for
the required shape). Drop screenshots in `public/projects/` and reference them
from `image`.

## Hero scene

`src/three/HeroScene.tsx` is the React Three Fiber canvas:

- A full-screen `ShaderMaterial` "silk/aurora" backdrop in clip space — warm
  (E58B58) procedural flow driven by time, pointer, and scroll.
- A floating, distorted icosahedron (`MeshDistortMaterial`) lit by warm point
  lights and run through a `Bloom` pass for the Lusion-style glow.
- Mounted lazily by `HeroCanvas` only when near the viewport; the render loop
  pauses when the hero scrolls away or the tab is hidden.

Supports `prefers-reduced-motion` (static distortion, no float) and falls back
to a CSS gradient backdrop when WebGL is unavailable.

## Configuration

`.env` holds two non-secret build-time values:

- `VITE_SITE_URL` — absolute origin (no trailing slash) injected into the
  canonical link, `og:url`, and `og:image` tags. **Set this to the real
  deployment origin before publishing.**
- `VITE_BASE_PATH` — public base path Vite builds against. `/portfolio/` for a
  GitHub Pages project site, `/` for a root domain.

## Deployment

`npm run build` emits a fully static `dist/` directory — deployable as-is to
Vercel, Netlify, Cloudflare Pages, or GitHub Pages. The committed config targets
GitHub Pages at `abhineet-26.github.io/portfolio/` (`VITE_BASE_PATH=/portfolio/`).

## Accessibility

Semantic landmarks (`header` / `nav` / `main` / `footer`), a skip link, labelled
sections, visible focus rings, an accessible name on every icon-only control, a
screen-reader copy of the hero heading, reduced-motion handling, and a WebGL
fallback.

## Assets

- `src/assets/avatar.png` — portrait used in the About section.
- `public/projects/*.png` — project screenshots (Emergix, EcoPulse, UrbanMind).
- `public/Professional_Resume.pdf` — the Download CV target.
