{
'use strict';
/* Buble Tea
   Todo lo que se ve es función de unos pocos números:
     P  sabor (0…3, con decimales: arrastrar es cambiar P)
     f  vuelo a la bolsa (0…1)
     o  panel abierto (0…1)
   escena(estado) devuelve la lista de piezas; se llama dos veces por fotograma,
   con el estado de ahora y el de un instante antes, y la diferencia es el desenfoque. */

const $ = s => document.querySelector(s);
const pinza = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mezcla = (a, b, t) => a + (b - a) * t;
const suave = (a, b, x) => { const t = pinza((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const mezclaC = (a, b, t) => a.map((x, i) => mezcla(x, b[i], t));
const css = c => `rgb(${c.map(x => Math.round(x * 255)).join(' ')})`;
const euros = n => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(n / 100);
const quieto = matchMedia('(prefers-reduced-motion:reduce)');

/* ---------- Carta ---------- */
const SABORES = [
  { id: 'matcha', nombre: 'Matcha', rotulo: 'MATCHA', precio: 460, texto: 'Matcha batido, leche fría y perlas de tapioca.',
    fondo: '#C6DB72', luz: '#E2EF9F', fuerte: '#4B7711', tinta: '#26370B',
    leche: ['#86A83A', '#D5E59B', '#FEFFF0'], te: ['#7FA53A', '#B2CC72', '#EAF2CF'], etiqueta: '#2F4A0C' },
  { id: 'fresa', nombre: 'Fresa', rotulo: 'FRESA', precio: 490, texto: 'Fresa triturada, leche fría y perlas de tapioca.',
    fondo: '#FFA3B3', luz: '#FFC9D0', fuerte: '#CF1B40', tinta: '#4D0617',
    leche: ['#EC6480', '#FFC4CE', '#FFF8F5'], te: ['#EC5A78', '#F990A5', '#FFE3E4'], etiqueta: '#A60F30' },
  { id: 'cacao', nombre: 'Cacao', rotulo: 'CACAO', precio: 450, texto: 'Cacao puro, leche fría y perlas de tapioca.',
    fondo: '#E3AB6C', luz: '#F2C893', fuerte: '#5E2A15', tinta: '#371508',
    leche: ['#53260F', '#96562F', '#EBC29B'], te: ['#54281A', '#875033', '#D9AE88'], etiqueta: '#FFF0DC' },
  { id: 'arandano', nombre: 'Arándano', rotulo: 'ARÁNDANO', precio: 520, texto: 'Arándanos triturados, leche fría y perlas de tapioca.',
    fondo: '#B1AEF8', luz: '#CFCDFF', fuerte: '#3A35A6', tinta: '#1B174F',
    leche: ['#7169D6', '#C5BFF9', '#FCFAFF'], te: ['#6A5CC4', '#9C90E4', '#E6E0FB'], etiqueta: '#29237F' },
];
for (const s of SABORES) for (const k of ['fondo', 'luz', 'fuerte', 'tinta', 'etiqueta']) s[k] = rgb(s[k]);
for (const s of SABORES) for (const k of ['leche', 'te']) s[k] = s[k].map(rgb);
const TAMANOS = [
  { id: 'S', nombre: 'Pequeño', nota: '350 ml', suma: -60, escala: .88 },
  { id: 'M', nombre: 'Mediano', nota: '500 ml', suma: 0, escala: 1 },
  { id: 'L', nombre: 'Grande', nota: '700 ml', suma: 80, escala: 1.09 },
];
const LECHES = [
  { id: 'entera', nombre: 'Entera', suma: 0, tinte: [1, 1, 1] },
  { id: 'sin', nombre: 'Sin lactosa', suma: 0, tinte: [1, 1, 1] },
  { id: 'avena', nombre: 'Avena', suma: 40, tinte: [1, .95, .85] },
  { id: 'coco', nombre: 'Coco', suma: 50, tinte: [1.05, 1.06, 1.08] },
];
const EXTRAS = [
  { id: 'perlas', nombre: 'Doble de perlas', suma: 60 },
  { id: 'crema', nombre: 'Crema de sabor', suma: 80 },
  { id: 'hielo', nombre: 'Sin hielo', suma: 0 },
];
const pedido = { tamano: 'M', leche: 'entera', extras: new Set() };
const suplemento = p => TAMANOS.find(t => t.id === p.tamano).suma + LECHES.find(l => l.id === p.leche).suma + EXTRAS.reduce((s, e) => s + (p.extras.has(e.id) ? e.suma : 0), 0);

/* ---------- Estado ---------- */
const E = { P: 0, vP: 0, f: 0, o: 0, escala: 1, crema: 0, perlas: 0, hielo: 1, tinte: [1, 1, 1], entrada: 0, t: 0, giro: 0 };
let destino = 0, arrastre = null, vuelo = 0, abierto = false, bolsa = [], hora = null;
try { const g = JSON.parse(localStorage.getItem('buble-tea:bolsa')); if (g && Date.now() - g.cuando < 36e5) { bolsa = g.bolsa; hora = g.hora; } } catch {}

/* ---------- WebGL ---------- */
const RUIDO = `
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ruido(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`;
const VS = `#version 300 es
in vec2 a;uniform vec4 uCaja;uniform vec2 uRes;out vec2 vP;
void main(){vP=mix(uCaja.xy,uCaja.zw,a);vec2 q=vP/uRes*2.-1.;gl_Position=vec4(q.x,-q.y,0,1);}`;

/* 3 · El color nuevo no se funde: llega con una ola. */
const FS_FONDO = `#version 300 es
precision highp float;in vec2 vP;out vec4 c;
uniform vec2 uCentro,uRes;uniform vec3 uA,uAl,uB,uBl,uEsp;uniform float uRadio,uAmp,uT;${RUIDO}
void main(){
  vec2 d=vP-uCentro;float a=atan(d.y,d.x);vec2 dir=vec2(cos(a),sin(a));
  float ola=.42*sin(3.*a+2.3*uT)+.24*sin(6.*a-3.1*uT);
  float borde=uRadio+uAmp*(ola+.9*(ruido(dir*2.4+uT*.45)-.5));
  float dentro=borde-length(d);
  float banda=uAmp*(.13+.20*ruido(dir*3.6-uT*.6+7.));
  float luz=1.-smoothstep(.0,.62,length((vP-uRes*vec2(.5,.42))/max(uRes.x,uRes.y)));
  vec3 fa=mix(uA,uAl,luz*.8),fb=mix(uB,uBl,luz*.8);
  vec3 r=mix(fa,uEsp,smoothstep(-1.,1.,dentro));
  r=mix(r,fb,smoothstep(-1.,1.,dentro-banda));
  c=vec4(r+(h2(gl_FragCoord.xy)-.5)/200.,1);
}`;

const FS = `#version 300 es
precision highp float;in vec2 vP;out vec4 sal;
uniform vec2 uC,uD,uS;uniform float uA,uDA,uN,uTipo,uLod,uOpa,uUPP,uGiro,uDGiro,uVer,uCrema,uPerlas,uHielo;
uniform vec3 uT0,uT1,uT2,uL0,uL1,uL2,uTinta,uPaja,uTinte,uReb;
uniform sampler2D uImg,uBri,uEnv;${RUIDO}
const float SE=.15643,CE=.98769,TAU=6.28319;
vec3 tres(float l,vec3 a,vec3 b,vec3 c){return mix(mix(a,b,smoothstep(.06,.46,l)),c,smoothstep(.42,.86,l));}
float radio(float z){return .64+.112*clamp(z,0.,2.5);}

/* 6 · Leche blanca: el brillo de cada píxel elige entre tres tonos. */
vec4 leche(vec2 u){
  vec4 t=textureLod(uImg,u,uLod);if(t.a<.004)return vec4(0);
  float l=t.r/t.a;vec3 c=tres((l-.40)/.52,uT0,uT1,uT2);c+=smoothstep(.90,1.,l)*.25;
  vec2 q=(u-vec2(.5,.80))*vec2(1.,.8);float v=length(q)+.05*(ruido(u*14.)-.5);
  return vec4(c,1)*t.a*(1.-smoothstep(uVer*.80-.07,uVer*.80,v));
}

/* 1 · El vaso gira con una sola imagen. */
vec4 vaso(vec2 u,float giro){
  vec4 t=textureLod(uImg,u,uLod);if(t.a<.004)return vec4(0);
  float d=t.r/t.a,s=textureLod(uBri,u,uLod).r;
  vec2 p=(u-.5)*vec2(2.2,-4.4);
  float z=1.2,r=.8,co=1.;
  for(int i=0;i<4;i++){z=2.05+(p.y+r*co*SE)/CE;r=radio(z);co=sqrt(max(0.,1.-p.x*p.x/(r*r)));}
  vec3 c;
  if(z<2.428&&abs(p.x)<r+.02){
    float an=asin(clamp(p.x/r,-1.,1.));           // ángulo del píxel
    vec2 w=vec2((an+giro)/TAU,1.-z/2.5);           // se lee en ángulo + giro
    float lod=log2(max(1.,uUPP*max(2048./(TAU*r*max(co,.12))*.7,410.)))+uLod*.4;
    vec3 e=textureLod(uEnv,w,lod).rgb;
    float a2=an+giro;vec2 g=vec2(cos(a2),sin(a2));
    float m=ruido(vec2(g.x*1.7+3.,z*2.3+g.y*1.7))*.62+ruido(vec2(g.x*3.6-z*1.5,g.y*3.6+z*3.4+9.))*.38;
    c=mix(uL0,uL1,smoothstep(-.1,1.0,z+.5*m));
    c=mix(c,uL2*uTinte,smoothstep(.44,.80,m+.22*(z-1.25)));
    float hi=e.b*step(w.y,.4)*uHielo;c=mix(c,mix(uL2,vec3(1),.4),smoothstep(.1,.95,hi)*.62);
    vec3 pe=vec3(.085,.035,.03)+pow(e.b,1.15)*vec3(1.1,.92,.85);
    c=mix(c,mix(pe,uL0,.10),step(.4,w.y)*e.g*.96);
    if(uPerlas>.01){vec3 e2=textureLod(uEnv,w+vec2(.37,.17),lod).rgb;float k=step(.4,w.y+.17)*step(w.y+.17,.995)*e2.g*uPerlas*smoothstep(.62,.72,w.y);
      vec3 p2=vec3(.085,.035,.03)+pow(e2.b,1.15)*vec3(1.1,.92,.85);c=mix(c,mix(p2,uL0,.10),k*(1.-step(.4,w.y)*e.g));}
    c=mix(c,uTinta,e.r);
    c*=mix(.60,1.,pow(co,.55))*mix(.80,1.,smoothstep(0.,.55,z));
    c*=.36+.80*d;c+=uReb*pow(1.-co,3.)*.32;
  }else{
    vec3 claro=mix(vec3(1),uL2,.35);
    c=mix(claro,mix(uL1,uL2,.35),uCrema*step(z,3.14)*step(2.62,z))*(.22+.90*d);
    float x=p.x/(p.y<1.055?.130:.119);
    if(abs(x)<1.02&&p.y>.92){                      // la pajita usa el mismo truco
      float an=asin(clamp(x,-1.,1.)),k=fract((an+giro)/TAU+p.y*1.35);
      float ra=smoothstep(.0,.03,k)*smoothstep(.5,.47,k);
      c=mix(c,mix(vec3(1),uPaja,ra)*(.25+.85*d),smoothstep(-.008,.008,p.y-.94-.05*(x-.1)*(x-.1)));
    }
  }
  return vec4(c*t.a+s*s*.95*t.a,t.a);
}
vec4 muestra(vec2 u,float giro){
  if(uTipo>2.5){float l=length(u-.5)*2.;return vec4(uT0*.55,1)*pow(max(0.,1.-l),1.4)*.55;}
  if(uTipo>1.5)return vaso(u,giro);
  if(uTipo>.5)return leche(u);
  return textureLod(uImg,u,uLod);
}
/* 5 · Desenfoque: se promedia el trozo recorrido entre un instante antes y ahora. */
void main(){
  vec4 s=vec4(0);float j=uN>1.5?fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584)))):.0;
  for(float i=0.;i<uN;i++){
    float k=(i+j)/uN,g=uA-uDA*k;vec2 q=vP-(uC-uD*k);
    vec2 u=vec2(cos(g)*q.x+sin(g)*q.y,-sin(g)*q.x+cos(g)*q.y)/uS+.5;
    if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)s+=muestra(u,uGiro-uDGiro*k);
  }
  sal=s/uN*uOpa;
}`;

function programa(gl, fs) {
  const p = gl.createProgram();
  for (const [t, f] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) {
    const s = gl.createShader(t); gl.shaderSource(s, f); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(p, s);
  }
  gl.linkProgram(p); gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); }
  return u;
}
const cF = $('#fondo'), cE = $('#escena');
const bmp = {}, tex = {};
let gF, gE, uF, uE;
function prepara() {
  gF = cF.getContext('webgl2', { alpha: false, antialias: false }); gE = cE.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true });
  if (!gF || !gE) throw Error('WebGL2');
  uF = programa(gF, FS_FONDO); uE = programa(gE, FS);
  gE.enable(gE.BLEND); gE.blendFunc(gE.ONE, gE.ONE_MINUS_SRC_ALPHA);
  gE.uniform1i(uE.uImg, 0); gE.uniform1i(uE.uBri, 1); gE.uniform1i(uE.uEnv, 2);
  for (const k in bmp) sube(k);
}
function sube(k) {
  const g = gE, t = tex[k] = g.createTexture(); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, t);
  g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, bmp[k]); g.generateMipmap(g.TEXTURE_2D);
  g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR);
  g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, k === 'envoltorio' ? g.REPEAT : g.CLAMP_TO_EDGE);
  g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
}

