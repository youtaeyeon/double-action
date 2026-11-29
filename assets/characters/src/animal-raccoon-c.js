// Animal Gunslinger v3 — Bandit Raccoon (너구리, SE Idle 2f + Walk 6f)
// 32x32, pivot [16, 28], 8 frames total: 0..1 idle_se (4fps), 2..7 walk_se (10fps).
// 6-frame walk features clear contact (+1px), passing (0px), push-off bounce (-1px),
// plus half-beat delayed tail wag & ear perk!

export const meta = {
  name: "Animal Gunslinger v3 — Bandit Raccoon",
  desc: "Western bandit raccoon (SE): 2f breathing/tail-twitch idle + 6f bouncy walk with delayed striped-tail follow-through. Unique silver-grey fur + Move-channel props.",
  tags: ["character", "player", "animal", "raccoon", "v3", "se"],
  size: [32, 32],
  origin: [16, 28],
  duration: 8 / 10,
  loop: true,
  fps: 10,
  bg: "ground",
  options: {
    furPalette: ["#D4DAE4", "#7A8290", "#26222B", "#FFFFFF"],
    propPalette: ["#3B2418", "#7A3A22", "#B85A2E", "#E89A50", "#FFD98A"],
  },
};

const PAL = {
  k: "#3B2418", // uniform 1px dark outline
  d: "#7A3A22", // leather boots / hatband / poncho shadow
  b: "#B85A2E", // Move-channel terracotta hat & poncho base
  h: "#E89A50", // Move-channel highlight
  n: "#FFD98A", // Move-channel cream neckerchief
  f: "#D4DAE4", // bright cool silver-grey fur
  g: "#7A8290", // mid cool slate-grey fur shadow
  m: "#26222B", // deep charcoal eye mask & tail rings
  w: "#FFFFFF", // bright white cheek/snout fluff & eye sparkle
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

// Head + poncho without tail (so tail can lag by half a beat!)
const BODY_NEUTRAL = [
  "................................",
  "................................",
  "................................",
  "................................",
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

// Slight ear perk variant for idle2 / contact follow-through
const BODY_EAR_UP = [...BODY_NEUTRAL];
BODY_EAR_UP[3] = "..........kk........kk..........";
BODY_EAR_UP[4] = ".........kwfkkkkkkkkfwk.........";
BODY_EAR_UP[5] = ".........kggkhhbbbdkggk.........";

// Ringed tail sprite (positioned independently with lag!)
const TAIL_MID = [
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
  "..kkkk..........................",
  ".kmmffk.........................",
  ".kfmmmfk........................",
  ".kmmfmmfk.......................",
  "..kfmmmfmk......................",
  "...kmmffmk......................",
  "....kkkkk.......................",
];

// 6-frame walk legs (clear contact -> passing -> push-off alternation!)
const LEGS_IDLE = [
  "..........kdddk.kdddk...........",
  "..........kdddk.kdddk...........",
  "..........kddk...kddk...........",
  "..........kdddk..kdddk..........",
  "..........kkkk....kkkk..........",
];
// W1: Right foot forward-SE, left foot back-NW (Contact / Down)
const LEGS_W1 = [
  ".........kdddk...kdddk..........",
  "........kdddk.....kdddk.........",
  "........kddk.......kddk.........",
  ".......kdddk.......kdddk........",
  ".......kkkk.........kkkk........",
];
// W2: Right foot planted under hip, left foot lifted cleanly behind (Passing)
const LEGS_W2 = [
  "..........kdddk.kdddk...........",
  "..........kdddk.kdddk...........",
  "..........kddk...kddk...........",
  "..........kkkk...kdddk..........",
  ".................kkkk...........",
];
// W3: Right foot pushing off behind, left knee swinging forward (Push-Off / High Bounce)
const LEGS_W3 = [
  "..........kdddk.kdddk...........",
  ".........kdddk...kddk...........",
  ".........kddk....kkkk...........",
  "........kdddk...................",
  "........kkkk....................",
];
// W4: Left foot forward-SE, right foot back-NW (Opposite Contact / Down)
const LEGS_W4 = [
  "..........kdddk..kdddk..........",
  ".........kdddk....kdddk.........",
  ".........kddk......kddk.........",
  "........kdddk......kdddk........",
  "........kkkk........kkkk........",
];
// W5: Left foot planted under hip, right foot lifted cleanly (Opposite Passing)
const LEGS_W5 = [
  "..........kdddk.kdddk...........",
  "..........kdddk.kdddk...........",
  "..........kddk...kddk...........",
  "..........kdddk..kkkk...........",
  "..........kkkk..................",
];
// W6: Left foot pushing off, right foot reaching forward (Opposite Push-Off / High Bounce)
const LEGS_W6 = [
  "..........kdddk.kdddk...........",
  "..........kddk...kdddk..........",
  "..........kkkk....kddk..........",
  "..................kdddk.........",
  "..................kkkk..........",
];

function buildFrame(body, bodyDy, legs, tailDy, tailDx = 0) {
  let f = EMPTY;
  // Legs tucked cleanly from row 21
  const paddedLegs = [legs[0], legs[0], ...legs];
  f = overlay(f, paddedLegs, 21, 0);
  // Tail behind body with independent lag offset
  f = overlay(f, TAIL_MID, tailDy, tailDx);
  // Body on top
  f = overlay(f, body, bodyDy, 0);
  return f;
}

// 0..1 = idle_se (breathing + tail twitch + ear perk)
// 2..7 = walk_se (6-frame cycle: Contact +1 -> Passing 0 -> Bounce -1 -> Contact +1 -> Passing 0 -> Bounce -1)
const FRAMES = [
  buildFrame(BODY_NEUTRAL, 0, LEGS_IDLE, 0, 0),    // idle 0
  buildFrame(BODY_EAR_UP, 1, LEGS_IDLE, -1, 0),    // idle 1 (breathe down 1px, ears perk, tail flicks up)
  buildFrame(BODY_EAR_UP, 1, LEGS_W1, -1, 0),      // walk 1 (contact down +1, tail lags up -1)
  buildFrame(BODY_NEUTRAL, 0, LEGS_W2, 0, 0),      // walk 2 (passing 0, tail neutral)
  buildFrame(BODY_NEUTRAL, -1, LEGS_W3, 1, 1),     // walk 3 (bounce high -1, tail drags down +1 & tucked solidly)
  buildFrame(BODY_EAR_UP, 1, LEGS_W4, -1, 0),      // walk 4 (opp contact down +1, tail lags up -1)
  buildFrame(BODY_NEUTRAL, 0, LEGS_W5, 0, 0),      // walk 5 (opp passing 0, tail neutral)
  buildFrame(BODY_NEUTRAL, -1, LEGS_W6, 1, 1),     // walk 6 (opp bounce high -1, tail drags down +1 & tucked solidly)
];

export const FRAME_TAGS = [
  { name: "idle_se", from: 0, to: 1, direction: "forward" },
  { name: "walk_se", from: 2, to: 7, direction: "forward" },
];
export const FRAME_DURATIONS = [250, 250, 100, 100, 100, 100, 100, 100]; // idle 4fps, walk 10fps
export const GUN_BOB = [0, 1, 1, 0, -1, 1, 0, -1];

export function draw(p, t) {
  const fi = Math.round(t * meta.fps) % FRAMES.length;
  const rx = fi === 4 || fi === 7 ? 6.4 : 7.4; // shadow shrinks slightly on high bounce frames!
  drawShadow(p, -2, -1, rx, 2.1, 0.26);
  p.sprite(FRAMES[fi], PAL, -16, -28);
}
