// Enemy Sniper Telegraph — Aiming Laser Line (저격 조준선 예고)
// 64x16, pivot [0, 8], 16 fps, duration 1.0s, one-shot (ends empty at t = 1.0).
// Enemy Channel (inverted value, no outline): dark ink core #2B1D2E + pale lavender rim #C9A2FF.
// Thin blinking repeatable beam that accelerates and thickens sharply right before firing.

import { hex, clamp } from "../../core/index.js";

export const meta = {
  name: "Enemy Sniper Telegraph",
  desc: "Thin blinking enemy-channel aiming line (#2B1D2E core + #C9A2FF rim) that accelerates and thickens sharply before firing. Horizontally repeatable 64px.",
  tags: ["enemy", "telegraph", "sniper", "laser"],
  size: [64, 16],
  origin: [0, 8],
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
  if (u >= 0.99) return; // one-shot ends empty

  // Phase 1 (0..0.72): thin blinking dashed-to-solid warning line, accelerating blink (never fully vanishes)
  if (u < 0.72) {
    const frame = Math.floor(u * 16);
    const bright = u < 0.4 ? (frame % 3 !== 2) : (frame % 2 === 0);
    const dashStep = u < 0.35 ? 6 : 4;
    for (let x = 2; x < 62; x++) {
      if (u < 0.55 && (x % dashStep) === 0) continue;
      if (bright) {
        p.px(x, 0, RIM);
        if (u > 0.35 && (x & 1) === 0) {
          p.blend(x, -1, MID, 0.45);
          p.blend(x, 1, MID, 0.45);
        }
      } else {
        p.blend(x, 0, MID, 0.55);
      }
    }
    // Endpoint reticle pip at x = 60
    p.px(60, -1, bright ? RIM : MID);
    p.px(60, 1, bright ? RIM : MID);
    p.px(60, 0, CORE);
    if (bright) p.glow(32, 0, 4, RIM, 0.20);
    return;
  }

  // Phase 2 (0.72..0.95): lock-on! Thickens sharply with inverted-value dark core + bright lavender rim
  const k = clamp((u - 0.72) / 0.23);
  const pulse = k > 0.65 ? 1 : 0;
  for (let x = 1; x < 63; x++) {
    // Inverted value: dark #2B1D2E core inside, bright #C9A2FF / #EAD6FF rim outside
    p.px(x, 0, CORE);
    p.px(x, -1, pulse ? HOT : RIM);
    p.px(x, 1, pulse ? HOT : RIM);
    if (pulse) {
      p.blend(x, -2, RIM, 0.55);
      p.blend(x, 2, RIM, 0.55);
    }
  }
  // Sharp endpoint lock-on diamond at x = 59
  const ex = 59;
  p.px(ex, 0, CORE);
  p.px(ex - 1, 0, CORE);
  p.px(ex + 1, 0, CORE);
  p.px(ex, -2, HOT);
  p.px(ex, 2, HOT);
  p.px(ex - 2, -1, RIM);
  p.px(ex - 2, 1, RIM);
  p.px(ex + 2, -1, RIM);
  p.px(ex + 2, 1, RIM);
  p.glowLine(2, 0, 61, 0, pulse ? 4.5 : 3.0, RIM, pulse ? 0.45 : 0.28);
}
