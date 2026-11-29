// Player Concept C: Bandana Duelist (스카프 결투사)
// 32x32, pivot [16, 28], SE (남동) direction: Frame 0 = idle, Frames 1-4 = walk loop.
// Athletic gunslinger, crisp fluttering sand-white scarf (Move channel), sunset-cuffed arm + thin glowing revolver (Aim channel).

export const meta = {
  name: "Player — Bandana Duelist",
  desc: "Broad tilted hat, bright sand scarf fluttering NW behind shoulder, dark vest with sand buckle, sunset-cuffed arm + thin glowing revolver. SE 1 idle + 4 walk.",
  tags: ["character", "player", "concept", "se"],
  size: [32, 32],
  origin: [16, 28],
  duration: 5 / 8,
  loop: true,
  fps: 8,
  bg: "ground",
  options: {
    bodyPalette: ["#2A1E17", "#4f3f2c", "#7A5236", "#B07A4A", "#E0C08A", "#F2DDB0"],
    gunPalette: ["#3d1012", "#8c1d1c", "#E8452C", "#ff8a2a", "#ffc46a", "#FFF2A8", "#fffbe8"],
  },
};

const PAL = {
  k: "#2A1E17",
  d: "#4f3f2c",
  m: "#7A5236",
  b: "#B07A4A",
  l: "#E0C08A",
  h: "#F2DDB0",
  s: "#D8A679",
  S: "#9E6B47",
  g: "#3d1012",
  r: "#8c1d1c",
  e: "#E8452C",
  o: "#ff8a2a",
  y: "#FFF2A8",
  w: "#fffbe8",
};

function drawShadow(p, cx, cy, rx, ry, a = 0.30) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      const dx = (x - cx) / rx, dy = (y - cy) / ry;
      if (dx * dx + dy * dy <= 1) p.blend(x, y, 0xff160d12, a);
    }
  }
}

