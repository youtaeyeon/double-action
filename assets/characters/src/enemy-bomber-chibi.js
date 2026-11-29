// Enemy Bomber — Chibi B Style (폭탄병, 8-Dir Full Sheet)
// 32x32, pivot [16, 28], 8 fps, 50 frames.
// Silhouette: Squat round demolition helmet with big glowing lavender goggles + bulky dynamite backpack + crimson dynamite stick held up with sparking fuse!
// Tags: 8 dirs x (idle + 4 walk) [0..39], throw (40..43), hurt (44..45), death (46..49).

export const DIRS = ["s", "se", "e", "ne", "n", "nw", "w", "sw"];

export const meta = {
  name: "Enemy Bomber — Chibi (8-Dir)",
  desc: "Squat chibi demolition outlaw with goggle dome helmet, bulky pack & lit crimson dynamite: 8 dirs (idle+4 walk), throw (4f), hurt (2f), death (4f).",
  tags: ["character", "enemy", "bomber", "chibi", "8dir"],
  size: [32, 32],
  origin: [16, 28],
  duration: 50 / 8,
  loop: true,
  fps: 8,
  bg: "ground",
  options: {
    enemyPalette: ["#1E1224", "#2F1A3D", "#4A2A5C", "#6E3F82", "#A0283C", "#C9A2FF"],
  },
};

const PAL = {
  k: "#1E1224", // uniform 1px dark outline
  d: "#2F1A3D", // deep purple shadow / boots / pack shadow
  a: "#4A2A5C", // enemy purple base
  h: "#6E3F82", // top-left purple highlight
  r: "#A0283C", // crimson dynamite sticks (Art Bible fast/danger crimson)
  R: "#4A0E1C", // dark crimson dynamite shadow
  e: "#C9A2FF", // glowing lavender goggles & lit fuse spark
  m: "#8A6AA0", // metal goggle rim / pack buckle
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
  "...........kdddk.kdddk..........",
  "...........kdddk.kdddk..........",
  "..........kddddk.kddddk.........",
  "..........kkkkk...kkkkk.........",
];
const S_LEGS_W1 = [
  "...........kdddk.kdddk..........",
  "...........kdddk.kkkkk..........",
  "..........kddddk................",
  "..........kkkkk.................",
];
const S_LEGS_W3 = [
  "...........kdddk.kdddk..........",
  "...........kkkkk.kdddk..........",
  ".................kddddk.........",
  ".................kkkkk..........",
];

const SE_LEGS_IDLE = [
  "..........kdddk.kdddk...........",
  "..........kdddk.kdddk...........",
  "..........kddddkkddddk..........",
  "..........kkkkk..kkkkk..........",
];
const SE_LEGS_W1 = [
  ".........kdddk...kdddk..........",
  "........kdddk.....kdddk.........",
  "........kddddk....kddddk........",
  "........kkkkk......kkkkk........",
];
const SE_LEGS_W2 = [
  "..........kdddk.kdddk...........",
  "..........kdddk.kdddk...........",
  "..........kddddk.kkkk...........",
  "..........kkkkk.................",
];
const SE_LEGS_W3 = [
  "..........kdddk..kdddk..........",
  ".........kdddk....kdddk.........",
  ".........kddddk...kddddk........",
  ".........kkkkk.....kkkkk........",
];
const SE_LEGS_W4 = [
  "..........kdddk.kdddk...........",
  "..........kdddk.kdddk...........",
  "..........kkkk..kddddk..........",
  "................kkkkk...........",
];

