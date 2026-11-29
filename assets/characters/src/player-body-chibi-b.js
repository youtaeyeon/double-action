// Player Body — Chibi B (Sharp Chibi Gunslinger, 8-Dir Full Sheet)
// 32x32, pivot [16, 28], 8 fps, 46 frames — drop-in compatible with player-body.json!
// Art Bible (2026-11-29): uniform 1px outline #3B2418 (no sel-out), top-left light,
// Move channel earth ramp: shadow #7A3A22, base #B85A2E, highlight #E89A50, neckerchief #FFD98A.

export const DIRS = ["s", "se", "e", "ne", "n", "nw", "w", "sw"];

export const meta = {
  name: "Player Body — Chibi B (8-Dir)",
  desc: "2.5-head sharp chibi gunslinger body layer: 8 directions (idle + 4 walk), hurt (2f), death (4f). Art Bible 2026-11-29 Move channel palette.",
  tags: ["character", "player", "body", "chibi", "8dir"],
  size: [32, 32],
  origin: [16, 28],
  duration: 46 / 8,
  loop: true,
  fps: 8,
  bg: "ground",
  options: {
    bodyPalette: ["#3B2418", "#7A3A22", "#B85A2E", "#E89A50", "#FFD98A", "#FFF4D6"],
  },
};

const PAL = {
  k: "#3B2418", // uniform 1px dark outline (L*~17, no sel-out)
  d: "#7A3A22", // body shadow / boots / hatband (L*~32)
  b: "#B85A2E", // body base terracotta-leather (L*~49)
  h: "#E89A50", // body highlight top-left (L*~70)
  n: "#FFD98A", // bright cream neckerchief (Move dust base, L*~88)
  s: "#FFD09E", // warm skin base
  S: "#DE9262", // skin shadow
  w: "#FFF4D6", // hurt flash peak (L*~96)
};

function drawShadow(p, cx, cy, rx, ry, a = 0.26) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      const dx = (x - cx) / rx, dy = (y - cy) / ry;
      if (dx * dx + dy * dy <= 1) p.blend(x, y, 0xff18243b, a);
    }
  }
}

function flipRows(rows) {
  return rows.map((r) => [...r].reverse().join(""));
}

// Re-apply top-left lighting after horizontal mirror so light always comes from top-left
function relightTopLeft(rows) {
  return rows.map((r, y) => {
    const arr = [...r];
    let left = 32, right = -1;
    for (let x = 0; x < 32; x++) {
      if (arr[x] !== "." && arr[x] !== "k") {
        if (x < left) left = x;
        if (x > right) right = x;
      }
    }
    if (right <= left) return r;
    const mid = (left + right) / 2;
    for (let x = left; x <= right; x++) {
      const ch = arr[x];
      if (ch === "h" && x > mid + 1 && y >= 5 && y <= 21) arr[x] = "b";
      else if (ch === "d" && x < left + 2 && y >= 8 && y <= 21 && y !== 7) arr[x] = "b";
      else if (ch === "b" && x <= left + 1 && y >= 5 && y <= 18 && y !== 7) arr[x] = "h";
    }
    return arr.join("");
  });
}