/* ---------- Composición ---------- */
// x,y en medias pantallas · z profundidad · e tamaño · r giro · b desenfoque de distancia
const PUESTOS = [
  { n: 1, x: -.55, y: .20, z: .30, e: 1.00, r: -.25, b: 0 },
  { n: 2, x: .57, y: .34, z: .34, e: .86, r: .30, b: 0 },
  { n: 3, x: -.83, y: .60, z: -.35, e: .56, r: .9, b: 1.6 },
  { n: 1, x: .88, y: .66, z: -.30, e: .50, r: -1.1, b: 1.4 },
  { n: 3, x: .86, y: -.22, z: .75, e: 1.18, r: -.35, b: 1.2 },
  { n: 2, x: -.95, y: -.26, z: .95, e: 1.45, r: .5, b: 3.0 },
  { n: 'p', x: -.36, y: .52, z: -.2, e: .22, r: 0, b: .5 },
  { n: 'p', x: .40, y: .02, z: .5, e: .30, r: 0, b: 0 },
  { n: 'p', x: .74, y: .10, z: .1, e: .19, r: 0, b: .3 },
  { n: 'p', x: -.70, y: -.10, z: .4, e: .25, r: 0, b: 0 },
  { n: 'p', x: -.40, y: -.08, z: .6, e: .17, r: 0, b: 0 },
];
let W = 1, H = 1, marco = {}, vertical = false, dpr = 1, calidad = 1;
function mide() {
  W = innerWidth; H = innerHeight; vertical = matchMedia('(orientation:portrait),(max-width:700px)').matches;
  dpr = Math.min(devicePixelRatio || 1, 2) * calidad;
  for (const c of [cF, cE]) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
  const panel = $('#panel');
  marco = { ficha: $('#portada').offsetHeight, panelW: vertical ? 0 : panel.offsetWidth, panelH: vertical ? panel.offsetHeight : 0 };
  medido.clear();
}
function hueco(o) {   // parte de la pantalla libre para el vaso
  const w = W - marco.panelW * o, h = H - marco.panelH * o, bajo = H < 520;
  const arriba = vertical ? mezcla(62, 8, o) : bajo ? 8 : 40;
  const abajo = vertical ? mezcla(marco.ficha + 26, 20, o) : bajo ? mezcla(108, 34, o) : mezcla(150, 80, o);
  const U = Math.min((h - arriba - abajo) / 4.15, w / 2.8);
  return { w, h, cx: w / 2, base: h - abajo, U };
}

