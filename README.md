# Abhineet — Portfolio

A cinematic, multi-page portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and React Three Fiber.

## Run locally

Use Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

Run `npm run typecheck`, `npm run lint` and `npm run build` to check the project.

## Pages

- `/` presents the layered portrait hero.
- `/work` contains projects and community leadership.
- `/about` contains the biography and experience.
- `/skills`, `/certifications` and `/contact` contain their respective sections.

## Content and deployment

Edit `src/content/site.ts` to update portfolio content. Public images and the résumé live in `public/`.

The GitHub Pages workflow builds the static site on pushes to `main` or manual dispatch. `VITE_BASE_PATH` controls the deployment path and `VITE_SITE_URL` supplies the sharing metadata URL.