function compose(upper, dy, legs) {
  const out = Array(32).fill("................................");
  const padded = [legs[0], legs[0], ...legs];
  for (let y = 0; y < padded.length; y++) {
    const ty = 20 + y;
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

// ============================================================
// 1. SOUTH (정면 ↓) — wide flat hat, clear determined front eyes, cream neckerchief, V-poncho
// ============================================================
const S_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "............kkkkkkkk............",
  "..........kkhhhbbbbbkk..........",
  ".........khhbbbbbbbbddk.........",
  ".........kddddddddddddk.........",
  ".....kkkkhhhbbbbbbbbbddkkkk.....",
  "....khhhhbbbkkkkkkkkkbbddddk....",
  ".....kkkkkkkSSSSSSSSSkkkkkk.....",
  ".........kSSsssssssssSk.........",
  ".........kSssksssSkssSk.........",
  ".........kSssksssSkssSk.........",
  "..........kSSsssssssSk..........",
  ".........kkhhbbbbbbbddkk........",
  "........khhbbnnnnnnnbbddk.......",
  ".......khhbbbbnnnnnbbbbddk......",
  ".......kbbbddbbbbbbbddbbdk......",
  "........kbbbbddddddddbbdk.......",
  ".........kbbbbbbbbbbbbdk........",
  "..........kkbbbbbbbbdkk.........",
  "............kkbbbbkk............",
  "..............kkkk..............",
];

const S_LEGS_IDLE = [
  "...........kdddk.kdddk..........",
  "...........kdddk.kdddk..........",
  "...........kddk...kddk..........",
  "..........kdddk...kdddk.........",
  "..........kkkk.....kkkk.........",
];
const S_LEGS_W1 = [
  "...........kdddk.kdddk..........",
  "...........kdddk.kddk...........",
  "...........kddk..kkkk...........",
  "..........kdddk.................",
  "..........kkkk..................",
];
const S_LEGS_W2 = S_LEGS_IDLE;
const S_LEGS_W3 = [
  "...........kdddk.kdddk..........",
  "...........kddk..kdddk..........",
  "...........kkkk...kddk..........",
  "..................kdddk.........",
  "..................kkkk..........",
];
const S_LEGS_W4 = S_LEGS_IDLE;

const S_FRAMES = [
  compose(S_UPPER, 0, S_LEGS_IDLE),
  compose(S_UPPER, 1, S_LEGS_W1),
  compose(S_UPPER, -1, S_LEGS_W2),
  compose(S_UPPER, 1, S_LEGS_W3),
  compose(S_UPPER, -1, S_LEGS_W4),
];

// ============================================================
// 2. SOUTH-EAST (남동 ↘) — approved Chibi B with Art Bible palette
// ============================================================
const SE_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkkkkkk.............",
  ".........kkhhhbbbbkk............",
  "........khhbbbbbbbddk...........",
  "........kdddddddddddk...........",
  "....kkkkhhhbbbbbbbbddkkkk.......",
  "...khhhhbbbkkkkkkkkbbddddk......",
  "....kkkkkkkSSSSSSSSkkkkkk.......",
  "........kSSsssssssssSk..........",
  "........kSSsskssSsksSk..........",
  "........kSSsskssSsksSk..........",
  ".........kSSssssssssSk..........",
  "........kkhhhbbbbbbddkk.........",
  ".......khhbbnnnnnnbbbddk........",
  "......khhbbbbnnnnbbbbbddk.......",
  "......kbbbddbbbbbbddbbbdk.......",
  ".......kbbbbddddddbbbbdk........",
  "........kbbbbbbbbbbbbdk.........",
  ".........kkbbbbbbbbdkk..........",
  "...........kkbbbbkk.............",
  ".............kkkk...............",
];

const SE_LEGS_IDLE = [
  "..........kdddk.kdddk...........",
  "..........kdddk.kdddk...........",
  "..........kddk...kddk...........",
  "..........kdddk..kdddk..........",
  "..........kkkk....kkkk..........",
];
const SE_LEGS_W1 = [
  ".........kdddk...kdddk..........",
  "........kdddk.....kdddk.........",
  "........kddk.......kddk.........",
  "........kdddk......kdddk........",
  "........kkkk........kkkk........",
];
const SE_LEGS_W2 = [
  "..........kdddk.kdddk...........",
  "..........kdddk.kdddk...........",
  "..........kddk...kddk...........",
  "..........kdddk..kkkk...........",
  "..........kkkk..................",
];
const SE_LEGS_W3 = [
  "..........kdddk..kdddk..........",
  ".........kdddk....kdddk.........",
  ".........kddk......kddk.........",
  ".........kdddk.....kdddk........",
  ".........kkkk.......kkkk........",
];
const SE_LEGS_W4 = [
  "..........kdddk.kdddk...........",
  "..........kdddk.kdddk...........",
  "..........kddk...kddk...........",
  "..........kkkk..kdddk...........",
  "................kkkk............",
];

const SE_FRAMES = [
  compose(SE_UPPER, 0, SE_LEGS_IDLE),
  compose(SE_UPPER, 1, SE_LEGS_W1),
  compose(SE_UPPER, -1, SE_LEGS_W2),
  compose(SE_UPPER, 1, SE_LEGS_W3),
  compose(SE_UPPER, -1, SE_LEGS_W4),
];

// ============================================================
// 3. EAST (측면 →) — side profile facing right, single eye on right edge
// ============================================================
const E_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkkkkkk.............",
  ".........kkhhhbbbbkk............",
  "........khhbbbbbbbddk...........",
  "........kdddddddddddk...........",
  ".....kkkhhhbbbbbbbbddkkkk.......",
  "....khhhbbbkkkkkkkkbbddddk......",
  ".....kkkkkkSSSSSSSSkkkkkk.......",
  ".........kSSssssssssSk..........",
  ".........kSSssssssksSk..........",
  ".........kSSssssssksSk..........",
  "..........kSSsssssssSk..........",
  ".........kkhhbbbbbbddkk.........",
  "........khhbbnnnnnbbbddk........",
  ".......khhbbbbnnnnbbbbddk.......",
  ".......kbbbddbbbbbbddbbdk.......",
  "........kbbbbddddddbbbdk........",
  ".........kbbbbbbbbbbbdk.........",
  "..........kkbbbbbbbdkk..........",
  "............kkbbbkk.............",
  "..............kkk...............",
];

