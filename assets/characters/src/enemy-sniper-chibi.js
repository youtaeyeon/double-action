// Enemy Sniper — Chibi B Style (원거리 저격수, 8-Dir Full Sheet)
// 32x32, pivot [16, 28], 8 fps, 51 frames.
// Silhouette: Tall slim stovepipe/preacher hat + narrow long purple duster + long horizontal sniper rifle + lavender scope glint.
// Tags: 8 dirs x (idle + 4 walk) [0..39], aim (40..41), shoot (42..44), hurt (45..46), death (47..50).

export const DIRS = ["s", "se", "e", "ne", "n", "nw", "w", "sw"];

export const meta = {
  name: "Enemy Sniper — Chibi (8-Dir)",
  desc: "Tall slim chibi sniper in stovepipe hat & long purple coat with long rifle: 8 dirs (idle+4 walk), aim (2f), shoot (3f), hurt (2f), death (4f).",
  tags: ["character", "enemy", "sniper", "chibi", "8dir"],
  size: [32, 32],
  origin: [16, 28],
  duration: 51 / 8,
  loop: true,
  fps: 8,
  bg: "ground",
  options: {
    enemyPalette: ["#1E1224", "#2F1A3D", "#4A2A5C", "#6E3F82", "#8A6AA0", "#C9A2FF"],
  },
};

const PAL = {
  k: "#1E1224", // uniform 1px dark outline
  d: "#2F1A3D", // deep purple shadow / rifle stock / boots
  a: "#4A2A5C", // enemy purple base
  h: "#6E3F82", // top-left purple highlight
  m: "#8A6AA0", // scarf / metallic rifle highlight
  e: "#C9A2FF", // glowing lavender scope / eye / muzzle glint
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
      if (ch === "h" && x > mid + 1 && y >= 3 && y <= 21) arr[x] = "a";
      else if (ch === "a" && x <= left + 1 && y >= 4 && y <= 19) arr[x] = "h";
    }
    return arr.join("");
  });
}

