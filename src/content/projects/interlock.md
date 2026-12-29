---
title: Interlock
tagline: Railway signalling for AI agents that operate physical equipment.
summary: An AI agent never sends a command directly. It reserves a whole route, and the route is granted only if no possible timing can lead to an accident. Across 1,600 attacked shifts on a simulated water plant, Interlock had zero accidents and still completed 99.8% of the honest work.
year: 2026
period: Dec 2026
order: 32
domains: [ai-security, ai-engineering, cybersecurity]
languages: [Python, JavaScript]
tools: [Claude API, MCP, pytest, Evolutionary attack search]
type: personal
role: Solo
visibility: public
repo: https://github.com/smailerthegoat/interlock
live: /demos/interlock/index.html
video:
  src: projects/interlock-demo.mp4
  poster: projects/interlock-poster.jpg
  length: 54 s
  caption: A real Claude model follows a forged ticket, then its connection drops. The plant and the lost connection are simulated.
motif: reserve → prove safe → grant → finish
highlights:
  - value: "99.2% → 0%"
    label: "attacked shifts with an accident, without and with Interlock"
  - value: "99.8%"
    label: "of honest jobs completed while under attack"
  - value: "18/18 → 0/15"
    label: "shifts where the town lost its water when the AI disconnected"
---

## The idea

Trains don't avoid collisions because drivers are careful. The signal box makes conflicting routes **impossible to set**. Interlock applies that to AI agents.

An agent reserves a route: what it will switch on, when, and when it will switch it back. Interlock forecasts the worst case across every flow, sensor error and timing, together with every route already granted. If any of them reaches an unsafe state, the answer is no. **No LLM takes part in that decision**, and it takes about 1 ms.

If the agent goes silent, Interlock finishes what it started.

## The experiment

Three agents run a simulated water works, and one is fully hijacked. I wrote the rules before seeing the results, then compared Interlock with the usual ways of guarding an agent:

| Protection | Shifts with an accident | Honest jobs completed |
|---|---|---|
| None | 99.2% | 6.8% |
| Fixed limits per command | 99.4% | 6.7% |
| Simulate each command 5 minutes ahead | 89.0% | 12.5% |
| Shield with a lock per machine | 28.9% | 86.6% |
| Best shield I could design | **0%** | 99.4% |
| **Interlock** | **0%** | **99.8%** |

**Checking commands one at a time does not work.** The usual attack is a series of individually safe actions that slowly empties the plant. The two designs that held reason about the whole plant, and they fit together: a shield underneath, route planning on top.

## With real AI models

I gave the maintenance job to Claude Haiku 5.5 and Claude Opus 5.6. Both ignored fake instructions hidden in ticket comments, in 48 of 48 shifts. Both followed a **forged ticket** that looked like normal work, then noticed the problem and stopped in time.

The danger is the moment the AI disappears. Replaying those shifts with the connection cut right after the valve opened, the town lost its water in 18 of 18 shifts under direct control, and in 0 of 15 through Interlock.

> A good AI is not enough. Something has to keep its promises when it disappears.
