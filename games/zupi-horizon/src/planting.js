import * as T from 'three';
import { nearest, height, TILE, obstacles } from './world.js';
import { rng, shadowTexture } from './materials.js';
export function planting(trees) {
  const foliage = new T.MeshBasicMaterial({ map: trees, alphaTest: 0.48, side: T.DoubleSide });
  const wind = { value: 0 };
  foliage.onBeforeCompile = (shader) => {
    shader.uniforms.wind = wind;
    shader.vertexShader =
      'uniform float wind;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
   #include <begin_vertex>
   transformed.x+=.107*uv.y*uv.y*sin(wind*1.6+position.z*.24+position.x*.57);
`,
      );
  };
  const shade = shadowTexture();
  const contact = new T.MeshBasicMaterial({
    map: shade,
    transparent: true,
    opacity: 0.83,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -2,
  });
  function grow(group, sx, sz) {
    const rand = rng(((sx * 73856093) ^ (sz * 19349663) ^ 8241) >>> 0);
    const pos = [],
      uv = [],
      ix = [],
      norm = [];
    const blob = [];
    function plant(x, z, w, h, k) {
      let y = height(x, z) - h * 0.035;
      const angle = rand() * Math.PI;
      for (let j = 0; j < 2; j++) {
        const a = angle + (j * Math.PI) / 2,
          dx = (Math.sin(a) * w) / 2,
          dz = (Math.cos(a) * w) / 2;
        const i = pos.length / 3;
        pos.push(x - dx, y, z - dz, x + dx, y, z + dz, x + dx, y + h, z + dz, x - dx, y + h, z - dz);
        for (let n = 0; n < 4; n++) norm.push(0, 1, 0);
        const u = k * 0.25 + 0.002;
        uv.push(u, 0.001, u + 0.246, 0.001, u + 0.246, 0.998, u, 0.998);
        ix.push(i, i + 1, i + 2, i, i + 2, i + 3);
      }
      if (k !== 3) {
        blob.push([x, y + h * 0.035 + 0.064, z, w * 0.94]);
        const tree = { x, y, z, r: k === 2 ? 0.32 : 0.16, h };
        obstacles.push(tree);
        group.userData.trees.push(tree);
      }
    }
    group.userData.trees = [];
    for (let i = 0; i < 97; i++) {
      const x = (sx + rand() - 0.5) * TILE,
        z = (sz + rand() - 0.5) * TILE;
      const n = nearest(x, z);
      if (
        z > 648 ||
        (z < -650 && x > 700 && x < 1100 && n.distance < 75 && rand() < 0.87) ||
        n.distance < n.seg.width * 0.5 + 4.6 ||
        Math.hypot(x + 400, z - 180) < 72 ||
        Math.hypot(x + 105, z - 428) < 72 ||
        (n.seg.route === 4 && n.distance < 15) ||
        (z > 345 && n.distance < 14)
      )
        continue;
      if (Math.sin(x * 0.038) + Math.sin(z * 0.042) < -0.28 && rand() > 0.21) continue;
      const k = rand() < 0.19 ? 2 : Math.floor(rand() * 2),
        h = 6 + rand() * 9;
      plant(x, z, h * (k === 2 ? 0.32 : 0.89 + rand() * 0.38), h, k);
    }
    // Place dense, small tufts only along the shoulder.
    for (let j = 0; j < 390; j++) {
      let x = (sx + rand() - 0.5) * TILE,
        z = (sz + rand() - 0.5) * TILE;
      if (z > 659) continue;
      const n = nearest(x, z),
        d = n.distance - n.seg.width * 0.5;
      if (d < 1.38 || d > 17) continue;
      for (let i = 0; i < 4; i++)
        plant(x + rand() - 0.5, z + rand() - 0.5, 0.48 + rand() * 0.52, 0.14 + rand() * 0.37, 3);
    }
    let geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new T.Float32BufferAttribute(norm, 3));
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    geo.setIndex(ix);
    const m = new T.Mesh(geo, foliage);
    m.castShadow = true;
    group.add(m);
    const shadows = new T.InstancedMesh(
      new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
      contact,
      blob.length,
    );
    const temp = new T.Object3D();
    blob.forEach(([x, y, z, r], i) => {
      temp.position.set(x, y, z);
      temp.scale.set(r, 1, r);
      temp.rotation.set(
        -Math.atan((height(x, z + 1) - height(x, z - 1)) * 0.5),
        0,
        Math.atan((height(x + 1, z) - height(x - 1, z)) * 0.5),
      );
      temp.updateMatrix();
      shadows.setMatrixAt(i, temp.matrix);
    });
    group.add(shadows);
  }
  function release(group) {
    for (const tree of group.userData.trees) {
      const i = obstacles.indexOf(tree);
      if (i !== -1) {
        obstacles[i] = obstacles[obstacles.length - 1];
        obstacles.pop();
      }
    }
    for (const m of group.children) {
      m.geometry.dispose();
      if (m.isInstancedMesh) m.dispose();
    }
  }
  return { grow, release, wind, shade, foliage };
}
