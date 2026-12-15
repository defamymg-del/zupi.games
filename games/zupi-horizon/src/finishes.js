import * as T from 'three';
import { painted, rng, noise } from './materials.js';

// A single channel per material at the festival. Road coordinates in metres,
// transverse/longitudinal. By painting in the asphalt shader, the marks follow
// elevations, shadows, surface grain and puddles without depth fighting.
export function gridMap() {
  const random = rng(215);
  const map = painted(512, 2048, (g, w, h) => {
    g.fillStyle = 'black';
    g.fillRect(0, 0, w, h);
    g.translate(256, 0);
    g.scale(32, 32);
    g.fillStyle = '#ff0000';
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 24; i++) if ((i + j) % 2 === 0) g.fillRect(-6 + i * 0.5, 4 + j * 0.5, 0.5, 0.5);
    for (const s of [-1, 1]) {
      for (let i = 0; i < 8; i++) {
        const z = 8.2 + i * 7.1 + (s === 1 ? 2 : 0);
        const x = s * 3.0;
        g.fillStyle = '#ed0000';
        g.fillRect(x - 1.28, z, 2.56, 0.127);
        for (const side of [-1, 1]) g.fillRect(x + side * 1.22 - 0.06, z, 0.12, 0.87);
        g.fillStyle = '#00f000';
        g.fillRect(x - 0.86, z + 0.29, 1.72, 0.079);
        g.font = 'bold .78px sans-serif';
        g.textAlign = 'center';
        g.fillStyle = '#db0000';
        g.fillText(String(i * 2 + (s === 1 ? 2 : 1)).padStart(2, '0'), x, z - 0.34);
      }
      for (let j = 0; j < 25; j++) {
        g.fillStyle = j % 2 ? '#00ff00' : '#dd0000';
        g.fillRect(s * 6.28 - 0.094, 1.3 + 2.42 * j, 0.188, 2.4);
      }
    }
    // Channel B contains old, fading rubber streaks. Keep real-time tyre
    // trails independent from this permanent wear layer.
    g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 19; i++) {
      const x = (random() > 0.5 ? 1 : -1) * (2.1 + random() * 1.28),
        y = 5 + random() * 58;
      const drift = random() * 3 - 1.5,
        l = random() * 25 + 6;
      for (const side of [-1, 1])
        for (let n = 0; n < 6; n++) {
          const start = x + side * 0.79 + 0.043 * n;
          const fade = g.createLinearGradient(0, y, 0, y - l);
          fade.addColorStop(0, '#0000ff00');
          fade.addColorStop(0.24, '#0000ff48');
          fade.addColorStop(0.61, '#0000ff74');
          fade.addColorStop(1, '#0000ff00');
          g.strokeStyle = fade;
          g.lineWidth = 0.024 + random() * 0.021;
          g.beginPath();
          g.moveTo(start, y);
          g.quadraticCurveTo(start, y - l * 0.62, start + drift, y - l);
          g.stroke();
        }
    }
  });
  map.colorSpace = T.NoColorSpace;
  map.wrapS = map.wrapT = T.ClampToEdgeWrapping;
  map.flipY = false;
  return map;
}

