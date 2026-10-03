---
title: Multiplayer web apps in Scala
tagline: One framework, two games, and no networking code in either.
summary: Two multiplayer browser games, tic-tac-toe and memory, sharing one client and server framework. A game is written once as a state machine; the framework runs it on the server, pushes each player their own view over a websocket, and renders it in the browser. Scala 3, cross-compiled to the JVM and to the browser.
year: 2024
period: Jan – Feb 2024
order: 15
domains: [web, functional-programming]
languages: [Scala]
tools: [Scala.js, http4s, websockets, sbt, MUnit]
type: academic
context: EPFL · CS-214 Software construction
visibility: private
motif: state · events · a view per player
highlights:
  - value: "43"
    label: "tests, all passing"
  - value: "0"
    label: "lines of networking code in either game"
  - value: "1"
    label: "source set shared between server and browser"
---

## What it is

Two multiplayer browser games, tic-tac-toe and memory, built on a small
client and server framework they both share.

A game is written once as a state machine: the state, the events that change it,
and the view each player should see. The framework takes it from there, running
the machine on the server and sending every player their own view over a
websocket. Neither game contains any networking code.

Memory is the one that shows why a view belongs to a player rather than to the
game. You know which cards you turned over, and the other players see them face
down again a moment later.

Written in Scala 3, cross-compiled so that the same source builds for the server
and for the browser.
