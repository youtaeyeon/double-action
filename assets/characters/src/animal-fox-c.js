// Animal Gunslinger v3 — Desert Fennec Fox (사막여우, SE Idle 2f + Walk 6f)
// 32x32, pivot [16, 28], 8 frames total: 0..1 idle_se (4fps), 2..7 walk_se (10fps).
// Big flared fennec ears & fluffy cream tail follow through half a beat behind the 6-frame walk bounce!

export const meta = {
  name: "Animal Gunslinger v3 — Desert Fox",
  desc: "Western fennec desert fox (SE): 2f ear-twitch idle + 6f bouncy walk with delayed big-ear & fluffy-tail follow-through. Pale cream fur + Move-channel props.",
  tags: ["character", "player", "animal", "fox", "v3", "se"],
  size: [32, 32],
  origin: [16, 28],
  duration: 8 / 10,
  loop: true,
  fps: 10,
  bg: "ground",
  options: {
    furPalette: ["#FFF0D4", "#E6C498", "#F4BFA8"],
    propPalette: ["#3B2418", "#7A3A22", "#B85A2E", "#E89A50", "#FFD98A"],
  },
};

const PAL = {
  k: "#3B2418", // uniform 1px dark outline
  d: "#7A3A22", // leather boots / hatband / poncho shadow
  b: "#B85A2E", // Move-channel terracotta hat & poncho base
  h: "#E89A50", // Move-channel highlight
  n: "#FFD98A", // Move-channel scarf
  F: "#FFF0D4", // bright pale fennec cream fur
  f: "#E6C498", // warm sand-cream fur shadow
  p: "#F4BFA8", // big soft peach-pink inner ear
  w: "#FFFFFF", // eye glint / fluffy tail tip
};

function drawShadow(p, cx, cy, rx, ry, a = 0.26) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      const dx = (x - cx) / rx, dy = (y - cy) / ry;
      if (dx * dx + dy * dy <= 1) p.blend(x, y, 0xff18243b, a);
    }
  }
}

function overlay(base, top, dy = 0, dx = 0) {
  const out = base.map((r) => [...r]);
  for (let y = 0; y < top.length; y++) {
    const ty = y + dy;
    if (ty < 0 || ty >= 32) continue;
    for (let x = 0; x < top[y].length; x++) {
      const tx = x + dx;
      if (tx < 0 || tx >= 32) continue;
      if (top[y][x] !== ".") out[ty][tx] = top[y][x];
    }
  }
  return out.map((r) => r.join(""));
}

const EMPTY = Array(32).fill("................................");

// Big flared fennec ears separated so they bounce half a beat behind!
const EARS = [
  "................................",
  "................................",
  ".......kkk...........kkk........",
  "......kFFpk.........kpFFk.......",
  "......kFppk.........kppFk.......",
  ".......kFppk.......kppFk........",
  "........kFFk.......kFFk.........",
];

const BODY = [
  "................................",
  "................................",
  "................................",
  "................................",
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

const TAIL = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "...kkkk.........................",
  "..kwwwkk........................",
  ".kwwwFFkk.......................",
  ".kwFFFFfk.......................",
  "..kFFFFffk......................",
  "...kfffffk......................",
  "....kkkkk.......................",
];

const LEGS_IDLE = [
  "..........kdddk.kdddk...........",
  "..........kdddk.kdddk...........",
  "..........kddk...kddk...........",
  "..........kdddk..kdddk..........",
  "..........kkkk....kkkk..........",
];
const LEGS_W1 = [
  ".........kdddk...kdddk..........",
  "........kdddk.....kdddk.........",
  "........kddk.......kddk.........",
  ".......kdddk.......kdddk........",
  ".......kkkk.........kkkk........",
];
const LEGS_W2 = [
  "..........kdddk.kdddk...........",
  "..........kdddk.kdddk...........",
  "..........kddk...kddk...........",
  "..........kkkk...kdddk..........",
  ".................kkkk...........",
];
const LEGS_W3 = [
  "..........kdddk.kdddk...........",
  ".........kdddk...kddk...........",
  ".........kddk....kkkk...........",
  "........kdddk...................",
  "........kkkk....................",
];
const LEGS_W4 = [
  "..........kdddk..kdddk..........",
  ".........kdddk....kdddk.........",
  ".........kddk......kddk.........",
  "........kdddk......kdddk........",
  "........kkkk........kkkk........",
];
const LEGS_W5 = [
  "..........kdddk.kdddk...........",
  "..........kdddk.kdddk...........",
  "..........kddk...kddk...........",
  "..........kdddk..kkkk...........",
  "..........kkkk..................",
];
const LEGS_W6 = [
  "..........kdddk.kdddk...........",
  "..........kddk...kdddk..........",
  "..........kkkk....kddk..........",
  "..................kdddk.........",
  "..................kkkk..........",
];

function buildFrame(bodyDy, legs, earDy, tailDy, tailDx = 0) {
  let f = EMPTY;
  const paddedLegs = [legs[0], legs[0], ...legs];
  f = overlay(f, paddedLegs, 21, 0);
  f = overlay(f, TAIL, tailDy, tailDx);
  f = overlay(f, EARS, earDy, 0);
  f = overlay(f, BODY, bodyDy, 0);
  return f;
}

const FRAMES = [
  buildFrame(0, LEGS_IDLE, 0, 0, 0),      // idle 0
  buildFrame(1, LEGS_IDLE, 0, -1, 0),     // idle 1 (breathe +1, ears stay perked, tail lifts -1)
  buildFrame(1, LEGS_W1, 0, -1, 0),       // walk 1 (contact +1, ears & tail lag up)
  buildFrame(0, LEGS_W2, 0, 0, 0),        // walk 2 (passing 0)
  buildFrame(-1, LEGS_W3, 0, 1, 1),       // walk 3 (bounce -1, ears & tail lag down, tail tucked solidly)
  buildFrame(1, LEGS_W4, 0, -1, 0),       // walk 4 (opp contact +1, ears & tail lag up)
  buildFrame(0, LEGS_W5, 0, 0, 0),        // walk 5 (opp passing 0)
  buildFrame(-1, LEGS_W6, 0, 1, 1),       // walk 6 (opp bounce -1, ears & tail lag down, tail tucked solidly)
];

export const FRAME_TAGS = [
  { name: "idle_se", from: 0, to: 1, direction: "forward" },
  { name: "walk_se", from: 2, to: 7, direction: "forward" },
];
export const FRAME_DURATIONS = [250, 250, 100, 100, 100, 100, 100, 100];
export const GUN_BOB = [0, 1, 1, 0, -1, 1, 0, -1];

export function draw(p, t) {
  const fi = Math.round(t * meta.fps) % FRAMES.length;
  const rx = fi === 4 || fi === 7 ? 6.4 : 7.4;
  drawShadow(p, -2, -1, rx, 2.1, 0.26);
  p.sprite(FRAMES[fi], PAL, -16, -28);
}
