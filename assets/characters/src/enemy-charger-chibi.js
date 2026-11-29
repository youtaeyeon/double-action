// Enemy Charger — Chibi B Style (돌진형, 8-Dir Full Sheet)
// 32x32, pivot [16, 28], 8 fps, 53 frames.
// Silhouette: Broadest hulking horned bull-raider — curved pale bull horns, heavy crimson-accented shoulder pauldrons, wide stomping boots!
// Tags: 8 dirs x (idle + 4 walk) [0..39], windup (40..42), charge (43..46), hurt (47..48), death (49..52).

export const DIRS = ["s", "se", "e", "ne", "n", "nw", "w", "sw"];

export const meta = {
  name: "Enemy Charger — Chibi (8-Dir)",
  desc: "Hulking horned chibi bull-charger with broad shoulders & crimson pauldrons: 8 dirs (idle+4 walk), windup (3f), charge (4f), hurt (2f), death (4f).",
  tags: ["character", "enemy", "charger", "chibi", "8dir"],
  size: [32, 32],
  origin: [16, 28],
  duration: 53 / 8,
  loop: true,
  fps: 8,
  bg: "ground",
  options: {
    enemyPalette: ["#1E1224", "#2F1A3D", "#4A2A5C", "#6E3F82", "#A0283C", "#C9A2FF"],
  },
};

const PAL = {
  k: "#1E1224", // uniform 1px dark outline
  d: "#2F1A3D", // deep purple shadow / boots
  a: "#4A2A5C", // enemy purple base
  h: "#6E3F82", // top-left purple highlight
  r: "#A0283C", // Art Bible fast/charger crimson shoulder armor
  R: "#4A0E1C", // deep crimson armor shadow
  b: "#B49AC4", // pale bone-lavender curved bull horns
  m: "#8A6AA0", // muted hurt flash midtone
  e: "#C9A2FF", // glowing lavender fierce eyes & charge streaks
};

function drawShadow(p, cx, cy, rx, ry, a = 0.30) {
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
      if (ch === "h" && x > mid + 1 && y >= 5 && y <= 21) arr[x] = "a";
      else if (ch === "a" && x <= left + 1 && y >= 6 && y <= 19) arr[x] = "h";
    }
    return arr.join("");
  });
}

