---
title: Bench
tagline: Eleven interaction patterns, isolated into live panels you can operate.
summary: The parts bin behind my front-end work. Every pattern is hand-written in vanilla JS and isolated with its cost written next to it, so you can take the mechanic without taking the layout.
year: 2026
period: Sep 2026
order: 91
domains: [web]
languages: [JavaScript, HTML/CSS]
tools: [Vanilla JS, Canvas, requestAnimationFrame]
type: personal
role: Solo
visibility: public
cover: projects/bench.jpg
repo: https://github.com/smailerthegoat/Bench
live: https://smailerthegoat.github.io/Bench/
motif: 11 patterns · 0 dependencies
highlights:
  - value: "11"
    label: "interaction patterns"
  - value: "0"
    label: "dependencies, no build step"
---

## Why it exists

Most "award site" templates are four or five reusable mechanics stacked on an ordinary page. Bench is the parts bin: every pattern on its own, with its cost written next to it.

## The patterns

- **Cursor and pointer:** magnetic field, throw and settle, tilt and glare.
- **Type and image:** decode on hover, sliced and shifted, sampled particles.
- **Scroll:** velocity marquee, pinned horizontal, stacking deck.
- **Everything else:** gooey merge, column wipe.

When a pattern has shipped in a real build ([Teardown](../teardown/), [Coverlab](../coverlab/), [Index](../index-plane/)), the panel links to it.

## Structure

A small shared utility (`lerp`, `clamp`, reduced-motion detection, and a loop that only runs an animation frame while its element is near the viewport), then one file per pattern. Nothing else is shared.
