---
title: Teardown
tagline: How a scroll position becomes a frame.
summary: A scrollytelling article. The prose is on the left and a sticky canvas figure on the right redraws itself at every step of the argument about the browser's rendering pipeline.
year: 2026
period: Sep 2026
order: 92
domains: [web]
languages: [JavaScript, HTML/CSS]
tools: [Canvas 2D, Vanilla JS]
type: personal
role: Solo
visibility: public
cover: projects/teardown.jpg
repo: https://github.com/smailerthegoat/Teardown
live: https://smailerthegoat.github.io/Teardown/
motif: scroll → step → progress → draw
highlights:
  - value: "6"
    label: "figure steps driven by two numbers"
---

## How the figure is driven

One script finds the step nearest the middle of the viewport, and writes that step's figure number and how far the reader has travelled through the middle band. The figure **never listens to scroll**: it only draws whatever those two numbers currently say. Adding a step means adding one section and one draw function. Nothing else changes.

## Patterns used (from Bench)

- **Sampled particles** for the title figure.
- **Column wipe** to open the article, which then removes itself.
- **Stacking deck** for the six-step summary at the end.
