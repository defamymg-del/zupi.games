import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=T.Vector3;
function batch(group){group.updateMatrixWorld(true);const sets=new Map();for(const m of [...group.children]){if(!m.isMesh)continue;const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();g.applyMatrix4(m.matrix);if(!g.attributes.uv)g.setAttribute("uv",new T.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));if(!sets.has(m.material))sets.set(m.material,[]);sets.get(m.material).push(g);group.remove(m);m.geometry.dispose()}for(const [mat,gs]of sets){const m=new T.Mesh(mergeGeometries(gs),mat);m.castShadow=true;m.receiveShadow=true;group.add(m);gs.forEach(g=>g.dispose())}}
export function vehicle(spec,color=spec.color){
 const root=new T.Group(),body=new T.Group();root.add(body);
 const paint=new T.MeshPhysicalMaterial({color,metalness:.68,roughness:.24,clearcoat:1,clearcoatRoughness:.16});
 const dark=new T.MeshStandardMaterial({color:'#10161f',roughness:.65}),trim=new T.MeshStandardMaterial({color:'#141923',metalness:.7,roughness:.3}),chrome=new T.MeshStandardMaterial({color:'#c5d2d7',metalness:.95,roughness:.2});
 const glass=new T.MeshPhysicalMaterial({color:'#527c94',metalness:.1,roughness:.1,transparent:true,opacity:.38,side:T.DoubleSide});
 const head=new T.MeshStandardMaterial({color:'#eefaff',emissive:'#c7e9ff',emissiveIntensity:2});
 const rear=new T.MeshStandardMaterial({color:'#8d101e',emissive:'#ff1522',emissiveIntensity:.3});
 const back=new T.MeshStandardMaterial({color:'#eefaff',emissive:'#c7e9ff',emissiveIntensity:0});
 function mesh(geo,mat,parent=body){const m=new T.Mesh(geo,mat);parent.add(m);m.castShadow=true;m.receiveShadow=true;return m}
 function block(x,y,z,w,h,d,mat,parent=body){const m=mesh(new T.BoxGeometry(w,h,d),mat,parent);m.position.set(x,y,z);return m}
 function tube(a,b,r,mat,parent=body){const av=new V(...a),bv=new V(...b),m=mesh(new T.CylinderGeometry(r,r,av.distanceTo(bv),8),mat,parent);m.position.copy(av).lerp(bv,.5);m.quaternion.setFromUnitVectors(new V(0,1,0),bv.sub(av).normalize());return m}
 function patch(points,mat){const geo=new T.BufferGeometry(),v=points.flat();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setIndex([0,1,2,0,2,3]);geo.computeVertexNormals();return mesh(geo,mat)}
 // Shaped coachwork with curved cross sections, a nose, raised haunches and rear taper.
 const sections=[[-2.25,.68,.04,.22],[-2.07,.91,.20,.43],[-1.42,.97,.17,.58],[-.65,.91,.15,.61],[.50,.93,.16,.64],[1.35,1.02,.16,.69],[2.12,.88,.18,.52],[2.24,.76,.22,.46]];
 const positions=[],indices=[],arc=10;
 for(let j=0;j<sections.length;j++){let[z,w,low,top]=sections[j];
 const ring=[[w*.99,low-.16],[w,top*.75],[w*.88,top],[0,top+.035],[-w*.88,top],[-w,top*.75],[-w*.99,low-.16],[-w*.7,low-.3],[0,low-.3],[w*.7,low-.3]];
 for(let k=0;k<arc;k++)positions.push(ring[k][0],ring[k][1],z);
 }
 for(let j=0;j<sections.length-1;j++)for(let k=0;k<arc;k++){let a=j*arc+k,b=(j+1)*arc+k,aa=j*arc+(k+1)%arc,bb=(j+1)*arc+(k+1)%arc;indices.push(a,aa,b,b,aa,bb)}
 const hull=new T.BufferGeometry();hull.setAttribute('position',new T.Float32BufferAttribute(positions,3));hull.setIndex(indices);hull.computeVertexNormals();mesh(hull,paint);
 block(0,.15,0,1.65,.2,3.8,dark);block(0,.31,-2.14,1.35,.17,.18,trim);block(0,.26,2.13,1.5,.20,.16,trim);
 for(let side of [-1,1]){
 tube([side*.94,.22,-1.7],[side*.98,.22,1.8],.065,paint);
 for(let z of [-1.4,1.4]){
 const arch=mesh(new T.TorusGeometry(.44,.045,6,24,Math.PI),paint);arch.rotation.y=Math.PI/2;arch.rotation.z=0;arch.position.set(side*.97,-.30,z);
 }
 block(side*.88,.8,-.52,.23,.10,.26,paint);
 patch([[side*.84,.65,-.9],[side*.66,1.12,-.25],[side*.68,1.15,.62],[side*.85,.68,1.13]],glass);
 tube([side*.84,.62,-.96],[side*.64,1.14,-.27],.045,paint);tube([side*.65,1.16,.65],[side*.87,.63,1.3],.065,paint);
 tube([side*.83,.65,-.85],[side*.84,.65,1.08],.028,chrome);
 block(side*.85,.63,.52,.16,.035,.075,chrome);
 const light=block(side*.56,.44,-2.12,.47,.045,.09,head);light.rotation.y=side*.14;
 block(side*.56,.43,2.18,.52,.06,.08,rear);
 block(side*.71,.33,2.20,.12,.07,.07,back);
 const exhaust=mesh(new T.CylinderGeometry(.065,.065,.22,16),chrome);exhaust.rotation.x=Math.PI/2;exhaust.position.set(side*.58,.22,2.22);
 }
 const roofShape=new T.Shape();roofShape.moveTo(-.64,-.25);roofShape.quadraticCurveTo(-.71,-.25,-.71,-.15);roofShape.lineTo(-.69,.55);roofShape.quadraticCurveTo(-.66,.72,-.52,.72);roofShape.lineTo(.52,.72);roofShape.quadraticCurveTo(.66,.72,.69,.55);roofShape.lineTo(.71,-.15);roofShape.quadraticCurveTo(.71,-.25,.64,-.25);roofShape.closePath();
 const roof=mesh(new T.ExtrudeGeometry(roofShape,{depth:.045,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:2,steps:1}),paint);roof.rotation.x=Math.PI/2;roof.position.y=1.16;
 patch([[-.84,.64,-.97],[.84,.64,-.97],[.64,1.13,-.29],[-.64,1.13,-.29]],glass);
 patch([[-.66,1.13,.66],[.66,1.13,.66],[.85,.64,1.4],[-.85,.64,1.4]],glass);
 // Interior is present for the cockpit camera, including bolstered seats and instruments.
 const leather=new T.MeshStandardMaterial({color:'#242831',roughness:.85});
 for(let x of [-.40,.40]){
 const seat=mesh(new T.CapsuleGeometry(.18,.28,5,12),leather);seat.scale.set(1,1.2,.60);seat.position.set(x,.60,.48);seat.rotation.x=-.19;
 block(x,.28,.20,.38,.12,.50,leather);
 block(x,.99,.49,.25,.16,.11,leather);
 }
 const dash=block(0,.59,-.60,1.35,.19,.27,dark);
 const wheelPivot=new T.Group();body.add(wheelPivot);wheelPivot.position.set(-.42,.73,-.37);wheelPivot.rotation.x=-.35;
 const steering=mesh(new T.TorusGeometry(.145,.022,8,24),dark,wheelPivot);block(0,0,0,.24,.025,.02,chrome,wheelPivot);block(0,-.045,0,.035,.1,.02,chrome,wheelPivot);
 const screen=new T.MeshBasicMaterial({color:'#6bd9e7'});block(-.42,.72,-.635,.32,.08,.025,screen);block(.1,.65,-.51,.19,.12,.03,screen);
 block(0,.35,-.10,.17,.18,.4,dark);tube([0,.42,-.07],[0,.55,-.07],.025,chrome);
 const wheels=[];
 for(let side of [-1,1])for(let front of [-1,1]){
 const pivot=new T.Group();root.add(pivot);pivot.position.set(side*.92,-.37,front*1.38);const spin=new T.Group();pivot.add(spin);
 const tyre=mesh(new T.TorusGeometry(.285,.10,10,24),dark,spin);tyre.rotation.y=Math.PI/2;
 const rim=mesh(new T.CylinderGeometry(.24,.24,.21,24),trim,spin);rim.rotation.z=Math.PI/2;
 for(let j=0;j<7;j++){
 const spoke=block(0,0,0,.24,.035,.035,chrome,spin);spoke.position.set(side*.12,Math.cos(j*2*Math.PI/7)*.115,Math.sin(j*2*Math.PI/7)*.115);spoke.rotation.x=j*2*Math.PI/7;
 }
 const disc=mesh(new T.CylinderGeometry(.20,.20,.025,24),chrome,spin);disc.rotation.z=Math.PI/2;disc.position.x=side*.10;
 block(side*.14,.12,0,.07,.10,.12,new T.MeshStandardMaterial({color:'#e84724'}),spin);
 batch(spin);wheels.push({pivot,spin,front})
 }
 const beams=[];
 for(let side of [-1,1]){
 const lamp=new T.SpotLight('#d5eaff',0,80,.44,.55,1.2);lamp.position.set(side*.6,.45,-2);lamp.target.position.set(side*.7,-.1,-40);body.add(lamp,lamp.target);beams.push(lamp);
 }
 if(spec.id==='bruma'){body.scale.y=1.08;block(0,.8,1.75,1.6,.06,.3,trim);for(let x of [-.5,.5])block(x,.69,1.75,.055,.23,.07,trim)}
 if(spec.id==='rayo'){paint.color.set(color);block(0,.48,-2.14,1.55,.03,.06,head)}
 batch(body);return {root,body,paint,rear,head,back,beams,steering:wheelPivot,wheels,
 update(c,dt,lights){root.position.set(c.x,c.y,c.z);root.rotation.y=c.yaw;body.rotation.x=c.pitch;body.rotation.z=c.roll;wheelPivot.rotation.z=-c.steer*2.7;
 wheels.forEach((w,i)=>{w.pivot.position.y=-.30+(.3-(c.wheels[i]||.3))*.5;w.pivot.rotation.y=w.front===-1?c.steer:0;w.spin.rotation.x-=c.speed*dt/.335});
 head.emissiveIntensity=lights?3:.6;beams.forEach(b=>b.intensity=lights?14:0);rear.emissiveIntensity=c.braking?3:.4;back.emissiveIntensity=c.reverse?2:0
 },dispose(){root.traverse(o=>{o.geometry?.dispose();if(o.material)for(const m of Array.isArray(o.material)?o.material:[o.material])m.dispose()})}}
}
