import * as THREE from 'three';

// Uniforms compartidos por todos los materiales de la escena.
export const U = {
  uT: { value: 0 },
  uGlow: { value: new THREE.Color(1, 0.36, 0.1) },
  uPower: { value: 1 },
  uFocus: { value: -1 },
  uHouse: { value: 0 },
  uEye: { value: new THREE.Vector3(0, 999, 0) },
  uEyeR: { value: 0 },
  uSun: { value: 0 },
  uPyro: { value: 0 },
  uRes: { value: new THREE.Vector2(1, 1) },
  uRoof: { value: 0 },
};

export const NOISE = /* glsl */ `
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*noise(p);p=p*2.03+vec2(17.1,9.2);a*=.5;}return s;}
`;

// Luz del concierto en un punto: pantalla central, pantallas laterales y barridos de color.
export const SHOW_LIGHT = /* glsl */ `
uniform float uT,uPower,uFocus,uHouse;uniform vec3 uGlow;
vec3 areaLight(vec3 p,vec3 n,vec3 c,vec3 col,float k,float soft){
  vec3 L=c-p;float d2=dot(L,L);vec3 l=L*inversesqrt(d2);
  return col*max(0.,-l.z*.85+.15)*clamp(dot(n,l)*.78+.22,0.,1.)*k/(d2+soft);}
vec3 showLight(vec3 p,vec3 n){
  float fl=.88+.12*sin(uT*2.3)*sin(uT*1.1+1.);
  vec3 c=areaLight(p,n,vec3(0.,8.,-31.),uGlow,430.*fl,130.);
  c+=areaLight(p,n,vec3(-17.,9.,-28.),vec3(.12,.42,1.),120.,90.);
  c+=areaLight(p,n,vec3(17.,9.,-28.),vec3(.12,.42,1.),120.,90.);
  float up=clamp(n.y*.6+.4,0.,1.);
  float s1=pow(.5+.5*sin(p.x*.13+p.z*.09+uT*.9),7.),s2=pow(.5+.5*sin(p.x*.11-p.z*.12-uT*.7+2.),7.);
  c+=up*(vec3(1.,.3,.08)*s1*.34+vec3(.12,.36,1.)*s2*.4);
  return c*uPower+vec3(.030,.036,.058)*(.55+.45*n.y);}
`;

