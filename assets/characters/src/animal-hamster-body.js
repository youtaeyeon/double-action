// Animal Body Full Sheet 4/4: Calico Hamster (햄스터 — 8-Dir Full Body Sheet, No Gun)
// 32x32, pivot [16, 28], 70 frames: 8 dirs x (2f idle @4fps + 6f walk @10fps) + 2f hurt + 4f death.
// Identical tag names to player-body-chibi-b.json; hand anchors & gunBehindAimDirs exported in meta.

import { EMPTY, drawShadow, overlay, flipRows, relightTopLeft, makeFrameTags, makeFrameDurations, GUN_BEHIND_DIRS } from "./_animal-common.js";

export const meta = {
  name: "Animal Body — Calico Hamster (8-Dir)",
  desc: "Calico hamster 8-dir body sheet (no gun): 2f puff-cheek idle @4fps, 6f bouncy walk @10fps, 2f hurt, 4f death. Cream & apricot patches + Move-channel props.",
  tags: ["character", "player", "body", "animal", "hamster", "8dir"],
  size: [32, 32],
  origin: [16, 28],
  duration: 70 / 10,
  loop: true,
  fps: 10,
  bg: "ground",
  options: {
    furPalette: ["#FFF7E6", "#F7B65A", "#D97F2E", "#F4B4A8"],
    propPalette: ["#3B2418", "#7A3A22", "#B85A2E", "#E89A50", "#FFD98A"],
  },
};

export const HAND = {
  s: [20, 20],
  se: [19, 20],
  e: [19, 19],
  ne: [19, 18],
  n: [19, 18],
  nw: [12, 18],
  w: [12, 19],
  sw: [12, 20],
};
export const GUN_BEHIND_AIM_DIRS = GUN_BEHIND_DIRS;

const PAL = {
  k: "#3B2418",
  d: "#7A3A22",
  b: "#B85A2E",
  h: "#E89A50",
  n: "#FFD98A",
  c: "#FFF7E6",
  a: "#F7B65A",
  A: "#D97F2E",
  p: "#F4B4A8",
  w: "#FFFFFF",
};

const EARS_FRONT = [
  "................................","................................","................................","................................","................................",
  ".........kk.........kk..........",
  "........kppk.......kppk.........",
  "........kaak.......kaak.........",
];
const EARS_BACK = [
  "................................","................................","................................","................................","................................",
  ".........kk.........kk..........",
  "........kaak.......kaak.........",
  "........kAAk.......kAAk.........",
];
const EARS_SIDE = [
  "................................","................................","................................","................................","................................",
  "..........kk.......kk...........",
  ".........kppk.....kppk..........",
  ".........kaak.....kaak..........",
];

// Stubby cute hamster legs (shorter than raccoon/fox/squirrel!)
const H_S_LEGS = {
  idle: [
    "...........kddk..kddk...........",
    "...........kddk..kddk...........",
    "..........kdddk..kdddk..........",
    "..........kkkk....kkkk..........",
  ],
  w1: [
    "...........kddk..kddk...........",
    "...........kddk..kkkk...........",
    "..........kdddk.................",
    "..........kkkk..................",
  ],
  w2: [
    "...........kddk..kddk...........",
    "...........kddk..kddk...........",
    "..........kdddk..kkkk...........",
    "..........kkkk..................",
  ],
  w3: [
    "...........kddk..kddk...........",
    "...........kkkk..kdddk..........",
    ".................kkkk...........",
    "................................",
  ],
  w4: [
    "...........kddk..kddk...........",
    "...........kkkk..kddk...........",
    ".................kdddk..........",
    ".................kkkk...........",
  ],
  w5: [
    "...........kddk..kddk...........",
    "...........kddk..kddk...........",
    "...........kkkk..kdddk..........",
    ".................kkkk...........",
  ],
  w6: [
    "...........kddk..kddk...........",
    "..........kdddk..kkkk...........",
    "..........kkkk..................",
    "................................",
  ],
};

const H_SE_LEGS = {
  idle: [
    "...........kddk..kddk...........",
    "...........kddk..kddk...........",
    "..........kdddk..kdddk..........",
    "..........kkkk....kkkk..........",
  ],
  w1: [
    "..........kddk....kddk..........",
    ".........kddk......kddk.........",
    ".........kdddk....kdddk.........",
    ".........kkkk......kkkk.........",
  ],
  w2: [
    "...........kddk..kddk...........",
    "...........kddk..kddk...........",
    "...........kkkk..kdddk..........",
    ".................kkkk...........",
  ],
  w3: [
    "...........kddk..kddk...........",
    "..........kddk...kkkk...........",
    "..........kdddk.................",
    "..........kkkk..................",
  ],
  w4: [
    "...........kddk...kddk..........",
    "..........kddk.....kddk.........",
    "..........kdddk...kdddk.........",
    "..........kkkk.....kkkk.........",
  ],
  w5: [
    "...........kddk..kddk...........",
    "...........kddk..kddk...........",
    "..........kdddk..kkkk...........",
    "..........kkkk..................",
  ],
  w6: [
    "...........kddk..kddk...........",
    "...........kkkk...kddk..........",
    "..................kdddk.........",
    "..................kkkk..........",
  ],
};