/* 4 · Lo que está más cerca recorre más. */
const recorrido = (z, w) => (.62 + .42 * z) * w;

function escena(S) {
  const L = [], G = hueco(S.o), i = Math.min(2, Math.floor(S.P)), q = S.P - i;
  const { w, h, cx, base, U } = G, f = S.f, mov = quieto.matches ? 0 : 1;
  const cos = .98769, sale = suave(0, .28, f);
  for (const lado of [0, 1]) {
    const s = SABORES[i + lado], x0 = lado ? recorrido(.5, w) * (1 - q) : -recorrido(.5, w) * q;
    const nace = lado ? suave(.0, .45, q) : 1 - suave(.55, 1, q);
    const visible = lado ? q > .001 : q < .999;
    // fruta
    PUESTOS.forEach((p, n) => {
      const dx = lado ? recorrido(p.z, w) * (1 - q) : -recorrido(p.z, w) * q;
      const fase = n * 1.7 + (i + lado) * 2.1, aire = mov * Math.sin(S.t * (.7 + .06 * n) + fase);
      const k = nace * (1 - suave(.0, .4, f)) * suave(.05 * n, .5 + .05 * n, S.entrada);
      const apretado = 1 - pinza((w / U - 2.8) / 2.4), ancho = mezcla(.8, .5, apretado);   // sin sitio a los lados, fruta más pequeña y más afuera
      L.push({ capa: p.z < .28 ? 0 : 3, z: p.z, tipo: 0, img: p.n === 'p' ? 'perla' : s.id + p.n, ver: visible && k > .01,
        x: cx + p.x * w / 2 * (1 + .5 * suave(0, .6, f)) * (1 + .26 * apretado * (Math.abs(p.x) < .8 ? 1 : 0)) + dx, y: base - U * 1.95 - p.y * Math.min(h * .5, U * 2.9) + aire * U * .05,
        w: 2.5 * p.e * ancho * U * k, h: 2.5 * p.e * ancho * U * k, a: p.r + aire * .07 + (lado ? 1 - q : -q) * 1.6, lod: p.b, opa: 1 });
    });
    // salpicadura y sombra: van pegadas al vaso
    const ver = (lado ? suave(.45, 1, q) : 1 - suave(0, .5, q)) * (1 - sale) * suave(.35, 1, S.entrada), e = S.escala * U;
    const by = base, lx = cx + x0;
    L.push({ capa: 1, z: 0, tipo: 3, ver: visible && ver > .01, x: lx, y: by + .08 * e, w: 6.2 * e, h: 1.25 * e, a: 0, lod: 0, opa: ver, sabor: s });
    // vaso
    const k = suave(.12, .86, f), bote = mov * Math.sin(S.t * 1.1) * .012 * (1 - sale), arco = Math.sin(Math.PI * k);
    const ev = e * mezcla(1, .60 / S.escala, k) * mezcla(.6, 1, suave(0, .7, S.entrada));
    const vy = by - bote * U - mezcla(0, .92 * U, k) - arco * 1.9 * U, vx = lx - arco * U * .55 * (vertical ? .4 : 1);
    const inclina = pinza(-S.vP * .05, -.14, .14) + Math.sin(Math.PI * 2 * k) * .22;
    // la imagen del vaso mide 2,2 × 4,4 y su centro está a z = 2,05
    const alto = 2.05 * cos * ev;
    L.push({ capa: f > .47 ? 5 : 2, z: 0, tipo: 2, img: 'dif', ver: visible, sabor: s, x: vx + Math.sin(inclina) * alto, y: vy - Math.cos(inclina) * alto,
      w: 2.2 * ev, h: 4.4 * ev, a: inclina, lod: 0, opa: 1, giro: S.giro + (S.P - i - lado) * 2.4 + k * Math.PI * 4, crema: S.crema, perlas: S.perlas, hielo: S.hielo, tinte: S.tinte, upp: 1 / ev });
    const es = e * mezcla(.72, 1, ver);
    L.push({ capa: 2.5, z: 0, tipo: 1, img: 'leche', ver: visible && ver > .01, sabor: s, x: lx, y: by - 1.2 * cos * es, w: 5.2 * es, h: 3.9 * es, a: 0, lod: 0, opa: 1, muestra: ver });
  }
  // bolsa: entera detrás, la cara delantera por encima del vaso
  const b = suave(.02, .42, f), golpe = Math.sin(Math.PI * pinza((f - .80) / .2)) * .05, Ub = U * 1.02;
  for (const [img, capa] of [['bolsa', 4], ['bolsa_f', 6]])
    L.push({ capa, z: 0, tipo: 0, img, ver: f > .02, x: cx, y: base + (1 - b) * (H * .75) - 1.55 * cos * Ub * (1 - golpe), w: 3.7 * Ub * (1 + golpe), h: 3.7 * Ub * (1 - golpe), a: 0, lod: 0, opa: 1 });
  return L;
}

