---
title: Applied Cryptography Attacks
tagline: Recovering keys from cryptography that is almost right.
summary: Eight attacks on realistic cryptographic mistakes, from slightly short signature nonces to RSA keys generated too fast. Each one talks to a live server and recovers the secret with lattice reduction, Coppersmith's method or classic discrete-log techniques.
year: 2026
period: Oct 2026
order: 16
domains: [cybersecurity]
languages: [Python]
tools: [SageMath, LLL, Coppersmith's method, PyCryptodome]
type: academic
context: ETH Zürich · Information Security Lab
role: Solo
visibility: private
motif: small leak → lattice → LLL → private key
highlights:
  - value: "8"
    label: "attacks, each against a live challenge server"
  - value: "9 bits"
    label: "missing from each nonce, enough to recover a P-521 signing key"
  - value: "85"
    label: "signatures needed to do it"
---

## Lattice attacks

- **Schnorr with leaked nonce lengths (P-192).** The server archives its nonces encrypted, but the ciphertext length shows which ones are short. Seventy of those signatures give the signing key through the Hidden Number Problem.
- **Schnorr on P-521.** The nonce is built from whole 32-byte blocks, so it comes out 9 bits too short for this curve. 85 signatures are enough to recover the key.
- **Knapsack encryption.** A low-density subset-sum problem, solved directly with LLL.

## Coppersmith's method

- **RSA one-time password.** With exponent 3 and a predictable message around the code, the unknown 36 bytes are a small root of a polynomial.
- **"Optimized" RSA keys.** A key generator that takes a shortcut fixes part of each prime. That is enough to factor the 1024-bit modulus and forge signatures.
- **Crypto casino.** A poker server draws its cards from a Blum Blum Shub generator. Part of the seed is public; recovering the rest predicts every hand.

## Elliptic curves and discrete logs

- **Noisy key leak (P-256).** The challenge: a server leaks its private key once, with six bits flipped at unknown positions. The solution: split the errors into the upper and lower half of the key, and find both with a meet-in-the-middle search against the public key.
- **Encrypted discrete log.** Group elements are only visible in encrypted form, but the multiplication oracle still reveals the group order by binary search. Pohlig–Hellman does the rest.

The common thread: **a small leak or a convenient shortcut is often enough to lose the whole key**.
