import * as THREE from 'three';
import { OBSTACLES, SCREEN, SINGER, STAGE, WEDGES, at, random } from './plan.js';
import { NOISE, U } from './gfx.js';

const ADD = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };

function material(uniforms, vertexShader, fragmentShader, extra = {}) {
  return new THREE.ShaderMaterial({ uniforms: { ...U, ...uniforms }, vertexShader, fragmentShader, ...extra });
}

const PLAIN = 'varying vec2 vUv;varying vec3 vP;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}';

// Filigrana azul común a todas las pantallas.
const BLUE = /* glsl */ `
vec3 filigree(vec2 p){
  vec2 q=p+vec2(fbm(p*1.6+uT*.12),fbm(p*1.6-uT*.1+4.))*1.1;
  float a=abs(fbm(q*2.1+uT*.05)-.47),b=abs(fbm(q*3.3-uT*.07+8.)-.47);
  float l=.0065/(a+.006)+.004/(b+.006);
  return vec3(.03,.10,.24)*(.4+fbm(q))+vec3(.10,.46,1.)*l*.62+vec3(.6,.9,1.)*pow(l,3.)*.25;}
`;

function mainScreen() {
  const w = SCREEN.half * 2, h = SCREEN.y1 - SCREEN.y0;
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    material({ uAsp: { value: w / h } }, PLAIN, /* glsl */ `
varying vec2 vUv;uniform float uT,uAsp,uSun,uPower;${NOISE}${BLUE}
void main(){
  vec2 p=(vUv-.5)*vec2(uAsp,1.);p.y+=.03;float r=length(p),a=atan(p.y,p.x);
  float R=mix(.215,.36,uSun)*(1.+.012*sin(uT*2.));
  vec2 pol=vec2(cos(a),sin(a));
  float fl=fbm(pol*3.2+vec2(r*3.-uT*.55,uT*.13)),fine=fbm(pol*9.+vec2(-uT*.9,r*9.-uT*1.1));
  float out_=max(r-R,0.),edge=abs(r-R);
  float cor=exp(-out_*mix(10.,8.,uSun)/(0.35+fl*1.25))*(.45+1.1*fine);
  float ray=pow(.5+.5*sin(a*34.+fbm(pol*6.)*14.-uT*.5),3.)*exp(-out_*7.)*.7;
  vec3 fire=mix(vec3(1.,.13,.015),vec3(1.,.52,.10),clamp(cor*1.25,0.,1.));
  vec3 c=filigree(p*2.2)*smoothstep(R*1.02,R+.62,r+fl*.18)*1.15;
  float blot=smoothstep(.48,.72,fbm(p*3.4+uT*.06+20.))*smoothstep(.95,.25,out_);
  c+=vec3(1.,.09,.02)*blot*1.1;
  c+=fire*(cor*1.75+ray)*step(R,r);
  c+=vec3(1.,.55,.2)*exp(-edge*70.)*2.8;
  float in_=smoothstep(R,R-.012,r);
  vec2 s=p/R;float z=sqrt(max(0.,1.-dot(s,s)));vec2 sp=s/(z+.75);
  float g=fbm(sp*5.+vec2(uT*.10,-uT*.06)),g2=fbm(sp*11.-uT*.13);
  float cell=1.-abs(g*2.-1.);
  vec3 sun=mix(vec3(.80,.07,.004),vec3(1.,.36,.05),cell*cell*.9+g2*.3)*(.62+.5*g2)+vec3(1.,.6,.2)*pow(1.-z,3.)*.8;
  c=mix(c,mix(vec3(.004,.002,.004),sun*1.35,uSun),in_);
  vec2 px=vUv*vec2(uAsp,1.)*190.;float led=.86+.14*smoothstep(.1,.5,.5-max(abs(fract(px.x)-.5),abs(fract(px.y)-.5))+.12);
  c=pow(c,vec3(1.12))*mix(.62,.5,uSun);gl_FragColor=vec4(c*led*(.35+.65*uPower),1.);}`),
  );
  mesh.position.set(0, (SCREEN.y0 + SCREEN.y1) / 2, SCREEN.z);
  return mesh;
}

