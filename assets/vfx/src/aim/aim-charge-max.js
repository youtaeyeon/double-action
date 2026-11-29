import { fit, cycle, sparkle, ease, TAU } from "../../core/index.js";

export const meta = {
  name: "Aim charge max",
  desc: "Looping P2 aim-channel full-charge reticle: locked white-hot diamond core and pulsing sharp brackets with sunset-red rim and swirling sparks.",
  tags: ["ui", "aim", "charge", "reticle", "max", "loop"],
  size: [64, 64],
  origin: [32, 32],
  duration: 0.6,
  loop: true,
  fps: 20,
  bg: "dark",
  options: {
    palette: ["#3d1012", "#8c1d1c", "#E8452C", "#ff8a2a", "#ffc46a", "#FFF2A8", "#fffbe8"],
    seed: 71,
  },
};

function drawBracket(p, sx, sy, dist, arm, rimCol, coreCol) {
  const bx = Math.round(sx * dist);
  const by = Math.round(sy * dist);
  const L = Math.round(arm);
  p.line(bx + sx, by + sy, bx + sx - sx * (L + 1), by + sy, rimCol, 1);
  p.line(bx + sx, by + sy, bx + sx, by + sy - sy * (L + 1), rimCol, 1);
  p.line(bx, by, bx - sx * L, by, coreCol, 1);
  p.line(bx, by, bx, by - sy * L, coreCol, 1);
  p.dot(bx, by, coreCol, 1);
}

export function draw(p, t, o) {
  const C = fit(o.palette, 7);
  const D = meta.duration;
  const phase = (t % D) / D;
  const pulse = 0.5 + 0.5 * Math.sin(phase * TAU);
  const dist = 9.2 + 0.8 * Math.sin(phase * TAU);
  const arm = 6.0;

  // Sharp swirling sparks pulled toward the locked reticle
  cycle(t, D, 10, o.seed, 0.28, (age, life, r) => {
    const u = age / life;
    const a = r.next() * TAU + u * 0.75;
    const rad = 21 * (1 - ease.inQuad(u)) + 4.0;
    const rPrev = Math.min(24, rad + 3.5);
    const x0 = Math.cos(a) * rPrev, y0 = Math.sin(a) * rPrev;
    const x1 = Math.cos(a) * rad, y1 = Math.sin(a) * rad;
    const sa = Math.sin(u * Math.PI);
    p.line(x0, y0, x1, y1, (k) => (k > 0.5 ? C[6] : C[2]), sa > 0.45 ? 1 : sa * 1.6);
  });

  // 4 crisp solid cardinal crosshair ticks
  const tickIn = 6, tickOut = Math.round(12 + pulse * 2.0);
  for (let i = 0; i < 4; i++) {
    const a = i * (Math.PI / 2);
    const dx = Math.round(Math.cos(a)), dy = Math.round(Math.sin(a));
    p.dot(dx * (tickOut + 1), dy * (tickOut + 1), C[2], 1);
    p.line(dx * tickIn, dy * tickIn, dx * tickOut, dy * tickOut, C[5], 1);
  }

  // 4 locked corner brackets (white-hot core + sunset-red rim, keeping crisp 1-2px corner separation)
  drawBracket(p, -1, -1, dist, arm, C[2], C[6]);
  drawBracket(p, 1, -1, dist, arm, C[2], C[6]);
  drawBracket(p, -1, 1, dist, arm, C[2], C[6]);
  drawBracket(p, 1, 1, dist, arm, C[2], C[6]);

  // Pulsing white-hot diamond core + controlled glint
  const coreR = 2.8 + 0.6 * pulse;
  p.poly([
    [0, -coreR - 1], [coreR + 1, 0], [0, coreR + 1], [-coreR - 1, 0],
  ], C[2], 1);
  p.poly([
    [0, -coreR], [coreR, 0], [0, coreR], [-coreR, 0],
  ], C[6], 1);
  sparkle(p, 0, 0, 6 + 2.5 * pulse, C[6], C[2], 0.34);

  p.glow(0, 0, 15 + 2.5 * pulse, C[2], 0.28 + 0.08 * pulse);
  p.glow(0, 0, 6.5 + 1.5 * pulse, C[6], 0.32 + 0.08 * pulse);
}
