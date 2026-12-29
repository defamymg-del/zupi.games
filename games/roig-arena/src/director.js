import * as THREE from 'three';
import { SCREEN, eyeOf, rowAt, at } from './plan.js';

const ease = (x) => (x < 0.5 ? 16 * x ** 5 : 1 - (-2 * x + 2) ** 5 / 2);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

// Cámara: cada vista define una pose y el director viaja de una a otra en arco.
export class Director {
  constructor(camera) {
    this.camera = camera;
    this.view = { kind: 'outside' };
    this.look = { yaw: 0, pitch: 0, zoom: 1 };
    this.soft = { yaw: 0, pitch: 0, zoom: 1 };
    this.t = 0;
    this.move = null;
    this.shift = { x: 0, y: 0 };
    this.aspect = 1;
    this.drift = true;
    this.pos = new THREE.Vector3();
    this.aim = new THREE.Vector3();
    this.fov = 40;
    this.pose(this.pos, this.aim);
  }
  limits() {
    const k = this.view.kind;
    if (k === 'seat') return { yaw: 1.9, down: -0.55, up: 0.75, z0: 0.45, z1: 1.35 };
    if (k === 'section') return { yaw: 0.5, down: -0.5, up: 0.5, z0: 0.6, z1: 1.35 };
    return { yaw: Infinity, down: -0.5, up: 0.42, z0: 0.55, z1: 1.5 };
  }
  drag(dx, dy) {
    const l = this.limits();
    const k = this.view.kind === 'seat' ? 0.0026 * this.fov / 45 : this.view.kind === 'section' ? 0.0026 : 0.004;
    const sign = this.view.kind === 'seat' ? 1 : -1;
    this.look.yaw = clamp(this.look.yaw + dx * k * sign, -l.yaw, l.yaw);
    this.look.pitch = clamp(this.look.pitch + dy * k, l.down, l.up);
    this.drift = false;
  }
  zoom(f) {
    const l = this.limits();
    this.look.zoom = clamp(this.look.zoom * f, l.z0, l.z1);
  }
  go(view, time = 1.5) {
    this.move = { p: this.pos.clone(), a: this.aim.clone(), f: this.fov, s: { ...this.shift }, t: 0, time, from: this.view.kind };
    this.view = view;
    this.look = { yaw: 0, pitch: 0, zoom: 1 };
    this.soft = { yaw: 0, pitch: 0, zoom: 1 };
    this.drift = true;
    if (time <= 0) this.move = null;
  }
  get moving() {
    return !!this.move;
  }
  pose(p, a) {
    const { view, soft, aspect } = this;
    const tall = aspect < 1;
    const s = this.shift;
    s.x = 0;
    s.y = 0;
    if (view.kind === 'outside' || view.kind === 'overview') {
      const out = view.kind === 'outside';
      const yaw = (out ? 0.95 : tall ? 0.36 : 0.52) + soft.yaw + (this.drift ? Math.sin(this.t * 0.11) * 0.1 : 0);
      const el = clamp((out ? 0.2 : 0.8) + soft.pitch, 0.12, 1.35);
      const r = (out ? 172 : 178) * soft.zoom * (tall ? 1 + (1 / aspect - 1) * (out ? 1.25 : 1.02) : Math.max(1, 1.45 / aspect));
      a.set(0, out ? 16 : 6, out ? 0 : 4);
      p.set(Math.sin(yaw) * Math.cos(el) * r, Math.sin(el) * r + a.y, Math.cos(yaw) * Math.cos(el) * r + a.z);
      if (tall && !out) s.y = 0.04;
      return 38;
    }
    if (view.kind === 'section') {
      const { section } = view;
      if (section.zone === 'floor') {
        a.set(-soft.yaw * 21, 0.6, -14.2 + soft.pitch * 3);
        p.set(-soft.yaw * 21, 8.4, -23.2 + soft.pitch * 3);
      } else {
        // Arrastrar recorre el sector a lo ancho y fila a fila.
        const { rows } = section.tier;
        const { d, y } = rowAt(section.tier, rows * (0.46 + soft.pitch * 0.9));
        const c = at(section.wedge, 0.5 + soft.yaw * 0.94, d);
        a.set(c.x, y + 0.4, c.z);
        const yaw = Math.atan2(-c.nx, -c.nz);
        const wide = section.wedge.run.center ? 1.18 : 1;
        const r = 16 * wide * (tall ? 1.35 : 1);
        const el = 0.6;
        p.set(c.x + Math.sin(yaw) * Math.cos(el) * r, a.y + Math.sin(el) * r, c.z + Math.cos(yaw) * Math.cos(el) * r);
      }
      if (tall) s.y = 0.03;
      return 44 * soft.zoom;
    }
    // Vista desde la butaca: el ojo no se mueve, solo gira la cabeza.
    const eye = eyeOf(view.seats);
    p.set(eye.x, eye.y + Math.sin(this.t * 0.9) * 0.012, eye.z);
    const front = view.section.zone === 'floor';
    const goal = new THREE.Vector3(0, front ? 6.3 : 7.4, front ? -29 : SCREEN.z + 1);
    const dir = goal.sub(p);
    const yaw = Math.atan2(dir.x, -dir.z) - soft.yaw;
    const pitch = Math.atan2(dir.y, Math.hypot(dir.x, dir.z)) + soft.pitch;
    a.set(p.x + Math.sin(yaw) * Math.cos(pitch) * 30, p.y + Math.sin(pitch) * 30, p.z - Math.cos(yaw) * Math.cos(pitch) * 30);
    if (tall) s.y = front ? -0.2 : -0.16;
    else s.x = clamp(0.14 * (aspect - 0.9), 0, 0.12);
    const base = front ? 60 : view.section.zone === 0 ? 42 : 34;
    return base * (tall ? 1.2 : 1) * soft.zoom;
  }
  update(dt) {
    this.t += dt;
    const k = 1 - Math.exp(-dt * 11);
    for (const q of ['yaw', 'pitch', 'zoom']) this.soft[q] += (this.look[q] - this.soft[q]) * k;
    const p = new THREE.Vector3(), a = new THREE.Vector3();
    let fov = this.pose(p, a);
    const m = this.move;
    if (m) {
      m.t = Math.min(1, m.t + dt / m.time);
      const e = ease(m.t);
      const far = m.p.distanceTo(p);
      const lift = Math.min(26, far * 0.16);
      const inside = m.from === 'seat' || this.view.kind === 'seat';
      p.lerpVectors(m.p, p, e);
      p.y += Math.sin(Math.PI * e) * (inside ? lift * 0.45 : lift);
      a.lerpVectors(m.a, a, ease(clamp(m.t * 1.12, 0, 1)));
      // Si el recorrido roza el objetivo, se mantiene una distancia mínima para no girar de golpe.
      if (p.distanceTo(a) < 5) p.sub(a).setLength(5).add(a);
      fov = m.f + (fov - m.f) * e;
      this.shift.x = m.s.x + (this.shift.x - m.s.x) * e;
      this.shift.y = m.s.y + (this.shift.y - m.s.y) * e;
      if (m.t >= 1) this.move = null;
    }
    this.pos.copy(p);
    this.aim.copy(a);
    this.fov = fov;
    const c = this.camera;
    c.position.copy(p);
    c.lookAt(a);
    c.fov = fov;
    c.near = p.y > 40 ? 5 : 0.12;
    c.far = p.y > 40 || this.view.kind === 'outside' ? 1600 : 420;
    c.aspect = this.aspect;
    const w = 1000 * this.aspect;
    c.setViewOffset(w, 1000, this.shift.x * w, this.shift.y * -1000, w, 1000);
    c.updateMatrixWorld();
  }
}
