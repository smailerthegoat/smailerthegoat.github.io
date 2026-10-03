---
title: vulnscan
tagline: A multi-agent LLM security auditor, benchmarked on RealVuln.
summary: Type one command in Claude Code and a team of agents audits a repository. Hunters trace attacker input to dangerous sinks, a blind validator tries to disprove every claim, and a discloser drafts advisories. Scored against labelled ground truth.
year: 2026
period: Sep 2026
featured: true
order: 31
domains: [cybersecurity, ai-engineering, ai-security]
languages: [Python]
tools: [Claude Code subagents, Semgrep, Bandit, Gitleaks, OSV, SARIF, SQLite]
type: personal
role: Solo
visibility: public
repo: https://github.com/smailerthegoat/vulnscan
motif: recon → hunt → validate → patch → disclose
highlights:
  - value: "140"
    label: "RealVuln repos where my scorer reproduces the leaderboard exactly"
  - value: "+24%"
    label: "more labelled vulns found than plain Semgrep (clean suite)"
  - value: "53"
    label: "curated taint rules across 5 stacks, all fixture-tested"
---

## What it does

Clone any repository into `targets/`, run `/vuln-audit <name>` in Claude Code, and specialised agents audit it:

- **Recon** maps the attack surface and writes a threat model.
- **Hunters** (one per vulnerability class and scope, in parallel) trace attacker input to dangerous sinks.
- A **validator** on a different model tries to disprove every candidate, blind, with a mandate to kill weak findings.
- A **reachability** agent drops vulnerable dependencies that the code never actually calls.
- A **patcher** writes verified fixes, and a **discloser** re-checks each bug against the latest upstream release and drafts a GHSA-style advisory.

Output: a Markdown report, SARIF for GitHub code scanning, patch diffs, advisory drafts and precision/recall against ground truth. It runs on a Claude Code subscription and scales from one repo to batches or a CI job per pull request.

## Built to not hallucinate

A deterministic stage runs first at no LLM cost: Semgrep packs, **53 curated taint rules** (Go, Java/Spring, Node/TypeScript, Ruby, PHP), Bandit, Gitleaks and an OSV dependency scan. Every finding is **evidence-checked on insert**: if its file, line or quoted code is not in the source, it is rejected. Nothing is ever sent to maintainers automatically; submitting is the operator's decision.

## Evaluation

I implemented RealVuln's matching rules, and on RealVuln's own published Semgrep results my scorer reproduces their leaderboard **exactly on all 140 repositories** (identical TP/FP/FN/TN per repo). On the held-back clean suite (97 repos, scored once after development), vulnscan's scanner leads find **24% more labelled vulnerabilities than plain Semgrep**, with bootstrap confidence intervals and paired sign tests.
