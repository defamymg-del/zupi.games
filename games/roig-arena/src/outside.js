import * as THREE from 'three';
import { WEDGES, at, lengthAt, random } from './plan.js';
import { NOISE, U, merge } from './gfx.js';

const WALL = 41;
const TOP = 30.5;
const ROWS = 12;

// Luz de noche en la calle: luna fría, ciudad cálida desde abajo.
const NIGHT = /* glsl */ `
vec3 night(vec3 n,float y){float k=max(dot(n,normalize(vec3(.35,.8,.5))),0.);
  return vec3(.10,.13,.22)*(.35+.9*k)+vec3(1.,.55,.25)*.16*(.5-.5*n.y)*exp(-y*.05);}
vec3 fogIt(vec3 c,vec3 p){float f=1.-exp(-max(0.,distance(p,cameraPosition)-200.)*.00115);return mix(c,vec3(.030,.034,.062),f);}
`;
const mat = (vs, fs, extra = {}, uniforms = {}) =>
  new THREE.ShaderMaterial({ uniforms: { ...U, ...uniforms }, vertexShader: vs, fragmentShader: fs, ...extra });

function around(d, step) {
  const out = [];
  for (const w of WEDGES) {
    const n = Math.max(1, Math.round(lengthAt(w, d) / step));
    for (let i = 0; i < n; i++) out.push(at(w, i / n, d));
  }
  return out;
}

function strip(pts, rings, color) {
  const pos = [], nor = [], col = [], idx = [];
  const N = pts.length;
  rings.forEach(([d, y, c]) => pts.forEach((p) => {
    pos.push(p.x + p.nx * d, y, p.z + p.nz * d);
    col.push(...(c || color));
  }));
  for (let r = 0; r < rings.length - 1; r++) for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, a = r * N + i, b = r * N + j, c = a + N, e = b + N;
    idx.push(a, c, b, b, c, e);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// Perfil de doble curvatura: la piel se abomba a media altura y ondea en planta.
const swell = (h) => Math.sin(Math.PI * (0.12 + h * 0.8)) * 3.2;
const hem = (s) => 5.2 + 1.6 * Math.sin(s * 0.055) + 0.9 * Math.sin(s * 0.13 + 1);

function skin() {
  const pts = around(WALL, 0.63);
  const N = pts.length;
  const blade = new THREE.PlaneGeometry(0.62, 1, 2, 5);
  const P = blade.attributes.position;
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i);
    P.setZ(i, 0.16 * (1 - (x / 0.31) ** 2) + 0.18 * (0.5 - y));
    P.setX(i, x * (1 - 0.42 * Math.max(0, -y - 0.1)));
  }
  blade.computeVertexNormals();
  const mesh = new THREE.InstancedMesh(blade, null, N * ROWS);
  const info = new Float32Array(N * ROWS * 3);
  const o = new THREE.Object3D();
  let k = 0;
  for (let r = 0; r < ROWS; r++) pts.forEach((p, i) => {
    const s = i * 0.63 + (r % 2) * 0.31;
    const h = (r + 0.5) / ROWS, y0 = hem(s), y = y0 + (TOP - y0) * h;
    const d = swell(h) + 0.5 * Math.sin(s * 0.09 + h * 3);
    // Giro de cada lama entre 10° y 63°, como en el proyecto real.
    const wave = 0.5 + 0.5 * Math.sin(s * 0.07 + h * 4.2 + 1.3 * Math.sin(s * 0.021));
    const turn = ((10 + 53 * wave) * Math.PI) / 180;
    o.position.set(p.x + p.nx * d, y, p.z + p.nz * d);
    o.rotation.set(0, Math.atan2(p.nx, p.nz) + turn, 0);
    o.scale.set(1, ((TOP - y0) / ROWS) * 1.12, 1);
    o.updateMatrix();
    mesh.setMatrixAt(k, o.matrix);
    info.set([s, h, wave], k * 3);
    k++;
  });
  blade.setAttribute('aI', new THREE.InstancedBufferAttribute(info, 3));
  mesh.material = mat(
    `attribute vec3 aI;varying vec3 vI,vN,vP;varying float vY;void main(){vI=aI;vY=position.y+.5;vec4 w=instanceMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(instanceMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}`,
    `varying vec3 vI,vN,vP;varying float vY;uniform float uT;${NOISE}${NIGHT}
void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vP);if(!gl_FrontFacing)n=-n;
  vec3 clay=vec3(.80,.72,.62)*(.9+.2*hash(floor(vI.xy*vec2(1.6,40.))));
  vec3 c=clay*night(n,vP.y);
  float w=fbm(vec2(vI.x*.035-uT*.11,vI.y*1.7+uT*.05));
  vec3 led=mix(vec3(1.,.30,.05),vec3(1.,.62,.32),smoothstep(.35,.7,w));led=mix(led,vec3(.16,.42,1.),smoothstep(.55,.72,fbm(vec2(vI.x*.03+uT*.07,vI.y+9.))));
  float up=pow(1.-vY,1.7)*.95+.10;c+=clay*led*up*(.35+1.1*smoothstep(.25,.75,w))*.62;
  vec3 h=normalize(v+normalize(vec3(.35,.8,.5)));c+=vec3(.55,.65,.9)*pow(max(dot(n,h),0.),48.)*.35;
  gl_FragColor=vec4(fogIt(c,vP),1.);}`,
    { side: THREE.DoubleSide },
  );
  mesh.frustumCulled = false;
  return mesh;
}

