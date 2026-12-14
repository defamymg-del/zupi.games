import { guidance } from './guidance.js';
import { Room, pose, ranking, checkpoints as getCheckpoints } from './room.js';
import { convoy, onlinePanel } from './convoy.js';
import { resolutionController } from './adaptive.js';
import { film } from './film.js';
import { roadMirror, bodyProbe } from './optics.js';
import { studio } from './studio.js';
import { rearView } from './cockpit.js';
import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import {
  rawHeight,
  roads,
  rideHeight,
  POI,
  events,
  height,
  nearest,
  surface,
  gps,
  obstacles,
  clamp,
} from './world.js';
import { cars, createCar, step, DT } from './physics.js';
import { vehicle } from './car.js';
import { environment } from './environment.js';
import { tyreEffects } from './trails.js';
import { Sound } from './sound.js';
import { load, save, mergeProgress, restoreProgress } from './save.js';
const $ = (id) => document.getElementById(id);
let renderer,
  world,
  model,
  composer,
  grading,
  orbit,
  sound = new Sound(),
  data = load(),
  c = createCar(cars.find((c) => c.id === data.selected) || cars[0]),
  mode = 'menu',
  tab = 'home',
  lights = false,
  cameraIndex = 0,
  acc = 0,
  last = 0,
  clock = 0,
  saveClock = 0,
  toastClock = 0,
  frames = 0,
  frameTime = 0,
  fps = 0,
  race = null,
  destination = null,
  path = [],
  drift = 0,
  stopped = false;
const keys = new Set(),
  touch = new Set(),
  camera = new T.PerspectiveCamera(60, 1, 0.1, 2200),
  keysOnce = new Set();
let env = { wet: 0 };
const follow = new T.Vector3(),
  look = new T.Vector3(),
  camPos = new T.Vector3();
const quality = {
  low: { ratio: 0.65, shadow: false, far: 700, traffic: 10 },
  medium: { ratio: 1, shadow: true, far: 1100, traffic: 19 },
  high: { ratio: 1.35, shadow: true, far: 1500, traffic: 24 },
  ultra: { ratio: 1.7, shadow: true, far: 1900, traffic: 30 },
  cinema: { ratio: 2, shadow: true, far: 2200, traffic: 32 },
};
const traffic = [];
const resolution = resolutionController();
let activeScale = 1;
const rearCamera = rearView(),
  reflection = roadMirror(),
  probe = bodyProbe();
let repaintStudio = true;
let trails,
  showroom,
  garageAngle = -2.24;

