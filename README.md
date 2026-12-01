# Prajwal S A — Portfolio

Live site: https://prajwalangadi45.vercel.app

A bright, futuristic personal portfolio built with **React, Vite and plain CSS**. No animation or icon libraries.

## What's on the page
- **Animated hero**: word-by-word headline reveal, typing role line, count-up stats and a scrolling technology strip, over a slowly drifting aurora background.
- **Hero with a request trace**: press the button to watch one request travel through the browser, API, service and MySQL layers of a typical Java full-stack app.
- **Projects**: a card grid with a detail popup for each project (problem, architecture, features, code link).
- **Toolbox**, **How I got here** and **Contact** sections.

## Design notes
- Palette: light lavender-white with violet, cyan and pink gradients. Headlines use Bricolage Grotesque, body text uses Figtree.
- No custom cursor. Animation is CSS-first and every effect is switched off under `prefers-reduced-motion`.
- Skip link, visible keyboard focus, and a layout that works from 360px up.

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build in dist/
```

## Edit the content
Projects, skills, links and the journey steps all live in `src/data/portfolioData.js`.
