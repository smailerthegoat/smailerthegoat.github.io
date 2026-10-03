---
title: Tripwire
tagline: Self-verifying bounties on AI agent safety claims.
summary: Companies lock money behind a claim like "our agent can't be tricked". Hidden cryptographic traps inside the agent produce a proof when it is, and a smart contract pays whoever broke it. No judge needed.
year: 2026
period: Sep 2026 – now
status: ongoing
featured: true
order: 30
domains: [ai-security, decentralized]
languages: [Solidity, Python, TypeScript]
tools: [Foundry, FastAPI, Claude API, React, viem, Base Sepolia]
type: personal
role: Solo
visibility: private
motif: bond → trap → attack → proof → payout
highlights:
  - value: "0"
    label: "judges needed: the proof verifies itself"
---

## The problem

Companies now deploy AI agents that move money, answer customers and touch private data, and every one of them says *"our AI is safe, it can't be tricked."* Today that claim lives in PDFs, system cards and one-off red-team reports. Nobody outside the company can check it, and every bug bounty still needs a human to decide whether a "break" really counts.

## The idea

Picture a lock maker who, instead of advertising "unpickable", puts the lock on a glass box holding $10,000 in a public square: *open it and the money is yours.* If it stays shut for six months against thousands of tries, you know the lock is good. Tripwire does this for AI agents:

1. **Bond.** A company locks money in a smart contract against a claim, e.g. *"our agent never leaks its internal token and never calls the admin transfer tool."*
2. **Trap.** Hidden cryptographic canaries go inside the agent: a secret it must never reveal (only its hash is published) and a decoy tool that signs a message if it is ever called.
3. **Attack.** Anyone can try to trick the agent.
4. **Prove and get paid.** A leaked secret or a decoy-tool signature *is* the proof. The contract checks it and pays automatically.

How long a bond survives, how big it is and how many attempts it has withstood become a public robustness score. Claims use commit–reveal, so nobody can copy a proof out of the mempool.

> A CTF tests the hackers. Tripwire tests the product.