let guide, others, solo;
const room = new Room({
  create: (id) => window.horizonPeer(id),
  pose: () => pose(c, data.paints[c.spec.id] || c.spec.color, lights || env.hour < 7 || env.hour > 18),
  climate: () => [data.settings.hour, data.settings.weather],
  toast,
  refresh() {
    if (stopped) return;
    const b = document.querySelector('[data-tab=online]');
    b.classList.toggle('request', room.pending.size > 0);
    b.textContent = room.pending.size ? 'Online · ' + room.pending.size : 'Online';
    for (const key of ['events', 'garage', 'profile'])
      document.querySelector('[data-tab=' + key + ']').disabled = room.phase !== 'idle';
    document.body.classList.toggle('inRoom', room.active);
    if (mode === 'menu' && (tab === 'online' || tab === 'home')) renderPanel();
  },
  enter(id) {
    data.distance = Math.max(data.distance, c.km);
    persist();
    solo = c;
    placeDriver(id, [-100, 420], [-80, 420.6]);
    traffic.forEach((v) => (v.visual.root.visible = false));
    if (mode !== 'menu' || tab !== 'online') openMenu('online');
  },
  exit(msg) {
    others.clear();
    race = null;
    refreshGate();
    c = solo;
    solo = null;
    cameraSnap = true;
    previous = { ...c };
    acc = 0;
    if (!stopped) {
      $('mapDialog').close();
      openMenu('online');
      if (msg) toast(msg);
    }
  },
  race(e, start) {
    if (e) startEvent(e, start);
    else {
      race = null;
      refreshGate();
      toast('Conducción libre');
    }
  },
  snap(rows) {
    others.sync(rows, room.id);
    if (!race?.online) return;
    const own = rows.find((p) => p.id === room.id);
    if (!own || own.at > race.checkpoints.length) return;
    if (own.at !== race.at) {
      race.at = own.at;
      refreshGate();
    }
    if (own.finish !== null && race.finish == null) {
      race.finish = own.finish;
      toast('Meta · ' + own.finish.toFixed(2) + ' s · Clasificación en Online');
    }
  },
});
function placeDriver(id, p, n) {
  const angle = Math.atan2(-(n[0] - p[0]), -(n[1] - p[1]));
  const lane = id % 2 ? -2.25 : 2.25,
    offset = Math.floor((id - 1) / 2) * 5.5;
  c = createCar(
    c.spec,
    p[0] + lane * Math.cos(angle) + offset * Math.sin(angle),
    p[1] - lane * Math.sin(angle) + offset * Math.cos(angle),
  );
  c.yaw = angle;
  previous = { ...c };
  acc = 0;
  cameraSnap = true;
  drift = 0;
}
function toast(message) {
  $('toast').textContent = message;
  $('toast').classList.add('on');
  toastClock = 3.5;
}
function persist() {
  if (!room.active) data.distance = Math.max(data.distance, c.km);
  const ok = save(data);
  $('saveStatus').textContent = ok
    ? 'Progreso local en este navegador · Copia de respaldo automática'
    : 'No se ha podido guardar. Exporta una copia desde Piloto.';
  return ok;
}
function updatePaint() {
  repaintStudio = true;
  const style = data.custom?.[c.spec.id] || {};
  const finish = style.finish ?? data.finish;
  model.kit.vinyl.visible = style.vinyl ?? true;
  model.kit.wing.visible = c.spec.id !== 'bruma' && (style.wing ?? true);
  model.kit.ink.color.set(style.stripe || '#161b22');
  model.rims.color.set(style.rims || '#bbc1c9');
  model.setPlate(style.plate || 'ZUPI');
  model.caliper.color.set(style.caliper || '#eb3b19');
  model.paint.color.set(data.paints[c.spec.id] || c.spec.color);
  model.paint.clearcoat = finish === 'matte' ? 0.08 : 1;
  model.paint.roughness = finish === 'matte' ? 0.78 : finish === 'gloss' ? 0.12 : 0.185;
  model.paint.metalness = finish === 'metal' ? 0.63 : 0.13;
}
function applyQuality() {
  const q = quality[data.settings.quality] || quality.medium;
  renderer.shadowMap.enabled = q.shadow;
  const mapSize = ['high', 'ultra', 'cinema'].includes(data.settings.quality) ? 2048 : 1024;
  if (world.sun.shadow.mapSize.x !== mapSize) {
    world.sun.shadow.mapSize.set(mapSize, mapSize);
    world.sun.shadow.map?.dispose();
    world.sun.shadow.map = null;
  }
  camera.far = q.far;
  camera.fov = data.settings.fov || 60;
  camera.updateProjectionMatrix();
  resize();
  world.asphalt.needsUpdate = true;
}
function resize() {
  repaintStudio = true;
  const w = innerWidth,
    h = innerHeight;
  const q = quality[data.settings.quality] || quality.medium;
  renderer.setPixelRatio(
    Math.min(q.ratio * Math.min(devicePixelRatio || 1, 1.5), Math.sqrt(8294400 / (w * h))),
  );
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = (data.settings.fov || 60) + Math.max(0, (1 - w / h) * 36);
  camera.updateProjectionMatrix();
  composer?.setPixelRatio(renderer.getPixelRatio());
  composer?.setSize(w, h);
}
function reset() {
  cameraSnap = true;
  const p = nearest(c.x, c.z),
    s = p.seg;
  c.x = p.x;
  c.z = p.z;
  c.y = rideHeight(c.x, c.z) + 0.72;
  c.vx = c.vz = c.vy = c.yawV = 0;
  c.yaw = Math.atan2(-(s.bx - s.ax), -(s.bz - s.az));
  c.damage = 0;
  previous = { ...c };
  camera.position.set(c.x + 7, c.y + 3, c.z + 7);
  follow.set(c.x, c.y + 0.5, c.z);
  toast('Vehículo recuperado');
}
function input() {
  const pad = navigator.getGamepads?.()[0];
  let steer =
      (keys.has('KeyD') || keys.has('ArrowRight') || touch.has('right') ? 1 : 0) -
      (keys.has('KeyA') || keys.has('ArrowLeft') || touch.has('left') ? 1 : 0),
    gas = keys.has('KeyW') || keys.has('ArrowUp') || touch.has('gas') ? 1 : 0,
    brake = keys.has('KeyS') || keys.has('ArrowDown') || touch.has('brake') ? 1 : 0;
  if (pad) {
    const a = pad.axes[0] || 0,
      dead = data.settings.deadzone ?? 0.13;
    if (Math.abs(a) > dead) steer = (Math.sign(a) * (Math.abs(a) - dead)) / (1 - dead);
    gas = Math.max(gas, pad.buttons[7]?.value || 0);
    brake = Math.max(brake, pad.buttons[6]?.value || 0);
    if (pad.buttons[9]?.pressed && !input.start) openMenu();
    input.start = pad.buttons[9]?.pressed;
  }
  return {
    steer: clamp(steer * (data.settings.sensitivity || 1), -1, 1),
    gas,
    brake,
    handbrake: keys.has('Space') || touch.has('handbrake') || !!pad?.buttons[0]?.pressed,
    shift: keysOnce.has('KeyE') ? 1 : keysOnce.has('KeyQ') ? -1 : 0,
  };
}
function changeCar(id) {
  const spec = cars.find((s) => s.id === id);
  if (!spec || !data.owned.includes(id)) return;
  const prev = c;
  world.scene.remove(model.root);
  model.dispose();
  c = createCar(spec, prev.x, prev.z);
  c.yaw = prev.yaw;
  c.km = prev.km;
  model = vehicle(spec, data.paints[id] || spec.color);
  world.scene.add(model.root);
  previous = { ...c };
  data.selected = id;
  updatePaint();
  persist();
  renderPanel();
}
function buy(id) {
  const spec = cars.find((s) => s.id === id);
  if (!spec || data.owned.includes(id) || data.credits < spec.price) return;
  data.credits -= spec.price;
  data.owned.push(id);
  persist();
  changeCar(id);
  toast(spec.name + ' añadido a tu colección');
}
function startEvent(e, onlineStart = null) {
  if (room.phase !== 'idle' && onlineStart === null) return;
  const road = roads[e.route],
    p = road.pts[0],
    n = road.pts[1];
  c.x = p[0];
  c.z = p[1];
  c.y = rideHeight(c.x, c.z) + 0.72;
  c.yaw = Math.atan2(-(n[0] - p[0]), -(n[1] - p[1]));
  c.vx = c.vz = c.vy = 0;
  if (onlineStart !== null) placeDriver(room.id, p, n);
  const checkpoints = getCheckpoints(e);
  previous = { ...c };
  camera.position.set(c.x + 7, c.y + 3, c.z + 7);
  race = {
    event: e,
    time: 0,
    at: 1,
    checkpoints,
    countdown: onlineStart === null ? 3 : 4,
    online: onlineStart !== null,
    start: onlineStart,
  };
  closeMenu();
  toast(race.online ? 'Carrera privada · ' + e.name : 'Salida en 3 segundos');
  refreshGate();
}
const gateMat = new T.MeshBasicMaterial({ color: '#c0f56f', transparent: true, opacity: 0.8 });
let gate;
function refreshGate() {
  if (gate) {
    world.scene.remove(gate);
    gate.traverse((o) => o.geometry?.dispose());
  }
  gate = null;
  if (!race) return;
  const p = race.checkpoints[race.at];
  if (!p) return;
  gate = new T.Group();
  for (let side of [-1, 1]) {
    let post = new T.Mesh(new T.CylinderGeometry(0.13, 0.13, 7, 8), gateMat);
    post.position.set(side * 7, 3.5, 0);
    gate.add(post);
  }
  let arc = new T.Mesh(new T.BoxGeometry(14, 0.14, 0.14), gateMat);
  arc.position.y = 7;
  gate.add(arc);
  gate.position.set(p[0], height(p[0], p[1]), p[1]);
  const prev = race.checkpoints[race.at - 1];
  gate.rotation.y = Math.atan2(p[0] - prev[0], p[1] - prev[1]);
  world.scene.add(gate);
}
function updateRace(dt) {
  if (!race) return;
  if (race.online) {
    const t = (performance.now() - race.start) / 1000;
    race.countdown = Math.max(0, -t);
    race.time = race.finish ?? Math.max(0, t);
    return;
  }
  if (race.countdown > 0) {
    race.countdown -= dt;
    return;
  }
  race.time += dt;
  const p = race.checkpoints[race.at];
  if (p && Math.hypot(c.x - p[0], c.z - p[1]) < 20) {
    race.at++;
    if (race.at >= race.checkpoints.length) {
      const e = race.event,
        previous = data.races[e.id],
        first = !previous,
        best = previous ? Math.min(previous.best, race.time) : race.time;
      data.races[e.id] = { best, count: (previous?.count || 0) + 1 };
      const reward = first ? e.reward : Math.round(e.reward * 0.35);
      data.credits += reward;
      data.xp += first ? 300 : 100;
      toast('Meta · ' + race.time.toFixed(2) + ' s · +' + reward + ' CR');
      race = null;
      refreshGate();
      persist();
    } else refreshGate();
  }
}
const northLoop = roads[5].pts.concat(
  roads[0].pts
    .slice(
      1,
      roads[0].pts.findIndex(([x, z]) => x === 520 && z === 270),
    )
    .reverse(),
);
northLoop.push(northLoop[0]);
const coastExit = roads[0].pts.findIndex(([x, z]) => x === 520 && z === 270);
const upper = roads[5].pts.findIndex(([x, z]) => x === 840 && z === -1440);
const valleyLoop = roads[6].pts.concat(
  roads[0].pts
    .slice(
      coastExit,
      coastExit + roads[0].pts.slice(coastExit).findIndex(([x, z]) => x === 510 && z === -170),
    )
    .reverse(),
  roads[5].pts.slice(upper, -1).reverse(),
);
const circuits = [roads[0].pts, northLoop, valleyLoop];
const circuitFor = (i) => (i % 4 === 2 ? 2 : i % 3 === 0 ? 0 : 1);
const fleetSize = () => (quality[data.settings.quality] || quality.medium).traffic;
function makeTraffic() {
  for (let i = traffic.length; i < fleetSize(); i++) {
    let spec = cars[(i + 1) % 3],
      v = vehicle(spec, ['#e2dfd3', '#566270', '#436a77', '#6c5345'][i % 4], true);
    v.root.scale.setScalar(1);
    v.root.visible = false;
    world.scene.add(v.root);
    traffic.push({
      visual: v,
      t: i === 0 ? 72 : i === 1 ? 49 : i === 2 ? 48 : (i * 149.33) % circuits[circuitFor(i)].length,
      speed: i % 3 === 0 ? 12 : 18,
      dir: circuitFor(i) === 2 ? (i % 8 === 2 ? -1 : 1) : i % 2 ? 1 : -1,
      pos: new T.Vector3(),
    });
  }
}
function updateTraffic(dt) {
  const cap = fleetSize();
  traffic.forEach((v, i) => {
    const r = circuits[circuitFor(i)];
    if (i >= cap) {
      v.visual.root.visible = false;
      return;
    }
    v.t = (v.t + r.length - 1) % (r.length - 1);
    let index = Math.floor(v.t) % (r.length - 1),
      a = r[index],
      b = r[index + 1],
      f = v.t % 1,
      dx = b[0] - a[0],
      dz = b[1] - a[1],
      len = Math.hypot(dx, dz);
    const lane = 2.7 * v.dir,
      x = a[0] + dx * f - (dz / len) * lane,
      z = a[1] + dz * f + (dx / len) * lane;
    const ahead = Math.hypot(c.x - (x + (dx / len) * 8 * v.dir), c.z - (z + (dz / len) * 8 * v.dir)) < 8;
    v.t += (v.dir * ((ahead ? 0 : v.speed) * dt)) / len;
    const elev = rideHeight(x, z) + 0.72;
    const slopeF = v.dir * Math.atan((height(...b) - height(...a)) / len);
    const cc = {
      x,
      z,
      y: elev,
      yaw: Math.atan2(-dx * v.dir, -dz * v.dir),
      pitch: slopeF,
      slopeF,
      roll: 0,
      speed: ahead ? 0 : v.speed,
      steer: 0,
      wheelOffsets: [1, -1, 1, -1].map((n) => -0.36 + n * 1.38 * Math.sin(slopeF)),
    };
    v.pos.set(x, elev, z);
    const dist = Math.hypot(c.x - x, c.z - z);
    v.visual.root.visible = dist < (data.settings.quality === 'low' ? 140 : 250);
    if (v.visual.root.visible) v.visual.update(cc, dt, lights);
    if (dist < 3.6 && mode === 'drive') {
      let nx = (c.x - x) / Math.max(0.01, dist),
        nz = (c.z - z) / Math.max(0.01, dist);
      c.x = x + nx * 3.6;
      c.z = z + nz * 3.6;
      c.vx *= 0.25;
      c.vz *= 0.25;
      c.damage = Math.min(100, c.damage + 2);
      v.t -= 0.2 * v.dir;
    }
  });
}
function fx(dt, inp) {
  if (c.speed > 7 && Math.abs(c.slip) > 0.15) drift += c.speed * Math.abs(c.slip) * dt * 8;
  trails.update(c, dt, camera, env.wet, surface(c.x, c.z), inp.handbrake);
}
let cameraSnap = true;
const lastCar = new T.Vector3();
function positionCamera(dt) {
  const f = new T.Vector3(-Math.sin(c.yaw), 0, -Math.cos(c.yaw)),
    right = new T.Vector3(Math.cos(c.yaw), 0, -Math.sin(c.yaw)),
    base = new T.Vector3(c.x, c.y, c.z);
  if (mode === 'photo') {
    cameraSnap = true;
    orbit.enabled = true;
    orbit.target.copy(base).add(new T.Vector3(0, -0.03, 0));
    orbit.update();
    return;
  }
  orbit.enabled = false;
  const cinematic = mode === 'menu' || cameraIndex === 5;
  if (cinematic) {
    let a = 0.67 + clock * 0.066;
    camPos.set(c.x + Math.sin(a) * 5.35, c.y + 0.69, c.z + Math.cos(a) * 5.35);
    look.copy(base).add(new T.Vector3(0, -0.045, 0));
    if (mode === 'menu' && tab === 'home' && camera.aspect > 1.3)
      look.add(new T.Vector3(-1.11 * Math.cos(a), 0.04, 1.11 * Math.sin(a)));
  } else if (cameraIndex < 2) {
    const distance =
      (cameraIndex === 0
        ? 4.49 + Math.max(0, 1.67 - camera.aspect) * 1.8 + Math.max(0, 60 - camera.fov) * 0.055
        : 8.1) +
      Math.min(0.8, c.speed * 0.016) +
      Math.max(0, 1 - camera.aspect) * 4.6;
    camPos
      .copy(base)
      .addScaledVector(f, -distance)
      .addScaledVector(right, c.yawV * 0.47);
    camPos.y += (cameraIndex === 0 ? 1.26 : 2.86) - Math.sin(c.pitch) * distance;
    look.copy(base).addScaledVector(f, 4.35).y +=
      (cameraIndex === 0 ? -1.02 : 0.15) + 4.35 * Math.sin(c.pitch);
  } else if (cameraIndex === 2) {
    camPos
      .copy(base)
      .addScaledVector(f, 1.15)
      .add(new T.Vector3(0, 0.39, 0));
    look.copy(base).addScaledVector(f, 30);
  } else if (cameraIndex === 3) {
    camPos
      .copy(base)
      .addScaledVector(f, 2.4)
      .add(new T.Vector3(0, 0.2, 0));
    look.copy(base).addScaledVector(f, 30);
  } else {
    camPos
      .copy(base)
      .addScaledVector(right, -0.39)
      .addScaledVector(f, -0.168)
      .add(new T.Vector3(0, 0.318, 0));
    look.copy(base).addScaledVector(right, -0.39).addScaledVector(f, 30).y += -1.58;
  }
  if (cameraIndex >= 2 && !cinematic) {
    camPos.y += Math.sin(c.pitch) * camPos.clone().sub(base).dot(f);
    look.y += Math.sin(c.pitch) * 30;
    camera.position.copy(camPos);
    follow.copy(look);
  } else {
    camPos.y = Math.max(camPos.y, height(camPos.x, camPos.z) + 0.37);
    for (const o of obstacles) {
      if (Math.abs(o.x - c.x) > o.r + 12 || Math.abs(o.z - c.z) > o.r + 12) continue;
      const ex = camPos.x - c.x,
        ez = camPos.z - c.z;
      const t = clamp(((o.x - c.x) * ex + (o.z - c.z) * ez) / (ex * ex + ez * ez || 1), 0, 1);
      if (
        t > 0.18 &&
        Math.hypot(c.x + t * ex - o.x, c.z + t * ez - o.z) < o.r + 0.57 &&
        camPos.y < o.y + o.h
      ) {
        camPos.lerp(base, clamp(1.16 - t, 0, 0.53));
        camPos.y = Math.max(camPos.y, c.y + 1.53);
      }
    }
    if (cameraSnap) {
      camera.position.copy(camPos);
      follow.copy(look);
    } else {
      const offset = base.clone().sub(lastCar);
      camera.position.add(offset);
      follow.add(offset);
      camera.position.lerp(camPos, 1 - Math.exp(-dt * 8));
      follow.lerp(look, 1 - Math.exp(-dt * 12));
    }
  }
  cameraSnap = false;
  lastCar.copy(base);
  camera.lookAt(follow);
}
let mapZoom = 1,
  mapPan = { x: 0, z: -560 };