// 1. SOUTH (정면 ↓) — round dome helmet + big twin lavender goggles + dynamite held right
const S_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkkkkkkk............",
  ".........kkhhhhaaaaakk..........",
  "........khhhaaaaaaaaadk.........",
  "........kmmkmmmmmmkmmmk.........",
  "........kmkeekmmkeekmmk...e.....",
  "........kmkeekmmkeekmmk..k......",
  "........kmmkmmmmmmkmmmk.krk.....",
  "........kkddddddddddkk..krRk....",
  ".......khhhaaarraaaadkk.krRk....",
  "......khhhaaaarraaaaaadkkrk.....",
  "......khhaaaammmmaaaaaadkk......",
  "......khaaaaaaaaaaaaaaadk.......",
  ".......kdaaaaddddddaaaadk.......",
  ".......kdddddaaaaaaddddk........",
  "........kkkkkkkkkkkkkkk.........",
];

const S_FRAMES = [
  compose(S_UPPER, 0, S_LEGS_IDLE),
  compose(S_UPPER, 1, S_LEGS_W1),
  compose(S_UPPER, -1, S_LEGS_IDLE),
  compose(S_UPPER, 1, S_LEGS_W3),
  compose(S_UPPER, -1, S_LEGS_IDLE),
];

// 2. SOUTH-EAST (남동 ↘) — bulky backpack on left + goggles + raised lit dynamite on right!
const SE_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkkkkkk.............",
  ".........kkhhhaaaaakk...........",
  "........khhhaaaaaaaadk..........",
  ".......kkmmkmmmmmkmmmk....e.....",
  "......krrkmkeekmkeekmk...k......",
  ".....krrRkmmkmmmkmmmk...krk.....",
  ".....kddRkkddddddddkk...krRk....",
  "....khhddhhhaaaaraaadkk.krRk....",
  "....khhddhhaaaaarraaaadkkrk.....",
  "....kddddhaaaammmmaaaadkk.......",
  ".....kddkhaaaaaaaaaaaadk........",
  "......kk.kdaaaaddddaaadk........",
  ".........kdddddaaaaddddk........",
  "..........kkkkkkkkkkkkk.........",
];

const SE_FRAMES = [
  compose(SE_UPPER, 0, SE_LEGS_IDLE),
  compose(SE_UPPER, 1, SE_LEGS_W1),
  compose(SE_UPPER, -1, SE_LEGS_W2),
  compose(SE_UPPER, 1, SE_LEGS_W3),
  compose(SE_UPPER, -1, SE_LEGS_W4),
];

// 3. EAST (측면 →) — huge dynamite pack on back, goggle lens facing right, lit dynamite in front
const E_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkkkkk..............",
  ".........kkhhhaaakk.............",
  "........khhhaaaaaadk............",
  "......kkmmkmmmmmkmmk.....e......",
  ".....krrkmkmmkeekmmk....k.......",
  "....krrRkmmkmkeekmmk...krk......",
  "....kddRkkddddddddk....krRk.....",
  "...khhddhhhaaaaraadkk..krRk.....",
  "...khhddhhaaaarraaaadk.krk......",
  "...kddddhaaaammmmaaaadkkk.......",
  "....kddkhaaaaaaaaaaaadk.........",
  ".....kk..kdaaaaddddaadk.........",
  ".........kdddddaaaadddk.........",
  "..........kkkkkkkkkkkk..........",
];

const E_FRAMES = [
  compose(E_UPPER, 0, SE_LEGS_IDLE),
  compose(E_UPPER, 1, SE_LEGS_W1),
  compose(E_UPPER, -1, SE_LEGS_W2),
  compose(E_UPPER, 1, SE_LEGS_W3),
  compose(E_UPPER, -1, SE_LEGS_W4),
];

// 4. NORTH-EAST (북동 ↗) — back-right 3/4 view (dome helmet back + big dynamite bundle pack, NO goggles!)
const NE_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkkkkkk.............",
  ".........kkhhhaaaaakk...........",
  "........khhhaaaaaaaadk..........",
  ".......khhhaaaaaaaaadk....e.....",
  "......krrkhhhaaaaaaadk...k......",
  ".....krrRkhhhaaaaaaadk..krk.....",
  "....krrrRkmmkmmmmmkmkk..krRk....",
  "....kdddRkhhaaaaaaaaadk.krRk....",
  "....khhddhhaaaaaaaaaadkkkrk.....",
  "....kddddhaaaaaaaaaaadkkk.......",
  ".....kddkhaaaaaaaaaaaadk........",
  "......kk.kdaaaaddddaaadk........",
  ".........kdddddaaaaddddk........",
  "..........kkkkkkkkkkkkk.........",
];