// Material general. Un color de vértice por encima de 1 emite luz propia.
export function lit({ rim = 0, gloss = 0, hide = false, near = false, jump = false, emit = false, side } = {}) {
  return new THREE.ShaderMaterial({
    side: side ?? THREE.FrontSide,
    vertexColors: true,
    uniforms: { ...U, uRim: { value: rim }, uGloss: { value: gloss } },
    vertexShader: /* glsl */ `
attribute float aSec;varying float vSec;varying vec3 vP,vN,vC;uniform float uFocus,uT,uHouse;uniform vec3 uEye;uniform float uEyeR;
void main(){
  vec4 p=vec4(position,1.);vec3 n=normal;vC=color.rgb;
  #ifdef USE_INSTANCING
    p=instanceMatrix*p;n=mat3(instanceMatrix)*n;vec3 o=instanceMatrix[3].xyz;
    ${jump ? 'float ph=fract(sin(dot(o.xz,vec2(12.98,78.23)))*43758.5);p.y+=abs(sin(uT*4.2+ph*2.4))*.13*ph;' : ''}
    ${hide ? 'if(abs(aSec-uFocus)<.5&&uHouse>.02)p.xyz=vec3(0.,-500.,0.);' : ''}
    ${near ? 'if(distance(o+vec3(0.,.8,0.),uEye)<uEyeR)p.xyz=vec3(0.,-500.,0.);' : ''}
  #endif
  #ifdef USE_INSTANCING_COLOR
    vC*=instanceColor;
  #endif
  vSec=aSec;vP=(modelMatrix*p).xyz;vN=mat3(modelMatrix)*n;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
    fragmentShader: /* glsl */ `
varying vec3 vP,vN,vC;varying float vSec;uniform float uRim,uGloss;${SHOW_LIGHT}
void main(){
  vec3 n=normalize(vN);vec3 v=normalize(cameraPosition-vP);if(!gl_FrontFacing)n=-n;
  vec3 base=min(vC,1.),emi=max(vC-1.,0.);${emit ? 'if(max(vC.r,max(vC.g,vC.b))>1.001)base*=.04;' : ''}vec3 L=showLight(vP,n);
  vec3 c=base*L*2.6;
  if(uRim>0.){float r=pow(1.-max(dot(n,v),0.),2.6);c+=uRim*r*showLight(vP,vec3(0.,.35,-.94))*.3*smoothstep(-.25,.75,n.y-n.z*.2);}
  if(uGloss>0.){vec3 r=reflect(-v,n);float t=(-31.-vP.z)/min(r.z,-.001);vec3 h=vP+r*t;
    float m=smoothstep(12.,8.,abs(h.x))*smoothstep(1.,4.,h.y)*smoothstep(16.,11.,h.y)*step(r.z,0.);c+=uGloss*m*uGlow*uPower;}
  if(abs(vSec-uFocus)<.5)c+=base*uHouse*(vec3(1.05,1.,.95)*(.35+.65*max(dot(n,normalize(vec3(-vP.x*.02,1.,-.35))),0.)))*.62;
  gl_FragColor=vec4(c+emi,1.);}`,
  });
}

// Acumulador de geometría plana con color por vértice.
export class Mesher {
  constructor() {
    this.p = [];
    this.n = [];
    this.c = [];
    this.s = [];
  }
  tri(a, b, c, col, sec = -9) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    const l = Math.hypot(x, y, z) || 1;
    x /= l; y /= l; z /= l;
    this.p.push(...a, ...b, ...c);
    for (let i = 0; i < 3; i++) {
      this.n.push(x, y, z);
      this.c.push(...col);
      this.s.push(sec);
    }
  }
  quad(a, b, c, d, col, sec) {
    this.tri(a, b, c, col, sec);
    this.tri(a, c, d, col, sec);
  }
  box(x, y, z, w, h, d, col, sec, yaw = 0) {
    const s = Math.sin(yaw), k = Math.cos(yaw);
    const q = (i, j, l) => {
      const a = (i * w) / 2, b = (l * d) / 2;
      return [x + a * k + b * s, y + (j * h) / 2, z - a * s + b * k];
    };
    const f = (a, b, c, e) => this.quad(q(...a), q(...b), q(...c), q(...e), col, sec);
    f([-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]);
    f([1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]);
    f([1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, 1]);
    f([-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]);
    f([-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]);
    f([-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]);
  }
  // Barra entre dos puntos, con sección cuadrada.
  bar(a, b, r, col, sec) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
    const t = B.clone().sub(A).normalize();
    const u = new THREE.Vector3(Math.abs(t.y) > 0.9 ? 1 : 0, Math.abs(t.y) > 0.9 ? 0 : 1, 0).cross(t).normalize();
    const v = t.clone().cross(u);
    const ring = (P) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) =>
      P.clone().addScaledVector(u, i * r).addScaledVector(v, j * r).toArray());
    const p = ring(A), q = ring(B);
    for (let i = 0; i < 4; i++) this.quad(p[i], p[(i + 1) % 4], q[(i + 1) % 4], q[i], col, sec);
  }
  // Celosía cuadrada entre dos puntos.
  truss(a, b, w, r, col, step = w) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
    const len = A.distanceTo(B), t = B.clone().sub(A).normalize();
    const up = Math.abs(t.y) > 0.9;
    const u = new THREE.Vector3(up ? 1 : 0, up ? 0 : 1, 0).cross(t).normalize();
    const v = t.clone().cross(u);
    const pt = (k, i, j) => A.clone().addScaledVector(t, k).addScaledVector(u, (i * w) / 2).addScaledVector(v, (j * w) / 2).toArray();
    const C = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
    for (const [i, j] of C) this.bar(pt(0, i, j), pt(len, i, j), r, col);
    const n = Math.max(1, Math.round(len / step));
    for (let k = 0; k < n; k++) for (let q = 0; q < 4; q++) {
      const e = C[q], f = C[(q + 1) % 4], z = (k + q) % 2;
      this.bar(pt((k / n) * len, ...(z ? e : f)), pt(((k + 1) / n) * len, ...(z ? f : e)), r * 0.6, col);
    }
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('aSec', new THREE.Float32BufferAttribute(this.s, 1));
    return g;
  }
}

// Une geometrías de three con un color por pieza.
export function merge(parts) {
  const m = { p: [], n: [], c: [] };
  for (const [geo, col, matrix] of parts) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    if (matrix) g.applyMatrix4(matrix);
    m.p.push(...g.attributes.position.array);
    m.n.push(...g.attributes.normal.array);
    for (let i = 0; i < g.attributes.position.count; i++) m.c.push(...col);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(m.p, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(m.n, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(m.c, 3));
  return g;
}

export function instances(geometry, material, items, place) {
  const geo = geometry.clone();
  const sec = new Float32Array(items.length);
  const mesh = new THREE.InstancedMesh(geo, material, items.length);
  const o = new THREE.Object3D();
  const col = new THREE.Color();
  items.forEach((item, i) => {
    o.position.set(0, 0, 0);
    o.rotation.set(0, 0, 0);
    o.scale.setScalar(1);
    col.setRGB(1, 1, 1);
    place(item, o, col, i);
    o.updateMatrix();
    mesh.setMatrixAt(i, o.matrix);
    mesh.setColorAt(i, col);
    sec[i] = item.sec ?? -9;
  });
  geo.setAttribute('aSec', new THREE.InstancedBufferAttribute(sec, 1));
  mesh.frustumCulled = false;
  return mesh;
}
