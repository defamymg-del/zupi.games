import * as THREE from 'three';

const VERT = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';

// HDR → desenfoque de cámara y de primer plano → resplandor → revelado final.
export class Post {
  constructor(renderer, { samples = 4, taps = 12 } = {}) {
    this.r = renderer;
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    this.quad.frustumCulled = false;
    this.scene = new THREE.Scene();
    this.scene.add(this.quad);
    const rt = (extra) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false, ...extra });
    this.main = rt({ depthBuffer: true, samples });
    this.main.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
    this.blur = rt();
    this.down = Array.from({ length: 5 }, () => rt());
    this.up = Array.from({ length: 4 }, () => rt());
    this.prev = new THREE.Matrix4();
    this.first = true;
    const mat = (uniforms, fragmentShader) => new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader, depthTest: false, depthWrite: false });
    const V = (value) => ({ value });
    this.mBlur = mat(
      { tC: V(null), tD: V(null), uInv: V(new THREE.Matrix4()), uPrev: V(new THREE.Matrix4()), uNF: V(new THREE.Vector2()), uAmt: V(1), uDof: V(0), uAsp: V(1), uSeed: V(0) },
      /* glsl */ `varying vec2 vUv;uniform sampler2D tC,tD;uniform mat4 uInv,uPrev;uniform vec2 uNF;uniform float uAmt,uDof,uAsp,uSeed;
float lin(float d){float z=d*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x));}
float rnd(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))+uSeed));}
void main(){
  float d=texture2D(tD,vUv).r;vec4 w=uInv*vec4(vec3(vUv,d)*2.-1.,1.);w/=w.w;vec4 q=uPrev*vec4(w.xyz,1.);
  vec2 v=(vUv-(q.xy/q.w*.5+.5))*uAmt;if(q.w<=0.)v=vec2(0.);float l=length(v);if(l>.07)v*=.07/l;
  float j=rnd(gl_FragCoord.xy)-.5;vec3 c=vec3(0.);float n=0.;
  if(l>.0006){for(int i=0;i<${taps};i++){float t=(float(i)+.5+j)/float(${taps})-.5;c+=min(texture2D(tC,vUv+v*t).rgb,24.);n++;}c/=n;}
  else c=min(texture2D(tC,vUv).rgb,24.);
  if(uDof>0.){
    vec3 s=c;float tw=1.;float self=smoothstep(7.5,1.2,lin(d));
    for(int i=0;i<${taps + 6};i++){float a=float(i)*2.39996+j*6.28,r=sqrt((float(i)+.5)/float(${taps + 6}))*.017*uDof;
      vec2 u=vUv+vec2(cos(a)/uAsp,sin(a))*r;float k=smoothstep(7.5,1.2,lin(texture2D(tD,u).r));
      float m=smoothstep(0.,.35,max(k,self)-r/(.017*uDof)*.62);s+=min(texture2D(tC,u).rgb,8.)*m;tw+=m;}
    c=s/tw;}
  gl_FragColor=vec4(c,1.);}`,
    );
    this.mDown = mat({ tC: V(null), uPx: V(new THREE.Vector2()), uCut: V(0) },
      `varying vec2 vUv;uniform sampler2D tC;uniform vec2 uPx;uniform float uCut;
void main(){vec3 c=texture2D(tC,vUv).rgb*4.;c+=texture2D(tC,vUv+uPx).rgb+texture2D(tC,vUv-uPx).rgb+texture2D(tC,vUv+uPx*vec2(1,-1)).rgb+texture2D(tC,vUv+uPx*vec2(-1,1)).rgb;c/=8.;
float l=max(c.r,max(c.g,c.b));c*=max(0.,l-uCut)/max(l,1e-4);gl_FragColor=vec4(c,1.);}`);
    this.mUp = mat({ tC: V(null), tB: V(null), uPx: V(new THREE.Vector2()) },
      `varying vec2 vUv;uniform sampler2D tC,tB;uniform vec2 uPx;
void main(){vec3 c=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)c+=texture2D(tC,vUv+vec2(x,y)*uPx).rgb*(x==0?2.:1.)*(y==0?2.:1.);
gl_FragColor=vec4(texture2D(tB,vUv).rgb+c/16.*.85,1.);}`);
    this.mOut = mat({ tC: V(null), tB: V(null), uT: V(0), uBloom: V(0.16), uAsp: V(1), uFade: V(0) },
      `varying vec2 vUv;uniform sampler2D tC,tB;uniform float uT,uBloom,uAsp,uFade;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 p=vUv-.5;float r=dot(p,p);
  vec3 c=vec3(texture2D(tC,vUv+p*r*.006).r,texture2D(tC,vUv).g,texture2D(tC,vUv-p*r*.006).b);
  c+=texture2D(tB,vUv).rgb*uBloom;c*=1.-r*.85;c=aces(c*1.02);
  c=pow(c,vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.18);
  c+=(fract(sin(dot(gl_FragCoord.xy+fract(uT)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.022;
  gl_FragColor=vec4(mix(c,vec3(.02,.02,.03),uFade),1.);}`);
  }
  size(w, h) {
    this.w = w;
    this.h = h;
    this.main.setSize(w, h);
    this.blur.setSize(w, h);
    let a = w, b = h;
    this.down.forEach((t, i) => {
      a = Math.max(2, a >> 1);
      b = Math.max(2, b >> 1);
      t.setSize(a, b);
      if (i < 4) this.up[i].setSize(a, b);
    });
    this.first = true;
  }
  pass(mat, target) {
    this.quad.material = mat;
    this.r.setRenderTarget(target);
    this.r.render(this.scene, this.cam);
  }
  render(scene, camera, { t, motion = 1, dof = 0, fade = 0 }) {
    const r = this.r;
    r.setRenderTarget(this.main);
    r.clear();
    r.render(scene, camera);
    const vp = new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    if (this.first) this.prev.copy(vp);
    this.first = false;
    const b = this.mBlur.uniforms;
    b.tC.value = this.main.texture;
    b.tD.value = this.main.depthTexture;
    b.uInv.value.copy(vp).invert();
    b.uPrev.value.copy(this.prev);
    b.uNF.value.set(camera.near, camera.far);
    b.uAmt.value = motion;
    b.uDof.value = dof;
    b.uAsp.value = this.w / this.h;
    b.uSeed.value = (t * 7.13) % 1;
    this.prev.copy(vp);
    this.pass(this.mBlur, this.blur);
    let src = this.blur;
    this.down.forEach((d, i) => {
      this.mDown.uniforms.tC.value = src.texture;
      this.mDown.uniforms.uPx.value.set(1 / src.width, 1 / src.height);
      this.mDown.uniforms.uCut.value = i ? 0 : 0.55;
      this.pass(this.mDown, d);
      src = d;
    });
    for (let i = 3; i >= 0; i--) {
      this.mUp.uniforms.tC.value = src.texture;
      this.mUp.uniforms.tB.value = this.down[i].texture;
      this.mUp.uniforms.uPx.value.set(1 / src.width, 1 / src.height);
      this.pass(this.mUp, this.up[i]);
      src = this.up[i];
    }
    const o = this.mOut.uniforms;
    o.tC.value = this.blur.texture;
    o.tB.value = src.texture;
    o.uT.value = t;
    o.uFade.value = fade;
    this.pass(this.mOut, null);
  }
}