const E_LEGS_IDLE = [
  "...........kdddkkdddk...........",
  "...........kdddkkdddk...........",
  "...........kddk..kddk...........",
  "...........kdddk.kdddk..........",
  "...........kkkk...kkkk..........",
];
const E_LEGS_W1 = [
  "..........kdddk..kdddk..........",
  ".........kdddk....kdddk.........",
  "........kddk.......kddk.........",
  "........kdddk......kdddk........",
  "........kkkk........kkkk........",
];
const E_LEGS_W2 = [
  "...........kdddkkdddk...........",
  "...........kdddkkddk............",
  "...........kddk.kkkk............",
  "...........kdddk................",
  "...........kkkk.................",
];
const E_LEGS_W3 = [
  "..........kdddk...kdddk.........",
  ".........kdddk.....kdddk........",
  "........kddk........kddk........",
  "........kdddk.......kdddk.......",
  "........kkkk.........kkkk.......",
];
const E_LEGS_W4 = [
  "...........kdddkkdddk...........",
  "...........kddk.kdddk...........",
  "...........kkkk..kddk...........",
  ".................kdddk..........",
  ".................kkkk...........",
];

const E_FRAMES = [
  compose(E_UPPER, 0, E_LEGS_IDLE),
  compose(E_UPPER, 1, E_LEGS_W1),
  compose(E_UPPER, -1, E_LEGS_W2),
  compose(E_UPPER, 1, E_LEGS_W3),
  compose(E_UPPER, -1, E_LEGS_W4),
];

// ============================================================
// 4. NORTH-EAST (북동 ↗) — back-right 3/4 view (hat back + rear poncho drape, NO eyes!)
// ============================================================
const NE_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkkkkkk.............",
  ".........kkhhhbbbbkk............",
  "........khhbbbbbbbddk...........",
  "........kdddddddddddk...........",
  "....kkkkhhhbbbbbbbbddkkkk.......",
  "...khhhhbbbbbbbbbbbbdddddk......",
  "....kkkkhhhbbbbbbbbddkkkk.......",
  "........kkdddddddddkk...........",
  ".........kddddddddSk............",
  "........kkhhbbbbbbddkk..........",
  ".......khhbbnnknnnbbddk.........",
  "......khhbbbbnnbbbbbbddk........",
  "......khhbbbbbbbbbbbbddk........",
  "......kbbbbbbbbbbbbbbddk........",
  "......kbbbddbbbbbbddbbdk........",
  ".......kbbbbddddddbbbdk.........",
  "........kbbbbbbbbbbbdk..........",
  ".........kkbbbbbbbdkk...........",
  "...........kkbbbbkk.............",
  ".............kkkk...............",
];

const NE_FRAMES = [
  compose(NE_UPPER, 0, SE_LEGS_IDLE),
  compose(NE_UPPER, 1, SE_LEGS_W1),
  compose(NE_UPPER, -1, SE_LEGS_W2),
  compose(NE_UPPER, 1, SE_LEGS_W3),
  compose(NE_UPPER, -1, SE_LEGS_W4),
];

// ============================================================
// 5. NORTH (후면 ↑) — full back view (hat back + cream scarf knot + full back poncho)
// ============================================================
const N_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "............kkkkkkkk............",
  "..........kkhhhbbbbbkk..........",
  ".........khhbbbbbbbbddk.........",
  ".........kddddddddddddk.........",
  ".....kkkkhhhbbbbbbbbbddkkkk.....",
  "....khhhhbbbbbbbbbbbbbdddddk....",
  ".....kkkkhhhbbbbbbbbbddkkkk.....",
  ".........kkddddddddddkk.........",
  "..........kkddddddddkk..........",
  ".........kkhhbbbbbbbddkk........",
  "........khhbbnnnknnnbbddk.......",
  ".......khhbbbbbbnbbbbbddk.......",
  ".......khhbbbbbbbbbbbbddk.......",
  ".......kbbbbbbbbbbbbbbddk.......",
  ".......kbbbddbbbbbbbddbbdk......",
  "........kbbbbddddddddbbdk.......",
  ".........kbbbbbbbbbbbbdk........",
  "..........kkbbbbbbbbdkk.........",
  "............kkbbbbkk............",
  "..............kkkk..............",
];

const N_FRAMES = [
  compose(N_UPPER, 0, S_LEGS_IDLE),
  compose(N_UPPER, 1, S_LEGS_W1),
  compose(N_UPPER, -1, S_LEGS_W2),
  compose(N_UPPER, 1, S_LEGS_W3),
  compose(N_UPPER, -1, S_LEGS_W4),
];

// West-side directions (mirrored + re-lit for fixed top-left light!)
const NW_FRAMES = NE_FRAMES.map((f) => relightTopLeft(flipRows(f)));
const W_FRAMES = E_FRAMES.map((f) => relightTopLeft(flipRows(f)));
const SW_FRAMES = SE_FRAMES.map((f) => relightTopLeft(flipRows(f)));

