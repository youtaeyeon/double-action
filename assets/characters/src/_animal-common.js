// Shared helper for T-20261129-30 final 4 animal body sheets (70 frames, 8 dirs x [2f idle + 6f walk] + 2f hurt + 4f death).
// Files starting with "_" are helpers, ignored by pixelfx effect scanners.

export const DIRS = ["s", "se", "e", "ne", "n", "nw", "w", "sw"];

export const EMPTY = Array(32).fill("................................");

export function drawShadow(p, cx, cy, rx, ry, a = 0.26) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      const dx = (x - cx) / rx, dy = (y - cy) / ry;
      if (dx * dx + dy * dy <= 1) p.blend(x, y, 0xff18243b, a);
    }
  }
}

export function overlay(base, top, dy = 0, dx = 0) {
  const out = base.map((r) => [...r]);
  for (let y = 0; y < top.length; y++) {
    const ty = y + dy;
    if (ty < 0 || ty >= 32) continue;
    for (let x = 0; x < top[y].length; x++) {
      const tx = x + dx;
      if (tx < 0 || tx >= 32) continue;
      if (top[y][x] !== ".") out[ty][tx] = top[y][x];
    }
  }
  return out.map((r) => r.join(""));
}

export function flipRows(rows) {
  return rows.map((r) => [...r].reverse().join(""));
}

// Re-apply fixed top-left lighting on Move-channel hat/poncho after horizontal mirror (E/SE/NE -> W/SW/NW)
export function relightTopLeft(rows) {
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
      if (ch === "h" && x > mid + 1 && y >= 5 && y <= 20) arr[x] = "b";
      else if (ch === "b" && x <= left + 1 && y >= 5 && y <= 18) arr[x] = "h";
    }
    return arr.join("");
  });
}

// Shared 6-frame bouncy walk legs (South / North front-back stride)
export const S_LEGS = {
  idle: [
    "...........kdddk.kdddk..........",
    "...........kdddk.kdddk..........",
    "...........kddk...kddk..........",
    "..........kdddk...kdddk.........",
    "..........kkkk.....kkkk.........",
  ],
  w1: [
    "...........kdddk.kdddk..........",
    "...........kdddk.kddk...........",
    "...........kddk..kkkk...........",
    "..........kdddk.................",
    "..........kkkk..................",
  ],
  w2: [
    "...........kdddk.kdddk..........",
    "...........kdddk.kdddk..........",
    "...........kddk...kddk..........",
    "..........kdddk...kkkk..........",
    "..........kkkk..................",
  ],
  w3: [
    "...........kdddk.kdddk..........",
    "...........kddk...kddk..........",
    "...........kkkk...kdddk.........",
    "..................kkkk..........",
    "................................",
  ],
  w4: [
    "...........kdddk.kdddk..........",
    "...........kddk..kdddk..........",
    "...........kkkk...kddk..........",
    "..................kdddk.........",
    "..................kkkk..........",
  ],
  w5: [
    "...........kdddk.kdddk..........",
    "...........kdddk.kdddk..........",
    "...........kddk...kddk..........",
    "...........kkkk...kdddk.........",
    "..................kkkk..........",
  ],
  w6: [
    "...........kdddk.kdddk..........",
    "...........kddk...kddk..........",
    "..........kdddk...kkkk..........",
    "..........kkkk..................",
    "................................",
  ],
};

// Shared 6-frame bouncy walk legs (SE / E / NE diagonal & side stride)
export const SE_LEGS = {
  idle: [
    "..........kdddk.kdddk...........",
    "..........kdddk.kdddk...........",
    "..........kddk...kddk...........",
    "..........kdddk..kdddk..........",
    "..........kkkk....kkkk..........",
  ],
  w1: [
    ".........kdddk...kdddk..........",
    "........kdddk.....kdddk.........",
    "........kddk.......kddk.........",
    ".......kdddk.......kdddk........",
    ".......kkkk.........kkkk........",
  ],
  w2: [
    "..........kdddk.kdddk...........",
    "..........kdddk.kdddk...........",
    "..........kddk...kddk...........",
    "..........kkkk...kdddk..........",
    ".................kkkk...........",
  ],
  w3: [
    "..........kdddk.kdddk...........",
    ".........kdddk...kddk...........",
    ".........kddk....kkkk...........",
    "........kdddk...................",
    "........kkkk....................",
  ],
  w4: [
    "..........kdddk..kdddk..........",
    ".........kdddk....kdddk.........",
    ".........kddk......kddk.........",
    "........kdddk......kdddk........",
    "........kkkk........kkkk........",
  ],
  w5: [
    "..........kdddk.kdddk...........",
    "..........kdddk.kdddk...........",
    "..........kddk...kddk...........",
    "..........kdddk..kkkk...........",
    "..........kkkk..................",
  ],
  w6: [
    "..........kdddk.kdddk...........",
    "..........kddk...kdddk..........",
    "..........kkkk....kddk..........",
    "..................kdddk.........",
    "..................kkkk..........",
  ],
};

export function makeFrameTags() {
  return [
    ...DIRS.flatMap((d, i) => [
      { name: `idle_${d}`, from: i * 8, to: i * 8 + 1, direction: "forward" },
      { name: `walk_${d}`, from: i * 8 + 2, to: i * 8 + 7, direction: "forward" },
    ]),
    { name: "hurt", from: 64, to: 65, direction: "forward" },
    { name: "death", from: 66, to: 69, direction: "forward" },
  ];
}

export function makeFrameDurations() {
  const out = [];
  for (let d = 0; d < 8; d++) {
    out.push(250, 250, 100, 100, 100, 100, 100, 100); // 2f idle @4fps, 6f walk @10fps
  }
  out.push(125, 125); // 2f hurt @8fps
  out.push(125, 125, 125, 125); // 4f death @8fps
  return out;
}

export const GUN_BEHIND_DIRS = ["nw", "n", "ne"];