function compose(upper, dy, legs) {
  const out = Array(32).fill("................................");
  const padded = [legs[0], legs[0], legs[0], legs[0], ...legs];
  for (let y = 0; y < padded.length; y++) {
    const ty = 19 + y;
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

const S_LEGS_IDLE = [
  ".........kddddk..kddddk.........",
  ".........kddddk..kddddk.........",
  "........kdddddk..kdddddk........",
  "........kkkkkk....kkkkkk........",
];
const S_LEGS_W1 = [
  ".........kddddk..kddddk.........",
  ".........kddddk..kkkkkk.........",
  "........kdddddk.................",
  "........kkkkkk..................",
];
const S_LEGS_W3 = [
  ".........kddddk..kddddk.........",
  ".........kkkkkk..kddddk.........",
  ".................kdddddk........",
  ".................kkkkkk.........",
];

const SE_LEGS_IDLE = [
  ".........kddddk.kddddk..........",
  ".........kddddk.kddddk..........",
  "........kdddddk.kdddddk.........",
  "........kkkkkk...kkkkkk.........",
];
const SE_LEGS_W1 = [
  "........kddddk...kddddk.........",
  ".......kddddk.....kddddk........",
  ".......kdddddk....kdddddk.......",
  ".......kkkkkk......kkkkkk.......",
];
const SE_LEGS_W2 = [
  ".........kddddk.kddddk..........",
  ".........kddddk.kddddk..........",
  ".........kdddddk.kkkkk..........",
  ".........kkkkkk.................",
];
const SE_LEGS_W3 = [
  ".........kddddk..kddddk.........",
  "........kddddk....kddddk........",
  "........kdddddk...kdddddk.......",
  "........kkkkkk.....kkkkkk.......",
];
const SE_LEGS_W4 = [
  ".........kddddk.kddddk..........",
  ".........kddddk.kddddk..........",
  ".........kkkkk..kdddddk.........",
  "................kkkkkk..........",
];

// 1. SOUTH (정면 ↓) — wide curved horns + broad crimson shoulder pauldrons + hunched bull torso
const S_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  ".......kk..............kk.......",
  "......kbbk..kkkkkkkk..kbbk......",
  "......kbkkhhhaaaaaakkkbkk.......",
  ".......kkhhhaaaaaaaaakkk........",
  "........khhkddddddddkdk.........",
  ".......khhkdekddddkedkdk........",
  ".....kkkhhkkddddddddkkdkkk......",
  "....krrrkhhhaaaaaaaadkkrrRk.....",
  "...krrrrkhhhaaaaaaaadkkrrRRk....",
  "...krrRRkhaaaddddaaaadkRRRRk....",
  "...kRRRRkaaaaddddaaaaakRRRRk....",
  "....kkkkkaaaaaaaaaaaaakkkkk.....",
  ".......kdaaaaddddddaaaadk.......",
  ".......kdddddaaaaaaddddk........",
  "........kddddddddddddd..........",
  ".........kkkkkkkkkkkk...........",
];

const S_FRAMES = [
  compose(S_UPPER, 0, S_LEGS_IDLE),
  compose(S_UPPER, 1, S_LEGS_W1),
  compose(S_UPPER, -1, S_LEGS_IDLE),
  compose(S_UPPER, 1, S_LEGS_W3),
  compose(S_UPPER, -1, S_LEGS_IDLE),
];

// 2. SOUTH-EAST (남동 ↘) — massive horned bull silhouette leaning forward SE
const SE_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "........kk............kk........",
  ".......kbbk..kkkkkkk.kbbk.......",
  ".......kbkkhhhaaaaaakkbkk.......",
  "........kkhhhaaaaaaaakkk........",
  "........khhkddddddddkdk.........",
  ".......khhkddkdekdekkdk.........",
  ".....kkkhhkkddddddddkkdkkk......",
  "....krrrkhhhaaaaaaaadkkrRRk.....",
  "...krrrrkhhhaaaaaaaadkkrrRRk....",
  "...krrRRkhaaaddddaaaadkRRRRk....",
  "...kRRRRkaaaaddddaaaaakRRRRk....",
  "....kkkkkaaaaaaaaaaaaakkkkk.....",
  ".......kdaaaaddddddaaaadk.......",
  ".......kdddddaaaaaaddddk........",
  "........kddddddddddddd..........",
  ".........kkkkkkkkkkkk...........",
];

const SE_FRAMES = [
  compose(SE_UPPER, 0, SE_LEGS_IDLE),
  compose(SE_UPPER, 1, SE_LEGS_W1),
  compose(SE_UPPER, -1, SE_LEGS_W2),
  compose(SE_UPPER, 1, SE_LEGS_W3),
  compose(SE_UPPER, -1, SE_LEGS_W4),
];

// 3. EAST (측면 →) — heavy forward-leaning bull profile, horn jutting forward-right
const E_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kk.......kkk.........",
  "..........kbbkkkkkkkbkk.........",
  "..........kbkkhhhaaaak..........",
  "...........kkhhhaaaaaak.........",
  "..........khhkddddddddk.........",
  ".........khhkddddkdedk..........",
  "......kkkhhkkddddddddk..........",
  ".....krrrkhhhaaaaaaaadkk........",
  "....krrrrkhhhaaaaaaaadkRk.......",
  "....krrRRkhaaaddddaaaadRRk......",
  "....kRRRRkaaaaddddaaaaakRk......",
  ".....kkkkkaaaaaaaaaaaaakk.......",
  "........kdaaaaddddddaaadk.......",
  "........kdddddaaaaaadddk........",
  ".........kddddddddddddk.........",
  "..........kkkkkkkkkkkk..........",
];

