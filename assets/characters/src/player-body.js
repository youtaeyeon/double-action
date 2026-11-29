// Player Body (Selected Concept A: Poncho Drifter — 판초 총잡이 몸 레이어)
// 32x32, pivot [16, 28], Move Channel (ochre/sand ramp).
// Separate from player-gun.js so P1 (8-dir body movement) and P2 (independent gun aim) layer cleanly.
// Frame layout (46 frames @ 8fps):
//   0..39  : 8 directions (s, se, e, ne, n, nw, w, sw) x [idle, walk1, walk2, walk3, walk4]
//   40..41 : hurt (2 frames)
//   42..45 : death (4 frames)

export const DIRS = ["s", "se", "e", "ne", "n", "nw", "w", "sw"];

export const meta = {
  name: "Player Body — Poncho Drifter (8-Dir)",
  desc: "Selected Concept A (Poncho Drifter) body layer without gun: 8 directions (idle + 4 walk), hurt (2f), death (4f). Move channel ochre/sand palette.",
  tags: ["character", "player", "body", "8dir", "poncho"],
  size: [32, 32],
  origin: [16, 28],
  duration: 46 / 8,
  loop: true,
  fps: 8,
  bg: "ground",
  options: {
    bodyPalette: ["#2A1E17", "#4f3f2c", "#7A5236", "#B07A4A", "#E0C08A", "#F2DDB0"],
  },
};

const PAL = {
  k: "#2A1E17", // warm dark ink outline
  d: "#4f3f2c", // deep leather / boots / shadow ochre
  m: "#7A5236", // shadow earth / mid-dark leather
  b: "#B07A4A", // mid ochre poncho
  l: "#E0C08A", // light sand / sunlit cloth
  h: "#F2DDB0", // peak sand highlight
  s: "#D8A679", // skin mid
  S: "#9E6B47", // skin shadow
  w: "#fffbe8", // brief hit-flash highlight
};

function drawShadow(p, cx, cy, rx, ry, a = 0.30) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      const dx = (x - cx) / rx, dy = (y - cy) / ry;
      if (dx * dx + dy * dy <= 1) p.blend(x, y, 0xff160d12, a);
    }
  }
}

function flipRows(rows) {
  return rows.map((r) => [...r].reverse().join(""));
}

