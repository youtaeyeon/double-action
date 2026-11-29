// Enemy Charge Telegraph — Overhead Warning Exclamation + Arrow (돌진 예고)
// 32x32, pivot [16, 28], 16 fps, duration 0.5s, one-shot (ends empty at t = 0.5).
// Enemy Channel (inverted value): dark ink core #2B1D2E + bright lavender rim #C9A2FF.

import { hex, clamp } from "../../core/index.js";

export const meta = {
  name: "Enemy Charge Telegraph",
  desc: "Snappy 0.5s overhead warning exclamation (!) and chevron burst for charger windup (#2B1D2E core + #C9A2FF rim).",
  tags: ["enemy", "telegraph", "charge", "warning"],
  size: [32, 32],
  origin: [16, 28],
  duration: 0.5,
  loop: false,
  fps: 16,
  bg: "ground",
  options: {
    palette: ["#2B1D2E", "#4A2A5C", "#6E3F82", "#C9A2FF", "#EAD6FF"],
  },
};

const PAL_NORMAL = {
  c: "#2B1D2E", // dark core
  r: "#C9A2FF", // bright lavender rim
  h: "#EAD6FF", // peak pop
};
const PAL_FLASH = {
  c: "#4A2A5C",
  r: "#EAD6FF",
  h: "#FFFFFF",
};

const EXCL_BIG = [
  "....rrrr....",
  "...rhcccr...",
  "...rccccr...",
  "...rccccr...",
  "...rccccr...",
  "....rccr....",
  "....rccr....",
  ".....rr.....",
  "............",
  "....rrrr....",
  "...rhcccr...",
  "...rccccr...",
  "....rrrr....",
];

const EXCL_SMALL = [
  ".....rr.....",
  "....rccr....",
  "....rccr....",
  "....rccr....",
  ".....rr.....",
  "............",
  "....rrrr....",
  "....rccr....",
  ".....rr.....",
];

export function draw(p, t) {
  const u = clamp(t / meta.duration);
  if (u >= 0.98) return; // ends empty

  // Pop-in bounce over first 0.12s, urgent double pulse, crisp shrink-out at end
  const bounceY = u < 0.18 ? Math.round((1 - u / 0.18) * 4) : 0;
  const flash = (u > 0.15 && u < 0.30) || (u > 0.55 && u < 0.72);
  const pal = flash ? PAL_FLASH : PAL_NORMAL;

  if (u > 0.85) {
    p.sprite(EXCL_SMALL, pal, -6, -18);
    p.glow(0, -14, 4, hex("#C9A2FF"), 0.25);
    return;
  }

  p.sprite(EXCL_BIG, pal, -6, -21 + bounceY);

  // Subtle radial alert rays on pop frames
  if (u < 0.35 || (u > 0.55 && u < 0.75)) {
    const r = u < 0.35 ? 7 + Math.round(u * 10) : 9;
    const rc = hex(flash ? "#EAD6FF" : "#C9A2FF");
    p.px(-r, -17 + bounceY, rc);
    p.px(-r + 1, -18 + bounceY, rc);
    p.px(r, -17 + bounceY, rc);
    p.px(r - 1, -18 + bounceY, rc);
    p.px(0, -23 + bounceY, rc);
  }

  p.glow(0, -15 + bounceY, 6, hex("#C9A2FF"), flash ? 0.55 : 0.32);
}
