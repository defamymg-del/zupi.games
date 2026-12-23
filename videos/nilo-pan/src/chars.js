import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { canvas, tex, rng, FONT, fitText, fbmP, hash } from './core.js';

// ===== Atlas de máscaras: R = color B, G = blanco, B = negro =====
const TILE = 256;
function atlas() {
  return canvas(TILE * 4, TILE * 4, (g) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 1024); const S = TILE;
    const at = (i, f) => { g.save(); g.translate((i % 4) * S, Math.floor(i / 4) * S); g.beginPath(); g.rect(0, 0, S, S); g.clip(); f(); g.restore(); };
    const R = '#f00', W = '#0f0', K = '#00f'; const rc = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }; const el = (c, x, y, a, b) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); };
    at(1, () => { for (let i = 0; i < 4; i++) rc(R, 0, 20 + i * 64, S, 30); });
    at(2, () => { rc(R, 96, 0, 64, S); rc(W, 124, 0, 8, S); rc(K, 88, 0, 6, S); rc(K, 162, 0, 6, S); });
    at(3, () => { g.fillStyle = R; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 32 : 78, a = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(128 + r * Math.cos(a), 124 + r * Math.sin(a)); } g.fill(); });
    at(4, () => { g.fillStyle = R; g.beginPath(); g.moveTo(0, 90); g.lineTo(S, 20); g.lineTo(S, 110); g.lineTo(0, 180); g.fill(); });
    at(5, () => { g.fillStyle = R; g.font = `900 150px ${FONT}`; g.textAlign = 'center'; g.fillText('10', 128, 180); rc(R, 0, 0, S, 22); });
    at(6, () => rc(R, 0, S * .62, S, S * .38));      // brazo: mano
    at(7, () => rc(R, 0, S * .78, S, S * .22));      // pierna: zapato
    const eye = (x, y, a = 13, b = 24) => { el(K, x, y, a, b); el(W, x + 4, y - 9, 5, 7); };
    const arc = (y, w, h, lw = 9) => { g.strokeStyle = K; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); g.moveTo(128 - w, y); g.quadraticCurveTo(128, y + h, 128 + w, y); g.stroke(); };
    const open = (y, w, h, teeth) => { g.save(); g.beginPath(); g.moveTo(128 - w, y); g.quadraticCurveTo(128, y - 6, 128 + w, y); g.quadraticCurveTo(128 + w * .8, y + h, 128, y + h); g.quadraticCurveTo(128 - w * .8, y + h, 128 - w, y); g.clip(); rc(K, 0, 0, S, S); if (teeth) rc(W, 0, y - 6, S, h * .32); g.restore(); };
    at(8, () => { eye(90, 108); eye(166, 108); arc(160, 40, 38); });
    at(9, () => { eye(90, 104); eye(166, 104); open(150, 44, 52, 1); });
    at(10, () => { eye(90, 104); eye(166, 104); g.fillStyle = W; open(156, 46, 30, 1); arc(88 - 24, 0, 0, 1); });
    at(11, () => { eye(88, 108, 10, 16); eye(168, 108, 10, 16); g.strokeStyle = K; g.lineWidth = 8; g.strokeRect(56, 82, 62, 50); g.strokeRect(138, 82, 62, 50); g.beginPath(); g.moveTo(118, 104); g.lineTo(138, 104); g.stroke(); arc(164, 36, 30); });
    at(12, () => { eye(90, 104); g.strokeStyle = K; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(148, 108); g.quadraticCurveTo(166, 92, 186, 108); g.stroke(); open(150, 42, 44, 1); });
    at(13, () => { eye(90, 116); eye(166, 116); g.strokeStyle = K; g.lineWidth = 13; g.beginPath(); g.moveTo(58, 70); g.lineTo(112, 94); g.moveTo(198, 70); g.lineTo(144, 94); g.stroke(); el(K, 104, 156, 28, 8); el(K, 152, 156, 28, 8); open(176, 30, 28, 1); });
    at(14, () => { eye(88, 100, 16, 30); eye(168, 100, 16, 30); el(K, 128, 184, 18, 26); });
    at(15, () => { eye(90, 110); eye(166, 110); g.strokeStyle = K; g.lineWidth = 9; g.beginPath(); g.moveTo(62, 72); g.lineTo(108, 62); g.moveTo(194, 72); g.lineTo(148, 62); g.stroke(); el(K, 104, 156, 28, 8); el(K, 152, 156, 28, 8); arc(178, 24, -16); });
  });
}
function charMat() {
  const at = tex(atlas(), { srgb: false }); at.flipY = false;
  const m = new T.MeshStandardMaterial({ roughness: .42, metalness: 0 });
  m.onBeforeCompile = (s) => {
    s.uniforms.atl = { value: at };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 cA;attribute vec3 cB;attribute float pat;attribute vec2 uvp;varying vec3 vA;varying vec3 vB;varying vec2 vT;varying float vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvA=cA;vB=cB;vP=pat;vT=uvp;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D atl;varying vec3 vA;varying vec3 vB;varying vec2 vT;varying float vP;').replace('#include <color_fragment>', `float p_=floor(vP+.5);vec2 tuv=(vec2(mod(p_,4.),floor(p_/4.))+clamp(vec2(vT.x,1.-vT.y),.012,.988))/4.;vec3 mk=texture2D(atl,tuv).rgb;diffuseColor.rgb=mix(vA,vB,mk.r);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9),mk.g);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012),mk.b);`);
  }; return m;
}
const prep = (g, uvf) => { g = g.index ? g.toNonIndexed() : g; const P = g.attributes.position, N = g.attributes.normal, u = new Float32Array(P.count * 2); for (let i = 0; i < P.count; i++) { const [a, b] = uvf(P.getX(i), P.getY(i), P.getZ(i), N.getX(i), N.getY(i), N.getZ(i)); u[i * 2] = a; u[i * 2 + 1] = b; } const o = new T.BufferGeometry(); o.setAttribute('position', P); o.setAttribute('normal', N); o.setAttribute('uvp', new T.BufferAttribute(u, 2)); return o; };
const plain = () => [.02, .98];
const merge = (l) => prep(mergeGeometries(l.map((g) => { g = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k); return g; })), plain);
const rb = (w, h, d, r, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const g = new RoundedBoxGeometry(w, h, d, 3, r); g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(1, 1, 1))); return g; };
const sp = (r, x, y, z, sx = 1, sy = 1, sz = 1) => { const g = new T.SphereGeometry(r, 16, 12); g.scale(sx, sy, sz); g.translate(x, y, z); return g; };
const cy = (a, b, h, x, y, z, seg = 20) => { const g = new T.CylinderGeometry(a, b, h, seg); g.translate(x, y, z); return g; };
export function headGeo() { const p = []; const R = .62, H = .6, r = .24; p.push(new T.Vector2(0, -H)); for (let i = 0; i <= 5; i++) { const a = -Math.PI / 2 + i / 5 * Math.PI / 2; p.push(new T.Vector2(R - r + r * Math.cos(a), -H + r + r * Math.sin(a))); } for (let i = 0; i <= 5; i++) { const a = i / 5 * Math.PI / 2; p.push(new T.Vector2(R - r + r * Math.cos(a), H - r + r * Math.sin(a))); } p.push(new T.Vector2(0, H)); return new T.LatheGeometry(p, 28); }

