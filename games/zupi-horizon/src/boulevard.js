import { palmBark } from './finishes.js';
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { height, obstacles, nearest, roads } from './world.js';
import { rng } from './materials.js';

function imageMap(w, h, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext('2d'), w, h);
  const tex = new T.CanvasTexture(canvas);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function fanTexture() {
  const random = rng(113);
  return imageMap(512, 256, (g, w, h) => {
    // Separate leaflets keep a broken silhouette, including against the sun.
    for (let i = 0; i < 78; i++) {
      const t = i / 80,
        x = t * w,
        s = Math.sin(t * Math.PI) ** 0.64;
      for (let j of [-1, 1]) {
        let l = (0.64 + random() * 0.36) * s * 119;
        g.beginPath();
        g.moveTo(x, 128);
        g.quadraticCurveTo(x + 21, 128 + j * l * 0.67, Math.min(w, x + 18 + l * 0.5), 128 + j * l);
        g.quadraticCurveTo(x + 31, 128 + j * l * 0.46, x + 7, 128);
        g.closePath();
        const hue = 69 + random() * 31;
        const light = 23 + random() * 17;
        const grad = g.createLinearGradient(x, 128, x + 30, 128 + j * l);
        grad.addColorStop(0, 'hsl(' + hue + ',36%,' + light * 0.61 + '%)');
        grad.addColorStop(0.48, 'hsl(' + hue + ',39%,' + light + '%)');
        grad.addColorStop(0.85, 'hsl(' + (hue - 5) + ',46%,' + (light + 9) + '%)');
        grad.addColorStop(1, i % 6 ? '#999348' : '#bd9550');
        g.fillStyle = grad;
        g.fill();
      }
    }
    g.beginPath();
    g.moveTo(0, 122);
    g.lineTo(512, 129);
    g.lineTo(0, 135);
    g.fillStyle = '#787538';
    g.fill();
  });
}
function crown(economy, far) {
  const random = rng(77),
    p = [],
    uv = [],
    ix = [],
    colors = [];
  const leaves = far ? 10 : economy ? 14 : 23,
    n = far ? 3 : economy ? 5 : 7;
  for (let j = 0; j < leaves; j++) {
    const a = j * 2.39996,
      spread = j / leaves,
      l = 2.3 + random() * 0.93;
    const light = 0.71 + random() * 0.27 - spread * 0.19;
    for (let i = 0; i <= n; i++) {
      let t = i / n,
        r = l * t * (0.44 + spread * 0.9),
        b = a + t * 0.13;
      let y = l * ((1.36 - spread * 0.77) * t - (0.47 + spread * 0.67) * t * t);
      for (let s of [-1, 0, 1]) {
        const cross = s * 0.56;
        p.push(
          Math.cos(b) * r - Math.sin(b) * cross,
          y - 0.31 * Math.abs(s) + 0.05 * s,
          Math.sin(b) * r + Math.cos(b) * cross,
        );
        uv.push(t, 0.5 + s * 0.5);
        colors.push(light, light, light);
        if (i > 0 && s > -1) {
          const k = p.length / 3 - 1;
          ix.push(k - 4, k - 3, k, k - 4, k, k - 1);
        }
      }
    }
  }
  const g = new T.BufferGeometry();
  for (let [k, d, v] of [
    ['position', p, 3],
    ['uv', uv, 2],
    ['color', colors, 3],
  ])
    g.setAttribute(k, new T.Float32BufferAttribute(d, v));
  g.setIndex(ix);
  g.computeVertexNormals();
  return g;
}
function trunk(far) {
  const geo = new T.CylinderGeometry(0.194, 0.29, 1, far ? 5 : 9, far ? 2 : 8);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = p.getY(i) + 0.5,
      r = 1 + 0.079 * Math.cos(t * 25.133) + 0.28 * t ** 8;
    p.setXYZ(i, p.getX(i) * r + 0.38 * t ** 2, t, p.getZ(i) * r);
  }
  geo.computeVertexNormals();
  return geo;
}
function branding(flag) {
  return imageMap(1024, 256, (g, w, h) => {
    g.fillStyle = flag ? '#bbff3c' : '#111923';
    g.fillRect(0, 0, w, h);
    for (let j = 0; j < 7; j++) {
      g.fillStyle = j % 2 ? '#ffffff19' : '#25304924';
      const x = j * 139;
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x + 82, 0);
      g.lineTo(x - 134, 256);
      g.lineTo(x - 213, 256);
      g.fill();
    }
    g.fillStyle = flag ? '#101724' : '#bcff40';
    g.fillRect(0, 245, w, 11);
    g.textAlign = 'center';
    g.font = 'italic 1000 135px sans-serif';
    g.fillText('ZUPI', 244, 156, 334);
    if (!flag) g.fillStyle = '#f9fbff';
    g.fillText('HORIZON', 701, 156, 575);
    g.font = 'bold 30px sans-serif';
    g.fillText('C O S T A    D E    Á M B A R      /      0 1', 512, 213);
  });
}