const NE_FRAMES = [
  compose(NE_UPPER, 0, SE_LEGS_IDLE),
  compose(NE_UPPER, 1, SE_LEGS_W1),
  compose(NE_UPPER, -1, SE_LEGS_W2),
  compose(NE_UPPER, 1, SE_LEGS_W3),
  compose(NE_UPPER, -1, SE_LEGS_W4),
];

// 5. NORTH (후면 ↑) — full back view (dome helmet + giant crimson dynamite backpack across back!)
const N_UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkkkkkkk............",
  ".........kkhhhhaaaaakk..........",
  "........khhhaaaaaaaaadk.........",
  "........khhhaaaaaaaaadk.........",
  "........kmmmmmmmmmmmmmk.........",
  ".......kkhhhaaaaaaaaadkk........",
  "......khhkrrkrrkrrkrrkddk.......",
  "......khhkrRkrRkrRkrRkddk.......",
  "......khakmmmmmmmmmmmkadk.......",
  "......khakdddddddddddkadk.......",
  "......khakhhhaaaaaaadkadk.......",
  ".......kdkdddddddddddkdk........",
  "........kkdddddddddddkk.........",
  "..........kkkkkkkkkkk...........",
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

// 6. THROW (4 frames: raise dynamite high -> heave forward -> follow-through empty hand -> recover)
const THROW1 = compose([
  "................................",
  "................................",
  "...................e............",
  "..................k.............",
  ".................krk............",
  "................krRk............",
  "..........kkkkkkkrRk............",
  "........kkhhhaaaakrk............",
  ".......khhhaaaaaaaadk...........",
  "......kkmmkmmmmmkmmmk...........",
  ".....krrkmkeekmkeekmk...........",
  "....krrRkmmkmmmkmmmk............",
  "....kddRkkddddddddkk............",
  "...khhddhhhaaaaraaadkk..........",
  "...khhddhhaaaaarraaaadk.........",
  "...kddddhaaaammmmaaaadk.........",
  "....kddkhaaaaaaaaaaaadk.........",
  ".....kk.kdaaaaddddaaadk.........",
  "........kdddddaaaaddddk.........",
  ".........kkkkkkkkkkkkk..........",
], 0, SE_LEGS_IDLE);

const THROW2 = compose([
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "............kkkkkkkk............",
  "..........kkhhhaaaaakk..........",
  ".........khhhaaaaaaaadk.........",
  "........kkmmkmmmmmkmmmk.........",
  ".......krrkmkeekmkeekmk.........",
  "......krrRkmmkmmmkmmmk..........",
  "......kddRkkddddddddkk....e.....",
  ".....khhddhhhaaaaraaadk..k......",
  ".....khhddhhaaaaarraaaadkrk.....",
  ".....kddddhaaaammmmaaaadkrRk....",
  "......kddkhaaaaaaaaaaaadkrk.....",
  ".......kk.kdaaaaddddaaadkk......",
  "..........kdddddaaaaddddk.......",
  "...........kkkkkkkkkkkkk........",
], 1, SE_LEGS_W1);

const THROW3 = compose([
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "............kkkkkkkk............",
  "..........kkhhhaaaaakk..........",
  ".........khhhaaaaaaaadk.........",
  "........kkmmkmmmmmkmmmk.........",
  ".......krrkmkeekmkeekmk.........",
  "......krrRkmmkmmmkmmmk..........",
  "......kddRkkddddddddkk..........",
  ".....khhddhhhaaaaraaadk.........",
  ".....khhddhhaaaaarraaaadkk......",
  ".....kddddhaaaammmmaaaadddk.....",
  "......kddkhaaaaaaaaaaaadkk......",
  ".......kk.kdaaaaddddaaadk.......",
  "..........kdddddaaaaddddk.......",
  "...........kkkkkkkkkkkkk........",
], 1, SE_LEGS_W1);

