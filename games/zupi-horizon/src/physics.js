import {height,surface,obstacles,clamp} from './world.js';
export const DT=1/120;
export const cars=[
 {id:'vela',name:'VELA GT',desc:'Gran turismo · Tracción trasera',price:0,mass:1420,power:230,drive:'RWD',grip:1.04,color:'#e65735',redline:7800},
 {id:'bruma',name:'BRUMA R',desc:'Rally · Tracción integral',price:4200,mass:1260,power:208,drive:'AWD',grip:.97,color:'#b7d1d9',redline:7400},
 {id:'rayo',name:'RAYO E',desc:'Eléctrico · Tracción integral',price:7000,mass:1810,power:340,drive:'AWD',grip:1.09,color:'#43aebc',redline:14000}
];
export function createCar(spec=cars[0],x=-100,z=420){return {spec,x,z,y:height(x,z)+.72,vx:0,vz:0,vy:0,yaw:Math.PI/2,yawV:0,steer:0,rpm:900,gear:1,slip:0,speed:0,damage:0,wheels:[0,0,0,0],pitch:0,roll:0,km:0,air:false,impact:0}}
const grip={asphalt:1,dirt:.67,grass:.48,sand:.40};
export function step(c,input,dt,env={}){
 const spec=c.spec,assist=env.assist||{},u=env.upgrades||{},wet=env.wet||0;
 const fx=-Math.sin(c.yaw),fz=-Math.cos(c.yaw),rx=Math.cos(c.yaw),rz=-Math.sin(c.yaw);
 let forward=c.vx*fx+c.vz*fz,lateral=c.vx*rx+c.vz*rz;
 const surf=surface(c.x,c.z),mu=(grip[surf]||.6)*(1-wet*(surf==='asphalt'?.31:.12))*spec.grip*(1+(u.tires||0)*.055);
 const target=input.steer*.52/(1+Math.abs(forward)/34);c.steer+=(target-c.steer)*(1-Math.exp(-dt*7));
 let gas=clamp(input.gas||0,0,1),brake=clamp(input.brake||0,0,1),reverse=brake>.1&&forward<1.6&&gas<.1;
 const ratios=[0,3.2,2.1,1.52,1.15,.91,.74],final=3.45;
 let targetRpm=Math.max(850,Math.abs(forward)*ratios[Math.max(1,c.gear)]*final/.335*60/(2*Math.PI));
 c.rpm+=(Math.min(spec.redline+200,targetRpm+gas*350)-c.rpm)*(1-Math.exp(-dt*11));
 if(!assist.manual){if(c.rpm>spec.redline*.88&&c.gear<6)c.gear++;else if(c.rpm<1900&&c.gear>1)c.gear--}
 if(input.shift&&assist.manual)c.gear=clamp(c.gear+input.shift,1,6);
 const torqueFactor=.52+.48*Math.sin(clamp(c.rpm/spec.redline,0,1)*Math.PI);
 let drive=gas*spec.power*1000*torqueFactor/Math.max(11,Math.abs(forward))*(1+(u.engine||0)*.085);
 drive=Math.min(drive,spec.mass*mu*9.81*(spec.drive==='AWD'?.85:.64));
 if(reverse)drive=-brake*spec.mass*3;
 let stopping=reverse?0:brake*spec.mass*11*(1+(u.brakes||0)*.07);
 if(assist.abs!==false)stopping=Math.min(stopping,spec.mass*mu*9.81);
 if(assist.traction!==false&&Math.abs(c.slip)>.24)drive*=.7;
 const resistance=forward*.33*Math.abs(forward)+forward*12;
 let accel=(drive-Math.sign(forward)*stopping-resistance)/spec.mass;
 if(Math.abs(forward)<.2&&gas<.05&&!reverse)forward=0;
 else forward+=accel*dt;
 if(!reverse&&brake>0&&forward<0&&gas===0)forward=0;
 const yawTarget=forward*Math.tan(c.steer)/2.65;
 const maxYaw=mu*9.81/Math.max(3,Math.abs(forward));
 const drift=input.handbrake&&Math.abs(forward)>5;
 c.yawV+=(clamp(yawTarget,-maxYaw,maxYaw)*(drift?1.38:1)-c.yawV)*(1-Math.exp(-dt*(assist.stability===false?3.4:6.5)));
 c.yaw+=c.yawV*dt;
 lateral-=c.yawV*forward*dt;lateral*=Math.exp(-dt*(drift?1.4:7.7)*mu);
 if(drift)forward*=Math.exp(-dt*.32);
 const nfx=-Math.sin(c.yaw),nfz=-Math.cos(c.yaw),nrx=Math.cos(c.yaw),nrz=-Math.sin(c.yaw);
 c.vx=nfx*forward+nrx*lateral;c.vz=nfz*forward+nrz*lateral;
 const dx=.8,dz=1.28,wh=[];
 for(const a of [-1,1])for(const b of [-1,1])wh.push(height(c.x+nrx*a*dx+nfx*b*dz,c.z+nrz*a*dx+nfz*b*dz));
 const ground=wh.reduce((a,b)=>a+b)/4+.72,compression=ground-c.y;
 c.vy+=(compression*115-c.vy*15-9.81)*dt;c.y+=c.vy*dt;
 if(c.y<ground-.16){c.y=ground-.16;c.vy=Math.max(c.vy,0)}c.air=c.y>ground+.34;
 if(c.air){c.vx*=1-dt*.05;c.vz*=1-dt*.05}
 const slopeF=(height(c.x+nfx*1.3,c.z+nfz*1.3)-height(c.x-nfx*1.3,c.z-nfz*1.3))/2.6;
 const slopeR=(height(c.x+nrx*.8,c.z+nrz*.8)-height(c.x-nrx*.8,c.z-nrz*.8))/1.6;
 c.vx-=nfx*slopeF*9.81*dt;c.vz-=nfz*slopeF*9.81*dt;
 c.pitch+=(Math.atan(slopeF)-accel*.009-c.pitch)*(1-Math.exp(-dt*7));
 c.roll+=(Math.atan(slopeR)-c.yawV*forward*.0035-c.roll)*(1-Math.exp(-dt*6));
 c.wheels=wh.map(h=>clamp((c.y-h-.48),.06,.54));
 c.x+=c.vx*dt;c.z+=c.vz*dt;c.impact=Math.max(0,c.impact-dt);
 for(const o of obstacles){let dx=c.x-o.x,dz=c.z-o.z,r=(o.r||1)+1.45,d=Math.hypot(dx,dz);if(d<r&&c.y<o.y+o.h){
 const nx=d>.001?dx/d:1,nz=d>.001?dz/d:0;c.x=o.x+nx*r;c.z=o.z+nz*r;
 const impact=c.vx*nx+c.vz*nz;if(impact<0){c.vx-=impact*1.28*nx;c.vz-=impact*1.28*nz;c.damage=Math.min(100,c.damage+Math.abs(impact)*.4);c.impact=Math.abs(impact)>.7?.3:c.impact}
 }}
 if(Math.abs(c.x)>765||Math.abs(c.z)>690){c.x=clamp(c.x,-765,765);c.z=clamp(c.z,-690,690);c.vx*=.8;c.vz*=.8}
 c.speed=Math.hypot(c.vx,c.vz);c.slip=Math.atan2(lateral,Math.max(1,Math.abs(forward)));c.km+=c.speed*dt/1000;return c
}
