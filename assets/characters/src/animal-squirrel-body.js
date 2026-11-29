// Animal Body Full Sheet 3/4: Striped Red Squirrel (붉은다람쥐 — 8-Dir Full Body Sheet, No Gun)
// 32x32, pivot [16, 28], 70 frames: 8 dirs x (2f idle @4fps + 6f walk @10fps) + 2f hurt + 4f death.
// Identical tag names to player-body-chibi-b.json; hand anchors & gunBehindAimDirs exported in meta.

import { EMPTY, drawShadow, overlay, flipRows, relightTopLeft, S_LEGS, SE_LEGS, makeFrameTags, makeFrameDurations, GUN_BEHIND_DIRS } from "./_animal-common.js";

export const meta = {
  name: "Animal Body — Red Squirrel (8-Dir)",
  desc: "Striped red squirrel 8-dir body sheet (no gun): 2f idle @4fps, 6f bouncy walk @10fps, 2f hurt, 4f death. Russet fur + giant curled S-tail + Move-channel props.",
  tags: ["character", "player", "body", "animal", "squirrel", "8dir"],
  size: [32, 32],
  origin: [16, 28],
  duration: 70 / 10,
  loop: true,
  fps: 10,
  bg: "ground",
  options: {
    furPalette: ["#9E3820", "#C8522E", "#4E1C14", "#FFF2D0"],
    propPalette: ["#3B2418", "#7A3A22", "#B85A2E", "#E89A50", "#FFD98A"],
  },
};

export const HAND = {
  s: [20, 19],
  se: [19, 19],
  e: [19, 18],
  ne: [19, 17],
  n: [19, 17],
  nw: [12, 17],
  w: [12, 18],
  sw: [12, 19],
};
export const GUN_BEHIND_AIM_DIRS = GUN_BEHIND_DIRS;

const PAL = {
  k: "#3B2418",
  d: "#7A3A22",
  b: "#B85A2E",
  h: "#E89A50",
  n: "#FFD98A",
  r: "#9E3820",
  R: "#C8522E",
  s: "#4E1C14",
  c: "#FFF2D0",
  w: "#FFFFFF",
};

const TAIL_SIDE = [
  "................................","................................","................................","................................",
  "................................",
  "....kkkk........................",
  "...kRRRRk.......................",
  "..kRRrRRsk......................",
  "..kRrrsrk.......................",
  "..kRrsck........................",
  "..krRcrk........................",
  "...krrk.........................",
  "...krrk.........................",
  "..kRRrkk........................",
  "..kRrrsk........................",
  "..krrscrk.......................",
  "...krscrk.......................",
  "...krrsrk.......................",
  "....krrrk.......................",
  ".....krrk.......................",
  "......kkk.......................",
];
const TAIL_BACK = [
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
  "................................","................................",
  "..............kkkk..............",
  ".............kRRRRk.............",
  "............kRRrsRRk............",
  "............kRrscRrk............",
  "............kRrsrRrk............",
  ".............krrsrk.............",
  "............kRRrsRRk............",
  "............kRrscRrk............",
  "............kRrsrRrk............",
  ".............krrrrk.............",
  "..............kkkk..............",
];

// 1. SOUTH (front — curled tail tip peeking behind left shoulder)
const S_BODY = [
  "................................","................................","................................","................................",
  "................................",
  ".............kkkkkk.............",
  "...........kkhhbbbdk............",
  "..........khbbbbbbdk............",
  "........kddddddddddkk...........",
  ".......kkhhbbbbbbddkkk..........",
  ".........kkkkrrrrkkkk...........",
  "..........kRRrrrrrRk............",
  "..........kRrwkrrkwRk...........",
  "..........kRrkkrrkkRk...........",
  "..........kRRccccccRk...........",
  ".........khbbnnnnnbbdk..........",
  ".........khbbnnnnnbbdk..........",
  ".........krsrcccccrsrk..........",
  ".........krscccccccsk...........",
  ".........krscccccccsk...........",
  "..........krrrrrrrrk............",
  "...........kkkkkkkk.............",
];

