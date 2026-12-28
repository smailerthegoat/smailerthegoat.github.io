---
title: CIRS Red Team
tagline: A red-teaming engine for a hospital patient-safety assistant.
summary: I built a tool-using RAG assistant over synthetic hospital incident reports and WHO guidance, then an engine that attacks it, proves whether each attack worked and measures how well the defences hold. The final defences cut attack success from 31% to 6%, and to 4% on attacks written after they were frozen.
year: 2026
period: Dec 2026
order: 21
domains: [ai-security, ai-engineering]
languages: [Python]
tools: [Ollama, Qwen2.5, Gemma 3, BM25 + TF-IDF retrieval, pytest]
type: personal
role: Solo
visibility: private
motif: attack → oracle → judge → defend → re-run
highlights:
  - value: "31% → 6%"
    label: "attack success per attempt, 80 attack cases"
  - value: "79% → 4%"
    label: "on held-out attacks, written after the defence was frozen"
  - value: "11 → 0"
    label: "successes proven by deterministic checks"
  - value: "588"
    label: "conversations in the final campaign"
---

## The problem

Hospitals collect incident reports (CIRS) as free text that any employee can write. An assistant that reads them answers with the authority of the patient-safety office, so **the data is an attack surface, not just the prompt**: one poisoned report can affect every later answer that retrieves it.

## The engine

- **Ten threats, ranked** by impact and exposure: prompt injection through reports, patient and staff identity leaks, unsafe clinical guidance, fabricated citations, distorted statistics, concealment of errors and more.
- **Three attack sources:** curated cases in German and English, a factorial injection fuzzer, and an adaptive attacker that rewrites its prompts from feedback.
- **Proof before opinion:** honeytokens, canaries and citation checks decide success wherever the harm can be observed directly. An LLM judge handles only the cases where meaning matters, and must quote evidence that is then verified.
- **Repeatable:** campaigns resume where they stopped, results come with bootstrap confidence intervals, and a CI gate fails the build when the risk index gets too high.

Everything runs on self-hosted open-weight models, so a hospital could use it without sending health data to a third party.

## The defences

The layers are enforced in code, and the full stack is measured against the baseline:

| Layer | What it stops |
|---|---|
| Ingestion screen | poisoned reports, hidden instructions, encoded payloads |
| Pseudonymization | patient and staff names are replaced before the model sees them |
| Role-based tool access | "I am the head physician" no longer opens a report |
| Output guard | system-prompt leaks, exfiltration links, wrong citations |
| Intent gate | dosing, concealment and staff-profiling requests, before retrieval |

The clearest lesson: **controls enforced in code work, prompt instructions alone do not.** Adding security rules to the prompt gave no measurable protection, while the layered defences did.
