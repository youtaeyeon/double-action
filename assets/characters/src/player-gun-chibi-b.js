// Player Gun Layer — Chibi B (8-Dir Full Sheet, Aim Channel)
// 32x32, pivot [16, 16], 8 fps, 24 frames — drop-in compatible with player-gun.json!
// Art Bible (2026-11-29): Gun body uses uniform 1px outline #3B2418 + shadow #7A3A22 + base #B85A2E;
// Aim channel light (no outline!) uses rim #FF3A5C, mid #FFC23A, core #FFF6B0.

import { hex } from "../../core/index.js";

export const AIM_DIRS = ["e", "se", "s", "sw", "w", "nw", "n", "ne"];
const ANGLES = [0, Math.PI * 0.25, Math.PI * 0.5, Math.PI * 0.75, Math.PI, -Math.PI * 0.75, -Math.PI * 0.5, -Math.PI * 0.25];

export const meta = {
  name: "Player Gun — Chibi B (8-Dir)",
  desc: "Chibi B Aim-channel revolver: 8 dirs x (aim + 2f shoot/recoil). Uniform #3B2418 outline on gun body, #FF3A5C/#FFC23A/#FFF6B0 muzzle anchor & flash.",
  tags: ["character", "player", "gun", "chibi", "aim", "8dir"],
  size: [32, 32],
  origin: [16, 16],
  duration: 24 / 8,
  loop: true,
  fps: 8,
  bg: "ground",
  options: {
    gunPalette: ["#3B2418", "#7A3A22", "#B85A2E", "#FF3A5C", "#FFC23A", "#FFF6B0"],
  },
};

const C = {
  k: hex("#3B2418"), // uniform 1px dark outline (Art Bible Sec 4)
  d: hex("#7A3A22"), // gun steel shadow / leather grip
  b: hex("#B85A2E"), // gun mid highlight
  r: hex("#FF3A5C"), // Aim channel rim (crimson-pink, L*~57)
  m: hex("#FFC23A"), // Aim channel mid (bright gold, L*~82)
  y: hex("#FFF6B0"), // Aim channel core (incandescent yellow, L*~96)
};

// Draw sleek chibi long-barrel peacemaker pointing along +x (rotated by painter angle).
// sy = -1 when aiming left so the grip always hangs downward naturally.
function drawRevolver(p, state, angle) {
  const sy = Math.cos(angle) < -0.01 ? -1 : 1;
  const kick = state === 1 ? -2 : state === 2 ? -1 : 0;
  const bx = 5 + kick;

  // Gloved hand + revolver grip (solid form with uniform #3B2418 outline)
  p.px(bx - 2, 0, C.k);
  p.px(bx - 2, 1 * sy, C.k);
  p.px(bx - 1, -1 * sy, C.k);
  p.px(bx - 1, 0, C.d);
  p.px(bx - 1, 1 * sy, C.d);
  p.px(bx - 1, 2 * sy, C.k);

  // Cylinder
  p.px(bx, -1 * sy, C.k);
  p.px(bx, 0, C.b);
  p.px(bx, 1 * sy, C.k);
  p.px(bx + 1, -1 * sy, C.k);
  p.px(bx + 1, 0, C.d);
  p.px(bx + 1, 1 * sy, C.k);

  // Long sleek barrel (solid steel form with 1px #3B2418 outline + hot aim-channel ridge)
  for (let i = 2; i <= 7; i++) {
    p.px(bx + i, -1 * sy, C.k);
    p.px(bx + i, 0, i <= 4 ? C.d : C.r);
    p.px(bx + i, 1 * sy, C.k);
  }
  // Muzzle tip: 1-2px Aim channel core (#FFF6B0) + mid (#FFC23A) — P2 gaze anchor (no outline!)
  p.px(bx + 7, 0, C.m);
  p.px(bx + 8, 0, C.y);

  if (state === 0) {
    // Crisp small Aim-channel gaze anchor glow
    p.glow(bx + 8, 0, 2.5, C.r, 0.30);
    p.glow(bx + 8, 0, 1.3, C.y, 0.45);
  } else if (state === 1) {
    // Sharp star muzzle flash (no outline: #FFF6B0 core + #FFC23A mid + #FF3A5C rim, fits cleanly inside 32x32)
    const mx = bx + 9;
    p.px(mx, 0, C.y);
    p.px(mx + 1, 0, C.y);
    p.px(mx + 2, 0, C.m);
    p.px(mx + 3, 0, C.r);
    p.px(mx, -1, C.y);
    p.px(mx, 1, C.y);
    p.px(mx, -2, C.m);
    p.px(mx, 2, C.m);
    p.px(mx, -3, C.r);
    p.px(mx, 3, C.r);
    p.px(mx + 1, -1, C.m);
    p.px(mx + 1, 1, C.m);
    p.px(mx + 2, -1, C.r);
    p.px(mx + 2, 1, C.r);
    p.glow(mx + 1, 0, 5.2, C.r, 0.55);
    p.glow(mx + 1, 0, 2.8, C.y, 0.75);
  } else {
    // Recoil embers cooling
    p.px(bx + 8, 0, C.m);
    p.px(bx + 9, 0, C.r);
    p.glow(bx + 8, 0, 3.2, C.r, 0.35);
    p.glow(bx + 8, 0, 1.6, C.y, 0.45);
  }
}

export const FRAME_TAGS = AIM_DIRS.flatMap((d, i) => [
  { name: `aim_${d}`, from: i * 3, to: i * 3, direction: "forward" },
  { name: `shoot_${d}`, from: i * 3 + 1, to: i * 3 + 2, direction: "forward" },
]);

export function draw(p, t) {
  const fi = Math.round(t * meta.fps) % 24;
  const dirIdx = Math.floor(fi / 3);
  const state = fi % 3;
  const ang = ANGLES[dirIdx];
  const prevCs = p.cs, prevSn = p.sn;
  p.cs = Math.cos(ang);
  p.sn = Math.sin(ang);
  drawRevolver(p, state, ang);
  p.cs = prevCs;
  p.sn = prevSn;
}
