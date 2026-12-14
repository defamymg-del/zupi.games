import { painted, rng, noise } from './materials.js';
import { clamp } from './world.js';

// Offline sources for the three driving surfaces. Tile across boundaries when
// drawing a stone, grass blade or fracture, including in the corners.
function tiled(w, h, x, y, margin, draw) {
  const u = ((x % w) + w) % w,
    v = ((y % h) + h) % h;
  draw(u, v);
  const a = u < margin ? w : u > w - margin ? -w : 0,
    b = v < margin ? h : v > h - margin ? -h : 0;
  if (a) draw(u + a, v);
  if (b) draw(u, v + b);
  if (a && b) draw(u + a, v + b);
}
function grit(ctx, x, y, r, s, shade) {
  ctx.fillStyle = 'rgba(28,19,14,.34)';
  ctx.beginPath();
  ctx.ellipse(x + 0.27 * r, y + 0.31 * r, r * 1.1, r * 0.74, s, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = shade;
  ctx.beginPath();
  ctx.ellipse(x, y, r, r * 0.66, s, 0, Math.PI * 2);
  ctx.fill();
  if (r > 1.5) {
    ctx.fillStyle = '#ffeed840';
    ctx.beginPath();
    ctx.ellipse(x - 0.12 * r, y - 0.32 * r, r * 0.62, r * 0.21, s, 0, Math.PI * 2);
    ctx.fill();
  }
}
function splits(g, w, h, r) {
  // Broken tar repairs, with narrower cracks diverging to the sides.
  function split(x, y, angle, n, breadth) {
    let a = angle;
    const path = [[x, y]];
    for (let j = 0; j < n; j++) {
      a += 0.68 * (r() - 0.5) + 0.22 * (angle - a);
      const d = 1.6 + r() * 7;
      x += Math.cos(a) * d + (r() - 0.5) * 3;
      y += Math.sin(a) * d + (r() - 0.5) * 3;
      path.push([x, y]);
      if (n > 17 && j > 3 && r() < 0.07)
        split(x, y, a + (r() > 0.5 ? 1 : -1) * (0.5 + r()), 6 + Math.floor(r() * 11), breadth * 0.43);
    }
    for (const ox of [-w, 0, w])
      for (const oy of [-h, 0, h]) {
        g.beginPath();
        for (let i = 0; i < path.length; i++) {
          const [x, y] = path[i];
          if (!i) g.moveTo(x + ox, y + oy);
          else g.lineTo(x + ox, y + oy);
        }
        for (const [color, factor] of [
          ['#180f0944', 2.45],
          ['#19191bc4', 1],
          ['#0b0c0eb0', 0.38],
        ]) {
          g.lineWidth = factor * breadth;
          g.strokeStyle = color;
          g.stroke();
        }
      }
  }
  g.lineJoin = 'round';
  g.lineCap = 'round';
  for (let i = 0; i < 27; i++)
    split(r() * w, r() * h, Math.PI * (0.18 + r() * 0.62), 8 + Math.floor(r() * 42), 0.72 + 1.6 * r() ** 3);
}

export function groundTexture(type) {
  const grass = type === 'grass',
    road = type === 'road',
    f = noise(751),
    r = rng(road ? 516 : grass ? 864 : 174);
  return painted(1024, road ? 2048 : 1024, (g, w, h) => {
    const raw = g.createImageData(w, h),
      p = raw.data;
    const period = (u, v, n) => f(u * n, v * n, n);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const i = 4 * (x + y * w),
          u = x / w,
          v = y / h;
        const macro = period(u, v, 4) + 0.56 * period(u, v, 8) + 0.39 * period(u, v, 16);
        const medium = period(u, v, 32) + 0.61 * period(u, v, 64);
        const fleck = period(u, v, 256) + 0.69 * period(u * 2, v * 2, 256) + 0.46 * period(u, v, 128);
        const fine = (r() - 0.5) * 32;
        const lateral = u + period(u, v, 8) * 0.005 + medium * 0.002;
        const track = Math.min(...[0.179, 0.321, 0.679, 0.821].map((c) => Math.abs(lateral - c)));
        const edge = Math.min(u, 1 - u);
        let red, green, blue;
        if (road) {
          const trackWear = Math.exp(-880 * track * track) * (0.84 + 0.53 * macro);
          const side = Math.exp(-24 * edge);
          const mineral = 21 * fleck + fine + 10 * medium;
          const seams = 7 * Math.exp(-420 * Math.abs(lateral - 0.5));
          const tone = 76 + mineral + 20 * macro - 17 * trackWear + side * 22 - seams;
          red = tone + side * 13;
          green = tone + 1 + side * 5;
          blue = tone + 3 - side * 9;
        } else if (grass) {
          const straw = clamp(0.37 + 1.1 * macro + 0.39 * medium + 0.18 * fleck, 0, 1);
          const m = 35 * medium + 25 * fleck + fine + 18 * macro;
          red = 75 + straw * 102 + m;
          green = 91 + straw * 56 + m;
          blue = 41 + straw * 34 + m * 0.78;
        } else {
          const tyre = Math.exp(-790 * track * track),
            buildup = Math.exp(-7000 * (track - 0.037) ** 2);
          const rock = 22 * medium + 23 * fleck + fine;
          const t = rock + 35 * macro - 17 * tyre + 8 * buildup;
          red = 164 + t;
          green = 133 + t + macro * 15;
          blue = 97 + t + macro * 24;
        }
        p[i] = red;
        p[i + 1] = green;
        p[i + 2] = blue;
        p[i + 3] = 255;
      }
    g.putImageData(raw, 0, 0);
    if (grass) {
      for (let i = 0; i < 38000; i++) {
        const a = r() * 6.283,
          x = r() * w,
          y = r() * h,
          scale = 0.48 + r() ** 2;
        const color =
          period(x / w, y / h, 4) + r() * 0.5 > 0.4
            ? ['#ffdc899c', '#bb9e53b4', '#594b29ae']
            : ['#ced4739a', '#989e4cbe', '#28321ba1'];
        for (let j = 0; j < 6; j++) {
          const l = scale * (2 + r() * 10),
            d = a + (r() - 0.5) * 2.8,
            dx = l * Math.cos(d),
            dy = l * Math.sin(d);
          const t = 1.25 * r() + 0.48;
          tiled(w, h, x + r() * 6, y + r() * 6, 19, (u, v) => {
            g.fillStyle = color[j % 3];
            g.beginPath();
            g.moveTo(u, v);
            g.lineTo(u + dx * 0.53 + t, v + dy * 0.43 - t);
            g.lineTo(u + dx, v + dy);
            g.lineTo(u + dx * 0.48, v + dy * 0.52);
            g.fill();
          });
        }
      }
    } else {
      if (road) splits(g, w, h, r);
      const palette = road
        ? ['#989493aa', '#b7b3a68a', '#13161d9d', '#4b4c4fc1', '#282730be']
        : ['#af8768', '#dcc7a9', '#d6ba91', '#796551', '#aa927b'];
      for (let i = 0; i < (road ? 47000 : 25000); i++) {
        const y = r() * h,
          edge = road && i < 16800;
        let x = edge ? r() ** 3 * w * 0.09 : r() * w;
        if (edge && i % 2) x = w - x;
        const s = r() * 6.28,
          rad = road ? (edge ? 0.53 + 2.35 * r() ** 3 : 0.46 + 1.08 * r() ** 2) : 0.5 + 3.45 * r() ** 5;
        tiled(w, h, x, y, 8, (x, y) => grit(g, x, y, rad, s, palette[i % palette.length]));
      }
    }
  });
}