function nameTexture(lines) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 640;
  const x = c.getContext('2d');
  x.fillStyle = '#000';
  x.fillRect(0, 0, 512, 640);
  x.fillStyle = '#fff';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.font = '900 170px "Archivo Variable", Archivo, "Arial Black", sans-serif';
  if ('fontStretch' in x) x.fontStretch = 'extra-expanded';
  lines.forEach((l, i) => {
    const w = x.measureText(l).width;
    x.save();
    x.translate(256, 320 + (i - (lines.length - 1) / 2) * 170);
    x.scale(440 / w, 1);
    x.fillText(l, 0, 0);
    x.restore();
  });
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 8;
  return t;
}

function sideScreens(name) {
  const tex = nameTexture(name);
  const mat = material({ uTex: { value: tex } }, PLAIN, /* glsl */ `
varying vec2 vUv;uniform float uT,uPower;uniform sampler2D uTex;${NOISE}${BLUE}
void main(){
  vec2 u=vUv;u.x+=sin(u.y*18.+uT*1.7)*.004;float m=texture2D(uTex,u).r;
  vec3 c=filigree(vUv*vec2(1.6,2.)+7.)*1.1;
  vec3 o=mix(vec3(.95,.07,.008),vec3(1.,.2,.02),vUv.y+.25*sin(uT+vUv.x*4.))*.95;
  c=mix(c*.5,o,m);gl_FragColor=vec4(c*(.35+.65*uPower),1.);}`);
  return [-1, 1].map((s) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(8, 10), mat);
    mesh.position.set(s * 17.6, 9.4, -27.8);
    mesh.rotation.y = -s * 0.42;
    return mesh;
  });
}

function frames() {
  const mat = new THREE.MeshBasicMaterial({ color: 0x050506 });
  const add = (w, h, d, x, y, z, ry = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.rotation.y = ry;
    return m;
  };
  return [
    add(21.6, 11.4, 0.3, 0, 8, SCREEN.z - 0.25),
    add(8.4, 10.4, 0.3, -17.6, 9.4, -28, 0.42),
    add(8.4, 10.4, 0.3, 17.6, 9.4, -28, -0.42),
    add(58, 21, 0.2, 0, 10.5, -34.5),
  ];
}

// Haces como tiras orientadas a cámara: baratos y con borde suave.
function beams() {
  const rnd = random(9);
  const list = [];
  for (let i = 0; i < 18; i++) {
    const x = -14 + (28 * i) / 17;
    list.push({ p: [x, 13.8, -32], d: [x * 0.055, 1, 0.12 + rnd() * 0.25], len: 44, w: 1.5, k: i, sw: 0.32 });
  }
  for (let i = 0; i < 20; i++) {
    const x = -14 + (28 * i) / 19;
    list.push({ p: [x, 16.2, i % 2 ? -19.4 : -25], d: [x * 0.045, 0.16 + rnd() * 0.3, 1], len: 52, w: 2.1, k: i + 2, sw: 0.42 });
  }
  for (let i = 0; i < 12; i++) {
    const x = -11 + (22 * i) / 11;
    list.push({ p: [x, 16.2, -25], d: [-x * 0.03, -1, 0.1], len: 14.5, w: 1.2, k: i, sw: 0.22 });
  }
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  const at_ = (n, f) => g.setAttribute(n, new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(f)), f(list[0]).length));
  at_('aP', (b) => b.p);
  at_('aD', (b) => b.d);
  at_('aI', (b) => [b.len, b.w, b.k, b.sw]);
  const mesh = new THREE.Mesh(g, material({}, /* glsl */ `
attribute vec3 aP,aD;attribute vec4 aI;uniform float uT;varying vec2 vU;varying vec3 vC;varying float vFade;
void main(){
  vec3 d=normalize(aD);float t=uT*.55+aI.z*.62;
  d=normalize(d+vec3(sin(t)*aI.w,0.,cos(t*.8+aI.z)*aI.w*.6));
  vec3 b=aP+d*position.y*aI.x;vec3 v=normalize(cameraPosition-b);vec3 s=normalize(cross(d,v));
  b+=s*position.x*mix(.07,aI.y,position.y);
  vU=vec2(position.x,position.y);float k=mod(aI.z,5.);
  vC=k<2.?vec3(1.,.34,.08):k<4.?vec3(.16,.48,1.):vec3(1.,.82,.62);
  vFade=1.-.75*pow(abs(dot(d,v)),6.);
  gl_Position=projectionMatrix*viewMatrix*vec4(b,1.);}`, /* glsl */ `
varying vec2 vU;varying vec3 vC;varying float vFade;uniform float uPower;
void main(){float x=abs(vU.x);float a=exp(-x*x*5.)*(1.-x)*pow(1.-vU.y,1.35)*(.35+1./(1.+vU.y*14.));
  gl_FragColor=vec4(vC*a*1.15*vFade*uPower,1.);}`, { ...ADD, side: THREE.DoubleSide }));
  mesh.frustumCulled = false;
  return mesh;
}

