---
title: CertCopilot
tagline: Agentic retrieval that drafts aircraft-cabin compliance matrices.
summary: An agentic RAG system that drafts regulatory compliance matrices for cabin modifications on large aeroplanes (EASA CS-25 and 14 CFR Part 25). The regulations are parsed into a rule tree and cross-reference graph, with no model calls, and every citation is checked.
year: 2026
period: "2026"
featured: true
order: 24
domains: [ai-engineering]
languages: [Python, Rust, TypeScript, Go, SQL]
tools: [LangGraph, FastAPI, PostgreSQL + pgvector, MCP, Azure (Bicep), k6]
type: personal
role: Solo
visibility: private
live: https://ca-certcopilot-staging.salmonmoss-35e58ddf.polandcentral.azurecontainerapps.io
motif: parse → graph → retrieve → verify → draft
highlights:
  - value: "15,462"
    label: "regulation nodes parsed into one rule tree"
  - value: "4,855"
    label: "cross-reference edges, parsed, zero LLM calls"
  - value: "16"
    label: "build stages, each with its own test gate"
---

## What it is

A **draft generator**, not an approval authority: it produces a compliance matrix that a certification engineer reviews, corrects and signs. The corpus is restricted to publicly published regulatory material, and anything representing internal practice is synthetic and labelled as such.

## Architecture

| Component | Language | Role |
|---|---|---|
| `certparse` | Rust | Rule-tree parser for eCFR XML and EASA Word documents, cross-reference extraction, chunking strategies |
| API & agents | Python | FastAPI service, LangGraph agents (scope, hunt, applicability, means of compliance), verification gate, evaluation harness |
| Load harness | Go | Streaming load and event-timing measurements |
| MCP servers | TypeScript | Corpus (read) and matrix (write) tools |
| Database | SQL | PostgreSQL + pgvector, recursive cross-reference traversal |
| Infra | Bicep | Azure infrastructure as code |

## Parsing instead of inferring

Graph-augmented retrieval is usually rejected on cost, because building the graph means asking a model to infer relationships from prose. Regulations state their references outright (`§ 25.785(j)`, *"paragraph (a)(1)(ii) of this section"*), so the edges are **parsed**. The commonest reference is *relative* and can only be resolved by knowing which node it was found in.

Both regulations get their own reader but emit the same rule-tree type, so everything downstream doesn't know which document it came from. EASA's version is the more valuable one despite arriving as Word markup: it interleaves each rule with its Acceptable Means of Compliance (311 AMC/GM blocks), which is the evidence half of a compliance matrix.

## Engineering discipline

Unit tests alone aren't treated as proof that a stage is done. Every stage adds integration, property-based (2,400 generated rule trees), stress and adversarial tests (truncated transfers, redirect loops, tampered documents that must fail loudly). Corpus documents are pinned by SHA-256 in a manifest, and a document whose bytes disagree is a failure, not an update. Three retrieval experiments (chunking strategies, reranking, graph expansion) are registered with measured outcomes in the design document.
