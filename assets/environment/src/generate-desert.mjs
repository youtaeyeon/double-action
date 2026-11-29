#!/usr/bin/env node
/**
 * Double Action — Desert Environment Tiles & Props Generator (T-20261129-26)
 *
 * Uses pixelfx's zero-dependency PNG encoder (tools/pixelfx/tools/lib/png.mjs).
 * Art Bible (2026-11-29):
 *   - 640x360 pixel art scaled 2x -> 1280x720
 *   - Quarter-view top-down, top-left light source, 1px uniform dark outline (#5A3220 for env props)
 *   - Sand base #D4924E, sand shadow #A8663A, env outline #5A3220, twilight floor #A87080
 *   - No pixel above L* 88 on floor/props (L* 88+ reserved for player dust & muzzle/bullets)
 */

import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { inflateSync } from "node:zlib";
import { encodePNG } from "../../../tools/pixelfx/tools/lib/png.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "../../..");
const TILES_DIR = join(ROOT, "assets/environment/tiles");
const PROPS_DIR = join(ROOT, "assets/environment/props");
const PREVIEW_DIR = join(ROOT, "assets/environment/preview");

for (const d of [TILES_DIR, PROPS_DIR, PREVIEW_DIR]) mkdirSync(d, { recursive: true });

// ─── Art Bible Palette ──────────────────────────────────────────────────────
export const PALETTE = {
  // Floor (Sand)
  sandBase:      "#D4924E", // L* ~66 (Art Bible floor base)
  sandMid:       "#C88646", // L* ~62 (very subtle wind ripple)
  sandShadow:    "#A8663A", // L* ~50 (Art Bible floor shadow)
  sandDeep:      "#8E522E", // L* ~41 (crack junction)
  sandLight:     "#DE9E5A", // L* ~70 (subtle top-left ridge highlight)
  twilightFloor: "#A87080", // L* ~54 (Art Bible late-run twilight floor)

  // Environment Outline & Ground Shadow
  envOutline:    "#5A3220", // L* ~25 (Art Bible terrain outline)

  // Cactus (vibrant desert green, L* 46..73)
  cactusBase:    "#5EA844",
  cactusShadow:  "#3C7A30",
  cactusLight:   "#84C456",
  cactusFlower:  "#E86A42",

  // Red Sandstone Rock (L* 38..66)
  rockBase:      "#C26B44",
  rockShadow:    "#8F482E",
  rockLight:     "#DC8B5E",

  // Dry Desert Scrub / Bush (warm dry olive-ochre, distinct from rock & sand, L* 42..68)
  bushBase:      "#A68E42",
  bushShadow:    "#76622B",
  bushLight:     "#C6AE5A",

  // Wood (Fence, Crate, Barrel) (L* 38..64)
  woodBase:      "#B07240",
  woodShadow:    "#824E2A",
  woodLight:     "#CE9056",

  // Iron Bands (Barrel) (L* 32..57)
  ironBase:      "#6E6A75",
  ironShadow:    "#4C4854",
  ironLight:     "#8E8A96",

  // Cow Skull (sun-bleached warm bone, capped <= L* 75, safely below L* 88)
  boneBase:      "#CEB790",
  boneShadow:    "#A28966",
  boneLight:     "#DAC6A2",
};

function hexToRgba(hex, a = 255) {
  const h = hex.replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
    a,
  ];
}