const THROW4 = SE_FRAMES[0];

// 7. HURT (2 frames)
const HURT1 = compose([
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  ".........kkkkkkkk...............",
  ".......kkeeemmmmkk..............",
  "......keemmmmmmmmhk.............",
  ".....kkeekeeeeekeeek............",
  "....keekekeekekeekek............",
  "...keeekeekeeekeeek.............",
  "...khhhkeeeeeeeehkk.............",
  "..keeehheeemmmmeeehkk...........",
  "..keeehheemmmmeeeeehkk..........",
  "..khhhheemmmmeeeeeehk...........",
  "...khhkeeeeeeeeeeeehk...........",
  "....kk.khmmmmhhhhmmmhk..........",
  ".......khhhhhmmmmhhhhk..........",
  "........kkkkkkkkkkkkk...........",
], 0, SE_LEGS_W1);

const HURT2 = compose(SE_UPPER, 1, SE_LEGS_W1);

// 8. DEATH (4 frames)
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
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "..........kkkkkkkk..............",
  "........kkhhhaaaaakk............",
  ".......khhhaaaaaaaadk...........",
  "......kkmmkmmmmmkmmmk...........",
  ".....krrkmkmmkmmkmmmk...........",
  "....khhddhhaaaarraaaadk.........",
  "....kddddhaaaammmmaaaadk........",
  ".....kddkhaaaaaaaaaaaadk........",
  "......kk.kdddddaaaaddddk........",
  ".........kdddkk..kkdddk.........",
  ".........kkkkk....kkkkk.........",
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
  "................kkkkkk..........",
  ".....kkkkkkk..kkhhhaakk.........",
  "...kkrrkrrkkkkhhhaaaaadk........",
  "..khhddrrkddkmkmmmmmkmmk........",
  ".kddddhaaaammmmaaaaaaaadk.......",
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
  ".................kkkkk..........",
  ".....kkkkkkkk...khhhaak.........",
  "...kkrrkrrdddkkkmmkmmmk.........",
  "..kddddhaaaammmmaaaaddk.........",
  "...kkddddddddddddddddk..........",
  ".....kkkkkkkkkkkkkkkk...........",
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
  THROW1, THROW2, THROW3, THROW4,
  HURT1, HURT2,
  DEATH1, DEATH2, DEATH3, DEATH4,
];

export const FRAME_TAGS = [
  ...DIRS.flatMap((d, i) => [
    { name: `idle_${d}`, from: i * 5, to: i * 5, direction: "forward" },
    { name: `walk_${d}`, from: i * 5 + 1, to: i * 5 + 4, direction: "forward" },
  ]),
  { name: "throw", from: 40, to: 43, direction: "forward" },
  { name: "hurt", from: 44, to: 45, direction: "forward" },
  { name: "death", from: 46, to: 49, direction: "forward" },
];

export function draw(p, t) {
  const fi = Math.round(t * meta.fps) % ALL_FRAMES.length;
  if (fi >= 48) drawShadow(p, 0, -1.5, 9.5, 2.3, 0.25);
  else drawShadow(p, -1, -1.5, 6.8, 2.2, 0.28);
  p.sprite(ALL_FRAMES[fi], PAL, -16, -28);
  // Subtle fuse spark glow when holding lit dynamite
  if (fi < 42 && fi !== 20 && fi !== 21 && fi !== 22 && fi !== 23 && fi !== 24) {
    const sx = fi >= 25 && fi <= 39 ? -9 : 9;
    const sy = fi === 40 ? -25 : fi === 41 ? -15 : -18;
    p.glow(sx, sy, 2.2, 0xffffa2c9, 0.35);
  }
}