const E_FRAMES = [
  compose(E_UPPER, 0, SE_LEGS_IDLE),
  compose(E_UPPER, 1, SE_LEGS_W1),
  compose(E_UPPER, -1, SE_LEGS_W2),
  compose(E_UPPER, 1, SE_LEGS_W3),
  compose(E_UPPER, -1, SE_LEGS_W4),
];

// 4. NORTH-EAST (북동 ↗) — back-right 3/4 view (horns + broad back + crimson pauldrons, NO eyes!)
const NE_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "........kk............kk........",
  ".......kbbk..kkkkkkk.kbbk.......",
  ".......kbkkhhhaaaaaakkbkk.......",
  "........kkhhhaaaaaaaakkk........",
  "........khhhaaaaaaaaadk.........",
  ".......khhhaaaaaaaaaaadk........",
  ".....kkkhhhaaaaaaaaaaadkkk......",
  "....krrrkhhhaaaaaaaadkkrRRk.....",
  "...krrrrkhhhaaaaaaaadkkrrRRk....",
  "...krrRRkhaaaddddaaaadkRRRRk....",
  "...kRRRRkaaaaddddaaaaakRRRRk....",
  "....kkkkkaaaaaaaaaaaaakkkkk.....",
  ".......kdaaaaddddddaaaadk.......",
  ".......kdddddaaaaaaddddk........",
  "........kddddddddddddd..........",
  ".........kkkkkkkkkkkk...........",
];

const NE_FRAMES = [
  compose(NE_UPPER, 0, SE_LEGS_IDLE),
  compose(NE_UPPER, 1, SE_LEGS_W1),
  compose(NE_UPPER, -1, SE_LEGS_W2),
  compose(NE_UPPER, 1, SE_LEGS_W3),
  compose(NE_UPPER, -1, SE_LEGS_W4),
];

// 5. NORTH (후면 ↑) — full broad horned back
const N_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  ".......kk..............kk.......",
  "......kbbk..kkkkkkkk..kbbk......",
  "......kbkkhhhaaaaaakkkbkk.......",
  ".......kkhhhaaaaaaaaakkk........",
  "........khhhaaaaaaaaadk.........",
  ".......khhhaaaaaaaaaaadk........",
  ".....kkkhhhaaaaaaaaaaadkkk......",
  "....krrrkhhhaaaaaaaadkkrrRk.....",
  "...krrrrkhhhaaaaaaaadkkrrRRk....",
  "...krrRRkhaaaddddaaaadkRRRRk....",
  "...kRRRRkaaaaddddaaaaakRRRRk....",
  "....kkkkkaaaaaaaaaaaaakkkkk.....",
  ".......kdaaaaddddddaaaadk.......",
  ".......kdddddaaaaaaddddk........",
  "........kddddddddddddd..........",
  ".........kkkkkkkkkkkk...........",
];

const N_FRAMES = [
  compose(N_UPPER, 0, S_LEGS_IDLE),
  compose(N_UPPER, 1, S_LEGS_W1),
  compose(N_UPPER, -1, S_LEGS_IDLE),
  compose(N_UPPER, 1, S_LEGS_W3),
  compose(N_UPPER, -1, S_LEGS_IDLE),
];

const NW_FRAMES = NE_FRAMES.map((f) => relightTopLeft(flipRows(f)));
const W_FRAMES = E_FRAMES.map((f) => relightTopLeft(flipRows(f)));
const SW_FRAMES = SE_FRAMES.map((f) => relightTopLeft(flipRows(f)));

