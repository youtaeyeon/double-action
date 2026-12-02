// Enemy Raider — Chibi B (Masked Outlaw Raider, 8-Dir Full Sheet)
// 32x32, pivot [16, 28], 8 fps, 50 frames — drop-in compatible with enemy-raider.json!
// Art Bible (2026-11-29): uniform 1px outline #1E1224 (no sel-out), top-left light,
// Enemy purple ramp: base #4A2A5C, highlight #6E3F82, deep shadow #2F1A3D, mask #8A6AA0, eyes #C9A2FF.

export const DIRS = ["s", "se", "e", "ne", "n", "nw", "w", "sw"];

export const meta = {
  name: "Enemy Raider — Chibi B (8-Dir)",
  desc: "2.5-head masked chibi outlaw raider: 8 directions (idle + 4 walk), attack (4f), hurt (2f), death (4f). Art Bible 2026-11-29 enemy purple palette.",
  tags: ["character", "enemy", "raider", "chibi", "8dir"],
  size: [32, 32],
  origin: [16, 28],
  duration: 50 / 8,
  loop: true,
  fps: 8,
  bg: "ground",
  options: {
    enemyPalette: ["#1E1224", "#2F1A3D", "#4A2A5C", "#6E3F82", "#8A6AA0", "#C9A2FF"],
  },
};

const PAL = {
  k: "#1E1224", // uniform 1px dark outline (L*~8, Art Bible Sec 4)
  d: "#2F1A3D", // deep purple shadow (boots / under-brim / cloak folds)
  a: "#4A2A5C", // outlaw purple base (L*~23, Art Bible Sec 4)
  h: "#6E3F82", // outlaw purple highlight top-left (L*~35, Art Bible Sec 4)
  M: "#8A6AA0", // ash-plum outlaw cloth mask base (L*~48, below floor L*66)
  e: "#C9A2FF", // enemy lavender eyes & muted hurt flash (L*~73, Art Bible Sec 4)
  s: "#7D5E58", // reaching dark fist
};

function drawShadow(p, cx, cy, rx, ry, a = 0.28) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      const dx = (x - cx) / rx, dy = (y - cy) / ry;
      if (dx * dx + dy * dy <= 1) p.blend(x, y, 0xff24121e, a);
    }
  }
}

function flipRows(rows) {
  return rows.map((r) => [...r].reverse().join(""));
}

// Re-apply fixed top-left lighting after mirroring E/SE/NE -> W/SW/NW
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
      if (ch === "h" && x > mid + 1 && y >= 6 && y <= 20) arr[x] = "a";
      else if (ch === "a" && x <= left + 1 && y >= 7 && y <= 18) arr[x] = "h";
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
// 1. SOUTH (정면 ↓) — crooked slouch hat, fierce front eyes, ash-plum mask
// ============================================================
const S_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkkkkk..............",
  ".........kkhhhhaakk.............",
  "........khhhaaaaaadk............",
  "......kkhhhaaaaaadddkk..........",
  "......kddddkkkkkkkkddk..........",
  ".......kkkkkddkdddkkk...........",
  "........kddkdekdekddk...........",
  ".......kddkMMMMMMMhddk..........",
  "......khhakMMMMMMhhhak..........",
  ".....khhhaakMMhhMMaaadk.........",
  ".....khhaaaakhhhhkaaaadk........",
  ".....kaaaadaakkkkaaaaadk........",
  "......kdaakddaaaaaaaadk.........",
  ".......kkk.kddaaadddkk..........",
  "...........kkdddddkk............",
  ".............kkkkk..............",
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
  "................................",
  "................................",
  "..........kkkkkkk...............",
  "........kkhhhhaakk..............",
  ".......khhhaaaaaadk.............",
  ".....kkhhhaaaaaadddkk...........",
  ".....kddddkkkkkkkkddk...........",
  "......kkkkkddkdddkkk............",
  ".......kddkdekdekk..............",
  ".....kkddkMMMMMMhk..............",
  "....kMMkaakMMMMhhk..............",
  "....khhkaakhMMhhkk..............",
  "....khhhaaaakhhkaadk............",
  "...khhhaaaaaakkaaaask...........",
  "...khaaaadaaaaaaaaaask..........",
  "....kdaakddaaaaaaaaadk..........",
  ".....kkk.kddaaaddddkk...........",
  "..........kkdddddkk.............",
  "............kkkkk...............",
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
// 3. EAST (측면 →) — side profile facing right, single fierce eye + mask + knot behind
// ============================================================
const E_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkkkkk..............",
  ".........kkhhhhaakk.............",
  "........khhhaaaaaadk............",
  "......kkhhhaaaaaadddkk..........",
  "......kddddkkkkkkkkddk..........",
  ".......kkkkkdddddkkk............",
  "........kddkdddekk..............",
  ".....kkddkMMMMMMk...............",
  "....kMMkaakMMMhhk...............",
  "....khhkaakhMMhkk...............",
  "....khhhaaaakhhkadk.............",
  "....khhhaaaaakkaaask............",
  "....khaaaadaaaaaaaask...........",
  ".....kdaakddaaaaaaadk...........",
  "......kkk.kddaaadddkk...........",
  "...........kkdddddkk............",
  ".............kkkkk..............",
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
// 4. NORTH-EAST (북동 ↗) — back-right 3/4 view (hat back + mask knot + ragged cloak back, NO eyes!)
// ============================================================
const NE_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "..........kkkkkkk...............",
  "........kkhhhhaakk..............",
  ".......khhhaaaaaadk.............",
  ".....kkhhhaaaaaadddkk...........",
  ".....khhhhaaaaaaadddk...........",
  "......kkkkhhhaaaakkk............",
  ".......kkhhhaaaadkk.............",
  "......khhhaMMkMMaddk............",
  ".....khhhaaMMhMMaaadk...........",
  "....khhhaaaahaaaaaadk...........",
  "....khhhaaaaaaaaaaadk...........",
  "...khhhaaaaaaaaaaaadk...........",
  "...khaaaadaaaaaaaaadk...........",
  "....kdaakddaaaaaaaadk...........",
  ".....kkk.kddaaaddddkk...........",
  "..........kkdddddkk.............",
  "............kkkkk...............",
];

