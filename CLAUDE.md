# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio site: React 18 + TypeScript + Vite + Tailwind CSS, with `lucide-react` for icons. It builds to a static `dist/` that is self-hosted (an old Android phone running Termux). There is no backend and no router library.

## Commands

- `npm run dev` — Vite dev server on http://localhost:5173 (`.vscode/launch.json` has a Chrome debug config for it)
- `npm run build` — type-check, then production build to `dist/` (fails on type errors)
- `npm run typecheck` — type-check only (`tsc --noEmit`)
- `npm run lint` — ESLint (flat config in `eslint.config.js`)
- `npm run preview` — serve the built `dist/`

There is no test suite.

## Architecture

- **Navigation is hash-based, in [src/App.tsx](src/App.tsx)** so it works on any static server, refresh included. Two lists drive everything:
  - `sections`: blocks on the home page, anchored at `#<id>`. The nav links and the rendered sections both come from this list, so adding an entry adds both.
  - `pages`: separate full pages at `#/<id>` (e.g. `#/cv`). The `useHash` hook tracks `location.hash`; a matching page replaces the home content.
- **Content lives in `src/data/`, separate from presentation.** `projects.ts` and `cv.ts` export typed arrays that the components in `src/components/` render. Content edits normally only touch these files. CV bullet points support inline `[text](url)` links, parsed by `withLinks` in [src/components/CV.tsx](src/components/CV.tsx).
- **Gallery photos are not in the repo.** [src/components/Gallery.tsx](src/components/Gallery.tsx) fetches `${VITE_PHOTOS_URL}/photos.json` (default `/photos/analog`), a JSON array of file names, and loads images from the same folder. `public/photos/` is gitignored. In local dev, set `PHOTOS_ORIGIN` in an env file and [vite.config.ts](vite.config.ts) proxies `/photos` to the live server. The lightbox moves with the arrow keys or by clicking the left/right half of the image, and closes with Escape or a click on the backdrop.

## Conventions

- Code comments are written in plain language for a non-expert reader (see the data files and `App.tsx`). Keep new comments in that style.
- Styling is Tailwind utility classes only, using the neutral palette, with `max-w-5xl` centered layout.