export const HAIR = { none: 0, corto: 1, pincho: 2, melena: 3, coleta: 4, gorra: 5, chistera: 6, gorro: 7, monos: 8, oficial: 9, corona: 10, casco: 11 };
function hairGeos() {
  return [null,
    merge([sp(.7, 0, .3, -.06, 1, .72, 1.02), rb(1.1, .3, .4, .1, 0, .52, .42, .2)]),
    merge([sp(.68, 0, .28, -.05, 1, .7, 1), ...[-2, -1, 0, 1, 2].flatMap((i) => [0, 1].map((k) => { const g = new T.ConeGeometry(.2, .55, 8); g.rotateX(.6 - k * .9); g.rotateZ(-i * .28); g.translate(i * .22, .85 - Math.abs(i) * .06, .3 - k * .45); return g; }))]),
    merge([sp(.72, 0, .28, -.08, 1.02, .75, 1.02), rb(1.36, 1.5, .5, .2, 0, -.35, -.5), rb(.24, 1.1, .7, .1, -.62, -.2, -.1), rb(.24, 1.1, .7, .1, .62, -.2, -.1), rb(1.0, .24, .3, .1, 0, .5, .5)]),
    merge([sp(.7, 0, .28, -.07, 1, .75, 1.02), sp(.26, 0, .35, -.75), rb(.38, 1.2, .34, .15, 0, -.25, -.98, .25), rb(.9, .24, .3, .1, 0, .52, .48)]),
    merge([sp(.7, 0, .28, -.02, 1, .75, 1), rb(1.0, .1, .75, .04, 0, .34, .85, .1), sp(.09, 0, .8, 0)]),
    merge([cy(.95, .95, .1, 0, .42, 0), cy(.6, .56, 1.0, 0, .95, 0)]),
    merge([sp(.71, 0, .3, -.03, 1, .85, 1), cy(.73, .73, .3, 0, .3, -.02), sp(.2, 0, .98, 0)]),
    merge([sp(.7, 0, .28, -.07, 1, .75, 1.02), sp(.32, -.5, .82, -.05), sp(.32, .5, .82, -.05), rb(.9, .24, .3, .1, 0, .52, .48)]),
    merge([cy(.86, .68, .34, 0, .66, -.02), cy(.68, .68, .24, 0, .42, 0), rb(1.05, .08, .5, .03, 0, .34, .68, .15)]),
    merge([cy(.6, .56, .3, 0, .68, 0, 10), ...[0, 1, 2, 3, 4].map((i) => { const g = new T.ConeGeometry(.17, .45, 6); g.translate(Math.sin(i * 1.2566) * .5, 1.0, Math.cos(i * 1.2566) * .5); return g; })]),
    merge([sp(.8, 0, .12, 0, 1, 1, 1.04)])];
}
class Pool {
  constructor(geo, mat, cap) { const g = geo.clone(); this.cap = cap; this.cA = new T.InstancedBufferAttribute(new Float32Array(cap * 3), 3); this.cB = new T.InstancedBufferAttribute(new Float32Array(cap * 3), 3); this.pat = new T.InstancedBufferAttribute(new Float32Array(cap), 1); g.setAttribute('cA', this.cA); g.setAttribute('cB', this.cB); g.setAttribute('pat', this.pat); this.mesh = new T.InstancedMesh(g, mat, cap); this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true; this.n = 0; }
  add(m, a, b, p) { const i = this.n++; if (i >= this.cap) { this.n = this.cap; return; } this.mesh.setMatrixAt(i, m); a.toArray(this.cA.array, i * 3); b.toArray(this.cB.array, i * 3); this.pat.array[i] = p; }
  end() { this.mesh.count = this.n; this.mesh.visible = this.n > 0; this.mesh.instanceMatrix.needsUpdate = this.cA.needsUpdate = this.cB.needsUpdate = this.pat.needsUpdate = true; }
}
const _t = new T.Matrix4(), TR = (x, y, z) => new T.Matrix4().makeTranslation(x, y, z), OFF = { hair: TR(0, 0, 0) };
export class Crowd {
  constructor(cap = 420) { const m = this.mat = charMat(); this.group = new T.Group(); const c01 = (x, w) => x / w + .5;
    this.head = new Pool(prep(headGeo(), (x, y, z, nx, ny, nz) => nz > .25 ? [c01(x, 1.15), c01(y, 1.25)] : plain()), m, cap);
    this.torso = new Pool(prep(new RoundedBoxGeometry(2, 2, 1, 3, .13), (x, y, z, nx, ny, nz) => Math.abs(nz) > .4 ? [c01(x, 2), c01(y, 2)] : [.5 * 0 + .02, c01(y, 2)]), m, cap);
    this.limb = new Pool(prep(new RoundedBoxGeometry(.98, 2, .98, 3, .13), (x, y, z) => [.5, c01(y, 2)]), m, cap * 4);
    this.hair = hairGeos().map((g) => g && new Pool(g, m, 200)); this.badge = new Pool(merge([cy(.16, .16, .1, 0, 0, 0)]), m, 8);
    this.all = [this.head, this.torso, this.limb, this.badge, ...this.hair.filter(Boolean)]; this.all.forEach((p) => this.group.add(p.mesh)); }
  begin() { this.all.forEach((p) => p.n = 0); }
  end() { this.all.forEach((p) => p.end()); }
  put(c, p) { this.head.add(p.head, c.skin, c.skin, c.face); this.torso.add(p.torso, c.a, c.b, c.pat); this.limb.add(p.la, c.a, c.skin, 6); this.limb.add(p.ra, c.a, c.skin, 6); this.limb.add(p.ll, c.pants, c.shoes, 7); this.limb.add(p.rl, c.pants, c.shoes, 7); if (c.hair) this.hair[c.hair].add(p.head, c.hc, c.hc, 0); }
}
const C = (h) => new T.Color(h);
const SK = ['#f2c79b', '#e0a878', '#b97a50', '#8a5636', '#5c3a26', '#ffd9b8', '#f5cd30', '#d99a6c'], CL = ['#e23b3b', '#2f7de1', '#27ae60', '#f39c12', '#8e44ad', '#16a2b8', '#ec5fa0', '#f4f4f4', '#ffd23f', '#34495e', '#ff7043', '#7cc94b'], PT = ['#2c3e66', '#3b3b45', '#6b4b35', '#1f2430', '#556070', '#7a2e3a', '#2e5e4e'], HR = ['#2a1a10', '#5a3418', '#a8662a', '#e2b64a', '#141414', '#c0392b', '#7d7d86'];
export function person(seed, o = {}) { const r = rng(seed * 7919 + 13), pk = (a) => a[Math.floor(r() * a.length)]; let a = pk(CL), b = pk(CL); if (a === b) b = '#ffffff';
  const hair = o.hair ?? [1, 2, 3, 4, 5, 7, 8, 1, 3, 2, 6, 4][Math.floor(r() * 12)]; const cap = [5, 6, 7, 11].includes(hair);
  return { skin: C(o.skin || pk(SK)), a: C(o.a || a), b: C(o.b || b), pat: o.pat ?? Math.floor(r() * 6), pants: C(o.pants || pk(PT)), shoes: C(o.shoes || (r() < .5 ? '#f0f0f0' : '#222')), hair, hc: C(o.hc || (cap ? pk(CL) : pk(HR))), face: o.face ?? [8, 9, 10, 11, 12, 9, 8][Math.floor(r() * 7)], ph: r() * 6.28, sp: .85 + r() * .4, k: r(), seed }; }

