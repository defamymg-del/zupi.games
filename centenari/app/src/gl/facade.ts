import { LinearFilter, Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, SRGBColorSpace, Texture, Vector2, Vector4, WebGLRenderer } from "three";
import type { Cam } from "./camera";

const frag = /* glsl */ `
precision highp float;
uniform sampler2D uTex, uDepth, uTex2, uDepth2; uniform vec2 uC0, uV, uL; uniform vec4 uBox; uniform float uT, uNight, uBlur, uSeed, uMix; varying vec2 vS;
float keep(float D){ return max(D, uT + (1.0 - uT) * .62); }
float dist(vec2 uv){ float r = texture2D(uDepth, vec2(uv.x, 1.0 - uv.y)).r; return keep(r < .5 ? 1.0 + (.5 - r) * 5.0 : 1.0 - (r - .5) * .34); }
// La foto de la puerta vive en el mismo plano, a escala: su relieve es de centímetros, no de metros.
float dist2(vec2 e){ float r = texture2D(uDepth2, vec2(e.x, 1.0 - e.y)).r; return keep(1.0 + (.5 - r) * (r < .5 ? .030 : .036)); }
vec2 warp(vec2 s){ vec2 q = (s - .5) * uV, uv = uC0 + q * (1.0 - uT) + uL;
  for (int i = 0; i < ITER; i++){ float D = dist(clamp(uv, 0., 1.)); uv = uC0 + (q * (D - uT) + uL) / D; } return clamp(uv, .001, .999); }
vec2 warp2(vec2 s){ vec2 q = (s - .5) * uV / uBox.zw, c = (uC0 - uBox.xy) / uBox.zw, l = uL / uBox.zw, e = c + q * (1.0 - uT) + l;
  for (int i = 0; i < ITER; i++){ float D = dist2(clamp(e, 0., 1.)); e = mix(e, c + (q * (D - uT) + l) / D, .8); } return e; }
vec3 look(vec2 s){
  vec3 a = uMix < 1. ? texture2D(uTex, vec2(0.,1.) + vec2(1.,-1.) * warp(s)).rgb : vec3(0.);
  if (uMix <= 0.) return a;
  vec2 e = warp2(s), f = smoothstep(vec2(0.), vec2(.13), e) * smoothstep(vec2(0.), vec2(.13), 1. - e); f = mix(f, vec2(1.), smoothstep(.75, 1., uMix));
  float k = clamp(f.x * f.y, 0., 1.) * smoothstep(0., .8, uMix);
  return mix(a, texture2D(uTex2, vec2(0.,1.) + vec2(1.,-1.) * clamp(e, .001, .999)).rgb * vec3(1.,.93,.86), k); }
vec3 grade(vec3 c){
  float lum = dot(c, vec3(.3,.59,.11));
  float warm = smoothstep(.06, .34, c.r - c.b) * smoothstep(.3, .85, lum); warm = max(warm, smoothstep(.74, .92, lum) * smoothstep(-.16, -.04, c.r - c.b));
  vec3 n = pow(c, vec3(1.28)) * vec3(.42,.45,.60);
  n += c * warm * vec3(1.05,.82,.5);
  return mix(c * vec3(1.02,1.,.97), n, uNight); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + uSeed) * 43758.5453); }
void main(){
  vec3 c = vec3(0.); float w = 0., j = hash(gl_FragCoord.xy);
  for (int i = 0; i < TAPS; i++){ float k = (float(i) + j) / float(TAPS); float a = 1. - k * .5;
    c += look(mix(vS, vec2(.5), uBlur * k)) * a; w += a; }
  c = grade(c / w);
  float v = distance(vS, vec2(.5)); c *= 1. - .34 * smoothstep(.35, .95, v);
  c += (j - .5) * .028;
  gl_FragColor = vec4(c, 1.); }`;

const load = (src: string) => new Promise<Texture>((ok, ko) => {
  const im = new Image(); im.decoding = "async";
  im.onload = () => { const t = new Texture(im); t.colorSpace = ""; t.minFilter = LinearFilter; t.generateMipmaps = false; t.needsUpdate = true; ok(t); };
  im.onerror = ko; im.src = src;
});

export async function createFacade(canvas: HTMLCanvasElement, photo: string, depth: string, door: string, doorDepth: string, box: number[], low: boolean) {
  const [tex, dep, tex2, dep2] = await Promise.all([load(photo), load(depth), load(door), load(doorDepth)]);
  const r = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance" });
  r.outputColorSpace = SRGBColorSpace;
  let cap = low ? 1 : 1.75;
  const u = { uTex: { value: tex }, uDepth: { value: dep }, uTex2: { value: tex2 }, uDepth2: { value: dep2 }, uBox: { value: new Vector4(...(box as [number, number, number, number])) }, uMix: { value: 0 }, uC0: { value: new Vector2() }, uV: { value: new Vector2() }, uL: { value: new Vector2() }, uT: { value: 0 }, uNight: { value: 0 }, uBlur: { value: 0 }, uSeed: { value: 0 } };
  const m = new ShaderMaterial({ uniforms: u, fragmentShader: frag, toneMapped: false, depthTest: false, defines: { ITER: low ? 4 : 6, TAPS: low ? 6 : 10 },
    vertexShader: "varying vec2 vS; void main(){ vS = vec2(uv.x, 1.0 - uv.y); gl_Position = vec4(position.xy, 0., 1.); }" });
  const scene = new Scene(), cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new Mesh(new PlaneGeometry(2, 2), m);
  quad.frustumCulled = false; scene.add(quad);
  [tex, dep, tex2, dep2].forEach((t) => r.initTexture(t)); // subidas a la GPU antes de empezar: sin tirones a mitad del recorrido
  let W = 0, H = 0, slow = 0, last = 0;
  return {
    resize(w: number, h: number) { W = w; H = h; r.setPixelRatio(Math.min(devicePixelRatio, cap)); r.setSize(w, h, false); },
    draw(c: Cam, night: number, blur: number, mix: number, mx: number, my: number) {
      u.uC0.value.set(c.c0[0], c.c0[1]); u.uV.value.set(c.v[0], c.v[1]); u.uL.value.set(c.l[0] + mx, c.l[1] + my);
      u.uT.value = c.t; u.uNight.value = night; u.uMix.value = mix; u.uBlur.value = blur; u.uSeed.value = (u.uSeed.value + 1.37) % 97;
      r.render(scene, cam);
      // Si varios fotogramas seguidos van lentos, baja la resolución sin que se note el cambio.
      const now = performance.now(), dt = now - last; last = now;
      if (dt > 24 && dt < 120) { if (++slow > 14 && cap > 0.8) { cap = Math.max(0.8, cap * 0.75); slow = 0; this.resize(W, H); r.render(scene, cam); } } else if (slow) slow--;
    },
    dispose() { [tex, dep, tex2, dep2].forEach((t) => t.dispose()); m.dispose(); quad.geometry.dispose(); r.dispose(); },
  };
}
