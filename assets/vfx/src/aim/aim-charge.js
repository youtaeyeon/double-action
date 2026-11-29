import { Rng, fit, sparkle, smooth, ease, clamp, TAU } from "../../core/index.js";

export const meta = {
  name: "Aim charge",
  desc: "P2 aim-channel aimed shot charge (1.5s, 0 to max): 4 sharp corner brackets tighten onto the reticle with inward streaks and a rising white-hot core.",
  tags: ["ui", "aim", "charge", "reticle", "one-shot"],
  size: [64, 64],
  origin: [32, 32],
  duration: 1.5,
  loop: false,
  fps: 20,
  bg: "dark",
  options: {
    palette: ["#3d1012", "#8c1d1c", "#E8452C", "#ff8a2a", "#ffc46a", "#FFF2A8", "#fffbe8"],
    seed: 61,
  },
};

function drawBracket(p, sx, sy, dist, arm, rimCol, coreCol) {
  const bx = Math.round(sx * dist);
  const by = Math.round(sy * dist);
  const L = Math.round(arm);
  // Crisp solid 1px sunset-red outer rim + white-hot inner core (no dither speckles)
  p.line(bx + sx, by + sy, bx + sx - sx * (L + 1), by + sy, rimCol, 1);
  p.line(bx + sx, by + sy, bx + sx, by + sy - sy * (L + 1), rimCol, 1);
  p.line(bx, by, bx - sx * L, by, coreCol, 1);
  p.line(bx, by, bx, by - sy * L, coreCol, 1);
  p.dot(bx, by, coreCol, 1);
}

export function create(o) {
  const C = fit(o.palette, 7);
  const R = new Rng(o.seed);

  const streaks = [];
  for (let i = 0; i < 24; i++) {
    const start = (i / 24) * 1.24;
    streaks.push({
      ang: R.range(0, TAU),
      r0: R.range(21, 28),
      start,
      life: R.range(0.22, 0.34),
    });
  }

  let t = 0;
  return {
    update(dt) {
      t += dt;
    },
    draw(p) {
      if (t >= meta.duration - 0.001) return;

      const u = clamp(t / 1.44);
      const tighten = ease.outCubic(u);
      const dist = 20 - 11.5 * tighten; // 20px -> 8.5px
      const arm = 3.5 + 3.0 * tighten;

      // Inward sharp streaks pulling energy to center
      for (const s of streaks) {
        const su = (t - s.start) / s.life;
        if (su <= 0 || su >= 1) continue;
        const rHead = Math.max(3, s.r0 * (1 - ease.inQuad(su)));
        const rTail = Math.min(s.r0, rHead + 3.2 + 2.5 * su);
        const x0 = Math.cos(s.ang) * rTail, y0 = Math.sin(s.ang) * rTail;
        const x1 = Math.cos(s.ang) * rHead, y1 = Math.sin(s.ang) * rHead;
        const sa = Math.sin(su * Math.PI);
        p.line(x0, y0, x1, y1, (k) => (k > 0.55 ? C[5] : C[2]), sa > 0.45 ? 1 : sa * 1.6);
      }

      // 4 crisp solid cardinal ticks sliding inward (length grows instead of alpha-dithering)
      const tickIn = Math.round(6 + 7 * (1 - tighten));
      const tickLen = Math.round(2 + 4.5 * tighten);
      const tickOut = tickIn + tickLen;
      for (let i = 0; i < 4; i++) {
        const a = i * (Math.PI / 2);
        const dx = Math.round(Math.cos(a)), dy = Math.round(Math.sin(a));
        p.dot(dx * (tickOut + 1), dy * (tickOut + 1), C[2], 1);
        p.line(dx * tickIn, dy * tickIn, dx * tickOut, dy * tickOut, u > 0.45 ? C[5] : C[4], 1);
      }

      // 4 sharp corner brackets (white-hot core + sunset-red rim)
      const coreCol = u > 0.6 ? C[6] : C[5];
      drawBracket(p, -1, -1, dist, arm, C[2], coreCol);
      drawBracket(p, 1, -1, dist, arm, C[2], coreCol);
      drawBracket(p, -1, 1, dist, arm, C[2], coreCol);
      drawBracket(p, 1, 1, dist, arm, C[2], coreCol);

      // Growing sharp diamond core at reticle center
      const coreR = 1.2 + 2.0 * ease.inQuad(u);
      p.poly([
        [0, -coreR - 1], [coreR + 1, 0], [0, coreR + 1], [-coreR - 1, 0],
      ], C[2], 1);
      p.poly([
        [0, -coreR], [coreR, 0], [0, coreR], [-coreR, 0],
      ], u > 0.4 ? C[6] : C[5], 1);

      // Lock-on glint as charge hits max (1.28s..1.48s)
      if (t > 1.28) {
        const lu = clamp((t - 1.28) / 0.2);
        const g = Math.sin(lu * Math.PI);
        sparkle(p, 0, 0, 11 * g, C[6], C[2], 0.42 * g);
      }

      p.glow(0, 0, 8 + 10 * u, C[2], 0.18 + 0.2 * u);
      p.glow(0, 0, 4 + 4 * u, C[5], 0.2 + 0.22 * u);
    },
  };
}