// ===== Esqueleto R6: articulaciones rígidas, como en Roblox =====
const mk = (x, y, z, rx, ry, rz) => new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), new T.Vector3(1, 1, 1));
export function parts(x, y, z, yaw, p = {}) { const la = p.la || [0, 0, 0], ra = p.ra || [0, 0, 0], h = p.h || [0, 0, 0]; const B = mk(x, y + 2 + (p.y || 0), z, 0, yaw, 0).multiply(mk(0, 0, 0, p.rx || 0, p.ry || 0, p.rz || 0)); const j = (a, b, c, r, oy) => B.clone().multiply(mk(a, b, c, r[0], r[1], r[2])).multiply(TR(0, oy, 0));
  return { torso: B.clone().multiply(TR(0, 1, 0)), head: j(0, 2, 0, h, .6), la: j(-1.5, 1.5, 0, la, -.5), ra: j(1.5, 1.5, 0, ra, -.5), ll: j(-.5, 0, 0, [p.ll || 0, 0, -(p.lz || 0)], -1), rl: j(.5, 0, 0, [p.rl || 0, 0, p.lz || 0], -1) }; }
const S = Math.sin;
export const pose = {   // brazos: x negativo = hacia delante/arriba
  idle: (t, c) => ({ y: 0, la: [S(t * 1.5 + c.ph) * .05, 0, -.04], ra: [-S(t * 1.5 + c.ph) * .05, 0, .04], h: [0, S(t * .7 + c.ph) * .25, 0] }),
  walk: (t, c, k = 7) => { const s = S(t * k + c.ph) * .75; return { y: Math.abs(S(t * k + c.ph + 1.57)) * .12 - .1, la: [s, 0, 0], ra: [-s, 0, 0], ll: -s, rl: s, h: [0, S(t + c.ph) * .15, 0] }; },
  run: (t, c, k = 14) => { const s = S(t * k + c.ph) * 1.1; return { y: Math.abs(S(t * k + c.ph + 1.57)) * .3 - .15, rx: .15, la: [s, 0, 0], ra: [-s, 0, 0], ll: -s, rl: s }; },
  clap: (t, c) => { const s = (S(t * 11 * c.sp + c.ph) * .5 + .5) * .42; return { y: Math.max(0, S(t * 5 * c.sp + c.ph)) * .12, la: [-1.45, -.28 - .42 + s, 0], ra: [-1.45, .28 + .42 - s, 0], h: [0, S(t * 1.3 + c.ph) * .12, 0] }; },
  cheer: (t, c) => { const q = t * 7 * c.sp + c.ph, j = Math.max(0, S(q)); return { y: j * 1.0, la: [-2.95 + S(q * 1.3) * .22, 0, -.25], ra: [-2.95 + S(q * 1.3 + 1) * .22, 0, .25], ll: j * .3, rl: -j * .3, h: [-.2, S(t * 2 + c.ph) * .15, 0] }; },
  fist: (t, c) => { const q = t * 7 * c.sp + c.ph; return { y: Math.max(0, S(q)) * .45, la: [0, 0, -.1], ra: [-2.8 + S(q) * .35, 0, .1], h: [-.18, 0, 0] }; },
  sign: (t, c) => { const q = t * 4 * c.sp + c.ph; return { y: Math.max(0, S(q)) * .35, la: [-3.05, 0, .12], ra: [-3.05, 0, -.12], h: [-.1, 0, 0] }; },
  sit: (t, c) => ({ y: -.45, ll: -1.5, rl: -1.5, lz: .06, la: [-.75, .12, 0], ra: [-.75, -.12, 0], h: [0, S(t * .9 + c.ph) * .15, 0] }),
  wave: (t, c) => ({ la: [0, 0, -.06], ra: [-2.9, 0, .25 + S(t * 9 + c.ph) * .35], h: [0, 0, 0] }),
  dance: (t, c, s = 0) => { const q = t * 2 * Math.PI * 2.2222; const k = (c.seed + s) % 4, b = S(q), y = Math.abs(S(q / 2 + c.ph * .2)); return [
    { y: y * .5, la: [-2.6 + b * .5, 0, -.4], ra: [-2.6 - b * .5, 0, .4], rz: b * .12, ll: b * .3, rl: -b * .3 }, { y: y * .15, ry: S(q / 2) * .7, la: [-1.5, S(q / 2) * .6, 0], ra: [-1.5, S(q / 2) * .6, 0], ll: b * .25, rl: -b * .25 },
    { y: y * .3, ra: [-2.7, 0, .4 + b * .15], la: [0, 0, -.9 - b * .2], rz: -b * .15, lz: .15 }, { y: y * .9, la: [0, 0, -1.6 - b * .5], ra: [0, 0, 1.6 - b * .5], ll: b * .4, rl: -b * .4 }][k]; },
};

