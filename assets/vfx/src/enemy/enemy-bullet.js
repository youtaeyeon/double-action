// Enemy Bullet — Inverted-Value Projectile (적 탄)
// 32x16, pivot [22, 8], 16 fps, duration 0.25s (4 frames), seamless loop.
// Art Bible Sec 4: dark ink core #2B1D2E + bright pale lavender rim #C9A2FF, short wispy tail, no outline.

import { hex, TAU } from "../../core/index.js";

export const meta = {
  name: "Enemy Bullet",
  desc: "Inverted-value enemy projectile facing right: #2B1D2E dark core + #C9A2FF lavender rim + short flickering tail. Seamless 4-frame loop.",
  tags: ["enemy", "projectile", "bullet"],
  size: [32, 16],
  origin: [22, 8],
  duration: 0.25,
  loop: true,
  fps: 16,
  bg: "ground",
  options: {
    palette: ["#2B1D2E", "#4A2A5C", "#6E3F82", "#C9A2FF", "#EAD6FF"],
  },
};

const CORE = hex("#2B1D2E");
const MID = hex("#6E3F82");
const RIM = hex("#C9A2FF");
const HOT = hex("#EAD6FF");

export function draw(p, t) {
  const phase = (t / meta.duration) % 1;
  const wave = Math.sin(phase * TAU);
  const wave2 = Math.cos(phase * TAU);

  // Short flickering wispy tail behind head (x = -14 .. -3)
  for (let i = 0; i < 11; i++) {
    const x = -3 - i;
    const u = i / 11;
    const wob = Math.round(Math.sin(phase * TAU + i * 0.9) * (u > 0.4 ? 1 : 0));
    const a = (1 - u) * 0.85;
    p.blend(x, wob, u < 0.45 ? RIM : MID, a);
    if (i < 6) p.blend(x, wob - 1, MID, a * 0.45);
    if (i < 6) p.blend(x, wob + 1, MID, a * 0.45);
    if (i < 4) p.px(x, 0, CORE);
  }

  // Trailing tiny detached lavender sparks (seamless cycle)
  const sx1 = -5 - Math.round(((phase * 9) % 9));
  const sx2 = -5 - Math.round((((phase + 0.5) * 9) % 9));
  p.dot(sx1, wave > 0 ? -2 : 2, RIM, 0.8);
  p.dot(sx2, wave2 > 0 ? 2 : -2, RIM, 0.7);

  // Sharp diamond/bullet head at origin (0, 0): bright #C9A2FF rim surrounding dark #2B1D2E core!
  p.ellipse(0, 0, 4.2, 3.0, RIM, 1);
  p.px(4, 0, HOT);
  p.px(5, 0, RIM);
  // Dark inverted core inside
  p.ellipse(-0.3, 0, 2.3, 1.6, CORE, 1);

  // Soft lavender rim glow
  p.glow(0, 0, 5.5, RIM, 0.42);
}
