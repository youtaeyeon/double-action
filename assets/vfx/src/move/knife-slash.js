import { Rng, fit, sparkle, clamp, smooth, ease, TAU } from "../../core/index.js";

export const meta = {
  name: "Knife slash",
  desc: "Top-down P1 melee knife arc in warm ochre-sand tones with a bright leading edge, tip glint, and drifting sand dust.",
  tags: ["melee", "slash", "knife", "move", "topdown", "directional", "one-shot"],
  size: [96, 96],
  origin: [36, 48],
  duration: 0.42,
  loop: false,
  fps: 24,
  bg: "dark",
  options: {
    palette: ["#4f3f2c", "#7A5236", "#B07A4A", "#E0C08A", "#F2DDB0"],
    radius: 34,
    seed: 11,
  },
};

function onArc(cx, cy, r, sy, a) {
  return [cx + Math.cos(a) * r, cy + Math.sin(a) * r * sy];
}

function drawCrescent(p, cfg, ta, L, W, age) {
  if (Math.abs(L) < 0.02 || W < 0.4) return;
  const { cx, cy, R, sy, ramp } = cfg;
  const n = ramp.length, dir = Math.sign(L), span = Math.abs(L), B = R + 3;
  p.shade(cx - B, cy - B, cx + B, cy + B, (x, y, out) => {
    const dx = x - cx, dy = (y - cy) / sy;
    const r = Math.hypot(dx, dy);
    if (r > R + 0.5 || r < R - W - 1) return;
    let u = (dir * (Math.atan2(dy, dx) - ta)) % TAU;
    if (u < 0) u += TAU;
    if (u > span) return;
    const v = u / span;
    const w = W * Math.pow(Math.sin(Math.PI * Math.pow(v, 1.75)), 0.52);
    if (w < 0.4) return;
    const q = (R - r) / w;
    if (q < 0 || q > 1) return;
    const ci = q < 0.3 && age < 0.55 ? 0 : Math.round(q * (n - 1) * 0.8 + age * 2.0 - v * 0.75 + 0.25);
    out.c = ramp[n - 1 - clamp(ci, 0, n - 1)];
    out.a = Math.min(1, v / 0.28) * (1 - smooth(0.6, 1.0, age));
  });
  for (let u = 0; u <= span; u += 0.32) {
    const [x, y] = onArc(cx, cy, R - W * 0.35, sy, ta + dir * u);
    p.glow(x, y, 4 + W * 0.6, ramp[n - 2], 0.14 * (1 - age) * (u / span));
  }
}

