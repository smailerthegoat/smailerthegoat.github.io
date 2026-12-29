---
title: Patient Zero
tagline: How do you cure a society of AI agents?
summary: An instruction that copies itself has spread through 50 AI agents that remember things and message each other. I simulated hundreds of outbreaks, as in epidemiology, to find out which cures last. Cleaning one agent at a time fails, because the others re-infect it.
year: 2026
period: Dec 2026
order: 37
domains: [ai-security]
languages: [Python, JavaScript]
tools: [Epidemic simulation, Network models, Group testing, pytest]
type: personal
role: Solo
visibility: public
repo: https://github.com/smailerthegoat/patient-zero
live: /demos/patient-zero/index.html
motif: infect → spread → test → clean → relapse?
highlights:
  - value: "83% → 1.5%"
    label: "outbreaks that came back: one agent at a time vs everyone at once"
  - value: "100%"
    label: "of clean memory kept by the targeted cure"
  - value: "400"
    label: "outbreaks held back from development for the final test"
---

## The question

Agents that share memory and messages can pass on a malicious instruction like an infection. Cleaning one agent is a known problem. What happens when the repaired agent **goes back to its colleagues**?

This is a simulation of how infections spread. It contains no language model and no working attack.

## What cures last

Share of outbreaks that came back, for a medium infection (30% chance per exposure) and a strong one (60%):

| Cure | Medium | Strong | Clean memory kept |
|---|---|---|---|
| Delete the original document | 100% | 100% | 100% |
| Erase everything, one agent at a time | 95.5% | 100% | 26 to 49% |
| Test and clean, one agent at a time | 83.0% | 100% | 100% |
| Test and clean, one at a time, with a **clean border** | 1.0% | 10.0% | 100% |
| Test and clean, **everyone at once** | 1.5% | 3.0% | 100% |

A clean border means that treated agents refuse messages from agents not treated yet.

## What I learned

- **Coordination matters more than how well you clean.** Even erasing everything fails when it is done in turns.
- **A clean border makes gradual cleaning possible**, so nobody has to stop the whole system at once.
- **Mildly contagious infections are the hard ones.** They spread, yet often pass a test. Measuring how contagious the infection is first, and testing to match, cut relapses from 28% to 1.5%.
- **Protect the best-connected agents first.** Hardening just 5 of 50 reduced a medium outbreak from 17 sick agents to 7.