// Focos visibles: puntos brillantes en la parrilla.
function lamps() {
  const p = [], c = [];
  for (const z of [-19.2, -24.7]) for (let x = -14; x <= 14; x += 1.45) {
    p.push(x, 16.1, z);
    c.push(...(Math.round(x) % 3 ? [1, 0.5, 0.18] : [0.35, 0.65, 1]));
  }
  for (let x = -12.4; x <= 12.4; x += 1.55) {
    p.push(x, STAGE.height + 0.2, -31);
    c.push(1, 0.62, 0.32);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  return new THREE.Points(g, material({}, `attribute vec3 color;varying vec3 vC;uniform vec2 uRes;void main(){vC=color;vec4 m=viewMatrix*vec4(position,1.);gl_PointSize=clamp(uRes.y*.9/-m.z,1.5,60.);gl_Position=projectionMatrix*m;}`,
    'varying vec3 vC;uniform float uPower;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*(exp(-r*r*14.)*7.+exp(-r*r*3.)*.35)*uPower*step(r,1.),1.);}', ADD));
}

function phones(geometry) {
  const m = new THREE.Points(geometry, material({}, /* glsl */ `
attribute float aSec;varying float vA;uniform vec2 uRes;uniform float uT,uFocus,uHouse,uEyeR;uniform vec3 uEye;
void main(){vec4 m=viewMatrix*vec4(position,1.);float h=fract(sin(dot(position.xz,vec2(12.9,78.2)))*43758.5);
  vA=.35+.65*step(.32,fract(h*7.+uT*.07+.12*sin(uT*.6+h*30.)));float s=uRes.y*.085/-m.z;vA*=min(1.,s*s*.6+.3)*.9;
  if((abs(aSec-uFocus)<.5&&uHouse>.02)||distance(position,uEye)<uEyeR)vA=0.;
  gl_PointSize=clamp(s,1.6,14.);gl_Position=projectionMatrix*m;}`,
  'varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.,.86,.72)*vA*exp(-r*r*3.)*1.5,1.);}', ADD));
  m.frustumCulled = false;
  return m;
}

function pyro() {
  const N = 2600, rnd = random(31);
  const a = new Float32Array(N * 4), p = new Float32Array(N * 3);
  const X = [-9.6, -6.6, 6.6, 9.6];
  for (let i = 0; i < N; i++) {
    a.set([X[i % 4], rnd(), rnd(), rnd()], i * 4);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  g.setAttribute('aI', new THREE.BufferAttribute(a, 4));
  const m = new THREE.Points(g, material({}, /* glsl */ `
attribute vec4 aI;uniform float uT,uPyro;uniform vec2 uRes;varying float vL;
void main(){float L=.75+aI.w*.55,t=fract(uT/L+aI.y)*L;float an=aI.z*6.283,s=.35+aI.w*.9;
  vec3 v=vec3(cos(an)*s,6.6+aI.y*3.8,sin(an)*s*.6);
  vec3 p=vec3(aI.x,1.75,-28.6)+v*t+vec3(0.,-4.9*t*t,0.);p.y=max(p.y,1.72);
  vL=(1.-t/L)*uPyro;vec4 m=viewMatrix*vec4(p,1.);gl_PointSize=vL<=0.?0.:clamp(uRes.y*.075/-m.z,1.4,9.);gl_Position=projectionMatrix*m;}`,
  'varying float vL;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(mix(vec3(1.,.25,.03),vec3(1.,.8,.45),vL)*exp(-r*r*3.)*vL*3.4,1.);}', ADD));
  m.frustumCulled = false;
  return m;
}

function jets() {
  // Columnas de CO₂ a contraluz.
  const g = [];
  for (const x of [-8.1, -5, 5, 8.1]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 9), material({ uX: { value: x } }, PLAIN, /* glsl */ `
varying vec2 vUv;uniform float uT,uPyro,uX;${NOISE}
void main(){float w=mix(.05,.42,vUv.y);float x=(vUv.x-.5)*2.;float n=fbm(vec2(x*3.+uX,vUv.y*4.-uT*3.));
  float a=exp(-x*x/(w*w)*1.6)*smoothstep(1.,.25,vUv.y)*(.35+n)*uPyro;gl_FragColor=vec4(vec3(1.,.72,.5)*a*.42,1.);}`, { ...ADD, side: THREE.DoubleSide }));
    m.position.set(x, STAGE.height + 4.5, -29.6);
    g.push(m);
  }
  return g;
}

