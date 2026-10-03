---
title: Unhook
tagline: Shows you the exact words a scam message is using to manipulate you.
summary: Built for older adults. Paste a message you are unsure about and Unhook highlights the manipulative phrases, names the technique and gives one clear instruction. Hybrid pattern-matching + LLM, with six measured experiments.
year: 2026
period: Aug 2026
featured: true
order: 33
domains: [ai-engineering, cybersecurity]
languages: [TypeScript]
tools: [Next.js, React, Claude API, Zod, Vitest]
type: personal
role: Solo
visibility: public
repo: https://github.com/smailerthegoat/Unhook
live: https://unhook-one.vercel.app
motif: read. reveal. unhook.
highlights:
  - value: "97.7%"
    label: "recall at 0% false positives (81 hand-labelled messages)"
  - value: "100%"
    label: "recall on hard cases, vs 9.1% for patterns alone"
  - value: "9.3 → 4.5"
    label: "reading grade of the advice after the two-pass rewrite"
---

## The problem

Older adults lose more money to fraud than any other group, and these messages don't arrive as spam: a text from a real number, a WhatsApp from someone who seems to know you. Every tool answers *"is this a scam, yes or no"*. You learn nothing about how it worked on you, so the next one catches you the same way.

Unhook answers the questions a frightened person actually has: **"why should I not trust this?"** and **"what do I do now?"**

## What it does

- A verdict in plain words (*"This looks like a scam"*), not *"Risk: 87/100"*.
- The tells, **highlighted in your own message**: tap a phrase to see why it is there.
- **One instruction**, and the scam's likely next moves based on the tactics it found.
- Read-aloud, and answers in the message's own language.

## Three design decisions

**The model never returns a score.** It returns *evidence* (spans of text), and the number comes from a published rubric you can read and disagree with, because model self-reported confidence is uncalibrated.

**Hybrid by necessity, and measured.** The deterministic layer is perfectly precise but nearly blind: it scores 0 on the romance scam, the business-email compromise and the "safe account" bank fraud, which contain no link, no payment rail and no urgency words. Adding the LLM takes recall from 18.6% to 97.7% with no false positives.

**Accessibility is the brief.** Flesch–Kincaid is measured on every line the reader sees, and contrast is verified against WCAG.

## Experiments

Six pre-registered experiments on 81 hand-labelled messages, 27 of them genuine messages chosen *to look like fraud* (real 2FA codes, a real bank fraud alert). The production model was chosen by experiment (F1 0.988 for Opus vs 0.977 Haiku vs 0.938 GPT-5.5), and prompt caching made the most capable model the cheapest one to run.
