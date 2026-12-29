import * as THREE from 'three';
import { OPEN, SECTIONS, eyeOf, firstGroup, group, sectionById, viewFrom } from './plan.js';
import { U } from './gfx.js';
import { ZONE_COLOR, buildBowl, sectionSurface } from './bowl.js';
import { buildShow } from './show.js';
import { buildOutside } from './outside.js';
import { Post } from './post.js';
import { Director } from './director.js';
import { UI, euro, rowName, seatNames } from './ui.js';
import { player, runDemo } from './demo.js';

const $ = (id) => document.getElementById(id);
const query = new URLSearchParams(location.search);
const recording = query.has('rec');
const still = matchMedia('(prefers-reduced-motion:reduce)').matches && !recording;
const small = matchMedia('(pointer:coarse)').matches && Math.min(innerWidth, innerHeight) < 820;

async function start() {
  const canvas = $('view');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: recording });
  } catch {
    $('fail').hidden = false;
    return;
  }
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.info.autoReset = false;
  await document.fonts.load('900 100px "Archivo Variable"').catch(() => {});

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 1, 1600);
  const bowl = buildBowl(scene, { density: small ? 0.5 : 1 });
  const show = buildShow(scene, bowl, { name: ['VERA', 'LLUM'], tour: 'NIT DE FOC' });
  const outside = buildOutside(scene, { small });
  const post = new Post(renderer, { samples: small ? 2 : 4, taps: small ? 8 : 14 });
  const director = new Director(camera);
  const ui = new UI(OPEN);

  // Superficies que se pueden señalar en la vista general.
  const glow = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: { uC: { value: new THREE.Color() }, uA: { value: 0 }, uR: { value: new THREE.Vector2(18, 20) } },
    vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 vUv;uniform vec3 uC;uniform float uA;uniform vec2 uR;void main(){
      vec2 g=abs(fract(vUv*uR)-.5);float seat=step(g.x,.36)*step(g.y,.3);vec2 e=min(vUv,1.-vUv)*uR;float edge=1.-smoothstep(.1,.45,min(e.x,e.y));
      gl_FragColor=vec4(uC*(.62+.75*seat+1.5*edge),uA*(.66+.3*seat));}`,
  });
  const invisible = new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide });
  const patches = OPEN.map((section) => {
    const mesh = new THREE.Mesh(sectionSurface(section), invisible);
    mesh.userData.section = section;
    scene.add(mesh);
    return mesh;
  });

  const S = { mode: 'outside', section: null, seats: null, hover: null, hoverSeats: null, qty: 2, roof: 0, sun: 0, pyro: 0, house: 0, fade: 0 };
  const pointer = { x: -1, y: -1, inside: false, dirty: false };
  const ray = new THREE.Raycaster();

  const highlight = (section) => {
    if (S.hover === section) return;
    if (S.hover) patches.find((p) => p.userData.section === S.hover).material = invisible;
    S.hover = section;
    if (!section) return;
    patches.find((p) => p.userData.section === section).material = glow;
    glow.uniforms.uC.value.set(ZONE_COLOR[section.zone]);
    glow.uniforms.uR.value.set(section.rows[0].seats.length, section.rows.length);
    glow.uniforms.uA.value = 0;
  };
  const travel = (view, time) => {
    if (still) {
      S.fade = 1;
      director.go(view, 0);
      post.first = true;
    } else director.go(view, time);
  };
  const setMode = (mode) => {
    S.mode = mode;
    highlight(null);
    S.hoverSeats = null;
    ui.mode(mode);
  };

  const app = {
    S,
    overview(time = 1.7) {
      setMode('overview');
      S.section = S.seats = null;
      $('sector').value = '';
      $('roof').textContent = 'Ver por fuera';
      bowl.setFocus(null);
      bowl.setEye(null);
      U.uEyeR.value = 0;
      travel({ kind: 'overview' }, time);
    },
    outside() {
      setMode('outside');
      $('roof').textContent = 'Abrir la cubierta';
      travel({ kind: 'outside' }, 2);
    },
    section(section) {
      setMode('section');
      S.section = section;
      S.seats = null;
      bowl.setFocus(section);
      bowl.setEye(null);
      U.uEyeR.value = 0;
      U.uFocus.value = section.id;
      travel({ kind: 'section', section }, 1.45);
    },
    seat(section, seats) {
      setMode('seat');
      S.section = section;
      S.seats = seats;
      bowl.setFocus(null);
      const eye = eyeOf(seats);
      bowl.setEye(eye, seats);
      U.uEye.value.set(eye.x, eye.y, eye.z);
      U.uEyeR.value = 8.5;
      U.uFocus.value = -1;
      ui.seat(section, seats, viewFrom(eye));
      travel({ kind: 'seat', section, seats }, 1.6);
    },
    front() {
      const floor = sectionById(1);
      app.seat(floor, group(floor, floor.rows[0].seats[20], S.qty) || firstGroup(floor, S.qty));
    },
    buy() {
      ui.ticket(S.section, S.seats);
      setMode('ticket');
      S.pyro = 1;
    },
    quantity(n) {
      S.qty = Math.min(4, Math.max(1, n));
      $('qty').textContent = S.qty;
      $('less').disabled = S.qty === 1;
      $('more').disabled = S.qty === 4;
      pointer.dirty = true;
    },
    best() {
      // La mejor vista del sector: limpia primero, cercana después.
      let top = null;
      for (const row of S.section.rows) for (const seat of row.seats) {
        const g = group(S.section, seat, S.qty);
        if (!g || g[0] !== seat) continue;
        const v = viewFrom(eyeOf(g));
        const score = v.blocked * 140 + v.distance * 0.35 + v.angle * 0.4;
        if (!top || score < top.score) top = { score, g };
      }
      if (top) app.seat(S.section, top.g);
      else ui.hint({ zone: S.section.zone, title: 'Sin hueco', price: euro(S.section.price), note: `No quedan ${S.qty} butacas juntas en este sector` }, innerWidth / 2 - 100, innerHeight / 2);
    },
  };

  const castAt = (x, y, targets) => {
    ray.setFromCamera(new THREE.Vector2((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2), camera);
    return ray.intersectObjects(targets, false)[0];
  };
  const point = (x, y) => {
    if (director.moving) return;
    if (S.mode === 'overview') {
      const section = castAt(x, y, patches)?.object.userData.section ?? null;
      highlight(section);
      canvas.classList.toggle('hit', !!section);
      ui.hint(section && { zone: section.zone, title: section.label, price: euro(section.price), note: `Quedan ${section.left} butacas` }, x, y);
    } else if (S.mode === 'section') {
      const f = bowl.focus();
      const hit = f && castAt(x, y, [f.mesh]);
      const seats = hit ? group(f.section, f.seats[hit.instanceId], S.qty) : null;
      if (seats?.[0] !== S.hoverSeats?.[0] || seats?.length !== S.hoverSeats?.length) bowl.paint(seats || []);
      S.hoverSeats = seats;
      canvas.classList.toggle('hit', !!seats);
      ui.hint(seats && { zone: f.section.zone, over: `${f.section.label} · ${rowName(f.section, seats)}`, title: seatNames(seats), price: euro(f.section.price) }, x, y);
    } else canvas.classList.remove('hit');
  };
  app.point = point;
  app.press = (x, y) => {
    if (S.mode === 'outside') return app.overview(2.4);
    point(x, y);
    if (S.mode === 'overview' && S.hover) app.section(S.hover);
    else if (S.mode === 'section' && S.hoverSeats) app.seat(S.section, S.hoverSeats);
  };

  // Entrada: arrastrar mira alrededor, tocar elige, rueda o pellizco acercan.
  const touches = new Map();
  let travelled = 0, pinch = 0;
  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (touches.size === 1) travelled = 0;
    pinch = 0;
  });
  canvas.addEventListener('pointermove', (e) => {
    const p = touches.get(e.pointerId);
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.dirty = e.pointerType === 'mouse';
    if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX;
    p.y = e.clientY;
    travelled += Math.abs(dx) + Math.abs(dy);
    if (touches.size === 2) {
      const [a, b] = [...touches.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch) director.zoom(pinch / d);
      pinch = d;
    } else if (travelled > 6) {
      canvas.classList.add('drag');
      director.drag(dx, dy);
    }
  });
  const lift = (e) => {
    if (!touches.delete(e.pointerId)) return;
    canvas.classList.remove('drag');
    if (e.type === 'pointerup' && travelled <= 6 && !touches.size) app.press(e.clientX, e.clientY);
    if (touches.size) travelled = 99;
  };
  canvas.addEventListener('pointerup', lift);
  canvas.addEventListener('pointercancel', lift);
  canvas.addEventListener('pointerleave', () => {
    pointer.dirty = false;
    if (!recording) {
      highlight(null);
      ui.hint(null);
    }
  });
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    director.zoom(Math.exp(e.deltaY * 0.0011));
    pointer.dirty = true;
  }, { passive: false });

  $('roof').onclick = () => (S.mode === 'outside' ? app.overview(2.4) : app.outside());
  $('back').onclick = $('again').onclick = () => app.overview();
  $('best').onclick = app.best;
  $('less').onclick = () => app.quantity(S.qty - 1);
  $('more').onclick = () => app.quantity(S.qty + 1);
  $('change').onclick = () => app.section(S.section);
  $('front').onclick = app.front;
  $('buy').onclick = app.buy;
  $('sector').onchange = (e) => e.target.value && app.section(sectionById(+e.target.value));
  document.querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => app.section(sectionById(+b.dataset.go))));
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (S.mode === 'seat') app.section(S.section);
    else if (S.mode === 'section' || S.mode === 'ticket') app.overview();
  });
  app.quantity(2);

  let scale = 1;
  const resize = () => {
    const w = innerWidth, h = innerHeight;
    const dpr = recording ? devicePixelRatio : Math.min(devicePixelRatio, small ? 1.6 : 2, Math.sqrt(3.4e6 / (w * h)));
    renderer.setPixelRatio(dpr * scale);
    renderer.setSize(w, h, false);
    const s = renderer.getDrawingBufferSize(new THREE.Vector2());
    post.size(s.x, s.y);
    U.uRes.value.copy(s);
    director.aspect = w / h;
  };
  addEventListener('resize', resize);
  resize();

  const toward = (v, to, speed, dt) => v + (to - v) * (1 - Math.exp(-dt * speed));
  let time = 40;
  const step = (dt) => {
    time += dt;
    U.uT.value = time;
    const front = S.mode !== 'overview' && S.section?.zone === 'floor' && S.mode !== 'section';
    const out = S.mode === 'outside';
    S.roof = toward(S.roof, out ? 0 : 1, out ? 1.6 : 1.35, dt);
    S.sun = toward(S.sun, front ? 1 : 0, 1.9, dt);
    S.house = toward(S.house, S.mode === 'section' ? 1 : 0, 5, dt);
    S.fade = toward(S.fade, 0, 6, dt);
    if (S.mode !== 'ticket') S.pyro = 0;
    const burst = front ? Math.max(S.pyro, 0.5 + 0.5 * Math.sin(time * 0.9)) : 0;
    U.uPyro.value = toward(U.uPyro.value, burst, 2.2, dt);
    U.uSun.value = S.sun;
    U.uHouse.value = S.house;
    glow.uniforms.uA.value = toward(glow.uniforms.uA.value, 1, 14, dt);
    show.tick(time);
    director.update(dt);
    const above = camera.position.y > 27 || out;
    for (const m of bowl.inner) m.visible = !above;
    outside.tick(S.roof, camera, above);
    if (pointer.dirty && !touches.size && !recording) {
      pointer.dirty = false;
      point(pointer.x, pointer.y);
    }
    renderer.info.reset();
    post.render(scene, camera, { t: time, motion: still ? 0 : Math.min(1, 0.5 / (dt * 60 || 1)) * 1.1, dof: S.mode === 'seat' || S.mode === 'ticket' ? 1 : 0, fade: S.fade });
  };

  window.__arena = { app, step, renderer, director, U, sections: SECTIONS, viewFrom, eyeOf, group, player };
  document.body.classList.add('ready');
  if (recording) return;

  // Bucle con resolución adaptable: si el equipo no llega, baja píxeles.
  let last = performance.now(), slow = 0, fast = 0;
  const loop = (now) => {
    const raw = (now - last) / 1000;
    last = now;
    step(Math.min(raw, 0.1));
    // Las pausas largas son cambios de pestaña, no lentitud.
    if (raw < 2) {
      slow = raw > 1 / 38 ? slow + 1 + Math.min(8, raw * 12) : Math.max(0, slow - 0.5);
      fast = raw < 1 / 56 ? fast + 1 : 0;
      if (slow > 24 && scale > 0.4) {
        scale = Math.max(0.4, scale * (raw > 0.1 ? 0.6 : 0.82));
        slow = 0;
        resize();
      } else if (fast > 900 && scale < 1) {
        scale = Math.min(1, scale * 1.1);
        fast = 0;
        resize();
      }
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  const from = sectionById(+query.get('sector'));
  if (query.has('demo')) runDemo(window.__arena);
  else setTimeout(() => {
    if (S.mode !== 'outside') return;
    if (from?.open) app.section(from);
    else app.overview(still ? 0 : 3);
  }, still ? 0 : 1700);
}

start();