const NE_FRAMES = [
  compose(NE_UPPER, 0, SE_LEGS_IDLE),
  compose(NE_UPPER, 1, SE_LEGS_W1),
  compose(NE_UPPER, -1, SE_LEGS_W2),
  compose(NE_UPPER, 1, SE_LEGS_W3),
  compose(NE_UPPER, -1, SE_LEGS_W4),
];

// ============================================================
// 5. NORTH (후면 ↑) — full back view (hat back + ash-plum mask knot + full ragged cloak back)
// ============================================================
const N_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkkkkk..............",
  ".........kkhhhhaakk.............",
  "........khhhaaaaaadk............",
  "......kkhhhaaaaaadddkk..........",
  "......khhhhaaaaaaadddk..........",
  ".......kkkkhhhaaaakkk...........",
  "........kkhhhaaaadkk............",
  ".......khhhaMMkMMaddk...........",
  "......khhhaaMMhMMaaadk..........",
  ".....khhhaaaahhhaaaadk..........",
  ".....khhaaaaaaaaaaaadk..........",
  ".....kaaaadaaaaaaaadk...........",
  "......kdaakddaaaaaadk...........",
  ".......kkk.kddaaaddkk...........",
  "...........kkdddddkk............",
  ".............kkkkk..............",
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
// 6. ATTACK (4 frames: windup hunch -> heavy forward lunge slam -> follow-through -> recover)
// ============================================================
const ATK1 = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "........kkkkkkk.................",
  "......kkhhhhaakk................",
  ".....khhhaaaaaadk...............",
  "...kkhhhaaaaaadddkk.............",
  "...kddddkkkkkkkkddk.............",
  "....kkkkkddkdddkkk..............",
  ".....kddkdekdekk................",
  "...kkddkMMMMMMhk................",
  "..kMMkaakMMMMhhk................",
  "..khhkaakhMMhhkk................",
  "..khhhaaaakhhkaadk..............",
  ".khhhaaaaaakkaaaask.............",
  ".khaaaadaaaaaaaaaask............",
  "..kdaakddaaaaaaaaadk............",
  "...kkk.kddaaaddddkk.............",
  "........kdddk.kdddk.............",
  "........kdddk.kdddk.............",
  "........kddk...kddk.............",
  "........kdddk..kdddk............",
  "........kkkk....kkkk............",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
];

const ATK2 = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  ".............kkkkkkk............",
  "...........kkhhhhaakk...........",
  "..........khhhaaaaaadk..........",
  "........kkhhhaaaaaadddkk........",
  "........kddddkkkkkkkkddk........",
  ".........kkkkkddkdddkkk.........",
  "..........kddkdekdekk...........",
  ".......kkddkMMMMMMhk............",
  ".....kkMMkaakMMMMhhkk..e........",
  ".....khhkaakhMMhhkkaaskee.......",
  ".....khhhaaaakhhkaaaasskee......",
  "......khhhaaaaakkaaaasskee......",
  ".......kdaakddaaaaaaadk.e.......",
  "........kkk.kddaaadddkk.........",
  ".........kdddk...kdddk..........",
  "........kdddk.....kdddk.........",
  "........kddk.......kddk.........",
  ".......kdddk.......kdddk........",
  ".......kkkk.........kkkk........",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
];