// 6. WINDUP (3 frames: crouches low, pulls back, horns lowered, lavender eyes flare bright!)
const WIND1 = compose(SE_UPPER, 1, SE_LEGS_W1);
const WIND2 = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "......kk............kk..........",
  ".....kbbk..kkkkkkk.kbbk.........",
  ".....kbkkhhhaaaaaakkbkk.........",
  "......kkhhhaaaaaaaakkk..........",
  "......khhkddddddddkdk...........",
  ".....khhkddeekdeekdk............",
  "...kkkhhkkddddddddkkdkkk........",
  "..krrrkhhhaaaaaaaadkkrRRk.......",
  ".krrrrkhhhaaaaaaaadkkrrRRk......",
  ".krrRRkhaaaddddaaaadkRRRRk......",
  "..kkkkkaaaaaaaaaaaaakkkkk.......",
  ".....kdaaaaddddddaaaadk.........",
  "......kdddddaaaaaaddddk.........",
  ".......kddddk...kddddk..........",
  "......kddddk.....kddddk.........",
  "......kdddddk....kdddddk........",
  "......kkkkkk......kkkkkk........",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
];

const WIND3 = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  ".......kk............kk.........",
  "......kbbk..kkkkkkk.kbbk........",
  "......kbkkhhhaaaaaakkbkk........",
  ".......kkhhhaaaaaaaakkk.........",
  ".......khhkddddddddkdk..........",
  "......khhkdeeeekeeekdk..........",
  "....kkkhhkkddddddddkkdkkk.......",
  "...krrrkhhhaaaaaaaadkkrRRk......",
  "..krrrrkhhhaaaaaaaadkkrrRRk.....",
  "..krrRRkhaaaddddaaaadkRRRRk.....",
  "...kkkkkaaaaaaaaaaaaakkkkk......",
  "......kdaaaaddddddaaaadk........",
  ".......kdddddaaaaaaddddk........",
  ".......kddddk....kddddk.........",
  "......kddddk.....kddddk.........",
  "......kdddddk....kdddddk........",
  "......kkkkkk......kkkkkk........",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
];

// 7. CHARGE (4 frames: head-down full-speed bull rush loop with trailing lavender speed streaks!)
const CHG_UPPER_A = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  ".............kk.......kkk.......",
  ".....eee....kbbkkkkkkkbkk.......",
  "............kbkkhhhaaaak........",
  "...ee..kkkrrkkhhhaaaaaak........",
  "......krrrrkhhkddddddddk........",
  "....e.krrRRkhhkddkdekdek........",
  "......kRRRRkhhkkddddddddk.......",
  "..ee...kkkkkhaaaddddaaadk.......",
  "..........kdaaaaddddaaadk.......",
  "...........kdddddaaaadddk.......",
  "............kkkkkkkkkkkk........",
];

const CHG_UPPER_B = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  ".............kk.......kkk.......",
  "...ee.......kbbkkkkkkkbkk.......",
  "............kbkkhhhaaaak........",
  ".....e.kkkrrkkhhhaaaaaak........",
  "......krrrrkhhkddddddddk........",
  "..ee..krrRRkhhkddkdekdek........",
  "......kRRRRkhhkkddddddddk.......",
  "....e..kkkkkhaaaddddaaadk.......",
  "..........kdaaaaddddaaadk.......",
  "...........kdddddaaaadddk.......",
  "............kkkkkkkkkkkk........",
];

const CHG1 = compose(CHG_UPPER_A, 3, SE_LEGS_W1);
const CHG2 = compose(CHG_UPPER_B, 2, SE_LEGS_W2);
const CHG3 = compose(CHG_UPPER_A, 3, SE_LEGS_W3);
const CHG4 = compose(CHG_UPPER_B, 2, SE_LEGS_W4);