// ============================================================
// 6. HURT (2 frames: bright dust-peak recoil flash + settle)
// ============================================================
const HURT1 = [
  "................................",
  "................................",
  "................................",
  "................................",
  ".........kkkkkkkk...............",
  ".......kkwwwwnnnnkk.............",
  "......kwwwnnnnnnnnhk............",
  "......knnnnnnnnnnnnk............",
  "..kkkkwwwnnnnnnnnnhhkkkk........",
  ".kwwwwnnnkkkkkkkkhhnnnnnk.......",
  "..kkkkkkkwwwwwwwwkkkkkk.........",
  "......kwwwwwwwwwwwwk............",
  "......kwwkkwwwwwkkwk............",
  "......kwwwwwwwwwwwwk............",
  ".......kwwwwwwwwwwk.............",
  "......kkwwwnnnnnnhhkk...........",
  ".....kwwnnwwwwwwnnnhhk..........",
  "....kwwnnnnwwwwnnnnnhhk.........",
  "....knnnnhnnnnnnnhnnnhk.........",
  ".....knnnnhhhhhhnnnnhk..........",
  "......knnnnnnnnnnnnhk...........",
  ".......kknnnnnnnnhkk............",
  ".........kdddkkdddk.............",
  "........kdddk..kdddk............",
  "........kddk....kddk............",
  ".......kdddk....kdddk...........",
  ".......kkkk......kkkk...........",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
];

const HURT2 = compose(SE_UPPER, 1, SE_LEGS_W1);

// ============================================================
// 7. DEATH (4 frames: stagger -> drop to knees -> collapse -> hat resting on sand)
// ============================================================
const DEATH1 = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  ".........kkkkkkkk...............",
  ".......kkhhhbbbbkk..............",
  "......khhbbbbbbbddk.............",
  "......kdddddddddddk.............",
  "..kkkkhhhbbbbbbbbddkkkk.........",
  ".khhhhbbbkkkkkkkkbbddddk........",
  "..kkkkkkkSSSSSSSSkkkkkk.........",
  "......kSSsssssssssSk............",
  "......kSSskkssSkksSk............",
  ".......kSSssssssssSk............",
  "......kkhhhbbbbbbddkk...........",
  ".....khhbbnnnnnnbbbddk..........",
  "....khhbbbbnnnnbbbbbddk.........",
  "....kbbbddbbbbbbddbbbdk.........",
  ".....kbbbbddddddbbbbdk..........",
  "......kkbbbbbbbbbbdkk...........",
  "........kdddk.kdddk.............",
  "........kdddk.kdddk.............",
  ".......kdddk...kdddk............",
  ".......kkkk.....kkkk............",
  "................................",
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
  "........kkkkkkkk................",
  "......kkhhhbbbbkk...............",
  ".....khhbbbbbbbddk..............",
  ".....kdddddddddddk..............",
  ".kkkkhhhbbbbbbbbddkkkk..........",
  "khhhhbbbkkkkkkkkbbddddk.........",
  ".kkkkkkkSSSSSSSSkkkkkk..........",
  ".....kSSsssssssssSk.............",
  "....kkhhhbbbbbbddkkk............",
  "...khhbbnnnnnnbbbbddk...........",
  "...kbbbddbbbbbbddbbdk...........",
  "....kbbbbddddddbbbdk............",
  ".....kkbbbbbbbbddkk.............",
  "......kdddkkdddkkddk............",
  "......kkkk..kkkk.kkk............",
  "................................",
  "................................",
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
  "................kkhhhbbbkk......",
  ".....kkkkkkk...khhbbbbbbddk.....",
  "...kkhhbbbbbkkkkddddddddddk.....",
  "..khhbbnnnbbbbddhhhbbbbbbddkk...",
  ".kbbbbbnnbbbbbbdkkkkkkkkbbdddk..",
  ".kbbbbddddddbbbbddkdddddddddk...",
  "..kkbbbbbbbbbbddddk.kkkkkkkk....",
  "....kkddddddddddkk..............",
  "......kkkkkkkkkk................",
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
  "...................kkkkkk.......",
  "..................khhbbbdk......",
  "....kkkkkkkk.....kddddddddk.....",
  "..kkhhbbbbbbkkkkkhhhbbbbbddk....",
  ".kbbbbbnnbbbbddkkdddddddddkk....",
  ".kbbbbddddddbbbbk.kkkkkkkk......",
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
  if (fi >= 44) drawShadow(p, 0, -1, 10, 2.3, 0.25);
  else drawShadow(p, -1, -1, 6.8, 2.1, 0.26);
  p.sprite(ALL_FRAMES[fi], PAL, -16, -28);
}
