// Enemy Chibi Concept B: Masked Outlaw Raider (복면 두건 약탈자)
// 32x32, pivot [16, 28], SE (남동) direction: Frame 0 = idle, Frames 1-4 = walk loop.
// 2.5-head chibi proportion, bold 1px outline, crooked low slouch-hat + ragged indigo-plum cloak, ash-plum face mask (no mouth pareidolia), fierce squinting lavender eyes.

export const meta = {
  name: "Enemy Chibi B — Masked Raider",
  desc: "2.5-head sharp chibi raider: bold 1px outline, crooked dark slouch-hat, ash-plum outlaw face mask with knot, fierce squinting lavender eyes, ragged indigo cloak.",
  tags: ["character", "enemy", "chibi", "concept", "se"],
  size: [32, 32],
  origin: [16, 28],
  duration: 5 / 8,
  loop: true,
  fps: 8,
  bg: "ground",
  options: {
    enemyPalette: ["#120A18", "#221533", "#35234A", "#573B78", "#5E4B6E", "#8A769C", "#D4A8FF"],
  },
};

const PAL = {
  k: "#120A18", // bold 1px dark outline
  d: "#221533", // deep indigo-plum shadow
  a: "#35234A", // rich indigo-plum base
  h: "#573B78", // cel-shaded plum highlight
  m: "#5E4B6E", // ash-plum outlaw mask shadow
  M: "#8A769C", // ash-plum outlaw mask base (reads as cloth mask, not mouth)
  e: "#D4A8FF", // fierce squinting lavender eyes
  s: "#7D5E58", // reaching dark fist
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

// Crooked low dark slouch cap + sharp squinting eyes + angular ash-plum bandana mask with V-drape & knot
const UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "..........kkkkkkk...............",
  "........kkhhhhaakk..............",
  ".......khhhaaaaaadk.............",
  ".....kkhhhaaaaaadddkk...........",
  ".....kddddkkkkkkkkddk...........",
  "......kkkkkddkdddkkk............",
  ".......kddkdekdekk..............",
  ".....kkddkMMMMMMmk..............",
  "....kMMkaakMMMMmmk..............",
  "....kmmkaakmMMmmkk..............",
  "....khhhaaaakmmkaadk............",
  "...khhhaaaaaakkaaaask...........",
  "...khaaaadaaaaaaaaaask..........",
  "....kdaakddaaaaaaaaadk..........",
  ".....kkk.kddaaaddddkk...........",
  "..........kkdddddkk.............",
  "............kkkkk...............",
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
  drawShadow(p, -1, -1, 6.6, 2.1, 0.30);
  p.sprite(FRAMES[fi], PAL, -16, -28);
}
