export const SIZE = 3400,
  TILE = 160,
  clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const routes = [
  {
    name: 'Costa de Ámbar',
    width: 13,
    kind: 'asphalt',
    pts: [
      [-580, 300],
      [-400, 380],
      [-100, 420],
      [240, 400],
      [520, 270],
      [580, 20],
      [510, -170],
      [300, -240],
      [30, -180],
      [-210, -80],
      [-430, 70],
      [-580, 300],
    ],
  },
  {
    name: 'Puerto del Sol',
    width: 11,
    kind: 'asphalt',
    pts: [
      [-400, 380],
      [-400, 170],
      [-210, -80],
    ],
  },
  {
    name: 'Sierra Clara',
    width: 10,
    kind: 'asphalt',
    pts: [
      [30, -180],
      [-30, -330],
      [130, -460],
      [310, -540],
      [440, -420],
      [300, -240],
    ],
  },
  {
    name: 'Rally de los olivos',
    width: 9,
    kind: 'dirt',
    pts: [
      [-430, 70],
      [-550, -100],
      [-470, -310],
      [-280, -440],
      [-30, -330],
    ],
  },
  {
    name: 'Paseo del puerto',
    width: 12,
    kind: 'asphalt',
    pts: [
      [-100, 420],
      [-80, 580],
      [130, 600],
      [240, 400],
    ],
  },

  {
    name: 'Gran Vuelta del Norte',
    width: 14,
    kind: 'asphalt',
    pts: [
      [-580, 300],
      [-881, 407],
      [-1240, 389],
      [-1480, 152],
      [-1460, -240],
      [-1240, -570],
      [-1320, -870],
      [-1500, -1200],
      [-1320, -1530],
      [-840, -1640],
      [-430, -1420],
      [50, -1510],
      [490, -1630],
      [840, -1440],
      [1260, -1500],
      [1500, -1250],
      [1380, -925],
      [1490, -560],
      [1520, -70],
      [1290, 220],
      [920, 310],
      [520, 270],
    ],
  },
  {
    name: 'Bajada del Cierzo',
    width: 13,
    kind: 'asphalt',
    pts: [
      [840, -1440],
      [875, -1210],
      [930, -960],
      [977, -730],
      [1100, -480],
      [985, -270],
      [760, -285],
      [510, -170],
    ],
  },
  {
    name: 'Barranco Rojo',
    width: 9,
    kind: 'dirt',
    pts: [
      [-1240, -570],
      [-1100, -810],
      [-906, -865],
      [-938, -1120],
      [-680, -1180],
      [-590, -980],
      [-375, -890],
      [-530, -706],
      [-735, -570],
      [-470, -310],
    ],
  },
  {
    name: 'Paso de las Nubes',
    width: 11,
    kind: 'asphalt',
    pts: [
      [310, -540],
      [225, -743],
      [390, -876],
      [380, -1100],
      [145, -1190],
      [50, -1510],
    ],
  },
  {
    name: 'Camino de la Vega',
    width: 10,
    kind: 'asphalt',
    pts: [
      [-840, -1640],
      [-865, -1390],
      [-680, -1180],
      [-338, -1210],
      [145, -1190],
    ],
  },
  {
    name: 'Rambla del Este',
    width: 11,
    kind: 'asphalt',
    pts: [
      [920, 310],
      [934, 90],
      [985, -270],
    ],
  },
];
function smooth(pts) {
  let result = [];
  for (let i = 0; i < pts.length - 1; i++) {
    let a = pts[Math.max(0, i - 1)],
      b = pts[i],
      c = pts[i + 1],
      d = pts[Math.min(pts.length - 1, i + 2)];
    const count = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / 8);
    for (let j = 0; j < count; j++) {
      let t = j / count,
        t2 = t * t,
        t3 = t2 * t;
      result.push(
        [0, 1].map(
          (k) =>
            0.5 *
            (2 * b[k] +
              (-a[k] + c[k]) * t +
              (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 +
              (-a[k] + 3 * b[k] - 3 * c[k] + d[k]) * t3),
        ),
      );
    }
  }
  result.push(pts.at(-1));
  return result;
}
export const roads = routes.map((r) => ({ ...r, pts: smooth(r.pts) }));
export const segments = roads.flatMap((r, ri) =>
  r.pts.slice(1).map((p, i) => {
    const a = r.pts[i],
      dx = p[0] - a[0],
      dz = p[1] - a[1];
    return {
      ax: a[0],
      az: a[1],
      bx: p[0],
      bz: p[1],
      len2: dx * dx + dz * dz,
      width: r.width,
      kind: r.kind,
      route: ri,
    };
  }),
);
// A cell keeps every segment that could beat the nearest one at its centre.
// The two distances can each vary by at most half the cell diagonal.
const buckets = new Map(),
  cell = 32;
