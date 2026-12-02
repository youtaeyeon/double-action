import { Rng, fit, smooth, ease } from "../../core/index.js";

export const meta = {
  name: "Dash dust",
  desc: "Top-down P1 dash burst: soft ochre-sand dust clouds kicked backward behind the feet with sand grains and tapered wind wisps.",
  tags: ["dust", "dash", "move", "footstep", "topdown", "directional", "one-shot"],
  size: [96, 64],
  origin: [70, 32],
  duration: 0.52,
  loop: false,
  fps: 24,
  bg: "dark",
  options: {
    palette: ["#4f3f2c", "#7A5236", "#B07A4A", "#E0C08A", "#F2DDB0"],
    seed: 41,
  },
};

export function create(o) {
  const C = fit(o.palette, 5);
  const R = new Rng(o.seed);

  // Overlapping soft ochre-sand cloud cluster kicked backward (-x)
  const puffs = [];
  for (let i = 0; i < 22; i++) {
    const isCore = i < 9;
    const ang = Math.PI + R.range(-0.46, 0.46);
    const dist = isCore ? R.range(4, 18) : R.range(14, 42);
    puffs.push({
      x0: R.range(-3, 2),
      y0: R.range(-4, 4),
      ang,
      dist,
      r0: isCore ? R.range(3.2, 5.0) : R.range(2.2, 3.8),
      r1: isCore ? R.range(7.0, 10.6) : R.range(4.6, 8.0),
      delay: isCore ? R.range(0.0, 0.02) : R.range(0.015, 0.075),
      life: R.range(0.28, 0.44),
      hi: isCore ? C[4] : C[3],
      body: isCore ? C[3] : C[2],
      shade: C[1],
    });
  }

  // Fine sand grains kicked up
  const grains = [];
  for (let i = 0; i < 16; i++) {
    const ang = Math.PI + R.range(-0.58, 0.58);
    const dist = R.range(16, 48);
    grains.push({
      y0: R.range(-5, 5),
      ang,
      dist,
      delay: R.range(0.0, 0.04),
      life: R.range(0.18, 0.34),
      col: R.pick([C[2], C[3], C[4]]),
    });
  }

  // Crisp angled sand-wind flicks (solid bright line fading quickly, no noisy dither)
  const streaks = [
    { x0: 1, y0: -5, ang: Math.PI + 0.16, len: 16, delay: 0.0, life: 0.11 },
    { x0: 3, y0: 0, ang: Math.PI, len: 20, delay: 0.0, life: 0.13 },
    { x0: 1, y0: 5, ang: Math.PI - 0.16, len: 16, delay: 0.01, life: 0.11 },
  ];

  let t = 0;
  return {
    update(dt) {
      t += dt;
    },
    draw(p) {
      if (t >= meta.duration - 0.001) return;

      // Crisp foot-kick sand crescent on first 3 frames
      if (t < 0.13) {
        const u = t / 0.13;
        const r = 6 + 9 * ease.outCubic(u);
        const a = (1 - u * 0.7);
        p.arc(-1, 0, r, 2.4 * (1 - u * 0.5), Math.PI * 0.58, Math.PI * 1.42, u < 0.45 ? C[4] : C[3], a);
      }

      // Soft round ochre-sand dust puffs
      for (const q of puffs) {
        const u = (t - q.delay) / q.life;
        if (u <= 0 || u >= 1) continue;
        const d = q.dist * ease.outQuart(u);
        const x = q.x0 + Math.cos(q.ang) * d;
        const y = q.y0 + Math.sin(q.ang) * d * 0.72;
        const r = q.r0 + (q.r1 - q.r0) * ease.outCubic(u);
        const a = Math.sin(Math.min(1, u / 0.12) * Math.PI * 0.5) * (1 - smooth(0.28, 1.0, u)) * 0.42;
        p.disc(x, y, r, (dist, ang) => {
          if (Math.sin(ang + 0.9) < -0.15 && dist < 0.72) return q.hi;
          return dist < 0.7 ? q.body : q.shade;
        }, a);
      }

      // Clean wind flicks
      for (const s of streaks) {
        const u = (t - s.delay) / s.life;
        if (u <= 0 || u >= 1) continue;
        const dHead = s.len * ease.outCubic(u) * 0.45;
        const dTail = dHead + s.len * (1 - u * 0.75);
        const x0 = s.x0 + Math.cos(s.ang) * dHead;
        const y0 = s.y0 + Math.sin(s.ang) * dHead;
        const x1 = s.x0 + Math.cos(s.ang) * dTail;
        const y1 = s.y0 + Math.sin(s.ang) * dTail;
        p.line(x1, y1, x0, y0, (k) => (k > 0.55 ? C[4] : C[3]), 1 - smooth(0.4, 1.0, u));
      }

      // Sand grains
      for (const g of grains) {
        const u = (t - g.delay) / g.life;
        if (u <= 0 || u >= 1) continue;
        const d = g.dist * ease.outCubic(u);
        const x = Math.cos(g.ang) * d;
        const y = g.y0 + Math.sin(g.ang) * d * 0.72;
        p.dot(x, y, g.col, 1 - smooth(0.45, 1.0, u));
      }

      if (t < 0.12) {
        p.glow(-4, 0, 12, C[3], 0.22 * (1 - t / 0.12));
      }
    },
  };
}
