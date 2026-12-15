import * as T from 'three';
import { rideHeight, roads } from './world.js';

// Follow the road samples, not the straight line between gates. Only search
// around the current checkpoint so the finish of a loop cannot steal the start.
export function ahead(points, x, z, at) {
  const begin = at == null ? 0 : Math.max(0, at * 5 - 15);
  const end = at == null ? points.length : Math.min(points.length, at * 5 + 2);
  let closest = 34 * 34,
    index = -1;
  for (let i = begin; i < end; i++) {
    const p = points[i],
      d = ((p.x ?? p[0]) - x) ** 2 + ((p.z ?? p[1]) - z) ** 2;
    if (d < closest) {
      closest = d;
      index = i;
    }
  }
  return index;
}
export function guidance(scene) {
  const geo = new T.BufferGeometry();
  geo.setAttribute(
    'position',
    new T.Float32BufferAttribute(
      [-0.72, 0, 0.4, 0, 0, -0.52, 0.72, 0, 0.4, 0.72, 0, 0.8, 0, 0, -0.06, -0.72, 0, 0.8],
      3,
    ),
  );
  geo.setIndex([0, 1, 4, 0, 4, 5, 1, 2, 3, 1, 3, 4]);
  const arrows = new T.InstancedMesh(
    geo,
    new T.MeshBasicMaterial({
      color: '#3addff',
      transparent: true,
      opacity: 0.76,
      depthWrite: false,
      side: T.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    }),
    14,
  );
  arrows.frustumCulled = false;
  arrows.visible = false;
  scene.add(arrows);
  const temp = new T.Object3D();
  return (car, race, path, enabled) => {
    arrows.visible = false;
    if (!enabled || race?.finish != null) return;
    const pts = race ? roads[race.event.route].pts : path;
    if (!pts.length) return;
    const near = ahead(pts, car.x, car.z, race?.at);
    if (near < 0) return;
    arrows.count = 0;
    for (let i = near + 1; i < Math.min(near + 15, pts.length); i++) {
      const a = pts[i - 1],
        b = pts[i],
        x = b.x ?? b[0],
        z = b.z ?? b[1],
        dx = x - (a.x ?? a[0]),
        dz = z - (a.z ?? a[1]);
      const len = Math.hypot(dx, dz);
      if (len < 0.1 || Math.hypot(car.x - x, car.z - z) < 5) continue;
      const h = rideHeight(x, z);
      temp.position.set(x, h + 0.092, z);
      temp.rotation.set(Math.atan((h - rideHeight(x - dx, z - dz)) / len), Math.atan2(-dx, -dz), 0, 'YXZ');
      temp.scale.setScalar(1 - 0.024 * (i - near));
      temp.updateMatrix();
      arrows.setMatrixAt(arrows.count++, temp.matrix);
    }
    arrows.instanceMatrix.needsUpdate = true;
    arrows.visible = arrows.count > 0;
  };
}