// 1. SOUTH (front — big chubby cheeks + pink nose!)
const S_BODY = [
  "................................","................................","................................","................................","................................","................................",
  "...........kkkkkkkk.............",
  "..........khhbbbbddk............",
  "......kkkkddddddddddkkkk........",
  ".....khhhbbkkkkkkkkbbdddk.......",
  "......kkkkkaaaaaaaaakkkk........",
  "........kaaaacccccaaak..........",
  ".......kaacwkccckwcaak..........",
  ".......kccckkcpckkccck..........",
  ".......kcccccccccccccck.........",
  "........kkhhbbbbbbddkk..........",
  ".......khhbbnnnnnnbbddk.........",
  "......kAAaaccccccccaaAAk........",
  "......kaaaaccccccccaaaak........",
  "......kAAaaccccccccaaAAk........",
  ".......kAAaaccccccaaAAk.........",
  "........kkAAccccccAAkk..........",
  "..........kkkkkkkkkk............",
];
const S_PUFF = [...S_BODY];
S_PUFF[13] = "......kcccckkcpckkcccck.........";
S_PUFF[14] = "......kcccccccccccccccck........";

// 2. SOUTH-EAST (approved T-27)
const SE_BODY = [
  "................................","................................","................................","................................","................................","................................",
  "...........kkkkkkkk.............",
  "..........khhbbbbddk............",
  "......kkkkddddddddddkkkk........",
  ".....khhhbbkkkkkkkkbbdddk.......",
  "......kkkkkaaaaaaaaakkkk........",
  "........kaaaacccccaaak..........",
  ".......kaacwkcccaacwkk..........",
  ".......kccckkcccpcckkk..........",
  ".......kcccccccccccccck.........",
  "........kkhhbbbbbbddkk..........",
  ".......khhbbnnnnnnbbddk.........",
  "......kAAaaccccccccaaAAk........",
  "......kaaaaccccccccaaaak........",
  "......kAAaaccccccccaaAAk........",
  ".......kAAaaccccccaaAAk.........",
  "........kkAAccccccAAkk..........",
  "..........kkkkkkkkkk............",
];
const SE_PUFF = [...SE_BODY];
SE_PUFF[13] = "......kcccckkcccpcckkck.........";
SE_PUFF[14] = "......kcccccccccccccccck........";

// 3. EAST (side profile right)
const E_BODY = [
  "................................","................................","................................","................................","................................","................................",
  "...........kkkkkkkk.............",
  "..........khhbbbbdk.............",
  ".......kkkdddddddddkkk..........",
  "......khhhbbkkkkkkbbddk.........",
  ".......kkkkaaaaaaaakkk..........",
  ".........kaaaaccccaak...........",
  "........kaaaacccacwkk...........",
  "........kAAaaccccpkkk...........",
  "........kAAaccccccccck..........",
  ".........kkhhbbbbbddkk..........",
  "........khhbbnnnnnbbddk.........",
  ".......kAAaaaccccccaaAk.........",
  ".......kaaaaaccccccaaaak........",
  ".......kAAaaaccccccaaAk.........",
  "........kAAaacccccaaAk..........",
  ".........kkAAcccccAAk...........",
  "...........kkkkkkkkk............",
];
const E_PUFF = [...E_BODY];
E_PUFF[14] = ".......kAAaccccccccccck.........";

// 4. NORTH-EAST (back-right 3/4 — calico apricot/white back, tiny pink-backed ears, cute stubby pom-tail!)
const NE_BODY = [
  "................................","................................","................................","................................","................................","................................",
  "...........kkkkkkkk.............",
  "..........khhbbbbddk............",
  "......kkkkddddddddddkkkk........",
  ".....khhhbbbbbbbbbbbddddk.......",
  "......kkkkhhbbbbbbddkkkk........",
  "........kaaaacccccaaak..........",
  ".......kaaaaacccccaaaak.........",
  ".......kAAaaacccccaaAAk.........",
  "........kkhhbbnnknbbkk..........",
  ".......khhbbnnbbbbbbddk.........",
  "......kAAaaaacccccaaaAAk........",
  "......kaaaaaacccccaaaaak........",
  "......kAAaaakcccckaaaAAk........",
  ".......kAAaakcccckaaAAk.........",
  "........kkAAkcccckAAkk..........",
  "..........kkkkkkkkkk............",
];

