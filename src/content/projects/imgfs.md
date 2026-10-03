---
title: ImgFS
tagline: An image-based file system in C, inspired by Facebook's Haystack.
summary: A command-line tool and multithreaded web server for storing and serving images from a single file. It handles deduplication by SHA-256, lazy resizing into several resolutions, and a hand-written socket and HTTP layer.
year: 2024
period: Feb – Jun 2024
order: 13
domains: [systems]
languages: [C]
tools: [POSIX sockets, pthreads, libvips, OpenSSL (SHA-256), json-c, AddressSanitizer]
type: academic
context: EPFL · CS-202 Systems Programming project
team: Team of 2
role: CLI commands, insert/dedup, socket layer & HTTP parsing
visibility: private
motif: create · insert · read · list · delete
highlights:
  - value: "7"
    label: "project steps, all completed"
  - value: "1"
    label: "file holding every image and its metadata"
---

## The idea

Facebook's Haystack stores billions of photos by packing many images into one large file with an in-memory index, instead of one file per image. ImgFS is a small version of that:

- **CLI:** `create`, `list`, `insert`, `read`, `delete` on an imgFS file.
- **Deduplication:** images are identified by SHA-256; inserting the same content twice stores it once.
- **Lazy resizing:** thumbnail and small resolutions are generated (with libvips) only when first requested, then kept.
- **Web server:** a multithreaded HTTP server over a hand-written socket layer, with a JSON listing endpoint.
