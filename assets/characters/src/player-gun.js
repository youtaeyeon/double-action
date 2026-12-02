// Player Gun Layer (Aim Channel — P2 independent weapon layer)
// 32x32, pivot [16, 16] (shoulder/chest anchor so Godot attaches to player torso).
// Sunset rim + incandescent core palette (Art Bible Sec 4).
// Frame layout (24 frames @ 8fps):
//   8 directions (e, se, s, sw, w, nw, n, ne) x [aim (1f), shoot_flash (1f), shoot_recoil (1f)]

import { hex } from "../../core/index.js";

export const AIM_DIRS = ["e", "se", "s", "sw", "w", "nw", "n", "ne"];
const ANGLES = [0, Math.PI * 0.25, Math.PI * 0.5, Math.PI * 0.75, Math.PI, -Math.PI * 0.75, -Math.PI * 0.5, -Math.PI * 0.25];

export const meta = {
  name: "Player Gun — Sunset Revolver (8-Dir)",
  desc: "P2 Aim-channel revolver layer: 8 directions x (aim + 2f shoot/recoil). Dark crimson steel, sunset orange ridge, incandescent muzzle tip.",
  tags: ["character", "player", "gun", "aim", "8dir"],
  size: [32, 32],
  origin: [16, 16],
  duration: 24 / 8,
  loop: true,
  fps: 8,
  bg: "ground",
  options: {
    gunPalette: ["#3d1012", "#8c1d1c", "#E8452C", "#ff8a2a", "#ffc46a", "#FFF2A8", "#fffbe8"],
  },
};

const C = {
  k: hex("#2A1E17"), // gloved hand outline
  d: hex("#4f3f2c"), // leather glove
  g: hex("#3d1012"), // dark crimson-iron steel outline
  r: hex("#8c1d1c"), // crimson barrel / cylinder
  e: hex("#E8452C"), // sunset red rim
  o: hex("#ff8a2a"), // hot orange top ridge
  y: hex("#FFF2A8"), // incandescent yellow core
  w: hex("#fffbe8"), // white-hot muzzle tip
};

// Draw thin sharp revolver pointing along +x (rotated by painter angle).
// sy = -1 when aiming left so the grip always hangs downward naturally.
function drawRevolver(p, state, angle) {
  const sy = Math.cos(angle) < -0.01 ? -1 : 1;
  const kick = state === 1 ? -2 : state === 2 ? -1 : 0;
  const bx = 5 + kick;

  // Gloved hand gripping handle
  p.px(bx - 2, 0, C.k);
  p.px(bx - 2, 1 * sy, C.k);
  p.px(bx - 1, 0, C.d);
  p.px(bx - 1, 1 * sy, C.d);
  p.px(bx - 1, 2 * sy, C.g);

  // Cylinder & frame
  p.px(bx, -1 * sy, C.g);
  p.px(bx, 0, C.r);
  p.px(bx, 1 * sy, C.g);
  p.px(bx + 1, -1 * sy, C.g);
  p.px(bx + 1, 0, C.r);
  p.px(bx + 1, 1 * sy, C.g);

  // Thin sharp barrel (straight line, sunset orange lit top, dark steel underside)
  for (let i = 2; i <= 7; i++) {
    p.px(bx + i, -1 * sy, C.g);
    p.px(bx + i, 0, i <= 4 ? C.e : C.o);
    p.px(bx + i, 1 * sy, C.g);
  }
  // Muzzle tip (1-2 bright incandescent pixels — P2 gaze anchor)
  p.px(bx + 7, 0, C.y);
  p.px(bx + 8, 0, C.w);

  if (state === 0) {
    p.glow(bx + 8, 0, 2.6, C.e, 0.28);
    p.glow(bx + 8, 0, 1.3, C.y, 0.42);
  } else if (state === 1) {
    // Sharp star muzzle flash (Hero shape language: sharp, bright, white-hot core + sunset rim)
    const mx = bx + 9;
    p.px(mx, 0, C.w);
    p.px(mx + 1, 0, C.w);
    p.px(mx + 2, 0, C.y);
    p.px(mx + 3, 0, C.e);
    p.px(mx, -1, C.y);
    p.px(mx, 1, C.y);
    p.px(mx, -2, C.e);
    p.px(mx, 2, C.e);
    p.px(mx + 1, -1, C.o);
    p.px(mx + 1, 1, C.o);
    p.glow(mx + 1, 0, 5.2, C.e, 0.50);
    p.glow(mx, 0, 2.8, C.y, 0.70);
  } else {
    p.px(bx + 8, 0, C.y);
    p.px(bx + 9, 0, C.o);
    p.glow(bx + 8, 0, 3.4, C.e, 0.35);
    p.glow(bx + 8, 0, 1.8, C.y, 0.45);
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