export function boulevard(scene, economy) {
  const random = rng(440),
    saplings = [],
    clock = { value: 0 },
    collect = new Map();
  const iron = new T.MeshStandardMaterial({ color: '#29343f', roughness: 0.5, metalness: 0.36 });
  const alloy = new T.MeshStandardMaterial({ color: '#bcbbb1', metalness: 0.55, roughness: 0.35 });
  const bright = new T.MeshBasicMaterial({ color: '#fff4dc' });
  const stone = new T.MeshLambertMaterial({ color: '#c6b8a2' });
  const colour = new T.MeshLambertMaterial({ color: '#b6f23a' });
  const flag = new T.MeshBasicMaterial({ map: branding(true), side: T.DoubleSide });
  const sign = new T.MeshBasicMaterial({ map: branding(false) });
  const V = T.Vector3,
    up = new V(0, 1, 0);
  function pool(g, mat) {
    if (!collect.has(mat)) collect.set(mat, []);
    collect.get(mat).push(g);
  }
  function beam(a, b, w, mat, d = w) {
    const u = new V(...a),
      v = new V(...b),
      mid = u.clone().lerp(v, 0.5),
      delta = v.sub(u);
    const geom = new T.BoxGeometry(w, delta.length(), d);
    geom.applyQuaternion(new T.Quaternion().setFromUnitVectors(up, delta.normalize()));
    pool(geom.translate(...mid.toArray()), mat);
  }
  function block(x, y, z, w, h, d, m) {
    pool(new T.BoxGeometry(w, h, d).translate(x, y, z), m);
  }
  function solid(x, y, z, r, h) {
    obstacles.push({ x, y, z, r, h });
  }
  function palm(x, z, scale) {
    if (nearest(x, z).distance < 8.5 || saplings.some((p) => Math.hypot(p.x - x, p.z - z) < 6)) return;
    let y = height(x, z) - 0.23,
      h = (5.9 + random() * 4) * scale;
    saplings.push({ x, y, z, h, scale });
    solid(x, y, z, 0.32, h);
  }
  const lamps = [];
  function lamp(x, z, s) {
    const y = height(x, z),
      h = 7.8;
    block(x, y + 0.27, z, 0.38, 1.05, 0.38, iron);
    beam([x, y, z], [x, y + h, z], 0.125, alloy);
    beam([x, y + h - 1.07, z], [x, y + h + 0.35, z - s * 1.28], 0.105, alloy);
    beam([x, y + h + 0.35, z - s * 1.28], [x, y + h + 0.35, z - s * 2.53], 0.126, alloy);
    block(x, y + h + 0.31, z - s * 2.25, 0.42, 0.15, 1.23, iron);
    block(x, y + h + 0.224, z - s * 2.25, 0.35, 0.04, 1.05, bright);
    lamps.push([x, z - s * 2.25, y + h + 0.18]);
    solid(x, y, z, 0.17, h);
  }
  function pennant(x, z, s) {
    const y = height(x, z);
    beam([x, y - 0.2, z], [x, y + 5.73, z], 0.04, alloy);
    solid(x, y, z, 0.04, 5.73);
    const g = new T.PlaneGeometry(4.3, 0.96, 12, 2);
    g.rotateZ(Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const t = (p.getY(i) + 2.15) / 4.3,
        r = (p.getX(i) + 0.48) * (0.74 + 0.26 * Math.sin(Math.PI * t));
      p.setXYZ(i, x + r * 0.85, y + 1.4 + t * 4.3, z + s * r * 0.47 + 0.05 * Math.sin(t * 7));
    }
    g.computeVertexNormals();
    pool(g, flag);
  }
  // Align the fan zone with the main roadway and leave the harbour turn open.
  const coast = roads[0].pts;
  let last = -Infinity;
  for (let i = 1; i < coast.length; i++) {
    let [x, z] = coast[i];
    if (x > 222 || x < -324 || z < 345 || x - last < 12) continue;
    last = x;
    for (const s of [-1, 1]) {
      const gap = s > 0 && Math.abs(x + 100) < 16;
      if (gap) continue;
      palm(x, z + s * (11 + random() * 1.25), 0.88 + random() * 0.27);
    }
  }
  for (const x of [-176, -144, -112, -80, -48, -16, 16, 48, 80, 112, 144, 176]) {
    const n = nearest(x, 419);
    if (n.seg.route !== 0) continue;
    for (let s of [-1, 1]) if (nearest(x, n.z + s * 8.46).distance > 7.5) lamp(x, n.z + s * 8.46, s);
  }
  for (let x of [-133, -126, -119, -112, -98, -89, -82, -75, -68, -61]) {
    let z = nearest(x, 420).z;
    for (let s of [-1, 1]) if (nearest(x, z + s * 8.17).distance > 7.32) pennant(x, z + s * 8.17, s);
  }
  const harbor = roads[4].pts;
  for (let i = 1; i < harbor.length - 1; i += 2) {
    let [x, z] = harbor[i],
      [nx, nz] = harbor[i + 1],
      a = Math.atan2(nz - z, nx - x);
    for (let side of [-1, 1])
      palm(x - Math.sin(a) * side * 10, z + Math.cos(a) * side * 10, 0.87 + random() * 0.38);
  }
  const fan = new T.MeshBasicMaterial({
    map: fanTexture(),
    vertexColors: true,
    side: T.DoubleSide,
    alphaTest: 0.39,
  });
  function breeze(mat, code) {
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.seconds = clock;
      // Print the pennant on both sides, readable in either direction.
      if (mat === flag)
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <map_fragment>',
          T.ShaderChunk.map_fragment.replace(
            'vMapUv',
            '(gl_FrontFacing ? vMapUv : vec2(vMapUv.x,1.-vMapUv.y))',
          ),
        );
      shader.vertexShader =
        'uniform float seconds;\n' +
        shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + code);
    };
    mat.customProgramCacheKey = () => code;
  }
  breeze(fan, 'transformed.y+=.13*uv.x*uv.x*sin(seconds*2.3+instanceMatrix[3].x+position.z);');
  breeze(flag, 'transformed.z+=.13*uv.y*sin(position.y*3.1+seconds*3.+position.x*.2);');
  const bark = palmBark();
  bark.repeat.set(1, 4);
  const wood = new T.MeshLambertMaterial({
    map: bark,
    emissive: '#775538',
    emissiveMap: bark,
    emissiveIntensity: 0.42,
  });
  const sets = [false, true].map((far) => {
    const parts = [
      new T.InstancedMesh(trunk(far), wood, saplings.length),
      new T.InstancedMesh(crown(economy, far), fan, saplings.length),
    ];
    parts.forEach((m) => {
      m.castShadow = !far;
      scene.add(m);
    });
    return parts;
  });
  const dummy = new T.Object3D();
  saplings.forEach(({ x, y, z, h, scale }, i) => {
    let a = random() * 6.28;
    dummy.position.set(x, y, z);
    dummy.scale.set(scale, h, scale);
    dummy.rotation.set(0, a, 0);
    dummy.updateMatrix();
    saplings[i].stem = dummy.matrix.clone();
    dummy.position.set(x + 0.38 * Math.cos(a) * scale, y + h, z - 0.38 * Math.sin(a) * scale);
    dummy.scale.setScalar(scale);
    dummy.updateMatrix();
    saplings[i].top = dummy.matrix.clone();
  });
  let lastX = Infinity,
    lastZ = Infinity;
  function stream(c) {
    if (Math.hypot(c.x - lastX, c.z - lastZ) < 8) return;
    lastX = c.x;
    lastZ = c.z;
    for (const set of sets) for (const m of set) m.count = 0;
    for (const p of saplings) {
      const d = (p.x - c.x) ** 2 + (p.z - c.z) ** 2;
      if (d > (economy ? 260 : 480) ** 2) continue;
      const [base, top] = sets[d < (economy ? 64 : 95) ** 2 ? 0 : 1];
      base.setMatrixAt(base.count++, p.stem);
      top.setMatrixAt(top.count++, p.top);
    }
    for (const set of sets)
      for (const m of set) {
        m.visible = m.count > 0;
        m.instanceMatrix.needsUpdate = true;
        if (m.visible) m.computeBoundingSphere();
      }
  }
  // Double-sided truss gantry with individual illuminated cross members.
  function gantry(x) {
    const z = nearest(x, 419).z,
      y = height(x, z);
    for (let s of [-1, 1]) {
      const b = z + 7.82 * s,
        q = height(x, b);
      block(x, q + 0.46, b, 1.51, 1.35, 1.27, iron);
      solid(x, q, b, 0.83, 7.88);
      for (let side of [-1, 1]) {
        const a = x + side * 0.54;
        beam([a, q, b], [a, y + 7.3, b], 0.16, alloy);
        if (side === 1)
          for (let j = 0; j < 6; j++)
            beam(
              [x + 0.54 * (j % 2 ? 1 : -1), y + 1 + j, b],
              [x + 0.54 * (j % 2 ? -1 : 1), y + 2 + j, b],
              0.078,
              alloy,
            );
        if (s === 1) beam([a, y + 6.05, z - 7.9], [a, y + 6.05, z + 7.9], 0.13, alloy);
      }
      block(x, q + 1, b, 0.96, 0.095, 1.3, colour);
    }
    block(x, y + 6.96, z, 1.19, 1.88, 16.3, iron);
    for (let s of [-1, 1]) {
      const geo = new T.PlaneGeometry(9.54, 1.85)
        .rotateY((s * Math.PI) / 2)
        .translate(x + s * 0.61, y + 6.96, z);
      pool(geo, sign);
      for (let i = 0; i < 6; i++)
        block(x, y + 6.2 + i * 0.29, z + s * (5.2 + i * 0.45), 1.236, 0.195, 1.04, colour);
    }
    for (let i = -6; i <= 6; i += 2) block(x, y + 5.992, z + i, 0.6, 0.078, 0.53, bright);
  }
  gantry(-54);
  // The viewing terrace has structural posts, glass panels and shade sails.
  for (let x of [-143, -127, -77, -61]) {
    let z = 390,
      y = height(x, z);
    block(x, y + 0.01, z, 15.8, 1.48, 10, stone);
    for (const s of [-1, 1]) {
      for (const a of [-1, 1]) {
        const h = s > 0 ? 5.8 : 4.7;
        beam([x + a * 7.61, y, z + s * 4.82], [x + a * 7.61, y + h, z + s * 4.82], 0.158, iron);
        solid(x + a * 7.61, y, z + s * 4.82, 0.13, h);
      }
    }
    for (let i = 0; i < 4; i++) solid(x - 6 + i * 4, y, z, 4.52, 1);
    for (let i = -3; i <= 3; i++) block(x + i * 2.35, y + 1.24, z + 4.72, 0.064, 1.02, 0.08, alloy);
    block(x, y + 1.74, z + 4.72, 15.6, 0.06, 0.085, alloy);
    block(x, y + 1.05, z + 4.69, 15.65, 0.53, 0.095, iron);
    for (let i = 0; i < 4; i++) block(x, y + 0.9 + i * 0.28, z + 2.9 - i * 1.2, 15, 0.39, 1.2, iron);
    const sail = new T.PlaneGeometry(15.8, 10.05, 14, 9);
    sail.rotateX(-Math.PI / 2);
    const p = sail.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i) / 7.9,
        v = p.getZ(i) / 5.025;
      p.setY(i, 5.16 + 0.56 * v - 0.78 * (1 - u * u) * (1 - 0.55 * v * v));
    }
    sail.computeVertexNormals();
    pool(sail.translate(x, y, z), stone);
  }
  stone.side = T.DoubleSide;
  for (const [mat, parts] of collect) {
    const m = new T.Mesh(mergeGeometries(parts), mat);
    m.castShadow = true;
    m.receiveShadow = true;
    scene.add(m);
    parts.forEach((p) => p.dispose());
  }
  return {
    lamps,
    update(time, day, c) {
      stream(c);
      clock.value = time;
      fan.color.setScalar(0.06 + day * 0.99);
      wood.emissiveIntensity = day * 0.64;
      flag.color.setScalar(0.45 + day * 0.55);
      bright.color.setScalar(0.94 + 2.6 * (1 - day));
    },
    dispose() {
      for (const set of sets) for (const m of set) m.dispose();
    },
  };
}
