// Enemy Explosion — Bomber Blast in Enemy Channel (폭탄병 폭발)
// 64x64, pivot [32, 32], 16 fps, duration 0.75s, one-shot (ends empty at t = 0.75).
// Top-down radial enemy-channel blast (distinct from P1 sand/white dynamite):
// Inverted-value shockwave (#C9A2FF rim + #2B1D2E dark void core), billowing #4A2A5C/#2B1D2E smoke clouds, radial lavender sparks.

import { hex, clamp, ease, Rng, TAU } from "../../core/index.js";

export const meta = {
  name: "Enemy Explosion",
  desc: "Top-down radial enemy-channel explosion: #2B1D2E dark void core + #C9A2FF lavender shockwave, dark purple smoke puffs, radial lavender sparks.",
  tags: ["enemy", "explosion", "bomb", "blast"],
  size: [64, 64],
  origin: [32, 32],
  duration: 0.75,
  loop: false,
  fps: 16,
  bg: "ground",
  options: {
    palette: ["#1E1224", "#2B1D2E", "#4A2A5C", "#6E3F82", "#C9A2FF", "#EAD6FF"],
    seed: 7,
  },
};

const VOID = hex("#1E1224");
const CORE = hex("#2B1D2E");
const PURP = hex("#4A2A5C");
const MID = hex("#6E3F82");
const RIM = hex("#C9A2FF");
const HOT = hex("#EAD6FF");

export function draw(p, t, o) {
  const u = clamp(t / meta.duration);
  if (u >= 0.99) return; // ends empty cleanly

  const R = new Rng(o.seed ?? 7);

  // Pre-generate deterministic smoke puffs & radial sparks
  const puffs = [];
  for (let i = 0; i < 10; i++) {
    const ang = (i / 10) * TAU + R.range(-0.22, 0.22);
    const dist = R.range(8, 20);
    const size = R.range(5.5, 9.5);
    const delay = R.range(0.04, 0.14);
    puffs.push({ ang, dist, size, delay });
  }
  const sparks = [];
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * TAU + R.range(-0.18, 0.18);
    const dist = R.range(14, 29);
    const len = R.range(2, 4.5);
    const life = R.range(0.38, 0.72);
    sparks.push({ ang, dist, len, life });
  }

  // 1. Expanding enemy-channel shockwave ring (u = 0..0.45) — smooth blend, zero Bayer checkerboard
  if (u < 0.45) {
    const su = u / 0.45;
    const rad = 5 + 24 * ease.outQuart(su);
    const thick = Math.max(1.2, 4.0 * (1 - su));
    const ra = Math.min(1, (1 - su) * 1.4);
    for (let y = -31; y <= 31; y++) {
      for (let x = -31; x <= 31; x++) {
        const d = Math.hypot(x, y);
        if (d <= rad && d >= rad - thick) p.blend(x, y, su < 0.25 ? HOT : RIM, ra);
        else if (su < 0.35 && d < rad - thick && d >= rad - thick - 1.6) p.blend(x, y, CORE, ra * 0.9);
      }
    }
    p.glowRing(0, 0, rad, 3.5, RIM, (1 - su) * 0.45);
  }

  // 2. Hero impact core (u = 0..0.32): solid on F0-F1, smooth translucent disc on F2-F3 (no checkerboard!)
  if (u < 0.32) {
    const cu = u / 0.32;
    const cr = (13 - cu * 3.5) * ease.outExpo(Math.min(1, cu * 4));
    const ca = cu < 0.45 ? 1 : clamp(1 - (cu - 0.45) / 0.55);
    p.disc(0, 0, cr + 2, cu < 0.25 ? HOT : RIM, ca);
    p.disc(0, 0, Math.max(1, cr), cu < 0.2 ? VOID : CORE, ca);
    p.glow(0, 0, cr + 7, RIM, (1 - cu) * 0.55);
  }

  // 3. Translucent billowing dark-purple smoke clouds (u = 0.05..0.95)
  for (const pf of puffs) {
    const pu = clamp((u - pf.delay) / (0.94 - pf.delay));
    if (pu <= 0 || pu >= 1) continue;
    const d = pf.dist * ease.outCubic(pu);
    const cx = Math.cos(pf.ang) * d;
    const cy = Math.sin(pf.ang) * d;
    const r = pf.size * (0.65 + 0.55 * ease.outQuad(pu)) * (1 - Math.max(0, pu - 0.65) / 0.35);
    const alpha = Math.sin(pu * Math.PI) * 0.72;
    if (r < 0.6 || alpha <= 0.02) continue;
    // Rim-lit dark smoke puff: brighter lavender-purple toward center/top-left, deep #2B1D2E body
    p.disc(cx, cy, r, (dist, ang) => (dist > 0.72 && pu < 0.5 ? MID : dist < 0.45 ? CORE : PURP), (dist) => alpha * (1 - dist * 0.55));
  }

  // 4. Sharp radial lavender sparks (no outline, hero-sharp enemy rim streaks)
  for (const sp of sparks) {
    const su = clamp(u / sp.life);
    if (su <= 0 || su >= 1) continue;
    const d0 = sp.dist * ease.outQuart(su);
    const d1 = Math.max(0, d0 - sp.len * (1 - su));
    const x0 = Math.cos(sp.ang) * d0, y0 = Math.sin(sp.ang) * d0;
    const x1 = Math.cos(sp.ang) * d1, y1 = Math.sin(sp.ang) * d1;
    p.line(x1, y1, x0, y0, su < 0.3 ? HOT : RIM, 1 - su * 0.75);
    p.light(x0, y0, RIM, (1 - su) * 0.4);
  }
}