// ─── Minimal Canvas Surface ─────────────────────────────────────────────────
class Surface {
  constructor(w, h) {
    this.w = w;
    this.h = h;
    this.data = new Uint8Array(w * h * 4);
  }
  fill(hex, a = 255) {
    const [r, g, b, al] = hexToRgba(hex, a);
    for (let i = 0; i < this.data.length; i += 4) {
      this.data[i] = r; this.data[i + 1] = g; this.data[i + 2] = b; this.data[i + 3] = al;
    }
  }
  px(x, y, hex, a = 255) {
    x = Math.round(x); y = Math.round(y);
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const [r, g, b, al] = hexToRgba(hex, a);
    this.blend(x, y, r, g, b, al);
  }
  setRaw(x, y, r, g, b, a) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = (y * this.w + x) * 4;
    this.data[i] = r; this.data[i + 1] = g; this.data[i + 2] = b; this.data[i + 3] = a;
  }
  getRaw(x, y) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return [0, 0, 0, 0];
    const i = (y * this.w + x) * 4;
    return [this.data[i], this.data[i + 1], this.data[i + 2], this.data[i + 3]];
  }
  blend(x, y, sr, sg, sb, sa) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h || sa === 0) return;
    const i = (y * this.w + x) * 4;
    if (sa === 255 || this.data[i + 3] === 0) {
      this.data[i] = sr; this.data[i + 1] = sg; this.data[i + 2] = sb; this.data[i + 3] = sa;
      return;
    }
    const a = sa / 255;
    const da = this.data[i + 3] / 255;
    const outA = a + da * (1 - a);
    this.data[i]     = Math.round((sr * a + this.data[i]     * da * (1 - a)) / outA);
    this.data[i + 1] = Math.round((sg * a + this.data[i + 1] * da * (1 - a)) / outA);
    this.data[i + 2] = Math.round((sb * a + this.data[i + 2] * da * (1 - a)) / outA);
    this.data[i + 3] = Math.round(outA * 255);
  }
  rect(x, y, w, h, hex, a = 255) {
    for (let dy = 0; dy < h; dy++) for (let dx = 0; dx < w; dx++) this.px(x + dx, y + dy, hex, a);
  }
  ellipse(cx, cy, rx, ry, hex, a = 255) {
    const x0 = Math.floor(cx - rx - 1), x1 = Math.ceil(cx + rx + 1);
    const y0 = Math.floor(cy - ry - 1), y1 = Math.ceil(cy + ry + 1);
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const nx = (x - cx) / rx, ny = (y - cy) / ry;
        if (nx * nx + ny * ny <= 1.0) this.px(x, y, hex, a);
      }
    }
  }
  hline(x0, x1, y, hex, a = 255) {
    for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) this.px(x, y, hex, a);
  }
  vline(x, y0, y1, hex, a = 255) {
    for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++) this.px(x, y, hex, a);
  }
  /** Draw ASCII art pattern with color map */
  stamp(ox, oy, rows, cmap) {
    for (let y = 0; y < rows.length; y++) {
      const row = rows[y];
      for (let x = 0; x < row.length; x++) {
        const ch = row[x];
        if (ch === "." || ch === " ") continue;
        const hex = cmap[ch];
        if (hex) this.px(ox + x, oy + y, hex);
      }
    }
  }
  /** Add uniform 1px 4-connected outline around all opaque pixels */
  addOutline(hex) {
    const [or, og, ob, oa] = hexToRgba(hex, 255);
    const copy = new Uint8Array(this.data);
    const isOpaque = (x, y) => {
      if (x < 0 || y < 0 || x >= this.w || y >= this.h) return false;
      return copy[(y * this.w + x) * 4 + 3] > 200;
    };
    for (let y = 0; y < this.h; y++) {
      for (let x = 0; x < this.w; x++) {
        if (isOpaque(x, y)) continue;
        if (isOpaque(x - 1, y) || isOpaque(x + 1, y) || isOpaque(x, y - 1) || isOpaque(x, y + 1)) {
          this.setRaw(x, y, or, og, ob, oa);
        }
      }
    }
  }
  /** Composite another surface onto this one */
  blit(src, dx, dy, sx = 0, sy = 0, sw = src.w, sh = src.h, tint = null) {
    for (let y = 0; y < sh; y++) {
      for (let x = 0; x < sw; x++) {
        const [r, g, b, a] = src.getRaw(sx + x, sy + y);
        if (a === 0) continue;
        if (tint) {
          this.blend(
            dx + x, dy + y,
            Math.min(255, Math.round(r * tint[0])),
            Math.min(255, Math.round(g * tint[1])),
            Math.min(255, Math.round(b * tint[2])),
            a
          );
        } else {
          this.blend(dx + x, dy + y, r, g, b, a);
        }
      }
    }
  }
  /** Nearest-neighbor integer scale */
  scale(k) {
    const out = new Surface(this.w * k, this.h * k);
    for (let y = 0; y < this.h; y++) {
      for (let x = 0; x < this.w; x++) {
        const [r, g, b, a] = this.getRaw(x, y);
        for (let dy = 0; dy < k; dy++)
          for (let dx = 0; dx < k; dx++)
            out.setRaw(x * k + dx, y * k + dy, r, g, b, a);
      }
    }
    return out;
  }
  /** Convert to CIE perceptual grayscale */
  toGrayscale() {
    const out = new Surface(this.w, this.h);
    for (let i = 0; i < this.data.length; i += 4) {
      const lum = Math.round(0.2126 * this.data[i] + 0.7152 * this.data[i + 1] + 0.0722 * this.data[i + 2]);
      out.data[i] = lum; out.data[i + 1] = lum; out.data[i + 2] = lum; out.data[i + 3] = this.data[i + 3];
    }
    return out;
  }
  save(filepath) {
    writeFileSync(filepath, encodePNG(this.w, this.h, this.data));
  }
}

