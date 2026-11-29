// Animal Gunslinger Candidate 1: Jackrabbit (토끼 총잡이 — based on Tiny Creatures Rabbit, row 17 col 7)
// 32x32, pivot [16, 28], SE (남동) 1 idle + 4 walk (5 frames @ 8fps).
// Art Bible 2026-11-29 Move-channel earth palette, uniform 1px #3B2418 outline, top-left light.

export const meta = {
  name: "Animal Gunslinger — Jackrabbit",
  desc: "Tiny Creatures rabbit redrawn as 2.5-head Western jackrabbit gunslinger: tall ears through tilted hat, bright cream cheeks & scarf, ochre poncho. SE 1 idle + 4 walk.",
  tags: ["character", "player", "animal", "rabbit", "se"],
  size: [32, 32],
  origin: [16, 28],
  duration: 5 / 8,
  loop: true,
  fps: 8,
  bg: "ground",
  options: {
    bodyPalette: ["#3B2418", "#7A3A22", "#B85A2E", "#E89A50", "#FFD98A", "#FFF4D6"],
  },
};

const PAL = {
  k: "#3B2418", // uniform 1px dark outline
  d: "#7A3A22", // shadow / leather boots / hatband
  b: "#B85A2E", // terracotta-ochre hat & poncho base
  h: "#E89A50", // warm sandy fur / poncho highlight
  n: "#FFD98A", // bright cream inner ear / cheeks / neckerchief
  w: "#FFF4D6", // eye glint / tiny nose highlight
};

function drawShadow(p, cx, cy, rx, ry, a = 0.26) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      const dx = (x - cx) / rx, dy = (y - cy) / ry;
      if (dx * dx + dy * dy <= 1) p.blend(x, y, 0xff18243b, a);
    }
  }
}

function compose(upper, dy, legs) {
  const out = Array(32).fill("................................");
  const padded = [legs[0], legs[0], ...legs];
  for (let y = 0; y < padded.length; y++) {
    const ty = 21 + y;
    if (ty >= 0 && ty < 32) out[ty] = padded[y];
  }
  for (let y = 0; y < upper.length; y++) {
    const ty = y + dy;
    if (ty >= 0 && ty < 32) {
      const base = [...out[ty]];
      const up = upper[y];
      for (let x = 0; x < 32; x++) {
        if (up[x] !== ".") base[x] = up[x];
      }
      out[ty] = base.join("");
    }
  }
  return out;
}

// Tall upright jackrabbit ears poking above wide cowboy hat + bright expressive bunny face + V-poncho
const UPPER = [
  "................................",
  "................................",
  "...........kk...kk..............",
  "..........khnk.khnk.............",
  "..........khnk.khnk.............",
  "..........khnk.khnk.............",
  "........kkhhbkkkbbdkk...........",
  ".......khhbbbbbbbbdddk..........",
  ".....kkkdddddddddddddckk........",
  "....khhhbbbkkkkkkkkbbdddk.......",
  ".....kkkkkkhhhhhhhhkkkkk........",
  "........khhnnnnnnnnnk...........",
  "........khnnwknhnnwkk...........",
  "........khnnkknhnnkkk...........",
  "........khhnnnnbnnnnk...........",
  "........kkhhbbbbbbddkk..........",
  ".......khhbbnnnnnnbbddk.........",
  "......khhbbbbnnnnbbbbddk........",
  "......kbbbddbbbbbbddbbdk........",
  ".......kbbbbddddddbbbdk.........",
  "........kbbbbbbbbbbbdk..........",
  ".........kkbbbbbbbdkk...........",
  "...........kkbbbkk..............",
  ".............kkk................",
];

// Fix stray 'c' -> 'd' in hat brim row 8
UPPER[8] = ".....kkkdddddddddddddkkk........";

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
  "........kdddk......kdddk........",
  "........kkkk........kkkk........",
];
const LEGS_W2 = [
  "..........kdddk.kdddk...........",
  "..........kdddk.kdddk...........",
  "..........kddk...kddk...........",
  "..........kdddk..kkkk...........",
  "..........kkkk..................",
];
const LEGS_W3 = [
  "..........kdddk..kdddk..........",
  ".........kdddk....kdddk.........",
  ".........kddk......kddk.........",
  ".........kdddk.....kdddk........",
  ".........kkkk.......kkkk........",
];
const LEGS_W4 = [
  "..........kdddk.kdddk...........",
  "..........kdddk.kdddk...........",
  "..........kddk...kddk...........",
  "..........kkkk..kdddk...........",
  "................kkkk............",
];

const FRAMES = [
  compose(UPPER, 0, LEGS_IDLE),
  compose(UPPER, 1, LEGS_W1),
  compose(UPPER, -1, LEGS_W2),
  compose(UPPER, 1, LEGS_W3),
  compose(UPPER, -1, LEGS_W4),
];

export function draw(p, t) {
  const fi = Math.round(t * meta.fps) % FRAMES.length;
  drawShadow(p, -1, -1, 6.8, 2.1, 0.26);
  p.sprite(FRAMES[fi], PAL, -16, -28);
}
