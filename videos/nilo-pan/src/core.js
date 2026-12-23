import * as T from 'three';
export const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const ease = (t) => { t = clamp(t); return t * t * t * (t * (6 * t - 15) + 10); };
export const hash = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
export const FONT = 'Montserrat';

export function canvas(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; }
export function tex(c, { rep = null, srgb = true, aniso = 4 } = {}) {
  const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace;
  if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } t.anisotropy = aniso; return t;
}
// mapa de normales a partir de una función de altura (periódica)
export function normalMap(n, hf, str, rep) {
  const H = new Float32Array(n * n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) H[y * n + x] = hf(x / n, y / n);
  const c = canvas(n, n, (g) => { const im = g.createImageData(n, n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const l = H[y * n + (x + n - 1) % n], r = H[y * n + (x + 1) % n], u = H[((y + n - 1) % n) * n + x], d = H[((y + 1) % n) * n + x];
    let a = (l - r) * str * n / 128, b = (d - u) * str * n / 128, k = 1 / Math.hypot(a, b, 1), i = (y * n + x) * 4;
    im.data[i] = (a * k * .5 + .5) * 255; im.data[i + 1] = (b * k * .5 + .5) * 255; im.data[i + 2] = (k * .5 + .5) * 255; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); });
  return tex(c, { rep, srgb: false });
}
const noiseP = (() => { const r = rng(5), g = new Float32Array(64 * 64).map(() => r()); return (x, y, p) => { x = ((x % p) + p) % p; y = ((y % p) + p) % p; const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, s = (t) => t * t * (3 - 2 * t), a = (u, v) => g[(v % p) * 64 + (u % p)]; return lerp(lerp(a(i, j), a(i + 1, j), s(fx)), lerp(a(i, j + 1), a(i + 1, j + 1), s(fx)), s(fy)); }; })();
export const fbmP = (u, v, p, o = 4) => { let a = 0, k = .5; for (let i = 0; i < o; i++) { a += k * noiseP(u * p, v * p, p); p = Math.min(64, p * 2); k *= .5; } return a; };
function albedo(n, f, rep) { return tex(canvas(n, n, (g) => { const im = g.createImageData(n, n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const v = f(x / n, y / n), i = (y * n + x) * 4; const c = Array.isArray(v) ? v : [v, v, v]; im.data[i] = c[0] * 255; im.data[i + 1] = c[1] * 255; im.data[i + 2] = c[2] * 255; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); }), { rep }); }

export const M = {};
export function makeMaterials() {
  const std = (o) => new T.MeshStandardMaterial({ vertexColors: true, roughness: .55, metalness: 0, ...o });
  const grain = normalMap(256, (u, v) => fbmP(u, v, 32, 3), 1.1, [.25, .25]);
  const stud = (u, v) => { const d = Math.hypot(u - .5, v - .5); return 1 - smooth(.27, .33, d); };
  const studA = albedo(128, (u, v) => { const d = Math.hypot(u - .5, v - .5), r = smooth(.26, .30, d) * (1 - smooth(.33, .40, d)); return 1 - .22 * r; }, [1, 1]);
  M.plastic = std({ normalMap: grain, normalScale: new T.Vector2(.25, .25), roughness: .42 });
  M.stud = std({ normalMap: normalMap(128, stud, 2.6, [1, 1]), map: studA, roughness: .4 });
  M.grass = std({ normalMap: normalMap(128, stud, 2.2, [.5, .5]), map: studA.clone(), roughness: .75 }); M.grass.map.repeat.set(.5, .5);
  const brickH = (u, v) => { const r = Math.floor(v * 8), x = (u * 4 + (r % 2) * .5) % 1, y = (v * 8) % 1; return Math.min(smooth(0, .05, x), 1 - smooth(.95, 1, x), smooth(0, .1, y), 1 - smooth(.9, 1, y)); };
  M.brick = std({ normalMap: normalMap(256, (u, v) => brickH(u, v) + .25 * fbmP(u, v, 32, 2), 1.5, [.25, .25]), map: albedo(256, (u, v) => { const r = Math.floor(v * 8), x = Math.floor(u * 4 + (r % 2) * .5) % 4; return brickH(u, v) > .5 ? .82 + .18 * hash(r * 7 + x) : .72; }, [.25, .25]), roughness: .85 });
  const wood = (u, v) => { const p = Math.floor(v * 4), gy = (v * 4) % 1, g = fbmP(u, v * 8 % 1, 16, 3); return (gy < .04 ? .55 : .78 + .14 * hash(p + 3) + .16 * (g - .5)); };
  M.wood = std({ map: albedo(256, wood, [.25, .25]), normalMap: normalMap(256, wood, 1.2, [.25, .25]), roughness: .5 });
  const pav = (u, v) => { const x = (u * 4) % 1, y = (v * 4) % 1; return Math.min(smooth(0, .05, x), 1 - smooth(.95, 1, x), smooth(0, .05, y), 1 - smooth(.95, 1, y)); };
  M.pave = std({ normalMap: normalMap(256, (u, v) => pav(u, v) * .6 + .2 * fbmP(u, v, 32, 2), 1.4, [.125, .125]), map: albedo(256, (u, v) => (.7 + .3 * pav(u, v)) * (.88 + .12 * hash(Math.floor(u * 4) * 5 + Math.floor(v * 4) * 13)), [.125, .125]), roughness: .7 });
  M.asphalt = std({ map: albedo(256, (u, v) => .8 + .35 * (fbmP(u, v, 32, 3) - .45), [.1, .1]), normalMap: grain, roughness: .8 });
  const tile = (u, v) => { const r = (v * 6) % 1, x = (u * 6) % 1; return r * .8 + .5 * Math.sin(x * Math.PI); };
  M.roof = std({ map: albedo(256, (u, v) => .72 + .28 * ((v * 6) % 1), [.2, .2]), normalMap: normalMap(256, tile, .9, [.2, .2]), roughness: .7 });
  M.leaf = std({ roughness: .8, normalMap: normalMap(256, (u, v) => fbmP(u, v, 16, 3), 4, [.3, .3]) });
  M.glass = std({ roughness: .07, metalness: .35, envMapIntensity: 1.5 });
  M.glow = std({ emissive: 0xffc070, emissiveIntensity: 0, roughness: .2 });      // ventanas y farolas: se encienden al anochecer
  M.metal = std({ metalness: .9, roughness: .28 });
  M.gloss = std({ roughness: .16, envMapIntensity: 1.2 });
  M.flat = new T.MeshBasicMaterial({ vertexColors: true });
  return M;
}