// Helper: draw legs first (tucked cleanly under poncho from row 21), then overlay upper body at dy
function compose(upper, dy, legs) {
  const out = Array(32).fill("................................");
  const trimmed = legs[0].includes("k") ? legs : legs.slice(1);
  const paddedLegs = [trimmed[0], trimmed[0], ...trimmed];
  for (let y = 0; y < paddedLegs.length; y++) {
    const ty = 21 + y;
    if (ty >= 0 && ty < 32) out[ty] = paddedLegs[y];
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

// ============================================================
// 1. SOUTH (정면 ↓)
// ============================================================
const S_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "............kkkkkkkk............",
  "..........kkhhhlllbbkk..........",
  ".........khhlllbbbbmmdk.........",
  ".........kddmmmmmmmmddk.........",
  "......kkkhhlllllllllbbmkkk......",
  ".....khhhllkkkkkkkkkkmmdddk.....",
  "......kddddkSSSSSSSSkddddk......",
  ".......kkkkkSskSSksSkkkkk.......",
  "..........kkSSssssSSkk..........",
  "........kkkhhllbbbbbmmkkk.......",
  ".......khhlllbbbbbbbbmmmkk......",
  "......khhllbbbbbbbbbbbmmdk......",
  "......khllbbllbbmmbbllbmmdk.....",
  "......kdllbllbbbbbbbbmmbmdk.....",
  ".......kdlllbbhhbbhhbbmmmk......",
  "........kddllbbbbbbbbmmmk.......",
  ".........kddmmhhbbhhmmmk........",
  "..........kkddmmmmmmddkk........",
  "............kkddddddkk..........",
];

const S_LEGS_IDLE = [
  "................................",
  "...........kdddkkdddk...........",
  "...........kmdk..kmdk...........",
  "...........kddk..kddk...........",
  "..........kdddk..kdddk..........",
  "..........kkkk....kkkk..........",
];
const S_LEGS_W1 = [
  "................................",
  "...........kdddkkdddk...........",
  "...........kmdk..kddk...........",
  "...........kddk..kkkk...........",
  "..........kdddk.................",
  "..........kkkk..................",
];
const S_LEGS_W2 = [
  "................................",
  "...........kdddkkdddk...........",
  "...........kmdk..kmdk...........",
  "...........kddk..kddk...........",
  "..........kdddk..kdddk..........",
  "..........kkkk....kkkk..........",
];
const S_LEGS_W3 = [
  "................................",
  "...........kdddkkdddk...........",
  "...........kddk..kmdk...........",
  "...........kkkk..kddk...........",
  ".................kdddk..........",
  "..................kkkk..........",
];
const S_LEGS_W4 = S_LEGS_W2;

const S_FRAMES = [
  compose(S_UPPER, 0, S_LEGS_IDLE),
  compose(S_UPPER, 1, S_LEGS_W1),
  compose(S_UPPER, -1, S_LEGS_W2),
  compose(S_UPPER, 1, S_LEGS_W3),
  compose(S_UPPER, -1, S_LEGS_W4),
];

// ============================================================
// 2. SOUTH-EAST (남동 ↘) — matches approved Concept A
// ============================================================
const SE_UPPER = [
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
  ".....kdllbllbbbbmmbmmdk.........",
  "......kdlllbbhhbbmmmmdk.........",
  ".......kddllbbbbmmmmk...........",
  "........kddmmhhmmmmk............",
  ".........kkdmmmmkk..............",
  "..........kkddddk...............",
];

const SE_LEGS_IDLE = [
  "................................",
  "..........kddkkddk..............",
  "..........kmdkkmdk..............",
  "..........kddk.kddk.............",
  ".........kdddk.kdddk............",
  ".........kkkk...kkkk............",
];
const SE_LEGS_W1 = [
  "................................",
  ".........kdddkkkddk.............",
  "........kmdk....kmdk............",
  "........kddk.....kddk...........",
  ".......kdddk.....kdddk..........",
  ".......kkkk.......kkkk..........",
];
const SE_LEGS_W2 = [
  "................................",
  "..........kddkkddk..............",
  "..........kmdkkddk..............",
  "..........kddk.kddk.............",
  "..........kddk.kkkk.............",
  ".........kdddk..................",
  ".........kkkk...................",
];
const SE_LEGS_W3 = [
  "................................",
  ".........kddkk..kdddk...........",
  "........kmdk.....kmdk...........",
  "........kddk.....kddk...........",
  ".......kdddk.....kdddk..........",
  ".......kkkk.......kkkk..........",
];
const SE_LEGS_W4 = [
  "................................",
  "..........kddkkddk..............",
  "..........kddkkmdk..............",
  "..........kddk.kddk.............",
  "..........kkkk.kddk.............",
  "..............kdddk.............",
  "..............kkkk..............",
];

const SE_FRAMES = [
  compose(SE_UPPER, 0, SE_LEGS_IDLE),
  compose(SE_UPPER, 1, SE_LEGS_W1),
  compose(SE_UPPER, -1, SE_LEGS_W2),
  compose(SE_UPPER, 1, SE_LEGS_W3),
  compose(SE_UPPER, -1, SE_LEGS_W4),
];

// ============================================================
// 3. EAST (측면 →)
// ============================================================
const E_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkkkkk..............",
  ".........kkhhlllbbkk............",
  "........khhllbbbbmmdk...........",
  "........kddmmmmmmdddk...........",
  "......kkhhlllllllbbmmkkk........",
  ".....khhllkkkkkkkkkmmdddk.......",
  "......kdddkSSSSSSSkddddk........",
  ".......kkkkSSSSksskdkkk.........",
  "..........kSSSsssskk............",
  "........kkhhllbbbbmmkk..........",
  ".......khhlllbbbbbmmmkk.........",
  "......khhllbbbbbbbbmmdk.........",
  "......khllbbllbbmmbmmdk.........",
  "......kdllbllbbbbmbmmdk.........",
  ".......kdlllbbhhbbmmdk..........",
  "........kddllbbbbmmmk...........",
  ".........kddmmhhmmmk............",
  "..........kkdmmmmkk.............",
  "...........kkddddk..............",
];

