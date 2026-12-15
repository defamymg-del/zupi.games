import { gridMap, clearcoatMap } from './finishes.js';
import * as T from 'three';
import { rideHeight } from './world.js';
import { painted, rng } from './materials.js';

// A shared packed map for the aggregate normal, grit and fine road wear.
// Tiny stones stay in world space even when a ribbon changes orientation.
function aggregate() {
  const r = rng(981);
  const t = painted(256, 256, (g, w, h) => {
    const data = g.createImageData(w, h),
      gravel = Float32Array.from({ length: w * h }, () => r() ** 1.8);
    const at = (x, y) => gravel[(x & 255) + 256 * (y & 255)];
    for (let i = 0; i < w * h; i++) {
      const x = i % w,
        y = i >> 8;
      data.data.set(
        [
          128 + 121 * (at(x - 1, y) - at(x + 1, y)),
          128 + 121 * (at(x, y - 1) - at(x, y + 1)),
          55 + 197 * gravel[i],
          255,
        ],
        4 * i,
      );
    }
    g.putImageData(data, 0, 0);
  });
  t.colorSpace = T.NoColorSpace;
  return t;
}
export function roadFinish(mat, clouds) {
  const detail = aggregate();
  const u = {
    sunDir: { value: new T.Vector3() },
    darkness: { value: 0 },
    lampMap: { value: null },
    wetLevel: { value: 0 },
    elapsed: { value: 0 },
    grit: { value: detail },
    raceGrid: { value: gridMap() },
    pools: { value: clouds },
    mirrorFrame: { value: null },
    mirrorVP: { value: new T.Matrix4() },
    mirrorOn: { value: 0 },
    plane: { value: new T.Vector4(0, 1, 0, 0) },
  };
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, u);
    shader.vertexShader =
      'varying vec3 pavement;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\npavement=(modelMatrix*vec4(position,1.)).xyz;',
      );
    shader.fragmentShader =
      `
   varying vec3 pavement;
   uniform sampler2D grit,pools,mirrorFrame,lampMap,raceGrid;uniform float darkness; uniform vec3 sunDir;
   uniform mat4 mirrorVP;
   uniform vec4 plane;
   uniform float wetLevel,elapsed,mirrorOn;
   ` +
      shader.fragmentShader
        .replace(
          '#include <map_fragment>',
          `
    #include <map_fragment>
    vec2 p=pavement.xz;
    float dist=length(vViewPosition);
    float detailFade=1.-smoothstep(8.,45.,dist);
    vec3 chips=texture2D(grit,p*.57).rgb;
    float weather=texture2D(pools,p*vec2(.107,.088)).r;
    float mask=texture2D(pools,p*vec2(.027,.043)).r*.75+weather*.25;
    float puddle=smoothstep(.43,.58,mask+.025*(chips.b-.5))*wetLevel;
    float grain=(chips.b-.48)*detailFade;
    float albedo=1.+grain*.39+(weather-.5)*.36;
    vec2 gridUV=vec2(.5+(p.y-420.-.029*(p.x+100.))/16.,(-p.x-50.)/64.);
    vec3 inlay=texture2D(raceGrid,clamp(gridUV,.0,1.)).rgb;
    inlay*=smoothstep(.0,.018,min(gridUV.y,1.-gridUV.y));
    float ink=smoothstep(.21,.57,.53+grain+.69*(weather-.5));
    float stripe=clamp(inlay.r+inlay.g,0.,1.)*(.38+.53*ink);
    vec3 pigment=mix(vec3(.64,.62,.56),vec3(.48,.72,.063),inlay.g);
    diffuseColor.rgb=mix(diffuseColor.rgb,pigment,stripe)*(1.-.53*inlay.b);
    float wheel=abs(abs(vMapUv.x-.5)-.25)-.071;
    float roll=exp(-2650.*wheel*wheel)*(.65+.35*weather);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.192,.164,.145),.14*(1.-wetLevel));
    diffuseColor.rgb*=albedo*(1.-puddle*.33)*(1.-roll*.09);

   `,
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(roughnessFactor+.23*grain+(weather-.5)*.31-puddle*.31-.094*roll-.071*inlay.b+.073*stripe,.085,.93);
   `,
        )
        .replace(
          '#include <normal_fragment_maps>',
          `
    #include <normal_fragment_maps>
    vec2 bump=(chips.xy-.5)*(.143-.118*puddle)*detailFade;
    normal=normalize(normal+mat3(viewMatrix)*vec3(bump.x,0.,bump.y));
   `,
        )
        .replace(
          '#include <opaque_fragment>',
          `
    vec3 eyeDir=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
    vec3 bounced=reflect(-eyeDir,inverseTransformDirection(normal,viewMatrix));
    float lobe=pow(max(0.,dot(bounced,sunDir)),10.);
    float grazing=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.);
    float glow=(.015+.45*lobe)*grazing*(1.-wetLevel)*smoothstep(.0,.32,sunDir.y);
    outgoingLight+=vec3(1.,.84,.64)*glow*(.85+.22*weather)*smoothstep(.07,.34,dot(outgoingLight,vec3(.33)));
    float horizonWear=smoothstep(9.,68.,dist);
    outgoingLight*=1.-horizonWear*.58*(1.-wetLevel);
    vec2 district=vec2(pavement.x/400.+.5,(pavement.z-410.)/100.+.5);
    float lamp=texture2D(lampMap,clamp(district,vec2(.0),vec2(1.))).r;
    outgoingLight+=darkness*vec3(1.,.724,.38)*lamp*(diffuseColor.rgb*2.22+.012);
    if(mirrorOn>.0){
     vec4 coord=mirrorVP*vec4(pavement,1.);
     vec2 suv=.5+.5*coord.xy/max(.01,coord.w);
     float edge=min(min(suv.x,suv.y),min(1.-suv.x,1.-suv.y));
     float span=abs(dot(vec4(pavement,1.),plane));
     float factor=mirrorOn*smoothstep(0.,.04,edge)*(1.-smoothstep(.15,1.55,span))*(1.-smoothstep(28.,78.,dist));
     vec2 ripple=texture2D(pools,p*.44+vec2(.008*elapsed,.021*elapsed)).gr-.5;
     vec2 uv=suv+(ripple*.014+bump*.34)*vec2(.36,1.28);
     float spread=.0018+.014*(1.-puddle);
     vec3 reflectCol=texture2D(mirrorFrame,uv).rgb*.5;
     reflectCol+=.25*(texture2D(mirrorFrame,uv+vec2(.0008,spread)).rgb+texture2D(mirrorFrame,uv-vec2(.0008,spread)).rgb);
     float f=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
     outgoingLight=mix(outgoingLight,reflectCol,clamp(factor*(.068+.41*f+.28*puddle)*(1.-.46*stripe),0.,.84));
    }
    #include <opaque_fragment>
   `,
        );
  };
  return {
    u,
    dispose() {
      detail.dispose();
      u.raceGrid.value.dispose();
    },
  };
}

// Reflect the active camera across the road's local tangent plane. The result
// fades with curvature. Ground geometry is excluded from this auxiliary pass.
export function roadMirror() {
  const eye = new T.PerspectiveCamera(),
    forward = new T.Vector3(),
    v = new T.Vector3(),
    n = new T.Vector3();
  const plane = new T.Plane(),
    vp = new T.Matrix4();
  let target,
    prev = -10;
  function update(renderer, world, camera, car, wet, mode, time) {
    const u = world.surface.u;
    u.mirrorOn.value = 0;
    if (mode === 'low' || wet < 0.06) return;
    const w = mode === 'medium' ? 480 : mode === 'high' ? 704 : 960,
      h = Math.min(1536, Math.max(1, Math.round(w / camera.aspect)));
    if (!target) target = new T.WebGLRenderTarget(w, h);
    if (target.width !== w || target.height !== h) {
      target.setSize(w, h);
      prev = -10;
    }
    if (time - prev >= (mode === 'medium' ? 0.045 : 0.023) || time < prev) {
      prev = time;
      const { x, z } = car,
        y = rideHeight(x, z);
      n.set(
        rideHeight(x - 1, z) - rideHeight(x + 1, z),
        2,
        rideHeight(x, z - 1) - rideHeight(x, z + 1),
      ).normalize();
      plane.setFromNormalAndCoplanarPoint(n, v.set(x, y, z));
      u.plane.value.set(n.x, n.y, n.z, plane.constant);
      camera.updateMatrixWorld();
      eye.position.copy(camera.position).addScaledVector(n, -2 * plane.distanceToPoint(camera.position));
      camera.getWorldDirection(forward).reflect(n);
      eye.up.set(0, 1, 0).applyQuaternion(camera.quaternion).reflect(n);
      eye.lookAt(v.copy(eye.position).add(forward));
      eye.projectionMatrix.copy(camera.projectionMatrix);
      // Overscan leaves enough coverage for distortion near the screen borders.
      eye.projectionMatrix.elements[0] *= 0.89;
      eye.projectionMatrix.elements[5] *= 0.89;
      eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert();
      eye.updateMatrixWorld();
      vp.multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse);
      u.mirrorVP.value.copy(vp);
      const previous = renderer.getRenderTarget(),
        shadows = renderer.shadowMap.autoUpdate;
      const visibility = world.ground.map((m) => m.visible);
      try {
        world.ground.forEach((m) => (m.visible = false));
        renderer.shadowMap.autoUpdate = false;
        renderer.setRenderTarget(target);
        renderer.render(world.scene, eye);
      } finally {
        world.ground.forEach((m, i) => (m.visible = visibility[i]));
        renderer.setRenderTarget(previous);
        renderer.shadowMap.autoUpdate = shadows;
      }
    }
    u.mirrorFrame.value = target.texture;
    u.mirrorOn.value = T.MathUtils.smoothstep(wet, 0.055, 0.92);
  }
  return {
    update,
    dispose() {
      target?.dispose();
    },
  };
}

function carFinish(mat, probe, glass) {
  mat.customProgramCacheKey = () => (glass ? 'horizon-window-v5' : 'horizon-varnish-v5');
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      localSky: probe.sky,
      localWeight: probe.weight,
      coatGrain: probe.detail,
      coatRain: probe.rain,
    });
    shader.vertexShader =
      'varying vec3 panelPosition;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\npanelPosition=position;',
      );
    shader.fragmentShader =
      'varying vec3 panelPosition;uniform sampler2D coatGrain;uniform samplerCube localSky;uniform float localWeight,coatRain;\n' +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
    if(localWeight>.001){
     vec2 localUV=vec2(panelPosition.x+.57*panelPosition.y,panelPosition.z-.92*panelPosition.y)*1.61;
     vec4 finish=texture2D(coatGrain,localUV);
     float fade=1.-smoothstep(3.,10.,length(vViewPosition));
     float bead=finish.a*coatRain*fade;
     vec2 facet=(finish.rg-.5)*bead;
     vec3 clearNormal=normalize(normal+vec3(facet*.91,0.));
     vec3 glance=normalize(vViewPosition);
     vec3 worldRay=inverseTransformDirection(reflect(-glance,clearNormal),viewMatrix);
     float fres=pow(1.-clamp(dot(glance,normal),0.,1.),4.);
     float clear=${glass ? '1.' : '1.-smoothstep(.22,.68,roughnessFactor)'};
     vec3 nearColour=textureCube(localSky,worldRay).rgb;
     float strength=localWeight*clear*${glass ? '(.42+.40*fres)' : '(.15+.55*fres)'};
     float fleck=(finish.b-.5)*fade*clear;
     outgoingLight*=1.+fleck*.38;
     outgoingLight=outgoingLight*(1.-strength*.7)+nearColour*strength*1.3;
     outgoingLight+=nearColour*(.27*bead+max(.0,facet.y)*1.8);
     outgoingLight*=1.-.39*max(.0,-facet.y);
    }
    #include <opaque_fragment>
  `,
      );
  };
}

