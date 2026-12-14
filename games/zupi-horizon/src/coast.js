import * as T from 'three';
import { noise } from './materials.js';
export function horizon(scene, clouds, economy) {
  const sun = { value: new T.Vector3(1, 0.4, 0.4) },
    time = { value: 0 },
    wet = { value: 0 };
  const sky = new T.Mesh(
    new T.SphereGeometry(480, 40, 22),
    new T.ShaderMaterial({
      uniforms: { sun, time, wet, clouds: { value: clouds } },
      depthWrite: false,
      side: T.BackSide,
      vertexShader: `
  varying vec3 ray;
  void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,
      fragmentShader: `
   varying vec3 ray;
   uniform sampler2D clouds;
   uniform vec3 sun;
   uniform float wet,time;
   void main(){
    vec3 n=normalize(ray);
    float h=max(.001,n.y),s=max(0.,dot(n,sun));
    float day=smoothstep(-.15,.22,sun.y);
    float evening=(1.-smoothstep(.0,.51,abs(sun.y)))*day;
    vec3 edge=mix(vec3(.71,.81,.9),vec3(1.,.51,.22),evening);
    vec3 blue=mix(vec3(.016,.143,.352),vec3(.132,.126,.283),evening);
    vec3 col=mix(edge,blue,1.-exp(-h*4.5));
    col=mix(vec3(.003,.009,.026)+.017*exp(-h*5.),col,day);
    vec2 uv=n.xz/(h+.028)*vec2(.058,.096)+vec2(time*.00085,.22);
    float cover=texture2D(clouds,uv).r+.26*texture2D(clouds,uv*3.4).r;
    float layer=smoothstep(.64-wet*.35,.87-wet*.38,cover)*smoothstep(.004,.15,h);
    vec3 cloud=mix(vec3(1.33,1.32,1.29),vec3(.39,.46,.58),smoothstep(.82,1.22,cover));
    cloud*=mix(vec3(1.),vec3(1.1,.56,.31),evening);
    col=mix(col,cloud*(day+.028),.85*layer);
    col+=vec3(1.,.71,.42)*(pow(s,7.)*.28+pow(s,90.)*1.1+pow(s,1600.)*4.+smoothstep(.99991,.99998,s)*9.)*day*(1.-layer*.79);
    col=mix(col,vec3(.204,.247,.304)*(day+.047),wet*.73);
    gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }
  `,
    }),
  );
  sky.renderOrder = -20;
  scene.add(sky);
  const f = noise(134);
  const ridges = [];
  // Parallax across two continuous, irregular ridgelines beyond the playable area.
  for (let layer = 0; layer < 2; layer++) {
    const p = [],
      ix = [],
      colors = [],
      steps = economy ? 276 : 560,
      bands = economy ? 7 : 14;
    for (let i = 0; i <= steps; i++) {
      let a = (i / steps) * Math.PI * 2,
        dx = Math.sin(a),
        dz = Math.cos(a);
      let nx = dx * 4 + layer * 31,
        nz = dz * 4;
      const seaGap = T.MathUtils.smoothstep(dz, 0.32, 0.78);
      const peak =
        (1 - seaGap) *
        ((layer ? 32 : 53) +
          f(nx, nz) * 45 +
          f(nx * 4, nz * 4) * 16 +
          f(nx * 15, nz * 15) * 6 +
          f(nx * 34, nz * 34) * 2);
      for (let j = 0; j <= bands; j++) {
        const t = j / bands,
          noise = f(nx * 5 + t, nz * 5 + t),
          r = 287 + t * 150 + noise * 15 + f(nx * 18, nz * 18 + t * 9) * 7;
        const elevation =
          -11 * (1 - t) +
          peak * t +
          Math.sin(Math.PI * t) *
            (noise * 15 + f(nx * 12 + t * 2, nz * 12 - t * 2) * 6 + f(nx * 24 + t * 6, nz * 24) * 2.1);
        p.push(dx * r, elevation, dz * r);
        const color = new T.Color(layer ? '#4f5c52' : '#6d787c').lerp(
          new T.Color('#c7af91'),
          Math.max(0, noise * 0.63 + t - 0.88),
        );
        colors.push(color.r, color.g, color.b);
        if (i && j) {
          const k = i * (bands + 1) + j;
          ix.push(k - bands - 2, k - 1, k, k - bands - 2, k, k - bands - 1);
        }
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(p, 3));
    geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
    geo.setIndex(ix);
    geo.computeVertexNormals();
    const mat = new T.MeshLambertMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      fog: false,
      depthWrite: false,
    });
    const m = new T.Mesh(geo, mat);
    m.renderOrder = -19 + layer;
    scene.add(m);
    ridges.push(m);
  }
  return function update(camera, dir, t, rain, day) {
    sky.position.copy(camera.position);
    sun.value.copy(dir);
    time.value = t;
    wet.value = rain;
    ridges.forEach((m, i) => {
      m.position.copy(camera.position);
      m.position.x -= camera.position.x * (0.064 + 0.073 * i);
      m.position.z -= camera.position.z * (0.064 + 0.073 * i);
      m.position.y -= camera.position.y * 0.18;
      m.material.emissive
        .setRGB(0.17, 0.206, 0.245)
        .multiplyScalar((day + 0.037) * (i ? 0.63 : 1.28) + rain * 0.09);
    });
  };
}
