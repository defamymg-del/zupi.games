// Geometría del recinto: funciones puras, sin Three.js. Metros; el escenario está en -Z.
export const HALF_W = 18;
export const HALF_L = 33;
export const CORNER = 9;
export const SEAT = 0.54;
export const AISLE = 0.62;
export const EYE = 1.2;

const X = HALF_W - CORNER;
const Z = HALF_L - CORNER;
const Q = Math.PI / 2;

// Tramos del contorno en orden, empezando junto al escenario por el lado este.
const RUNS = [
  { n: 4, from: [HALF_W, -Z], to: [HALF_W, Z], normal: [1, 0] },
  { n: 2, center: [X, Z], a: 0 },
  { n: 2, from: [X, HALF_L], to: [-X, HALF_L], normal: [0, 1] },
  { n: 2, center: [-X, Z], a: Q },
  { n: 4, from: [-HALF_W, Z], to: [-HALF_W, -Z], normal: [-1, 0] },
  { n: 2, center: [-X, -Z], a: 2 * Q },
  { n: 2, from: [-X, -HALF_L], to: [X, -HALF_L], normal: [0, -1] },
  { n: 2, center: [X, -Z], a: 3 * Q },
];

export const WEDGES = RUNS.flatMap((run) =>
  Array.from({ length: run.n }, (_, i) => ({ run, f0: i / run.n, f1: (i + 1) / run.n })),
);

export const TIERS = [
  { name: 'Grada baja', base: 100, d0: 2.4, depth: 0.86, rows: 18, y0: 1.3, rise: 0.3, grow: 0.012 },
  { name: 'Grada alta', base: 200, d0: 19.4, depth: 0.86, rows: 14, y0: 13.6, rise: 0.5, grow: 0.01 },
];

export const ZONES = {
  floor: { name: 'Primera fila', price: 180 },
  0: { name: 'Grada baja', price: 95 },
  1: { name: 'Grada alta', price: 45 },
};

// Punto del contorno desplazado `d` metros hacia fuera, con f en 0..1 dentro de la cuña.
export function at(wedge, f, d) {
  const { run, f0, f1 } = wedge;
  const k = f0 + (f1 - f0) * f;
  if (run.center) {
    const a = run.a + Q * k;
    const nx = Math.cos(a);
    const nz = Math.sin(a);
    return { x: run.center[0] + nx * (CORNER + d), z: run.center[1] + nz * (CORNER + d), nx, nz };
  }
  const [nx, nz] = run.normal;
  return {
    x: run.from[0] + (run.to[0] - run.from[0]) * k + nx * d,
    z: run.from[1] + (run.to[1] - run.from[1]) * k + nz * d,
    nx,
    nz,
  };
}

export function lengthAt(wedge, d) {
  const { run, f0, f1 } = wedge;
  if (run.center) return Q * (f1 - f0) * (CORNER + d);
  return Math.hypot(run.to[0] - run.from[0], run.to[1] - run.from[1]) * (f1 - f0);
}

export function rowAt(tier, row) {
  return {
    d: tier.d0 + tier.depth * row,
    y: tier.y0 + tier.rise * row + (tier.grow * row * (row - 1)) / 2,
  };
}

export function outline(d, steps = 8) {
  const out = [];
  for (const w of WEDGES) {
    const n = w.run.center ? steps : 1;
    for (let i = 0; i < n; i++) out.push(at(w, i / n, d));
  }
  return out;
}

