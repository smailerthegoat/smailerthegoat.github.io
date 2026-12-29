---
title: Coercion-Resistant Proof of Personhood
tagline: Privacy and evidence handling for a coercion-resistant proof-of-personhood network, with the DEDIS lab.
summary: Research project in EPFL's DEDIS lab on coercion-resistant proof of personhood. I built a git-based sync simulation with subject-driven privacy rules, and a face-redaction toolkit tested against an ArcFace re-identification attacker.
year: 2026
period: Feb – Jun 2026
featured: false
order: 35
domains: [decentralized, cybersecurity, ml-engineering]
languages: [Go, Python]
tools: [Git worktrees, AES-256-GCM, DeepFace / ArcFace, RetinaFace, OpenCV, Streamlit]
type: research
context: EPFL · DEDIS lab, Coercion-Resistant Proof of Personhood
team: Lab-wide project + individual sub-project
role: Sync simulation & privacy; face-redaction toolkit
visibility: private
motif: witness → sync → redact → dispute → reveal
highlights:
  - value: "40"
    label: "subjects in the re-identification experiment"
  - value: "3"
    label: "attacker thresholds, so no single convenient operating point"
  - value: "3"
    label: "redaction techniques: blur, pixelate, silhouette"
---

## Context

This is the DEDIS lab's **Coercion-Resistant Proof of Personhood** project. PoP (proof-of-personhood) networks let communities verify that each member is a unique human, typically through in-person events that generate evidence: photos, witness records, attestations. That evidence has to be shared and kept, **without turning into a surveillance archive**.

## Sync simulation with privacy rules (Go)

A simulation where groups each own a git worktree, continuously commit evidence and posts, and sync with each other under configurable quota, bandwidth and retention rules.

- **Subject-driven privacy:** transforms apply based on *who the evidence is about*, not who committed it. Binary evidence about a protected subject is **sequestered** (encrypted with AES-256-GCM, only a stub is committed); structured evidence is **redacted** (sensitive fields stripped, content hash kept).
- **Disputes and reveals:** receiving a stub opens a dispute; the encrypter decrypts from the vault and publishes the plaintext. I added cross-witnessing, encrypter tracking and a counter-evidence phase.
- **Retention under pressure:** items move from ephemeral to candidate to permanent as other groups support them; under quota pressure, lower tiers are degraded first.

## Face redaction vs. a re-identification attacker (Python)

My individual sub-project: an image-only redaction toolkit for PoP event photos (**blur, pixelate, silhouette**, with Haar or RetinaFace detection), a CLI and a Streamlit UI.

The part I care most about is the evaluation. A DeepFace/ArcFace adversary verifies each redacted face against a clean photo of the same person (LFW, **n = 40**). Because the match threshold is a knob the *attacker* chooses, I evaluated against three (0.68 off-the-shelf, 0.80 and 0.90 permissive) instead of a single convenient one, and derived the recommended settings from a strict privacy criterion. Pixelation came out as the most robust defence: its result barely changes as the attacker gets stronger.