/** Compose a prop with a translucent ground shadow underneath (blends cleanly on both sand & twilight) */
function makeProp(w, h, shadowSpec, drawBodyFn) {
  const body = new Surface(w, h);
  drawBodyFn(body);
  body.addOutline(PALETTE.envOutline);

  const out = new Surface(w, h);
  if (shadowSpec) {
    // Semi-transparent #5A3220 at alpha 92 (~36%) produces ~#A86F3D on #D4924E sand
    out.ellipse(shadowSpec.cx, shadowSpec.cy, shadowSpec.rx, shadowSpec.ry, PALETTE.envOutline, 92);
  }
  out.blit(body, 0, 0);
  return out;
}

// ─── Minimal PNG Decoder (for compositing existing hero/enemy sprites in preview) ──
function decodePNG(filepath) {
  const buf = readFileSync(filepath);
  let pos = 8, w = 0, h = 0, bitDepth = 8, colorType = 6;
  const idat = [];
  let plte = null, trns = null;
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString("ascii", pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === "IHDR") {
      w = data.readUInt32BE(0); h = data.readUInt32BE(4);
      bitDepth = data[8]; colorType = data[9];
    } else if (type === "PLTE") plte = data;
    else if (type === "tRNS") trns = data;
    else if (type === "IDAT") idat.push(data);
    else if (type === "IEND") break;
    pos += 12 + len;
  }
  const raw = inflateSync(Buffer.concat(idat));
  const bpp = colorType === 6 ? 4 : colorType === 2 ? 3 : colorType === 3 ? 1 : 4;
  const stride = w * bpp;
  const recon = new Uint8Array(h * stride);
  const paeth = (a, b, c) => {
    const p = a + b - c;
    const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
    return pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
  };
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)];
    for (let x = 0; x < stride; x++) {
      const val = raw[y * (stride + 1) + 1 + x];
      const a = x >= bpp ? recon[y * stride + x - bpp] : 0;
      const b = y > 0 ? recon[(y - 1) * stride + x] : 0;
      const c = x >= bpp && y > 0 ? recon[(y - 1) * stride + x - bpp] : 0;
      let out = val;
      if (f === 1) out = (val + a) & 255;
      else if (f === 2) out = (val + b) & 255;
      else if (f === 3) out = (val + ((a + b) >> 1)) & 255;
      else if (f === 4) out = (val + paeth(a, b, c)) & 255;
      recon[y * stride + x] = out;
    }
  }
  const surf = new Surface(w, h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * stride + x * bpp;
      if (colorType === 6) {
        surf.setRaw(x, y, recon[idx], recon[idx + 1], recon[idx + 2], recon[idx + 3]);
      } else if (colorType === 2) {
        surf.setRaw(x, y, recon[idx], recon[idx + 1], recon[idx + 2], 255);
      } else if (colorType === 3 && plte) {
        const pi = recon[idx];
        const a = trns && pi < trns.length ? trns[pi] : 255;
        surf.setRaw(x, y, plte[pi * 3], plte[pi * 3 + 1], plte[pi * 3 + 2], a);
      }
    }
  }
  return surf;
}

// ─── 1. FLOOR TILES (32x32, restrained texture, seamless) ────────────────────
function makeSand01() {
  const s = new Surface(32, 32);
  s.fill(PALETTE.sandBase);
  // Very restrained curved sand ripple (breaks horizontal grid regularity)
  s.hline(5, 8, 9, PALETTE.sandMid);
  s.hline(9, 11, 10, PALETTE.sandMid);
  s.hline(6, 8, 8, PALETTE.sandLight);

  s.hline(20, 22, 23, PALETTE.sandMid);
  s.hline(23, 26, 22, PALETTE.sandMid);
  s.px(14, 17, PALETTE.sandMid);
  return s;
}

function makeSand02() {
  const s = new Surface(32, 32);
  s.fill(PALETTE.sandBase);
  // Two tiny scattered desert pebbles + gentle wind scuff
  s.px(7, 11, PALETTE.sandLight);
  s.px(8, 11, PALETTE.sandMid);
  s.px(7, 12, PALETTE.sandShadow);
  s.px(8, 12, PALETTE.sandShadow);

  s.px(23, 21, PALETTE.sandLight);
  s.px(23, 22, PALETTE.sandShadow);
  s.px(24, 22, PALETTE.sandShadow);

  s.hline(16, 18, 7, PALETTE.sandMid);
  s.hline(19, 21, 8, PALETTE.sandMid);
  s.hline(11, 14, 26, PALETTE.sandMid);
  return s;
}