export function random(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const letter = (i) => String.fromCharCode(65 + i);
const ON_SALE = 14; // las cuñas 14..19 quedan detrás del escenario

function fill(section, share) {
  const rnd = random(section.id * 7919 + 13);
  for (const row of section.rows) {
    let i = 0;
    while (i < row.seats.length) {
      const free = rnd() < share;
      const run = 1 + Math.floor(rnd() * (free ? 6 : 7));
      for (let k = 0; k < run && i < row.seats.length; k++, i++) row.seats[i].free = free;
    }
  }
  section.left = section.rows.reduce((n, r) => n + r.seats.filter((s) => s.free).length, 0);
}

function buildSection(tierIndex, index) {
  const tier = TIERS[tierIndex];
  const wedge = WEDGES[index];
  const section = {
    id: tier.base + index + 1,
    label: 'Sector ' + (tier.base + index + 1),
    zone: tierIndex,
    tier,
    wedge,
    price: ZONES[tierIndex].price,
    open: index < ON_SALE,
    rows: [],
  };
  for (let r = 0; r < tier.rows; r++) {
    const { d, y } = rowAt(tier, r);
    const len = lengthAt(wedge, d + 0.35);
    const n = Math.floor((len - AISLE * 2) / SEAT);
    const seats = [];
    for (let i = 0; i < n; i++) {
      const p = at(wedge, 0.5 + ((i - (n - 1) / 2) * SEAT) / len, d + 0.42);
      seats.push({ x: p.x, y, z: p.z, nx: p.nx, nz: p.nz, row: r, n: i + 1, free: false });
    }
    section.rows.push({ name: letter(r), seats });
  }
  fill(section, tierIndex ? 0.42 : 0.3);
  return section;
}

export const STAGE = { front: -19, back: -33.5, half: 13, height: 1.7 };
export const SCREEN = { half: 10.5, y0: 2.6, y1: 13.4, z: -31.6 };
export const SINGER = { x: 0, y: STAGE.height, z: -21.4 };

function buildFloor() {
  const section = {
    id: 1,
    label: 'Primera fila',
    zone: 'floor',
    price: ZONES.floor.price,
    open: true,
    rows: [],
  };
  for (let r = 0; r < 4; r++) {
    const seats = [];
    for (let i = 0; i < 40; i++) {
      const x = (i - 19.5) * 0.56 + (i < 20 ? -0.7 : 0.7);
      seats.push({ x, y: 0, z: -15.9 + r * 0.95, nx: 0, nz: 1, row: r, n: i + 1, free: false });
    }
    section.rows.push({ name: String(r + 1), seats });
  }
  fill(section, 0.35);
  // La pareja central de la primera fila siempre está a la venta: es el atajo de la ficha.
  for (const s of [20, 21]) {
    const seat = section.rows[0].seats[s];
    if (!seat.free) section.left++;
    seat.free = true;
  }
  return section;
}

export const SECTIONS = [
  ...TIERS.flatMap((_, t) => WEDGES.map((__, i) => buildSection(t, i))),
  buildFloor(),
];
export const OPEN = SECTIONS.filter((s) => s.open);
export const sectionById = (id) => SECTIONS.find((s) => s.id === id);

// Grupo de `count` butacas libres y contiguas que incluya la butaca pedida.
export function group(section, seat, count) {
  const seats = section.rows[seat.row].seats;
  const i = seat.n - 1;
  if (!seats[i]?.free) return null;
  let a = i;
  let b = i;
  while (b - a + 1 < count) {
    if (seats[b + 1]?.free) b++;
    else if (seats[a - 1]?.free) a--;
    else return null;
  }
  return seats.slice(a, b + 1);
}

export function firstGroup(section, count) {
  const mid = Math.floor(section.rows.length / 2);
  const rows = section.rows.map((_, i) => i);
  if (section.zone !== 'floor') rows.sort((p, q) => Math.abs(p - mid) - Math.abs(q - mid));
  for (const r of rows) {
    const seats = section.rows[r].seats;
    const c = seats.length / 2;
    for (const s of [...seats].sort((p, q) => Math.abs(p.n - c) - Math.abs(q.n - c))) {
      const g = group(section, s, count);
      if (g) return g;
    }
  }
  return null;
}

export function eyeOf(seats) {
  const n = seats.length;
  const sum = seats.reduce((p, s) => [p[0] + s.x, p[1] + s.z], [0, 0]);
  return { x: sum[0] / n, y: seats[0].y + EYE + (seats[0].y === 0 ? 0.42 : 0), z: sum[1] / n };
}

// Elementos del montaje que pueden tapar la vista: cajas alineadas con los ejes.
const spot = (index) => {
  const p = at(WEDGES[index], 0.5, 18.3);
  return { kind: 'spot', x: p.x, z: p.z, w: 1.5, d: 1.5, y0: 8.4, y1: 29 };
};
export const OBSTACLES = [
  { kind: 'array', x: -12.4, z: -17.6, w: 1.3, d: 1.1, y0: 7, y1: 14.5 },
  { kind: 'array', x: 12.4, z: -17.6, w: 1.3, d: 1.1, y0: 7, y1: 14.5 },
  { kind: 'delay', x: -9, z: 9, w: 1, d: 0.9, y0: 12.6, y1: 17 },
  { kind: 'delay', x: 9, z: 9, w: 1, d: 0.9, y0: 12.6, y1: 17 },
  spot(3),
  spot(10),
];

export function hits(from, to, box) {
  let near = 0;
  let far = 1;
  const axes = [
    [from.x, to.x, box.x - box.w / 2, box.x + box.w / 2],
    [from.y, to.y, box.y0, box.y1],
    [from.z, to.z, box.z - box.d / 2, box.z + box.d / 2],
  ];
  for (const [a, b, lo, hi] of axes) {
    const v = b - a;
    if (Math.abs(v) < 1e-9) {
      if (a < lo || a > hi) return false;
      continue;
    }
    const p = (lo - a) / v;
    const q = (hi - a) / v;
    near = Math.max(near, Math.min(p, q));
    far = Math.min(far, Math.max(p, q));
    if (near > far) return false;
  }
  return true;
}

export const COLUMNS = 30;
// Qué parte de cada columna de la pantalla central se ve desde un punto.
export function viewFrom(eye) {
  const columns = [];
  for (let c = 0; c < COLUMNS; c++) {
    let seen = 0;
    for (let k = 0; k < 5; k++) {
      const to = {
        x: -SCREEN.half + ((c + 0.5) / COLUMNS) * SCREEN.half * 2,
        y: SCREEN.y0 + ((k + 0.5) / 5) * (SCREEN.y1 - SCREEN.y0),
        z: SCREEN.z,
      };
      if (!OBSTACLES.some((box) => hits(eye, to, box))) seen++;
    }
    columns.push(seen / 5);
  }
  const blocked = 1 - columns.reduce((a, b) => a + b, 0) / COLUMNS;
  const singer = { x: SINGER.x, y: SINGER.y + 1.5, z: SINGER.z };
  const distance = Math.hypot(eye.x - singer.x, eye.y - singer.y, eye.z - singer.z);
  const angle = (Math.atan2(Math.abs(eye.x), eye.z - SCREEN.z) * 180) / Math.PI;
  return { columns, blocked, distance, angle };
}
