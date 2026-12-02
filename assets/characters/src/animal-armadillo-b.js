// Animal Gunslinger v2 — Armadillo (아르마딜로, 회갈색 등껍질 띠 + 흙빛 서부 소품)
// 32x32, pivot [16, 28], SE (남동) 1 idle + 4 walk (5 frames @ 8fps).
// Unique shell: cool grey-brown banded armor #7A7078 / #ABA0A6 / #4B414A + pale pink-cream snout #F4D8C6.
// Move-channel props: #3B2418 outline, #7A3A22 leather, #B85A2E/#E89A50 hat & vest, #FFD98A scarf.

export const meta = {
  name: "Animal Gunslinger v2 — Armadillo",
  desc: "Western armadillo with cool grey-brown banded armored shell, pale cream-pink snout & Move-channel ochre hat/scarf. SE 1 idle + 4 walk.",
  tags: ["character", "player", "animal", "armadillo", "v2", "se"],
  size: [32, 32],
  origin: [16, 28],
  duration: 5 / 8,
  loop: true,
  fps: 8,
  bg: "ground",
  options: {
    furPalette: ["#635A64", "#8C828C", "#3D343E", "#F6DFCE"],
    propPalette: ["#3B2418", "#7A3A22", "#B85A2E", "#E89A50", "#FFD98A"],
  },
};

const PAL = {
  k: "#3B2418", // uniform 1px dark outline
  d: "#7A3A22", // leather boots / hatband
  b: "#B85A2E", // Move-channel terracotta hat & vest base
  h: "#E89A50", // Move-channel hat highlight
  n: "#FFD98A", // Move-channel cream neckerchief
  // Armadillo unique shell & skin (darker stone-taupe shell separates cleanly below #D4924E floor in grayscale!)
  a: "#635A64", // stone-taupe shell base (luma ~0.37)
  A: "#8C828C", // stone-grey shell band highlight (luma ~0.52, clearly below floor 0.62)
  s: "#3D343E", // deep slate-brown shell crease
  p: "#F6DFCE", // pale cream-pink armadillo face & belly (luma ~0.89, pops above floor!)
  w: "#FFFFFF", // crisp eye glint
};

function drawShadow(p, cx, cy, rx, ry, a = 0.26) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      const dx = (x - cx) / rx, dy = (y - cy) / ry;
      if (dx * dx + dy * dy <= 1) p.blend(x, y, 0xff18243b, a);
    }
  }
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

const UPPER = [
  "................................",
  "................................",
  "................................",
  "................................",
  "...........kkkkkkk..............",
  ".........kkhhbbbbdk.............",
  "........khbbbbbbbbdk............",
  ".....kkkdddddddddddkkk..........",
  "....khhhbbbkkkkkkkbbdddk........",
  ".....kkkkkAAAAAAAAkkkkk.........",
  ".......kkAAppppppppk............",
  "......kAAkppwkpppwkk............",
  ".....kAsskppkkpppkkpk...........",
  ".....kaaAkkppppppppkk...........",
  "....kAssaakppkkkkkkpk...........",
  "....kaaAAakkhnnnnbbdk...........",
  "....kAssaaakbbbnnbbdk...........",
  "...kaaAAaaakbbppppbbk...........",
  "...kAssaaaakbbppppbbk...........",
  "..kskaaAAaakbbbbbbbdk...........",
  "..kk.kksssskbbbbbbdk............",
  ".......kkkkkkkkkkkk.............",
];

const LEGS_IDLE = [
  "..........kdddk.kdddk...........",
  "..........kdddk.kdddk...........",
  "..........kddk...kddk...........",
  "..........kdddk..kdddk..........",
  "..........kkkk....kkkk..........",
];
const LEGS_W1 = [
  ".........kdddk...kdddk..........",
  "........kdddk.....kdddk.........",
  "........kddk.......kddk.........",
  "........kdddk......kdddk........",
  "........kkkk........kkkk........",
];
const LEGS_W2 = [
  "..........kdddk.kdddk...........",
  "..........kdddk.kdddk...........",
  "..........kddk...kddk...........",
  "..........kdddk..kkkk...........",
  "..........kkkk..................",
];
const LEGS_W3 = [
  "..........kdddk..kdddk..........",
  ".........kdddk....kdddk.........",
  ".........kddk......kddk.........",
  ".........kdddk.....kdddk........",
  ".........kkkk.......kkkk........",
];
const LEGS_W4 = [
  "..........kdddk.kdddk...........",
  "..........kdddk.kdddk...........",
  "..........kddk...kddk...........",
  "..........kkkk..kdddk...........",
  "................kkkk............",
];

const FRAMES = [
  compose(UPPER, 0, LEGS_IDLE),
  compose(UPPER, 1, LEGS_W1),
  compose(UPPER, -1, LEGS_W2),
  compose(UPPER, 1, LEGS_W3),
  compose(UPPER, -1, LEGS_W4),
];

export function draw(p, t) {
  const fi = Math.round(t * meta.fps) % FRAMES.length;
  drawShadow(p, -2, -1, 7.6, 2.2, 0.26);
  p.sprite(FRAMES[fi], PAL, -16, -28);
}