const E_LEGS_IDLE = [
  "................................",
  "...........kddkkddk.............",
  "...........kmdkkmdk.............",
  "...........kddk.kddk............",
  "...........kdddkkdddk...........",
  "...........kkkk..kkkk...........",
];
const E_LEGS_W1 = [
  "................................",
  "..........kdddkkdddk............",
  ".........kmdk....kmdk...........",
  "........kddk......kddk..........",
  "........kdddk.....kdddk.........",
  "........kkkk.......kkkk.........",
];
const E_LEGS_W2 = [
  "................................",
  "...........kddkkddk.............",
  "...........kmdkkddk.............",
  "...........kddk.kkk.............",
  "...........kdddk................",
  "...........kkkk.................",
];
const E_LEGS_W3 = [
  "................................",
  "..........kddkk.kdddk...........",
  ".........kmdk.....kmdk..........",
  "........kddk.......kddk.........",
  "........kdddk......kdddk........",
  "........kkkk........kkkk........",
];
const E_LEGS_W4 = [
  "................................",
  "...........kddkkddk.............",
  "...........kddkkmdk.............",
  "...........kkk..kddk............",
  "...............kdddk............",
  "...............kkkk.............",
];

const E_FRAMES = [
  compose(E_UPPER, 0, E_LEGS_IDLE),
  compose(E_UPPER, 1, E_LEGS_W1),
  compose(E_UPPER, -1, E_LEGS_W2),
  compose(E_UPPER, 1, E_LEGS_W3),
  compose(E_UPPER, -1, E_LEGS_W4),
];

// ============================================================
// 4. NORTH-EAST (북동 ↗) — back-right 3/4 view (poncho back + hat crown)
// ============================================================
const NE_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkkkkk..............",
  ".........kkhhlllbbkk............",
  "........khhllbbbbmmdk...........",
  "........kddmmmmmmdddk...........",
  ".....kkkhhlllllllbbmmkkk........",
  "....khhhllbbbbbmmmmmmdddk.......",
  ".....kddddmmddddddddmddk........",
  "......kkkkkddmddddskkkk.........",
  ".........kkddmmmmddkk...........",
  ".......kkkhhllbbbbmmkk..........",
  "......khhlllbbbbbbmmmkk.........",
  ".....khhllbbbbbbbbbmmdk.........",
  ".....khllbbbbbbbbbbmmdk.........",
  ".....kdllbllbbbbmmbmmdk.........",
  "......kdlllbbmmbbmmmmdk.........",
  ".......kddllbbllbbmmk...........",
  "........kddmmmmmmmmk............",
  ".........kkdmmmmkk..............",
  "..........kkddddk...............",
];

const NE_FRAMES = [
  compose(NE_UPPER, 0, SE_LEGS_IDLE),
  compose(NE_UPPER, 1, SE_LEGS_W1),
  compose(NE_UPPER, -1, SE_LEGS_W2),
  compose(NE_UPPER, 1, SE_LEGS_W3),
  compose(NE_UPPER, -1, SE_LEGS_W4),
];

// ============================================================
// 5. NORTH (후면 ↑) — full back view
// ============================================================
const N_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "............kkkkkkkk............",
  "..........kkhhhlllbbkk..........",
  ".........khhlllbbbbmmdk.........",
  ".........kddmmmmmmmmddk.........",
  "......kkkhhlllllllllbbmkkk......",
  ".....khhhllbbbbbbbmmmmddddk.....",
  "......kddddmmmmmmmmmmddddk......",
  ".......kkkkkddddddddkkkkk.......",
  "..........kkddmmmmddkk..........",
  "........kkkhhllbbbbbmmkkk.......",
  ".......khhlllbbbbbbbbmmmkk......",
  "......khhllbbbbbbbbbbbmmdk......",
  "......khllbbbbbbbbbbbbmmdk......",
  "......kdllbllbbbbbbbbmmbmdk.....",
  ".......kdlllbbmmbbmmbbmmmk......",
  "........kddllbbllbbllmmmk.......",
  ".........kddmmmmmmmmmmmk........",
  "..........kkddmmmmmmddkk........",
  "............kkddddddkk..........",
];

