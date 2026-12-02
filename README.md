# Prajwal S A — Portfolio

Live site: https://prajwalangadi45.vercel.app

A bright, futuristic personal portfolio built with **React, Vite and plain CSS**. No animation or icon libraries.

## What's on the page
- **Animated hero**: word-by-word headline reveal, typing role line, count-up stats and a scrolling technology strip, with orbit rings and floating technology chips.
- **Request trace**: press the button to watch one request travel through the browser, API, service and MySQL layers of a typical Java full-stack app. The card tilts and glows under the pointer.
- **Projects**: cards that stack as you scroll, each opening a detail popup (problem, architecture, features, code link).
- **Toolbox**, **How I got here** (a timeline that draws itself) and an animated **Contact** section.

## Effects
- Particle-network background that links up with the pointer, over a drifting aurora and grid.
- Custom cursor (dot, ring, comet trail and an "Open" label over projects) on mouse devices only.
- Pointer glow on cards, magnetic buttons, headings that decode as they scroll in, a scroll progress bar and a section dot rail.
- Light theme by default with a dark theme toggle that remembers your choice.

## Design notes
- Palette: lavender-white (or deep navy in dark mode) with violet, cyan and pink gradients. Headlines use Bricolage Grotesque, body text uses Figtree.
- No animation or icon libraries; everything is React and plain CSS.
- Touch devices skip the cursor and pointer effects. Every animation is switched off under `prefers-reduced-motion`.
- Skip link, visible keyboard focus, and a layout that works from 360px up.

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build in dist/
```

## Edit the content
Projects, skills, links and the journey steps all live in `src/data/portfolioData.js`.
