// Player Gun Layer — Chibi A (Chunky Sunset Revolver)
// 32x32, pivot [16, 16], SE (남동) aim matching player-poncho-chibi-a walk bob (5 frames @ 8fps).
// Aim Channel: bold 1px dark outline + vivid sunset red-orange + bright incandescent yellow-white tip.

export const meta = {
  name: "Player Gun Chibi A — Chunky Revolver",
  desc: "Chunky chibi revolver layer (Aim channel): bold 1px outline, bright sunset vermilion-orange barrel, glowing incandescent muzzle tip. SE 5 frames.",
  tags: ["character", "player", "gun", "chibi", "aim", "se"],
  size: [32, 32],
  origin: [16, 16],
  duration: 5 / 8,
  loop: true,
  fps: 8,
  bg: "ground",
  options: {
    gunPalette: ["#260910", "#B8252A", "#FF4D2E", "#FF9A2E", "#FFF48F", "#FFFFFF"],
  },
};

const PAL = {
  k: "#260910", // bold dark crimson-ink outline
  d: "#6E3824", // gloved hand
  r: "#B8252A", // vivid crimson steel
  e: "#FF4D2E", // bright sunset vermilion
  o: "#FF9A2E", // blazing orange highlight
  y: "#FFF48F", // incandescent yellow core
  w: "#FFFFFF", // white-hot muzzle tip
};

// Chunky chibi revolver pointing SE, placed relative to torso center (16, 16)
const GUN_SE = [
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
  ".....................kkk........",
  "....................kddkk.......",
  "....................kdkrrk......",
  ".....................kkrrek.....",
  ".......................kreok....",
  "........................kroyk...",
  ".........................koywk..",
  "..........................kywk..",
  "...........................kk...",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
  "................................",
];

const BOB = [0, 1, -1, 1, -1];

export function draw(p, t) {
  const fi = Math.round(t * meta.fps) % 5;
  const dy = BOB[fi];
  p.sprite(GUN_SE, PAL, -16, -16 + dy);
  // Crisp small incandescent muzzle glow
  p.glow(12, 6 + dy, 3.0, 0xff2e4dff, 0.30);
  p.glow(12, 6 + dy, 1.5, 0xff8ff4ff, 0.45);
}