function makeSand03() {
  const s = new Surface(32, 32);
  s.fill(PALETTE.sandBase);
  // Almost clean open sand with one soft diagonal drift (reduces repetition when mixed)
  s.hline(4, 7, 20, PALETTE.sandMid);
  s.hline(8, 10, 19, PALETTE.sandMid);
  s.hline(5, 7, 19, PALETTE.sandLight);

  s.hline(21, 24, 12, PALETTE.sandMid);
  s.px(25, 13, PALETTE.sandMid);
  s.px(16, 27, PALETTE.sandMid);
  return s;
}

function makeCrackedEarth() {
  const s = new Surface(32, 32);
  s.fill(PALETTE.sandBase);
  // Asymmetric organic Y-branch desert mud cracks (avoids symmetric X-star repetition)
  const C = PALETTE.sandShadow;
  const D = PALETTE.sandDeep;
  const L = PALETTE.sandLight;
  const M = PALETTE.sandMid;

  // Soft uneven sun-baked clay patch around the main split
  s.hline(10, 17, 13, M); s.hline(9, 19, 14, M); s.hline(11, 20, 15, M);
  s.hline(12, 19, 16, M); s.hline(13, 18, 17, M);

  const crackPixels = [
    // Main trunk from left-middle curving to right-upper
    [6,15],[7,15],[8,14],[9,14],[10,14],[11,15],[12,15],[13,15],[14,14],[15,14],
    [16,14],[17,13],[18,13],[19,12],[20,12],[21,11],[22,10],[23,10],[24,9],
    // Downward branch from (14,14) -> bottom-right
    [14,15],[14,16],[15,17],[15,18],[16,19],[17,20],[17,21],[18,22],[19,23],[20,23],
    // Short upward-left fork from (11,14)
    [11,13],[10,12],[10,11],[9,10],[8,9],
    // Short downward-left fork from (15,18)
    [14,18],[13,19],[12,20],[11,20],[10,21],
    // Short right fork from (18,13)
    [19,14],[20,15],[21,15],[22,16],[23,16],
  ];
  for (const [x, y] of crackPixels) {
    if (y > 5 && x > 5) s.px(x, y - 1, L);
  }
  for (const [x, y] of crackPixels) s.px(x, y, C);
  for (const [x, y] of [[14,14],[11,14],[15,18],[18,13]]) s.px(x, y, D);
  return s;
}

function makeWagonTracks() {
  const s = new Surface(32, 32);
  s.fill(PALETTE.sandBase);
  // Seamless vertical wagon wheel ruts (x=8..10 and x=21..23), organic & restrained
  for (const rx of [8, 21]) {
    for (let y = 0; y < 32; y++) {
      // Gentle periodic curve (0 at y=0 and y=31 so vertical seam is invisible)
      const shift = (y >= 9 && y <= 21) ? 1 : 0;
      const x = rx + shift;
      // Soft rut depression
      s.px(x, y, PALETTE.sandShadow);
      s.px(x + 1, y, PALETTE.sandMid);
      // Intermittent right lip highlight so it feels like loose sand, not metal rails
      if (y % 5 !== 0) s.px(x + 2, y, PALETTE.sandLight);
      // Periodic slight break in shadow for natural sandy wear
      if (y % 9 === 4) s.px(x, y, PALETTE.sandMid);
    }
  }
  // Subtle hoof scuffs down the middle
  s.px(15, 6, PALETTE.sandShadow); s.px(16, 6, PALETTE.sandMid);
  s.px(16, 15, PALETTE.sandShadow); s.px(17, 15, PALETTE.sandMid);
  s.px(15, 24, PALETTE.sandShadow); s.px(16, 24, PALETTE.sandMid);
  return s;
}

// ─── 2. PROPS (Quarter-view, uniform 1px #5A3220 outline, ground shadow) ─────
function makeCactusSmall() {
  return makeProp(24, 28, { cx: 13, cy: 23, rx: 7, ry: 3 }, (s) => {
    const L = PALETTE.cactusLight, B = PALETTE.cactusBase, D = PALETTE.cactusShadow;
    // Main trunk (chubby, rounded top)
    s.rect(9, 8, 6, 15, B);
    s.hline(10, 13, 7, L);
    // Left arm
    s.rect(5, 13, 4, 4, B);
    s.rect(5, 10, 3, 4, B);
    s.hline(6, 7, 9, L);
    // Tiny cute right bud
    s.rect(15, 15, 3, 3, B);
    s.px(16, 14, L); s.px(17, 14, B);
    // Shading: top-left highlight, bottom-right shadow
    s.vline(9, 8, 19, L);
    s.vline(10, 8, 13, L);
    s.vline(5, 10, 14, L);
    s.vline(14, 9, 22, D);
    s.vline(13, 14, 22, D);
    s.hline(9, 14, 22, D);
    s.hline(6, 8, 16, D);
    s.hline(15, 17, 17, D);
    s.vline(17, 15, 17, D);
    // Subtle vertical cactus rib
    s.vline(12, 9, 20, D);
  });
}

