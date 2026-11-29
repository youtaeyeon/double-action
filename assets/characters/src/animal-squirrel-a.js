// Animal Gunslinger Candidate 4: Desert Squirrel (다람쥐 총잡이 — based on Tiny Creatures Squirrel, row 17 col 5)
// 32x32, pivot [16, 28], SE (남동) 1 idle + 4 walk (5 frames @ 8fps).
// Huge upward-curled S-shaped bushy tail towering behind its back + jaunty small cowboy hat + bright cheeks!

export const meta = {
  name: "Animal Gunslinger — Desert Squirrel",
  desc: "Tiny Creatures squirrel redrawn as 2-head Western squirrel gunslinger: huge upward-curled bushy tail, jaunty hat, cream belly & scarf. SE 1 idle + 4 walk.",
  tags: ["character", "player", "animal", "squirrel", "se"],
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
  d: "#7A3A22", // shadow / boots / hatband
  b: "#B85A2E", // rich chestnut-ochre tail & hat base
  h: "#E89A50", // bright golden-tan squirrel fur
  n: "#FFD98A", // bright cream cheeks / belly / neckerchief
  w: "#FFF4D6", // sparkling eye glint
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

// Huge curled bushy S-tail rising behind left shoulder + compact squirrel body + jaunty hat
const UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "....kkkk.....kkkkkk.............",
  "...khhhhk..kkhhbbbdk............",
  "..khhbbbhkkhbbbbbbdk............",
  "..khbbbbkddddddddddkk...........",
  "..khbbbkkhhbbbbbbddkkk..........",
  "..kbbbhk.kkkkhhhhkkkk...........",
  "...kbbk...khhbbbbbbk............",
  "...kbbk...khbwkbbwkk............",
  "..khhbkk..khbkkbbkkk............",
  "..khbbbk..khhnnnnnnk............",
  "..kbbbbbkkhbbnnnnbbdk...........",
  "...kbbbbkkhbbnnnnbbdk...........",
  "...kbbbbkkbbbbddbbbdk...........",
  "....kbbbkkbbnnnnnbbdk...........",
  ".....kbbkkbbnnnnnbbdk...........",
  "......kkkkkbbbbbbbdk............",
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