/* 7 · Nueve intentos para que cada palabra ocupe justo el mismo ancho. */
const rotulos = SABORES.map(s => { const e = document.createElement('span'); e.textContent = s.rotulo; e.style.color = css(s.fuerte); $('#rotulos').append(e); return e; });
const medido = new Map();
function encaja(el, ancho) {
  let a = 50, b = 150;
  for (let n = 0; n < 9; n++) { const m = (a + b) / 2; el.style.fontStretch = m + '%'; if (el.offsetWidth > ancho) b = m; else a = m; }
  el.style.fontStretch = a + '%';
}
let limites = null;
function cuerpo(ancho) {   // tamaño de letra que todas las palabras pueden cumplir
  if (!limites) {
    let min = 0, max = 1e9;
    for (const e of rotulos) { e.style.fontSize = '100px'; e.style.fontStretch = '150%'; min = Math.max(min, 100 / e.offsetWidth); e.style.fontStretch = '50%'; max = Math.min(max, 100 / e.offsetWidth); }
    limites = [min, max];
  }
  return Math.min(limites[1] * .995, Math.max(limites[0] * 1.005, vertical ? .9 : .245)) * ancho;
}
function ponRotulos(S) {
  const G = hueco(S.o), i = Math.min(2, Math.floor(S.P)), q = S.P - i, ancho = Math.round(Math.min(G.w * .92, H * 1.7, 1500));
  const talla = cuerpo(ancho), opa = vertical ? 1 - suave(0, .5, S.o) : 1;
  const y = Math.max(vertical ? 118 : 92 + talla * .36, G.base - (vertical ? 3.42 : 3.28) * G.U);
  rotulos.forEach((el, n) => {
    const lado = n - i, ver = (lado === 0 && q < .995 || lado === 1 && q > .005) && opa > .01;
    el.style.visibility = ver ? 'visible' : 'hidden'; if (!ver) return;
    if (medido.get(n) !== ancho) { el.style.fontSize = talla + 'px'; encaja(el, ancho); medido.set(n, ancho); }
    const x = G.cx - ancho / 2 + (lado ? recorrido(1.15, W) * (1 - q) : -recorrido(1.15, W) * q);
    el.style.transform = `translate3d(${x}px,${y - talla * .5}px,0)`; el.style.opacity = opa;
  });
}

