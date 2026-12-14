import * as T from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

// Single-pass, depth-aware resolve. This is a spatial filter, without temporal
// history or motion vectors. The HTML instruments remain at the device resolution.
const fragmentShader = `
varying vec2 vUv;
uniform sampler2D hdr,depthMap;
uniform vec2 pixel,clipRange;
uniform float motion,acuity,occlusion,flare,aspect,bloom;
uniform vec2 solar;
uniform vec3 tint;
float linearZ(vec2 uv) {
 float d=texture2D(depthMap,uv).r;
 return clipRange.x*clipRange.y/(clipRange.y-d*(clipRange.y-clipRange.x));
}
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
float obscured(float center,vec2 offset){
 float a=center-linearZ(vUv+offset);
 float b=center-linearZ(vUv-offset);
 float radius=.14+min(center,.60*30.)*.039;
 float weightA=1.-smoothstep(.42*radius,radius,abs(a));
 float weightB=1.-smoothstep(.42*radius,radius,abs(b));
 return saturate((weightA*a+weightB*b-.009)*4.5/radius);
}
vec3 glow(vec2 p){
 vec3 v=texture2D(hdr,p).rgb;
 return clamp(v-.81,0.,4.);
}
void main(){
 vec3 c=texture2D(hdr,vUv).rgb;
 vec3 n=texture2D(hdr,vUv+vec2(0.,pixel.y)).rgb;
 vec3 s=texture2D(hdr,vUv-vec2(0.,pixel.y)).rgb;
 vec3 e=texture2D(hdr,vUv+vec2(pixel.x,0.)).rgb;
 vec3 w=texture2D(hdr,vUv-vec2(pixel.x,0.)).rgb;
 vec3 lo=min(c,min(min(n,s),min(w,e))), hi=max(c,max(max(n,s),max(w,e)));
 vec3 avg=.25*(n+s+w+e);
 float edge=lum(hi-lo)/(.065+lum(hi));
 vec3 sharpen=clamp(c+(c-avg)*(.99*acuity)*(1.-edge),lo*.94,hi*1.06);
 vec2 grad=vec2(lum(s-n),lum(e-w));
 grad=grad/(.001+max(abs(grad.x),abs(grad.y)));
 vec3 along=.5*(texture2D(hdr,vUv+grad*pixel*.66).rgb+texture2D(hdr,vUv-grad*pixel*.66).rgb);
 c=mix(sharpen,clamp(along,lo,hi),.44*smoothstep(.28,.92,edge));
 float z=linearZ(vUv);
 if(occlusion>.0 && z<48.){
  float r=clamp(.19/z,2.4*pixel.y,16.*pixel.y);
  vec2 rad=vec2(r/aspect,r);
  float shade=obscured(z,rad*vec2(1.,0.))+obscured(z,rad*vec2(0.,1.));
  shade+=obscured(z,rad*vec2(.51,.51))+obscured(z,rad*vec2(-.51,.51));
  shade+=obscured(z,rad*vec2(.18,-.21))+obscured(z,rad*vec2(.21,.18));
  c*=1.-.084*occlusion*shade*(1.-smoothstep(20.,48.,z));
 }
 if(bloom>.0){
  vec3 b=vec3(0.);
  vec2 delta=vec2(.0034/aspect,.0034);
  for(int i=0;i<8;i++){
   float t=float(i)*2.399963;
   vec2 point=vUv+vec2(cos(t),sin(t))*delta*(1.+float(i)*.45);
   b+=glow(point);
  }
  c+=b*(.039*bloom);
 }
 if(flare>0.){
  vec2 toward=solar-vUv;
  float r=length(toward*vec2(aspect,1.));
  if(r<.71){
   float openness=0.;
   for(int i=0;i<10;i++){
    vec2 sampleUV=vUv+toward*(.24+.076*float(i));
    openness+=smoothstep(160.,278.,linearZ(sampleUV));
   }
   vec2 axis=solar-vec2(.5);
   float path=openness*.1;
   float halo=.092*exp(-r*4.9)+.20*exp(-r*22.);
   float glint=.055*exp(-abs(toward.y)*206.-r*7.);
   vec2 ghost=(vUv-vec2(.5)+.46*axis)*vec2(aspect,1.);
   float lens=.009*(1.-smoothstep(.054,.075,length(ghost)));
   c+=tint*flare*path*(halo+glint+lens)*smoothstep(.0,.16,.71-r);
  }
 }
 // Peripheral speed blur. Keep the vehicle, instruments and distant skyline sharp.
 if(motion>.001){
   vec2 offset=vUv-vec2(.5,.67);
   float side=smoothstep(.16,.38,abs(offset.x))*smoothstep(-.09,.24,-offset.y);
   if(side>.001){
     vec2 stride=offset*(side*.012*motion);
     vec3 blur=vec3(0.);
     for(int i=1;i<=3;i++)blur+=texture2D(hdr,vUv+stride*float(i)).rgb+texture2D(hdr,vUv-stride*float(i)).rgb;
     c=mix(c,blur/6.,side*motion*.88);
   }
 }
 // Slight split toning, preserving neutral midtones and headlamp highlights.
 vec2 xy=vUv-.5;
 float light=lum(c);
 c*=mix(vec3(.91,.988,1.086),vec3(1.055,1.017,.988),smoothstep(.012,.43,light));
 c*=1.-.65*pow(dot(xy,xy),1.75);
 c+=vec3(.0012,.0019,.0034);
 gl_FragColor=vec4(max(c,vec3(0.)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
export function film(renderer) {
  const float = renderer.extensions.has('EXT_color_buffer_float');
  const size = new T.Vector2(),
    dir = new T.Vector3(),
    projected = new T.Vector3();
  const u = {
    hdr: { value: null },
    depthMap: { value: null },
    pixel: { value: new T.Vector2() },
    clipRange: { value: new T.Vector2() },
    aspect: { value: 1 },
    motion: { value: 0 },
    acuity: { value: 0.55 },
    flare: { value: 0 },
    occlusion: { value: 1 },
    bloom: { value: 0 },
    solar: { value: new T.Vector2() },
    tint: { value: new T.Color() },
  };
  let target = null;
  const material = new T.ShaderMaterial({
    uniforms: u,
    depthTest: false,
    depthWrite: false,
    vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader,
  });
  const quad = new FullScreenQuad(material);
  function release() {
    if (!target) return;
    target.dispose();
    target = null;
    u.hdr.value = u.depthMap.value = null;
  }
  function render(world, camera, settings, env, sceneScale, speed = 0) {
    const scene = world.scene;
    renderer.getDrawingBufferSize(size);
    const scale = Math.min(1, Math.max(0.55, Number(sceneScale) || 1));
    const w = Math.max(1, Math.round(size.x * scale)),
      h = Math.max(1, Math.round(size.y * scale));
    if (!target) {
      target = new T.WebGLRenderTarget(w, h, {
        type: float ? T.HalfFloatType : T.UnsignedByteType,
        depthTexture: new T.DepthTexture(w, h, T.UnsignedIntType),
      });
      u.hdr.value = target.texture;
      u.depthMap.value = target.depthTexture;
    }
    if (target.width !== w || target.height !== h) target.setSize(w, h);
    u.pixel.value.set(1 / w, 1 / h);
    u.aspect.value = camera.aspect;
    u.clipRange.value.set(camera.near, camera.far);
    u.motion.value = settings.motionBlur ? T.MathUtils.smoothstep(speed, 11, 45) : 0;
    u.acuity.value = settings.detailStrength ?? 0.58;
    u.occlusion.value = settings.contactShadows ? 1 : 0;
    u.bloom.value = settings.bloom ? 1 : 0;
    const sun = world.sun;
    dir.subVectors(sun.position, sun.target.position).normalize();
    u.tint.value.copy(sun.color);
    camera.updateMatrixWorld();
    projected.copy(camera.position).addScaledVector(dir, 300).project(camera);
    u.solar.value.set(projected.x * 0.5 + 0.5, projected.y * 0.5 + 0.5);
    u.flare.value =
      settings.sunRays && projected.z < 1 && Math.abs(projected.x) < 1.07 && Math.abs(projected.y) < 1.07
        ? T.MathUtils.smoothstep(dir.y, 0.0, 0.14) * (1 - env.wet * 0.9)
        : 0;
    try {
      renderer.setRenderTarget(target);
      renderer.render(scene, camera);
    } finally {
      renderer.setRenderTarget(null);
    }
    quad.render(renderer);
  }
  return {
    render,
    release,
    dispose() {
      release();
      material.dispose();
      quad.dispose();
    },
  };
}
