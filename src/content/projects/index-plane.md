---
title: Index
tagline: An infinite draggable plane of work.
summary: Throw it in any direction and it keeps going. A fixed pool of tiles wraps around and re-points itself at whatever belongs in the cell it landed on, so the grid never ends and never allocates.
year: 2026
period: Sep 2026
order: 94
domains: [web]
languages: [JavaScript, HTML/CSS]
tools: [Vanilla JS, Canvas]
type: personal
role: Solo
visibility: public
cover: projects/index-plane.jpg
repo: https://github.com/smailerthegoat/Index
live: https://smailerthegoat.github.io/Index/
motif: x = mod(i·CW + ox, W) − CW
highlights:
  - value: "∞"
    label: "plane from a fixed pool of tiles"
---

## How the infinite grid works

The plane keeps `cols × rows` tiles (the viewport plus one row and column of margin) and never creates more. Each frame, every tile wraps onto the other side and works out which world cell it now represents:

```js
x = mod(i * CW + ox, totalW) - CW          // wrap onto the other side
wx = Math.round((x - ox) / CW)             // which world cell is this?
setItem(tile, mod(wx * 3 + wy * 5, items.length))
```

The multiply-and-mod hash stops the repeat from reading as a seam: the same nine items are laid out in a pattern that doesn't line up with the pool size.

## Patterns used (from Bench)

**Decode on hover** (labels resolve every time a tile wraps), **sliced & shifted** (tile hover) and **gooey merge** (the cursor trail, which swells while dragging).