/* ---------- Pintar ---------- */
function pintaFondo(S) {
  const g = gF, G = hueco(S.o), i = Math.min(2, Math.floor(S.P)), q = S.P - i, A = SABORES[i], B = SABORES[i + 1];
  const c = [G.cx + recorrido(.5, G.w) * (1 - q) * .55, G.base - G.U * 1.3];
  const lejos = Math.hypot(Math.max(c[0], W - c[0]), Math.max(c[1], H - c[1])), amp = Math.min(W, H) * .30 * Math.sin(Math.PI * pinza(q * .92 + .04));
  const s = dpr; g.viewport(0, 0, cF.width, cF.height);
  g.uniform4f(uF.uCaja, 0, 0, cF.width, cF.height); g.uniform2f(uF.uRes, cF.width, cF.height);
  g.uniform2f(uF.uCentro, c[0] * s, c[1] * s);
  g.uniform1f(uF.uRadio, (q < .001 ? -1e4 : mezcla(-amp, lejos + amp * 1.3, Math.pow(q, .9))) * s); g.uniform1f(uF.uAmp, amp * s); g.uniform1f(uF.uT, S.t);
  g.uniform3fv(uF.uA, A.fondo); g.uniform3fv(uF.uAl, A.luz); g.uniform3fv(uF.uB, B.fondo); g.uniform3fv(uF.uBl, B.luz); g.uniform3fv(uF.uEsp, mezclaC(B.leche[2], [1, 1, 1], .55));
  g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
}
function liga(unidad, t) { gE.activeTexture(gE.TEXTURE0 + unidad); gE.bindTexture(gE.TEXTURE_2D, t); }
function pintaEscena(S, antes) {
  const g = gE, u = uE, L = escena(S), M = escena(antes), s = dpr;
  g.viewport(0, 0, cE.width, cE.height); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT);
  g.uniform2f(u.uRes, cE.width, cE.height); liga(1, tex.bri); liga(2, tex.envoltorio);
  const orden = L.map((p, i) => i).filter(i => L[i].ver).sort((a, b) => L[a].capa - L[b].capa || L[a].z - L[b].z);
  for (const i of orden) {
    const p = L[i], m = M[i]; let dx = p.x - m.x, dy = p.y - m.y, da = p.a - m.a; const largo = Math.hypot(dx, dy);
    if (quieto.matches || largo > W * .6) dx = dy = da = 0;
    const n = tex[p.img] && p.img !== 'dif' ? 22 : 16, N = largo < 1.5 ? 1 : Math.round(pinza(largo / 3, 2, n));
    const co = Math.abs(Math.cos(p.a)), si = Math.abs(Math.sin(p.a)), giros = Math.abs(da) > .02 ? 1.12 : 1.01;
    const ex = (p.w * co + p.h * si) / 2 * giros + 1, ey = (p.w * si + p.h * co) / 2 * giros + 1;
    const x0 = Math.max(0, p.x - ex - Math.max(0, dx)), x1 = Math.min(W, p.x + ex + Math.max(0, -dx)), y0 = Math.max(0, p.y - ey - Math.max(0, dy)), y1 = Math.min(H, p.y + ey + Math.max(0, -dy));
    if (x1 <= x0 || y1 <= y0) continue;
    g.uniform4f(u.uCaja, x0 * s, y0 * s, x1 * s, y1 * s);
    g.uniform2f(u.uC, p.x * s, p.y * s); g.uniform2f(u.uD, dx * s, dy * s); g.uniform2f(u.uS, p.w * s, p.h * s);
    g.uniform1f(u.uA, p.a); g.uniform1f(u.uDA, da); g.uniform1f(u.uN, N); g.uniform1f(u.uTipo, p.tipo); g.uniform1f(u.uOpa, p.opa);
    if (p.img) { liga(0, tex[p.img]); g.uniform1f(u.uLod, Math.max(0, Math.log2(bmp[p.img].width / (p.w * s)) - .25) + p.lod * (W * dpr > 1600 ? 1.25 : 1)); }
    if (p.sabor) {
      const { leche: l, te, etiqueta, fondo } = p.sabor;
      g.uniform3fv(u.uT0, l[0]); g.uniform3fv(u.uT1, l[1]); g.uniform3fv(u.uT2, l[2]); g.uniform3fv(u.uL0, te[0]); g.uniform3fv(u.uL1, te[1]); g.uniform3fv(u.uL2, te[2]);
      g.uniform3fv(u.uTinta, etiqueta); g.uniform3fv(u.uPaja, p.sabor.fuerte); g.uniform3fv(u.uReb, fondo); g.uniform1f(u.uVer, p.muestra ?? 1);
    }
    if (p.tipo === 2) {
      g.uniform1f(u.uGiro, p.giro); g.uniform1f(u.uDGiro, quieto.matches ? 0 : p.giro - m.giro); g.uniform1f(u.uUPP, p.upp / s);
      g.uniform1f(u.uCrema, p.crema); g.uniform1f(u.uPerlas, p.perlas); g.uniform1f(u.uHielo, p.hielo); g.uniform3fv(u.uTinte, p.tinte);
    }
    g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
  }
}

