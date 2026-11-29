// Player Concept B: Duster Marshal (더스터 코트 보안관)
// 32x32, pivot [16, 28], SE (남동) direction: Frame 0 = idle, Frames 1-4 = walk loop.
// Sleek tall hat, open ochre duster coat over dark leather vest, long thin sunset-lit revolver.

export const meta = {
  name: "Player — Duster Marshal",
  desc: "Tall creased hat with dark band, open ochre duster coat over dark leather vest & sand buckle, long thin glowing revolver. SE 1 idle + 4 walk.",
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
  "...........kkkkkk...............",
  "..........khllbbmk..............",
  ".........khlbbbbmdk.............",
  ".........kdmhhhhmdk.............",
  "......kkkhllllllllmkkk..........",
  ".....khhhllkkkkkkkkmddk.........",
  "......kdddkSSSSSSSkddk..........",
  ".......kkkkSskSksskkk...........",
  ".........kkSSssssskk............",
  "........kkhllkddkllmk...........",
  "........khlbbkddkbbmmk..........",
  ".......khlbbhkdhkbbmmk..........",
  ".......khlbbhkddkbbmmk..........",
  ".......khlbbhkhhkbbmkgg.........",
  ".......kdlbbmkddkmbmgrrg........",
  ".......kdlbmkddddkmmkgeog.......",
  ".......kdlmkddkkddkmk.kgeog.....",
  ".......kddmkddk.kddkk...kgeywg..",
  "........kddkddk.kddk......kgyk..",
  "........kddkmdk.kmdk.......kk...",
  ".........kkdddk.kddk............",
  "..........kdddk.kddk............",
  "..........kdddk.kdddk...........",
  "..........kkkk...kkkk...........",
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
  "...........kkkkkk...............",
  "..........khllbbmk..............",
  ".........khlbbbbmdk.............",
  ".........kdmhhhhmdk.............",
  "......kkkhllllllllmkkk..........",
  ".....khhhllkkkkkkkkmddk.........",
  "......kdddkSSSSSSSkddk..........",
  ".......kkkkSskSksskkk...........",
  ".........kkSSssssskk............",
  "........kkhllkddkllmk...........",
  ".......khlbbhkddkbbmmk..........",
  "......khlbbbhkdhkbbmmk..........",
  "......khlbbbhkddkbbmmk..........",
  ".....khlbbbbhkhhkbbmkgg.........",
  ".....kdlbbbmkddddkmbgrrg........",
  "....kdlbbmkddk..kddkmgeog.......",
  "....kdlbmkddk...kddkk..kgeog....",
  ".....kddkmdk.....kmdk....kgeywg.",
  "......kkddk.......kddk.....kgyk.",
  ".......kddk.......kddk......kk..",
  ".......kddk.......kddk..........",
  "......kdddk.......kdddk.........",
  "......kkkk.........kkkk.........",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
];

const WALK2 = [
  "................................",
  "................................",
  "...........kkkkkk...............",
  "..........khllbbmk..............",
  ".........khlbbbbmdk.............",
  ".........kdmhhhhmdk.............",
  "......kkkhllllllllmkkk..........",
  ".....khhhllkkkkkkkkmddk.........",
  "......kdddkSSSSSSSkddk..........",
  ".......kkkkSskSksskkk...........",
  ".........kkSSssssskk............",
  "........kkhllkddkllmk...........",
  "........khlbbkddkbbmmk..........",
  ".......khlbbhkdhkbbmmk..........",
  ".......khlbbhkddkbbmmk..........",
  ".......khlbbhkhhkbbmkgg.........",
  ".......kdlbbmkddkmbmgrrg........",
  ".......kdlbmkddddkmmkgeog.......",
  ".......kdlmkddkkddkmk.kgeog.....",
  "........kddkddk.kddkk...kgeywg..",
  "........kddkmdk.kddk......kgyk..",
  ".........kkdddk.kddk.......kk...",
  "..........kdddk.kddk............",
  "..........kdddk.kkk.............",
  "..........kdddk.................",
  "..........kdddk.................",
  "..........kkkk..................",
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
  "...........kkkkkk...............",
  "..........khllbbmk..............",
  ".........khlbbbbmdk.............",
  ".........kdmhhhhmdk.............",
  "......kkkhllllllllmkkk..........",
  ".....khhhllkkkkkkkkmddk.........",
  "......kdddkSSSSSSSkddk..........",
  ".......kkkkSskSksskkk...........",
  ".........kkSSssssskk............",
  "........kkhllkddkllmk...........",
  "........khlbbkddkbbmmk..........",
  ".......khlbbhkdhkbbmmk..........",
  "......khlbbbhkddkbbmmk..........",
  "......khlbbbhkhhkbbmkgg.........",
  ".....kdlbbmbkddddkmbgrrg........",
  ".....kdlbmkddk..kddkmgeog.......",
  ".....kddmkddk...kddkk..kgeog....",
  "......kkmdk......kmdk....kgeywg.",
  ".......kddk.......kddk.....kgyk.",
  ".......kddk.......kddk......kk..",
  ".......kddk.......kddk..........",
  "......kdddk.......kdddk.........",
  "......kkkk.........kkkk.........",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
];

const WALK4 = [
  "................................",
  "................................",
  "...........kkkkkk...............",
  "..........khllbbmk..............",
  ".........khlbbbbmdk.............",
  ".........kdmhhhhmdk.............",
  "......kkkhllllllllmkkk..........",
  ".....khhhllkkkkkkkkmddk.........",
  "......kdddkSSSSSSSkddk..........",
  ".......kkkkSskSksskkk...........",
  ".........kkSSssssskk............",
  "........kkhllkddkllmk...........",
  "........khlbbkddkbbmmk..........",
  ".......khlbbhkdhkbbmmk..........",
  ".......khlbbhkddkbbmmk..........",
  ".......khlbbhkhhkbbmkgg.........",
  ".......kdlbbmkddkmbmgrrg........",
  ".......kdlbmkddddkmmkgeog.......",
  ".......kdlmkddkkddkmk.kgeog.....",
  "........kddkddk.kddkk...kgeywg..",
  "........kddkddk.kmdk......kgyk..",
  ".........kkdddk.kddk.......kk...",
  "..........kdddk.kddk............",
  "..........kkkk..kddk............",
  "................kddk............",
  "...............kdddk............",
  "...............kkkk.............",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
];

const FRAMES = [IDLE, WALK1, WALK2, WALK3, WALK4];
const MUZZLE = [
  [12, -8],
  [13, -7],
  [12, -9],
  [13, -7],
  [12, -9],
];

export function draw(p, t) {
  const fi = Math.round(t * meta.fps) % FRAMES.length;
  drawShadow(p, -2, -1.5, 5.8, 2.0, 0.30);
  p.sprite(FRAMES[fi], PAL, -16, -28);
  const [mx, my] = MUZZLE[fi];
  p.glow(mx, my, 2.6, 0xff2c45e8, 0.28);
  p.glow(mx, my, 1.3, 0xffa8f2ff, 0.42);
}
