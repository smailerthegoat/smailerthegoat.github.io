---
title: AI Security Bootcamp
tagline: My workbook from AISB, a 7-day intensive on securing AI systems.
summary: Hands-on exercises from the AI Security Bootcamp, covering LLM internals, AI control, jailbreaks and guardrails, model extraction, backdoors, adversarial ML and infrastructure threat modelling. I completed all of them.
year: 2026
period: Aug – Sep 2026
order: 20
domains: [ai-security, cybersecurity]
languages: [Python]
tools: [PyTorch, Hugging Face Transformers, OpenRouter, pytest]
type: bootcamp
context: AI Security Bootcamp (aisb.dev)
visibility: public
repo: https://github.com/smailerthegoat/aisb
motif: inference · training · infrastructure
highlights:
  - value: "7"
    label: "days, from tokenizers to GPU RowHammer"
  - value: "6"
    label: "content days, every exercise completed"
---

## What I worked through

**Day 1: LLM internals.** Tokenization, chat templates and special tokens as the boundary between instructions and data; logprobs as an attack surface; instruction hierarchies, prefill and control-token injection; prompt injection and RAG poisoning.

**Day 2: coding agents & AI control.** Coding-agent attack patterns, AI-control monitoring and adaptive evasion, control protocols (trusted monitoring, defer-to-trusted, resampling) and the safety–usefulness trade-off.

**Day 3: inference security.** Jailbreaking and why safety training is statistical, not structural; guardrails from keyword filters to LLM judges and linear probes; model extraction and knowledge-distillation attacks.

**Day 5: training & data security.** Surgical model editing, backdoors via fine-tuning and data poisoning, and undoing safety fine-tuning through refusal-direction ablation.

**Day 6: adversarial ML.** Gradient-based attacks on image classifiers, discrete and continuous adversarial optimization against language models, and watermark robustness.

**Day 7: infrastructure & threat modelling.** RAND security levels, MITRE ATLAS, container-toolkit trust boundaries and GPU RowHammer.

Exercises by AISB (CC BY-NC-SA 4.0); the solutions are mine.
