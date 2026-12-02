// Animal Gunslinger v2 — Bandit Raccoon (너구리, 회색 털 + 검은 눈가 무늬 + 줄무늬 꼬리 + 흙빛 소품)
// 32x32, pivot [16, 28], SE (남동) 1 idle + 4 walk (5 frames @ 8fps).
// Unique fur: cool silver-grey #C8CDD6 / #7A8290 + dark charcoal mask & tail rings #2C2830 + white cheeks #F4F6FA.
// Move-channel props: #3B2418 outline, #7A3A22 leather, #B85A2E/#E89A50 hat & poncho, #FFD98A scarf.

export const meta = {
  name: "Animal Gunslinger v2 — Bandit Raccoon",
  desc: "Western raccoon with cool silver-grey fur, dark charcoal eye mask, black-and-grey ringed tail & Move-channel ochre hat/poncho. SE 1 idle + 4 walk.",
  tags: ["character", "player", "animal", "raccoon", "v2", "se"],
  size: [32, 32],
  origin: [16, 28],
  duration: 5 / 8,
  loop: true,
  fps: 8,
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
  // Raccoon unique fur (crisp bright silver-grey + deep charcoal bandit mask + white snout)
  f: "#D4DAE4", // bright cool silver-grey fur (luma ~0.84, strong contrast above floor)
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

const UPPER = [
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
  "..kkkk..khhbbnnnnnbbddk.........",
  ".kmmffk.khhbbbnnnbbbbddk........",
  ".kfmmmfkkbbbddbbbbddbbdk........",
  ".kmmfmmfkkbbbbddddbbbdk.........",
  "..kfmmmfmkbbbbbbbbbbbdk.........",
  "...kmmffmkkbbbbbbbbdkk..........",
  "....kkkkk..kkbbbbkk.............",
  ".............kkkk...............",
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
  drawShadow(p, -2, -1, 7.2, 2.1, 0.26);
  p.sprite(FRAMES[fi], PAL, -16, -28);
}