/* ---------- Interfaz que depende de P ---------- */
const mando = $('#mando'), raiz = document.documentElement.style, meta = $('meta[name=theme-color]');
$('#nombres').innerHTML = SABORES.map((s, i) => `<button type="button" data-i="${i}">${s.nombre}</button>`).join('');
let ultimo = -1, anterior = -1, sup = 0;
function actual() { return Math.round(destino); }
function interfaz() {
  const i = Math.min(2, Math.floor(E.P)), q = E.P - i, A = SABORES[i], B = SABORES[i + 1], n = Math.round(E.P), c = suave(.25, .75, q);
  const precio = Math.round(mezcla(A.precio, B.precio, q));
  $('#precio').textContent = euros(precio + Math.round(sup)); $('#total').textContent = euros(precio + Math.round(sup));
  if (Math.abs(E.P - ultimo) < 1e-4) return; ultimo = E.P;
  raiz.setProperty('--fondo', css(mezclaC(A.fondo, B.fondo, c))); raiz.setProperty('--tinta', css(mezclaC(A.tinta, B.tinta, c))); raiz.setProperty('--fuerte', css(mezclaC(A.fuerte, B.fuerte, c)));
  meta.content = css(mezclaC(A.fondo, B.fondo, c));
  $('#texto').style.opacity = suave(.08, .45, Math.abs(q - .5)); if (document.activeElement !== mando || !mandando) mando.value = E.P;
  if (n !== anterior) {
    anterior = n; const s = SABORES[n]; $('#texto').textContent = s.texto; $('#titulo').textContent = 'Tu ' + s.nombre.toLowerCase();
    mando.setAttribute('aria-valuetext', s.nombre); document.querySelectorAll('#nombres button').forEach((b, k) => b.setAttribute('aria-current', k === n));
  }
}

/* ---------- Bucle ---------- */
let previo = 0, lentos = 0, medidos = 0, listo = false;
const copia = () => ({ ...E });
function paso(dt) {
  const k = v => 1 - Math.exp(-v * dt);
  if (!quieto.matches) { E.t += dt; E.giro += dt * .32 * (1 - suave(0, .3, E.f)); }
  const P0 = E.P;
  if (arrastre) E.P += (arrastre.P - E.P) * k(26);
  else {   // muelle con amortiguación casi crítica
    const pasos = 4, h = dt / pasos;
    for (let j = 0; j < pasos; j++) { E.vP += ((destino - E.P) * 62 - E.vP * 14.5) * h; E.P += E.vP * h; }
    if (Math.abs(destino - E.P) < 1e-4 && Math.abs(E.vP) < 1e-3) { E.P = destino; E.vP = 0; }
  }
  E.P = pinza(E.P, 0, 3); if (arrastre && dt) E.vP = mezcla(E.vP, (E.P - P0) / dt, .5);
  if (quieto.matches && !arrastre) { E.P = destino; E.vP = 0; }
  E.o += ((abierto ? 1 : 0) - E.o) * k(quieto.matches ? 99 : 7.5);
  const df = dt / (vuelo ? 1.75 : .95); E.f = quieto.matches ? vuelo : pinza(E.f + pinza(vuelo - E.f, -df, df));
  E.entrada = quieto.matches ? 1 : pinza(E.entrada + dt / 1.3);
  const t = TAMANOS.find(x => x.id === pedido.tamano).escala, x = pedido.extras;
  E.escala += (t - E.escala) * k(9); E.crema += ((x.has('crema') ? 1 : 0) - E.crema) * k(7); E.perlas += ((x.has('perlas') ? 1 : 0) - E.perlas) * k(7); E.hielo += ((x.has('hielo') ? 0 : 1) - E.hielo) * k(7);
  E.tinte = mezclaC(E.tinte, LECHES.find(l => l.id === pedido.leche).tinte, k(6)); sup += (suplemento(pedido) - sup) * k(14); if (Math.abs(suplemento(pedido) - sup) < .5) sup = suplemento(pedido);
}
function pinta(antes) { pintaFondo(E); ponRotulos(E); pintaEscena(E, antes); interfaz(); }
function cuadro(ms) {
  requestAnimationFrame(cuadro); if (!listo) return;
  const bruto = (ms - previo) / 1000; previo = ms; const dt = pinza(bruto, 0, .034);
  const antes = copia(); paso(dt);
  // obturador: el "instante antes" dura como mucho 1/60 s, vaya la pantalla a lo que vaya
  if (dt > 0) for (const c of ['P', 'f', 'o', 'giro', 'escala']) antes[c] = E[c] - (E[c] - antes[c]) * Math.min(1, .0167 / dt);
  pinta(antes);
  if (bruto < .2 && ++medidos > 40) { lentos = mezcla(lentos, bruto, .05); if (lentos > .026 && calidad > .5) { calidad *= .8; medidos = 0; lentos = 0; mide(); } }
}

