// Animal Gunslinger v3 — Calico Hamster (햄스터, NEW! SE Idle 2f + Walk 6f)
// 32x32, pivot [16, 28], 8 frames total: 0..1 idle_se (4fps), 2..7 walk_se (10fps).
// Silhouette: Smallest, roundest chubby-cheeked silhouette — NO long tail (tiny round rump),
// cream-white & bright apricot-orange hamster patches, pink-lined tiny round ears, Move-channel hat & scarf!

export const meta = {
  name: "Animal Gunslinger v3 — Calico Hamster",
  desc: "Western calico hamster (SE): plump round silhouette, chubby white-cream cheeks, apricot patches, tiny round ears, no tail. 2f idle + 6f bouncy walk.",
  tags: ["character", "player", "animal", "hamster", "v3", "se"],
  size: [32, 32],
  origin: [16, 28],
  duration: 8 / 10,
  loop: true,
  fps: 10,
  bg: "ground",
  options: {
    furPalette: ["#FFF7E6", "#F7B65A", "#D97F2E", "#F4B4A8"],
    propPalette: ["#3B2418", "#7A3A22", "#B85A2E", "#E89A50", "#FFD98A"],
  },
};

const PAL = {
  k: "#3B2418", // uniform 1px dark outline
  d: "#7A3A22", // leather boots / hatband
  b: "#B85A2E", // Move-channel terracotta hat base
  h: "#E89A50", // Move-channel hat highlight
  n: "#FFD98A", // Move-channel scarf
  // Hamster unique fur (bright creamy-white + golden-apricot calico patches, strong bright pop above #D4924E!)
  c: "#FFF7E6", // bright warm white-cream chubby cheeks & belly (luma ~0.96)
  a: "#F7B65A", // golden-apricot hamster patch (luma ~0.77)
  A: "#D97F2E", // warm orange-amber patch shadow
  p: "#F4B4A8", // tiny pink nose & inner ear
  w: "#FFFFFF", // big sparkling hamster eye glint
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

// Tiny round pink-lined ears (separate so they wiggle half a beat behind!)
const EARS = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  ".........kk.........kk..........",
  "........kppk.......kppk.........",
  "........kaak.......kaak.........",
];

// Plump round hamster body — smooth round cheek outline, NO long tail!
const BODY = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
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

// Cute cheek-puff variant for idle 2!
const BODY_PUFF = [...BODY];
BODY_PUFF[13] = "......kcccckkcccpcckkck.........";
BODY_PUFF[14] = "......kcccccccccccccccck........";

// Stubby cute hamster boots (shorter stride, bouncy pattering!)
const LEGS_IDLE = [
  "...........kddk..kddk...........",
  "...........kddk..kddk...........",
  "..........kdddk..kdddk..........",
  "..........kkkk....kkkk..........",
];
const LEGS_W1 = [
  "..........kddk....kddk..........",
  ".........kddk......kddk.........",
  ".........kdddk....kdddk.........",
  ".........kkkk......kkkk.........",
];
const LEGS_W2 = [
  "...........kddk..kddk...........",
  "...........kddk..kddk...........",
  "...........kkkk..kdddk..........",
  ".................kkkk...........",
];
const LEGS_W3 = [
  "...........kddk..kddk...........",
  "..........kddk...kkkk...........",
  "..........kdddk.................",
  "..........kkkk..................",
];
const LEGS_W4 = [
  "...........kddk...kddk..........",
  "..........kddk.....kddk.........",
  "..........kdddk...kdddk.........",
  "..........kkkk.....kkkk.........",
];
const LEGS_W5 = [
  "...........kddk..kddk...........",
  "...........kddk..kddk...........",
  "..........kdddk..kkkk...........",
  "..........kkkk..................",
];
const LEGS_W6 = [
  "...........kddk..kddk...........",
  "...........kkkk...kddk..........",
  "..................kdddk.........",
  "..................kkkk..........",
];

function buildFrame(body, bodyDy, legs, earDy) {
  let f = EMPTY;
  const paddedLegs = [legs[0], legs[0], ...legs];
  f = overlay(f, paddedLegs, 22, 0);
  f = overlay(f, EARS, earDy, 0);
  f = overlay(f, body, bodyDy, 0);
  return f;
}

const FRAMES = [
  buildFrame(BODY, 0, LEGS_IDLE, 0),       // idle 0
  buildFrame(BODY_PUFF, 1, LEGS_IDLE, 0),  // idle 1 (cute puff-cheek breathe +1, tiny ears stay perked)
  buildFrame(BODY, 1, LEGS_W1, 0),         // walk 1 (contact down +1, ears lag up)
  buildFrame(BODY, 0, LEGS_W2, 0),         // walk 2 (passing 0)
  buildFrame(BODY, -1, LEGS_W3, 0),        // walk 3 (high bounce -1, ears lag down)
  buildFrame(BODY, 1, LEGS_W4, 0),         // walk 4 (opp contact down +1, ears lag up)
  buildFrame(BODY, 0, LEGS_W5, 0),         // walk 5 (opp passing 0)
  buildFrame(BODY, -1, LEGS_W6, 0),        // walk 6 (opp high bounce -1, ears lag down)
];

export const FRAME_TAGS = [
  { name: "idle_se", from: 0, to: 1, direction: "forward" },
  { name: "walk_se", from: 2, to: 7, direction: "forward" },
];
export const FRAME_DURATIONS = [250, 250, 100, 100, 100, 100, 100, 100];
export const GUN_BOB = [0, 1, 1, 0, -1, 1, 0, -1];

export function draw(p, t) {
  const fi = Math.round(t * meta.fps) % FRAMES.length;
  const rx = fi === 4 || fi === 7 ? 5.6 : 6.6;
  drawShadow(p, -1, -1, rx, 2.0, 0.26);
  p.sprite(FRAMES[fi], PAL, -16, -28);
}
