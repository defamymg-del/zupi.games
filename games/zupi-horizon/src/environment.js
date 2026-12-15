import { verge, glazing } from './finishes.js';
import { swell } from './atmosphere.js';
import { roadFinish } from './optics.js';
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { horizon } from './coast.js';
import { boulevard } from './boulevard.js';
import { planting, woodland } from './planting.js';
import { reflectionProbe } from './materials.js';
import { valley } from './valley.js';
import { height, roads, nearest, TILE, obstacles, POI } from './world.js';
export async function environment(renderer, camera, settings) {
  const scene = new T.Scene();
  scene.background = new T.Color('#accadc');
  scene.fog = new T.FogExp2('#accadc', 0.0013);
  const staticMeshes = [],
    economy = settings.quality === 'low';
  const loader = new T.TextureLoader();
  const [groundMap, earthMap, roadMap, clouds, trees] = await Promise.all(
    ['grass', 'earth', 'road', 'clouds', 'trees'].map(async (name) => {
      const tex = await loader.loadAsync(HORIZON_TEXTURES?.[name] ?? './textures/' + name + '.webp');
      if (name !== 'clouds') tex.colorSpace = T.SRGBColorSpace;
      if (name !== 'trees') tex.wrapS = tex.wrapT = T.RepeatWrapping;
      tex.anisotropy = Math.min(
        name === 'trees' ? 2 : economy ? 4 : 8,
        renderer.capabilities.getMaxAnisotropy(),
      );
      return tex;
    }),
  );
  groundMap.repeat.set(29, 29);
  const plant = planting(trees, economy),
    updateSky = horizon(scene, clouds, economy);
  const env = reflectionProbe();
  scene.environment = env;
  obstacles.length = 0;
  const sun = new T.DirectionalLight('#fff0d6', 3.3);
  sun.castShadow = true;
  const shadowSize = ['high', 'ultra', 'cinema'].includes(settings.quality) ? 2048 : 1024;
  sun.shadow.mapSize.set(shadowSize, shadowSize);
  sun.shadow.camera.left = -40;
  sun.shadow.camera.right = 40;
  sun.shadow.camera.top = 40;
  sun.shadow.camera.bottom = -40;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 240;
  sun.shadow.normalBias = 0.026;
  sun.shadow.bias = -0.0002;
  scene.add(sun, sun.target);
  const ambient = new T.HemisphereLight('#cfebff', '#575539', 1.8);
  scene.add(ambient);
  let randomSeed = 7881;
  const rand = () => (randomSeed = (Math.imul(randomSeed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const landMat = new T.MeshLambertMaterial({ map: groundMap, vertexColors: true });
  verge(landMat, clouds, earthMap);
  const asphalt = new T.MeshStandardMaterial({
    map: roadMap,
    color: '#dad9da',
    roughness: 0.78,
    metalness: 0.03,
  });
  const surface = roadFinish(asphalt, clouds);
  const dirt = new T.MeshLambertMaterial({ map: earthMap, color: '#e3ccb1' });
  const marking = new T.MeshLambertMaterial({ color: '#dcd9c9' }),
    curb = new T.MeshLambertMaterial({ color: '#ad9b82' });
  function ribbon(pts, width, mat, offset = 0, yoff = 0.055) {
    let p = [],
      uv = [],
      ix = [],
      distance = 0;
    for (let i = 0; i < pts.length; i++) {
      const prev = pts[Math.max(0, i - 1)],
        next = pts[Math.min(pts.length - 1, i + 1)],
        dx = next[0] - prev[0],
        dz = next[1] - prev[1],
        l = Math.hypot(dx, dz) || 1;
      if (i) distance += Math.hypot(pts[i][0] - prev[0], pts[i][1] - prev[1]);
      for (let s of [-1, 1]) {
        let x = pts[i][0] + (-dz / l) * ((s * width) / 2 + offset),
          z = pts[i][1] + (dx / l) * ((s * width) / 2 + offset);
        p.push(x, height(x, z) + yoff, z);
        uv.push(s === -1 ? 0 : 1, distance / 21);
      }
      if (i) {
        if (
          (mat === marking || (mat === dirt && width > 11.8)) &&
          junctions.some(
            ([x, z]) => Math.hypot((pts[i][0] + prev[0]) * 0.5 - x, (pts[i][1] + prev[1]) * 0.5 - z) < 11,
          )
        )
          continue;
        let a = (i - 1) * 2;
        ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
    if (!ix.length) return;
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(p, 3));
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    geo.setIndex(ix);
    geo.computeVertexNormals();
    const m = new T.Mesh(geo, mat);
    m.receiveShadow = true;
    scene.add(m);
    staticMeshes.push(m);
    return m;
  }
  const junctions = roads.slice(1).flatMap((r) => [r.pts[0], r.pts.at(-1)]);
  for (const [ri, r] of roads.entries()) {
    const pts = [];
    for (let i = 1; i < r.pts.length; i++) {
      const a = r.pts[i - 1],
        b = r.pts[i];
      for (let j = 0; j < 3; j++) pts.push([a[0] + ((b[0] - a[0]) * j) / 3, a[1] + ((b[1] - a[1]) * j) / 3]);
    }
    pts.push(r.pts.at(-1));
    ribbon(pts, r.width + 2.6, dirt, 0, 0.014);
    ribbon(pts, r.width, r.kind === 'dirt' ? dirt : asphalt, 0, 0.056 + ri * 0.002);
    if (r.kind === 'asphalt') {
      ribbon(pts, 0.135, marking, -r.width / 2 + 0.44, 0.081);
      ribbon(pts, 0.135, marking, r.width / 2 - 0.44, 0.081);
      for (let i = 0; i < pts.length - 1; i += 5) ribbon(pts.slice(i, i + 2), 0.126, marking, 0, 0.083);
    }
  }
  const water = new T.Mesh(
    new T.PlaneGeometry(5000, 3500, 40, 25),
    new T.MeshStandardMaterial({
      color: '#126e89',
      roughness: 0.22,
      metalness: 0.57,
      transparent: true,
      opacity: 0.96,
    }),
  );
  water.rotation.x = -Math.PI / 2;
  water.position.set(0, -0.8, 2350);
  swell(water, clouds, surface.u.elapsed, surface.u.darkness);
  scene.add(water);
  const promenade = boulevard(scene, economy);
  const animateValley = valley(scene);
  const sectors = new Map();
  // Bake illumination footprints at the actual lamp positions, then blend them
  // with the road BRDF as daylight fades. No per-lamp shadow maps are needed.
  const pools = document.createElement('canvas');
  pools.width = 1024;
  pools.height = 256;
  const poolCtx = pools.getContext('2d');
  poolCtx.fillStyle = 'black';
  poolCtx.fillRect(0, 0, 1024, 256);
  for (const [x, z] of promenade.lamps) {
    const u = 512 + x * 2.56,
      v = 128 + (z - 410) * 2.56;
    const glow = poolCtx.createRadialGradient(u, v, 0, u, v, 38);
    glow.addColorStop(0, '#ffffff');
    glow.addColorStop(0.4, '#848484');
    glow.addColorStop(1, '#00000000');
    poolCtx.fillStyle = glow;
    poolCtx.fillRect(u - 39, v - 39, 78, 78);
  }
  const lampMap = new T.CanvasTexture(pools);
  lampMap.flipY = false;
  surface.u.lampMap.value = lampMap;
  const glowGeo = new T.BufferGeometry();
  glowGeo.setAttribute(
    'position',
    new T.Float32BufferAttribute(
      promenade.lamps.flatMap(([x, z, y]) => [x, y, z]),
      3,
    ),
  );
  const halos = new T.Points(
    glowGeo,
    new T.ShaderMaterial({
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      uniforms: { brightness: surface.u.darkness },
      vertexShader: `
    void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(1150./max(1.,-p.z),3.,135.);}`,
      fragmentShader: `uniform float brightness;void main(){float d=length(gl_PointCoord-.5)*2.;
   gl_FragColor=vec4(1.,.823,.556,brightness*(.19*exp(-d*d*4.)+.7*exp(-d*d*67.))*(1.-smoothstep(.6,1.,d)));}
   `,
    }),
  );
  scene.add(halos);

  let visibleDist = 2;
  function sector(sx, sz) {
    randomSeed = ((sx * 73856093) ^ (sz * 19349663) ^ 8241) >>> 0;
    const group = new T.Group();
    let geo = new T.PlaneGeometry(TILE, TILE, economy ? 24 : 32, economy ? 24 : 32);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position,
      cols = [];
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i) + sx * TILE,
        z = pos.getZ(i) + sz * TILE,
        h = height(x, z);
      pos.setXYZ(i, x, h - 0.082 * T.MathUtils.smoothstep(12 - nearest(x, z).distance, 1, 6), z);
      let c = new T.Color(z > 640 ? '#fff1c8' : h > 35 ? '#c1ab90' : '#e1e2bd');
      let noise =
        Math.sin(x * 0.17 + z * 0.13) * 0.042 + Math.sin(z * 0.093 + Math.cos(x * 0.043) * 1.6) * 0.032;
      c.offsetHSL(0, 0, noise);
      cols.push(c.r, c.g, c.b);
    }
    geo.setAttribute('color', new T.Float32BufferAttribute(cols, 3));
    geo.computeVertexNormals();
    let mesh = new T.Mesh(geo, landMat);
    mesh.receiveShadow = true;
    group.add(mesh);
    plant.grow(group, sx, sz);
    scene.add(group);
    sectors.set(sx + ',' + sz, group);
  }
  // City blocks are aligned to the road and kept away from drivable ribbons.
  const materials = ['#e5d6bd', '#d5ba95', '#e9dfc9', '#a8b8b9'].map(
    (color) => new T.MeshStandardMaterial({ color, roughness: 0.88 }),
  );
  const winMat = new T.MeshStandardMaterial({
      map: glazing(),
      color: '#d9e8f1',
      roughness: 0.23,
      metalness: 0.36,
    }),
    roofMat = new T.MeshStandardMaterial({ color: '#ae735a', roughness: 1 });
  function box(parent, x, y, z, w, h, d, mat) {
    let m = new T.Mesh(new T.BoxGeometry(w, h, d), mat);
    if (mat === winMat) {
      const uv = m.geometry.attributes.uv;
      for (let j = 0; j < uv.count; j++) {
        const face = Math.floor(j / 4);
        const repeat = w < 2 ? 0.25 : face < 2 ? 1.5 : 3;
        uv.setX(j, uv.getX(j) * repeat);
      }
    }
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    staticMeshes.push(m);
    return m;
  }
  randomSeed = 712;
  for (let i = 0; i < 22; i++) {
    let z = 75 + i * 12,
      x = -400 + (i % 2 ? 34 : -36),
      y = height(x, z),
      h = 7 + (i % 5) * 2;
    if (nearest(x, z).distance < 15) continue;
    let g = new T.Group();
    scene.add(g);
    box(g, x, y + h / 2 - 0.75, z, 12, h + 1.5, 9, materials[i % 4]);
    box(g, x, y + h + 0.2, z, 13, 0.4, 10, roofMat);
    box(g, x, y + 0.14, z, 16, 0.28, 13, curb);
    for (let k = 2; k < h; k += 2.6)
      for (let q = -1; q <= 1; q++)
        for (let side of [-1, 1]) {
          box(g, x + q * 3.1, y + k, z + side * 4.53, 1.3, 1.6, 0.09, winMat);
          box(g, x + q * 3.1, y + k - 0.9, z + side * 4.6, 1.7, 0.12, 0.35, curb);
        }
    obstacles.push({ x, z, r: 7.7, y, h });
  }
  const signMat = new T.MeshStandardMaterial({ color: '#29445c', roughness: 0.5 });
  function label(text, x, y, z, w = 10) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 128;
    let g = c.getContext('2d');
    g.fillStyle = '#111f31';
    g.fillRect(0, 0, 512, 128);
    g.fillStyle = '#b5ff3d';
    g.fillRect(0, 116, 512, 12);
    g.fillStyle = '#fff';
    g.font = '800 44px sans-serif';
    g.textAlign = 'center';
    g.fillText(text, 256, 78, 466);
    let m = new T.Mesh(
      new T.PlaneGeometry(w, w / 4),
      new T.MeshBasicMaterial({
        map: Object.assign(new T.CanvasTexture(c), { colorSpace: T.SRGBColorSpace }),
        side: T.DoubleSide,
      }),
    );
    m.position.set(x, y, z);
    scene.add(m);
    staticMeshes.push(m);
    return m;
  }
  for (const p of POI) {
    let x = p.x,
      z = p.z - 16;
    for (let k = 0; k < 16 && nearest(x, z).distance < 12; k++) {
      x = p.x + Math.sin(k * 2.4) * 21;
      z = p.z + Math.cos(k * 2.4) * 21;
    }
    if (nearest(x, z).distance < 12) continue;
    const y = height(x, z);
    label(p.name.toUpperCase(), x, y + 2.19, z, 5.3);
    for (let d of [-1.97, 1.97]) {
      box(scene, x + d, y + 0.94, z, 0.077, 2.54, 0.077, signMat);
      obstacles.push({ x: x + d, y, z, h: 3, r: 0.1 });
    }
  }
  const stripe = new T.MeshLambertMaterial({ color: '#e4e0cc' }),
    reflector = new T.MeshLambertMaterial({ color: '#ff9f31' });
  for (const road of roads)
    if (road.kind === 'asphalt') {
      const points = road.pts;
      for (let i = 1; i < points.length - 1; i += economy ? 5 : 3) {
        const [x, z] = points[i],
          dx = points[i + 1][0] - x,
          dz = points[i + 1][1] - z;
        const d = (road.width / 2 + 1.04) / Math.hypot(dx, dz);
        for (let side of [-1, 1]) {
          let a = x - side * dz * d,
            b = z + side * dx * d,
            y = height(a, b);
          if (nearest(a, b).distance < road.width * 0.5 + 0.7) continue;
          box(scene, a, y + 0.34, b, 0.128, 0.85, 0.132, stripe);
          box(scene, a, y + 0.689, b, 0.136, 0.172, 0.144, signMat);
          box(scene, a, y + 0.712, b, 0.139, 0.054, 0.148, reflector);
        }
      }
    }
  // The low pavilion sits off both roads, with cantilevered roof and dark glazing.
  for (const x of [-145, -72]) {
    const z = 454,
      y = height(x, z);
    box(scene, x, y + 1.9, z, 22, 5.6, 11, winMat);
    box(scene, x, y + 4.73, z, 25, 0.41, 14, stripe);
    box(scene, x, y + 4.36, z, 25, 0.32, 14, signMat);
    for (let i = -5; i <= 5; i++) box(scene, x + i * 2, y + 2, z - 5.7, 0.135, 5, 0.25, curb);
    obstacles.push({ x, z, r: 11, y, h: 5 });
  }
  scene.updateMatrixWorld(true);
  const batches = new Map();
  for (const mesh of staticMeshes) {
    let geo = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
    geo.applyMatrix4(mesh.matrixWorld);
    const key =
      mesh.material.uuid +
      (mesh.geometry.type === 'BoxGeometry'
        ? ':' + Math.floor(mesh.position.x / 480) + ':' + Math.floor(mesh.position.z / 480)
        : '');
    if (!batches.has(key)) batches.set(key, [mesh.material, []]);
    batches.get(key)[1].push(geo);
    mesh.removeFromParent();
    mesh.geometry.dispose();
  }
  for (const [mat, geos] of batches.values()) {
    const m = new T.Mesh(mergeGeometries(geos), mat);
    m.receiveShadow = true;
    m.geometry.computeBoundingSphere();
    m.castShadow = ![asphalt, dirt, marking].includes(mat);
    scene.add(m);
    geos.forEach((g) => g.dispose());
  }
  const distantGeo = new T.PlaneGeometry(4120, 3200, economy ? 124 : 190, economy ? 96 : 150);
  distantGeo.rotateX(-Math.PI / 2);
  distantGeo.translate(0, 0, -580);
  const dp = distantGeo.attributes.position;
  for (let i = 0; i < dp.count; i++) {
    let x = dp.getX(i),
      z = dp.getZ(i);
    dp.setY(i, height(x, z) - 1.5);
  }
  distantGeo.computeVertexNormals();
  const updateForest = woodland(scene, trees, economy);
  const farLand = new T.Mesh(distantGeo, new T.MeshLambertMaterial({ color: '#7a7a4c' }));
  farLand.receiveShadow = true;
  scene.add(farLand);
  let hour = settings.hour,
    wet = settings.weather === 'rain' ? 1 : 0;
  const rainGeo = new T.BufferGeometry();
  const drops = [];
  // World-relative streaks. Anchor the field to the car but scroll the actual
  // drop positions to avoid dragging them with the camera.
  for (let i = 0; i < (economy ? 400 : 1550); i++) {
    const x = rand() * 51,
      z = rand() * 51,
      y = rand() * 21,
      l = 0.19;
    drops.push(x, y, z, x + 0.018, y + l, z + 0.012);
  }
  rainGeo.setAttribute('position', new T.Float32BufferAttribute(drops, 3));
  const rain = new T.LineSegments(
    rainGeo,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { seconds: surface.u.elapsed, wet: surface.u.wetLevel, night: surface.u.darkness },
      vertexShader: `
    uniform float seconds;varying float dist;
    void main(){
     vec3 origin=modelMatrix[3].xyz;
     vec3 seed=position;
     // Wrap both endpoints together at cell boundaries.
     float tip=float(gl_VertexID%2);
     vec3 stretch=vec3(.018,.19,.012)*tip;
     vec3 delta=seed-stretch-vec3(1.37,16.,.66)*seconds-origin;
     vec3 center=vec3(25.5,10.5,25.5);
     vec3 uv=mod(delta+center,center*2.)-center+stretch;
     vec4 eye=modelViewMatrix*vec4(uv,1.);
     dist=length(eye.xyz);
     gl_Position=projectionMatrix*eye;
    }`,
      fragmentShader: `
    uniform float wet,night;varying float dist;
    void main(){
     float mask=smoothstep(.75,4.,dist)*(1.-smoothstep(8.,23.,dist));
     gl_FragColor=vec4(.79,.889,1.,wet*mask*(.157-.093*night));
    }`,
    }),
  );
  rain.frustumCulled = false;
  scene.add(rain);

  return {
    scene,
    sun,
    roads,
    asphalt,
    surface,
    ground: [asphalt, dirt, marking, landMat, farLand, water, rain],
    update(c, time, settings, dt) {
      hour += (settings.hour - hour) * Math.min(1, dt * 0.7);
      wet += ((settings.weather === 'rain' ? 1 : 0) - wet) * Math.min(1, dt * 0.15);
      const phi = ((hour - 6) / 12) * Math.PI,
        dir = new T.Vector3(-Math.cos(phi) * 0.46, Math.sin(phi), -Math.cos(phi) * 0.89 + 0.08).normalize();
      const daylight = T.MathUtils.smoothstep(dir.y, -0.11, 0.36);
      updateSky(camera, dir, time, wet, daylight);
      promenade.update(time, daylight, c);
      animateValley(time);
      plant.wind.value = time;
      updateForest(0.055 + 0.89 * daylight * (1 - wet * 0.5), settings.quality === 'low');
      plant.foliage.color.setScalar((0.06 + daylight * 0.81) * (1 - wet * 0.4));
      sun.position.set(c.x + dir.x * 100, c.y + dir.y * 100, c.z + dir.z * 100);
      sun.target.position.set(c.x, c.y, c.z);
      sun.color.set('#ff9858').lerp(new T.Color('#fff4e8'), T.MathUtils.smoothstep(dir.y, 0.07, 0.63));
      ambient.color.set('#7199d4').lerp(new T.Color('#cce2ff'), Math.max(0, dir.y));
      ambient.groundColor.set('#785748').lerp(new T.Color('#635e50'), Math.max(0, dir.y));
      sun.intensity = daylight * (5.24 + dir.y * 0.37) * (1 - wet * 0.82);
      ambient.intensity = (0.12 + daylight * 1.24) * (1 - wet * 0.19);
      scene.environmentIntensity = (0.108 + daylight * 0.84) * (1 - wet * 0.3);
      scene.fog.color
        .set('#15243a')
        .lerp(
          new T.Color('#ccac98').lerp(new T.Color('#acbed1'), Math.min(1, Math.max(dir.y, 0) + wet * 0.8)),
          daylight,
        );
      scene.fog.density = 0.00138 + wet * 0.0024;
      asphalt.roughness = 0.64 - wet * 0.21;
      asphalt.color.setRGB(0.86, 0.785, 0.716).multiplyScalar(1 - wet * 0.51);
      surface.u.sunDir.value.copy(dir);
      surface.u.darkness.value = 1 - T.MathUtils.smoothstep(dir.y, 0.005, 0.23);
      halos.visible = surface.u.darkness.value > 0.015;
      surface.u.wetLevel.value = wet;
      surface.u.elapsed.value = time;
      rain.visible = wet > 0.1;
      rain.position.set(c.x, c.y + 3, c.z);
      water.material.roughness = 0.18 + Math.sin(time * 0.4) * 0.03;
      water.position.y = -0.8 + Math.sin(time * 0.35) * 0.1;
      visibleDist = settings.quality === 'low' ? 1 : 2;
      const sx = Math.round(c.x / TILE),
        sz = Math.round(c.z / TILE);
      for (let x = sx - visibleDist; x <= sx + visibleDist; x++)
        for (let z = sz - visibleDist; z <= sz + visibleDist; z++) {
          if (Math.abs(x) > 12 || z < -13 || z > 5) continue;
          if (!sectors.has(x + ',' + z)) sector(x, z);
        }
      for (const [key, g] of sectors) {
        let [x, z] = key.split(',').map(Number);
        if (Math.abs(x - sx) > visibleDist + 1 || Math.abs(z - sz) > visibleDist + 1) {
          scene.remove(g);
          plant.release(g);
          sectors.delete(key);
        }
      }
      return { wet, hour, sectors: sectors.size };
    },
    dispose() {
      lampMap.dispose();
      surface.dispose();
      promenade.dispose();
      env.dispose();
      obstacles.length = 0;
      trees.dispose();
      clouds.dispose();
      plant.shade.dispose();
      scene.traverse((o) => {
        o.geometry?.dispose();
        if (o.material)
          for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
            m.map?.dispose();
            m.dispose();
          }
      });
      groundMap.dispose();
      earthMap.dispose();
      roadMap.dispose();
    },
  };
}