const ATK3 = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "............kkkkkkk.............",
  "..........kkhhhhaakk............",
  ".........khhhaaaaaadk...........",
  ".......kkhhhaaaaaadddkk.........",
  ".......kddddkkkkkkkkddk.........",
  "........kkkkkddkdddkkk..........",
  ".........kddkdekdekk............",
  ".......kkddkMMMMMMhk............",
  "......kMMkaakMMMMhhk............",
  "......khhkaakhMMhhkk............",
  "......khhhaaaakhhkaadk..........",
  ".....khhhaaaaaakkaaaask.........",
  "......kdaakddaaaaaaaaadk........",
  ".......kkk.kddaaaddddkk.........",
  ".........kdddk..kdddk...........",
  "........kdddk....kdddk..........",
  "........kddk......kddk..........",
  "........kdddk.....kdddk.........",
  "........kkkk.......kkkk.........",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
];

const ATK4 = SE_FRAMES[0];

// ============================================================
// 7. HURT (2 frames: muted lavender flash recoil -> stagger)
// ============================================================
const HURT1 = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "........kkkkkkk.................",
  "......kkeeeeMMkk................",
  ".....keeMMMMMMhhk...............",
  "...kkeeMMMMMMhhhk...............",
  "...khhhhkkkkkkkkhhk.............",
  "....kkkkkhhkhhhkkk..............",
  ".....khhkhekhekk................",
  "...kkhhkeeeeeehk................",
  "..keekaakeeeehhk................",
  "..khhkaakheehhkk................",
  "..keeeaaaakhhkaahk..............",
  ".keeeaaaaakkaaaaek..............",
  ".keaaahaaaaaaaaaaek.............",
  "..khaakhhaaaaaaaaak.............",
  "...kkk.khhaaahhhhkk.............",
  "........kdddk.kdddk.............",
  "........kdddk.kdddk.............",
  "........kddk...kddk.............",
  ".......kdddk...kdddk............",
  ".......kkkk.....kkkk............",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
];

const HURT2 = compose(SE_UPPER, 1, SE_LEGS_W1);

// ============================================================
// 8. DEATH (4 frames: crumple -> collapse -> flat purple heap + hat -> dark residue)
// ============================================================
const DEATH1 = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  ".........kkkkkkk................",
  ".......kkhhhhaakk...............",
  "......khhhaaaaaadk..............",
  "....kkhhhaaaaaadddkk............",
  "....kddddkkkkkkkkddk............",
  ".....kkkkkddddddkkk.............",
  "......kddkMMMMMMhk..............",
  ".....kMMkaakMMMMhhk.............",
  ".....khhhaaaakhhkaadk...........",
  "....khhhaaaaaakkaaaadk..........",
  "....khaaaadaaaaaaaaadk..........",
  ".....kdaakddaaaaaaaadk..........",
  "......kkk.kddaaaddddkk..........",
  ".........kdddk.kdddk............",
  ".........kdddk.kdddk............",
  "........kdddk...kdddk...........",
  "........kkkk.....kkkk...........",
  "................................",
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
  "................................",
  "................................",
  ".........kkkkkkk................",
  ".......kkhhhhaakk...............",
  "......khhhaaaaaadk..............",
  "....kkhhhaaaaaadddkk............",
  "....kddddkkkkkkkkddk............",
  ".....kkhhkaMMMMhhkk.............",
  "....khhhaaaakhhkaadk............",
  "...khhhaaaaaaaaaaaadk...........",
  "...khaaaadaaaaaaaaadk...........",
  "....kdaaaadddaaaadddk...........",
  ".....kkddddaaaddddkk............",
  "......kdddkk.kkdddk.............",
  "......kkkk.....kkkk.............",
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
  ".................kkkkkk.........",
  "...............kkhhhaakk........",
  ".....kkkkkkk..khhhaaaaadk.......",
  "...kkhhhaaaakkkdddddddddk.......",
  "..khhhaaMMaaaaahhaaaaaadkk......",
  ".kaaaadaMMaaaddaaaaaaaaadk......",
  "..kdaaaadddaaaaddaaaaaddk.......",
  "...kkddddaaaaaddddddddkk........",
  ".....kkkkkkkkkkkkkkkkk..........",
  "................................",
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
  "..................kkkkk.........",
  ".................khhhaak........",
  ".....kkkkkkkk...kdddddkk........",
  "...kkhhhaaaaakkkhhaaaadk........",
  "..kaaaadaMMaaddkdddddddk........",
  "...kkdddddddddk.kkkkkkk.........",
  ".....kkkkkkkkk..................",
  "................................",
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
  ATK1,
  ATK2,
  ATK3,
  ATK4,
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
  { name: "attack", from: 40, to: 43, direction: "forward" },
  { name: "hurt", from: 44, to: 45, direction: "forward" },
  { name: "death", from: 46, to: 49, direction: "forward" },
];

export function draw(p, t) {
  const fi = Math.round(t * meta.fps) % ALL_FRAMES.length;
  if (fi >= 48) drawShadow(p, 0, -1.5, 9.5, 2.3, 0.25);
  else drawShadow(p, -1, -1.5, 6.4, 2.1, 0.28);
  p.sprite(ALL_FRAMES[fi], PAL, -16, -28);
}