function haze() {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(74, 40), material({}, PLAIN, /* glsl */ `
varying vec2 vUv;varying vec3 vP;uniform float uT,uPower;uniform vec3 uGlow;${NOISE}
void main(){vec2 p=(vUv-.5)*2.;float a=exp(-dot(p,p)*3.4)*(.55+.75*fbm(vUv*vec2(7.,4.)+vec2(uT*.05,-uT*.03)));
  a*=smoothstep(4.,30.,distance(vP,cameraPosition));gl_FragColor=vec4(mix(uGlow,vec3(.2,.4,1.),clamp(abs(p.x)*1.2,0.,1.)*.7)*a*.12*uPower,1.);}`, { ...ADD, side: THREE.DoubleSide }));
  m.position.set(0, 11, -17);
  return m;
}

// Cantante a contraluz: falda, torso y un brazo en alto.
function singer() {
  const g = new THREE.Group();
  const mat = new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: 'varying vec3 vN,vP;uniform float uT;void main(){vec3 p=position;vec4 w=modelMatrix*vec4(p,1.);float k=max(0.,1.-(w.y-1.7)/1.);w.x+=sin(uT*2.1+w.y*3.)*.05*k;w.z+=cos(uT*1.7+w.y*2.)*.04*k;vP=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: 'varying vec3 vN,vP;uniform vec3 uGlow;void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vP);float r=pow(1.-abs(dot(n,v)),3.);gl_FragColor=vec4(vec3(.012,.006,.006)+uGlow*r*.9,1.);}',
    side: THREE.DoubleSide,
  });
  const part = (geo, x = 0, y = 0, z = 0, rz = 0, rx = 0, parent = g) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, 0, rz);
    parent.add(m);
    return m;
  };
  const prof = [[0.44, 0], [0.43, 0.08], [0.33, 0.4], [0.22, 0.75], [0.13, 0.98], [0.115, 1.06], [0.15, 1.22], [0.175, 1.36], [0.12, 1.45], [0.05, 1.49], [0.045, 1.56]];
  part(new THREE.LatheGeometry(prof.map(([x, y]) => new THREE.Vector2(x, y)), 28)).scale.z = 0.72;
  part(new THREE.SphereGeometry(0.105, 18, 14), 0, 1.65).scale.set(0.86, 1.15, 0.98);
  part(new THREE.SphereGeometry(0.115, 14, 12), 0.01, 1.69, -0.03);
  part(new THREE.CapsuleGeometry(0.085, 0.24, 4, 10), 0.03, 1.5, -0.08, 0.12);
  const arm = new THREE.Group();
  arm.position.set(0.16, 1.38, 0);
  g.add(arm);
  part(new THREE.CapsuleGeometry(0.036, 0.26, 4, 8), 0.09, 0.13, 0, -0.62, 0, arm);
  part(new THREE.CapsuleGeometry(0.029, 0.27, 4, 8), 0.2, 0.4, 0, -0.12, 0, arm);
  part(new THREE.SphereGeometry(0.04, 8, 8), 0.23, 0.6, 0, 0, 0, arm).scale.y = 1.5;
  part(new THREE.CapsuleGeometry(0.036, 0.22, 4, 8), -0.21, 1.23, 0, -0.5);
  part(new THREE.CapsuleGeometry(0.03, 0.22, 4, 8), -0.17, 1.25, 0.14, 0.5, 0.9);
  g.position.set(SINGER.x, SINGER.y, SINGER.z);
  g.scale.setScalar(1.16);
  g.tick = (t) => {
    arm.rotation.z = -0.1 + Math.sin(t * 1.9) * 0.16;
    g.rotation.y = Math.sin(t * 0.7) * 0.35;
    g.rotation.z = Math.sin(t * 1.9) * 0.025;
    g.position.x = Math.sin(t * 0.33) * 0.5;
  };
  return g;
}