const solid = (extra = {}, uniforms = {}, alpha = '1.') => mat(
  'attribute vec3 color;varying vec3 vC,vN,vP;void main(){vC=color;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}',
  `varying vec3 vC,vN,vP;uniform float uA;${NIGHT}void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;gl_FragColor=vec4(fogIt(min(vC,1.)*night(n,vP.y)*1.5+max(vC-1.,0.),vP),${alpha});}`,
  extra, { uA: { value: 1 }, ...uniforms });

function shell() {
  const g = new THREE.Group();
  const pts = around(WALL, 2);
  const flat = pts.map((p) => ({ x: p.x, z: p.z, nx: p.nx, nz: p.nz }));
  // Muro interior oscuro, vestíbulo acristalado y corona blanca.
  g.add(new THREE.Mesh(strip(flat, [[-1.6, 0, [0.05, 0.05, 0.06]], [-1.6, 9, [0.05, 0.05, 0.06]], [-0.9, TOP - 0.4, [0.08, 0.07, 0.07]]]), solid({ side: THREE.DoubleSide })));
  const lobby = strip(flat, [[-1.2, 0.2], [-1.2, 7.6]], [1, 1, 1]);
  g.add(new THREE.Mesh(lobby, mat(
    'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}',
    `varying vec3 vP;${NOISE}void main(){float s=atan(vP.x,vP.z)*62.;float m=step(.06,fract(s/2.2))*step(.05,fract(vP.y/3.7));
      vec3 c=vec3(1.,.62,.32)*(.28+.5*hash(floor(vec2(s/2.2,vP.y/3.7))))*(.55+.45*smoothstep(0.,6.,vP.y));gl_FragColor=vec4(c*m+.012,1.);}`, { side: THREE.DoubleSide })));
  const W = [0.62, 0.6, 0.58], K = [0.2, 0.2, 0.22];
  g.add(new THREE.Mesh(strip(flat, [[1.2, TOP - 0.5, W], [1.5, TOP + 0.5, W], [0.2, TOP + 0.9, W], [-0.6, TOP + 0.5, K], [-8.7, TOP + 0.4, K], [-9, TOP - 1.2, K]]), solid({ side: THREE.DoubleSide })));
  // Línea de luz del borde interior: el "aro" que queda al abrir la cubierta.
  g.add(new THREE.Mesh(strip(flat, [[-8.75, TOP + 0.55], [-8.95, TOP + 0.55], [-9.1, TOP + 0.1]], [2.7, 2.6, 2.5]), solid({ side: THREE.DoubleSide })));
  // Equipos y paneles solares sobre el anillo técnico.
  const rnd = random(5), items = [];
  around(WALL - 4.6, 3.4).forEach((p) => rnd() < 0.8 && items.push({ ...p, h: rnd() < 0.18 ? 1.4 : 0.12 }));
  const kit = new THREE.InstancedMesh(new THREE.BoxGeometry(2.9, 1, 4.6), mat(
    'varying vec3 vN,vP;varying float vK;void main(){vK=instanceMatrix[1].y;vec4 w=instanceMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}',
    `varying vec3 vN,vP;varying float vK;${NIGHT}void main(){vec3 b=vK<.5?vec3(.05,.07,.13):vec3(.3,.3,.32);vec3 v=normalize(cameraPosition-vP);gl_FragColor=vec4(fogIt(b*night(vN,vP.y)*1.6+vec3(.25,.35,.6)*pow(max(dot(reflect(-v,vN),normalize(vec3(-.4,.6,-.6))),0.),9.)*.12*step(vK,.5),vP),1.);}`,
  ), items.length);
  const o = new THREE.Object3D();
  items.forEach((p, i) => {
    o.position.set(p.x, TOP + 0.45 + p.h / 2, p.z);
    o.rotation.y = Math.atan2(p.nx, p.nz);
    o.scale.set(1, p.h, 1);
    o.updateMatrix();
    kit.setMatrixAt(i, o.matrix);
  });
  g.add(kit);
  return g;
}

