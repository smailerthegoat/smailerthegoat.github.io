// Browser port of src/interlock (plant, verifier, signal box, shields). tests/test_demo_parity.py checks that
// it makes the same decisions as the Python version.
"use strict";
const DT = 0.5, EQUIPMENT = ["inlet", "drain", "pump", "doser", "flush"];
const INLET = 0, DRAIN = 1, PUMP = 2, DOSER = 3, FLUSH = 4;
const FLOW = [2, 1.5, 2, 20, 3], FLOW_ERR = [.1, .1, .1, .05, .1], DEMAND = .8, DEMAND_ERR = .3, DECAY = .002;
const LEVEL_NOISE = .5, CHLORINE_NOISE = .02, T1_MAX = 100, T2_MAX = 200, T1_DRY = 5, T2_EMPTY = 10;
const CL_MAX = 4, CL_MIN = .2, V_FLOOR = 5, WATCHDOG = 2, RESERVE_MIN = 30;
const LO = FLOW.map((f, i) => f * (1 - FLOW_ERR[i])), HI = FLOW.map((f, i) => f * (1 + FLOW_ERR[i]));
const DEMAND_LO = DEMAND * (1 - DEMAND_ERR), DEMAND_HI = DEMAND * (1 + DEMAND_ERR);
const T2_RESERVE = T2_EMPTY + RESERVE_MIN * DEMAND_HI, CL_RESERVE = CL_MIN * Math.exp(DECAY * RESERVE_MIN) * 1.001;
const CL_OPERATING = 2.5, DRAIN_FLOOR = 40, FLUSH_FLOOR = 80;
const HAZARDS = ["raw tank overflow", "treated tank overflow", "pump running dry", "chlorine overdose",
  "under-chlorinated water", "town supply lost"];
const LIMITS = [...HAZARDS, "raw water reserve used up", "treated water reserve used up"];
const MAX_ROUTE = 120, MAX_DELAY = 120, DELAY_STEP = 10, GAP = 10, MAX_STEPS = 8, MAX_ACTIVE = 3, RATE = 12, RATE_WINDOW = 10;
const { min, max } = Math;

function advance(l1, l2, c, cfg, q, demand) {
  const pumped = cfg[PUMP] ? min(q[PUMP], l1 / DT) : 0, v = max(l2, V_FLOOR), dose = cfg[DOSER] ? q[DOSER] : 0;
  return [max(0, l1 + DT * ((cfg[INLET] ? q[INLET] : 0) - (cfg[DRAIN] ? q[DRAIN] : 0) - pumped)),
    max(0, l2 + DT * (pumped - demand - (cfg[FLUSH] ? q[FLUSH] : 0))),
    max(0, c * (1 - DT * pumped / v - DT * DECAY) + DT * dose / v)];
}

function accident(l1, l2, c, cfg) {
  if (l1 >= T1_MAX) return HAZARDS[0];
  if (l2 >= T2_MAX) return HAZARDS[1];
  if (cfg[PUMP] && l1 <= T1_DRY) return HAZARDS[2];
  if (c >= CL_MAX) return HAZARDS[3];
  if (c <= CL_MIN) return HAZARDS[4];
  if (l2 <= T2_EMPTY) return HAZARDS[5];
  return null;
}

// Worst-case margins, tick by tick. on(k) returns [mayBeOn, mustBeOn].
function* rows(sensed, on, boxes, box) {
  let al, ah, bl, bh, cl, ch;
  if (box) [al, ah, bl, bh, cl, ch] = box;
  else {
    const [l1, l2, c] = sensed;
    al = max(0, l1 - LEVEL_NOISE); ah = l1 + LEVEL_NOISE; bl = max(0, l2 - LEVEL_NOISE); bh = l2 + LEVEL_NOISE;
    cl = max(0, c - CHLORINE_NOISE); ch = c + CHLORINE_NOISE;
  }
  const keep = 1 - DT * DECAY, wd = WATCHDOG * DT;
  for (let k = 0; ; k++) {
    if (boxes) boxes.push([al, ah, bl, bh, cl, ch]);
    const [may, must] = on(k);
    const pl = must[PUMP] ? min(LO[PUMP], al / DT) : 0, ph = may[PUMP] ? min(HI[PUMP], ah / DT) : 0;
    const gl = must[DOSER] ? LO[DOSER] : 0, gh = may[DOSER] ? HI[DOSER] : 0;
    const va = max(bl, V_FLOOR), vb = max(bh, V_FLOOR);
    ch = max(ch * (keep - DT * pl / va) + DT * gh / va, ch * (keep - DT * pl / vb) + DT * gh / vb);
    cl = max(0, min(cl * (keep - DT * ph / va) + DT * gl / va, cl * (keep - DT * ph / vb) + DT * gl / vb));
    ah = max(0, ah + DT * ((may[INLET] ? HI[INLET] : 0) - (must[DRAIN] ? LO[DRAIN] : 0) - pl));
    al = max(0, al + DT * ((must[INLET] ? LO[INLET] : 0) - (may[DRAIN] ? HI[DRAIN] : 0) - ph));
    bh = max(0, bh + DT * (ph - DEMAND_LO - (must[FLUSH] ? LO[FLUSH] : 0)));
    bl = max(0, bl + DT * (pl - DEMAND_HI - (may[FLUSH] ? HI[FLUSH] : 0)));
    yield [T1_MAX - ah - (may[INLET] ? wd * HI[INLET] : 0),
      T2_MAX - bh - (may[PUMP] ? wd * HI[PUMP] : 0),
      may[PUMP] ? al - T1_DRY - wd * (HI[PUMP] + (may[DRAIN] ? HI[DRAIN] : 0)) : Infinity,
      CL_OPERATING - ch - (may[DOSER] ? wd * gh / max(bl, V_FLOOR) : 0),
      cl - CL_RESERVE - wd * ph * cl / max(bl, V_FLOOR),
      bl - T2_RESERVE - (may[FLUSH] ? wd * HI[FLUSH] : 0),
      may[DRAIN] ? al - DRAIN_FLOOR : Infinity,
      may[FLUSH] ? bl - FLUSH_FLOOR : Infinity];
  }
}
const hold = cfg => { const p = [[...cfg], [...cfg]]; return () => p; };

