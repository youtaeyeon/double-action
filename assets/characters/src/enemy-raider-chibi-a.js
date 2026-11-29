// Enemy Chibi Concept A: Round Hooded Raider (꼬마 두건 약탈자)
// 32x32, pivot [16, 28], SE (남동) direction: Frame 0 = idle, Frames 1-4 = walk loop.
// 2-head chibi proportion, bold 1px outline, peaked indigo-plum hood (2-step cel shading), grumpy furrowed brow + glowing lavender eyes, diagonal leather strap.

export const meta = {
  name: "Enemy Chibi A — Round Hooded Raider",
  desc: "2-head chibi hooded raider: bold 1px outline, peaked indigo-plum hood (2-step cel shading), angry furrowed brow + lavender eyes, diagonal strap.",
  tags: ["character", "enemy", "chibi", "concept", "se"],
  size: [32, 32],
  origin: [16, 28],
  duration: 5 / 8,
  loop: true,
  fps: 8,
  bg: "ground",
  options: {
    enemyPalette: ["#120A18", "#221533", "#35234A", "#573B78", "#6B3844", "#D4A8FF"],
  },
};

const PAL = {
  k: "#120A18", // bold 1px dark outline
  d: "#221533", // deep shadow indigo-plum
  a: "#35234A", // rich indigo-plum base
  h: "#573B78", // cel-shaded plum top highlight
  t: "#6B3844", // dark muted leather/crimson shoulder strap
  e: "#D4A8FF", // readable bright lavender eyes
  w: "#F3E5FF", // tiny eye glint
};

function drawShadow(p, cx, cy, rx, ry, a = 0.30) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      const dx = (x - cx) / rx, dy = (y - cy) / ry;
      if (dx * dx + dy * dy <= 1) p.blend(x, y, 0xff140b18, a);
    }
  }
}

function compose(upper, dy, legs) {
  const out = Array(32).fill("................................");
  const padded = [legs[0], ...legs];
  for (let y = 0; y < padded.length; y++) {
    const ty = 22 + y;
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

// Peaked hood + furrowed angry brow (dip between eyes) + diagonal strap (no smiling-mouth artifact!)
const UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkk.................",
  ".........kkhhhak................",
  "........khhhaaaak...............",
  ".......khhaaaaaakk..............",
  "......khhaakkkkkkkk.............",
  "......khaaakddkdddk.............",
  "......khaaakdwkdwkk.............",
  "......khaaakdeddekk.............",
  "......khaaaakddddkk.............",
  ".....kkhaaatkddddk..............",
  "....khhhaaaataaaaaak............",
  "....khhaaaaataaaaaadk...........",
  "....khaaaaaaatdaaaadk...........",
  ".....kaaaadaaatdaaadk...........",
  ".....kdaakddaaatddkk............",
  "......kkk.kddddddkk.............",
  "...........kkkkkkk..............",
];

const LEGS_IDLE = [
  "..........kdddk.kdddk...........",
  "..........kdddk.kdddk...........",
  "..........kddddkkddddk..........",
  "..........kkkkk..kkkkk..........",
];
const LEGS_W1 = [
  ".........kdddk...kdddk..........",
  "........kdddk.....kdddk.........",
  "........kddddk....kddddk........",
  "........kkkkk......kkkkk........",
];
const LEGS_W2 = [
  "..........kdddk.kdddk...........",
  "..........kdddk.kdddk...........",
  "..........kddddk.kkkk...........",
  "..........kkkkk.................",
];
const LEGS_W3 = [
  "..........kdddk..kdddk..........",
  ".........kdddk....kdddk.........",
  ".........kddddk...kddddk........",
  ".........kkkkk.....kkkkk........",
];
const LEGS_W4 = [
  "..........kdddk.kdddk...........",
  "..........kdddk.kdddk...........",
  "..........kkkk..kddddk..........",
  "................kkkkk...........",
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
  drawShadow(p, -1, -1, 6.8, 2.2, 0.30);
  p.sprite(FRAMES[fi], PAL, -16, -28);
}
