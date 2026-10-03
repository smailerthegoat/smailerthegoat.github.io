---
title: Run the Paper
tagline: Three AI safety & security papers explained from first principles.
summary: An explainer for readers with no background in the field. It covers adaptive attacks, capability-based agent design and subliminal learning, with three figures the reader operates. Every interaction has to teach something.
year: 2026
period: Sep 2026
order: 90
domains: [ai-security]
languages: [JavaScript, HTML/CSS]
tools: [Vanilla JS, No build step]
type: personal
role: Solo
visibility: public
cover: projects/runthepaper.jpg
repo: https://github.com/smailerthegoat/RunThePaper
live: https://smailerthegoat.github.io/RunThePaper/
motif: the attacker moves second
highlights:
  - value: "3"
    label: "papers, each with a figure you operate"
  - value: "15"
    label: "terms of art, one tap from a plain gloss"
  - value: "0"
    label: "dependencies or trackers"
---

## The papers

| # | Paper | The move |
|---|---|---|
| 01 | *The Attacker Moves Second* | Robustness measured against frozen benchmarks doesn't survive an adaptive attacker |
| 02 | *CaMeL* | Don't detect the injection; build a system where untrusted data can't become an instruction |
| 03 | *Subliminal Learning* | Traits pass from teacher to student through data that never mentions them |

## The rule the site is built on

**Every interaction has to teach something.** If it only looks good, it isn't there.

- **Play the attacker:** each adaptation defeats exactly one published check, so you *feel* why a frozen benchmark overstates a defence.
- **CaMeL stepper:** the same injected sentence goes through two architectures. In one it becomes a plan step; in the other it stays an inert string.
- **Subliminal filter:** you run the filter yourself and watch it remove nothing, then change the base model and watch the effect disappear.