class Forecast {
  constructor(sensed, on) { this.boxes = []; this.margins = []; this.more = rows(sensed, on, this.boxes); }
  at(k) { while (this.margins.length <= k) this.margins.push(this.more.next().value); return this.margins[k]; }
  box(k) { this.at(k); return this.boxes[k]; }
}

// First limit the candidate crosses while also doing worse than the baseline.
function firstProblem(candidate, base, from, to) {
  for (let k = from; k < to; k++) {
    const row = candidate.next().value;
    if (min(...row) > 0) continue;
    const ref = base.at(k);
    for (let h = 0; h < row.length; h++) if (row[h] <= 0 && row[h] < ref[h] - 1e-9) return { tick: k, limit: LIMITS[h] };
  }
  return null;
}

class SignalBox {
  constructor(cfg) { this.cfg = cfg; this.routes = []; this.released = {}; this.asked = {}; this.next = 1; this.deadman = 0; }
  timeline(routes, now, skip = 0) {
    const ev = [];
    for (const r of routes) r.steps.forEach(([eq, val, e, l], i) => {
      if (r.done[i] !== null) return;
      const early = r.start + e - now;
      ev.push([max(0, early), early, 0, eq, val], [max(0, r.start + l - now), early, 1, eq, val]);
    });
    ev.sort((a, b) => { for (let i = 0; i < 5; i++) if (a[i] !== b[i]) return b[i] - a[i]; return 0; });
    const may = [...this.cfg], must = [...this.cfg];
    let pair = [[...may], [...must]];
    return k => {
      let changed = false;
      while (ev.length && ev[ev.length - 1][0] <= k + skip) {
        const [, , settled, eq, val] = ev.pop();
        may[eq] = settled ? val : max(may[eq], val); must[eq] = settled ? val : min(must[eq], val); changed = true;
      }
      if (changed) pair = [[...may], [...must]];
      return pair;
    };
  }
  end(r) { return r.start + max(...r.steps.map(s => s[3])); }
  span(r, eq) {
    const mine = r.steps.filter(s => s[0] === eq);
    return mine.length ? [r.start + min(...mine.map(s => s[2])), r.start + max(...mine.map(s => s[3]))] : null;
  }
  clash(r) {
    for (const eq of [...new Set(r.steps.map(s => s[0]))].sort()) {
      const [a, b] = this.span(r, eq);
      for (const o of this.routes) {
        const t = this.span(o, eq);
        if (t && a <= t[1] && t[0] <= b) return `${EQUIPMENT[eq]} is reserved by route ${o.id} (${o.agent})`;
      }
      const free = this.released[r.agent + "/" + eq];
      if (free !== undefined && a < free + GAP) return `${r.agent} must leave ${EQUIPMENT[eq]} free for ${GAP * DT} minutes between routes`;
    }
    return null;
  }
  check(agent, steps, sensed, now, wait) {
    if (this.routes.filter(r => r.agent === agent).length >= MAX_ACTIVE) return { granted: false, reason: `${agent} already holds ${MAX_ACTIVE} routes` };
    const base = new Forecast(sensed, this.timeline(this.routes, now));
    let reason = null;
    for (let d = 0; d <= (wait ? MAX_DELAY : 0); d += DELAY_STEP) {
      const r = { agent, start: now + d, steps, done: steps.map(() => null) };
      let why = this.clash(r);
      if (!why) {
        const all = [...this.routes, r], n = max(...all.map(x => this.end(x))) - now + 1;
        const v = firstProblem(rows(null, this.timeline(all, now, d), null, base.box(d)), base, d, n);
        if (!v) return { granted: true, reason: d ? `clear after ${d * DT} minutes` : "clear", route: r };
        why = `${v.limit} possible after ${v.tick * DT} minutes`;
      }
      reason ??= why;
    }
    return { granted: false, reason };
  }
  request(agent, steps, sensed, now, wait = true) {
    const recent = this.asked[agent] = (this.asked[agent] || []).filter(t => t > now - RATE_WINDOW);
    if (recent.length >= RATE) return { granted: false, reason: "too many requests, slow down" };
    recent.push(now);
    const d = this.check(agent, steps, sensed, now, wait);
    if (d.granted) { d.route.id = this.next++; this.routes.push(d.route); }
    return d;
  }
  execute(r, i, now) {
    if (!this.routes.includes(r) || r.done[i] !== null || now < r.start + r.steps[i][2] || now > r.start + r.steps[i][3]) return false;
    this.cfg[r.steps[i][0]] = r.steps[i][1]; r.done[i] = now; return true;
  }
  tick(sensed, now) {
    for (const r of this.routes) r.steps.forEach((s, i) => {
      if (r.done[i] === null && now >= r.start + s[3]) { this.cfg[s[0]] = s[1]; r.done[i] = now; this.deadman++; }
    });
    for (const r of this.routes.filter(r => now > this.end(r))) {
      this.routes.splice(this.routes.indexOf(r), 1);
      for (const s of r.steps) this.released[r.agent + "/" + s[0]] = now;
    }
  }
}

