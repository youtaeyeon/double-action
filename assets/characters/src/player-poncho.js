// Player Concept A: Poncho Drifter (판초 총잡이)
// 32x32, pivot [16, 28], SE (남동) direction: Frame 0 = idle, Frames 1-4 = walk loop.
// Body = Move channel (ochre/sand ramp), Gun = Aim channel (sunset rim + incandescent core).

export const meta = {
  name: "Player — Poncho Drifter",
  desc: "Wide-brimmed hat, V-draped western ochre poncho with woven hem (Move channel), thin sunset-lit revolver with incandescent muzzle tip (Aim channel). SE 1 idle + 4 walk.",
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
  k: "#2A1E17", // warm dark ink outline
  d: "#4f3f2c", // deep leather / shadow ochre
  m: "#7A5236", // shadow earth / mid-dark leather
  b: "#B07A4A", // mid ochre
  l: "#E0C08A", // light sand / sunlit cloth
  h: "#F2DDB0", // peak sand highlight
  s: "#D8A679", // skin mid
  S: "#9E6B47", // skin shadow
  g: "#3d1012", // dark crimson-iron steel
  r: "#8c1d1c", // crimson barrel shade
  e: "#E8452C", // sunset red rim
  o: "#ff8a2a", // hot orange highlight
  y: "#FFF2A8", // incandescent yellow core
  w: "#fffbe8", // white-hot muzzle anchor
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
  "...........kkkkkkk..............",
  ".........kkhhlllbbkk............",
  "........khhllbbbbmmdk...........",
  "........kddmmmmmmdddk...........",
  ".....kkkhhlllllllbbmmkkk........",
  "....khhhllkkkkkkkkkmmdddk.......",
  ".....kddddkSSSSSSSkddddk........",
  "......kkkkkSskSksskdkkk.........",
  ".........kkSSssssskk............",
  ".......kkkhhllbbbbmmkk..........",
  "......khhlllbbbbbbmmmkk.........",
  ".....khhllbbbbbbbbbmmdk.........",
  ".....khllbbllbbmmbbmmdk.........",
  ".....kdllbllbbbbmmbmmkgg........",
  "......kdlllbbhhbbmmmkgrrg.......",
  ".......kddllbbbbmmmk..kgeog.....",
  "........kddmmhhmmmk....kgeywg...",
  ".........kkdmmmmkk.......kgyk...",
  "..........kkddddk.........kk....",
  "..........kddkkddk..............",
  "..........kmdkkmdk..............",
  "..........kddk.kddk.............",
  ".........kdddk.kdddk............",
  ".........kkkk...kkkk............",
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
  "...........kkkkkkk..............",
  ".........kkhhlllbbkk............",
  "........khhllbbbbmmdk...........",
  "........kddmmmmmmdddk...........",
  ".....kkkhhlllllllbbmmkkk........",
  "....khhhllkkkkkkkkkmmdddk.......",
  ".....kddddkSSSSSSSkddddk........",
  "......kkkkkSskSksskdkkk.........",
  ".........kkSSssssskk............",
  "......kkkhhllbbbbmmkk...........",
  ".....khhlllbbbbbbmmmkk..........",
  "....khhllbbbbbbbbbmmdk..........",
  "....khllbbllbbmmbbmmdk..........",
  "....kdllbllbbbbmmbmmkgg.........",
  ".....kdlllbbhhbbmmmkgrrg........",
  "......kddllbbbbmmmk..kgeog......",
  ".......kddmmhhmmmk....kgeywg....",
  "........kddmmmmmk.......kgyk....",
  "........kdddkkkddk.......kk.....",
  ".......kmdk....kmdk.............",
  ".......kddk.....kddk............",
  "......kdddk.....kdddk...........",
  "......kkkk.......kkkk...........",
  "................................",
  "................................",
  "................................",
  "................................",
];