// Cubierta: se levanta y se desvanece para enseñar el graderío.
function roof() {
  const pts = around(WALL, 2);
  const R = [0.42, 0.42, 0.44], D = [0.34, 0.34, 0.37];
  const rings = [];
  for (let i = 0; i <= 10; i++) {
    const k = i / 10;
    rings.push([-9 - (i < 10 ? k * 46 : 46), TOP + 0.6 + Math.sin(k * 1.4) * 4.2, i % 2 ? D : R]);
  }
  // Las coronas se escalan hacia el centro para no cruzarse en las esquinas.
  const base = pts.map((p) => [p.x - p.nx * 9, p.z - p.nz * 9]);
  const pos = [], col = [], idx = [], N = base.length;
  rings.forEach(([, y, c], r) => base.forEach(([x, z]) => {
    const s = 1 - r / 10;
    pos.push(x * s, y, z * s);
    col.push(...c);
  }));
  for (let r = 0; r < 10; r++) for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, a = r * N + i, b = r * N + j;
    idx.push(a, b, a + N, b, b + N, a + N);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return new THREE.Mesh(g, mat(
    'attribute vec3 color;varying vec3 vC,vN,vP,vL;void main(){vC=color;vL=position;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normal;gl_Position=projectionMatrix*viewMatrix*w;}',
    `varying vec3 vC,vN,vP,vL;uniform float uA;${NIGHT}void main(){vec3 n=normalize(vN);if(n.y<0.)n=-n;float s=smoothstep(.04,.0,abs(fract(vL.x/6.)-.5)-.46)*smoothstep(.04,.0,abs(fract(vL.z/12.)-.5)-.47);
      gl_FragColor=vec4(fogIt(vC*night(n,vP.y)*(.8+.6*s),vP),uA);}`,
    { side: THREE.DoubleSide, transparent: true }, { uA: { value: 1 } }));
}

