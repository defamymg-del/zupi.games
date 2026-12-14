(()=>{var gt=(i,e,t)=>Math.max(e,Math.min(t,i)),Tu=[{name:"Costa de \xC1mbar",width:13,kind:"asphalt",pts:[[-580,300],[-400,380],[-100,420],[240,400],[520,270],[580,20],[510,-170],[300,-240],[30,-180],[-210,-80],[-430,70],[-580,300]]},{name:"Puerto del Sol",width:11,kind:"asphalt",pts:[[-400,380],[-400,170],[-210,-80]]},{name:"Sierra Clara",width:10,kind:"asphalt",pts:[[30,-180],[-30,-330],[130,-460],[310,-540],[440,-420],[300,-240]]},{name:"Rally de los olivos",width:9,kind:"dirt",pts:[[-430,70],[-550,-100],[-470,-310],[-280,-440],[-30,-330]]},{name:"Paseo del puerto",width:12,kind:"asphalt",pts:[[-100,420],[-80,580],[130,600],[240,400]]}];function Tp(i){let e=[];for(let t=0;t<i.length-1;t++){let n=i[Math.max(0,t-1)],s=i[t],r=i[t+1],o=i[Math.min(i.length-1,t+2)],a=Math.ceil(Math.hypot(r[0]-s[0],r[1]-s[1])/8);for(let l=0;l<a;l++){let c=l/a,h=c*c,u=h*c;e.push([0,1].map(d=>.5*(2*s[d]+(-n[d]+r[d])*c+(2*n[d]-5*s[d]+4*r[d]-o[d])*h+(-n[d]+3*s[d]-3*r[d]+o[d])*u)))}}return e.push(i.at(-1)),e}var Gt=Tu.map(i=>({...i,pts:Tp(i.pts)})),Su=Gt.flatMap((i,e)=>i.pts.slice(1).map((t,n)=>{let s=i.pts[n],r=t[0]-s[0],o=t[1]-s[1];return{ax:s[0],az:s[1],bx:t[0],bz:t[1],len2:r*r+o*o,width:i.width,kind:i.kind,route:e}})),Dc=new Map,Fr=32;function wp(i,e){let t=Math.floor(i/Fr),n=Math.floor(e/Fr),s=t+","+n;if(Dc.has(s))return Dc.get(s);let r=(t+.5)*Fr,o=(n+.5)*Fr,a=1/0,l=Su.map(h=>{let u=gt(((r-h.ax)*(h.bx-h.ax)+(o-h.az)*(h.bz-h.az))/h.len2,0,1),d=Math.hypot(h.ax+(h.bx-h.ax)*u-r,h.az+(h.bz-h.az)*u-o);return a=Math.min(a,d),d}),c=Su.filter((h,u)=>l[u]<=a+Fr*Math.SQRT2);return Dc.set(s,c),c}function Ot(i,e){let t,n=1/0,s=0,r=0,o=0;for(let a of wp(i,e)){let l=a.bx-a.ax,c=a.bz-a.az,h=gt(((i-a.ax)*l+(e-a.az)*c)/a.len2,0,1),u=a.ax+l*h,d=a.az+c*h,f=(i-u)**2+(e-d)**2;f<n&&(n=f,t=a,s=h,r=u,o=d)}return{distance:Math.sqrt(n),x:r,z:o,t:s,seg:t}}function Xo(i,e){let t=68*Math.exp(-((i-210)**2/16e4+(e+450)**2/3e4)),n=4+3.2*Math.sin(i*.006)*Math.cos(e*.004)+1.4*Math.sin(e*.019+i*.008),s=gt((720-e)/130,0,1);return(n+t)*s-1.6*(1-s)}var Ep=Tu.slice(1).flatMap(i=>[i.pts[0],i.pts.at(-1)]);function vt(i,e){let t=Ot(i,e),n=t.distance-t.seg.width*.5,s=Xo(i,e),r=Xo(t.x,t.z),o=gt((n-1)/13,0,1),a=o*o*(3-2*o),l=r*(1-a)+s*a;for(let[c,h]of Ep){let u=(c-i)**2+(h-e)**2;if(u>=1156)continue;let d=gt((Math.sqrt(u)-12)/22,0,1);return Xo(c,h)+(l-Xo(c,h))*d*d*(3-2*d)}return l}function Or(i,e){let t=Ot(i,e);return t.distance<t.seg.width*.5+1?t.seg.kind:e>650?"sand":"grass"}function hn(i,e){let t=Ot(i,e);return vt(i,e)+.059*gt(t.seg.width*.5+1-t.distance,0,1)}var Ht=[],li=[{id:"festival",name:"Festival \xC1mbar",x:-105,z:430},{id:"mirador",name:"Mirador de Sierra Clara",x:308,z:-540},{id:"puerto",name:"Puerto del Sol",x:120,z:600},{id:"olivos",name:"Valle de los Olivos",x:-470,z:-310},{id:"pueblo",name:"Villa Clara",x:-400,z:180}],Ui=[{id:"coast",name:"Costa de \xC1mbar",type:"sprint",route:0,reverse:!1,reward:1500},{id:"sierra",name:"Ascenso a Sierra Clara",type:"sprint",route:2,reverse:!1,reward:1900},{id:"rally",name:"Rally de los Olivos",type:"sprint",route:3,reverse:!1,reward:1800},{id:"port",name:"Contrarreloj del Puerto",type:"sprint",route:4,reverse:!1,reward:1100}];function Ap(){let i=[],e=[];for(let t of Gt){let n=[];for(let s of t.pts){let r=i.findIndex(o=>Math.hypot(o.x-s[0],o.z-s[1])<2);r<0&&(r=i.length,i.push({x:s[0],z:s[1]}),e.push([])),n.push(r)}for(let s=1;s<n.length;s++){let r=n[s-1],o=n[s],a=Math.hypot(i[r].x-i[o].x,i[r].z-i[o].z);e[r].push([o,a]),e[o].push([r,a])}}return{nodes:i,edges:e}}var Fs=Ap();function wu(i,e){let t=c=>Fs.nodes.reduce((h,u,d)=>Math.hypot(u.x-c.x,u.z-c.z)<Math.hypot(Fs.nodes[h].x-c.x,Fs.nodes[h].z-c.z)?d:h,0),n=t(i),s=t(e),r=Fs.nodes.map(()=>1/0),o=[],a=new Set;r[n]=0;for(let c=0;c<r.length;c++){let h=-1;for(let u=0;u<r.length;u++)!a.has(u)&&(h<0||r[u]<r[h])&&(h=u);if(h<0||!Number.isFinite(r[h])||h===s)break;a.add(h);for(let[u,d]of Fs.edges[h])r[u]>r[h]+d&&(r[u]=r[h]+d,o[u]=h)}let l=[s];for(;l[0]!==n&&o[l[0]]!==void 0;)l.unshift(o[l[0]]);return l.map(c=>Fs.nodes[c])}var Br=1/120,gn=[{id:"vela",name:"VELA GT",desc:"Gran turismo \xB7 Tracci\xF3n trasera",price:0,mass:1420,power:230,drive:"RWD",grip:1.04,color:"#e65735",redline:7800},{id:"bruma",name:"BRUMA R",desc:"Rally \xB7 Tracci\xF3n integral",price:4200,mass:1260,power:208,drive:"AWD",grip:.97,color:"#b7d1d9",redline:7400},{id:"rayo",name:"RAYO E",desc:"El\xE9ctrico \xB7 Tracci\xF3n integral",price:7e3,mass:1810,power:340,drive:"AWD",grip:1.09,color:"#43aebc",redline:14e3}];function qo(i=gn[0],e=-100,t=420){return{spec:i,x:e,z:t,y:hn(e,t)+.72,vx:0,vz:0,vy:0,yaw:Math.PI/2,yawV:0,steer:0,rpm:900,gear:1,slip:0,speed:0,damage:0,wheels:[0,0,0,0],pitch:0,roll:0,km:0,air:!1,impact:0}}var Cp={asphalt:1,dirt:.67,grass:.48,sand:.4};function Eu(i,e,t,n={}){let s=i.spec,r=n.assist||{},o=n.upgrades||{},a=n.wet||0,l=-Math.sin(i.yaw),c=-Math.cos(i.yaw),h=Math.cos(i.yaw),u=-Math.sin(i.yaw),d=i.vx*l+i.vz*c,f=i.vx*h+i.vz*u,g=Or(i.x,i.z),_=(Cp[g]||.6)*(1-a*(g==="asphalt"?.31:.12))*s.grip*(1+(o.tires||0)*.055),m=-(e.steer||0)*.51/(1+Math.abs(d)/28);i.steer+=(m-i.steer)*(1-Math.exp(-t*7));let p=gt(e.gas||0,0,1),T=gt(e.brake||0,0,1),w=T>.1&&d<.12&&p<.1&&!n.locked;i.reverse=w||d<-.2,i.braking=!w&&T>.1;let M=[0,3.2,2.1,1.52,1.15,.91,.74],R=Math.max(850,Math.abs(d)*M[Math.max(1,i.gear)]*3.45/.335*60/(2*Math.PI));i.rpm+=(Math.min(s.redline+200,R+p*350)-i.rpm)*(1-Math.exp(-t*11)),r.manual||(i.rpm>s.redline*.88&&i.gear<6?i.gear++:i.rpm<1900&&i.gear>1&&i.gear--),e.shift&&r.manual&&(i.gear=gt(i.gear+e.shift,1,6));let S=.52+.48*Math.sin(gt(i.rpm/s.redline,0,1)*Math.PI),I=p*s.power*1e3*S/Math.max(11,Math.abs(d))*(1+(o.engine||0)*.085);I=Math.min(I,s.mass*_*9.81*(s.drive==="AWD"?.85:.64)),w&&(I=-T*s.mass*3);let y=w?0:T*s.mass*11*(1+(o.brakes||0)*.07);r.abs!==!1&&(y=Math.min(y,s.mass*_*9.81)),r.traction!==!1&&Math.abs(i.slip)>.24&&(I*=.7);let b=d*.33*Math.abs(d)+d*12+Math.tanh(d)*(g==="asphalt"?165:g==="dirt"?440:700),P=(I-Math.sign(d)*y-b)/s.mass;Math.abs(d)<.2&&p<.05&&!w?d=0:d+=P*t,!w&&T>0&&d<0&&p===0&&(d=0);let U=d*Math.tan(i.steer)/2.65,F=_*9.81/Math.max(3,Math.abs(d)),O=e.handbrake&&Math.abs(d)>5;i.yawV+=(gt(U,-F,F)*(O?1.38:1)-i.yawV)*(1-Math.exp(-t*(r.stability===!1?3.4:6.5))),i.yaw+=i.yawV*t,f+=i.yawV*d*t;let q=Math.sqrt(Math.max(.12,1-(P/(_*11.7))**2)),X=_*9.81*q*(O?.45:1);f-=gt(f*(1-Math.exp(-t*(O?2:10)*_)),-X*t,X*t),!O&&r.stability!==!1&&(f*=Math.exp(-t*1.6)),d*=Math.exp(-Math.abs(f*i.yawV)*t*.046),O&&(d*=Math.exp(-t*.32));let ae=-Math.sin(i.yaw),J=-Math.cos(i.yaw),ge=Math.cos(i.yaw),k=-Math.sin(i.yaw);i.vx=ae*d+ge*f,i.vz=J*d+k*f;let G=.849,ne=1.38,fe=[];for(let _e of[-1,1])for(let Ue of[-1,1])fe.push(hn(i.x+ge*_e*G-ae*Ue*ne,i.z+k*_e*G-J*Ue*ne));let me=fe.reduce((_e,Ue)=>_e+Ue)/4+.72,de=me-i.y,j=(fe[0]+fe[2]-fe[1]-fe[3])/(4*ne),oe=(fe[2]+fe[3]-fe[0]-fe[1])/(4*G);i.slopeF=Math.atan(j),i.slopeR=Math.atan(oe),i.vy+=(Math.max(0,9.81+de*160-i.vy*19)-9.81)*t,i.y+=i.vy*t,i.y<me-.125&&(i.y=me-.125,i.vy=Math.max(i.vy,0)),i.air=i.y>me+.18,!i.air&&Math.abs(d)>.05&&(i.vx-=ae*j*9.81*t,i.vz-=J*j*9.81*t),i.pitch+=(i.slopeF+gt(P*.004,-.046,.043)-i.pitch)*(1-Math.exp(-t*9)),i.roll+=(i.slopeR-i.yawV*d*.0035-i.roll)*(1-Math.exp(-t*8)),i.wheelOffsets=fe.map((_e,Ue)=>{let Pe=-.36+(Ue%2===0?1:-1)*ne*Math.sin(i.pitch)+(Ue<2?-1:1)*G*Math.sin(i.roll);return gt(_e+.358-i.y,Pe-.175,Pe+.145)}),n.locked&&(i.vx=i.vz=i.vy=i.yawV=0,i.reverse=!1),i.x+=i.vx*t,i.z+=i.vz*t,i.impact=Math.max(0,i.impact-t);for(let _e of Ht){let Ue=i.x-_e.x,Pe=i.z-_e.z,Je=(_e.r||1)+1.45,nt=Math.hypot(Ue,Pe);if(nt<Je&&i.y<_e.y+_e.h){let v=nt>.001?Ue/nt:1,le=nt>.001?Pe/nt:0;i.x=_e.x+v*Je,i.z=_e.z+le*Je;let Q=i.vx*v+i.vz*le;Q<0&&(i.vx-=Q*1.28*v,i.vz-=Q*1.28*le,i.damage=Math.min(100,i.damage+Math.abs(Q)*.4),i.impact=Math.abs(Q)>.7?.3:i.impact)}}return(Math.abs(i.x)>765||Math.abs(i.z)>690)&&(i.x=gt(i.x,-765,765),i.z=gt(i.z,-690,690),i.vx*=.8,i.vz*=.8),i.speed=Math.hypot(i.vx,i.vz),i.slip=Math.atan2(f,Math.max(1,Math.abs(d))),i.km+=i.speed*t/1e3,i}var Zo=8,Rp="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Yo="zupi-hz6-",ts=()=>performance.now();function Lc(i=6){return Array.from(crypto.getRandomValues(new Uint8Array(i)),e=>Rp[e&31]).join("")}var Pp=i=>typeof i=="string"&&/^[A-HJ-NP-Z2-9]{6}$/.test(i),Au=i=>Number.isInteger(i)&&i>=1&&i<=Zo,On=(i,e,t)=>Number.isFinite(i)&&i>=e&&i<=t,Cu=i=>Math.round(i*1e3)/1e3,Ip=gn.map(i=>i.id);function Ru(i,e,t){return[i.spec.id,e,...[i.x,i.y,i.z,i.yaw,i.pitch,i.roll,i.steer,i.speed].map(Cu),+!!i.braking,+!!t]}function Jo(i){return Array.isArray(i)&&i.length===12&&Ip.includes(i[0])&&typeof i[1]=="string"&&/^#[a-f0-9]{6}$/i.test(i[1])&&On(i[2],-820,820)&&On(i[3],-8,260)&&On(i[4],-820,820)&&On(i[5],-1e6,1e6)&&i.slice(6,9).every(e=>On(e,-4,4))&&On(i[9],0,160)&&i.slice(10).every(e=>e===1||e===0)}function Uc(i){let e=Gt[i.route].pts,t=e.filter((n,s)=>s%5===0);return t.at(-1)!==e.at(-1)&&t.push(e.at(-1)),t}function Dp(i,e,t,n){if(i.finish!=null||n<0||!Jo(e))return;let[s,r]=t[i.at]||[];Math.hypot(s-e[2],r-e[4])<20&&++i.at===t.length&&(i.finish=Cu(n))}function $o(i){return[...i].sort((e,t)=>(e.finish??1/0)-(t.finish??1/0)||t.at-e.at||e.id-t.id)}function Lp(i){return Array.isArray(i)&&i.length>0&&i.length<=Zo&&i.every(e=>e&&Au(e.id)&&Jo(e.a)&&Number.isInteger(e.at)&&On(e.at,1,1e3)&&(e.finish===null||On(e.finish,0,1e7)))&&new Set(i.map(e=>e.id)).size===i.length}var is=(i,e)=>{if(i?.open)try{i.send(e)}catch{i.close()}},zr=(i,e)=>{is(i,{t:"bye",reason:e}),setTimeout(()=>i.close(),190)},ns={full:"Sala completa.",closed:"El anfitri\xF3n ha cerrado la sala.",busy:"La sala est\xE1 en carrera.",denied:"El anfitri\xF3n ha rechazado tu solicitud.",kick:"El anfitri\xF3n ha cerrado tu conexi\xF3n.",timeout:"La sala no responde. Vuelve a intentarlo."},Ko=class{constructor(e){this.h=e,this.waiting=new Map,this.links=new Map,this.pending=new Map,this.members=new Map,this.board=[],this.phase="idle",this.message="",this.pin="",this.serial=0,this.lastPin=""}get active(){return this.phase==="live"}get host(){return this.id===1}get total(){return this.board.length}notify(){this.h.refresh()}leave(e=""){let t=this.active,n=this.peer;this.peer=null,this.phase="idle",clearInterval(this.interval),clearTimeout(this.deadline),clearTimeout(this.recovery);for(let s of this.waiting.values())clearTimeout(s);this.waiting.clear();for(let s of[...this.links.keys(),...this.pending.keys()])is(s,{t:"bye",reason:"closed"});is(this.up,{t:"bye"}),this.links.clear(),this.pending.clear(),this.members.clear(),this.board=[],this.up=null,this.event=null,this.id=0,this.ping=null,this.pin="",this.message=e,this.weather=null,n&&setTimeout(()=>n.destroy(),180),t&&this.h.exit(e),this.notify()}async connect(e){if(this.phase!=="idle")return;let t=e===void 0;if(!t&&!Pp(e)){this.message="Escribe los seis caracteres del c\xF3digo.",this.notify();return}this.lastPin=t?"":e,this.pin=t?Lc():e,this.tag=Lc(4),this.id=t?1:0,this.phase="connecting",this.message="Conectando\u2026",this.notify();let n=t?Yo+this.pin:Yo+"car-"+this.tag+Lc(10),s;try{s=this.h.create(n)}catch{return this.leave("No se pudo abrir la conexi\xF3n WebRTC. Entra desde el cat\xE1logo de ZUPI.")}this.peer=s;let r=()=>this.peer===s;this.deadline=setTimeout(()=>{r()&&this.leave(ns.timeout)},2e4),s.on("connection",o=>{if(!r()||!t||!this.active||!/^zupi-hz6-car-[A-HJ-NP-Z2-9]{14}$/.test(o.peer)||o.serialization!=="json"){o.close();return}this.incoming(o)}),s.on("call",o=>o.close()),s.on("error",o=>{r()&&(o.type==="network"&&this.active||this.active&&t&&["peer-unavailable","webrtc","connection-closed"].includes(o.type)||this.leave(o.type==="unavailable-id"?"C\xF3digo ocupado. Vuelve a crear la sala.":o.type==="peer-unavailable"?"No encuentro esa sala. Revisa el c\xF3digo.":"Conexi\xF3n interrumpida. Revisa tu red y vuelve a intentarlo."))}),s.on("close",()=>{r()&&this.leave("Conexi\xF3n cerrada.")}),s.on("disconnected",()=>{r()&&(clearTimeout(this.recovery),this.recovery=setTimeout(()=>{if(r()&&s.disconnected)try{s.reconnect()}catch{this.leave(ns.timeout)}},1600))}),s.on("open",()=>{if(!r()||this.phase!=="connecting")return;if(t){this.live(1);return}this.phase="asking",this.message="Buscando sala\u2026",this.notify();let o=s.connect(Yo+e,{serialization:"json",reliable:!0});if(!o)return this.leave(ns.timeout);this.up=o,o.on("open",()=>{r()&&(this.message="Esperando la aceptaci\xF3n del anfitri\xF3n\u2026",this.notify(),clearTimeout(this.deadline),this.deadline=setTimeout(()=>{r()&&this.leave(ns.timeout)},5e4),is(o,{t:"hi",a:this.h.pose()}))}),o.on("data",l=>{r()&&this.receive(l)});let a=()=>{r()&&this.leave("Has perdido la conexi\xF3n. Puedes volver a solicitar acceso.")};o.on("close",a),o.on("error",a)})}incoming(e){let t=()=>{clearTimeout(this.waiting.get(e)),this.waiting.delete(e),this.pending.delete(e)&&this.notify();let o=this.links.get(e);o&&(this.links.delete(e),this.members.delete(o),this.tick(),this.notify(),this.h.toast("Piloto "+o+" ha salido"))};e.on("error",t),e.on("close",t);let n=!1,s=setTimeout(()=>{this.links.has(e)||(t(),zr(e,"timeout"))},45e3);this.waiting.set(e,s);let r=-100;e.on("data",o=>{if(!this.active||!this.host||!o||!e.open)return;let a=this.links.get(e);if(!a){if(!this.waiting.has(e)||n||o.t!=="hi"||!Jo(o.a))return;if(n=!0,this.event||this.links.size+this.pending.size>=Zo-1){clearTimeout(s),this.waiting.delete(e),zr(e,this.event?"busy":"full");return}this.pending.set(e,{tag:e.peer.slice((Yo+"car-").length).slice(0,4),a:o.a,expire:s}),this.notify(),this.h.toast("Solicitud de acceso \xB7 Abre Online");return}let l=this.members.get(a);if(o.t==="bye"){t(),e.close();return}o.t==="frame"&&ts()-r>22&&Jo(o.a)&&(r=ts(),l.seen=r,l.a=o.a,On(o.ping,0,1e12)&&(l.echo=o.ping))})}decide(e,t){let n=this.pending.get(e);if(!n||!this.active||!this.host)return;if(this.pending.delete(e),clearTimeout(n.expire),this.waiting.delete(e),!t||this.event||!e.open||this.links.size>=Zo-1){zr(e,this.event?"busy":"denied"),this.notify();return}let s=2;for(;this.members.has(s);)s++;this.links.set(e,s),this.members.set(s,{id:s,a:n.a,seen:ts(),at:1,finish:null}),is(e,{t:"ok",id:s}),this.tick(),this.notify(),this.h.toast("Se ha unido el piloto "+s)}kick(e){for(let[t,n]of this.links)if(n===e){this.links.delete(t),this.members.delete(e),zr(t,"kick"),this.tick(),this.notify();return}}live(e){clearTimeout(this.deadline),this.id=e,this.phase="live",this.seen=ts(),this.message="",this.event=null,this.round=0,this.h.enter(e);let t={id:e,at:1,finish:null,a:this.h.pose()};this.board=[t],e===1&&this.members.set(e,t),this.interval=setInterval(()=>this.tick(),75),this.tick(),this.notify()}launch(e){if(!(!this.active||!this.host||this.pending.size||e&&this.links.size<1)){this.round=++this.serial,this.event=e,this.start=ts()+4e3,this.route=e?Uc(e):null;for(let t of this.members.values())t.at=1,t.finish=null;this.h.race(e,this.start),this.tick(),this.notify()}}tick(){if(!this.active)return;let e=ts();if(!this.host){if(e-this.seen>2e4){this.leave(ns.timeout);return}if(this.up?.dataChannel?.bufferedAmount>32e3)return;is(this.up,{t:"frame",a:this.h.pose(),ping:e});return}let t=this.members.get(1);t.a=this.h.pose();let n=(e-this.start)/1e3;for(let[o,a]of this.links)e-this.members.get(a).seen>2e4&&(this.links.delete(o),this.members.delete(a),zr(o,"timeout"),this.notify());if(this.event)for(let o of this.members.values())Dp(o,o.a,this.route,n);let s=Array.from(this.members.values(),({id:o,a,at:l,finish:c})=>({id:o,a,at:l,finish:c})),r=this.h.climate();for(let[o,a]of this.links)o.dataChannel?.bufferedAmount>48e3||is(o,{t:"state",board:s,echo:this.members.get(a).echo,round:this.round,event:this.event?.id||"",elapsed:this.event?n:0,climate:r});this.sync(s)}receive(e){if(!e)return;if(e.t==="bye"){this.leave(Object.hasOwn(ns,e.reason)?ns[e.reason]:"Sala cerrada.");return}if(this.phase==="asking"&&e.t==="ok"&&Au(e.id)&&e.id!==1){this.live(e.id);return}if(!this.active||e.t!=="state"||!Lp(e.board)||!e.board.some(s=>s.id===1)||!e.board.some(s=>s.id===this.id))return;let t=ts();this.seen=t,On(e.echo,t-2e4,t)&&(this.ping=Math.round(t-e.echo));let n=e.climate;if(Array.isArray(n)&&On(n[0],0,24)&&["clear","rain"].includes(n[1])&&(this.weather={hour:n[0],weather:n[1]}),Number.isSafeInteger(e.round)&&e.round>this.round&&On(e.elapsed,-5,1e7)){let s=Ui.find(r=>r.id===e.event);(!e.event||s)&&(this.round=e.round,this.event=s||null,this.start=t-e.elapsed*1e3-Math.min(this.ping||0,400)/2,this.h.race(this.event,this.start))}this.sync(e.board)}sync(e){let t=this.board.length!==e.length||e.some(n=>!this.board.some(s=>s.id===n.id&&s.finish===n.finish));this.board=e,this.h.snap(e),t&&this.notify()}};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var qi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Yi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ad=0,gh=1,ld=2;var _h=1,ol=2,fi=3,jn=0,Qt=1,ht=2,ei=0,cs=1,Ms=2,xh=3,vh=4,cd=5,Vi=100,hd=101,ud=102,dd=103,fd=104,pd=200,md=201,gd=202,_d=203,Aa=204,Ca=205,xd=206,vd=207,yd=208,Md=209,bd=210,Sd=211,Td=212,wd=213,Ed=214,al=0,ll=1,cl=2,hs=3,hl=4,ul=5,dl=6,fl=7,pl=0,Ad=1,Cd=2,Di=0,ml=1,gl=2,_l=3,vr=4,xl=5,vl=6,yl=7;var yh=300,bs=301,Ss=302,Zi=303,Ml=304,Eo=306,zn=1e3,ci=1001,Ra=1002,xn=1003,Rd=1004;var Ao=1005;var jt=1006,bl=1007;var pi=1008;var In=1009,Mh=1010,bh=1011,yr=1012,Sl=1013,mi=1014,ti=1015,yn=1016,Tl=1017,wl=1018,Mr=1020,Sh=35902,Th=35899,wh=1021,Eh=1022,Xn=1023,nr=1026,br=1027,El=1028,Al=1029,Ah=1030,Cl=1031;var Rl=1033,Co=33776,Ro=33777,Po=33778,Io=33779,Pl=35840,Il=35841,Dl=35842,Ll=35843,Ul=36196,Nl=37492,Fl=37496,Ol=37808,Bl=37809,zl=37810,kl=37811,Vl=37812,Gl=37813,Hl=37814,Wl=37815,Xl=37816,ql=37817,Yl=37818,Zl=37819,Jl=37820,Kl=37821,$l=36492,jl=36494,Ql=36495,ec=36283,tc=36284,nc=36285,ic=36286;var eo=2300,Pa=2301,wa=2302,lh=2400,ch=2401,hh=2402;var Pd=3200,Id=3201;var sc=0,Dd=1,Mn="",Rt="srgb",us="srgb-linear",to="linear",lt="srgb";var ls=7680;var uh=519,Ld=512,Ud=513,Nd=514,Ch=515,Fd=516,Od=517,Bd=518,zd=519,Ia=35044,Rh=35048;var Ph="300 es",$n=2e3,no=2001;var hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pu=1234567,Kr=Math.PI/180,ds=180/Math.PI;function Ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Ih(i,e){return(i%e+e)%e}function Up(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Np(i,e,t){return i!==e?(t-i)/(e-i):0}function $r(i,e,t){return(1-t)*i+t*e}function Fp(i,e,t,n){return $r(i,e,1-Math.exp(-t*n))}function Op(i,e=1){return e-Math.abs(Ih(i,e*2)-e)}function Bp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function zp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function kp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Vp(i,e){return i+Math.random()*(e-i)}function Gp(i){return i*(.5-Math.random())}function Hp(i){i!==void 0&&(Pu=i);let e=Pu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wp(i){return i*Kr}function Xp(i){return i*ds}function qp(i){return(i&i-1)===0&&i!==0}function Yp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var bn={DEG2RAD:Kr,RAD2DEG:ds,generateUUID:Ri,clamp:je,euclideanModulo:Ih,mapLinear:Up,inverseLerp:Np,lerp:$r,damp:Fp,pingpong:Op,smoothstep:Bp,smootherstep:zp,randInt:kp,randFloat:Vp,randFloatSpread:Gp,seededRandom:Hp,degToRad:Wp,radToDeg:Xp,isPowerOfTwo:qp,ceilPowerOfTwo:Yp,floorPowerOfTwo:Zp,setQuaternionFromProperEuler:Jp,normalize:dt,denormalize:Kn},pe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*_,T=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let C=Math.sqrt(w),R=Math.atan2(C,p*T);m=Math.sin(m*R)/C,a=Math.sin(a*R)/C}let M=a*T;if(l=l*m+d*M,c=c*m+f*M,h=h*m+g*M,u=u*m+_*M,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Iu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Iu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nc.copy(this).projectOnVector(e),this.sub(Nc)}reflect(e){return this.sub(Nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nc=new D,Iu=new vn,Qe=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],T=s[1],w=s[4],M=s[7],C=s[2],R=s[5],S=s[8];return r[0]=o*_+a*T+l*C,r[3]=o*m+a*w+l*R,r[6]=o*p+a*M+l*S,r[1]=c*_+h*T+u*C,r[4]=c*m+h*w+u*R,r[7]=c*p+h*M+u*S,r[2]=d*_+f*T+g*C,r[5]=d*m+f*w+g*R,r[8]=d*p+f*M+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Fc.makeScale(e,t)),this}rotate(e){return this.premultiply(Fc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fc=new Qe;function Dh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kd(){let i=ir("canvas");return i.style.display="block",i}var Du={};function sr(i){i in Du||(Du[i]=!0,console.warn(i))}function Vd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Lu=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uu=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kp(){let i={enabled:!0,workingColorSpace:us,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===lt&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mn?to:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[us]:{primaries:e,whitePoint:n,transfer:to,toXYZ:Lu,fromXYZ:Uu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:Lu,fromXYZ:Uu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),i}var st=Kp();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,Da=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Os===void 0&&(Os=ir("canvas")),Os.width=e.width,Os.height=e.height;let s=Os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$p=0,rr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oc(s[o].image)):r.push(Oc(s[o]))}else r=Oc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jp=0,Bc=new D,nn=class i extends hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ci,s=ci,r=jt,o=pi,a=Xn,l=In,c=i.DEFAULT_ANISOTROPY,h=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Ri(),this.name="",this.source=new rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Bc).x}get height(){return this.source.getSize(Bc).y}get depth(){return this.source.getSize(Bc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zn:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case Ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zn:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case Ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=yh;nn.DEFAULT_ANISOTROPY=1;var Ct=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,M=(f+1)/2,C=(p+1)/2,R=(h+d)/4,S=(u+_)/4,I=(g+m)/4;return w>M&&w>C?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=R/n,r=S/n):M>C?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=I/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=S/r,s=I/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-_)/T,this.z=(d-h)/T,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},La=class extends hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new nn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new rr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends La{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},io=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ua=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jo.copy(n.boundingBox)),jo.applyMatrix4(e.matrixWorld),this.union(jo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),Qo.subVectors(this.max,kr),Bs.subVectors(e.a,kr),zs.subVectors(e.b,kr),ks.subVectors(e.c,kr),Ni.subVectors(zs,Bs),Fi.subVectors(ks,zs),ss.subVectors(Bs,ks);let t=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-ss.z,ss.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,ss.z,0,-ss.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-ss.y,ss.x,0];return!zc(t,Bs,zs,ks,Qo)||(t=[1,0,0,0,1,0,0,0,1],!zc(t,Bs,zs,ks,Qo))?!1:(ea.crossVectors(Ni,Fi),t=[ea.x,ea.y,ea.z],zc(t,Bs,zs,ks,Qo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Si=[new D,new D,new D,new D,new D,new D,new D,new D],Yn=new D,jo=new ui,Bs=new D,zs=new D,ks=new D,Ni=new D,Fi=new D,ss=new D,kr=new D,Qo=new D,ea=new D,rs=new D;function zc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){rs.fromArray(i,r);let a=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=e.dot(rs),c=t.dot(rs),h=n.dot(rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qp=new ui,Vr=new D,kc=new D,di=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);let t=Vr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Vr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(kc)),this.expandByPoint(Vr.copy(e.center).sub(kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ti=new D,Vc=new D,ta=new D,Oi=new D,Gc=new D,na=new D,Hc=new D,Gi=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vc.copy(e).add(t).multiplyScalar(.5),ta.copy(t).sub(e).normalize(),Oi.copy(this.origin).sub(Vc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ta),a=Oi.dot(this.direction),l=-Oi.dot(ta),c=Oi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vc).addScaledVector(ta,d),f}intersectSphere(e,t){Ti.subVectors(e.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,s,r){Gc.subVectors(t,e),na.subVectors(n,e),Hc.crossVectors(Gc,na);let o=this.direction.dot(Hc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Oi.subVectors(this.origin,e);let l=a*this.direction.dot(na.crossVectors(Oi,na));if(l<0)return null;let c=a*this.direction.dot(Gc.cross(Oi));if(c<0||l+c>o)return null;let h=-a*Oi.dot(Hc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ct=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,_,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),o=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(em,e,tm)}lookAt(e,t,n){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Bi.crossVectors(n,Cn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Bi.crossVectors(n,Cn)),Bi.normalize(),ia.crossVectors(Cn,Bi),s[0]=Bi.x,s[4]=ia.x,s[8]=Cn.x,s[1]=Bi.y,s[5]=ia.y,s[9]=Cn.y,s[2]=Bi.z,s[6]=ia.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],T=n[3],w=n[7],M=n[11],C=n[15],R=s[0],S=s[4],I=s[8],y=s[12],b=s[1],P=s[5],U=s[9],F=s[13],O=s[2],q=s[6],X=s[10],ae=s[14],J=s[3],ge=s[7],k=s[11],G=s[15];return r[0]=o*R+a*b+l*O+c*J,r[4]=o*S+a*P+l*q+c*ge,r[8]=o*I+a*U+l*X+c*k,r[12]=o*y+a*F+l*ae+c*G,r[1]=h*R+u*b+d*O+f*J,r[5]=h*S+u*P+d*q+f*ge,r[9]=h*I+u*U+d*X+f*k,r[13]=h*y+u*F+d*ae+f*G,r[2]=g*R+_*b+m*O+p*J,r[6]=g*S+_*P+m*q+p*ge,r[10]=g*I+_*U+m*X+p*k,r[14]=g*y+_*F+m*ae+p*G,r[3]=T*R+w*b+M*O+C*J,r[7]=T*S+w*P+M*q+C*ge,r[11]=T*I+w*U+M*X+C*k,r[15]=T*y+w*F+M*ae+C*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+_*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],T=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,w=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,M=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,C=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,R=t*T+n*w+s*M+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/R;return e[0]=T*S,e[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*S,e[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*S,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*S,e[4]=w*S,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*S,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*S,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*S,e[8]=M*S,e[9]=(g*u*r-h*_*r-g*n*f+t*_*f+h*n*p-t*u*p)*S,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*p+t*a*p)*S,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*S,e[12]=C*S,e[13]=(h*_*s-g*u*s+g*n*d-t*_*d-h*n*m+t*u*m)*S,e[14]=(g*a*s-o*_*s-g*n*l+t*_*l+o*n*m-t*a*m)*S,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*S,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,T=l*c,w=l*h,M=l*u,C=n.x,R=n.y,S=n.z;return s[0]=(1-(_+p))*C,s[1]=(f+M)*C,s[2]=(g-w)*C,s[3]=0,s[4]=(f-M)*R,s[5]=(1-(d+p))*R,s[6]=(m+T)*R,s[7]=0,s[8]=(g+w)*S,s[9]=(m-T)*S,s[10]=(1-(d+_))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Vs.set(s[0],s[1],s[2]).length(),o=Vs.set(s[4],s[5],s[6]).length(),a=Vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Zn.copy(this);let c=1/r,h=1/o,u=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,t.setFromRotationMatrix(Zn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=$n,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===$n)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===no)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=$n,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===$n)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===no)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vs=new D,Zn=new ct,em=new D(0,0,0),tm=new D(1,1,1),Bi=new D,ia=new D,Cn=new D,Nu=new ct,Fu=new vn,kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var so=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},nm=0,Ou=new D,Gs=new vn,wi=new ct,sa=new D,Gr=new D,im=new D,sm=new vn,Bu=new D(1,0,0),zu=new D(0,1,0),ku=new D(0,0,1),Vu={type:"added"},rm={type:"removed"},Hs={type:"childadded",child:null},Wc={type:"childremoved",child:null},yt=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new kn,n=new vn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new Qe}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new so,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(Bu,e)}rotateY(e){return this.rotateOnAxis(zu,e)}rotateZ(e){return this.rotateOnAxis(ku,e)}translateOnAxis(e,t){return Ou.copy(e).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bu,e)}translateY(e){return this.translateOnAxis(zu,e)}translateZ(e){return this.translateOnAxis(ku,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sa.copy(e):sa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Gr,sa,this.up):wi.lookAt(sa,Gr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(wi),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vu),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rm),Wc.child=e,this.dispatchEvent(Wc),Wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vu),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,im),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,sm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};yt.DEFAULT_UP=new D(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new D,Ei=new D,Xc=new D,Ai=new D,Ws=new D,Xs=new D,Gu=new D,qc=new D,Yc=new D,Zc=new D,Jc=new Ct,Kc=new Ct,$c=new Ct,Ci=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),Ei.subVectors(n,t),Xc.subVectors(e,t);let o=Jn.dot(Jn),a=Jn.dot(Ei),l=Jn.dot(Xc),c=Ei.dot(Ei),h=Ei.dot(Xc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Jc.setScalar(0),Kc.setScalar(0),$c.setScalar(0),Jc.fromBufferAttribute(e,t),Kc.fromBufferAttribute(e,n),$c.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Jc,r.x),o.addScaledVector(Kc,r.y),o.addScaledVector($c,r.z),o}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),Ei.subVectors(e,t),Jn.cross(Ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Jn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ws.subVectors(s,n),Xs.subVectors(r,n),qc.subVectors(e,n);let l=Ws.dot(qc),c=Xs.dot(qc);if(l<=0&&c<=0)return t.copy(n);Yc.subVectors(e,s);let h=Ws.dot(Yc),u=Xs.dot(Yc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ws,o);Zc.subVectors(e,r);let f=Ws.dot(Zc),g=Xs.dot(Zc);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Xs,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Gu.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Gu,a);let p=1/(m+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(Ws,o).addScaledVector(Xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},ra={h:0,s:0,l:0};function jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=Ih(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=jc(o,r,e+1/3),this.g=jc(o,r,e),this.b=jc(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Rt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let n=Gd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return st.workingToColorSpace(tn.copy(this),e),Math.round(je(tn.r*255,0,255))*65536+Math.round(je(tn.g*255,0,255))*256+Math.round(je(tn.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(tn.copy(this),t);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Rt){st.workingToColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,s=tn.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(ra);let n=$r(zi.h,ra.h,t),s=$r(zi.s,ra.s,t),r=$r(zi.l,ra.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new De;De.NAMES=Gd;var om=0,Vn=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=cs,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ca,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cs&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ca&&(n.blendDst=this.blendDst),this.blendEquation!==Vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ot=class extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new D,oa=new pe,am=0,Wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:am++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ia,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oa.fromBufferAttribute(this,t),oa.applyMatrix3(e),this.setXY(t,oa.x,oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ia&&(e.usage=this.usage),e}};var ro=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var oo=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ve=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},lm=0,Bn=new ct,Qc=new yt,qs=new D,Rn=new ui,Hr=new ui,Jt=new D,rt=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dh(e)?oo:ro)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return Qc.lookAt(e),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Hr.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(Rn.min,Hr.min),Rn.expandByPoint(Jt),Jt.addVectors(Rn.max,Hr.max),Rn.expandByPoint(Jt)):(Rn.expandByPoint(Hr.min),Rn.expandByPoint(Hr.max))}Rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Jt.fromBufferAttribute(a,c),l&&(qs.fromBufferAttribute(e,c),Jt.add(qs)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new D,l[I]=new D;let c=new D,h=new D,u=new D,d=new pe,f=new pe,g=new pe,_=new D,m=new D;function p(I,y,b){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[I].add(_),a[y].add(_),a[b].add(_),l[I].add(m),l[y].add(m),l[b].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,y=T.length;I<y;++I){let b=T[I],P=b.start,U=b.count;for(let F=P,O=P+U;F<O;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let w=new D,M=new D,C=new D,R=new D;function S(I){C.fromBufferAttribute(s,I),R.copy(C);let y=a[I];w.copy(y),w.sub(C.multiplyScalar(C.dot(y))).normalize(),M.crossVectors(R,y);let P=M.dot(l[I])<0?-1:1;o.setXYZW(I,w.x,w.y,w.z,P)}for(let I=0,y=T.length;I<y;++I){let b=T[I],P=b.start,U=b.count;for(let F=P,O=P+U;F<O;F+=3)S(e.getX(F+0)),S(e.getX(F+1)),S(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Wt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hu=new ct,os=new Gi,aa=new di,Wu=new D,la=new D,ca=new D,ha=new D,eh=new D,ua=new D,Xu=new D,da=new D,tt=class extends yt{constructor(e=new rt,t=new ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ua.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(eh.fromBufferAttribute(u,e),o?ua.addScaledVector(eh,h):ua.addScaledVector(eh.sub(t),h))}t.add(ua)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),os.copy(e.ray).recast(e.near),!(aa.containsPoint(os.origin)===!1&&(os.intersectSphere(aa,Wu)===null||os.origin.distanceToSquared(Wu)>(e.far-e.near)**2))&&(Hu.copy(r).invert(),os.copy(e.ray).applyMatrix4(Hu),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],T=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=T,C=w;M<C;M+=3){let R=a.getX(M),S=a.getX(M+1),I=a.getX(M+2);s=fa(this,p,e,n,c,h,u,R,S,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let T=a.getX(m),w=a.getX(m+1),M=a.getX(m+2);s=fa(this,o,e,n,c,h,u,T,w,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],T=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=T,C=w;M<C;M+=3){let R=M,S=M+1,I=M+2;s=fa(this,p,e,n,c,h,u,R,S,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let T=m,w=m+1,M=m+2;s=fa(this,o,e,n,c,h,u,T,w,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function cm(i,e,t,n,s,r,o,a){let l;if(e.side===Qt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===jn,a),l===null)return null;da.copy(a),da.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(da);return c<t.near||c>t.far?null:{distance:c,point:da.clone(),object:i}}function fa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,la),i.getVertexPosition(l,ca),i.getVertexPosition(c,ha);let h=cm(i,e,t,n,la,ca,ha,Xu);if(h){let u=new D;Ci.getBarycoord(Xu,la,ca,ha,u),s&&(h.uv=Ci.getInterpolatedAttribute(s,a,l,c,u,new pe)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,a,l,c,u,new pe)),o&&(h.normal=Ci.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};Ci.getNormal(la,ca,ha,d.normal),h.face=d,h.barycoord=u}return h}var dn=class i extends rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(u,2));function g(_,m,p,T,w,M,C,R,S,I,y){let b=M/S,P=C/I,U=M/2,F=C/2,O=R/2,q=S+1,X=I+1,ae=0,J=0,ge=new D;for(let k=0;k<X;k++){let G=k*P-F;for(let ne=0;ne<q;ne++){let fe=ne*b-U;ge[_]=fe*T,ge[m]=G*w,ge[p]=O,c.push(ge.x,ge.y,ge.z),ge[_]=0,ge[m]=0,ge[p]=R>0?1:-1,h.push(ge.x,ge.y,ge.z),u.push(ne/S),u.push(1-k/I),ae+=1}}for(let k=0;k<I;k++)for(let G=0;G<S;G++){let ne=d+G+q*k,fe=d+G+q*(k+1),me=d+(G+1)+q*(k+1),de=d+(G+1)+q*k;l.push(ne,fe,de),l.push(fe,me,de),J+=6}a.addGroup(f,J,y),f+=J,d+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ts(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=Ts(i[t]);for(let s in n)e[s]=n[s]}return e}function hm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Lh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Li={clone:Ts,merge:sn},um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=um,this.fragmentShader=dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=hm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ao=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new D,qu=new pe,Yu=new pe,Lt=class extends ao{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ds*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,qu,Yu),t.subVectors(Yu,qu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ys=-90,Zs=1,or=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Lt(Ys,Zs,e,t);s.layers=this.layers,this.add(s);let r=new Lt(Ys,Zs,e,t);r.layers=this.layers,this.add(r);let o=new Lt(Ys,Zs,e,t);o.layers=this.layers,this.add(o);let a=new Lt(Ys,Zs,e,t);a.layers=this.layers,this.add(a);let l=new Lt(Ys,Zs,e,t);l.layers=this.layers,this.add(l);let c=new Lt(Ys,Zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===no)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},lo=class extends nn{constructor(e=[],t=bs,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ar=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new lo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new dn(5,5,5),r=new Mt({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:ei});r.uniforms.tEquirect.value=t;let o=new tt(s,r),a=t.minFilter;return t.minFilter===pi&&(t.minFilter=jt),new or(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},St=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},fm={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new St;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},co=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fs=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ho=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ia,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},un=new D,cr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},hr=class extends Vn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Js,Wr=new D,Ks=new D,$s=new D,js=new pe,Xr=new pe,Hd=new ct,pa=new D,qr=new D,ma=new D,Zu=new pe,th=new pe,Ju=new pe,uo=class extends yt{constructor(e=new hr){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ho(t,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new cr(n,3,0,!1)),Js.setAttribute("uv",new cr(n,2,3,!1))}this.geometry=Js,this.material=e,this.center=new pe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),Hd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-$s.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ga(pa.set(-.5,-.5,0),$s,o,Ks,s,r),ga(qr.set(.5,-.5,0),$s,o,Ks,s,r),ga(ma.set(.5,.5,0),$s,o,Ks,s,r),Zu.set(0,0),th.set(1,0),Ju.set(1,1);let a=e.ray.intersectTriangle(pa,qr,ma,!1,Wr);if(a===null&&(ga(qr.set(-.5,.5,0),$s,o,Ks,s,r),th.set(0,1),a=e.ray.intersectTriangle(pa,ma,qr,!1,Wr),a===null))return;let l=e.ray.origin.distanceTo(Wr);l<e.near||l>e.far||t.push({distance:l,point:Wr.clone(),uv:Ci.getInterpolation(Wr,pa,qr,ma,Zu,th,Ju,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ga(i,e,t,n,s,r){js.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Xr.x=r*js.x-s*js.y,Xr.y=s*js.x+r*js.y):Xr.copy(js),i.copy(e),i.x+=Xr.x,i.y+=Xr.y,i.applyMatrix4(Hd)}var ur=class extends nn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=xn,h=xn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hi=class extends Wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new ct,Ku=new ct,_a=[],$u=new ui,pm=new ct,Yr=new tt,Zr=new di,Qn=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),$u.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union($u)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),Zr.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),e.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),Ku.multiplyMatrices(n,Qs),Yr.matrixWorld=Ku,Yr.raycast(e,_a);for(let o=0,a=_a.length;o<a;o++){let l=_a[o];l.instanceId=r,l.object=this,t.push(l)}_a.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ur(new Float32Array(s*this.count),s,this.count,El,ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nh=new D,mm=new D,gm=new Qe,_n=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=nh.subVectors(n,t).cross(mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(nh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gm.getNormalMatrix(e),s=this.coplanarPoint(nh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new di,_m=new pe(.5,.5),xa=new D,dr=class{constructor(e=new _n,t=new _n,n=new _n,s=new _n,r=new _n,o=new _n){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],T=r[12],w=r[13],M=r[14],C=r[15];if(s[0].setComponents(c-o,f-h,p-g,C-T).normalize(),s[1].setComponents(c+o,f+h,p+g,C+T).normalize(),s[2].setComponents(c+a,f+u,p+_,C+w).normalize(),s[3].setComponents(c-a,f-u,p-_,C-w).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,f-d,p-m,C-M).normalize();else if(s[4].setComponents(c-l,f-d,p-m,C-M).normalize(),t===$n)s[5].setComponents(c+l,f+d,p+m,C+M).normalize();else if(t===no)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);let t=_m.distanceTo(e.center);return as.radius=.7071067811865476+t,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xa.x=s.normal.x>0?e.max.x:e.min.x,xa.y=s.normal.y>0?e.max.y:e.min.y,xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Na=class extends Vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fa=new D,Oa=new D,ju=new ct,Jr=new Gi,va=new di,ih=new D,Qu=new D,Ba=class extends yt{constructor(e=new rt,t=new Na){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Fa.fromBufferAttribute(t,s-1),Oa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Fa.distanceTo(Oa);e.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=r,e.ray.intersectsSphere(va)===!1)return;ju.copy(s).invert(),Jr.copy(e.ray).applyMatrix4(ju);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){let p=h.getX(_),T=h.getX(_+1),w=ya(this,e,Jr,l,p,T,_);w&&t.push(w)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=ya(this,e,Jr,l,_,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){let p=ya(this,e,Jr,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=ya(this,e,Jr,l,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ya(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Fa.fromBufferAttribute(a,s),Oa.fromBufferAttribute(a,r),t.distanceSqToSegment(Fa,Oa,ih,Qu)>n)return;ih.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ih);if(!(c<e.near||c>e.far))return{distance:c,point:Qu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ed=new D,td=new D,fo=class extends Ba{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ed.fromBufferAttribute(t,s),td.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ed.distanceTo(td);e.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var za=class extends Vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nd=new ct,dh=new Gi,Ma=new di,ba=new D,po=class extends yt{constructor(e=new rt,t=new za){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),Ma.radius+=r,e.ray.intersectsSphere(Ma)===!1)return;nd.copy(s).invert(),dh.copy(e.ray).applyMatrix4(nd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=c.getX(g);ba.fromBufferAttribute(u,m),id(ba,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)ba.fromBufferAttribute(u,g),id(ba,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function id(i,e,t,n,s,r,o){let a=dh.distanceSqToPoint(i);if(a<t){let l=new D;dh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Gn=class extends nn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ps=class extends nn{constructor(e,t,n=mi,s,r,o,a=xn,l=xn,c,h=nr,u=1){if(h!==nr&&h!==br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},mo=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ii=class i extends rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,h=new pe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Hn=class i extends rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;T(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(f,2));function T(){let M=new D,C=new D,R=0,S=(t-e)/n;for(let I=0;I<=r;I++){let y=[],b=I/r,P=b*(t-e)+e;for(let U=0;U<=s;U++){let F=U/s,O=F*l+a,q=Math.sin(O),X=Math.cos(O);C.x=P*q,C.y=-b*n+m,C.z=P*X,u.push(C.x,C.y,C.z),M.set(q,S,X).normalize(),d.push(M.x,M.y,M.z),f.push(F,1-b),y.push(g++)}_.push(y)}for(let I=0;I<s;I++)for(let y=0;y<r;y++){let b=_[y][I],P=_[y+1][I],U=_[y+1][I+1],F=_[y][I+1];(e>0||y!==0)&&(h.push(b,P,F),R+=3),(t>0||y!==r-1)&&(h.push(P,U,F),R+=3)}c.addGroup(p,R,0),p+=R}function w(M){let C=g,R=new pe,S=new D,I=0,y=M===!0?e:t,b=M===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;let P=g;for(let U=0;U<=s;U++){let O=U/s*l+a,q=Math.cos(O),X=Math.sin(O);S.x=y*X,S.y=m*b,S.z=y*q,u.push(S.x,S.y,S.z),d.push(0,b,0),R.x=q*.5+.5,R.y=X*.5*b+.5,f.push(R.x,R.y),g++}for(let U=0;U<s;U++){let F=C+U,O=P+U;M===!0?h.push(O,O+1,F):h.push(O+1,O,F),I+=3}c.addGroup(p,I,M===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new pe:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new ct;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(je(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(je(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},go=class extends Wn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ka=class extends go{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Uh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Sa=new D,sh=new Uh,rh=new Uh,oh=new Uh,fr=class extends Wn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Sa.subVectors(s[0],s[1]).add(s[0]),c=Sa);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),sh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),rh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),oh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(sh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),rh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),oh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(sh.calc(l),rh.calc(l),oh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function xm(i,e){let t=1-i;return t*t*e}function vm(i,e){return 2*(1-i)*i*e}function ym(i,e){return i*i*e}function jr(i,e,t,n){return xm(i,e)+vm(i,t)+ym(i,n)}function Mm(i,e){let t=1-i;return t*t*t*e}function bm(i,e){let t=1-i;return 3*t*t*i*e}function Sm(i,e){return 3*(1-i)*i*i*e}function Tm(i,e){return i*i*i*e}function Qr(i,e,t,n,s){return Mm(i,e)+bm(i,t)+Sm(i,n)+Tm(i,s)}var Va=class extends Wn{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(e,s.x,r.x,o.x,a.x),Qr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ga=class extends Wn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(e,s.x,r.x,o.x,a.x),Qr(e,s.y,r.y,o.y,a.y),Qr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ha=class extends Wn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends Wn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends Wn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(jr(e,s.x,r.x,o.x),jr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends Wn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(jr(e,s.x,r.x,o.x),jr(e,s.y,r.y,o.y),jr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(sd(a,l.x,c.x,h.x,u.x),sd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},wm=Object.freeze({__proto__:null,ArcCurve:ka,CatmullRomCurve3:fr,CubicBezierCurve:Va,CubicBezierCurve3:Ga,EllipseCurve:go,LineCurve:Ha,LineCurve3:Wa,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:_o,SplineCurve:qa});var xo=class i extends rt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=je(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new D,d=new pe,f=new D,g=new D,_=new D,m=0,p=0;for(let T=0;T<=e.length-1;T++)switch(T){case 0:m=e[T+1].x-e[T].x,p=e[T+1].y-e[T].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[T+1].x-e[T].x,p=e[T+1].y-e[T].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let T=0;T<=t;T++){let w=n+T*h*s,M=Math.sin(w),C=Math.cos(w);for(let R=0;R<=e.length-1;R++){u.x=e[R].x*M,u.y=e[R].y,u.z=e[R].x*C,o.push(u.x,u.y,u.z),d.x=T/t,d.y=R/(e.length-1),a.push(d.x,d.y);let S=l[3*R+0]*M,I=l[3*R+1],y=l[3*R+0]*C;c.push(S,I,y)}}for(let T=0;T<t;T++)for(let w=0;w<e.length-1;w++){let M=w+T*e.length,C=M,R=M+e.length,S=M+e.length+1,I=M+1;r.push(C,R,I),r.push(S,I,R)}this.setIndex(r),this.setAttribute("position",new Ve(o,3)),this.setAttribute("uv",new Ve(a,2)),this.setAttribute("normal",new Ve(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Tt=class i extends rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let T=p*d-o;for(let w=0;w<c;w++){let M=w*u-r;g.push(M,-T,0),_.push(0,0,1),m.push(w/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<a;T++){let w=T+c*p,M=T+c*(p+1),C=T+1+c*(p+1),R=T+1+c*p;f.push(w,M,R),f.push(M,C,R)}this.setIndex(f),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ms=class i extends rt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new D,g=new pe;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let p=0;p<n;p++){let T=p+m,w=T,M=T+n+1,C=T+n+2,R=T+1;a.push(w,M,R),a.push(M,C,R)}}this.setIndex(a),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var gs=class i extends rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,d=new D,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let T=[],w=p/n,M=0;p===0&&o===0?M=.5/t:p===n&&l===Math.PI&&(M=-.5/t);for(let C=0;C<=t;C++){let R=C/t;u.x=-e*Math.cos(s+R*r)*Math.sin(o+w*a),u.y=e*Math.cos(o+w*a),u.z=e*Math.sin(s+R*r)*Math.sin(o+w*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(R+M,1-w),T.push(c++)}h.push(T)}for(let p=0;p<n;p++)for(let T=0;T<t;T++){let w=h[p][T+1],M=h[p][T],C=h[p+1][T],R=h[p+1][T+1];(p!==0||o>0)&&f.push(w,M,R),(p!==n-1||l<Math.PI)&&f.push(M,C,R)}this.setIndex(f),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var pr=class i extends rt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,T=(s+1)*f+g;o.push(_,m,T),o.push(m,p,T)}this.setIndex(o),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var vo=class i extends rt{constructor(e=new _o(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new pe,h=new D,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(f,2));function _(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),T(),p()}function m(w){h=e.getPointAt(w/t,h);let M=o.normals[w],C=o.binormals[w];for(let R=0;R<=s;R++){let S=R/s*Math.PI*2,I=Math.sin(S),y=-Math.cos(S);l.x=y*M.x+I*C.x,l.y=y*M.y+I*C.y,l.z=y*M.z+I*C.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let w=1;w<=t;w++)for(let M=1;M<=s;M++){let C=(s+1)*(w-1)+(M-1),R=(s+1)*w+(M-1),S=(s+1)*w+M,I=(s+1)*(w-1)+M;g.push(C,R,I),g.push(R,S,I)}}function T(){for(let w=0;w<=t;w++)for(let M=0;M<=s;M++)c.x=w/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new wm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var yo=class extends Mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ft=class extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mr=class extends ft{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Xt=class extends Vn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ya=class extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Za=class extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ta(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Em(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _s=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ja=class extends _s{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ch:r=e,a=2*t-n;break;case hh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ch:o=e,l=2*n-t;break;case hh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,T=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,w=(-1-f)*m+(1.5+f)*_+.5*g,M=f*m-f*_;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+T*o[c+C]+w*o[l+C]+M*o[u+C];return r}},Ka=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},$a=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ta(t,this.TimeBufferType),this.values=Ta(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ta(e.times,Array),values:Ta(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ja(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case eo:t=this.InterpolantFactoryMethodDiscrete;break;case Pa:t=this.InterpolantFactoryMethodLinear;break;case wa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return Pa;case this.InterpolantFactoryMethodSmooth:return wa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Em(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Pa;var Wi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=eo;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};ja.prototype.ValueTypeName="color";var Qa=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Qa.prototype.ValueTypeName="number";var el=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Mo=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=eo;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};tl.prototype.ValueTypeName="vector";var Ea={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},nl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Wd=new nl,gr=class{constructor(e){this.manager=e!==void 0?e:Wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};gr.DEFAULT_MATERIAL_NAME="__DEFAULT";var er=new WeakMap,il=class extends gr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ea.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=er.get(o);u===void 0&&(u=[],er.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=ir("img");function l(){h(),t&&t(this);let u=er.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}er.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Ea.remove(`image:${e}`);let d=er.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}er.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ea.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var bo=class extends gr{constructor(e){super(e)}load(e,t,n,s){let r=new nn,o=new il(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},_r=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},xs=class extends _r{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ah=new ct,rd=new D,od=new D,sl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;rd.setFromMatrixPosition(e.matrixWorld),t.position.copy(rd),od.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(od),t.updateMatrixWorld(),ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ah,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fh=class extends sl{constructor(){super(new Lt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ds*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},So=class extends _r{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new fh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var vs=class extends ao{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ph=class extends sl{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ys=class extends _r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new ph}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var rl=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},To=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Nh="\\[\\]\\.:\\/",Am=new RegExp("["+Nh+"]","g"),Fh="[^"+Nh+"]",Cm="[^"+Nh.replace("\\.","")+"]",Rm=/((?:WC+[\/:])*)/.source.replace("WC",Fh),Pm=/(WCOD+)?/.source.replace("WCOD",Cm),Im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),Dm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),Lm=new RegExp("^"+Rm+Pm+Im+Dm+"$"),Um=["material","materials","bones","map"],mh=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Am,"")}static parseTrackName(e){let t=Lm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Um.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=mh;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jv=new Float32Array(1);var xr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var wo=class extends hi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Oh(i,e,t,n){let s=Nm(n);switch(t){case wh:return i*e;case El:return i*e/s.components*s.byteLength;case Al:return i*e/s.components*s.byteLength;case Ah:return i*e*2/s.components*s.byteLength;case Cl:return i*e*2/s.components*s.byteLength;case Eh:return i*e*3/s.components*s.byteLength;case Xn:return i*e*4/s.components*s.byteLength;case Rl:return i*e*4/s.components*s.byteLength;case Co:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Po:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:case Ll:return Math.max(i,16)*Math.max(e,8)/4;case Pl:case Dl:return Math.max(i,8)*Math.max(e,8)/2;case Ul:case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $l:case jl:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ec:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case nc:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nm(i){switch(i){case In:case Mh:return{byteLength:1,components:1};case yr:case bh:case yn:return{byteLength:2,components:1};case Tl:case wl:return{byteLength:2,components:4};case mi:case Sl:case ti:return{byteLength:4,components:1};case Sh:case Th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function mf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function km(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ym=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,e0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,t0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,h0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,u0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,d0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_0="gl_FragColor = linearToOutputTexel( gl_FragColor );",x0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,T0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,R0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,L0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,U0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,z0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,k0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,G0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,K0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,wg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ug=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ng=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Yg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Jg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,e_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,t_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,n_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,r_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,a_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,l_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,c_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,u_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,m_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,g_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,__=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,x_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,v_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,et={alphahash_fragment:Vm,alphahash_pars_fragment:Gm,alphamap_fragment:Hm,alphamap_pars_fragment:Wm,alphatest_fragment:Xm,alphatest_pars_fragment:qm,aomap_fragment:Ym,aomap_pars_fragment:Zm,batching_pars_vertex:Jm,batching_vertex:Km,begin_vertex:$m,beginnormal_vertex:jm,bsdfs:Qm,iridescence_fragment:e0,bumpmap_pars_fragment:t0,clipping_planes_fragment:n0,clipping_planes_pars_fragment:i0,clipping_planes_pars_vertex:s0,clipping_planes_vertex:r0,color_fragment:o0,color_pars_fragment:a0,color_pars_vertex:l0,color_vertex:c0,common:h0,cube_uv_reflection_fragment:u0,defaultnormal_vertex:d0,displacementmap_pars_vertex:f0,displacementmap_vertex:p0,emissivemap_fragment:m0,emissivemap_pars_fragment:g0,colorspace_fragment:_0,colorspace_pars_fragment:x0,envmap_fragment:v0,envmap_common_pars_fragment:y0,envmap_pars_fragment:M0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:L0,envmap_vertex:S0,fog_vertex:T0,fog_pars_vertex:w0,fog_fragment:E0,fog_pars_fragment:A0,gradientmap_pars_fragment:C0,lightmap_pars_fragment:R0,lights_lambert_fragment:P0,lights_lambert_pars_fragment:I0,lights_pars_begin:D0,lights_toon_fragment:U0,lights_toon_pars_fragment:N0,lights_phong_fragment:F0,lights_phong_pars_fragment:O0,lights_physical_fragment:B0,lights_physical_pars_fragment:z0,lights_fragment_begin:k0,lights_fragment_maps:V0,lights_fragment_end:G0,logdepthbuf_fragment:H0,logdepthbuf_pars_fragment:W0,logdepthbuf_pars_vertex:X0,logdepthbuf_vertex:q0,map_fragment:Y0,map_pars_fragment:Z0,map_particle_fragment:J0,map_particle_pars_fragment:K0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:j0,morphinstance_vertex:Q0,morphcolor_vertex:eg,morphnormal_vertex:tg,morphtarget_pars_vertex:ng,morphtarget_vertex:ig,normal_fragment_begin:sg,normal_fragment_maps:rg,normal_pars_fragment:og,normal_pars_vertex:ag,normal_vertex:lg,normalmap_pars_fragment:cg,clearcoat_normal_fragment_begin:hg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:dg,iridescence_pars_fragment:fg,opaque_fragment:pg,packing:mg,premultiplied_alpha_fragment:gg,project_vertex:_g,dithering_fragment:xg,dithering_pars_fragment:vg,roughnessmap_fragment:yg,roughnessmap_pars_fragment:Mg,shadowmap_pars_fragment:bg,shadowmap_pars_vertex:Sg,shadowmap_vertex:Tg,shadowmask_pars_fragment:wg,skinbase_vertex:Eg,skinning_pars_vertex:Ag,skinning_vertex:Cg,skinnormal_vertex:Rg,specularmap_fragment:Pg,specularmap_pars_fragment:Ig,tonemapping_fragment:Dg,tonemapping_pars_fragment:Lg,transmission_fragment:Ug,transmission_pars_fragment:Ng,uv_pars_fragment:Fg,uv_pars_vertex:Og,uv_vertex:Bg,worldpos_vertex:zg,background_vert:kg,background_frag:Vg,backgroundCube_vert:Gg,backgroundCube_frag:Hg,cube_vert:Wg,cube_frag:Xg,depth_vert:qg,depth_frag:Yg,distanceRGBA_vert:Zg,distanceRGBA_frag:Jg,equirect_vert:Kg,equirect_frag:$g,linedashed_vert:jg,linedashed_frag:Qg,meshbasic_vert:e_,meshbasic_frag:t_,meshlambert_vert:n_,meshlambert_frag:i_,meshmatcap_vert:s_,meshmatcap_frag:r_,meshnormal_vert:o_,meshnormal_frag:a_,meshphong_vert:l_,meshphong_frag:c_,meshphysical_vert:h_,meshphysical_frag:u_,meshtoon_vert:d_,meshtoon_frag:f_,points_vert:p_,points_frag:m_,shadow_vert:g_,shadow_frag:__,sprite_vert:x_,sprite_frag:v_},we={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},gi={basic:{uniforms:sn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:sn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new De(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:sn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:sn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:sn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new De(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:sn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:sn([we.points,we.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:sn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:sn([we.common,we.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:sn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:sn([we.sprite,we.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:sn([we.common,we.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:sn([we.lights,we.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};gi.physical={uniforms:sn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var rc={r:0,b:0,g:0},ws=new kn,y_=new ct;function M_(i,e,t,n,s,r,o){let a=new De(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?t:e).get(M)),M}function _(w){let M=!1,C=g(w);C===null?p(a,l):C&&C.isColor&&(p(C,1),M=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,M){let C=g(M);C&&(C.isCubeTexture||C.mapping===Eo)?(h===void 0&&(h=new tt(new dn(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:Ts(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,S,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ws.copy(M.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(y_.makeRotationFromEuler(ws)),h.material.toneMapped=st.getTransfer(C.colorSpace)!==lt,(u!==C||d!==C.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new tt(new Tt(2,2),new Mt({name:"BackgroundMaterial",uniforms:Ts(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=st.getTransfer(C.colorSpace)!==lt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=C,d=C.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,M){w.getRGB(rc,Lh(i)),n.buffers.color.setClear(rc.r,rc.g,rc.b,M,o)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:_,addToRenderList:m,dispose:T}}function b_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,P,U,F,O){let q=!1,X=u(F,U,P);r!==X&&(r=X,c(r.object)),q=f(b,F,U,O),q&&g(b,F,U,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,M(b,P,U,F),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,P,U){let F=U.wireframe===!0,O=n[b.id];O===void 0&&(O={},n[b.id]=O);let q=O[P.id];q===void 0&&(q={},O[P.id]=q);let X=q[F];return X===void 0&&(X=d(l()),q[F]=X),X}function d(b){let P=[],U=[],F=[];for(let O=0;O<t;O++)P[O]=0,U[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:F,object:b,attributes:{},index:null}}function f(b,P,U,F){let O=r.attributes,q=P.attributes,X=0,ae=U.getAttributes();for(let J in ae)if(ae[J].location>=0){let k=O[J],G=q[J];if(G===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(G=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(G=b.instanceColor)),k===void 0||k.attribute!==G||G&&k.data!==G.data)return!0;X++}return r.attributesNum!==X||r.index!==F}function g(b,P,U,F){let O={},q=P.attributes,X=0,ae=U.getAttributes();for(let J in ae)if(ae[J].location>=0){let k=q[J];k===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(k=b.instanceColor));let G={};G.attribute=k,k&&k.data&&(G.data=k.data),O[J]=G,X++}r.attributes=O,r.attributesNum=X,r.index=F}function _(){let b=r.newAttributes;for(let P=0,U=b.length;P<U;P++)b[P]=0}function m(b){p(b,0)}function p(b,P){let U=r.newAttributes,F=r.enabledAttributes,O=r.attributeDivisors;U[b]=1,F[b]===0&&(i.enableVertexAttribArray(b),F[b]=1),O[b]!==P&&(i.vertexAttribDivisor(b,P),O[b]=P)}function T(){let b=r.newAttributes,P=r.enabledAttributes;for(let U=0,F=P.length;U<F;U++)P[U]!==b[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function w(b,P,U,F,O,q,X){X===!0?i.vertexAttribIPointer(b,P,U,O,q):i.vertexAttribPointer(b,P,U,F,O,q)}function M(b,P,U,F){_();let O=F.attributes,q=U.getAttributes(),X=P.defaultAttributeValues;for(let ae in q){let J=q[ae];if(J.location>=0){let ge=O[ae];if(ge===void 0&&(ae==="instanceMatrix"&&b.instanceMatrix&&(ge=b.instanceMatrix),ae==="instanceColor"&&b.instanceColor&&(ge=b.instanceColor)),ge!==void 0){let k=ge.normalized,G=ge.itemSize,ne=e.get(ge);if(ne===void 0)continue;let fe=ne.buffer,me=ne.type,de=ne.bytesPerElement,j=me===i.INT||me===i.UNSIGNED_INT||ge.gpuType===Sl;if(ge.isInterleavedBufferAttribute){let oe=ge.data,_e=oe.stride,Ue=ge.offset;if(oe.isInstancedInterleavedBuffer){for(let Pe=0;Pe<J.locationSize;Pe++)p(J.location+Pe,oe.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Pe=0;Pe<J.locationSize;Pe++)m(J.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let Pe=0;Pe<J.locationSize;Pe++)w(J.location+Pe,G/J.locationSize,me,k,_e*de,(Ue+G/J.locationSize*Pe)*de,j)}else{if(ge.isInstancedBufferAttribute){for(let oe=0;oe<J.locationSize;oe++)p(J.location+oe,ge.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let oe=0;oe<J.locationSize;oe++)m(J.location+oe);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let oe=0;oe<J.locationSize;oe++)w(J.location+oe,G/J.locationSize,me,k,G*de,G/J.locationSize*oe*de,j)}}else if(X!==void 0){let k=X[ae];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(J.location,k);break;case 3:i.vertexAttrib3fv(J.location,k);break;case 4:i.vertexAttrib4fv(J.location,k);break;default:i.vertexAttrib1fv(J.location,k)}}}}T()}function C(){I();for(let b in n){let P=n[b];for(let U in P){let F=P[U];for(let O in F)h(F[O].object),delete F[O];delete P[U]}delete n[b]}}function R(b){if(n[b.id]===void 0)return;let P=n[b.id];for(let U in P){let F=P[U];for(let O in F)h(F[O].object),delete F[O];delete P[U]}delete n[b.id]}function S(b){for(let P in n){let U=n[P];if(U[b.id]===void 0)continue;let F=U[b.id];for(let O in F)h(F[O].object),delete F[O];delete U[b.id]}}function I(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:y,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:m,disableUnusedAttributes:T}}function S_(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function T_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==Xn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let I=S===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==In&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==ti&&!I)}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:C,maxSamples:R}}function w_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new _n,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let T=r?0:n,w=T*4,M=p.clippingState||null;l.value=M,M=h(g,d,w,f);for(let C=0;C!==w;++C)M[C]=t[C];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,M=f;w!==_;++w,M+=4)o.copy(u[w]).applyMatrix4(T,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function E_(i){let e=new WeakMap;function t(o,a){return a===Zi?o.mapping=bs:a===Ml&&(o.mapping=Ss),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Zi||a===Ml)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ar(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Tr=4,Xd=[.125,.215,.35,.446,.526,.582],Cs=20,Bh=new vs,qd=new De,zh=null,kh=0,Vh=0,Gh=!1,As=(1+Math.sqrt(5))/2,Sr=1/As,Yd=[new D(-As,Sr,0),new D(As,Sr,0),new D(-Sr,0,As),new D(Sr,0,As),new D(0,As,-Sr),new D(0,As,Sr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],A_=new D,lc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=A_}=r;zh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),Vh=this._renderer.getActiveMipmapLevel(),Gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zh,kh,Vh),this._renderer.xr.enabled=Gh,e.scissorTest=!1,oc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bs||e.mapping===Ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),Vh=this._renderer.getActiveMipmapLevel(),Gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:yn,format:Xn,colorSpace:us,depthBuffer:!1},s=Zd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C_(r)),this._blurMaterial=R_(r,e,t)}return s}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,Bh)}_sceneToCubeUV(e,t,n,s,r){let l=new Lt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(qd),u.toneMapping=Di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new ot({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),m=new tt(new dn,_),p=!1,T=e.background;T?T.isColor&&(_.color.copy(T),e.background=null,p=!0):(_.color.copy(qd),p=!0);for(let w=0;w<6;w++){let M=w%3;M===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[w],r.y,r.z)):M===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[w]));let C=this._cubeSize;oc(s,M*C,w>2?C:0,C,C),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===bs||e.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;oc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Bh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yd[(s-r-1)%Yd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new tt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Cs-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Cs;m>Cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Cs}`);let p=[],T=0;for(let S=0;S<Cs;++S){let I=S/_,y=Math.exp(-I*I/2);p.push(y),S===0?T+=y:S<m&&(T+=2*y)}for(let S=0;S<p.length;S++)p[S]=p[S]/T;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;let M=this._sizeLods[s],C=3*M*(s>w-Tr?s-w+Tr:0),R=4*(this._cubeSize-M);oc(t,C,R,3*M,2*M),l.setRenderTarget(t),l.render(u,Bh)}};function C_(i){let e=[],t=[],n=[],s=i,r=i-Tr+1+Xd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Tr?l=Xd[o-i+Tr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,T=new Float32Array(_*g*f),w=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let R=0;R<f;R++){let S=R%3*2/3-1,I=R>2?0:-1,y=[S,I,0,S+2/3,I,0,S+2/3,I+1,0,S,I,0,S+2/3,I+1,0,S,I+1,0];T.set(y,_*g*R),w.set(d,m*g*R);let b=[R,R,R,R,R,R];M.set(b,p*g*R)}let C=new rt;C.setAttribute("position",new Wt(T,_)),C.setAttribute("uv",new Wt(w,m)),C.setAttribute("faceIndex",new Wt(M,p)),e.push(C),s>Tr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Zd(i,e,t){let n=new Bt(i,e,t);return n.texture.mapping=Eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function R_(i,e,t){let n=new Float32Array(Cs),s=new D(0,1,0);return new Mt({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Jd(){return new Mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Kd(){return new Mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function jh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function P_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Zi||l===Ml,h=l===bs||l===Ss;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new lc(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new lc(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function I_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&sr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function D_(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let T=f.array;_=f.version;for(let w=0,M=T.length;w<M;w+=3){let C=T[w+0],R=T[w+1],S=T[w+2];d.push(C,R,R,S,S,C)}}else if(g!==void 0){let T=g.array;_=g.version;for(let w=0,M=T.length/3-1;w<M;w+=3){let C=w+0,R=w+1,S=w+2;d.push(C,R,R,S,S,C)}}else return;let m=new(Dh(d)?oo:ro)(d,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function L_(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let T=0;T<g;T++)p+=f[T]*_[T];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function U_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function N_(i,e,t){let n=new WeakMap,s=new Ct;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let y=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let M=a.attributes.position.count*w,C=1;M>e.maxTextureSize&&(C=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let R=new Float32Array(M*C*4*u),S=new io(R,M,C,u);S.type=ti,S.needsUpdate=!0;let I=w*4;for(let b=0;b<u;b++){let P=m[b],U=p[b],F=T[b],O=M*C*4*b;for(let q=0;q<P.count;q++){let X=q*I;f===!0&&(s.fromBufferAttribute(P,q),R[O+X+0]=s.x,R[O+X+1]=s.y,R[O+X+2]=s.z,R[O+X+3]=0),g===!0&&(s.fromBufferAttribute(U,q),R[O+X+4]=s.x,R[O+X+5]=s.y,R[O+X+6]=s.z,R[O+X+7]=0),_===!0&&(s.fromBufferAttribute(F,q),R[O+X+8]=s.x,R[O+X+9]=s.y,R[O+X+10]=s.z,R[O+X+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:S,size:new pe(M,C)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function F_(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var gf=new nn,$d=new ps(1,1),_f=new io,xf=new Ua,vf=new lo,jd=[],Qd=[],ef=new Float32Array(16),tf=new Float32Array(9),nf=new Float32Array(4);function Er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=jd[s];if(r===void 0&&(r=new Float32Array(s),jd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function hc(i,e){let t=Qd[e];t===void 0&&(t=new Int32Array(e),Qd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function O_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function V_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;nf.set(n),i.uniformMatrix2fv(this.addr,!1,nf),Yt(t,n)}}function G_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;tf.set(n),i.uniformMatrix3fv(this.addr,!1,tf),Yt(t,n)}}function H_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;ef.set(n),i.uniformMatrix4fv(this.addr,!1,ef),Yt(t,n)}}function W_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function X_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function Y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function Z_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function K_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function $_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function j_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($d.compareFunction=Ch,r=$d):r=gf,t.setTexture2D(e||r,s)}function Q_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xf,s)}function ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||vf,s)}function tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_f,s)}function nx(i){switch(i){case 5126:return O_;case 35664:return B_;case 35665:return z_;case 35666:return k_;case 35674:return V_;case 35675:return G_;case 35676:return H_;case 5124:case 35670:return W_;case 35667:case 35671:return X_;case 35668:case 35672:return q_;case 35669:case 35673:return Y_;case 5125:return Z_;case 36294:return J_;case 36295:return K_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return tx}}function ix(i,e){i.uniform1fv(this.addr,e)}function sx(i,e){let t=Er(e,this.size,2);i.uniform2fv(this.addr,t)}function rx(i,e){let t=Er(e,this.size,3);i.uniform3fv(this.addr,t)}function ox(i,e){let t=Er(e,this.size,4);i.uniform4fv(this.addr,t)}function ax(i,e){let t=Er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function lx(i,e){let t=Er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function cx(i,e){let t=Er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function hx(i,e){i.uniform1iv(this.addr,e)}function ux(i,e){i.uniform2iv(this.addr,e)}function dx(i,e){i.uniform3iv(this.addr,e)}function fx(i,e){i.uniform4iv(this.addr,e)}function px(i,e){i.uniform1uiv(this.addr,e)}function mx(i,e){i.uniform2uiv(this.addr,e)}function gx(i,e){i.uniform3uiv(this.addr,e)}function _x(i,e){i.uniform4uiv(this.addr,e)}function xx(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||gf,r[o])}function vx(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xf,r[o])}function yx(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||vf,r[o])}function Mx(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||_f,r[o])}function bx(i){switch(i){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ox;case 35674:return ax;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return hx;case 35667:case 35671:return ux;case 35668:case 35672:return dx;case 35669:case 35673:return fx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return Mx}}var Wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nx(t.type)}},Xh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bx(t.type)}},qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Hh=/(\w+)(\])?(\[|\.)?/g;function sf(i,e){i.seq.push(e),i.map[e.id]=e}function Sx(i,e,t){let n=i.name,s=n.length;for(Hh.lastIndex=0;;){let r=Hh.exec(n),o=Hh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){sf(t,c===void 0?new Wh(a,i,e):new Xh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new qh(a),sf(t,u)),t=u}}}var wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Sx(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function rf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Tx=37297,wx=0;function Ex(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var of=new Qe;function Ax(i){st._getMatrix(of,st.workingColorSpace,i);let e=`mat3( ${of.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case to:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function af(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ex(i.getShaderSource(e),a)}else return r}function Cx(i,e){let t=Ax(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rx(i,e){let t;switch(e){case ml:t="Linear";break;case gl:t="Reinhard";break;case _l:t="Cineon";break;case vr:t="ACESFilmic";break;case vl:t="AgX";break;case yl:t="Neutral";break;case xl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ac=new D;function Px(){st.getLuminanceCoefficients(ac);let i=ac.x.toFixed(4),e=ac.y.toFixed(4),t=ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ix(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function Dx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Do(i){return i!==""}function lf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(i){return i.replace(Ux,Fx)}var Nx=new Map;function Fx(i,e){let t=et[e];if(t===void 0){let n=Nx.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Yh(t)}var Ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hf(i){return i.replace(Ox,Bx)}function Bx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function zx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_h?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ol?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fi&&(e="SHADOWMAP_TYPE_VSM"),e}function kx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case bs:case Ss:e="ENVMAP_TYPE_CUBE";break;case Eo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Vx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ss:e="ENVMAP_MODE_REFRACTION";break}return e}function Gx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pl:e="ENVMAP_BLENDING_MULTIPLY";break;case Ad:e="ENVMAP_BLENDING_MIX";break;case Cd:e="ENVMAP_BLENDING_ADD";break}return e}function Hx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Wx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=zx(t),c=kx(t),h=Vx(t),u=Gx(t),d=Hx(t),f=Ix(t),g=Dx(r),_=s.createProgram(),m,p,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Do).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Do).join(`
`),p.length>0&&(p+=`
`)):(m=[uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),p=[uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?et.tonemapping_pars_fragment:"",t.toneMapping!==Di?Rx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Cx("linearToOutputTexel",t.outputColorSpace),Px(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Do).join(`
`)),o=Yh(o),o=lf(o,t),o=cf(o,t),a=Yh(a),a=lf(a,t),a=cf(a,t),o=hf(o),a=hf(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=T+m+o,M=T+p+a,C=rf(s,s.VERTEX_SHADER,w),R=rf(s,s.FRAGMENT_SHADER,M);s.attachShader(_,C),s.attachShader(_,R),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(C)||"",O=s.getShaderInfoLog(R)||"",q=U.trim(),X=F.trim(),ae=O.trim(),J=!0,ge=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,C,R);else{let k=af(s,C,"vertex"),G=af(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+k+`
`+G)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(X===""||ae==="")&&(ge=!1);ge&&(P.diagnostics={runnable:J,programLog:q,vertexShader:{log:X,prefix:m},fragmentShader:{log:ae,prefix:p}})}s.deleteShader(C),s.deleteShader(R),I=new wr(s,_),y=Lx(s,_)}let I;this.getUniforms=function(){return I===void 0&&S(this),I};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,Tx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=R,this}var Xx=0,Zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jh(e),t.set(e,n)),n}},Jh=class{constructor(e){this.id=Xx++,this.code=e,this.usedTimes=0}};function qx(i,e,t,n,s,r,o){let a=new so,l=new Zh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,b,P,U,F){let O=U.fog,q=F.geometry,X=y.isMeshStandardMaterial?U.environment:null,ae=(y.isMeshStandardMaterial?t:e).get(y.envMap||X),J=ae&&ae.mapping===Eo?ae.image.height:null,ge=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let k=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,G=k!==void 0?k.length:0,ne=0;q.morphAttributes.position!==void 0&&(ne=1),q.morphAttributes.normal!==void 0&&(ne=2),q.morphAttributes.color!==void 0&&(ne=3);let fe,me,de,j;if(ge){let ut=gi[ge];fe=ut.vertexShader,me=ut.fragmentShader}else fe=y.vertexShader,me=y.fragmentShader,l.update(y),de=l.getVertexShaderID(y),j=l.getFragmentShaderID(y);let oe=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Ue=F.isInstancedMesh===!0,Pe=F.isBatchedMesh===!0,Je=!!y.map,nt=!!y.matcap,v=!!ae,le=!!y.aoMap,Q=!!y.lightMap,Y=!!y.bumpMap,se=!!y.normalMap,Ae=!!y.displacementMap,L=!!y.emissiveMap,V=!!y.metalnessMap,K=!!y.roughnessMap,ie=y.anisotropy>0,E=y.clearcoat>0,x=y.dispersion>0,N=y.iridescence>0,Z=y.sheen>0,re=y.transmission>0,$=ie&&!!y.anisotropyMap,be=E&&!!y.clearcoatMap,ce=E&&!!y.clearcoatNormalMap,Re=E&&!!y.clearcoatRoughnessMap,Be=N&&!!y.iridescenceMap,xe=N&&!!y.iridescenceThicknessMap,Ee=Z&&!!y.sheenColorMap,We=Z&&!!y.sheenRoughnessMap,Ie=!!y.specularMap,Te=!!y.specularColorMap,Ze=!!y.specularIntensityMap,B=re&&!!y.transmissionMap,Me=re&&!!y.thicknessMap,Se=!!y.gradientMap,Fe=!!y.alphaMap,ve=y.alphaTest>0,ue=!!y.alphaHash,ze=!!y.extensions,$e=Di;y.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&($e=i.toneMapping);let bt={shaderID:ge,shaderType:y.type,shaderName:y.name,vertexShader:fe,fragmentShader:me,defines:y.defines,customVertexShaderID:de,customFragmentShaderID:j,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Pe,batchingColor:Pe&&F._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&F.instanceColor!==null,instancingMorph:Ue&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:us,alphaToCoverage:!!y.alphaToCoverage,map:Je,matcap:nt,envMap:v,envMapMode:v&&ae.mapping,envMapCubeUVHeight:J,aoMap:le,lightMap:Q,bumpMap:Y,normalMap:se,displacementMap:d&&Ae,emissiveMap:L,normalMapObjectSpace:se&&y.normalMapType===Dd,normalMapTangentSpace:se&&y.normalMapType===sc,metalnessMap:V,roughnessMap:K,anisotropy:ie,anisotropyMap:$,clearcoat:E,clearcoatMap:be,clearcoatNormalMap:ce,clearcoatRoughnessMap:Re,dispersion:x,iridescence:N,iridescenceMap:Be,iridescenceThicknessMap:xe,sheen:Z,sheenColorMap:Ee,sheenRoughnessMap:We,specularMap:Ie,specularColorMap:Te,specularIntensityMap:Ze,transmission:re,transmissionMap:B,thicknessMap:Me,gradientMap:Se,opaque:y.transparent===!1&&y.blending===cs&&y.alphaToCoverage===!1,alphaMap:Fe,alphaTest:ve,alphaHash:ue,combine:y.combine,mapUv:Je&&_(y.map.channel),aoMapUv:le&&_(y.aoMap.channel),lightMapUv:Q&&_(y.lightMap.channel),bumpMapUv:Y&&_(y.bumpMap.channel),normalMapUv:se&&_(y.normalMap.channel),displacementMapUv:Ae&&_(y.displacementMap.channel),emissiveMapUv:L&&_(y.emissiveMap.channel),metalnessMapUv:V&&_(y.metalnessMap.channel),roughnessMapUv:K&&_(y.roughnessMap.channel),anisotropyMapUv:$&&_(y.anisotropyMap.channel),clearcoatMapUv:be&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:ce&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:We&&_(y.sheenRoughnessMap.channel),specularMapUv:Ie&&_(y.specularMap.channel),specularColorMapUv:Te&&_(y.specularColorMap.channel),specularIntensityMapUv:Ze&&_(y.specularIntensityMap.channel),transmissionMapUv:B&&_(y.transmissionMap.channel),thicknessMapUv:Me&&_(y.thicknessMap.channel),alphaMapUv:Fe&&_(y.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(se||ie),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(Je||Fe),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:F.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:ne,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:Je&&y.map.isVideoTexture===!0&&st.getTransfer(y.map.colorSpace)===lt,decodeVideoTextureEmissive:L&&y.emissiveMap.isVideoTexture===!0&&st.getTransfer(y.emissiveMap.colorSpace)===lt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ht,flipSided:y.side===Qt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ze&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&y.extensions.multiDraw===!0||Pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return bt.vertexUv1s=c.has(1),bt.vertexUv2s=c.has(2),bt.vertexUv3s=c.has(3),c.clear(),bt}function p(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)b.push(P),b.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(T(b,y),w(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function T(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function w(y,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),y.push(a.mask)}function M(y){let b=g[y.type],P;if(b){let U=gi[b];P=Li.clone(U.uniforms)}else P=y.uniforms;return P}function C(y,b){let P;for(let U=0,F=h.length;U<F;U++){let O=h[U];if(O.cacheKey===b){P=O,++P.usedTimes;break}}return P===void 0&&(P=new Wx(i,b,y,r),h.push(P)),P}function R(y){if(--y.usedTimes===0){let b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function S(y){l.remove(y)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:C,releaseProgram:R,releaseShaderCache:S,programs:h,dispose:I}}function Yx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Zx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function df(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ff(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Zx),n.length>1&&n.sort(d||df),s.length>1&&s.sort(d||df)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Jx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ff,i.set(n,[o])):s>=r.length?(o=new ff,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Kx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new De};break;case"SpotLight":t={position:new D,direction:new D,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function $x(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var jx=0;function Qx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ev(i){let e=new Kx,t=$x(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new ct,o=new ct;function a(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,T=0,w=0,M=0,C=0,R=0,S=0;c.sort(Qx);for(let y=0,b=c.length;y<b;y++){let P=c[y],U=P.color,F=P.intensity,O=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*F,u+=U.g*F,d+=U.b*F;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],F);S++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ae=P.shadow,J=t.get(P);J.shadowIntensity=ae.intensity,J.shadowBias=ae.bias,J.shadowNormalBias=ae.normalBias,J.shadowRadius=ae.radius,J.shadowMapSize=ae.mapSize,n.directionalShadow[f]=J,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=P.shadow.matrix,T++}n.directional[f]=X,f++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(U).multiplyScalar(F),X.distance=O,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[_]=X;let ae=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,ae.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[_]=ae.matrix,P.castShadow){let J=t.get(P);J.shadowIntensity=ae.intensity,J.shadowBias=ae.bias,J.shadowNormalBias=ae.normalBias,J.shadowRadius=ae.radius,J.shadowMapSize=ae.mapSize,n.spotShadow[_]=J,n.spotShadowMap[_]=q,M++}_++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(U).multiplyScalar(F),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=X,m++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let ae=P.shadow,J=t.get(P);J.shadowIntensity=ae.intensity,J.shadowBias=ae.bias,J.shadowNormalBias=ae.normalBias,J.shadowRadius=ae.radius,J.shadowMapSize=ae.mapSize,J.shadowCameraNear=ae.camera.near,J.shadowCameraFar=ae.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=P.shadow.matrix,w++}n.point[g]=X,g++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(F),X.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==T||I.numPointShadows!==w||I.numSpotShadows!==M||I.numSpotMaps!==C||I.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=M+C-R,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=S,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=T,I.numPointShadows=w,I.numSpotShadows=M,I.numSpotMaps=C,I.numLightProbes=S,n.version=jx++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){let w=c[p];if(w.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(w.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(w.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function pf(i){let e=new ev(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function tv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new pf(i),e.set(s,[a])):r>=o.length?(a=new pf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var nv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function sv(i,e,t){let n=new dr,s=new pe,r=new pe,o=new Ct,a=new Ya({depthPacking:Id}),l=new Za,c={},h=t.maxTextureSize,u={[jn]:Qt,[Qt]:jn,[ht]:ht},d=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:nv,fragmentShader:iv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new rt;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new tt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_h;let p=this.type;this.render=function(R,S,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let y=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ei),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let F=p!==fi&&this.type===fi,O=p===fi&&this.type!==fi;for(let q=0,X=R.length;q<X;q++){let ae=R[q],J=ae.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let ge=J.getFrameExtents();if(s.multiply(ge),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ge.x),s.x=r.x*ge.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ge.y),s.y=r.y*ge.y,J.mapSize.y=r.y)),J.map===null||F===!0||O===!0){let G=this.type!==fi?{minFilter:xn,magFilter:xn}:{};J.map!==null&&J.map.dispose(),J.map=new Bt(s.x,s.y,G),J.map.texture.name=ae.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let k=J.getViewportCount();for(let G=0;G<k;G++){let ne=J.getViewport(G);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),U.viewport(o),J.updateMatrices(ae,G),n=J.getFrustum(),M(S,I,J.camera,ae,this.type)}J.isPointLightShadow!==!0&&this.type===fi&&T(J,I),J.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,b,P)};function T(R,S){let I=e.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Bt(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(S,null,I,d,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(S,null,I,f,_,null)}function w(R,S,I,y){let b=null,P=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)b=P;else if(b=I.isPointLight===!0?l:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let U=b.uuid,F=S.uuid,O=c[U];O===void 0&&(O={},c[U]=O);let q=O[F];q===void 0&&(q=b.clone(),O[F]=q,S.addEventListener("dispose",C)),b=q}if(b.visible=S.visible,b.wireframe=S.wireframe,y===fi?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:u[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=i.properties.get(b);U.light=I}return b}function M(R,S,I,y,b){if(R.visible===!1)return;if(R.layers.test(S.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===fi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);let F=e.update(R),O=R.material;if(Array.isArray(O)){let q=F.groups;for(let X=0,ae=q.length;X<ae;X++){let J=q[X],ge=O[J.materialIndex];if(ge&&ge.visible){let k=w(R,ge,y,b);R.onBeforeShadow(i,R,S,I,F,k,J),i.renderBufferDirect(I,null,F,k,R,J),R.onAfterShadow(i,R,S,I,F,k,J)}}}else if(O.visible){let q=w(R,O,y,b);R.onBeforeShadow(i,R,S,I,F,q,null),i.renderBufferDirect(I,null,F,q,R,null),R.onAfterShadow(i,R,S,I,F,q,null)}}let U=R.children;for(let F=0,O=U.length;F<O;F++)M(U[F],S,I,y,b)}function C(R){R.target.removeEventListener("dispose",C);for(let I in c){let y=c[I],b=R.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}var rv={[al]:ll,[cl]:dl,[hl]:fl,[hs]:ul,[ll]:al,[dl]:cl,[fl]:hl,[ul]:hs};function ov(i,e){function t(){let B=!1,Me=new Ct,Se=null,Fe=new Ct(0,0,0,0);return{setMask:function(ve){Se!==ve&&!B&&(i.colorMask(ve,ve,ve,ve),Se=ve)},setLocked:function(ve){B=ve},setClear:function(ve,ue,ze,$e,bt){bt===!0&&(ve*=$e,ue*=$e,ze*=$e),Me.set(ve,ue,ze,$e),Fe.equals(Me)===!1&&(i.clearColor(ve,ue,ze,$e),Fe.copy(Me))},reset:function(){B=!1,Se=null,Fe.set(-1,0,0,0)}}}function n(){let B=!1,Me=!1,Se=null,Fe=null,ve=null;return{setReversed:function(ue){if(Me!==ue){let ze=e.get("EXT_clip_control");ue?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),Me=ue;let $e=ve;ve=null,this.setClear($e)}},getReversed:function(){return Me},setTest:function(ue){ue?oe(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(ue){Se!==ue&&!B&&(i.depthMask(ue),Se=ue)},setFunc:function(ue){if(Me&&(ue=rv[ue]),Fe!==ue){switch(ue){case al:i.depthFunc(i.NEVER);break;case ll:i.depthFunc(i.ALWAYS);break;case cl:i.depthFunc(i.LESS);break;case hs:i.depthFunc(i.LEQUAL);break;case hl:i.depthFunc(i.EQUAL);break;case ul:i.depthFunc(i.GEQUAL);break;case dl:i.depthFunc(i.GREATER);break;case fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=ue}},setLocked:function(ue){B=ue},setClear:function(ue){ve!==ue&&(Me&&(ue=1-ue),i.clearDepth(ue),ve=ue)},reset:function(){B=!1,Se=null,Fe=null,ve=null,Me=!1}}}function s(){let B=!1,Me=null,Se=null,Fe=null,ve=null,ue=null,ze=null,$e=null,bt=null;return{setTest:function(ut){B||(ut?oe(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(ut){Me!==ut&&!B&&(i.stencilMask(ut),Me=ut)},setFunc:function(ut,bi,ai){(Se!==ut||Fe!==bi||ve!==ai)&&(i.stencilFunc(ut,bi,ai),Se=ut,Fe=bi,ve=ai)},setOp:function(ut,bi,ai){(ue!==ut||ze!==bi||$e!==ai)&&(i.stencilOp(ut,bi,ai),ue=ut,ze=bi,$e=ai)},setLocked:function(ut){B=ut},setClear:function(ut){bt!==ut&&(i.clearStencil(ut),bt=ut)},reset:function(){B=!1,Me=null,Se=null,Fe=null,ve=null,ue=null,ze=null,$e=null,bt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,T=null,w=null,M=null,C=null,R=null,S=new De(0,0,0),I=0,y=!1,b=null,P=null,U=null,F=null,O=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ae=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=ae>=1):J.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=ae>=2);let ge=null,k={},G=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),fe=new Ct().fromArray(G),me=new Ct().fromArray(ne);function de(B,Me,Se,Fe){let ve=new Uint8Array(4),ue=i.createTexture();i.bindTexture(B,ue),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<Se;ze++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(Me+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return ue}let j={};j[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(i.DEPTH_TEST),o.setFunc(hs),Y(!1),se(gh),oe(i.CULL_FACE),le(ei);function oe(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function _e(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Ue(B,Me){return u[B]!==Me?(i.bindFramebuffer(B,Me),u[B]=Me,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Me),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function Pe(B,Me){let Se=f,Fe=!1;if(B){Se=d.get(Me),Se===void 0&&(Se=[],d.set(Me,Se));let ve=B.textures;if(Se.length!==ve.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,ze=ve.length;ue<ze;ue++)Se[ue]=i.COLOR_ATTACHMENT0+ue;Se.length=ve.length,Fe=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(Se)}function Je(B){return g!==B?(i.useProgram(B),g=B,!0):!1}let nt={[Vi]:i.FUNC_ADD,[hd]:i.FUNC_SUBTRACT,[ud]:i.FUNC_REVERSE_SUBTRACT};nt[dd]=i.MIN,nt[fd]=i.MAX;let v={[pd]:i.ZERO,[md]:i.ONE,[gd]:i.SRC_COLOR,[Aa]:i.SRC_ALPHA,[bd]:i.SRC_ALPHA_SATURATE,[yd]:i.DST_COLOR,[xd]:i.DST_ALPHA,[_d]:i.ONE_MINUS_SRC_COLOR,[Ca]:i.ONE_MINUS_SRC_ALPHA,[Md]:i.ONE_MINUS_DST_COLOR,[vd]:i.ONE_MINUS_DST_ALPHA,[Sd]:i.CONSTANT_COLOR,[Td]:i.ONE_MINUS_CONSTANT_COLOR,[wd]:i.CONSTANT_ALPHA,[Ed]:i.ONE_MINUS_CONSTANT_ALPHA};function le(B,Me,Se,Fe,ve,ue,ze,$e,bt,ut){if(B===ei){_===!0&&(_e(i.BLEND),_=!1);return}if(_===!1&&(oe(i.BLEND),_=!0),B!==cd){if(B!==m||ut!==y){if((p!==Vi||M!==Vi)&&(i.blendEquation(i.FUNC_ADD),p=Vi,M=Vi),ut)switch(B){case cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ms:i.blendFunc(i.ONE,i.ONE);break;case xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}T=null,w=null,C=null,R=null,S.set(0,0,0),I=0,m=B,y=ut}return}ve=ve||Me,ue=ue||Se,ze=ze||Fe,(Me!==p||ve!==M)&&(i.blendEquationSeparate(nt[Me],nt[ve]),p=Me,M=ve),(Se!==T||Fe!==w||ue!==C||ze!==R)&&(i.blendFuncSeparate(v[Se],v[Fe],v[ue],v[ze]),T=Se,w=Fe,C=ue,R=ze),($e.equals(S)===!1||bt!==I)&&(i.blendColor($e.r,$e.g,$e.b,bt),S.copy($e),I=bt),m=B,y=!1}function Q(B,Me){B.side===ht?_e(i.CULL_FACE):oe(i.CULL_FACE);let Se=B.side===Qt;Me&&(Se=!Se),Y(Se),B.blending===cs&&B.transparent===!1?le(ei):le(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Fe=B.stencilWrite;a.setTest(Fe),Fe&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),L(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function Y(B){b!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),b=B)}function se(B){B!==ad?(oe(i.CULL_FACE),B!==P&&(B===gh?i.cullFace(i.BACK):B===ld?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),P=B}function Ae(B){B!==U&&(X&&i.lineWidth(B),U=B)}function L(B,Me,Se){B?(oe(i.POLYGON_OFFSET_FILL),(F!==Me||O!==Se)&&(i.polygonOffset(Me,Se),F=Me,O=Se)):_e(i.POLYGON_OFFSET_FILL)}function V(B){B?oe(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function K(B){B===void 0&&(B=i.TEXTURE0+q-1),ge!==B&&(i.activeTexture(B),ge=B)}function ie(B,Me,Se){Se===void 0&&(ge===null?Se=i.TEXTURE0+q-1:Se=ge);let Fe=k[Se];Fe===void 0&&(Fe={type:void 0,texture:void 0},k[Se]=Fe),(Fe.type!==B||Fe.texture!==Me)&&(ge!==Se&&(i.activeTexture(Se),ge=Se),i.bindTexture(B,Me||j[B]),Fe.type=B,Fe.texture=Me)}function E(){let B=k[ge];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function re(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ce(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Be(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xe(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ee(B){fe.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),fe.copy(B))}function We(B){me.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),me.copy(B))}function Ie(B,Me){let Se=c.get(Me);Se===void 0&&(Se=new WeakMap,c.set(Me,Se));let Fe=Se.get(B);Fe===void 0&&(Fe=i.getUniformBlockIndex(Me,B.name),Se.set(B,Fe))}function Te(B,Me){let Fe=c.get(Me).get(B);l.get(Me)!==Fe&&(i.uniformBlockBinding(Me,Fe,B.__bindingPointIndex),l.set(Me,Fe))}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ge=null,k={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,T=null,w=null,M=null,C=null,R=null,S=new De(0,0,0),I=0,y=!1,b=null,P=null,U=null,F=null,O=null,fe.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:_e,bindFramebuffer:Ue,drawBuffers:Pe,useProgram:Je,setBlending:le,setMaterial:Q,setFlipSided:Y,setCullFace:se,setLineWidth:Ae,setPolygonOffset:L,setScissorTest:V,activeTexture:K,bindTexture:ie,unbindTexture:E,compressedTexImage2D:x,compressedTexImage3D:N,texImage2D:Be,texImage3D:xe,updateUBOMapping:Ie,uniformBlockBinding:Te,texStorage2D:ce,texStorage3D:Re,texSubImage2D:Z,texSubImage3D:re,compressedTexSubImage2D:$,compressedTexSubImage3D:be,scissor:Ee,viewport:We,reset:Ze}}function av(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return f?new OffscreenCanvas(E,x):ir("canvas")}function _(E,x,N){let Z=1,re=ie(E);if((re.width>N||re.height>N)&&(Z=N/Math.max(re.width,re.height)),Z<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let $=Math.floor(Z*re.width),be=Math.floor(Z*re.height);u===void 0&&(u=g($,be));let ce=x?g($,be):u;return ce.width=$,ce.height=be,ce.getContext("2d").drawImage(E,0,0,$,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+$+"x"+be+")."),ce}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(E,x,N,Z,re=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let $=x;if(x===i.RED&&(N===i.FLOAT&&($=i.R32F),N===i.HALF_FLOAT&&($=i.R16F),N===i.UNSIGNED_BYTE&&($=i.R8)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&($=i.R8UI),N===i.UNSIGNED_SHORT&&($=i.R16UI),N===i.UNSIGNED_INT&&($=i.R32UI),N===i.BYTE&&($=i.R8I),N===i.SHORT&&($=i.R16I),N===i.INT&&($=i.R32I)),x===i.RG&&(N===i.FLOAT&&($=i.RG32F),N===i.HALF_FLOAT&&($=i.RG16F),N===i.UNSIGNED_BYTE&&($=i.RG8)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&($=i.RG8UI),N===i.UNSIGNED_SHORT&&($=i.RG16UI),N===i.UNSIGNED_INT&&($=i.RG32UI),N===i.BYTE&&($=i.RG8I),N===i.SHORT&&($=i.RG16I),N===i.INT&&($=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&($=i.RGB8UI),N===i.UNSIGNED_SHORT&&($=i.RGB16UI),N===i.UNSIGNED_INT&&($=i.RGB32UI),N===i.BYTE&&($=i.RGB8I),N===i.SHORT&&($=i.RGB16I),N===i.INT&&($=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&($=i.RGBA8UI),N===i.UNSIGNED_SHORT&&($=i.RGBA16UI),N===i.UNSIGNED_INT&&($=i.RGBA32UI),N===i.BYTE&&($=i.RGBA8I),N===i.SHORT&&($=i.RGBA16I),N===i.INT&&($=i.RGBA32I)),x===i.RGB&&(N===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),x===i.RGBA){let be=re?to:st.getTransfer(Z);N===i.FLOAT&&($=i.RGBA32F),N===i.HALF_FLOAT&&($=i.RGBA16F),N===i.UNSIGNED_BYTE&&($=be===lt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function M(E,x){let N;return E?x===null||x===mi||x===Mr?N=i.DEPTH24_STENCIL8:x===ti?N=i.DEPTH32F_STENCIL8:x===yr&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===mi||x===Mr?N=i.DEPTH_COMPONENT24:x===ti?N=i.DEPTH_COMPONENT32F:x===yr&&(N=i.DEPTH_COMPONENT16),N}function C(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==xn&&E.minFilter!==jt?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function R(E){let x=E.target;x.removeEventListener("dispose",R),I(x),x.isVideoTexture&&h.delete(x)}function S(E){let x=E.target;x.removeEventListener("dispose",S),b(x)}function I(E){let x=n.get(E);if(x.__webglInit===void 0)return;let N=E.source,Z=d.get(N);if(Z){let re=Z[x.__cacheKey];re.usedTimes--,re.usedTimes===0&&y(E),Object.keys(Z).length===0&&d.delete(N)}n.remove(E)}function y(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let N=E.source,Z=d.get(N);delete Z[x.__cacheKey],o.memory.textures--}function b(E){let x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let re=0;re<x.__webglFramebuffer[Z].length;re++)i.deleteFramebuffer(x.__webglFramebuffer[Z][re]);else i.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[Z]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let N=E.textures;for(let Z=0,re=N.length;Z<re;Z++){let $=n.get(N[Z]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(N[Z])}n.remove(E)}let P=0;function U(){P=0}function F(){let E=P;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),P+=1,E}function O(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function q(E,x){let N=n.get(E);if(E.isVideoTexture&&V(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&N.__version!==E.version){let Z=E.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(N,E,x);return}}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function X(E,x){let N=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){j(N,E,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function ae(E,x){let N=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){j(N,E,x);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function J(E,x){let N=n.get(E);if(E.version>0&&N.__version!==E.version){oe(N,E,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}let ge={[zn]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[Ra]:i.MIRRORED_REPEAT},k={[xn]:i.NEAREST,[Rd]:i.NEAREST_MIPMAP_NEAREST,[Ao]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[bl]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},G={[Ld]:i.NEVER,[zd]:i.ALWAYS,[Ud]:i.LESS,[Ch]:i.LEQUAL,[Nd]:i.EQUAL,[Bd]:i.GEQUAL,[Fd]:i.GREATER,[Od]:i.NOTEQUAL};function ne(E,x){if(x.type===ti&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===jt||x.magFilter===bl||x.magFilter===Ao||x.magFilter===pi||x.minFilter===jt||x.minFilter===bl||x.minFilter===Ao||x.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ge[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ge[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ge[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,k[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,k[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,G[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===xn||x.minFilter!==Ao&&x.minFilter!==pi||x.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function fe(E,x){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",R));let Z=x.source,re=d.get(Z);re===void 0&&(re={},d.set(Z,re));let $=O(x);if($!==E.__cacheKey){re[$]===void 0&&(re[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),re[$].usedTimes++;let be=re[E.__cacheKey];be!==void 0&&(re[E.__cacheKey].usedTimes--,be.usedTimes===0&&y(x)),E.__cacheKey=$,E.__webglTexture=re[$].texture}return N}function me(E,x,N){return Math.floor(Math.floor(E/N)/x)}function de(E,x,N,Z){let $=E.updateRanges;if($.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,N,Z,x.data);else{$.sort((xe,Ee)=>xe.start-Ee.start);let be=0;for(let xe=1;xe<$.length;xe++){let Ee=$[be],We=$[xe],Ie=Ee.start+Ee.count,Te=me(We.start,x.width,4),Ze=me(Ee.start,x.width,4);We.start<=Ie+1&&Te===Ze&&me(We.start+We.count-1,x.width,4)===Te?Ee.count=Math.max(Ee.count,We.start+We.count-Ee.start):(++be,$[be]=We)}$.length=be+1;let ce=i.getParameter(i.UNPACK_ROW_LENGTH),Re=i.getParameter(i.UNPACK_SKIP_PIXELS),Be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let xe=0,Ee=$.length;xe<Ee;xe++){let We=$[xe],Ie=Math.floor(We.start/4),Te=Math.ceil(We.count/4),Ze=Ie%x.width,B=Math.floor(Ie/x.width),Me=Te,Se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,Ze,B,Me,Se,N,Z,x.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ce),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,Be)}}function j(E,x,N){let Z=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=i.TEXTURE_3D);let re=fe(E,x),$=x.source;t.bindTexture(Z,E.__webglTexture,i.TEXTURE0+N);let be=n.get($);if($.version!==be.__version||re===!0){t.activeTexture(i.TEXTURE0+N);let ce=st.getPrimaries(st.workingColorSpace),Re=x.colorSpace===Mn?null:st.getPrimaries(x.colorSpace),Be=x.colorSpace===Mn||ce===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let xe=_(x.image,!1,s.maxTextureSize);xe=K(x,xe);let Ee=r.convert(x.format,x.colorSpace),We=r.convert(x.type),Ie=w(x.internalFormat,Ee,We,x.colorSpace,x.isVideoTexture);ne(Z,x);let Te,Ze=x.mipmaps,B=x.isVideoTexture!==!0,Me=be.__version===void 0||re===!0,Se=$.dataReady,Fe=C(x,xe);if(x.isDepthTexture)Ie=M(x.format===br,x.type),Me&&(B?t.texStorage2D(i.TEXTURE_2D,1,Ie,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,Ie,xe.width,xe.height,0,Ee,We,null));else if(x.isDataTexture)if(Ze.length>0){B&&Me&&t.texStorage2D(i.TEXTURE_2D,Fe,Ie,Ze[0].width,Ze[0].height);for(let ve=0,ue=Ze.length;ve<ue;ve++)Te=Ze[ve],B?Se&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Te.width,Te.height,Ee,We,Te.data):t.texImage2D(i.TEXTURE_2D,ve,Ie,Te.width,Te.height,0,Ee,We,Te.data);x.generateMipmaps=!1}else B?(Me&&t.texStorage2D(i.TEXTURE_2D,Fe,Ie,xe.width,xe.height),Se&&de(x,xe,Ee,We)):t.texImage2D(i.TEXTURE_2D,0,Ie,xe.width,xe.height,0,Ee,We,xe.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){B&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,Ie,Ze[0].width,Ze[0].height,xe.depth);for(let ve=0,ue=Ze.length;ve<ue;ve++)if(Te=Ze[ve],x.format!==Xn)if(Ee!==null)if(B){if(Se)if(x.layerUpdates.size>0){let ze=Oh(Te.width,Te.height,x.format,x.type);for(let $e of x.layerUpdates){let bt=Te.data.subarray($e*ze/Te.data.BYTES_PER_ELEMENT,($e+1)*ze/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,$e,Te.width,Te.height,1,Ee,bt)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,Te.width,Te.height,xe.depth,Ee,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,Ie,Te.width,Te.height,xe.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,Te.width,Te.height,xe.depth,Ee,We,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,Ie,Te.width,Te.height,xe.depth,0,Ee,We,Te.data)}else{B&&Me&&t.texStorage2D(i.TEXTURE_2D,Fe,Ie,Ze[0].width,Ze[0].height);for(let ve=0,ue=Ze.length;ve<ue;ve++)Te=Ze[ve],x.format!==Xn?Ee!==null?B?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,Te.width,Te.height,Ee,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,Ie,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?Se&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Te.width,Te.height,Ee,We,Te.data):t.texImage2D(i.TEXTURE_2D,ve,Ie,Te.width,Te.height,0,Ee,We,Te.data)}else if(x.isDataArrayTexture)if(B){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,Ie,xe.width,xe.height,xe.depth),Se)if(x.layerUpdates.size>0){let ve=Oh(xe.width,xe.height,x.format,x.type);for(let ue of x.layerUpdates){let ze=xe.data.subarray(ue*ve/xe.data.BYTES_PER_ELEMENT,(ue+1)*ve/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,xe.width,xe.height,1,Ee,We,ze)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ee,We,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,xe.width,xe.height,xe.depth,0,Ee,We,xe.data);else if(x.isData3DTexture)B?(Me&&t.texStorage3D(i.TEXTURE_3D,Fe,Ie,xe.width,xe.height,xe.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ee,We,xe.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,xe.width,xe.height,xe.depth,0,Ee,We,xe.data);else if(x.isFramebufferTexture){if(Me)if(B)t.texStorage2D(i.TEXTURE_2D,Fe,Ie,xe.width,xe.height);else{let ve=xe.width,ue=xe.height;for(let ze=0;ze<Fe;ze++)t.texImage2D(i.TEXTURE_2D,ze,Ie,ve,ue,0,Ee,We,null),ve>>=1,ue>>=1}}else if(Ze.length>0){if(B&&Me){let ve=ie(Ze[0]);t.texStorage2D(i.TEXTURE_2D,Fe,Ie,ve.width,ve.height)}for(let ve=0,ue=Ze.length;ve<ue;ve++)Te=Ze[ve],B?Se&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Ee,We,Te):t.texImage2D(i.TEXTURE_2D,ve,Ie,Ee,We,Te);x.generateMipmaps=!1}else if(B){if(Me){let ve=ie(xe);t.texStorage2D(i.TEXTURE_2D,Fe,Ie,ve.width,ve.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,We,xe)}else t.texImage2D(i.TEXTURE_2D,0,Ie,Ee,We,xe);m(x)&&p(Z),be.__version=$.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function oe(E,x,N){if(x.image.length!==6)return;let Z=fe(E,x),re=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+N);let $=n.get(re);if(re.version!==$.__version||Z===!0){t.activeTexture(i.TEXTURE0+N);let be=st.getPrimaries(st.workingColorSpace),ce=x.colorSpace===Mn?null:st.getPrimaries(x.colorSpace),Re=x.colorSpace===Mn||be===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Be=x.isCompressedTexture||x.image[0].isCompressedTexture,xe=x.image[0]&&x.image[0].isDataTexture,Ee=[];for(let ue=0;ue<6;ue++)!Be&&!xe?Ee[ue]=_(x.image[ue],!0,s.maxCubemapSize):Ee[ue]=xe?x.image[ue].image:x.image[ue],Ee[ue]=K(x,Ee[ue]);let We=Ee[0],Ie=r.convert(x.format,x.colorSpace),Te=r.convert(x.type),Ze=w(x.internalFormat,Ie,Te,x.colorSpace),B=x.isVideoTexture!==!0,Me=$.__version===void 0||Z===!0,Se=re.dataReady,Fe=C(x,We);ne(i.TEXTURE_CUBE_MAP,x);let ve;if(Be){B&&Me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,Ze,We.width,We.height);for(let ue=0;ue<6;ue++){ve=Ee[ue].mipmaps;for(let ze=0;ze<ve.length;ze++){let $e=ve[ze];x.format!==Xn?Ie!==null?B?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze,0,0,$e.width,$e.height,Ie,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze,Ze,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze,0,0,$e.width,$e.height,Ie,Te,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze,Ze,$e.width,$e.height,0,Ie,Te,$e.data)}}}else{if(ve=x.mipmaps,B&&Me){ve.length>0&&Fe++;let ue=ie(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,Ze,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(xe){B?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ee[ue].width,Ee[ue].height,Ie,Te,Ee[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ze,Ee[ue].width,Ee[ue].height,0,Ie,Te,Ee[ue].data);for(let ze=0;ze<ve.length;ze++){let bt=ve[ze].image[ue].image;B?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze+1,0,0,bt.width,bt.height,Ie,Te,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze+1,Ze,bt.width,bt.height,0,Ie,Te,bt.data)}}else{B?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ie,Te,Ee[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ze,Ie,Te,Ee[ue]);for(let ze=0;ze<ve.length;ze++){let $e=ve[ze];B?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze+1,0,0,Ie,Te,$e.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze+1,Ze,Ie,Te,$e.image[ue])}}}m(x)&&p(i.TEXTURE_CUBE_MAP),$.__version=re.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function _e(E,x,N,Z,re,$){let be=r.convert(N.format,N.colorSpace),ce=r.convert(N.type),Re=w(N.internalFormat,be,ce,N.colorSpace),Be=n.get(x),xe=n.get(N);if(xe.__renderTarget=x,!Be.__hasExternalTextures){let Ee=Math.max(1,x.width>>$),We=Math.max(1,x.height>>$);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,$,Re,Ee,We,x.depth,0,be,ce,null):t.texImage2D(re,$,Re,Ee,We,0,be,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),L(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,re,xe.__webglTexture,0,Ae(x)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,re,xe.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(E,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let Z=x.depthTexture,re=Z&&Z.isDepthTexture?Z.type:null,$=M(x.stencilBuffer,re),be=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=Ae(x);L(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,$,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,$,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,$,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,E)}else{let Z=x.textures;for(let re=0;re<Z.length;re++){let $=Z[re],be=r.convert($.format,$.colorSpace),ce=r.convert($.type),Re=w($.internalFormat,be,ce,$.colorSpace),Be=Ae(x);N&&L(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Re,x.width,x.height):L(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be,Re,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Re,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(x.depthTexture);Z.__renderTarget=x,(!Z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),q(x.depthTexture,0);let re=Z.__webglTexture,$=Ae(x);if(x.depthTexture.format===nr)L(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(x.depthTexture.format===br)L(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Je(E){let x=n.get(E),N=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let Z=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){let re=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",re)};Z.addEventListener("dispose",re),x.__depthDisposeCallback=re}x.__boundDepthTexture=Z}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let Z=E.texture.mipmaps;Z&&Z.length>0?Pe(x.__webglFramebuffer[0],E):Pe(x.__webglFramebuffer,E)}else if(N){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=i.createRenderbuffer(),Ue(x.__webglDepthbuffer[Z],E,!1);else{let re=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,$)}}else{let Z=E.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ue(x.__webglDepthbuffer,E,!1);else{let re=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,$)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(E,x,N){let Z=n.get(E);x!==void 0&&_e(Z.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Je(E)}function v(E){let x=E.texture,N=n.get(E),Z=n.get(x);E.addEventListener("dispose",S);let re=E.textures,$=E.isWebGLCubeRenderTarget===!0,be=re.length>1;if(be||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=x.version,o.memory.textures++),$){N.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer[ce]=[];for(let Re=0;Re<x.mipmaps.length;Re++)N.__webglFramebuffer[ce][Re]=i.createFramebuffer()}else N.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer=[];for(let ce=0;ce<x.mipmaps.length;ce++)N.__webglFramebuffer[ce]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(be)for(let ce=0,Re=re.length;ce<Re;ce++){let Be=n.get(re[ce]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&L(E)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ce=0;ce<re.length;ce++){let Re=re[ce];N.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[ce]);let Be=r.convert(Re.format,Re.colorSpace),xe=r.convert(Re.type),Ee=w(Re.internalFormat,Be,xe,Re.colorSpace,E.isXRRenderTarget===!0),We=Ae(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,We,Ee,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,N.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(N.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),ne(i.TEXTURE_CUBE_MAP,x);for(let ce=0;ce<6;ce++)if(x.mipmaps&&x.mipmaps.length>0)for(let Re=0;Re<x.mipmaps.length;Re++)_e(N.__webglFramebuffer[ce][Re],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re);else _e(N.__webglFramebuffer[ce],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(x)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let ce=0,Re=re.length;ce<Re;ce++){let Be=re[ce],xe=n.get(Be),Ee=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Ee=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,xe.__webglTexture),ne(Ee,Be),_e(N.__webglFramebuffer,E,Be,i.COLOR_ATTACHMENT0+ce,Ee,0),m(Be)&&p(Ee)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ce=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,Z.__webglTexture),ne(ce,x),x.mipmaps&&x.mipmaps.length>0)for(let Re=0;Re<x.mipmaps.length;Re++)_e(N.__webglFramebuffer[Re],E,x,i.COLOR_ATTACHMENT0,ce,Re);else _e(N.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,ce,0);m(x)&&p(ce),t.unbindTexture()}E.depthBuffer&&Je(E)}function le(E){let x=E.textures;for(let N=0,Z=x.length;N<Z;N++){let re=x[N];if(m(re)){let $=T(E),be=n.get(re).__webglTexture;t.bindTexture($,be),p($),t.unbindTexture()}}}let Q=[],Y=[];function se(E){if(E.samples>0){if(L(E)===!1){let x=E.textures,N=E.width,Z=E.height,re=i.COLOR_BUFFER_BIT,$=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(E),ce=x.length>1;if(ce)for(let Be=0;Be<x.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);let Re=E.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Be=0;Be<x.length;Be++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Be]);let xe=n.get(x[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,N,Z,0,0,N,Z,re,i.NEAREST),l===!0&&(Q.length=0,Y.length=0,Q.push(i.COLOR_ATTACHMENT0+Be),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Q.push($),Y.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Y)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let Be=0;Be<x.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,be.__webglColorRenderbuffer[Be]);let xe=n.get(x[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Ae(E){return Math.min(s.maxSamples,E.samples)}function L(E){let x=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function V(E){let x=o.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function K(E,x){let N=E.colorSpace,Z=E.format,re=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==us&&N!==Mn&&(st.getTransfer(N)===lt?(Z!==Xn||re!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),x}function ie(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=ae,this.setTextureCube=J,this.rebindTextures=nt,this.setupRenderTarget=v,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=L}function lv(i,e){function t(n,s=Mn){let r,o=st.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===Tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mh)return i.BYTE;if(n===bh)return i.SHORT;if(n===yr)return i.UNSIGNED_SHORT;if(n===Sl)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===yn)return i.HALF_FLOAT;if(n===wh)return i.ALPHA;if(n===Eh)return i.RGB;if(n===Xn)return i.RGBA;if(n===nr)return i.DEPTH_COMPONENT;if(n===br)return i.DEPTH_STENCIL;if(n===El)return i.RED;if(n===Al)return i.RED_INTEGER;if(n===Ah)return i.RG;if(n===Cl)return i.RG_INTEGER;if(n===Rl)return i.RGBA_INTEGER;if(n===Co||n===Ro||n===Po||n===Io)if(o===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pl||n===Il||n===Dl||n===Ll)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ul||n===Nl||n===Fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ul||n===Nl)return o===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ol||n===Bl||n===zl||n===kl||n===Vl||n===Gl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===Kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ol)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===jl||n===Ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return o===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===tc||n===nc||n===ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mt({vertexShader:cv,fragmentShader:hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Tt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$h=class extends hi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Kh,p={},T=t.getContextAttributes(),w=null,M=null,C=[],R=[],S=new pe,I=null,y=new Lt;y.viewport=new Ct;let b=new Lt;b.viewport=new Ct;let P=[y,b],U=new rl,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let oe=C[j];return oe===void 0&&(oe=new lr,C[j]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(j){let oe=C[j];return oe===void 0&&(oe=new lr,C[j]=oe),oe.getGripSpace()},this.getHand=function(j){let oe=C[j];return oe===void 0&&(oe=new lr,C[j]=oe),oe.getHandSpace()};function q(j){let oe=R.indexOf(j.inputSource);if(oe===-1)return;let _e=C[oe];_e!==void 0&&(_e.update(j.inputSource,j.frame,c||o),_e.dispatchEvent({type:j.type,data:j.inputSource}))}function X(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ae);for(let j=0;j<C.length;j++){let oe=R[j];oe!==null&&(R[j]=null,C[j].disconnect(oe))}F=null,O=null,m.reset();for(let j in p)delete p[j];e.setRenderTarget(w),f=null,d=null,u=null,s=null,M=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ae),T.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Ue=null,Pe=null;T.depth&&(Pe=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=T.stencil?br:nr,Ue=T.stencil?Mr:mi);let Je={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Je),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Bt(d.textureWidth,d.textureHeight,{format:Xn,type:In,depthTexture:new ps(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let _e={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Bt(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:In,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ae(j){for(let oe=0;oe<j.removed.length;oe++){let _e=j.removed[oe],Ue=R.indexOf(_e);Ue>=0&&(R[Ue]=null,C[Ue].disconnect(_e))}for(let oe=0;oe<j.added.length;oe++){let _e=j.added[oe],Ue=R.indexOf(_e);if(Ue===-1){for(let Je=0;Je<C.length;Je++)if(Je>=R.length){R.push(_e),Ue=Je;break}else if(R[Je]===null){R[Je]=_e,Ue=Je;break}if(Ue===-1)break}let Pe=C[Ue];Pe&&Pe.connect(_e)}}let J=new D,ge=new D;function k(j,oe,_e){J.setFromMatrixPosition(oe.matrixWorld),ge.setFromMatrixPosition(_e.matrixWorld);let Ue=J.distanceTo(ge),Pe=oe.projectionMatrix.elements,Je=_e.projectionMatrix.elements,nt=Pe[14]/(Pe[10]-1),v=Pe[14]/(Pe[10]+1),le=(Pe[9]+1)/Pe[5],Q=(Pe[9]-1)/Pe[5],Y=(Pe[8]-1)/Pe[0],se=(Je[8]+1)/Je[0],Ae=nt*Y,L=nt*se,V=Ue/(-Y+se),K=V*-Y;if(oe.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(K),j.translateZ(V),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Pe[10]===-1)j.projectionMatrix.copy(oe.projectionMatrix),j.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let ie=nt+V,E=v+V,x=Ae-K,N=L+(Ue-K),Z=le*v/E*ie,re=Q*v/E*ie;j.projectionMatrix.makePerspective(x,N,Z,re,ie,E),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function G(j,oe){oe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(oe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let oe=j.near,_e=j.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),U.near=b.near=y.near=oe,U.far=b.far=y.far=_e,(F!==U.near||O!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,O=U.far),U.layers.mask=j.layers.mask|6,y.layers.mask=U.layers.mask&3,b.layers.mask=U.layers.mask&5;let Ue=j.parent,Pe=U.cameras;G(U,Ue);for(let Je=0;Je<Pe.length;Je++)G(Pe[Je],Ue);Pe.length===2?k(U,y,b):U.projectionMatrix.copy(y.projectionMatrix),ne(j,U,Ue)};function ne(j,oe,_e){_e===null?j.matrix.copy(oe.matrixWorld):(j.matrix.copy(_e.matrixWorld),j.matrix.invert(),j.matrix.multiply(oe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(oe.projectionMatrix),j.projectionMatrixInverse.copy(oe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ds*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(j){return p[j]};let fe=null;function me(j,oe){if(h=oe.getViewerPose(c||o),g=oe,h!==null){let _e=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ue=!1;_e.length!==U.cameras.length&&(U.cameras.length=0,Ue=!0);for(let v=0;v<_e.length;v++){let le=_e[v],Q=null;if(f!==null)Q=f.getViewport(le);else{let se=u.getViewSubImage(d,le);Q=se.viewport,v===0&&(e.setRenderTargetTextures(M,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(M))}let Y=P[v];Y===void 0&&(Y=new Lt,Y.layers.enable(v),Y.viewport=new Ct,P[v]=Y),Y.matrix.fromArray(le.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(le.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(Q.x,Q.y,Q.width,Q.height),v===0&&(U.matrix.copy(Y.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ue===!0&&U.cameras.push(Y)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let v=u.getDepthInformation(_e[0]);v&&v.isValid&&v.texture&&m.init(v,s.renderState)}if(Pe&&Pe.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let v=0;v<_e.length;v++){let le=_e[v].camera;if(le){let Q=p[le];Q||(Q=new mo,p[le]=Q);let Y=u.getCameraImage(le);Q.sourceTexture=Y}}}}for(let _e=0;_e<C.length;_e++){let Ue=R[_e],Pe=C[_e];Ue!==null&&Pe!==void 0&&Pe.update(Ue,oe,c||o)}fe&&fe(j,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let de=new mf;de.setAnimationLoop(me),this.setAnimationLoop=function(j){fe=j},this.dispose=function(){}}},Es=new kn,uv=new ct;function dv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Lh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,w,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,T,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=e.get(p),w=T.envMap,M=T.envMapRotation;w&&(m.envMap.value=w,Es.copy(M),Es.x*=-1,Es.y*=-1,Es.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),m.envMapRotation.value.setFromMatrix4(uv.makeRotationFromEuler(Es)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,T,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let T=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,w){let M=w.program;n.uniformBlockBinding(T,M)}function c(T,w){let M=s[T.id];M===void 0&&(g(T),M=h(T),s[T.id]=M,T.addEventListener("dispose",m));let C=w.program;n.updateUBOMapping(T,C);let R=e.render.frame;r[T.id]!==R&&(d(T),r[T.id]=R)}function h(T){let w=u();T.__bindingPointIndex=w;let M=i.createBuffer(),C=T.__size,R=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,C,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,M),M}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let w=s[T.id],M=T.uniforms,C=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let R=0,S=M.length;R<S;R++){let I=Array.isArray(M[R])?M[R]:[M[R]];for(let y=0,b=I.length;y<b;y++){let P=I[y];if(f(P,R,y,C)===!0){let U=P.__offset,F=Array.isArray(P.value)?P.value:[P.value],O=0;for(let q=0;q<F.length;q++){let X=F[q],ae=_(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,U+O,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,O),O+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(T,w,M,C){let R=T.value,S=w+"_"+M;if(C[S]===void 0)return typeof R=="number"||typeof R=="boolean"?C[S]=R:C[S]=R.clone(),!0;{let I=C[S];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return C[S]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function g(T){let w=T.uniforms,M=0,C=16;for(let S=0,I=w.length;S<I;S++){let y=Array.isArray(w[S])?w[S]:[w[S]];for(let b=0,P=y.length;b<P;b++){let U=y[b],F=Array.isArray(U.value)?U.value:[U.value];for(let O=0,q=F.length;O<q;O++){let X=F[O],ae=_(X),J=M%C,ge=J%ae.boundary,k=J+ge;M+=ge,k!==0&&C-k<ae.storage&&(M+=C-k),U.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=ae.storage}}}let R=M%C;return R>0&&(M+=C-R),T.__size=M,T.__cache={},this}function _(T){let w={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(w.boundary=4,w.storage=4):T.isVector2?(w.boundary=8,w.storage=8):T.isVector3||T.isColor?(w.boundary=16,w.storage=12):T.isVector4?(w.boundary=16,w.storage=16):T.isMatrix3?(w.boundary=48,w.storage=48):T.isMatrix4?(w.boundary=64,w.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),w}function m(T){let w=T.target;w.removeEventListener("dispose",m);let M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var cc=class{constructor(e={}){let{canvas:t=kd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,T=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,C=!1;this._outputColorSpace=Rt;let R=0,S=0,I=null,y=-1,b=null,P=new Ct,U=new Ct,F=null,O=new De(0),q=0,X=t.width,ae=t.height,J=1,ge=null,k=null,G=new Ct(0,0,X,ae),ne=new Ct(0,0,X,ae),fe=!1,me=new dr,de=!1,j=!1,oe=new ct,_e=new D,Ue=new Ct,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function nt(){return I===null?J:1}let v=n;function le(A,H){return t.getContext(A,H)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),v===null){let H="webgl2";if(v=le(H,A),v===null)throw le(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Q,Y,se,Ae,L,V,K,ie,E,x,N,Z,re,$,be,ce,Re,Be,xe,Ee,We,Ie,Te,Ze;function B(){Q=new I_(v),Q.init(),Ie=new lv(v,Q),Y=new T_(v,Q,e,Ie),se=new ov(v,Q),Y.reversedDepthBuffer&&d&&se.buffers.depth.setReversed(!0),Ae=new U_(v),L=new Yx,V=new av(v,Q,se,L,Y,Ie,Ae),K=new E_(M),ie=new P_(M),E=new km(v),Te=new b_(v,E),x=new D_(v,E,Ae,Te),N=new F_(v,x,E,Ae),xe=new N_(v,Y,V),ce=new w_(L),Z=new qx(M,K,ie,Q,Y,Te,ce),re=new dv(M,L),$=new Jx,be=new tv(Q),Be=new M_(M,K,ie,se,N,f,l),Re=new sv(M,N,Y),Ze=new fv(v,Ae,Y,se),Ee=new S_(v,Q,Ae),We=new L_(v,Q,Ae),Ae.programs=Z.programs,M.capabilities=Y,M.extensions=Q,M.properties=L,M.renderLists=$,M.shadowMap=Re,M.state=se,M.info=Ae}B();let Me=new $h(M,v);this.xr=Me,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){let A=Q.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Q.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(A){A!==void 0&&(J=A,this.setSize(X,ae,!1))},this.getSize=function(A){return A.set(X,ae)},this.setSize=function(A,H,ee=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=A,ae=H,t.width=Math.floor(A*J),t.height=Math.floor(H*J),ee===!0&&(t.style.width=A+"px",t.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(X*J,ae*J).floor()},this.setDrawingBufferSize=function(A,H,ee){X=A,ae=H,J=ee,t.width=Math.floor(A*ee),t.height=Math.floor(H*ee),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(G)},this.setViewport=function(A,H,ee,te){A.isVector4?G.set(A.x,A.y,A.z,A.w):G.set(A,H,ee,te),se.viewport(P.copy(G).multiplyScalar(J).round())},this.getScissor=function(A){return A.copy(ne)},this.setScissor=function(A,H,ee,te){A.isVector4?ne.set(A.x,A.y,A.z,A.w):ne.set(A,H,ee,te),se.scissor(U.copy(ne).multiplyScalar(J).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(A){se.setScissorTest(fe=A)},this.setOpaqueSort=function(A){ge=A},this.setTransparentSort=function(A){k=A},this.getClearColor=function(A){return A.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,ee=!0){let te=0;if(A){let W=!1;if(I!==null){let ye=I.texture.format;W=ye===Rl||ye===Cl||ye===Al}if(W){let ye=I.texture.type,Ce=ye===In||ye===mi||ye===yr||ye===Mr||ye===Tl||ye===wl,Oe=Be.getClearColor(),Ne=Be.getClearAlpha(),qe=Oe.r,Ye=Oe.g,He=Oe.b;Ce?(g[0]=qe,g[1]=Ye,g[2]=He,g[3]=Ne,v.clearBufferuiv(v.COLOR,0,g)):(_[0]=qe,_[1]=Ye,_[2]=He,_[3]=Ne,v.clearBufferiv(v.COLOR,0,_))}else te|=v.COLOR_BUFFER_BIT}H&&(te|=v.DEPTH_BUFFER_BIT),ee&&(te|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Be.dispose(),$.dispose(),be.dispose(),L.dispose(),K.dispose(),ie.dispose(),N.dispose(),Te.dispose(),Ze.dispose(),Z.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",ai),Me.removeEventListener("sessionend",_u),Qi.stop()};function Se(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let A=Ae.autoReset,H=Re.enabled,ee=Re.autoUpdate,te=Re.needsUpdate,W=Re.type;B(),Ae.autoReset=A,Re.enabled=H,Re.autoUpdate=ee,Re.needsUpdate=te,Re.type=W}function ve(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ue(A){let H=A.target;H.removeEventListener("dispose",ue),ze(H)}function ze(A){$e(A),L.remove(A)}function $e(A){let H=L.get(A).programs;H!==void 0&&(H.forEach(function(ee){Z.releaseProgram(ee)}),A.isShaderMaterial&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,ee,te,W,ye){H===null&&(H=Pe);let Ce=W.isMesh&&W.matrixWorld.determinant()<0,Oe=xp(A,H,ee,te,W);se.setMaterial(te,Ce);let Ne=ee.index,qe=1;if(te.wireframe===!0){if(Ne=x.getWireframeAttribute(ee),Ne===void 0)return;qe=2}let Ye=ee.drawRange,He=ee.attributes.position,it=Ye.start*qe,mt=(Ye.start+Ye.count)*qe;ye!==null&&(it=Math.max(it,ye.start*qe),mt=Math.min(mt,(ye.start+ye.count)*qe)),Ne!==null?(it=Math.max(it,0),mt=Math.min(mt,Ne.count)):He!=null&&(it=Math.max(it,0),mt=Math.min(mt,He.count));let Ft=mt-it;if(Ft<0||Ft===1/0)return;Te.setup(W,te,Oe,ee,Ne);let Et,xt=Ee;if(Ne!==null&&(Et=E.get(Ne),xt=We,xt.setIndex(Et)),W.isMesh)te.wireframe===!0?(se.setLineWidth(te.wireframeLinewidth*nt()),xt.setMode(v.LINES)):xt.setMode(v.TRIANGLES);else if(W.isLine){let Xe=te.linewidth;Xe===void 0&&(Xe=1),se.setLineWidth(Xe*nt()),W.isLineSegments?xt.setMode(v.LINES):W.isLineLoop?xt.setMode(v.LINE_LOOP):xt.setMode(v.LINE_STRIP)}else W.isPoints?xt.setMode(v.POINTS):W.isSprite&&xt.setMode(v.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))xt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Xe=W._multiDrawStarts,It=W._multiDrawCounts,at=W._multiDrawCount,En=Ne?E.get(Ne).bytesPerElement:1,Ns=L.get(te).currentProgram.getUniforms();for(let An=0;An<at;An++)Ns.setValue(v,"_gl_DrawID",An),xt.render(Xe[An]/En,It[An])}else if(W.isInstancedMesh)xt.renderInstances(it,Ft,W.count);else if(ee.isInstancedBufferGeometry){let Xe=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,It=Math.min(ee.instanceCount,Xe);xt.renderInstances(it,Ft,It)}else xt.render(it,Ft)};function bt(A,H,ee){A.transparent===!0&&A.side===ht&&A.forceSinglePass===!1?(A.side=Qt,A.needsUpdate=!0,Wo(A,H,ee),A.side=jn,A.needsUpdate=!0,Wo(A,H,ee),A.side=ht):Wo(A,H,ee)}this.compile=function(A,H,ee=null){ee===null&&(ee=A),p=be.get(ee),p.init(H),w.push(p),ee.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),A!==ee&&A.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let te=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ye=W.material;if(ye)if(Array.isArray(ye))for(let Ce=0;Ce<ye.length;Ce++){let Oe=ye[Ce];bt(Oe,ee,W),te.add(Oe)}else bt(ye,ee,W),te.add(ye)}),p=w.pop(),te},this.compileAsync=function(A,H,ee=null){let te=this.compile(A,H,ee);return new Promise(W=>{function ye(){if(te.forEach(function(Ce){L.get(Ce).currentProgram.isReady()&&te.delete(Ce)}),te.size===0){W(A);return}setTimeout(ye,10)}Q.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let ut=null;function bi(A){ut&&ut(A)}function ai(){Qi.stop()}function _u(){Qi.start()}let Qi=new mf;Qi.setAnimationLoop(bi),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(A){ut=A,Me.setAnimationLoop(A),A===null?Qi.stop():Qi.start()},Me.addEventListener("sessionstart",ai),Me.addEventListener("sessionend",_u),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(H),H=Me.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,H,I),p=be.get(A,w.length),p.init(H),w.push(p),oe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),me.setFromProjectionMatrix(oe,$n,H.reversedDepth),j=this.localClippingEnabled,de=ce.init(this.clippingPlanes,j),m=$.get(A,T.length),m.init(),T.push(m),Me.enabled===!0&&Me.isPresenting===!0){let ye=M.xr.getDepthSensingMesh();ye!==null&&Pc(ye,H,-1/0,M.sortObjects)}Pc(A,H,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ge,k),Je=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Je&&Be.addToRenderList(m,A),this.info.render.frame++,de===!0&&ce.beginShadows();let ee=p.state.shadowsArray;Re.render(ee,A,H),de===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=m.opaque,W=m.transmissive;if(p.setupLights(),H.isArrayCamera){let ye=H.cameras;if(W.length>0)for(let Ce=0,Oe=ye.length;Ce<Oe;Ce++){let Ne=ye[Ce];vu(te,W,A,Ne)}Je&&Be.render(A);for(let Ce=0,Oe=ye.length;Ce<Oe;Ce++){let Ne=ye[Ce];xu(m,A,Ne,Ne.viewport)}}else W.length>0&&vu(te,W,A,H),Je&&Be.render(A),xu(m,A,H);I!==null&&S===0&&(V.updateMultisampleRenderTarget(I),V.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(M,A,H),Te.resetDefaultState(),y=-1,b=null,w.pop(),w.length>0?(p=w[w.length-1],de===!0&&ce.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Pc(A,H,ee,te){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||me.intersectsSprite(A)){te&&Ue.setFromMatrixPosition(A.matrixWorld).applyMatrix4(oe);let Ce=N.update(A),Oe=A.material;Oe.visible&&m.push(A,Ce,Oe,ee,Ue.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||me.intersectsObject(A))){let Ce=N.update(A),Oe=A.material;if(te&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ue.copy(A.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Ue.copy(Ce.boundingSphere.center)),Ue.applyMatrix4(A.matrixWorld).applyMatrix4(oe)),Array.isArray(Oe)){let Ne=Ce.groups;for(let qe=0,Ye=Ne.length;qe<Ye;qe++){let He=Ne[qe],it=Oe[He.materialIndex];it&&it.visible&&m.push(A,Ce,it,ee,Ue.z,He)}}else Oe.visible&&m.push(A,Ce,Oe,ee,Ue.z,null)}}let ye=A.children;for(let Ce=0,Oe=ye.length;Ce<Oe;Ce++)Pc(ye[Ce],H,ee,te)}function xu(A,H,ee,te){let W=A.opaque,ye=A.transmissive,Ce=A.transparent;p.setupLightsView(ee),de===!0&&ce.setGlobalState(M.clippingPlanes,ee),te&&se.viewport(P.copy(te)),W.length>0&&Ho(W,H,ee),ye.length>0&&Ho(ye,H,ee),Ce.length>0&&Ho(Ce,H,ee),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function vu(A,H,ee,te){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[te.id]===void 0&&(p.state.transmissionRenderTarget[te.id]=new Bt(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?yn:In,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let ye=p.state.transmissionRenderTarget[te.id],Ce=te.viewport||P;ye.setSize(Ce.z*M.transmissionResolutionScale,Ce.w*M.transmissionResolutionScale);let Oe=M.getRenderTarget(),Ne=M.getActiveCubeFace(),qe=M.getActiveMipmapLevel();M.setRenderTarget(ye),M.getClearColor(O),q=M.getClearAlpha(),q<1&&M.setClearColor(16777215,.5),M.clear(),Je&&Be.render(ee);let Ye=M.toneMapping;M.toneMapping=Di;let He=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),p.setupLightsView(te),de===!0&&ce.setGlobalState(M.clippingPlanes,te),Ho(A,ee,te),V.updateMultisampleRenderTarget(ye),V.updateRenderTargetMipmap(ye),Q.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let mt=0,Ft=H.length;mt<Ft;mt++){let Et=H[mt],xt=Et.object,Xe=Et.geometry,It=Et.material,at=Et.group;if(It.side===ht&&xt.layers.test(te.layers)){let En=It.side;It.side=Qt,It.needsUpdate=!0,yu(xt,ee,te,Xe,It,at),It.side=En,It.needsUpdate=!0,it=!0}}it===!0&&(V.updateMultisampleRenderTarget(ye),V.updateRenderTargetMipmap(ye))}M.setRenderTarget(Oe,Ne,qe),M.setClearColor(O,q),He!==void 0&&(te.viewport=He),M.toneMapping=Ye}function Ho(A,H,ee){let te=H.isScene===!0?H.overrideMaterial:null;for(let W=0,ye=A.length;W<ye;W++){let Ce=A[W],Oe=Ce.object,Ne=Ce.geometry,qe=Ce.group,Ye=Ce.material;Ye.allowOverride===!0&&te!==null&&(Ye=te),Oe.layers.test(ee.layers)&&yu(Oe,H,ee,Ne,Ye,qe)}}function yu(A,H,ee,te,W,ye){A.onBeforeRender(M,H,ee,te,W,ye),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(M,H,ee,te,A,ye),W.transparent===!0&&W.side===ht&&W.forceSinglePass===!1?(W.side=Qt,W.needsUpdate=!0,M.renderBufferDirect(ee,H,te,W,A,ye),W.side=jn,W.needsUpdate=!0,M.renderBufferDirect(ee,H,te,W,A,ye),W.side=ht):M.renderBufferDirect(ee,H,te,W,A,ye),A.onAfterRender(M,H,ee,te,W,ye)}function Wo(A,H,ee){H.isScene!==!0&&(H=Pe);let te=L.get(A),W=p.state.lights,ye=p.state.shadowsArray,Ce=W.state.version,Oe=Z.getParameters(A,W.state,ye,H,ee),Ne=Z.getProgramCacheKey(Oe),qe=te.programs;te.environment=A.isMeshStandardMaterial?H.environment:null,te.fog=H.fog,te.envMap=(A.isMeshStandardMaterial?ie:K).get(A.envMap||te.environment),te.envMapRotation=te.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,qe===void 0&&(A.addEventListener("dispose",ue),qe=new Map,te.programs=qe);let Ye=qe.get(Ne);if(Ye!==void 0){if(te.currentProgram===Ye&&te.lightsStateVersion===Ce)return bu(A,Oe),Ye}else Oe.uniforms=Z.getUniforms(A),A.onBeforeCompile(Oe,M),Ye=Z.acquireProgram(Oe,Ne),qe.set(Ne,Ye),te.uniforms=Oe.uniforms;let He=te.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(He.clippingPlanes=ce.uniform),bu(A,Oe),te.needsLights=yp(A),te.lightsStateVersion=Ce,te.needsLights&&(He.ambientLightColor.value=W.state.ambient,He.lightProbe.value=W.state.probe,He.directionalLights.value=W.state.directional,He.directionalLightShadows.value=W.state.directionalShadow,He.spotLights.value=W.state.spot,He.spotLightShadows.value=W.state.spotShadow,He.rectAreaLights.value=W.state.rectArea,He.ltc_1.value=W.state.rectAreaLTC1,He.ltc_2.value=W.state.rectAreaLTC2,He.pointLights.value=W.state.point,He.pointLightShadows.value=W.state.pointShadow,He.hemisphereLights.value=W.state.hemi,He.directionalShadowMap.value=W.state.directionalShadowMap,He.directionalShadowMatrix.value=W.state.directionalShadowMatrix,He.spotShadowMap.value=W.state.spotShadowMap,He.spotLightMatrix.value=W.state.spotLightMatrix,He.spotLightMap.value=W.state.spotLightMap,He.pointShadowMap.value=W.state.pointShadowMap,He.pointShadowMatrix.value=W.state.pointShadowMatrix),te.currentProgram=Ye,te.uniformsList=null,Ye}function Mu(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=wr.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function bu(A,H){let ee=L.get(A);ee.outputColorSpace=H.outputColorSpace,ee.batching=H.batching,ee.batchingColor=H.batchingColor,ee.instancing=H.instancing,ee.instancingColor=H.instancingColor,ee.instancingMorph=H.instancingMorph,ee.skinning=H.skinning,ee.morphTargets=H.morphTargets,ee.morphNormals=H.morphNormals,ee.morphColors=H.morphColors,ee.morphTargetsCount=H.morphTargetsCount,ee.numClippingPlanes=H.numClippingPlanes,ee.numIntersection=H.numClipIntersection,ee.vertexAlphas=H.vertexAlphas,ee.vertexTangents=H.vertexTangents,ee.toneMapping=H.toneMapping}function xp(A,H,ee,te,W){H.isScene!==!0&&(H=Pe),V.resetTextureUnits();let ye=H.fog,Ce=te.isMeshStandardMaterial?H.environment:null,Oe=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:us,Ne=(te.isMeshStandardMaterial?ie:K).get(te.envMap||Ce),qe=te.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Ye=!!ee.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),He=!!ee.morphAttributes.position,it=!!ee.morphAttributes.normal,mt=!!ee.morphAttributes.color,Ft=Di;te.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ft=M.toneMapping);let Et=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,xt=Et!==void 0?Et.length:0,Xe=L.get(te),It=p.state.lights;if(de===!0&&(j===!0||A!==b)){let cn=A===b&&te.id===y;ce.setState(te,A,cn)}let at=!1;te.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==It.state.version||Xe.outputColorSpace!==Oe||W.isBatchedMesh&&Xe.batching===!1||!W.isBatchedMesh&&Xe.batching===!0||W.isBatchedMesh&&Xe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Xe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Xe.instancing===!1||!W.isInstancedMesh&&Xe.instancing===!0||W.isSkinnedMesh&&Xe.skinning===!1||!W.isSkinnedMesh&&Xe.skinning===!0||W.isInstancedMesh&&Xe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Xe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Xe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Xe.instancingMorph===!1&&W.morphTexture!==null||Xe.envMap!==Ne||te.fog===!0&&Xe.fog!==ye||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==ce.numPlanes||Xe.numIntersection!==ce.numIntersection)||Xe.vertexAlphas!==qe||Xe.vertexTangents!==Ye||Xe.morphTargets!==He||Xe.morphNormals!==it||Xe.morphColors!==mt||Xe.toneMapping!==Ft||Xe.morphTargetsCount!==xt)&&(at=!0):(at=!0,Xe.__version=te.version);let En=Xe.currentProgram;at===!0&&(En=Wo(te,H,W));let Ns=!1,An=!1,Nr=!1,Dt=En.getUniforms(),Nn=Xe.uniforms;if(se.useProgram(En.program)&&(Ns=!0,An=!0,Nr=!0),te.id!==y&&(y=te.id,An=!0),Ns||b!==A){se.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Dt.setValue(v,"projectionMatrix",A.projectionMatrix),Dt.setValue(v,"viewMatrix",A.matrixWorldInverse);let mn=Dt.map.cameraPosition;mn!==void 0&&mn.setValue(v,_e.setFromMatrixPosition(A.matrixWorld)),Y.logarithmicDepthBuffer&&Dt.setValue(v,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Dt.setValue(v,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,An=!0,Nr=!0)}if(W.isSkinnedMesh){Dt.setOptional(v,W,"bindMatrix"),Dt.setOptional(v,W,"bindMatrixInverse");let cn=W.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Dt.setValue(v,"boneTexture",cn.boneTexture,V))}W.isBatchedMesh&&(Dt.setOptional(v,W,"batchingTexture"),Dt.setValue(v,"batchingTexture",W._matricesTexture,V),Dt.setOptional(v,W,"batchingIdTexture"),Dt.setValue(v,"batchingIdTexture",W._indirectTexture,V),Dt.setOptional(v,W,"batchingColorTexture"),W._colorsTexture!==null&&Dt.setValue(v,"batchingColorTexture",W._colorsTexture,V));let Fn=ee.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&xe.update(W,ee,En),(An||Xe.receiveShadow!==W.receiveShadow)&&(Xe.receiveShadow=W.receiveShadow,Dt.setValue(v,"receiveShadow",W.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(Nn.envMap.value=Ne,Nn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&H.environment!==null&&(Nn.envMapIntensity.value=H.environmentIntensity),An&&(Dt.setValue(v,"toneMappingExposure",M.toneMappingExposure),Xe.needsLights&&vp(Nn,Nr),ye&&te.fog===!0&&re.refreshFogUniforms(Nn,ye),re.refreshMaterialUniforms(Nn,te,J,ae,p.state.transmissionRenderTarget[A.id]),wr.upload(v,Mu(Xe),Nn,V)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(wr.upload(v,Mu(Xe),Nn,V),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Dt.setValue(v,"center",W.center),Dt.setValue(v,"modelViewMatrix",W.modelViewMatrix),Dt.setValue(v,"normalMatrix",W.normalMatrix),Dt.setValue(v,"modelMatrix",W.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let cn=te.uniformsGroups;for(let mn=0,Ic=cn.length;mn<Ic;mn++){let es=cn[mn];Ze.update(es,En),Ze.bind(es,En)}}return En}function vp(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function yp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,H,ee){let te=L.get(A);te.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),L.get(A.texture).__webglTexture=H,L.get(A.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ee,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){let ee=L.get(A);ee.__webglFramebuffer=H,ee.__useDefaultFramebuffer=H===void 0};let Mp=v.createFramebuffer();this.setRenderTarget=function(A,H=0,ee=0){I=A,R=H,S=ee;let te=!0,W=null,ye=!1,Ce=!1;if(A){let Ne=L.get(A);if(Ne.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(v.FRAMEBUFFER,null),te=!1;else if(Ne.__webglFramebuffer===void 0)V.setupRenderTarget(A);else if(Ne.__hasExternalTextures)V.rebindTextures(A,L.get(A.texture).__webglTexture,L.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let He=A.depthTexture;if(Ne.__boundDepthTexture!==He){if(He!==null&&L.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");V.setupDepthRenderbuffer(A)}}let qe=A.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ce=!0);let Ye=L.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ye[H])?W=Ye[H][ee]:W=Ye[H],ye=!0):A.samples>0&&V.useMultisampledRTT(A)===!1?W=L.get(A).__webglMultisampledFramebuffer:Array.isArray(Ye)?W=Ye[ee]:W=Ye,P.copy(A.viewport),U.copy(A.scissor),F=A.scissorTest}else P.copy(G).multiplyScalar(J).floor(),U.copy(ne).multiplyScalar(J).floor(),F=fe;if(ee!==0&&(W=Mp),se.bindFramebuffer(v.FRAMEBUFFER,W)&&te&&se.drawBuffers(A,W),se.viewport(P),se.scissor(U),se.setScissorTest(F),ye){let Ne=L.get(A.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ne.__webglTexture,ee)}else if(Ce){let Ne=H;for(let qe=0;qe<A.textures.length;qe++){let Ye=L.get(A.textures[qe]);v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0+qe,Ye.__webglTexture,ee,Ne)}}else if(A!==null&&ee!==0){let Ne=L.get(A.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Ne.__webglTexture,ee)}y=-1},this.readRenderTargetPixels=function(A,H,ee,te,W,ye,Ce,Oe=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=L.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ne=Ne[Ce]),Ne){se.bindFramebuffer(v.FRAMEBUFFER,Ne);try{let qe=A.textures[Oe],Ye=qe.format,He=qe.type;if(!Y.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-te&&ee>=0&&ee<=A.height-W&&(A.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+Oe),v.readPixels(H,ee,te,W,Ie.convert(Ye),Ie.convert(He),ye))}finally{let qe=I!==null?L.get(I).__webglFramebuffer:null;se.bindFramebuffer(v.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(A,H,ee,te,W,ye,Ce,Oe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=L.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ne=Ne[Ce]),Ne)if(H>=0&&H<=A.width-te&&ee>=0&&ee<=A.height-W){se.bindFramebuffer(v.FRAMEBUFFER,Ne);let qe=A.textures[Oe],Ye=qe.format,He=qe.type;if(!Y.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,it),v.bufferData(v.PIXEL_PACK_BUFFER,ye.byteLength,v.STREAM_READ),A.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+Oe),v.readPixels(H,ee,te,W,Ie.convert(Ye),Ie.convert(He),0);let mt=I!==null?L.get(I).__webglFramebuffer:null;se.bindFramebuffer(v.FRAMEBUFFER,mt);let Ft=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await Vd(v,Ft,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,it),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,ye),v.deleteBuffer(it),v.deleteSync(Ft),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,ee=0){let te=Math.pow(2,-ee),W=Math.floor(A.image.width*te),ye=Math.floor(A.image.height*te),Ce=H!==null?H.x:0,Oe=H!==null?H.y:0;V.setTexture2D(A,0),v.copyTexSubImage2D(v.TEXTURE_2D,ee,0,0,Ce,Oe,W,ye),se.unbindTexture()};let bp=v.createFramebuffer(),Sp=v.createFramebuffer();this.copyTextureToTexture=function(A,H,ee=null,te=null,W=0,ye=null){ye===null&&(W!==0?(sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=W,W=0):ye=0);let Ce,Oe,Ne,qe,Ye,He,it,mt,Ft,Et=A.isCompressedTexture?A.mipmaps[ye]:A.image;if(ee!==null)Ce=ee.max.x-ee.min.x,Oe=ee.max.y-ee.min.y,Ne=ee.isBox3?ee.max.z-ee.min.z:1,qe=ee.min.x,Ye=ee.min.y,He=ee.isBox3?ee.min.z:0;else{let Fn=Math.pow(2,-W);Ce=Math.floor(Et.width*Fn),Oe=Math.floor(Et.height*Fn),A.isDataArrayTexture?Ne=Et.depth:A.isData3DTexture?Ne=Math.floor(Et.depth*Fn):Ne=1,qe=0,Ye=0,He=0}te!==null?(it=te.x,mt=te.y,Ft=te.z):(it=0,mt=0,Ft=0);let xt=Ie.convert(H.format),Xe=Ie.convert(H.type),It;H.isData3DTexture?(V.setTexture3D(H,0),It=v.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(V.setTexture2DArray(H,0),It=v.TEXTURE_2D_ARRAY):(V.setTexture2D(H,0),It=v.TEXTURE_2D),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,H.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,H.unpackAlignment);let at=v.getParameter(v.UNPACK_ROW_LENGTH),En=v.getParameter(v.UNPACK_IMAGE_HEIGHT),Ns=v.getParameter(v.UNPACK_SKIP_PIXELS),An=v.getParameter(v.UNPACK_SKIP_ROWS),Nr=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,Et.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,Et.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,qe),v.pixelStorei(v.UNPACK_SKIP_ROWS,Ye),v.pixelStorei(v.UNPACK_SKIP_IMAGES,He);let Dt=A.isDataArrayTexture||A.isData3DTexture,Nn=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let Fn=L.get(A),cn=L.get(H),mn=L.get(Fn.__renderTarget),Ic=L.get(cn.__renderTarget);se.bindFramebuffer(v.READ_FRAMEBUFFER,mn.__webglFramebuffer),se.bindFramebuffer(v.DRAW_FRAMEBUFFER,Ic.__webglFramebuffer);for(let es=0;es<Ne;es++)Dt&&(v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,L.get(A).__webglTexture,W,He+es),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,L.get(H).__webglTexture,ye,Ft+es)),v.blitFramebuffer(qe,Ye,Ce,Oe,it,mt,Ce,Oe,v.DEPTH_BUFFER_BIT,v.NEAREST);se.bindFramebuffer(v.READ_FRAMEBUFFER,null),se.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||L.has(A)){let Fn=L.get(A),cn=L.get(H);se.bindFramebuffer(v.READ_FRAMEBUFFER,bp),se.bindFramebuffer(v.DRAW_FRAMEBUFFER,Sp);for(let mn=0;mn<Ne;mn++)Dt?v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Fn.__webglTexture,W,He+mn):v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Fn.__webglTexture,W),Nn?v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,cn.__webglTexture,ye,Ft+mn):v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,cn.__webglTexture,ye),W!==0?v.blitFramebuffer(qe,Ye,Ce,Oe,it,mt,Ce,Oe,v.COLOR_BUFFER_BIT,v.NEAREST):Nn?v.copyTexSubImage3D(It,ye,it,mt,Ft+mn,qe,Ye,Ce,Oe):v.copyTexSubImage2D(It,ye,it,mt,qe,Ye,Ce,Oe);se.bindFramebuffer(v.READ_FRAMEBUFFER,null),se.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else Nn?A.isDataTexture||A.isData3DTexture?v.texSubImage3D(It,ye,it,mt,Ft,Ce,Oe,Ne,xt,Xe,Et.data):H.isCompressedArrayTexture?v.compressedTexSubImage3D(It,ye,it,mt,Ft,Ce,Oe,Ne,xt,Et.data):v.texSubImage3D(It,ye,it,mt,Ft,Ce,Oe,Ne,xt,Xe,Et):A.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,ye,it,mt,Ce,Oe,xt,Xe,Et.data):A.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,ye,it,mt,Et.width,Et.height,xt,Et.data):v.texSubImage2D(v.TEXTURE_2D,ye,it,mt,Ce,Oe,xt,Xe,Et);v.pixelStorei(v.UNPACK_ROW_LENGTH,at),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,En),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Ns),v.pixelStorei(v.UNPACK_SKIP_ROWS,An),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Nr),ye===0&&H.generateMipmaps&&v.generateMipmap(It),se.unbindTexture()},this.initRenderTarget=function(A){L.get(A).__webglFramebuffer===void 0&&V.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?V.setTextureCube(A,0):A.isData3DTexture?V.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?V.setTexture2DArray(A,0):V.setTexture2D(A,0),se.unbindTexture()},this.resetState=function(){R=0,S=0,I=null,se.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function Vt(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function pn(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Gn(n);return s.colorSpace=Rt,s.wrapS=s.wrapT=zn,s.anisotropy=4,s}function uc(i){let e=Vt(i),t=Float32Array.from({length:65536},()=>e()-.5);return(n,s,r=256)=>{let o=Math.floor(n),a=Math.floor(s),l=n-o,c=s-a;l*=l*(3-2*l),c*=c*(3-2*c);let h=o&r-1,u=o+1&r-1,d=(a&r-1)*256,f=(a+1&r-1)*256;return(t[d+h]*(1-l)+t[d+u]*l)*(1-c)+(t[f+h]*(1-l)+t[f+u]*l)*c}}function yf(){let i=Vt(36),e=pn(1024,512,(t,n,s)=>{let r=t.createLinearGradient(0,0,0,s);for(let[o,a]of[[0,"#608db7"],[.31,"#afcce3"],[.45,"#fff2dc"],[.5,"#eddabe"],[.501,"#696256"],[.58,"#474643"],[1,"#151921"]])r.addColorStop(o,a);t.fillStyle=r,t.fillRect(0,0,n,s);for(let o=0;o<210;o++){let a=i()*n,l=254-i()*i()*68;t.fillStyle=o%3?"#1e2b2b":"#394143",t.beginPath(),t.ellipse(a,l+17,3+i()*19,7+i()*21,0,0,Math.PI*2),t.fill(),t.fillRect(a-2,l+5,4,268-l)}for(let o=0;o<14;o++)t.fillStyle=o%2?"#f9eee2":"#131e28",t.fillRect(i()*n,211+i()*40,19+i()*82,2+i()*8)});return e.mapping=Zi,e}function dc(){return pn(64,64,(i,e,t)=>{let n=i.createRadialGradient(32,32,1,32,32,32);n.addColorStop(0,"#15131be8"),n.addColorStop(.52,"#1c170e70"),n.addColorStop(1,"#17161300"),i.fillStyle=n,i.fillRect(0,0,e,t)})}function Mf(){let i=Vt(215),e=pn(512,2048,(t,n,s)=>{t.fillStyle="black",t.fillRect(0,0,n,s),t.translate(256,0),t.scale(32,32),t.fillStyle="#ff0000";for(let r=0;r<2;r++)for(let o=0;o<24;o++)(o+r)%2===0&&t.fillRect(-6+o*.5,4+r*.5,.5,.5);for(let r of[-1,1]){for(let o=0;o<8;o++){let a=8.2+o*7.1+(r===1?2:0),l=r*3;t.fillStyle="#ed0000",t.fillRect(l-1.28,a,2.56,.127);for(let c of[-1,1])t.fillRect(l+c*1.22-.06,a,.12,.87);t.fillStyle="#00f000",t.fillRect(l-.86,a+.29,1.72,.079),t.font="bold .78px sans-serif",t.textAlign="center",t.fillStyle="#db0000",t.fillText(String(o*2+(r===1?2:1)).padStart(2,"0"),l,a-.34)}for(let o=0;o<25;o++)t.fillStyle=o%2?"#00ff00":"#dd0000",t.fillRect(r*6.28-.094,1.3+2.42*o,.188,2.4)}t.globalCompositeOperation="lighter";for(let r=0;r<19;r++){let o=(i()>.5?1:-1)*(2.1+i()*1.28),a=5+i()*58,l=i()*3-1.5,c=i()*25+6;for(let h of[-1,1])for(let u=0;u<6;u++){let d=o+h*.79+.043*u,f=t.createLinearGradient(0,a,0,a-c);f.addColorStop(0,"#0000ff00"),f.addColorStop(.24,"#0000ff48"),f.addColorStop(.61,"#0000ff74"),f.addColorStop(1,"#0000ff00"),t.strokeStyle=f,t.lineWidth=.024+i()*.021,t.beginPath(),t.moveTo(d,a),t.quadraticCurveTo(d,a-c*.62,d+l,a-c),t.stroke()}}});return e.colorSpace=Mn,e.wrapS=e.wrapT=ci,e.flipY=!1,e}function bf(i,e,t){i.onBeforeCompile=n=>{n.uniforms.groundVariation={value:e},n.uniforms.sand={value:t},n.vertexShader=`varying vec3 land;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
land=position;`),n.fragmentShader=`varying vec3 land;uniform sampler2D groundVariation,sand;
`+n.fragmentShader.replace("#include <map_fragment>",`
     vec2 ground=land.xz;
     float m=texture2D(groundVariation,ground*.018).r;
     float div=texture2D(groundVariation,ground*.103).r;
     vec3 nearGrass=texture2D(map,vMapUv).rgb;
     vec3 broad=texture2D(map,mat2(.8,-.6,.6,.8)*ground*.054).rgb;
     vec3 dirt=texture2D(sand,ground*.171).rgb;
     float dunes=smoothstep(632.,655.,land.z+14.*(m-.5));
     float bare=smoothstep(.625,.85,m*.63+.37*div);
     vec3 meadow=mix(nearGrass,broad,.16+.52*m)*mix(vec3(.83,.99,.68),vec3(1.38,1.11,1.),div);
     diffuseColor.rgb*=mix(meadow,mix(dirt,vec3(.69,.53,.32),dunes*.63),max(bare*.83,dunes));
   `)}}function Sf(){let i=uc(435),e=Vt(826);return pn(256,512,(t,n,s)=>{let r=t.createImageData(n,s);for(let o=0;o<s;o++)for(let a=0;a<n;a++){let l=a/n,c=o/s,h=i(l*16,c*16,16),u=l*6+c*11+.19*h,d=l*6-c*11+.19*h,f=u-Math.floor(u),g=d-Math.floor(d),_=Math.min(f,g,1-f,1-g),m=91+36*h+24*i(l*128,c*8,128)+29*(e()-.5)-55*Math.exp(-21*_)+32*(g+f-.57)+31*Math.exp(-1700*(_-.09)**2);r.data.set([m*1.16,m*.91,m*.678,255],4*(o*n+a))}t.putImageData(r,0,0)})}function Tf(){return pn(512,512,(i,e,t)=>{let n=Vt(799);for(let s=0;s<4;s++){let r=s*128,o=i.createLinearGradient(0,0,0,t);for(let[a,l]of[[0,"#131e29"],[.065,"#597487"],[.43,"#9bafbb"],[.56,"#515d60"],[.565,"#354845"],[.73,"#16262a"],[1,"#384149"]])o.addColorStop(a,l);i.fillStyle=o,i.fillRect(r,0,128,t),i.fillStyle="rgba(6,23,36,"+n()*.44+")",i.fillRect(r,0,128,t);for(let a=0;a<3;a++)i.fillStyle="#ffedbe45",i.fillRect(r+16,31+a*19,87,3);for(let a=0;a<18;a++)i.fillStyle="#101b2380",i.fillRect(r+n()*124,277+n()*36,3+n()*8,119);i.fillStyle="#151c22",i.fillRect(r,0,6,t),i.fillRect(r,133,128,8),i.fillRect(r,428,128,12),i.fillStyle="#b8c6c1",i.fillRect(r+6,0,1.8,t),i.fillRect(r,141,128,2)}})}function wf(){let e=new Uint8Array(262144),t=Vt(881);for(let s=0;s<e.length;s+=4)e[s]=e[s+1]=128,e[s+2]=Math.floor(t()*256);for(let s=0;s<1230;s++){let r=t()*256,o=t()*256,a=.45+3.1*t()**3;for(let l=Math.floor(o-a);l<=o+a;l++)for(let c=Math.floor(r-a);c<=r+a;c++){let h=(c-r)/a,u=(l-o)/a,d=h*h+u*u;if(d>=1)continue;let f=((l&255)*256+(c&255))*4;e[f]=128+121*h,e[f+1]=128+121*u,e[f+3]=255*Math.min(1,(1-d)*4)}}let n=new ur(e,256,256);return n.wrapS=n.wrapT=zn,n.generateMipmaps=!0,n.minFilter=pi,n.magFilter=jt,n.needsUpdate=!0,n}function Ef(){let i=pn(512,256,(e,t,n)=>{let s=Vt(117);e.fillStyle="#24262b",e.fillRect(0,0,t,n);for(let r=0;r<11e3;r++)e.fillStyle=r%2?"#53535a44":"#03040966",e.fillRect(t*s(),n*s(),2*s()+1,1);for(let r of[118,124,132,138])e.fillStyle="#505053",e.fillRect(0,r-1,t,1),e.fillStyle="#08090b",e.fillRect(0,r,t,2);for(let r=-32;r<=t+32;r+=16)for(let o of[-1,1])e.beginPath(),e.moveTo(r,128+o*2),e.lineTo(r+7,128+o*10),e.lineTo(r+9,128+o*23),e.lineTo(r+15,128+o*32),e.lineWidth=2,e.strokeStyle="#09090b",e.stroke()});return i.repeat.x=2,i.offset.y=1/9,new ft({map:i,roughness:.79,bumpMap:i,bumpScale:.0018})}function Af({mesh:i,line:e,block:t,canvasMap:n,steering:s,shell:r,carbon:o,chrome:a,trim:l,black:c,paint:h}){let u=n(640,320,()=>{});u.generateMipmaps=!1,u.minFilter=jt;let d=new St;d.position.set(.015,.762,-.441),d.rotation.set(-.12,-.2,0),r.add(d),t(0,0,-.015,.343,.18,.029,c,d),t(0,0,-.025,.347,.184,.023,a,d);let f=i(new Tt(.326,.163),new ot({map:u,toneMapped:!1}),d);f.position.z=.001,f.castShadow=!1,f.receiveShadow=!1;let g=new ot({color:"#cfab89"});for(let C=0;C<38;C++){let R=(C/38-.5)*2.65;t(-.39+.226*Math.sin(R),.786+.127*Math.cos(R),-.441,.009,.0016,.0016,g).rotation.z=-R*.77}for(let C of[-1,1]){let R=C*.097;t(C*.116,.02,-.029,.046,.15,.014,o,s).rotation.z=-C*.18,t(C*.114,.077,-.019,.02,.004,.004,a,s),C>0&&t(.114,.077,-.019,.004,.02,.004,a,s);for(let S=0;S<3;S++)t(R+C*(S-1)*.017,0,.024,.012,.014,.006,l,s),t(R+C*(S-1)*.017,.002,.027,.007,.002,.001,g,s);for(let S=0;S<18;S++){let I=(.135+S*.071)*C;t(.154*Math.sin(I),.154*Math.cos(I),.017,.0054,.0016,.002,g,s).rotation.z=-I}e([[C*.018,.006,.039],[0,-.002,.039],[0,.008,.039],[C*.017,.013,.039]],.0019,a,s)}t(-.677,.719,-.388,.263,.173,.018,o),t(-.672,.802,-.375,.246,.004,.004,h);for(let C=0;C<6;C++)t(-.687,.773-C*.015,-.377,.146,.006,.022,l);t(-.686,.741,-.363,.045,.009,.009,a);let _=new St;r.add(_),_.position.set(-.076,1.204,-.314),_.rotation.y=-.19,t(0,0,-.012,.231,.076,.022,c,_),t(0,.049,-.018,.017,.065,.016,l,_);let m=new ot({toneMapped:!1}),p=i(new Tt(.216,.062),m,_);p.castShadow=p.receiveShadow=!1,_.visible=!1;let T=new St;r.add(T);for(let C of[-1,1]){let R=new Ii(1,32),S=R.attributes.uv;for(let y=0;y<S.count;y++)S.setXY(y,(C<0?.025:.615)+S.getX(y)*.36,.18+S.getY(y)*.64);let I=i(R,m,T);I.position.set(C*1.058,.946,-.57),I.scale.set(.118,.046,1),I.rotation.y=-C*.16,I.castShadow=I.receiveShadow=!1}T.visible=!1;let w=1;function M(C,R){if(w+=R,!C.interior){w=1;return}if(w<.108)return;w=0;let S=u.image.getContext("2d");S.fillStyle="#132b35",S.fillRect(0,0,640,320),S.save(),S.translate(309,177),S.rotate(C.yaw),S.scale(.6,.6),S.translate(-C.x,-C.z),S.fillStyle="#14566a",S.fillRect(-1200,650,2400,860),S.lineJoin="round",S.lineCap="round";for(let b of Gt){S.beginPath();for(let[P,U]of b.pts)S.lineTo(P,U);S.strokeStyle="#071822",S.lineWidth=20,S.stroke(),S.strokeStyle=b.kind==="dirt"?"#d8ae75":"#7f9da8",S.lineWidth=11,S.stroke()}if(C.route?.length){S.beginPath();for(let b of C.route)S.lineTo(b.x,b.z);S.strokeStyle="#bdff4e",S.lineWidth=12,S.stroke()}for(let b of li)S.fillStyle="#ffffe8",S.beginPath(),S.arc(b.x,b.z,7,0,Math.PI*2),S.fill();C.destination&&(S.fillStyle="#ff752e",S.beginPath(),S.arc(C.destination.x,C.destination.z,13,0,Math.PI*2),S.fill()),S.restore(),S.fillStyle="#bbff42",S.strokeStyle="#0a1e2c",S.lineWidth=6,S.beginPath(),S.moveTo(309,140),S.lineTo(335,200),S.lineTo(309,190),S.lineTo(283,200),S.closePath(),S.stroke(),S.fill(),S.fillStyle="#07171df1",S.fillRect(0,0,640,59),S.fillRect(0,262,640,58);let I=Gt[Ot(C.x,C.z).seg.route].name;S.textAlign="left",S.font="bold 30px sans-serif",S.fillStyle="#c1ff4f",S.fillText("ZUPI   /   NAV",19,41),S.fillStyle="white",S.fillText(I.toUpperCase(),19,301,410),S.textAlign="right",S.font="bold 31px sans-serif";let y=Math.floor(C.hour*60);S.fillText(String(Math.floor(y/60)%24).padStart(2,"0")+":"+String(y%60).padStart(2,"0"),615,41),S.fillStyle="#c1ff4f",S.fillText(C.destination?Math.round(Math.hypot(C.x-C.destination.x,C.z-C.destination.z))+" m":["N","NE","E","SE","S","SO","O","NO"][(Math.round(-C.yaw*4/Math.PI)%8+8)%8],611,301),u.needsUpdate=!0}return{update:M,mirrorBody:_,rearMat:m,glints:T}}function Cf(){let i=null,e=1,t=new Lt(24,3.48,.2,480);function n(s,r,o,a,l,c){if(a.glints.visible=a.mirrorBody.visible=l,!l){e=1;return}if(i||(i=new Bt(384,110),i.texture.repeat.x=-1,i.texture.offset.x=1),a.rearMat.map!==i.texture&&(a.rearMat.map=i.texture,a.rearMat.needsUpdate=!0,e=1),e+=c,e<.095)return;e=0;let h=Math.sin(o.yaw),u=Math.cos(o.yaw);t.position.set(o.x+h*2.39,o.y+.56,o.z+u*2.39),t.lookAt(o.x+h*44,o.y-1.6-42*Math.sin(o.pitch),o.z+u*44);let d=s.getRenderTarget(),f=s.shadowMap.autoUpdate;try{s.shadowMap.autoUpdate=!1,s.setRenderTarget(i),s.render(r,t)}finally{s.setRenderTarget(d),s.shadowMap.autoUpdate=f}}return{update:n,dispose(){i?.dispose()}}}function Rf({spec:i,canvasMap:e,strip:t,block:n,line:s,shell:r,hood:o,ridge:a,belt:l,fascia:c,paint:h,chrome:u,trim:d,black:f,batch:g}){let _=new St,m=new St;r.add(_,m);let p=new ft({color:"#161b22",roughness:.27,metalness:.34}),T=new ft({color:"#ede7d7",roughness:.39}),w=e(128,128,P=>{for(let U=0;U<32;U++)for(let F=0;F<32;F++){let O=U*4,q=F*4,X=(U+F)%4<2,ae=P.createLinearGradient(O,q,O+(X?4:0),q+(X?0:4));ae.addColorStop(0,X?"#13171c":"#2e323a"),ae.addColorStop(.5,X?"#30343b":"#464d56"),ae.addColorStop(1,"#0e1114"),P.fillStyle=ae,P.fillRect(O,q,4,4)}});w.wrapS=w.wrapT=zn,w.repeat.set(3,2);let M=new ft({map:w,roughness:.27,metalness:.44,side:ht}),C=e(768,320,(P,U,F)=>{P.fillStyle="#10151f",P.fillRect(0,0,U,F),P.fillStyle="#efece5",P.fillRect(9,9,750,302),P.fillStyle="#171f24",P.fillRect(9,9,750,76),P.fillStyle="#bdff40",P.fillRect(9,9,32,76),P.fillStyle="white",P.font="italic 900 51px sans-serif",P.fillText("ZUPI   /   HORIZON",67,65,620),P.fillStyle="#10151a",P.font="italic 900 224px sans-serif",P.fillText({vela:"07",bruma:"24",rayo:"88"}[i.id],85,272,385);for(let O=0;O<3;O++){let q=447+87*O;P.fillStyle=O===2?"#547209":"#18232b",P.beginPath(),P.moveTo(q,282),P.lineTo(q+65,110),P.lineTo(q+133,110),P.lineTo(q+68,282),P.fill()}}),R=new ft({map:C,roughness:.37,side:ht}),S=-2.25,I=-.89;for(let P of[-1,1]){for(let[F,O,q]of[[.013,.126,p],[.139,.152,T]]){for(let[X,ae]of[[S,I],[1.76,2.218]])t(28,3,(J,ge)=>{let k=X+(ae-X)*J,G=F+(O-F)*ge,ne=o(k,P*G/(l(k)*.904));return ne[1]+=.0045,ne},q,P<0,_);t(18,3,(X,ae)=>{let J=-.244+1.025*X,ge=F+(O-F)*ae;return[P*ge,a(J)-.054*(ge/a(J,2))**2+.003,J]},q,P<0,_)}t(10,3,(F,O)=>{let q=(-F+.5)*P*.52-.054;return[P*(l(q)-.022+.023*O+.008),.473+.204*O,q]},R,!1,_);for(let F=0;F<2;F++)t(28,2,(O,q)=>{let X=-.846+O*1.689,ae=.184+.098*F+q*(F?.014:.075)+.058*O*O,J=l(X)*(.959+.026*O**5+.006*F+.004*q);return[P*J,ae,X]},F?T:p,P>0,_);for(let F=0;F<4;F++){let O=-1.372+F*.068,q=[.416,.49,.576].map(X=>{let ae=o(O,P*X/(l(O)*.904));return ae[1]+=.009,ae});s(q,.014,f)}t(12,2,(F,O)=>[P*(.899+.089*O+.047*F*F),.148-.032*O+.027*F,-.946+F*1.908],M,P<0);for(let F of[1.759,2.068])s([[P*.578,.876,F],[P*.576,1.012,2.005],[P*.568,1.139,2.127]],.018,d,m);let U=n(P*.997,1.18,2.096,.022,.146,.333,M,m);U.rotation.x=-.19,s([[P*1.009,1.16,1.953],[P*1.009,1.186,2.07],[P*1.009,1.215,2.244]],.008,h,m),s([[P*.849,.903,-.653],[P*.986,.94,-.671],[P*1.151,.944,-.682]],.008,u)}for(let P=0;P<2;P++)t(18,8,(U,F)=>{let O=2*U-1;return[O,1.145+.034*O*O+.047*F-.014*Math.sin(F*Math.PI)-P*.026*Math.sin(F*Math.PI),1.944+F*.296+.015*O*O]},M,!0,m);t(32,3,(P,U)=>{let F=2*P-1;return c(-1,F*.987,.127+U*.016,.049+.049*(1-U))},M,!0);let y=e(512,128,(P,U,F)=>{P.fillStyle="#06080a",P.fillRect(0,0,U,F);for(let O=0;O<20;O++)for(let q=0;q<48;q++){let X=q*12+(O%2?6:0),ae=O*10;P.beginPath();for(let J=0;J<6;J++){let ge=Math.PI*J/3;P.lineTo(X+6*Math.sin(ge),ae+6*Math.cos(ge))}P.closePath(),P.strokeStyle="#4b535d",P.lineWidth=1.2,P.stroke()}}),b=new ft({map:y,roughness:.48,metalness:.45,side:ht});return t(32,8,(P,U)=>c(-1,(P*2-1)*(.64-.127*U),.234+U*(i.id==="rayo"?.089:.168),.024),b,!0),g(m),g(_),{vinyl:_,wing:m,ink:p,carbon:M}}function Pf(i){let e=Vt(54),t=i(512,512,(s,r,o)=>{s.translate(256,256);let a=s.createRadialGradient(0,0,161,0,0,256);for(let[l,c]of[[0,"#0b0c0d"],[.29,"#1d2022"],[.55,"#25272a"],[.91,"#101111"],[1,"#242528"]])a.addColorStop(l,c);s.fillStyle=a,s.fillRect(-256,-256,512,512);for(let l=0;l<160;l++)s.rotate(Math.PI/80),s.fillStyle=l%4?"#4a4b4d":"#777779",s.fillRect(-1,-239,1,7);for(let l of["Z U P I    S P O R T","265 / 35    ZR 20"]){s.save(),s.fillStyle="#cecbbf",s.textAlign="center",s.font="900 22px sans-serif",s.rotate(-l.length*.044+.044);for(let c of l)s.fillText(c,0,-203),s.rotate(.088);s.restore(),s.rotate(Math.PI)}for(let l of[191,196,226,229])s.strokeStyle="#595959",s.lineWidth=1.5,s.beginPath(),s.arc(0,0,l,0,Math.PI*2),s.stroke()}),n=i(384,384,(s,r,o)=>{s.translate(192,192);for(let a=192;a>0;a--){let l=Math.round(85+e()*65);s.fillStyle="rgb("+l+","+l+","+(l+2)+")",s.beginPath(),s.arc(0,0,a,0,Math.PI*2),s.fill()}for(let a=0;a<25;a++){s.rotate(Math.PI*2/25);for(let l=0;l<3;l++)s.fillStyle="#16171b",s.beginPath(),s.arc(l*8,124+l*23,4.7,0,Math.PI*2),s.fill()}});return{side:new ft({map:t,roughness:.72}),disc:new ft({map:n,metalness:.62,roughness:.39})}}function Rs(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new rt,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=If(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=If(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function If(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Wt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var pv=D,Kt=Math.PI,qn=(i,e,t)=>i+(e-i)*t,_i=(i,e=0,t=.55)=>new ft({color:i,metalness:e,roughness:t});function Ar(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Gn(n);return s.colorSpace=Rt,s}function fc(i){i.updateMatrixWorld(!0);let e=new Map;for(let t of[...i.children]){if(!t.isMesh)continue;let n=t.geometry.index?t.geometry.toNonIndexed():t.geometry.clone();n.applyMatrix4(t.matrix),n.attributes.uv||n.setAttribute("uv",new Wt(new Float32Array(n.attributes.position.count*2),2)),e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(n),i.remove(t),t.geometry.dispose()}for(let[t,n]of e){let s=new tt(Rs(n),t);s.castShadow=!t.transparent,s.receiveShadow=!0,i.add(s),n.forEach(r=>r.dispose())}}function Df(i){return(e,t=1)=>{let n=0;for(;n<i.length-2&&i[n+1][0]<e;)n++;let s=i[n],r=i[n+1],o=i[n-1]||s,a=i[n+2]||r,l=r[0]-s[0],c=gt((e-s[0])/l,0,1);return qn(s[t],r[t],c*c*(3-2*c))+c*(1-c)*l*((1-c)*(r[t]-o[t])/(r[0]-o[0])-c*(a[t]-s[t])/(a[0]-s[0]))}}function Cr(i,e=i.color,t=!1){let n=i.id==="bruma",s=i.id==="rayo",r=!t,o=new St,a=new St,l=new St;o.add(a),a.add(l),l.position.y=-.72;let c=new mr({color:e,metalness:.55,roughness:.24,clearcoat:1,clearcoatRoughness:.061}),h=_i("#101318",.08,.76),u=_i("#1d232c",.48,.29),d=_i("#bbc1c9",.86,.24),f=_i("#070a0d",.25,.36),g=_i("#656974",.55,.45),_=new mr({color:"#162735",metalness:.37,roughness:.1,clearcoat:1,transparent:r,opacity:r?.84:1,side:jn}),m=_i("#ddf2ff"),p=_i("#cf0613"),T=_i("#343843");m.emissive.set("#caf1ff"),p.emissive.set("#ff0011"),T.emissive.set("#e5faff");let w,M;function C(v="ZUPI"){if(!w||v===M)return;M=v;let le=w.image.getContext("2d");le.fillStyle="#11151c",le.fillRect(0,0,384,94),le.fillStyle="#bdff41",le.fillRect(0,0,13,94),le.fillStyle="white",le.font="bold 72px sans-serif",le.textAlign="center",le.fillText(v,198,74,330),w.needsUpdate=!0}let R=_i("#bbc1c9",.79,.25),S=_i("#eb3b19",.22,.33);function I(v,le,Q=l){let Y=new tt(v,le);return Q.add(Y),Y.castShadow=Y.receiveShadow=!0,Y}function y(v,le,Q,Y,se,Ae,L,V=l){let K=I(new dn(Y,se,Ae),L,V);return K.position.set(v,le,Q),K}function b(v,le,Q,Y,se,Ae,L,V=l){let K=I(new gs(1,r?16:8,r?8:4),L,V);return K.position.set(v,le,Q),K.scale.set(Y,se,Ae),K}function P(v,le,Q,Y=l){return I(new vo(new fr(v.map(se=>new pv(...se))),r?Math.max(3,v.length*2):Math.max(2,v.length-1),le,r?6:4,!1),Q,Y)}function U(v,le,Q,Y,se=!1,Ae=l){let L=new rt,V=[],K=[],ie=[];for(let E=0;E<=v;E++)for(let x=0;x<=le;x++)if(V.push(...Q(E/v,x/le)),K.push(E/v,x/le),E*x){let N=(E-1)*(le+1)+x-1,Z=N+le+1;se?ie.push(N,N+1,Z,Z,N+1,Z+1):ie.push(N,Z,N+1,Z,Z+1,N+1)}return L.setAttribute("position",new Ve(V,3)),L.setAttribute("uv",new Ve(K,2)),L.setIndex(ie),L.computeVertexNormals(),I(L,Y,Ae)}function F(v,le,Q,Y,se,Ae,L=l,V="x",K=32){let ie=I(new Hn(Y,Y,se,K),Ae,L);return ie.position.set(v,le,Q),V==="x"?ie.rotation.z=Kt/2:ie.rotation.x=Kt/2,ie}let O=Df([[-2.25,.815,.548,.58],[-2.1,.944,.65,.66],[-1.85,.984,.785,.715],[-1.38,1.005,.852,.764],[-.91,.956,.818,.801],[-.25,.939,.813,.809],[.55,.96,.85,.835],[1.35,1.042,.931,.857],[1.85,1.008,.91,.884],[2.05,.986,.893,.874],[2.15,.948,.872,.878],[2.22,.842,.821,.869]]),q=Df([[-1.12,.777,.808],[-.91,.898,.77],[-.34,1.213,.678],[.02,1.296,.65],[.55,1.29,.654],[.87,1.239,.66],[1.38,n?1.13:1.04,.723],[1.79,.889,.788]]),X=(v,le=1)=>q(v,le)+(le===1?(n?.123:s?.037:0)*Math.sin(Kt*(v+1.12)/2.91):0),ae=(v,le)=>O(v,3)+(O(v,2)-O(v,3))*Math.pow(le,3)+.014*Math.sin(Kt*le),J=(v,le)=>[le*O(v)*.904,ae(v,Math.abs(le)),v];for(let[v,le]of[[-2.25,-.89],[1.48,2.22]])U(r?21:8,16,(Q,Y)=>J(qn(v,le,Q),2*Y-1),c);let ge=v=>Math.abs(Math.abs(v)-1.38),k=v=>ge(v)<.41?.359+Math.sqrt(.41**2-ge(v)**2):.145,G=[-2.25,-2.16,-2.1,-1.98,-1.87];for(let v of[-1.38,1.38]){G.push(v-.44,v-.412);for(let le=0;le<=24;le++)G.push(v-.41*Math.cos(Kt*le/24));G.push(v+.412,v+.44),v<0&&G.push(-.83,-.65,-.42,-.18,.13,.43,.62,.75,.88)}G.push(1.9,2,2.08,2.14,2.185,2.22);for(let v of[-1,1]){let le=(L,V)=>{let K=O(L),ie=O(L,2),E=k(L),x=gt((ge(L)-.4)*4,0,1),N=[[.904,ie],[.947,ie-.008],[.982,ie-.029],[.996,ie-.058],[1,qn(ie-.058,E,.2)],[1-.023*x,qn(ie-.058,E,.57)],[1-.062*x,qn(ie-.058,E,.9)],[.994-.04*x,E],[.86,E]],[Z,re]=N[Math.round(V*8)];return[v*Z*K,re,L]};U(G.length-1,8,(L,V)=>le(G[Math.round(L*(G.length-1))],V),c,v<0);for(let L of[-1.38,1.38]){let V=Array.from({length:21},(K,ie)=>{let E=L-.41*Math.cos(ie*Kt/20);return[v*O(E)*.996,.36+.41*Math.sin(ie*Kt/20),E]});P(V,.013,n?u:c),U(r?24:12,1,(K,ie)=>[v*(.55+.43*ie),.353+.407*Math.sin(K*Kt),L-.407*Math.cos(K*Kt)],h,v>0)}U(24,2,(L,V)=>{let K=qn(-1.12,1.79,L);return J(K,v*(.63+.37*V))},c,v<0);let Q=(L,V)=>[X(L,2)*V,X(L)-.054*V*V,L],Y=L=>[v*O(L)*.891,O(L,2)+.002,L];for(let[L,V,K]of[[-1.12,-.245,_],[-.245,.782,c],[.782,1.79,_]])U(r?12:5,6,(ie,E)=>Q(qn(L,V,ie),v*E),K,v<0);let se=(L,V)=>Q(L,v).map((K,ie)=>qn(K,Y(L)[ie],V));for(let[L,V,K]of[[-1.12,-.925,c],[-.925,.55,_],[.55,.614,u],[.614,1.208,_],[1.208,1.79,c]])U(r?12:6,2,(ie,E)=>se(qn(L,V,ie),E),K,v<0);let Ae=(L,V,K)=>Array.from({length:13},(ie,E)=>se(qn(L,V,E/12),K));if(P(Ae(-1.1,1.77,0),.032,c),P(Ae(-.926,1.21,.99),.016,u),P([[v*.82,.824,-.76],[v*.987,.906,-.671],[v*1.04,.932,-.675]],.027,u),b(v*1.055,.95,-.675,.152,.066,.094,c),b(v*1.055,.946,-.623,.131,.054,.049,u),P([[v*.905,.165,-.99],[v*.932,.135,-.61],[v*.946,.129,.45],[v*.976,.161,.985]],.042,u),r){P([[v*.952,.79,-.826],[v*.95,.68,-.813],[v*.918,.283,-.78],[v*.9,.223,-.61],[v*.913,.227,.28],[v*.945,.3,.49],[v*.955,.54,.572],[v*.965,.815,.576]],.005,f),b(v*.959,.726,.36,.017,.024,.094,u);let L=(V,K)=>{let ie=.669+V*.219;return[v*(O(ie)+.014-.008*K),.642+.048*V-K*(.284+.065*V),ie+.025*K]};U(6,2,L,u,v<0);for(let V=0;V<4;V++)P([L(.09,V*.192+.21),L(.89,V*.192+.18)],.012,f);P([L(0,0),L(.65,0),L(1,0),L(.99,.52),L(.99,.99)],.014,c),P([-.95,-1.25,-1.65,-2.05,-2.18].map(V=>{let[K,ie]=J(V,v*(.615-.07*(V+1)));return[K,ie+.004,V]}),.003,u),U(22,4,(V,K)=>{let ie=-2.17+V*1.12,[E,x]=J(ie,v*(.328+V*.153+K*.094));return[E,x+Math.sin(V*Kt)*Math.sin(K*Kt)*.024+.001,ie]},c,v<0)}}function ne(v,le,Q,Y=0){let se=v<0?-2.25:2.22,Ae=1-le*le,L=v>0?.042*Math.exp(-((Q-.425)**2)/.003)-.044*Math.exp(-((Q-.648)**2)/.008):.032*Math.sin(Q*12);return[le*O(se),Q,se+v*(Ae*(.074+L)+Y)]}for(let v of[-1,1]){U(r?32:12,r?18:6,(Q,Y)=>{let se=Q*2-1;return ne(v,se,qn(.156,ae(v<0?-2.25:2.22,Math.min(1,Math.abs(se)/.904)),Y))},c,v<0),U(r?24:12,1,(Q,Y)=>{let se=Q*2-1;return ne(v,se,ae(v<0?-2.25:2.22,Math.min(1,Math.abs(se)/.904)),Y*-.11*(1-se*se))},c,v<0);let le=(Q,Y,se,Ae,L,V)=>U(r?32:12,r?6:2,(K,ie)=>ne(v,(K*2-1)*qn(Q,Y,ie),se+ie*Ae,L),V,v<0);le(.983,.999,.122,.054,.03,u),U(r?24:12,1,(Q,Y)=>ne(v,(Q*2-1)*.988,.124,.03-.21*Y),u,v>0);for(let Q of[-1,1]){let Y=v===1?2.22:-2.25;P([[Q*O(Y)*.976,.146,Y+v*.023],[Q*O(Y-v*.17)*.947,.139,Y-v*.175],[Q*O(Y-v*.36)*.975,.136,Y-v*.356]],.03,u)}if(v<0){le(.907,.796,.209,s?.128:.213,.014,f);for(let Q of[-1,1])P([[Q*.81,.187,-2.27],[Q*.701,.19,-2.303],[Q*.538,.21,-2.325],[Q*.466,.341,-2.302],[Q*.41,.423,-2.295]],.026,c),P([[Q*.759,.245,-2.28],[Q*.74,.349,-2.283],[Q*.702,.428,-2.275]],.017,u);if(r)for(let Q=0;Q<4;Q++)le(.78,.78,.235+Q*.028,.009,.017,u)}else if(le(.969,.78,.159,.248,.021,f),le(.607,.477,.168,.192,.032,u),le(.462,.398,.161,.173,.04,f),le(.345,.289,.422,.147,.019,u),le(.98,.974,.744,.027,.014,u),le(.948,.984,.568,.19,.015,f),le(.95,.95,.684,.017,.024,p),r){for(let Q of[-3,-2,-1,1,2,3])y(Q*.106,.199,2.27,.018,.155,.2,u).rotation.x=.26;w=Ar(384,94,()=>{}),C(),I(new Tt(.51,.126),new ot({map:w})).position.set(0,.499,2.332)}for(let Q of[-1,1]){let Y=(se,Ae,L)=>P(se.map(([V,K,ie])=>ne(v,Q*V,K,ie)),Ae,L);if(v===1){if(Y([[.28,.71,.023],[.78,.702,.027],[.969,.729,.026],[1.112,.752,-.049],[1.158,.792,-.238]],.018,p),Y([[.425,.459,.045],[.738,.459,.046],[.948,.52,.028],[1.096,.588,-.043]],.013,u),Y([[.75,.308,.038],[.92,.351,.031],[1.005,.381,.001]],.011,p),Y([[.56,.625,.034],[.838,.635,.031],[.95,.678,.031]],.01,p),r)for(let se=0;se<6;se++){let Ae=.449+.057*se;Y([[Ae,.658,.028],[Ae+.026,.68,.028]],.008,p)}if(Y([[.57,.607,.018],[.69,.607,.018]],.012,T),!s&&r)for(let se of[.544,.68])F(Q*se,.259,2.255,.062,.129,d,l,"z"),F(Q*se,.259,2.298,.052,.045,f,l,"z")}else{let se=[[.46,.501,.008],[.84,.517,.009],[1.035,.575,-.07],[1.106,.655,-.219]];Y(se,.069,u),Y(se.map(([Ae,L,V])=>[Ae,L+.021,V+.058]),.017,m),Y([[.665,.485,.08],[.927,.487,.065],[1.033,.538,-.015]],.012,m)}}}if(P([[-.925,.866,2.14],[-.72,.865,2.248],[0,.88,2.29],[.72,.865,2.248],[.925,.866,2.14]],.021,u),r){for(let v of[-1,1]){let le=[[v*.09,.645,2.269],[0,.601,2.27],[0,.641,2.275],[v*.082,.663,2.272]];P(le,.008,d),P([[v*.57,.892,1.58],[v*.737,.877,1.86],[v*.771,.857,2.12]],.004,u)}for(let v=0;v<3;v++)P([[-.674,.979-v*.022,1.468+v*.069],[0,1.026-v*.024,1.468+v*.069],[.674,.979-v*.022,1.468+v*.069]],.009,u)}if(y(0,.211,0,1.55,.186,4.36,h),n){for(let v of[-.57,.57])y(v,1,1.919,.042,.28,.099,u).rotation.x=.28;y(0,1.15,1.946,1.93,.047,.245,u).rotation.x=-.14}let fe=null,me=new St;if(l.add(me),me.position.set(-.39,.68,-.414),me.rotation.x=-.23,r){for(let Y of[-1,1]){b(Y*.399,.718,.416,.242,.442,.119,h).rotation.x=.173,b(Y*.39,.433,.168,.251,.116,.331,u);for(let se of[-1,1])b(Y*.4+se*.167,.734,.343,.066,.274,.094,u);y(Y*.836,.568,.03,.118,.41,1.85,h)}U(24,8,(Y,se)=>{let Ae=2*Y-1;return[.844*Ae,.835+.023*Math.cos(Ae*2.7)+.015*Math.sin(se*Kt),-1.024+.485*se+.077*Ae*Ae]},h,!0);for(let Y of[-1,1])P([[Y*.824,.812,-.924],[Y*.749,.978,-.648],[Y*.653,1.179,-.236],[Y*.627,1.245,.085]],.038,h),P([[Y*.813,.835,-.943],[Y*.811,.851,-.596],[Y*.811,.851,.075],[Y*.827,.893,.72]],.043,u),P([[Y*.82,.811,-.882],[Y*.788,.773,-.39],[Y*.786,.782,.195]],.012,d),y(Y*.783,.662,-.042,.131,.32,1.78,h),y(Y*.682,.701,-.523,.295,.246,.21,u);y(0,.692,-.697,1.618,.298,.344,h),y(-.681,.723,-.505,.294,.206,.219,u),P([[-.782,.82,-.466],[-.335,.83,-.519],[0,.823,-.517],[.373,.827,-.515],[.797,.814,-.455]],.006,c);for(let Y=0;Y<5;Y++)y(.365,.798-.014*Y,-.512,.73,.006,.02,u);y(.341,.718,-.501,.783,.009,.021,d);for(let Y of[-1,1])y(-.39+Y*.202,.76,-.501,.036,.155,.06,u).rotation.z=-Y*.18,y(-.39+Y*.127,.735,-.451,.041,.123,.018,d).rotation.z=-Y*.18;P([[-.625,.811,-.498],[-.543,.869,-.478],[-.39,.906,-.476],[-.228,.869,-.478],[-.163,.818,-.498]],.035,h),y(-.39,.761,-.516,.41,.175,.057,f);let v=Ar(640,216,()=>{}),le=I(new Tt(.389,.142),new ot({map:v,toneMapped:!1}));le.position.set(-.39,.773,-.467),le.rotation.x=-.125;let Q="";fe=Y=>{let se=Math.round(Y.speed*3.6),Ae=Y.reverse?"R":Y.gear,L=Math.floor(30*Y.rpm/i.redline),V=[se,Ae,L].join("/");if(V===Q)return;Q=V;let K=v.image.getContext("2d");K.fillStyle="#061017",K.fillRect(0,0,640,216);for(let ie=0;ie<30;ie++)K.fillStyle=ie>=L?"#27333c":ie>24?"#ff4924":"#afff37",K.fillRect(24+20*ie,14,15,10+ie*.55);K.textAlign="center",K.fillStyle="#f4faff",K.font="italic bold 109px sans-serif",K.fillText(se,292,130),K.fillStyle="#b8ff42",K.font="bold 83px sans-serif",K.fillText(Ae,424,134),K.fillStyle="#b1c9d2",K.font="bold 24px sans-serif",K.fillText("KM/H",292,161),K.font="bold 20px sans-serif",K.fillText("ZUPI",108,116),K.fillText(i.name,531,184),v.needsUpdate=!0},y(0,.48,-.133,.182,.145,.975,h),I(new pr(.164,.019,8,40),u,me),y(0,0,0,.298,.035,.02,d,me),y(0,.165,0,.027,.039,.043,c,me);for(let Y of[-1,1])y(Y*.093,.001,.012,.06,.044,.019,f,me);y(0,-.077,0,.038,.15,.02,d,me),F(0,0,.017,.066,.04,h,me,"z")}let de=r?Rf({spec:i,canvasMap:Ar,strip:U,block:y,line:P,shell:l,hood:J,ridge:X,belt:O,fascia:ne,paint:c,chrome:d,trim:u,black:f,batch:fc}):null;de&&(de.wing.visible=!n);let j=r?Af({mesh:I,line:P,block:y,canvasMap:Ar,steering:me,shell:l,carbon:de.carbon,chrome:d,trim:u,black:f,paint:c}):null;r&&fc(me);let oe=r?Pf(Ar):null,_e=r?Ef():h,Ue=[];for(let v of[-1,1])for(let le of[-1,1]){let Q=new St,Y=new St;o.add(Q),Q.add(Y),Q.position.set(v*.849,-.36,le*1.38);let se=[[.244,-.12],[.323,-.122],[.352,-.102],[.358,-.083],[.358,.083],[.352,.102],[.323,.122],[.259,.125],[.244,.113],[.244,-.12]],Ae=I(new xo(se.map(([L,V])=>new pe(L,V)),r?44:16),_e,Y);if(Ae.rotation.z=-Kt/2,F(0,0,0,.255,.19,f,Y,"x",r?32:12),r){for(let[K,ie,E,x]of[[.244,.014,.124,R],[.21,.006,.085,u],[.308,.004,.123,u],[.276,.004,.125,f]]){let N=I(new pr(K,ie,5,40),x,Y);N.position.x=v*E,N.rotation.y=Kt/2}F(v*.099,0,0,.198,.013,g,Y);let L=I(new ms(.258,.338,48),oe.side,Y);L.rotation.y=v*Kt/2,L.position.x=v*.128;let V=I(new Ii(.196,40),oe.disc,Y);V.rotation.y=v*Kt/2,V.position.x=v*.106,F(v*.122,0,0,.063,.043,u,Y);for(let K=0;K<5;K++){let ie=Kt*2*K/5;F(v*.15,.039*Math.sin(ie),.039*Math.cos(ie),.007,.01,d,Y,"x",6);for(let E of[-1,1]){let x=y(v*.123,.142*Math.sin(ie+E*.143),.142*Math.cos(ie+E*.143),.031,.025,.201,R,Y);x.rotation.x=-ie-E*.257}}y(v*.105,.042,.163,.038,.158,.068,S,Q).rotation.x=.26}else F(v*.115,0,0,.19,.021,d,Y,"x",10);fc(Y),Ue.push({pivot:Q,spin:Y,front:le})}let Pe=[];if(r)for(let v of[-1,1]){let le=new So("#d5eaff",0,72,.4,.6,1.3);le.position.set(v*.68,-.125,-2.36),le.target.position.set(v*1.55,-1.7,-32),a.add(le,le.target),Pe.push(le)}let Je=Ar(128,256,(v,le,Q)=>{let Y=v.createImageData(le,Q);for(let se=0;se<le*Q;se++){let Ae=(se%le-le/2)*3.2/le,L=(Math.floor(se/le)-Q/2)*5.82/Q,V=Math.hypot(Math.max(0,Math.abs(Ae)-.59),Math.max(0,Math.abs(L)-1.81)),K=Math.hypot(Math.abs(Ae)-.844,Math.abs(L)-1.38);Y.data[se*4+3]=255*Math.max(.94*Math.exp(-2.51*V*V),.97*Math.exp(-26*K*K))}v.putImageData(Y,0,0)}),nt=I(new Tt(3.2,5.82),new ot({map:Je,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),o);if(nt.geometry.rotateX(-Kt/2),nt.receiveShadow=nt.castShadow=!1,nt.position.y=-.693,fc(l),t){let v=[];l.traverse(Q=>{if(!Q.isMesh)return;let Y=Q.geometry.clone(),se=[],Ae=Q.material.color;for(let L=0;L<Y.attributes.position.count;L++)se.push(Ae.r,Ae.g,Ae.b);Y.setAttribute("color",new Ve(se,3)),v.push(Y)});let le=Rs(v);for(let Q of[...l.children])Q.geometry?.dispose(),l.remove(Q);v.forEach(Q=>Q.dispose()),I(le,new Xt({vertexColors:!0,side:ht}))}return{root:o,body:a,paint:c,glass:_,rear:p,head:m,back:T,beams:Pe,steering:me,wheels:Ue,kit:de,caliper:S,cabin:j,rims:R,setPlate:C,update(v,le,Q){j?.update(v,le),fe&&(v.interior||!fe.initialized)&&(fe(v),fe.initialized=!0),o.position.set(v.x,v.y,v.z),o.rotation.y=v.yaw,a.rotation.x=v.pitch,a.rotation.z=v.roll,me.rotation.z=v.steer*2.7;let Y=v.wheelOffsets||[-.36,-.36,-.36,-.36];nt.position.y=Y.reduce((se,Ae)=>se+Ae)/4-.311,nt.rotation.x=v.slopeF||0,nt.rotation.z=v.slopeR||0,nt.visible=!v.air,Ue.forEach((se,Ae)=>{se.pivot.position.y=Y[Ae],se.pivot.rotation.y=se.front===-1?v.steer:0,se.spin.rotation.x-=(v.reverse?-1:1)*v.speed*le/.358}),m.emissiveIntensity=Q?3:.66,Pe.forEach(se=>se.intensity=Q?94:0),p.emissiveIntensity=v.braking?3:.66,T.emissiveIntensity=v.reverse?2:0},dispose(){o.traverse(v=>{v.geometry?.dispose(),v.material&&(v.material.map?.isRenderTargetTexture||v.material.map?.dispose(),v.material.dispose())})}}}var pc=i=>"Piloto "+String(i).padStart(2,"0");function Lf(i,e,{el:t,button:n,closeMenu:s,blocked:r}){let o=h=>t("h2",h,e),a=h=>t("p",h,e),l=()=>t("div",null,e,"roomLine"),c=(h,u,d,f=!1)=>n(h,u,d,f);if(t("small","HORIZON    /    ONLINE     \u2022     2\u20138 PILOTOS",e,"roomEyebrow"),i.phase==="idle"){if(o("Conduce con amigos"),r){a("Termina la contrarreloj individual antes de entrar en una sala.");return}if(!window.horizonPeer){a("Las salas se abren desde el cat\xE1logo de ZUPI. Este archivo conserva el modo individual."),location.protocol!=="file:"&&c("Abrir en ZUPI",e,()=>location.assign("/play.html?play=zupi-horizon&start=1"),!0);return}a("Conducci\xF3n libre y cuatro carreras sin contacto. El anfitri\xF3n acepta a cada piloto y elige cu\xE1ndo salir. Los resultados se quedan en la sala.");let h=l();c("Crear sala privada",h,()=>i.connect(),!0).id="hostRoom";let u=l(),d=t("input",null,u,"roomInput");d.type="text",d.placeholder="C\xD3DIGO",d.autocomplete="off",d.spellcheck=!1,d.maxLength=6,d.value=i.lastPin,d.setAttribute("aria-label","C\xF3digo de sala"),d.oninput=()=>{d.value=d.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6)};let f=()=>i.connect(d.value.trim().toUpperCase());d.onkeydown=g=>{g.key==="Enter"&&(g.preventDefault(),f())},c("Unirme",u,f).id="joinRoom",i.message&&(t("p",i.message,e,"roomNotice").role="status"),a("Solo con personas de confianza. WebRTC y PeerJS usan datos de conexi\xF3n como la IP. Sin chat, c\xE1mara ni micr\xF3fono. Tu partida individual se conserva aparte.")}else if(!i.active)o(i.message),i.phase==="asking"&&a("Dile al anfitri\xF3n tu identificador de solicitud \xB7 "+i.tag),c("Cancelar",e,()=>i.leave());else{o(i.host?"Tu sala privada":"Sala privada");let h=l();t("b",i.pin,h,"roomPin").id="roomCode";let u=c("Copiar c\xF3digo",h,async()=>{try{await navigator.clipboard.writeText(i.pin),u.textContent="Copiado"}catch{u.textContent="C\xF3digo \xB7 "+i.pin}});for(let[_,m]of i.pending){let p=l();t("strong","Solicitud \xB7 "+m.tag,p),c("Aceptar",p,()=>i.decide(_,!0),!0).classList.add("allowDriver"),c("Rechazar",p,()=>i.decide(_,!1))}let d=i.event?.name||"Conducci\xF3n libre";a(d+"  \xB7  "+i.total+"/8  \xB7  "+pc(i.id)+(i.host?"  \xB7  Anfitri\xF3n":""));let f=t("div",null,e,"roomRoster");for(let[_,m]of $o(i.board).entries()){let p=t("div",null,f,"roomDriver");t("i",null,p).style.backgroundColor=m.a[1],t("b",(i.event?_+1+"\xBA  ":"")+pc(m.id)+(m.id===i.id?" \xB7 T\xFA":""),p),t("span",m.finish!=null?m.finish.toFixed(2)+" s":gn.find(T=>T.id===m.a[0]).name,p),i.host&&m.id!==1&&c("Expulsar",p,()=>i.kick(m.id))}let g=l();if(c("Conducir",g,s,!0).id="driveRoom",c(i.host?"Cerrar sala":"Salir de la sala",g,()=>i.leave()).id="leaveRoom",i.host)if(i.event)c("Terminar carrera y volver al paseo",e,()=>i.launch(null));else if(i.total>1&&!i.pending.size){let _=l(),m=t("select",null,_);m.setAttribute("aria-label","Recorrido online");for(let p of Ui)t("option",p.name,m).value=p.id;c("Iniciar carrera",_,()=>i.launch(Ui.find(p=>p.id===m.value)),!0).id="raceRoom"}else a("Comparte el c\xF3digo y acepta a tus amigos para iniciar una carrera.");else a("El anfitri\xF3n controla el clima y la salida. El reloj sigue en marcha al abrir el men\xFA.")}}function Uf(i){let e=new Map;function t(o){let a=e.get(o);a&&(i.remove(a.car.root),a.label.material.map.dispose(),a.car.dispose(),e.delete(o))}function n(o,a){for(let l of e.keys())o.some(c=>c.id===l)||t(l);for(let{id:l,a:c}of o){if(l===a)continue;let h=e.get(l);if(!h){let u=Cr(gn.find(g=>g.id===c[0]),c[1],!0),d=pn(256,56,(g,_,m)=>{g.fillStyle="#061322df",g.fillRect(0,0,_,m),g.fillStyle="#63e4ff",g.fillRect(0,0,9,m),g.fillStyle="white",g.font="800 32px sans-serif",g.textAlign="center",g.fillText(pc(l).toUpperCase(),132,40)}),f=new uo(new hr({map:d,transparent:!0,depthWrite:!1,toneMapped:!1}));f.position.y=1.38,u.root.add(f),i.add(u.root),u.root.name="online-"+l,e.set(l,h={car:u,label:f,actual:c.slice(),target:c})}h.target=c}}function s(o,a){for(let{car:l,label:c,actual:h,target:u}of e.values()){let f=Math.hypot(u[2]-h[2],u[4]-h[4])>14?1:1-Math.exp(-16*o);for(let m=2;m<=9;m++){let p=u[m]-h[m];h[m]+=f*(m===5?Math.atan2(Math.sin(p),Math.cos(p)):p)}let g=Math.hypot(h[2]-a.x,h[4]-a.z);if(l.root.visible=g<370&&g>1.8,!l.root.visible)continue;let _=Math.max(1.38,Math.min(7,g*.115));c.scale.set(_,_*.219,1),c.visible=g<145,l.update({x:h[2],y:h[3],z:h[4],yaw:h[5],pitch:h[6],roll:h[7],steer:h[8],speed:h[9],braking:!!u[10]},o,!!u[11])}}function r(o,a,l){for(let[c,{target:h}]of e)o.fillStyle="#56eaff",o.strokeStyle="#082630",o.lineWidth=2/l,o.beginPath(),o.arc(h[2],h[4],5/l,0,2*Math.PI),o.fill(),o.stroke(),a&&(o.font="bold "+15/l+"px Arial",o.fillText(pc(c),h[2]+8/l,h[4]-6/l))}return{sync:n,update:s,map:r,clear(){for(let o of[...e.keys()])t(o)}}}function Nf(){let i=100,e=100,t=0,n=0,s=0,r=0;function o(a,l,c){let h=Math.min(100,Math.max(55,Math.round((Number(l.renderScale)||1)*100))),u=Number(l.adaptiveFps),d=l.cinematic&&l.quality!=="low"&&[30,60,120,144].includes(u)?u:0;if((e!==h||t!==d)&&(e=i=h,t=d,n=s=r=0),!c||!t||a<=0||a>.25||!Number.isFinite(a))return n=s=r=0,(c?i:e)/100;if(n+=a,s++,n>=1){let f=s/n;f<t*.91?(i=Math.max(55,i-(f<t*.7?10:5)),r=0):f>=t*.985?++r>=4&&(i=Math.min(e,i+5),r=0):r=0,n=s=0}return i/100}return{sample:o}}var Dn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},mv=new vs(-1,1,1,-1,0,1),Qh=class extends rt{constructor(){super(),this.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ve([0,2,0,0,2,0],2))}},gv=new Qh,xi=class{constructor(e){this._mesh=new tt(gv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,mv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var _v=`
varying vec2 vUv;
uniform sampler2D hdr,depthMap;
uniform vec2 pixel,clipRange;
uniform float acuity,occlusion,flare,aspect,bloom;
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
 // Slight split toning, preserving neutral midtones and headlamp highlights.
 vec2 xy=vUv-.5;
 float light=lum(c);
 c*=mix(vec3(.91,.988,1.086),vec3(1.055,1.017,.988),smoothstep(.012,.43,light));
 c*=1.-.65*pow(dot(xy,xy),1.75);
 c+=vec3(.0012,.0019,.0034);
 gl_FragColor=vec4(max(c,vec3(0.)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function Ff(i){let e=i.extensions.has("EXT_color_buffer_float"),t=new pe,n=new D,s=new D,r={hdr:{value:null},depthMap:{value:null},pixel:{value:new pe},clipRange:{value:new pe},aspect:{value:1},acuity:{value:.55},flare:{value:0},occlusion:{value:1},bloom:{value:0},solar:{value:new pe},tint:{value:new De}},o=null,a=new Mt({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:_v}),l=new xi(a);function c(){o&&(o.dispose(),o=null,r.hdr.value=r.depthMap.value=null)}function h(u,d,f,g,_){let m=u.scene;i.getDrawingBufferSize(t);let p=Math.min(1,Math.max(.55,Number(_)||1)),T=Math.max(1,Math.round(t.x*p)),w=Math.max(1,Math.round(t.y*p));o||(o=new Bt(T,w,{type:e?yn:In,depthTexture:new ps(T,w,mi)}),r.hdr.value=o.texture,r.depthMap.value=o.depthTexture),(o.width!==T||o.height!==w)&&o.setSize(T,w),r.pixel.value.set(1/T,1/w),r.aspect.value=d.aspect,r.clipRange.value.set(d.near,d.far),r.acuity.value=f.detailStrength??.58,r.occlusion.value=f.contactShadows?1:0,r.bloom.value=f.bloom?1:0;let M=u.sun;n.subVectors(M.position,M.target.position).normalize(),r.tint.value.copy(M.color),d.updateMatrixWorld(),s.copy(d.position).addScaledVector(n,300).project(d),r.solar.value.set(s.x*.5+.5,s.y*.5+.5),r.flare.value=f.sunRays&&s.z<1&&Math.abs(s.x)<1.07&&Math.abs(s.y)<1.07?bn.smoothstep(n.y,0,.14)*(1-g.wet*.9):0;try{i.setRenderTarget(o),i.render(m,d)}finally{i.setRenderTarget(null)}l.render(i)}return{render:h,release:c,dispose(){c(),a.dispose(),l.dispose()}}}function xv(){let i=Vt(981),e=pn(256,256,(t,n,s)=>{let r=t.createImageData(n,s),o=Float32Array.from({length:n*s},()=>i()**1.8),a=(l,c)=>o[(l&255)+256*(c&255)];for(let l=0;l<n*s;l++){let c=l%n,h=l>>8;r.data.set([128+121*(a(c-1,h)-a(c+1,h)),128+121*(a(c,h-1)-a(c,h+1)),55+197*o[l],255],4*l)}t.putImageData(r,0,0)});return e.colorSpace=Mn,e}function Of(i,e){let t=xv(),n={darkness:{value:0},lampMap:{value:null},wetLevel:{value:0},elapsed:{value:0},grit:{value:t},raceGrid:{value:Mf()},pools:{value:e},mirrorFrame:{value:null},mirrorVP:{value:new ct},mirrorOn:{value:0},plane:{value:new Ct(0,1,0,0)}};return i.onBeforeCompile=s=>{Object.assign(s.uniforms,n),s.vertexShader=`varying vec3 pavement;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pavement=(modelMatrix*vec4(position,1.)).xyz;`),s.fragmentShader=`
   varying vec3 pavement;
   uniform sampler2D grit,pools,mirrorFrame,lampMap,raceGrid;uniform float darkness;
   uniform mat4 mirrorVP;
   uniform vec4 plane;
   uniform float wetLevel,elapsed,mirrorOn;
   `+s.fragmentShader.replace("#include <map_fragment>",`
    #include <map_fragment>
    vec2 p=pavement.xz;
    float dist=length(vViewPosition);
    float detailFade=1.-smoothstep(8.,45.,dist);
    vec3 chips=texture2D(grit,p*.57).rgb;
    float weather=texture2D(pools,p*vec2(.107,.088)).r;
    float mask=texture2D(pools,p*vec2(.027,.043)).r*.75+weather*.25;
    float puddle=smoothstep(.43,.58,mask+.025*(chips.b-.5))*wetLevel;
    float grain=(chips.b-.48)*detailFade;
    float albedo=1.+grain*.61+(weather-.5)*.48;
    vec2 gridUV=vec2(.5+(p.y-420.-.029*(p.x+100.))/16.,(-p.x-50.)/64.);
    vec3 inlay=texture2D(raceGrid,clamp(gridUV,.0,1.)).rgb;
    inlay*=smoothstep(.0,.018,min(gridUV.y,1.-gridUV.y));
    float ink=smoothstep(.21,.57,.53+grain+.69*(weather-.5));
    float stripe=clamp(inlay.r+inlay.g,0.,1.)*(.38+.53*ink);
    vec3 pigment=mix(vec3(.64,.62,.56),vec3(.48,.72,.063),inlay.g);
    diffuseColor.rgb=mix(diffuseColor.rgb,pigment,stripe)*(1.-.53*inlay.b);
    float wheel=abs(abs(vMapUv.x-.5)-.25)-.071;
    float roll=exp(-2650.*wheel*wheel)*(.65+.35*weather);
    diffuseColor.rgb*=albedo*(1.-puddle*.33);
   `).replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(roughnessFactor+.23*grain+(weather-.5)*.31-puddle*.31-.094*roll-.071*inlay.b+.073*stripe,.085,.93);
   `).replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    vec2 bump=(chips.xy-.5)*(.254-.219*puddle)*detailFade;
    normal=normalize(normal+mat3(viewMatrix)*vec3(bump.x,0.,bump.y));
   `).replace("#include <opaque_fragment>",`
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
   `)},{u:n,dispose(){t.dispose(),n.raceGrid.value.dispose()}}}function Bf(){let i=new Lt,e=new D,t=new D,n=new D,s=new _n,r=new ct,o,a=-10;function l(c,h,u,d,f,g,_){let m=h.surface.u;if(m.mirrorOn.value=0,g==="low"||f<.06)return;let p=g==="medium"?480:g==="high"?704:960,T=Math.min(1536,Math.max(1,Math.round(p/u.aspect)));if(o||(o=new Bt(p,T)),(o.width!==p||o.height!==T)&&(o.setSize(p,T),a=-10),_-a>=(g==="medium"?.045:.023)||_<a){a=_;let{x:w,z:M}=d,C=hn(w,M);n.set(hn(w-1,M)-hn(w+1,M),2,hn(w,M-1)-hn(w,M+1)).normalize(),s.setFromNormalAndCoplanarPoint(n,t.set(w,C,M)),m.plane.value.set(n.x,n.y,n.z,s.constant),u.updateMatrixWorld(),i.position.copy(u.position).addScaledVector(n,-2*s.distanceToPoint(u.position)),u.getWorldDirection(e).reflect(n),i.up.set(0,1,0).applyQuaternion(u.quaternion).reflect(n),i.lookAt(t.copy(i.position).add(e)),i.projectionMatrix.copy(u.projectionMatrix),i.projectionMatrix.elements[0]*=.89,i.projectionMatrix.elements[5]*=.89,i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.updateMatrixWorld(),r.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),m.mirrorVP.value.copy(r);let R=c.getRenderTarget(),S=c.shadowMap.autoUpdate,I=h.ground.map(y=>y.visible);try{h.ground.forEach(y=>y.visible=!1),c.shadowMap.autoUpdate=!1,c.setRenderTarget(o),c.render(h.scene,i)}finally{h.ground.forEach((y,b)=>y.visible=I[b]),c.setRenderTarget(R),c.shadowMap.autoUpdate=S}}m.mirrorFrame.value=o.texture,m.mirrorOn.value=bn.smoothstep(f,.055,.92)}return{update:l,dispose(){o?.dispose()}}}function vv(i,e,t){i.customProgramCacheKey=()=>t?"horizon-window-v5":"horizon-varnish-v5",i.onBeforeCompile=n=>{Object.assign(n.uniforms,{localSky:e.sky,localWeight:e.weight,coatGrain:e.detail,coatRain:e.rain}),n.vertexShader=`varying vec3 panelPosition;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panelPosition=position;`),n.fragmentShader=`varying vec3 panelPosition;uniform sampler2D coatGrain;uniform samplerCube localSky;uniform float localWeight,coatRain;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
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
     float clear=${t?"1.":"1.-smoothstep(.22,.68,roughnessFactor)"};
     vec3 nearColour=textureCube(localSky,worldRay).rgb;
     float strength=localWeight*clear*${t?"(.33+.38*fres)":"(.115+.53*fres)"};
     float fleck=(finish.b-.5)*fade*clear;
     outgoingLight*=1.+fleck*.38;
     outgoingLight=outgoingLight*(1.-strength*.7)+nearColour*strength*1.3;
     outgoingLight+=nearColour*(.27*bead+max(.0,facet.y)*1.8);
     outgoingLight*=1.-.39*max(.0,-facet.y);
    }
    #include <opaque_fragment>
  `)}}function zf(){let i={value:null},e={value:null},t={value:0},n={value:0},s,r,o,a=!1,l=0,c=0,h=1/0,u=1/0,d=-1;function f(g,_,m,p,T,w,M,C){if(n.value=0,T.quality==="low"||!T.reflections||p.interior)return;e.value??(e.value=wf()),t.value=M.wet;let R=T.quality==="medium"?96:T.quality==="high"?144:224;if((!s||s.width!==R)&&(s?.dispose(),s=new ar(R,{generateMipmaps:!1,minFilter:jt}),r=new or(.32,750,s),r.coordinateSystem=g.coordinateSystem,r.updateCoordinateSystem(),i.value=s.texture,h=1/0,a=!1,l=0),o!==m){o=m;for(let y of[m.paint,m.glass])vv(y,{sky:i,weight:n,detail:e,rain:t},y===m.glass),y.needsUpdate=!0}let S=Math.hypot(p.x-h,p.z-u),I=M.hour+M.wet*5;if(l!==0||S>22||w>=c&&(S>1.3||Math.abs(d-I)>.08||w-c>1.35)){let y=C&&(!a||S>22);S>22&&!y&&(l=0,a=!1),(l===0||y)&&(h=p.x,u=p.z,d=I,r.position.set(p.x,p.y+.37,p.z),r.updateMatrixWorld(!0));let b=g.getRenderTarget(),P=g.shadowMap.autoUpdate,U=_.surface.u.mirrorOn.value;try{m.root.visible=!1,g.shadowMap.autoUpdate=!1,_.surface.u.mirrorOn.value=0,y?(r.update(g,_.scene),l=0):(g.setRenderTarget(s,l),g.render(_.scene,r.children[l]),l=(l+1)%6),l===0&&(a=!0),c=w+(R===96?.13:.028)}finally{g.setRenderTarget(b),m.root.visible=!0,g.shadowMap.autoUpdate=P,_.surface.u.mirrorOn.value=U}}n.value=a?1:0}return{weight:n,update:f,dispose(){e.value?.dispose(),s?.dispose()}}}function kf(){let i=new fs,e=new Lt(36,1,.08,52),t=Vt(878),n=Math.PI*2,s=pn(1024,512,(u,d,f)=>{u.fillStyle="#192733",u.fillRect(0,0,d,f),u.fillStyle="#4b535f",u.fillRect(0,f/2,d,f/2);for(let g=0;g<8;g++)u.fillStyle=g%2?"#ffffff":"#c3dfff",u.fillRect(g*128+7,107,111,25),u.fillRect(g*128+6,176,7,82),u.fillStyle=g%2?"#829ba3":"#eaf9fa",u.fillRect(g*128+16,204,82,5);u.fillStyle="#0c1522",u.fillRect(0,242,d,22)});s.mapping=Zi,i.environment=s,i.environmentIntensity=2.1;let r=pn(2048,512,(u,d,f)=>{let g=u.createLinearGradient(0,0,0,f);for(let[_,m]of[[0,"#060c14"],[.46,"#172431"],[.87,"#293948"],[1,"#0e1920"]])g.addColorStop(_,m);u.fillStyle=g,u.fillRect(0,0,d,f);for(let _=0;_<d;_+=16)u.fillStyle="#050d1650",u.fillRect(_,0,6,f),u.fillStyle="#ffffff0a",u.fillRect(_+6,0,2,f);for(let _ of[6,246,1778,2018])u.shadowBlur=41,u.shadowColor="#9fd4ff",u.fillStyle="#e6f4ff",u.fillRect(_,44,10,415),u.shadowBlur=0;u.fillStyle="#0a1119",u.fillRect(400,199,1248,189),u.font="italic 1000 116px sans-serif",u.textAlign="center",u.fillStyle="#bbff42",u.fillText("ZUPI",669,323),u.fillStyle="#f0f7ff",u.fillText("HORIZON",1176,323),u.fillStyle="#bdff4a",u.fillRect(0,477,d,5)});r.repeat.set(4,1);let o=pn(512,512,(u,d,f)=>{u.fillStyle="#4e5965",u.fillRect(0,0,d,f);for(let g=0;g<4e4;g++)u.fillStyle=g%2?"#ffffff16":"#0000081d",u.fillRect(t()*512,t()*512,t()*2,1);u.fillStyle="#263340",u.fillRect(0,0,512,2),u.fillRect(0,0,2,512)});o.repeat.set(10,10);function a(u,d,f){let g=new tt(u,d);return g.position.y=f,i.add(g),g}let l=new Hn(11,11,6.6,112,1,!0);l.scale(-1,1,1),a(l,new ot({map:r,side:ht}),3.18),a(new Ii(12,104),new ft({map:o,roughness:.36,metalness:.27}),-.054).rotation.x=-Math.PI/2,a(new Hn(3.41,3.44,.089,112),new ft({color:"#3b4651",roughness:.31,metalness:.42}),-.045);for(let[u,d,f,g]of[[3.31,.014,"#c1ff45",.003],[3.22,.004,"#d9e8ef",.003],[4.4,.025,"#e1efff",-.05],[3.1,.19,"#e9f4ff",4.6],[5.3,.056,"#e9f4ff",4.55]])a(new ms(u,u+d,128),new ot({color:f,side:ht}),g).rotation.x=-Math.PI/2;i.background=new De("#0a1520"),i.add(new xs("#f0f6ff","#909092",1.25));for(let[u,d,f,g,_]of[[-5,6,-3,"#fff2e4",2.4],[2,3,5,"#c7e9ff",2.7],[3,2,-4,"#deefff",1.15]]){let m=new ys(g,_);m.position.set(u,d,f),i.add(m)}function c(u,d,f,g){let _=innerWidth,m=innerHeight,p=_/m,T=document.querySelector("#menu").getBoundingClientRect(),w=T.width<_*.7,M=w?_-T.width:_,C=w?m:m-T.height,R=Math.max(6,8.89*m/M,3.36*m/Math.max(1,C)),S=Math.min(R,8);e.fov=360/Math.PI*Math.atan(Math.tan(Math.PI/10)*R/S),e.aspect=p,e.setViewOffset(_,m,w?-T.width/2:0,w?0:T.height/2,_,m),e.position.set(Math.sin(g)*S,.71+S*.17,Math.cos(g)*S),e.lookAt(0,.7,0);let I=d.root.parent;try{i.add(d.root),d.update({...f,x:0,y:.72,z:0,pitch:0,yaw:0,roll:0,steer:0,wheelOffsets:null,slopeF:0,slopeR:0,air:!1,reverse:!1,braking:!1},0,!1),u.render(i,e)}finally{I.add(d.root)}}function h(){i.traverse(u=>{u.geometry?.dispose(),u.material?.map?.dispose(),u.material?.dispose()}),s.dispose()}return{render:c,dispose:h}}var Vf={type:"change"},tu={type:"start"},Hf={type:"end"},mc=new Gi,Gf=new _n,yv=Math.cos(70*bn.DEG2RAD),Zt=new D,Sn=2*Math.PI,_t={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},eu=1e-6,gc=class extends wo{constructor(e,t=null){super(e,t),this.state=_t.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qi.ROTATE,MIDDLE:qi.DOLLY,RIGHT:qi.PAN},this.touches={ONE:Yi.ROTATE,TWO:Yi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new vn,this._lastTargetPosition=new D,this._quat=new vn().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new xr,this._sphericalDelta=new xr,this._scale=1,this._panOffset=new D,this._rotateStart=new pe,this._rotateEnd=new pe,this._rotateDelta=new pe,this._panStart=new pe,this._panEnd=new pe,this._panDelta=new pe,this._dollyStart=new pe,this._dollyEnd=new pe,this._dollyDelta=new pe,this._dollyDirection=new D,this._mouse=new pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=bv.bind(this),this._onPointerDown=Mv.bind(this),this._onPointerUp=Sv.bind(this),this._onContextMenu=Pv.bind(this),this._onMouseWheel=Ev.bind(this),this._onKeyDown=Av.bind(this),this._onTouchStart=Cv.bind(this),this._onTouchMove=Rv.bind(this),this._onMouseDown=Tv.bind(this),this._onMouseMove=wv.bind(this),this._interceptControlDown=Iv.bind(this),this._interceptControlUp=Dv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Vf),this.update(),this.state=_t.NONE}update(e=null){let t=this.object.position;Zt.copy(t).sub(this.target),Zt.applyQuaternion(this._quat),this._spherical.setFromVector3(Zt),this.autoRotate&&this.state===_t.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Sn:n>Math.PI&&(n-=Sn),s<-Math.PI?s+=Sn:s>Math.PI&&(s-=Sn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Zt.setFromSpherical(this._spherical),Zt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Zt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(mc.origin.copy(this.object.position),mc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(mc.direction))<yv?this.object.lookAt(this.target):(Gf.setFromNormalAndCoplanarPoint(this.object.up,this.target),mc.intersectPlane(Gf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>eu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>eu||this._lastTargetPosition.distanceToSquared(this.target)>eu?(this.dispatchEvent(Vf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Sn/60*this.autoRotateSpeed*e:Sn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Zt.setFromMatrixColumn(t,0),Zt.multiplyScalar(-e),this._panOffset.add(Zt)}_panUp(e,t){this.screenSpacePanning===!0?Zt.setFromMatrixColumn(t,1):(Zt.setFromMatrixColumn(t,0),Zt.crossVectors(this.object.up,Zt)),Zt.multiplyScalar(e),this._panOffset.add(Zt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Zt.copy(s).sub(this.target);let r=Zt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new pe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Mv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function bv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Sv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hf),this.state=_t.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Tv(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=_t.DOLLY;break;case qi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_t.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_t.ROTATE}break;case qi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_t.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_t.PAN}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(tu)}function wv(i){switch(this.state){case _t.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case _t.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case _t.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ev(i){this.enabled===!1||this.enableZoom===!1||this.state!==_t.NONE||(i.preventDefault(),this.dispatchEvent(tu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Hf))}function Av(i){this.enabled!==!1&&this._handleKeyDown(i)}function Cv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Yi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=_t.TOUCH_ROTATE;break;case Yi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=_t.TOUCH_PAN;break;default:this.state=_t.NONE}break;case 2:switch(this.touches.TWO){case Yi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=_t.TOUCH_DOLLY_PAN;break;case Yi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=_t.TOUCH_DOLLY_ROTATE;break;default:this.state=_t.NONE}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(tu)}function Rv(i){switch(this._trackPointer(i),this.state){case _t.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case _t.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case _t.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case _t.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=_t.NONE}}function Pv(i){this.enabled!==!1&&i.preventDefault()}function Iv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Dv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Rr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var _c=class extends Dn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Mt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Li.clone(e.uniforms),this.material=new Mt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new xi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Lo=class extends Dn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},xc=class extends Dn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var vc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new pe);this._width=n.width,this._height=n.height,t=new Bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _c(Rr),this.copyPass.material.blending=ei,this.clock=new To}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Lo!==void 0&&(o instanceof Lo?n=!0:o instanceof xc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var yc=class extends Dn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new De}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Wf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Pr=class i extends Dn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new pe(e.x,e.y):new pe(256,256),this.clearColor=new De(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Bt(r,o,{type:yn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Bt(r,o,{type:yn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Bt(r,o,{type:yn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Wf;this.highPassUniforms=Li.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Mt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new pe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Li.clone(Rr.uniforms),this.blendMaterial=new Mt({uniforms:this.copyUniforms,vertexShader:Rr.vertexShader,fragmentShader:Rr.fragmentShader,blending:Ms,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new De,this._oldClearAlpha=1,this._basic=new ot,this._fsQuad=new xi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new pe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Mt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new pe(.5,.5)},direction:{value:new pe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new Mt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Pr.BlurDirectionX=new pe(1,0);Pr.BlurDirectionY=new pe(0,1);var Uo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Mc=class extends Dn{constructor(){super(),this.uniforms=Li.clone(Uo.uniforms),this.material=new yo({name:Uo.name,uniforms:this.uniforms,vertexShader:Uo.vertexShader,fragmentShader:Uo.fragmentShader}),this._fsQuad=new xi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},st.getTransfer(this._outputColorSpace)===lt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ml?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_l?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===vr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===xl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Xf=`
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
}`;function qf(i,e,t,n,s){i.customProgramCacheKey=()=>"ridge-v4-"+s,i.onBeforeCompile=r=>{Object.assign(r.uniforms,{stones:{value:e},skySun:t,raininess:n,farLayer:{value:1-s}}),r.vertexShader=`varying vec3 crag;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 crag=position;`),r.fragmentShader=`varying vec3 crag;uniform sampler2D stones;uniform vec3 skySun;uniform float raininess,farLayer;
`+r.fragmentShader.replace("#include <opaque_fragment>",`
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
   vec3 haze=mix(vec3(.19,.274,.38),vec3(.34,.244,.21),dusk);
   haze+=pow(toward,5.)*mix(vec3(.23,.265,.29),vec3(1.45,.515,.164),dusk);
   haze=mix(haze,vec3(.245,.31,.38),raininess*.81);
   float fade=clamp(.195+.345*farLayer+.49*exp(-altitude*6.)+.16*raininess,.14,.95);
   outgoingLight=mix(vec3(.006,.012,.022),mix(base,haze,fade),sunlight);
   #include <opaque_fragment>`)}}function Yf(i,e,t,n){i.material.onBeforeCompile=s=>{Object.assign(s.uniforms,{seaNoise:{value:e},seconds:t,seaNight:n}),s.vertexShader=`varying vec3 seaPoint;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 seaPoint=(modelMatrix*vec4(position,1.)).xyz;`),s.fragmentShader=`varying vec3 seaPoint;uniform sampler2D seaNoise;uniform float seconds,seaNight;
`+s.fragmentShader.replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   vec2 surfacePt=seaPoint.xz;
   vec2 waveA=surfacePt*vec2(.042,.122)+vec2(.009,-.032)*seconds;
   vec2 waveB=surfacePt*vec2(.116,.055)-vec2(.023,.021)*seconds;
   float speed=sin(dot(surfacePt,vec2(.32,1.9))+seconds*1.6);
   float ripples=texture2D(seaNoise,waveA).r-.5;
   float chop=texture2D(seaNoise,waveB).r-.5;
   float fade=1.-smoothstep(80.,490.,length(vViewPosition));
   normal=normalize(normal+mat3(viewMatrix)*vec3(.39*chop,.0,.38*ripples+.041*speed)*fade);
   `).replace("#include <opaque_fragment>",`
   float nearCoast=1.-smoothstep(714.,777.,seaPoint.z+3.*speed);
   outgoingLight+=vec3(.005,.126,.107)*nearCoast*(1.-seaNight);
   #include <opaque_fragment>`)}}function Zf(i,e,t){let n={value:new D(1,.4,.4)},s={value:0},r={value:0},o=new tt(new gs(480,40,22),new Mt({uniforms:{sun:n,time:s,wet:r,clouds:{value:e}},depthWrite:!1,side:Qt,vertexShader:`
  varying vec3 ray;
  void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:Xf}));o.renderOrder=-20,i.add(o);let a=uc(134),l=[];for(let c=0;c<2;c++){let h=[],u=[],d=[],f=t?276:640,g=t?7:17;for(let T=0;T<=f;T++){let w=T/f*Math.PI*2,M=Math.sin(w),C=Math.cos(w),R=M*4+c*31,S=C*4,y=(1-bn.smoothstep(C,.32,.78))*((c?32:53)+a(R,S)*45+a(R*4,S*4)*16+a(R*15,S*15)*9+a(R*34,S*34)*4);for(let b=0;b<=g;b++){let P=b/g,U=a(R*5+P,S*5+P),F=287+P*150+U*15+a(R*18,S*18+P*9)*7,O=-21*(1-P)+y*P+Math.sin(Math.PI*P)*(U*15+a(R*12+P*2,S*12-P*2)*6+a(R*24+P*6,S*24)*2.1);h.push(M*F,O,C*F);let q=new De(c?"#4f5c52":"#6d787c").lerp(new De("#c7af91"),Math.max(0,U*.63+P-.88));if(d.push(q.r,q.g,q.b),T&&b){let X=T*(g+1)+b;u.push(X-g-2,X-1,X,X-g-2,X,X-g-1)}}}let _=new rt;_.setAttribute("position",new Ve(h,3)),_.setAttribute("color",new Ve(d,3)),_.setIndex(u),_.computeVertexNormals();let m=new Xt({vertexColors:!0,side:ht,fog:!1,depthWrite:!1});qf(m,e,n,r,c);let p=new tt(_,m);p.renderOrder=-19+c,i.add(p),l.push(p)}return function(h,u,d,f,g){o.position.copy(h.position),n.value.copy(u),s.value=d,r.value=f,l.forEach((_,m)=>{_.position.copy(h.position),_.position.x-=h.position.x*(.064+.073*m),_.position.z-=h.position.z*(.064+.073*m),_.position.y-=h.position.y*.18,_.material.emissive.setRGB(.17,.206,.245).multiplyScalar((g+.037)*(m?.63:1.28)+f*.09)})}}function Kf(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Gn(n);return s.colorSpace=Rt,s.anisotropy=4,s}function Lv(){let i=Vt(113);return Kf(512,256,(e,t,n)=>{for(let s=0;s<78;s++){let r=s/80,o=r*t,a=Math.sin(r*Math.PI)**.64;for(let l of[-1,1]){let c=(.64+i()*.36)*a*119;e.beginPath(),e.moveTo(o,128),e.quadraticCurveTo(o+21,128+l*c*.67,Math.min(t,o+18+c*.5),128+l*c),e.quadraticCurveTo(o+31,128+l*c*.46,o+7,128),e.closePath();let h=69+i()*31,u=23+i()*17,d=e.createLinearGradient(o,128,o+30,128+l*c);d.addColorStop(0,"hsl("+h+",36%,"+u*.61+"%)"),d.addColorStop(.48,"hsl("+h+",39%,"+u+"%)"),d.addColorStop(.85,"hsl("+(h-5)+",46%,"+(u+9)+"%)"),d.addColorStop(1,s%6?"#999348":"#bd9550"),e.fillStyle=d,e.fill()}}e.beginPath(),e.moveTo(0,122),e.lineTo(512,129),e.lineTo(0,135),e.fillStyle="#787538",e.fill()})}function Uv(i,e){let t=Vt(77),n=[],s=[],r=[],o=[],a=e?10:i?14:23,l=e?3:i?5:7;for(let h=0;h<a;h++){let u=h*2.39996,d=h/a,f=2.3+t()*.93,g=.71+t()*.27-d*.19;for(let _=0;_<=l;_++){let m=_/l,p=f*m*(.44+d*.9),T=u+m*.13,w=f*((1.36-d*.77)*m-(.47+d*.67)*m*m);for(let M of[-1,0,1]){let C=M*.56;if(n.push(Math.cos(T)*p-Math.sin(T)*C,w-.31*Math.abs(M)+.05*M,Math.sin(T)*p+Math.cos(T)*C),s.push(m,.5+M*.5),o.push(g,g,g),_>0&&M>-1){let R=n.length/3-1;r.push(R-4,R-3,R,R-4,R,R-1)}}}}let c=new rt;for(let[h,u,d]of[["position",n,3],["uv",s,2],["color",o,3]])c.setAttribute(h,new Ve(u,d));return c.setIndex(r),c.computeVertexNormals(),c}function Nv(i){let e=new Hn(.194,.29,1,i?5:9,i?2:8),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getY(n)+.5,r=1+.079*Math.cos(s*25.133)+.28*s**8;t.setXYZ(n,t.getX(n)*r+.38*s**2,s,t.getZ(n)*r)}return e.computeVertexNormals(),e}function Jf(i){return Kf(1024,256,(e,t,n)=>{e.fillStyle=i?"#bbff3c":"#111923",e.fillRect(0,0,t,n);for(let s=0;s<7;s++){e.fillStyle=s%2?"#ffffff19":"#25304924";let r=s*139;e.beginPath(),e.moveTo(r,0),e.lineTo(r+82,0),e.lineTo(r-134,256),e.lineTo(r-213,256),e.fill()}e.fillStyle=i?"#101724":"#bcff40",e.fillRect(0,245,t,11),e.textAlign="center",e.font="italic 1000 135px sans-serif",e.fillText("ZUPI",244,156,334),i||(e.fillStyle="#f9fbff"),e.fillText("HORIZON",701,156,575),e.font="bold 30px sans-serif",e.fillText("C O S T A    D E    \xC1 M B A R      /      0 1",512,213)})}function $f(i,e){let t=Vt(440),n=[],s={value:0},r=new Map,o=new ft({color:"#29343f",roughness:.5,metalness:.36}),a=new ft({color:"#bcbbb1",metalness:.55,roughness:.35}),l=new ot({color:"#fff4dc"}),c=new Xt({color:"#c6b8a2"}),h=new Xt({color:"#b6f23a"}),u=new ot({map:Jf(!0),side:ht}),d=new ot({map:Jf(!1)}),f=D,g=new f(0,1,0);function _(k,G){r.has(G)||r.set(G,[]),r.get(G).push(k)}function m(k,G,ne,fe,me=ne){let de=new f(...k),j=new f(...G),oe=de.clone().lerp(j,.5),_e=j.sub(de),Ue=new dn(ne,_e.length(),me);Ue.applyQuaternion(new vn().setFromUnitVectors(g,_e.normalize())),_(Ue.translate(...oe.toArray()),fe)}function p(k,G,ne,fe,me,de,j){_(new dn(fe,me,de).translate(k,G,ne),j)}function T(k,G,ne,fe,me){Ht.push({x:k,y:G,z:ne,r:fe,h:me})}function w(k,G,ne){if(Ot(k,G).distance<8.5||n.some(de=>Math.hypot(de.x-k,de.z-G)<6))return;let fe=vt(k,G)-.23,me=(5.9+t()*4)*ne;n.push({x:k,y:fe,z:G,h:me,scale:ne}),T(k,fe,G,.32,me)}let M=[];function C(k,G,ne){let fe=vt(k,G),me=7.8;p(k,fe+.27,G,.38,1.05,.38,o),m([k,fe,G],[k,fe+me,G],.125,a),m([k,fe+me-1.07,G],[k,fe+me+.35,G-ne*1.28],.105,a),m([k,fe+me+.35,G-ne*1.28],[k,fe+me+.35,G-ne*2.53],.126,a),p(k,fe+me+.31,G-ne*2.25,.42,.15,1.23,o),p(k,fe+me+.224,G-ne*2.25,.35,.04,1.05,l),M.push([k,G-ne*2.25,fe+me+.18]),T(k,fe,G,.17,me)}function R(k,G,ne){let fe=vt(k,G);m([k,fe-.2,G],[k,fe+5.73,G],.04,a),T(k,fe,G,.04,5.73);let me=new Tt(4.3,.96,12,2);me.rotateZ(Math.PI/2);let de=me.attributes.position;for(let j=0;j<de.count;j++){let oe=(de.getY(j)+2.15)/4.3,_e=(de.getX(j)+.48)*(.74+.26*Math.sin(Math.PI*oe));de.setXYZ(j,k+_e*.85,fe+1.4+oe*4.3,G+ne*_e*.47+.05*Math.sin(oe*7))}me.computeVertexNormals(),_(me,u)}let S=Gt[0].pts,I=-1/0;for(let k=1;k<S.length;k++){let[G,ne]=S[k];if(!(G>222||G<-324||ne<345||G-I<12)){I=G;for(let fe of[-1,1])fe>0&&Math.abs(G+100)<16||w(G,ne+fe*(11+t()*1.25),.88+t()*.27)}}for(let k of[-176,-144,-112,-80,-48,-16,16,48,80,112,144,176]){let G=Ot(k,419);if(G.seg.route===0)for(let ne of[-1,1])Ot(k,G.z+ne*8.46).distance>7.5&&C(k,G.z+ne*8.46,ne)}for(let k of[-133,-126,-119,-112,-98,-89,-82,-75,-68,-61]){let G=Ot(k,420).z;for(let ne of[-1,1])Ot(k,G+ne*8.17).distance>7.32&&R(k,G+ne*8.17,ne)}let y=Gt[4].pts;for(let k=1;k<y.length-1;k+=2){let[G,ne]=y[k],[fe,me]=y[k+1],de=Math.atan2(me-ne,fe-G);for(let j of[-1,1])w(G-Math.sin(de)*j*10,ne+Math.cos(de)*j*10,.87+t()*.38)}let b=new ot({map:Lv(),vertexColors:!0,side:ht,alphaTest:.39});function P(k,G){k.onBeforeCompile=ne=>{ne.uniforms.seconds=s,k===u&&(ne.fragmentShader=ne.fragmentShader.replace("#include <map_fragment>",et.map_fragment.replace("vMapUv","(gl_FrontFacing ? vMapUv : vec2(vMapUv.x,1.-vMapUv.y))"))),ne.vertexShader=`uniform float seconds;
`+ne.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+G)},k.customProgramCacheKey=()=>G}P(b,"transformed.y+=.13*uv.x*uv.x*sin(seconds*2.3+instanceMatrix[3].x+position.z);"),P(u,"transformed.z+=.13*uv.y*sin(position.y*3.1+seconds*3.+position.x*.2);");let U=Sf();U.repeat.set(1,4);let F=new Xt({map:U,emissive:"#775538",emissiveMap:U,emissiveIntensity:.42}),O=[!1,!0].map(k=>{let G=[new Qn(Nv(k),F,n.length),new Qn(Uv(e,k),b,n.length)];return G.forEach(ne=>{ne.castShadow=!k,i.add(ne)}),G}),q=new yt;n.forEach(({x:k,y:G,z:ne,h:fe,scale:me},de)=>{let j=t()*6.28;q.position.set(k,G,ne),q.scale.set(me,fe,me),q.rotation.set(0,j,0),q.updateMatrix(),n[de].stem=q.matrix.clone(),q.position.set(k+.38*Math.cos(j)*me,G+fe,ne-.38*Math.sin(j)*me),q.scale.setScalar(me),q.updateMatrix(),n[de].top=q.matrix.clone()});let X=1/0,ae=1/0;function J(k){if(!(Math.hypot(k.x-X,k.z-ae)<8)){X=k.x,ae=k.z;for(let G of O)for(let ne of G)ne.count=0;for(let G of n){let ne=(G.x-k.x)**2+(G.z-k.z)**2;if(ne>(e?260:480)**2)continue;let[fe,me]=O[ne<(e?64:95)**2?0:1];fe.setMatrixAt(fe.count++,G.stem),me.setMatrixAt(me.count++,G.top)}for(let G of O)for(let ne of G)ne.visible=ne.count>0,ne.instanceMatrix.needsUpdate=!0,ne.visible&&ne.computeBoundingSphere()}}function ge(k){let G=Ot(k,419).z,ne=vt(k,G);for(let fe of[-1,1]){let me=G+7.82*fe,de=vt(k,me);p(k,de+.46,me,1.51,1.35,1.27,o),T(k,de,me,.83,7.88);for(let j of[-1,1]){let oe=k+j*.54;if(m([oe,de,me],[oe,ne+7.3,me],.16,a),j===1)for(let _e=0;_e<6;_e++)m([k+.54*(_e%2?1:-1),ne+1+_e,me],[k+.54*(_e%2?-1:1),ne+2+_e,me],.078,a);fe===1&&m([oe,ne+6.05,G-7.9],[oe,ne+6.05,G+7.9],.13,a)}p(k,de+1,me,.96,.095,1.3,h)}p(k,ne+6.96,G,1.19,1.88,16.3,o);for(let fe of[-1,1]){let me=new Tt(9.54,1.85).rotateY(fe*Math.PI/2).translate(k+fe*.61,ne+6.96,G);_(me,d);for(let de=0;de<6;de++)p(k,ne+6.2+de*.29,G+fe*(5.2+de*.45),1.236,.195,1.04,h)}for(let fe=-6;fe<=6;fe+=2)p(k,ne+5.992,G+fe,.6,.078,.53,l)}ge(-54);for(let k of[-143,-127,-77,-61]){let G=390,ne=vt(k,G);p(k,ne+.01,G,15.8,1.48,10,c);for(let de of[-1,1])for(let j of[-1,1]){let oe=de>0?5.8:4.7;m([k+j*7.61,ne,G+de*4.82],[k+j*7.61,ne+oe,G+de*4.82],.158,o),T(k+j*7.61,ne,G+de*4.82,.13,oe)}for(let de=0;de<4;de++)T(k-6+de*4,ne,G,4.52,1);for(let de=-3;de<=3;de++)p(k+de*2.35,ne+1.24,G+4.72,.064,1.02,.08,a);p(k,ne+1.74,G+4.72,15.6,.06,.085,a),p(k,ne+1.05,G+4.69,15.65,.53,.095,o);for(let de=0;de<4;de++)p(k,ne+.9+de*.28,G+2.9-de*1.2,15,.39,1.2,o);let fe=new Tt(15.8,10.05,14,9);fe.rotateX(-Math.PI/2);let me=fe.attributes.position;for(let de=0;de<me.count;de++){let j=me.getX(de)/7.9,oe=me.getZ(de)/5.025;me.setY(de,5.16+.56*oe-.78*(1-j*j)*(1-.55*oe*oe))}fe.computeVertexNormals(),_(fe.translate(k,ne,G),c)}c.side=ht;for(let[k,G]of r){let ne=new tt(Rs(G),k);ne.castShadow=!0,ne.receiveShadow=!0,i.add(ne),G.forEach(fe=>fe.dispose())}return{lamps:M,update(k,G,ne){J(ne),s.value=k,b.color.setScalar(.06+G*.99),F.emissiveIntensity=G*.64,u.color.setScalar(.45+G*.55),l.color.setScalar(.94+2.6*(1-G))},dispose(){for(let k of O)for(let G of k)G.dispose()}}}function jf(i){let e=new ot({map:i,alphaTest:.48,side:ht}),t={value:0};e.onBeforeCompile=a=>{a.uniforms.wind=t,a.vertexShader=`uniform float wind;
`+a.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   transformed.x+=.107*uv.y*uv.y*sin(wind*1.6+position.z*.24+position.x*.57);
`)};let n=dc(),s=new ot({map:n,transparent:!0,opacity:.83,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});function r(a,l,c){let h=Vt((l*73856093^c*19349663^8241)>>>0),u=[],d=[],f=[],g=[],_=[];function m(C,R,S,I,y){let b=vt(C,R)-I*.035,P=h()*Math.PI;for(let U=0;U<2;U++){let F=P+U*Math.PI/2,O=Math.sin(F)*S/2,q=Math.cos(F)*S/2,X=u.length/3;u.push(C-O,b,R-q,C+O,b,R+q,C+O,b+I,R+q,C-O,b+I,R-q);for(let J=0;J<4;J++)g.push(0,1,0);let ae=y*.25+.002;d.push(ae,.001,ae+.246,.001,ae+.246,.998,ae,.998),f.push(X,X+1,X+2,X,X+2,X+3)}if(y!==3){_.push([C,b+I*.035+.064,R,S*.94]);let U={x:C,y:b,z:R,r:y===2?.32:.16,h:I};Ht.push(U),a.userData.trees.push(U)}}a.userData.trees=[];for(let C=0;C<97;C++){let R=(l+h()-.5)*160,S=(c+h()-.5)*160,I=Ot(R,S);if(S>648||I.distance<I.seg.width*.5+4.6||Math.hypot(R+400,S-180)<72||Math.hypot(R+105,S-428)<72||I.seg.route===4&&I.distance<15||S>345&&I.distance<14||Math.sin(R*.038)+Math.sin(S*.042)<-.28&&h()>.21)continue;let y=h()<.19?2:Math.floor(h()*2),b=6+h()*9;m(R,S,b*(y===2?.32:.89+h()*.38),b,y)}for(let C=0;C<390;C++){let R=(l+h()-.5)*160,S=(c+h()-.5)*160;if(S>659)continue;let I=Ot(R,S),y=I.distance-I.seg.width*.5;if(!(y<1.38||y>17))for(let b=0;b<4;b++)m(R+h()-.5,S+h()-.5,.48+h()*.52,.14+h()*.37,3)}let p=new rt;p.setAttribute("position",new Ve(u,3)),p.setAttribute("normal",new Ve(g,3)),p.setAttribute("uv",new Ve(d,2)),p.setIndex(f);let T=new tt(p,e);T.castShadow=!0,a.add(T);let w=new Qn(new Tt(1,1).rotateX(-Math.PI/2),s,_.length),M=new yt;_.forEach(([C,R,S,I],y)=>{M.position.set(C,R,S),M.scale.set(I,1,I),M.rotation.set(-Math.atan((vt(C,S+1)-vt(C,S-1))*.5),0,Math.atan((vt(C+1,S)-vt(C-1,S))*.5)),M.updateMatrix(),w.setMatrixAt(y,M.matrix)}),a.add(w)}function o(a){for(let l of a.userData.trees){let c=Ht.indexOf(l);c!==-1&&(Ht[c]=Ht[Ht.length-1],Ht.pop())}for(let l of a.children)l.geometry.dispose(),l.isInstancedMesh&&l.dispose()}return{grow:r,release:o,wind:t,shade:n,foliage:e}}async function Qf(i,e,t){let n=new fs;n.background=new De("#accadc"),n.fog=new co("#accadc",.0013);let s=[],r=t.quality==="low",o=new bo,[a,l,c,h,u]=await Promise.all(["grass","earth","road","clouds","trees"].map(async L=>{let V=await o.loadAsync("./textures/"+L+".webp");return L!=="clouds"&&(V.colorSpace=Rt),L!=="trees"&&(V.wrapS=V.wrapT=zn),V.anisotropy=Math.min(L==="trees"?2:r?4:8,i.capabilities.getMaxAnisotropy()),V}));a.repeat.set(29,29);let d=jf(u),f=Zf(n,h,r),g=yf();n.environment=g,Ht.length=0;let _=new ys("#fff0d6",3.3);_.castShadow=!0;let m=["high","ultra","cinema"].includes(t.quality)?2048:1024;_.shadow.mapSize.set(m,m),_.shadow.camera.left=-40,_.shadow.camera.right=40,_.shadow.camera.top=40,_.shadow.camera.bottom=-40,_.shadow.camera.near=1,_.shadow.camera.far=240,_.shadow.normalBias=.026,_.shadow.bias=-2e-4,n.add(_,_.target);let p=new xs("#cfebff","#575539",1.8);n.add(p);let T=7881,w=()=>(T=Math.imul(T,1664525)+1013904223>>>0)/4294967296,M=new Xt({map:a,vertexColors:!0});bf(M,h,l);let C=new ft({map:c,color:"#dad9da",roughness:.78,metalness:.03}),R=Of(C,h),S=new Xt({map:l,color:"#e3ccb1"}),I=new Xt({color:"#dcd9c9"}),y=new Xt({color:"#ad9b82"});function b(L,V,K,ie=0,E=.055){let x=[],N=[],Z=[],re=0;for(let ce=0;ce<L.length;ce++){let Re=L[Math.max(0,ce-1)],Be=L[Math.min(L.length-1,ce+1)],xe=Be[0]-Re[0],Ee=Be[1]-Re[1],We=Math.hypot(xe,Ee)||1;ce&&(re+=Math.hypot(L[ce][0]-Re[0],L[ce][1]-Re[1]));for(let Ie of[-1,1]){let Te=L[ce][0]+-Ee/We*(Ie*V/2+ie),Ze=L[ce][1]+xe/We*(Ie*V/2+ie);x.push(Te,vt(Te,Ze)+E,Ze),N.push(Ie===-1?0:1,re/21)}if(ce){if((K===I||K===S&&V>11.8)&&P.some(([Te,Ze])=>Math.hypot((L[ce][0]+Re[0])*.5-Te,(L[ce][1]+Re[1])*.5-Ze)<11))continue;let Ie=(ce-1)*2;Z.push(Ie,Ie+1,Ie+2,Ie+1,Ie+3,Ie+2)}}if(!Z.length)return;let $=new rt;$.setAttribute("position",new Ve(x,3)),$.setAttribute("uv",new Ve(N,2)),$.setIndex(Z),$.computeVertexNormals();let be=new tt($,K);return be.receiveShadow=!0,n.add(be),s.push(be),be}let P=Gt.slice(1).flatMap(L=>[L.pts[0],L.pts.at(-1)]);for(let[L,V]of Gt.entries()){let K=[];for(let ie=1;ie<V.pts.length;ie++){let E=V.pts[ie-1],x=V.pts[ie];for(let N=0;N<3;N++)K.push([E[0]+(x[0]-E[0])*N/3,E[1]+(x[1]-E[1])*N/3])}if(K.push(V.pts.at(-1)),b(K,V.width+2.6,S,0,.014),b(K,V.width,V.kind==="dirt"?S:C,0,.056+L*.002),V.kind==="asphalt"){b(K,.135,I,-V.width/2+.44,.081),b(K,.135,I,V.width/2-.44,.081);for(let ie=0;ie<K.length-1;ie+=5)b(K.slice(ie,ie+2),.126,I,0,.083)}}let U=new tt(new Tt(5e3,3500,40,25),new ft({color:"#126e89",roughness:.22,metalness:.57,transparent:!0,opacity:.96}));U.rotation.x=-Math.PI/2,U.position.set(0,-.8,2350),Yf(U,h,R.u.elapsed,R.u.darkness),n.add(U);let F=$f(n,r),O=new Map,q=document.createElement("canvas");q.width=1024,q.height=256;let X=q.getContext("2d");X.fillStyle="black",X.fillRect(0,0,1024,256);for(let[L,V]of F.lamps){let K=512+L*2.56,ie=128+(V-410)*2.56,E=X.createRadialGradient(K,ie,0,K,ie,38);E.addColorStop(0,"#ffffff"),E.addColorStop(.4,"#848484"),E.addColorStop(1,"#00000000"),X.fillStyle=E,X.fillRect(K-39,ie-39,78,78)}let ae=new Gn(q);ae.flipY=!1,R.u.lampMap.value=ae;let J=new rt;J.setAttribute("position",new Ve(F.lamps.flatMap(([L,V,K])=>[L,K,V]),3));let ge=new po(J,new Mt({transparent:!0,blending:Ms,depthWrite:!1,uniforms:{brightness:R.u.darkness},vertexShader:`
    void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(1150./max(1.,-p.z),3.,135.);}`,fragmentShader:`uniform float brightness;void main(){float d=length(gl_PointCoord-.5)*2.;
   gl_FragColor=vec4(1.,.823,.556,brightness*(.19*exp(-d*d*4.)+.7*exp(-d*d*67.))*(1.-smoothstep(.6,1.,d)));}
   `}));n.add(ge);let k=2;function G(L,V){T=(L*73856093^V*19349663^8241)>>>0;let K=new St,ie=new Tt(160,160,r?24:32,r?24:32);ie.rotateX(-Math.PI/2);let E=ie.attributes.position,x=[];for(let Z=0;Z<E.count;Z++){let re=E.getX(Z)+L*160,$=E.getZ(Z)+V*160,be=vt(re,$);E.setXYZ(Z,re,be-.082*bn.smoothstep(12-Ot(re,$).distance,1,6),$);let ce=new De($>640?"#fff1c8":be>35?"#c1ab90":"#e1e2bd"),Re=Math.sin(re*.17+$*.13)*.042+Math.sin($*.093)*.061;ce.offsetHSL(0,0,Re),x.push(ce.r,ce.g,ce.b)}ie.setAttribute("color",new Ve(x,3)),ie.computeVertexNormals();let N=new tt(ie,M);N.receiveShadow=!0,K.add(N),d.grow(K,L,V),n.add(K),O.set(L+","+V,K)}let ne=["#e5d6bd","#d5ba95","#e9dfc9","#a8b8b9"].map(L=>new ft({color:L,roughness:.88})),fe=new ft({map:Tf(),color:"#d9e8f1",roughness:.23,metalness:.36}),me=new ft({color:"#ae735a",roughness:1});function de(L,V,K,ie,E,x,N,Z){let re=new tt(new dn(E,x,N),Z);if(Z===fe){let $=re.geometry.attributes.uv;for(let be=0;be<$.count;be++){let ce=Math.floor(be/4),Re=E<2?.25:ce<2?1.5:3;$.setX(be,$.getX(be)*Re)}}return re.position.set(V,K,ie),re.castShadow=!0,re.receiveShadow=!0,L.add(re),s.push(re),re}T=712;for(let L=0;L<22;L++){let V=75+L*12,K=-400+(L%2?34:-36),ie=vt(K,V),E=7+L%5*2;if(Ot(K,V).distance<15)continue;let x=new St;n.add(x),de(x,K,ie+E/2-.75,V,12,E+1.5,9,ne[L%4]),de(x,K,ie+E+.2,V,13,.4,10,me),de(x,K,ie+.14,V,16,.28,13,y);for(let N=2;N<E;N+=2.6)for(let Z=-1;Z<=1;Z++)for(let re of[-1,1])de(x,K+Z*3.1,ie+N,V+re*4.53,1.3,1.6,.09,fe),de(x,K+Z*3.1,ie+N-.9,V+re*4.6,1.7,.12,.35,y);Ht.push({x:K,z:V,r:7.7,y:ie,h:E})}let j=new ft({color:"#29445c",roughness:.5});function oe(L,V,K,ie,E=10){let x=document.createElement("canvas");x.width=512,x.height=128;let N=x.getContext("2d");N.fillStyle="#111f31",N.fillRect(0,0,512,128),N.fillStyle="#b5ff3d",N.fillRect(0,116,512,12),N.fillStyle="#fff",N.font="800 44px sans-serif",N.textAlign="center",N.fillText(L,256,78,466);let Z=new tt(new Tt(E,E/4),new ot({map:Object.assign(new Gn(x),{colorSpace:Rt}),side:ht}));return Z.position.set(V,K,ie),n.add(Z),s.push(Z),Z}for(let L of li){let V=L.x,K=L.z-16;for(let E=0;E<8&&Ot(V,K).distance<11;E++)K-=3;let ie=vt(V,K);oe(L.name.toUpperCase(),V,ie+2.19,K,5.3);for(let E of[-1.97,1.97])de(n,V+E,ie+.94,K,.077,2.54,.077,j),Ht.push({x:V+E,y:ie,z:K,h:3,r:.1})}let _e=new Xt({color:"#e4e0cc"}),Ue=new Xt({color:"#ff9f31"});for(let L of Gt)if(L.kind==="asphalt"){let V=L.pts;for(let K=1;K<V.length-1;K+=r?5:3){let[ie,E]=V[K],x=V[K+1][0]-ie,N=V[K+1][1]-E,Z=(L.width/2+1.04)/Math.hypot(x,N);for(let re of[-1,1]){let $=ie-re*N*Z,be=E+re*x*Z,ce=vt($,be);Ot($,be).distance<L.width*.5+.7||(de(n,$,ce+.34,be,.128,.85,.132,_e),de(n,$,ce+.689,be,.136,.172,.144,j),de(n,$,ce+.712,be,.139,.054,.148,Ue))}}}for(let L of[-145,-72]){let K=vt(L,454);de(n,L,K+1.9,454,22,5.6,11,fe),de(n,L,K+4.73,454,25,.41,14,_e),de(n,L,K+4.36,454,25,.32,14,j);for(let ie=-5;ie<=5;ie++)de(n,L+ie*2,K+2,454-5.7,.135,5,.25,y);Ht.push({x:L,z:454,r:11,y:K,h:5})}n.updateMatrixWorld(!0);let Pe=new Map;for(let L of s){let V=L.geometry.index?L.geometry.toNonIndexed():L.geometry.clone();V.applyMatrix4(L.matrixWorld),Pe.has(L.material)||Pe.set(L.material,[]),Pe.get(L.material).push(V),L.removeFromParent(),L.geometry.dispose()}for(let[L,V]of Pe){let K=new tt(Rs(V),L);K.receiveShadow=!0,K.castShadow=![C,S,I].includes(L),n.add(K),V.forEach(ie=>ie.dispose())}let Je=new Tt(1700,1700,r?48:72,r?48:72);Je.rotateX(-Math.PI/2);let nt=Je.attributes.position;for(let L=0;L<nt.count;L++){let V=nt.getX(L),K=nt.getZ(L);nt.setY(L,vt(V,K)-1.5)}Je.computeVertexNormals();let v=new tt(Je,new Xt({color:"#7a7a4c"}));v.receiveShadow=!0,n.add(v);let le=t.hour,Q=t.weather==="rain"?1:0,Y=new rt,se=[];for(let L=0;L<(r?400:1550);L++){let V=w()*51,K=w()*51,ie=w()*21;se.push(V,ie,K,V+.018,ie+.19,K+.012)}Y.setAttribute("position",new Ve(se,3));let Ae=new fo(Y,new Mt({transparent:!0,depthWrite:!1,uniforms:{seconds:R.u.elapsed,wet:R.u.wetLevel,night:R.u.darkness},vertexShader:`
    uniform float seconds;varying float dist;
    void main(){
     vec3 origin=modelMatrix[3].xyz;
     vec3 seed=position;
     // Wrap both endpoints together at cell boundaries.
     float tip=float(gl_VertexID%2);
     vec3 stretch=vec3(.018,.19,.012)*tip;
     vec3 delta=seed-stretch-vec3(1.37,16.,.66)*seconds-origin;
     vec3 center=vec3(25.5,10.5,25.5);
     vec3 uv=mod(delta+center,center*2.)-center+stretch;
     vec4 eye=modelViewMatrix*vec4(uv,1.);
     dist=length(eye.xyz);
     gl_Position=projectionMatrix*eye;
    }`,fragmentShader:`
    uniform float wet,night;varying float dist;
    void main(){
     float mask=smoothstep(.75,4.,dist)*(1.-smoothstep(8.,23.,dist));
     gl_FragColor=vec4(.79,.889,1.,wet*mask*(.157-.093*night));
    }`}));return Ae.frustumCulled=!1,n.add(Ae),{scene:n,sun:_,roads:Gt,asphalt:C,surface:R,ground:[C,S,I,M,v,U,Ae],update(L,V,K,ie){le+=(K.hour-le)*Math.min(1,ie*.7),Q+=((K.weather==="rain"?1:0)-Q)*Math.min(1,ie*.15);let E=(le-6)/12*Math.PI,x=new D(-Math.cos(E)*.81,Math.sin(E),-.43).normalize(),N=bn.smoothstep(x.y,-.11,.36);f(e,x,V,Q,N),F.update(V,N,L),d.wind.value=V,d.foliage.color.setScalar((.06+N*.81)*(1-Q*.4)),_.position.set(L.x+x.x*100,L.y+x.y*100,L.z+x.z*100),_.target.position.set(L.x,L.y,L.z),_.color.set("#ff9858").lerp(new De("#fff4e8"),bn.smoothstep(x.y,.07,.63)),p.color.set("#7199d4").lerp(new De("#cce2ff"),Math.max(0,x.y)),p.groundColor.set("#785748").lerp(new De("#635e50"),Math.max(0,x.y)),_.intensity=N*(4.38+x.y*.37)*(1-Q*.82),p.intensity=(.12+N*1.53)*(1-Q*.19),n.environmentIntensity=(.108+N*.84)*(1-Q*.3),n.fog.color.set("#15243a").lerp(new De("#ccac98").lerp(new De("#94abbe"),Math.min(1,Math.max(x.y,0)+Q*.8)),N),n.fog.density=.00168+Q*.0024,C.roughness=.735-Q*.29,C.color.setScalar(.71-Q*.39),R.u.darkness.value=1-bn.smoothstep(x.y,.005,.23),ge.visible=R.u.darkness.value>.015,R.u.wetLevel.value=Q,R.u.elapsed.value=V,Ae.visible=Q>.1,Ae.position.set(L.x,L.y+3,L.z),U.material.roughness=.18+Math.sin(V*.4)*.03,U.position.y=-.8+Math.sin(V*.35)*.1,k=K.quality==="low"?1:2;let Z=Math.round(L.x/160),re=Math.round(L.z/160);for(let $=Z-k;$<=Z+k;$++)for(let be=re-k;be<=re+k;be++)Math.abs($)>5||Math.abs(be)>5||O.has($+","+be)||G($,be);for(let[$,be]of O){let[ce,Re]=$.split(",").map(Number);(Math.abs(ce-Z)>k+1||Math.abs(Re-re)>k+1)&&(n.remove(be),d.release(be),O.delete($))}return{wet:Q,hour:le,sectors:O.size}},dispose(){ae.dispose(),R.dispose(),F.dispose(),g.dispose(),Ht.length=0,u.dispose(),h.dispose(),d.shade.dispose(),n.traverse(L=>{if(L.geometry?.dispose(),L.material)for(let V of Array.isArray(L.material)?L.material:[L.material])V.map?.dispose(),V.dispose()}),a.dispose(),l.dispose(),c.dispose()}}}function ep(i){let e=new Tt(1,1).rotateX(-Math.PI/2),t=dc(),n=new Qn(e,new ot({color:"#111114",transparent:!0,opacity:.38,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),360),s=new Qn(new Tt,new ot({map:t,transparent:!0,opacity:.43,depthWrite:!1,side:ht}),60),r=new Hi(new Float32Array(60),1);s.geometry.setAttribute("lifetime",r),s.material.onBeforeCompile=f=>{f.vertexShader=`attribute float lifetime; varying float intensity;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 intensity=lifetime;`),f.fragmentShader=`varying float intensity;
`+f.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.a*=intensity;`)};let o=t.image.getContext("2d");o.globalCompositeOperation="source-in",o.fillStyle="white",o.fillRect(0,0,64,64),t.needsUpdate=!0;for(let f of[n,s])f.frustumCulled=!1,f.count=0,f.instanceMatrix.setUsage(Rh),i.add(f);let a=0,l=0,c=0,h=null,u=Array.from({length:60},()=>({life:0,p:new D,color:new De})),d=new yt;return{update(f,g,_,m,p,T){let w=(Math.abs(f.slip)>.124||T)&&f.speed>6,M=p!=="asphalt",C=m>.33,R=!f.air&&(w||(M||C)&&f.speed>9);if(c+=g,R||(h=null),R&&c>.032){c=0;let I=[-1,1].map(y=>{let b=f.x+Math.sin(f.yaw)*1.38+Math.cos(f.yaw)*y*.849,P=f.z+Math.cos(f.yaw)*1.38-Math.sin(f.yaw)*y*.849;return new D(b,hn(b,P)+.017,P)});for(let y=0;y<2;y++){let b=I[y];if(h&&w&&!M){let U=b.clone().sub(h[y]),F=U.length();F<4&&F>.02&&(d.position.copy(h[y]).lerp(b,.5),d.rotation.set(-Math.asin(U.y/F),Math.atan2(U.x,U.z),0,"YXZ"),d.scale.set(.205,1,F+.023),d.updateMatrix(),n.setMatrixAt(a,d.matrix),a=(a+1)%360,n.count=Math.min(360,n.count+1),n.instanceMatrix.needsUpdate=!0)}let P=u[l];l=(l+1)%60,P.life=1,P.p.copy(b),P.seed=Math.random()-.5,P.v=C?2.45:1.04,P.color.set(C?"#b6cbdb":M?"#b29364":"#c3c4c6")}h=I}let S=0;for(let I of u)I.life>0&&(I.life=Math.max(0,I.life-g*I.v),I.p.y+=g*(.48+I.seed*.5),I.p.x+=I.seed*g,d.position.copy(I.p),d.scale.setScalar(.32+(1-I.life)*1.45),d.quaternion.copy(_.quaternion),d.updateMatrix(),r.setX(S,I.life),s.setColorAt(S,I.color),s.setMatrixAt(S++,d.matrix));s.count=S,S&&(r.needsUpdate=!0,s.instanceMatrix.needsUpdate=!0,s.instanceColor.needsUpdate=!0)},dispose(){n.dispose(),s.dispose(),t.dispose()}}}var bc=class{start(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.3,this.master.connect(this.ctx.destination),this.engine=this.ctx.createGain(),this.engine.gain.value=0,this.engine.connect(this.master),this.oscs=[];for(let r=1;r<=5;r++){let o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type=r%2?"sawtooth":"triangle",a.gain.value=.1/r,o.connect(a),a.connect(this.engine),o.start(),this.oscs.push(o)}let t=this.ctx.createBuffer(1,this.ctx.sampleRate*2,this.ctx.sampleRate),n=t.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;let s=this.ctx.createBufferSource();s.buffer=t,s.loop=!0,this.filter=this.ctx.createBiquadFilter(),this.filter.type="bandpass",this.filter.frequency.value=1700,this.noise=this.ctx.createGain(),this.noise.gain.value=0,s.connect(this.filter),this.filter.connect(this.noise),this.noise.connect(this.master),s.start(),this.noiseSource=s,this.radio=this.ctx.createGain(),this.radio.gain.value=.05,this.radio.connect(this.master),this.tick=0}update(e,t,n,s,r){if(!this.ctx)return;let o=this.ctx.currentTime;if(this.master.gain.setTargetAtTime(n.volume??.35,o,.1),this.oscs.forEach((a,l)=>a.frequency.setTargetAtTime((e.spec.id==="rayo"?e.rpm/25:e.rpm/60)*(l+1),o,.045)),this.engine.gain.setTargetAtTime(s?0:.13+(t.gas||0)*.2,o,.09),this.noise.gain.setTargetAtTime(s?0:Math.min(.25,e.speed*.0015+Math.abs(e.slip)*.16),o,.1),this.radio.gain.setTargetAtTime(n.radio||0,o,.1),!s&&(this.tick-=r)<=0){this.tick=.32;let a=[48,55,60,55,50,57,62,57,45,52,57,52,43,50,55,50],l=a[(this.note=(this.note||0)+1)%a.length],c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type="triangle",c.frequency.value=440*2**((l-69)/12),h.gain.setValueAtTime(.12,o),h.gain.exponentialRampToValueAtTime(1e-4,o+.55),c.connect(h),h.connect(this.radio),c.start(),c.stop(o+.6),c.onended=()=>{c.disconnect(),h.disconnect()}}}dispose(){this.ctx?.close()}};var Ir="zupi:g:zupi-horizon:local-driver:v1";function No(){return{v:1,credits:0,xp:0,owned:["vela"],selected:"vela",paints:{vela:"#e65735"},finish:"metal",custom:{},upgrades:{},races:{},discovered:[],distance:0,settings:{quality:"medium",volume:.35,radio:.12,abs:!0,traction:!0,stability:!0,manual:!1,deadzone:.13,sensitivity:1,hour:17.2,cinematic:!0,contactShadows:!0,sunRays:!0,renderScale:1,adaptiveFps:"0",detailStrength:.6,reflections:!0,wetReflections:!0,weather:"clear"}}}function tp(i){try{i??(i=localStorage);let e=JSON.parse(i.getItem(Ir));if(!e)return No();if(e.v!==1)throw Error("version");return{...No(),...e,settings:{...No().settings,...e.settings}}}catch{return No()}}function nu(i,e){try{e??(e=localStorage);let t=e.getItem(Ir);if(t){if(JSON.parse(t).v!==1)return!1;e.setItem(Ir+":backup",t)}return e.setItem(Ir,JSON.stringify(i)),!0}catch{return!1}}function np(i,e,t,n,s){var u;let r=JSON.parse(e),o=d=>{if(!d)throw Error("Copia de Horizon no v\xE1lida")},a=d=>Number.isFinite(d)&&d>=0&&d<=Number.MAX_SAFE_INTEGER,l=d=>typeof d=="string"&&/^#[a-f0-9]{6}$/i.test(d);o(r?.v===1&&Array.isArray(r.owned)&&r.owned.includes("vela")&&r.owned.every(d=>t.includes(d))),o(r.owned.includes(r.selected)&&Array.isArray(r.discovered)&&r.discovered.every(d=>s.includes(d))),o(a(r.distance)&&a(r.credits)&&a(r.xp)),o(r.paints&&r.races&&r.upgrades&&["metal","gloss","matte"].includes(r.finish));let c=JSON.parse(JSON.stringify(i)),h=!c.distance&&!c.xp&&!c.credits&&c.owned.length===1&&!Object.keys(c.custom).length&&c.paints.vela===No().paints.vela;h&&(c.selected=r.selected,c.finish=r.finish);for(let d of["distance","credits","xp"])c[d]=Math.max(i[d],r[d]);for(let d of["owned","discovered"])c[d]=[...new Set([...i[d],...r[d]])];for(let d of r.owned){let f=r.upgrades[d];if(f){(u=c.upgrades)[d]??(u[d]={});for(let _ of["engine","tires","brakes"]){let m=f[_]??0;o(Number.isInteger(m)&&m>=0&&m<=3),c.upgrades[d][_]=Math.max(c.upgrades[d][_]??0,m)}}r.paints[d]!==void 0&&(o(l(r.paints[d])),(h||!c.paints[d])&&(c.paints[d]=r.paints[d]));let g=r.custom?.[d];if(g){let _={};g.finish!==void 0&&(o(["metal","gloss","matte"].includes(g.finish)),_.finish=g.finish);for(let m of["stripe","rims","caliper"])g[m]!==void 0&&(o(l(g[m])),_[m]=g[m]);for(let m of["wing","vinyl"])g[m]!==void 0&&(o(typeof g[m]=="boolean"),_[m]=g[m]);g.plate!==void 0&&(o(typeof g.plate=="string"&&/^[A-Z0-9 -]{0,8}$/.test(g.plate)),_.plate=g.plate),c.custom[d]={..._,...c.custom[d]}}}for(let d of n){let f=r.races[d];f&&(o(a(f.best)&&f.best>0&&Number.isSafeInteger(f.count)&&f.count>0),c.races[d]={best:Math.min(f.best,c.races[d]?.best??1/0),count:Math.max(f.count,c.races[d]?.count??0)})}return c}function ip(i,e){try{e??(e=localStorage);let t=e.getItem(Ir);if(t){if(JSON.parse(t).v!==1)return!1;e.setItem(Ir+":before-import",t)}return nu(i,e)}catch{return!1}}var Le=i=>document.getElementById(i),Ut,Pt,Nt,Mi,Oo,wn,Ls=new bc,he=tp(),z=qo(gn.find(i=>i.id===he.selected)||gn[0]),pt="menu",an="home",Bo=!1,Tn=0,Ps=0,wc=0,Fo=0,iu=0,Tc=0,su=0,Sc=0,mu=0,Ge=null,Un=null,Ds=[],Ec=0,zo=!1,on=new Set,si=new Set,wt=new Lt(60,1,.1,2200),Ac=new Set,Ln={wet:0},Is=new D,vi=new D,zt=new D,ji={low:{ratio:.65,shadow:!1,far:700,traffic:3},medium:{ratio:1,shadow:!0,far:1100,traffic:6},high:{ratio:1.35,shadow:!0,far:1500,traffic:8},ultra:{ratio:1.7,shadow:!0,far:1900,traffic:10},cinema:{ratio:2,shadow:!0,far:2200,traffic:10}},ko=[],Fv=Nf(),Cc=1,lp=Cf(),cp=Bf(),ou=zf(),Lr=!0,au,lu,cu=-2.24,Vo,ru,Ke=new Ko({create:i=>window.horizonPeer(i),pose:()=>Ru(z,he.paints[z.spec.id]||z.spec.color,Bo||Ln.hour<7||Ln.hour>18),climate:()=>[he.settings.hour,he.settings.weather],toast:ri,refresh(){if(zo)return;let i=document.querySelector("[data-tab=online]");i.classList.toggle("request",Ke.pending.size>0),i.textContent=Ke.pending.size?"Online \xB7 "+Ke.pending.size:"Online";for(let e of["events","garage","profile"])document.querySelector("[data-tab="+e+"]").disabled=Ke.phase!=="idle";document.body.classList.toggle("inRoom",Ke.active),pt==="menu"&&(an==="online"||an==="home")&&Go()},enter(i){he.distance=Math.max(he.distance,z.km),ln(),ru=z,hp(i,[-100,420],[-80,420.6]),ko.forEach(e=>e.visual.root.visible=!1),(pt!=="menu"||an!=="online")&&ii("online")},exit(i){Vo.clear(),Ge=null,Ur(),z=ru,ru=null,oi=!0,Us={...z},Ps=0,zo||(Le("mapDialog").close(),ii("online"),i&&ri(i))},race(i,e){i?gu(i,e):(Ge=null,Ur(),ri("Conducci\xF3n libre"))},snap(i){if(Vo.sync(i,Ke.id),!Ge?.online)return;let e=i.find(t=>t.id===Ke.id);!e||e.at>Ge.checkpoints.length||(e.at!==Ge.at&&(Ge.at=e.at,Ur()),e.finish!==null&&Ge.finish==null&&(Ge.finish=e.finish,ri("Meta \xB7 "+e.finish.toFixed(2)+" s \xB7 Clasificaci\xF3n en Online")))}});function hp(i,e,t){let n=Math.atan2(-(t[0]-e[0]),-(t[1]-e[1])),s=i%2?-2.25:2.25,r=Math.floor((i-1)/2)*5.5;z=qo(z.spec,e[0]+s*Math.cos(n)+r*Math.sin(n),e[1]-s*Math.sin(n)+r*Math.cos(n)),z.yaw=n,Us={...z},Ps=0,oi=!0,Ec=0}function ri(i){Le("toast").textContent=i,Le("toast").classList.add("on"),Tc=3.5}function ln(){Ke.active||(he.distance=Math.max(he.distance,z.km));let i=nu(he);return Le("saveStatus").textContent=i?"Progreso local en este navegador \xB7 Copia de respaldo autom\xE1tica":"No se ha podido guardar. Exporta una copia desde Piloto.",i}function Dr(){Lr=!0;let i=he.custom?.[z.spec.id]||{},e=i.finish??he.finish;Nt.kit.vinyl.visible=i.vinyl??!0,Nt.kit.wing.visible=z.spec.id!=="bruma"&&(i.wing??!0),Nt.kit.ink.color.set(i.stripe||"#161b22"),Nt.rims.color.set(i.rims||"#bbc1c9"),Nt.setPlate(i.plate||"ZUPI"),Nt.caliper.color.set(i.caliper||"#eb3b19"),Nt.paint.color.set(he.paints[z.spec.id]||z.spec.color),Nt.paint.clearcoat=e==="matte"?.08:1,Nt.paint.roughness=e==="matte"?.78:e==="gloss"?.12:.185,Nt.paint.metalness=e==="metal"?.63:.13}function up(){let i=ji[he.settings.quality]||ji.medium;Ut.shadowMap.enabled=i.shadow;let e=["high","ultra","cinema"].includes(he.settings.quality)?2048:1024;Pt.sun.shadow.mapSize.x!==e&&(Pt.sun.shadow.mapSize.set(e,e),Pt.sun.shadow.map?.dispose(),Pt.sun.shadow.map=null),wt.far=i.far,wt.fov=he.settings.fov||60,wt.updateProjectionMatrix(),dp(),Pt.asphalt.needsUpdate=!0}function dp(){Lr=!0;let i=innerWidth,e=innerHeight,t=ji[he.settings.quality]||ji.medium;Ut.setPixelRatio(Math.min(t.ratio*Math.min(devicePixelRatio||1,1.5),Math.sqrt(8294400/(i*e)))),Ut.setSize(i,e,!1),wt.aspect=i/e,wt.fov=(he.settings.fov||60)+Math.max(0,(1-i/e)*36),wt.updateProjectionMatrix(),Mi?.setPixelRatio(Ut.getPixelRatio()),Mi?.setSize(i,e)}function sp(){oi=!0;let i=Ot(z.x,z.z),e=i.seg;z.x=i.x,z.z=i.z,z.y=hn(z.x,z.z)+.72,z.vx=z.vz=z.vy=z.yawV=0,z.yaw=Math.atan2(-(e.bx-e.ax),-(e.bz-e.az)),z.damage=0,Us={...z},wt.position.set(z.x+7,z.y+3,z.z+7),Is.set(z.x,z.y+.5,z.z),ri("Veh\xEDculo recuperado")}function hu(){let i=navigator.getGamepads?.()[0],e=(on.has("KeyD")||on.has("ArrowRight")||si.has("right")?1:0)-(on.has("KeyA")||on.has("ArrowLeft")||si.has("left")?1:0),t=on.has("KeyW")||on.has("ArrowUp")||si.has("gas")?1:0,n=on.has("KeyS")||on.has("ArrowDown")||si.has("brake")?1:0;if(i){let s=i.axes[0]||0,r=he.settings.deadzone??.13;Math.abs(s)>r&&(e=Math.sign(s)*(Math.abs(s)-r)/(1-r)),t=Math.max(t,i.buttons[7]?.value||0),n=Math.max(n,i.buttons[6]?.value||0),i.buttons[9]?.pressed&&!hu.start&&ii(),hu.start=i.buttons[9]?.pressed}return{steer:gt(e*(he.settings.sensitivity||1),-1,1),gas:t,brake:n,handbrake:on.has("Space")||si.has("handbrake")||!!i?.buttons[0]?.pressed,shift:Ac.has("KeyE")?1:Ac.has("KeyQ")?-1:0}}function uu(i){let e=gn.find(n=>n.id===i);if(!e||!he.owned.includes(i))return;let t=z;Pt.scene.remove(Nt.root),Nt.dispose(),z=qo(e,t.x,t.z),z.yaw=t.yaw,z.km=t.km,Nt=Cr(e,he.paints[i]||e.color),Pt.scene.add(Nt.root),Us={...z},he.selected=i,Dr(),ln(),Go()}function Ov(i){let e=gn.find(t=>t.id===i);!e||he.owned.includes(i)||he.credits<e.price||(he.credits-=e.price,he.owned.push(i),ln(),uu(i),ri(e.name+" a\xF1adido a tu colecci\xF3n"))}function gu(i,e=null){if(Ke.phase!=="idle"&&e===null)return;let t=Gt[i.route],n=t.pts[0],s=t.pts[1];z.x=n[0],z.z=n[1],z.y=hn(z.x,z.z)+.72,z.yaw=Math.atan2(-(s[0]-n[0]),-(s[1]-n[1])),z.vx=z.vz=z.vy=0,e!==null&&hp(Ke.id,n,s);let r=Uc(i);Us={...z},wt.position.set(z.x+7,z.y+3,z.z+7),Ge={event:i,time:0,at:1,checkpoints:r,countdown:e===null?3:4,online:e!==null,start:e},$i(),ri(Ge.online?"Carrera privada \xB7 "+i.name:"Salida en 3 segundos"),Ur()}var rp=new ot({color:"#c0f56f",transparent:!0,opacity:.8}),yi;function Ur(){if(yi&&(Pt.scene.remove(yi),yi.traverse(n=>n.geometry?.dispose())),yi=null,!Ge)return;let i=Ge.checkpoints[Ge.at];if(!i)return;yi=new St;for(let n of[-1,1]){let s=new tt(new Hn(.13,.13,7,8),rp);s.position.set(n*7,3.5,0),yi.add(s)}let e=new tt(new dn(14,.14,.14),rp);e.position.y=7,yi.add(e),yi.position.set(i[0],vt(i[0],i[1]),i[1]);let t=Ge.checkpoints[Ge.at-1];yi.rotation.y=Math.atan2(i[0]-t[0],i[1]-t[1]),Pt.scene.add(yi)}function Bv(i){if(!Ge)return;if(Ge.online){let t=(performance.now()-Ge.start)/1e3;Ge.countdown=Math.max(0,-t),Ge.time=Ge.finish??Math.max(0,t);return}if(Ge.countdown>0){Ge.countdown-=i;return}Ge.time+=i;let e=Ge.checkpoints[Ge.at];if(e&&Math.hypot(z.x-e[0],z.z-e[1])<20)if(Ge.at++,Ge.at>=Ge.checkpoints.length){let t=Ge.event,n=he.races[t.id],s=!n,r=n?Math.min(n.best,Ge.time):Ge.time;he.races[t.id]={best:r,count:(n?.count||0)+1};let o=s?t.reward:Math.round(t.reward*.35);he.credits+=o,he.xp+=s?300:100,ri("Meta \xB7 "+Ge.time.toFixed(2)+" s \xB7 +"+o+" CR"),Ge=null,Ur(),ln()}else Ur()}function fp(){for(let i=ko.length;i<(ji[he.settings.quality]||ji.medium).traffic;i++){let e=gn[(i+1)%3],t=Cr(e,["#e2dfd3","#566270","#436a77","#6c5345"][i%4],!0);t.root.scale.setScalar(1),t.root.visible=!1,Pt.scene.add(t.root),ko.push({visual:t,t:i*37,speed:8+i%4*2,pos:new D})}}function zv(i){let e=ji[he.settings.quality]||ji.medium,t=Gt[0].pts;ko.forEach((n,s)=>{if(s>=e.traffic){n.visual.root.visible=!1;return}n.t=(n.t+t.length-1)%(t.length-1);let r=Math.floor(n.t)%(t.length-1),o=t[r],a=t[r+1],l=n.t%1,c=a[0]-o[0],h=a[1]-o[1],u=Math.hypot(c,h),d=2.7,f=o[0]+c*l-h/u*d,g=o[1]+h*l+c/u*d,_=Math.hypot(z.x-(f+c/u*8),z.z-(g+h/u*8))<8;n.t+=(_?0:n.speed)*i/u;let m=hn(f,g)+.72,p=Math.atan((vt(...a)-vt(...o))/u),T={x:f,z:g,y:m,yaw:Math.atan2(-c,-h),pitch:p,slopeF:p,roll:0,speed:_?0:n.speed,steer:0,wheelOffsets:[1,-1,1,-1].map(M=>-.36+M*1.38*Math.sin(p))};n.pos.set(f,m,g);let w=Math.hypot(z.x-f,z.z-g);if(n.visual.root.visible=w<(he.settings.quality==="low"?140:250),n.visual.root.visible&&n.visual.update(T,i,Bo),w<3.6&&pt==="drive"){let M=(z.x-f)/Math.max(.01,w),C=(z.z-g)/Math.max(.01,w);z.x=f+M*3.6,z.z=g+C*3.6,z.vx*=.25,z.vz*=.25,z.damage=Math.min(100,z.damage+2),n.t-=.2}})}function kv(i,e){z.speed>7&&Math.abs(z.slip)>.15&&(Ec+=z.speed*Math.abs(z.slip)*i*8),au.update(z,i,wt,Ln.wet,Or(z.x,z.z),e.handbrake)}var oi=!0,op=new D;function Vv(i){let e=new D(-Math.sin(z.yaw),0,-Math.cos(z.yaw)),t=new D(Math.cos(z.yaw),0,-Math.sin(z.yaw)),n=new D(z.x,z.y,z.z);if(pt==="photo"){oi=!0,wn.enabled=!0,wn.target.copy(n).add(new D(0,-.03,0)),wn.update();return}wn.enabled=!1;let s=pt==="menu"||Tn===5;if(s){let r=.67+Fo*.066;zt.set(z.x+Math.sin(r)*5.35,z.y+.69,z.z+Math.cos(r)*5.35),vi.copy(n).add(new D(0,-.045,0)),pt==="menu"&&an==="home"&&wt.aspect>1.3&&vi.add(new D(-1.11*Math.cos(r),.04,1.11*Math.sin(r)))}else if(Tn<2){let r=(Tn===0?5.81:8.1)+Math.min(.8,z.speed*.016)+Math.max(0,1-wt.aspect)*4.6;zt.copy(n).addScaledVector(e,-r).addScaledVector(t,z.yawV*.47),zt.y+=(Tn===0?1.38:2.86)-Math.sin(z.pitch)*r,vi.copy(n).addScaledVector(e,4.35).y+=(Tn===0?-.51:.15)+4.35*Math.sin(z.pitch)}else Tn===2?(zt.copy(n).addScaledVector(e,1.15).add(new D(0,.39,0)),vi.copy(n).addScaledVector(e,30)):Tn===3?(zt.copy(n).addScaledVector(e,2.4).add(new D(0,.2,0)),vi.copy(n).addScaledVector(e,30)):(zt.copy(n).addScaledVector(t,-.39).addScaledVector(e,-.168).add(new D(0,.318,0)),vi.copy(n).addScaledVector(t,-.39).addScaledVector(e,30).y+=-1.58);if(Tn>=2&&!s)zt.y+=Math.sin(z.pitch)*zt.clone().sub(n).dot(e),vi.y+=Math.sin(z.pitch)*30,wt.position.copy(zt),Is.copy(vi);else{zt.y=Math.max(zt.y,vt(zt.x,zt.z)+.37);for(let r of Ht){if(Math.abs(r.x-z.x)>r.r+12||Math.abs(r.z-z.z)>r.r+12)continue;let o=zt.x-z.x,a=zt.z-z.z,l=gt(((r.x-z.x)*o+(r.z-z.z)*a)/(o*o+a*a||1),0,1);l>.18&&Math.hypot(z.x+l*o-r.x,z.z+l*a-r.z)<r.r+.57&&zt.y<r.y+r.h&&(zt.lerp(n,gt(1.16-l,0,.53)),zt.y=Math.max(zt.y,z.y+1.53))}if(oi)wt.position.copy(zt),Is.copy(vi);else{let r=n.clone().sub(op);wt.position.add(r),Is.add(r),wt.position.lerp(zt,1-Math.exp(-i*8)),Is.lerp(vi,1-Math.exp(-i*12))}}oi=!1,op.copy(n),wt.lookAt(Is)}var Ji=1,Ki={x:0,z:0};function du(i,e=!1){let t=i.getContext("2d"),n=i.width,s=i.height,r=e?.42*Ji:.42,o=e?Ki:z;t.fillStyle="#142e37",t.fillRect(0,0,n,s),t.save(),t.translate(n/2,s/2),t.scale(r,r),t.translate(-o.x,-o.z),t.fillStyle="#425649",t.fillRect(-800,-800,1600,1450),t.fillStyle="#347b8c",t.fillRect(-800,650,1600,150);for(let a of Gt){t.beginPath();for(let l=0;l<a.pts.length;l++){let c=a.pts[l];l?t.lineTo(...c):t.moveTo(...c)}t.lineWidth=a.width+3,t.strokeStyle=a.kind==="dirt"?"#b8a77b":"#b4c6c6",t.stroke()}Ds.length&&(t.beginPath(),Ds.forEach((a,l)=>l?t.lineTo(a.x,a.z):t.moveTo(a.x,a.z)),t.strokeStyle="#c0f56f",t.lineWidth=7,t.stroke());for(let a of li)t.fillStyle=he.discovered.includes(a.id)?"#c0f56f":"#eef0e1",t.beginPath(),t.arc(a.x,a.z,e?9:5,0,7),t.fill(),e&&(t.fillStyle="#fff",t.font="23px Arial",t.fillText(a.name,a.x+15,a.z+8));Ke.active&&Vo.map(t,e,r);for(let a of ko)a.visual.root.visible&&(t.fillStyle="#9bbabc",t.fillRect(a.pos.x-3,a.pos.z-3,6,6));if(Ge){let a=Ge.checkpoints[Ge.at];a&&(t.strokeStyle="#c0f56f",t.lineWidth=4,t.beginPath(),t.arc(a[0],a[1],18,0,7),t.stroke())}Un&&(t.strokeStyle="#c0f56f",t.lineWidth=4,t.beginPath(),t.arc(Un.x,Un.z,12,0,7),t.stroke()),t.save(),t.translate(z.x,z.z),t.rotate(-z.yaw),t.fillStyle="#fff",t.strokeStyle="#183f4e",t.lineWidth=3,t.beginPath(),t.moveTo(0,-14),t.lineTo(-8,9),t.lineTo(0,5),t.lineTo(8,9),t.closePath(),t.fill(),t.stroke(),t.restore(),t.restore()}function fu(){pt!=="photo"&&(pp(),Le("mapDialog").showModal(),Ki={x:0,z:0},Ji=1,du(Le("mapCanvas"),!0))}function pp(){pt="menu",Le("photo").style.display="none",on.clear(),si.clear()}function ii(i="home"){Ke.phase!=="idle"&&["garage","profile","events"].includes(i)&&(i="online"),oi=!0,Le("toast").classList.remove("on"),pp(),Rc(!0),an=i,Go(),Le("menu").open||Le("menu").showModal()}function $i(){oi=!0,Rc(!1),Le("photo").style.display="none",ln(),pt="drive",Le("menu").close(),Le("mapDialog").close(),on.clear(),si.clear(),Ls.start(),an="home"}function pu(){pt="photo",Le("toast").classList.remove("on"),Le("menu").close(),Le("mapDialog").close(),wt.position.set(z.x+4.37,z.y+.81,z.z+3.76),wn.target.set(z.x,z.y,z.z),wn.enabled=!0,Le("photo").style.display="block",Rc(!0)}function Rc(i){for(let e of["brand","top","dash","mapbox","help","touch","race"])Le(e).style.visibility=i?"hidden":""}function Gv(){Ke.active||(he.distance=Math.max(he.distance,z.km));let i=new Blob([JSON.stringify(he,null,2)],{type:"application/json"}),e=document.createElement("a");e.href=URL.createObjectURL(i),e.download="ZUPI-Horizon-progreso.json",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),1e3)}function ke(i,e,t,n){let s=document.createElement(i);return e!=null&&(s.textContent=e),n&&(s.className=n),t.appendChild(s),s}function rn(i,e,t,n=!1){let s=ke("button",i,e,n?"primary":"");return s.onclick=t,s}function mp(){let i=he.settings.quality==="low";for(let e of document.querySelectorAll("#panel [data-graphics]"))e.disabled=i||e.dataset.graphics==="film"&&!he.settings.cinematic}function $t(i,e,t,n){let s=ke("label",i,Le("panel"),"setting"),r=ke(t==="select"?"select":"input",null,s);if(t==="select")for(let[o,a]of n){let l=ke("option",a,r);l.value=o}else r.type=t;if(t==="range"&&(r.min=n[0],r.max=n[1],r.step=n[2],e==="renderScale"||e==="detailStrength")){let o=ke("output",null,s);r.oninput=()=>o.textContent=Math.round(+r.value*100)+" %"}t==="checkbox"?r.checked=!!he.settings[e]:r.value=he.settings[e],["reflections","wetReflections","cinematic"].includes(e)&&(r.dataset.graphics="lighting"),["contactShadows","sunRays","renderScale","detailStrength","adaptiveFps"].includes(e)&&(r.dataset.graphics="film"),r.dataset.key=e,r.oninput?.(),r.onchange=()=>{if(he.settings[e]=t==="checkbox"?r.checked:t==="range"?+r.value:r.value,e==="quality"&&(he.settings.customQuality=!0,fp()),(e==="quality"||e==="fov")&&up(),(e==="quality"||e==="cinematic")&&mp(),e==="weather"||e==="hour")for(let o of document.querySelectorAll(".looks button"))o.setAttribute("aria-pressed","false");ln()}}function Go(){let i=Le("panel");if(Le("menu").dataset.page=an,i.replaceChildren(),document.querySelectorAll("#tabs button").forEach(e=>e.classList.toggle("active",e.dataset.tab===an)),an==="home"){ke("h2",z.spec.name,i),ke("p",z.spec.desc+" \xB7 "+z.spec.power+" kW",i);let e=ke("div",null,i,"actions");rn("SALIR A CONDUCIR",e,$i,!0),rn("Modo fotograf\xEDa",e,pu),rn("Mapa de la regi\xF3n",e,fu),window.horizonPeer&&rn(Ke.active?"VER SALA \xB7 "+Ke.total+"/8":"JUGAR ONLINE",e,()=>ii("online")),ke("p",Ke.active?"Sala privada \xB7 Sin premios individuales":"Individual \xB7 4 contrarrelojes \xB7 Progreso local",i)}if(an==="online"&&Lf(Ke,i,{el:ke,button:rn,closeMenu:$i,blocked:!!Ge&&!Ke.active}),an==="events"){ke("h2","Corre por \xC1mbar",i);let e=ke("div",null,i,"cards");for(let t of Ui){let n=ke("div",null,e,"card");ke("h3",t.name,n),ke("small",t.id==="rally"?"TIERRA \xB7 CONTRARRELOJ":"ASFALTO \xB7 CONTRARRELOJ",n),ke("p",(he.races[t.id]?"Mejor tiempo "+he.races[t.id].best.toFixed(2)+" s":"Primera victoria +"+t.reward+" CR")+" \xB7 Pasa por todos los puntos de control.",n),rn("Participar",n,()=>gu(t),!0)}}if(an==="garage"){let e=ke("div",null,i,"studioTitle");ke("h2",z.spec.name,e),ke("span",he.credits+" CR",e),ke("small",z.spec.desc+"  \xB7  "+z.spec.power+" kW  /  "+z.spec.mass+" kg",i,"spec");let t=ke("label","Girar c\xE1mara",i,"setting"),n=ke("input",null,t);n.type="range",n.min=-180,n.max=180,n.step=1,n.value=Math.round(cu*180/Math.PI),n.oninput=()=>{cu=Number(n.value)*Math.PI/180,Lr=!0};let s=ke("details",null,i);ke("summary","Colecci\xF3n y concesionario",s);let r=ke("div",null,s,"cards");for(let m of gn){let p=ke("div",null,r,"card");ke("h3",m.name,p),ke("small",m.desc,p),ke("p",m.power+" kW \xB7 "+m.mass+" kg",p);let T=he.owned.includes(m.id),w=rn(z.spec.id===m.id?"Seleccionado":T?"Conducir":m.price+" CR",p,()=>T?uu(m.id):Ov(m.id));w.disabled=z.spec.id===m.id||!T&&he.credits<m.price}let o=he.custom[z.spec.id]||{},a=ke("label","Pintura",i,"setting"),l=ke("input",null,a);l.type="color",l.value=he.paints[z.spec.id]||z.spec.color,l.oninput=()=>{he.paints[z.spec.id]=l.value,Dr()},l.onchange=ln;let c=ke("label","Acabado",i,"setting"),h=ke("select",null,c);for(let[m,p]of[["metal","Metalizado"],["gloss","Brillante"],["matte","Mate"]]){let T=ke("option",p,h);T.value=m}h.value=o.finish??he.finish,h.onchange=()=>{he.custom[z.spec.id]=o,o.finish=h.value,Dr(),ln()};for(let[m,p,T]of[["vinyl","Dorsal y franjas",!0],["stripe","Color de franjas","#161b22"],["rims","Llantas","#bbc1c9"],["caliper","Pinzas de freno","#eb3b19"],["wing","Aler\xF3n de carbono",!0]]){if(m==="wing"&&z.spec.id==="bruma")continue;let w=ke("label",p,i,"setting"),M=ke("input",null,w),C=typeof T=="boolean";M.type=C?"checkbox":"color",M.dataset.part=m,M[C?"checked":"value"]=o[m]??T,m==="stripe"&&(M.disabled=o.vinyl===!1),M.oninput=()=>{he.custom[z.spec.id]=o,o[m]=C?M.checked:M.value,m==="vinyl"&&(i.querySelector("[data-part=stripe]").disabled=!M.checked),Dr()},M.onchange=ln}let u=ke("label","Matr\xEDcula",i,"setting"),d=ke("input",null,u);d.type="text",d.maxLength=8,d.autocomplete="off",d.placeholder="ZUPI",d.value=o.plate||"",d.oninput=()=>{d.value=d.value.toUpperCase().replace(/[^A-Z0-9 -]/g,"").slice(0,8),he.custom[z.spec.id]=o,o.plate=d.value.trim(),Dr()},d.onchange=ln;let f=ke("details",null,i);ke("summary","Mejoras mec\xE1nicas",f);let g=he.upgrades[z.spec.id]||{};for(let[m,p]of[["engine","Potencia"],["tires","Neum\xE1ticos"],["brakes","Frenos"]]){let T=g[m]||0,w=ke("div",p+" \xB7 Nivel "+T+"/3",f,"setting"),M=700*(T+1),C=rn(T>=3?"M\xE1ximo":M+" CR",w,()=>{var R,S;he.credits<M||T>=3||(he.credits-=M,(R=he.upgrades)[S=z.spec.id]??(R[S]={}),he.upgrades[z.spec.id][m]=T+1,ln(),Go())});C.disabled=T>=3||he.credits<M}let _=ke("div",null,i,"actions");rn("Conducir",_,$i,!0),rn("Foto en carretera",_,pu)}if(an==="settings"){ke("h2","A tu medida",i),$t("Calidad gr\xE1fica","quality","select",[["low","Bajo"],["medium","Medio"],["high","Alto"],["ultra","Ultra"],["cinema","Cinem\xE1tico"]]);let e=ke("div",null,i,"looks");for(let[t,n,s]of[["Mediod\xEDa",13,"clear"],["Atardecer",17.2,"clear"],["Lluvia",17.2,"rain"],["Noche",21,"clear"]]){let r=rn(t,e,()=>{he.settings.hour=n,he.settings.weather=s,i.querySelector("[data-key=hour]").value=n,i.querySelector("[data-key=weather]").value=s;for(let o of e.children)o.setAttribute("aria-pressed",String(o===r));ln()});r.setAttribute("aria-pressed",String(he.settings.hour===n&&he.settings.weather===s))}if($t("Campo de visi\xF3n","fov","range",[45,90,1]),$t("Reflejos del coche \xB7 Medio o superior","reflections","checkbox"),$t("Reflejos en la lluvia \xB7 Medio o superior","wetReflections","checkbox"),$t("Realismo cinematogr\xE1fico \xB7 Medio o superior","cinematic","checkbox"),$t("Resoluci\xF3n din\xE1mica \xB7 Cine","adaptiveFps","select",[["0","Fija"],["30","Objetivo 30 FPS"],["60","Objetivo 60 FPS"],["120","Objetivo 120 FPS"],["144","Objetivo 144 FPS"]]),$t("Escala m\xE1xima \xB7 Cine","renderScale","range",[.55,1,.05]),$t("Nitidez \xB7 Cine","detailStrength","range",[0,1,.05]),$t("Sombras de contacto \xB7 Cine","contactShadows","checkbox"),$t("Rayos solares \xB7 Cine","sunRays","checkbox"),mp(),$t("Bloom","bloom","checkbox"),$t("Sonido","volume","range",[0,1,.05]),$t("Radio original","radio","range",[0,1,.05]),$t("Hora del d\xEDa","hour","range",[0,23.9,.1]),$t("Clima","weather","select",[["clear","Despejado"],["rain","Lluvia / asfalto mojado"]]),Ke.active&&!Ke.host){for(let t of i.querySelectorAll(".looks button,[data-key=weather],[data-key=hour]"))t.disabled=!0;ke("p","El anfitri\xF3n elige la hora y el clima de la sala.",i)}for(let[t,n]of[["abs","ABS"],["traction","Control de tracci\xF3n"],["stability","Control de estabilidad"],["manual","Cambio manual"],["fps","Mostrar FPS"]])$t(n,t,"checkbox");$t("Sensibilidad","sensitivity","range",[.4,1.5,.05]),$t("Zona muerta del mando","deadzone","range",[.05,.35,.01]),ke("p","WASD / flechas conducir \xB7 Espacio freno de mano \xB7 C c\xE1maras \xB7 M mapa \xB7 R recuperar \xB7 L luces \xB7 Esc pausa \xB7 Q/E marchas. Mando con gatillos y joystick. La calidad recomendada inicial es Medio.",i)}if(an==="profile"){ke("h2","Tu viaje",i);let e=ke("div",null,i,"cards");for(let[o,a]of[[he.credits+" CR","Cr\xE9ditos"],["Nv. "+(1+Math.floor(he.xp/500)),"Nivel"],[he.discovered.length+"/"+li.length,"Lugares descubiertos"],[Math.max(he.distance,z.km).toFixed(2)+" km","Distancia"]]){let l=ke("div",null,e,"card");ke("b",o,l,"stat"),ke("p",a,l)}let t=ke("div",null,i,"actions");rn("Exportar progreso",t,Gv);let n=ke("input",null,t);n.type="file",n.accept="application/json,.json",n.hidden=!0;let s=rn("Importar progreso",t,()=>n.click());s.disabled=!!Ge;let r=ke("p",Ge?"Termina la carrera antes de importar.":"Al importar se conservan los coches y las mejores marcas de ambas partidas. Se mantiene el saldo m\xE1s alto.",i);r.setAttribute("role","status"),n.onchange=async()=>{let o=n.files[0];if(n.value="",!!o)try{if(o.size>131072)throw Error();let a=await o.text();if(!r.isConnected||Ge||pt!=="menu")return;let l=np({...he,distance:Math.max(he.distance,z.km)},a,gn.map(h=>h.id),Ui.map(h=>h.id),li.map(h=>h.id));r.replaceChildren(),ke("span","Tras combinar \xB7 "+l.owned.length+" coches \xB7 "+l.credits+" CR \xB7 "+l.distance.toFixed(2)+" km ",r);let c=rn("Combinar partidas",r,()=>{if(!ip(l)){r.textContent="No se pudo guardar la copia. La partida actual sigue intacta.";return}he=l,z.km=l.distance,uu(l.selected),Le("saveStatus").textContent="Progreso combinado en este navegador."},!0);c.dataset.action="import"}catch{r.textContent="Archivo incompatible. Selecciona una copia JSON exportada desde Piloto."}},rn("Reparar veh\xEDculo \xB7 gratis",t,()=>{z.damage=0,ri("Veh\xEDculo reparado")}),ke("p","Este piloto es local a este navegador. ZUPI a\xFAn no dispone de un servidor de cuentas y recompensas conectado a Horizon. Las salas online son independientes del progreso individual.",i)}}function Hv(){Le("speed").textContent=Math.round(z.speed*3.6),Le("gear").textContent=z.reverse?"R":z.gear,Le("rpm").style.width=Math.min(100,z.rpm/z.spec.redline*100)+"%",Le("bank").textContent=Ke.active?Ke.pending.size?"SOLICITUD \xB7 PAUSA \u2192 ONLINE":"P"+Ke.id+" \xB7 "+Ke.total+"/8"+(Ke.host?" \xB7 HOST":Ke.ping!=null?" \xB7 "+Ke.ping+" ms":""):he.credits.toLocaleString("es-ES")+" CR",Le("eventName").textContent=Ge?Ge.event.name.toUpperCase():"CONDUCCI\xD3N LIBRE";let i={asphalt:"ASFALTO",grass:"HIERBA",dirt:"TIERRA",sand:"ARENA"};if(Le("surface").textContent=(i[Or(z.x,z.z)]||"CAMINO")+(Ln.wet>.3?" \xB7 MOJADO":""),Le("driveInfo").textContent=[he.settings.abs?"ABS":"",he.settings.traction?"TCS":"",he.settings.stability?"ESC":"",Ec>0?"DRIFT "+Math.floor(Ec):"",z.damage>1?"DA\xD1OS "+Math.round(z.damage)+"%":"",he.settings.fps?mu+" FPS":"",he.settings.fps&&he.settings.cinematic&&he.settings.quality!=="low"?Math.round(Cc*100)+" %":""].filter(Boolean).join(" \xB7 "),Ge){if(Le("raceLabel").textContent=Ge.countdown>0?"SALIDA":"CONTRARRELOJ",Le("raceTime").textContent=Ge.countdown>0?Math.ceil(Ge.countdown):Ge.time.toFixed(2)+" s",Le("raceCheck").textContent=Math.min(Ge.at,Ge.checkpoints.length-1)+" / "+(Ge.checkpoints.length-1),Ge.online&&Ge.countdown<=0){let t=$o(Ke.board).findIndex(n=>n.id===Ke.id)+1;Le("raceLabel").textContent=(Ge.finish!=null?"META":"ONLINE")+" \xB7 "+t+"\xBA / "+Ke.total}}else Le("raceLabel").textContent="",Le("raceTime").textContent="",Le("raceCheck").textContent="";let e=li.reduce((t,n)=>Math.hypot(t.x-z.x,t.z-z.z)<Math.hypot(n.x-z.x,n.z-z.z)?t:n);Le("place").textContent=Un?"DESTINO \xB7 "+Math.round(Math.hypot(z.x-Un.x,z.z-Un.z))+" m":e.name.toUpperCase()}var Us;function Wv(i){if(zo)return;requestAnimationFrame(_p);let e=(i-wc)/1e3||.016,t=Math.min(.06,e);wc=i,Fo+=t,Cc=Fv.sample(e,he.settings,pt==="drive"),su++,Sc+=e,Sc>.8&&(mu=Math.round(su/Sc),su=Sc=0),Ut.info.reset();let n=hu(),s=Us||{...z};if(pt==="drive"){Ps+=t;let l=0;for(;Ps>=Br&&l++<8;)s={...z},z.braking=n.brake>.1,z.reverse=n.brake>.1&&z.vx*-Math.sin(z.yaw)+z.vz*-Math.cos(z.yaw)<0,Ge?.countdown>0&&(n.gas=0,n.brake=1),Eu(z,n,Br,{locked:Ge?.countdown>0,assist:he.settings,upgrades:he.upgrades[z.spec.id],wet:Ln.wet}),n.shift=0,Ps-=Br;if(Us=s,Bv(t),Ke.active||zv(t),kv(t,n),!Ke.active)for(let c of li)!he.discovered.includes(c.id)&&Math.hypot(z.x-c.x,z.z-c.z)<28&&(he.discovered.push(c.id),he.credits+=250,he.xp+=100,ri(c.name+" descubierto \xB7 +250 CR"),ln());iu+=t,iu>12&&(ln(),iu=0)}else Ps=0;if(Ac.clear(),pt==="menu"&&an==="garage"){wn.enabled=!1,lu??(lu=kf()),ou.weight.value=0,Nt.cabin.glints.visible=Nt.cabin.mirrorBody.visible=!1,Lr&&(lu.render(Ut,Nt,z,cu),Lr=!1),Ls.update(z,n,he.settings,!0,t);return}Lr=!0,Vv(t),Ln=Pt.update(z,Fo,Ke.weather?{...he.settings,...Ke.weather}:he.settings,t),Ke.active&&Vo.update(t,z);let r=pt==="drive"?Ps/Br:1,o={...z,x:s.x+(z.x-s.x)*r,y:s.y+(z.y-s.y)*r,z:s.z+(z.z-s.z)*r};o.interior=pt==="drive"&&Tn===4;let a=o.interior&&wt.aspect>1.45&&wt.fov>=56;document.body.classList.contains("cockpit")!==a&&document.body.classList.toggle("cockpit",a),o.hour=Ln.hour,o.route=Ds,o.destination=Un,Nt.update(o,pt==="drive"?t:0,Bo||Ln.hour<7||Ln.hour>18),ou.update(Ut,Pt,Nt,o,he.settings,Fo,Ln,pt==="photo"),cp.update(Ut,Pt,wt,o,he.settings.wetReflections?Ln.wet:0,he.settings.quality,Fo),lp.update(Ut,Pt.scene,o,Nt.cabin,o.interior&&he.settings.quality!=="low",t),Ls.update(z,n,he.settings,pt!=="drive",t),gp(),Tc>0&&(Tc-=t,Tc<=0&&Le("toast").classList.remove("on")),Hv(),(!a||innerWidth<900||!matchMedia("(pointer:fine)").matches)&&du(Le("mini")),Le("mapDialog").open&&du(Le("mapCanvas"),!0)}function gp(){if(he.settings.quality!=="low"&&he.settings.cinematic){Oo??(Oo=Ff(Ut)),Oo.render(Pt,wt,he.settings,Ln,pt==="drive"?Cc:he.settings.renderScale);return}Oo?.release(),he.settings.bloom?(Mi||(Mi=new vc(Ut),Mi.addPass(new yc(Pt.scene,wt)),Mi.addPass(new Pr(new pe(innerWidth,innerHeight),.25,.5,.86)),Mi.addPass(new Mc)),Mi.render()):Ut.render(Pt.scene,wt)}async function Xv(){try{Ut=new cc({canvas:Le("view"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0}),Ut.info.autoReset=!1,Ut.outputColorSpace=Rt,Ut.toneMapping=vr,Ut.toneMappingExposure=.94,Ut.shadowMap.type=ol;let i=Ut.getContext(),e=i.getExtension("WEBGL_debug_renderer_info"),t=e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):"";!he.settings.customQuality&&(/swiftshader|llvmpipe|software/i.test(t)||matchMedia("(pointer:coarse)").matches)&&(he.settings.quality="low"),Pt=await Qf(Ut,wt,he.settings),Vo=Uf(Pt.scene),au=ep(Pt.scene),Nt=Cr(z.spec,he.paints[z.spec.id]),Pt.scene.add(Nt.root),z.km=he.distance,z.yaw=-Math.PI/2,wn=new gc(wt,Le("view")),wn.minDistance=2.84,wn.enablePan=!1,wn.maxDistance=18,wn.maxPolarAngle=Math.PI*.48,wn.enableDamping=!0,wt.position.set(z.x+7,z.y+3,z.z+8),Is.set(z.x,z.y,z.z),Pt.update(z,0,he.settings,.016),fp(),up(),Dr(),window.addEventListener("resize",dp),window.addEventListener("keydown",r=>{if(!r.target.closest("input,select,textarea")&&(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(r.code)&&r.preventDefault(),on.has(r.code)||Ac.add(r.code),on.add(r.code),!r.repeat)){if(r.code==="Escape"){if(r.preventDefault(),Le("mapDialog").open){Le("mapClose").click();return}pt==="photo"?ap():pt==="drive"?ii():$i()}r.code==="KeyC"&&pt==="drive"&&(Tn=(Tn+1)%6,oi=!0,ri(["C\xE1mara cercana","C\xE1mara lejana","Cap\xF3","Parachoques","Interior","Cinem\xE1tica"][Tn])),r.code==="KeyM"&&fu(),r.code==="KeyR"&&pt==="drive"&&sp(),r.code==="KeyL"&&(Bo=!Bo)}}),window.addEventListener("keyup",r=>on.delete(r.code)),window.addEventListener("blur",()=>{on.clear(),si.clear(),pt==="drive"&&ii()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(on.clear(),si.clear(),ln(),pt==="drive"&&ii()),wc=performance.now()}),window.addEventListener("pagehide",()=>{Ke.phase!=="idle"&&Ke.leave(),ln()}),document.querySelectorAll("[data-touch]").forEach(r=>{r.addEventListener("pointerdown",o=>{o.preventDefault(),r.setPointerCapture(o.pointerId),si.add(r.dataset.touch),Ls.start()});for(let o of["pointerup","pointercancel","lostpointercapture"])r.addEventListener(o,()=>si.delete(r.dataset.touch))}),Le("touchCamera").onclick=()=>{Tn=(Tn+1)%6,oi=!0},Le("touchMap").onclick=fu,Le("pause").onclick=()=>ii(),Le("close").onclick=$i,Le("menu").addEventListener("cancel",r=>{r.preventDefault(),$i()}),document.querySelectorAll("[data-tab]").forEach(r=>r.onclick=()=>{an=r.dataset.tab,Go()}),Le("mapClose").onclick=()=>{Le("mapDialog").close(),Le("menu").open||(pt="drive")},Le("mapDialog").addEventListener("cancel",r=>{r.preventDefault(),Le("mapClose").click()});let n=Le("mapCanvas"),s;n.onpointerdown=r=>{s={x:r.clientX,y:r.clientY,px:Ki.x,pz:Ki.z},n.setPointerCapture(r.pointerId)},n.onpointermove=r=>{if(!s)return;let o=n.getBoundingClientRect();Ki.x=s.px-(r.clientX-s.x)*n.width/o.width/(.42*Ji),Ki.z=s.pz-(r.clientY-s.y)*n.height/o.height/(.42*Ji)},n.onpointerup=r=>{if(s){if(Math.hypot(r.clientX-s.x,r.clientY-s.y)<6){let o=n.getBoundingClientRect();Un={x:((r.clientX-o.left)*n.width/o.width-n.width/2)/(.42*Ji)+Ki.x,z:((r.clientY-o.top)*n.height/o.height-n.height/2)/(.42*Ji)+Ki.z},Un.x=gt(Un.x,-760,760),Un.z=gt(Un.z,-650,650),Ds=wu(z,Un),Le("mapNote").textContent="Itinerario calculado \xB7 "+Math.round(Ds.reduce((a,l,c)=>c?a+Math.hypot(l.x-Ds[c-1].x,l.z-Ds[c-1].z):0,0))+" m por carretera"}s=null}},n.onwheel=r=>{r.preventDefault(),Ji=gt(Ji*(r.deltaY>0?.85:1.15),.6,4)},n.onpointercancel=()=>s=null,Le("photoExit").onclick=ap,Le("photoSave").onclick=()=>{gp(),Le("view").toBlob(r=>{if(!r)return;let o=document.createElement("a");o.href=URL.createObjectURL(r),o.download="ZUPI-Horizon-foto.png",o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),1e3)})},window.addEventListener("message",r=>{r.origin!==location.origin||!r.data?.zupiHorizon||(r.data.type==="pause"&&pt==="drive"&&ii(),r.data.type==="resume"&&$i(),r.data.type==="dispose"&&(zo=!0,Ke.leave(),Ls.dispose(),lu?.dispose(),cp.dispose(),ou.dispose(),lp.dispose(),au.dispose(),Pt.dispose(),Nt.dispose(),Mi?.passes.forEach(o=>o.dispose()),Oo?.dispose(),Mi?.dispose(),Ut.dispose()))}),Le("loading").style.display="none",ii(),wc=performance.now(),requestAnimationFrame(_p),window.__horizon={renderer:t,car:z,getCar:()=>z,online:()=>({phase:Ke.phase,id:Ke.id,count:Ke.total,ping:Ke.ping,event:Ke.event?.id,rows:Ke.board.map(r=>({id:r.id,x:r.a[2],z:r.a[4],at:r.at,finish:r.finish}))}),getData:()=>he,scene:Pt.scene,stats:()=>({fps:mu,sectors:Ln.sectors,sceneScale:Oo&&he.settings.cinematic&&he.settings.quality!=="low"?Cc:1,calls:Ut.info.render.calls,triangles:Ut.info.render.triangles}),startEvent:gu,reset:sp,openMenu:ii,photoMode:pu}}catch(i){Le("loading").style.display="none",Le("fatal").hidden=!1;let e=Le("fatal");/webgl|context/i.test(i.message)?(ke("h2","Horizon necesita WebGL 2",e),ke("p","Este navegador no ha podido iniciar los gr\xE1ficos 3D. Prueba con la aceleraci\xF3n gr\xE1fica activada o con otro navegador compatible.",e),rn("Reintentar",e,()=>location.reload(),!0)):e.textContent="Horizon no puede iniciarse en este navegador. "+i.message,console.error(i)}}function _p(i){try{Wv(i)}catch(e){zo=!0,Ls.dispose(),Le("fatal").hidden=!1,Le("fatal").textContent="No se ha podido continuar. Recarga para recuperar el \xFAltimo guardado. "+e.message,console.error(e)}}function ap(){oi=!0,pt="drive",Le("photo").style.display="none",Rc(!1),wn.enabled=!1,Ls.start()}Xv();})();
