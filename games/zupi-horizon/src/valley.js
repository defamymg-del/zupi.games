import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { height, nearest, obstacles, roads } from './world.js';

// Batch fixed geometry in strips. Moving parts share a local pivot.
export function valley(scene) {
  const mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.71, side: T.DoubleSide });
  let parts = [];
  const wheels = [],
    balloons = [],
    boats = [];
  function part(geo, col, x, y, z, angle = 0) {
    if (geo.index) geo = geo.toNonIndexed();
    geo.deleteAttribute('uv');
    const rgb = new T.Color(col),
      n = geo.attributes.position.count,
      colors = new Float32Array(3 * n);
    for (let i = 0; i < n; i++) rgb.toArray(colors, 3 * i);
    geo.setAttribute('color', new T.BufferAttribute(colors, 3));
    parts.push(geo.rotateZ(angle).translate(x, y, z));
  }
  function flush(x = 0, y = 0, z = 0) {
    const m = new T.Mesh(mergeGeometries(parts), mat);
    parts.forEach((p) => p.dispose());
    parts = [];
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    scene.add(m);
    return m;
  }
  const cream = '#eeeade',
    ink = '#30323a',
    red = '#c84123';
  const box = (x, y, z, w, h, d, col, ang = 0) => part(new T.BoxGeometry(w, h, d), col, x, y, z, ang);
  for (const [x, z] of [
    [1150, -1010],
    [1200, -890],
    [1245, -760],
    [1160, -650],
    [670, -890],
    [615, -1030],
    [-1000, 274],
    [-1130, 224],
    [-1280, 212],
    [-530, -1520],
    [-430, -1550],
  ]) {
    if (nearest(x, z).distance < 35) continue;
    const y = height(x, z);
    part(new T.CylinderGeometry(1.05, 2.1, 62, 12), cream, x, y + 29, z);
    box(x, y + 60, z, 3.8, 3.1, 8, cream);
    box(x, y + 61.75, z, 1.1, 0.5, 1.1, red);
    obstacles.push({ x, y, z, h: 62, r: 2.1 });
    flush();
    part(new T.SphereGeometry(2, 12, 8), cream, 0, 0, 0);
    for (let i = 0; i < 3; i++) {
      const a = (i * 2 * Math.PI) / 3;
      const blade = new T.Shape();
      blade.moveTo(-0.5, 1);
      blade.lineTo(-1.6, 6);
      blade.lineTo(0.1, 26);
      blade.lineTo(0.65, 26);
      blade.lineTo(0.6, 1);
      part(new T.ShapeGeometry(blade), cream, 0, 0, 0, a);
      box(
        -27 * Math.sin(a) + 0.4 * Math.cos(a),
        27 * Math.cos(a) + 0.4 * Math.sin(a),
        0,
        0.55,
        2,
        0.15,
        red,
        a,
      );
    }
    wheels.push(flush(x, y + 60, z + 4.4));
  }
  // Poles and drooping cables along the open slopes.
  for (const ri of [6, 8, 10]) {
    const pts = roads[ri].pts;
    let last;
    for (let i = 2; i < pts.length - 1; i += 7) {
      const [u, v] = pts[i],
        dx = pts[i + 1][0] - u,
        dz = pts[i + 1][1] - v,
        l = 13 / Math.hypot(dx, dz);
      const x = u + dz * l,
        z = v - dx * l,
        y = height(x, z);
      if (nearest(x, z).distance < 11) {
        last = null;
        continue;
      }
      part(new T.CylinderGeometry(0.13, 0.21, 11, 7), '#644e36', x, y + 5, z);
      box(x, y + 9.7, z, 3.6, 0.18, 0.18, ink);
      obstacles.push({ x, z, y, r: 0.21, h: 11 });
      for (const side of [-1.52, 1.52]) {
        box(x + side, y + 9.96, z, 0.16, 0.45, 0.16, cream);
        if (last) {
          const a = last.clone();
          a.x += side;
          const b = new T.Vector3(x + side, y + 10.2, z);
          const mid = a.clone().lerp(b, 0.5);
          mid.y -= 1.4;
          part(new T.TubeGeometry(new T.QuadraticBezierCurve3(a, mid, b), 8, 0.035, 3), ink, 0, 0, 0);
        }
      }
      last = new T.Vector3(x, y + 10.2, z);
      if (parts.length > 48) flush();
    }
    if (parts.length) flush();
  }
  for (const [x, y, z, color] of [
    [-13, 68, 227, red],
    [175, 96, 132, '#f5a41c'],
    [-750, 142, -800, '#a92138'],
    [865, 135, -600, red],
    [1020, 155, -390, '#d08c29'],
    [-1280, 116, 22, '#157a86'],
  ]) {
    const profile = [
      [1.4, 0],
      [2, 2],
      [5, 6],
      [7, 10],
      [7.6, 14],
      [7.2, 17],
      [5.3, 20],
      [3, 21.4],
      [0, 22],
    ].map((p) => new T.Vector2(...p));
    for (let j = 0; j < 20; j++)
      part(
        new T.LatheGeometry(profile, 3, (j * Math.PI) / 10, Math.PI / 10),
        j % 4 === 0 ? cream : color,
        0,
        0,
        0,
      );
    box(0, -2.5, 0, 2, 1.55, 2, '#754433');
    for (const s of [-1, 1]) box(s, -1, 0, 0.09, 2.6, 0.07, ink);
    balloons.push({ m: flush(x, y, z), x, y });
  }
  for (let i = 0; i < 11; i++) {
    part(new T.CylinderGeometry(1.5, 0.75, 1.9, 10).scale(4, 1, 1), cream, 0, 0.2, 0);
    box(0, 7, 0, 0.16, 14, 0.16, ink);
    for (const side of [-1, 1]) {
      const sail = new T.Shape();
      sail.moveTo(0.25 * side, 2);
      sail.lineTo(5 * side, 2.6);
      sail.quadraticCurveTo(2 * side, 6, 0.25 * side, side > 0 ? 14 : 11);
      part(new T.ShapeGeometry(sail), side > 0 ? cream : [red, '#368aa4', '#ffb347'][i % 3], 0, 0, 0);
    }
    boats.push(flush(-1500 + 300 * i, -0.75, 795 + (i % 3) * 62));
  }
  return (t) => {
    wheels.forEach((m, i) => {
      m.rotation.z = i + t * (0.57 + i * 0.012);
    });
    balloons.forEach(({ m, x, y }, i) => {
      m.position.x = x + 52 * Math.sin(i + t * 0.019);
      m.position.y = y + 5 * Math.sin(i + t * 0.15);
      m.rotation.y = t * 0.06;
    });
    boats.forEach((m, i) => {
      m.position.x = -1800 + ((300 + 300 * i + t * (4 + (i % 4))) % 3600);
      m.rotation.z = 0.043 * Math.sin(i + t * 1.1);
      m.position.y = -0.74 + 0.11 * Math.cos(i + t * 1.8);
    });
  };
}
