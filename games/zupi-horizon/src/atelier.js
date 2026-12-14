import * as T from 'three';
import { rng } from './materials.js';
export function finishKit({
  spec,
  canvasMap,
  strip,
  block,
  line,
  shell,
  hood,
  ridge,
  belt,
  fascia,
  paint,
  chrome,
  trim,
  black,
  batch,
}) {
  const vinyl = new T.Group(),
    wing = new T.Group();
  shell.add(vinyl, wing);
  const ink = new T.MeshStandardMaterial({ color: '#161b22', roughness: 0.27, metalness: 0.34 });
  const ivory = new T.MeshStandardMaterial({ color: '#ede7d7', roughness: 0.39 });
  const carbonMap = canvasMap(128, 128, (g) => {
    for (let i = 0; i < 32; i++)
      for (let j = 0; j < 32; j++) {
        let x = i * 4,
          y = j * 4,
          t = (i + j) % 4 < 2;
        let a = g.createLinearGradient(x, y, x + (t ? 4 : 0), y + (t ? 0 : 4));
        a.addColorStop(0, t ? '#13171c' : '#2e323a');
        a.addColorStop(0.5, t ? '#30343b' : '#464d56');
        a.addColorStop(1, '#0e1114');
        g.fillStyle = a;
        g.fillRect(x, y, 4, 4);
      }
  });
  carbonMap.wrapS = carbonMap.wrapT = T.RepeatWrapping;
  carbonMap.repeat.set(3, 2);
  const carbon = new T.MeshStandardMaterial({
    map: carbonMap,
    roughness: 0.27,
    metalness: 0.44,
    side: T.DoubleSide,
  });
  const plate = canvasMap(768, 320, (g, w, h) => {
    g.fillStyle = '#10151f';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#efece5';
    g.fillRect(9, 9, 750, 302);
    g.fillStyle = '#171f24';
    g.fillRect(9, 9, 750, 76);
    g.fillStyle = '#bdff40';
    g.fillRect(9, 9, 32, 76);
    g.fillStyle = 'white';
    g.font = 'italic 900 51px sans-serif';
    g.fillText('ZUPI   /   HORIZON', 67, 65, 620);
    g.fillStyle = '#10151a';
    g.font = 'italic 900 224px sans-serif';
    g.fillText({ vela: '07', bruma: '24', rayo: '88' }[spec.id], 85, 272, 385);
    for (let i = 0; i < 3; i++) {
      let x = 447 + 87 * i;
      g.fillStyle = i === 2 ? '#547209' : '#18232b';
      g.beginPath();
      g.moveTo(x, 282);
      g.lineTo(x + 65, 110);
      g.lineTo(x + 133, 110);
      g.lineTo(x + 68, 282);
      g.fill();
    }
  });
  const doorMat = new T.MeshStandardMaterial({ map: plate, roughness: 0.37, side: T.DoubleSide });
  const start = -2.25,
    end = -0.89;
  for (let s of [-1, 1]) {
    // Each band follows the hood, cabin and rear-deck station data.
    for (let [lo, hi, m] of [
      [0.013, 0.126, ink],
      [0.139, 0.152, ivory],
    ]) {
      for (let [a, b] of [
        [start, end],
        [1.76, 2.218],
      ]) {
        strip(
          28,
          3,
          (u, v) => {
            const z = a + (b - a) * u,
              x = lo + (hi - lo) * v;
            const p = hood(z, (s * x) / (belt(z) * 0.904));
            p[1] += 0.0045;
            return p;
          },
          m,
          s < 0,
          vinyl,
        );
      }
      strip(
        18,
        3,
        (u, v) => {
          const z = -0.244 + 1.025 * u,
            x = lo + (hi - lo) * v;
          return [s * x, ridge(z) - 0.054 * (x / ridge(z, 2)) ** 2 + 0.003, z];
        },
        m,
        s < 0,
        vinyl,
      );
    }
    strip(
      10,
      3,
      (u, v) => {
        const z = (-u + 0.5) * s * 0.52 - 0.054;
        return [s * (belt(z) - 0.022 + 0.023 * v + 0.008), 0.473 + 0.204 * v, z];
      },
      doorMat,
      false,
      vinyl,
    );
    for (let j = 0; j < 2; j++)
      strip(
        28,
        2,
        (u, v) => {
          const z = -0.846 + u * 1.689;
          const y = 0.184 + 0.098 * j + v * (j ? 0.014 : 0.075) + 0.058 * u * u;
          const x = belt(z) * (0.959 + 0.026 * u ** 5 + 0.006 * j + 0.004 * v);
          return [s * x, y, z];
        },
        j ? ivory : ink,
        s > 0,
        vinyl,
      );
    // Slotted bonnet outlets and sculpted lower sill.
    for (let j = 0; j < 4; j++) {
      let z = -1.372 + j * 0.068;
      const points = [0.416, 0.49, 0.576].map((x) => {
        const p = hood(z, (s * x) / (belt(z) * 0.904));
        p[1] += 0.009;
        return p;
      });
      line(points, 0.014, black);
    }
    strip(
      12,
      2,
      (t, u) => [s * (0.899 + 0.089 * u + 0.047 * t * t), 0.148 - 0.032 * u + 0.027 * t, -0.946 + t * 1.908],
      carbon,
      s < 0,
    );
    // Triangular braces and end plates for the removable airfoil.
    for (let z of [1.759, 2.068])
      line(
        [
          [s * 0.578, 0.876, z],
          [s * 0.576, 1.012, 2.005],
          [s * 0.568, 1.139, 2.127],
        ],
        0.018,
        trim,
        wing,
      );
    const plate = block(s * 0.997, 1.18, 2.096, 0.022, 0.146, 0.333, carbon, wing);
    plate.rotation.x = -0.19;
    line(
      [
        [s * 1.009, 1.16, 1.953],
        [s * 1.009, 1.186, 2.07],
        [s * 1.009, 1.215, 2.244],
      ],
      0.008,
      paint,
      wing,
    );
    line(
      [
        [s * 0.849, 0.903, -0.653],
        [s * 0.986, 0.94, -0.671],
        [s * 1.151, 0.944, -0.682],
      ],
      0.008,
      chrome,
    );
  }
  for (let layer = 0; layer < 2; layer++)
    strip(
      18,
      8,
      (u, v) => {
        const x = 2 * u - 1;
        return [
          x,
          1.145 +
            0.034 * x * x +
            0.047 * v -
            0.014 * Math.sin(v * Math.PI) -
            layer * 0.026 * Math.sin(v * Math.PI),
          1.944 + v * 0.296 + 0.015 * x * x,
        ];
      },
      carbon,
      true,
      wing,
    );
  strip(
    32,
    3,
    (u, v) => {
      const t = 2 * u - 1;
      return fascia(-1, t * 0.987, 0.127 + v * 0.016, 0.049 + 0.049 * (1 - v));
    },
    carbon,
    true,
  );
  // Recessed honeycomb, with alternating cells instead of extra face geometry.
  const grill = canvasMap(512, 128, (g, w, h) => {
    g.fillStyle = '#06080a';
    g.fillRect(0, 0, w, h);
    for (let j = 0; j < 20; j++)
      for (let i = 0; i < 48; i++) {
        let x = i * 12 + (j % 2 ? 6 : 0),
          y = j * 10;
        g.beginPath();
        for (let k = 0; k < 6; k++) {
          let a = (Math.PI * k) / 3;
          g.lineTo(x + 6 * Math.sin(a), y + 6 * Math.cos(a));
        }
        g.closePath();
        g.strokeStyle = '#4b535d';
        g.lineWidth = 1.2;
        g.stroke();
      }
  });
  const grillMat = new T.MeshStandardMaterial({
    map: grill,
    roughness: 0.48,
    metalness: 0.45,
    side: T.DoubleSide,
  });
  strip(
    32,
    8,
    (t, v) =>
      fascia(-1, (t * 2 - 1) * (0.64 - 0.127 * v), 0.234 + v * (spec.id === 'rayo' ? 0.089 : 0.168), 0.024),
    grillMat,
    true,
  );
  batch(wing);
  batch(vinyl);
  return { vinyl, wing, ink, carbon };
}

