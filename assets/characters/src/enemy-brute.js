// Enemy Concept B: Cloaked Raider (망토 약탈자)
// 32x32, pivot [16, 28], SE (남동) direction: Frame 0 = idle, Frames 1-4 = walk loop.
// Peaked desert hood, ragged tattered charcoal-plum shawl (#2B1D2E), leather rope strap, reaching fist, grounded heavy gait.

export const meta = {
  name: "Enemy — Cloaked Raider",
  desc: "Hunched hooded desert scavenger in ragged charcoal-plum shawl (#2B1D2E), shadowed hood brow, dusty strap, reaching fist, heavy stomping walk. SE 1 idle + 4 walk.",
  tags: ["character", "enemy", "concept", "se"],
  size: [32, 32],
  origin: [16, 28],
  duration: 5 / 8,
  loop: true,
  fps: 8,
  bg: "ground",
  options: {
    enemyPalette: ["#160F1A", "#2B1D2E", "#3B2840", "#4E3754", "#4A3538", "#68504A"],
  },
};

const PAL = {
  k: "#160F1A", // soft dark outline
  a: "#2B1D2E", // outlaw ink-plum base (#2B1D2E)
  b: "#3B2840", // mid plum fold
  c: "#4E3754", // muted top-left rim
  d: "#211524", // deep shadow crease
  t: "#4A3538", // dusty dark leather strap
  s: "#68504A", // shadowed dusty skin / reaching fist
  v: "#7C5F87", // subtle muted violet glint
};

function drawShadow(p, cx, cy, rx, ry, a = 0.34) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      const dx = (x - cx) / rx, dy = (y - cy) / ry;
      if (dx * dx + dy * dy <= 1) p.blend(x, y, 0xff140b18, a);
    }
  }
}

const IDLE = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkk.................",
  ".........kkccbbkk...............",
  "........kccbbbaaak..............",
  "........kcbbakkkkk..............",
  ".......kccbbkdvvkak.............",
  "......kccbbbkkddkkak............",
  ".....kccbbbbtbaaaabkk...........",
  "....kccbbbbbbtbaaaabak..........",
  "....kcbbbbbaatbbaaaaabk.........",
  "....kbbbaaaaadtbaaaaask.........",
  "....kbaaaaaddaatbaaaask.........",
  ".....kaaaadddaaatdaaadk.........",
  ".....kdaakdddaaaadddkk..........",
  "......kkk.kddkkddkkk............",
  "..........kaaakaaak.............",
  ".........kbaak.kbaak............",
  ".........kaaak.kaaak............",
  ".........kaaak.kaaak............",
  "........kaaaak.kaaaak...........",
  "........kkkkk...kkkkk...........",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
];

const WALK1 = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkk.................",
  ".........kkccbbkk...............",
  "........kccbbbaaak..............",
  "........kcbbakkkkk..............",
  ".......kccbbkdvvkak.............",
  "......kccbbbkkddkkak............",
  ".....kccbbbbtbaaaabkk...........",
  "....kccbbbbbbtbaaaabak..........",
  "...kccbbbbbaatbbaaaaabk.........",
  "...kbbbaaaaadtbaaaaaask.........",
  "....kbaaaaaddaatbaaaask.........",
  ".....kdaakdddaaatdaaadk.........",
  "......kkk.kdddaaaaddkk..........",
  ".........kaaak..kaaak...........",
  "........kbaak....kbaak..........",
  ".......kaaak.....kaaak..........",
  ".......kaaak.....kaaak..........",
  "......kaaaak.....kaaaak.........",
  "......kkkkk.......kkkkk.........",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
];

const WALK2 = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkk.................",
  ".........kkccbbkk...............",
  "........kccbbbaaak..............",
  "........kcbbakkkkk..............",
  ".......kccbbkdvvkak.............",
  "......kccbbbkkddkkak............",
  ".....kccbbbbtbaaaabkk...........",
  "....kccbbbbbbtbaaaabak..........",
  "....kcbbbbbaatbbaaaaabk.........",
  "....kbbbaaaaadtbaaaaask.........",
  "....kbaaaaaddaatbaaaask.........",
  ".....kaaaadddaaatdaaadk.........",
  ".....kdaakdddaaaadddkk..........",
  "......kkk.kddkkddkkk............",
  "..........kaaakaaak.............",
  ".........kbaak.kaaak............",
  ".........kaaak.kaaak............",
  ".........kaaak.kkkk.............",
  ".........kaaak..................",
  "........kaaaak..................",
  "........kkkkk...................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
];

const WALK3 = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "............kkkk................",
  "..........kkccbbkk..............",
  ".........kccbbbaaak.............",
  ".........kcbbakkkkk.............",
  "........kccbbkdvvkak............",
  ".......kccbbbkkddkkak...........",
  "......kccbbbbtbaaaabkk..........",
  ".....kccbbbbbbtbaaaabak.........",
  ".....kcbbbbbaatbbaaaaabk........",
  ".....kbbbaaaaadtbaaaaask........",
  ".....kbaaaaaddaatbaaaask........",
  "......kdaakdddaaatdaaadk........",
  ".......kkk.kdddaaaaddkk.........",
  ".........kaaak..kaaak...........",
  "........kbaak....kbaak..........",
  "........kaaak....kaaak..........",
  ".......kaaak.....kaaak..........",
  "......kaaaak.....kaaaak.........",
  "......kkkkk.......kkkkk.........",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
];

const WALK4 = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkk.................",
  ".........kkccbbkk...............",
  "........kccbbbaaak..............",
  "........kcbbakkkkk..............",
  ".......kccbbkdvvkak.............",
  "......kccbbbkkddkkak............",
  ".....kccbbbbtbaaaabkk...........",
  "....kccbbbbbbtbaaaabak..........",
  "....kcbbbbbaatbbaaaaabk.........",
  "....kbbbaaaaadtbaaaaask.........",
  "....kbaaaaaddaatbaaaask.........",
  ".....kaaaadddaaatdaaadk.........",
  ".....kdaakdddaaaadddkk..........",
  "......kkk.kddkkddkkk............",
  "..........kaaakaaak.............",
  "..........kaaak.kbaak...........",
  "..........kaaak.kaaak...........",
  "..........kkkk..kaaak...........",
  "................kaaak...........",
  "...............kaaaak...........",
  "...............kkkkk............",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
];

const FRAMES = [IDLE, WALK1, WALK2, WALK3, WALK4];

export function draw(p, t) {
  const fi = Math.round(t * meta.fps) % FRAMES.length;
  drawShadow(p, -2, -1.5, 6.0, 2.0, 0.34);
  p.sprite(FRAMES[fi], PAL, -16, -28);
}
