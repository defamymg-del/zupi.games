import * as T from 'three';
import { painted, rng } from './materials.js';

// A dedicated turntable, sharing the player's meshes and paint but never moving the physics body.
export function studio() {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(36, 1, 0.08, 52),
    random = rng(878);
  const tau = Math.PI * 2;
  const probe = painted(1024, 512, (g, w, h) => {
    g.fillStyle = '#192733';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#4b535f';
    g.fillRect(0, h / 2, w, h / 2);
    for (let i = 0; i < 8; i++) {
      g.fillStyle = i % 2 ? '#ffffff' : '#c3dfff';
      g.fillRect(i * 128 + 7, 107, 111, 25);
      g.fillRect(i * 128 + 6, 176, 7, 82);
      g.fillStyle = i % 2 ? '#829ba3' : '#eaf9fa';
      g.fillRect(i * 128 + 16, 204, 82, 5);
    }
    g.fillStyle = '#0c1522';
    g.fillRect(0, 242, w, 22);
  });
  probe.mapping = T.EquirectangularReflectionMapping;
  scene.environment = probe;
  scene.environmentIntensity = 2.1;
  const wall = painted(2048, 512, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, 0, h);
    for (const [t, color] of [
      [0, '#060c14'],
      [0.46, '#172431'],
      [0.87, '#293948'],
      [1, '#0e1920'],
    ])
      grad.addColorStop(t, color);
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 16) {
      g.fillStyle = '#050d1650';
      g.fillRect(x, 0, 6, h);
      g.fillStyle = '#ffffff0a';
      g.fillRect(x + 6, 0, 2, h);
    }
    for (const x of [6, 246, 1778, 2018]) {
      g.shadowBlur = 41;
      g.shadowColor = '#9fd4ff';
      g.fillStyle = '#e6f4ff';
      g.fillRect(x, 44, 10, 415);
      g.shadowBlur = 0;
    }
    g.fillStyle = '#0a1119';
    g.fillRect(400, 199, 1248, 189);
    g.font = 'italic 1000 116px sans-serif';
    g.textAlign = 'center';
    g.fillStyle = '#bbff42';
    g.fillText('ZUPI', 669, 323);
    g.fillStyle = '#f0f7ff';
    g.fillText('HORIZON', 1176, 323);
    g.fillStyle = '#bdff4a';
    g.fillRect(0, 477, w, 5);
  });
  wall.repeat.set(4, 1);
  const grit = painted(512, 512, (g, w, h) => {
    g.fillStyle = '#4e5965';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 40000; i++) {
      g.fillStyle = i % 2 ? '#ffffff16' : '#0000081d';
      g.fillRect(random() * 512, random() * 512, random() * 2, 1);
    }
    g.fillStyle = '#263340';
    g.fillRect(0, 0, 512, 2);
    g.fillRect(0, 0, 2, 512);
  });
  grit.repeat.set(10, 10);
  function mesh(geo, mat, y) {
    const m = new T.Mesh(geo, mat);
    m.position.y = y;
    scene.add(m);
    return m;
  }
  const lining = new T.CylinderGeometry(11, 11, 6.6, 112, 1, true);
  lining.scale(-1, 1, 1);
  mesh(lining, new T.MeshBasicMaterial({ map: wall, side: T.DoubleSide }), 3.18);
  mesh(
    new T.CircleGeometry(12, 104),
    new T.MeshStandardMaterial({ map: grit, roughness: 0.36, metalness: 0.27 }),
    -0.054,
  ).rotation.x = -Math.PI / 2;
  mesh(
    new T.CylinderGeometry(3.41, 3.44, 0.089, 112),
    new T.MeshStandardMaterial({ color: '#3b4651', roughness: 0.31, metalness: 0.42 }),
    -0.045,
  );
  for (let [r, d, col, y] of [
    [3.31, 0.014, '#c1ff45', 0.003],
    [3.22, 0.004, '#d9e8ef', 0.003],
    [4.4, 0.025, '#e1efff', -0.05],
    [3.1, 0.19, '#e9f4ff', 4.6],
    [5.3, 0.056, '#e9f4ff', 4.55],
  ]) {
    mesh(
      new T.RingGeometry(r, r + d, 128),
      new T.MeshBasicMaterial({ color: col, side: T.DoubleSide }),
      y,
    ).rotation.x = -Math.PI / 2;
  }
  scene.background = new T.Color('#0a1520');
  scene.add(new T.HemisphereLight('#f0f6ff', '#909092', 1.25));
  for (let [x, y, z, col, k] of [
    [-5, 6, -3, '#fff2e4', 2.4],
    [2, 3, 5, '#c7e9ff', 2.7],
    [3, 2, -4, '#deefff', 1.15],
  ]) {
    const light = new T.DirectionalLight(col, k);
    light.position.set(x, y, z);
    scene.add(light);
  }
  function render(renderer, model, c, angle) {
    const w = innerWidth,
      h = innerHeight,
      ratio = w / h;
    const panel = document.querySelector('#menu').getBoundingClientRect();
    const wide = panel.width < w * 0.7;
    const width = wide ? w - panel.width : w,
      height = wide ? h : h - panel.height;
    const fit = Math.max(6, (8.89 * h) / width, (3.36 * h) / Math.max(1, height));
    const dist = Math.min(fit, 8);
    camera.fov = (360 / Math.PI) * Math.atan((Math.tan(Math.PI / 10) * fit) / dist);
    camera.aspect = ratio;
    camera.setViewOffset(w, h, wide ? -panel.width / 2 : 0, wide ? 0 : panel.height / 2, w, h);

    camera.position.set(Math.sin(angle) * dist, 0.71 + dist * 0.17, Math.cos(angle) * dist);
    camera.lookAt(0, 0.7, 0);
    const last = model.root.parent;
    try {
      scene.add(model.root);
      model.update(
        {
          ...c,
          x: 0,
          y: 0.72,
          z: 0,
          pitch: 0,
          yaw: 0,
          roll: 0,
          steer: 0,
          wheelOffsets: null,
          slopeF: 0,
          slopeR: 0,
          air: false,
          reverse: false,
          braking: false,
        },
        0,
        false,
      );
      renderer.render(scene, camera);
    } finally {
      last.add(model.root);
    }
  }
  function dispose() {
    scene.traverse((m) => {
      m.geometry?.dispose();
      m.material?.map?.dispose();
      m.material?.dispose();
    });
    probe.dispose();
  }
  return { render, dispose };
}