// 2. SOUTH-EAST (approved T-27)
const SE_BODY = [
  "................................","................................","................................","................................",
  "................................",
  ".............kkkkkk.............",
  "...........kkhhbbbdk............",
  "..........khbbbbbbdk............",
  "........kddddddddddkk...........",
  ".......kkhhbbbbbbddkkk..........",
  ".........kkkkrrrrkkkk...........",
  "..........kRRrrrrrrk............",
  "..........kRrwkrrwkk............",
  "..........kRrkkrrkkk............",
  "..........kRRcccccck............",
  ".........khbbnnnnbbdk...........",
  ".........khbbnnnnbbdk...........",
  ".........krsrccccrsrk...........",
  ".........krsccccccsrk...........",
  ".........krsccccccsrk...........",
  "..........krrrrrrrrk............",
  "...........kkkkkkkk.............",
];

// 3. EAST (side profile right)
const E_BODY = [
  "................................","................................","................................","................................",
  "................................",
  ".............kkkkkk.............",
  "...........kkhhbbbdk............",
  "..........khbbbbbbdk............",
  "........kddddddddddkk...........",
  ".......kkhhbbbbbbddkkk..........",
  ".........kkkkrrrrkkkk...........",
  "..........kRRrrrrrk.............",
  "..........kRRrrrwkk.............",
  "..........kRRrrrkkk.............",
  "..........kRRccccck.............",
  ".........khbbnnnbbdk............",
  ".........khbbnnnbbdk............",
  ".........krsrcccrsrk............",
  ".........krscccccsrk............",
  ".........krscccccsrk............",
  "..........krrrrrrrk.............",
  "...........kkkkkkk..............",
];

// 4. NORTH-EAST (back-right 3/4 — hat back, striped back fur, scarf knot, giant tail!)
const NE_BODY = [
  "................................","................................","................................","................................",
  "................................",
  ".............kkkkkk.............",
  "...........kkhhbbbdk............",
  "..........khbbbbbbdk............",
  "........kddddddddddkk...........",
  ".......kkhhbbbbbbbddkk..........",
  ".........kkkkrrrrkkkk...........",
  "..........kRRrrrrrrk............",
  "..........kRrsccrsrk............",
  "..........kRrsccrsrk............",
  ".........khbbnnknbbdk...........",
  ".........khbbnnbbbbdk...........",
  ".........kRrsccrsrrk............",
  ".........kRrsccrsrrk............",
  ".........kRrsccrsrrk............",
  "..........krrrrrrrrk............",
  "...........kkkkkkkk.............",
];

// 5. NORTH (full back — giant curled S-tail prominently rising behind back!)
const N_BODY = [
  "................................","................................","................................","................................",
  "................................",
  ".............kkkkkk.............",
  "...........kkhhbbbdk............",
  "..........khbbbbbbdk............",
  "........kddddddddddkk...........",
  ".......kkhhbbbbbbbddkk..........",
  ".........kkkkrrrrkkkk...........",
  "..........kRRrrrrrRk............",
  "..........kRrsccrsRk............",
  "..........kRrsccrsRk............",
  ".........khbbnnknnbbdk..........",
  ".........khbbnnnnbbbdk..........",
  ".........kRrsccrsrrrk...........",
  ".........kRrsccrsrrrk...........",
  ".........kRrsccrsrrrk...........",
  "..........krrrrrrrrk............",
  "...........kkkkkkkk.............",
];

function makeDirCycle(body, legs, tail, tailOnTop = false) {
  const mk = (bDy, lg, tDy, tDx = 0) => {
    let f = EMPTY;
    f = overlay(f, [lg[0], lg[0], ...lg], 21, 0);
    if (tail && !tailOnTop) f = overlay(f, tail, tDy, tDx);
    f = overlay(f, body, bDy, 0);
    if (tail && tailOnTop) f = overlay(f, tail, tDy, tDx);
    return f;
  };
  return [
    mk(0, legs.idle, 0, 0),
    mk(1, legs.idle, -1, 0),
    mk(1, legs.w1, -1, 0),
    mk(0, legs.w2, 0, 0),
    mk(-1, legs.w3, 1, 0),
    mk(1, legs.w4, -1, 0),
    mk(0, legs.w5, 0, 0),
    mk(-1, legs.w6, 1, 0),
  ];
}

