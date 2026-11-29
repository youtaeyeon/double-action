// Animal Gunslinger v2 — Prairie Dog (프레리도그, 밝은 황갈색 털 + 크림 볼 + 검은 꼬리 끝 + 흙빛 소품)
// 32x32, pivot [16, 28], SE (남동) 1 idle + 4 walk (5 frames @ 8fps).
// Unique fur: warm golden honey-tan #F6D88C / #CFA054 + bright cream cheeks & belly #FFF6D6 + dark tail tip #3B2418.
// Move-channel props: #3B2418 outline, #7A3A22 leather, #B85A2E/#E89A50 hat & poncho, #FFD98A scarf.

export const meta = {
  name: "Animal Gunslinger v2 — Prairie Dog",
  desc: "Western prairie dog with bright golden-tan fur, chubby cream cheeks, black-tipped stubby tail & Move-channel hat/poncho. SE 1 idle + 4 walk.",
  tags: ["character", "player", "animal", "prairiedog", "v2", "se"],
  size: [32, 32],
  origin: [16, 28],
  duration: 5 / 8,
  loop: true,
  fps: 8,
  bg: "ground",
  options: {
    furPalette: ["#F6D88C", "#CFA054", "#FFF6D6"],
    propPalette: ["#3B2418", "#7A3A22", "#B85A2E", "#E89A50", "#FFD98A"],
  },
};

const PAL = {
  k: "#3B2418", // uniform 1px dark outline & black tail tip
  d: "#7A3A22", // leather boots / hatband / poncho shadow
  b: "#B85A2E", // Move-channel terracotta hat & poncho base
  h: "#E89A50", // Move-channel highlight
  n: "#FFD98A", // Move-channel scarf
  // Prairie dog unique fur (bright golden-tan, clearly brighter than #D4924E floor!)
  f: "#F6D88C", // bright golden honey-tan fur base
  g: "#CFA054", // warm tan shadow
  c: "#FFF6D6", // bright cream chubby cheeks & belly
  w: "#FFFFFF", // eye glint / tiny bucktooth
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
  "...........kkkkkkk..............",
  ".........kkhhbbbbdk.............",
  "........khbbbbbbbbdk............",
  ".....kkkdddddddddddkkk..........",
  "....khhhbbbkkkkkkkbbdddk........",
  ".....kkkkkggggggggkkkkk.........",
  "......kfffgffffffgfffk..........",
  "......kfkffwkfffwkfkfk..........",
  ".......kffckkffckkfk............",
  ".......kfccccwkcccck............",
  "........kkhhbbbbbbddkk..........",
  ".......khhbbnnnnnnbbddk.........",
  "......khhbbbnnnnnnbbbddk........",
  ".....khhbbddbbbbbbddbbdk........",
  "...kkkhbbbbddddddddbbbdk........",
  "..kkkffkbbbbccccccbbbbk.........",
  "...kkkk.kkbbccccccbbkk..........",
  "..........kkkkkkkkkk............",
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
  drawShadow(p, -1, -1, 7.2, 2.2, 0.26);
  p.sprite(FRAMES[fi], PAL, -16, -28);
}
