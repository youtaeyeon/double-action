import { fit, cycle, sparkle, smooth, ease, TAU } from "../../core/index.js";

export const meta = {
  name: "Dynamite trail",
  desc: "Looping top-down thrown dynamite trail: warm ochre-sand dust plume streaming back from a fizzing white-hot fuse spark.",
  tags: ["projectile", "trail", "dynamite", "move", "topdown", "directional", "loop"],
  size: [64, 48],
  origin: [48, 24],
  duration: 0.5,
  loop: true,
  fps: 24,
  bg: "dark",
  options: {
    palette: ["#4f3f2c", "#7A5236", "#B07A4A", "#E0C08A", "#F2DDB0"],
    spark: ["#E8452C", "#ff8a2a", "#FFF2A8", "#fffbe8"],
    seed: 21,
  },
};

export function draw(p, t, o) {
  const C = fit(o.palette, 5);
  const S = fit(o.spark, 4);
  const D = meta.duration;
  const phase = (t % D) / D;

  // Continuous, cohesive ochre-sand dust plume streaming backward (-x)
  cycle(t, D, 24, o.seed, (r) => 0.34 + r.next() * 0.14, (age, life, r) => {
    const u = age / life;
    const s1 = r.next(), s2 = r.next(), s3 = r.next();
    const x = -2.0 - 34 * ease.outQuad(u);
    const wobble = Math.sin(u * TAU * 1.3 + s1 * TAU) * (0.8 + u * 2.4);
    const y = (s2 - 0.5) * 3.0 + wobble;
    const rad = 1.9 + 3.8 * ease.outCubic(u) * (0.78 + s3 * 0.42);
    const a = Math.sin(Math.min(1, u / 0.12) * Math.PI * 0.5) * (1 - smooth(0.3, 1.0, u)) * 0.44;
    const hi = u < 0.35 ? C[4] : C[3];
    const body = u < 0.45 ? C[3] : C[2];
    const shade = u < 0.3 ? C[2] : C[1];
    p.disc(x, y, rad, (d, ang) => {
      if (Math.sin(ang + 0.9) < -0.1 && d < 0.72) return hi;
      return d < 0.7 ? body : shade;
    }, a);
  });

  // Anchored base wisp right behind the fuse so the plume never detaches from the spark
  const wy1 = Math.sin(phase * TAU * 2) * 0.9;
  const wy2 = Math.cos(phase * TAU * 2) * 1.1;
  p.disc(-4.5, wy1, 2.4, (d) => (d < 0.65 ? C[4] : C[3]), 0.45);
  p.disc(-8.5, wy2, 3.0, (d) => (d < 0.65 ? C[3] : C[2]), 0.4);

  // Bright sand/ash flecks trailing behind
  cycle(t, D, 12, o.seed + 77, 0.34, (age, life, r) => {
    const u = age / life;
    const s1 = r.next(), s2 = r.next();
    const x = -2 - (24 + s2 * 14) * u;
    const y = (s1 - 0.5) * 12 * (0.2 + u * 0.8);
    const a = (1 - smooth(0.4, 1.0, u)) * 0.9;
    p.dot(x, y, u < 0.35 ? C[4] : C[3], a);
  });

  // Lively fuse sparks spitting radially from origin (0, 0)
  cycle(t, D, 14, o.seed + 131, (r) => 0.14 + r.next() * 0.14, (age, life, r) => {
    const u = age / life;
    const ang = Math.PI + (r.next() - 0.5) * 3.2;
    const dist = (3.5 + r.next() * 8.5) * ease.outCubic(u);
    const sx = Math.cos(ang) * dist;
    const sy = Math.sin(ang) * dist;
    const a = 1 - smooth(0.35, 1.0, u);
    const c = u < 0.32 ? S[3] : u < 0.62 ? S[2] : S[1];
    p.dot(sx, sy, c, a);
    if (u < 0.45) {
      p.dot(sx - Math.cos(ang) * 1.8, sy - Math.sin(ang) * 1.8, S[0], a * 0.6);
    }
  });

  // Crisp jittering white-hot fuse tip at (0, 0)
  const pulse = 0.72 + 0.28 * Math.sin(phase * TAU * 4);
  const arm = 2.4 + 1.8 * Math.abs(Math.sin(phase * TAU * 3 + 0.5));
  sparkle(p, 0, 0, arm, S[3], S[2], 0.38 * pulse);
  p.dot(0, 0, S[3], 1);
  p.dot(-1, 0, S[2], 0.9);
  p.glow(0, 0, 8, S[2], 0.38 * pulse);
  p.glow(0, 0, 4, S[3], 0.32 * pulse);
}