// 8. HURT (2 frames)
const HURT1 = compose([
  "................................",
  "................................",
  "................................",
  "................................",
  "......kk............kk..........",
  ".....keek..kkkkkkk.keek.........",
  ".....kekkeemmmmmmmkkekk.........",
  "......kkeemmmmmmmmmkkk..........",
  "......keekhhhhhhhhkhk...........",
  ".....keekhhkhekhekkhk...........",
  "...kkkeekkhhhhhhhhkkhkkk........",
  "..keeekeemmmmmmmmmhkkeeek.......",
  ".keeeekeemmmmmmmmmhkkeeeek......",
  ".keehhkemmmhhhhmmmmhkhhhhk......",
  ".khhhhkmmmmhhhhmmmmmhkhhhk......",
  "..kkkkkmmmmmmmmmmmmmmkkkk.......",
  ".....khmmmmhhhhhhmmmmhk.........",
  ".....khhhhhmmmmmmhhhhk..........",
  "......kkkkkkkkkkkkkkk...........",
], 0, SE_LEGS_W1);

const HURT2 = compose(SE_UPPER, 1, SE_LEGS_W1);

// 9. DEATH (4 frames: topples heavily onto sand with horns sticking up)
const DEATH1 = compose(SE_UPPER, 2, SE_LEGS_W1);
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
  ".......kk............kk.........",
  "......kbbk..kkkkkkk.kbbk........",
  "......kbkkhhhaaaaaakkbkk........",
  ".......kkhhhaaaaaaaakkk.........",
  ".....kkkhhkkddddddddkkdkkk......",
  "....krrrkhhhaaaaaaaadkkrRRk.....",
  "...krrRRkhaaaddddaaaadkRRRRk....",
  "....kkkkkaaaaaaaaaaaaakkkkk.....",
  ".......kdddddaaaaaaddddk........",
  "........kddddk...kddddk.........",
  "........kkkkk.....kkkkk.........",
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
  "...................kk...........",
  "..................kbbk..........",
  ".....kkkkkkkkk....kbkk..........",
  "...kkrrkhhhaaaakkkhhak..........",
  "..krrRRkhhhaaaaaaaadddk.........",
  ".kRRRRkaaaaddddaaaaadddk........",
  "..kdddddaaaaaaaaaaaadddk........",
  "...kkddddddddddddddddkk.........",
  ".....kkkkkkkkkkkkkkkk...........",
  "................................",
  "................................",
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
  "...................kk...........",
  "..................kbbk..........",
  ".....kkkkkkkkkk...kbkk..........",
  "...kkrrkhhhaaaakkkhdk...........",
  "..kRRRRkaaaaddddaaaadk..........",
  "...kkddddddddddddddddk..........",
  ".....kkkkkkkkkkkkkkkk...........",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
];

const ALL_FRAMES = [
  ...S_FRAMES, ...SE_FRAMES, ...E_FRAMES, ...NE_FRAMES,
  ...N_FRAMES, ...NW_FRAMES, ...W_FRAMES, ...SW_FRAMES,
  WIND1, WIND2, WIND3,
  CHG1, CHG2, CHG3, CHG4,
  HURT1, HURT2,
  DEATH1, DEATH2, DEATH3, DEATH4,
];

export const FRAME_TAGS = [
  ...DIRS.flatMap((d, i) => [
    { name: `idle_${d}`, from: i * 5, to: i * 5, direction: "forward" },
    { name: `walk_${d}`, from: i * 5 + 1, to: i * 5 + 4, direction: "forward" },
  ]),
  { name: "windup", from: 40, to: 42, direction: "forward" },
  { name: "charge", from: 43, to: 46, direction: "forward" },
  { name: "hurt", from: 47, to: 48, direction: "forward" },
  { name: "death", from: 49, to: 52, direction: "forward" },
];

export function draw(p, t) {
  const fi = Math.round(t * meta.fps) % ALL_FRAMES.length;
  if (fi >= 51) drawShadow(p, 0, -1.5, 10.5, 2.4, 0.25);
  else drawShadow(p, -1, -1.5, 7.8, 2.4, 0.30);
  p.sprite(ALL_FRAMES[fi], PAL, -16, -28);
  // Subtle eye flare on windup peak
  if (fi === 42) p.glow(1, -16, 3.0, 0xffffa2c9, 0.45);
}
