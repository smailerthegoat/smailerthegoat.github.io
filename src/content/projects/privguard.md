---
title: PrivGuard
tagline: A privacy & security gateway for LLM apps, with the attacks that try to break it.
summary: Sits inline between users (or agents) and any LLM. Pseudonymizes personal data before it leaves, blocks prompt injections and secrets, checks answers for leaks and approves every agent tool call. Works in English, French and German.
year: 2026
period: Sep 2026
featured: true
order: 33
domains: [ai-security, cybersecurity, ml-engineering]
languages: [Python]
tools: [NumPy, Claude API, YAML policies]
type: personal
role: Solo
visibility: public
repo: https://github.com/smailerthegoat/privguard
motif: normalize → detect → pseudonymize → LLM → restore
highlights:
  - value: "0.98"
    label: "F1 on PII detection (1,186 entities, EN/FR/DE)"
  - value: "78% → 0%"
    label: "system-prompt leakage on a naive LLM with the filter"
  - value: "36% → 0%"
    label: "linkage re-identification with generalization"
  - value: "~1 ms"
    label: "median gateway overhead per request"
---

## How it works

```
user / agent ──► normalize ─► injection check ─► PII detection ─► policy ─► pseudonymize ──► LLM
           ◄── restore real values ◄── output filter (canary / leaked PII) ◄───────────────────┘
                 + PII-free audit log            + tool-call guard for agents
```

Real identities are replaced by realistic, consistent fakes before the prompt leaves the company. "Marie Dubois", "Mme Dubois" and her e-mail all map to the same fake person, and a fake IBAN still passes its checksum. The answer is checked for leaks and the real values are put back for the user.

## Modules

| Module | What it does |
|---|---|
| Multilingual PII detection | Regex candidates, checksum validation (Luhn, IBAN mod-97, French NIR, German Steuer-ID), context scoring, coreference |
| Pseudonymization | HMAC-keyed, per-session, reversible, format-preserving surrogates; k-anonymity-style generalization |
| Prompt-injection detection | Multilingual rules + a character n-gram TF-IDF / logistic regression classifier, run on de-obfuscated text |
| Policy engine | Role-based YAML rules with inheritance; fails closed |
| Agent tool guard | Tool allow-list, human approval, destination allow-list, data-flow check |
| Differential privacy | DP-SGD from scratch in NumPy, Rényi-DP accountant, membership-inference attack |

## Results

| Experiment | Result |
|---|---|
| Evasion (zero-width / homoglyph / full-width) | recall 0.00 / 0.45 / 0.60 without normalization → 1.00 with it |
| Prompt injection, held-out phrasings | F1: rules 0.84, classifier 0.72, combined 0.98 |
| DP-SGD, ε = 8 → 0.5 | membership-inference AUC 0.78 → 0.53 (near chance) |

The most interesting finding came from reading raw answers from real Claude models: Haiku never revealed a secret value, but **28 of its 55 refusals named what the system prompt contains**, telling an attacker exactly what to target next. Value-matching tests cannot see that. Lesson: keep secrets out of the system prompt entirely.
