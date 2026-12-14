import * as T from 'three';
import { rideHeight } from './world.js';
import { shadowTexture } from './materials.js';
export function tyreEffects(scene) {
  const plane = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    smokeTexture = shadowTexture();
  const marks = new T.InstancedMesh(
    plane,
    new T.MeshBasicMaterial({
      color: '#111114',
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    }),
    360,
  );
  const puffs = new T.InstancedMesh(
    new T.PlaneGeometry(),
    new T.MeshBasicMaterial({
      map: smokeTexture,
      transparent: true,
      opacity: 0.43,
      depthWrite: false,
      side: T.DoubleSide,
    }),
    60,
  );
  // A white radial sprite with alpha allows dust, vapour and rubber to share one batch.
  const alpha = new T.InstancedBufferAttribute(new Float32Array(60), 1);
  puffs.geometry.setAttribute('lifetime', alpha);
  puffs.material.onBeforeCompile = (shader) => {
    shader.vertexShader =
      'attribute float lifetime; varying float intensity;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n intensity=lifetime;');
    shader.fragmentShader =
      'varying float intensity;\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        '#include <map_fragment>\n diffuseColor.a*=intensity;',
      );
  };
  const g = smokeTexture.image.getContext('2d');
  g.globalCompositeOperation = 'source-in';
  g.fillStyle = 'white';
  g.fillRect(0, 0, 64, 64);
  smokeTexture.needsUpdate = true;

  for (const mesh of [marks, puffs]) {
    mesh.frustumCulled = false;
    mesh.count = 0;
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    scene.add(mesh);
  }
  let at = 0,
    id = 0,
    emitClock = 0,
    last = null;
  const clouds = Array.from({ length: 60 }, () => ({ life: 0, p: new T.Vector3(), color: new T.Color() })),
    dummy = new T.Object3D();
  return {
    update(c, dt, camera, wet, surface, handbrake) {
      const slip = (Math.abs(c.slip) > 0.124 || handbrake) && c.speed > 6;
      const dust = surface !== 'asphalt',
        spray = wet > 0.33;
      const active = !c.air && (slip || ((dust || spray) && c.speed > 9));
      emitClock += dt;
      if (!active) last = null;
      if (active && emitClock > 0.032) {
        emitClock = 0;
        const rear = [-1, 1].map((s) => {
          const x = c.x + Math.sin(c.yaw) * 1.38 + Math.cos(c.yaw) * s * 0.849,
            z = c.z + Math.cos(c.yaw) * 1.38 - Math.sin(c.yaw) * s * 0.849;
          return new T.Vector3(x, rideHeight(x, z) + 0.017, z);
        });
        for (let j = 0; j < 2; j++) {
          const p = rear[j];
          if (last && slip && !dust) {
            const delta = p.clone().sub(last[j]),
              length = delta.length();
            if (length < 4 && length > 0.02) {
              dummy.position.copy(last[j]).lerp(p, 0.5);
              dummy.rotation.set(-Math.asin(delta.y / length), Math.atan2(delta.x, delta.z), 0, 'YXZ');
              dummy.scale.set(0.205, 1, length + 0.023);
              dummy.updateMatrix();
              marks.setMatrixAt(at, dummy.matrix);
              at = (at + 1) % 360;
              marks.count = Math.min(360, marks.count + 1);
              marks.instanceMatrix.needsUpdate = true;
            }
          }
          const puff = clouds[id];
          id = (id + 1) % 60;
          puff.life = 1;
          puff.p.copy(p);
          puff.seed = Math.random() - 0.5;
          puff.v = spray ? 2.45 : 1.04;
          puff.color.set(spray ? '#b6cbdb' : dust ? '#b29364' : '#c3c4c6');
        }
        last = rear;
      }
      let n = 0;
      for (const a of clouds)
        if (a.life > 0) {
          a.life = Math.max(0, a.life - dt * a.v);
          a.p.y += dt * (0.48 + a.seed * 0.5);
          a.p.x += a.seed * dt;
          dummy.position.copy(a.p);
          dummy.scale.setScalar(0.32 + (1 - a.life) * 1.45);
          dummy.quaternion.copy(camera.quaternion);
          dummy.updateMatrix();
          alpha.setX(n, a.life);
          puffs.setColorAt(n, a.color);
          puffs.setMatrixAt(n++, dummy.matrix);
        }
      puffs.count = n;
      if (n) {
        alpha.needsUpdate = true;
        puffs.instanceMatrix.needsUpdate = true;
        puffs.instanceColor.needsUpdate = true;
      }
    },
    dispose() {
      marks.dispose();
      puffs.dispose();
      smokeTexture.dispose();
    },
  };
}