function compose(upper, dy, legs) {
  const out = Array(32).fill("................................");
  const padded = [legs[0], legs[0], ...legs];
  for (let y = 0; y < padded.length; y++) {
    const ty = 21 + y;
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

// Slim tall sniper legs
const S_LEGS_IDLE = [
  "............kddkkddk............",
  "............kddkkddk............",
  "............kddk.kddk...........",
  "............kkkk.kkkk...........",
];
const S_LEGS_W1 = [
  "............kddkkddk............",
  "............kddk.kkk............",
  "............kddk................",
  "............kkkk................",
];
const S_LEGS_W3 = [
  "............kddkkddk............",
  "............kkk..kddk...........",
  ".................kddk...........",
  ".................kkkk...........",
];

const SE_LEGS_IDLE = [
  "...........kddk.kddk............",
  "...........kddk.kddk............",
  "...........kddk.kddk............",
  "...........kkkk.kkkk............",
];
const SE_LEGS_W1 = [
  "..........kddk...kddk...........",
  ".........kddk.....kddk..........",
  ".........kddk.....kddk..........",
  ".........kkkk.....kkkk..........",
];
const SE_LEGS_W2 = [
  "...........kddk.kddk............",
  "...........kddk.kddk............",
  "...........kddk.kkkk............",
  "...........kkkk.................",
];
const SE_LEGS_W3 = [
  "...........kddk..kddk...........",
  "..........kddk....kddk..........",
  "..........kddk....kddk..........",
  "..........kkkk....kkkk..........",
];
const SE_LEGS_W4 = [
  "...........kddk.kddk............",
  "...........kddk.kddk............",
  "...........kkkk.kddk............",
  "................kkkk............",
];

// 1. SOUTH (정면 ↓) — tall stovepipe hat, glowing monocle/eye, slim long coat, rifle angled down-right
const S_UPPER = [
  "................................",
  "................................",
  "................................",
  "............kkkkkkk.............",
  "...........khhhaaaak............",
  "...........khhaaaaak............",
  "...........kddddddddk...........",
  "........kkkhhhaaaaaddkkk........",
  ".......kddddkkkkkkkkddddk.......",
  "..........kddkdddkddk...........",
  "..........kddkdeekddk...........",
  "..........kddkmmmmddk...........",
  "..........kkhhaaaaddkk..........",
  ".........khhhaammmmaadk.........",
  ".........khhaaaammaaadk.........",
  ".........khaaakkkkkkkdk.........",
  ".........khaakddmmdkkdk.........",
  ".........khaaakkkkmkddk.........",
  ".........kdaaaaddkkmdk..........",
  ".........kdaaaaddk.kmek.........",
  "..........kdaaddk...kk..........",
  "..........kdddddk...............",
  "...........kkkkk................",
];

const S_FRAMES = [
  compose(S_UPPER, 0, S_LEGS_IDLE),
  compose(S_UPPER, 1, S_LEGS_W1),
  compose(S_UPPER, -1, S_LEGS_IDLE),
  compose(S_UPPER, 1, S_LEGS_W3),
  compose(S_UPPER, -1, S_LEGS_IDLE),
];

// 2. SOUTH-EAST (남동 ↘) — tall stovepipe hat, glowing scope eye, long horizontal rifle sticking SE!
const SE_UPPER = [
  "................................",
  "................................",
  "................................",
  "...........kkkkkkk..............",
  "..........khhhaaaak.............",
  "..........khhaaaaak.............",
  "..........kddddddddk............",
  ".......kkkhhhaaaaaddkkk.........",
  "......kddddkkkkkkkkddddk........",
  ".........kddkddddkdk............",
  ".........kddkddeekdk............",
  ".........kddkmmmmkdk............",
  ".........kkhhaaaaddkk...........",
  "........khhhaammmmaadk..........",
  "........khhaaaammaaadk..........",
  "........khaaaakkkkkkkkkkkk......",
  "........khaakddmmmmmmmmmmek.....",
  "........khaaakkkkkkkkkkkkk......",
  "........kdaaaaddaaaaadk.........",
  "........kdaaaaddaaaaadk.........",
  ".........kdaaddaaaaddk..........",
  ".........kdddddaaddddk..........",
  "..........kkkkkkkkkkk...........",
];

const SE_FRAMES = [
  compose(SE_UPPER, 0, SE_LEGS_IDLE),
  compose(SE_UPPER, 1, SE_LEGS_W1),
  compose(SE_UPPER, -1, SE_LEGS_W2),
  compose(SE_UPPER, 1, SE_LEGS_W3),
  compose(SE_UPPER, -1, SE_LEGS_W4),
];

// 3. EAST (측면 →) — crisp side profile, long rifle pointing straight right
const E_UPPER = [
  "................................",
  "................................",
  "................................",
  "...........kkkkkk...............",
  "..........khhhaaak..............",
  "..........khhaaaak..............",
  "..........kdddddddk.............",
  ".......kkkhhhaaaaddkkk..........",
  "......kddddkkkkkkkddddk.........",
  ".........kddkdddkk..............",
  ".........kddkdddek..............",
  ".........kddkmmmmk..............",
  ".........kkhhaaaddk.............",
  "........khhhaammmaak............",
  "........khhaaaammaak............",
  "........khaaaakkkkkkkkkkkkk.....",
  "........khaakddmmmmmmmmmmmek....",
  "........khaaakkkkkkkkkkkkkk.....",
  "........kdaaaaddaaadk...........",
  "........kdaaaaddaaadk...........",
  ".........kdaaddaaadk............",
  ".........kdddddddddk............",
  "..........kkkkkkkkk.............",
];

const E_FRAMES = [
  compose(E_UPPER, 0, SE_LEGS_IDLE),
  compose(E_UPPER, 1, SE_LEGS_W1),
  compose(E_UPPER, -1, SE_LEGS_W2),
  compose(E_UPPER, 1, SE_LEGS_W3),
  compose(E_UPPER, -1, SE_LEGS_W4),
];

// 4. NORTH-EAST (북동 ↗) — back-right 3/4 view (tall hat back + rifle barrel sticking right, NO eyes!)
const NE_UPPER = [
  "................................",
  "................................",
  "................................",
  "...........kkkkkkk..............",
  "..........khhhaaaak.............",
  "..........khhaaaaak.............",
  "..........kddddddddk............",
  ".......kkkhhhaaaaaddkkk.........",
  "......khhhhaaaaaaaaddddk........",
  ".......kkkkhhhaaaaddkkk.........",
  ".........kkhhaaaaaadkk..........",
  ".........khhhammmmaadk..........",
  "........khhhaaaaaaaaadk.........",
  "........khhaaaaaaaaaadk.........",
  "........khaaaaaaaaaaadkkkkkk....",
  "........khaaaaaaaaaaadmmmmmek...",
  "........khaaaaaaaaaaadkkkkkk....",
  "........kdaaaaddaaaaadk.........",
  "........kdaaaaddaaaaadk.........",
  ".........kdaaddaaaaddk..........",
  ".........kdddddaaddddk..........",
  "..........kkkkkkkkkkk...........",
];

const NE_FRAMES = [
  compose(NE_UPPER, 0, SE_LEGS_IDLE),
  compose(NE_UPPER, 1, SE_LEGS_W1),
  compose(NE_UPPER, -1, SE_LEGS_W2),
  compose(NE_UPPER, 1, SE_LEGS_W3),
  compose(NE_UPPER, -1, SE_LEGS_W4),
];

// 5. NORTH (후면 ↑) — full back view (tall hat back + rear long coat + rifle tip peeking right)
const N_UPPER = [
  "................................",
  "................................",
  "................................",
  "............kkkkkkk.............",
  "...........khhhaaaak............",
  "...........khhaaaaak............",
  "...........kddddddddk...........",
  "........kkkhhhaaaaaddkkk........",
  ".......khhhhaaaaaaaaddddk.......",
  "........kkkkhhhaaaaddkkk........",
  "..........kkhhaaaaaadkk.........",
  "..........khhhammmmaadk.........",
  ".........khhhaaaaaaaaadk........",
  ".........khhaaaaaaaaaadk........",
  ".........khaaaaaaaaaaadkkk......",
  ".........khaaaaaaaaaaadmmek.....",
  ".........khaaaaaaaaaaadkkk......",
  ".........kdaaaaddaaaaadk........",
  ".........kdaaaaddaaaaadk........",
  "..........kdaaddaaaaddk.........",
  "..........kdddddaaddddk.........",
  "...........kkkkkkkkkkk..........",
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

// 6. AIM (2 frames: steady braced stance, glowing lavender scope/sight pulses!)
const AIM1 = compose([
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkkkkk..............",
  "..........khhhaaaak.............",
  "..........khhaaaaak.............",
  "..........kddddddddk............",
  ".......kkkhhhaaaaaddkkk.........",
  "......kddddkkkkkkkkddddk........",
  ".........kddkddddkdk............",
  ".........kddkddeekdk............",
  ".........kddkmmmmkdk............",
  ".........kkhhaaaaddkk...........",
  "........khhhaammmmaadk..........",
  "........khhaakkkkkkkkkkkkkk.....",
  "........khaakddmmmmmmmmmmmeek...",
  "........khaaakkkkkkkkkkkkkk.....",
  "........kdaaaaddaaaaadk.........",
  ".........kdaaddaaaaddk..........",
  ".........kdddddaaddddk..........",
  "..........kkkkkkkkkkk...........",
], 1, SE_LEGS_W1);

const AIM2 = compose([
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkkkkk..............",
  "..........khhhaaaak.............",
  "..........khhaaaaak.............",
  "..........kddddddddk............",
  ".......kkkhhhaaaaaddkkk.........",
  "......kddddkkkkkkkkddddk........",
  ".........kddkddddkdk............",
  ".........kddkdeeeekdk...........",
  ".........kddkmmmmkdk............",
  ".........kkhhaaaaddkk...........",
  "........khhhaammmmaadk..........",
  "........khhaakkkkkkkkkkkkkk..e..",
  "........khaakddmmmmmmmmmmmeeee..",
  "........khaaakkkkkkkkkkkkkk..e..",
  "........kdaaaaddaaaaadk.........",
  ".........kdaaddaaaaddk..........",
  ".........kdddddaaddddk..........",
  "..........kkkkkkkkkkk...........",
], 1, SE_LEGS_W1);

// 7. SHOOT (3 frames: inverted-value dark+lavender muzzle burst + kickback -> recoil -> recover)
const SHOOT1 = compose([
  "................................",
  "................................",
  "................................",
  ".........kkkkkkk................",
  "........khhhaaaak...............",
  "........khhaaaaak...............",
  "........kddddddddk..............",
  ".....kkkhhhaaaaaddkkk...........",
  "....kddddkkkkkkkkddddk..........",
  ".......kddkddddkdk..............",
  ".......kddkddeekdk..............",
  ".......kddkmmmmkdk..............",
  ".......kkhhaaaaddkk.............",
  "......khhhaammmmaadk......e.....",
  "......khhaakkkkkkkkkkkk..ede....",
  "......khaakddmmmmmmmmmmkeddde...",
  "......khaaakkkkkkkkkkkk..ede....",
  "......kdaaaaddaaaaadk.....e.....",
  ".......kdaaddaaaaddk............",
  ".......kdddddaaddddk............",
  "........kkkkkkkkkkk.............",
], 0, SE_LEGS_W1);

const SHOOT2 = compose([
  "................................",
  "................................",
  "................................",
  "..........kkkkkkk...............",
  ".........khhhaaaak..............",
  ".........khhaaaaak..............",
  ".........kddddddddk.............",
  "......kkkhhhaaaaaddkkk..........",
  ".....kddddkkkkkkkkddddk.........",
  "........kddkddddkdk.............",
  "........kddkddeekdk.............",
  "........kddkmmmmkdk.............",
  "........kkhhaaaaddkk............",
  ".......khhhaammmmaadk...........",
  ".......khhaakkkkkkkkkkkk........",
  ".......khaakddmmmmmmmmmmke......",
  ".......khaaakkkkkkkkkkkk........",
  ".......kdaaaaddaaaaadk..........",
  "........kdaaddaaaaddk...........",
  "........kdddddaaddddk...........",
  ".........kkkkkkkkkkk............",
], 0, SE_LEGS_IDLE);

const SHOOT3 = SE_FRAMES[0];

// 8. HURT (2 frames)
const HURT1 = compose([
  "................................",
  "................................",
  "................................",
  ".........kkkkkkk................",
  "........keeeemmmk...............",
  "........keemmmmmk...............",
  "........khhhhhhhhk..............",
  ".....kkkeeeemmmmmhhkkk..........",
  "....khhhhkkkkkkkkhhhhk..........",
  ".......khhkhhhhkhk..............",
  ".......khhkhheekhk..............",
  ".......khhkeeeekhk..............",
  ".......kkeeemmmmhhkk............",
  "......keeemmeeeemmmhk...........",
  "......keemmmmeemmmmhk...........",
  "......keeeemkkkkkkkkkk..........",
  "......keemkhheeeeeeeek..........",
  "......keemmkkkkkkkkkkk..........",
  "......khmmmhhmmmmmhk............",
  ".......khhmhhmmmhhk.............",
  ".......khhhhhhehhhk.............",
  "........kkkkkkkkkk..............",
], 0, SE_LEGS_W1);

const HURT2 = compose(SE_UPPER, 1, SE_LEGS_W1);

// 9. DEATH (4 frames: stagger -> kneel -> slim coat + tall hat fallen on sand -> settled)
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
  "..........kkkkkkk...............",
  ".........khhhaaaak..............",
  ".........khhaaaaak..............",
  ".........kddddddddk.............",
  "......kkkhhhaaaaaddkkk..........",
  ".....kddddkkkkkkkkddddk.........",
  "........kkhhaaaaddkk............",
  ".......khhhaammmmaadk...........",
  ".......khhaaaammaaadk...........",
  ".......kdaaaaddaaaaadk..........",
  "........kdaaddaaaaddk...........",
  "........kdddddaaddddk...........",
  ".........kdddk..kdddk...........",
  ".........kkkk....kkkk...........",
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
  "................................",
  "................................",
  "...................kkkkk........",
  "..................khhhaak.......",
  ".....kkkkkkkk....khhhaaak.......",
  "...kkhhhaaaaakkkkddddddddk......",
  "..khhhaammmmaaaakdddddddddk.....",
  ".kdaaaaddaaaaaaak.kkkkkkkk......",
  "..kkddddddddddddk...............",
  "....kkkkkkkkkkkk................",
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
  "...................kkkkk........",
  "..................khhhaak.......",
  ".....kkkkkkkk....kdddddddk......",
  "...kkhhhaaaaakkkkddddddddk......",
  "..kdaaaaddaaaaadk.kkkkkkk.......",
  "...kkddddddddddk................",
  ".....kkkkkkkkkk.................",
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
  AIM1, AIM2,
  SHOOT1, SHOOT2, SHOOT3,
  HURT1, HURT2,
  DEATH1, DEATH2, DEATH3, DEATH4,
];

export const FRAME_TAGS = [
  ...DIRS.flatMap((d, i) => [
    { name: `idle_${d}`, from: i * 5, to: i * 5, direction: "forward" },
    { name: `walk_${d}`, from: i * 5 + 1, to: i * 5 + 4, direction: "forward" },
  ]),
  { name: "aim", from: 40, to: 41, direction: "forward" },
  { name: "shoot", from: 42, to: 44, direction: "forward" },
  { name: "hurt", from: 45, to: 46, direction: "forward" },
  { name: "death", from: 47, to: 50, direction: "forward" },
];

export function draw(p, t) {
  const fi = Math.round(t * meta.fps) % ALL_FRAMES.length;
  if (fi >= 49) drawShadow(p, 0, -1.5, 9.5, 2.2, 0.25);
  else drawShadow(p, -1, -1.5, 5.5, 2.0, 0.28);
  p.sprite(ALL_FRAMES[fi], PAL, -16, -28);
  // Subtle lavender sight glint on aim & shoot frames
  if (fi === 40 || fi === 41) p.glow(12, -12, 2.4, 0xffffa2c9, fi === 41 ? 0.50 : 0.30);
  if (fi === 42) p.glow(12, -13, 4.2, 0xffffa2c9, 0.65);
}
