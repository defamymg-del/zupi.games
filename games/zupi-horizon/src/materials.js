import * as T from 'three';
import { clamp } from './world.js';
export function rng(seed) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}
export function painted(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.anisotropy = 4;
  return map;
}
export function noise(seed) {
  const random = rng(seed),
    grid = Float32Array.from({ length: 65536 }, () => random() - 0.5);
  return (x, y, n = 256) => {
    let i = Math.floor(x),
      j = Math.floor(y),
      u = x - i,
      v = y - j;
    u *= u * (3 - 2 * u);
    v *= v * (3 - 2 * v);
    const a = i & (n - 1),
      b = (i + 1) & (n - 1),
      r = (j & (n - 1)) * 256,
      s = ((j + 1) & (n - 1)) * 256;
    return (
      (grid[r + a] * (1 - u) + grid[r + b] * u) * (1 - v) + (grid[s + a] * (1 - u) + grid[s + b] * u) * v
    );
  };
}
export function skyNoise() {
  const f = noise(936);
  const map = painted(512, 512, (g, w, h) => {
    const raw = g.createImageData(w, h);
    for (let i = 0; i < w * h; i++) {
      let x = (i % w) / w,
        y = Math.floor(i / w) / h,
        val = 0.5;
      for (let k = 4; k <= 256; k *= 2) val += f(x * k, y * k, k) * 0.66 * (4 / k) ** 0.73;
      raw.data[i * 4] = clamp(val, 0, 1) * 255;
      raw.data[i * 4 + 3] = 255;
    }
    g.putImageData(raw, 0, 0);
  });
  map.colorSpace = T.NoColorSpace;
  return map;
}
// Reflections are evaluated on moving surfaces. This low-cost sky probe is
// independent of the visible sky dome so no extra six-face world pass is needed.
export function reflectionProbe() {
  const random = rng(36);
  const tex = painted(1024, 512, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, 0, h);
    for (let [t, col] of [
      [0, '#608db7'],
      [0.31, '#afcce3'],
      [0.45, '#fff2dc'],
      [0.5, '#eddabe'],
      [0.501, '#696256'],
      [0.58, '#474643'],
      [1, '#151921'],
    ])
      grad.addColorStop(t, col);
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 210; i++) {
      let x = random() * w,
        y = 254 - random() * random() * 68;
      g.fillStyle = i % 3 ? '#1e2b2b' : '#394143';
      g.beginPath();
      g.ellipse(x, y + 17, 3 + random() * 19, 7 + random() * 21, 0, 0, Math.PI * 2);
      g.fill();
      g.fillRect(x - 2, y + 5, 4, 268 - y);
    }
    for (let i = 0; i < 14; i++) {
      g.fillStyle = i % 2 ? '#f9eee2' : '#131e28';
      g.fillRect(random() * w, 211 + random() * 40, 19 + random() * 82, 2 + random() * 8);
    }
  });
  tex.mapping = T.EquirectangularReflectionMapping;
  return tex;
}
export function foliageAtlas() {
  const rand = rng(895);
  const map = painted(2048, 1024, (g, w, h) => {
    // Two stone pines, a cypress and a patch of rosemary and dry grasses.
    for (let k = 0; k < 4; k++) {
      g.save();
      g.beginPath();
      g.rect(k * 512, 0, 512, 1024);
      g.clip();
      g.translate(k * 512 + 256, 1013);
      function branch(x, y, tx, ty, width) {
        g.beginPath();
        g.moveTo(x, y);
        g.quadraticCurveTo(x + (tx - x) * 0.35, y + (ty - y) * 0.78, tx, ty);
        g.strokeStyle = '#423426';
        g.lineWidth = width;
        g.lineCap = 'round';
        g.stroke();
        g.strokeStyle = '#8c7254';
        g.lineWidth = width * 0.25;
        g.stroke();
      }
      if (k === 3) {
        // Low rosemary, seed heads and individually tapered straw.
        for (let i = 0; i < 380; i++) {
          const x = (rand() - 0.5) * 298,
            dx = x * 0.39 + rand() * 105 - 52,
            top = -(90 + rand() ** 1.8 * 830) * (1 - 0.0018 * Math.abs(x));
          let hue = rand() * 29 + 52;
          g.beginPath();
          g.moveTo(x, 25);
          g.quadraticCurveTo(x + dx * 0.22, top * 0.6, x + dx, top);
          g.quadraticCurveTo(x + dx * 0.18 - 6, top * 0.6, x - 12, 25);
          g.fillStyle = 'hsl(' + hue + ',37%,' + (18 + rand() * 38) + '%)';
          g.fill();
          if (i % 5 === 1) {
            g.fillStyle = i % 3 ? '#dfc483' : '#cfac58';
            for (let j = 0; j < 7; j++) {
              g.beginPath();
              g.ellipse(
                x + dx + (j % 2 ? 7 : -7) - dx * j * 0.018,
                top + j * 10,
                5,
                14,
                dx * 0.002 + (j % 2 ? 0.58 : -0.58),
                0,
                Math.PI * 2,
              );
              g.fill();
            }
          }
        }
      } else {
        const slender = k === 2,
          tx = (rand() - 0.5) * 32;
        branch(0, 14, tx, -590, slender ? 16 : 21);
        branch(2, 0, tx * 0.7, -235, slender ? 23 : 30);
        const groups = [];
        for (let j = 0; j < (slender ? 30 : 17); j++) {
          const x = slender ? (rand() - 0.5) * 96 : (j / 16 - 0.5) * 364;
          const y = slender ? -112 - j * 27 : -780 + (k ? 186 : 112) * (x / 185) ** 2 + rand() * 101;
          const breadth = slender ? 76 * (1 + y / 1050) : 42;
          const stem = slender ? y + 145 : -270 - rand() * 186;
          branch(tx, stem, x * 0.84, y + 79, slender ? 5 : 7 + rand() * 6);
          for (let a = 0; a < 6; a++) {
            const cx = slender ? x * 0.35 + (rand() - 0.5) * breadth * 2 : x + (rand() - 0.5) * 60;
            const cy = y - rand() * (slender ? 40 : 78);
            branch(x * 0.84, y + 79, cx, cy, 3 + rand() * 3);
            groups.push({ cx, cy, r: breadth * 0.35 + 17 + rand() * 17 });
          }
        }
        groups.sort((a, b) => b.cy - a.cy);
        for (const { cx, cy, r } of groups) {
          const hue = (slender ? 103 : 82) + rand() * 17;
          const light = 14 + rand() * 11 - (5 * cx) / 256 + (slender ? 0 : Math.max(0, -cy - 675) * 0.049);
          for (let t = 0; t < 45; t++) {
            let a = rand() * Math.PI * 2,
              d = Math.sqrt(rand()),
              x = cx + Math.cos(a) * d * r * 0.82,
              y = cy + Math.sin(a) * d * r;
            let l = light - ((y - cy) / r) * 10 + rand() * 7;
            for (let q = 0; q < 14; q++) {
              const u = x + (rand() - 0.5) * 28,
                v = y + (rand() - 0.5) * 22;
              g.fillStyle =
                'hsl(' +
                Math.floor(hue - 11 * rand()) +
                ',33%,' +
                Math.max(7, Math.round(l + rand() * 15 - 9)) +
                '%)';
              g.beginPath();
              g.ellipse(u, v, 1.9 + rand() * 3.5, 4 + rand() * 7, rand() * 2.2 - 1.1, 0, Math.PI * 2);
              g.fill();
            }
          }
        }
      }
      g.restore();
    }
  });
  map.anisotropy = 1;
  return map;
}
export function shadowTexture() {
  return painted(64, 64, (ctx, w, h) => {
    let a = ctx.createRadialGradient(32, 32, 1, 32, 32, 32);
    a.addColorStop(0, '#15131be8');
    a.addColorStop(0.52, '#1c170e70');
    a.addColorStop(1, '#17161300');
    ctx.fillStyle = a;
    ctx.fillRect(0, 0, w, h);
  });
}