export function create(o) {
  const C = fit(o.palette, 5);
  const Rg = new Rng(o.seed);
  const R0 = o.radius;
  const a0 = -1.48, a1 = 1.48;
  const sy = 0.88;
  const mainArc = { cx: 4, cy: 0, R: R0, sy, W: 11.5, a0, a1, t0: -0.02, sweep: 0.075, hold: 0.04, trail: 0.19, ramp: C };
  const echoArc = { cx: 4, cy: 0, R: R0 * 0.72, sy, W: 4.5, a0: a0 + 0.2, a1: a1 - 0.15, t0: 0.005, sweep: 0.075, hold: 0.025, trail: 0.15, ramp: [C[0], C[1], C[2], C[3], C[3]] };

  // Concentrated sand wisps along the middle-to-tip sweep (no stray lone top bead)
  const puffs = [];
  for (let i = 0; i < 8; i++) {
    const k = Rg.range(0.32, 0.94);
    const a = a0 + (a1 - a0) * k + Rg.range(-0.12, 0.12);
    const [x, y] = onArc(mainArc.cx, mainArc.cy, R0 * Rg.range(0.7, 0.96), sy, a);
    const outA = a + Rg.range(0.18, 0.55);
    const sp = Rg.range(20, 52);
    puffs.push({
      x, y, vx: Math.cos(outA) * sp, vy: Math.sin(outA) * sp * sy,
      r0: Rg.range(1.4, 2.4), r1: Rg.range(3.0, 5.4),
      delay: 0.01 + k * 0.045, life: Rg.range(0.16, 0.28),
      col: Rg.chance(0.6) ? C[3] : C[2], hi: C[4],
    });
  }

  // Crisp sand grains & bright cutting flecks flung off the blade
  const motes = [];
  for (let i = 0; i < 18; i++) {
    const k = Rg.range(0.08, 1.0);
    const a = a0 + (a1 - a0) * k;
    const [x, y] = onArc(mainArc.cx, mainArc.cy, R0 * Rg.range(0.84, 1.05), sy, a);
    const tangent = a + Math.PI * 0.42 + Rg.range(-0.28, 0.28);
    const sp = Rg.range(45, 110);
    motes.push({
      x, y, vx: Math.cos(tangent) * sp, vy: Math.sin(tangent) * sp * sy,
      delay: k * 0.04, life: Rg.range(0.12, 0.24),
      col: Rg.chance(0.7) ? C[4] : C[3],
    });
  }

  let t = 0;
  function drawArc(p, arc) {
    const u = t - arc.t0;
    if (u < 0) return;
    const span = arc.a1 - arc.a0;
    const head = ease.outExpo(clamp(u / arc.sweep));
    const tail = smooth(arc.sweep + arc.hold, arc.sweep + arc.hold + arc.trail, u);
    const age = clamp(u / (arc.sweep + arc.hold + arc.trail));
    if (tail < 1) {
      drawCrescent(p, arc, arc.a0 + span * tail, span * (head - tail), arc.W * (1 - tail * 0.55), age);
    }
    const traceA = 0.6 * (1 - clamp((u - arc.sweep - arc.hold) / (arc.trail + 0.08)));
    if (tail > 0.04 && traceA > 0) {
      const step = 0.9 / (Math.abs(span) * arc.R);
      for (let k = 0; k <= tail; k += step) {
        const [x, y] = onArc(arc.cx, arc.cy, arc.R - 0.5, arc.sy, arc.a0 + span * k);
        p.dot(x, y, arc.ramp[3], traceA * (0.3 + 0.7 * k));
      }
    }
  }

  return {
    update(dt) {
      t += dt;
    },
    draw(p) {
      if (t >= meta.duration - 0.001) return;

      for (const q of puffs) {
        const u = (t - q.delay) / q.life;
        if (u <= 0 || u >= 1) continue;
        const d = 1 - Math.exp(-u * 3.5);
        const x = q.x + q.vx * d * 0.18;
        const y = q.y + q.vy * d * 0.18;
        const r = q.r0 + (q.r1 - q.r0) * ease.outCubic(u);
        const a = Math.sin(Math.min(1, u / 0.16) * Math.PI * 0.5) * (1 - smooth(0.26, 1, u)) * 0.34;
        p.disc(x, y, r, (dist, ang) => (Math.sin(ang + 0.9) < 0 && dist < 0.7 ? q.hi : q.col), a);
      }

      drawArc(p, echoArc);
      drawArc(p, mainArc);

      // Tip glint as the swing snaps to the end
      const [tx, ty] = onArc(mainArc.cx, mainArc.cy, mainArc.R - 2, sy, a1);
      const g = t - 0.032;
      if (g > 0 && g < 0.17) {
        const arm = 8 * ease.outBack(Math.min(1, g / 0.04)) * (1 - g / 0.17);
        sparkle(p, tx, ty, arm, C[4], C[3], 0.45);
      }

      for (const m of motes) {
        const u = (t - m.delay) / m.life;
        if (u <= 0 || u >= 1) continue;
        const drag = (1 - Math.exp(-u * 4.5)) / 4.5;
        const x = m.x + m.vx * drag * m.life;
        const y = m.y + m.vy * drag * m.life;
        const a = 1 - smooth(0.35, 1, u);
        p.dot(x, y, m.col, a);
        if (u < 0.42) {
          p.dot(x - m.vx * 0.015, y - m.vy * 0.015, C[2], a * 0.65);
        }
      }

      if (t < 0.18) {
        const [hx, hy] = onArc(mainArc.cx, mainArc.cy, mainArc.R - 3, sy, a0 + (a1 - a0) * ease.outExpo(clamp((t + 0.02) / mainArc.sweep)));
        p.glow(hx, hy, 18, C[3], 0.3 * (1 - t / 0.18));
      }
    },
  };
}
