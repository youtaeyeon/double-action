// Animal Gunslinger v2 — Striped Red Squirrel (다람쥐, 적갈색 털 + 등 줄무늬 + 흙빛 소품)
// 32x32, pivot [16, 28], SE (남동) 1 idle + 4 walk (5 frames @ 8fps).
// Unique fur: rich deep russet-red #9E3820 (darker than #D4924E floor!) + dark brown #4E1C14 & bright cream #FFF2D0 chipmunk stripes.
// Move-channel props: #3B2418 outline, #7A3A22 leather, #B85A2E/#E89A50 hat & vest, #FFD98A scarf.

export const meta = {
  name: "Animal Gunslinger v2 — Red Squirrel",
  desc: "Western red squirrel with deep russet-chestnut fur, cream-and-dark chipmunk stripes, huge curled russet tail & Move-channel hat/scarf. SE 1 idle + 4 walk.",
  tags: ["character", "player", "animal", "squirrel", "v2", "se"],
  size: [32, 32],
  origin: [16, 28],
  duration: 5 / 8,
  loop: true,
  fps: 8,
  bg: "ground",
  options: {
    furPalette: ["#9E3820", "#C8522E", "#4E1C14", "#FFF2D0"],
    propPalette: ["#3B2418", "#7A3A22", "#B85A2E", "#E89A50", "#FFD98A"],
  },
};

const PAL = {
  k: "#3B2418", // uniform 1px dark outline
  d: "#7A3A22", // leather boots / hatband
  b: "#B85A2E", // Move-channel hat base
  h: "#E89A50", // Move-channel hat highlight
  n: "#FFD98A", // Move-channel scarf
  // Red squirrel / chipmunk unique fur (rich dark russet-red, clearly darker than #D4924E floor!)
  r: "#9E3820", // rich russet-red fur base
  R: "#C8522E", // bright russet-orange tail/ear highlight
  s: "#4E1C14", // deep mahogany stripe
  c: "#FFF2D0", // bright cream belly / cheek / stripe
  w: "#FFFFFF", // crisp eye glint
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

// Huge russet S-tail with dark/cream stripe + russet face + cream belly & Move-channel hat/scarf
const UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "....kkkk.....kkkkkk.............",
  "...kRRRRk..kkhhbbbdk............",
  "..kRRrRRskkhbbbbbbdk............",
  "..kRrrsrkddddddddddkk...........",
  "..kRrsckkhhbbbbbbddkkk..........",
  "..krRcrk.kkkkrrrrkkkk...........",
  "...krrk...kRRrrrrrrk............",
  "...krrk...kRrwkrrwkk............",
  "..kRRrkk..kRrkkrrkkk............",
  "..kRrrsk..kRRcccccck............",
  "..krrscrkkhbbnnnnbbdk...........",
  "...krscrkkhbbnnnnbbdk...........",
  "...krrsrkkrsrccccrsrk...........",
  "....krrrkkrsccccccsrk...........",
  ".....krrkkrsccccccsrk...........",
  "......kkkkkrrrrrrrrk............",
  "...........kkkkkkkk.............",
];

const LEGS_IDLE = [
  "...........kdddk.kdddk..........",
  "...........kdddk.kdddk..........",
  "...........kddk...kddk..........",
  "...........kdddk..kdddk.........",
  "...........kkkk....kkkk.........",
];
const LEGS_W1 = [
  "..........kdddk...kdddk.........",
  ".........kdddk.....kdddk........",
  ".........kddk.......kddk........",
  ".........kdddk......kdddk.......",
  ".........kkkk........kkkk.......",
];
const LEGS_W2 = [
  "...........kdddk.kdddk..........",
  "...........kdddk.kdddk..........",
  "...........kddk...kddk..........",
  "...........kdddk..kkkk..........",
  "...........kkkk.................",
];
const LEGS_W3 = [
  "...........kdddk..kdddk.........",
  "..........kdddk....kdddk........",
  "..........kddk......kddk........",
  "..........kdddk.....kdddk.......",
  "..........kkkk.......kkkk.......",
];
const LEGS_W4 = [
  "...........kdddk.kdddk..........",
  "...........kdddk.kdddk..........",
  "...........kddk...kddk..........",
  "...........kkkk..kdddk..........",
  ".................kkkk...........",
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
  drawShadow(p, -2, -1, 7.0, 2.1, 0.26);
  p.sprite(FRAMES[fi], PAL, -16, -28);
}
