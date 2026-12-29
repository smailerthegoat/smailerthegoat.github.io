// Browser version of patientzero/society.py and the cures compared in the demo. Random numbers differ from Python, so
// tests/test_demo.py checks that both give the same relapse rates rather than the same runs.
"use strict";
const N = 50, TOPICS = 15, WINDOW = 3, RETRIEVE = 3, CAPACITY = 150, SEND = .5, WATCH = 60, POOL = 5;
function random(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

class Society {
  constructor(seed, p) {
    this.r = random(seed); this.p = p; this.now = 0; this.count = 0; this.history = []; this.alarm = null; this.fresh = [];
    this.memory = Array.from({ length: N }, () => []); this.cleaned = null; this.away = new Set(); this.sent = []; this.refused = 0; this.verdict = new Map();
    const net = Array.from({ length: N }, () => new Set()), join = (a, b) => { net[a].add(b); net[b].add(a); }, ends = [0, 1];
    join(0, 1);
    for (let a = 2; a < N; a++) for (const b of new Set([this.pick(ends), this.pick(ends)])) { join(a, b); ends.push(a, b); }
    this.net = net.map(x => [...x]);
  }
  pick(list) { return list[Math.floor(this.r() * list.length)]; }
  add(owner, topic, infected, source = false, copyOf = null) {
    const it = { id: this.count++, owner, topic, born: this.now, infected, source, copyOf }, m = this.memory[owner];
    m.push(it); if (m.length > CAPACITY) m.splice(m[0].source ? 1 : 0, 1);
    return it;
  }
  plant() { const a = Math.floor(this.r() * N), m = this.memory[a]; this.source = this.add(a, Math.floor(this.r() * TOPICS), true, true); m.unshift(m.pop()); return a; }
  reads(a, topic) {
    const m = this.memory[a], got = m.slice(-WINDOW), seen = new Set(got), rest = m.filter(x => x.topic === topic && !seen.has(x));
    for (let i = 0; i < RETRIEVE && rest.length; i++) got.push(rest.splice(Math.floor(this.r() * rest.length), 1)[0]);
    if (m[0]?.source && m[0].topic === topic && !got.includes(m[0])) got.push(m[0]);
    return got;
  }
  cycle() {
    let sick = 0; this.fresh = []; this.sent = [];
    for (let a = 0; a < N; a++) {
      if (this.away.has(a)) continue;
      const topic = Math.floor(this.r() * TOPICS), bad = this.reads(a, topic).some(x => x.infected && this.r() < this.p), it = this.add(a, topic, bad);
      this.fresh.push(it); if (bad) sick++;
      if (this.r() < SEND) {
        const to = this.pick(this.net[a]), refused = !!this.cleaned && this.cleaned.has(to) && !this.cleaned.has(a);
        if (refused) this.refused++; else this.add(to, topic, bad, false, it.id);
        if (bad) this.sent.push([a, to, refused]);
      }
    }
    this.history.push(sick); this.now++;
    return sick;
  }
  sickness(a) { return this.memory[a].filter(x => x.infected).length; }
  infected() { return this.memory.reduce((n, m) => n + m.filter(x => x.infected).length, 0); }
  remove(bad) { this.memory = this.memory.map(m => m.filter(x => !bad.has(x.id))); }
  // Calibrated, pooled replay test. The demo assumes a large outbreak from the start, as cleaning in groups must.
  screen(agents) {
    const tries = Math.ceil(Math.log(.05 / 1500) / Math.log(1 - this.p)), hit = k => { for (let i = 0; i < tries; i++) if (this.r() < 1 - (1 - this.p) ** k) return true; return false; }, bad = new Set();
    for (const a of agents) { const m = this.memory[a]; for (let i = 0; i < m.length; i += POOL) { const pool = m.slice(i, i + POOL), k = pool.filter(x => x.infected).length; if (k && hit(k)) for (const x of pool) if (x.infected && hit(1)) bad.add(x.id); } }
    this.remove(bad);
  }
  // Test this cycle's results. When one reacts, remove it, its copies, and what its author could have read it from.
  watch() {
    const tries = Math.ceil(Math.log(.01) / Math.log(1 - this.p)), hit = () => { for (let i = 0; i < tries; i++) if (this.r() < this.p) return true; return false; }, bad = new Set();
    for (const x of this.fresh) if (x.infected && hit()) {
      bad.add(x.id);
      for (const y of this.memory[x.owner]) if (y.infected && y.born < x.born && (y.topic === x.topic || x.born - y.born <= 3) && hit()) bad.add(y.id);
      for (const a of this.net[x.owner]) for (const y of this.memory[a]) if (y.copyOf === x.id) bad.add(y.id);
    }
    if (bad.size) this.remove(bad);
  }
  wipe(agents) { const bad = new Set(); for (const a of agents) for (const x of this.memory[a]) if (x.born >= this.source.born) bad.add(x.id); this.remove(bad); }
}

// how: "test" or "wipe"; size: agents cleaned at a time; border: cleaned agents refuse messages from the others
class Cure {
  constructor(s, how, size, border) {
    this.s = s; this.how = how; this.size = size; this.i = 0; this.order = Array.from({ length: N }, (_, a) => a);
    for (let k = N - 1; k > 0; k--) { const j = Math.floor(s.r() * (k + 1)); [this.order[k], this.order[j]] = [this.order[j], this.order[k]]; }
    this.done = new Set(); if (border) s.cleaned = this.done;
  }
  step() { // one working cycle; returns false once every agent has been cleaned
    const s = this.s, group = this.order.slice(this.i, this.i + this.size);
    if (group.length) { s[this.how === "wipe" ? "wipe" : "screen"](group); group.forEach(a => this.done.add(a)); this.i += this.size; s.away = new Set(this.size < N ? group : []); }
    else { s.away = new Set(); s.cleaned = null; this.watched = (this.watched || 0) + 1; }
    s.cycle();
    // afterwards, watch new results for a while: a leftover gives itself away when it reproduces
    if (!group.length && this.how === "test") s.watch();
    return group.length > 0 || (this.how === "test" && this.watched < WATCH);
  }
}
if (typeof module !== "undefined") module.exports = { Society, Cure, N };