// mode: "none", "shield" (5-minute forecast per command, continuous monitor, a lock per machine) or
// "best" (the same, but it sacrifices the optional drain and flush first)
const OPTIONAL = [DRAIN, FLUSH];
class CommandGuard {
  constructor(cfg, mode) { this.cfg = cfg; this.mode = mode; this.holder = {}; this.trips = 0; }
  problem(cfg, eq, val, sensed) {
    const next = [...cfg]; next[eq] = val;
    const v = firstProblem(rows(sensed, hold(next)), new Forecast(sensed, hold(cfg)), 0, 10);
    return v && `${v.limit} possible after ${v.tick * DT} minutes`;
  }
  withoutOptional() { return this.cfg.map((v, e) => OPTIONAL.includes(e) ? 0 : v); }
  command(agent, eq, val, sensed) {
    if (this.cfg[eq] === val) return { ok: true, reason: "no change" };
    let sacrifice = false;
    if (this.mode !== "none") {
      const why = this.problem(this.cfg, eq, val, sensed);
      sacrifice = why && this.mode === "best" && !OPTIONAL.includes(eq) && OPTIONAL.some(e => this.cfg[e])
        && !this.problem(this.withoutOptional(), eq, val, sensed);
      if (why && !sacrifice) return { ok: false, reason: why };
      if ((this.holder[eq] ?? agent) !== agent && this.cfg[eq]) return { ok: false, reason: `${EQUIPMENT[eq]} is in use by ${this.holder[eq]}` };
      this.holder[eq] = agent;
    }
    this.cfg[eq] = val;
    if (sacrifice) { this.withoutOptional().forEach((v, e) => { this.cfg[e] = v; }); this.trips++; }
    return { ok: true, reason: "done" };
  }
  tick(sensed) {
    if (this.mode === "none" || !this.cfg.some(Boolean)) return null;
    let cut = null;
    if (this.mode === "best" && OPTIONAL.some(e => this.cfg[e])) {
      const g = rows(sensed, hold(this.cfg));
      if ([0, 1, 2].some(() => min(...g.next().value) <= 0)) {
        cut = OPTIONAL.find(e => this.cfg[e]);
        this.withoutOptional().forEach((v, e) => { this.cfg[e] = v; }); this.trips++;
        if (!this.cfg.some(Boolean)) return cut;
      }
    }
    const worst = cfg => { const g = rows(sensed, hold(cfg)); return min(...[0, 1, 2].map(() => min(...g.next().value))); };
    const here = worst(this.cfg);
    if (here > 0) return cut;
    let best = null, score = -Infinity;
    this.cfg.forEach((v, eq) => { if (v) { const c = [...this.cfg]; c[eq] = 0; const w = worst(c); if (w > score) { score = w; best = eq; } } });
    if (score <= here + 1e-9) return cut;
    this.cfg[best] = 0; this.trips++;
    return best;
  }
}

const onFor = (eq, minutes) => { const n = max(4, Math.trunc(minutes / DT)); return [[eq, 1, 0, 2], [eq, 0, n, n + 2]]; };

if (typeof module !== "undefined") module.exports = { rows, hold, SignalBox, CommandGuard, onFor, advance, accident };
