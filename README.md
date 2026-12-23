# Abhineet — Portfolio

A single-scroll portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and React Three Fiber.

## Run locally

Use Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

Run `npm run typecheck`, `npm run lint` and `npm run build` to check the project.

## Sections

The page contains the portrait hero, about, experience, skills, work, leadership, certifications and contact sections. Navigation links use section anchors such as `#work` and `#contact`.

## Content and deployment

Edit `src/content/site.ts` to update portfolio content. Public images and the résumé live in `public/`.

The GitHub Pages workflow builds the static site on pushes to `main` or manual dispatch. `VITE_BASE_PATH` controls the deployment path and `VITE_SITE_URL` supplies the sharing metadata URL.
