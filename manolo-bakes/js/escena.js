/* Vitrina de Manolitos: una sola escena WebGL2, sin dependencias.
   - Cada Manolito es un volumen con su foto real como piel; el sabor siguiente viaja en la cara de atrás.
   - Todas las texturas se suben antes de empezar y en una única resolución: nunca hay cambio de calidad. */
(() => {
'use strict';
const S = MB.sabores, N = S.length, FORMA = MB.forma;

const VS_FONDO = `#version 300 es
in vec2 p; out vec2 v; uniform vec2 R; void main(){ v=vec2(p.x,1.-p.y)*R; gl_Position=vec4(p*2.-1.,0,1); }`;
const FS_FONDO = `#version 300 es
precision highp float; in vec2 v; out vec4 o;
uniform vec2 R; uniform float w, semilla;
uniform vec3 fA,tA,fB,tB; uniform vec4 rA,rB; uniform float dA,dB; uniform sampler2D nA,nB;
vec3 capa(vec3 f, vec3 t, sampler2D n, vec4 r, float dy){
  vec2 q=(v-vec2(r.x,r.y+dy))/r.zw;
  float in_=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);
  float a=textureGrad(n,q,dFdx(v)/r.zw,dFdy(v)/r.zw).r*in_;
  vec2 c=(v-R*vec2(.5,.52))/max(R.x,R.y);
  f*=1.07-.55*dot(c,c); // un foco suave, el color sigue siendo plano
  return mix(f,t,a);
}
float h(float n){ return fract(sin(n*91.7+semilla*3.1)*4375.85); }
float smin(float a,float b,float k){ float x=clamp(.5+.5*(b-a)/k,0.,1.); return mix(b,a,x)-k*x*(1.-x); }
void main(){
  vec3 A=capa(fA,tA,nA,rA,dA);
  if(w<=0.){ o=vec4(A,1); return; }
  vec3 B=capa(fB,tB,nB,rB,dB);
  // glaseado: una base que baja y dedos que se adelantan
  float n=floor(clamp(R.x/150.,4.,9.)), paso=R.x/n, grano=min(R.x,R.y);
  float base=mix(-.5*R.y,1.12*R.y,w), d=v.y-base;
  for(float i=-1.;i<=n;i++){
    float cx=(i+.5+.5*(h(i)-.5))*paso, r=paso*(.24+.14*h(i+7.));
    float y=base+R.y*(.1+.46*h(i+3.))*smoothstep(0.,.55,w);
    vec2 q=v-vec2(cx,min(v.y,y)); d=smin(d,length(q)-r,paso*.42);
  }
  float px=1.;
  float m=1.-smoothstep(-px,px,d);
  float sombra=(1.-smoothstep(0.,grano*.05,d))*.22*(1.-m);
  A*=1.-sombra;
  float borde=smoothstep(-grano*.035,0.,d), brillo=smoothstep(-grano*.03,-grano*.018,d)*(1.-smoothstep(-grano*.018,-grano*.008,d));
  B=B*(1.-.13*borde*borde)+brillo*.07;
  o=vec4(mix(A,B,m),1);
}`;

const VS_CUERPO = `#version 300 es
precision highp float; precision highp int;
in vec2 a; uniform sampler2D radios; uniform float iA,iB,forma,lado,estira; uniform vec2 L; uniform mat3 M,MA,MB;
uniform vec2 R,c; uniform float D; out vec2 uvA,uvB; out vec3 nn,nA,nB; out float borde;
const float T=6.28318530718;
float rad(float i,float t){ return texture(radios,vec2(fract(t/T)+.5/256.,(i+.5)/float(${N}))).r; }
vec2 perfil(float i,float x){ return texture(radios,vec2(clamp(x+.5,.002,.998),(i+.5)/float(${N}))).gb; }
// grosor real: en cada punto del largo, un círculo con el alto que tiene ahí la foto
vec4 volumen(float i,vec2 q,vec2 d,float ro,float co){ vec2 f=perfil(i,q.x), g=perfil(i,q.x+.012), e=perfil(i,q.x-.012); float y=q.y-f.y;
  float z=sqrt(max(f.x*f.x-y*y,0.)), pt=d.x*d.x*d.x*d.x, k=smoothstep(mix(.55,.84,pt),mix(.9,.99,pt),ro); vec3 n=normalize(vec3(-f.x*clamp((g.x-e.x)/.024,-1.2,1.2)*.8,y,z+.004));
  return vec4(normalize(mix(n,normalize(vec3(d.x*.4*ro,d.y*ro,co)),k)),mix(z,max(f.x,.06)*mix(co*1.15,sqrt(co),pt),k)); }
void main(){
  float t=a.x*T, al=a.y*T*.25, ro=sin(al), co=cos(al); vec2 d=vec2(cos(t),sin(t)), e=vec2(d.x,-d.y);
  float ra=rad(iA,t), rb=rad(iB,-t), ru=mix(ro,a.y,estira);
  vec2 qa=d*ra*ro, qb=e*rb*ro; vec4 va=volumen(iA,qa,d,ro,co), vb=volumen(iB,qb,e,ro,co); vb.y=-vb.y;
  float z=mix(va.w,vb.w,forma), l=mix(L.x,L.y,forma);
  vec3 p=vec3(d*mix(ra,rb,forma)*ro, lado*z), n=normalize(mix(va.xyz,vb.xyz,forma)); n.z*=lado;
  uvA=.5+d*ra*ru*vec2(1.,-1.5); uvB=.5+e*rb*ru*vec2(1.,-1.5); borde=a.y;
  nn=M*n; nA=MA*n; nB=MB*n;
  vec3 q=M*p*l; float k=D/(D-q.z);
  vec2 s=c+q.xy*vec2(1.,-1.)*k; gl_Position=vec4(s/R*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
}`;
const FS_CUERPO = `#version 300 es
precision highp float; in vec2 uvA,uvB; in vec3 nn,nA,nB; in float borde; out vec4 o; uniform sampler2D fA,mA,fB,mB; uniform float solido,lado,relieve;
const vec3 Lz=normalize(vec3(-.35,.75,.62)); const vec3 G=vec3(.3,.6,.1);
void main(){
  // cada cara lleva su sabor y se funde con el otro al llegar al canto: no hay costura
  vec3 a=texture(fA,uvA).rgb, b_=texture(fB,uvB).rgb; float ma=texture(mA,uvA).r, mb=texture(mB,uvB).r;
  float f=lado>0.?0.:1., k=solido*.5*smoothstep(.45,1.,borde); f=lado>0.?k:1.-k;
  vec3 c=mix(a,b_,f); float m=mix(lado>0.?ma:mb,1.,solido);
  vec2 e=vec2(2.5/1536.,2.5/1024.), g;
  if(lado>0.) g=vec2(dot(texture(fA,uvA+vec2(e.x,0.),1.).rgb-texture(fA,uvA-vec2(e.x,0.),1.).rgb,G),dot(texture(fA,uvA+vec2(0.,e.y),1.).rgb-texture(fA,uvA-vec2(0.,e.y),1.).rgb,G));
  else g=vec2(dot(texture(fB,uvB+vec2(e.x,0.),1.).rgb-texture(fB,uvB-vec2(e.x,0.),1.).rgb,G),dot(texture(fB,uvB+vec2(0.,e.y),1.).rgb-texture(fB,uvB-vec2(0.,e.y),1.).rgb,G));
  vec3 n=normalize(nn), ra=normalize(nA), rb=normalize(nB), rl=vec3(-g.x,g.y,0.)*relieve;
  float luz=dot(n,Lz)-mix(dot(ra,Lz),dot(rb,Lz),f);
  c*=1.+(luz>0.?.3:.6)*luz;                       // en reposo la foto queda intacta
  c*=mix(1.,smoothstep(-.35,.45,n.z),solido*.6);
  vec3 hv=normalize(Lz+vec3(0,0,1)); float s=pow(max(dot(normalize(n+rl),hv),0.),42.)-pow(max(dot(normalize((lado>0.?ra:rb)+rl),hv),0.),42.);
  c+=vec3(1.,.94,.84)*max(s,0.)*.24*(1.-smoothstep(.6,.95,borde));
  o=vec4(c*m,m);
}`;
const VS_SOMBRA = `#version 300 es
in vec2 p; uniform vec2 R,c; uniform float l,ang; out vec2 uv;
void main(){ vec2 q=(p-.5)*vec2(1.5,1.); uv=q*vec2(1.,1.5)+.5; q*=l; float k=cos(ang),s=sin(ang);
 vec2 x=c+vec2(q.x*k-q.y*s,q.x*s+q.y*k); gl_Position=vec4(x/R*vec2(2.,-2.)+vec2(-1.,1.),0,1);} `;
const FS_SOMBRA = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D mA,mB; uniform float w,fuerza; uniform vec3 color;
void main(){ float a=0.,t=0.; for(int i=0;i<16;i++){ float f=float(i)+.5, r=sqrt(f/16.)*.075, g=f*2.39996; vec2 d=vec2(cos(g),sin(g)*1.5)*r;
  float k=1.; vec2 q=uv+d; float z=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);
  a+=k*z*mix(textureLod(mA,q,5.).r,textureLod(mB,q,5.).r,w); t+=k; }
  a=a/t*fuerza; o=vec4(color*a,a); }`;

const VS_MIGA = `#version 300 es
precision highp float; in vec3 n; in vec4 i0,i1,i2; in vec3 i3; // i0 pos+tam · i1 giro+semilla · i2 color+forma · i3 niebla
uniform vec2 R; uniform float D; out vec3 nn; out vec3 col; out vec3 q0; out float niebla, tipo;
float ruido(vec3 p,float s){ return sin(dot(p,vec3(2.1,3.7,1.3))+s)*.5+sin(dot(p,vec3(-3.9,1.7,4.3))+s*2.3)*.3+sin(dot(p,vec3(6.1,-7.3,3.1))+s*1.7)*.2; }
vec3 deforma(vec3 p,float f,float s){
  if(f<.5){ p*=1.+.3*ruido(p*.8,s); vec3 b=p*vec3(1.,.66,.2); b.z+=.3*b.x*b.x-.25*b.y+.035*sin(p.x*7.+s); return b; }
  if(f<1.5){ p*=1.+.16*ruido(p*1.3,s); p.y+=.12*p.x*p.x; return p*vec3(1.,.62,.52); }
  if(f<2.5){ vec3 b=p/pow(pow(abs(p.x),7.)+pow(abs(p.y),7.)+pow(abs(p.z),7.),1./7.); b.xy+=.16*vec2(ruido(p,s),ruido(p,s+4.)); return b*vec3(.95,.55,.13); }
  if(f<3.5) return p*.55;
  if(f<4.5){ float u=p.x; vec3 b=vec3(u*1.5,p.y*.72*(1.-.45*u),p.z*.05); b.z+=.28*u*u-.5*abs(b.y)*abs(b.y); return b; }
  p*=1.+.3*ruido(p*1.2,s); return p*.36;
}
mat3 giro(vec3 a){ vec3 c=cos(a),s=sin(a); return mat3(c.y*c.z,c.y*s.z,-s.y, s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y, c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y); }
void main(){
  float f=i2.w,s=i1.w; vec3 t=normalize(cross(n,abs(n.y)<.9?vec3(0,1,0):vec3(1,0,0))),b=cross(n,t); const float e=.035;
  vec3 p=deforma(n,f,s),px=deforma(normalize(n+t*e),f,s),py=deforma(normalize(n+b*e),f,s);
  vec3 m=normalize(cross(px-p,py-p)); m*=sign(dot(m,n)+1e-5); mat3 G=giro(i1.xyz); nn=G*m; col=i2.rgb; q0=p; niebla=i3.x; tipo=f;
  vec3 w=G*p*i0.w+vec3(0,0,i0.z); float k=D/(D-w.z); vec2 x=i0.xy+w.xy*vec2(1.,-1.)*k;
  gl_Position=vec4(x/R*vec2(2.,-2.)+vec2(-1.,1.),-w.z/4000.,1.);
}`;
const FS_MIGA = `#version 300 es
precision highp float; in vec3 nn,col,q0; in float niebla,tipo; out vec4 o; uniform vec3 fondo;
const vec3 Lz=normalize(vec3(-.35,.75,.62));
void main(){ vec3 n=normalize(nn); if(!gl_FrontFacing) n=n;
  float grano=sin(q0.x*31.)*sin(q0.y*37.)*sin(q0.z*29.); float porosa=step(tipo,1.5);
  float d=max(dot(n,Lz),0.), env=.5+.5*n.y; vec3 c=col*(.42+.34*env+.62*d)*(1.+.05*grano*porosa);
  c+=col*col*.16*pow(1.-max(n.z,0.),2.);
  float pul=tipo>1.5&&tipo<3.5?1.:.25; c+=pul*.5*pow(max(dot(n,normalize(Lz+vec3(0,0,1))),0.),48.);
  o=vec4(mix(c,fondo,niebla),1.); }`;

/* ---------- utilidades ---------- */
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const sua = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const mez = (a, b, t) => a + (b - a) * t;
const azar = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const rot = (x, y, z) => { // Rz * Ry * Rx, columnas
  const a = Math.cos(x), b = Math.sin(x), c = Math.cos(y), d = Math.sin(y), e = Math.cos(z), f = Math.sin(z);
  return new Float32Array([e * c, f * c, -d, e * d * b - f * a, f * d * b + e * a, c * b, e * d * a + f * b, f * d * a - e * b, c * a]);
};
function esfera(n) { // icosfera
  const f = (1 + Math.sqrt(5)) / 2; let v = [[-1, f, 0], [1, f, 0], [-1, -f, 0], [1, -f, 0], [0, -1, f], [0, 1, f], [0, -1, -f], [0, 1, -f], [f, 0, -1], [f, 0, 1], [-f, 0, -1], [-f, 0, 1]].map(nor);
  let t = [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1];
  function nor(p) { const l = Math.hypot(...p); return p.map(x => x / l); }
  while (n--) { const c = {}, r = [], m = (a, b) => { const k = a < b ? a + '_' + b : b + '_' + a; return c[k] ??= v.push(nor(v[a].map((x, i) => x + v[b][i]))) - 1; };
    for (let i = 0; i < t.length; i += 3) { const [a, b, d] = [t[i], t[i + 1], t[i + 2]], x = m(a, b), y = m(b, d), z = m(d, a); r.push(a, x, z, b, y, x, d, z, y, x, y, z); } t = r; }
  return [new Float32Array(v.flat()), new Uint16Array(t)];
}

class Vitrina {
  constructor(lienzo, imagenes, movil) {
    this.lienzo = lienzo; this.img = imagenes; this.movil = movil; this.puntero = [0, 0]; this.pSuave = [0, 0];
    this.dpr = Math.min(window.devicePixelRatio || 1, 2); // fijo durante toda la sesión
    lienzo.addEventListener('webglcontextlost', e => { e.preventDefault(); this.listo = false; });
    lienzo.addEventListener('webglcontextrestored', () => { this.preparar(); this.S.forEach((_, i) => this.subir(i)); this.medir(true); this.calentar(); });
    this.S = S;
  }
  static disponible() { try { return !!document.createElement('canvas').getContext('webgl2'); } catch (e) { return false; } }

  preparar() {
    const g = this.g = this.lienzo.getContext('webgl2', { antialias: true, alpha: false, depth: true, powerPreference: 'high-performance' });
    if (!g) return false;
    const prog = (v, f) => { const p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]]) { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x);
        if (!g.getShaderParameter(x, g.COMPILE_STATUS) && !g.isContextLost()) throw Error(g.getShaderInfoLog(x)); g.attachShader(p, x); }
      g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS) && !g.isContextLost()) throw Error(g.getProgramInfoLog(p));
      const u = {}, n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = g.getActiveUniform(p, i); u[a.name] = g.getUniformLocation(p, a.name); } return { p, u }; };
    this.P = { fondo: prog(VS_FONDO, FS_FONDO), cuerpo: prog(VS_CUERPO, FS_CUERPO), sombra: prog(VS_SOMBRA, FS_SOMBRA), miga: prog(VS_MIGA, FS_MIGA) };
    const buf = (tipo, d) => { const b = g.createBuffer(); g.bindBuffer(tipo, b); g.bufferData(tipo, d, g.STATIC_DRAW); return b; };
    const malla = (pr, nombre, tam, datos, ind) => { const v = g.createVertexArray(); g.bindVertexArray(v); buf(g.ARRAY_BUFFER, datos); const l = g.getAttribLocation(pr.p, nombre); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, tam, g.FLOAT, false, 0, 0);
      if (ind) buf(g.ELEMENT_ARRAY_BUFFER, ind); return v; };
    const cuad = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
    this.vFondo = malla(this.P.fondo, 'p', 2, cuad); this.vSombra = malla(this.P.sombra, 'p', 2, cuad);
    const A = 128, B = 28, pt = [], ix = []; for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) pt.push(i / A, j / B);
    for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const k = j * (A + 1) + i; ix.push(k, k + A + 1, k + 1, k + 1, k + A + 1, k + A + 2); }
    this.vCuerpo = malla(this.P.cuerpo, 'a', 2, new Float32Array(pt), new Uint16Array(ix)); this.nCuerpo = ix.length;
    const [ev, ei] = esfera(3); this.vMiga = malla(this.P.miga, 'n', 3, ev, ei); this.nMiga = ei.length;
    this.MAX = 160; this.inst = new Float32Array(this.MAX * 15); this.bInst = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, this.bInst); g.bufferData(g.ARRAY_BUFFER, this.inst.byteLength, g.DYNAMIC_DRAW);
    ['i0', 'i1', 'i2', 'i3'].forEach((n, k) => { const l = g.getAttribLocation(this.P.miga.p, n); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, k < 3 ? 4 : 3, g.FLOAT, false, 60, k * 16); g.vertexAttribDivisor(l, 1); });
    // siluetas reales de cada Manolito
    const rd = new Float32Array(1024 * N); S.forEach((s, i) => { const f = FORMA[s.id]; for (let k = 0; k < 256; k++) rd.set([f.r[k] / 1e4, f.p[k] / 1e4, f.c[k] / 1e4, 1], (i * 256 + k) * 4); });
    this.tRad = this.textura(); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA16F, 256, N, 0, g.RGBA, g.FLOAT, rd); this.param(g.LINEAR, g.LINEAR, g.REPEAT);
    this.fotos = []; this.mascaras = []; this.nombres = []; this.cajas = [];
    g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
    return true;
  }
  textura() { const g = this.g, t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); return t; }
  param(min, mag, wrapS) { const g = this.g; g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, min); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, mag); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, wrapS || g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); }
  subir(i) {
    const g = this.g, [f, m] = this.img[i], an = g.getExtension('EXT_texture_filter_anisotropic');
    g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL, g.NONE);
    this.fotos[i] = this.textura(); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, g.RGBA, g.UNSIGNED_BYTE, f); g.generateMipmap(g.TEXTURE_2D); this.param(g.LINEAR_MIPMAP_LINEAR, g.LINEAR);
    if (an) g.texParameterf(g.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    this.mascaras[i] = this.textura(); g.pixelStorei(g.UNPACK_ALIGNMENT, 1); g.texImage2D(g.TEXTURE_2D, 0, g.R8, g.RED, g.UNSIGNED_BYTE, m); g.generateMipmap(g.TEXTURE_2D); this.param(g.LINEAR_MIPMAP_LINEAR, g.LINEAR);
  }

  /* Tamaños. Solo se recalcula si cambia el ancho (o mucho el alto): la barra del móvil no provoca saltos. */
  medir(forzar) {
    const w = this.lienzo.clientWidth, h = this.lienzo.clientHeight; if (!forzar && w === this.W && h === this.H) return;
    this.W = w; this.H = h; this.lienzo.width = Math.round(w * this.dpr); this.lienzo.height = Math.round(h * this.dpr);
    const V = this.V = document.querySelector('.capa').clientHeight; // alto visible con la barra del navegador
    this.alto = w / V < .82; this.D = 2.4 * Math.max(w, h);
    this.L = this.alto ? Math.min(w * 1.13, V * .76) : Math.min(w * .56, V * 1.02);
    this.C = this.alto ? [w * .5, V * .5] : [w * .5, V * .535];
    this.bajo = !this.alto && V < 480; // móvil tumbado: texto a la izquierda, pieza a la derecha
    if (this.bajo) { this.L = Math.min(w * .52, V * 1.02); this.C = [w * .66, V * .55]; }
    this.Li = this.alto ? Math.min(w * 1.1, V * .7) : Math.min(w * .47, V * .98);
    this.Ci = this.alto ? [w * .5, V * .625] : [w * .745, V * .53];
    for (let i = 0; i <= N + 1; i++) this.rotular(i);
  }
  rotular(i) { // 0 = portada · 1..N = sabores · N+1 = final
    const g = this.g, w = this.W, V = this.V, a = this.alto, lz = this.cx || (this.cx = document.createElement('canvas').getContext('2d', { willReadFrequently: false })), c = lz.canvas;
    let l, caja, izq = false, lh = .84, max;
    if (i === 0) { l = a ? ['Hay gente', 'rara y luego', 'gente que', 'dice cruasán.'] : ['Hay gente', 'rara y luego', 'gente que', 'dice cruasán.']; izq = true; lh = .9;
      caja = a ? [Math.max(18, w * .04), 82, w - Math.max(36, w * .08), V * .36] : [w * .04, V * .17, w * .47, V * .56]; max = a ? 80 : 150; }
    else if (i === N + 1) { l = a ? ['¿Cuál es', 'el tuyo?'] : ['¿Cuál es el tuyo?']; caja = a ? [16, 74, w - 32, V * .15] : this.bajo ? [w * .05, V * .17, w * .9, V * .13] : [w * .05, V * .12, w * .9, V * .16]; max = 130; }
    else if (this.bajo) { l = [S[i - 1].lineas.join(' ')]; caja = [w * .33, V * .13, w * .65, V * .42]; max = 900; }
    else { l = S[i - 1].lineas; caja = a ? [12, V * (l.length > 1 ? .11 : .19), w - 24, V * (l.length > 1 ? .25 : .17)] : [w * .025, V * .1, w * .95, V * (l.length > 1 ? .58 : .5)]; max = 900; }
    l = l.map(x => x.toLocaleUpperCase('es'));
    lz.font = '900 100px Jost'; lz.letterSpacing = '-2px';
    const an = Math.max(...l.map(x => lz.measureText(x).width)), fs = Math.min(caja[2] * .985 / an * 100, caja[3] / (l.length * lh), max);
    const M = g.getParameter(g.MAX_TEXTURE_SIZE), k = Math.min(this.dpr, M / caja[2]); c.width = Math.ceil(caja[2] * k); c.height = Math.ceil((l.length * lh + .42) * fs * k);
    lz.setTransform(k, 0, 0, k, 0, 0); lz.fillStyle = '#000'; lz.fillRect(0, 0, 1e4, 1e4); lz.fillStyle = '#fff'; lz.font = `900 ${fs}px Jost`; lz.letterSpacing = -fs * .02 + 'px'; lz.textAlign = izq ? 'left' : 'center'; lz.textBaseline = 'alphabetic';
    l.forEach((x, j) => lz.fillText(x, izq ? 0 : caja[2] / 2, fs * (1.06 + j * lh)));
    if (this.nombres[i]) g.deleteTexture(this.nombres[i]);
    this.nombres[i] = this.textura(); g.pixelStorei(g.UNPACK_ALIGNMENT, 1); g.texImage2D(g.TEXTURE_2D, 0, g.R8, g.RED, g.UNSIGNED_BYTE, c); g.generateMipmap(g.TEXTURE_2D); this.param(g.LINEAR_MIPMAP_LINEAR, g.LINEAR);
    const hc = c.height / k; this.cajas[i] = [caja[0], caja[1] + (izq ? 0 : (caja[3] - l.length * lh * fs) / 2 - fs * .1) - fs * .14, caja[2], hc];
  }
  calentar() { // dibuja todo una vez bajo la cortinilla: compila y sube antes de que nadie mire
    this.listo = true; for (let i = 0; i <= N; i++) this.pintar({ a: i, b: i + 1, p: .5 }, 0); this.pintar({ a: 0, b: 1, p: 0 }, 0); this.g.finish();
  }

  color(i) { return i === 0 ? ['#003F2F', '#F3EFE9'] : i > N ? ['#F3EFE9', '#003F2F'] : [S[i - 1].fondo, S[i - 1].tinta]; }
  tex(u, k, t) { const g = this.g; g.activeTexture(g.TEXTURE0 + k); g.bindTexture(g.TEXTURE_2D, t); g.uniform1i(u, k); }

  cuerpo(ia, ib, giro, x, y, la, lb, yaw, cab, z) {
    const g = this.g, { p, u } = this.P.cuerpo, t = giro / Math.PI, w = sua(.12, .88, t);
    g.useProgram(p); g.bindVertexArray(this.vCuerpo); g.enable(g.CULL_FACE);
    g.uniform1f(u.iA, ia); g.uniform1f(u.iB, ib); g.uniform1f(u.forma, w); g.uniform2f(u.L, la, lb);
    g.uniform2f(u.R, this.W, this.H); g.uniform2f(u.c, x, y); g.uniform1f(u.D, this.D); g.uniform1f(u.relieve, 2.2);
    g.uniform1f(u.solido, sua(0, .06, t) * (1 - sua(.94, 1, t))); g.uniform1f(u.estira, .85 * sua(0, .3, t) * (1 - sua(.7, 1, t))); const M = rot(-giro + cab, yaw, z); g.uniformMatrix3fv(u.M, false, M);
    g.uniformMatrix3fv(u.MA, false, rot(0, 0, z)); g.uniformMatrix3fv(u.MB, false, rot(-Math.PI, 0, z)); this.tex(u.radios, 4, this.tRad); this.tex(u.fA, 0, this.fotos[ia]); this.tex(u.mA, 1, this.mascaras[ia]); this.tex(u.fB, 2, this.fotos[ib]); this.tex(u.mB, 3, this.mascaras[ib]);
    for (const lado of [1, -1]) { if (lado > 0 ? t > .8 : t < .2) continue;
      g.uniform1f(u.lado, lado);  g.frontFace(lado > 0 ? g.CCW : g.CW);
      g.drawElements(g.TRIANGLES, this.nCuerpo, g.UNSIGNED_SHORT, 0); }
    g.disable(g.CULL_FACE);
  }
  sombra(ia, ib, w, x, y, l, ang, f, color) {
    const g = this.g, { p, u } = this.P.sombra; g.useProgram(p); g.bindVertexArray(this.vSombra); g.uniform2f(u.R, this.W, this.H); g.uniform2f(u.c, x, y); g.uniform1f(u.l, l); g.uniform1f(u.ang, ang); g.uniform1f(u.w, w); g.uniform1f(u.fuerza, f); g.uniform3fv(u.color, color);
    this.tex(u.mA, 0, this.mascaras[ia]); this.tex(u.mB, 1, this.mascaras[ib]); g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
  }
  migas(lista, delante, fondo) {
    const g = this.g, I = this.inst; let n = 0;
    for (const { i, q, sale } of lista) { if (i < 1 || i > N || q <= .001) continue;
      const pal = S[i - 1].p, tot = pal.reduce((a, x) => a + x[2], 0), num = this.alto ? 34 : 52, W2 = this.W * .4;
      for (let k = 0; k < num && n < this.MAX; k++) {
        const s = i * 57 + k * 7.3, z = azar(s + 1), del = z > .7; if (del !== delante) continue;
        let r = azar(s + 2) * tot, c = pal[0]; for (const x of pal) { if ((r -= x[2]) < 0) { c = x; break; } }
        const an = (k + azar(s + 3) * .9) / num * 6.283, rr = .62 + .55 * azar(s + 4), L = this.L;
        const ret = azar(s + 5) * .35, e = sua(ret, 1, q); if (e <= 0) continue;
        const rx = this.alto ? .5 : .78, ry = this.alto ? .62 : .5, t = this.t;
        const lejos = sale ? 1 + .5 * (1 - e) : e * (1 + .25 * Math.sin(e * Math.PI));
        const x = this.C[0] + Math.cos(an) * rr * rx * L * lejos + Math.sin(t * .5 + s) * 5, y = this.C[1] + Math.sin(an) * rr * ry * L * lejos + (sale ? (1 - e) * (1 - e) * this.V * .5 : 0) + Math.cos(t * .6 + s * 2) * 7;
        const xh = this.C[0] + Math.cos(an) * rr * rx * L, yh = (this.C[1] + Math.sin(an) * rr * ry * L) / this.V; // ni una miga debajo del texto
        const libre = this.alto ? 1 - sua(.64, .7, yh) : (1 - sua(.84, .9, yh)) * (xh < W2 ? 1 - sua(.6, .66, yh) : 1); if (libre <= .02) continue;
        const tam = libre * L * (del ? .02 + .022 * azar(s + 6) : .011 + .014 * azar(s + 6)) * (c[1] === 4 ? 1.7 : c[1] === 5 ? .8 : 1) * Math.min(1, e * 1.6), g3 = 3 * (1 - e) + t * .22 * (azar(s + 8) - .5);
        const h = hex(c[0]), o = n++ * 15; I[o] = x; I[o + 1] = y; I[o + 2] = (z - .5) * L * .5; I[o + 3] = tam; I[o + 4] = azar(s + 9) * 6 + g3; I[o + 5] = azar(s + 10) * 6 + g3 * .7; I[o + 6] = azar(s + 11) * 6; I[o + 7] = s;
        I[o + 8] = h[0]; I[o + 9] = h[1]; I[o + 10] = h[2]; I[o + 11] = c[1]; I[o + 12] = del ? 0 : .22 * (1 - z); } }
    if (!n) return; const { p, u } = this.P.miga; g.useProgram(p); g.bindVertexArray(this.vMiga); g.bindBuffer(g.ARRAY_BUFFER, this.bInst); g.bufferSubData(g.ARRAY_BUFFER, 0, I, 0, n * 15);
    g.uniform2f(u.R, this.W, this.H); g.uniform1f(u.D, this.D); g.uniform3fv(u.fondo, fondo);
    g.enable(g.DEPTH_TEST); g.clear(g.DEPTH_BUFFER_BIT); g.drawElementsInstanced(g.TRIANGLES, this.nMiga, g.UNSIGNED_SHORT, 0, n); g.disable(g.DEPTH_TEST);
  }

  pintar({ a, b, p, quieto }, t) {
    if (!this.listo) return; const g = this.g, W = this.W, H = this.H, V = this.V; this.t = quieto ? 0 : t;
    g.viewport(0, 0, this.lienzo.width, this.lienzo.height);
    const [fa, ta] = this.color(a).map(hex), [fb, tb] = this.color(b).map(hex), w = sua(0, 1, p);
    { const { p: pr, u } = this.P.fondo; g.disable(g.BLEND); g.useProgram(pr); g.bindVertexArray(this.vFondo); g.uniform2f(u.R, W, H); g.uniform1f(u.w, w); g.uniform1f(u.semilla, Math.min(a, b));
      g.uniform3fv(u.fA, fa); g.uniform3fv(u.tA, ta); g.uniform3fv(u.fB, fb); g.uniform3fv(u.tB, tb); g.uniform4fv(u.rA, this.cajas[a]); g.uniform4fv(u.rB, this.cajas[b]); g.uniform1f(u.dA, w * V * .06); g.uniform1f(u.dB, (w - 1) * V * .12);
      this.tex(u.nA, 0, this.nombres[a]); this.tex(u.nB, 1, this.nombres[b]); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); g.enable(g.BLEND); }
    const mix3 = (x, y, k) => x.map((v, i) => mez(v, y[i], k)), fondo = mix3(fa, fb, w), osc = fondo.map(x => x * .28);
    const fin = b === N + 1 ? w : a === N + 1 ? 1 - w : 0, sab = i => Math.min(N, Math.max(1, i)) - 1;
    const lista = [{ i: a, q: 1 - sua(.08, .7, p), sale: true }, { i: b, q: sua(.34, 1, p) }];
    this.migas(lista, false, fondo);
    const tilt = -.33, res = quieto ? 0 : 1, flota = Math.sin(t * .9) * V * .006 * res;
    const px = this.pSuave[0] * res, py = this.pSuave[1] * res;
    const pose = i => i === 0 ? [...this.Ci, this.Li] : [...this.C, this.L * this.talla(i - 1)];
    if (fin > 0) { const o = a === N + 1 ? b : a; this.final(fin, sab(o), pose(o), osc, tilt, t * res, flota, px * .3 + Math.sin(t * .6) * .035 * res, py * .28 + Math.sin(t * .75) * .03 * res); }
    else {
      const A = pose(a), B = pose(b), arco = Math.sin(Math.PI * w);
      const x = mez(A[0], B[0], w), y = mez(A[1], B[1], w) - arco * V * .035 + flota, e = 1 - .1 * arco;
      this.sombra(sab(a), sab(b), w, x + V * .02, y + V * (.055 + .03 * arco), mez(A[2], B[2], w) * e * 1.02, -tilt, .5 * (1 - .35 * arco), osc);
      this.cuerpo(sab(a), sab(b), Math.PI * w, x, y, A[2] * e, B[2] * e, px * .3 + .22 * Math.sin(2 * Math.PI * w) + Math.sin(t * .6) * .035 * res, py * .28 + Math.sin(t * .75) * .03 * res, tilt + .12 * Math.sin(Math.PI * w));
    }
    this.migas(lista, true, fondo);
  }
  talla(i) { return S[Math.min(i, N - 1)].familia === 'salados' ? (this.alto ? .86 : .84) : 1; }
  final(f, heroe, P0, osc, tilt, t, flota, giroY, giroX) { // todos juntos: cada uno rueda hasta su sitio; el protagonista sale de donde estaba (P0)
    const R = this.huecos; if (!R) return; const orden = [...S.keys()].filter(i => i !== heroe).concat(heroe);
    for (const paso of [0, 1]) for (const i of orden) { const h = R[i], es = i === heroe, r = azar(i + 3) * .28, e = es ? f : sua(.18 + r, .72 + r, f); if (e <= 0) continue;
      const an = azar(i + 9) * 6.283, x0 = es ? P0[0] : h.x + Math.cos(an) * this.W * .35, y0 = es ? P0[1] + flota : this.V * 1.25 + azar(i) * this.V * .3, l = es ? mez(P0[2], h.l, e) : h.l * mez(1.5, 1, e);
      const x = mez(x0, h.x, e), y = mez(y0, h.y, e) + Math.sin(t * .9 + i) * 2 * e;
      const k = es ? e : 1, V = this.V;
      if (!paso) this.sombra(i, i, 0, x + mez(V * .02, l * .02, k), y + mez(V * .055, l * .09, k), l * mez(1.02, 1, k), -tilt, mez(.5, .34, k), osc);
      else { const v = es ? 1 - e : (1 - e) * 1.0; this.cuerpo(i, i, Math.PI * (es ? 0 : v), x, y, l, l, mez(giroY, Math.sin(t * .6 + i) * .05, k), mez(giroX, 0, k), tilt); } }
  }
}
window.Vitrina = Vitrina;
})();
