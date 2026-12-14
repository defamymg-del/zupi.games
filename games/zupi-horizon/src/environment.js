import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {Sky} from 'three/addons/objects/Sky.js';
import {height,rawHeight,roads,nearest,SIZE,TILE,obstacles,POI} from './world.js';
export function environment(renderer){
 const scene=new T.Scene();scene.background=new T.Color('#accadc');scene.fog=new T.FogExp2('#accadc',.0013);
 const staticMeshes=[];const sky=new Sky();sky.scale.setScalar(9000);scene.add(sky);sky.material.uniforms.sunPosition.value.set(.6,.5,-.4);sky.material.uniforms.turbidity.value=4.2;sky.material.uniforms.rayleigh.value=2.1;sky.material.uniforms.mieCoefficient.value=.009;sky.material.uniforms.mieDirectionalG.value=.84;
 const sun=new T.DirectionalLight('#fff0d6',3.3);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);sun.shadow.camera.left=-55;sun.shadow.camera.right=55;sun.shadow.camera.top=55;sun.shadow.camera.bottom=-55;sun.shadow.camera.near=1;sun.shadow.camera.far=240;sun.shadow.normalBias=.08;sun.shadow.bias=-.0002;scene.add(sun,sun.target);
 const ambient=new T.HemisphereLight('#cfebff','#575539',1.8);scene.add(ambient);
 let randomSeed=7881;const rand=()=>((randomSeed=Math.imul(randomSeed,1664525)+1013904223>>>0)/4294967296);
 function texture(type){
 const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
 g.fillStyle=type==='road'?'#484c51':type==='earth'?'#b49a6c':'#7b8b52';g.fillRect(0,0,256,256);
 for(let i=0;i<14000;i++){let x=rand()*256,y=rand()*256;g.fillStyle=i%2?'#ffffff19':'#06121c2b';g.fillRect(x,y,type==='grass'?1:1+rand()*2,1+rand()*2)}
 for(let i=0;i<220;i++){g.fillStyle='#061b1710';g.beginPath();g.ellipse(rand()*256,rand()*256,3+rand()*13,2+rand()*5,rand()*6.2,0,7);g.fill()}
 const map=new T.CanvasTexture(c);map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(type==='road'?1:20,type==='road'?1:20);map.colorSpace=T.SRGBColorSpace;map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return map
 }
 const groundMap=texture('grass'),earthMap=texture('earth'),roadMap=texture('road');
 const landMat=new T.MeshStandardMaterial({map:groundMap,vertexColors:true,roughness:.95});
 const asphalt=new T.MeshStandardMaterial({map:roadMap,color:'#8d969b',roughness:.78,metalness:.06});
 const dirt=new T.MeshStandardMaterial({map:earthMap,color:'#c5a475',roughness:.98});
 const marking=new T.MeshBasicMaterial({color:'#eadcc0'}),curb=new T.MeshStandardMaterial({color:'#b1ada1',roughness:.95});
 function ribbon(pts,width,mat,offset=0,yoff=.055){
 let p=[],uv=[],ix=[];
 for(let i=0;i<pts.length;i++){
 const prev=pts[Math.max(0,i-1)],next=pts[Math.min(pts.length-1,i+1)],dx=next[0]-prev[0],dz=next[1]-prev[1],l=Math.hypot(dx,dz)||1;
 for(let s of [-1,1]){let x=pts[i][0]+(-dz/l)*(s*width/2+offset),z=pts[i][1]+(dx/l)*(s*width/2+offset);p.push(x,height(x,z)+yoff,z);uv.push(s===-1?0:1,i*.5)}
 if(i){let a=(i-1)*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals();
 const m=new T.Mesh(geo,mat);m.receiveShadow=true;scene.add(m);staticMeshes.push(m);return m
 }
 for(const r of roads){
 ribbon(r.pts,r.width+2.5,dirt,0,.025);ribbon(r.pts,r.width,r.kind==='dirt'?dirt:asphalt);
 if(r.kind==='asphalt'){ribbon(r.pts,.12,marking,-r.width/2+.4,.07);ribbon(r.pts,.12,marking,r.width/2-.4,.07);
 for(let i=0;i<r.pts.length-1;i+=3)ribbon(r.pts.slice(i,i+2),.12,marking,0,.075)}
 }
 const water=new T.Mesh(new T.PlaneGeometry(5000,3500,40,25),new T.MeshStandardMaterial({color:'#126e89',roughness:.22,metalness:.57,transparent:true,opacity:.96}));water.rotation.x=-Math.PI/2;water.position.set(0,-.8,2350);scene.add(water);
 const leafMat=new T.MeshStandardMaterial({color:'#46653c',roughness:.95}),trunkMat=new T.MeshStandardMaterial({color:'#71634d',roughness:1});
 const trunkGeo=new T.CylinderGeometry(.18,.32,4,6),crownGeo=new T.IcosahedronGeometry(1,1),dummy=new T.Object3D();
 const sectors=new Map();let visibleDist=2;
 function sector(sx,sz){
 randomSeed=(sx*73856093^sz*19349663^8241)>>>0;
 const group=new T.Group();let geo=new T.PlaneGeometry(TILE,TILE,18,18);geo.rotateX(-Math.PI/2);
 const pos=geo.attributes.position,cols=[];
 for(let i=0;i<pos.count;i++){
 let x=pos.getX(i)+sx*TILE,z=pos.getZ(i)+sz*TILE,h=height(x,z);pos.setXYZ(i,x,h,z);
 let c=new T.Color(z>640?'#dbcb9d':h>35?'#a1a582':'#a3ae7a');let noise=Math.sin(x*.17+z*.13)*.035;c.offsetHSL(0,0,noise);cols.push(c.r,c.g,c.b)
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.computeVertexNormals();let mesh=new T.Mesh(geo,landMat);mesh.receiveShadow=true;group.add(mesh);
 const count=38,trunks=new T.InstancedMesh(trunkGeo,trunkMat,count),crowns=new T.InstancedMesh(crownGeo,leafMat,count*4);
 let trees=0;
 for(let i=0;i<count*3&&trees<count;i++){
 let x=(sx-.5)*TILE+rand()*TILE,z=(sz-.5)*TILE+rand()*TILE;
 if(nearest(x,z).distance<21||z>620||Math.hypot(x+400,z-180)<90||Math.hypot(x+100,z-430)<80)continue;
 const y=height(x,z),sc=.7+rand()*.8;dummy.position.set(x,y+2*sc,z);dummy.scale.set(sc,sc,sc);dummy.rotation.set(0,rand()*6,0);dummy.updateMatrix();trunks.setMatrixAt(trees,dummy.matrix);
 for(let j=0;j<4;j++){dummy.position.set(x+Math.sin(j*2.1)*1.5*sc,y+(4+j*.6)*sc,z+Math.cos(j*2.1)*1.5*sc);dummy.scale.set((2.3+rand())*sc,(1.6+rand())*sc,(2+rand())*sc);dummy.updateMatrix();crowns.setMatrixAt(trees*4+j,dummy.matrix);crowns.setColorAt(trees*4+j,new T.Color().setHSL(.23+rand()*.05,.2+rand()*.2,.2+rand()*.11))}
 trees++
 }
 trunks.count=trees;crowns.count=trees*4;trunks.castShadow=true;crowns.castShadow=true;group.add(trunks,crowns);scene.add(group);sectors.set(sx+','+sz,group)
 }
 // City blocks are aligned to the road and kept away from drivable ribbons.
 const materials=['#e5d6bd','#d5ba95','#e9dfc9','#a8b8b9'].map(color=>new T.MeshStandardMaterial({color,roughness:.88}));
 const winMat=new T.MeshStandardMaterial({color:'#294151',roughness:.3,metalness:.4}),roofMat=new T.MeshStandardMaterial({color:'#ae735a',roughness:1});
 function box(parent,x,y,z,w,h,d,mat){let m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);staticMeshes.push(m);return m}
 randomSeed=712;
 for(let i=0;i<22;i++){
 let z=75+i*12,x=-400+(i%2?34:-36),y=height(x,z),h=7+(i%5)*2;
 if(nearest(x,z).distance<15)continue;
 let g=new T.Group();scene.add(g);box(g,x,y+h/2,z,12,h,9,materials[i%4]);box(g,x,y+h+.2,z,13,.4,10,roofMat);box(g,x,y+.14,z,16,.28,13,curb);
 for(let k=2;k<h;k+=2.6)for(let q=-1;q<=1;q++)for(let side of [-1,1]){
 box(g,x+q*3.1,y+k,z+side*4.53,1.3,1.6,.09,winMat);
 box(g,x+q*3.1,y+k-.9,z+side*4.6,1.7,.12,.35,curb)}
 obstacles.push({x,z,r:7.7,y,h})
 }
 const signMat=new T.MeshStandardMaterial({color:'#29445c',roughness:.5});
 function label(text,x,y,z,w=10){
 const c=document.createElement('canvas');c.width=512;c.height=128;let g=c.getContext('2d');g.fillStyle='#111f31';g.fillRect(0,0,512,128);g.fillStyle='#b5ff3d';g.fillRect(0,116,512,12);g.fillStyle='#fff';g.font='800 44px sans-serif';g.textAlign='center';g.fillText(text,256,78);
 let m=new T.Mesh(new T.PlaneGeometry(w,w/4),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),side:T.DoubleSide}));m.position.set(x,y,z);scene.add(m);staticMeshes.push(m);return m
 }
 for(const p of POI){let y=height(p.x,p.z);label(p.name.toUpperCase(),p.x,y+4,p.z-12,11);for(let x of [-5,5])box(scene,p.x+x,y+2,p.z-12,.12,4,.12,signMat)}
 // Festival plaza, pit canopy and illuminated gates.
 const plazaY=height(-105,445);
 box(scene,-105,plazaY-.05,455,65,.2,45,new T.MeshStandardMaterial({color:'#a9a699',roughness:.9}));
 for(let x of [-135,-75]){box(scene,x,plazaY+5,455,.28,10,.28,chrome());box(scene,x,plazaY+10,455,17,.25,17,new T.MeshStandardMaterial({color:'#efe3c9',roughness:.8,side:T.DoubleSide}))}
 label('ZUPI HORIZON',-105,plazaY+8,461,18);
 function chrome(){return new T.MeshStandardMaterial({color:'#a4b0b4',metalness:.6,roughness:.3})}
 scene.updateMatrixWorld(true);
 const batches=new Map();
 for(const mesh of staticMeshes){let geo=mesh.geometry.index?mesh.geometry.toNonIndexed():mesh.geometry.clone();geo.applyMatrix4(mesh.matrixWorld);if(!batches.has(mesh.material))batches.set(mesh.material,[]);batches.get(mesh.material).push(geo);mesh.removeFromParent();mesh.geometry.dispose()}
 for(const [mat,geos]of batches){const m=new T.Mesh(mergeGeometries(geos),mat);m.receiveShadow=true;m.castShadow=true;scene.add(m);geos.forEach(g=>g.dispose())}
 const distantGeo=new T.PlaneGeometry(1700,1700,72,72);distantGeo.rotateX(-Math.PI/2);
 const dp=distantGeo.attributes.position;for(let i=0;i<dp.count;i++){let x=dp.getX(i),z=dp.getZ(i);dp.setY(i,height(x,z)-1.5)}distantGeo.computeVertexNormals();
 const farLand=new T.Mesh(distantGeo,new T.MeshStandardMaterial({color:'#8b986d',map:groundMap,roughness:1}));farLand.receiveShadow=true;scene.add(farLand);
 const pmrem=new T.PMREMGenerator(renderer);let env=pmrem.fromScene(sky,.04);scene.environment=env.texture;scene.environmentIntensity=.8;pmrem.dispose();
 let hour=16,wet=0;
 const rainGeo=new T.BufferGeometry(),rainArray=new Float32Array(500*3);
 for(let i=0;i<500;i++){rainArray[i*3]=(rand()-.5)*70;rainArray[i*3+1]=rand()*40;rainArray[i*3+2]=(rand()-.5)*70}
 rainGeo.setAttribute('position',new T.BufferAttribute(rainArray,3));
 const rain=new T.Points(rainGeo,new T.PointsMaterial({color:'#d9ebef',size:.07,transparent:true,opacity:.5}));rain.frustumCulled=false;scene.add(rain);

 return {scene,sun,roads,asphalt,update(c,time,settings,dt){
 hour+=(settings.hour-hour)*Math.min(1,dt*.7);wet+=((settings.weather==='rain'?1:0)-wet)*Math.min(1,dt*.15);
 let phi=(hour-6)/12*Math.PI,dir=new T.Vector3(Math.cos(phi)*.72,Math.sin(phi),-.36).normalize();
 sky.material.uniforms.sunPosition.value.copy(dir);sun.position.set(c.x+dir.x*100,c.y+dir.y*100,c.z+dir.z*100);sun.target.position.set(c.x,c.y,c.z);sun.intensity=Math.max(.08,Math.sin(phi)*3.1)*(1-wet*.65);ambient.intensity=Math.max(.2,Math.sin(phi)*1.45)*(1-wet*.32);
 const fog=new T.Color().setHSL(.56,.19,Math.max(.10,.65*Math.sin(phi)));scene.fog.color.copy(fog);scene.fog.density=.0012+wet*.0024;asphalt.roughness=.78-wet*.57;
 rain.visible=wet>.1;rain.material.opacity=wet*.55;rain.position.set(c.x,c.y,c.z);
 if(rain.visible){for(let i=0;i<500;i++){rainArray[i*3+1]-=dt*20;if(rainArray[i*3+1]<0)rainArray[i*3+1]+=40}rainGeo.attributes.position.needsUpdate=true}
 water.material.roughness=.18+Math.sin(time*.4)*.03;water.position.y=-.8+Math.sin(time*.35)*.10;
 visibleDist=settings.quality==='low'?1:2;const sx=Math.round(c.x/TILE),sz=Math.round(c.z/TILE);
 for(let x=sx-visibleDist;x<=sx+visibleDist;x++)for(let z=sz-visibleDist;z<=sz+visibleDist;z++){if(Math.abs(x)>5||Math.abs(z)>5)continue;if(!sectors.has(x+','+z))sector(x,z)}
 for(const [key,g]of sectors){let [x,z]=key.split(',').map(Number);if(Math.abs(x-sx)>visibleDist+1||Math.abs(z-sz)>visibleDist+1){scene.remove(g);g.children[0].geometry.dispose();g.children.forEach(o=>{if(o.isInstancedMesh)o.dispose()});sectors.delete(key)}}
 return {wet,hour,sectors:sectors.size}
 },dispose(){env.dispose();scene.traverse(o=>{o.geometry?.dispose();if(o.material)for(const m of Array.isArray(o.material)?o.material:[o.material])m.dispose()});groundMap.dispose();earthMap.dispose();roadMap.dispose()}}
}