const IDLE = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkkkkk..............",
  ".........kkhhlllbbkk............",
  "........khhllbbbbmmdk...........",
  "......kkhlllbbbbmmmmkk..........",
  "....kkhhllkkkkkkkkkmmddkk.......",
  "....kddddkSSSSSSSSSkddddk.......",
  ".....kkkkkSSskSksskkdkkk........",
  "........kkSSsssssskkk...........",
  ".....kkkkkhhhhhhllkk............",
  "....khhhllkllhhhhmmk............",
  "...khllk..kddkhhkbmmkg..........",
  "...kllk..kdddkmmkbmreg..........",
  "....kk...kdddkddkbreog..........",
  ".........kdddkhhkbmgeoyg........",
  ".........kddddddddk.kgywg.......",
  ".........kmmmk.kmmk...kgyk......",
  ".........kdddk.kddk....kk.......",
  ".........kddk..kddk.............",
  ".........kmdk..kmdk.............",
  ".........kddk..kddk.............",
  "........kdddk..kdddk............",
  "........kkkk....kkkk............",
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
  "...........kkkkkkk..............",
  ".........kkhhlllbbkk............",
  "........khhllbbbbmmdk...........",
  "......kkhlllbbbbmmmmkk..........",
  "....kkhhllkkkkkkkkkmmddkk.......",
  "....kddddkSSSSSSSSSkddddk.......",
  ".....kkkkkSSskSksskkdkkk........",
  "....kkkkkkSSsssssskkk...........",
  "...khhhhllkhhhhhllkk............",
  "..khhllk..kllhhhhmmk............",
  "..kllk...kdddkhhkbmmkg..........",
  "...kk....kdddkmmkbmreg..........",
  ".........kdddkddkbreog..........",
  ".........kdddkhhkbmgeoyg........",
  ".........kddddddddk.kgywg.......",
  "........kmmmk..kmmk...kgyk......",
  ".......kdddk....kddk...kk.......",
  "......kmdk.......kmdk...........",
  "......kddk.......kddk...........",
  ".....kdddk.......kdddk..........",
  ".....kkkk.........kkkk..........",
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
  "...........kkkkkkk..............",
  ".........kkhhlllbbkk............",
  "........khhllbbbbmmdk...........",
  "......kkhlllbbbbmmmmkk..........",
  "....kkhhllkkkkkkkkkmmddkk.......",
  "....kddddkSSSSSSSSSkddddk.......",
  ".....kkkkkSSskSksskkdkkk........",
  ".....kkkkkSSsssssskkk...........",
  "....khhhllkhhhhhllkk............",
  "...khllk..kllhhhhmmk............",
  "....kk...kdddkhhkbmmkg..........",
  ".........kdddkmmkbmreg..........",
  ".........kdddkddkbreog..........",
  ".........kdddkhhkbmgeoyg........",
  ".........kddddddddk.kgywg.......",
  ".........kmmmk.kmmk...kgyk......",
  ".........kdddk.kddk....kk.......",
  ".........kmdk..kddk.............",
  ".........kddk..kddk.............",
  ".........kddk..kkk..............",
  ".........kddk...................",
  "........kdddk...................",
  "........kkkk....................",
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
  "...........kkkkkkk..............",
  ".........kkhhlllbbkk............",
  "........khhllbbbbmmdk...........",
  "......kkhlllbbbbmmmmkk..........",
  "....kkhhllkkkkkkkkkmmddkk.......",
  "....kddddkSSSSSSSSSkddddk.......",
  ".....kkkkkSSskSksskkdkkk........",
  ".....kkkkkSSsssssskkk...........",
  "....khhhllkhhhhhllkk............",
  "...khhllk.kllhhhhmmk............",
  "....kllk.kdddkhhkbmmkg..........",
  ".....kk..kdddkmmkbmreg..........",
  ".........kdddkddkbreog..........",
  ".........kdddkhhkbmgeoyg........",
  ".........kddddddddk.kgywg.......",
  ".........kmmmk.kmmk...kgyk......",
  "........kdddk...kddk...kk.......",
  ".......kmdk......kmdk...........",
  ".......kddk......kddk...........",
  "......kdddk......kdddk..........",
  "......kkkk........kkkk..........",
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
  "...........kkkkkkk..............",
  ".........kkhhlllbbkk............",
  "........khhllbbbbmmdk...........",
  "......kkhlllbbbbmmmmkk..........",
  "....kkhhllkkkkkkkkkmmddkk.......",
  "....kddddkSSSSSSSSSkddddk.......",
  ".....kkkkkSSskSksskkdkkk........",
  "......kkkkSSsssssskkk...........",
  ".....khhllkhhhhhllkk............",
  "....khllk.kllhhhhmmk............",
  ".....kk..kdddkhhkbmmkg..........",
  ".........kdddkmmkbmreg..........",
  ".........kdddkddkbreog..........",
  ".........kdddkhhkbmgeoyg........",
  ".........kddddddddk.kgywg.......",
  ".........kmmmk.kmmk...kgyk......",
  ".........kddk..kdddk...kk.......",
  ".........kddk..kmdk.............",
  ".........kddk..kddk.............",
  ".........kkk...kddk.............",
  "...............kddk.............",
  "..............kdddk.............",
  "..............kkkk..............",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
];

const FRAMES = [IDLE, WALK1, WALK2, WALK3, WALK4];
const MUZZLE = [
  [10, -8],
  [10, -7],
  [10, -9],
  [10, -7],
  [10, -9],
];

export function draw(p, t) {
  const fi = Math.round(t * meta.fps) % FRAMES.length;
  drawShadow(p, -2, -1.5, 6.0, 2.0, 0.30);
  p.sprite(FRAMES[fi], PAL, -16, -28);
  const [mx, my] = MUZZLE[fi];
  p.glow(mx, my, 2.6, 0xff2c45e8, 0.28);
  p.glow(mx, my, 1.3, 0xffa8f2ff, 0.42);
}
