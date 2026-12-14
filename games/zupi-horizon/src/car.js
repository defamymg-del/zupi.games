import { rubber } from './finishes.js';
import { cockpit } from './cockpit.js';
import { finishKit, runningGear } from './atelier.js';
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { clamp } from './world.js';
const V = T.Vector3,
  PI = Math.PI,
  mix = (a, b, t) => a + (b - a) * t;
const standard = (color, metalness = 0, roughness = 0.55) =>
  new T.MeshStandardMaterial({ color, metalness, roughness });
function canvasMap(w, h, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext('2d'), w, h);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  return map;
}
function batch(group) {
  group.updateMatrixWorld(true);
  const sets = new Map();
  for (const m of [...group.children]) {
    if (!m.isMesh) continue;
    const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    g.applyMatrix4(m.matrix);
    if (!g.attributes.uv)
      g.setAttribute('uv', new T.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    if (!sets.has(m.material)) sets.set(m.material, []);
    sets.get(m.material).push(g);
    group.remove(m);
    m.geometry.dispose();
  }
  for (const [mat, gs] of sets) {
    const m = new T.Mesh(mergeGeometries(gs), mat);
    m.castShadow = !mat.transparent;
    m.receiveShadow = true;
    group.add(m);
    gs.forEach((g) => g.dispose());
  }
}
// Cubic interpolation through measured longitudinal stations (metres).
function profile(rows) {
  return (z, k = 1) => {
    let i = 0;
    while (i < rows.length - 2 && rows[i + 1][0] < z) i++;
    const b = rows[i],
      c = rows[i + 1],
      a = rows[i - 1] || b,
      d = rows[i + 2] || c;
    const h = c[0] - b[0],
      t = clamp((z - b[0]) / h, 0, 1);
    return (
      mix(b[k], c[k], t * t * (3 - 2 * t)) +
      t * (1 - t) * h * (((1 - t) * (c[k] - a[k])) / (c[0] - a[0]) - (t * (d[k] - b[k])) / (d[0] - b[0]))
    );
  };
}
// Shared wheelbase, independent cabin, shoulders and bumpers for the three builds.
export function vehicle(spec, color = spec.color, traffic = false) {
  const rally = spec.id === 'bruma',
    electric = spec.id === 'rayo',
    detail = !traffic;
  const root = new T.Group(),
    body = new T.Group(),
    shell = new T.Group();
  root.add(body);
  body.add(shell);
  shell.position.y = -0.72;
  const paint = new T.MeshPhysicalMaterial({
    color,
    metalness: 0.55,
    roughness: 0.24,
    clearcoat: 1,
    clearcoatRoughness: 0.061,
  });
  const dark = standard('#101318', 0.08, 0.76),
    trim = standard('#1d232c', 0.48, 0.29),
    chrome = standard('#bbc1c9', 0.86, 0.24),
    black = standard('#070a0d', 0.25, 0.36),
    rotor = standard('#656974', 0.55, 0.45);
  const glass = new T.MeshPhysicalMaterial({
    color: '#28415c',
    metalness: 0.37,
    roughness: 0.1,
    clearcoat: 1,
    transparent: detail,
    opacity: detail ? 0.76 : 1,
    side: T.FrontSide,
  });
  const head = standard('#ddf2ff'),
    rear = standard('#cf0613'),
    back = standard('#343843');
  head.emissive.set('#caf1ff');
  rear.emissive.set('#ff0011');
  back.emissive.set('#e5faff');
  let plateMap, plateText;
  function setPlate(value = 'ZUPI') {
    if (!plateMap || value === plateText) return;
    plateText = value;
    const g = plateMap.image.getContext('2d');
    g.fillStyle = '#11151c';
    g.fillRect(0, 0, 384, 94);
    g.fillStyle = '#bdff41';
    g.fillRect(0, 0, 13, 94);
    g.strokeStyle = '#808994';
    g.lineWidth = 4;
    g.strokeRect(3, 3, 378, 88);
    for (const x of [23, 365]) {
      g.fillStyle = '#b9bfc4';
      g.beginPath();
      g.arc(x, 47, 5, 0, PI * 2);
      g.fill();
    }
    g.fillStyle = 'white';
    g.font = 'bold 72px sans-serif';
    g.textAlign = 'center';
    g.fillText(value, 194, 74, 318);
    plateMap.needsUpdate = true;
  }
  const rims = standard('#bbc1c9', 0.79, 0.25);
  const caliper = standard('#eb3b19', 0.22, 0.33);
  function mesh(geo, mat, parent = shell) {
    const m = new T.Mesh(geo, mat);
    parent.add(m);
    m.castShadow = m.receiveShadow = true;
    return m;
  }
  function block(x, y, z, w, h, d, mat, parent = shell) {
    const m = mesh(new T.BoxGeometry(w, h, d), mat, parent);
    m.position.set(x, y, z);
    return m;
  }
  function ell(x, y, z, w, h, d, mat, parent = shell) {
    const m = mesh(new T.SphereGeometry(1, detail ? 16 : 8, detail ? 8 : 4), mat, parent);
    m.position.set(x, y, z);
    m.scale.set(w, h, d);
    return m;
  }
  function line(points, r, mat, parent = shell) {
    return mesh(
      new T.TubeGeometry(
        new T.CatmullRomCurve3(points.map((p) => new V(...p))),
        detail ? Math.max(3, points.length * 2) : Math.max(2, points.length - 1),
        r,
        detail ? 6 : 4,
        false,
      ),
      mat,
      parent,
    );
  }
  function strip(n, m, sample, mat, flip = false, parent = shell) {
    const g = new T.BufferGeometry(),
      p = [],
      uv = [],
      ix = [];
    for (let i = 0; i <= n; i++)
      for (let j = 0; j <= m; j++) {
        p.push(...sample(i / n, j / m));
        uv.push(i / n, j / m);
        if (i * j) {
          let a = (i - 1) * (m + 1) + j - 1,
            b = a + m + 1;
          if (flip) ix.push(a, a + 1, b, b, a + 1, b + 1);
          else ix.push(a, b, a + 1, b, b + 1, a + 1);
        }
      }
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    g.setIndex(ix);
    g.computeVertexNormals();
    return mesh(g, mat, parent);
  }
  function axial(x, y, z, r, w, mat, parent = shell, axis = 'x', segments = 32) {
    let m = mesh(new T.CylinderGeometry(r, r, w, segments), mat, parent);
    m.position.set(x, y, z);
    if (axis === 'x') m.rotation.z = PI / 2;
    else m.rotation.x = PI / 2;
    return m;
  }
  const belt = profile([
    [-2.25, 0.815, 0.548, 0.58],
    [-2.1, 0.944, 0.65, 0.66],
    [-1.85, 0.984, 0.785, 0.715],
    [-1.38, 1.005, 0.852, 0.764],
    [-0.91, 0.956, 0.818, 0.801],
    [-0.25, 0.939, 0.813, 0.809],
    [0.55, 0.96, 0.85, 0.835],
    [1.35, 1.042, 0.931, 0.857],
    [1.85, 1.008, 0.91, 0.884],
    [2.05, 0.986, 0.893, 0.874],
    [2.15, 0.948, 0.872, 0.878],
    [2.22, 0.842, 0.821, 0.869],
  ]);
  const top = profile([
    [-1.12, 0.777, 0.808],
    [-0.91, 0.898, 0.77],
    [-0.34, 1.213, 0.678],
    [0.02, 1.296, 0.65],
    [0.55, 1.29, 0.654],
    [0.87, 1.239, 0.66],
    [1.38, rally ? 1.13 : 1.04, 0.723],
    [1.79, 0.889, 0.788],
  ]);
  const ridge = (z, k = 1) =>
    top(z, k) + (k === 1 ? (rally ? 0.123 : electric ? 0.037 : 0) * Math.sin((PI * (z + 1.12)) / 2.91) : 0);
  const shoulder = (z, u) =>
    belt(z, 3) + (belt(z, 2) - belt(z, 3)) * Math.pow(u, 3) + 0.014 * Math.sin(PI * u);
  const hood = (z, u) => [u * belt(z) * 0.904, shoulder(z, Math.abs(u)), z];
  // Keep the cabin open so the dashboard is visible from the driver's eye point.
  for (let [a, b] of [
    [-2.25, -0.89],
    [1.48, 2.22],
  ])
    strip(detail ? 21 : 8, 16, (t, u) => hood(mix(a, b, t), 2 * u - 1), paint);
  const cut = (z) => Math.abs(Math.abs(z) - 1.38);
  const arch = (z) => (cut(z) < 0.41 ? 0.359 + Math.sqrt(0.41 ** 2 - cut(z) ** 2) : 0.145);
  const knots = [-2.25, -2.16, -2.1, -1.98, -1.87];
  for (const z of [-1.38, 1.38]) {
    knots.push(z - 0.44, z - 0.412);
    for (let j = 0; j <= 24; j++) knots.push(z - 0.41 * Math.cos((PI * j) / 24));
    knots.push(z + 0.412, z + 0.44);
    if (z < 0) knots.push(-0.83, -0.65, -0.42, -0.18, 0.13, 0.43, 0.62, 0.75, 0.88);
  }
  knots.push(1.9, 2, 2.08, 2.14, 2.185, 2.22);
  for (const s of [-1, 1]) {
    const panel = (z, t) => {
      const w = belt(z),
        h = belt(z, 2),
        lo = arch(z),
        f = clamp((cut(z) - 0.4) * 4, 0, 1);
      const p = [
        [0.904, h],
        [0.947, h - 0.008],
        [0.982, h - 0.029],
        [0.996, h - 0.058],
        [1, mix(h - 0.058, lo, 0.2)],
        [1 - 0.023 * f, mix(h - 0.058, lo, 0.57)],
        [1 - 0.062 * f, mix(h - 0.058, lo, 0.9)],
        [0.994 - 0.04 * f, lo],
        [0.86, lo],
      ];
      const [x, y] = p[Math.round(t * 8)];
      return [s * x * w, y, z];
    };
    strip(knots.length - 1, 8, (t, v) => panel(knots[Math.round(t * (knots.length - 1))], v), paint, s < 0);
    for (let axle of [-1.38, 1.38]) {
      const lip = Array.from({ length: 21 }, (_, j) => {
        let z = axle - 0.41 * Math.cos((j * PI) / 20);
        return [s * belt(z) * 0.996, 0.36 + 0.41 * Math.sin((j * PI) / 20), z];
      });
      line(lip, 0.013, rally ? trim : paint);
      strip(
        detail ? 24 : 12,
        1,
        (t, v) => [s * (0.55 + 0.43 * v), 0.353 + 0.407 * Math.sin(t * PI), axle - 0.407 * Math.cos(t * PI)],
        dark,
        s > 0,
      );
    }
    strip(
      24,
      2,
      (t, u) => {
        const z = mix(-1.12, 1.79, t);
        return hood(z, s * (0.63 + 0.37 * u));
      },
      paint,
      s < 0,
    );
    const canopy = (z, u) => [ridge(z, 2) * u, ridge(z) - 0.054 * u * u, z];
    const windowEdge = (z) => [s * belt(z) * 0.891, belt(z, 2) + 0.002, z];
    for (let [a, b, mat] of [
      [-1.12, -0.245, glass],
      [-0.245, 0.782, paint],
      [0.782, 1.79, glass],
    ]) {
      strip(detail ? 12 : 5, 6, (t, u) => canopy(mix(a, b, t), s * u), mat, s < 0);
    }
    const corner = (z, t) => canopy(z, s).map((v, i) => mix(v, windowEdge(z)[i], t));
    for (let [a, b, mat] of [
      [-1.12, -0.925, paint],
      [-0.925, 0.55, glass],
      [0.55, 0.614, trim],
      [0.614, 1.208, glass],
      [1.208, 1.79, paint],
    ]) {
      strip(detail ? 12 : 6, 2, (t, u) => corner(mix(a, b, t), u), mat, s < 0);
    }
    const edge = (a, b, t) => Array.from({ length: 13 }, (_, j) => corner(mix(a, b, j / 12), t));
    line(edge(-1.1, 1.77, 0), 0.032, paint);
    line(edge(-0.926, 1.21, 0.99), 0.016, trim);
    line(
      [
        [s * 0.82, 0.824, -0.76],
        [s * 0.987, 0.906, -0.671],
        [s * 1.04, 0.932, -0.675],
      ],
      0.027,
      trim,
    );
    ell(s * 1.055, 0.95, -0.675, 0.152, 0.066, 0.094, paint);
    ell(s * 1.055, 0.946, -0.623, 0.131, 0.054, 0.049, trim);
    // Lower sill, brake ducts, door shut lines and flush handle.
    line(
      [
        [s * 0.905, 0.165, -0.99],
        [s * 0.932, 0.135, -0.61],
        [s * 0.946, 0.129, 0.45],
        [s * 0.976, 0.161, 0.985],
      ],
      0.042,
      trim,
    );
    if (detail) {
      line(
        [
          [s * 0.952, 0.79, -0.826],
          [s * 0.95, 0.68, -0.813],
          [s * 0.918, 0.283, -0.78],
          [s * 0.9, 0.223, -0.61],
          [s * 0.913, 0.227, 0.28],
          [s * 0.945, 0.3, 0.49],
          [s * 0.955, 0.54, 0.572],
          [s * 0.965, 0.815, 0.576],
        ],
        0.005,
        black,
      );
      ell(s * 0.959, 0.726, 0.36, 0.017, 0.024, 0.094, trim);
      const intake = (t, v) => {
        const z = 0.669 + t * 0.219;
        return [
          s * (belt(z) + 0.014 - 0.008 * v),
          0.642 + 0.048 * t - v * (0.284 + 0.065 * t),
          z + 0.025 * v,
        ];
      };
      strip(6, 2, intake, trim, s < 0);
      for (let j = 0; j < 4; j++)
        line([intake(0.09, j * 0.192 + 0.21), intake(0.89, j * 0.192 + 0.18)], 0.012, black);
      line(
        [intake(0, 0), intake(0.65, 0), intake(1, 0), intake(0.99, 0.52), intake(0.99, 0.99)],
        0.014,
        paint,
      );
      line(
        [-0.95, -1.25, -1.65, -2.05, -2.18].map((z) => {
          let [x, y] = hood(z, s * (0.615 - 0.07 * (z + 1)));
          return [x, y + 0.004, z];
        }),
        0.003,
        trim,
      );
      strip(
        22,
        4,
        (t, u) => {
          const z = -2.17 + t * 1.12,
            [x, y] = hood(z, s * (0.328 + t * 0.153 + u * 0.094));
          return [x, y + Math.sin(t * PI) * Math.sin(u * PI) * 0.024 + 0.001, z];
        },
        paint,
        s < 0,
      );
    }
  }
  // Nose and tail wrap around the fenders. Insets sit on the rounded faces.
  function fascia(s, u, y, extra = 0) {
    const z = s < 0 ? -2.25 : 2.22;
    const cheek = 1 - u * u,
      crease =
        s > 0
          ? 0.042 * Math.exp(-((y - 0.425) ** 2) / 0.003) - 0.044 * Math.exp(-((y - 0.648) ** 2) / 0.008)
          : 0.032 * Math.sin(y * 12);
    return [u * belt(z), y, z + s * (cheek * (0.074 + crease) + extra)];
  }
  for (let s of [-1, 1]) {
    strip(
      detail ? 32 : 12,
      detail ? 18 : 6,
      (t, v) => {
        const u = t * 2 - 1;
        return fascia(s, u, mix(0.156, shoulder(s < 0 ? -2.25 : 2.22, Math.min(1, Math.abs(u) / 0.904)), v));
      },
      paint,
      s < 0,
    );
    strip(
      detail ? 24 : 12,
      1,
      (t, v) => {
        const u = t * 2 - 1;
        return fascia(
          s,
          u,
          shoulder(s < 0 ? -2.25 : 2.22, Math.min(1, Math.abs(u) / 0.904)),
          v * -0.11 * (1 - u * u),
        );
      },
      paint,
      s < 0,
    );
    const insert = (w0, w1, y, h, off, mat) =>
      strip(
        detail ? 32 : 12,
        detail ? 6 : 2,
        (t, v) => fascia(s, (t * 2 - 1) * mix(w0, w1, v), y + v * h, off),
        mat,
        s < 0,
      );
    insert(0.983, 0.999, 0.122, 0.054, 0.03, trim);
    strip(detail ? 24 : 12, 1, (t, v) => fascia(s, (t * 2 - 1) * 0.988, 0.124, 0.03 - 0.21 * v), trim, s > 0);
    for (let a of [-1, 1]) {
      const z = s === 1 ? 2.22 : -2.25;
      line(
        [
          [a * belt(z) * 0.976, 0.146, z + s * 0.023],
          [a * belt(z - s * 0.17) * 0.947, 0.139, z - s * 0.175],
          [a * belt(z - s * 0.36) * 0.975, 0.136, z - s * 0.356],
        ],
        0.03,
        trim,
      );
    }
    if (s < 0) {
      insert(0.907, 0.796, 0.209, electric ? 0.128 : 0.213, 0.014, black);
      for (let a of [-1, 1]) {
        line(
          [
            [a * 0.81, 0.187, -2.27],
            [a * 0.701, 0.19, -2.303],
            [a * 0.538, 0.21, -2.325],
            [a * 0.466, 0.341, -2.302],
            [a * 0.41, 0.423, -2.295],
          ],
          0.026,
          paint,
        );
        line(
          [
            [a * 0.759, 0.245, -2.28],
            [a * 0.74, 0.349, -2.283],
            [a * 0.702, 0.428, -2.275],
          ],
          0.017,
          trim,
        );
      }
      if (detail) for (let k = 0; k < 4; k++) insert(0.78, 0.78, 0.235 + k * 0.028, 0.009, 0.017, trim);
    } else {
      insert(0.969, 0.78, 0.159, 0.248, 0.021, black);
      insert(0.607, 0.477, 0.168, 0.192, 0.032, trim);
      insert(0.462, 0.398, 0.161, 0.173, 0.04, black);
      insert(0.345, 0.289, 0.422, 0.147, 0.019, trim);
      insert(0.98, 0.974, 0.744, 0.027, 0.014, trim);
      insert(0.948, 0.984, 0.568, 0.19, 0.015, black);
      insert(0.95, 0.95, 0.684, 0.017, 0.024, rear);
      if (detail) {
        for (const side of [-1, 1]) {
          // Recessed cooling louvres and a narrow brushed return on the diffuser.
          for (let j = 0; j < 4; j++) {
            const py = 0.347 + j * 0.025;
            strip(
              8,
              1,
              (t, v) =>
                fascia(
                  1,
                  side * (0.628 + t * (0.24 + j * 0.014)),
                  py + 0.021 * t + v * 0.013,
                  0.023 + v * 0.008,
                ),
              trim,
              side < 0,
            );
          }
          line(
            [
              fascia(1, side * 0.36, 0.172, 0.051),
              fascia(1, side * 0.65, 0.179, 0.048),
              fascia(1, side * 0.89, 0.218, 0.04),
            ],
            0.005,
            chrome,
          );
        }
        for (let n of [-3, -2, -1, 1, 2, 3])
          block(n * 0.106, 0.199, 2.27, 0.018, 0.155, 0.2, trim).rotation.x = 0.26;
        plateMap = canvasMap(384, 94, () => {});
        setPlate();
        mesh(new T.PlaneGeometry(0.51, 0.126), new T.MeshBasicMaterial({ map: plateMap })).position.set(
          0,
          0.499,
          2.332,
        );
      }
    }
    for (const a of [-1, 1]) {
      const arc = (points, r, mat) =>
        line(
          points.map(([u, y, d]) => fascia(s, a * u, y, d)),
          r,
          mat,
        );
      if (s === 1) {
        arc(
          [
            [0.28, 0.71, 0.023],
            [0.78, 0.702, 0.027],
            [0.969, 0.729, 0.026],
            [1.112, 0.752, -0.049],
            [1.158, 0.792, -0.238],
          ],
          0.018,
          rear,
        );
        arc(
          [
            [0.425, 0.459, 0.045],
            [0.738, 0.459, 0.046],
            [0.948, 0.52, 0.028],
            [1.096, 0.588, -0.043],
          ],
          0.013,
          trim,
        );
        arc(
          [
            [0.75, 0.308, 0.038],
            [0.92, 0.351, 0.031],
            [1.005, 0.381, 0.001],
          ],
          0.011,
          rear,
        );
        arc(
          [
            [0.56, 0.625, 0.034],
            [0.838, 0.635, 0.031],
            [0.95, 0.678, 0.031],
          ],
          0.01,
          rear,
        );
        if (detail)
          for (let n = 0; n < 6; n++) {
            const x = 0.449 + 0.057 * n;
            arc(
              [
                [x, 0.658, 0.028],
                [x + 0.026, 0.68, 0.028],
              ],
              0.008,
              rear,
            );
          }
        arc(
          [
            [0.57, 0.607, 0.018],
            [0.69, 0.607, 0.018],
          ],
          0.012,
          back,
        );
        if (!electric && detail)
          for (const x of [0.544, 0.68]) {
            axial(a * x, 0.259, 2.255, 0.062, 0.129, chrome, shell, 'z');
            axial(a * x, 0.259, 2.298, 0.052, 0.045, black, shell, 'z');
          }
      } else {
        const shape = [
          [0.46, 0.501, 0.008],
          [0.84, 0.517, 0.009],
          [1.035, 0.575, -0.07],
          [1.106, 0.655, -0.219],
        ];
        arc(shape, 0.069, trim);
        arc(
          shape.map(([u, y, d]) => [u, y + 0.021, d + 0.058]),
          0.017,
          head,
        );
        arc(
          [
            [0.665, 0.485, 0.08],
            [0.927, 0.487, 0.065],
            [1.033, 0.538, -0.015],
          ],
          0.012,
          head,
        );
      }
    }
  }
  line(
    [
      [-0.925, 0.866, 2.14],
      [-0.72, 0.865, 2.248],
      [0, 0.88, 2.29],
      [0.72, 0.865, 2.248],
      [0.925, 0.866, 2.14],
    ],
    0.021,
    trim,
  );
  if (detail) {
    for (const s of [-1, 1]) {
      const positions = [
        [s * 0.09, 0.645, 2.269],
        [0, 0.601, 2.27],
        [0, 0.641, 2.275],
        [s * 0.082, 0.663, 2.272],
      ];
      line(positions, 0.008, chrome);
      line(
        [
          [s * 0.57, 0.892, 1.58],
          [s * 0.737, 0.877, 1.86],
          [s * 0.771, 0.857, 2.12],
        ],
        0.004,
        trim,
      );
    }
    for (let n = 0; n < 3; n++)
      line(
        [
          [-0.674, 0.979 - n * 0.022, 1.468 + n * 0.069],
          [0, 1.026 - n * 0.024, 1.468 + n * 0.069],
          [0.674, 0.979 - n * 0.022, 1.468 + n * 0.069],
        ],
        0.009,
        trim,
      );
  }
  block(0, 0.211, 0, 1.55, 0.186, 4.36, dark);
  if (rally) {
    for (const x of [-0.57, 0.57]) block(x, 1, 1.919, 0.042, 0.28, 0.099, trim).rotation.x = 0.28;
    block(0, 1.15, 1.946, 1.93, 0.047, 0.245, trim).rotation.x = -0.14;
  }
  let gauges = null;
  const steering = new T.Group();
  shell.add(steering);
  steering.position.set(-0.39, 0.68, -0.414);
  steering.rotation.x = -0.23;
  if (detail) {
    for (const s of [-1, 1]) {
      ell(s * 0.399, 0.718, 0.416, 0.242, 0.442, 0.119, dark).rotation.x = 0.173;
      ell(s * 0.39, 0.433, 0.168, 0.251, 0.116, 0.331, trim);
      for (const a of [-1, 1]) ell(s * 0.4 + a * 0.167, 0.734, 0.343, 0.066, 0.274, 0.094, trim);
      block(s * 0.836, 0.568, 0.03, 0.118, 0.41, 1.85, dark);
    }
    // Driver-facing instrument binnacle, stitched dash cap, vent bezels and door cards.
    strip(
      24,
      8,
      (t, v) => {
        const u = 2 * t - 1;
        return [
          0.844 * u,
          0.835 + 0.023 * Math.cos(u * 2.7) + 0.015 * Math.sin(v * PI),
          -1.024 + 0.485 * v + 0.077 * u * u,
        ];
      },
      dark,
      true,
    );
    for (const s of [-1, 1]) {
      line(
        [
          [s * 0.824, 0.812, -0.924],
          [s * 0.749, 0.978, -0.648],
          [s * 0.653, 1.179, -0.236],
          [s * 0.627, 1.245, 0.085],
        ],
        0.038,
        dark,
      );
      line(
        [
          [s * 0.813, 0.835, -0.943],
          [s * 0.811, 0.851, -0.596],
          [s * 0.811, 0.851, 0.075],
          [s * 0.827, 0.893, 0.72],
        ],
        0.043,
        trim,
      );
      line(
        [
          [s * 0.82, 0.811, -0.882],
          [s * 0.788, 0.773, -0.39],
          [s * 0.786, 0.782, 0.195],
        ],
        0.012,
        chrome,
      );
      block(s * 0.783, 0.662, -0.042, 0.131, 0.32, 1.78, dark);
      block(s * 0.682, 0.701, -0.523, 0.295, 0.246, 0.21, trim);
    }
    block(0, 0.692, -0.697, 1.618, 0.298, 0.344, dark);
    block(-0.681, 0.723, -0.505, 0.294, 0.206, 0.219, trim);
    line(
      [
        [-0.782, 0.82, -0.466],
        [-0.335, 0.83, -0.519],
        [0, 0.823, -0.517],
        [0.373, 0.827, -0.515],
        [0.797, 0.814, -0.455],
      ],
      0.006,
      paint,
    );
    for (let j = 0; j < 5; j++) block(0.365, 0.798 - 0.014 * j, -0.512, 0.73, 0.006, 0.02, trim);
    block(0.341, 0.718, -0.501, 0.783, 0.009, 0.021, chrome);
    for (const s of [-1, 1]) {
      block(-0.39 + s * 0.202, 0.76, -0.501, 0.036, 0.155, 0.06, trim).rotation.z = -s * 0.18;
      block(-0.39 + s * 0.127, 0.735, -0.451, 0.041, 0.123, 0.018, chrome).rotation.z = -s * 0.18;
    }
    line(
      [
        [-0.625, 0.811, -0.498],
        [-0.543, 0.869, -0.478],
        [-0.39, 0.906, -0.476],
        [-0.228, 0.869, -0.478],
        [-0.163, 0.818, -0.498],
      ],
      0.035,
      dark,
    );
    block(-0.39, 0.761, -0.516, 0.41, 0.175, 0.057, black);
    const dashMap = canvasMap(640, 216, () => {});
    const display = mesh(
      new T.PlaneGeometry(0.389, 0.142),
      new T.MeshBasicMaterial({ map: dashMap, toneMapped: false }),
    );
    display.position.set(-0.39, 0.773, -0.467);
    display.rotation.x = -0.125;
    let previous = '';
    gauges = (c) => {
      const speed = Math.round(c.speed * 3.6),
        gear = c.reverse ? 'R' : c.gear,
        tach = Math.floor((30 * c.rpm) / spec.redline);
      const id = [speed, gear, tach].join('/');
      if (id === previous) return;
      previous = id;
      const g = dashMap.image.getContext('2d');
      g.fillStyle = '#061017';
      g.fillRect(0, 0, 640, 216);
      for (let j = 0; j < 30; j++) {
        g.fillStyle = j >= tach ? '#27333c' : j > 24 ? '#ff4924' : '#afff37';
        g.fillRect(24 + 20 * j, 14, 15, 10 + j * 0.55);
      }
      g.textAlign = 'center';
      g.fillStyle = '#f4faff';
      g.font = 'italic bold 109px sans-serif';
      g.fillText(speed, 292, 130);
      g.fillStyle = '#b8ff42';
      g.font = 'bold 83px sans-serif';
      g.fillText(gear, 424, 134);
      g.fillStyle = '#b1c9d2';
      g.font = 'bold 24px sans-serif';
      g.fillText('KM/H', 292, 161);
      g.font = 'bold 20px sans-serif';
      g.fillText('ZUPI', 108, 116);
      g.fillText(spec.name, 531, 184);
      dashMap.needsUpdate = true;
    };
    block(0, 0.48, -0.133, 0.182, 0.145, 0.975, dark);
    mesh(new T.TorusGeometry(0.164, 0.019, 8, 40), trim, steering);
    block(0, 0, 0, 0.298, 0.035, 0.02, chrome, steering);
    block(0, 0.165, 0, 0.027, 0.039, 0.043, paint, steering);
    for (let s of [-1, 1]) block(s * 0.093, 0.001, 0.012, 0.06, 0.044, 0.019, black, steering);
    block(0, -0.077, 0, 0.038, 0.15, 0.02, chrome, steering);
    axial(0, 0, 0.017, 0.066, 0.04, dark, steering, 'z');
  }
  const kit = detail
    ? finishKit({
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
      })
    : null;
  if (kit) kit.wing.visible = !rally;
  const cabin = detail
    ? cockpit({
        mesh,
        line,
        block,
        canvasMap,
        steering,
        shell,
        carbon: kit.carbon,
        chrome,
        trim,
        black,
        paint,
      })
    : null;
  if (detail) batch(steering);
  const gear = detail ? runningGear(canvasMap) : null;
  const tread = detail ? rubber() : dark;
  const wheels = [];
  for (const side of [-1, 1])
    for (const front of [-1, 1]) {
      const pivot = new T.Group(),
        spin = new T.Group();
      root.add(pivot);
      pivot.add(spin);
      pivot.position.set(side * 0.849, -0.36, front * 1.38);
      // Revolved tread cross-section, rounded shoulder, machined lip and recessed rotor.
      const contour = [
        [0.244, -0.12],
        [0.323, -0.122],
        [0.352, -0.102],
        [0.358, -0.083],
        [0.358, 0.083],
        [0.352, 0.102],
        [0.323, 0.122],
        [0.259, 0.125],
        [0.244, 0.113],
        [0.244, -0.12],
      ];
      let tyre = mesh(
        new T.LatheGeometry(
          contour.map(([r, y]) => new T.Vector2(r, y)),
          detail ? 44 : 16,
        ),
        tread,
        spin,
      );
      tyre.rotation.z = -PI / 2;
      axial(0, 0, 0, 0.255, 0.19, black, spin, 'x', detail ? 32 : 12);
      if (detail) {
        for (const [r, w, x, mat] of [
          [0.244, 0.014, 0.124, rims],
          [0.21, 0.006, 0.085, trim],
          [0.308, 0.004, 0.123, trim],
          [0.276, 0.004, 0.125, black],
        ]) {
          const t = mesh(new T.TorusGeometry(r, w, 5, 40), mat, spin);
          t.position.x = side * x;
          t.rotation.y = PI / 2;
        }
        axial(side * 0.099, 0, 0, 0.198, 0.013, rotor, spin);
        const lettering = mesh(new T.RingGeometry(0.258, 0.338, 48), gear.side, spin);
        lettering.rotation.y = (side * PI) / 2;
        lettering.position.x = side * 0.128;
        const disc = mesh(new T.CircleGeometry(0.196, 40), gear.disc, spin);
        disc.rotation.y = (side * PI) / 2;
        disc.position.x = side * 0.106;
        axial(side * 0.122, 0, 0, 0.063, 0.043, trim, spin);
        for (let j = 0; j < 5; j++) {
          const a = (PI * 2 * j) / 5;
          axial(side * 0.15, 0.039 * Math.sin(a), 0.039 * Math.cos(a), 0.007, 0.01, chrome, spin, 'x', 6);
          for (let b of [-1, 1]) {
            const spoke = block(
              side * 0.123,
              0.142 * Math.sin(a + b * 0.143),
              0.142 * Math.cos(a + b * 0.143),
              0.031,
              0.025,
              0.201,
              rims,
              spin,
            );
            spoke.rotation.x = -a - b * 0.257;
          }
        }
        block(side * 0.105, 0.042, 0.163, 0.038, 0.158, 0.068, caliper, pivot).rotation.x = 0.26;
      } else axial(side * 0.115, 0, 0, 0.19, 0.021, chrome, spin, 'x', 10);
      batch(spin);
      wheels.push({ pivot, spin, front });
    }
  const beams = [];
  if (detail)
    for (let side of [-1, 1]) {
      const lamp = new T.SpotLight('#d5eaff', 0, 72, 0.4, 0.6, 1.3);
      lamp.position.set(side * 0.68, -0.125, -2.36);
      lamp.target.position.set(side * 1.55, -1.7, -32);
      body.add(lamp, lamp.target);
      beams.push(lamp);
    }
  const shadeMap = canvasMap(128, 256, (g, w, h) => {
    const pixels = g.createImageData(w, h);
    for (let i = 0; i < w * h; i++) {
      const x = (((i % w) - w / 2) * 3.2) / w,
        z = ((Math.floor(i / w) - h / 2) * 5.82) / h;
      const d = Math.hypot(Math.max(0, Math.abs(x) - 0.59), Math.max(0, Math.abs(z) - 1.81));
      const contact = Math.hypot(Math.abs(x) - 0.844, Math.abs(z) - 1.38);
      pixels.data[i * 4 + 3] =
        255 * Math.max(0.94 * Math.exp(-2.51 * d * d), 0.97 * Math.exp(-26 * contact * contact));
    }
    g.putImageData(pixels, 0, 0);
  });
  const shade = mesh(
    new T.PlaneGeometry(3.2, 5.82),
    new T.MeshBasicMaterial({
      map: shadeMap,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    }),
    root,
  );
  shade.geometry.rotateX(-PI / 2);
  shade.receiveShadow = shade.castShadow = false;
  shade.position.y = -0.693;
  batch(shell);
  if (traffic) {
    // Far traffic does not need dozens of separate cockpit and trim passes.
    const pieces = [];
    shell.traverse((m) => {
      if (!m.isMesh) return;
      const g = m.geometry.clone(),
        colors = [],
        c = m.material.color;
      for (let i = 0; i < g.attributes.position.count; i++) colors.push(c.r, c.g, c.b);
      g.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
      pieces.push(g);
    });
    const combined = mergeGeometries(pieces);
    for (const m of [...shell.children]) {
      m.geometry?.dispose();
      shell.remove(m);
    }
    pieces.forEach((g) => g.dispose());
    mesh(combined, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }));
  }
  return {
    root,
    body,
    paint,
    glass,
    rear,
    head,
    back,
    beams,
    steering,
    wheels,
    kit,
    caliper,
    cabin,
    rims,
    setPlate,
    update(c, dt, lights) {
      cabin?.update(c, dt);
      if (gauges && (c.interior || !gauges.initialized)) {
        gauges(c);
        gauges.initialized = true;
      }
      root.position.set(c.x, c.y, c.z);
      root.rotation.y = c.yaw;
      body.rotation.x = c.pitch;
      body.rotation.z = c.roll;
      steering.rotation.z = c.steer * 2.7;
      const wheelsY = c.wheelOffsets || [-0.36, -0.36, -0.36, -0.36];
      shade.position.y = wheelsY.reduce((a, b) => a + b) / 4 - 0.311;
      shade.rotation.x = c.slopeF || 0;
      shade.rotation.z = c.slopeR || 0;
      shade.visible = !c.air;
      wheels.forEach((w, i) => {
        w.pivot.position.y = wheelsY[i];
        w.pivot.rotation.y = w.front === -1 ? c.steer : 0;
        w.spin.rotation.x -= ((c.reverse ? -1 : 1) * c.speed * dt) / 0.358;
      });
      head.emissiveIntensity = lights ? 3 : 0.66;
      beams.forEach((b) => (b.intensity = lights ? 94 : 0));
      rear.emissiveIntensity = c.braking ? 3 : 0.66;
      back.emissiveIntensity = c.reverse ? 2 : 0;
    },
    dispose() {
      root.traverse((o) => {
        o.geometry?.dispose();
        if (o.material) {
          if (!o.material.map?.isRenderTargetTexture) o.material.map?.dispose();
          o.material.dispose();
        }
      });
    },
  };
}
