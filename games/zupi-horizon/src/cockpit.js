import * as T from 'three';
import { roads, POI, nearest } from './world.js';

// The display is a texture on the console. It follows the same road graph and
// active destination as the pause map. Update it only from the driver's seat.
export function cockpit({
  mesh,
  line,
  block,
  canvasMap,
  steering,
  shell,
  carbon,
  chrome,
  trim,
  black,
  paint,
}) {
  const screen = canvasMap(640, 320, () => {});
  screen.generateMipmaps = false;
  screen.minFilter = T.LinearFilter;
  const housing = new T.Group();
  housing.position.set(0.015, 0.762, -0.441);
  housing.rotation.set(-0.12, -0.2, 0);
  shell.add(housing);
  block(0, 0, -0.015, 0.343, 0.18, 0.029, black, housing);
  block(0, 0, -0.025, 0.347, 0.184, 0.023, chrome, housing);
  const nav = mesh(
    new T.PlaneGeometry(0.326, 0.163),
    new T.MeshBasicMaterial({ map: screen, toneMapped: false }),
    housing,
  );
  nav.position.z = 0.001;
  nav.castShadow = false;
  nav.receiveShadow = false;
  const stripe = new T.MeshBasicMaterial({ color: '#cfab89' });
  // Hand-stitched upper binnacle, patterned inserts and a three-spoke wheel.
  for (let i = 0; i < 38; i++) {
    const a = (i / 38 - 0.5) * 2.65;
    block(
      -0.39 + 0.226 * Math.sin(a),
      0.786 + 0.127 * Math.cos(a),
      -0.441,
      0.009,
      0.0016,
      0.0016,
      stripe,
    ).rotation.z = -a * 0.77;
  }
  for (let s of [-1, 1]) {
    const x = s * 0.097;
    block(s * 0.116, 0.02, -0.029, 0.046, 0.15, 0.014, carbon, steering).rotation.z = -s * 0.18;
    block(s * 0.114, 0.077, -0.019, 0.02, 0.004, 0.004, chrome, steering);
    if (s > 0) block(0.114, 0.077, -0.019, 0.004, 0.02, 0.004, chrome, steering);
    for (let j = 0; j < 3; j++) {
      block(x + s * (j - 1) * 0.017, 0, 0.024, 0.012, 0.014, 0.006, trim, steering);
      block(x + s * (j - 1) * 0.017, 0.002, 0.027, 0.007, 0.002, 0.001, stripe, steering);
    }
    for (let i = 0; i < 18; i++) {
      const a = (0.135 + i * 0.071) * s;
      block(
        0.154 * Math.sin(a),
        0.154 * Math.cos(a),
        0.017,
        0.0054,
        0.0016,
        0.002,
        stripe,
        steering,
      ).rotation.z = -a;
    }
    line(
      [
        [s * 0.018, 0.006, 0.039],
        [0, -0.002, 0.039],
        [0, 0.008, 0.039],
        [s * 0.017, 0.013, 0.039],
      ],
      0.0019,
      chrome,
      steering,
    );
  }
  block(-0.677, 0.719, -0.388, 0.263, 0.173, 0.018, carbon);
  block(-0.672, 0.802, -0.375, 0.246, 0.004, 0.004, paint);
  for (let i = 0; i < 6; i++) block(-0.687, 0.773 - i * 0.015, -0.377, 0.146, 0.006, 0.022, trim);
  block(-0.686, 0.741, -0.363, 0.045, 0.009, 0.009, chrome);
  const mirrorBody = new T.Group();
  shell.add(mirrorBody);
  mirrorBody.position.set(-0.076, 1.204, -0.314);
  mirrorBody.rotation.y = -0.19;
  block(0, 0, -0.012, 0.231, 0.076, 0.022, black, mirrorBody);
  block(0, 0.049, -0.018, 0.017, 0.065, 0.016, trim, mirrorBody);
  const rearMat = new T.MeshBasicMaterial({ toneMapped: false });
  const mirror = mesh(new T.PlaneGeometry(0.216, 0.062), rearMat, mirrorBody);
  mirror.castShadow = mirror.receiveShadow = false;
  mirrorBody.visible = false;
  // Cropped peripheral regions of the same rear feed avoid two extra scene passes.
  const glints = new T.Group();
  shell.add(glints);
  for (const side of [-1, 1]) {
    const lens = new T.CircleGeometry(1, 32);
    const uv = lens.attributes.uv;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, (side < 0 ? 0.025 : 0.615) + uv.getX(i) * 0.36, 0.18 + uv.getY(i) * 0.64);
    }
    const sideMirror = mesh(lens, rearMat, glints);
    sideMirror.position.set(side * 1.058, 0.946, -0.57);
    sideMirror.scale.set(0.118, 0.046, 1);
    sideMirror.rotation.y = -side * 0.16;
    sideMirror.castShadow = sideMirror.receiveShadow = false;
  }
  glints.visible = false;
  let elapsed = 1;
  function update(c, dt) {
    elapsed += dt;
    if (!c.interior) {
      elapsed = 1;
      return;
    }
    if (elapsed < 0.108) return;
    elapsed = 0;
    const g = screen.image.getContext('2d');
    g.fillStyle = '#132b35';
    g.fillRect(0, 0, 640, 320);
    g.save();
    g.translate(309, 177);
    g.rotate(c.yaw);
    g.scale(0.6, 0.6);
    g.translate(-c.x, -c.z);
    g.fillStyle = '#14566a';
    g.fillRect(-2400, 650, 4800, 860);
    g.lineJoin = 'round';
    g.lineCap = 'round';
    for (let r of roads) {
      g.beginPath();
      for (let [x, z] of r.pts) g.lineTo(x, z);
      g.strokeStyle = '#071822';
      g.lineWidth = 20;
      g.stroke();
      g.strokeStyle = r.kind === 'dirt' ? '#d8ae75' : '#7f9da8';
      g.lineWidth = 11;
      g.stroke();
    }
    if (c.route?.length) {
      g.beginPath();
      for (let point of c.route) g.lineTo(point.x, point.z);
      g.strokeStyle = '#bdff4e';
      g.lineWidth = 12;
      g.stroke();
    }
    for (const p of POI) {
      g.fillStyle = '#ffffe8';
      g.beginPath();
      g.arc(p.x, p.z, 7, 0, Math.PI * 2);
      g.fill();
    }
    if (c.destination) {
      g.fillStyle = '#ff752e';
      g.beginPath();
      g.arc(c.destination.x, c.destination.z, 13, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
    g.fillStyle = '#bbff42';
    g.strokeStyle = '#0a1e2c';
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(309, 140);
    g.lineTo(335, 200);
    g.lineTo(309, 190);
    g.lineTo(283, 200);
    g.closePath();
    g.stroke();
    g.fill();
    g.fillStyle = '#07171df1';
    g.fillRect(0, 0, 640, 59);
    g.fillRect(0, 262, 640, 58);
    const road = roads[nearest(c.x, c.z).seg.route].name;
    g.textAlign = 'left';
    g.font = 'bold 30px sans-serif';
    g.fillStyle = '#c1ff4f';
    g.fillText('ZUPI   /   NAV', 19, 41);
    g.fillStyle = 'white';
    g.fillText(road.toUpperCase(), 19, 301, 410);
    g.textAlign = 'right';
    g.font = 'bold 31px sans-serif';
    const mins = Math.floor(c.hour * 60);
    g.fillText(
      String(Math.floor(mins / 60) % 24).padStart(2, '0') + ':' + String(mins % 60).padStart(2, '0'),
      615,
      41,
    );
    g.fillStyle = '#c1ff4f';
    g.fillText(
      c.destination
        ? Math.round(Math.hypot(c.x - c.destination.x, c.z - c.destination.z)) + ' m'
        : ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'][((Math.round((-c.yaw * 4) / Math.PI) % 8) + 8) % 8],
      611,
      301,
    );
    screen.needsUpdate = true;
  }
  return { update, mirrorBody, rearMat, glints };
}

// Use a separate, low-resolution rear camera. No shadow re-render for the mirror.
export function rearView() {
  let target = null,
    elapsed = 1;
  const rear = new T.PerspectiveCamera(24, 3.48, 0.2, 480);
  function update(renderer, scene, c, cabin, enabled, dt) {
    cabin.glints.visible = cabin.mirrorBody.visible = enabled;
    if (!enabled) {
      elapsed = 1;
      return;
    }
    if (!target) {
      target = new T.WebGLRenderTarget(384, 110);
      target.texture.repeat.x = -1;
      target.texture.offset.x = 1;
    }
    if (cabin.rearMat.map !== target.texture) {
      cabin.rearMat.map = target.texture;
      cabin.rearMat.needsUpdate = true;
      elapsed = 1;
    }
    elapsed += dt;
    if (elapsed < 0.095) return;
    elapsed = 0;
    const dx = Math.sin(c.yaw),
      dz = Math.cos(c.yaw);
    rear.position.set(c.x + dx * 2.39, c.y + 0.56, c.z + dz * 2.39);
    rear.lookAt(c.x + dx * 44, c.y - 1.6 - 42 * Math.sin(c.pitch), c.z + dz * 44);
    const old = renderer.getRenderTarget(),
      shadows = renderer.shadowMap.autoUpdate;
    try {
      renderer.shadowMap.autoUpdate = false;
      renderer.setRenderTarget(target);
      renderer.render(scene, rear);
    } finally {
      renderer.setRenderTarget(old);
      renderer.shadowMap.autoUpdate = shadows;
    }
  }
  return {
    update,
    dispose() {
      target?.dispose();
    },
  };
}