function makeCactusLarge() {
  return makeProp(32, 40, { cx: 17, cy: 35, rx: 10, ry: 4 }, (s) => {
    const L = PALETTE.cactusLight, B = PALETTE.cactusBase, D = PALETTE.cactusShadow, F = PALETTE.cactusFlower;
    // Main trunk
    s.rect(12, 8, 8, 27, B);
    s.hline(13, 18, 7, L);
    // Left arm (higher)
    s.rect(6, 15, 6, 5, B);
    s.rect(6, 10, 4, 6, B);
    s.hline(7, 8, 9, L);
    // Right arm (lower)
    s.rect(20, 19, 6, 5, B);
    s.rect(22, 13, 4, 7, B);
    s.hline(23, 24, 12, L);
    // Top-left highlights
    s.vline(12, 8, 28, L);
    s.vline(13, 8, 18, L);
    s.vline(6, 10, 17, L);
    s.vline(22, 13, 19, L);
    // Bottom-right shadows
    s.vline(19, 9, 34, D);
    s.vline(18, 16, 34, D);
    s.hline(12, 19, 34, D);
    s.hline(7, 11, 19, D);
    s.vline(9, 11, 16, D);
    s.vline(25, 14, 23, D);
    s.hline(20, 25, 23, D);
    // Cactus ribs
    s.vline(15, 9, 32, D);
    // Small western orange flower on top
    s.px(14, 6, F); s.px(15, 6, F); s.px(15, 5, F);
  });
}

function makeRockSmall() {
  return makeProp(24, 20, { cx: 13, cy: 15, rx: 8, ry: 3 }, (s) => {
    const L = PALETTE.rockLight, B = PALETTE.rockBase, D = PALETTE.rockShadow;
    // Angular quarter-view sandstone rock matching rock_large style
    const rows = [
      "...LLLLL....",
      "..LLLLLLB...",
      ".LLBBBBBBB..",
      ".LBBBBBBBDD.",
      ".BBBBBBBBDD.",
      "..BBBBDDDDD.",
      "...DDDDDDD..",
    ];
    s.stamp(6, 8, rows, { L, B, D });
  });
}

function makeRockLarge() {
  return makeProp(40, 32, { cx: 21, cy: 26, rx: 15, ry: 5 }, (s) => {
    const L = PALETTE.rockLight, B = PALETTE.rockBase, D = PALETTE.rockShadow;
    // Angular stepped western sandstone boulder (flat mesa top + faceted cliff face)
    // Lower main mass
    s.rect(7, 14, 26, 11, B);
    s.rect(9, 10, 21, 5, B);
    s.rect(11, 8, 15, 3, B);
    // Flat top sunlit plateau
    s.rect(11, 8, 14, 4, L);
    s.rect(9, 11, 14, 3, L);
    s.hline(12, 23, 7, L);
    // Left lit bevel
    s.vline(8, 12, 19, L);
    s.vline(7, 15, 20, L);
    // Right & bottom faceted shadow plane
    s.rect(24, 11, 6, 14, D);
    s.rect(29, 14, 4, 11, D);
    s.rect(10, 22, 22, 3, D);
    s.hline(22, 28, 13, D);
    // Vertical cliff crack & ledge step
    s.vline(19, 14, 22, D);
    s.hline(14, 19, 15, D);
    // Secondary small rock at bottom-left
    s.rect(5, 20, 7, 5, B);
    s.hline(6, 10, 19, L);
    s.hline(5, 9, 20, L);
    s.hline(6, 11, 24, D);
    s.vline(11, 21, 24, D);
  });
}

function makeDryBush() {
  return makeProp(24, 20, { cx: 12, cy: 16, rx: 8, ry: 3 }, (s) => {
    const L = PALETTE.bushLight, B = PALETTE.bushBase, D = PALETTE.bushShadow;
    // Spiky, leafy desert scrub / tumbleweed silhouette (clearly NOT a rock!)
    const rows = [
      "....L.....L.....",
      "...LL..L..LB....",
      "..LBB.LLB.BB.B..",
      ".LLBBBBBBBBBBB..",
      "LBBBBBBBBBBBBB..",
      ".BBBBDBBBBBDBD..",
      "..BBDBBDBBDDD...",
      "...DDDDDDDDD....",
      "....DDD.DDD.....",
    ];
    s.stamp(4, 6, rows, { L, B, D });
  });
}