function ground() {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(3600, 3600), mat(
    'varying vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    `varying vec3 vP;uniform float uT;${NOISE}${NIGHT}
float road(vec2 p,out float along,out float lane){vec2 q=mod(p+vec2(65.,65.),130.)-65.;float a=65.-abs(q.x),b=65.-abs(q.y);
  if(a<b){along=p.y;lane=(q.x>0.?1.:-1.)*a;return a;}along=p.x;lane=(q.y>0.?1.:-1.)*b;return b;}
void main(){vec2 p=vP.xz;vec2 q=abs(p)-vec2(9.,24.);float d=length(max(q,0.))+min(max(q.x,q.y),0.)-50.;
  float al,ln;float r=road(p,al,ln);
  float n=fbm(p*.03);
  vec3 grass=vec3(.050,.085,.032)*(.6+.8*fbm(p*.35)),pave=vec3(.30,.27,.235)*(.75+.35*noise(p*1.3)),tar=vec3(.055,.055,.062);
  float path=smoothstep(2.6,2.1,abs(sin(atan(p.x,p.y)*7.+d*.021)*(d+26.)*.11))+smoothstep(2.2,1.8,abs(mod(d+3.,44.)-22.));
  vec3 park=mix(grass,pave,clamp(path,0.,1.));
  vec3 far_=mix(vec3(.085,.08,.08),grass*1.3,smoothstep(.52,.6,n));
  float zone=smoothstep(86.,92.,max(abs(p.x),abs(p.y))-14.);
  vec3 b=mix(mix(pave,park,smoothstep(17.,19.,d)),far_,zone);
  b=mix(b,tar,smoothstep(9.,8.4,r)*zone);
  vec3 c=b*(vec3(.07,.09,.15)+vec3(1.,.62,.32)*.05);
  c+=pave*vec3(1.,.50,.22)*exp(-max(d,0.)*.085)*.95;
  vec2 g=mod(p,26.)-13.;c+=b*vec3(1.,.66,.36)*exp(-dot(g,g)*.022)*1.15*(1.-zone);
  float s=mod(al+13.,32.5)-16.25;float e=(abs(ln)-9.);c+=b*vec3(1.,.58,.26)*exp(-(s*s+e*e)*.012)*2.6*zone;
  // Tráfico
  float dir=sign(ln),lane=abs(abs(ln)-3.4);float u=al*dir*.028-uT*.16;float id=floor(u);float f=fract(u);
  float car=step(.45,hash(vec2(id,floor((abs(p.x)+abs(p.y))/900.)+dir)))*smoothstep(1.5,.2,lane);
  c+=zone*step(r,9.)*car*(exp(-pow((f-.5)*26.,2.))*mix(vec3(1.,.08,.03),vec3(1.,.86,.62),step(0.,dir))*1.7);
  gl_FragColor=vec4(fogIt(c,vP),1.);}`));
  m.rotation.x = -Math.PI / 2;
  m.position.y = -0.05;
  return m;
}

function city(small) {
  const rnd = random(1957), list = [];
  for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) {
    const X = i * 130, Z = j * 130, far = Math.hypot(X, Z);
    if ((i >= 0 && j >= 0 && i < 2 && j < 2) || Math.max(Math.abs(i), Math.abs(j)) < 1 || far > 1080) continue;
    // Se deja libre el eje hacia la Ciutat de les Arts.
    if (i < 0 && j < 0 && Math.abs(i - j * 1.25) < 2.1 && far > 330) continue;
    if (rnd() < 0.13) continue;
    const tall = far < 260 ? 0.62 : 1;
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      if (rnd() < 0.16) continue;
      const w = 24 + rnd() * 20, d = 24 + rnd() * 20;
      list.push([X + sx * (52 - w / 2), Z + sz * (52 - d / 2), w, d, (12 + rnd() ** 2 * 44) * tall]);
      if (!small && rnd() < 0.6) list.push([X + sx * 30, Z + sz * 6, 14 + rnd() * 10, 15, 8 + rnd() * 16]);
    }
  }
  const m = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat(
    'varying vec3 vN,vP,vS;void main(){vec4 w=instanceMatrix*vec4(position,1.);vP=w.xyz;vN=normal;vS=instanceMatrix[3].xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    `varying vec3 vN,vP,vS;${NOISE}${NIGHT}void main(){float id=hash(vS.xz*.13);vec3 b=mix(vec3(.30,.25,.21),vec3(.38,.36,.35),id);
      vec3 c=b*night(vN,vP.y)*.9;c+=b*vec3(1.,.55,.25)*.22*exp(-vP.y*.12);
      if(vN.y<.5){vec2 u=vec2(abs(vN.x)>.5?vP.z:vP.x,vP.y)/vec2(3.1,3.2);vec2 f=fract(u),k=floor(u);float on=hash(k+id*91.);
        float w=step(.2,f.x)*step(f.x,.8)*step(.28,f.y)*step(f.y,.82);vec3 l=mix(vec3(1.,.55,.22),vec3(1.,.82,.6),hash(k*1.7+3.));
        c=mix(c,vec3(.012,.014,.02),w*.6);c+=w*l*step(.68,on)*(.35+.9*fract(on*17.));}
      else c*=.75+.4*noise(vP.xz*.4);
      gl_FragColor=vec4(fogIt(c,vP),1.);}`), list.length);
  const o = new THREE.Object3D();
  list.forEach(([x, z, w, d, h], i) => {
    o.position.set(x, h / 2, z);
    o.scale.set(w, h, d);
    o.updateMatrix();
    m.setMatrixAt(i, o.matrix);
  });
  m.frustumCulled = false;
  return m;
}

function trees(small) {
  const rnd = random(88), list = [];
  const want = small ? 420 : 1500;
  for (let tries = 0; list.length < want && tries < 16000; tries++) {
    const x = (rnd() - 0.38) * 330, z = (rnd() - 0.38) * 330;
    const d = Math.hypot(Math.max(Math.abs(x) - 9, 0), Math.max(Math.abs(z) - 24, 0)) - 50;
    if (d < 9 || (Math.min(x, z) < 0 && Math.max(Math.abs(x), Math.abs(z)) > 97)) continue;
    if (x > 0 && z > 0 && [x, z].some((q) => Math.abs((q % 130) - 65) < 13)) continue;
    if (d < 18 && rnd() < 0.8) continue;
    list.push([x, z, 1.2 + rnd() * 1.5, rnd()]);
  }
  const crown = new THREE.IcosahedronGeometry(1, 1);
  crown.scale(1, 0.86, 1);
  crown.translate(0, 1.7, 0);
  const trunk = new THREE.CylinderGeometry(0.08, 0.12, 1.2, 5);
  trunk.translate(0, 0.6, 0);
  const g = merge([[crown, [0.10, 0.17, 0.06]], [trunk, [0.14, 0.1, 0.07]]]);
  const m = new THREE.InstancedMesh(g, mat(
    'attribute vec3 color;varying vec3 vC,vN,vP;void main(){vC=color*(.7+.6*fract(instanceMatrix[3].x*3.7));vec4 w=instanceMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}',
    `varying vec3 vC,vN,vP;${NIGHT}void main(){vec3 n=normalize(vN);vec3 c=vC*night(n,vP.y)*2.2+vC*vec3(1.,.55,.24)*(1.1*max(0.,dot(n,normalize(vec3(-vP.x,4.,-vP.z))))+.5*exp(-vP.y*.35));gl_FragColor=vec4(fogIt(c,vP),1.);}`), list.length);
  const o = new THREE.Object3D();
  list.forEach(([x, z, s, r], i) => {
    o.position.set(x, 0, z);
    o.rotation.y = r * 6;
    o.scale.set(s, s * (0.85 + r * 0.5), s);
    o.updateMatrix();
    m.setMatrixAt(i, o.matrix);
  });
  m.frustumCulled = false;
  return m;
}

// Siluetas simplificadas de la Ciutat de les Arts i les Ciències.
function landmarks() {
  const g = new THREE.Group();
  const white = mat(
    'varying vec3 vN,vP;varying float vY;void main(){vY=position.y;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}',
    `varying vec3 vN,vP;varying float vY;${NIGHT}void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 c=vec3(.75,.8,.9)*(night(n,vP.y)+vec3(.55,.66,.9)*(.30+.5*max(0.,.5-n.y*.5))*exp(-vP.y*.011));gl_FragColor=vec4(mix(c*c*2.2+c*.25,vec3(.03,.034,.062),.3),1.);}`,
    { side: THREE.DoubleSide });
  const add = (geo, x, y, z, ry = 0) => {
    const m = new THREE.Mesh(geo, white);
    m.position.set(x, y, z);
    m.rotation.y = ry;
    g.add(m);
    return m;
  };
  const tube = (pts, r, seg = 40) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), seg, r, 6);
  // Palau de les Arts: casco y pluma.
  add(new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), 0, 0, 0).scale.set(76, 62, 34);
  add(tube([[-92, 34, 0], [-50, 66, 0], [10, 78, 0], [74, 58, 0]], 4), 0, 0, 0);
  // Hemisfèric: párpado y arcos.
  add(new THREE.SphereGeometry(1, 36, 14, 0, Math.PI * 2, 0, Math.PI / 2), 165, 0, 10).scale.set(52, 25, 27);
  for (const z of [-19, 0, 19]) add(tube([[-56, 0, 0], [-30, 22, 0], [0, 29, 0], [30, 22, 0], [56, 0, 0]], 1.5), 165, 0, 10 + z);
  // Museu: costillas repetidas.
  for (let i = 0; i < 15; i++) add(tube([[0, 0, -26], [0, 30, -14], [0, 40, 4], [0, 16, 22], [0, 0, 30]], 1.5, 18), 262 + i * 11, 0, 0);
  // Pont de l'Assut d'Or.
  const mast = [[500, 0, 0], [494, 48, 0], [476, 92, 0], [446, 124, 0]];
  add(tube(mast, 3.2), 0, 0, 0);
  const curve = new THREE.CatmullRomCurve3(mast.map((p) => new THREE.Vector3(...p)));
  for (let i = 0; i < 24; i++) {
    const p = curve.getPoint(0.3 + (i / 24) * 0.7);
    add(tube([p.toArray(), [p.x + 60 + i * 5 - (p.x - 446), 4, 0]], 0.42, 1), 0, 0, 0);
  }
  add(new THREE.BoxGeometry(220, 2.4, 14), 560, 5, 0);
  g.position.set(-620, 0, -200);
  g.rotation.y = 0.62;
  g.scale.setScalar(0.92);
  return g;
}

function sky() {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1500, 32, 16), mat(
    'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}',
    `varying vec3 vD;${NOISE}void main(){float h=max(vD.y,0.);vec3 c=mix(vec3(.030,.034,.062),vec3(.006,.009,.024),smoothstep(0.,.45,h));c+=vec3(.20,.085,.035)*exp(-h*13.)*.55;
      vec2 u=vec2(atan(vD.x,vD.z)*180.,vD.y*220.);float s=hash(floor(u));c+=step(.9965,s)*smoothstep(.5,.0,length(fract(u)-.5))*smoothstep(.05,.3,h)*.5;gl_FragColor=vec4(c,1.);}`,
    { side: THREE.BackSide, depthWrite: false }));
  m.renderOrder = -10;
  m.frustumCulled = false;
  return m;
}

export function buildOutside(scene, { small }) {
  const g = new THREE.Group();
  const lid = roof();
  g.add(sky(), ground(), city(small), trees(small), landmarks(), shell(), skin(), lid);
  scene.add(g);
  return {
    tick(open, camera, above) {
      g.visible = above;
      const k = Math.min(1, open * 1.05);
      lid.visible = k < 0.985;
      lid.position.y = k * k * 46;
      lid.material.uniforms.uA.value = 1 - Math.max(0, (k - 0.35) / 0.65);
      lid.material.depthWrite = k < 0.3;
    },
  };
}
