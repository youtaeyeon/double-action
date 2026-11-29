// Animal Gunslinger Candidate 3: Bandit Raccoon (너구리 총잡이 — based on Tiny Creatures Raccoon, row 17 col 8)
// 32x32, pivot [16, 28], SE (남동) 1 idle + 4 walk (5 frames @ 8fps).
// Natural dark bandit eye mask + striped earth-toned bushy tail + wide cowboy hat & poncho!

export const meta = {
  name: "Animal Gunslinger — Bandit Raccoon",
  desc: "Tiny Creatures raccoon redrawn as 2.5-head Western outlaw raccoon: natural bandit eye mask, ringed bushy tail, earth-toned hat & poncho. SE 1 idle + 4 walk.",
  tags: ["character", "player", "animal", "raccoon", "se"],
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
  k: "#3B2418", // uniform 1px dark outline & bandit mask dark
  d: "#7A3A22", // deep earth-brown fur / tail rings / boots
  b: "#B85A2E", // warm ochre poncho & hat base
  h: "#E89A50", // light warm fur / poncho highlight
  n: "#FFD98A", // bright cream snout / cheeks / neckerchief
  w: "#FFF4D6", // sparkling eyes inside bandit mask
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

// Rounded ears + dark bandit eye mask with bright white eyes + striped ringed tail!
const UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "..........kk.kkkkkk.kk..........",
  ".........knhkhhbbbdkhnk.........",
  ".........kddkddddddkddk.........",
  ".....kkkhhbbbbbbbbbbddkkk.......",
  "....khhhbbbkkkkkkkkbbddddk......",
  ".....kkkkkkddddddddkkkkkk.......",
  "........kddnnnnnnnnnk...........",
  "........kdkkwkdnnkwkk...........",
  "........kdkkkkdnnkkkk...........",
  ".........knnnnnnnkdnk...........",
  "........kkhhbbbbbbddkk..........",
  "..kkkk..khhbbnnnnnbbddk.........",
  ".kddnnk.khhbbbnnnbbbbddk........",
  ".kndddnkkbbbddbbbbddbbdk........",
  ".kddnddnkkbbbbddddbbbdk.........",
  "..kndddndkbbbbbbbbbbbdk.........",
  "...kddnndkkbbbbbbbbdkk..........",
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