// 5. NORTH (full back — calico back patches + cute white stubby cotton rump tail!)
const N_BODY = [
  "................................","................................","................................","................................","................................","................................",
  "...........kkkkkkkk.............",
  "..........khhbbbbddk............",
  "......kkkkddddddddddkkkk........",
  ".....khhhbbbbbbbbbbbddddk.......",
  "......kkkkhhbbbbbbddkkkk........",
  "........kaaaacccccaaak..........",
  ".......kaaaaacccccaaaak.........",
  ".......kAAaaacccccaaAAk.........",
  "........kkhhbbnknbbbkk..........",
  ".......khhbbnnnbbbbbddk.........",
  "......kAAaaaacccccaaaAAk........",
  "......kaaaaaacccccaaaaak........",
  "......kAAaaaakcckaaaaAAk........",
  ".......kAAaakcccckaaAAk.........",
  "........kkAAkcccckAAkk..........",
  "..........kkkkkkkkkk............",
];

function makeDirCycle(body, puffBody, ears, legs) {
  const mk = (b, bDy, lg, eDy) => {
    let f = EMPTY;
    f = overlay(f, [lg[0], lg[0], ...lg], 22, 0);
    f = overlay(f, ears, eDy, 0);
    f = overlay(f, b, bDy, 0);
    return f;
  };
  return [
    mk(body, 0, legs.idle, 0),
    mk(puffBody, 1, legs.idle, 0),
    mk(body, 1, legs.w1, 0),
    mk(body, 0, legs.w2, 0),
    mk(body, -1, legs.w3, 0),
    mk(body, 1, legs.w4, 0),
    mk(body, 0, legs.w5, 0),
    mk(body, -1, legs.w6, 0),
  ];
}

const S_FRAMES = makeDirCycle(S_BODY, S_PUFF, EARS_FRONT, H_S_LEGS);
const SE_FRAMES = makeDirCycle(SE_BODY, SE_PUFF, EARS_FRONT, H_SE_LEGS);
const E_FRAMES = makeDirCycle(E_BODY, E_PUFF, EARS_SIDE, H_SE_LEGS);
const NE_FRAMES = makeDirCycle(NE_BODY, NE_BODY, EARS_BACK, H_SE_LEGS);
const N_FRAMES = makeDirCycle(N_BODY, N_BODY, EARS_BACK, H_S_LEGS);
const NW_FRAMES = NE_FRAMES.map((f) => relightTopLeft(flipRows(f)));
const W_FRAMES = E_FRAMES.map((f) => relightTopLeft(flipRows(f)));
const SW_FRAMES = SE_FRAMES.map((f) => relightTopLeft(flipRows(f)));

const HURT1 = SE_FRAMES[2].map((r) => r.replace(/[bhaAcpn]/g, "w"));
const HURT2 = SE_FRAMES[2];

const DEATH1 = overlay(overlay(overlay(EMPTY, [H_SE_LEGS.w1[0], ...H_SE_LEGS.w1], 23, 0), EARS_FRONT, 2, -1), SE_BODY, 2, -1);
const DEATH2 = [
  "................................","................................","................................","................................",
  "................................","................................","................................","................................",
  "................................","................................","................................","................................","................................","................................",
  ".........kk.kkkkkkk.kk..........",
  "........kppkhhbbbbdkppk.........",
  ".....kkkkddddddddddkkkk.........",
  "....khhhbbkkkkkkkkbbdddk........",
  ".....kkkkkaaaaaaaaakkkk.........",
  "......kccckkcccpcckkk...........",
  "......khhbbnnnnnnbbddk..........",
  ".....kAAaaccccccccaaAAk.........",
  "......kAAaaccccccaaAAk..........",
  ".......kdddkk..kkdddk...........",
  ".......kkkkk....kkkkk...........",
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
  "......kkkkkkkk..khbbbbbbdk......",
  "....kkAAaaaccckkddddddddddk.....",
  "...kAAaaaccccccckkkkkkkkkk......",
  "...kaaaacccccccccccdcaaapk......",
  "....kkAAccccccccccdkkcccck......",
  "......kkddddddddddkk.kkkk.......",
  "........kkkkkkkkkk..............",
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
  "......kkkkkkkkk...khhbbdk.......",
  "....kkAAaaaccccckkdddddddk......",
  "...kAAaaaccccccccbkccccpk.......",
  "....kkdddddddddddk.kkkkk........",
  "......kkkkkkkkkkk...............",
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
  if (fi >= 68) drawShadow(p, 0, -1, 9.5, 2.2, 0.25);
  else drawShadow(p, -1, -1, isBounce ? 5.6 : 6.6, 2.0, 0.26);
  p.sprite(ALL_FRAMES[fi], PAL, -16, -28);
}
