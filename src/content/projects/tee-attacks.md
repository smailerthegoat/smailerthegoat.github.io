---
title: Breaking & Hardening TEEs
tagline: Page-fault side channels, and attacks on a GPU trusted execution environment.
summary: Two sides of confidential computing. I recovered ECC and RSA secret keys from nothing but the memory pages a program touches, then attacked a simulated GPU enclave built to protect AI models and user data, and fixed its protocol so the attacks fail.
year: 2026
period: Nov 2026
order: 36
domains: [cybersecurity, ai-security]
languages: [Python]
tools: [PyCryptodome, AES-GCM, EdDSA, objdump]
role: Solo
visibility: private
motif: page faults → control flow → secret key
highlights:
  - value: "15 / 15"
    label: "secret keys recovered, each from a single execution"
  - value: "3"
    label: "algorithms broken: double-and-add, NAF and windowed RSA"
  - value: "4"
    label: "hypervisor attacks built, then the protocol hardened"
---

## Page-fault side channels

A trusted execution environment hides a program's memory, but the operating system still handles its page faults. An attacker who sees only **which pages are touched, in which order**, can rebuild the secret-dependent control flow:

- **ECC, double-and-add:** a point addition happens only when the key bit is 1, so the page sequence spells out the key.
- **ECC, non-adjacent form:** the same idea with three digits (−1, 0, 1), told apart by the page each call comes from.
- **RSA, fixed window:** the executed code is identical for every key, but the lookup-table page reveals four exponent bits at a time.

Address randomization does not help: the attacks locate the binary from the trace itself and work with relative offsets.

## Attacking a GPU enclave for AI

Confidential GPUs let a provider run a model on someone else's machine without exposing its **weights**, or the user's data. Here the provider loads encrypted weights and a guest sends encrypted work, all through a **malicious hypervisor** that can read, drop, reorder and replay messages. Without breaking any cryptography, I used it to:

- recover the guest's secret inputs from intermediate results;
- steer computations to chosen results without being detected, by redirecting outputs, moving ciphertexts between slots and replaying old acknowledgements.

## Hardening it

- **Every intermediate result is encrypted**, not just the final output, so values computed from the inputs or the model weights no longer leak.
- **AES-GCM associated data** ties each ciphertext to its slot, so it cannot be moved.
- **Key rotation** on every reset makes messages from an earlier run useless.
- **Acknowledgement checks** reject replayed replies.