function candidates(x, z) {
  const i = Math.floor(x / cell),
    j = Math.floor(z / cell),
    key = i + ',' + j;
  if (buckets.has(key)) return buckets.get(key);
  const cx = (i + 0.5) * cell,
    cz = (j + 0.5) * cell;
  let limit = Infinity;
  const distances = segments.map((s) => {
    const t = clamp(((cx - s.ax) * (s.bx - s.ax) + (cz - s.az) * (s.bz - s.az)) / s.len2, 0, 1);
    const d = Math.hypot(s.ax + (s.bx - s.ax) * t - cx, s.az + (s.bz - s.az) * t - cz);
    limit = Math.min(limit, d);
    return d;
  });
  const list = segments.filter((s, k) => distances[k] <= limit + cell * Math.SQRT2);
  buckets.set(key, list);
  return list;
}
export function nearest(x, z) {
  let seg,
    dist = Infinity,
    at = 0,
    px = 0,
    pz = 0;
  for (const s of candidates(x, z)) {
    const dx = s.bx - s.ax,
      dz = s.bz - s.az,
      t = clamp(((x - s.ax) * dx + (z - s.az) * dz) / s.len2, 0, 1);
    const a = s.ax + dx * t,
      b = s.az + dz * t,
      d = (x - a) ** 2 + (z - b) ** 2;
    if (d < dist) {
      dist = d;
      seg = s;
      at = t;
      px = a;
      pz = b;
    }
  }
  return { distance: Math.sqrt(dist), x: px, z: pz, t: at, seg };
}
export function rawHeight(x, z) {
  const mountain = 68 * Math.exp(-((x - 210) ** 2 / 160000 + (z + 450) ** 2 / 30000));
  const hills = 4 + 3.2 * Math.sin(x * 0.006) * Math.cos(z * 0.004) + 1.4 * Math.sin(z * 0.019 + x * 0.008);
  const coast = clamp((720 - z) / 130, 0, 1);
  const k = clamp(Math.max(Math.abs(x) - 590, -z - 580) / 430, 0, 1);
  const relief =
    k === 0
      ? 0
      : k *
        k *
        (3 - 2 * k) *
        (15 +
          8 * Math.sin(x * 0.006 + z * 0.004) +
          6 * Math.cos(z * 0.009) +
          79 * Math.exp(-((z + 1520) ** 2 / 245000)) +
          91 * Math.exp(-((x - 560) ** 2 / 39000 + (z + 938) ** 2 / 161000)) +
          72 * Math.exp(-((x - 1330) ** 2 / 48000 + (z + 800) ** 2 / 125000)) +
          85 * Math.exp(-((x + 1200) ** 2 / 59000 + (z + 1160) ** 2 / 83000)));
  return (hills + mountain + relief) * coast - 1.6 * (1 - coast);
}
// Blend to one grade at junctions, even where the nearest centreline switches.
const junctions = routes.slice(1).flatMap((r) => [r.pts[0], r.pts.at(-1)]);
export function height(x, z) {
  const r = nearest(x, z),
    d = r.distance - r.seg.width * 0.5;
  let h = rawHeight(x, z),
    rh = rawHeight(r.x, r.z);
  const t = clamp((d - 1) / 13, 0, 1);
  const blend = t * t * (3 - 2 * t);
  const grade = rh * (1 - blend) + h * blend;
  for (const [a, b] of junctions) {
    const d2 = (a - x) ** 2 + (b - z) ** 2;
    if (d2 >= 34 * 34) continue;
    const k = clamp((Math.sqrt(d2) - 12) / 22, 0, 1);
    return rawHeight(a, b) + (grade - rawHeight(a, b)) * k * k * (3 - 2 * k);
  }
  return grade;
}
export function surface(x, z) {
  const r = nearest(x, z);
  return r.distance < r.seg.width * 0.5 + 1 ? r.seg.kind : z > 650 ? 'sand' : 'grass';
}
export function rideHeight(x, z) {
  const r = nearest(x, z);
  return height(x, z) + 0.059 * clamp(r.seg.width * 0.5 + 1 - r.distance, 0, 1);
}
export const obstacles = [];
export const POI = [
  { id: 'cierzo', name: 'Alto del Cierzo', x: 840, z: -1440 },
  { id: 'molinos', name: 'Los Molinos', x: 930, z: -960 },
  { id: 'rojo', name: 'Barranco Rojo', x: -938, z: -1120 },
  { id: 'vega', name: 'La Vega', x: -338, z: -1210 },
  { id: 'calas', name: 'Las Calas', x: -1240, z: 389 },
  { id: 'lomas', name: 'Lomas del Este', x: 1490, z: -560 },
  { id: 'nubes', name: 'Paso de las Nubes', x: 390, z: -876 },
  { id: 'festival', name: 'Festival Ámbar', x: -105, z: 430 },
  { id: 'mirador', name: 'Mirador de Sierra Clara', x: 308, z: -540 },
  { id: 'puerto', name: 'Puerto del Sol', x: 120, z: 600 },
  { id: 'olivos', name: 'Valle de los Olivos', x: -470, z: -310 },
  { id: 'pueblo', name: 'Villa Clara', x: -400, z: 180 },
];
export const events = [
  { id: 'coast', name: 'Costa de Ámbar', type: 'sprint', route: 0, reverse: false, reward: 1500 },
  { id: 'sierra', name: 'Ascenso a Sierra Clara', type: 'sprint', route: 2, reverse: false, reward: 1900 },
  { id: 'rally', name: 'Rally de los Olivos', type: 'sprint', route: 3, reverse: false, reward: 1800 },
  { id: 'port', name: 'Contrarreloj del Puerto', type: 'sprint', route: 4, reverse: false, reward: 1100 },
  { id: 'cierzo', name: 'Bajada del Cierzo', type: 'sprint', route: 6, reverse: false, reward: 2100 },
  { id: 'rojo', name: 'Rally del Barranco', type: 'sprint', route: 7, reverse: false, reward: 2700 },
  { id: 'norte', name: 'Gran Vuelta del Norte', type: 'sprint', route: 5, reverse: false, reward: 5200 },
];
export function graph() {
  let nodes = [],
    edges = [];
  for (const road of roads) {
    let row = [];
    for (const p of road.pts) {
      let id = nodes.findIndex((n) => (n.x - p[0]) ** 2 + (n.z - p[1]) ** 2 < 4);
      if (id < 0) {
        id = nodes.length;
        nodes.push({ x: p[0], z: p[1] });
        edges.push([]);
      }
      row.push(id);
    }
    for (let j = 1; j < row.length; j++) {
      let a = row[j - 1],
        b = row[j],
        d = Math.hypot(nodes[a].x - nodes[b].x, nodes[a].z - nodes[b].z);
      edges[a].push([b, d]);
      edges[b].push([a, d]);
    }
  }
  return { nodes, edges };
}
const network = graph();
export function gps(from, to) {
  const near = (p) =>
    network.nodes.reduce(
      (a, n, i) =>
        Math.hypot(n.x - p.x, n.z - p.z) < Math.hypot(network.nodes[a].x - p.x, network.nodes[a].z - p.z)
          ? i
          : a,
      0,
    );
  const start = near(from),
    goal = near(to),
    d = network.nodes.map(() => Infinity),
    prev = [],
    visited = new Set();
  d[start] = 0;
  for (let count = 0; count < d.length; count++) {
    let at = -1;
    for (let i = 0; i < d.length; i++) if (!visited.has(i) && (at < 0 || d[i] < d[at])) at = i;
    if (at < 0 || !Number.isFinite(d[at]) || at === goal) break;
    visited.add(at);
    for (const [next, w] of network.edges[at])
      if (d[next] > d[at] + w) {
        d[next] = d[at] + w;
        prev[next] = at;
      }
  }
  let chain = [goal];
  while (chain[0] !== start && prev[chain[0]] !== undefined) chain.unshift(prev[chain[0]]);
  return chain.map((i) => network.nodes[i]);
}