// ===== NILO PAN — un único modelo para todos los planos =====
function breadShape(k = 1, o = 0) { const s = new T.Shape(), w = 1.12 * k - o, h = 1.1 * k - o; s.moveTo(-w * .82, -h); s.quadraticCurveTo(-w * .9, -h, -w * .9, -h * .88); s.lineTo(-w * .9, h * .18); s.bezierCurveTo(-w * 1.16, h * .34, -w * 1.12, h * .98, -w * .55, h * .98); s.bezierCurveTo(-w * .2, h * 1.08, w * .2, h * 1.08, w * .55, h * .98); s.bezierCurveTo(w * 1.12, h * .98, w * 1.16, h * .34, w * .9, h * .18); s.lineTo(w * .9, -h * .88); s.quadraticCurveTo(w * .9, -h, w * .82, -h); s.closePath(); return s; }
function crumbTex() { const r = rng(77); return canvas(512, 512, (g, W) => { const im = g.createImageData(W, W); for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) { const u = x / W, v = y / W, n = fbmP(u, v, 16, 4), i = (y * W + x) * 4, k = .96 + (n - .47) * .16; im.data[i] = Math.min(255, 262 * k); im.data[i + 1] = 236 * k; im.data[i + 2] = 190 * k; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(190,138,78,${.12 + r() * .25})`; g.beginPath(); g.ellipse(r() * W, r() * W, 1 + r() * 4.5, 1 + r() * 3, r() * 3, 0, 7); g.fill(); } }); }
export function drawFace(g, W, mouth, blink = 0) { // cara de Nilo en una caja cuadrada W
  g.save(); g.scale(W / 512, W / 512); const K = '#2a1408';
  for (const s of [-1, 1]) { const x = 256 + s * 82; if (blink) { g.strokeStyle = K; g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 24, 212); g.quadraticCurveTo(x, 226, x + 24, 212); g.stroke(); } else { g.fillStyle = K; g.beginPath(); g.ellipse(x, 208, 23, 40, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x + 8, 192, 8, 12, 0, 0, 7); g.fill(); }
    g.strokeStyle = '#7a4318'; g.lineWidth = 15; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - s * 26, 138); g.quadraticCurveTo(x + s * 4, 122, x + s * 34, 138); g.stroke(); g.fillStyle = 'rgba(226,110,70,.32)'; g.beginPath(); g.ellipse(256 + s * 138, 272, 30, 19, 0, 0, 7); g.fill(); }
  const y = 296; if (mouth === 0) { g.strokeStyle = K; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(196, y); g.quadraticCurveTo(256, y + 58, 316, y); g.stroke(); }
  else { const w = [0, 42, 54, 60, 34][mouth], h = [0, 24, 50, 78, 62][mouth]; g.save(); g.beginPath(); if (mouth === 4) g.ellipse(256, y + 26, w, h / 2, 0, 0, 7); else { g.moveTo(256 - w, y); g.quadraticCurveTo(256, y - 8, 256 + w, y); g.bezierCurveTo(256 + w, y + h * .8, 256 + w * .5, y + h, 256, y + h); g.bezierCurveTo(256 - w * .5, y + h, 256 - w, y + h * .8, 256 - w, y); } g.clip(); g.fillStyle = '#4a0f12'; g.fillRect(0, 0, 512, 512); g.fillStyle = '#e8626a'; g.beginPath(); g.ellipse(256, y + h + 6, w * .7, h * .4, 0, 0, 7); g.fill(); if (mouth !== 4) { g.fillStyle = '#fff'; g.fillRect(150, y - 10, 220, 10 + h * .24); } g.restore(); }
  g.restore();
}
export class Nilo {
  constructor() { const G = this.group = new T.Group(); this.p = {}; for (const k of ['head', 'torso', 'la', 'ra', 'll', 'rl']) { const g = new T.Group(); g.matrixAutoUpdate = false; G.add(g); this.p[k] = g; }
    const m = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .5, ...o });
    const navy = m('#1c2a52', { roughness: .62 }), lap = m('#2a3c72', { roughness: .45 }), white = m('#f4f4f2'), red = m('#c8161e', { roughness: .32 }), redD = m('#96101a', { roughness: .4 }), gold = m('#ffc53a', { metalness: .85, roughness: .25 }), hand = m('#e2ad68', { roughness: .6 }), shoe = m('#14110f', { roughness: .18 });
    const add = (g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new T.Mesh(geo, mat); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    const poly = (pts, d) => { const s = new T.Shape(); pts.forEach(([a, b], i) => i ? s.lineTo(a, b) : s.moveTo(a, b)); s.closePath(); return new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 2 }); };
    // cabeza: rebanada de pan
    const crust = new T.ExtrudeGeometry(breadShape(1), { depth: .72, bevelEnabled: true, bevelSize: .09, bevelThickness: .09, bevelSegments: 5, curveSegments: 20 }); const ct = tex(canvas(256, 256, (g, W) => { const im = g.createImageData(W, W); for (let i = 0; i < W * W; i++) { const n = fbmP((i % W) / W, Math.floor(i / W) / W, 8, 4), k = .78 + n * .46; im.data.set([186 * k, 112 * k, 48 * k, 255], i * 4); } g.putImageData(im, 0, 0); }), { rep: [.4, .4] });
    const cm = new T.MeshStandardMaterial({ map: ct, roughness: .62 }), H = this.p.head; add(H, crust, cm, 0, .5, -.36);
    const cr = tex(crumbTex(), { rep: [.42, .42] }); cr.offset.set(.5, .5); const cb = new T.MeshStandardMaterial({ map: cr, roughness: .85, bumpMap: cr, bumpScale: 1.2 }); const inner = new T.ExtrudeGeometry(breadShape(.985, .09), { depth: .05, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 2, curveSegments: 20 }); add(H, inner, cb, 0, .5, .4); add(H, inner, cb, 0, .5, -.45, 0, Math.PI);
    this.faces = []; for (let b = 0; b < 2; b++) for (let k = 0; k < 5; k++) this.faces.push(tex(canvas(1024, 1024, (g) => drawFace(g, 1024, k, b))));
    this.faceMat = new T.MeshStandardMaterial({ map: this.faces[0], transparent: true, roughness: .5, polygonOffset: true, polygonOffsetFactor: -2 }); const f = add(H, new T.PlaneGeometry(1.95, 1.95), this.faceMat, 0, .47, .488); f.castShadow = false;
    add(H, new T.CylinderGeometry(.42, .46, .3, 20), hand, 0, -.62, 0);
    // torso: traje, camisa y corbata
    const B = this.p.torso; add(B, new RoundedBoxGeometry(2, 2, 1, 4, .14), navy); add(B, poly([[-.44, .97], [.44, .97], [0, -.32]], .02), white, 0, 0, .49);
    add(B, poly([[-.17, .93], [.17, .93], [.1, .68], [-.1, .68]], .07), redD, 0, 0, .565); add(B, poly([[-.1, .68], [.1, .68], [.19, -.08], [0, -.34], [-.19, -.08]], .05), red, 0, 0, .545);
    for (const s of [-1, 1]) { add(B, poly(s < 0 ? [[-.42, 1.0], [-.62, .98], [-.78, .42], [-.56, .36], [-.62, .22], [-.02, -.42], [0, -.32]] : [[.42, 1.0], [0, -.32], [.02, -.42], [.62, .22], [.56, .36], [.78, .42], [.62, .98]], .035), lap, 0, 0, .505); add(B, poly(s < 0 ? [[-.4, 1.02], [-.06, .94], [-.26, .7]] : [[.4, 1.02], [.26, .7], [.06, .94]], .03), white, 0, 0, .56); }
    for (const y of [-.5, -.78]) add(B, new T.CylinderGeometry(.06, .06, .04, 16), gold, .06, y, .52, Math.PI / 2); add(B, new RoundedBoxGeometry(.34, .05, .04, 1, .01), lap, .62, .12, .575); add(B, poly([[-.13, 0], [.13, 0], [.1, .14], [.02, .07], [-.06, .16]], .02), white, .62, .13, .55); add(B, new T.SphereGeometry(.06, 12, 10), gold, -.52, .66, .57); add(B, new T.BoxGeometry(.02, .72, .02), lap, 0, -.74, .5);
    // brazos y piernas
    for (const k of ['la', 'ra']) { const g = this.p[k]; add(g, new RoundedBoxGeometry(.99, 1.42, .99, 4, .13), navy, 0, .29); add(g, new RoundedBoxGeometry(.93, .24, .93, 3, .06), white, 0, -.45); add(g, new RoundedBoxGeometry(.9, .55, .9, 4, .16), hand, 0, -.73); }
    for (const k of ['ll', 'rl']) { const g = this.p[k]; add(g, new RoundedBoxGeometry(.99, 1.72, .99, 4, .12), navy, 0, .14); add(g, new RoundedBoxGeometry(1.0, .36, 1.14, 4, .13), shoe, 0, -.82, .06); }
  }
  put(P, mouth = 0, blink = 0) { this.group.visible = true; for (const k in this.p) { this.p[k].matrix.copy(P[k]); this.p[k].matrixWorldNeedsUpdate = true; } this.faceMat.map = this.faces[mouth + (blink ? 5 : 0)]; }
}
// ---- retrato plano para pancartas
export function drawPoster(g, W, H, o = {}) { const cx = W / 2, cy = H * (o.cy ?? .46), R = Math.min(W, H * .8) * .36; g.fillStyle = o.bg || '#17326b'; g.fillRect(0, 0, W, H); g.save(); g.translate(cx, cy); g.fillStyle = o.ray || '#2350a5'; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, W + H, i * Math.PI / 6, i * Math.PI / 6 + Math.PI / 12); g.fill(); } g.restore();
  g.save(); g.translate(cx, cy); const k = R; g.fillStyle = '#1c2a52'; g.beginPath(); g.roundRect(-k * 1.25, k * .95, k * 2.5, k * 1.4, k * .2); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-k * .4, k * .95); g.lineTo(k * .4, k * .95); g.lineTo(0, k * 1.9); g.fill(); g.fillStyle = '#c8161e'; g.beginPath(); g.moveTo(-k * .13, k * .98); g.lineTo(k * .13, k * .98); g.lineTo(k * .18, k * 1.6); g.lineTo(0, k * 1.85); g.lineTo(-k * .18, k * 1.6); g.fill();
  const path = (q) => { const w = 1.12 * q, h = 1.1 * q; g.beginPath(); g.moveTo(-w * .85, h); g.lineTo(-w * .9, -h * .18); g.bezierCurveTo(-w * 1.16, -h * .34, -w * 1.12, -h * .98, -w * .55, -h * .98); g.bezierCurveTo(-w * .2, -h * 1.08, w * .2, -h * 1.08, w * .55, -h * .98); g.bezierCurveTo(w * 1.12, -h * .98, w * 1.16, -h * .34, w * .9, -h * .18); g.lineTo(w * .85, h); g.closePath(); g.fill(); };
  g.fillStyle = '#b06a2c'; path(k); g.fillStyle = '#f7dcaa'; path(k * .9); g.translate(-k * .9, -k * .88); drawFace(g, k * 1.8, 3); g.restore();
  if (o.text !== '') { g.fillStyle = o.band || '#c8161e'; g.fillRect(0, H * .8, W, H * .2); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; fitText(g, o.text || 'NILO PAN', cx, H * .905, W * .88, H * .16); } }
// bandera del pueblo: azul marino, franja dorada y una rebanada en el centro
export function flagArt(g, W, H) { g.fillStyle = '#17326b'; g.fillRect(0, 0, W, H); const v = H > W; g.fillStyle = '#ffd35a'; v ? g.fillRect(W * .12, 0, W * .06, H) : g.fillRect(0, H * .1, W, H * .07); v ? g.fillRect(W * .82, 0, W * .06, H) : g.fillRect(0, H * .83, W, H * .07); const k = Math.min(W, H) * .27; g.save(); g.translate(W / 2, H / 2); const path = (q) => { const w = 1.12 * q, h = 1.1 * q; g.beginPath(); g.moveTo(-w * .85, h); g.lineTo(-w * .9, -h * .18); g.bezierCurveTo(-w * 1.16, -h * .34, -w * 1.12, -h * .98, -w * .55, -h * .98); g.bezierCurveTo(-w * .2, -h * 1.08, w * .2, -h * 1.08, w * .55, -h * .98); g.bezierCurveTo(w * 1.12, -h * .98, w * 1.16, -h * .34, w * .9, -h * .18); g.lineTo(w * .85, h); g.closePath(); g.fill(); }; g.fillStyle = '#c47a35'; path(k); g.fillStyle = '#ffe6b8'; path(k * .82); g.restore(); }
