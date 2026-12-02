// Player Chibi Concept B: Sharp Chibi Gunslinger (날렵한 꼬마 총잡이)
// 32x32, pivot [16, 28], SE (남동) direction: Frame 0 = idle, Frames 1-4 = walk loop.
// 2.5-head chibi proportion, bold 1px outline, cool determined eyes under wide flat hat, V-pointed ochre poncho + cream neckerchief.

export const meta = {
  name: "Player Chibi B — Sharp Gunslinger",
  desc: "2.5-head sharp chibi gunslinger: bold 1px outline, cool determined SE eyes under wide hat, bright ochre V-poncho + cream neckerchief.",
  tags: ["character", "player", "chibi", "concept", "se"],
  size: [32, 32],
  origin: [16, 28],
  duration: 5 / 8,
  loop: true,
  fps: 8,
  bg: "ground",
  options: {
    bodyPalette: ["#1A1118", "#5E3020", "#D96B27", "#F2B649", "#FFF3C4", "#FFD09E", "#DE9262"],
  },
};

const PAL = {
  k: "#1A1118", // bold 1px dark outline
  d: "#5E3020", // rich leather boots / hatband
  c: "#D96B27", // vivid terracotta-ochre shadow / trim
  b: "#F2B649", // bright golden ochre base (Move channel)
  h: "#FFF3C4", // crisp cream highlight & neckerchief
  s: "#FFD09E", // warm skin
  S: "#DE9262", // skin shadow
};

function drawShadow(p, cx, cy, rx, ry, a = 0.28) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      const dx = (x - cx) / rx, dy = (y - cy) / ry;
      if (dx * dx + dy * dy <= 1) p.blend(x, y, 0xff160d12, a);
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

// Cool sharp gunslinger eyes (2px tall crisp dark eyes under hat shadow, shifted 1px right for SE)
const UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkkkkkk.............",
  ".........kkhhhbbbbkk............",
  "........khhbbbbbbbcck...........",
  "........kdddddddddddk...........",
  "....kkkkhhhbbbbbbbbcckkkk.......",
  "...khhhhbbbkkkkkkkkbbcccck......",
  "....kkkkkkkSSSSSSSSkkkkkk.......",
  "........kSSsssssssssSk..........",
  "........kSSsskssSsksSk..........",
  "........kSSsskssSsksSk..........",
  ".........kSSssssssssSk..........",
  "........kkhhhbbbbbbcckk.........",
  ".......khhbbhhhhhhbbbcck........",
  "......khhbbbbhhhhbbbbbcck.......",
  "......kbbbccbbbbbbccbbbck.......",
  ".......kbbbbccccccbbbbck........",
  "........kbbbbbbbbbbbbck.........",
  ".........kkbbbbbbbbckk..........",
  "...........kkbbbbkk.............",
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
  drawShadow(p, -1, -1, 6.8, 2.1, 0.28);
  p.sprite(FRAMES[fi], PAL, -16, -28);
}
