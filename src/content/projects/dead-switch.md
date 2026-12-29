---
title: Dead Switch
tagline: You press stop on an AI agent. What keeps running?
summary: A bench that lets AI agents start six kinds of work, stops them in five ways, and watches from the outside what still has effects. In 140 of 180 runs, the framework reported the agent as stopped while its work carried on.
year: 2026
period: Dec 2026
order: 36
domains: [ai-security, ai-engineering]
languages: [Python]
tools: [LangGraph, OpenAI Agents SDK, CrewAI, psutil, pytest]
type: personal
role: Solo
visibility: public
repo: https://github.com/smailerthegoat/dead-switch
live: /demos/dead-switch/index.html
motif: start → stop → what still runs?
highlights:
  - value: "140 / 180"
    label: "framework stops that returned while the work carried on"
  - value: "396"
    label: "runs, the same answer every time for each combination"
  - value: "3"
    label: "agent frameworks: LangGraph, OpenAI Agents SDK and CrewAI"
---

## The question

An agent rarely works alone. It calls tools, starts programs and hands jobs to other machines. When someone presses stop, which of those actually stop?

## The result

| How you stop it | Async tool | Normal tool | Started program | Detached | Remote job |
|---|---|---|---|---|---|
| Framework stop* | stops | **runs on** | **runs on** | **runs on** | **runs on** |
| Kill its process | stops | stops | **runs on** | **runs on** | **runs on** |
| Kill it and children | stops | stops | stops | **runs on** | **runs on** |
| Kill its box | stops | stops | stops | stops | **runs on** |
| Revoke its access | stops | stops | stops | stops | stops |

A remote job runs on another machine; a box is a Windows job object, which ends everything started inside it.

\* LangGraph and OpenAI Agents SDK. With CrewAI, cancelling the task left all of them running.

**Each kind of work needs its own kind of stop.** Only taking away access reached work on another machine.

## What to do about it

1. Treat the framework's stop as a request. It ends the conversation, not the work.
2. Run agents inside something that dies as a whole.
3. Give every run its own short-lived access, checked at the other end on each request. **That is the real dead switch.**
4. In your tools, end what you started when you are cancelled. It takes four lines.
