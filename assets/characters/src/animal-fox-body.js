// Animal Body Full Sheet 2/4: Desert Fennec Fox (사막여우 — 8-Dir Full Body Sheet, No Gun)
// 32x32, pivot [16, 28], 70 frames: 8 dirs x (2f idle @4fps + 6f walk @10fps) + 2f hurt + 4f death.
// Identical tag names to player-body-chibi-b.json; hand anchors & gunBehindAimDirs exported in meta.

import { EMPTY, drawShadow, overlay, flipRows, relightTopLeft, S_LEGS, SE_LEGS, makeFrameTags, makeFrameDurations, GUN_BEHIND_DIRS } from "./_animal-common.js";

export const meta = {
  name: "Animal Body — Desert Fox (8-Dir)",
  desc: "Desert fennec fox 8-dir body sheet (no gun): 2f idle @4fps, 6f bouncy walk @10fps, 2f hurt, 4f death. Pale cream fur + big flared ears + Move-channel props.",
  tags: ["character", "player", "body", "animal", "fox", "8dir"],
  size: [32, 32],
  origin: [16, 28],
  duration: 70 / 10,
  loop: true,
  fps: 10,
  bg: "ground",
  options: {
    furPalette: ["#FFF0D4", "#E6C498", "#F4BFA8", "#FFFFFF"],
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
  F: "#FFF0D4",
  f: "#E6C498",
  p: "#F4BFA8",
  w: "#FFFFFF",
};

const EARS_FRONT = [
  "................................","................................",
  ".......kkk...........kkk........",
  "......kFFpk.........kpFFk.......",
  "......kFppk.........kppFk.......",
  ".......kFppk.......kppFk........",
  "........kFFk.......kFFk.........",
];
const EARS_BACK = [
  "................................","................................",
  ".......kkk...........kkk........",
  "......kFFfk.........kfFFk.......",
  "......kFffk.........kffFk.......",
  ".......kFffk.......kffFk........",
  "........kFFk.......kFFk.........",
];
const EARS_SIDE = [
  "................................","................................",
  "........kkk.........kkk.........",
  ".......kFFpk.......kFFpk........",
  ".......kFppk.......kFppk........",
  "........kFpk.......kFpk.........",
  ".........kFk.......kFk..........",
];

const TAIL_SIDE = [
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
  "................................","................................","................................",
  "...kkkk.........................",
  "..kwwwkk........................",
  ".kwwwFFkk.......................",
  ".kwFFFFfk.......................",
  "..kFFFFffk......................",
  "...kfffffk......................",
  "....kkkkk.......................",
];
const TAIL_BACK = [
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
  "................................","................................","................................",
  "..............kkkk..............",
  ".............kwwwkk.............",
  "............kwwwFFk.............",
  "............kwFFFFk.............",
  ".............kFFFFk.............",
  "..............kkkk..............",
];

// 1. SOUTH (front)
const S_BODY = [
  "................................","................................","................................","................................",
  "..............kkkkk.............",
  "............khhbbbddk...........",
  "............kddddddddk..........",
  "......kkkhhbbbbbbbbbbddkkk......",
  ".....khhhbbbkkkkkkkkbbddddk.....",
  "......kkkkkkffffffffkkkkkk......",
  ".........kffFFFFFFFFFfk.........",
  ".........kfFwkFFFfkwFFk.........",
  ".........kFFkkFFFfkkFFk.........",
  "..........kFFFFkFFFFFk..........",
  "..........kkhnnnnnnkdk..........",
  "..........khhbbnnnnbbdk.........",
  ".........khhbbddnnbbddk.........",
  ".........khbbddddbbbbdk.........",
  "..........kbbbbbbbbbbdk.........",
  "...........kbbbbbbbbdk..........",
  "............kkbbbbdkk...........",
  "..............kkkk..............",
];

// 2. SOUTH-EAST (approved T-27)
const SE_BODY = [
  "................................","................................","................................","................................",
  ".............kkkkk..............",
  "...........khhbbbddk............",
  "...........kddddddddk...........",
  ".....kkkhhbbbbbbbbbbddkkk.......",
  "....khhhbbbkkkkkkkkbbddddk......",
  ".....kkkkkkffffffffkkkkkk.......",
  "........kffFFFFFFFFFk...........",
  "........kfFwkFFfFFwkk...........",
  "........kFFkkFFfFFkkkk..........",
  ".........kFFFFFFFFkFFk..........",
  ".........kkhnnnnnnkdk...........",
  ".........khhbbnnnnbbdk..........",
  ".........khhbbddnnbbddk.........",
  ".........khbbddddbbbbdk.........",
  "..........kbbbbbbbbbbdk.........",
  "..........kbbbbbbbbbbk..........",
  "...........kbbbbbbbdk...........",
  "............kkbbbbdkk...........",
  "..............kkkk..............",
];

// 3. EAST (side profile right)
const E_BODY = [
  "................................","................................","................................","................................",
  ".............kkkkk..............",
  "...........khhbbbdk.............",
  "...........kdddddddk............",
  "......kkkhhbbbbbbbbddkkk........",
  ".....khhhbbbkkkkkkkbbdddk.......",
  "......kkkkkkfffffffkkkkk........",
  ".........kffFFFFFFFk............",
  ".........kffFFFFwkk.............",
  ".........kffFFFFkkkk............",
  "..........kFFFFFFFkFk...........",
  "..........kkhnnnnnkdk...........",
  "..........khhbbnnnbbdk..........",
  "..........khhbbddnbbdk..........",
  "..........khbbddddbbdk..........",
  "...........kbbbbbbbbdk..........",
  "...........kbbbbbbbbk...........",
  "............kbbbbbbdk...........",
  ".............kkbbbdk............",
  "...............kkk..............",
];

// 4. NORTH-EAST (back-right 3/4 — rear ears, hat back, scarf knot, NO eyes!)
const NE_BODY = [
  "................................","................................","................................","................................",
  ".............kkkkk..............",
  "...........khhbbbddk............",
  "...........kddddddddk...........",
  ".....kkkhhbbbbbbbbbbddkkk.......",
  "....khhhbbbbbbbbbbbbdddddk......",
  ".....kkkkhhbbbbbbbbbbddkk.......",
  "........kkffffffffffkk..........",
  ".........kffffFFFFFFk...........",
  ".........kfffFFFFFFfk...........",
  ".........kkhnnknnnkdk...........",
  ".........khhbbnnbbbbdk..........",
  ".........khhbbbbbbbbddk.........",
  ".........khbbddddbbbbdk.........",
  "..........kbbbbbbbbbbdk.........",
  "..........kbbbbbbbbbbk..........",
  "...........kbbbbbbbdk...........",
  "............kkbbbbdkk...........",
  "..............kkkk..............",
];

// 5. NORTH (full back — rear ears, hat back, scarf knot, big fluffy tail on back!)
const N_BODY = [
  "................................","................................","................................","................................",
  "..............kkkkk.............",
  "............khhbbbddk...........",
  "............kddddddddk..........",
  "......kkkhhbbbbbbbbbbddkkk......",
  ".....khhhbbbbbbbbbbbbdddddk.....",
  "......kkkkhhbbbbbbbbbbddkk......",
  ".........kkffffffffffkk.........",
  "..........kfffFFFFFFfk..........",
  "..........kfffFFFFFFfk..........",
  "..........kkhnnknnnkdk..........",
  "..........khhbbnnbbbbdk.........",
  ".........khhbbbbbbbbbbdk........",
  ".........khbbddddbbbbddk........",
  "..........kbbbbbbbbbbdk.........",
  "...........kbbbbbbbbdk..........",
  "............kkbbbbdkk...........",
  "..............kkkk..............",
];

function makeDirCycle(body, ears, legs, tail, tailOnTop = false) {
  const mk = (bDy, lg, eDy, tDy, tDx = 0) => {
    let f = EMPTY;
    f = overlay(f, [lg[0], lg[0], ...lg], 21, 0);
    if (tail && !tailOnTop) f = overlay(f, tail, tDy, tDx);
    f = overlay(f, ears, eDy, 0);
    f = overlay(f, body, bDy, 0);
    if (tail && tailOnTop) f = overlay(f, tail, tDy, tDx);
    return f;
  };
  return [
    mk(0, legs.idle, 0, 0, 0),
    mk(1, legs.idle, 0, -1, 0),
    mk(1, legs.w1, 0, -1, 0),
    mk(0, legs.w2, 0, 0, 0),
    mk(-1, legs.w3, 0, 1, tailOnTop ? 0 : 1),
    mk(1, legs.w4, 0, -1, 0),
    mk(0, legs.w5, 0, 0, 0),
    mk(-1, legs.w6, 0, 1, tailOnTop ? 0 : 1),
  ];
}

const S_FRAMES = makeDirCycle(S_BODY, EARS_FRONT, S_LEGS, null);
const SE_FRAMES = makeDirCycle(SE_BODY, EARS_FRONT, SE_LEGS, TAIL_SIDE);
const E_FRAMES = makeDirCycle(E_BODY, EARS_SIDE, SE_LEGS, TAIL_SIDE);
const NE_FRAMES = makeDirCycle(NE_BODY, EARS_BACK, SE_LEGS, TAIL_SIDE);
const N_FRAMES = makeDirCycle(N_BODY, EARS_BACK, S_LEGS, TAIL_BACK, true);
const NW_FRAMES = NE_FRAMES.map((f) => relightTopLeft(flipRows(f)));
const W_FRAMES = E_FRAMES.map((f) => relightTopLeft(flipRows(f)));
const SW_FRAMES = SE_FRAMES.map((f) => relightTopLeft(flipRows(f)));

const HURT1 = SE_FRAMES[2].map((r) => r.replace(/[bhfFpn]/g, "w"));
const HURT2 = SE_FRAMES[2];

const DEATH1 = overlay(overlay(overlay(EMPTY, [SE_LEGS.w1[0], ...SE_LEGS.w1], 22, 0), EARS_FRONT, 2, -1), SE_BODY, 2, -1);
const DEATH2 = [
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
  "......kkk...kkkkk...kkk.........",
  ".....kFppkkhhbbbddkkppFk........",
  "....kkkhhbbbbbbbbbbddkkk........",
  "...khhhbbbkkkkkkkkbbddddk.......",
  "....kkkkkkffffffffkkkkkk........",
  ".......kFFkkFFfFFkkkk...........",
  ".......khhbbnnnnbbdk............",
  "..kkkk.khhbbddnnbbddk...........",
  ".kwwwFkkhbbddddbbbbdk...........",
  "..kFFFfkkbbbbbbbbbbdk...........",
  "...kkkk..kdddkk.kkdddk..........",
  ".........kkkkk...kkkkk..........",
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
  ".kwwwFkkhhbbbbbkkddddddddk......",
  ".kwFFFkhhbbnnnbbbkkkkkkkkk......",
  "..kfffkbbbbddddddbbbbdFFFk......",
  "...kkkkkbbbbbbbbbbdddkFFpk......",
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
  ".kwwwFkkhhbbbbbbkkdddddddk......",
  "..kfffkbbbbddddddbkFFFFFk.......",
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
  else drawShadow(p, -1.5, -1, isBounce ? 6.2 : 7.2, 2.1, 0.26);
  p.sprite(ALL_FRAMES[fi], PAL, -16, -28);
}
