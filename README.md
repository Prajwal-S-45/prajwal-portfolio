# Prajwal S A — Portfolio

Live site: https://prajwalangadi45.vercel.app

A light, fast personal portfolio built with **React, Vite and plain CSS**. No animation or icon libraries.

## What's on the page
- **Hero with a request trace**: press the button to watch one request travel through the browser, API, service and MySQL layers of a typical Java full-stack app.
- **Projects**: an expandable list with the problem each project solves, how it's built, and a link to the code.
- **Toolbox**, **How I got here** and **Contact** sections.

## Design notes
- Palette: paper white, ink, cobalt and a highlighter yellow. Headlines use Bricolage Grotesque, body text uses Figtree.
- No custom cursor, particles or scroll-triggered effects. Motion respects `prefers-reduced-motion`.
- Skip link, visible keyboard focus, and a layout that works from 360px up.

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build in dist/
```

## Edit the content
Projects, skills, links and the journey steps all live in `src/data/portfolioData.js`.