// Cinta LED en el frente de la grada alta.
function ribbon(name) {
  const pos = [], uv = [], idx = [];
  const pts = WEDGES.flatMap((w) => Array.from({ length: w.run.center ? 10 : 2 }, (_, i) => at(w, i / (w.run.center ? 10 : 2), 19.1)));
  pts.push(pts[0]);
  let s = 0;
  pts.forEach((p, i) => {
    if (i) s += Math.hypot(p.x - pts[i - 1].x, p.z - pts[i - 1].z);
    pos.push(p.x, 12.5, p.z, p.x, 13.7, p.z);
    uv.push(s, 0, s, 1);
    if (i) idx.push(i * 2 - 2, i * 2, i * 2 - 1, i * 2 - 1, i * 2, i * 2 + 1);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  const c = document.createElement('canvas');
  c.width = 2048;
  c.height = 64;
  const x = c.getContext('2d');
  x.fillStyle = '#000';
  x.fillRect(0, 0, 2048, 64);
  x.fillStyle = '#fff';
  x.font = '800 46px "Archivo Variable", Archivo, sans-serif';
  x.textBaseline = 'middle';
  let px = 20;
  while (px < 1800) {
    x.fillText(name, px, 34);
    px += x.measureText(name).width + 90;
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  return new THREE.Mesh(g, material({ uTex: { value: t } }, PLAIN, /* glsl */ `
varying vec2 vUv;uniform float uT,uPower;uniform sampler2D uTex;
void main(){float m=texture2D(uTex,vec2(vUv.x/38.+uT*.012,vUv.y)).r;
  vec3 c=mix(vec3(1.,.14,.015)*(.5+.5*sin(vUv.x*.1-uT*1.4))*.8+vec3(.12,.03,.01),vec3(1.,.72,.5)*.95,m);
  gl_FragColor=vec4(c*(.4+.6*uPower),1.);}`, { side: THREE.DoubleSide }));
}

// Videomarcador recogido en el techo.
function scoreboard(name) {
  const g = new THREE.Group();
  const tex = nameTexture(name);
  const mat = material({ uTex: { value: tex } }, PLAIN, /* glsl */ `
varying vec2 vUv;uniform float uT,uPower;uniform sampler2D uTex;${NOISE}${BLUE}
void main(){vec2 u=(vUv-.5)*vec2(1.,.62)+.5;float m=texture2D(uTex,u).r;gl_FragColor=vec4(mix(filigree(vUv*3.)*.6,vec3(1.,.14,.015)*.9,m)*(.3+.6*uPower),1.);}`);
  for (let i = 0; i < 4; i++) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 4.6), mat);
    m.rotation.y = (i * Math.PI) / 2;
    m.position.set(Math.sin(m.rotation.y) * 4.3, 23, Math.cos(m.rotation.y) * 4.3 + 6);
    g.add(m);
  }
  const b = new THREE.Mesh(new THREE.BoxGeometry(8.55, 5, 8.55), new THREE.MeshBasicMaterial({ color: 0x070708 }));
  b.position.set(0, 23, 6);
  g.add(b);
  return g;
}

// Letreros en las torres de cañones, por la cara que ve el público.
function signs() {
  return OBSTACLES.filter((o) => o.kind === 'spot').flatMap((o, i) => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 160;
    const x = c.getContext('2d');
    x.fillStyle = '#121317';
    x.fillRect(0, 0, 256, 160);
    x.strokeStyle = '#8b8d95';
    x.lineWidth = 6;
    x.strokeRect(8, 8, 240, 144);
    x.fillStyle = '#d9d6cf';
    x.textAlign = 'center';
    x.font = '700 34px "Archivo Variable", Archivo, sans-serif';
    x.fillText('TORRE', 128, 58);
    x.font = '900 72px "Archivo Variable", Archivo, sans-serif';
    x.fillText(String(i + 1), 128, 130);
    const mat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), color: 0x777777 });
    const s = Math.sign(o.x);
    return [[s * (o.w / 2 + 0.06), 0, (s * Math.PI) / 2], [0, o.d / 2 + 0.06, 0]].map(([dx, dz, ry]) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.45), mat);
      m.position.set(o.x + dx, 17, o.z + dz);
      m.rotation.y = ry;
      return m;
    });
  });
}

export function buildShow(scene, bowl, { name, tour }) {
  const s = singer();
  const board = scoreboard(name);
  const over = lamps();
  scene.add(mainScreen(), ...sideScreens(name), ...frames(), ribbon(name.join(' ') + '  /  ' + tour), board, beams(), over, phones(bowl.phones), pyro(), ...jets(), haze(), ...signs(), s);
  bowl.inner.push(board);
  return { tick: (t) => s.tick(t) };
}