export function runningGear(canvasMap) {
  const rand = rng(54);
  const ring = canvasMap(512, 512, (g, w, h) => {
    g.translate(256, 256);
    const c = g.createRadialGradient(0, 0, 161, 0, 0, 256);
    for (const [where, value] of [
      [0, '#0b0c0d'],
      [0.29, '#1d2022'],
      [0.55, '#25272a'],
      [0.91, '#101111'],
      [1, '#242528'],
    ])
      c.addColorStop(where, value);
    g.fillStyle = c;
    g.fillRect(-256, -256, 512, 512);
    for (let i = 0; i < 160; i++) {
      g.rotate(Math.PI / 80);
      g.fillStyle = i % 4 ? '#4a4b4d' : '#777779';
      g.fillRect(-1, -239, 1, 7);
    }
    for (const name of ['Z U P I    S P O R T', '265 / 35    ZR 20']) {
      g.save();
      g.fillStyle = '#cecbbf';
      g.textAlign = 'center';
      g.font = '900 22px sans-serif';
      g.rotate(-name.length * 0.044 + 0.044);
      for (const letter of name) {
        g.fillText(letter, 0, -203);
        g.rotate(0.088);
      }
      g.restore();
      g.rotate(Math.PI);
    }
    for (const r of [191, 196, 226, 229]) {
      g.strokeStyle = '#595959';
      g.lineWidth = 1.5;
      g.beginPath();
      g.arc(0, 0, r, 0, Math.PI * 2);
      g.stroke();
    }
  });
  const brake = canvasMap(384, 384, (g, w, h) => {
    g.translate(192, 192);
    for (let i = 192; i > 0; i--) {
      const f = Math.round(85 + rand() * 65);
      g.fillStyle = 'rgb(' + f + ',' + f + ',' + (f + 2) + ')';
      g.beginPath();
      g.arc(0, 0, i, 0, Math.PI * 2);
      g.fill();
    }
    for (let i = 0; i < 25; i++) {
      g.rotate((Math.PI * 2) / 25);
      for (let j = 0; j < 3; j++) {
        g.fillStyle = '#16171b';
        g.beginPath();
        g.arc(j * 8, 124 + j * 23, 4.7, 0, Math.PI * 2);
        g.fill();
      }
    }
  });
  return {
    side: new T.MeshStandardMaterial({ map: ring, roughness: 0.72 }),
    disc: new T.MeshStandardMaterial({ map: brake, metalness: 0.62, roughness: 0.39 }),
  };
}
