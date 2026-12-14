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
export function groundTexture(type) {
  const road = type === 'road',
    grass = type === 'grass',
    random = rng(774),
    f = noise(251);
  return painted(512, road ? 1024 : 512, (g, w, h) => {
    const raw = g.createImageData(w, h),
      p = raw.data;
    for (let i = 0; i < w * h; i++) {
      let x = i % w,
        y = Math.floor(i / w),
        u = x / w,
        v = y / h;
      const stone =
        f(u * 16, v * 16, 16) * 10 +
        f(u * 64, v * 64, 64) * 9 +
        f(u * 256, v * 256, 256) * 16 +
        (random() - 0.5) * 36;
      const patch = f(u * 4, v * 4, 4) + 0.48 * f(u * 8, v * 8, 8);
      const axle = Math.min(
        Math.abs(u - 0.173),
        Math.abs(u - 0.323),
        Math.abs(u - 0.677),
        Math.abs(u - 0.827),
      );
      let channel = road
        ? 8 * patch + stone - 12 * Math.exp(-780 * axle ** 2) + 12 * Math.exp(-Math.min(u, 1 - u) * 30)
        : stone + 47 * patch;
      const base = road ? [64, 65, 66] : grass ? [151 + patch * 37, 144, 88 - patch * 7] : [160, 135, 102];
      for (let j = 0; j < 3; j++) p[4 * i + j] = base[j] + channel;
      p[4 * i + 3] = 255;
    }
    g.putImageData(raw, 0, 0);
    if (road) {
      for (let j = 0; j < 11; j++) {
        let x = random() * w,
          y = random() * h;
        g.beginPath();
        g.moveTo(x, y);
        for (let i = 0; i < 13; i++) g.lineTo((x += random() * 13 - 5), (y += random() * 12));
        g.strokeStyle = '#1515115a';
        g.lineWidth = 0.4 + random();
        g.stroke();
      }
      for (let i = 0; i < 5800; i++) {
        let x = random() ** 3 * 40;
        g.fillStyle = random() > 0.5 ? '#b8a38267' : '#29242191';
        g.fillRect(random() < 0.5 ? x : w - x, random() * h, random() * 2, random() * 1.5);
      }
    } else if (grass) {
      for (let i = 0; i < 31000; i++) {
        let x = random() * w,
          y = random() * h;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + random() * 5 - 2, y - random() * 5);
        g.strokeStyle = random() < 0.5 ? '#422e1770' : '#fffcae6d';
        g.stroke();
      }
    }
  });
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
        for (let j = 0; j < 210; j++) {
          let x = (rand() - 0.5) * 208,
            l = rand() ** 2 * 755 + 70;
          g.beginPath();
          g.moveTo(x, 10);
          g.quadraticCurveTo(x, -l * 0.5, x * 1.65 + rand() * 138 - 69, -l);
          g.lineWidth = 1 + rand() * 6;
          g.strokeStyle = ['#7b723c', '#9f8c56', '#acad61', '#555730', '#baa377'][j % 5];
          g.stroke();
        }
      } else {
        let slender = k === 2,
          tx = (rand() - 0.5) * 33;
        branch(0, 14, tx, -556, slender ? 16 : 21);
        branch(2, 0, tx * 0.7, -225, slender ? 23 : 30);
        let groups = [];
        for (let j = 0; j < (slender ? 160 : 65); j++) {
          const a = rand() * Math.PI * 2,
            r = Math.sqrt(rand()),
            y = slender ? -rand() * 864 - 72 : -670 + Math.sin(a) * r * (k === 0 ? 135 : 207);
          let x = slender ? (rand() - 0.5) * 260 * (1 + y / 1024) ** 0.55 : Math.cos(a) * r * 184;
          if (!slender && j % 3 === 0) branch(tx, -340 - rand() * 135, x, y, 6 + rand() * 6);
          groups.push({ x, y, r: slender ? 20 + rand() * 26 : 34 + rand() * 32 });
        }
        groups.sort((a, b) => b.y - a.y);
        for (let { x, y, r } of groups) {
          let lum = 13 + rand() * 11 - (7 * x) / 256;
          for (let j = 0; j < 17; j++) {
            const a = rand() * 6.28,
              dx = x + Math.sin(a) * r * 0.77,
              dy = y + Math.cos(a) * r;
            const light = lum + rand() * 9 - ((dy - y) / r) * 10;
            g.fillStyle = 'hsl(' + (slender ? 95 : 76 + rand() * 17) + ',30%,' + light + '%)';
            g.beginPath();
            g.ellipse(dx, dy, r * 0.29, r * 0.48, rand(), 0, 6.29);
            g.fill();
            for (let m = 0; m < 36; m++) {
              const px = dx + (rand() - 0.5) * r * 0.94,
                py = dy + (rand() - 0.5) * r * 1.35;
              g.fillStyle =
                'hsl(' + (slender ? 96 : 74 + rand() * 23) + ',32%,' + (light + rand() * 13 - 5) + '%)';
              g.fillRect(px, py, 1 + rand() * 5, 3 + rand() * 8);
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