export function verge(mat, clouds, earth) {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.groundVariation = { value: clouds };
    shader.uniforms.sand = { value: earth };
    shader.vertexShader =
      'varying vec3 land;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nland=position;');
    shader.fragmentShader =
      'varying vec3 land;uniform sampler2D groundVariation,sand;\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
     vec2 ground=land.xz;
     float m=texture2D(groundVariation,ground*.018).r;
     float div=texture2D(groundVariation,ground*.103).r;
     vec3 nearGrass=texture2D(map,vMapUv).rgb;
     vec3 broad=texture2D(map,mat2(.8,-.6,.6,.8)*ground*.054).rgb;
     vec3 dirt=texture2D(sand,ground*.171).rgb;
     float dunes=smoothstep(632.,655.,land.z+14.*(m-.5));
     float bare=smoothstep(.625,.85,m*.63+.37*div);
     vec3 meadow=mix(nearGrass,broad,.16+.52*m)*mix(vec3(.83,.99,.68),vec3(1.38,1.11,1.),div);
     float fields=texture2D(groundVariation,ground*.0036).r;
     float tract=smoothstep(.39,.61,fields+.25*(m-.5));
     float rows=sin(dot(ground,vec2(.45,1.23))+4.*div+9.*fields)*.5+.5;
     meadow*=mix(vec3(.69,.98,.79),vec3(1.48,1.31,.84),tract)*(.95+.09*rows);
     diffuseColor.rgb*=mix(meadow,mix(dirt,vec3(.69,.53,.32),dunes*.63),max(bare*.83,dunes));
   `,
      );
  };
}

// Staggered rows of diamond-shaped palm leaf scars with fibrous highlights.
export function palmBark() {
  const f = noise(435),
    r = rng(826);
  return painted(256, 512, (g, w, h) => {
    const raw = g.createImageData(w, h);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const u = x / w,
          v = y / h;
        const irregular = f(u * 16, v * 16, 16);
        const a = u * 6 + v * 11 + 0.19 * irregular,
          b = u * 6 - v * 11 + 0.19 * irregular;
        const t = a - Math.floor(a),
          s = b - Math.floor(b);
        const pits = Math.min(t, s, 1 - t, 1 - s);
        const lum =
          91 +
          36 * irregular +
          24 * f(u * 128, v * 8, 128) +
          29 * (r() - 0.5) -
          55 * Math.exp(-21 * pits) +
          32 * (s + t - 0.57) +
          31 * Math.exp(-1700 * (pits - 0.09) ** 2);
        raw.data.set([lum * 1.16, lum * 0.91, lum * 0.678, 255], 4 * (y * w + x));
      }
    g.putImageData(raw, 0, 0);
  });
}
export function glazing() {
  return painted(512, 512, (g, w, h) => {
    const r = rng(799);
    for (let i = 0; i < 4; i++) {
      const x = i * 128;
      const c = g.createLinearGradient(0, 0, 0, h);
      for (const [t, col] of [
        [0, '#131e29'],
        [0.065, '#597487'],
        [0.43, '#9bafbb'],
        [0.56, '#515d60'],
        [0.565, '#354845'],
        [0.73, '#16262a'],
        [1, '#384149'],
      ])
        c.addColorStop(t, col);
      g.fillStyle = c;
      g.fillRect(x, 0, 128, h);
      g.fillStyle = 'rgba(6,23,36,' + r() * 0.44 + ')';
      g.fillRect(x, 0, 128, h);
      for (let j = 0; j < 3; j++) {
        g.fillStyle = '#ffedbe45';
        g.fillRect(x + 16, 31 + j * 19, 87, 3);
      }
      for (let j = 0; j < 18; j++) {
        g.fillStyle = '#101b2380';
        g.fillRect(x + r() * 124, 277 + r() * 36, 3 + r() * 8, 119);
      }
      g.fillStyle = '#151c22';
      g.fillRect(x, 0, 6, h);
      g.fillRect(x, 133, 128, 8);
      g.fillRect(x, 428, 128, 12);
      g.fillStyle = '#b8c6c1';
      g.fillRect(x + 6, 0, 1.8, h);
      g.fillRect(x, 141, 128, 2);
    }
  });
}

// A small seamless mask in body space: RG = bead slope, B = paint flakes,
// A = droplet coverage. One shared map for all user cars, never for traffic.
export function clearcoatMap() {
  const n = 256,
    pixels = new Uint8Array(n * n * 4),
    rand = rng(881);
  for (let i = 0; i < pixels.length; i += 4) {
    pixels[i] = pixels[i + 1] = 128;
    pixels[i + 2] = Math.floor(rand() * 256);
  }
  for (let k = 0; k < 1230; k++) {
    const x = rand() * n,
      y = rand() * n,
      r = 0.45 + 3.1 * rand() ** 3;
    for (let j = Math.floor(y - r); j <= y + r; j++)
      for (let i = Math.floor(x - r); i <= x + r; i++) {
        const dx = (i - x) / r,
          dy = (j - y) / r,
          v = dx * dx + dy * dy;
        if (v >= 1) continue;
        const a = ((j & 255) * 256 + (i & 255)) * 4;
        pixels[a] = 128 + 121 * dx;
        pixels[a + 1] = 128 + 121 * dy;
        pixels[a + 3] = 255 * Math.min(1, (1 - v) * 4);
      }
  }
  const tex = new T.DataTexture(pixels, n, n);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.generateMipmaps = true;
  tex.minFilter = T.LinearMipmapLinearFilter;
  tex.magFilter = T.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
export function rubber() {
  const map = painted(512, 256, (g, w, h) => {
    const r = rng(117);
    g.fillStyle = '#24262b';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 11000; i++) {
      g.fillStyle = i % 2 ? '#53535a44' : '#03040966';
      g.fillRect(w * r(), h * r(), 2 * r() + 1, 1);
    }
    for (const y of [118, 124, 132, 138]) {
      g.fillStyle = '#505053';
      g.fillRect(0, y - 1, w, 1);
      g.fillStyle = '#08090b';
      g.fillRect(0, y, w, 2);
    }
    for (let x = -32; x <= w + 32; x += 16)
      for (const d of [-1, 1]) {
        g.beginPath();
        g.moveTo(x, 128 + d * 2);
        g.lineTo(x + 7, 128 + d * 10);
        g.lineTo(x + 9, 128 + d * 23);
        g.lineTo(x + 15, 128 + d * 32);
        g.lineWidth = 2;
        g.strokeStyle = '#09090b';
        g.stroke();
      }
  });
  map.repeat.x = 2;
  map.offset.y = 1 / 9;
  return new T.MeshStandardMaterial({ map, roughness: 0.79, bumpMap: map, bumpScale: 0.0018 });
}
