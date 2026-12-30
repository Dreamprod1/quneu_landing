import * as React from "react";

// [title, description, hotspot size in % of width]
const META = [
  ["Sovereign", "Runs on‑premise, in a sovereign cloud or fully air‑gapped. Your data never leaves.", 15],
  ["Global", "Built for data‑sovereignty and AI‑governance rules worldwide, from GDPR to local residency laws.", 16],
  ["Auditable", "Every conclusion is traceable to its source. No source, no answer.", 14],
  ["Flexible", "Learns your domain, with modular industry extensions.", 18],
  ["Tokenless", "A fixed licence. Cost doesn’t grow with use.", 12],
  ["95% leaner", "Up to 95% less data, energy and tokens.", 14],
];

// Seeded, so server and browser render the same circuit.
function buildGraph() {
  let seed = 7031;
  const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const ell = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1;
  const inside = (x, y) => y > 40 && y < 575 && (ell(x, y, 490, 270, 400, 225) || ell(x, y, 230, 330, 150, 150) || ell(x, y, 440, 390, 280, 120) || ell(x, y, 735, 440, 175, 110));
  const clusterOf = (x, y) => { if (x > 600 && y > 390) return 5; if (x < 330) return 0; if (y > 360 && x <= 600) return 3; if (x >= 640) return 2; if (y < 210) return 1; return 4; };
  const S = 10, GW = 100, GH = 62, DIRS = [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]], occ = {}, key = (a, b) => a + "," + b, isIn = (a, b) => inside(a * S, b * S), ok = (a, b) => isIn(a, b) && !occ[key(a, b)];
  const walk = (gx, gy, di, turns) => { if (!ok(gx, gy)) return null; const pts = [[gx, gy, di]]; occ[key(gx, gy)] = 1; for (const t of turns) { const nd = (di + t + 8) % 8, nx = gx + DIRS[nd][0], ny = gy + DIRS[nd][1]; if (!ok(nx, ny)) break; if (DIRS[nd][0] && DIRS[nd][1] && occ[key(gx + DIRS[nd][0], gy)] && occ[key(gx, gy + DIRS[nd][1])]) break; gx = nx; gy = ny; di = nd; occ[key(gx, gy)] = 1; pts.push([gx, gy, di]); } return pts.length >= 4 ? pts : null; };
  const rim = []; for (let gx = 0; gx <= GW; gx++) for (let gy = 0; gy <= GH; gy++) { if (!isIn(gx, gy)) continue; if (!isIn(gx + 1, gy) || !isIn(gx - 1, gy) || !isIn(gx, gy + 1) || !isIn(gx, gy - 1)) rim.push([gx, gy]); }
  for (let i = rim.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [rim[i], rim[j]] = [rim[j], rim[i]]; }
  const inward = (gx, gy) => { const a = Math.atan2(310 - gy * S, 480 - gx * S); return (Math.round(((a * 180) / Math.PI + 90) / 45) + 8) % 8; };
  const mkTurns = (L) => { const t = []; let s = 0; for (let i = 0; i < L; i++) { let v = 0; if (s > 2 && rnd() < 0.22) { v = rnd() < 0.5 ? 1 : -1; s = 0; } else s++; t.push(v); } return t; };
  const traces = []; const addBundle = (gx, gy, di, rs) => { const turns = mkTurns(8 + Math.floor(rnd() * 26)), k = 1 + Math.floor(rnd() * rnd() * 6), p = DIRS[(di + 2) % 8]; for (let j = 0; j < k; j++) { const pts = walk(gx + p[0] * j, gy + p[1] * j, di, turns); if (pts) traces.push({ pts, rimStart: rs }); } };
  let ri = 0; for (let a = 0; a < 2600 && traces.length < 360; a++) { if (rnd() < 0.62 && ri < rim.length) { const r = rim[ri++]; const di = (inward(r[0], r[1]) + (rnd() < 0.3 ? (rnd() < 0.5 ? 1 : -1) : 0) + 8) % 8; addBundle(r[0], r[1], di, true); } else { const gx = Math.floor(rnd() * GW), gy = Math.floor(rnd() * GH); if (!isIn(gx, gy)) continue; addBundle(gx, gy, [0, 0, 4, 1, 7, 3, 5, 2, 6][Math.floor(rnd() * 9)], false); } }
  const edges = [], pads = [], sums = [0, 1, 2, 3, 4, 5].map(() => ({ x: 0, y: 0, c: 0 }));
  traces.forEach((tr) => {
    const pts = tr.pts, mid = pts[Math.floor(pts.length / 2)], k = clusterOf(mid[0] * S, mid[1] * S); sums[k].x += mid[0] * S; sums[k].y += mid[1] * S; sums[k].c++; let s = 0;
    for (let i = 1; i <= pts.length; i++) { if (i === pts.length || pts[i][2] !== pts[Math.min(s + 1, pts.length - 1)][2]) { const e = i - 1; if (e > s) { const x1 = pts[s][0] * S, y1 = pts[s][1] * S, x2 = pts[e][0] * S, y2 = pts[e][1] * S; edges.push({ k, l: x1 / 10, t: y1 / 6.2, w: Math.hypot(x2 - x1, y2 - y1) / 10, r: (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI }); } s = e; } }
    const end = pts[pts.length - 1], st = pts[0]; pads.push({ k, x: end[0] * S, y: end[1] * S }); if (tr.rimStart || rnd() < 0.4) pads.push({ k, x: st[0] * S, y: st[1] * S });
  });
  return { edges, pads, cent: sums.map((v) => ({ x: v.c ? v.x / v.c : 500, y: v.c ? v.y / v.c : 310 })) };
}

const G = buildGraph();
const at = (i) => ({ left: G.cent[i].x / 10 + "%", top: G.cent[i].y / 6.2 + "%" });

export default function CircuitGraph() {
  const [active, setActive] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % META.length), 3200);
    return () => clearInterval(id);
  }, [paused]);

  const pick = (i) => { setActive(i); setPaused(true); };
  const resume = () => setPaused(false);
  const color = (k) => (k === active ? "var(--acc)" : "var(--trace)");

  return (
    <>
      <div className="bv" onMouseLeave={resume}>
        <div className="circuit">
          {G.edges.map((e, i) => (
            <div key={i} className="trace" style={{ left: e.l + "%", top: e.t + "%", width: e.w + "%", transform: `rotate(${e.r}deg)`, backgroundColor: color(e.k) }} />
          ))}
          {G.pads.map((p, i) => (
            <div key={i} className="pad" style={{ left: p.x / 10 + "%", top: p.y / 6.2 + "%", borderColor: color(p.k) }} />
          ))}
        </div>
        <div className="tags">
          {META.map(([title, text], i) => (
            <div key={title} className="tag" style={{ ...at(i), opacity: i === active ? 1 : 0 }}>
              <div className="tt">{title}</div>
              <div className="td">{text}</div>
            </div>
          ))}
        </div>
        <div className="hots">
          {META.map(([title, , size], i) => (
            <button key={title} type="button" className="hot" style={{ ...at(i), width: size + "%" }} aria-label={"Highlight " + title} onMouseEnter={() => pick(i)} onFocus={() => pick(i)} onClick={() => pick(i)} />
          ))}
        </div>
      </div>
      <div className="pills" onMouseLeave={resume}>
        {META.map(([title], i) => (
          <button key={title} type="button" className={i === active ? "on" : undefined} onMouseEnter={() => pick(i)} onClick={() => pick(i)}>
            {title}
          </button>
        ))}
      </div>
    </>
  );
}