/* ---------- Gestos ---------- */
const tacto = $('#tacto'); let mandando = false;
const ir = n => { destino = pinza(n, 0, 3); };
tacto.addEventListener('pointerdown', e => {
  if (E.f > .02 || vuelo || !e.isPrimary) return;
  tacto.setPointerCapture(e.pointerId); arrastre = { x: e.clientX, P0: E.P, P: E.P, desde: destino };
});
tacto.addEventListener('pointermove', e => {
  if (!arrastre || !e.isPrimary) return; const bruto = arrastre.P0 - (e.clientX - arrastre.x) / (hueco(E.o).w * (vertical ? .8 : .55));
  arrastre.P = pinza(bruto, 0, 3);
});
const suelta = () => { if (!arrastre) return; const d = arrastre.desde, meta = arrastre.P + pinza(E.vP * .16, -.45, .45); arrastre = null; ir(pinza(Math.round(meta + Math.sign(meta - d) * .22), d - 3, d + 3)); };
tacto.addEventListener('pointerup', suelta); tacto.addEventListener('pointercancel', suelta);
mando.addEventListener('pointerdown', () => { mandando = true; });
mando.addEventListener('input', () => { if (!mandando) return; arrastre ??= { P: E.P, desde: destino, x: 0, P0: 0 }; arrastre.P = +mando.value; });
const finMando = () => { if (!mandando) return; mandando = false; arrastre = null; ir(Math.round(+mando.value)); };
for (const t of ['pointerup', 'pointercancel']) addEventListener(t, finMando);
$('#nombres').addEventListener('click', e => { const b = e.target.closest('button'); if (b) ir(+b.dataset.i); });
let rueda = 0;
tacto.addEventListener('wheel', e => { if (vuelo || E.f > .02) return; const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; if (Date.now() < rueda || Math.abs(d) < 8) return; rueda = Date.now() + 520; ir(actual() + Math.sign(d)); }, { passive: true });
addEventListener('keydown', e => {
  if (e.key === 'Escape' && abierto) { cierra(); return; }
  const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d || vuelo) return;
  if (e.target.matches?.('input') && e.target !== mando) return; e.preventDefault(); ir(actual() + d);
});

