import { fit, sparkle, smooth, ease, clamp, TAU } from "../../core/index.js";

export const meta = {
  name: "Reload indicator",
  desc: "P2 aim-channel 8-chamber revolver reload ring (1.2s): white-hot chambers click in clockwise with sunset-red rim, finishing with a crisp completion glint.",
  tags: ["ui", "reload", "aim", "revolver", "indicator", "one-shot"],
  size: [48, 48],
  origin: [24, 24],
  duration: 1.2,
  loop: false,
  fps: 20,
  bg: "dark",
  options: {
    palette: ["#3d1012", "#8c1d1c", "#E8452C", "#ff8a2a", "#ffc46a", "#FFF2A8", "#fffbe8"],
    chambers: 8,
    seed: 51,
  },
};

function drawChamber(p, cx, cy, rimCol, coreCol, bright, a) {
  const ix = Math.round(cx), iy = Math.round(cy);
  // Crisp sunset-red rim around a bright white-hot core (never standalone red fill)
  p.dot(ix - 2, iy, rimCol, a);
  p.dot(ix + 2, iy, rimCol, a);
  p.dot(ix, iy - 2, rimCol, a);
  p.dot(ix, iy + 2, rimCol, a);
  p.dot(ix - 1, iy - 1, rimCol, a);
  p.dot(ix + 1, iy - 1, rimCol, a);
  p.dot(ix - 1, iy + 1, rimCol, a);
  p.dot(ix + 1, iy + 1, rimCol, a);
  p.dot(ix, iy, bright, a);
  p.dot(ix - 1, iy, coreCol, a);
  p.dot(ix + 1, iy, coreCol, a);
  p.dot(ix, iy - 1, coreCol, a);
  p.dot(ix, iy + 1, coreCol, a);
}

export function draw(p, t, o) {
  if (t >= meta.duration - 0.001) return;
  const C = fit(o.palette, 7);
  const N = o.chambers ?? 8;
  const FILL_END = 0.96;
  const FLASH_END = 1.12;
  const R = 11.5;

  const progress = clamp(t / FILL_END);
  const filledCount = Math.min(N, Math.floor(progress * N) + (t > 0.02 ? 1 : 0));
  const fadeOut = 1 - smooth(FLASH_END, meta.duration - 0.02, t);
  if (fadeOut <= 0.01) return;

  const ringScale = t > FILL_END ? 1 + 0.07 * Math.sin(((t - FILL_END) / (FLASH_END - FILL_END)) * Math.PI) : 1;
  const rNow = R * ringScale;

  // Dark maroon cylinder housing ring
  p.ring(0, 0, rNow, 1.4, C[0], 0.65 * fadeOut);

  // Outer progress arc separated by 1px breathing room from chambers: sunset-red outer rim + white-hot inner line
  if (progress > 0.02) {
    const a0 = -Math.PI / 2;
    const a1 = a0 + TAU * Math.min(1, progress);
    const arcR = rNow + 3.6;
    const steps = Math.max(8, Math.ceil((a1 - a0) * arcR * 2.2));
    for (let i = 0; i <= steps; i++) {
      const a = a0 + ((a1 - a0) * i) / steps;
      p.dot(Math.cos(a) * (arcR + 1.0), Math.sin(a) * (arcR + 1.0), C[2], 0.9 * fadeOut);
      p.dot(Math.cos(a) * arcR, Math.sin(a) * arcR, C[5], 1.0 * fadeOut);
    }
  }

  // 8 revolver chambers clicking in clockwise
  for (let i = 0; i < N; i++) {
    const a = -Math.PI / 2 + (i / N) * TAU;
    const cx = Math.cos(a) * rNow;
    const cy = Math.sin(a) * rNow;

    if (i < filledCount) {
      const since = t - (i / N) * FILL_END;
      const pop = since >= 0 && since < 0.09 ? 1 - since / 0.09 : 0;
      drawChamber(p, cx, cy, C[2], pop > 0.3 ? C[6] : C[5], C[6], fadeOut);
      if (pop > 0.1) {
        p.glow(cx, cy, 5.5, C[2], 0.32 * pop);
        p.glow(cx, cy, 3, C[6], 0.36 * pop);
      }
      if (since > 0 && since < 0.13) {
        const su = since / 0.13;
        const sd = 4.6 + 4.2 * ease.outCubic(su);
        p.dot(cx + Math.cos(a) * sd, cy + Math.sin(a) * sd, su < 0.45 ? C[6] : C[4], (1 - su) * fadeOut);
      }
    } else {
      const ix = Math.round(cx), iy = Math.round(cy);
      p.dot(ix - 1, iy, C[1], 0.72 * fadeOut);
      p.dot(ix + 1, iy, C[1], 0.72 * fadeOut);
      p.dot(ix, iy - 1, C[1], 0.72 * fadeOut);
      p.dot(ix, iy + 1, C[1], 0.72 * fadeOut);
      p.dot(ix, iy, C[0], 0.75 * fadeOut);
    }
  }

  // Center spindle dot
  p.dot(0, 0, C[5], 0.9 * fadeOut);

  // Completion flash & crisp 4-point glint
  if (t >= FILL_END) {
    const u = clamp((t - FILL_END) / (meta.duration - FILL_END));
    const flash = Math.sin(Math.min(1, u / 0.32) * Math.PI * 0.5) * (1 - smooth(0.25, 1.0, u));
    sparkle(p, 0, 0, 11 * flash, C[6], C[2], 0.52 * flash);
    p.glow(0, 0, 17, C[2], 0.38 * flash);
    p.glow(0, 0, 8, C[6], 0.48 * flash);
  } else if (t > 0.02) {
    const tipA = -Math.PI / 2 + TAU * progress;
    p.glow(Math.cos(tipA) * rNow, Math.sin(tipA) * rNow, 6.5, C[2], 0.28);
    p.glow(Math.cos(tipA) * rNow, Math.sin(tipA) * rNow, 3.2, C[5], 0.32);
  }
}