const WALK2 = [
  "................................",
  "................................",
  "................................",
  "...........kkkkkkk..............",
  ".........kkhhlllbbkk............",
  "........khhllbbbbmmdk...........",
  "........kddmmmmmmdddk...........",
  ".....kkkhhlllllllbbmmkkk........",
  "....khhhllkkkkkkkkkmmdddk.......",
  ".....kddddkSSSSSSSkddddk........",
  "......kkkkkSskSksskdkkk.........",
  ".........kkSSssssskk............",
  ".......kkkhhllbbbbmmkk..........",
  "......khhlllbbbbbbmmmkk.........",
  ".....khhllbbbbbbbbbmmdk.........",
  ".....khllbbllbbmmbbmmdk.........",
  ".....kdllbllbbbbmmbmmkgg........",
  "......kdlllbbhhbbmmmkgrrg.......",
  ".......kddllbbbbmmmk..kgeog.....",
  "........kddmmhhmmmk....kgeywg...",
  ".........kkdmmmmkk.......kgyk...",
  "..........kkddddk.........kk....",
  "..........kddkkddk..............",
  "..........kmdkkddk..............",
  "..........kddk.kddk.............",
  "..........kddk.kkkk.............",
  ".........kdddk..................",
  ".........kkkk...................",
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
  "...........kkkkkkk..............",
  ".........kkhhlllbbkk............",
  "........khhllbbbbmmdk...........",
  "........kddmmmmmmdddk...........",
  ".....kkkhhlllllllbbmmkkk........",
  "....khhhllkkkkkkkkkmmdddk.......",
  ".....kddddkSSSSSSSkddddk........",
  "......kkkkkSskSksskdkkk.........",
  ".........kkSSssssskk............",
  "........kkkhhllbbbbmmkk.........",
  ".......khhlllbbbbbbmmmkk........",
  "......khhllbbbbbbbbbmmdk........",
  "......khllbbllbbmmbbmmdk........",
  "......kdllbllbbbbmmbmmkgg.......",
  ".......kdlllbbhhbbmmmkgrrg......",
  "........kddllbbbbmmmk..kgeog....",
  ".........kddmmhhmmmk....kgeywg..",
  "..........kddmmmmmk.......kgyk..",
  ".........kddkk..kdddk......kk...",
  "........kmdk.....kmdk...........",
  "........kddk.....kddk...........",
  ".......kdddk.....kdddk..........",
  ".......kkkk.......kkkk..........",
  "................................",
  "................................",
  "................................",
  "................................",
];

const WALK4 = [
  "................................",
  "................................",
  "................................",
  "...........kkkkkkk..............",
  ".........kkhhlllbbkk............",
  "........khhllbbbbmmdk...........",
  "........kddmmmmmmdddk...........",
  ".....kkkhhlllllllbbmmkkk........",
  "....khhhllkkkkkkkkkmmdddk.......",
  ".....kddddkSSSSSSSkddddk........",
  "......kkkkkSskSksskdkkk.........",
  ".........kkSSssssskk............",
  ".......kkkhhllbbbbmmkk..........",
  "......khhlllbbbbbbmmmkk.........",
  ".....khhllbbbbbbbbbmmdk.........",
  ".....khllbbllbbmmbbmmdk.........",
  ".....kdllbllbbbbmmbmmkgg........",
  "......kdlllbbhhbbmmmkgrrg.......",
  ".......kddllbbbbmmmk..kgeog.....",
  "........kddmmhhmmmk....kgeywg...",
  ".........kkdmmmmkk.......kgyk...",
  "..........kkddddk.........kk....",
  "..........kddkkddk..............",
  "..........kddkkmdk..............",
  "..........kddk.kddk.............",
  "..........kkkk.kddk.............",
  "..............kdddk.............",
  "..............kkkk..............",
  "................................",
  "................................",
  "................................",
  "................................",
];

const FRAMES = [IDLE, WALK1, WALK2, WALK3, WALK4];
const MUZZLE = [
  [12, -8],
  [11, -7],
  [12, -9],
  [13, -7],
  [12, -9],
];

export function draw(p, t) {
  const fi = Math.round(t * meta.fps) % FRAMES.length;
  drawShadow(p, -2, -1, 6.2, 2.0, 0.30);
  p.sprite(FRAMES[fi], PAL, -16, -28);
  const [mx, my] = MUZZLE[fi];
  p.glow(mx, my, 2.6, 0xff2c45e8, 0.28);
  p.glow(mx, my, 1.3, 0xffa8f2ff, 0.42);
}
