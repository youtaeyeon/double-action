// Non-Pack Western Animal Test 1: Armadillo Gunslinger (아르마딜로 — NOT in Tiny Creatures!)
// 32x32, pivot [16, 28], SE (남동) 1 idle + 4 walk (5 frames @ 8fps).
// Tests whether custom Western animals not in Tiny Creatures match the exact same world & style.
// Silhouette: Domed segmented armored shell on back, pointed snout, wide cowboy hat, stubby armored tail.

export const meta = {
  name: "Animal Gunslinger — Armadillo (Custom)",
  desc: "Non-pack Western armadillo gunslinger in same chibi style: segmented dome shell on back, pointed snout, cowboy hat & cream scarf. SE 1 idle + 4 walk.",
  tags: ["character", "player", "animal", "armadillo", "custom", "se"],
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
  d: "#7A3A22", // shell band creases / boots / hatband
  b: "#B85A2E", // terracotta shell & hat base
  h: "#E89A50", // warm tan shell plate highlight
  n: "#FFD98A", // bright cream snout / belly / scarf
  w: "#FFF4D6", // eye glint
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

// Domed segmented banded shell curving over back + pointed armadillo snout + cowboy hat
const UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkkkkk..............",
  ".........kkhhbbbbdk.............",
  "........khbbbbbbbbdk............",
  ".....kkkdddddddddddkkk..........",
  "....khhhbbbkkkkkkkbbdddk........",
  ".....kkkkkhhhhhhhhkkkkk.........",
  ".......kkhhbbbbbbbhk............",
  "......khhkhhwkbbhwkk............",
  ".....khddkhhkkbbhkkhk...........",
  ".....kbbhkkhhnnnnnnkk...........",
  "....khddbbkhhkkkkkkdk...........",
  "....kbbhhbkkhnnnnbbdk...........",
  "....khddbbbkbbbnnbbdk...........",
  "...kbbhhbbbkbbnnnnbbk...........",
  "...khddbbbbkbbnnnnbbk...........",
  "..kdkbbhhbbkbbbbbbbdk...........",
  "..kk.kkddddkbbbbbbdk............",
  ".......kkkkkkkkkkkk.............",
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
  drawShadow(p, -2, -1, 7.6, 2.2, 0.26);
  p.sprite(FRAMES[fi], PAL, -16, -28);
}