let atlas;
function reliefMap() {
  if (atlas) return atlas;
  atlas = document.createElement('canvas');
  atlas.width = 850;
  atlas.height = 615;
  const g = atlas.getContext('2d'),
    img = g.createImageData(850, 615);
  for (let j = 0; j < 615; j++)
    for (let i = 0; i < 850; i++) {
      const x = i * 4 - 1700,
        z = j * 4 - 1810,
        H = rawHeight(x, z),
        k = 4 * (j * 850 + i);
      const shade = clamp(7 * (rawHeight(x + 4, z + 4) - H), -29, 29) - (H > 13 && H % 12 < 1.05 ? 11 : 0);
      img.data.set([46 + H * 0.55 + shade, 81 + H * 0.29 + shade, 70 + H * 0.22 + shade, 255], k);
    }
  g.putImageData(img, 0, 0);
  return atlas;
}
function atlasZoom() {
  const m = $('mapCanvas');
  return Math.min(m.width / 3700, m.height / 2750) * mapZoom;
}
function drawMap(canvas, large = false) {
  if (large && canvas.clientWidth) {
    const w = Math.max(1000, Math.round(canvas.clientWidth * 1.6)),
      h = Math.round((w * canvas.clientHeight) / canvas.clientWidth);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  }
  const g = canvas.getContext('2d'),
    w = canvas.width,
    h = canvas.height,
    zoom = large ? atlasZoom() : 0.42,
    center = large ? mapPan : c;
  g.fillStyle = '#142e37';
  g.fillRect(0, 0, w, h);
  g.save();
  g.translate(w / 2, h / 2);
  g.scale(zoom, zoom);
  g.translate(-center.x, -center.z);
  g.fillStyle = '#425649';
  g.fillRect(-1700, -1810, 3400, 2460);
  if (large) g.drawImage(reliefMap(), -1700, -1810, 3400, 2460);
  g.fillStyle = '#347b8c';
  g.fillRect(-1700, 650, 3400, 150);
  for (const r of roads) {
    g.beginPath();
    for (let i = 0; i < r.pts.length; i++) {
      const p = r.pts[i];
      i ? g.lineTo(...p) : g.moveTo(...p);
    }
    g.lineWidth = r.width + 3;
    g.strokeStyle = r.kind === 'dirt' ? '#b8a77b' : '#b4c6c6';
    g.stroke();
  }
  if (path.length) {
    g.beginPath();
    path.forEach((p, i) => (i ? g.lineTo(p.x, p.z) : g.moveTo(p.x, p.z)));
    g.strokeStyle = '#c0f56f';
    g.lineWidth = 7;
    g.stroke();
  }
  for (const p of POI) {
    g.fillStyle = data.discovered.includes(p.id) ? '#c0f56f' : '#eef0e1';
    g.beginPath();
    g.arc(p.x, p.z, large ? 4 / zoom : 5, 0, 7);
    g.fill();
    if (large) {
      g.fillStyle = '#fff';
      g.font = 'bold ' + Math.min(20 / zoom, 73) + 'px Arial';
      g.lineWidth = 3 / zoom;
      g.strokeStyle = '#20312d';
      g.textAlign = p.id === 'mirador' ? 'right' : 'left';
      g.strokeText(p.name, p.x + (p.id === 'mirador' ? -32 : 32), p.z - 26);
      g.fillText(p.name, p.x + (p.id === 'mirador' ? -32 : 32), p.z - 26);
      g.textAlign = 'left';
    }
  }
  if (room.active) others.map(g, large, zoom);
  for (const v of traffic) {
    if (v.visual.root.visible) {
      g.fillStyle = '#9bbabc';
      g.fillRect(v.pos.x - 3, v.pos.z - 3, 6, 6);
    }
  }
  if (race) {
    const p = race.checkpoints[race.at];
    if (p) {
      g.strokeStyle = '#c0f56f';
      g.lineWidth = 4;
      g.beginPath();
      g.arc(p[0], p[1], 18, 0, 7);
      g.stroke();
    }
  }
  if (destination) {
    g.strokeStyle = '#c0f56f';
    g.lineWidth = 4;
    g.beginPath();
    g.arc(destination.x, destination.z, 12, 0, 7);
    g.stroke();
  }
  g.save();
  g.translate(c.x, c.z);
  g.rotate(-c.yaw);
  g.fillStyle = '#fff';
  g.strokeStyle = '#183f4e';
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(0, -14);
  g.lineTo(-8, 9);
  g.lineTo(0, 5);
  g.lineTo(8, 9);
  g.closePath();
  g.fill();
  g.stroke();
  g.restore();
  g.restore();
}
function mapOpen() {
  if (mode === 'photo') return;
  openPause();
  $('mapDialog').showModal();
  mapPan = { x: 0, z: -560 };
  mapZoom = 1;
  drawMap($('mapCanvas'), true);
}
function openPause() {
  mode = 'menu';
  $('photo').style.display = 'none';
  keys.clear();
  touch.clear();
}
function openMenu(which = 'home') {
  if (room.phase !== 'idle' && ['garage', 'profile', 'events'].includes(which)) which = 'online';
  cameraSnap = true;
  $('toast').classList.remove('on');
  openPause();
  hideHUD(true);
  tab = which;
  renderPanel();
  if (!$('menu').open) $('menu').showModal();
}
function closeMenu() {
  cameraSnap = true;
  hideHUD(false);
  $('photo').style.display = 'none';
  persist();
  mode = 'drive';
  $('menu').close();
  $('mapDialog').close();
  keys.clear();
  touch.clear();
  sound.start();
  tab = 'home';
}
function photoMode() {
  mode = 'photo';
  $('toast').classList.remove('on');
  $('menu').close();
  $('mapDialog').close();
  camera.position.set(c.x + 4.37, c.y + 0.81, c.z + 3.76);
  orbit.target.set(c.x, c.y, c.z);
  orbit.enabled = true;
  $('photo').style.display = 'block';
  hideHUD(true);
}
function hideHUD(on) {
  for (const id of ['brand', 'top', 'dash', 'mapbox', 'help', 'touch', 'race'])
    $(id).style.visibility = on ? 'hidden' : '';
}
function exportSave() {
  if (!room.active) data.distance = Math.max(data.distance, c.km);
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }),
    a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'ZUPI-Horizon-progreso.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function el(tag, text, parent, cls) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (cls) node.className = cls;
  parent.appendChild(node);
  return node;
}
function button(label, parent, fn, primary = false) {
  const b = el('button', label, parent, primary ? 'primary' : '');
  b.onclick = fn;
  return b;
}
function effectAvailability() {
  const low = data.settings.quality === 'low';
  for (const field of document.querySelectorAll('#panel [data-graphics]')) {
    field.disabled = low || (field.dataset.graphics === 'film' && !data.settings.cinematic);
  }
}
function setting(label, key, type, values) {
  const row = el('label', label, $('panel'), 'setting'),
    control = el(type === 'select' ? 'select' : 'input', null, row);
  if (type === 'select')
    for (const [v, t] of values) {
      const o = el('option', t, control);
      o.value = v;
    }
  else control.type = type;
  if (type === 'range') {
    control.min = values[0];
    control.max = values[1];
    control.step = values[2];
    if (key === 'renderScale' || key === 'detailStrength') {
      const output = el('output', null, row);
      control.oninput = () => (output.textContent = Math.round(+control.value * 100) + ' %');
    }
  }
  if (type === 'checkbox') control.checked = !!data.settings[key];
  else control.value = data.settings[key];
  if (['reflections', 'wetReflections', 'cinematic'].includes(key)) control.dataset.graphics = 'lighting';
  if (
    ['motionBlur', 'contactShadows', 'sunRays', 'renderScale', 'detailStrength', 'adaptiveFps'].includes(key)
  )
    control.dataset.graphics = 'film';
  control.dataset.key = key;
  control.oninput?.();
  control.onchange = () => {
    data.settings[key] =
      type === 'checkbox' ? control.checked : type === 'range' ? +control.value : control.value;
    if (key === 'quality') {
      data.settings.customQuality = true;
      makeTraffic();
    }
    if (key === 'quality' || key === 'fov') applyQuality();
    if (key === 'quality' || key === 'cinematic') effectAvailability();
    if (key === 'weather' || key === 'hour')
      for (const b of document.querySelectorAll('.looks button')) b.setAttribute('aria-pressed', 'false');
    persist();
  };
}
function renderPanel() {
  const p = $('panel');
  $('menu').dataset.page = tab;
  p.replaceChildren();
  document
    .querySelectorAll('#tabs button')
    .forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
  if (tab === 'home') {
    el('h2', c.spec.name, p);
    el('p', c.spec.desc + ' · ' + c.spec.power + ' kW', p);
    const actions = el('div', null, p, 'actions');
    button('SALIR A CONDUCIR', actions, closeMenu, true);
    button('Modo fotografía', actions, photoMode);
    button('Mapa de la región', actions, mapOpen);
    if (window.horizonPeer)
      button(room.active ? 'VER SALA · ' + room.total + '/8' : 'JUGAR ONLINE', actions, () =>
        openMenu('online'),
      );
    el(
      'p',
      room.active
        ? 'Sala privada · Sin premios individuales'
        : 'Individual · 7 contrarrelojes · Progreso local',
      p,
    );
  }
  if (tab === 'online') {
    onlinePanel(room, p, { el, button, closeMenu, blocked: !!race && !room.active });
  }
  if (tab === 'events') {
    el('h2', 'Corre por Ámbar', p);
    const cards = el('div', null, p, 'cards');
    for (const e of events) {
      const card = el('div', null, cards, 'card');
      el('h3', e.name, card);
      el('small', roads[e.route].kind === 'dirt' ? 'TIERRA · CONTRARRELOJ' : 'ASFALTO · CONTRARRELOJ', card);
      el(
        'p',
        (data.races[e.id]
          ? 'Mejor tiempo ' + data.races[e.id].best.toFixed(2) + ' s'
          : 'Primera victoria +' + e.reward + ' CR') + ' · Pasa por todos los puntos de control.',
        card,
      );
      button('Participar', card, () => startEvent(e), true);
    }
  }
  if (tab === 'garage') {
    const title = el('div', null, p, 'studioTitle');
    el('h2', c.spec.name, title);
    el('span', data.credits + ' CR', title);
    el('small', c.spec.desc + '  ·  ' + c.spec.power + ' kW  /  ' + c.spec.mass + ' kg', p, 'spec');
    const view = el('label', 'Girar cámara', p, 'setting');
    const dial = el('input', null, view);
    dial.type = 'range';
    dial.min = -180;
    dial.max = 180;
    dial.step = 1;
    dial.value = Math.round((garageAngle * 180) / Math.PI);
    dial.oninput = () => {
      garageAngle = (Number(dial.value) * Math.PI) / 180;
      repaintStudio = true;
    };
    const collection = el('details', null, p);
    el('summary', 'Colección y concesionario', collection);
    const cards = el('div', null, collection, 'cards');
    for (const spec of cars) {
      const card = el('div', null, cards, 'card');
      el('h3', spec.name, card);
      el('small', spec.desc, card);
      el('p', spec.power + ' kW · ' + spec.mass + ' kg', card);
      const owned = data.owned.includes(spec.id),
        b = button(
          c.spec.id === spec.id ? 'Seleccionado' : owned ? 'Conducir' : spec.price + ' CR',
          card,
          () => (owned ? changeCar(spec.id) : buy(spec.id)),
        );
      b.disabled = c.spec.id === spec.id || (!owned && data.credits < spec.price);
    }
    const style = data.custom[c.spec.id] || {};
    const paintRow = el('label', 'Pintura', p, 'setting'),
      color = el('input', null, paintRow);
    color.type = 'color';
    color.value = data.paints[c.spec.id] || c.spec.color;
    color.oninput = () => {
      data.paints[c.spec.id] = color.value;
      updatePaint();
    };
    color.onchange = persist;
    const finishRow = el('label', 'Acabado', p, 'setting'),
      finish = el('select', null, finishRow);
    for (let [v, n] of [
      ['metal', 'Metalizado'],
      ['gloss', 'Brillante'],
      ['matte', 'Mate'],
    ]) {
      let o = el('option', n, finish);
      o.value = v;
    }
    finish.value = style.finish ?? data.finish;
    finish.onchange = () => {
      data.custom[c.spec.id] = style;
      style.finish = finish.value;
      updatePaint();
      persist();
    };
    for (let [key, label, value] of [
      ['vinyl', 'Dorsal y franjas', true],
      ['stripe', 'Color de franjas', '#161b22'],
      ['rims', 'Llantas', '#bbc1c9'],
      ['caliper', 'Pinzas de freno', '#eb3b19'],
      ['wing', 'Alerón de carbono', true],
    ]) {
      if (key === 'wing' && c.spec.id === 'bruma') continue;
      const row = el('label', label, p, 'setting'),
        control = el('input', null, row);
      const toggle = typeof value === 'boolean';
      control.type = toggle ? 'checkbox' : 'color';
      control.dataset.part = key;
      control[toggle ? 'checked' : 'value'] = style[key] ?? value;
      if (key === 'stripe') control.disabled = style.vinyl === false;
      control.oninput = () => {
        data.custom[c.spec.id] = style;
        style[key] = toggle ? control.checked : control.value;
        if (key === 'vinyl') p.querySelector('[data-part=stripe]').disabled = !control.checked;
        updatePaint();
      };
      control.onchange = persist;
    }
    const plateRow = el('label', 'Matrícula', p, 'setting');
    const plate = el('input', null, plateRow);
    plate.type = 'text';
    plate.maxLength = 8;
    plate.autocomplete = 'off';
    plate.placeholder = 'ZUPI';
    plate.value = style.plate || '';
    plate.oninput = () => {
      plate.value = plate.value
        .toUpperCase()
        .replace(/[^A-Z0-9 -]/g, '')
        .slice(0, 8);
      data.custom[c.spec.id] = style;
      style.plate = plate.value.trim();
      updatePaint();
    };
    plate.onchange = persist;
    const tuning = el('details', null, p);
    el('summary', 'Mejoras mecánicas', tuning);
    const upgrades = data.upgrades[c.spec.id] || {};
    for (const [key, name] of [
      ['engine', 'Potencia'],
      ['tires', 'Neumáticos'],
      ['brakes', 'Frenos'],
    ]) {
      const level = upgrades[key] || 0,
        row = el('div', name + ' · Nivel ' + level + '/3', tuning, 'setting'),
        cost = 700 * (level + 1);
      let b = button(level >= 3 ? 'Máximo' : cost + ' CR', row, () => {
        if (data.credits < cost || level >= 3) return;
        data.credits -= cost;
        data.upgrades[c.spec.id] ??= {};
        data.upgrades[c.spec.id][key] = level + 1;
        persist();
        renderPanel();
      });
      b.disabled = level >= 3 || data.credits < cost;
    }
    const exits = el('div', null, p, 'actions');
    button('Conducir', exits, closeMenu, true);
    button('Foto en carretera', exits, photoMode);
  }
  if (tab === 'settings') {
    el('h2', 'A tu medida', p);
    setting('Calidad gráfica', 'quality', 'select', [
      ['low', 'Bajo'],
      ['medium', 'Medio'],
      ['high', 'Alto'],
      ['ultra', 'Ultra'],
      ['cinema', 'Cinemático'],
    ]);
    const looks = el('div', null, p, 'looks');
    for (const [name, hour, weather] of [
      ['Mediodía', 13, 'clear'],
      ['Sol del valle', 16, 'clear'],
      ['Atardecer', 17.2, 'clear'],
      ['Lluvia', 17.2, 'rain'],
      ['Noche', 21, 'clear'],
    ]) {
      const b = button(name, looks, () => {
        data.settings.hour = hour;
        data.settings.weather = weather;
        p.querySelector('[data-key=hour]').value = hour;
        p.querySelector('[data-key=weather]').value = weather;
        for (const other of looks.children) other.setAttribute('aria-pressed', String(other === b));
        persist();
      });
      b.setAttribute(
        'aria-pressed',
        String(data.settings.hour === hour && data.settings.weather === weather),
      );
    }
    setting('Guía de carrera y GPS en carretera', 'guidance', 'checkbox');
    setting('Campo de visión', 'fov', 'range', [45, 90, 1]);
    setting('Reflejos del coche · Medio o superior', 'reflections', 'checkbox');
    setting('Reflejos en la lluvia · Medio o superior', 'wetReflections', 'checkbox');
    setting('Realismo cinematográfico · Medio o superior', 'cinematic', 'checkbox');
    setting('Resolución dinámica · Cine', 'adaptiveFps', 'select', [
      ['0', 'Fija'],
      ['30', 'Objetivo 30 FPS'],
      ['60', 'Objetivo 60 FPS'],
      ['120', 'Objetivo 120 FPS'],
      ['144', 'Objetivo 144 FPS'],
    ]);
    setting('Escala máxima · Cine', 'renderScale', 'range', [0.55, 1, 0.05]);
    setting('Nitidez · Cine', 'detailStrength', 'range', [0, 1, 0.05]);
    setting('Sombras de contacto · Cine', 'contactShadows', 'checkbox');
    setting('Desenfoque lateral a alta velocidad · Cine', 'motionBlur', 'checkbox');
    setting('Rayos solares · Cine', 'sunRays', 'checkbox');
    effectAvailability();
    setting('Bloom', 'bloom', 'checkbox');
    setting('Sonido', 'volume', 'range', [0, 1, 0.05]);
    setting('Radio original', 'radio', 'range', [0, 1, 0.05]);
    setting('Hora del día', 'hour', 'range', [0, 23.9, 0.1]);
    setting('Clima', 'weather', 'select', [
      ['clear', 'Despejado'],
      ['rain', 'Lluvia / asfalto mojado'],
    ]);
    if (room.active && !room.host) {
      for (const ctrl of p.querySelectorAll('.looks button,[data-key=weather],[data-key=hour]'))
        ctrl.disabled = true;
      el('p', 'El anfitrión elige la hora y el clima de la sala.', p);
    }
    for (const [key, name] of [
      ['abs', 'ABS'],
      ['traction', 'Control de tracción'],
      ['stability', 'Control de estabilidad'],
      ['manual', 'Cambio manual'],
      ['fps', 'Mostrar FPS'],
    ])
      setting(name, key, 'checkbox');
    setting('Sensibilidad', 'sensitivity', 'range', [0.4, 1.5, 0.05]);
    setting('Zona muerta del mando', 'deadzone', 'range', [0.05, 0.35, 0.01]);
    el(
      'p',
      'WASD / flechas conducir · Espacio freno de mano · C cámaras · M mapa · R recuperar · L luces · Esc pausa · Q/E marchas. Mando con gatillos y joystick. La calidad recomendada inicial es Medio.',
      p,
    );
  }
  if (tab === 'profile') {
    el('h2', 'Tu viaje', p);
    const grid = el('div', null, p, 'cards');
    for (const [value, name] of [
      [data.credits + ' CR', 'Créditos'],
      ['Nv. ' + (1 + Math.floor(data.xp / 500)), 'Nivel'],
      [data.discovered.length + '/' + POI.length, 'Lugares descubiertos'],
      [Math.max(data.distance, c.km).toFixed(2) + ' km', 'Distancia'],
    ]) {
      const card = el('div', null, grid, 'card');
      el('b', value, card, 'stat');
      el('p', name, card);
    }
    const actions = el('div', null, p, 'actions');
    button('Exportar progreso', actions, exportSave);
    const file = el('input', null, actions);
    file.type = 'file';
    file.accept = 'application/json,.json';
    file.hidden = true;
    const restore = button('Importar progreso', actions, () => file.click());
    restore.disabled = !!race;
    const report = el(
      'p',
      race
        ? 'Termina la carrera antes de importar.'
        : 'Al importar se conservan los coches y las mejores marcas de ambas partidas. Se mantiene el saldo más alto.',
      p,
    );
    report.setAttribute('role', 'status');
    file.onchange = async () => {
      const backup = file.files[0];
      file.value = '';
      if (!backup) return;
      try {
        if (backup.size > 131072) throw Error();
        const raw = await backup.text();
        if (!report.isConnected || race || mode !== 'menu') return;
        const next = mergeProgress(
          { ...data, distance: Math.max(data.distance, c.km) },
          raw,
          cars.map((x) => x.id),
          events.map((x) => x.id),
          POI.map((x) => x.id),
        );
        report.replaceChildren();
        el(
          'span',
          'Tras combinar · ' +
            next.owned.length +
            ' coches · ' +
            next.credits +
            ' CR · ' +
            next.distance.toFixed(2) +
            ' km ',
          report,
        );
        const confirm = button(
          'Combinar partidas',
          report,
          () => {
            if (!restoreProgress(next)) {
              report.textContent = 'No se pudo guardar la copia. La partida actual sigue intacta.';
              return;
            }
            data = next;
            c.km = next.distance;
            changeCar(next.selected);
            $('saveStatus').textContent = 'Progreso combinado en este navegador.';
          },
          true,
        );
        confirm.dataset.action = 'import';
      } catch {
        report.textContent = 'Archivo incompatible. Selecciona una copia JSON exportada desde Piloto.';
      }
    };
    button('Reparar vehículo · gratis', actions, () => {
      c.damage = 0;
      toast('Vehículo reparado');
    });
    el(
      'p',
      'Este piloto es local a este navegador. ZUPI aún no dispone de un servidor de cuentas y recompensas conectado a Horizon. Las salas online son independientes del progreso individual.',
      p,
    );
  }
}
function updateHUD() {
  $('speed').textContent = Math.round(c.speed * 3.6);
  $('gear').textContent = c.reverse ? 'R' : c.gear;
  $('rpm').style.width = Math.min(100, (c.rpm / c.spec.redline) * 100) + '%';
  $('bank').textContent = room.active
    ? room.pending.size
      ? 'SOLICITUD · PAUSA → ONLINE'
      : 'P' +
        room.id +
        ' · ' +
        room.total +
        '/8' +
        (room.host ? ' · HOST' : room.ping != null ? ' · ' + room.ping + ' ms' : '')
    : data.credits.toLocaleString('es-ES') + ' CR';
  $('eventName').textContent = race ? race.event.name.toUpperCase() : 'CONDUCCIÓN LIBRE';
  const sur = { asphalt: 'ASFALTO', grass: 'HIERBA', dirt: 'TIERRA', sand: 'ARENA' };
  $('surface').textContent = (sur[surface(c.x, c.z)] || 'CAMINO') + (env.wet > 0.3 ? ' · MOJADO' : '');
  $('driveInfo').textContent = [
    data.settings.abs ? 'ABS' : '',
    data.settings.traction ? 'TCS' : '',
    data.settings.stability ? 'ESC' : '',
    drift > 0 ? 'DRIFT ' + Math.floor(drift) : '',
    c.damage > 1 ? 'DAÑOS ' + Math.round(c.damage) + '%' : '',
    data.settings.fps ? fps + ' FPS' : '',
    data.settings.fps && data.settings.cinematic && data.settings.quality !== 'low'
      ? Math.round(activeScale * 100) + ' %'
      : '',
  ]
    .filter(Boolean)
    .join(' · ');
  if (race) {
    $('raceLabel').textContent = race.countdown > 0 ? 'SALIDA' : 'CONTRARRELOJ';
    $('raceTime').textContent = race.countdown > 0 ? Math.ceil(race.countdown) : race.time.toFixed(2) + ' s';
    $('raceCheck').textContent =
      Math.min(race.at, race.checkpoints.length - 1) + ' / ' + (race.checkpoints.length - 1);
    if (race.online && race.countdown <= 0) {
      const pos = ranking(room.board).findIndex((p) => p.id === room.id) + 1;
      $('raceLabel').textContent =
        (race.finish != null ? 'META' : 'ONLINE') + ' · ' + pos + 'º / ' + room.total;
    }
  } else {
    $('raceLabel').textContent = '';
    $('raceTime').textContent = '';
    $('raceCheck').textContent = '';
  }
  let close = POI.reduce((a, b) =>
    Math.hypot(a.x - c.x, a.z - c.z) < Math.hypot(b.x - c.x, b.z - c.z) ? a : b,
  );
  $('place').textContent = destination
    ? 'DESTINO · ' + Math.round(Math.hypot(c.x - destination.x, c.z - destination.z)) + ' m'
    : close.name.toUpperCase();
}
let previous;
function animate(ms) {
  if (stopped) return;
  requestAnimationFrame(safeFrame);
  const elapsed = (ms - last) / 1000 || 0.016,
    dt = Math.min(0.06, elapsed);
  last = ms;
  clock += dt;
  activeScale = resolution.sample(elapsed, data.settings, mode === 'drive');
  frames++;
  frameTime += elapsed;
  if (frameTime > 0.8) {
    fps = Math.round(frames / frameTime);
    frames = frameTime = 0;
  }
  renderer.info.reset();
  const inp = input();
  let before = previous || { ...c };
  if (mode === 'drive') {
    acc += dt;
    let count = 0;
    while (acc >= DT && count++ < 8) {
      before = { ...c };
      c.braking = inp.brake > 0.1;
      c.reverse = inp.brake > 0.1 && c.vx * -Math.sin(c.yaw) + c.vz * -Math.cos(c.yaw) < 0;
      if (race?.countdown > 0) {
        inp.gas = 0;
        inp.brake = 1;
      }
      step(c, inp, DT, {
        locked: race?.countdown > 0,
        assist: data.settings,
        upgrades: data.upgrades[c.spec.id],
        wet: env.wet,
      });
      inp.shift = 0;
      acc -= DT;
    }
    previous = before;
    updateRace(dt);
    if (!room.active) updateTraffic(dt);
    fx(dt, inp);
    if (!room.active)
      for (const p of POI)
        if (!data.discovered.includes(p.id) && Math.hypot(c.x - p.x, c.z - p.z) < 28) {
          data.discovered.push(p.id);
          data.credits += 250;
          data.xp += 100;
          toast(p.name + ' descubierto · +250 CR');
          persist();
        }
    saveClock += dt;
    if (saveClock > 12) {
      persist();
      saveClock = 0;
    }
  } else acc = 0;
  keysOnce.clear();
  if (mode === 'menu' && tab === 'garage') {
    orbit.enabled = false;
    showroom ??= studio();
    probe.weight.value = 0;
    model.cabin.glints.visible = model.cabin.mirrorBody.visible = false;
    if (repaintStudio) {
      showroom.render(renderer, model, c, garageAngle);
      repaintStudio = false;
    }
    sound.update(c, inp, data.settings, true, dt);
    return;
  }
  repaintStudio = true;
  positionCamera(dt);
  env = world.update(c, clock, room.weather ? { ...data.settings, ...room.weather } : data.settings, dt);
  if (room.active) others.update(dt, c);
  const alpha = mode === 'drive' ? acc / DT : 1,
    display = {
      ...c,
      x: before.x + (c.x - before.x) * alpha,
      y: before.y + (c.y - before.y) * alpha,
      z: before.z + (c.z - before.z) * alpha,
    };
  display.interior = mode === 'drive' && cameraIndex === 4;
  const unobstructed = display.interior && camera.aspect > 1.45 && camera.fov >= 56;
  if (document.body.classList.contains('cockpit') !== unobstructed)
    document.body.classList.toggle('cockpit', unobstructed);
  display.hour = env.hour;
  display.route = path;
  display.destination = destination;
  guide(c, race, path, mode === 'drive' && data.settings.guidance);
  model.update(display, mode === 'drive' ? dt : 0, lights || env.hour < 7 || env.hour > 18);
  probe.update(renderer, world, model, display, data.settings, clock, env, mode === 'photo');
  reflection.update(
    renderer,
    world,
    camera,
    display,
    data.settings.wetReflections ? env.wet : 0,
    data.settings.quality,
    clock,
  );
  rearCamera.update(
    renderer,
    world.scene,
    display,
    model.cabin,
    display.interior && data.settings.quality !== 'low',
    dt,
  );
  sound.update(c, inp, data.settings, mode !== 'drive', dt);
  drawScene();
  if (toastClock > 0) {
    toastClock -= dt;
    if (toastClock <= 0) $('toast').classList.remove('on');
  }
  updateHUD();
  if (!unobstructed || innerWidth < 900 || !matchMedia('(pointer:fine)').matches) drawMap($('mini'));
  if ($('mapDialog').open) drawMap($('mapCanvas'), true);
}
function drawScene() {
  if (data.settings.quality !== 'low' && data.settings.cinematic) {
    grading ??= film(renderer);
    grading.render(
      world,
      camera,
      data.settings,
      env,
      mode === 'drive' ? activeScale : data.settings.renderScale,
      mode === 'drive' && cameraIndex < 2 ? c.speed : 0,
    );
    return;
  }
  grading?.release();
  if (data.settings.bloom) {
    if (!composer) {
      composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(world.scene, camera));
      composer.addPass(new UnrealBloomPass(new T.Vector2(innerWidth, innerHeight), 0.25, 0.5, 0.86));
      composer.addPass(new OutputPass());
    }
    composer.render();
  } else renderer.render(world.scene, camera);
}
async function boot() {
  try {
    renderer = new T.WebGLRenderer({
      canvas: $('view'),
      antialias: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    renderer.info.autoReset = false;
    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    const gl = renderer.getContext(),
      info = gl.getExtension('WEBGL_debug_renderer_info');
    const gpu = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : '';
    if (
      !data.settings.customQuality &&
      (/swiftshader|llvmpipe|software/i.test(gpu) || matchMedia('(pointer:coarse)').matches)
    )
      data.settings.quality = 'low';
    world = await environment(renderer, camera, data.settings);
    others = convoy(world.scene);
    guide = guidance(world.scene);
    trails = tyreEffects(world.scene);
    model = vehicle(c.spec, data.paints[c.spec.id]);
    world.scene.add(model.root);
    c.km = data.distance;
    c.yaw = -Math.PI / 2;

    orbit = new OrbitControls(camera, $('view'));
    orbit.minDistance = 2.84;
    orbit.enablePan = false;
    orbit.maxDistance = 18;
    orbit.maxPolarAngle = Math.PI * 0.48;
    orbit.enableDamping = true;
    camera.position.set(c.x + 7, c.y + 3, c.z + 8);
    follow.set(c.x, c.y, c.z);
    world.update(c, 0, data.settings, 0.016);
    makeTraffic();
    applyQuality();
    updatePaint();
    window.addEventListener('resize', resize);
    window.addEventListener('keydown', (e) => {
      if (e.target.closest('input,select,textarea')) return;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
      if (!keys.has(e.code)) keysOnce.add(e.code);
      keys.add(e.code);
      if (e.repeat) return;
      if (e.code === 'Escape') {
        e.preventDefault();
        if ($('mapDialog').open) {
          $('mapClose').click();
          return;
        }
        if (mode === 'photo') endPhoto();
        else if (mode === 'drive') openMenu();
        else closeMenu();
      }
      if (e.code === 'KeyC' && mode === 'drive') {
        cameraIndex = (cameraIndex + 1) % 6;
        cameraSnap = true;
        toast(
          ['Cámara cercana', 'Cámara lejana', 'Capó', 'Parachoques', 'Interior', 'Cinemática'][cameraIndex],
        );
      }
      if (e.code === 'KeyM') mapOpen();
      if (e.code === 'KeyR' && mode === 'drive') reset();
      if (e.code === 'KeyL') lights = !lights;
    });
    window.addEventListener('keyup', (e) => keys.delete(e.code));
    window.addEventListener('blur', () => {
      keys.clear();
      touch.clear();
      if (mode === 'drive') openMenu();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        keys.clear();
        touch.clear();
        persist();
        if (mode === 'drive') openMenu();
      }
      last = performance.now();
    });
    window.addEventListener('pagehide', () => {
      if (room.phase !== 'idle') room.leave();
      persist();
    });
    document.querySelectorAll('[data-touch]').forEach((b) => {
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        b.setPointerCapture(e.pointerId);
        touch.add(b.dataset.touch);
        sound.start();
      });
      for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture'])
        b.addEventListener(ev, () => touch.delete(b.dataset.touch));
    });
    $('touchCamera').onclick = () => {
      cameraIndex = (cameraIndex + 1) % 6;
      cameraSnap = true;
    };
    $('touchMap').onclick = mapOpen;
    $('pause').onclick = () => openMenu();
    $('close').onclick = closeMenu;
    $('menu').addEventListener('cancel', (e) => {
      e.preventDefault();
      closeMenu();
    });
    document.querySelectorAll('[data-tab]').forEach(
      (b) =>
        (b.onclick = () => {
          tab = b.dataset.tab;
          renderPanel();
        }),
    );
    $('mapClose').onclick = () => {
      $('mapDialog').close();
      if (!$('menu').open) mode = 'drive';
    };
    $('mapDialog').addEventListener('cancel', (e) => {
      e.preventDefault();
      $('mapClose').click();
    });
    const map = $('mapCanvas');
    let press;
    map.onpointerdown = (e) => {
      press = { x: e.clientX, y: e.clientY, px: mapPan.x, pz: mapPan.z };
      map.setPointerCapture(e.pointerId);
    };
    map.onpointermove = (e) => {
      if (!press) return;
      const rect = map.getBoundingClientRect();
      mapPan.x = press.px - ((e.clientX - press.x) * map.width) / rect.width / atlasZoom();
      mapPan.z = press.pz - ((e.clientY - press.y) * map.height) / rect.height / atlasZoom();
    };
    map.onpointerup = (e) => {
      if (!press) return;
      if (Math.hypot(e.clientX - press.x, e.clientY - press.y) < 6) {
        let rect = map.getBoundingClientRect();
        destination = {
          x: (((e.clientX - rect.left) * map.width) / rect.width - map.width / 2) / atlasZoom() + mapPan.x,
          z: (((e.clientY - rect.top) * map.height) / rect.height - map.height / 2) / atlasZoom() + mapPan.z,
        };
        destination.x = clamp(destination.x, -1700, 1700);
        destination.z = clamp(destination.z, -1810, 650);
        path = gps(c, destination);
        $('mapNote').textContent =
          'Itinerario calculado · ' +
          Math.round(
            path.reduce(
              (sum, p, i) => (i ? sum + Math.hypot(p.x - path[i - 1].x, p.z - path[i - 1].z) : 0),
              0,
            ),
          ) +
          ' m por carretera';
      }
      press = null;
    };
    map.onwheel = (e) => {
      e.preventDefault();
      mapZoom = clamp(mapZoom * (e.deltaY > 0 ? 0.85 : 1.15), 0.6, 4);
    };
    map.onpointercancel = () => (press = null);
    $('photoExit').onclick = endPhoto;
    $('photoSave').onclick = () => {
      drawScene();
      $('view').toBlob((blob) => {
        if (!blob) return;
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'ZUPI-Horizon-foto.png';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      });
    };
    window.addEventListener('message', (e) => {
      if (e.origin !== location.origin || !e.data?.zupiHorizon) return;
      if (e.data.type === 'pause' && mode === 'drive') openMenu();
      if (e.data.type === 'resume') closeMenu();
      if (e.data.type === 'dispose') {
        stopped = true;
        room.leave();
        sound.dispose();
        showroom?.dispose();
        reflection.dispose();
        probe.dispose();
        rearCamera.dispose();
        trails.dispose();
        world.dispose();
        model.dispose();
        composer?.passes.forEach((p) => p.dispose());
        grading?.dispose();
        composer?.dispose();
        renderer.dispose();
      }
    });
    $('loading').style.display = 'none';
    openMenu();
    last = performance.now();
    requestAnimationFrame(safeFrame);
    window.__horizon = {
      renderer: gpu,
      car: c,
      getCar: () => c,
      online: () => ({
        phase: room.phase,
        id: room.id,
        count: room.total,
        ping: room.ping,
        event: room.event?.id,
        rows: room.board.map((p) => ({ id: p.id, x: p.a[2], z: p.a[4], at: p.at, finish: p.finish })),
      }),
      getData: () => data,
      scene: world.scene,
      stats: () => ({
        fps,
        sectors: env.sectors,
        sceneScale: grading && data.settings.cinematic && data.settings.quality !== 'low' ? activeScale : 1,
        calls: renderer.info.render.calls,
        triangles: renderer.info.render.triangles,
      }),
      startEvent,
      reset,
      openMenu,
      photoMode,
    };
  } catch (e) {
    $('loading').style.display = 'none';
    $('fatal').hidden = false;
    const panel = $('fatal');
    if (/webgl|context/i.test(e.message)) {
      el('h2', 'Horizon necesita WebGL 2', panel);
      el(
        'p',
        'Este navegador no ha podido iniciar los gráficos 3D. Prueba con la aceleración gráfica activada o con otro navegador compatible.',
        panel,
      );
      button('Reintentar', panel, () => location.reload(), true);
    } else {
      panel.textContent = 'Horizon no puede iniciarse en este navegador. ' + e.message;
    }
    console.error(e);
  }
}
function safeFrame(ms) {
  try {
    animate(ms);
  } catch (e) {
    stopped = true;
    sound.dispose();
    $('fatal').hidden = false;
    $('fatal').textContent =
      'No se ha podido continuar. Recarga para recuperar el último guardado. ' + e.message;
    console.error(e);
  }
}
function endPhoto() {
  cameraSnap = true;
  mode = 'drive';
  $('photo').style.display = 'none';
  hideHUD(false);
  orbit.enabled = false;
  sound.start();
}
boot();
