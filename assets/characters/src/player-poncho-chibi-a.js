// Player Chibi Concept A: Round Chibi Drifter (둥근 꼬마 판초)
// 32x32, pivot [16, 28], SE (남동) direction: Frame 0 = idle, Frames 1-4 = walk loop.
// 2-head chibi proportion, bold 1px dark outline (#1A1118), bright saturated ochre/sand (Move channel), 2-step cel shading.

export const meta = {
  name: "Player Chibi A — Round Drifter",
  desc: "2-head chibi poncho drifter: bold 1px outline, big expressive SE-gazing eyes, bright golden-ochre poncho with V-hem (Move channel), bouncy stubby boots.",
  tags: ["character", "player", "chibi", "concept", "se"],
  size: [32, 32],
  origin: [16, 28],
  duration: 5 / 8,
  loop: true,
  fps: 8,
  bg: "ground",
  options: {
    bodyPalette: ["#1A1118", "#6E3824", "#C97A34", "#F5BE58", "#FFF0B8", "#FFD2A0", "#E09668"],
  },
};

const PAL = {
  k: "#1A1118", // bold 1px dark outline
  d: "#6E3824", // rich chestnut boots / hatband
  c: "#C97A34", // warm terracotta-ochre shadow (step 1)
  b: "#F5BE58", // bright golden ochre base (Move channel)
  h: "#FFF0B8", // warm cream highlight (step 2)
  s: "#FFD2A0", // bright warm skin
  S: "#E09668", // skin shadow
  w: "#FFFFFF", // crisp eye glint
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
    const ty = 22 + y;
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

// Eyes shifted 1px right for clear SE 3/4 gaze; subtle V-dip poncho hem
const UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkkkkkk.............",
  ".........kkhhhbbbbbkk...........",
  "........khhbbbbbbbbcck..........",
  "........kddddddddddddk..........",
  ".....kkkhhhbbbbbbbbccckkk.......",
  "....khhhbbkkkkkkkkkkbbccck......",
  ".....kkkkkSSSSSSSSSSkkkkk.......",
  "........kSSssssssssssSk.........",
  "........kSSsswksSsswkSk.........",
  "........kSSsskksSsskkSk.........",
  "........kSSssssssssssSk.........",
  ".........kkSSssssssSSk..........",
  "........kkhhbbbbbbbbcckk........",
  ".......khhbbbbbbbbbbbccck.......",
  "......khhbbhhhhhhhhbbbccck......",
  "......kbbbbbbccccbbbbbbcck......",
  ".......kbbbbbbccbbbbbbcck.......",
  "........kkbbbbbbbbbbcckk........",
  "..........kkkbbbbbbkkk..........",
  ".............kkkkkk.............",
];

const LEGS_IDLE = [
  "..........kdddk..kdddk..........",
  "..........kdddk..kdddk..........",
  "..........kddddk.kddddk.........",
  "..........kkkkk...kkkkk.........",
];
const LEGS_W1 = [
  ".........kdddk....kdddk.........",
  "........kdddk......kdddk........",
  "........kddddk....kddddk........",
  "........kkkkk......kkkkk........",
];
const LEGS_W2 = [
  "..........kdddk..kdddk..........",
  "..........kdddk..kdddk..........",
  "..........kddddk.kkkkk..........",
  "..........kkkkk.................",
];
const LEGS_W3 = [
  "...........kdddk.kdddk..........",
  "..........kdddk...kdddk.........",
  "..........kddddk..kddddk........",
  "..........kkkkk....kkkkk........",
];
const LEGS_W4 = [
  "..........kdddk..kdddk..........",
  "..........kdddk..kdddk..........",
  "..........kkkkk.kddddk..........",
  "................kkkkk...........",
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
  drawShadow(p, -1, -1, 7.2, 2.2, 0.28);
  p.sprite(FRAMES[fi], PAL, -16, -28);
}
