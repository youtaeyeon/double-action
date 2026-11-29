// Animal Gunslinger v2 — Desert Fennec Fox (사막여우, 연한 크림 털 + 큰 귀 + 흙빛 서부 소품)
// 32x32, pivot [16, 28], SE (남동) 1 idle + 4 walk (5 frames @ 8fps).
// Unique fur: pale fennec cream #FFF0D4 / #E6C498 + huge pink-cream inner ears #F4BFA8.
// Move-channel props: #3B2418 outline, #7A3A22 leather, #B85A2E/#E89A50 hat & poncho, #FFD98A scarf.

export const meta = {
  name: "Animal Gunslinger v2 — Desert Fox",
  desc: "Western fennec desert fox with pale cream fur, huge flared ears, fluffy cream tail & Move-channel ochre hat/poncho. SE 1 idle + 4 walk.",
  tags: ["character", "player", "animal", "fox", "v2", "se"],
  size: [32, 32],
  origin: [16, 28],
  duration: 5 / 8,
  loop: true,
  fps: 8,
  bg: "ground",
  options: {
    furPalette: ["#FFF0D4", "#E6C498", "#F4BFA8"],
    propPalette: ["#3B2418", "#7A3A22", "#B85A2E", "#E89A50", "#FFD98A"],
  },
};

const PAL = {
  k: "#3B2418", // uniform 1px dark outline
  d: "#7A3A22", // leather boots / hatband / poncho shadow
  b: "#B85A2E", // Move-channel terracotta hat & poncho base
  h: "#E89A50", // Move-channel highlight
  n: "#FFD98A", // Move-channel scarf
  // Fennec desert fox unique fur (very bright pale cream, strong contrast above #D4924E floor!)
  F: "#FFF0D4", // bright pale cream fur base
  f: "#E6C498", // warm pale sand-cream fur shadow
  p: "#F4BFA8", // big soft peach-pink inner ear
  w: "#FFFFFF", // crisp eye glint / tail tip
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

// Huge flared fennec ears + pale cream face & bushy white-tipped cream tail + ochre hat & poncho
const UPPER = [
  "................................",
  "................................",
  ".......kkk...........kkk........",
  "......kFFpk.........kpFFk.......",
  "......kFppk..kkkkk..kppFk.......",
  ".......kFppkhhbbbddkppFk........",
  "........kFFkddddddddkFFk........",
  ".....kkkhhbbbbbbbbbbddkkk.......",
  "....khhhbbbkkkkkkkkbbddddk......",
  ".....kkkkkkffffffffkkkkkk.......",
  "........kffFFFFFFFFFk...........",
  "........kfFwkFFfFFwkk...........",
  "........kFFkkFFfFFkkkk..........",
  ".........kFFFFFFFFkFFk..........",
  ".........kkhnnnnnnkdk...........",
  "...kkkk..khhbbnnnnbbdk..........",
  "..kwwwkk.khhbbddnnbbddk.........",
  ".kwwwFFkkkhbbddddbbbbdk.........",
  ".kwFFFFfkkbbbbbbbbbbbdk.........",
  "..kFFFFffkbbbbbbbbbbbk..........",
  "...kfffffkbbbbbbbbddk...........",
  "....kkkkk..kkbbbbdkk............",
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