/* 8 · Pedido */
const opcion = (tipo, grupo, x, puesto) => `<label><input type="${tipo}" name="${grupo}" id="${grupo}-${x.id}" value="${x.id}"${puesto ? ' checked' : ''}><span>${x.nombre}</span><small>${x.nota ?? (x.suma ? '+' + euros(x.suma) : '')}</small></label>`;
$('#tamano div').innerHTML = TAMANOS.map(x => opcion('radio', 'tamano', x, x.id === pedido.tamano)).join('');
$('#leche div').innerHTML = LECHES.map(x => opcion('radio', 'leche', x, x.id === pedido.leche)).join('');
$('#extras div').innerHTML = EXTRAS.map(x => opcion('checkbox', 'extras', x, false)).join('');
$('#opciones').addEventListener('change', e => {
  const { name, value, checked } = e.target; if (name === 'extras') pedido.extras[checked ? 'add' : 'delete'](value); else pedido[name] = value;
});
function muestraPanel(cual) { $('#opciones').hidden = cual !== 'opciones'; $('#bolsa').hidden = cual === 'opciones'; $('#panel').setAttribute('aria-labelledby', cual === 'opciones' ? 'titulo' : 'titulo-bolsa'); $('#panel').scrollTop = 0; }
let foco = null;
function abre(cual) { foco = document.activeElement; muestraPanel(cual); abierto = true; document.body.classList.add('abierto'); $('#panel').inert = false; $('#portada').inert = true; $('#cerrar').focus({ preventScroll: true }); }
function cierra() { if (volando) return; abierto = false; vuelo = 0; document.body.classList.remove('abierto'); $('#panel').inert = true; $('#portada').inert = false; $('#pedir').focus({ preventScroll: true }); }
function listaBolsa() {
  $('#cuenta').textContent = bolsa.length; $('#ver-bolsa').setAttribute('aria-label', `Bolsa, ${bolsa.length} ${bolsa.length === 1 ? 'bebida' : 'bebidas'}`);
  const vacia = !bolsa.length; $('#hora').hidden = vacia; $('#suma').hidden = vacia; $('#hora strong').textContent = hora ?? '';
  $('#titulo-bolsa').textContent = vacia ? 'Tu bolsa está vacía' : 'Tu bolsa'; $('#otra').textContent = vacia ? 'Elegir sabor' : 'Pedir otra bebida';
  $('#lista').replaceChildren(...bolsa.map((b, i) => {
    const li = document.createElement('li'), d = document.createElement('div'), n = document.createElement('b'), t = document.createElement('small'), p = document.createElement('span'), x = document.createElement('button');
    n.textContent = b.nombre; t.textContent = b.detalle; p.textContent = euros(b.precio); d.append(n, t);
    x.type = 'button'; x.setAttribute('aria-label', 'Quitar ' + b.nombre); x.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>';
    x.onclick = () => { bolsa.splice(i, 1); if (!bolsa.length) { hora = null; vuelo = 0; } else calculaHora(); guarda(); listaBolsa(); $('#titulo-bolsa').focus({ preventScroll: true }); };
    li.append(d, p, x); return li;
  }));
  $('#suma b').textContent = euros(bolsa.reduce((s, b) => s + b.precio, 0));
}
const guarda = () => { try { localStorage.setItem('buble-tea:bolsa', JSON.stringify({ bolsa, hora, cuando: Date.now() })); } catch {} };
// 6 minutos de base y 2 por cada bebida
function calculaHora() { hora = new Date(Date.now() + (6 + 2 * bolsa.length) * 6e4).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', hour12: false }); }
let volando = false;
$('#opciones').addEventListener('submit', e => {
  e.preventDefault(); if (volando) return; volando = true; arrastre = null; destino = Math.round(destino);
  const s = SABORES[destino], de = (l, id) => l.find(x => x.id === id).nombre.toLowerCase();
  const nueva = { nombre: s.nombre, precio: s.precio + suplemento(pedido), detalle: [de(TAMANOS, pedido.tamano), 'leche ' + de(LECHES, pedido.leche), ...EXTRAS.filter(x => pedido.extras.has(x.id)).map(x => x.nombre.toLowerCase())].join(', ') };
  nueva.detalle = nueva.detalle[0].toUpperCase() + nueva.detalle.slice(1).replace('leche sin', 'sin').replace('leche entera', 'leche entera').replace('leche avena', 'leche de avena').replace('leche coco', 'leche de coco');
  $('#anadir').disabled = true; vuelo = 1;
  setTimeout(() => {
    volando = false; $('#anadir').disabled = false; bolsa.push(nueva); calculaHora(); guarda(); listaBolsa(); muestraPanel('bolsa'); $('#titulo-bolsa').focus({ preventScroll: true });
    // la siguiente bebida empieza de cero
    pedido.tamano = 'M'; pedido.leche = 'entera'; pedido.extras.clear(); $('#opciones').reset();
  }, quieto.matches ? 60 : 1650);
});
$('#pedir').onclick = () => abre('opciones'); $('#ver-bolsa').onclick = () => { if (volando) return; if (abierto) muestraPanel('bolsa'); else abre('bolsa'); };
$('#cerrar').onclick = cierra; $('#otra').onclick = cierra;

/* ---------- Carga ---------- */
const IMGS = ['dif', 'bri', 'envoltorio', 'leche', 'perla', 'bolsa', 'bolsa_f', ...SABORES.flatMap(s => [1, 2, 3].map(n => s.id + n))];
async function arranca() {
  listaBolsa(); interfaz(); mide();
  let hechas = 0; const aviso = $('#carga');
  await Promise.all([document.fonts.load('900 100px Anybody', 'MATCHÁ'), ...IMGS.map(async k => {
    const r = await fetch(`img/${k}.webp`); if (!r.ok) throw Error(k);
    bmp[k] = await createImageBitmap(await r.blob(), { premultiplyAlpha: 'premultiply', colorSpaceConversion: 'none' });
    aviso.textContent = `Preparando el vaso, ${Math.round(++hechas / IMGS.length * 100)} %`;
  })]);
  prepara(); limites = null; mide(); listo = true; document.body.classList.add('listo');
}
addEventListener('resize', () => { mide(); });
for (const c of [cF, cE]) { c.addEventListener('webglcontextlost', e => { e.preventDefault(); listo = false; }); c.addEventListener('webglcontextrestored', () => { if (!gF.isContextLost() && !gE.isContextLost()) { prepara(); listo = true; } }); }
arranca().catch(e => { console.error(e); $('#carga').textContent = 'Tu navegador no puede mostrar el vaso en 3D. Actualízalo o abre la página en otro.'; });
requestAnimationFrame(cuadro);

// Para las pruebas: fija un estado y pinta un solo fotograma.
window.__buble = { E, pinta: (e, a) => { listo = false; Object.assign(E, e); destino = E.P; pinta({ ...E, ...a }); }, sigue: () => { listo = true; }, encaje: () => rotulos.map(r => [r.textContent, r.offsetWidth, r.style.fontStretch]) };
}