function makeWoodFence() {
  return makeProp(32, 24, { cx: 17, cy: 19, rx: 13, ry: 3 }, (s) => {
    const L = PALETTE.woodLight, B = PALETTE.woodBase, D = PALETTE.woodShadow;
    // Two horizontal rails spanning cleanly (tileable feel)
    // Upper rail
    s.rect(2, 9, 28, 3, B);
    s.hline(2, 29, 9, L);
    s.hline(2, 29, 11, D);
    // Lower rail
    s.rect(2, 14, 28, 3, B);
    s.hline(2, 29, 14, L);
    s.hline(2, 29, 16, D);
    // Left post & Right post (quarter-view with top cap)
    for (const px of [5, 22]) {
      s.rect(px, 5, 5, 14, B);
      // Post top cap (lit from top-left)
      s.rect(px, 5, 5, 2, L);
      s.vline(px, 5, 17, L);
      // Post right & bottom shadow
      s.vline(px + 4, 6, 18, D);
      s.hline(px, px + 4, 18, D);
      // Nail / wood notch detail
      s.px(px + 2, 10, D);
      s.px(px + 2, 15, D);
    }
  });
}

function makeCowSkull() {
  return makeProp(24, 20, { cx: 12, cy: 16, rx: 7, ry: 3 }, (s) => {
    const L = PALETTE.boneLight, B = PALETTE.boneBase, D = PALETTE.boneShadow, O = PALETTE.envOutline;
    // Classic western longhorn skull: wide sweeping horns + tapered narrow snout (<= L* 75)
    const rows = [
      "L..................B",
      "LL................BB",
      ".LB..............BBD",
      "..BB...LLLLLL...BBD.",
      "...BBBBBBBBBBBBBBDD.",
      ".....LBBBBBBBBBDD...",
      ".....LBOOBBOOBBDD...",
      "......LBBBBBBDDB....",
      ".......LBBBBDDD.....",
      ".......LBOBBBD......",
      "........LBBBD.......",
      ".........DDD........",
    ];
    s.stamp(2, 4, rows, { L, B, D, O });
  });
}

function makeWoodCrate() {
  return makeProp(24, 24, { cx: 13, cy: 19, rx: 9, ry: 3 }, (s) => {
    const L = PALETTE.woodLight, B = PALETTE.woodBase, D = PALETTE.woodShadow;
    // Crisp quarter-view western supply crate (top face + framed front with diagonal plank)
    const rows = [
      "LLLLLLLLLLLLLLLL",
      "LLBBBBBBBBBBBBLL",
      "LLDDDDDDDDDDDDLL",
      "LLBBBBBBBBBBBBLL",
      "LLDDDDDDDDDDDDLL",
      "LLLLLLLLLLLLLLLL",
      "LLBBBBBBBBBBBBDD",
      "LBDDDDDDDDDDDDDB",
      "LBDLLBBBBDDDDDDB",
      "LBDDDLLBBBDDDDDB",
      "LBDDDDDLLBBDDDDB",
      "LBDDDDDDDLLBDDDB",
      "LBDDDDDDDDLLBDDB",
      "LBDDDDDDDDDDDDDB",
      "DDDDDDDDDDDDDDDD",
    ];
    s.stamp(4, 5, rows, { L, B, D });
  });
}

function makeWoodBarrel() {
  return makeProp(24, 24, { cx: 13, cy: 19, rx: 8, ry: 3 }, (s) => {
    const L = PALETTE.woodLight, B = PALETTE.woodBase, D = PALETTE.woodShadow;
    const IL = PALETTE.ironLight, IB = PALETTE.ironBase, ID = PALETTE.ironShadow;
    // Barrel body (slightly bulging middle)
    s.rect(6, 7, 12, 12, B);
    s.vline(5, 9, 16, B);
    s.vline(18, 9, 16, D);
    // Top lid (quarter-view oval)
    s.rect(7, 5, 10, 4, L);
    s.hline(8, 15, 4, L);
    s.hline(7, 16, 8, D); // rim inside top
    s.hline(8, 15, 6, B); // plank seam on lid
    // Vertical stave shading
    s.vline(6, 8, 17, L);
    s.vline(7, 9, 17, L);
    s.vline(10, 9, 18, D);
    s.vline(14, 9, 18, D);
    s.vline(16, 8, 18, D);
    s.vline(17, 8, 18, D);
    s.hline(6, 17, 18, D);
    // Two iron bands
    for (const by of [10, 15]) {
      s.hline(5, 18, by, IB);
      s.hline(5, 18, by + 1, ID);
      s.hline(6, 9, by, IL);
    }
  });
}

// ─── Render All Assets ──────────────────────────────────────────────────────
const tiles = {
  sand_01: makeSand01(),
  sand_02: makeSand02(),
  sand_03: makeSand03(),
  cracked_earth: makeCrackedEarth(),
  wagon_tracks: makeWagonTracks(),
};

