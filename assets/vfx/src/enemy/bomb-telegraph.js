// Enemy Bomb Telegraph — Circular Ground Fill Ring (폭발 범위 예고)
// 64x64, pivot [32, 32], 16 fps, duration 1.0s, one-shot (ends empty at t = 1.0).
// Top-down circular warning ring (game scales to match blast radius):
// Outer #C9A2FF perimeter + expanding #2B1D2E translucent dark fill + #C9A2FF rising inner ring.

import { hex, clamp, ease } from "../../core/index.js";

export const meta = {
  name: "Enemy Bomb Telegraph",
  desc: "Top-down circular blast warning ring (1.0s): crisp #C9A2FF outer boundary with expanding dark #2B1D2E fill and rising lavender ring.",
  tags: ["enemy", "telegraph", "bomb", "ring", "ground"],
  size: [64, 64],
  origin: [32, 32],
  duration: 1.0,
  loop: false,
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
  const u = clamp(t / meta.duration);
  if (u >= 0.99) return; // ends empty

  const R = 27; // outer radius inside 64x64 (leaves clean margin for glow)
  const fillR = R * ease.outQuad(clamp(u / 0.92));
  const urgent = u > 0.75 && (Math.floor(u * 24) & 1) === 0;

  // Translucent dark warning disc filling from center to outer edge
  for (let y = -R; y <= R; y++) {
    for (let x = -R; x <= R; x++) {
      const d = Math.hypot(x, y);
      if (d <= fillR) {
        const edge = d > fillR - 2.2;
        if (edge) {
          p.blend(x, y, urgent ? HOT : RIM, 0.85);
        } else {
          p.blend(x, y, CORE, 0.24 + u * 0.22);
        }
      } else if (d <= R) {
        // Subtle dark tint inside outer target zone
        p.blend(x, y, CORE, 0.12);
      }
    }
  }

  // Crisp outer perimeter ring (#C9A2FF rim + solid #2B1D2E inner backing, zero dither specks)
  p.ring(0, 0, R, 1.5, urgent ? HOT : RIM, 1);
  p.ring(0, 0, R - 1.5, 1.1, CORE, 1);

  // Small center cross marker (inverted value)
  p.px(0, 0, CORE);
  p.px(-1, 0, RIM);
  p.px(1, 0, RIM);
  p.px(0, -1, RIM);
  p.px(0, 1, RIM);

  // Subtle rim glow on outer ring
  p.glowRing(0, 0, R, urgent ? 3.5 : 2.2, RIM, urgent ? 0.42 : 0.22);
}
