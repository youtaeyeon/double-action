// Animal Gunslinger v2 — Jackrabbit (잭래빗, 고유 모래회색 털 + 검은 귀 끝 + 흙빛 서부 소품)
// 32x32, pivot [16, 28], SE (남동) 1 idle + 4 walk (5 frames @ 8fps).
// Unique fur: pale sand-grey #D8D4CC / #A49E94 / #F4F2EC + dark ear tips #3B2418.
// Move-channel props: #3B2418 outline, #7A3A22 leather, #B85A2E/#E89A50 hat & poncho, #FFD98A scarf.

export const meta = {
  name: "Animal Gunslinger v2 — Jackrabbit",
  desc: "Western jackrabbit with pale sand-grey fur & black-tipped tall ears, unified Move-channel ochre hat/poncho/scarf. SE 1 idle + 4 walk.",
  tags: ["character", "player", "animal", "rabbit", "v2", "se"],
  size: [32, 32],
  origin: [16, 28],
  duration: 5 / 8,
  loop: true,
  fps: 8,
  bg: "ground",
  options: {
    furPalette: ["#D8D4CC", "#A49E94", "#F4F2EC"],
    propPalette: ["#3B2418", "#7A3A22", "#B85A2E", "#E89A50", "#FFD98A"],
  },
};

const PAL = {
  k: "#3B2418", // uniform 1px dark outline & black ear tips
  d: "#7A3A22", // leather boots / hatband / poncho shadow
  b: "#B85A2E", // Move-channel terracotta hat & poncho base
  h: "#E89A50", // Move-channel highlight
  n: "#FFD98A", // Move-channel cream neckerchief
  // Jackrabbit unique fur (pale cool sand-grey, brighter than #D4924E floor)
  f: "#D8D4CC", // pale sand-grey fur base
  g: "#A49E94", // warm grey fur shadow
  F: "#F4F2EC", // bright white-grey fur highlight / cheeks
  p: "#E6B4A8", // soft inner ear pink-grey
  w: "#FFFFFF", // eye glint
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
  "...........kk...kk..............",
  "..........kkkk.kkkk.............",
  "..........kfpk.kfpk.............",
  "..........kfpk.kfpk.............",
  "..........kfgk.kfgk.............",
  "........kkhhbkkkbbdkk...........",
  ".......khhbbbbbbbbdddk..........",
  ".....kkkdddddddddddddkkk........",
  "....khhhbbbkkkkkkkkbbdddk.......",
  ".....kkkkkkggggggggkkkkk........",
  "........kffFFFFFFFFfk...........",
  "........kfFFwkfFFfwkk...........",
  "........kfFFkkfFFfkkk...........",
  "........kggFFkFFFFggk...........",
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