// ---- cajas achaflanadas fusionadas por material
const FACES = [[0, 1], [0, -1], [1, 1], [1, -1], [2, 1], [2, -1]];
export function chamferBox(w, h, d, b) {
  const H = [w / 2, h / 2, d / 2], pos = [], nor = [], uv = [], idx = []; b = Math.min(b, w / 2.01, h / 2.01, d / 2.01);
  const id = {};
  FACES.forEach(([ax, s], f) => { const u = (ax + 1) % 3, v = (ax + 2) % 3;
    for (const [a, c] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const p = [0, 0, 0], n = [0, 0, 0]; p[ax] = s * H[ax]; p[u] = a * (H[u] - b); p[v] = c * (H[v] - b); n[ax] = s;
      const sg = [0, 0, 0]; sg[ax] = s; sg[u] = a; sg[v] = c; id[ax + ':' + sg.join()] = pos.length / 3; pos.push(...p); nor.push(...n);
      if (ax === 0) uv.push(-s * p[2], p[1]); else if (ax === 1) uv.push(p[0], -p[2]); else uv.push(s * p[0], p[1]); }
    const o = f * 4; s > 0 ? idx.push(o, o + 1, o + 2, o, o + 2, o + 3) : idx.push(o, o + 2, o + 1, o, o + 3, o + 2); });
  if (b > 0) {
    const tri = (a, c, e) => { const P = (i) => new T.Vector3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]); const A = P(a), n = P(c).sub(A).cross(P(e).sub(A)); n.dot(A.add(P(c)).add(P(e))) > 0 ? idx.push(a, c, e) : idx.push(a, e, c); };
    for (let e = 0; e < 3; e++) { const a = (e + 1) % 3, c = (e + 2) % 3; for (const sa of [-1, 1]) for (const sc of [-1, 1]) { const k = (ax, se) => { const g = [0, 0, 0]; g[e] = se; g[a] = sa; g[c] = sc; return id[ax + ':' + g.join()]; }; tri(k(a, -1), k(a, 1), k(c, 1)); tri(k(a, -1), k(c, 1), k(c, -1)); } }
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) { const g = [x, y, z].join(); tri(id['0:' + g], id['1:' + g], id['2:' + g]); }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
}
const _m = new T.Matrix4(), _q = new T.Quaternion(), _e = new T.Euler(), _p = new T.Vector3(), _s = new T.Vector3(1, 1, 1), _v = new T.Vector3(), _n = new T.Matrix3(), _c = new T.Color();
export class Batch {
  constructor() { this.b = {}; this.stack = [new T.Matrix4()]; this.gc = {}; }
  get top() { return this.stack[this.stack.length - 1]; }
  push(x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) { this.stack.push(this.top.clone().multiply(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), new T.Vector3(1, 1, 1)))); return this; }
  pop() { this.stack.pop(); return this; }
  geo(mat, g, x, y, z, color, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
    const B = this.b[mat] ??= { p: [], n: [], u: [], c: [], i: [] }; _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')), _s.set(sx, sy, sz)).premultiply(this.top); _n.getNormalMatrix(_m); _c.set(color);
    const P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, o = B.p.length / 3;
    for (let i = 0; i < P.count; i++) { _v.fromBufferAttribute(P, i).applyMatrix4(_m); B.p.push(_v.x, _v.y, _v.z); _v.fromBufferAttribute(N, i).applyMatrix3(_n).normalize(); B.n.push(_v.x, _v.y, _v.z); U ? B.u.push(U.getX(i), U.getY(i)) : B.u.push(0, 0); B.c.push(_c.r, _c.g, _c.b); }
    if (g.index) for (let i = 0; i < g.index.count; i++) B.i.push(o + g.index.getX(i)); else for (let i = 0; i < P.count; i++) B.i.push(o + i);
    return this;
  }
  // caja apoyada en y (y = base)
  box(mat, x, y, z, w, h, d, color, o = {}) { const b = o.b ?? (Math.min(w, h, d) > .5 ? .09 : 0); const k = w + ',' + h + ',' + d + ',' + b; const g = this.gc[k] ??= chamferBox(w, h, d, b); return this.geo(mat, g, x, y + h / 2, z, color, o.rx || 0, o.ry || 0, o.rz || 0); }
  cyl(mat, x, y, z, r, h, color, o = {}) { const k = 'c' + [r, o.r2 ?? r, h, o.seg || 16]; const g = this.gc[k] ??= new T.CylinderGeometry(o.r2 ?? r, r, h, o.seg || 16); return this.geo(mat, g, x, y + h / 2, z, color, o.rx || 0, o.ry || 0, o.rz || 0); }
  sph(mat, x, y, z, r, color, o = {}) { const g = this.gc['s' + (o.seg || 14)] ??= new T.SphereGeometry(1, o.seg || 14, (o.seg || 14) * .7 | 0); return this.geo(mat, g, x, y, z, color, 0, 0, 0, r * (o.sx || 1), r * (o.sy || 1), r * (o.sz || 1)); }
  prism(mat, x, y, z, w, h, d, color, o = {}) { // tejado a dos aguas, cumbrera a lo largo de x
    const W = w / 2, D = d / 2, s = Math.hypot(D, h), a = [], uv = []; const q = (A, B, C, E, ua, ub) => { a.push(...A, ...B, ...C, ...A, ...C, ...E); uv.push(0, 0, ua, 0, ua, ub, 0, 0, ua, ub, 0, ub); };
    q([-W, 0, D], [W, 0, D], [W, h, 0], [-W, h, 0], w, s); q([W, 0, -D], [-W, 0, -D], [-W, h, 0], [W, h, 0], w, s); a.push(W, 0, D, W, 0, -D, W, h, 0, -W, 0, -D, -W, 0, D, -W, h, 0); uv.push(0, 0, d, 0, D, h, 0, 0, d, 0, D, h); q([-W, 0, -D], [W, 0, -D], [W, 0, D], [-W, 0, D], w, d);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(a, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return this.geo(mat, g, x, y, z, color, 0, o.ry || 0, 0); }
  build(o = {}) { const G = new T.Group(); for (const k in this.b) { const B = this.b[k], g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(B.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(B.n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(B.u, 2)); g.setAttribute('color', new T.Float32BufferAttribute(B.c, 3)); g.setIndex(B.i); const m = new T.Mesh(g, M[k]); m.castShadow = o.cast !== false && k !== 'flat'; m.receiveShadow = true; G.add(m); } this.b = {}; return G; }
}

// ---- rótulos y carteles
export function textPlane(w, h, draw, o = {}) {
  const px = o.px || 64, c = canvas(Math.min(2048, Math.round(w * px)), Math.min(2048, Math.round(h * px)), draw), t = tex(c);
  const mat = o.basic ? new T.MeshBasicMaterial({ map: t, transparent: !!o.alpha, toneMapped: true }) : new T.MeshStandardMaterial({ map: t, roughness: .5, transparent: !!o.alpha, alphaTest: o.alpha ? .02 : 0, side: o.side ?? T.FrontSide });
  if (o.emit) { mat.emissive = new T.Color(0xffffff); mat.emissiveMap = t; mat.emissiveIntensity = o.emit; }
  const m = new T.Mesh(new T.PlaneGeometry(w, h, o.sw || 1, o.sh || 1), mat); m.castShadow = !!o.cast; m.receiveShadow = true; return m;
}
export function fitText(g, s, x, y, maxW, size, weight = 900) { do { g.font = `${weight} ${size}px ${FONT}`; size *= .95; } while (g.measureText(s).width > maxW && size > 6); g.fillText(s, x, y); return size; }
export const sign = (s, w, h, bg, fg, o = {}) => textPlane(w, h, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); if (o.border) { g.strokeStyle = o.border; g.lineWidth = H * .08; g.strokeRect(H * .08, H * .08, W - H * .16, H - H * .16); } g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; const L = s.split('\n'); L.forEach((l, i) => fitText(g, l, W / 2, H * (i + .5) / L.length + H * .03 / L.length, W * .86, H * .62 / L.length)); }, o);