const S_FRAMES = makeDirCycle(S_BODY, S_LEGS, TAIL_SIDE, false);
const SE_FRAMES = makeDirCycle(SE_BODY, SE_LEGS, TAIL_SIDE, false);
const E_FRAMES = makeDirCycle(E_BODY, SE_LEGS, TAIL_SIDE, false);
const NE_FRAMES = makeDirCycle(NE_BODY, SE_LEGS, TAIL_SIDE, false);
const N_FRAMES = makeDirCycle(N_BODY, S_LEGS, TAIL_BACK, true);
const NW_FRAMES = NE_FRAMES.map((f) => relightTopLeft(flipRows(f)));
const W_FRAMES = E_FRAMES.map((f) => relightTopLeft(flipRows(f)));
const SW_FRAMES = SE_FRAMES.map((f) => relightTopLeft(flipRows(f)));

const HURT1 = SE_FRAMES[2].map((r) => r.replace(/[bhrRcn]/g, "w"));
const HURT2 = SE_FRAMES[2];

const DEATH1 = overlay(overlay(overlay(EMPTY, [SE_LEGS.w1[0], ...SE_LEGS.w1], 22, 0), TAIL_SIDE, 2, -1), SE_BODY, 2, -1);
const DEATH2 = [
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
  "................................","................................","................................","................................","................................",
  "...kkkk......kkkkkk.............",
  "..kRRRRk...kkhhbbbdk............",
  "..kRrrsrkkddddddddddkk..........",
  "..kRrsckkhhbbbbbbddkkk..........",
  "...krrk..kRrwkrrwkk.............",
  "..kRRrkk.khbbnnnnbbdk...........",
  "..krrscrkkrsccccccsrk...........",
  "...krrsrkkrsccccccsrk...........",
  "....krrrk.krrrrrrrrk............",
  ".....kkkk.kdddkk.kkdddk.........",
  "..........kkkkk...kkkkk.........",
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
];
const DEATH3 = [
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
  "................................",
  "..................kkkkkk........",
  "................kkhhbbbdk.......",
  "..kkkk..kkkkkkk.khbbbbbbdk......",
  ".kRRRRkkhhbbbbbkkddddddddk......",
  ".kRrsrkkrscccccrkkkkkkkkkk......",
  "..krrsrkrrrrrrrrrrrrdRRrk.......",
  "...kkkkkrrrrrrrrrrddkRRck.......",
  ".....kkkkddddddddddkk.kkk.......",
  "........kkkkkkkkkkkk............",
  "................................","................................","................................","................................",
  "................................","................................",
];
const DEATH4 = [
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
  "................................","................................","................................",
  "...................kkkkk........",
  "..kkkk..kkkkkkkk..khhbbdk.......",
  ".kRRRRkkrscccccckkdddddddk......",
  "..krrsrkrrrrrrrrrrbkRRrk........",
  "...kkkkkddddddddddk.kkkk........",
  "......kkkkkkkkkkkk..............",
  "................................","................................","................................","................................",
  "................................","................................","................................",
];

const ALL_FRAMES = [
  ...S_FRAMES, ...SE_FRAMES, ...E_FRAMES, ...NE_FRAMES,
  ...N_FRAMES, ...NW_FRAMES, ...W_FRAMES, ...SW_FRAMES,
  HURT1, HURT2, DEATH1, DEATH2, DEATH3, DEATH4,
];

export const FRAME_TAGS = makeFrameTags();
export const FRAME_DURATIONS = makeFrameDurations();

export function draw(p, t) {
  const fi = Math.round(t * meta.fps) % ALL_FRAMES.length;
  const isBounce = fi < 64 && (fi % 8 === 4 || fi % 8 === 7);
  if (fi >= 68) drawShadow(p, 0, -1, 10, 2.3, 0.25);
  else drawShadow(p, -1.5, -1, isBounce ? 6.0 : 7.0, 2.1, 0.26);
  p.sprite(ALL_FRAMES[fi], PAL, -16, -28);
}
