export const SIZE=1600, TILE=160, clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const routes=[
 {name:'Costa de Ámbar',width:13,kind:'asphalt',pts:[[-580,300],[-400,380],[-100,420],[240,400],[520,270],[580,20],[510,-170],[300,-240],[30,-180],[-210,-80],[-430,70],[-580,300]]},
 {name:'Puerto del Sol',width:11,kind:'asphalt',pts:[[-400,380],[-400,170],[-210,-80]]},
 {name:'Sierra Clara',width:10,kind:'asphalt',pts:[[30,-180],[-30,-330],[130,-460],[310,-540],[440,-420],[300,-240]]},
 {name:'Rally de los olivos',width:9,kind:'dirt',pts:[[-430,70],[-550,-100],[-470,-310],[-280,-440],[-30,-330]]},
 {name:'Paseo del puerto',width:12,kind:'asphalt',pts:[[-100,420],[-80,580],[130,600],[240,400]]}
];
function smooth(pts){
 let result=[];
 for(let i=0;i<pts.length-1;i++){
 let a=pts[Math.max(0,i-1)],b=pts[i],c=pts[i+1],d=pts[Math.min(pts.length-1,i+2)];
 const count=Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/8);
 for(let j=0;j<count;j++){let t=j/count,t2=t*t,t3=t2*t;
 result.push([0,1].map(k=>.5*((2*b[k])+(-a[k]+c[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t2+(-a[k]+3*b[k]-3*c[k]+d[k])*t3)))}
 }
 result.push(pts.at(-1));return result
}
export const roads=routes.map(r=>({...r,pts:smooth(r.pts)}));
export const segments=roads.flatMap((r,ri)=>r.pts.slice(1).map((p,i)=>{const a=r.pts[i],dx=p[0]-a[0],dz=p[1]-a[1];return {ax:a[0],az:a[1],bx:p[0],bz:p[1],len2:dx*dx+dz*dz,width:r.width,kind:r.kind,route:ri}}));
export function nearest(x,z){let best={distance:Infinity};for(const s of segments){const t=clamp(((x-s.ax)*(s.bx-s.ax)+(z-s.az)*(s.bz-s.az))/s.len2,0,1),px=s.ax+(s.bx-s.ax)*t,pz=s.az+(s.bz-s.az)*t,d=Math.hypot(x-px,z-pz);if(d<best.distance)best={distance:d,x:px,z:pz,t,seg:s}}return best}
export function rawHeight(x,z){
 const mountain=68*Math.exp(-((x-210)**2/160000+(z+450)**2/30000));
 const hills=4+3.2*Math.sin(x*.006)*Math.cos(z*.004)+1.4*Math.sin(z*.019+x*.008);
 const coast=clamp((720-z)/130,0,1);
 return (hills+mountain)*coast-1.6*(1-coast)
}
export function height(x,z){const r=nearest(x,z),d=r.distance-r.seg.width*.5;
 let h=rawHeight(x,z),rh=rawHeight(r.x,r.z);const t=clamp((d-1)/13,0,1);const blend=t*t*(3-2*t);
 return rh*(1-blend)+h*blend
}
export function surface(x,z){const r=nearest(x,z);return r.distance<r.seg.width*.5+1?r.seg.kind:z>650?'sand':'grass'}
export const obstacles=[];
export const POI=[
 {id:'festival',name:'Festival Ámbar',x:-105,z:430},
 {id:'mirador',name:'Mirador de Sierra Clara',x:308,z:-540},
 {id:'puerto',name:'Puerto del Sol',x:120,z:600},
 {id:'olivos',name:'Valle de los Olivos',x:-470,z:-310},
 {id:'pueblo',name:'Villa Clara',x:-400,z:180}
];
export const events=[
 {id:'coast',name:'Costa de Ámbar',type:'sprint',route:0,reverse:false,reward:1500},
 {id:'sierra',name:'Ascenso a Sierra Clara',type:'sprint',route:2,reverse:false,reward:1900},
 {id:'rally',name:'Rally de los Olivos',type:'sprint',route:3,reverse:false,reward:1800},
 {id:'port',name:'Contrarreloj del Puerto',type:'sprint',route:4,reverse:false,reward:1100}
];
export function graph(){
 let nodes=[],edges=[];for(const road of roads){let row=[];for(const p of road.pts){let id=nodes.findIndex(n=>Math.hypot(n.x-p[0],n.z-p[1])<2);if(id<0){id=nodes.length;nodes.push({x:p[0],z:p[1]});edges.push([])}row.push(id)}
 for(let j=1;j<row.length;j++){let a=row[j-1],b=row[j],d=Math.hypot(nodes[a].x-nodes[b].x,nodes[a].z-nodes[b].z);edges[a].push([b,d]);edges[b].push([a,d])}
 }return {nodes,edges}
}
const network=graph();
export function gps(from,to){
 const near=p=>network.nodes.reduce((a,n,i)=>Math.hypot(n.x-p.x,n.z-p.z)<Math.hypot(network.nodes[a].x-p.x,network.nodes[a].z-p.z)?i:a,0);
 const start=near(from),goal=near(to),d=network.nodes.map(()=>Infinity),prev=[],visited=new Set();d[start]=0;
 for(let count=0;count<d.length;count++){let at=-1;for(let i=0;i<d.length;i++)if(!visited.has(i)&&(at<0||d[i]<d[at]))at=i;if(at<0||!Number.isFinite(d[at])||at===goal)break;visited.add(at);
 for(const [next,w]of network.edges[at])if(d[next]>d[at]+w){d[next]=d[at]+w;prev[next]=at}
 }let chain=[goal];while(chain[0]!==start&&prev[chain[0]]!==undefined)chain.unshift(prev[chain[0]]);return chain.map(i=>network.nodes[i])
}