// Keep the expensive convolution for the static probe only. Capture the local
// surroundings for the sharp clear coat, amortising updates over six frames.
export function bodyProbe() {
  const sky = { value: null },
    detail = { value: null },
    rain = { value: 0 },
    weight = { value: 0 };
  let target,
    cube,
    vehicle,
    ready = false,
    index = 0,
    next = 0,
    lastX = Infinity,
    lastZ = Infinity,
    lastLight = -1;
  function update(renderer, world, model, car, settings, time, env, photo) {
    weight.value = 0;
    if (settings.quality === 'low' || !settings.reflections || car.interior) return;
    detail.value ??= clearcoatMap();
    rain.value = env.wet;
    const size = settings.quality === 'medium' ? 96 : settings.quality === 'high' ? 144 : 224;
    if (!target || target.width !== size) {
      target?.dispose();
      target = new T.WebGLCubeRenderTarget(size, { generateMipmaps: false, minFilter: T.LinearFilter });
      cube = new T.CubeCamera(0.32, 750, target);
      cube.coordinateSystem = renderer.coordinateSystem;
      cube.updateCoordinateSystem();
      sky.value = target.texture;
      lastX = Infinity;
      ready = false;
      index = 0;
    }
    if (vehicle !== model) {
      vehicle = model;
      for (const mat of [model.paint, model.glass]) {
        carFinish(mat, { sky, weight, detail, rain }, mat === model.glass);
        mat.needsUpdate = true;
      }
    }
    const jump = Math.hypot(car.x - lastX, car.z - lastZ);
    const light = env.hour + env.wet * 5;
    if (
      index !== 0 ||
      jump > 22 ||
      (time >= next && (jump > 1.3 || Math.abs(lastLight - light) > 0.08 || time - next > 1.35))
    ) {
      const full = photo && (!ready || jump > 22);
      if (jump > 22 && !full) {
        index = 0;
        ready = false;
      }
      if (index === 0 || full) {
        lastX = car.x;
        lastZ = car.z;
        lastLight = light;
        cube.position.set(car.x, car.y + 0.37, car.z);
        cube.updateMatrixWorld(true);
      }
      const old = renderer.getRenderTarget(),
        shadows = renderer.shadowMap.autoUpdate;
      const mirror = world.surface.u.mirrorOn.value;
      try {
        model.root.visible = false;
        renderer.shadowMap.autoUpdate = false;
        world.surface.u.mirrorOn.value = 0;
        if (full) {
          cube.update(renderer, world.scene);
          index = 0;
        } else {
          renderer.setRenderTarget(target, index);
          renderer.render(world.scene, cube.children[index]);
          index = (index + 1) % 6;
        }
        if (index === 0) ready = true;
        next = time + (size === 96 ? 0.13 : 0.028);
      } finally {
        renderer.setRenderTarget(old);
        model.root.visible = true;
        renderer.shadowMap.autoUpdate = shadows;
        world.surface.u.mirrorOn.value = mirror;
      }
    }
    weight.value = ready ? 1 : 0;
  }
  return {
    weight,
    update,
    dispose() {
      detail.value?.dispose();
      target?.dispose();
    },
  };
}