for (const [name, surf] of Object.entries(tiles)) {
  surf.save(join(TILES_DIR, `${name}.png`));
}

const props = {
  cactus_small: makeCactusSmall(),
  cactus_large: makeCactusLarge(),
  rock_small: makeRockSmall(),
  rock_large: makeRockLarge(),
  dry_bush: makeDryBush(),
  wood_fence: makeWoodFence(),
  cow_skull: makeCowSkull(),
  wood_crate: makeWoodCrate(),
  wood_barrel: makeWoodBarrel(),
};

for (const [name, surf] of Object.entries(props)) {
  surf.save(join(PROPS_DIR, `${name}.png`));
}

// ─── 3. 3x3 Tile Seam Check Preview ─────────────────────────────────────────
function buildTileCheck() {
  // Top row: 5 tiles each in 3x3 (96x96) with 8px gap
  // Bottom row: mixed desert field (12x4 tiles = 384x128) + props showcase
  const pad = 8;
  const W = 5 * 96 + 6 * pad; // 528
  const H = 96 + pad * 3 + 128; // 248
  const c = new Surface(W, H);
  c.fill("#2A1E17");

  const tileOrder = ["sand_01", "sand_02", "sand_03", "cracked_earth", "wagon_tracks"];
  tileOrder.forEach((name, idx) => {
    const ox = pad + idx * (96 + pad);
    const oy = pad;
    for (let ty = 0; ty < 3; ty++)
      for (let tx = 0; tx < 3; tx++)
        c.blit(tiles[name], ox + tx * 32, oy + ty * 32);
  });

  // Mixed natural desert patch (12x4 tiles)
  const mixOx = Math.floor((W - 12 * 32) / 2);
  const mixOy = pad * 2 + 96;
  const layout = [
    [0,1,0,2,0,4,0,3,0,1,2,0],
    [2,0,3,0,1,4,0,0,2,0,0,1],
    [0,2,0,1,0,4,1,0,0,3,1,0],
    [1,0,2,0,0,4,0,2,1,0,0,2],
  ];
  const byIdx = [tiles.sand_01, tiles.sand_02, tiles.sand_03, tiles.cracked_earth, tiles.wagon_tracks];
  for (let ty = 0; ty < 4; ty++)
    for (let tx = 0; tx < 12; tx++)
      c.blit(byIdx[layout[ty][tx]], mixOx + tx * 32, mixOy + ty * 32);

  // Scale 2x for crisp viewing
  c.scale(2).save(join(PREVIEW_DIR, "tiles-3x3-check.png"));
}
buildTileCheck();

