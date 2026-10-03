---
title: Namecoin
tagline: Decentralized domain-name registration on a custom blockchain, in Go.
summary: A Namecoin-like system where peers register domain names on a proof-of-work blockchain, with a built-in DNS server you can query with dig. Tested against misbehaving peers, including double spends, replayed transactions, domain theft, forged blocks and transaction spam.
year: 2025
period: Sep – Dec 2025
order: 11
domains: [decentralized, cybersecurity]
languages: [Go]
tools: [Proof-of-work, Gossip protocol, DNS over UDP, GitHub Actions]
type: academic
context: EPFL · CS-438 Decentralized Systems Engineering
team: Team of 4
role: Blockchain store, block validation, longest-chain rule & tests
visibility: private
motif: register → commit → reveal → mine → resolve
highlights:
  - value: "PoW"
    label: "consensus with longest-chain fork resolution"
  - value: ".bit"
    label: "names resolved by a DNS server on the chain"
  - value: "6"
    label: "attack scenarios tested, from double spends to deep reorgs"
---

## What it does

Nodes discover each other through a gossip protocol and maintain a shared blockchain. Users register domain names with a **commit–reveal** scheme (pre-commit a hash, then reveal the name) so a registration cannot be front-run, then update the IP a name points to. Domains expire after a configurable number of blocks.

The first node runs a **DNS server on UDP**, so standard tools can resolve names registered on the chain:

```bash
dig @127.0.0.1 -p 7777 example.bit TXT +short
```

Expired names return `NXDOMAIN`. Optional modes add congestion-based dynamic fees and a Bitcoin-like reward halving schedule. An interactive CLI launches a local network of miners and passive nodes.

## Built to resist misbehaving peers

In an open network, any peer can be Byzantine: it can lie, replay old messages or flood the others. The test suite plays those peers on purpose:

- **Double spends:** a user who keeps registering names cannot spend more than their balance.
- **Replay attacks:** per-sender nonces stop an old transaction from being accepted twice, and stay correct across network partitions and chain reorganisations.
- **Domain theft:** another node cannot take over a name before it expires.
- **Forged blocks:** a block with a wrong Merkle root or a hash that doesn't match its contents is rejected.
- **Transaction spam:** the network stays stable and still processes legitimate transactions while being flooded with invalid ones.
- **Deep reorganisations:** blocks that would rewrite history beyond a maximum reorg depth are refused.

## My part

- The blockchain store for Namecoin and its base data structures.
- The block validation strategy and transaction checks.
- The **longest-chain rule**: detecting forks and switching to the heaviest valid chain.
- Unit and integration tests for the above, plus review fixes.
