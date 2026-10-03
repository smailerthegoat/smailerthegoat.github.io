---
title: Coverlab
tagline: A seeded generative cover maker with PNG export.
summary: Pick a composition and a palette, throw the type blocks where you want them, and export a 1200×1620 PNG. A seed can be any word, and the same seed always gives the same cover.
year: 2026
period: Sep 2026
order: 93
domains: [web]
languages: [JavaScript, HTML/CSS]
tools: [Canvas 2D, mulberry32 PRNG]
type: personal
role: Solo
visibility: public
cover: projects/coverlab.jpg
repo: https://github.com/smailerthegoat/Coverlab
live: https://smailerthegoat.github.io/Coverlab/
motif: seed("any word") → cover.png
highlights:
  - value: "4"
    label: "compositions, all in fractions of W/H"
  - value: "1200×1620"
    label: "export, re-rendered, never upscaled"
---

## How it fits together

- **Seeded randomness:** mulberry32 plus a string hash, so a seed is reproducible and can be a word.
- **Compositions** are written in fractions of width and height, with no magic pixels.
- **One renderer** draws composition plus type, and both the preview and the export call it.
- The on-screen artboard draws the composition to a canvas and keeps the type as DOM, so it stays crisp and draggable. Export redraws everything on canvas from the same state at full size. Nothing is ever scaled up from the screen.

## Patterns used (from Bench)

**Throw & settle** for the type blocks, which carry velocity out of a drag and settle inside the artboard. **Tilt & glare** for the export preview, so the result reads as an object rather than a file.