// ─── 4. Full 640x360 Scene Preview (scaled 2x -> 1280x720) + Grayscale ──────
function buildScenePreview() {
  const W = 640, H = 360;
  const scene = new Surface(W, H);

  // Twilight floor tint: maps #D4924E -> #A87080 for floor, and gentle dusk tint (<=1.0) for props
  const twilightFloorTint = [168 / 212, 112 / 146, 128 / 78];
  const twilightPropTint  = [0.82, 0.76, 0.94];
  const splitX = 448; // Left 14 cols (448px) = day sand, Right 6 cols (192px) = twilight floor

  // Deterministic pseudo-random helper
  const hash = (x, y) => ((x * 73856093) ^ (y * 19349663)) >>> 0;

  // 1) Draw floor tiles (20 x 12 tiles covering 640x360)
  for (let ty = 0; ty < 12; ty++) {
    for (let tx = 0; tx < 20; tx++) {
      let tile;
      if (tx === 6 || tx === 16) {
        tile = tiles.wagon_tracks;
      } else {
        const h = hash(tx, ty) % 100;
        if (h < 10) tile = tiles.cracked_earth;
        else if (h < 42) tile = tiles.sand_01;
        else if (h < 72) tile = tiles.sand_02;
        else tile = tiles.sand_03;
      }
      const tint = tx * 32 >= splitX ? twilightFloorTint : null;
      scene.blit(tile, tx * 32, ty * 32, 0, 0, 32, 32, tint);
    }
  }

  // 2) Place props (tall cactus & large rocks near edges, low props & obstacles spaced cleanly)
  const placements = [
    // Perimeter & clusters (Day area)
    { p: "rock_large",    x: 20,  y: 16 },
    { p: "cactus_large",  x: 70,  y: 12 },
    { p: "dry_bush",      x: 112, y: 34 },
    { p: "wood_fence",    x: 248, y: 28 },
    { p: "wood_fence",    x: 278, y: 28 },
    { p: "wood_crate",    x: 316, y: 34 },
    { p: "wood_barrel",   x: 340, y: 38 },
    { p: "cactus_large",  x: 396, y: 18 },

    // Mid-field low props (clear combat arena)
    { p: "rock_small",    x: 42,  y: 138 },
    { p: "cow_skull",     x: 146, y: 112 },
    { p: "dry_bush",      x: 274, y: 108 },
    { p: "cactus_small",  x: 368, y: 126 },
    { p: "rock_small",    x: 118, y: 236 },
    { p: "cow_skull",     x: 330, y: 232 },

    // Bottom edge props (Day area)
    { p: "cactus_large",  x: 26,  y: 286 },
    { p: "rock_large",    x: 68,  y: 304 },
    { p: "dry_bush",      x: 124, y: 318 },
    { p: "wood_barrel",   x: 244, y: 302 },
    { p: "wood_crate",    x: 268, y: 306 },
    { p: "wood_fence",    x: 298, y: 312 },
    { p: "cactus_small",  x: 382, y: 296 },

    // Twilight area (Right 192px) — same props tinted with floor layer
    { p: "rock_large",    x: 468, y: 24 },
    { p: "cactus_large",  x: 576, y: 20 },
    { p: "wood_fence",    x: 468, y: 296 },
    { p: "wood_crate",    x: 544, y: 294 },
    { p: "wood_barrel",   x: 570, y: 298 },
    { p: "cow_skull",     x: 484, y: 120 },
    { p: "cactus_small",  x: 588, y: 144 },
    { p: "dry_bush",      x: 578, y: 246 },
    { p: "rock_small",    x: 468, y: 232 },
  ];

  // Y-sort props by bottom edge
  placements.sort((a, b) => (a.y + props[a.p].h) - (b.y + props[b.p].h));
  for (const item of placements) {
    const surf = props[item.p];
    const tint = item.x >= splitX ? twilightPropTint : null;
    scene.blit(surf, item.x, item.y, 0, 0, surf.w, surf.h, tint);
  }

  // Divider line between Day & Twilight
  scene.vline(splitX, 0, H - 1, "#2A1E17", 180);

  // 3) Composite existing Hero & Enemies from temp ref dir (NOT tinted by floor CanvasModulate!)
  const refDir = join(process.env.TEMP || "/tmp", "da_chars_ref");
  const loadRef = (name) => {
    const p = join(refDir, name);
    return existsSync(p) ? decodePNG(p) : null;
  };
  const heroBody = loadRef("player-body-chibi-b.png");
  const heroGun  = loadRef("player-gun-chibi-b.png");
  const raider   = loadRef("enemy-raider-chibi-b.png");
  const charger  = loadRef("enemy-charger-chibi.png");
  const bomber   = loadRef("enemy-bomber-chibi.png");
  const sniper   = loadRef("enemy-sniper-chibi.png");

  const drawChar = (sheet, fx, fy, x, y) => {
    if (!sheet) return;
    scene.blit(sheet, x, y, fx * 32, fy * 32, 32, 32);
  };

  // Day area combat vignette (Hero center + enemies approaching)
  drawChar(heroBody, 0, 0, 212, 168);
  drawChar(heroGun,  1, 0, 212, 168);
  // Hero muzzle/bullet bright sample (L* 96 core + #FF3A5C rim, no outline) to verify L* 88+ separation
  scene.rect(240, 184, 5, 3, "#FF3A5C");
  scene.rect(241, 185, 3, 1, "#FFF6B0");
  scene.rect(256, 188, 6, 3, "#FF3A5C");
  scene.rect(257, 189, 4, 1, "#FFF6B0");

  // Enemies in Day area
  drawChar(raider,  0, 0, 140, 152);
  drawChar(raider,  1, 0, 164, 206);
  drawChar(charger, 0, 0, 286, 154);
  drawChar(bomber,  0, 0, 272, 214);
  drawChar(sniper,  0, 0, 342, 174);

  // Twilight area vignette (Hero + enemies unmodulated on twilight floor)
  drawChar(heroBody, 0, 0, 520, 172);
  drawChar(heroGun,  0, 0, 520, 172);
  scene.rect(548, 182, 6, 3, "#FF3A5C");
  scene.rect(549, 183, 4, 1, "#FFF6B0");
  drawChar(raider,  0, 0, 480, 164);
  drawChar(charger, 0, 0, 560, 198);
  drawChar(sniper,  0, 0, 512, 118);

  // Scale 2x -> 1280x720 (exact 2x game screen size)
  const scaled = scene.scale(2);
  scaled.save(join(PREVIEW_DIR, "desert-v1.png"));
  scaled.toGrayscale().save(join(PREVIEW_DIR, "desert-v1-grayscale.png"));
}
buildScenePreview();

console.log("Generated 5 tiles, 9 props, and 3 previews successfully.");
