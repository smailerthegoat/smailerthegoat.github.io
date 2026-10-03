---
title: ImageFuzzer
tagline: Fuzzing libpng with AFL++, white-box and binary-only.
summary: Two fuzzing campaigns against libpng 1.2.51's decoder, instrumented with AddressSanitizer and binary-only in QEMU mode. 58 crashes were clustered down to one root cause, a stack-use-after-scope in the IDAT decompression path.
year: 2026
period: May 2026
order: 12
domains: [cybersecurity]
languages: [C]
tools: [AFL++, AddressSanitizer, QEMU mode, Docker, afl-tmin]
type: academic
context: EPFL · CS-412 Software Security
team: Team of 4
visibility: public
repo: https://github.com/Hassene26/cryptokidz-cs412-fuzzing-lab
motif: seed → mutate → crash → triage
highlights:
  - value: "58 → 1"
    label: "saved crashes clustered to a single root cause"
  - value: "4.3×"
    label: "compile-time instrumentation vs QEMU, sanitizer held constant"
  - value: "772"
    label: "edges found in the first 61 s (77.7% of the total)"
---

## Harness

The harness targets the decoder path that every real consumer of untrusted PNGs uses (`png_read_info` → transforms → `png_read_image` → `png_read_end`). A bug there is reachable by *sending someone a picture*. A persistent-mode variant reads bytes from AFL's shared memory instead of a file. Guards for environment problems return cleanly so that only real bugs count as crashes, and a dimension cap stops one-byte IHDR mutations from turning into out-of-memory noise.

We applied the AFL++ CRC-removal patch: without it, any mutation inside a chunk breaks its CRC and is rejected before reaching palette expansion or IDAT decompression, which is where libpng's historical CVEs live.

## Results

- **1-hour instrumented campaign** (afl-clang-fast + ASan): 58 saved crashes, 0 hangs. Replaying every crash and grouping by ASan summary showed a **single bug** reached through many paths: a **stack-use-after-scope in `png_inflate()`**. It is invisible without ASan, because the memory stays mapped. It matches no published libpng CVE.
- **Binary-only campaign** in QEMU mode (38 min). QEMU looked faster, but that came from ASan's slowdown on the instrumented build. With the sanitizer held constant, compile-time instrumentation is **~4.3× faster** (14,170 vs 3,322 execs/s).

We also mapped the real-world attack surface: browsers and server-side image pipelines such as ImageMagick.
