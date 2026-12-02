import { Rng, fit, sparkle, smooth, ease, clamp, TAU } from "../../core/index.js";

export const meta = {
  name: "Dynamite explosion",
  desc: "Top-down P1 dynamite blast: brief white-hot core flash, expanding ochre-sand shockwave, billowing dust clouds, and flying dirt clods.",
  tags: ["explosion", "dynamite", "move", "dust", "topdown", "one-shot"],
  size: [128, 112],
  origin: [64, 58],
  duration: 1.05,
  loop: false,
  fps: 24,
  bg: "dark",
  options: {
    palette: ["#4f3f2c", "#7A5236", "#B07A4A", "#E0C08A", "#F2DDB0"],
    core: ["#ff8a2a", "#ffc46a", "#FFF2A8", "#fffbe8"],
    seed: 31,
  },
};

export function create(o) {
  const C = fit(o.palette, 5);
  const K = fit(o.core, 4);
  const R = new Rng(o.seed);
  const sy = 0.82;

  // Cohesive overlapping ochre-sand dust plume (center + mid ring, no stray floating balls)
  const clouds = [];
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * TAU + R.range(-0.3, 0.3);
    clouds.push({
      ang,
      dist: R.range(3, 12),
      r0: R.range(4.5, 6.5),
      r1: R.range(10.0, 14.5),
      delay: R.range(0.025, 0.075),
      life: R.range(0.55, 0.82),
      bright: C[4],
      mid: C[3],
      shade: C[2],
      inner: true,
    });
  }
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * TAU + R.range(-0.2, 0.2);
    clouds.push({
      ang,
      dist: R.range(14, 30),
      r0: R.range(3.2, 5.4),
      r1: R.range(7.5, 12.2),
      delay: R.range(0.02, 0.085),
      life: R.range(0.50, 0.84),
      bright: i % 2 === 0 ? C[4] : C[3],
      mid: C[2],
      shade: C[1],
      inner: false,
    });
  }

  // Flying dirt clods
  const clods = [];
  for (let i = 0; i < 18; i++) {
    const ang = R.range(0, TAU);
    const dist = R.range(24, 52);
    clods.push({
      ang,
      dist,
      arcH: R.range(6, 16),
      size: R.chance(0.45) ? 2 : 1.2,
      delay: R.range(0.0, 0.035),
      life: R.range(0.38, 0.7),
      col: R.chance(0.5) ? C[0] : C[1],
      hi: C[2],
    });
  }

  // Hot white-yellow sparks from center
  const sparks = [];
  for (let i = 0; i < 20; i++) {
    const ang = R.range(0, TAU);
    const dist = R.range(24, 50);
    sparks.push({
      ang,
      dist,
      delay: R.range(0.0, 0.025),
      life: R.range(0.16, 0.32),
    });
  }

  // Jagged hero-frame burst rays (12-point asymmetric star)
  const rays = [];
  for (let i = 0; i < 12; i++) {
    rays.push({
      ang: (i / 12) * TAU + R.range(-0.1, 0.1),
      len: i % 2 === 0 ? R.range(22, 32) : R.range(13, 19),
    });
  }

  let t = 0;
  return {
    update(dt) {
      t += dt;
    },
    draw(p) {
      if (t >= meta.duration - 0.001) return;

      // Soft translucent ground scorch (no dither checkerboard)
      const scorchA = ease.outCubic(clamp(t / 0.06)) * (1 - smooth(0.35, 0.82, t)) * 0.34;
      if (scorchA > 0.02) {
        p.disc(0, 0, 19, (d) => (d < 0.5 ? C[0] : C[1]), scorchA);
      }

      // Expanding top-down ochre-sand shockwave ring
      const sw = t / 0.3;
      if (sw < 1) {
        const r = 10 + 40 * ease.outCubic(sw);
        const thick = Math.max(1, 3.0 * (1 - sw));
        const a = (1 - smooth(0.35, 1.0, sw)) * 0.92;
        const col = sw < 0.25 ? C[4] : sw < 0.6 ? C[3] : C[2];
        const steps = Math.ceil(r * TAU * 1.25);
        for (let i = 0; i < steps; i++) {
          const g = (i / steps) * TAU;
          p.dot(Math.cos(g) * r, Math.sin(g) * r * sy, col, a);
          if (thick > 1.6) {
            p.dot(Math.cos(g) * (r - 1.4), Math.sin(g) * (r - 1.4) * sy, C[2], a * 0.65);
          }
        }
      }

      // Billowing ochre-sand dust clouds
      for (const q of clouds) {
        const u = (t - q.delay) / q.life;
        if (u <= 0 || u >= 1) continue;
        const dist = q.dist * ease.outQuart(u);
        const x = Math.cos(q.ang) * dist;
        const y = Math.sin(q.ang) * dist * sy;
        const r = q.r0 + (q.r1 - q.r0) * ease.outCubic(u);
        const a = Math.sin(Math.min(1, u / 0.12) * Math.PI * 0.5) * (1 - smooth(0.28, 1.0, u)) * 0.46;
        const hot = u < 0.22 && q.inner;
        p.disc(x, y, r, (d, ang) => {
          if (hot && d < 0.55) return K[2];
          if (Math.sin(ang + 0.9) < -0.1 && d < 0.72) return q.bright;
          return d < 0.7 ? q.mid : q.shade;
        }, a);
      }

      // Flying dirt clods
      for (const c of clods) {
        const u = (t - c.delay) / c.life;
        if (u <= 0 || u >= 1) continue;
        const dist = c.dist * ease.outCubic(u);
        const lift = Math.sin(u * Math.PI) * c.arcH;
        const x = Math.cos(c.ang) * dist;
        const y = Math.sin(c.ang) * dist * sy - lift;
        const a = 1 - smooth(0.6, 1.0, u);
        if (c.size > 1.5) {
          p.dot(x, y, c.col, a);
          p.dot(x + 1, y, c.col, a);
          p.dot(x, y - 1, c.hi, a);
        } else {
          p.dot(x, y, c.col, a);
        }
      }

      // Jagged white-hot center core flash (localized hero burst)
      if (t < 0.21) {
        const u = t / 0.21;
        const r = (11 + 7 * ease.outExpo(Math.min(1, u / 0.22))) * (1 - smooth(0.26, 1.0, u));
        if (r > 0.8) {
          const pts = [];
          const spikes = 12;
          for (let i = 0; i < spikes; i++) {
            const a = (i / spikes) * TAU + 0.15;
            const jag = i % 2 === 0 ? 1.25 : 0.78;
            pts.push([Math.cos(a) * r * jag, Math.sin(a) * r * sy * jag]);
          }
          p.poly(pts, u < 0.32 ? K[2] : u < 0.65 ? K[1] : C[4], 1 - smooth(0.5, 1.0, u));
          p.ellipse(0, 0, r * 0.72, r * 0.72 * sy, u < 0.42 ? K[3] : K[2], 1 - smooth(0.45, 1.0, u));
        }
        if (t < 0.11) {
          const ru = t / 0.11;
          for (const ray of rays) {
            const L = ray.len * (0.55 + 0.45 * ease.outExpo(Math.min(1, ru * 2.5))) * (1 - ru * 0.45);
            p.line(0, 0, Math.cos(ray.ang) * L, Math.sin(ray.ang) * L * sy, (s) => (s < 0.55 ? K[3] : K[2]), 1 - ru);
          }
          sparkle(p, 0, 0, 16 * (1 - ru * 0.5), K[3], K[2], 0.52 * (1 - ru));
        }
      }

      // White-hot sparks flying out of center
      for (const s of sparks) {
        const u = (t - s.delay) / s.life;
        if (u <= 0 || u >= 1) continue;
        const d0 = s.dist * ease.outQuart(u);
        const d1 = Math.max(0, d0 - 4.5 * (1 - u));
        const x0 = Math.cos(s.ang) * d0, y0 = Math.sin(s.ang) * d0 * sy;
        const x1 = Math.cos(s.ang) * d1, y1 = Math.sin(s.ang) * d1 * sy;
        const a = 1 - smooth(0.45, 1.0, u);
        p.line(x1, y1, x0, y0, (k) => (k > 0.55 ? (u < 0.4 ? K[3] : K[2]) : K[0]), a);
      }

      const glowK = Math.exp(-t / 0.12);
      if (glowK > 0.03) {
        p.glow(0, 0, 30, K[2], 0.4 * glowK);
        p.glow(0, 0, 13, K[3], 0.4 * glowK);
      }
    },
  };
}
