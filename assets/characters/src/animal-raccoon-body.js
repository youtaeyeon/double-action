// Animal Body Full Sheet 1/4: Bandit Raccoon (너구리 — 8-Dir Full Body Sheet, No Gun)
// 32x32, pivot [16, 28], 70 frames: 8 dirs x (2f idle @4fps + 6f walk @10fps) + 2f hurt + 4f death.
// Identical tag names to player-body-chibi-b.json; hand anchors & gunBehindAimDirs exported in meta.

import { EMPTY, drawShadow, overlay, flipRows, relightTopLeft, S_LEGS, SE_LEGS, makeFrameTags, makeFrameDurations, GUN_BEHIND_DIRS } from "./_animal-common.js";

export const meta = {
  name: "Animal Body — Bandit Raccoon (8-Dir)",
  desc: "Bandit raccoon 8-dir body sheet (no gun): 2f idle @4fps, 6f bouncy walk @10fps, 2f hurt, 4f death. Silver-grey fur + charcoal mask + Move-channel props.",
  tags: ["character", "player", "body", "animal", "raccoon", "8dir"],
  size: [32, 32],
  origin: [16, 28],
  duration: 70 / 10,
  loop: true,
  fps: 10,
  bg: "ground",
  options: {
    furPalette: ["#D4DAE4", "#7A8290", "#26222B", "#FFFFFF"],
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
  f: "#D4DAE4",
  g: "#7A8290",
  m: "#26222B",
  w: "#FFFFFF",
};

// Tail sprites for side/diag and rear
const TAIL_SIDE = [
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
  "................................","................................","................................",
  "..kkkk..........................",
  ".kmmffk.........................",
  ".kfmmmfk........................",
  ".kmmfmmfk.......................",
  "..kfmmmfmk......................",
  "...kmmffmk......................",
  "....kkkkk.......................",
];
const TAIL_BACK = [
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
  "..............kkkk..............",
  ".............kmmffk.............",
  ".............kfmmmk.............",
  ".............kmmffk.............",
  ".............kfmmmk.............",
  "..............kkkk..............",
];

// 1. SOUTH (front)
const S_BODY = [
  "................................","................................","................................","................................",
  "...........kk.kkkkkk.kk.........",
  "..........kwfkhhbbbdkfwk........",
  "..........kggkddddddkggk........",
  "......kkkhhbbbbbbbbbbddkkk......",
  ".....khhhbbbkkkkkkkkbbddddk.....",
  "......kkkkkkggggggggkkkkkk......",
  ".........kgfffffffffffgk........",
  ".........kmmwkmffmkwmmmk........",
  ".........kmmmkmffmkmmmmk........",
  "..........kwwwwkwwwwwwk.........",
  ".........kkhhbbbbbbddkk.........",
  ".........khhbbnnnnnbbddk........",
  "........khhbbbnnnnnbbbddk.......",
  "........kbbbddbbbbbbddbbdk......",
  ".........kbbbbddddddbbbdk.......",
  "..........kbbbbbbbbbbbdk........",
  "...........kkbbbbbbbdkk.........",
  ".............kkbbbkk............",
  "...............kkk..............",
];
const S_BODY_UP = [...S_BODY];
S_BODY_UP[3] = "...........kk........kk.........";
S_BODY_UP[4] = "..........kwfkkkkkkkkfwk........";

// 2. SOUTH-EAST (approved T-27)
const SE_BODY = [
  "................................","................................","................................","................................",
  "..........kk.kkkkkk.kk..........",
  ".........kwfkhhbbbdkfwk.........",
  ".........kggkddddddkggk.........",
  ".....kkkhhbbbbbbbbbbddkkk.......",
  "....khhhbbbkkkkkkkkbbddddk......",
  ".....kkkkkkggggggggkkkkkk.......",
  "........kgfffffffffffk..........",
  "........kmmmwkmffmwmmk..........",
  "........kmmmmkmffmmmmk..........",
  ".........kwwwwwwwkmwk...........",
  "........kkhhbbbbbbddkk..........",
  "........khhbbnnnnnbbddk.........",
  "........khhbbbnnnbbbbddk........",
  "........kbbbddbbbbddbbdk........",
  ".........kbbbbddddbbbdk.........",
  ".........kbbbbbbbbbbbdk.........",
  "..........kkbbbbbbbbdkk.........",
  "............kkbbbbkk............",
  "..............kkkk..............",
];
const SE_BODY_UP = [...SE_BODY];
SE_BODY_UP[3] = "..........kk........kk..........";
SE_BODY_UP[4] = ".........kwfkkkkkkkkfwk.........";

// 3. EAST (side profile right)
const E_BODY = [
  "................................","................................","................................","................................",
  "...........kk.kkkkk.kk..........",
  "..........kwfkhhbbdkfwk.........",
  "..........kggkdddddkggk.........",
  "......kkkhhbbbbbbbbbddkkk.......",
  ".....khhhbbbkkkkkkkbbddddk......",
  "......kkkkkkgggggggkkkkkk.......",
  ".........kgfffffffffk...........",
  ".........kgffmmmmwmmk...........",
  ".........kgffmmmmmmmk...........",
  "..........kwwwwwwwkmk...........",
  ".........kkhhbbbbbbddk..........",
  ".........khhbbnnnnbbddk.........",
  ".........khhbbbnnbbbbdk.........",
  ".........kbbbddbbbddbbk.........",
  "..........kbbbbdddbbbdk.........",
  "..........kbbbbbbbbbbdk.........",
  "...........kkbbbbbbbdk..........",
  ".............kkbbbkk............",
  "...............kkk..............",
];
const E_BODY_UP = [...E_BODY];
E_BODY_UP[3] = "...........kk.......kk..........";
E_BODY_UP[4] = "..........kwfkkkkkkkfwk.........";

// 4. NORTH-EAST (back-right 3/4 — hat back, rear ears, scarf knot, NO eyes, striped tail visible!)
const NE_BODY = [
  "................................","................................","................................","................................",
  "..........kk.kkkkkk.kk..........",
  ".........kggkhhbbbdkggk.........",
  ".........kggkddddddkggk.........",
  ".....kkkhhbbbbbbbbbbddkkk.......",
  "....khhhbbbbbbbbbbbbdddddk......",
  ".....kkkkhhbbbbbbbbbbddkk.......",
  "........kkggggggggggkk..........",
  ".........kggggggggggk...........",
  ".........kggffffffggk...........",
  "........kkhhbbbbbbddkk..........",
  "........khhbbnnknnnbbdk.........",
  "........khhbbbbnnbbbbddk........",
  "........khhbbbbbbbbbbddk........",
  "........kbbbddbbbbddbbdk........",
  ".........kbbbbddddbbbdk.........",
  ".........kbbbbbbbbbbbdk.........",
  "..........kkbbbbbbbbdkk.........",
  "............kkbbbbkk............",
  "..............kkkk..............",
];
const NE_BODY_UP = [...NE_BODY];
NE_BODY_UP[3] = "..........kk........kk..........";
NE_BODY_UP[4] = ".........kggkkkkkkkkggk.........";

// 5. NORTH (full back — hat back, rear ears, scarf knot, striped tail prominently on back!)
const N_BODY = [
  "................................","................................","................................","................................",
  "...........kk.kkkkkk.kk.........",
  "..........kggkhhbbbdkggk........",
  "..........kggkddddddkggk........",
  "......kkkhhbbbbbbbbbbddkkk......",
  ".....khhhbbbbbbbbbbbbdddddk.....",
  "......kkkkhhbbbbbbbbbbddkk......",
  ".........kkggggggggggkk.........",
  "..........kggggggggggk..........",
  "..........kggffffffggk..........",
  ".........kkhhbbbbbbddkk.........",
  ".........khhbbnnknnnbbdk........",
  "........khhbbbbnnbbbbbbdk.......",
  "........khhbbbbbbbbbbbbdk.......",
  "........kbbbddbbbbbbddbbdk......",
  ".........kbbbbddddddbbbdk.......",
  "..........kbbbbbbbbbbbdk........",
  "...........kkbbbbbbbdkk.........",
  ".............kkbbbkk............",
  "...............kkk..............",
];
const N_BODY_UP = [...N_BODY];
N_BODY_UP[3] = "...........kk........kk.........";
N_BODY_UP[4] = "..........kggkkkkkkkkggk........";

function makeDirCycle(body, bodyUp, legs, tail, tailOnTop = false) {
  const mk = (b, bDy, lg, tDy, tDx = 0) => {
    let f = EMPTY;
    f = overlay(f, [lg[0], lg[0], ...lg], 21, 0);
    if (tail && !tailOnTop) f = overlay(f, tail, tDy, tDx);
    f = overlay(f, b, bDy, 0);
    if (tail && tailOnTop) f = overlay(f, tail, tDy, tDx);
    return f;
  };
  return [
    mk(body, 0, legs.idle, 0, 0),
    mk(bodyUp, 1, legs.idle, -1, 0),
    mk(bodyUp, 1, legs.w1, -1, 0),
    mk(body, 0, legs.w2, 0, 0),
    mk(body, -1, legs.w3, 1, tailOnTop ? 0 : 1),
    mk(bodyUp, 1, legs.w4, -1, 0),
    mk(body, 0, legs.w5, 0, 0),
    mk(body, -1, legs.w6, 1, tailOnTop ? 0 : 1),
  ];
}

const S_FRAMES = makeDirCycle(S_BODY, S_BODY_UP, S_LEGS, null);
const SE_FRAMES = makeDirCycle(SE_BODY, SE_BODY_UP, SE_LEGS, TAIL_SIDE);
const E_FRAMES = makeDirCycle(E_BODY, E_BODY_UP, SE_LEGS, TAIL_SIDE);
const NE_FRAMES = makeDirCycle(NE_BODY, NE_BODY_UP, SE_LEGS, TAIL_SIDE);
const N_FRAMES = makeDirCycle(N_BODY, N_BODY_UP, S_LEGS, TAIL_BACK, true);
const NW_FRAMES = NE_FRAMES.map((f) => relightTopLeft(flipRows(f)));
const W_FRAMES = E_FRAMES.map((f) => relightTopLeft(flipRows(f)));
const SW_FRAMES = SE_FRAMES.map((f) => relightTopLeft(flipRows(f)));

// Hurt (2f) & Death (4f)
const HURT1 = SE_FRAMES[2].map((r) => r.replace(/[bhfgn]/g, "w"));
const HURT2 = SE_FRAMES[2];

const DEATH1 = overlay(overlay(EMPTY, [SE_LEGS.w1[0], ...SE_LEGS.w1], 22, 0), SE_BODY, 2, -1);
const DEATH2 = [
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
  ".........kk.kkkkkk.kk...........",
  "........kwfkhhbbbdkfwk..........",
  "....kkkhhbbbbbbbbbbddkkk........",
  "...khhhbbbkkkkkkkkbbddddk.......",
  "....kkkkkkggggggggkkkkkk........",
  ".......kmmmwkmffmwmmk...........",
  ".......kkhhbbbbbbddkk...........",
  "......khhbbnnnnnbbddk...........",
  "..kkkkkbbbddbbbbddbbdk..........",
  ".kmmffkbbbbddddddbbbdk..........",
  "..kmmfkkbbbbbbbbbbdkk...........",
  "...kkkk.kdddkk.kkdddk...........",
  "........kkkkk...kkkkk...........",
  "................................","................................","................................","................................",
  "................................","................................","................................",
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
  ".kmmffkkhhbbbbbkkddddddddk......",
  ".kfmmmkhhbbnnnbbbkkkkkkkkk......",
  "..kmmfkbbbbddddddbbbbdggfk......",
  "...kkkkkbbbbbbbbbbdddkmmwk......",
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
  ".kmmffkkhhbbbbbbkkdddddddk......",
  "..kmmfkbbbbddddddbkgggggk.......",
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