const N_FRAMES = [
  compose(N_UPPER, 0, S_LEGS_IDLE),
  compose(N_UPPER, 1, S_LEGS_W1),
  compose(N_UPPER, -1, S_LEGS_W2),
  compose(N_UPPER, 1, S_LEGS_W3),
  compose(N_UPPER, -1, S_LEGS_W4),
];

// Mirrored west-side directions (NW, W, SW)
const NW_FRAMES = NE_FRAMES.map(flipRows);
const W_FRAMES = E_FRAMES.map(flipRows);
const SW_FRAMES = SE_FRAMES.map(flipRows);

// ============================================================
// 6. HURT (2 frames: recoil flash + settle)
// ============================================================
const HURT1 = [
  "................................",
  "................................",
  "................................",
  "................................",
  ".........kkkkkkk................",
  ".......kkwwwwhllkk..............",
  "......kwwwhhllllhmk.............",
  "......khhllllllllhk.............",
  "...kkkwwwhhhhhhhllhkkk..........",
  "..kwwwwhhkkkkkkkkkllhhk.........",
  "...khhhhkwwwwwwwkhhhhk..........",
  "....kkkkkwkwwkwwkdkkk...........",
  ".......kkwwwwwwwkk..............",
  ".....kkkwwwhhllllhhkk...........",
  "....kwwwhhhllllllhhhkk..........",
  "...kwwwhhllllllllllhhhk.........",
  "...kwhhllwwllhhllhhmmhk.........",
  "...khhllwwllllllllhmmhk.........",
  "....khhlllwwhhllhhhhhk..........",
  ".....khhlllhllllhhhk............",
  "......khhllwwllllhk.............",
  ".......kkhllllkk................",
  "........kkhhhhk.................",
  "........kdddkkdddk..............",
  ".......kmdk....kmdk.............",
  ".......kddk.....kddk............",
  "......kdddk.....kdddk...........",
  "......kkkk.......kkkk...........",
  "................................",
  "................................",
  "................................",
  "................................",
];

const HURT2 = [
  "................................",
  "................................",
  "................................",
  "................................",
  "..........kkkkkkk...............",
  "........kkhhlllbbkk.............",
  ".......khhllbbbbmmdk............",
  ".......kddmmmmmmdddk............",
  "....kkkhhlllllllbbmmkkk.........",
  "...khhhllkkkkkkkkkmmdddk........",
  "....kddddkSSSSSSSkddddk.........",
  ".....kkkkkSskSksskdkkk..........",
  "........kkSSssssskk.............",
  "......kkkhhllbbbbmmkk...........",
  ".....khhlllbbbbbbmmmkk..........",
  "....khhllbbbbbbbbbmmdk..........",
  "....khllbbllbbmmbbmmdk..........",
  "....kdllbllbbbbmmbmmdk..........",
  ".....kdlllbbhhbbmmmmdk..........",
  "......kddllbbbbmmmmk............",
  ".......kddmmhhmmmmk.............",
  "........kkdmmmmkk...............",
  ".........kkddddk................",
  ".........kddkkddk...............",
  ".........kmdkkmdk...............",
  ".........kddk.kddk..............",
  "........kdddk.kdddk.............",
  "........kkkk...kkkk.............",
  "................................",
  "................................",
  "................................",
  "................................",
];

