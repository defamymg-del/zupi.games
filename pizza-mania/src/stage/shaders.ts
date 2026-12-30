const NOISE = /* glsl */ `
float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=mat2(1.6,1.2,-1.2,1.6)*p+7.1; a*=.5; } return s; }
`

export const flatVert = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`

/** Fondo: dos mundos de color separados por un frente orgánico que se expande. */
export const bgFrag = /* glsl */ `
precision highp float;
uniform vec2 uRes, uC, uLight; uniform float uDpr, uTime, uP, uMax, uDir, uBoot, uBootMax;
uniform vec3 uA0,uA1,uA2,uB0,uB1,uB2,uBase;
varying vec2 vUv;
${NOISE}
vec3 ground(vec3 base, vec3 light, vec3 deep, vec2 uv, float n){
  float asp = uRes.x/uRes.y;
  vec2 q = (uv - uLight) * vec2(asp, 1.);
  float l = exp(-dot(q,q)*1.15);
  vec2 v = (uv-.5)*vec2(min(asp,1.6),1.);
  float vig = smoothstep(.28, 1.05, length(v));
  vec3 c = mix(base, light, l*.62 + (n-.5)*.10*l);
  c = mix(c, deep, vig*.72);
  // Suelo de luz detrás de la pizza: la separa del fondo.
  vec2 p = (uv*uRes - uC)/uRes.y;
  c += light * exp(-dot(p,p)*3.2)*.13;
  return c;
}
void main(){
  vec2 px = vUv*uRes, q = px-uC;
  float r = length(q), a = atan(q.y,q.x);
  vec2 dir = q/max(r,1.);
  float drift = fbm(vUv*2.2 + vec2(uTime*.025, -uTime*.018));
  vec3 A = ground(uA0,uA1,uA2,vUv,drift);
  vec3 col = A;
  if (uP > .0001) {
    vec3 B = ground(uB0,uB1,uB2,vUv,drift);
    float env = smoothstep(0.,.12,uP);
    float n1 = fbm(dir*1.35 + vec2(uP*1.7*uDir, 3.+uTime*.05));
    float n2 = fbm(dir*3.1 + vec2(9.-uP*2.3, uTime*.07));
    float wob = (n1-.5)*.62 + (n2-.5)*.24 + .035*sin(a*7.*uDir + n1*9. + uP*5.);
    float R = uP*uMax*(1.+wob*.55*env);
    float w = uMax*.052*(.45+uP*.9);
    vec3 crest = mix(uB1, vec3(1.), .16);
    // Cuatro láminas concéntricas, cada una con su propio borde vivo.
    for (int i=0;i<4;i++){
      float k = float(i);
      float wk = (fbm(dir*(2.2+k*.5) + vec2(k*4.7 + uP*1.1, 1.3*k)) - .5)*w*1.5*env;
      float s = R - k*w*1.15 + wk - r;
      vec3 tone = i==3 ? B : mix(mix(uB2, uB0, .35+.2*k), uB1, .55 - .17*k);
      float sh = exp(-max(-s,0.)/(w*.42))*.42*env;
      col *= 1. - sh*step(s,0.);
      float m = smoothstep(-.9,.9,s);
      vec3 lit = tone + crest*exp(-max(s,0.)/(w*.16))*(i==0?.42:.20)*env;
      col = mix(col, lit, m);
    }
  }
  if (uBoot < .9999) {
    float n = fbm(dir*1.7 + 2.);
    float R = uBoot*uBootMax*(1.+(n-.5)*.5);
    float s = R - r;
    vec3 rim = col + uA1*exp(-max(s,0.)/42.)*.6;
    col = mix(uBase, rim, smoothstep(-1.,1.,s));
  }
  col += (hash(gl_FragCoord.xy + fract(uTime)*61.) - .5) * .022;
  gl_FragColor = vec4(col,1.);
}`

/** Una letra gigante: sube o baja dentro de su propia máscara. */
export const letterFrag = /* glsl */ `
precision highp float;
uniform sampler2D uMap; uniform vec4 uRect; uniform float uShift, uSmear; uniform vec3 uCol, uShade; uniform float uAlpha;
varying vec2 vUv;
void main(){
  float a = 0.;
  for(int i=0;i<11;i++){
    float v = vUv.y - uShift + uSmear*(float(i)-5.)*.1;
    float inside = step(0.,v)*step(v,1.);
    a += inside * texture2D(uMap, uRect.xy + vec2(vUv.x, v)*uRect.zw).a;
  }
  a *= uAlpha/11.;
  vec3 c = mix(uCol*uShade, uCol, smoothstep(-.1,.75,vUv.y));
  gl_FragColor = vec4(c*a, a);
}`

export const shadowFrag = /* glsl */ `
precision highp float;
uniform vec3 uCol; uniform float uAlpha, uSoft; varying vec2 vUv;
void main(){
  float r = length(vUv-.5)*2.;
  float a = 1.-smoothstep(1.-uSoft, 1., r);
  a = a*a*uAlpha;
  gl_FragColor = vec4(uCol*a, a);
}`

export const pizzaVert = /* glsl */ `
varying vec2 vP; uniform float uQuad;
void main(){ vP = position.xy*uQuad; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`

/**
 * La foto gira, la luz no: el mapa de normales se rota con la pizza y se ilumina
 * en espacio de pantalla, así los brillos del queso se deslizan al girar.
 */
export const pizzaFrag = /* glsl */ `
precision highp float;
uniform sampler2D uMap, uNorm; uniform float uRot, uSpin, uAlpha, uGloss; uniform vec2 uSlide; uniform vec3 uL, uLCol, uAmb; uniform int uTaps;
varying vec2 vP;
const float K = .908; // la pizza ocupa el 90,8 % de la textura
vec2 rot(vec2 p, float a){ float c=cos(a), s=sin(a); return vec2(c*p.x+s*p.y, -s*p.x+c*p.y); }
float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
void main(){
  vec4 t = vec4(0.);
  if (uTaps <= 1) {
    vec2 uv = rot(vP, uRot)*.5*K+.5;
    t = texture2D(uMap, uv) * step(length(vP), 1.09);
  } else {
    float j = hash(gl_FragCoord.xy)-.5, n = float(uTaps);
    for (int i=0;i<14;i++){
      if (i>=uTaps) break;
      float f = (float(i)+.5+j*.9)/n - .5;
      vec2 p = vP - uSlide*f;
      vec2 uv = rot(p, uRot + uSpin*f)*.5*K+.5;
      t += texture2D(uMap, uv) * step(length(p), 1.09);
    }
    t /= n;
  }
  if (t.a < .003) discard;
  vec3 m = texture2D(uNorm, rot(vP, uRot)*.5*K+.5).rgb;
  vec2 nx = (m.rg*2.-1.); nx = rot(nx, -uRot);
  float r = length(vP);
  nx += vP * smoothstep(.72,1.02,r)*.42;                 // volumen del borde
  vec3 N = normalize(vec3(nx*1.15, 1.));
  float d = dot(N, uL);
  float dif = mix(1., .34 + d*.98, .78);
  vec3 H = normalize(uL + vec3(0.,0.,1.));
  float sp = pow(max(dot(N,H),0.), 46.)*m.b*uGloss;
  vec3 c = t.rgb * (uAmb + uLCol*dif*.83);
  c += uLCol*sp*t.a*.55;
  c *= 1. - smoothstep(.80,1.03,r)*(.20 - .22*dot(normalize(vP+1e-4), uL.xy));
  c = mix(c, .76 + .24*(1.-exp(-(c-.76)*3.6)), step(.76, c));   // hombro suave: el queso no se quema
  gl_FragColor = vec4(min(c, vec3(t.a)), t.a)*uAlpha;
}`

export const spriteVert = /* glsl */ `
attribute vec4 aPos;   // x, y, tamaño, rotación
attribute vec4 aCell;  // columna, fila, desenfoque, alfa
attribute vec4 aMove;  // estela x, y · vuelco · eje del vuelco
attribute vec4 aTone;  // sombreado, niebla, modo (0 foto, 1 sombra, 2 polvo A, 3 polvo B), brillo
varying vec2 vQ; varying vec4 vCell, vTone; varying vec2 vMove;
void main(){
  float pad = 1. + aCell.z*2.6 + length(aMove.xy)*1.1;
  vec2 q = position.xy*2.*pad;                       // −1…1 dentro de la pieza
  float c=cos(aPos.w), s=sin(aPos.w);
  vec2 p = vec2(c*q.x-s*q.y, s*q.x+c*q.y);
  float k = cos(aMove.z), ax=cos(aMove.w), ay=sin(aMove.w);
  float along = p.x*ax + p.y*ay;
  float kk = sign(k)*max(abs(k), .12);
  p += vec2(ax,ay)*along*(kk-1.);
  vec2 mv = vec2(c*aMove.x+s*aMove.y, -s*aMove.x+c*aMove.y);
  vQ=q; vCell=aCell; vTone=aTone; vMove=mv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(aPos.xy + p*aPos.z*.5, 0., 1.);
}`

export const spriteFrag = /* glsl */ `
precision highp float;
uniform sampler2D uMap; uniform vec3 uFog, uShadow, uLCol, uDustA, uDustB;
varying vec2 vQ; varying vec4 vCell, vTone; varying vec2 vMove;
vec4 cell(vec2 q, float lod){
  vec2 e = step(abs(q), vec2(1.));
  vec2 uv = q*.5+.5;
  return texture2D(uMap, (vec2(vCell.x, 3.-vCell.y) + clamp(uv,.004,.996))*vec2(.125,.25), lod)*e.x*e.y;
}
void main(){
  vec4 t = vec4(0.);
  if (vTone.z > 1.5) {
    float r = length(vQ);
    float a = (1.-smoothstep(.35-vCell.z*.3, 1., r))*vCell.w;
    vec3 c = vTone.z < 2.5 ? uDustA : uDustB;
    gl_FragColor = vec4(c*vTone.x*a, a);
    return;
  }
  float b = vCell.z, m = length(vMove);
  if (b < .006 && m < .006) t = cell(vQ, 0.);
  else {
    float lod = clamp(log2(1.+b*150.), 0., 4.8);
    for (int i=0;i<14;i++){
      float f = (float(i)+.5)/14.;
      float an = float(i)*2.39996;
      vec2 o = vec2(cos(an),sin(an))*sqrt(f)*b*1.25;
      t += cell(vQ + o + vMove*(f-.5), lod);
    }
    t /= 14.;
  }
  if (vTone.z > .5) { float a = t.a*vCell.w; gl_FragColor = vec4(uShadow*a, a); return; }
  vec3 c = t.rgb*vTone.x*mix(vec3(1.), uLCol, .35);
  c = mix(c, uFog*t.a, vTone.y);
  gl_FragColor = vec4(c, t.a)*vCell.w;
}`
