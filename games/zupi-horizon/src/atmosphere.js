// Linear-light procedural sky. Noise lookup is the same small, tileable texture
// as the ground weather pass. Clouds collect light on their sun-facing edges.
export const skyFragment = `
varying vec3 ray;
uniform sampler2D clouds;
uniform vec3 sun;
uniform float time,wet;
float field(vec2 p){
 return .65*texture2D(clouds,p).r+.24*texture2D(clouds,p*2.86+vec2(.17,.31)).r+.11*texture2D(clouds,p*7.9).r;
}
void main(){
 vec3 n=normalize(ray);
 float h=max(.002,n.y),s=clamp(dot(n,sun),0.,1.);
 float day=smoothstep(-.16,.14,sun.y);
 float dusk=1.-smoothstep(.06,.52,sun.y);
 float air=1.-exp(-5.4*h);
 float nearSun=pow(s,5.);
 vec3 horizon=mix(vec3(.64,.82,1.),mix(vec3(.78,.44,.28),vec3(2.9,.87,.23),nearSun),dusk);
 vec3 zenith=mix(vec3(.012,.12,.343),vec3(.026,.066,.188),dusk);
 vec3 col=mix(horizon,zenith,air);
 col=mix(col,vec3(.24,.36,.48),wet*.73);
 vec2 p=n.xz/(h+.072)*vec2(.105,.18)+vec2(.12+time*.0011,.39);
 float base=field(p);
 float density=smoothstep(.495-.133*wet,.66-.095*wet,base)*smoothstep(.006,.112,h);
 float rim=field(p+sun.xz*vec2(.013,.026));
 float lit=clamp(.65+(base-rim)*5.8-(base-.51)*2.3,0.,1.);
 vec3 high=mix(vec3(1.7,1.58,1.43),vec3(2.4,.91,.38),dusk);
 vec3 low=mix(vec3(.21,.29,.42),vec3(.22,.15,.206),dusk);
 vec3 layer=mix(low,high,lit*lit);
 layer=mix(layer,vec3(.06,.092,.146)+vec3(.34,.38,.43)*lit,wet*.83);
 float wisps=smoothstep(.53,.73,field(p*vec2(.54,2.4)+vec2(.15,time*.001)))*smoothstep(.05,.4,h);
 col=mix(col,high*.73,.35*wisps);
 col=mix(col,layer,density);
 float disc=smoothstep(.99991,.999972,s);
 vec3 sunlight=mix(vec3(1.,.84,.61),vec3(1.,.45,.135),dusk);
 col+=sunlight*(.34*pow(s,9.)+2.55*pow(s,85.)+6.6*pow(s,1024.)+disc*55.)*(1.-density*.79)*(1.-wet*.76);
 // High cirrus catches a warmer light than the lower layer.
 float streak=texture2D(clouds,p*vec2(.73,3.8)+time*.00024).r;
 col+=mix(vec3(.26,.26,.23),vec3(.54,.235,.093),dusk)*smoothstep(.49,.67,streak)
     *smoothstep(.035,.22,h)*(1.-density)*(1.-wet);
 vec3 night=vec3(.003,.009,.028)+vec3(.042,.068,.094)*exp(-h*7.);
 vec2 stars=n.xz/(h+.65)*420.;
 float cell=fract(sin(dot(floor(stars),vec2(127.1,311.7)))*43758.54);
 night+=vec3(.66,.81,.92)*smoothstep(.997,1.,cell)*(1.-smoothstep(.04,.31,length(fract(stars)-.5)))*smoothstep(.02,.4,h)*(1.-wet);
 float moon=clamp(dot(n,normalize(vec3(.81,.344,-.238))),0.,1.);
 night+=vec3(.66,.76,1.)*(smoothstep(.99980,.999845,moon)*1.95+pow(moon,95.)*.093+pow(moon,920.)*.13)*(1.-wet);
 night=mix(night,vec3(.012,.024,.044),density*.63);
 gl_FragColor=vec4(mix(night,col,day),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;

// Keep the ridges behind the actual terrain. Mineral strata, broken rock and
// aerial perspective are computed in ridge space, so camera pans remain stable.
export function stratify(mat, clouds, sun, wet, layer) {
  mat.customProgramCacheKey = () => 'ridge-v4-' + layer;
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      stones: { value: clouds },
      skySun: sun,
      raininess: wet,
      farLayer: { value: 1 - layer },
    });
    shader.vertexShader =
      'varying vec3 crag;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n crag=position;');
    shader.fragmentShader =
      'varying vec3 crag;uniform sampler2D stones;uniform vec3 skySun;uniform float raininess,farLayer;\n' +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
   float altitude=clamp(crag.y/75.,0.,1.);
   vec2 rock=vec2(atan(crag.z,crag.x)*6.3662,crag.y*.024);
   float erosion=texture2D(stones,rock*vec2(1.61,.39)).r;
   float talus=texture2D(stones,rock*vec2(2.5,4.7)+erosion*.15).r;
   float strata=texture2D(stones,crag.xz*.011+crag.y*.002).r;
   float seam=sin((crag.y+erosion*8.+talus*2.+strata*3.)*1.95);
   float slope=1.-abs(inverseTransformDirection(normal,viewMatrix).y);
   float face=clamp(.42+2.6*(erosion-.5)+1.2*(talus-.5)+.04*seam+1.5*(strata-.5),0.,1.);
   vec3 limestone=mix(vec3(.039,.042,.049),vec3(.385,.288,.199),face);
   vec3 scrub=mix(vec3(.012,.034,.034),vec3(.105,.114,.052),face);
   vec3 base=mix(scrub,limestone,smoothstep(.24,.62,slope*.21+altitude*.63+.58*(talus-.5)+.31*(strata-.5)));
   float sunlight=smoothstep(-.135,.24,skySun.y);
   float dusk=1.-smoothstep(.10,.51,skySun.y);
   float toward=max(dot(normalize(crag),skySun),0.);
   float lit=clamp(dot(inverseTransformDirection(normal,viewMatrix),skySun)*.76+.15,0.,1.);
   base*=vec3(.30,.39,.66)+vec3(1.36,1.06,.78)*lit;
   vec3 haze=mix(vec3(.235,.331,.462),vec3(.34,.244,.21),dusk);
   haze+=pow(toward,5.)*mix(vec3(.23,.265,.29),vec3(1.45,.515,.164),dusk);
   haze=mix(haze,vec3(.245,.31,.38),raininess*.81);
   vec2 canopy=vec2(rock.x*64.,crag.y*.55);
   float forest=texture2D(stones,canopy*.028).r;
   float tufts=fract(sin(dot(floor(canopy),vec2(21.33,71.72)))*4375.32);
   base*=1.-smoothstep(.43,.62,forest)*(.23+.47*tufts)*(1.-smoothstep(.64,.93,altitude));
   // Broken sunlit scarps above the tree line and mist caught in the valleys.
   float ridge=texture2D(stones,rock*vec2(12.,.98)+vec2(strata*.23,erosion*.43)).r;
   float cliff=smoothstep(.49,.74,altitude+.35*(ridge-.48)+slope*.15);
   float veins=smoothstep(.35,.68,ridge+.12*seam);
   vec3 quartz=vec3(.48,.41,.32)*(.25+.75*veins)*(.43+1.25*lit);
   base=mix(base,quartz,cliff*.72*(1.-raininess*.48));
   float floorMist=exp(-max(0.,altitude+.19*(erosion-.5))*6.);
   float fade=clamp(.23+.32*farLayer+.61*floorMist+.18*raininess,.14,.95);
   outgoingLight=mix(vec3(.006,.012,.022),mix(base,haze,fade),sunlight);
   #include <opaque_fragment>`,
      );
  };
}