// ============================================================
// 7. DEATH (4 frames: stagger -> drop to knees -> collapse -> hat on sand)
// ============================================================
const DEATH1 = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  ".........kkkkkkk................",
  ".......kkhhlllbbkk..............",
  "......khhllbbbbmmdk.............",
  "......kddmmmmmmdddk.............",
  "...kkkhhlllllllbbmmkkk..........",
  "..khhhllkkkkkkkkkmmdddk.........",
  "...kddddkSSSSSSSkddddk..........",
  "....kkkkkSSkSkSSkdkkk...........",
  ".......kkSSSSSSSkk..............",
  ".....kkkhhllbbbbmmkk............",
  "....khhlllbbbbbbmmmkk...........",
  "...khhllbbbbbbbbbmmdk...........",
  "...khllbbllbbmmbbmmdk...........",
  "...kdllbllbbbbmmbmmdk...........",
  "....kdlllbbhhbbmmmmdk...........",
  ".....kddllbbbbmmmmk.............",
  "......kddmmhhmmmmk..............",
  ".......kdddkkdddk...............",
  ".......kmdk..kmdk...............",
  "......kdddk..kdddk..............",
  "......kkkk....kkkk..............",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
];

const DEATH2 = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "........kkkkkkk.................",
  "......kkhhlllbbkk...............",
  ".....khhllbbbbmmdk..............",
  ".....kddmmmmmmdddk..............",
  "..kkkhhlllllllbbmmkkk...........",
  ".khhhllkkkkkkkkkmmdddk..........",
  "..kddddkSSSSSSSkddddk...........",
  "...kkkkhhllbbbbmmkkk............",
  "....khhlllbbbbbbmmmkk...........",
  "...khhllbbbbbbbbbmmdk...........",
  "...khllbbllbbmmbbmmdk...........",
  "...kdlllbbhhbbmmmmddk...........",
  "....kddllbbbbmmmmddk............",
  ".....kddddmmdddddkk.............",
  ".....kdddkkdddkkddk.............",
  ".....kkkk..kkkk.kkk.............",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
];

const DEATH3 = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "..................kkkkkk........",
  "................kkhhllbbk.......",
  ".....kkkkkk....khhllbbbmdk......",
  "...kkhhllbbkkkkddmmmmmmddk......",
  "..khhllbbbbmmmmhhllllbbmmkk.....",
  ".kdlllbbbbmmbbbbkkkkkkkkmmdk....",
  ".kddllbbhhbbmmbbmmdkddddmmdk....",
  "..kddmmmmmmmmmmddddk.kkkkkk.....",
  "...kkddddddddddddkk.............",
  ".....kkkkkkkkkkkk...............",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
];

const DEATH4 = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "...................kkkkk........",
  "..................khlbbmk.......",
  "....kkkkkkk......kdmllmmmk......",
  "..kkmmllbbbkkkkkkhllbbmmddk.....",
  ".kddmmbbbbmmmmddkkdddddddkk.....",
  ".kddmmmmmmmmddddk.kkkkkkk.......",
  "..kkddddddddddkk................",
  "....kkkkkkkkkk..................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
];

const ALL_FRAMES = [
  ...S_FRAMES,
  ...SE_FRAMES,
  ...E_FRAMES,
  ...NE_FRAMES,
  ...N_FRAMES,
  ...NW_FRAMES,
  ...W_FRAMES,
  ...SW_FRAMES,
  HURT1,
  HURT2,
  DEATH1,
  DEATH2,
  DEATH3,
  DEATH4,
];

export const FRAME_TAGS = [
  ...DIRS.flatMap((d, i) => [
    { name: `idle_${d}`, from: i * 5, to: i * 5, direction: "forward" },
    { name: `walk_${d}`, from: i * 5 + 1, to: i * 5 + 4, direction: "forward" },
  ]),
  { name: "hurt", from: 40, to: 41, direction: "forward" },
  { name: "death", from: 42, to: 45, direction: "forward" },
];

export function draw(p, t) {
  const fi = Math.round(t * meta.fps) % ALL_FRAMES.length;
  // Ground shadow adjusts for death collapse
  if (fi >= 44) drawShadow(p, 0, -1, 10, 2.4, 0.28);
  else drawShadow(p, -1, -1, 6.2, 2.0, 0.30);
  p.sprite(ALL_FRAMES[fi], PAL, -16, -28);
}
