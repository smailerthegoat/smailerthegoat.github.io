---
title: Javions
tagline: Decodes aircraft radio broadcasts and tracks them live on a map.
summary: Aircraft continuously broadcast their position, velocity and identity over ADS-B. Javions takes the raw samples from a software-defined radio, recovers the frames, decodes the messages, and draws the aircraft moving over OpenStreetMap. Written in Java, with no decoding library.
year: 2023
period: Feb – Jun 2023
order: 14
domains: [systems]
languages: [Java]
tools: [JavaFX, JUnit 5, OpenStreetMap]
type: academic
context: EPFL · CS-108 Practice of object-oriented programming
visibility: private
motif: samples → frames → messages → aircraft → map
highlights:
  - value: "277"
    label: "tests across the pipeline"
  - value: "0"
    label: "decoding libraries: CRC, CPR and Mercator written from the spec"
  - value: "6"
    label: "stages from raw radio samples to a moving aircraft"
---

## What it is

Aircraft continuously broadcast where they are, how fast they are going and who
they are, over a radio protocol called ADS-B. Javions listens to that and puts
the result on a map.

A software-defined radio produces a stream of raw signal samples. The program
recovers the message frames from that stream, decodes each one into a position,
a velocity or an identification, and builds up a picture of every aircraft
overhead. The interface draws them moving over OpenStreetMap, with a table
beside it, and selecting an aircraft in one highlights it in the other.

Written in Java with JavaFX for the interface. The decoding is written from the
specification rather than taken from a library: the checksum that says whether a
frame survived the air, the encoding that carries a position, and the projection
that turns it into a point on the map.