// Two travelling wave trains modulate the local normal in world metres. The
// distant water blends into the fog horizon instead of tiling at the skyline.
export function swell(water, clouds, clock, daylight) {
  water.material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, { seaNoise: { value: clouds }, seconds: clock, seaNight: daylight });
    shader.vertexShader =
      'varying vec3 seaPoint;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n seaPoint=(modelMatrix*vec4(position,1.)).xyz;',
      );
    shader.fragmentShader =
      'varying vec3 seaPoint;uniform sampler2D seaNoise;uniform float seconds,seaNight;\n' +
      shader.fragmentShader
        .replace(
          '#include <normal_fragment_maps>',
          `
   #include <normal_fragment_maps>
   vec2 surfacePt=seaPoint.xz;
   vec2 waveA=surfacePt*vec2(.042,.122)+vec2(.009,-.032)*seconds;
   vec2 waveB=surfacePt*vec2(.116,.055)-vec2(.023,.021)*seconds;
   float speed=sin(dot(surfacePt,vec2(.32,1.9))+seconds*1.6);
   float ripples=texture2D(seaNoise,waveA).r-.5;
   float chop=texture2D(seaNoise,waveB).r-.5;
   float fade=1.-smoothstep(80.,490.,length(vViewPosition));
   normal=normalize(normal+mat3(viewMatrix)*vec3(.39*chop,.0,.38*ripples+.041*speed)*fade);
   `,
        )
        .replace(
          '#include <opaque_fragment>',
          `
   float nearCoast=1.-smoothstep(714.,777.,seaPoint.z+3.*speed);
   outgoingLight+=vec3(.005,.126,.107)*nearCoast*(1.-seaNight);
   #include <opaque_fragment>`,
        );
  };
}
