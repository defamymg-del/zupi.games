(()=>{var zp=Object.defineProperty;var Bp=(r,e,t)=>e in r?zp(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var ee=(r,e,t)=>Bp(r,typeof e!="symbol"?e+"":e,t);var Ic=window.__ZUPI_ENGINE,jh=Ic.createInput,Zh=Ic.gamepads,wy=Ic.createUI;var Lc=window.__ZUPI_ENGINE,Ey=Lc.createInput,Ay=Lc.gamepads,Jh=Lc.createUI;var Gf=0,du=1,Vf=2;var Fs=1,Wf=2,Cr=3,Yn=0,Rn=1,an=2,Ki=0,Pr=1,zn=2,pu=3,mu=4,ml=5;var Ds=100,qf=101,Xf=102,Yf=103,Kf=104,$f=200,gl=201,jf=202,Zf=203,gu=204,Bo=205,Jf=206,Qf=207,ed=208,td=209,nd=210,id=211,sd=212,rd=213,od=214,Va=0,Wa=1,qa=2,pr=3,Xa=4,Ya=5,Ka=6,$a=7,xu=0,ad=1,ld=2,Kn=0,vu=1,yu=2,_u=3,bu=4,Mu=5,Su=6,wu=7,su="attached",cd="detached",Tu=300,Us=301,Ir=302,xl=303,vl=304,ii=1e3,Wn=1001,mr=1002,$t=1003,yl=1004;var Os=1005;var Vt=1006,Lr=1007;var yn=1008;var Ln=1009,Eu=1010,Au=1011,Nr=1012,_l=1013,Bn=1014,Hn=1015,tn=1016,bl=1017,Ml=1018,ks=1020,Ru=35902,Cu=35899,Pu=1021,Iu=1022,Nn=1023,Bi=1026,$i=1027,Sl=1028,wl=1029,hs=1030,Tl=1031;var El=1033,Ho=33776,Go=33777,Vo=33778,Wo=33779,Al=35840,Rl=35841,Cl=35842,Pl=35843,Il=36196,Ll=37492,Nl=37496,Fl=37488,Dl=37489,qo=37490,Ul=37491,Ol=37808,kl=37809,zl=37810,Bl=37811,Hl=37812,Gl=37813,Vl=37814,Wl=37815,ql=37816,Xl=37817,Yl=37818,Kl=37819,$l=37820,jl=37821,Zl=36492,Jl=36494,Ql=36495,ec=36283,tc=36284,Xo=36285,nc=36286,ic=2200,ud=2201,hd=2202,Ts=2300,Es=2301,Ha=2302,ru=2303,Ms=2400,Ss=2401,ho=2402,sc=2500,fd=2501,Lu=0,Yo=1,Fr=2,dd=3200;var rc=0,pd=1,$n="",Bt="srgb",Tn="srgb-linear",fo="linear",At="srgb";var Ga=7680;var md=519,gd=512,xd=513,vd=514,Nu=515,yd=516,_d=517,Fu=518,Du=519,Uu=35044,Ko=35048;var Ou="300 es",qn=2e3,gr=2001;function Hp(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Gp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function xr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function bd(){let r=xr("canvas");return r.style.display="block",r}var Qh={},vr=null;function po(...r){let e="THREE."+r.shift();vr?vr("log",e,...r):console.log(e,...r)}function Md(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ge(...r){r=Md(r);let e="THREE."+r.shift();if(vr)vr("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function je(...r){r=Md(r);let e="THREE."+r.shift();if(vr)vr("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function ws(...r){let e=r.join(" ");e in Qh||(Qh[e]=!0,Ge(...r))}function Sd(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var wd={[Va]:Va,[qa]:Ka,[Xa]:Xa,[pr]:Ya,[Wa]:Wa,[Ka]:qa,[$a]:$a,[Ya]:pr},si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ef=1234567,co=Math.PI/180,As=180/Math.PI;function vi(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[r&255]+gn[r>>8&255]+gn[r>>16&255]+gn[r>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function ht(r,e,t){return Math.max(e,Math.min(t,r))}function ku(r,e){return(r%e+e)%e}function Vp(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Wp(r,e,t){return r!==e?(t-r)/(e-r):0}function uo(r,e,t){return(1-t)*r+t*e}function qp(r,e,t,n){return uo(r,e,1-Math.exp(-t*n))}function Xp(r,e=1){return e-Math.abs(ku(r,e*2)-e)}function Yp(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Kp(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function $p(r,e){return r+Math.floor(Math.random()*(e-r+1))}function jp(r,e){return r+Math.random()*(e-r)}function Zp(r){return r*(.5-Math.random())}function Jp(r){r!==void 0&&(ef=r);let e=ef+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qp(r){return r*co}function em(r){return r*As}function tm(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function nm(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function zu(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function im(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":r.set(a*u,l*h,l*f,a*c);break;case"YZY":r.set(l*f,a*u,l*h,a*c);break;case"ZXZ":r.set(l*h,l*f,a*u,a*c);break;case"XZX":r.set(a*u,l*p,l*d,a*c);break;case"YXY":r.set(l*d,a*u,l*p,a*c);break;case"ZYZ":r.set(l*p,l*d,a*u,a*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function oc(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bu(r,e){if(e.constructor===Float32Array)return r;let t=oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Hu(r,e){if(e.constructor===Float32Array)return r;let t=oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var ac={DEG2RAD:co,RAD2DEG:As,generateUUID:vi,clamp:ht,euclideanModulo:ku,mapLinear:Vp,inverseLerp:Wp,lerp:uo,damp:qp,pingpong:Xp,smoothstep:Yp,smootherstep:Kp,randInt:$p,randFloat:jp,randFloatSpread:Zp,seededRandom:Jp,degToRad:Qp,radToDeg:em,isPowerOfTwo:tm,ceilPowerOfTwo:nm,floorPowerOfTwo:zu,setQuaternionFromProperEuler:im,normalize:Hu,denormalize:Bu},Xu=class Xu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xu.prototype.isVector2=!0;var Ue=Xu,zt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=s[o+0],d=s[o+1],p=s[o+2],_=s[o+3];if(h!==_||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*_;m<0&&(f=-f,d=-d,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let b=Math.acos(m),w=Math.sin(b);g=Math.sin(g*b)/w,a=Math.sin(a*b)/w,l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+_*a}else{l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+_*a;let b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[o],f=s[o+1],d=s[o+2],p=s[o+3];return e[t]=a*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-a*d,e[t+2]=c*p+u*d+a*f-l*h,e[t+3]=u*p-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(s/2),f=l(n/2),d=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Yu=class Yu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-s*i),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=i+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nc.copy(this).projectOnVector(e),this.sub(Nc)}reflect(e){return this.sub(Nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yu.prototype.isVector3=!0;var W=Yu,Nc=new W,tf=new zt,Ku=class Ku{constructor(e,t,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],_=i[0],m=i[3],g=i[6],b=i[1],w=i[4],M=i[7],E=i[2],C=i[5],v=i[8];return s[0]=o*_+a*b+l*E,s[3]=o*m+a*w+l*C,s[6]=o*g+a*M+l*v,s[1]=c*_+u*b+h*E,s[4]=c*m+u*w+h*C,s[7]=c*g+u*M+h*v,s[2]=f*_+d*b+p*E,s[5]=f*m+d*w+p*C,s[8]=f*g+d*M+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,p=t*h+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=h*_,e[1]=(i*c-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(u*t-i*l)*_,e[5]=(i*s-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fc.makeScale(e,t)),this}rotate(e){return ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fc.makeRotation(-e)),this}translate(e,t){return ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ku.prototype.isMatrix3=!0;var Qe=Ku,Fc=new Qe,nf=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sf=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sm(){let r={enabled:!0,workingColorSpace:Tn,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===At&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(i.r=dr(i.r),i.g=dr(i.g),i.b=dr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$n?fo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Tn]:{primaries:e,whitePoint:n,transfer:fo,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:n,transfer:At,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),r}var ot=sm();function zi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function dr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var $s,ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$s===void 0&&($s=xr("canvas")),$s.width=e.width,$s.height=e.height;let i=$s.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=$s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=zi(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zi(t[n]/255)*255):t[n]=zi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rm=0,yr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Dc(i[o].image)):s.push(Dc(i[o]))}else s=Dc(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Dc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ja.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var om=0,Uc=new W,Xt=class r extends si{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Wn,i=Wn,s=Vt,o=yn,a=Nn,l=Ln,c=r.DEFAULT_ANISOTROPY,u=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=vi(),this.name="",this.source=new yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ii:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case mr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ii:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case mr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Tu;Xt.DEFAULT_ANISOTROPY=1;var $u=class $u{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,M=(d+1)/2,E=(g+1)/2,C=(u+f)/4,v=(h+_)/4,S=(p+m)/4;return w>M&&w>E?w<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(w),i=C/n,s=v/n):M>E?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=C/i,s=S/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=v/s,i=S/s),this.set(n,i,s,t),this}let b=Math.sqrt((m-p)*(m-p)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(h-_)/b,this.z=(f-u)/b,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$u.prototype.isVector4=!0;var vt=$u,Za=class extends si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Xt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new yr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends Za{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mo=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pl=class pl{constructor(e,t,n,i,s,o,a,l,c,u,h,f,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,u,h,f,d,p,_,m)}set(e,t,n,i,s,o,a,l,c,u,h,f,d,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/js.setFromMatrixColumn(e,0).length(),s=1/js.setFromMatrixColumn(e,1).length(),o=1/js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,_=c*h;t[0]=f+_*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,_=c*h;t[0]=f-_*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,_=a*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=_-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-_*h}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(am,e,lm)}lookAt(e,t,n){let i=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),es.crossVectors(n,Dn),es.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),es.crossVectors(n,Dn)),es.normalize(),da.crossVectors(Dn,es),i[0]=es.x,i[4]=da.x,i[8]=Dn.x,i[1]=es.y,i[5]=da.y,i[9]=Dn.y,i[2]=es.z,i[6]=da.z,i[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],b=n[3],w=n[7],M=n[11],E=n[15],C=i[0],v=i[4],S=i[8],B=i[12],O=i[1],z=i[5],K=i[9],I=i[13],P=i[2],k=i[6],$=i[10],Y=i[14],ie=i[3],V=i[7],oe=i[11],ue=i[15];return s[0]=o*C+a*O+l*P+c*ie,s[4]=o*v+a*z+l*k+c*V,s[8]=o*S+a*K+l*$+c*oe,s[12]=o*B+a*I+l*Y+c*ue,s[1]=u*C+h*O+f*P+d*ie,s[5]=u*v+h*z+f*k+d*V,s[9]=u*S+h*K+f*$+d*oe,s[13]=u*B+h*I+f*Y+d*ue,s[2]=p*C+_*O+m*P+g*ie,s[6]=p*v+_*z+m*k+g*V,s[10]=p*S+_*K+m*$+g*oe,s[14]=p*B+_*I+m*Y+g*ue,s[3]=b*C+w*O+M*P+E*ie,s[7]=b*v+w*z+M*k+E*V,s[11]=b*S+w*K+M*$+E*oe,s[15]=b*B+w*I+M*Y+E*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],_=e[7],m=e[11],g=e[15],b=l*d-c*f,w=a*d-c*h,M=a*f-l*h,E=o*d-c*u,C=o*f-l*u,v=o*h-a*u;return t*(_*b-m*w+g*M)-n*(p*b-m*E+g*C)+i*(p*w-_*E+g*v)-s*(p*M-_*C+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+i*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],_=e[13],m=e[14],g=e[15],b=t*a-n*o,w=t*l-i*o,M=t*c-s*o,E=n*l-i*a,C=n*c-s*a,v=i*c-s*l,S=u*_-h*p,B=u*m-f*p,O=u*g-d*p,z=h*m-f*_,K=h*g-d*_,I=f*g-d*m,P=b*I-w*K+M*z+E*O-C*B+v*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/P;return e[0]=(a*I-l*K+c*z)*k,e[1]=(i*K-n*I-s*z)*k,e[2]=(_*v-m*C+g*E)*k,e[3]=(f*C-h*v-d*E)*k,e[4]=(l*O-o*I-c*B)*k,e[5]=(t*I-i*O+s*B)*k,e[6]=(m*M-p*v-g*w)*k,e[7]=(u*v-f*M+d*w)*k,e[8]=(o*K-a*O+c*S)*k,e[9]=(n*O-t*K-s*S)*k,e[10]=(p*C-_*M+g*b)*k,e[11]=(h*M-u*C-d*b)*k,e[12]=(a*B-o*z-l*S)*k,e[13]=(t*z-n*B+i*S)*k,e[14]=(_*w-p*E-m*b)*k,e[15]=(u*E-h*w+f*b)*k,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,p=s*h,_=o*u,m=o*h,g=a*h,b=l*c,w=l*u,M=l*h,E=n.x,C=n.y,v=n.z;return i[0]=(1-(_+g))*E,i[1]=(d+M)*E,i[2]=(p-w)*E,i[3]=0,i[4]=(d-M)*C,i[5]=(1-(f+g))*C,i[6]=(m+b)*C,i[7]=0,i[8]=(p+w)*v,i[9]=(m-b)*v,i[10]=(1-(f+_))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=js.set(i[0],i[1],i[2]).length(),a=js.set(i[4],i[5],i[6]).length(),l=js.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Qn.copy(this);let c=1/o,u=1/a,h=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,t.setFromRotationMatrix(Qn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,s,o,a=qn,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),p,_;if(l)p=s/(o-s),_=o*s/(o-s);else if(a===qn)p=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===gr)p=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=qn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),p,_;if(l)p=1/(o-s),_=o/(o-s);else if(a===qn)p=-2/(o-s),_=-(o+s)/(o-s);else if(a===gr)p=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};pl.prototype.isMatrix4=!0;var $e=pl,js=new W,Qn=new $e,am=new W(0,0,0),lm=new W(1,1,1),es=new W,da=new W,Dn=new W,rf=new $e,of=new zt,ri=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return of.setFromEuler(this),this.setFromQuaternion(of,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cm=0,af=new W,Zs=new zt,Ii=new $e,pa=new W,Zr=new W,um=new W,hm=new zt,lf=new W(1,0,0),cf=new W(0,1,0),uf=new W(0,0,1),hf={type:"added"},fm={type:"removed"},Js={type:"childadded",child:null},Oc={type:"childremoved",child:null},Wt=class r extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new W,t=new ri,n=new zt,i=new W(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $e},normalMatrix:{value:new Qe}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(lf,e)}rotateY(e){return this.rotateOnAxis(cf,e)}rotateZ(e){return this.rotateOnAxis(uf,e)}translateOnAxis(e,t){return af.copy(e).applyQuaternion(this.quaternion),this.position.add(af.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lf,e)}translateY(e){return this.translateOnAxis(cf,e)}translateZ(e){return this.translateOnAxis(uf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pa.copy(e):pa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Zr,pa,this.up):Ii.lookAt(pa,Zr,this.up),this.quaternion.setFromRotationMatrix(Ii),i&&(Ii.extractRotation(i.matrixWorld),Zs.setFromRotationMatrix(Ii),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hf),Js.child=e,this.dispatchEvent(Js),Js.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fm),Oc.child=e,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hf),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,e,um),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,hm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Wt.DEFAULT_UP=new W(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ht=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},dm={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dm)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},ma={h:0,s:0,l:0};function kc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=ku(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=kc(o,s,e+1/3),this.g=kc(o,s,e),this.b=kc(o,s,e-1/3)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t=Bt){function n(s){s!==void 0&&parseFloat(s)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=Td[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return ot.workingToColorSpace(xn.copy(this),e),Math.round(ht(xn.r*255,0,255))*65536+Math.round(ht(xn.g*255,0,255))*256+Math.round(ht(xn.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(xn.copy(this),t);let n=xn.r,i=xn.g,s=xn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Bt){ot.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,i=xn.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(ma);let n=uo(ts.h,ma.h,t),i=uo(ts.s,ma.s,t),s=uo(ts.l,ma.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Ee;Ee.NAMES=Td;var xo=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var vo=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ei=new W,Li=new W,zc=new W,Ni=new W,Qs=new W,er=new W,ff=new W,Bc=new W,Hc=new W,Gc=new W,Vc=new vt,Wc=new vt,qc=new vt,Oi=class r{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ei.subVectors(e,t),i.cross(ei);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){ei.subVectors(i,t),Li.subVectors(n,t),zc.subVectors(e,t);let o=ei.dot(ei),a=ei.dot(Li),l=ei.dot(zc),c=Li.dot(Li),u=Li.dot(zc),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ni.x),l.addScaledVector(o,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return Vc.setScalar(0),Wc.setScalar(0),qc.setScalar(0),Vc.fromBufferAttribute(e,t),Wc.fromBufferAttribute(e,n),qc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Vc,s.x),o.addScaledVector(Wc,s.y),o.addScaledVector(qc,s.z),o}static isFrontFacing(e,t,n,i){return ei.subVectors(n,t),Li.subVectors(e,t),ei.cross(Li).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ei.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;Qs.subVectors(i,n),er.subVectors(s,n),Bc.subVectors(e,n);let l=Qs.dot(Bc),c=er.dot(Bc);if(l<=0&&c<=0)return t.copy(n);Hc.subVectors(e,i);let u=Qs.dot(Hc),h=er.dot(Hc);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Qs,o);Gc.subVectors(e,s);let d=Qs.dot(Gc),p=er.dot(Gc);if(p>=0&&d<=p)return t.copy(s);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(er,a);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return ff.subVectors(s,i),a=(h-u)/(h-u+(d-p)),t.copy(i).addScaledVector(ff,a);let g=1/(m+_+f);return o=_*g,a=f*g,t.copy(n).addScaledVector(Qs,o).addScaledVector(er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},On=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ti):ti.fromBufferAttribute(s,o),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jr),xa.subVectors(this.max,Jr),tr.subVectors(e.a,Jr),nr.subVectors(e.b,Jr),ir.subVectors(e.c,Jr),ns.subVectors(nr,tr),is.subVectors(ir,nr),vs.subVectors(tr,ir);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-vs.z,vs.y,ns.z,0,-ns.x,is.z,0,-is.x,vs.z,0,-vs.x,-ns.y,ns.x,0,-is.y,is.x,0,-vs.y,vs.x,0];return!Xc(t,tr,nr,ir,xa)||(t=[1,0,0,0,1,0,0,0,1],!Xc(t,tr,nr,ir,xa))?!1:(va.crossVectors(ns,is),t=[va.x,va.y,va.z],Xc(t,tr,nr,ir,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new W,new W,new W,new W,new W,new W,new W,new W],ti=new W,ga=new On,tr=new W,nr=new W,ir=new W,ns=new W,is=new W,vs=new W,Jr=new W,xa=new W,va=new W,ys=new W;function Xc(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ys.fromArray(r,s);let a=i.x*Math.abs(ys.x)+i.y*Math.abs(ys.y)+i.z*Math.abs(ys.z),l=e.dot(ys),c=t.dot(ys),u=n.dot(ys);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ki=pm();function pm(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function mm(r){Math.abs(r)>65504&&Ge("DataUtils.toHalfFloat(): Value out of range."),r=ht(r,-65504,65504),ki.floatView[0]=r;let e=ki.uint32View[0],t=e>>23&511;return ki.baseTable[t]+((e&8388607)>>ki.shiftTable[t])}function gm(r){let e=r>>10;return ki.uint32View[0]=ki.mantissaTable[ki.offsetTable[e]+(r&1023)]+ki.exponentTable[e],ki.floatView[0]}var yo=class{static toHalfFloat(e){return mm(e)}static fromHalfFloat(e){return gm(e)}},en=new W,ya=new Ue,xm=0,on=class extends si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uu,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?oc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hu(e,this.array)}};var _o=class extends on{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var bo=class extends on{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends on{constructor(e,t,n){super(new Float32Array(e),t,n)}},vm=new On,Qr=new W,Yc=new W,vn=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vm.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qr.subVectors(e,this.center);let t=Qr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Qr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qr.copy(e.center).add(Yc)),this.expandByPoint(Qr.copy(e.center).sub(Yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ym=0,Vn=new $e,Kc=new Wt,sr=new W,Un=new On,eo=new On,un=new W,Gt=class r extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hp(e)?bo:_o)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Qe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Un.setFromBufferAttribute(s),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];eo.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(Un.min,eo.min),Un.expandByPoint(un),un.addVectors(Un.max,eo.max),Un.expandByPoint(un)):(Un.expandByPoint(eo.min),Un.expandByPoint(eo.max))}Un.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)un.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(un));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)un.fromBufferAttribute(a,c),l&&(sr.fromBufferAttribute(e,c),un.add(sr)),i=Math.max(i,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new on(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let B=0;B<n.count;B++)a[B]=new W,l[B]=new W;let u=new W,h=new W,f=new W,d=new Ue,p=new Ue,_=new Ue,m=new W,g=new W;function b(B,O,z){c[B]=c[O]=c[z]=1,u.fromBufferAttribute(n,B),h.fromBufferAttribute(n,O),f.fromBufferAttribute(n,z),d.fromBufferAttribute(s,B),p.fromBufferAttribute(s,O),_.fromBufferAttribute(s,z),h.sub(u),f.sub(u),p.sub(d),_.sub(d);let K=1/(p.x*_.y-_.x*p.y);isFinite(K)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(K),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(K),a[B].add(m),a[O].add(m),a[z].add(m),l[B].add(g),l[O].add(g),l[z].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let B=0,O=w.length;B<O;++B){let z=w[B],K=z.start,I=z.count;for(let P=K,k=K+I;P<k;P+=3)b(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new W,E=new W,C=new W,v=new W;function S(B){C.fromBufferAttribute(i,B),v.copy(C);let O=a[B];M.copy(O),M.sub(C.multiplyScalar(C.dot(O))).normalize(),E.crossVectors(v,O);let K=E.dot(l[B])<0?-1:1;o.setXYZW(B,M.x,M.y,M.z,K)}for(let B=0,O=n.count;B<O;++B)c[B]&&S(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new W,s=new W,o=new W,a=new W,l=new W,c=new W,u=new W,h=new W;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new on(f,u,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Uu,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=df(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=df(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function df(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=vi()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var wn=new W,os=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?oc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new on(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hu(e,this.data.array)}},$c=new W,_m=new W,bm=new Qe,ni=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=$c.subVectors(n,t).cross(_m.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta($c),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bm.getNormalMatrix(e),i=this.coplanarPoint($c).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Mm=0,En=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=Pr,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gu,this.blendDst=Bo,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ga,this.stencilZFail=Ga,this.stencilZPass=Ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ni().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Cs=class extends En{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rr,to=new W,or=new W,ar=new W,lr=new Ue,no=new Ue,Ed=new $e,_a=new W,io=new W,ba=new W,pf=new Ue,jc=new Ue,mf=new Ue,br=class extends Wt{constructor(e=new Cs){if(super(),this.isSprite=!0,this.type="Sprite",rr===void 0){rr=new Gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Rs(t,5);rr.setIndex([0,1,2,0,2,3]),rr.setAttribute("position",new os(n,3,0,!1)),rr.setAttribute("uv",new os(n,2,3,!1))}this.geometry=rr,this.material=e,this.center=new Ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),or.setFromMatrixScale(this.matrixWorld),Ed.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&or.multiplyScalar(-ar.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;Ma(_a.set(-.5,-.5,0),ar,o,or,i,s),Ma(io.set(.5,-.5,0),ar,o,or,i,s),Ma(ba.set(.5,.5,0),ar,o,or,i,s),pf.set(0,0),jc.set(1,0),mf.set(1,1);let a=e.ray.intersectTriangle(_a,io,ba,!1,to);if(a===null&&(Ma(io.set(-.5,.5,0),ar,o,or,i,s),jc.set(0,1),a=e.ray.intersectTriangle(_a,ba,io,!1,to),a===null))return;let l=e.ray.origin.distanceTo(to);l<e.near||l>e.far||t.push({distance:l,point:to.clone(),uv:Oi.getInterpolation(to,_a,io,ba,pf,jc,mf,new Ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ma(r,e,t,n,i,s){lr.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(no.x=s*lr.x-i*lr.y,no.y=i*lr.x+s*lr.y):no.copy(lr),r.copy(e),r.x+=no.x,r.y+=no.y,r.applyMatrix4(Ed)}var Di=new W,Zc=new W,Sa=new W,wa=new W,Ps=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Zc.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),wa.copy(this.origin).sub(Zc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Sa),a=wa.dot(this.direction),l=-wa.dot(Sa),c=wa.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=s*u,h>=0)if(f>=-p)if(f<=p){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Zc).addScaledVector(Sa,f),d}intersectSphere(e,t){if(e.radius<0)return null;Di.subVectors(e.center,this.origin);let n=Di.dot(this.direction),i=Di.dot(Di)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=n.x-o.x,b=n.y-o.y,w=n.z-o.z,M=Math.abs(l),E=Math.abs(c),C=Math.abs(u),v,S,B,O,z,K,I,P,k,$,Y,ie;if(M>=E&&M>=C?(B=l,K=h,k=p,ie=g,l>=0?(v=c,S=u,O=f,z=d,I=_,P=m,$=b,Y=w):(v=u,S=c,O=d,z=f,I=m,P=_,$=w,Y=b)):E>=C?(B=c,K=f,k=_,ie=b,c>=0?(v=u,S=l,O=d,z=h,I=m,P=p,$=w,Y=g):(v=l,S=u,O=h,z=d,I=p,P=m,$=g,Y=w)):(B=u,K=d,k=m,ie=w,u>=0?(v=l,S=c,O=h,z=f,I=p,P=_,$=g,Y=b):(v=c,S=l,O=f,z=h,I=_,P=p,$=b,Y=g)),B===0)return null;let V=v/B,oe=S/B,ue=1/B,ve=O-V*K,Se=z-oe*K,j=I-V*k,te=P-oe*k,pe=$-V*ie,we=Y-oe*ie,ye=pe*te-we*j,ze=ve*we-Se*pe,rt=j*Se-te*ve;if(i){if(ye<0||ze<0||rt<0)return null}else if((ye<0||ze<0||rt<0)&&(ye>0||ze>0||rt>0))return null;let Ne=ye+ze+rt;if(Ne===0)return null;let F=ue*(ye*K+ze*k+rt*ie);return(Ne>0?F<0:F>0)?null:this.at(F/Ne,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mn=class extends En{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gf=new $e,_s=new Ps,Ta=new vn,xf=new W,Ea=new W,Aa=new W,Ra=new W,Jc=new W,Ca=new W,vf=new W,Pa=new W,_t=class extends Wt{constructor(e=new Gt,t=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Ca.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Jc.fromBufferAttribute(h,e),o?Ca.addScaledVector(Jc,u):Ca.addScaledVector(Jc.sub(t),u))}t.add(Ca)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),_s.copy(e.ray).recast(e.near),!(Ta.containsPoint(_s.origin)===!1&&(_s.intersectSphere(Ta,xf)===null||_s.origin.distanceToSquared(xf)>(e.far-e.near)**2))&&(gf.copy(s).invert(),_s.copy(e.ray).applyMatrix4(gf),!(n.boundingBox!==null&&_s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],b=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=b,E=w;M<E;M+=3){let C=a.getX(M),v=a.getX(M+1),S=a.getX(M+2);i=Ia(this,g,e,n,c,u,h,C,v,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let b=a.getX(m),w=a.getX(m+1),M=a.getX(m+2);i=Ia(this,o,e,n,c,u,h,b,w,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],b=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=b,E=w;M<E;M+=3){let C=M,v=M+1,S=M+2;i=Ia(this,g,e,n,c,u,h,C,v,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let b=m,w=m+1,M=m+2;i=Ia(this,o,e,n,c,u,h,b,w,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Sm(r,e,t,n,i,s,o,a){let l;if(e.side===Rn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===Yn,a),l===null)return null;Pa.copy(a),Pa.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Pa);return c<t.near||c>t.far?null:{distance:c,point:Pa.clone(),object:r}}function Ia(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,Ea),r.getVertexPosition(l,Aa),r.getVertexPosition(c,Ra);let u=Sm(r,e,t,n,Ea,Aa,Ra,vf);if(u){let h=new W;Oi.getBarycoord(vf,Ea,Aa,Ra,h),i&&(u.uv=Oi.getInterpolatedAttribute(i,a,l,c,h,new Ue)),s&&(u.uv1=Oi.getInterpolatedAttribute(s,a,l,c,h,new Ue)),o&&(u.normal=Oi.getInterpolatedAttribute(o,a,l,c,h,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new W,materialIndex:0};Oi.getNormal(Ea,Aa,Ra,f.normal),u.face=f,u.barycoord=h}return u}var so=new vt,yf=new vt,_f=new vt,wm=new vt,bf=new $e,La=new W,Qc=new vn,Mf=new $e,eu=new Ps,Mo=class extends _t{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=su,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,La),this.boundingBox.expandByPoint(La)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,La),this.boundingSphere.expandByPoint(La)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qc.copy(this.boundingSphere),Qc.applyMatrix4(i),e.ray.intersectsSphere(Qc)!==!1&&(Mf.copy(i).invert(),eu.copy(e.ray).applyMatrix4(Mf),!(this.boundingBox!==null&&eu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,eu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===su?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;yf.fromBufferAttribute(i.attributes.skinIndex,e),_f.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(so.copy(t),t.set(0,0,0,0)):(so.set(t.x,t.y,t.z,1),t.set(0,0,0)),so.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=_f.getComponent(s);if(o!==0){let a=yf.getComponent(s);bf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(wm.copy(so).applyMatrix4(bf),o)}}return t.isVector4&&(t.w=so.w),t.applyMatrix4(this.bindMatrixInverse)}},Mr=class extends Wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},as=class extends Xt{constructor(e=null,t=1,n=1,i,s,o,a,l,c=$t,u=$t,h,f){super(null,o,a,l,c,u,i,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sf=new $e,Tm=new $e,So=class r{constructor(e=[],t=[]){this.uuid=vi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Tm;Sf.multiplyMatrices(a,t[s]),Sf.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new as(t,e,e,Nn,Hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(Ge("Skeleton: No bone found with UUID:",s),o=new Mr),this.bones.push(o),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},kn=class extends on{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cr=new $e,wf=new $e,Na=[],Tf=new On,Em=new $e,ro=new _t,oo=new vn,Hi=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Em)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new On),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),Tf.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(Tf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),oo.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(n),e.ray.intersectsSphere(oo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,cr),wf.multiplyMatrices(n,cr),ro.matrixWorld=wf,ro.raycast(e,Na);for(let o=0,a=Na.length;o<a;o++){let l=Na[o];l.instanceId=s,l.object=this,t.push(l)}Na.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new as(new Float32Array(i*this.count),i,this.count,Sl,Hn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bs=new vn,Am=new Ue(.5,.5),Fa=new W,pi=class{constructor(e=new ni,t=new ni,n=new ni,i=new ni,s=new ni,o=new ni){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],p=s[8],_=s[9],m=s[10],g=s[11],b=s[12],w=s[13],M=s[14],E=s[15];if(i[0].setComponents(c-o,d-u,g-p,E-b).normalize(),i[1].setComponents(c+o,d+u,g+p,E+b).normalize(),i[2].setComponents(c+a,d+h,g+_,E+w).normalize(),i[3].setComponents(c-a,d-h,g-_,E-w).normalize(),n)i[4].setComponents(l,f,m,M).normalize(),i[5].setComponents(c-l,d-f,g-m,E-M).normalize();else if(i[4].setComponents(c-l,d-f,g-m,E-M).normalize(),t===qn)i[5].setComponents(c+l,d+f,g+m,E+M).normalize();else if(t===gr)i[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=Am.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Fa.x=i.normal.x>0?e.max.x:e.min.x,Fa.y=i.normal.y>0?e.max.y:e.min.y,Fa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ef=new $e,Qa=class r{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];Ef.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new pi),n[i].setFromProjectionMatrix(Ef,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new pi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new r().copy(this)}};var Sr=class extends En{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},el=new W,tl=new W,Af=new $e,ao=new Ps,Da=new vn,tu=new W,Rf=new W,Is=class extends Wt{constructor(e=new Gt,t=new Sr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)el.fromBufferAttribute(t,i-1),tl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=el.distanceTo(tl);e.setAttribute("lineDistance",new wt(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(i),Da.radius+=s,e.ray.intersectsSphere(Da)===!1)return;Af.copy(i).invert(),ao.copy(e.ray).applyMatrix4(Af);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=c){let g=u.getX(_),b=u.getX(_+1),w=Ua(this,e,ao,l,g,b,_);w&&t.push(w)}if(this.isLineLoop){let _=u.getX(p-1),m=u.getX(d),g=Ua(this,e,ao,l,_,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=c){let g=Ua(this,e,ao,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=Ua(this,e,ao,l,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ua(r,e,t,n,i,s,o){let a=r.geometry.attributes.position;if(el.fromBufferAttribute(a,i),tl.fromBufferAttribute(a,s),t.distanceSqToSegment(el,tl,tu,Rf)>n)return;tu.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(tu);if(!(c<e.near||c>e.far))return{distance:c,point:Rf.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Cf=new W,Pf=new W,wo=class extends Is{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Cf.fromBufferAttribute(t,i),Pf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Cf.distanceTo(Pf);e.setAttribute("lineDistance",new wt(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},To=class extends Is{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ls=class extends En{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},If=new $e,ou=new Ps,Oa=new vn,ka=new W,Ls=class extends Wt{constructor(e=new Gt,t=new ls){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(i),Oa.radius+=s,e.ray.intersectsSphere(Oa)===!1)return;If.copy(i).invert(),ou.copy(e.ray).applyMatrix4(If);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,_=d;p<_;p++){let m=c.getX(p);ka.fromBufferAttribute(h,m),Lf(ka,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,_=d;p<_;p++)ka.fromBufferAttribute(h,p),Lf(ka,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Lf(r,e,t,n,i,s,o){let a=ou.distanceSqToPoint(r);if(a<t){let l=new W;ou.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Eo=class extends Xt{constructor(e=[],t=Us,n,i,s,o,a,l,c,u){super(e,t,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cs=class extends Xt{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var oi=class extends Xt{constructor(e,t,n=Bn,i,s,o,a=$t,l=$t,c,u=Bi,h=1){if(u!==Bi&&u!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ao=class extends oi{constructor(e,t=Bn,n=Us,i,s,o=$t,a=$t,l,c=Bi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ro=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wr=class r extends Gt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(h,2));function p(_,m,g,b,w,M,E,C,v,S,B){let O=M/v,z=E/S,K=M/2,I=E/2,P=C/2,k=v+1,$=S+1,Y=0,ie=0,V=new W;for(let oe=0;oe<$;oe++){let ue=oe*z-I;for(let ve=0;ve<k;ve++){let Se=ve*O-K;V[_]=Se*b,V[m]=ue*w,V[g]=P,c.push(V.x,V.y,V.z),V[_]=0,V[m]=0,V[g]=C>0?1:-1,u.push(V.x,V.y,V.z),h.push(ve/v),h.push(1-oe/S),Y+=1}}for(let oe=0;oe<S;oe++)for(let ue=0;ue<v;ue++){let ve=f+ue+k*oe,Se=f+ue+k*(oe+1),j=f+(ue+1)+k*(oe+1),te=f+(ue+1)+k*oe;l.push(ve,Se,te),l.push(Se,j,te),ie+=6}a.addGroup(d,ie,B),d+=ie,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Co=class r extends Gt{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],h=[],f=[],d=[],p=0,_=[],m=n/2,g=0;b(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(d,2));function b(){let M=new W,E=new W,C=0,v=(t-e)/n;for(let S=0;S<=s;S++){let B=[],O=S/s,z=O*(t-e)+e;for(let K=0;K<=i;K++){let I=K/i,P=I*l+a,k=Math.sin(P),$=Math.cos(P);E.x=z*k,E.y=-O*n+m,E.z=z*$,h.push(E.x,E.y,E.z),M.set(k,v,$).normalize(),f.push(M.x,M.y,M.z),d.push(I,1-O),B.push(p++)}_.push(B)}for(let S=0;S<i;S++)for(let B=0;B<s;B++){let O=_[B][S],z=_[B+1][S],K=_[B+1][S+1],I=_[B][S+1];(e>0||B!==0)&&(u.push(O,z,I),C+=3),(t>0||B!==s-1)&&(u.push(z,K,I),C+=3)}c.addGroup(g,C,0),g+=C}function w(M){let E=p,C=new Ue,v=new W,S=0,B=M===!0?e:t,O=M===!0?1:-1;for(let K=1;K<=i;K++)h.push(0,m*O,0),f.push(0,O,0),d.push(.5,.5),p++;let z=p;for(let K=0;K<=i;K++){let P=K/i*l+a,k=Math.cos(P),$=Math.sin(P);v.x=B*$,v.y=m*O,v.z=B*k,h.push(v.x,v.y,v.z),f.push(0,O,0),C.x=k*.5+.5,C.y=$*.5*O+.5,d.push(C.x,C.y),p++}for(let K=0;K<i;K++){let I=E+K,P=z+K;M===!0?u.push(P,P+1,I):u.push(P+1,P,I),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xn=class r extends Gt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,d=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let b=g*f-o;for(let w=0;w<c;w++){let M=w*h-s;p.push(M,-b,0),_.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){let w=b+c*g,M=b+c*(g+1),E=b+1+c*(g+1),C=b+1+c*g;d.push(w,M,C),d.push(M,E,C)}this.setIndex(d),this.setAttribute("position",new wt(p,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};function zs(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(Nf(i))i.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Nf(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function _n(r){let e={};for(let t=0;t<r.length;t++){let n=zs(r[t]);for(let i in n)e[i]=n[i]}return e}function Nf(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Rm(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Gu(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var yi={clone:zs,merge:_n},Cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends En{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cm,this.fragmentShader=Pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=Rm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ee().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ue().fromArray(i.value);break;case"v3":this.uniforms[n].value=new W().fromArray(i.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new $e().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nl=class extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ai=class extends En{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rc,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends ai{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ws('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ws('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var il=class extends En{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sl=class extends En{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rs(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function lo(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function Im(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ff(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i}function Lm(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var mi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rl=class extends mi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ms,endingEnd:Ms}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ss:s=e,a=2*t-n;break;case ho:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ss:o=e,l=2*n-t;break;case ho:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,b=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,w=(-1-d)*m+(1.5+d)*_+.5*p,M=d*m-d*_;for(let E=0;E!==a;++E)s[E]=g*o[u+E]+b*o[c+E]+w*o[l+E]+M*o[h+E];return s}},Po=class extends mi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},ol=class extends mi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},al=class extends mi{interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(i-t),_=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*_+o[l+m]*p;return s}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=d*f+p*2,b=h[g],w=h[g+1],M=e*f+p*2,E=u[M],C=u[M+1],v=Fm(n,t,b,E,i);s[p]=Ad(v,_,w,C,m)}return s}};function Ad(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function Nm(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function Fm(r,e,t,n,i){let s=(r-e)/(i-e);for(let o=0;o<8;o++){let a=Ad(s,e,t,n,i)-r;if(Math.abs(a)<1e-10)break;let l=Nm(s,e,t,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var In=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rs(t,this.TimeBufferType),this.values=rs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rs(e.times,Array),values:rs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),lo(e.settings)&&(n.settings={inTangents:rs(e.settings.inTangents,Array),outTangents:rs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new al(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ts:t=this.InterpolantFactoryMethodDiscrete;break;case Es:t=this.InterpolantFactoryMethodLinear;break;case Ha:t=this.InterpolantFactoryMethodSmooth;break;case ru:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return Es;case this.InterpolantFactoryMethodSmooth:return Ha;case this.InterpolantFactoryMethodBezier:return ru}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;lo(this.settings)&&(Df(this.settings.inTangents,e),Df(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;lo(this.settings)&&(Uf(this.settings.inTangents,e),Uf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){je("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Gp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ha,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let _=t[h+p];if(_!==t[f+p]||_!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,lo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Df(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function Uf(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Es;var Gi=class extends In{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ts;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends In{constructor(e,t,n,i){super(e,t,n,i)}};Io.prototype.ValueTypeName="color";var Vi=class extends In{constructor(e,t,n,i){super(e,t,n,i)}};Vi.prototype.ValueTypeName="number";var ll=class extends mi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)zt.slerpFlat(s,0,o,c-a,o,c,l);return s}},Wi=class extends In{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}};Wi.prototype.ValueTypeName="quaternion";Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends In{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Ts;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends In{constructor(e,t,n,i){super(e,t,n,i)}};us.prototype.ValueTypeName="vector";var Ns=class{constructor(e="",t=-1,n=[],i=sc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=vi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Um(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(In.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let u=Im(l);l=Ff(l,1,u),c=Ff(c,1,u),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Vi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(s);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Dm(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vi;case"vector":case"vector2":case"vector3":case"vector4":return us;case"color":return Io;case"quaternion":return Wi;case"bool":case"boolean":return Gi;case"string":return qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Um(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Dm(r.type);if(r.times===void 0){let n=[],i=[];Lm(r.keys,n,i,"value"),r.times=n,r.values=i}let t;return e.parse!==void 0?t=e.parse(r):t=new e(r.name,r.times,r.values,r.interpolation),lo(r.settings)&&(t.settings={inTangents:rs(r.settings.inTangents,Float32Array),outTangents:rs(r.settings.outTangents,Float32Array)}),t}var di={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(Of(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!Of(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Of(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var cl=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rd=new cl,gi=class{constructor(e){this.manager=e!==void 0?e:Rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ui={},au=class extends Error{constructor(e,t){super(e),this.response=t}},Tr=class extends gi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=di.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Ui[e]!==void 0){Ui[e].push({onLoad:t,onProgress:n,onError:i});return}Ui[e]=[],Ui[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ui[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,_=0,m=new ReadableStream({start(g){b();function b(){h.read().then(({done:w,value:M})=>{if(w)g.close();else{_+=M.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let C=0,v=u.length;C<v;C++){let S=u[C];S.onProgress&&S.onProgress(E)}g.enqueue(M),b()}},w=>{g.error(w)})}}});return new Response(m)}else throw new au(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{di.add(`file:${e}`,c);let u=Ui[e];delete Ui[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Ui[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ui[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ur=new WeakMap,ul=class extends gi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=di.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=ur.get(o);h===void 0&&(h=[],ur.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=xr("img");function l(){u(),t&&t(this);let h=ur.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}ur.delete(this),s.manager.itemEnd(e)}function c(h){u(),i&&i(h),di.remove(`image:${e}`);let f=ur.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}ur.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),di.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Lo=class extends gi{constructor(e){super(e)}load(e,t,n,i){let s=new Xt,o=new ul(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Er=class extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var nu=new $e,kf=new W,zf=new W,Ar=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pi,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;kf.setFromMatrixPosition(e.matrixWorld),t.position.copy(kf),zf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){nu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nu,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;e.coordinateSystem===gr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(nu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},za=new W,Ba=new zt,fi=new W,No=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(za,Ba,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ba,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(za,Ba,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ba,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ss=new W,Bf=new Ue,Hf=new Ue,rn=class extends No{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=As*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return As*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,Bf,Hf),t.subVectors(Hf,Bf)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(co*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lu=class extends Ar{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=As*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},xi=class extends Er{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new lu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},cu=class extends Ar{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0}},Fo=class extends Er{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new cu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Xi=class extends No{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uu=class extends Ar{constructor(){super(new Xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Do=class extends Er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new uu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Yi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Uo=class extends Gt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var iu=new WeakMap,Oo=class extends gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=di.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{iu.has(o)===!0?(i&&i(iu.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return di.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),iu.set(l,c),di.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});di.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var hr=-90,fr=1,Rr=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new rn(hr,fr,e,t);i.layers=this.layers,this.add(i);let s=new rn(hr,fr,e,t);s.layers=this.layers,this.add(s);let o=new rn(hr,fr,e,t);o.layers=this.layers,this.add(o);let a=new rn(hr,fr,e,t);a.layers=this.layers,this.add(a);let l=new rn(hr,fr,e,t);l.layers=this.layers,this.add(l);let c=new rn(hr,fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},hl=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ko=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Om.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Om(){this._document.hidden===!1&&this.reset()}var fl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){zt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let o=this._workIndex*s;zt.multiplyQuaternionsFlat(e,o,e,t,e,n),zt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){let o=1-i;for(let a=0;a!==s;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Vu="\\[\\]\\.:\\/",km=new RegExp("["+Vu+"]","g"),Wu="[^"+Vu+"]",zm="[^"+Vu.replace("\\.","")+"]",Bm=/((?:WC+[\/:])*)/.source.replace("WC",Wu),Hm=/(WCOD+)?/.source.replace("WCOD",zm),Gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wu),Vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wu),Wm=new RegExp("^"+Bm+Hm+Gm+Vm+"$"),qm=["material","materials","bones","map"],hu=class{constructor(e,t,n){let i=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(km,"")}static parseTrackName(e){let t=Wm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);qm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=hu;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dl=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,o=s.length,a=new Array(o),l={endingStart:Ms,endingEnd:Ms};for(let c=0;c!==o;++c){let u=s[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=ud,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,o=s/i,a=i/s;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case fd:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case sc:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,o=n===hd;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===ic){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=s,this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Ss,i.endingEnd=Ss):(e?i.endingStart=this.zeroSlopeAtStart?Ss:Ms:i.endingStart=ho,t?i.endingEnd=this.zeroSlopeAtEnd?Ss:Ms:i.endingEnd=ho)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}},Xm=new Float32Array(1),zo=class extends si{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==s;++h){let f=i[h],d=f.name,p=u[d];if(p!==void 0)++p.referenceCount,o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let _=t&&t._propertyBindings[h].binding.parsedPath;p=new fl(Lt.create(n,d,_),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Po(new Float32Array(2),new Float32Array(2),1,Xm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,o=typeof e=="string"?Ns.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=sc),l!==void 0){let h=l.actionByRoot[s];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new dl(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,s),u}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?Ns.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var ju=class ju{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};ju.prototype.isMatrix2=!0;var fu=ju;function qu(r,e,t,n){let i=Ym(n);switch(t){case Pu:return r*e;case Sl:return r*e/i.components*i.byteLength;case wl:return r*e/i.components*i.byteLength;case hs:return r*e*2/i.components*i.byteLength;case Tl:return r*e*2/i.components*i.byteLength;case Iu:return r*e*3/i.components*i.byteLength;case Nn:return r*e*4/i.components*i.byteLength;case El:return r*e*4/i.components*i.byteLength;case Ho:case Go:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Vo:case Wo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Rl:case Pl:return Math.max(r,16)*Math.max(e,8)/4;case Al:case Cl:return Math.max(r,8)*Math.max(e,8)/2;case Il:case Ll:case Fl:case Dl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Nl:case qo:case Ul:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case zl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case ql:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case $l:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case jl:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Zl:case Jl:case Ql:return Math.ceil(r/4)*Math.ceil(e/4)*16;case ec:case tc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Xo:case nc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ym(r){switch(r){case Ln:case Eu:return{byteLength:1,components:1};case Nr:case Au:case tn:return{byteLength:2,components:1};case bl:case Ml:return{byteLength:2,components:4};case Bn:case _l:case Hn:return{byteLength:4,components:1};case Ru:case Cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function jd(){let r=null,e=!1,t=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),t(s,o)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function $m(r){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(r.bindBuffer(c,a),h.length===0)r.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],_=h[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let _=h[d];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zm=`#ifdef USE_ALPHAHASH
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
#endif`,Jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n0=`#ifdef USE_AOMAP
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
#endif`,i0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s0=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,r0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c0=`#ifdef USE_IRIDESCENCE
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
#endif`,u0=`#ifdef USE_BUMPMAP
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,y0=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,_0=`vec3 transformedNormal = objectNormal;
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
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T0="gl_FragColor = linearToOutputTexel( gl_FragColor );",E0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,L0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U0=`#ifdef USE_GRADIENTMAP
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
}`,O0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B0=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,H0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,G0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Y0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,K0=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,j0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,J0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rg=`#if defined( USE_POINTS_UV )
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
#endif`,og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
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
#endif`,fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vg=`#ifdef USE_NORMALMAP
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
#endif`,yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Fg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vg=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jg=`uniform sampler2D t2D;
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`#include <common>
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
}`,n1=`#if DEPTH_PACKING == 3200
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
}`,i1=`#define DISTANCE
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
}`,s1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`uniform float scale;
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
}`,l1=`uniform vec3 diffuse;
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
}`,c1=`#include <common>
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
}`,u1=`uniform vec3 diffuse;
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
}`,h1=`#define LAMBERT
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
}`,f1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,d1=`#define MATCAP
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
}`,p1=`#define MATCAP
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
}`,m1=`#define NORMAL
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
}`,g1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,x1=`#define PHONG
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
}`,v1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,y1=`#define STANDARD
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
}`,_1=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,b1=`#define TOON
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
}`,M1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,S1=`uniform float size;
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
}`,w1=`uniform vec3 diffuse;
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
}`,T1=`#include <common>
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
}`,E1=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,A1=`uniform float rotation;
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
}`,R1=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:jm,alphahash_pars_fragment:Zm,alphamap_fragment:Jm,alphamap_pars_fragment:Qm,alphatest_fragment:e0,alphatest_pars_fragment:t0,aomap_fragment:n0,aomap_pars_fragment:i0,batching_pars_vertex:s0,batching_vertex:r0,begin_vertex:o0,beginnormal_vertex:a0,bsdfs:l0,iridescence_fragment:c0,bumpmap_pars_fragment:u0,clipping_planes_fragment:h0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:d0,clipping_planes_vertex:p0,color_fragment:m0,color_pars_fragment:g0,color_pars_vertex:x0,color_vertex:v0,common:y0,defaultnormal_vertex:_0,displacementmap_pars_vertex:b0,displacementmap_vertex:M0,emissivemap_fragment:S0,emissivemap_pars_fragment:w0,colorspace_fragment:T0,colorspace_pars_fragment:E0,envmap_fragment:A0,envmap_common_pars_fragment:R0,envmap_pars_fragment:C0,envmap_pars_vertex:P0,envmap_physical_pars_fragment:H0,envmap_vertex:I0,fog_vertex:L0,fog_pars_vertex:N0,fog_fragment:F0,fog_pars_fragment:D0,gradientmap_pars_fragment:U0,lightmap_pars_fragment:O0,lights_lambert_fragment:k0,lights_lambert_pars_fragment:z0,lights_pars_begin:B0,lights_toon_fragment:G0,lights_toon_pars_fragment:V0,lights_phong_fragment:W0,lights_phong_pars_fragment:q0,lights_physical_fragment:X0,lights_physical_pars_fragment:Y0,lights_fragment_begin:K0,lights_fragment_maps:$0,lights_fragment_end:j0,lightprobes_pars_fragment:Z0,logdepthbuf_fragment:J0,logdepthbuf_pars_fragment:Q0,logdepthbuf_pars_vertex:eg,logdepthbuf_vertex:tg,map_fragment:ng,map_pars_fragment:ig,map_particle_fragment:sg,map_particle_pars_fragment:rg,metalnessmap_fragment:og,metalnessmap_pars_fragment:ag,morphinstance_vertex:lg,morphcolor_vertex:cg,morphnormal_vertex:ug,morphtarget_pars_vertex:hg,morphtarget_vertex:fg,normal_fragment_begin:dg,normal_fragment_maps:pg,normal_pars_fragment:mg,normal_pars_vertex:gg,normal_vertex:xg,normalmap_pars_fragment:vg,clearcoat_normal_fragment_begin:yg,clearcoat_normal_fragment_maps:_g,clearcoat_pars_fragment:bg,iridescence_pars_fragment:Mg,opaque_fragment:Sg,packing:wg,premultiplied_alpha_fragment:Tg,project_vertex:Eg,dithering_fragment:Ag,dithering_pars_fragment:Rg,roughnessmap_fragment:Cg,roughnessmap_pars_fragment:Pg,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Lg,shadowmap_vertex:Ng,shadowmask_pars_fragment:Fg,skinbase_vertex:Dg,skinning_pars_vertex:Ug,skinning_vertex:Og,skinnormal_vertex:kg,specularmap_fragment:zg,specularmap_pars_fragment:Bg,tonemapping_fragment:Hg,tonemapping_pars_fragment:Gg,transmission_fragment:Vg,transmission_pars_fragment:Wg,uv_pars_fragment:qg,uv_pars_vertex:Xg,uv_vertex:Yg,worldpos_vertex:Kg,background_vert:$g,background_frag:jg,backgroundCube_vert:Zg,backgroundCube_frag:Jg,cube_vert:Qg,cube_frag:e1,depth_vert:t1,depth_frag:n1,distance_vert:i1,distance_frag:s1,equirect_vert:r1,equirect_frag:o1,linedashed_vert:a1,linedashed_frag:l1,meshbasic_vert:c1,meshbasic_frag:u1,meshlambert_vert:h1,meshlambert_frag:f1,meshmatcap_vert:d1,meshmatcap_frag:p1,meshnormal_vert:m1,meshnormal_frag:g1,meshphong_vert:x1,meshphong_frag:v1,meshphysical_vert:y1,meshphysical_frag:_1,meshtoon_vert:b1,meshtoon_frag:M1,points_vert:S1,points_frag:w1,shadow_vert:T1,shadow_frag:E1,sprite_vert:A1,sprite_frag:R1},Le={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},bi={basic:{uniforms:_n([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:_n([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:_n([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:_n([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:_n([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ee(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:_n([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:_n([Le.points,Le.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:_n([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:_n([Le.common,Le.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:_n([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:_n([Le.sprite,Le.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:_n([Le.common,Le.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:_n([Le.lights,Le.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};bi.physical={uniforms:_n([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var lc={r:0,b:0,g:0},C1=new $e,Zd=new Qe;Zd.set(-1,0,0,0,1,0,0,0,1);function P1(r,e,t,n,i,s){let o=new Ee(0),a=i===!0?0:1,l,c,u=null,h=0,f=null;function d(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let M=b.backgroundBlurriness>0;w=e.get(w,M)}return w}function p(b){let w=!1,M=d(b);M===null?m(o,a):M&&M.isColor&&(m(M,1),w=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(b,w){let M=d(w);M&&M.isCubeTexture?(c===void 0&&(c=new _t(new wr(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:zs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,C,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(C1.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zd),c.material.toneMapped=ot.getTransfer(M.colorSpace)!==At,(u!==M||h!==M.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,f=r.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new _t(new Xn(2,2),new Dt({name:"BackgroundMaterial",uniforms:zs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ot.getTransfer(M.colorSpace)!==At,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,f=r.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,w){b.getRGB(lc,Gu(r)),t.buffers.color.setClear(lc.r,lc.g,lc.b,w,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,w=1){o.set(b),a=w,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,m(o,a)},render:p,addToRenderList:_,dispose:g}}function I1(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(z,K,I,P,k){let $=!1,Y=h(z,P,I,K);s!==Y&&(s=Y,c(s.object)),$=d(z,P,I,k),$&&p(z,P,I,k),k!==null&&e.update(k,r.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,M(z,K,I,P),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return r.createVertexArray()}function c(z){return r.bindVertexArray(z)}function u(z){return r.deleteVertexArray(z)}function h(z,K,I,P){let k=P.wireframe===!0,$=n[K.id];$===void 0&&($={},n[K.id]=$);let Y=z.isInstancedMesh===!0?z.id:0,ie=$[Y];ie===void 0&&(ie={},$[Y]=ie);let V=ie[I.id];V===void 0&&(V={},ie[I.id]=V);let oe=V[k];return oe===void 0&&(oe=f(l()),V[k]=oe),oe}function f(z){let K=[],I=[],P=[];for(let k=0;k<t;k++)K[k]=0,I[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:I,attributeDivisors:P,object:z,attributes:{},index:null}}function d(z,K,I,P){let k=s.attributes,$=K.attributes,Y=0,ie=I.getAttributes();for(let V in ie)if(ie[V].location>=0){let ue=k[V],ve=$[V];if(ve===void 0&&(V==="instanceMatrix"&&z.instanceMatrix&&(ve=z.instanceMatrix),V==="instanceColor"&&z.instanceColor&&(ve=z.instanceColor)),ue===void 0||ue.attribute!==ve||ve&&ue.data!==ve.data)return!0;Y++}return s.attributesNum!==Y||s.index!==P}function p(z,K,I,P){let k={},$=K.attributes,Y=0,ie=I.getAttributes();for(let V in ie)if(ie[V].location>=0){let ue=$[V];ue===void 0&&(V==="instanceMatrix"&&z.instanceMatrix&&(ue=z.instanceMatrix),V==="instanceColor"&&z.instanceColor&&(ue=z.instanceColor));let ve={};ve.attribute=ue,ue&&ue.data&&(ve.data=ue.data),k[V]=ve,Y++}s.attributes=k,s.attributesNum=Y,s.index=P}function _(){let z=s.newAttributes;for(let K=0,I=z.length;K<I;K++)z[K]=0}function m(z){g(z,0)}function g(z,K){let I=s.newAttributes,P=s.enabledAttributes,k=s.attributeDivisors;I[z]=1,P[z]===0&&(r.enableVertexAttribArray(z),P[z]=1),k[z]!==K&&(r.vertexAttribDivisor(z,K),k[z]=K)}function b(){let z=s.newAttributes,K=s.enabledAttributes;for(let I=0,P=K.length;I<P;I++)K[I]!==z[I]&&(r.disableVertexAttribArray(I),K[I]=0)}function w(z,K,I,P,k,$,Y){Y===!0?r.vertexAttribIPointer(z,K,I,k,$):r.vertexAttribPointer(z,K,I,P,k,$)}function M(z,K,I,P){_();let k=P.attributes,$=I.getAttributes(),Y=K.defaultAttributeValues;for(let ie in $){let V=$[ie];if(V.location>=0){let oe=k[ie];if(oe===void 0&&(ie==="instanceMatrix"&&z.instanceMatrix&&(oe=z.instanceMatrix),ie==="instanceColor"&&z.instanceColor&&(oe=z.instanceColor)),oe!==void 0){let ue=oe.normalized,ve=oe.itemSize,Se=e.get(oe);if(Se===void 0)continue;let j=Se.buffer,te=Se.type,pe=Se.bytesPerElement,we=te===r.INT||te===r.UNSIGNED_INT||oe.gpuType===_l;if(oe.isInterleavedBufferAttribute){let ye=oe.data,ze=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,rt=oe.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Ne=0;Ne<V.locationSize;Ne++)g(V.location+Ne,ye.meshPerAttribute);z.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ne=0;Ne<V.locationSize;Ne++)m(V.location+Ne);r.bindBuffer(r.ARRAY_BUFFER,j);for(let Ne=0;Ne<V.locationSize;Ne++)w(V.location+Ne,ve/V.locationSize,te,ue,ze*pe,(rt+ve/V.locationSize*Ne)*pe,we)}else{if(oe.isInstancedBufferAttribute){for(let ye=0;ye<V.locationSize;ye++)g(V.location+ye,oe.meshPerAttribute);z.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ye=0;ye<V.locationSize;ye++)m(V.location+ye);r.bindBuffer(r.ARRAY_BUFFER,j);for(let ye=0;ye<V.locationSize;ye++)w(V.location+ye,ve/V.locationSize,te,ue,ve*pe,ve/V.locationSize*ye*pe,we)}}else if(Y!==void 0){let ue=Y[ie];if(ue!==void 0)switch(ue.length){case 2:r.vertexAttrib2fv(V.location,ue);break;case 3:r.vertexAttrib3fv(V.location,ue);break;case 4:r.vertexAttrib4fv(V.location,ue);break;default:r.vertexAttrib1fv(V.location,ue)}}}}b()}function E(){B();for(let z in n){let K=n[z];for(let I in K){let P=K[I];for(let k in P){let $=P[k];for(let Y in $)u($[Y].object),delete $[Y];delete P[k]}}delete n[z]}}function C(z){if(n[z.id]===void 0)return;let K=n[z.id];for(let I in K){let P=K[I];for(let k in P){let $=P[k];for(let Y in $)u($[Y].object),delete $[Y];delete P[k]}}delete n[z.id]}function v(z){for(let K in n){let I=n[K];for(let P in I){let k=I[P];if(k[z.id]===void 0)continue;let $=k[z.id];for(let Y in $)u($[Y].object),delete $[Y];delete k[z.id]}}}function S(z){for(let K in n){let I=n[K],P=z.isInstancedMesh===!0?z.id:0,k=I[P];if(k!==void 0){for(let $ in k){let Y=k[$];for(let ie in Y)u(Y[ie].object),delete Y[ie];delete k[$]}delete I[P],Object.keys(I).length===0&&delete n[K]}}}function B(){O(),o=!0,s!==i&&(s=i,c(s.object))}function O(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:B,resetDefaultState:O,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function L1(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function N1(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==Nn&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let S=v===tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Ln&&v!==Hn&&!S&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),b=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=r.getParameter(r.MAX_SAMPLES),C=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:M,maxSamples:E,samples:C}}function F1(r){let e=this,t=null,n=0,i=!1,s=!1,o=new ni,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,g=r.get(h);if(!i||p===null||p.length===0||s&&!m)s?u(null):c();else{let b=s?0:n,w=b*4,M=g.clippingState||null;l.value=M,M=u(p,f,w,d);for(let E=0;E!==w;++E)M[E]=t[E];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=d+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,M=d;w!==_;++w,M+=4)o.copy(h[w]).applyMatrix4(b,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Zo=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Eo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new wr(5,5,5),s=new Dt({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Ki});s.uniforms.tEquirect.value=t;let o=new _t(i,s),a=t.minFilter;return t.minFilter===yn&&(t.minFilter=Vt),new Rr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Cd=256,D1=3,U1=20,Jd=256,Qd=16,O1=3,k1=new W,z1=new Ee,uc=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Rr(1,10,null),this._boxMesh=new _t(new wr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=k1}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(z1));let m=new Rr(n,i,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cd,zu(e))}_fromTexture(e,t){e.mapping===Us||e.mapping===Ir?this._setSize(e.image.length===0?Cd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Pd(e,!1,!1),n=Math.log2(e)-D1;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Us||e.mapping===Ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Id()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=B1(),this._integrationMaterial=H1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Qd);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-O1)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Jd*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=G1());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}};function Pd(r,e,t){return new Zo(r,{minFilter:yn,generateMipmaps:e,type:tn,colorSpace:Tn,depthBuffer:t})}function Jo(r,e,t){return new Dt({name:r,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Rn,blending:Ki,depthTest:!1,depthWrite:!1})}function B1(){return Jo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function H1(){return Jo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function G1(){return Jo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Id(){return Jo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ld(){return Jo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function V1(r){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===xl||d===vl)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Zo(p.height);return _.fromEquirectangularTexture(r,f),e.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===xl||d===vl,_=d===Us||d===Ir;if(p||_){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new uc(r)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let b=f.image;return p&&b&&b.height>0||_&&b&&l(b)?(n===null&&(n=new uc(r)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===xl?f.mapping=Us:d===vl&&(f.mapping=Ir),f}function l(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function W1(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ws("WebGLRenderer: "+n+" extension not supported."),i}}}function q1(r,e,t,n){let i={},s=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let _=s.get(p);_&&(e.remove(_),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],r.ARRAY_BUFFER)}function h(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let b=_!==null?_.array.length:m.array.length/3-1,w=m.count>=65535?bo:_o,M=new w(Math.ceil(b/3)*6,1),E=M.array;if(_!==null){let v=_.array;g=_.version;for(let S=0,B=0;S<b;S+=3){let O=v[S+0],z=v[S+1],K=v[S+2];E[B++]=O,E[B++]=z,E[B++]=z,E[B++]=K,E[B++]=K,E[B++]=O}}else{g=m.version;for(let v=0,S=0;v<b;v+=3){let B=v+0,O=v+1,z=v+2;E[S++]=B,E[S++]=O,E[S++]=O,E[S++]=z,E[S++]=z,E[S++]=B}}M.version=g;let C=s.get(p);C&&e.remove(C),s.set(p,M)}function f(p){let _=s.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&h(p)}else h(p);return s.get(p)}function d(){for(let p in i){let _=i[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function X1(r,e,t){let n;function i(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){r.drawElements(n,f,s,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(r.drawElementsInstanced(n,f,s,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];t.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Y1(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:je("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function K1(r,e,t){let n=new WeakMap,i=new vt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let B=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",B)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;d===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let M=a.attributes.position.count*w,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let C=new Float32Array(M*E*4*h),v=new mo(C,M,E,h);v.type=Hn,v.needsUpdate=!0;let S=w*4;for(let O=0;O<h;O++){let z=m[O],K=g[O],I=b[O],P=M*E*4*O;for(let k=0;k<z.count;k++){let $=k*S;d===!0&&(i.fromBufferAttribute(z,k),C[P+$+0]=i.x,C[P+$+1]=i.y,C[P+$+2]=i.z,C[P+$+3]=0),p===!0&&(i.fromBufferAttribute(K,k),C[P+$+4]=i.x,C[P+$+5]=i.y,C[P+$+6]=i.z,C[P+$+7]=0),_===!0&&(i.fromBufferAttribute(I,k),C[P+$+8]=i.x,C[P+$+9]=i.y,C[P+$+10]=i.z,C[P+$+11]=I.itemSize===4?i.w:1)}}f={count:h,texture:v,size:new Ue(M,E)},n.set(a,f),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function $1(r,e,t,n,i){let s=new WeakMap;function o(c){let u=i.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var j1={[vu]:"LINEAR_TONE_MAPPING",[yu]:"REINHARD_TONE_MAPPING",[_u]:"CINEON_TONE_MAPPING",[bu]:"ACES_FILMIC_TONE_MAPPING",[Su]:"AGX_TONE_MAPPING",[wu]:"NEUTRAL_TONE_MAPPING",[Mu]:"CUSTOM_TONE_MAPPING"};function Z1(r,e,t,n,i,s){let o=new jt(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Gt;u.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new wt([0,2,0,0,2,0],2));let h=new nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new _t(u,h),d=new Xi(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,b=null,w=[],M=!1;this.setSize=function(E,C){o.setSize(E,C),a!==null&&a.setSize(E,C),l!==null&&l.setSize(E,C);for(let v=0;v<w.length;v++){let S=w[v];S.setSize&&S.setSize(E,C)}},this.setEffects=function(E){w=E,M=w.length>0&&w[0].isRenderPass===!0;let C=o.width,v=o.height;w.length>0&&a===null&&(a=new jt(C,v,{type:tn,depthBuffer:!1,stencilBuffer:!1}),l=new jt(C,v,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let S=i===!0&&w.some(B=>B.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new oi(C,v),s===!0&&(c.format=$i,c.type=ks)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let B=0;B<w.length;B++){let O=w[B];O.setSize&&O.setSize(C,v),S&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(E,C){if(m||E.toneMapping===Kn&&w.length===0)return!1;if(b=C,C!==null){let v=C.width,S=C.height;(o.width!==v||o.height!==S)&&this.setSize(v,S)}return M===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=Kn,!0},this.hasRenderPass=function(){return M},this.end=function(E,C){E.toneMapping=g,m=!0;let v=o,S=a;for(let B=0;B<w.length;B++){let O=w[B];O.enabled!==!1&&(O.render(E,S,v,C),O.needsSwap!==!1&&(v=S,S=S===a?l:a))}if(p!==E.outputColorSpace||_!==E.toneMapping){p=E.outputColorSpace,_=E.toneMapping,h.defines={},ot.getTransfer(p)===At&&(h.defines.SRGB_TRANSFER="");let B=j1[_];B&&(h.defines[B]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(b),E.render(f,d),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var ep=new Xt,tp=new oi(1,1),np=new Ao(1),ip=new mo,sp=new Ja,rp=new Eo,Nd=[],Fd=[],Dd=new Float32Array(16),Ud=new Float32Array(9),Od=new Float32Array(4);function Ur(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Nd[i];if(s===void 0&&(s=new Float32Array(i),Nd[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function ln(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function cn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function fc(r,e){let t=Fd[e];t===void 0&&(t=new Int32Array(e),Fd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function J1(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Q1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;r.uniform2fv(this.addr,e),cn(t,e)}}function ex(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;r.uniform3fv(this.addr,e),cn(t,e)}}function tx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;r.uniform4fv(this.addr,e),cn(t,e)}}function nx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Od.set(n),r.uniformMatrix2fv(this.addr,!1,Od),cn(t,n)}}function ix(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Ud.set(n),r.uniformMatrix3fv(this.addr,!1,Ud),cn(t,n)}}function sx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Dd.set(n),r.uniformMatrix4fv(this.addr,!1,Dd),cn(t,n)}}function rx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function ox(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;r.uniform2iv(this.addr,e),cn(t,e)}}function ax(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;r.uniform3iv(this.addr,e),cn(t,e)}}function lx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;r.uniform4iv(this.addr,e),cn(t,e)}}function cx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function ux(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;r.uniform2uiv(this.addr,e),cn(t,e)}}function hx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;r.uniform3uiv(this.addr,e),cn(t,e)}}function fx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;r.uniform4uiv(this.addr,e),cn(t,e)}}function dc(r){return r.version===0&&(r.compareFunction=Du,r.needsUpdate=!0),r}function dx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=dc(tp):s=ep,t.setTexture2D(e||s,i)}function px(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||sp,i)}function mx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=dc(np):s=rp,t.setTextureCube(e||s,i)}function gx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ip,i)}function xx(r){switch(r){case 5126:return J1;case 35664:return Q1;case 35665:return ex;case 35666:return tx;case 35674:return nx;case 35675:return ix;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ox;case 35668:case 35672:return ax;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return ux;case 36295:return hx;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}function vx(r,e){r.uniform1fv(this.addr,e)}function yx(r,e){let t=Ur(e,this.size,2);r.uniform2fv(this.addr,t)}function _x(r,e){let t=Ur(e,this.size,3);r.uniform3fv(this.addr,t)}function bx(r,e){let t=Ur(e,this.size,4);r.uniform4fv(this.addr,t)}function Mx(r,e){let t=Ur(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Sx(r,e){let t=Ur(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function wx(r,e){let t=Ur(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Tx(r,e){r.uniform1iv(this.addr,e)}function Ex(r,e){r.uniform2iv(this.addr,e)}function Ax(r,e){r.uniform3iv(this.addr,e)}function Rx(r,e){r.uniform4iv(this.addr,e)}function Cx(r,e){r.uniform1uiv(this.addr,e)}function Px(r,e){r.uniform2uiv(this.addr,e)}function Ix(r,e){r.uniform3uiv(this.addr,e)}function Lx(r,e){r.uniform4uiv(this.addr,e)}function Nx(r,e,t){let n=this.cache,i=e.length,s=fc(t,i);ln(n,s)||(r.uniform1iv(this.addr,s),cn(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=dc(tp):o=ep;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,s[a])}function Fx(r,e,t){let n=this.cache,i=e.length,s=fc(t,i);ln(n,s)||(r.uniform1iv(this.addr,s),cn(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||sp,s[o])}function Dx(r,e,t){let n=this.cache,i=e.length,s=fc(t,i);ln(n,s)||(r.uniform1iv(this.addr,s),cn(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=dc(np):o=rp;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,s[a])}function Ux(r,e,t){let n=this.cache,i=e.length,s=fc(t,i);ln(n,s)||(r.uniform1iv(this.addr,s),cn(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||ip,s[o])}function Ox(r){switch(r){case 5126:return vx;case 35664:return yx;case 35665:return _x;case 35666:return bx;case 35674:return Mx;case 35675:return Sx;case 35676:return wx;case 5124:case 35670:return Tx;case 35667:case 35671:return Ex;case 35668:case 35672:return Ax;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Px;case 36295:return Ix;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return Ux}}var Qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xx(t.type)}},eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ox(t.type)}},th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},Zu=/(\w+)(\])?(\[|\.)?/g;function kd(r,e){r.seq.push(e),r.map[e.id]=e}function kx(r,e,t){let n=r.name,i=n.length;for(Zu.lastIndex=0;;){let s=Zu.exec(n),o=Zu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){kd(t,c===void 0?new Qu(a,r,e):new eh(a,r,e));break}else{let h=t.map[a];h===void 0&&(h=new th(a),kd(t,h)),t=h}}}var Dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);kx(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function zd(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var zx=37297,Bx=0;function Hx(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Bd=new Qe;function Gx(r){ot._getMatrix(Bd,ot.workingColorSpace,r);let e=`mat3( ${Bd.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(r)){case fo:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Hd(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Hx(r.getShaderSource(e),a)}else return s}function Vx(r,e){let t=Gx(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wx={[vu]:"Linear",[yu]:"Reinhard",[_u]:"Cineon",[bu]:"ACESFilmic",[Su]:"AgX",[wu]:"Neutral",[Mu]:"Custom"};function qx(r,e){let t=Wx[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cc=new W;function Xx(){ot.getLuminanceCoefficients(cc);let r=cc.x.toFixed(4),e=cc.y.toFixed(4),t=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function Kx(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $x(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function jo(r){return r!==""}function Gd(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(r){return r.replace(jx,Zx)}function Zx(r,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nh(t)}var Jx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wd(r){return r.replace(Jx,Qx)}function Qx(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function qd(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var ev={[Fs]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function tv(r){return ev[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nv={[Ir]:"ENVMAP_MODE_REFRACTION"};function iv(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":nv[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sv={[xu]:"ENVMAP_BLENDING_MULTIPLY",[ad]:"ENVMAP_BLENDING_MIX",[ld]:"ENVMAP_BLENDING_ADD"};function rv(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":sv[r.combine]||"ENVMAP_BLENDING_NONE"}function ov(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=tv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=iv(t),h=rv(t),f=Yx(t),d=Kx(s),p=i.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(jo).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(jo).join(`
`),m.length>0&&(m+=`
`)):(_=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),m=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?st.tonemapping_pars_fragment:"",t.toneMapping!==Kn?qx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Vx("linearToOutputTexel",t.outputColorSpace),Xx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),o=nh(o),o=Gd(o,t),o=Vd(o,t),a=nh(a),a=Gd(a,t),a=Vd(a,t),o=Wd(o),a=Wd(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+_+o,w=g+m+a,M=zd(i,i.VERTEX_SHADER,b),E=zd(i,i.FRAGMENT_SHADER,w);i.attachShader(p,M),i.attachShader(p,E),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function C(O){if(r.debug.checkShaderErrors){let z=i.getProgramInfoLog(p)||"",K=i.getShaderInfoLog(M)||"",I=i.getShaderInfoLog(E)||"",P=z.trim(),k=K.trim(),$=I.trim(),Y=!0,ie=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(Y=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,M,E);else{let V=Hd(i,M,"vertex"),oe=Hd(i,E,"fragment");je("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+P+`
`+V+`
`+oe)}else P!==""?Ge("WebGLProgram: Program Info Log:",P):(k===""||$==="")&&(ie=!1);ie&&(O.diagnostics={runnable:Y,programLog:P,vertexShader:{log:k,prefix:_},fragmentShader:{log:$,prefix:m}})}i.deleteShader(M),i.deleteShader(E),v=new Dr(i,p),S=$x(i,p)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=i.getProgramParameter(p,zx)),B},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var av=0,ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sh(e),t.set(e,n)),n}},sh=class{constructor(e){this.id=av++,this.code=e,this.usedTimes=0}};function lv(r){return r===hs||r===qo||r===Xo}function cv(r,e,t,n,i,s){let o=new go,a=new ih,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,B,O,z,K){let I=O.fog,P=z.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?O.environment:null,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,Y=e.get(v.envMap||k,$),ie=f[v.type],V=n.precision;v.precision!==null&&(V=n.getMaxPrecision(v.precision),V!==v.precision&&Ge("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));let oe=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ue=oe!==void 0?oe.length:0,ve=0;P.morphAttributes.position!==void 0&&(ve=1),P.morphAttributes.normal!==void 0&&(ve=2),P.morphAttributes.color!==void 0&&(ve=3);let Se,j,te,pe;if(ie){let Re=bi[ie];Se=Re.vertexShader,j=Re.fragmentShader}else{Se=v.vertexShader,j=v.fragmentShader;let Re=a.getVertexShaderStage(v),ct=a.getFragmentShaderStage(v);a.update(v,Re,ct),te=Re.id,pe=ct.id}let we=r.getRenderTarget(),ye=r.state.buffers.depth.getReversed(),ze=z.isInstancedMesh===!0,rt=z.isBatchedMesh===!0,Ne=!!v.map,F=!!v.matcap,Je=!!Y,Ye=Je&&Y.isPMREMTexture===!0,dt=!!v.aoMap,pt=!!v.lightMap,Rt=!!v.bumpMap&&v.wireframe===!1,lt=!!v.normalMap,It=!!v.displacementMap,tt=!!v.emissiveMap,bt=!!v.metalnessMap,Ut=!!v.roughnessMap,ft=v.anisotropy>0,H=v.clearcoat>0,We=v.diffuseRoughness>0,qe=v.dispersion>0,mt=v.retroreflectivity>0,Te=v.iridescence>0,Ct=v.sheen>0,Be=v.transmission>0,R=ft&&!!v.anisotropyMap,y=H&&!!v.clearcoatMap,x=H&&!!v.clearcoatNormalMap,A=H&&!!v.clearcoatRoughnessMap,G=We&&!!v.diffuseRoughnessMap,D=Te&&!!v.iridescenceMap,q=Te&&!!v.iridescenceThicknessMap,Q=Ct&&!!v.sheenColorMap,U=Ct&&!!v.sheenRoughnessMap,Z=!!v.specularMap,le=!!v.specularColorMap,L=!!v.specularIntensityMap,se=Be&&!!v.transmissionMap,ne=Be&&!!v.thicknessMap,de=!!v.gradientMap,he=!!v.alphaMap,be=v.alphaTest>0,Pe=!!v.alphaHash,Xe=!!v.extensions,_e=Kn;v.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(_e=r.toneMapping);let He=Ye?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,et={shaderID:ie,shaderType:v.type,shaderName:v.name,vertexShader:Se,fragmentShader:j,defines:v.defines,customVertexShaderID:te,customFragmentShaderID:pe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:rt,batchingColor:rt&&z._colorsTexture!==null,instancing:ze,instancingColor:ze&&z.instanceColor!==null,instancingMorph:ze&&z.morphTexture!==null,outputColorSpace:we===null?r.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ne,matcap:F,envMap:Je,envMapMode:Je&&Y.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?He.length-1:null,envMapSize:Ye?He[0].width:null,aoMap:dt,lightMap:pt,bumpMap:Rt,normalMap:lt,displacementMap:It,emissiveMap:tt,normalMapObjectSpace:lt&&v.normalMapType===pd,normalMapTangentSpace:lt&&v.normalMapType===rc,packedNormalMap:lt&&v.normalMapType===rc&&lv(v.normalMap.format),metalnessMap:bt,roughnessMap:Ut,anisotropy:ft,anisotropyMap:R,clearcoat:H,clearcoatMap:y,clearcoatNormalMap:x,clearcoatRoughnessMap:A,diffuseRoughness:We,diffuseRoughnessMap:G,dispersion:qe,retroreflection:mt,iridescence:Te,iridescenceMap:D,iridescenceThicknessMap:q,sheen:Ct,sheenColorMap:Q,sheenRoughnessMap:U,specularMap:Z,specularColorMap:le,specularIntensityMap:L,transmission:Be,transmissionMap:se,thicknessMap:ne,gradientMap:de,opaque:v.transparent===!1&&v.blending===Pr&&v.alphaToCoverage===!1,alphaMap:he,alphaTest:be,alphaHash:Pe,combine:v.combine,mapUv:Ne&&d(v.map.channel),aoMapUv:dt&&d(v.aoMap.channel),lightMapUv:pt&&d(v.lightMap.channel),bumpMapUv:Rt&&d(v.bumpMap.channel),normalMapUv:lt&&d(v.normalMap.channel),displacementMapUv:It&&d(v.displacementMap.channel),emissiveMapUv:tt&&d(v.emissiveMap.channel),metalnessMapUv:bt&&d(v.metalnessMap.channel),roughnessMapUv:Ut&&d(v.roughnessMap.channel),anisotropyMapUv:R&&d(v.anisotropyMap.channel),clearcoatMapUv:y&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:A&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:G&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:D&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:q&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:U&&d(v.sheenRoughnessMap.channel),specularMapUv:Z&&d(v.specularMap.channel),specularColorMapUv:le&&d(v.specularColorMap.channel),specularIntensityMapUv:L&&d(v.specularIntensityMap.channel),transmissionMapUv:se&&d(v.transmissionMap.channel),thicknessMapUv:ne&&d(v.thicknessMap.channel),alphaMapUv:he&&d(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(lt||ft),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!P.attributes.uv&&(Ne||he),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&lt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ye,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:ve,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:K.filter(Re=>Re.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&B.length>0,shadowMapType:r.shadowMap.type,toneMapping:_e,decodeVideoTexture:Ne&&v.map.isVideoTexture===!0&&ot.getTransfer(v.map.colorSpace)===At,decodeVideoTextureEmissive:tt&&v.emissiveMap.isVideoTexture===!0&&ot.getTransfer(v.emissiveMap.colorSpace)===At,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===an,flipSided:v.side===Rn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Xe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&v.extensions.multiDraw===!0||rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function _(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let B in v.defines)S.push(B),S.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v),S.push(r.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function b(v){let S=f[v.type],B;if(S){let O=bi[S];B=yi.clone(O.uniforms)}else B=v.uniforms;return B}function w(v,S){let B=u.get(S);return B!==void 0?++B.usedTimes:(B=new ov(r,S,v,i),c.push(B),u.set(S,B)),B}function M(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function C(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:b,acquireProgram:w,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:C}}function uv(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function hv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Xd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Yd(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,_,m,g){let b=r[e];return b===void 0?(b={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},r[e]=b):(b.id=f.id,b.object=f,b.geometry=d,b.material=p,b.materialVariant=o(f),b.groupOrder=_,b.renderOrder=f.renderOrder,b.z=m,b.group=g),e++,b}function l(f,d,p,_,m,g,b){b.reversedDepth===!0&&(m=-m);let w=a(f,d,p,_,m,g);p.transmission>0?n.push(w):p.transparent===!0?i.push(w):t.push(w)}function c(f,d,p,_,m,g){let b=a(f,d,p,_,m,g);p.transmission>0?n.unshift(b):p.transparent===!0?i.unshift(b):t.unshift(b)}function u(f,d){t.length>1&&t.sort(f||hv),n.length>1&&n.sort(d||Xd),i.length>1&&i.sort(d||Xd)}function h(){for(let f=e,d=r.length;f<d;f++){let p=r[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:h,sort:u}}function fv(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new Yd,r.set(n,[o])):i>=s.length?(o=new Yd,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function dv(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Ee};break;case"SpotLight":t={position:new W,direction:new W,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new W,halfWidth:new W,halfHeight:new W};break}return r[e.id]=t,t}}}function pv(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var mv=0;function gv(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function xv(r){let e=new dv,t=pv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let i=new W,s=new $e,o=new $e;function a(c){let u=0,h=0,f=0;for(let K=0;K<9;K++)n.probe[K].set(0,0,0);let d=0,p=0,_=0,m=0,g=0,b=0,w=0,M=0,E=0,C=0,v=0,S=0,B=0,O=0;c.sort(gv);for(let K=0,I=c.length;K<I;K++){let P=c[K],k=P.color,$=P.intensity,Y=P.distance,ie=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===hs?ie=P.shadow.map.texture:ie=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=k.r*$,h+=k.g*$,f+=k.b*$;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],$);O++}else if(P.isSunLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let oe=P.shadow,ue=t.get(P);ue.shadowIntensity=oe.intensity,ue.shadowBias=oe.bias,ue.shadowNormalBias=oe.normalBias,ue.shadowRadius=oe.radius,ue.shadowMapSize.copy(oe.mapSize).multiply(oe.getFrameExtents()),n.sunShadow[p]=ue,n.sunShadowMap[p]=ie;let ve=oe.getViewportCount();for(let Se=0;Se<ve;Se++)n.sunShadowMatrix[_+Se]=oe.getMatrix(Se),n.sunShadowCascade[_+Se]=oe._cascadeData[Se];_+=ve,p++}n.sun[d]=V,d++}else if(P.isDirectionalLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let oe=P.shadow,ue=t.get(P);ue.shadowIntensity=oe.intensity,ue.shadowBias=oe.bias,ue.shadowNormalBias=oe.normalBias,ue.shadowRadius=oe.radius,ue.shadowMapSize=oe.mapSize,n.directionalShadow[m]=ue,n.directionalShadowMap[m]=ie,n.directionalShadowMatrix[m]=P.shadow.matrix,E++}n.directional[m]=V,m++}else if(P.isSpotLight){let V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(k).multiplyScalar($),V.distance=Y,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[b]=V;let oe=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,oe.updateMatrices(P),P.castShadow&&B++),n.spotLightMatrix[b]=oe.matrix,P.castShadow){let ue=t.get(P);ue.shadowIntensity=oe.intensity,ue.shadowBias=oe.bias,ue.shadowNormalBias=oe.normalBias,ue.shadowRadius=oe.radius,ue.shadowMapSize=oe.mapSize,n.spotShadow[b]=ue,n.spotShadowMap[b]=ie,v++}b++}else if(P.isRectAreaLight){let V=e.get(P);V.color.copy(k).multiplyScalar($),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[w]=V,w++}else if(P.isPointLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let oe=P.shadow,ue=t.get(P);ue.shadowIntensity=oe.intensity,ue.shadowBias=oe.bias,ue.shadowNormalBias=oe.normalBias,ue.shadowRadius=oe.radius,ue.shadowMapSize=oe.mapSize,ue.shadowCameraNear=oe.camera.near,ue.shadowCameraFar=oe.camera.far,n.pointShadow[g]=ue,n.pointShadowMap[g]=ie,n.pointShadowMatrix[g]=P.shadow.matrix,C++}n.point[g]=V,g++}else if(P.isHemisphereLight){let V=e.get(P);V.skyColor.copy(P.color).multiplyScalar($),V.groundColor.copy(P.groundColor).multiplyScalar($),n.hemi[M]=V,M++}}w>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let z=n.hash;(z.sunLength!==d||z.directionalLength!==m||z.pointLength!==g||z.spotLength!==b||z.rectAreaLength!==w||z.hemiLength!==M||z.numSunShadows!==p||z.numDirectionalShadows!==E||z.numPointShadows!==C||z.numSpotShadows!==v||z.numSpotMaps!==S||z.numLightProbes!==O)&&(n.sun.length=d,n.directional.length=m,n.spot.length=b,n.rectArea.length=w,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-B,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=B,n.numLightProbes=O,z.sunLength=d,z.directionalLength=m,z.pointLength=g,z.spotLength=b,z.rectAreaLength=w,z.hemiLength=M,z.numSunShadows=p,z.numDirectionalShadows=E,z.numPointShadows=C,z.numSpotShadows=v,z.numSpotMaps=S,z.numLightProbes=O,n.version=mv++)}function l(c,u){let h=0,f=0,d=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let b=0,w=c.length;b<w;b++){let M=c[b];if(M.isSunLight){let E=n.sun[h];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),h++}else if(M.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),f++}else if(M.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Kd(r){let e=new xv(r),t=[],n=[],i=[];function s(h){u.camera=h,t.length=0,n.length=0,i.length=0}function o(h){h.isLightProbeGrid?i.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),i.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function vv(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new Kd(r),e.set(i,[a])):s>=o.length?(a=new Kd(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,bv=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Mv=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],$d=new $e,$o=new W,Ju=new W;function Sv(r,e,t){let n=new pi,i=new Ue,s=new Ue,o=new vt,a=new il,l=new sl,c={},u=t.maxTextureSize,h={[Yn]:Rn,[Rn]:Yn,[an]:an},f=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:yv,fragmentShader:_v}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Gt;p.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new _t(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fs;let g=this.type;this.render=function(C,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===Wf&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fs);let B=r.getRenderTarget(),O=r.getActiveCubeFace(),z=r.getActiveMipmapLevel(),K=r.state;K.setBlending(Ki),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let I=g!==this.type;I&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=C.length;P<k;P++){let $=C[P],Y=$.shadow;if(Y===void 0){Ge("WebGLShadowMap:",$,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);let ie=Y.getFrameExtents();i.multiply(ie),s.copy(Y.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/ie.x),i.x=s.x*ie.x,Y.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/ie.y),i.y=s.y*ie.y,Y.mapSize.y=s.y));let V=r.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=V,Y.map===null||I===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Cr){if($.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new jt(i.x,i.y,{format:hs,type:tn,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),Y.map.texture.name=$.name+".shadowMap",Y.map.depthTexture=new oi(i.x,i.y,Hn),Y.map.depthTexture.name=$.name+".shadowMapDepth",Y.map.depthTexture.format=Bi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=$t,Y.map.depthTexture.magFilter=$t}else $.isPointLight?(Y.map=new Zo(i.x),Y.map.depthTexture=new Ao(i.x,Bn)):(Y.map=new jt(i.x,i.y),Y.map.depthTexture=new oi(i.x,i.y,Bn)),Y.map.depthTexture.name=$.name+".shadowMap",Y.map.depthTexture.format=Bi,this.type===Fs?(Y.map.depthTexture.compareFunction=V?Fu:Nu,Y.map.depthTexture.minFilter=Vt,Y.map.depthTexture.magFilter=Vt):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=$t,Y.map.depthTexture.magFilter=$t);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==i.x||Y.map.height!==i.y)&&Y.map.setSize(i.x,i.y);let oe=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();$.isPointLight!==!0&&Y.updateMatrices($,S);let ue=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:S.layers;for(let ve=0;ve<oe;ve++){let Se=Y.getCamera(ve);if($.isPointLight){let j=Y.camera,te=Y.matrix,pe=$.distance||j.far;pe!==j.far&&(j.far=pe,j.updateProjectionMatrix()),$o.setFromMatrixPosition($.matrixWorld),j.position.copy($o),Ju.copy(j.position),Ju.add(bv[ve]),j.up.copy(Mv[ve]),j.lookAt(Ju),j.updateMatrixWorld(),te.makeTranslation(-$o.x,-$o.y,-$o.z),$d.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Y._frustum.setFromProjectionMatrix($d,j.coordinateSystem,j.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)r.setRenderTarget(Y.map,ve),r.clear();else{ve===0&&(r.setRenderTarget(Y.map),r.clear());let j=Y.getViewport(ve);o.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),K.viewport(o)}n=Y.getFrustum(ve),M(v,S,Se,$,ue,this.type)}Y.isPointLightShadow!==!0&&this.type===Cr&&b(Y,S),Y.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(B,O,z)};function b(C,v){let S=e.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null?C.mapPass=new jt(i.x,i.y,{format:hs,type:tn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),f.uniforms.shadow_pass.value=C.map.depthTexture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,r.setRenderTarget(C.mapPass),r.clear(),r.renderBufferDirect(v,null,S,f,_,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,r.setRenderTarget(C.map),r.clear(),r.renderBufferDirect(v,null,S,d,_,null)}function w(C,v,S,B){let O=null,z=S.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(z!==void 0)O=z;else if(O=S.isPointLight===!0?l:a,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let K=O.uuid,I=v.uuid,P=c[K];P===void 0&&(P={},c[K]=P);let k=P[I];k===void 0&&(k=O.clone(),P[I]=k,v.addEventListener("dispose",E)),O=k}if(O.visible=v.visible,O.wireframe=v.wireframe,B===Cr?O.side=v.shadowSide!==null?v.shadowSide:v.side:O.side=v.shadowSide!==null?v.shadowSide:h[v.side],O.alphaMap=v.alphaMap,O.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,O.map=v.map,O.clipShadows=v.clipShadows,O.clippingPlanes=v.clippingPlanes,O.clipIntersection=v.clipIntersection,O.displacementMap=v.displacementMap,O.displacementScale=v.displacementScale,O.displacementBias=v.displacementBias,O.wireframeLinewidth=v.wireframeLinewidth,O.linewidth=v.linewidth,S.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let K=r.properties.get(O);K.light=S}return O}function M(C,v,S,B,O,z){if(C.visible===!1)return;if(C.layers.test(O)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&z===Cr)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,C.matrixWorld);let P=e.update(C),k=C.material;if(Array.isArray(k)){let $=P.groups;for(let Y=0,ie=$.length;Y<ie;Y++){let V=$[Y],oe=k[V.materialIndex];if(oe&&oe.visible){let ue=w(C,oe,B,z);C.onBeforeShadow(r,C,v,S,P,ue,V),r.renderBufferDirect(S,null,P,ue,C,V),C.onAfterShadow(r,C,v,S,P,ue,V)}}}else if(k.visible){let $=w(C,k,B,z);C.onBeforeShadow(r,C,v,S,P,$,null),r.renderBufferDirect(S,null,P,$,C,null),C.onAfterShadow(r,C,v,S,P,$,null)}}let I=C.children;for(let P=0,k=I.length;P<k;P++)M(I[P],v,S,B,O,z)}function E(C){C.target.removeEventListener("dispose",E);for(let S in c){let B=c[S],O=C.target.uuid;O in B&&(B[O].dispose(),delete B[O])}}}function wv(r,e){function t(){let L=!1,se=new vt,ne=null,de=new vt(0,0,0,0);return{setMask:function(he){ne!==he&&!L&&(r.colorMask(he,he,he,he),ne=he)},setLocked:function(he){L=he},setClear:function(he,be,Pe,Xe,_e){_e===!0&&(he*=Xe,be*=Xe,Pe*=Xe),se.set(he,be,Pe,Xe),de.equals(se)===!1&&(r.clearColor(he,be,Pe,Xe),de.copy(se))},reset:function(){L=!1,ne=null,de.set(-1,0,0,0)}}}function n(){let L=!1,se=!1,ne=null,de=null,he=null;return{setReversed:function(be){if(se!==be){let Pe=e.get("EXT_clip_control");be?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),se=be;let Xe=he;he=null,this.setClear(Xe)}},getReversed:function(){return se},setTest:function(be){be?ye(r.DEPTH_TEST):ze(r.DEPTH_TEST)},setMask:function(be){ne!==be&&!L&&(r.depthMask(be),ne=be)},setFunc:function(be){if(se&&(be=wd[be]),de!==be){switch(be){case Va:r.depthFunc(r.NEVER);break;case Wa:r.depthFunc(r.ALWAYS);break;case qa:r.depthFunc(r.LESS);break;case pr:r.depthFunc(r.LEQUAL);break;case Xa:r.depthFunc(r.EQUAL);break;case Ya:r.depthFunc(r.GEQUAL);break;case Ka:r.depthFunc(r.GREATER);break;case $a:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}de=be}},setLocked:function(be){L=be},setClear:function(be){he!==be&&(he=be,se&&(be=1-be),r.clearDepth(be))},reset:function(){L=!1,ne=null,de=null,he=null,se=!1}}}function i(){let L=!1,se=null,ne=null,de=null,he=null,be=null,Pe=null,Xe=null,_e=null;return{setTest:function(He){L||(He?ye(r.STENCIL_TEST):ze(r.STENCIL_TEST))},setMask:function(He){se!==He&&!L&&(r.stencilMask(He),se=He)},setFunc:function(He,et,Re){(ne!==He||de!==et||he!==Re)&&(r.stencilFunc(He,et,Re),ne=He,de=et,he=Re)},setOp:function(He,et,Re){(be!==He||Pe!==et||Xe!==Re)&&(r.stencilOp(He,et,Re),be=He,Pe=et,Xe=Re)},setLocked:function(He){L=He},setClear:function(He){_e!==He&&(r.clearStencil(He),_e=He)},reset:function(){L=!1,se=null,ne=null,de=null,he=null,be=null,Pe=null,Xe=null,_e=null}}}let s=new t,o=new n,a=new i,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],_=null,m=!1,g=null,b=null,w=null,M=null,E=null,C=null,v=null,S=new Ee(0,0,0),B=0,O=!1,z=null,K=null,I=null,P=null,k=null,$=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ie=0,V=r.getParameter(r.VERSION);V.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(V)[1]),Y=ie>=1):V.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),Y=ie>=2);let oe=null,ue={},ve=r.getParameter(r.SCISSOR_BOX),Se=r.getParameter(r.VIEWPORT),j=new vt().fromArray(ve),te=new vt().fromArray(Se);function pe(L,se,ne,de){let he=new Uint8Array(4),be=r.createTexture();r.bindTexture(L,be),r.texParameteri(L,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(L,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Pe=0;Pe<ne;Pe++)L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?r.texImage3D(se,0,r.RGBA,1,1,de,0,r.RGBA,r.UNSIGNED_BYTE,he):r.texImage2D(se+Pe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,he);return be}let we={};we[r.TEXTURE_2D]=pe(r.TEXTURE_2D,r.TEXTURE_2D,1),we[r.TEXTURE_CUBE_MAP]=pe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[r.TEXTURE_2D_ARRAY]=pe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),we[r.TEXTURE_3D]=pe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ye(r.DEPTH_TEST),o.setFunc(pr),Rt(!1),lt(du),ye(r.CULL_FACE),dt(Ki);function ye(L){u[L]!==!0&&(r.enable(L),u[L]=!0)}function ze(L){u[L]!==!1&&(r.disable(L),u[L]=!1)}function rt(L,se){return f[L]!==se?(r.bindFramebuffer(L,se),f[L]=se,L===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=se),L===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=se),!0):!1}function Ne(L,se){let ne=p,de=!1;if(L){ne=d.get(se),ne===void 0&&(ne=[],d.set(se,ne));let he=L.textures;if(ne.length!==he.length||ne[0]!==r.COLOR_ATTACHMENT0){for(let be=0,Pe=he.length;be<Pe;be++)ne[be]=r.COLOR_ATTACHMENT0+be;ne.length=he.length,de=!0}}else ne[0]!==r.BACK&&(ne[0]=r.BACK,de=!0);de&&r.drawBuffers(ne)}function F(L){return _!==L?(r.useProgram(L),_=L,!0):!1}let Je={[Ds]:r.FUNC_ADD,[qf]:r.FUNC_SUBTRACT,[Xf]:r.FUNC_REVERSE_SUBTRACT};Je[Yf]=r.MIN,Je[Kf]=r.MAX;let Ye={[$f]:r.ZERO,[gl]:r.ONE,[jf]:r.SRC_COLOR,[gu]:r.SRC_ALPHA,[nd]:r.SRC_ALPHA_SATURATE,[ed]:r.DST_COLOR,[Jf]:r.DST_ALPHA,[Zf]:r.ONE_MINUS_SRC_COLOR,[Bo]:r.ONE_MINUS_SRC_ALPHA,[td]:r.ONE_MINUS_DST_COLOR,[Qf]:r.ONE_MINUS_DST_ALPHA,[id]:r.CONSTANT_COLOR,[sd]:r.ONE_MINUS_CONSTANT_COLOR,[rd]:r.CONSTANT_ALPHA,[od]:r.ONE_MINUS_CONSTANT_ALPHA};function dt(L,se,ne,de,he,be,Pe,Xe,_e,He){if(L===Ki){m===!0&&(ze(r.BLEND),m=!1);return}if(m===!1&&(ye(r.BLEND),m=!0),L!==ml){if(L!==g||He!==O){if((b!==Ds||E!==Ds)&&(r.blendEquation(r.FUNC_ADD),b=Ds,E=Ds),He)switch(L){case Pr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case zn:r.blendFunc(r.ONE,r.ONE);break;case pu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case mu:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:je("WebGLState: Invalid blending: ",L);break}else switch(L){case Pr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case zn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case pu:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mu:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",L);break}w=null,M=null,C=null,v=null,S.set(0,0,0),B=0,g=L,O=He}return}he=he||se,be=be||ne,Pe=Pe||de,(se!==b||he!==E)&&(r.blendEquationSeparate(Je[se],Je[he]),b=se,E=he),(ne!==w||de!==M||be!==C||Pe!==v)&&(r.blendFuncSeparate(Ye[ne],Ye[de],Ye[be],Ye[Pe]),w=ne,M=de,C=be,v=Pe),(Xe.equals(S)===!1||_e!==B)&&(r.blendColor(Xe.r,Xe.g,Xe.b,_e),S.copy(Xe),B=_e),g=L,O=!1}function pt(L,se){L.side===an?ze(r.CULL_FACE):ye(r.CULL_FACE);let ne=L.side===Rn;se&&(ne=!ne),Rt(ne),L.blending===Pr&&L.transparent===!1?dt(Ki):dt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);let de=L.stencilWrite;a.setTest(de),de&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),tt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ye(r.SAMPLE_ALPHA_TO_COVERAGE):ze(r.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(L){z!==L&&(L?r.frontFace(r.CW):r.frontFace(r.CCW),z=L)}function lt(L){L!==Gf?(ye(r.CULL_FACE),L!==K&&(L===du?r.cullFace(r.BACK):L===Vf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ze(r.CULL_FACE),K=L}function It(L){L!==I&&(Y&&r.lineWidth(L),I=L)}function tt(L,se,ne){L?(ye(r.POLYGON_OFFSET_FILL),(P!==se||k!==ne)&&(P=se,k=ne,o.getReversed()&&(se=-se,ne=-ne),r.polygonOffset(se,ne))):ze(r.POLYGON_OFFSET_FILL)}function bt(L){L?ye(r.SCISSOR_TEST):ze(r.SCISSOR_TEST)}function Ut(L){L===void 0&&(L=r.TEXTURE0+$-1),oe!==L&&(r.activeTexture(L),oe=L)}function ft(L,se,ne){ne===void 0&&(oe===null?ne=r.TEXTURE0+$-1:ne=oe);let de=ue[ne];de===void 0&&(de={type:void 0,texture:void 0},ue[ne]=de),(de.type!==L||de.texture!==se)&&(oe!==ne&&(r.activeTexture(ne),oe=ne),r.bindTexture(L,se||we[L]),de.type=L,de.texture=se)}function H(){let L=ue[oe];L!==void 0&&L.type!==void 0&&(r.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function We(){try{r.compressedTexImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function qe(){try{r.compressedTexImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function mt(){try{r.texSubImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function Te(){try{r.texSubImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function Ct(){try{r.compressedTexSubImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function Be(){try{r.compressedTexSubImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function R(){try{r.texStorage2D(...arguments)}catch(L){je("WebGLState:",L)}}function y(){try{r.texStorage3D(...arguments)}catch(L){je("WebGLState:",L)}}function x(){try{r.texImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function A(){try{r.texImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function G(L){return h[L]!==void 0?h[L]:r.getParameter(L)}function D(L,se){h[L]!==se&&(r.pixelStorei(L,se),h[L]=se)}function q(L){j.equals(L)===!1&&(r.scissor(L.x,L.y,L.z,L.w),j.copy(L))}function Q(L){te.equals(L)===!1&&(r.viewport(L.x,L.y,L.z,L.w),te.copy(L))}function U(L,se){let ne=c.get(se);ne===void 0&&(ne=new WeakMap,c.set(se,ne));let de=ne.get(L);de===void 0&&(de=r.getUniformBlockIndex(se,L.name),r.uniformBlockBinding(se,de,de),ne.set(L,de))}function Z(L,se,ne){let he=c.get(se).get(L);l[he]!==ne&&(r.bindBufferBase(r.UNIFORM_BUFFER,he,ne),l[he]=ne)}function le(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},h={},oe=null,ue={},f={},l={},d=new WeakMap,p=[],_=null,m=!1,g=null,b=null,w=null,M=null,E=null,C=null,v=null,S=new Ee(0,0,0),B=0,O=!1,z=null,K=null,I=null,P=null,k=null,j.set(0,0,r.canvas.width,r.canvas.height),te.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ye,disable:ze,bindFramebuffer:rt,drawBuffers:Ne,useProgram:F,setBlending:dt,setMaterial:pt,setFlipSided:Rt,setCullFace:lt,setLineWidth:It,setPolygonOffset:tt,setScissorTest:bt,activeTexture:Ut,bindTexture:ft,unbindTexture:H,compressedTexImage2D:We,compressedTexImage3D:qe,texImage2D:x,texImage3D:A,pixelStorei:D,getParameter:G,updateUBOMapping:U,uniformBlockBinding:Z,texStorage2D:R,texStorage3D:y,texSubImage2D:mt,texSubImage3D:Te,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Be,scissor:q,viewport:Q,reset:le}}function Tv(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(y=>p.delete(y)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,x){return m?new OffscreenCanvas(y,x):xr("canvas")}function b(y,x,A){let G=1,D=R(y);if((D.width>A||D.height>A)&&(G=A/Math.max(D.width,D.height)),G<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let q=Math.floor(G*D.width),Q=Math.floor(G*D.height);f===void 0&&(f=g(q,Q));let U=x?g(q,Q):f;return U.width=q,U.height=Q,U.getContext("2d").drawImage(y,0,0,q,Q),Ge("WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+q+"x"+Q+")."),U}else return"data"in y&&Ge("WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),y;return y}function w(y){return y.generateMipmaps}function M(y){r.generateMipmap(y)}function E(y){return y.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?r.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function C(y,x,A,G,D,q=!1){if(y!==null){if(r[y]!==void 0)return r[y];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let Q;G&&(Q=e.get("EXT_texture_norm16"),Q||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let U=x;if(x===r.RED&&(A===r.FLOAT&&(U=r.R32F),A===r.HALF_FLOAT&&(U=r.R16F),A===r.UNSIGNED_BYTE&&(U=r.R8),A===r.UNSIGNED_SHORT&&Q&&(U=Q.R16_EXT),A===r.SHORT&&Q&&(U=Q.R16_SNORM_EXT)),x===r.RED_INTEGER&&(A===r.UNSIGNED_BYTE&&(U=r.R8UI),A===r.UNSIGNED_SHORT&&(U=r.R16UI),A===r.UNSIGNED_INT&&(U=r.R32UI),A===r.BYTE&&(U=r.R8I),A===r.SHORT&&(U=r.R16I),A===r.INT&&(U=r.R32I)),x===r.RG&&(A===r.FLOAT&&(U=r.RG32F),A===r.HALF_FLOAT&&(U=r.RG16F),A===r.UNSIGNED_BYTE&&(U=r.RG8),A===r.UNSIGNED_SHORT&&Q&&(U=Q.RG16_EXT),A===r.SHORT&&Q&&(U=Q.RG16_SNORM_EXT)),x===r.RG_INTEGER&&(A===r.UNSIGNED_BYTE&&(U=r.RG8UI),A===r.UNSIGNED_SHORT&&(U=r.RG16UI),A===r.UNSIGNED_INT&&(U=r.RG32UI),A===r.BYTE&&(U=r.RG8I),A===r.SHORT&&(U=r.RG16I),A===r.INT&&(U=r.RG32I)),x===r.RGB_INTEGER&&(A===r.UNSIGNED_BYTE&&(U=r.RGB8UI),A===r.UNSIGNED_SHORT&&(U=r.RGB16UI),A===r.UNSIGNED_INT&&(U=r.RGB32UI),A===r.BYTE&&(U=r.RGB8I),A===r.SHORT&&(U=r.RGB16I),A===r.INT&&(U=r.RGB32I)),x===r.RGBA_INTEGER&&(A===r.UNSIGNED_BYTE&&(U=r.RGBA8UI),A===r.UNSIGNED_SHORT&&(U=r.RGBA16UI),A===r.UNSIGNED_INT&&(U=r.RGBA32UI),A===r.BYTE&&(U=r.RGBA8I),A===r.SHORT&&(U=r.RGBA16I),A===r.INT&&(U=r.RGBA32I)),x===r.RGB&&(A===r.UNSIGNED_SHORT&&Q&&(U=Q.RGB16_EXT),A===r.SHORT&&Q&&(U=Q.RGB16_SNORM_EXT),A===r.UNSIGNED_INT_5_9_9_9_REV&&(U=r.RGB9_E5),A===r.UNSIGNED_INT_10F_11F_11F_REV&&(U=r.R11F_G11F_B10F)),x===r.RGBA){let Z=q?fo:ot.getTransfer(D);A===r.FLOAT&&(U=r.RGBA32F),A===r.HALF_FLOAT&&(U=r.RGBA16F),A===r.UNSIGNED_BYTE&&(U=Z===At?r.SRGB8_ALPHA8:r.RGBA8),A===r.UNSIGNED_SHORT&&Q&&(U=Q.RGBA16_EXT),A===r.SHORT&&Q&&(U=Q.RGBA16_SNORM_EXT),A===r.UNSIGNED_SHORT_4_4_4_4&&(U=r.RGBA4),A===r.UNSIGNED_SHORT_5_5_5_1&&(U=r.RGB5_A1)}return(U===r.R16F||U===r.R32F||U===r.RG16F||U===r.RG32F||U===r.RGBA16F||U===r.RGBA32F)&&e.get("EXT_color_buffer_float"),U}function v(y,x){let A;return y?x===null||x===Bn||x===ks?A=r.DEPTH24_STENCIL8:x===Hn?A=r.DEPTH32F_STENCIL8:x===Nr&&(A=r.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Bn||x===ks?A=r.DEPTH_COMPONENT24:x===Hn?A=r.DEPTH_COMPONENT32F:x===Nr&&(A=r.DEPTH_COMPONENT16),A}function S(y,x){return w(y)===!0||y.isFramebufferTexture&&y.minFilter!==$t&&y.minFilter!==Vt?Math.log2(Math.max(x.width,x.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?x.mipmaps.length:1}function B(y){let x=new WeakRef(y);n.get(y).__ref=x,p.add(x),_.register(y,x,x)}function O(y){let x=n.get(y).__ref;x!==void 0&&(p.delete(x),_.unregister(x))}function z(y){I(y.target)}function K(y){P(y.target)}function I(y){y.removeEventListener("dispose",z),O(y),$(y),y.isVideoTexture&&u.delete(y),y.isHTMLTexture&&h.delete(y)}function P(y){y.removeEventListener("dispose",K),O(y),ie(y)}function k(){for(let y of p){let x=y.deref();x!==void 0&&(x.isRenderTarget===!0?P(x):I(x))}p.clear(),h.clear()}function $(y){let x=n.get(y);if(x.__webglInit===void 0)return;let A=y.source,G=d.get(A);if(G){let D=G[x.__cacheKey];D.usedTimes--,D.usedTimes===0&&Y(y),Object.keys(G).length===0&&d.delete(A)}n.remove(y)}function Y(y){let x=n.get(y);r.deleteTexture(x.__webglTexture);let A=y.source,G=d.get(A);delete G[x.__cacheKey],o.memory.textures--}function ie(y){let x=n.get(y);x.__depthDisposeCallback&&x.__depthDisposeCallback();let A=y.depthTexture;if(A&&A.renderTarget===y&&I(A),y.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(x.__webglFramebuffer[D]))for(let q=0;q<x.__webglFramebuffer[D].length;q++)r.deleteFramebuffer(x.__webglFramebuffer[D][q]);else r.deleteFramebuffer(x.__webglFramebuffer[D]);x.__webglDepthbuffer&&r.deleteRenderbuffer(x.__webglDepthbuffer[D])}else{if(Array.isArray(x.__webglFramebuffer))for(let D=0;D<x.__webglFramebuffer.length;D++)r.deleteFramebuffer(x.__webglFramebuffer[D]);else r.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&r.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&r.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let D=0;D<x.__webglColorRenderbuffer.length;D++)x.__webglColorRenderbuffer[D]&&r.deleteRenderbuffer(x.__webglColorRenderbuffer[D]);x.__webglDepthRenderbuffer&&r.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let G=y.textures;for(let D=0,q=G.length;D<q;D++){let Q=n.get(G[D]);Q.__webglTexture&&(r.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(G[D])}n.remove(y)}let V=0;function oe(){V=0}function ue(){return V}function ve(y){V=y}function Se(){let y=V;return y>=i.maxTextures&&Ge("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+i.maxTextures),V+=1,y}function j(y){let x=[];return x.push(y.wrapS),x.push(y.wrapT),x.push(y.wrapR||0),x.push(y.magFilter),x.push(y.minFilter),x.push(y.anisotropy),x.push(y.internalFormat),x.push(y.format),x.push(y.type),x.push(y.generateMipmaps),x.push(y.mipmapsAutoUpdate),x.push(y.premultiplyAlpha),x.push(y.flipY),x.push(y.unpackAlignment),x.push(y.colorSpace),x.join()}function te(y,x){let A=n.get(y);if(y.isVideoTexture&&Ct(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&A.__version!==y.version){let G=y.image;if(G===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(A,y,x);return}}else y.isExternalTexture&&(A.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,A.__webglTexture,r.TEXTURE0+x)}function pe(y,x){let A=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&A.__version!==y.version){pt(A,y,x);return}else y.isExternalTexture&&(A.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,A.__webglTexture,r.TEXTURE0+x)}function we(y,x){let A=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&A.__version!==y.version){pt(A,y,x);return}t.bindTexture(r.TEXTURE_3D,A.__webglTexture,r.TEXTURE0+x)}function ye(y,x){let A=n.get(y);if(y.version>0&&A.__version!==y.version){Rt(A,y,x);return}t.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+x)}let ze={[ii]:r.REPEAT,[Wn]:r.CLAMP_TO_EDGE,[mr]:r.MIRRORED_REPEAT},rt={[$t]:r.NEAREST,[yl]:r.NEAREST_MIPMAP_NEAREST,[Os]:r.NEAREST_MIPMAP_LINEAR,[Vt]:r.LINEAR,[Lr]:r.LINEAR_MIPMAP_NEAREST,[yn]:r.LINEAR_MIPMAP_LINEAR},Ne={[gd]:r.NEVER,[Du]:r.ALWAYS,[xd]:r.LESS,[Nu]:r.LEQUAL,[vd]:r.EQUAL,[Fu]:r.GEQUAL,[yd]:r.GREATER,[_d]:r.NOTEQUAL};function F(y,x){if(x.type===Hn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Vt||x.magFilter===Lr||x.magFilter===Os||x.magFilter===yn||x.minFilter===Vt||x.minFilter===Lr||x.minFilter===Os||x.minFilter===yn)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(y,r.TEXTURE_WRAP_S,ze[x.wrapS]),r.texParameteri(y,r.TEXTURE_WRAP_T,ze[x.wrapT]),(y===r.TEXTURE_3D||y===r.TEXTURE_2D_ARRAY)&&r.texParameteri(y,r.TEXTURE_WRAP_R,ze[x.wrapR]),r.texParameteri(y,r.TEXTURE_MAG_FILTER,rt[x.magFilter]),r.texParameteri(y,r.TEXTURE_MIN_FILTER,rt[x.minFilter]),x.compareFunction&&(r.texParameteri(y,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(y,r.TEXTURE_COMPARE_FUNC,Ne[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===$t||x.minFilter!==Os&&x.minFilter!==yn||x.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let A=e.get("EXT_texture_filter_anisotropic");r.texParameterf(y,A.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Je(y,x){let A=!1;y.__webglInit===void 0&&(y.__webglInit=!0,x.addEventListener("dispose",z),B(x));let G=x.source,D=d.get(G);D===void 0&&(D={},d.set(G,D));let q=j(x);if(q!==y.__cacheKey){D[q]===void 0&&(D[q]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,A=!0),D[q].usedTimes++;let Q=D[y.__cacheKey];Q!==void 0&&(D[y.__cacheKey].usedTimes--,Q.usedTimes===0&&Y(x)),y.__cacheKey=q,y.__webglTexture=D[q].texture}return A}function Ye(y,x,A){return Math.floor(Math.floor(y/A)/x)}function dt(y,x,A,G){let q=y.updateRanges;if(q.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,x.width,x.height,A,G,x.data);else{q.sort((L,se)=>L.start-se.start);let Q=0;for(let L=1;L<q.length;L++){let se=q[Q],ne=q[L],de=se.start+se.count,he=Ye(ne.start,x.width,4),be=Ye(se.start,x.width,4);ne.start<=de+1&&he===be&&Ye(ne.start+ne.count-1,x.width,4)===he?se.count=Math.max(se.count,ne.start+ne.count-se.start):(++Q,q[Q]=ne)}q.length=Q+1;let U=t.getParameter(r.UNPACK_ROW_LENGTH),Z=t.getParameter(r.UNPACK_SKIP_PIXELS),le=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,x.width);for(let L=0,se=q.length;L<se;L++){let ne=q[L],de=Math.floor(ne.start/4),he=Math.ceil(ne.count/4),be=de%x.width,Pe=Math.floor(de/x.width),Xe=he,_e=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,be),t.pixelStorei(r.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(r.TEXTURE_2D,0,be,Pe,Xe,_e,A,G,x.data)}y.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,U),t.pixelStorei(r.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(r.UNPACK_SKIP_ROWS,le)}}function pt(y,x,A){let G=r.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(G=r.TEXTURE_2D_ARRAY),x.isData3DTexture&&(G=r.TEXTURE_3D);let D=Je(y,x),q=x.source;t.bindTexture(G,y.__webglTexture,r.TEXTURE0+A);let Q=n.get(q);if(q.version!==Q.__version||D===!0){if(t.activeTexture(r.TEXTURE0+A),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let _e=ot.getPrimaries(ot.workingColorSpace),He=x.colorSpace===$n?null:ot.getPrimaries(x.colorSpace),et=x.colorSpace===$n||_e===He?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(r.UNPACK_ALIGNMENT,x.unpackAlignment);let Z=b(x.image,!1,i.maxTextureSize);Z=Be(x,Z);let le=s.convert(x.format,x.colorSpace),L=s.convert(x.type),se=C(x.internalFormat,le,L,x.normalized,x.colorSpace,x.isVideoTexture);F(G,x);let ne,de=x.mipmaps,he=x.isVideoTexture!==!0,be=Q.__version===void 0||D===!0,Pe=q.dataReady,Xe=S(x,Z);if(x.isDepthTexture)se=v(x.format===$i,x.type),be&&(he?t.texStorage2D(r.TEXTURE_2D,1,se,Z.width,Z.height):t.texImage2D(r.TEXTURE_2D,0,se,Z.width,Z.height,0,le,L,null));else if(x.isDataTexture)if(de.length>0){he&&be&&t.texStorage2D(r.TEXTURE_2D,Xe,se,de[0].width,de[0].height);for(let _e=0,He=de.length;_e<He;_e++)ne=de[_e],he?Pe&&t.texSubImage2D(r.TEXTURE_2D,_e,0,0,ne.width,ne.height,le,L,ne.data):t.texImage2D(r.TEXTURE_2D,_e,se,ne.width,ne.height,0,le,L,ne.data);x.generateMipmaps=!1}else he?(be&&t.texStorage2D(r.TEXTURE_2D,Xe,se,Z.width,Z.height),Pe&&dt(x,Z,le,L)):t.texImage2D(r.TEXTURE_2D,0,se,Z.width,Z.height,0,le,L,Z.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){he&&be&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Xe,se,de[0].width,de[0].height,Z.depth);for(let _e=0,He=de.length;_e<He;_e++)if(ne=de[_e],x.format!==Nn)if(le!==null)if(he){if(Pe)if(x.layerUpdates.size>0){let et=qu(ne.width,ne.height,x.format,x.type);for(let Re of x.layerUpdates){let ct=ne.data.subarray(Re*et/ne.data.BYTES_PER_ELEMENT,(Re+1)*et/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,_e,0,0,Re,ne.width,ne.height,1,le,ct)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,_e,0,0,0,ne.width,ne.height,Z.depth,le,ne.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,_e,se,ne.width,ne.height,Z.depth,0,ne.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Pe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,_e,0,0,0,ne.width,ne.height,Z.depth,le,L,ne.data):t.texImage3D(r.TEXTURE_2D_ARRAY,_e,se,ne.width,ne.height,Z.depth,0,le,L,ne.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{he&&be&&t.texStorage2D(r.TEXTURE_2D,Xe,se,de[0].width,de[0].height);for(let _e=0,He=de.length;_e<He;_e++)ne=de[_e],x.format!==Nn?le!==null?he?Pe&&t.compressedTexSubImage2D(r.TEXTURE_2D,_e,0,0,ne.width,ne.height,le,ne.data):t.compressedTexImage2D(r.TEXTURE_2D,_e,se,ne.width,ne.height,0,ne.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Pe&&t.texSubImage2D(r.TEXTURE_2D,_e,0,0,ne.width,ne.height,le,L,ne.data):t.texImage2D(r.TEXTURE_2D,_e,se,ne.width,ne.height,0,le,L,ne.data)}else if(x.isDataArrayTexture)if(he){if(be&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Xe,se,Z.width,Z.height,Z.depth),Pe)if(x.layerUpdates.size>0){let _e=qu(Z.width,Z.height,x.format,x.type);for(let He of x.layerUpdates){let et=Z.data.subarray(He*_e/Z.data.BYTES_PER_ELEMENT,(He+1)*_e/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,He,Z.width,Z.height,1,le,L,et)}x.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,le,L,Z.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,se,Z.width,Z.height,Z.depth,0,le,L,Z.data);else if(x.isData3DTexture)he?(be&&t.texStorage3D(r.TEXTURE_3D,Xe,se,Z.width,Z.height,Z.depth),Pe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,le,L,Z.data)):t.texImage3D(r.TEXTURE_3D,0,se,Z.width,Z.height,Z.depth,0,le,L,Z.data);else if(x.isFramebufferTexture){if(be)if(he)t.texStorage2D(r.TEXTURE_2D,Xe,se,Z.width,Z.height);else{let _e=Z.width,He=Z.height;for(let et=0;et<Xe;et++)t.texImage2D(r.TEXTURE_2D,et,se,_e,He,0,le,L,null),_e>>=1,He>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in r){let _e=r.canvas;if(_e.hasAttribute("layoutsubtree")||_e.setAttribute("layoutsubtree","true"),Z.parentNode!==_e){_e.appendChild(Z),h.add(x),_e.onpaint=He=>{let et=He.changedElements;for(let Re of h)et.includes(Re.image)&&(Re.needsUpdate=!0)},_e.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,Z);else{let et=r.RGBA,Re=r.RGBA,ct=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,et,Re,ct,Z)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(de.length>0){if(he&&be){let _e=R(de[0]);t.texStorage2D(r.TEXTURE_2D,Xe,se,_e.width,_e.height)}for(let _e=0,He=de.length;_e<He;_e++)ne=de[_e],he?Pe&&t.texSubImage2D(r.TEXTURE_2D,_e,0,0,le,L,ne):t.texImage2D(r.TEXTURE_2D,_e,se,le,L,ne);x.generateMipmaps=!1}else if(he){if(be){let _e=R(Z);t.texStorage2D(r.TEXTURE_2D,Xe,se,_e.width,_e.height)}Pe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,le,L,Z)}else t.texImage2D(r.TEXTURE_2D,0,se,le,L,Z);w(x)&&x.mipmapsAutoUpdate===!0&&M(G),Q.__version=q.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function Rt(y,x,A){if(x.image.length!==6)return;let G=Je(y,x),D=x.source;t.bindTexture(r.TEXTURE_CUBE_MAP,y.__webglTexture,r.TEXTURE0+A);let q=n.get(D);if(D.version!==q.__version||G===!0){t.activeTexture(r.TEXTURE0+A);let Q=ot.getPrimaries(ot.workingColorSpace),U=x.colorSpace===$n?null:ot.getPrimaries(x.colorSpace),Z=x.colorSpace===$n||Q===U?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let le=x.isCompressedTexture||x.image[0].isCompressedTexture,L=x.image[0]&&x.image[0].isDataTexture,se=[];for(let Re=0;Re<6;Re++)!le&&!L?se[Re]=b(x.image[Re],!0,i.maxCubemapSize):se[Re]=L?x.image[Re].image:x.image[Re],se[Re]=Be(x,se[Re]);let ne=se[0],de=s.convert(x.format,x.colorSpace),he=s.convert(x.type),be=C(x.internalFormat,de,he,x.normalized,x.colorSpace),Pe=x.isVideoTexture!==!0,Xe=q.__version===void 0||G===!0,_e=D.dataReady,He=S(x,ne);F(r.TEXTURE_CUBE_MAP,x);let et;if(x.isDepthTexture){if(be=v(x.format===$i,x.type),Xe)if(Pe)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,be,ne.width,ne.height);else for(let Re=0;Re<6;Re++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,be,ne.width,ne.height,0,de,he,null)}else if(le){Pe&&Xe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,He,be,ne.width,ne.height);for(let Re=0;Re<6;Re++){et=se[Re].mipmaps;for(let ct=0;ct<et.length;ct++){let Ot=et[ct];x.format!==Nn?de!==null?Pe?_e&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct,0,0,Ot.width,Ot.height,de,Ot.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct,be,Ot.width,Ot.height,0,Ot.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?_e&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct,0,0,Ot.width,Ot.height,de,he,Ot.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct,be,Ot.width,Ot.height,0,de,he,Ot.data)}}}else{if(et=x.mipmaps,Pe&&Xe){et.length>0&&He++;let Re=R(se[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,He,be,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(L){Pe?_e&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,se[Re].width,se[Re].height,de,he,se[Re].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,be,se[Re].width,se[Re].height,0,de,he,se[Re].data);for(let ct=0;ct<et.length;ct++){let bn=et[ct].image[Re].image;Pe?_e&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct+1,0,0,bn.width,bn.height,de,he,bn.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct+1,be,bn.width,bn.height,0,de,he,bn.data)}}else{Pe?_e&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,de,he,se[Re]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,be,de,he,se[Re]);for(let ct=0;ct<et.length;ct++){let Ot=et[ct];Pe?_e&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct+1,0,0,de,he,Ot.image[Re]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct+1,be,de,he,Ot.image[Re])}}}w(x)&&x.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),q.__version=D.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function lt(y,x,A,G,D,q){let Q=s.convert(A.format,A.colorSpace),U=s.convert(A.type),Z=C(A.internalFormat,Q,U,A.normalized,A.colorSpace),le=n.get(x),L=n.get(A);if(L.__renderTarget=x,!le.__hasExternalTextures){let se=Math.max(1,x.width>>q),ne=Math.max(1,x.height>>q);D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?t.texImage3D(D,q,Z,se,ne,x.depth,0,Q,U,null):t.texImage2D(D,q,Z,se,ne,0,Q,U,null)}t.bindFramebuffer(r.FRAMEBUFFER,y),Te(x)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,G,D,L.__webglTexture,0,mt(x)):(D===r.TEXTURE_2D||D>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,G,D,L.__webglTexture,q),t.bindFramebuffer(r.FRAMEBUFFER,null)}function It(y,x,A){if(r.bindRenderbuffer(r.RENDERBUFFER,y),x.depthBuffer){let G=x.depthTexture,D=G&&G.isDepthTexture?G.type:null,q=v(x.stencilBuffer,D),Q=x.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Te(x)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,mt(x),q,x.width,x.height):A?r.renderbufferStorageMultisample(r.RENDERBUFFER,mt(x),q,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,q,x.width,x.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,y)}else{let G=x.textures;for(let D=0;D<G.length;D++){let q=G[D],Q=s.convert(q.format,q.colorSpace),U=s.convert(q.type),Z=C(q.internalFormat,Q,U,q.normalized,q.colorSpace);Te(x)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,mt(x),Z,x.width,x.height):A?r.renderbufferStorageMultisample(r.RENDERBUFFER,mt(x),Z,x.width,x.height):r.renderbufferStorage(r.RENDERBUFFER,Z,x.width,x.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function tt(y,x,A){let G=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,y),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let D=n.get(x.depthTexture);D.__renderTarget=x;let q=G?x.depthTexture.image[0]:x.depthTexture.image;(!D.__webglTexture||q.width!==x.width||q.height!==x.height)&&(q.width=x.width,q.height=x.height,x.depthTexture.needsUpdate=!0),G?ye(x.depthTexture,0):te(x.depthTexture,0);let Q=D.__webglTexture,U=mt(x),Z=G?r.TEXTURE_CUBE_MAP_POSITIVE_X+A:r.TEXTURE_2D,le=x.depthTexture.format===$i?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(x.depthTexture.format===Bi)Te(x)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,le,Z,Q,0,U):r.framebufferTexture2D(r.FRAMEBUFFER,le,Z,Q,0);else if(x.depthTexture.format===$i)Te(x)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,le,Z,Q,0,U):r.framebufferTexture2D(r.FRAMEBUFFER,le,Z,Q,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bt(y){let x=n.get(y),A=y.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==y.depthTexture){let G=y.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),G){let D=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,G.removeEventListener("dispose",D)};G.addEventListener("dispose",D),x.__depthDisposeCallback=D}x.__boundDepthTexture=G}if(y.depthTexture&&!x.__autoAllocateDepthBuffer)if(A)for(let G=0;G<6;G++)tt(x.__webglFramebuffer[G],y,G);else y.texture.mipmaps.length>0?tt(x.__webglFramebuffer[0],y,0):tt(x.__webglFramebuffer,y,0);else if(A){x.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[G]),x.__webglDepthbuffer[G]===void 0)x.__webglDepthbuffer[G]=r.createRenderbuffer(),It(x.__webglDepthbuffer[G],y,!1);else{let D=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[G];r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,D,r.RENDERBUFFER,q)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=r.createRenderbuffer(),It(x.__webglDepthbuffer,y,!1);else{let D=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,D,r.RENDERBUFFER,q)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ut(y,x,A){let G=n.get(y);x!==void 0&&lt(G.__webglFramebuffer,y,y.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),A!==void 0&&bt(y)}function ft(y){let x=y.texture,A=n.get(y),G=n.get(x);y.addEventListener("dispose",K),B(y);let D=y.textures,q=y.isWebGLCubeRenderTarget===!0,Q=D.length>1;if(Q||(G.__webglTexture===void 0&&(G.__webglTexture=r.createTexture()),G.__version=x.version,o.memory.textures++),q){A.__webglFramebuffer=[];for(let U=0;U<6;U++)if(x.mipmaps.length>0){A.__webglFramebuffer[U]=[];for(let Z=0;Z<x.mipmaps.length;Z++)A.__webglFramebuffer[U][Z]=r.createFramebuffer()}else A.__webglFramebuffer[U]=r.createFramebuffer()}else{if(x.mipmaps.length>0){A.__webglFramebuffer=[];for(let U=0;U<x.mipmaps.length;U++)A.__webglFramebuffer[U]=r.createFramebuffer()}else A.__webglFramebuffer=r.createFramebuffer();if(Q)for(let U=0,Z=D.length;U<Z;U++){let le=n.get(D[U]);le.__webglTexture===void 0&&(le.__webglTexture=r.createTexture(),o.memory.textures++)}if(y.samples>0&&Te(y)===!1){A.__webglMultisampledFramebuffer=r.createFramebuffer(),A.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,A.__webglMultisampledFramebuffer);for(let U=0;U<D.length;U++){let Z=D[U];A.__webglColorRenderbuffer[U]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,A.__webglColorRenderbuffer[U]);let le=s.convert(Z.format,Z.colorSpace),L=s.convert(Z.type),se=C(Z.internalFormat,le,L,Z.normalized,Z.colorSpace,y.isXRRenderTarget===!0),ne=mt(y);r.renderbufferStorageMultisample(r.RENDERBUFFER,ne,se,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+U,r.RENDERBUFFER,A.__webglColorRenderbuffer[U])}r.bindRenderbuffer(r.RENDERBUFFER,null),y.depthBuffer&&(A.__webglDepthRenderbuffer=r.createRenderbuffer(),It(A.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(q){t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture),F(r.TEXTURE_CUBE_MAP,x);for(let U=0;U<6;U++)if(x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)lt(A.__webglFramebuffer[U][Z],y,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+U,Z);else lt(A.__webglFramebuffer[U],y,x,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);w(x)?M(r.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(Q){for(let U=0,Z=D.length;U<Z;U++){let le=D[U],L=n.get(le),se=r.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(se=y.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(se,L.__webglTexture),F(se,le),lt(A.__webglFramebuffer,y,le,r.COLOR_ATTACHMENT0+U,se,0),w(le)&&M(se)}t.unbindTexture()}else{let U=r.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(U=y.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(U,G.__webglTexture),F(U,x),x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)lt(A.__webglFramebuffer[Z],y,x,r.COLOR_ATTACHMENT0,U,Z);else lt(A.__webglFramebuffer,y,x,r.COLOR_ATTACHMENT0,U,0);w(x)?M(U):x.mipmaps.length>0&&r.texParameteri(U,r.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&bt(y)}function H(y){let x=y.textures;for(let A=0,G=x.length;A<G;A++){let D=x[A];if(w(D)&&D.mipmapsAutoUpdate===!0){let q=E(y),Q=n.get(D).__webglTexture;t.bindTexture(q,Q),M(q),t.unbindTexture()}}}let We=[];function qe(y){if(y.samples>0){if(Te(y)===!1){let x=y.textures,A=y.width,G=y.height,D=r.COLOR_BUFFER_BIT,q=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Q=n.get(y),U=x.length>1;if(U)for(let le=0;le<x.length;le++)t.bindFramebuffer(r.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+le,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Q.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+le,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Q.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let le=0;le<x.length;le++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(D|=r.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(D|=r.STENCIL_BUFFER_BIT)),U){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Q.__webglColorRenderbuffer[le]);let L=n.get(x[le]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,L,0)}r.blitFramebuffer(0,0,A,G,0,0,A,G,D,r.NEAREST),l===!0&&(We.length=0,We.push(r.COLOR_ATTACHMENT0+le),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&We.push(q),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),U)for(let le=0;le<x.length;le++){t.bindFramebuffer(r.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+le,r.RENDERBUFFER,Q.__webglColorRenderbuffer[le]);let L=n.get(x[le]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Q.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+le,r.TEXTURE_2D,L,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let x=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[x])}}}function mt(y){return Math.min(i.maxSamples,y.samples)}function Te(y){let x=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ct(y){let x=o.render.frame;u.get(y)!==x&&(u.set(y,x),y.update())}function Be(y,x){let A=y.colorSpace,G=y.format,D=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||A!==Tn&&A!==$n&&(ot.getTransfer(A)===At?(G!==Nn||D!==Ln)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",A)),x}function R(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=Se,this.resetTextureUnits=oe,this.getTextureUnits=ue,this.setTextureUnits=ve,this.setTexture2D=te,this.setTexture2DArray=pe,this.setTexture3D=we,this.setTextureCube=ye,this.rebindTextures=Ut,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=Te,this.dispose=k}function Ev(r,e){function t(n,i=$n){let s,o=ot.getTransfer(i);if(n===Ln)return r.UNSIGNED_BYTE;if(n===bl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Ru)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Cu)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eu)return r.BYTE;if(n===Au)return r.SHORT;if(n===Nr)return r.UNSIGNED_SHORT;if(n===_l)return r.INT;if(n===Bn)return r.UNSIGNED_INT;if(n===Hn)return r.FLOAT;if(n===tn)return r.HALF_FLOAT;if(n===Pu)return r.ALPHA;if(n===Iu)return r.RGB;if(n===Nn)return r.RGBA;if(n===Bi)return r.DEPTH_COMPONENT;if(n===$i)return r.DEPTH_STENCIL;if(n===Sl)return r.RED;if(n===wl)return r.RED_INTEGER;if(n===hs)return r.RG;if(n===Tl)return r.RG_INTEGER;if(n===El)return r.RGBA_INTEGER;if(n===Ho||n===Go||n===Vo||n===Wo)if(o===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ho)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ho)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Go)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===Rl||n===Cl||n===Pl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Al)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Ll||n===Nl||n===Fl||n===Dl||n===qo||n===Ul)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Il||n===Ll)return o===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Nl)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fl)return s.COMPRESSED_R11_EAC;if(n===Dl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===qo)return s.COMPRESSED_RG11_EAC;if(n===Ul)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ol||n===kl||n===zl||n===Bl||n===Hl||n===Gl||n===Vl||n===Wl||n===ql||n===Xl||n===Yl||n===Kl||n===$l||n===jl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ol)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kl)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kl)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jl)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===Jl||n===Ql)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Zl)return o===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===tc||n===Xo||n===nc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ec)return s.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var Av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rv=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ro(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:Av,fragmentShader:Rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new Xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends si{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new rh,g={},b=t.getContextAttributes(),w=null,M=null,E=[],C=[],v=new Ue,S=null,B=null,O=new rn;O.viewport=new vt;let z=new rn;z.viewport=new vt;let K=[O,z],I=new hl,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let te=E[j];return te===void 0&&(te=new _r,E[j]=te),te.getTargetRaySpace()},this.getControllerGrip=function(j){let te=E[j];return te===void 0&&(te=new _r,E[j]=te),te.getGripSpace()},this.getHand=function(j){let te=E[j];return te===void 0&&(te=new _r,E[j]=te),te.getHandSpace()};function $(j){let te=C.indexOf(j.inputSource);if(te===-1)return;let pe=E[te];pe!==void 0&&(pe.update(j.inputSource,j.frame,c||o),pe.dispatchEvent({type:j.type,data:j.inputSource}))}function Y(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",ie);for(let j=0;j<E.length;j++){let te=C[j];te!==null&&(C[j]=null,E[j].disconnect(te))}P=null,k=null,m.reset();for(let j in g)delete g[j];if(e.setRenderTarget(w),d=null,f=null,h=null,i=null,M=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),B!==null){let j=B.camera;j.fov=B.fov,j.zoom=B.zoom,j.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(w=e.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",ie),b.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,we=null,ye=null;b.depth&&(ye=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=b.stencil?$i:Bi,we=b.stencil?ks:Bn);let ze={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(ze),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new jt(f.textureWidth,f.textureHeight,{format:Nn,type:Ln,depthTexture:new oi(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let pe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,pe),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new jt(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Se.setContext(i),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(j){for(let te=0;te<j.removed.length;te++){let pe=j.removed[te],we=C.indexOf(pe);we>=0&&(C[we]=null,E[we].disconnect(pe))}for(let te=0;te<j.added.length;te++){let pe=j.added[te],we=C.indexOf(pe);if(we===-1){for(let ze=0;ze<E.length;ze++)if(ze>=C.length){C.push(pe),we=ze;break}else if(C[ze]===null){C[ze]=pe,we=ze;break}if(we===-1)break}let ye=E[we];ye&&ye.connect(pe)}}function V(j,te){te===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(te.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let te=j.near,pe=j.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),I.near=z.near=O.near=te,I.far=z.far=O.far=pe,(P!==I.near||k!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),P=I.near,k=I.far),I.layers.mask=j.layers.mask|6,O.layers.mask=I.layers.mask&-5,z.layers.mask=I.layers.mask&-3;let we=j.parent,ye=I.cameras;V(I,we);for(let ze=0;ze<ye.length;ze++)V(ye[ze],we);I.projectionMatrix.copy(O.projectionMatrix),I.projectionMatrixInverse.copy(O.projectionMatrixInverse),B===null&&j.isPerspectiveCamera&&(B={camera:j,fov:j.fov,zoom:j.zoom}),oe(j,I,we)};function oe(j,te,pe){pe===null?j.matrix.copy(te.matrixWorld):(j.matrix.copy(pe.matrixWorld),j.matrix.invert(),j.matrix.multiply(te.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=As*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(j){return g[j]};let ue=null;function ve(j,te){if(u=te.getViewerPose(c||o),p=te,u!==null){let pe=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let we=!1;pe.length!==I.cameras.length&&(I.cameras.length=0,we=!0);for(let Ne=0;Ne<pe.length;Ne++){let F=pe[Ne],Je=null;if(d!==null)Je=d.getViewport(F);else{let dt=h.getViewSubImage(f,F);Je=dt.viewport,Ne===0&&(e.setRenderTargetTextures(M,dt.colorTexture,dt.depthStencilTexture),e.setRenderTarget(M))}let Ye=K[Ne];Ye===void 0&&(Ye=new rn,Ye.layers.enable(Ne),Ye.viewport=new vt,K[Ne]=Ye),Ye.matrix.fromArray(F.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(F.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(Je.x,Je.y,Je.width,Je.height),Ne===0&&(I.matrix.copy(Ye.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),we===!0&&I.cameras.push(Ye)}let ye=i.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Ne=h.getDepthInformation(pe[0]);Ne&&Ne.isValid&&Ne.texture&&m.init(Ne,i.renderState)}if(ye&&ye.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Ne=0;Ne<pe.length;Ne++){let F=pe[Ne].camera;if(F){let Je=g[F];Je||(Je=new Ro,g[F]=Je);let Ye=h.getCameraImage(F);Je.sourceTexture=Ye}}}}for(let pe=0;pe<E.length;pe++){let we=C[pe],ye=E[pe];we!==null&&ye!==void 0&&ye.update(we,te,c||o)}ue&&ue(j,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),p=null}let Se=new jd;Se.setAnimationLoop(ve),this.setAnimationLoop=function(j){ue=j},this.dispose=function(){}}},Cv=new $e,op=new Qe;op.set(-1,0,0,0,1,0,0,0,1);function Pv(r,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Gu(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,b,w,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),h(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),_(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,b,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Rn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Rn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=e.get(g),w=b.envMap,M=b.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(op),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Rn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Iv(r,e,t,n){let i={},s={};function o(b,w){let M=w.program;n.uniformBlockBinding(b,M,i[b.id])}function a(b,w){let M=i[b.id];M===void 0&&(p(b),M=l(b),i[b.id]=M,b.addEventListener("dispose",m));let E=w.program;n.updateUBOMapping(b,E);let C=e.render.frame;s[b.id]!==C&&(c(b),s[b.id]=C)}function l(b){let w=r.createBuffer(),M=b.__size,E=b.usage;return r.bindBuffer(r.UNIFORM_BUFFER,w),r.bufferData(r.UNIFORM_BUFFER,M,E),r.bindBuffer(r.UNIFORM_BUFFER,null),w}function c(b){let w=i[b.id],M=b.uniforms,E=b.__cache;r.bindBuffer(r.UNIFORM_BUFFER,w);for(let C=0,v=M.length;C<v;C++){let S=M[C];if(Array.isArray(S))for(let B=0,O=S.length;B<O;B++)u(S[B],C,B,E);else u(S,C,0,E)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(b,w,M,E){if(f(b,w,M,E)===!0){let C=b.__offset,v=b.value;if(Array.isArray(v)){let S=0;for(let B=0;B<v.length;B++){let O=v[B],z=_(O,!0);h(O,b.__data,S),S+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,b.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,C,b.__data)}}function h(b,w,M){typeof b=="number"||typeof b=="boolean"?w[M]=b:b.isMatrix3?(w[M]=b.elements[0],w[M+1]=b.elements[1],w[M+2]=b.elements[2],w[M+3]=0,w[M+4]=b.elements[3],w[M+5]=b.elements[4],w[M+6]=b.elements[5],w[M+7]=0,w[M+8]=b.elements[6],w[M+9]=b.elements[7],w[M+10]=b.elements[8],w[M+11]=0):ArrayBuffer.isView(b)?w.set(b.subarray(0,w.length-M),M):b.toArray(w,M)}function f(b,w,M,E){let C=b.value,v=w+"_"+M;if(Array.isArray(C)){E[v]===void 0&&(E[v]=[]);let S=E[v],B=!1;for(let O=0;O<C.length;O++)d(C[O],S,O)===!0&&(B=!0);return B}return d(C,E,v)}function d(b,w,M){if(w[M]===void 0)return typeof b=="number"||typeof b=="boolean"?w[M]=b:ArrayBuffer.isView(b)?w[M]=b.slice():w[M]=b.clone(),!0;{let E=w[M];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return w[M]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function p(b){let w=b.uniforms,M=0,E=16;for(let v=0,S=w.length;v<S;v++){let B=Array.isArray(w[v])?w[v]:[w[v]];for(let O=0,z=B.length;O<z;O++){let K=B[O],I=Array.isArray(K.value)?K.value:[K.value],P=Array.isArray(w[v])||Array.isArray(K.value),k=M;for(let Y=0,ie=I.length;Y<ie;Y++){let V=I[Y],oe=_(V,P),ue=M%E,ve=ue%oe.boundary,Se=ue+ve;M+=ve,Se!==0&&E-Se<oe.storage&&(M+=E-Se),Y===0&&(k=M),M+=oe.storage}let $=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new $((M-k)/Float32Array.BYTES_PER_ELEMENT),K.__offset=k}}let C=M%E;return C>0&&(M+=E-C),b.__size=M,b.__cache={},this}function _(b,w){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=16,M.storage=48):b.isMatrix4?(M.boundary=16,M.storage=64):b.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",b),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(b){let w=b.target;w.removeEventListener("dispose",m),r.deleteBuffer(i[w.id]),delete i[w.id],delete s[w.id]}function g(){for(let b in i)r.deleteBuffer(i[b]);i={},s={}}return{bind:o,update:a,dispose:g}}var Lv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function Nv(){return _i===null&&(_i=new as(Lv,16,16,hs,tn),_i.name="DFG_LUT",_i.minFilter=Vt,_i.magFilter=Vt,_i.wrapS=Wn,_i.wrapT=Wn,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var hc=class{constructor(e={}){let{canvas:t=bd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Ln}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,m=new Set([El,Tl,wl]),g=new Set([Ln,Bn,Nr,ks,bl,Ml]),b=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},E=null,C=null,v=[],S=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,z=!1,K=null,I=null,P=null,k=null;this._outputColorSpace=Bt;let $=0,Y=0,ie=null,V=-1,oe=null,ue=new vt,ve=new vt,Se=null,j=new Ee(0),te=0,pe=t.width,we=t.height,ye=1,ze=null,rt=null,Ne=new vt(0,0,pe,we),F=new vt(0,0,pe,we),Je=!1,Ye=new pi,dt=new Qa,pt=!1,Rt=!1,lt=new $e,It=new W,tt=new vt,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ut=!1;function ft(){return ie===null?ye:1}let H=n;function We(T,X){return t.getContext(T,X)}let qe,mt,Te,Ct,Be,R,y,x,A,G,D,q,Q,U,Z,le,L,se,ne,de,he,be,Pe;try{let T={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Re,!1),H===null){let X="webgl2";if(H=We(X,T),H===null)throw We(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(T){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),je("WebGLRenderer: "+T.message),T}function Xe(){qe=new W1(H),qe.init(),he=new Ev(H,qe),mt=new N1(H,qe,e,he),Te=new wv(H,qe),mt.reversedDepthBuffer&&f&&Te.buffers.depth.setReversed(!0),I=H.createFramebuffer(),P=H.createFramebuffer(),k=H.createFramebuffer(),Ct=new Y1(H),Be=new uv,R=new Tv(H,qe,Te,Be,mt,he,Ct),y=new V1(O),x=new $m(H),be=new I1(H,x),A=new q1(H,x,Ct,be),G=new $1(H,A,x,be,Ct),se=new K1(H,mt,R),Z=new F1(Be),D=new cv(O,y,qe,mt,be,Z),q=new Pv(O,Be),Q=new fv,U=new vv(qe),L=new P1(O,y,Te,G,p,l),le=new Sv(O,G,mt),Pe=new Iv(H,Ct,mt,Te),ne=new L1(H,qe,Ct),de=new X1(H,qe,Ct),Ct.programs=D.programs,O.capabilities=mt,O.extensions=qe,O.properties=Be,O.renderLists=Q,O.shadowMap=le,O.state=Te,O.info=Ct}_!==Ln&&(B=new Z1(_,t.width,t.height,a,i,s));let _e=new oh(O,H);this.xr=_e,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let T=qe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=qe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(T){T!==void 0&&(ye=T,this.setSize(pe,we,!1))},this.getSize=function(T){return T.set(pe,we)},this.setSize=function(T,X,ce=!0){if(_e.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=T,we=X,t.width=Math.floor(T*ye),t.height=Math.floor(X*ye),ce===!0&&(t.style.width=T+"px",t.style.height=X+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,T,X)},this.getDrawingBufferSize=function(T){return T.set(pe*ye,we*ye).floor()},this.setDrawingBufferSize=function(T,X,ce){pe=T,we=X,ye=ce,t.width=Math.floor(T*ce),t.height=Math.floor(X*ce),this.setViewport(0,0,T,X)},this.setEffects=function(T){if(_===Ln){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let X=0;X<T.length;X++)if(T[X].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ue)},this.getViewport=function(T){return T.copy(Ne)},this.setViewport=function(T,X,ce,re){T.isVector4?Ne.set(T.x,T.y,T.z,T.w):Ne.set(T,X,ce,re),Te.viewport(ue.copy(Ne).multiplyScalar(ft()).round())},this.getScissor=function(T){return T.copy(F)},this.setScissor=function(T,X,ce,re){T.isVector4?F.set(T.x,T.y,T.z,T.w):F.set(T,X,ce,re),Te.scissor(ve.copy(F).multiplyScalar(ft()).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(T){Te.setScissorTest(Je=T)},this.setOpaqueSort=function(T){ze=T},this.setTransparentSort=function(T){rt=T},this.getClearColor=function(T){return T.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(T=!0,X=!0,ce=!0){let re=0;if(T){let ae=!1;if(ie!==null){let Ae=ie.texture.format;ae=m.has(Ae)}if(ae){let Ae=ie.texture.type,Fe=g.has(Ae),Ce=L.getClearColor(),Ie=L.getClearAlpha(),ke=Ce.r,Ze=Ce.g,it=Ce.b;Fe?(b[0]=ke,b[1]=Ze,b[2]=it,b[3]=Ie,H.clearBufferuiv(H.COLOR,0,b)):(w[0]=ke,w[1]=Ze,w[2]=it,w[3]=Ie,H.clearBufferiv(H.COLOR,0,w))}else re|=H.COLOR_BUFFER_BIT}X&&(re|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(re|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&H.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),K=T},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),L.dispose(),Q.dispose(),U.dispose(),R.dispose(),Be.dispose(),y.dispose(),G.dispose(),A.dispose(),be.dispose(),Pe.dispose(),D.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Ri),_e.removeEventListener("sessionend",Kr),Ci.stop()};function He(T){T.preventDefault(),po("WebGLRenderer: Context Lost."),z=!0}function et(){po("WebGLRenderer: Context Restored."),z=!1;let T=Ct.autoReset,X=le.enabled,ce=le.autoUpdate,re=le.needsUpdate,ae=le.type;Xe(),Ct.autoReset=T,le.enabled=X,le.autoUpdate=ce,le.needsUpdate=re,le.type=ae}function Re(T){je("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ct(T){let X=T.target;X.removeEventListener("dispose",ct),Ot(X)}function Ot(T){bn(T),Be.remove(T)}function bn(T){let X=Be.get(T).programs;X!==void 0&&(X.forEach(function(ce){D.releaseProgram(ce)}),T.isShaderMaterial&&D.releaseShaderCache(T))}this.renderBufferDirect=function(T,X,ce,re,ae,Ae){X===null&&(X=bt);let Fe=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Ce=ci(T,X,ce,re,ae);Te.setMaterial(re,Fe);let Ie=ce.index,ke=1;if(re.wireframe===!0){if(Ie=A.getWireframeAttribute(ce),Ie===void 0)return;ke=2}let Ze=ce.drawRange,it=ce.attributes.position,Oe=Ze.start*ke,ut=(Ze.start+Ze.count)*ke;Ae!==null&&(Oe=Math.max(Oe,Ae.start*ke),ut=Math.min(ut,(Ae.start+Ae.count)*ke)),Ie!==null?(Oe=Math.max(Oe,0),ut=Math.min(ut,Ie.count)):it!=null&&(Oe=Math.max(Oe,0),ut=Math.min(ut,it.count));let qt=ut-Oe;if(qt<0||qt===1/0)return;be.setup(ae,re,Ce,ce,Ie);let Tt,Et=ne;if(Ie!==null&&(Tt=x.get(Ie),Et=de,Et.setIndex(Tt)),ae.isMesh)re.wireframe===!0?(Te.setLineWidth(re.wireframeLinewidth*ft()),Et.setMode(H.LINES)):Et.setMode(H.TRIANGLES);else if(ae.isLine){let Zt=re.linewidth;Zt===void 0&&(Zt=1),Te.setLineWidth(Zt*ft()),ae.isLineSegments?Et.setMode(H.LINES):ae.isLineLoop?Et.setMode(H.LINE_LOOP):Et.setMode(H.LINE_STRIP)}else ae.isPoints?Et.setMode(H.POINTS):ae.isSprite&&Et.setMode(H.TRIANGLES);if(ae.isBatchedMesh)if(qe.get("WEBGL_multi_draw"))Et.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let Zt=ae._multiDrawStarts,De=ae._multiDrawCounts,hn=ae._multiDrawCount,Mt=Ie?x.get(Ie).bytesPerElement:1,ui=Be.get(re).currentProgram.getUniforms();for(let Jt=0;Jt<hn;Jt++)ui.setValue(H,"_gl_DrawID",Jt),Et.render(Zt[Jt]/Mt,De[Jt])}else if(ae.isInstancedMesh)Et.renderInstances(Oe,qt,ae.count);else if(ce.isInstancedBufferGeometry){let Zt=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,De=Math.min(ce.instanceCount,Zt);Et.renderInstances(Oe,qt,De)}else Et.render(Oe,qt)};function Ji(T,X,ce,re){K!==null&&T.isNodeMaterial&&K.setObject(re,T),pt===!0&&Z.setState(T,ce,!1),T.transparent===!0&&T.side===an&&T.forceSinglePass===!1?(T.side=Rn,T.needsUpdate=!0,Qi(T,X,re),T.side=Yn,T.needsUpdate=!0,Qi(T,X,re),T.side=an):Qi(T,X,re)}this.compile=function(T,X,ce=null){ce===null&&(ce=T),K!==null&&K.renderStart(T,X,ce),C=U.get(ce),C.init(X),S.push(C),ce.traverseVisible(function(ae){ae.isLight&&ae.layers.test(X.layers)&&(C.pushLight(ae),ae.castShadow&&C.pushShadow(ae))}),T!==ce&&T.traverseVisible(function(ae){ae.isLight&&ae.layers.test(X.layers)&&(C.pushLight(ae),ae.castShadow&&C.pushShadow(ae))}),C.setupLights(),K!==null&&K.updateLights(C.state.lightsArray),Rt=this.localClippingEnabled,pt=Z.init(this.clippingPlanes,Rt),pt===!0&&Z.setGlobalState(this.clippingPlanes,X),K!==null&&le.render(C.state.shadowsArray,ce,X);let re=new Set;return T.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Ae=ae.material;if(Ae)if(Array.isArray(Ae))for(let Fe=0;Fe<Ae.length;Fe++){let Ce=Ae[Fe];Ji(Ce,ce,X,ae),re.add(Ce)}else Ji(Ae,ce,X,ae),re.add(Ae)}),C=S.pop(),K!==null&&K.renderEnd(),re},this.compileAsync=function(T,X,ce=null){let re=this.compile(T,X,ce);return new Promise(ae=>{function Ae(){if(re.forEach(function(Fe){let Ie=Be.get(Fe).currentProgram;(Ie===void 0||Ie.isReady())&&re.delete(Fe)}),re.size===0){ae(T);return}setTimeout(Ae,10)}qe.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let ms=null;function Yr(T){ms&&ms(T)}function Ri(){Ci.stop()}function Kr(){Ci.start()}let Ci=new jd;Ci.setAnimationLoop(Yr),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(T){ms=T,_e.setAnimationLoop(T),T===null?Ci.stop():Ci.start()},_e.addEventListener("sessionstart",Ri),_e.addEventListener("sessionend",Kr),this.render=function(T,X){if(X!==void 0&&X.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;K!==null&&K.renderStart(T,X);let ce=_e.enabled===!0&&_e.isPresenting===!0,re=B!==null&&(ie===null||ce)&&B.begin(O,ie);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(X),X=_e.getCamera()),T.isScene===!0&&T.onBeforeRender(O,T,X,ie),C=U.get(T,S.length),C.init(X),C.state.textureUnits=R.getTextureUnits(),S.push(C),lt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?dt.setFromArrayCamera(X):Ye.setFromProjectionMatrix(lt,qn,X.reversedDepth),Rt=this.localClippingEnabled,pt=Z.init(this.clippingPlanes,Rt),E=Q.get(T,v.length),E.init(),v.push(E),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let Fe=O.xr.getDepthSensingMesh();Fe!==null&&$r(Fe,X,-1/0,O.sortObjects)}$r(T,X,0,O.sortObjects),E.finish(),K!==null&&K.updateLights(C.state.lightsArray),O.sortObjects===!0&&E.sort(ze,rt),Ut=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Ut&&L.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),pt===!0&&Z.beginShadows();let ae=C.state.shadowsArray;if(le.render(ae,T,X),pt===!0&&Z.endShadows(),(re&&B.hasRenderPass())===!1){let Fe=E.opaque,Ce=E.transmissive;if(C.setupLights(),X.isArrayCamera){let Ie=X.cameras;if(Ce.length>0)for(let ke=0,Ze=Ie.length;ke<Ze;ke++){let it=Ie[ke];Pi(Fe,Ce,T,it)}Ut&&L.render(T);for(let ke=0,Ze=Ie.length;ke<Ze;ke++){let it=Ie[ke];qs(E,T,it,it.viewport)}}else Ce.length>0&&Pi(Fe,Ce,T,X),Ut&&L.render(T),qs(E,T,X)}ie!==null&&Y===0&&(R.updateMultisampleRenderTarget(ie),R.updateRenderTargetMipmap(ie)),re&&B.end(O),T.isScene===!0&&T.onAfterRender(O,T,X),be.resetDefaultState(),V=-1,oe=null,S.pop(),S.length>0?(C=S[S.length-1],R.setTextureUnits(C.state.textureUnits),pt===!0&&Z.setGlobalState(O.clippingPlanes,C.state.camera)):C=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,K!==null&&K.renderEnd()};function $r(T,X,ce,re){if(T.visible===!1)return;if(T.layers.test(X.layers)){if(T.isGroup)ce=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(X);else if(T.isLight)C.pushLight(T),T.castShadow&&C.pushShadow(T);else if(T.isSprite){let Fe=X.isArrayCamera?dt:Ye;if(!T.frustumCulled||T.intersectsFrustum(Fe)){re&&tt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(lt);let Ce=G.update(T),Ie=T.material;Ie.visible&&E.push(T,Ce,Ie,ce,tt.z,null,X)}}else if(T.isMesh||T.isLine||T.isPoints){let Fe=X.isArrayCamera?dt:Ye;if(!T.frustumCulled||T.intersectsFrustum(Fe)){let Ce=G.update(T),Ie=T.material;if(re&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),tt.copy(T.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),tt.copy(Ce.boundingSphere.center)),tt.applyMatrix4(T.matrixWorld).applyMatrix4(lt)),Array.isArray(Ie)){let ke=Ce.groups;for(let Ze=0,it=ke.length;Ze<it;Ze++){let Oe=ke[Ze],ut=Ie[Oe.materialIndex];ut&&ut.visible&&E.push(T,Ce,ut,ce,tt.z,Oe,X)}}else Ie.visible&&E.push(T,Ce,Ie,ce,tt.z,null,X)}}}let Ae=T.children;for(let Fe=0,Ce=Ae.length;Fe<Ce;Fe++)$r(Ae[Fe],X,ce,re)}function qs(T,X,ce,re){let{opaque:ae,transmissive:Ae,transparent:Fe}=T;C.setupLightsView(ce),pt===!0&&Z.setGlobalState(O.clippingPlanes,ce),re&&Te.viewport(ue.copy(re)),ae.length>0&&gs(ae,X,ce),Ae.length>0&&gs(Ae,X,ce),Fe.length>0&&gs(Fe,X,ce),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Pi(T,X,ce,re){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[re.id]===void 0){let Oe=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[re.id]=new jt(1,1,{generateMipmaps:!0,type:Oe?tn:Ln,minFilter:yn,samples:Math.max(4,mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let Ae=C.state.transmissionRenderTarget[re.id],Fe=re.viewport||ue;Ae.setSize(Fe.z*O.transmissionResolutionScale,Fe.w*O.transmissionResolutionScale);let Ce=O.getRenderTarget(),Ie=O.getActiveCubeFace(),ke=O.getActiveMipmapLevel();O.setRenderTarget(Ae),O.getClearColor(j),te=O.getClearAlpha(),te<1&&O.setClearColor(16777215,.5),O.clear(),Ut&&L.render(ce);let Ze=O.toneMapping;O.toneMapping=Kn;let it=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),C.setupLightsView(re),pt===!0&&Z.setGlobalState(O.clippingPlanes,re),gs(T,ce,re),R.updateMultisampleRenderTarget(Ae),R.updateRenderTargetMipmap(Ae),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let ut=0,qt=X.length;ut<qt;ut++){let Tt=X[ut],{object:Et,geometry:Zt,material:De,group:hn}=Tt;if(De.side===an&&Et.layers.test(re.layers)){let Mt=De.side;De.side=Rn,De.needsUpdate=!0,Xs(Et,ce,re,Zt,De,hn),De.side=Mt,De.needsUpdate=!0,Oe=!0}}Oe===!0&&(R.updateMultisampleRenderTarget(Ae),R.updateRenderTargetMipmap(Ae))}O.setRenderTarget(Ce,Ie,ke),O.setClearColor(j,te),it!==void 0&&(re.viewport=it),O.toneMapping=Ze}function gs(T,X,ce){let re=X.isScene===!0?X.overrideMaterial:null;for(let ae=0,Ae=T.length;ae<Ae;ae++){let Fe=T[ae],{object:Ce,geometry:Ie,group:ke}=Fe,Ze=Fe.material;Ze.allowOverride===!0&&re!==null&&(Ze=re),Ce.layers.test(ce.layers)&&Xs(Ce,X,ce,Ie,Ze,ke)}}function Xs(T,X,ce,re,ae,Ae){K!==null&&ae.isNodeMaterial&&K.setObject(T,ae),T.onBeforeRender(O,X,ce,re,ae,Ae),T.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ae.onBeforeRender(O,X,ce,re,T,Ae),ae.transparent===!0&&ae.side===an&&ae.forceSinglePass===!1?(ae.side=Rn,ae.needsUpdate=!0,O.renderBufferDirect(ce,X,re,ae,T,Ae),ae.side=Yn,ae.needsUpdate=!0,O.renderBufferDirect(ce,X,re,ae,T,Ae),ae.side=an):O.renderBufferDirect(ce,X,re,ae,T,Ae),T.onAfterRender(O,X,ce,re,ae,Ae)}function jr(T){let X=0;for(let ce of T)ce.texture!==null&&X++;return X}function Qi(T,X,ce){X.isScene!==!0&&(X=bt);let re=Be.get(T),ae=C.state.lights,Ae=C.state.shadowsArray,Fe=ae.state.version,Ce=D.getParameters(T,ae.state,Ae,X,ce,C.state.lightProbeGridArray),Ie=D.getProgramCacheKey(Ce),ke=re.programs;re.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?X.environment:null,re.fog=X.fog;let Ze=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;re.envMap=y.get(T.envMap||re.environment,Ze),re.envMapRotation=re.environment!==null&&T.envMap===null?X.environmentRotation:T.envMapRotation,ke===void 0&&(T.addEventListener("dispose",ct),ke=new Map,re.programs=ke,re.programVariants=new Map);let it=ke.get(Ie);if(it!==void 0){if(re.currentProgram===it&&re.lightsStateVersion===Fe)return ca(T,Ce),it}else Ce.uniforms=D.getUniforms(T),K!==null&&T.isNodeMaterial&&K.build(T,ce,Ce),T.onBeforeCompile(Ce,O),it=D.acquireProgram(Ce,Ie),ke.set(Ie,it),re.uniforms=Ce.uniforms;let Oe=re.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Oe.clippingPlanes=Z.uniform),ca(T,Ce),re.needsLights=Cc(T),re.lightsStateVersion=Fe,re.needsLights&&(Oe.ambientLightColor.value=ae.state.ambient,Oe.lightProbe.value=ae.state.probe,Oe.sunLights.value=ae.state.sun,Oe.sunLightShadows.value=ae.state.sunShadow,Oe.directionalLights.value=ae.state.directional,Oe.directionalLightShadows.value=ae.state.directionalShadow,Oe.spotLights.value=ae.state.spot,Oe.spotLightShadows.value=ae.state.spotShadow,Oe.rectAreaLights.value=ae.state.rectArea,Oe.ltc_1.value=ae.state.rectAreaLTC1,Oe.ltc_2.value=ae.state.rectAreaLTC2,Oe.pointLights.value=ae.state.point,Oe.pointLightShadows.value=ae.state.pointShadow,Oe.hemisphereLights.value=ae.state.hemi,Oe.sunShadowMatrix.value=ae.state.sunShadowMatrix,Oe.sunShadowCascade.value=ae.state.sunShadowCascade,Oe.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Oe.spotLightMatrix.value=ae.state.spotLightMatrix,Oe.spotLightMap.value=ae.state.spotLightMap,Oe.pointShadowMatrix.value=ae.state.pointShadowMatrix),re.numLightProbeGrids=jr(C.state.lightProbeGridArray),re.currentProgram=it,re.uniformsList=null,it}function la(T,X,ce,re,ae){let Ae=Be.get(T),Fe=Ae.currentProgram.id+","+re+","+ae,Ce=Ae.programVariants.get(Fe);return Ce===void 0?(Ce=Qi(T,X,ce),Ae.programVariants.set(Fe,Ce)):(Ae.currentProgram=Ce,Ae.uniformsList=null,Ae.outputColorSpace=re,Ae.toneMapping=ae),Ce}function Ys(T){if(T.uniformsList===null){let X=T.currentProgram.getUniforms();T.uniformsList=Dr.seqWithValue(X.seq,T.uniforms)}return T.uniformsList}function ca(T,X){let ce=Be.get(T);ce.outputColorSpace=X.outputColorSpace,ce.batching=X.batching,ce.batchingColor=X.batchingColor,ce.instancing=X.instancing,ce.instancingColor=X.instancingColor,ce.instancingMorph=X.instancingMorph,ce.skinning=X.skinning,ce.morphTargets=X.morphTargets,ce.morphNormals=X.morphNormals,ce.morphColors=X.morphColors,ce.morphTargetsCount=X.morphTargetsCount,ce.numClippingPlanes=X.numClippingPlanes,ce.numIntersection=X.numClipIntersection,ce.vertexAlphas=X.vertexAlphas,ce.vertexTangents=X.vertexTangents,ce.toneMapping=X.toneMapping}function ci(T,X,ce,re,ae){X.isScene!==!0&&(X=bt),R.resetTextureUnits();let Ae=X.fog,Fe=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?X.environment:null,Ce=ie===null?O.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:ot.workingColorSpace,Ie=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,ke=y.get(re.envMap||Fe,Ie),Ze=re.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,it=!!ce.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Oe=!!ce.morphAttributes.position,ut=!!ce.morphAttributes.normal,qt=!!ce.morphAttributes.color,Tt=Kn;re.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Tt=O.toneMapping);let Et=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,Zt=Et!==void 0?Et.length:0,De=Be.get(re),hn=C.state.lights;if(pt===!0&&(Rt===!0||T!==oe)){let Ft=T===oe&&re.id===V;Z.setState(re,T,Ft)}let Mt=!1,ui=!1;re.version===De.__version?De.needsLights&&De.lightsStateVersion!==hn.state.version||ae.isBatchedMesh&&De.batching===!1||!ae.isBatchedMesh&&De.batching===!0||ae.isBatchedMesh&&De.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&De.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&De.instancing===!1||!ae.isInstancedMesh&&De.instancing===!0||ae.isSkinnedMesh&&De.skinning===!1||!ae.isSkinnedMesh&&De.skinning===!0||ae.isInstancedMesh&&De.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&De.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&De.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&De.instancingMorph===!1&&ae.morphTexture!==null||De.envMap!==ke||re.fog===!0&&De.fog!==Ae||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Z.numPlanes||De.numIntersection!==Z.numIntersection)||De.vertexAlphas!==Ze||De.vertexTangents!==it||De.morphTargets!==Oe||De.morphNormals!==ut||De.morphColors!==qt||De.morphTargetsCount!==Zt||De.numLightProbeGrids!==jr(C.state.lightProbeGridArray)?Mt=!0:(De.outputColorSpace!==Ce||De.toneMapping!==Tt)&&(ui=!0):(Mt=!0,De.__version=re.version);let Jt=De.currentProgram;(Mt===!0||ui===!0)&&(Jt=ui===!0?la(re,X,ae,Ce,Tt):Qi(re,X,ae),K&&re.isNodeMaterial&&K.onUpdateProgram(re,Jt,De));let xs=!1,Mn=!1,Jn=!1,xt=Jt.getUniforms(),Qt=De.uniforms;if(Te.useProgram(Jt.program)&&(xs=!0,Mn=!0,Jn=!0),re.id!==V&&(V=re.id,Mn=!0),xs||oe!==T){Te.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),xt.setValue(H,"projectionMatrix",T.projectionMatrix),xt.setValue(H,"viewMatrix",T.matrixWorldInverse);let Kt=xt.map.cameraPosition;Kt!==void 0&&Kt.setValue(H,It.setFromMatrixPosition(T.matrixWorld)),mt.logarithmicDepthBuffer&&xt.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&xt.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),oe!==T&&(oe=T,Mn=!0,Jn=!0)}if(De.needsLights&&(hn.state.sunShadowMap.length>0&&xt.setValue(H,"sunShadowMap",hn.state.sunShadowMap,R),hn.state.directionalShadowMap.length>0&&xt.setValue(H,"directionalShadowMap",hn.state.directionalShadowMap,R),hn.state.spotShadowMap.length>0&&xt.setValue(H,"spotShadowMap",hn.state.spotShadowMap,R),hn.state.pointShadowMap.length>0&&xt.setValue(H,"pointShadowMap",hn.state.pointShadowMap,R)),ae.isSkinnedMesh){xt.setOptional(H,ae,"bindMatrix"),xt.setOptional(H,ae,"bindMatrixInverse");let Ft=ae.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),xt.setValue(H,"boneTexture",Ft.boneTexture,R))}ae.isBatchedMesh&&(xt.setOptional(H,ae,"batchingTexture"),xt.setValue(H,"batchingTexture",ae._matricesTexture,R),xt.setOptional(H,ae,"batchingIdTexture"),xt.setValue(H,"batchingIdTexture",ae._indirectTexture,R),xt.setOptional(H,ae,"batchingColorTexture"),ae._colorsTexture!==null&&xt.setValue(H,"batchingColorTexture",ae._colorsTexture,R));let fn=ce.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&se.update(ae,ce,Jt),(Mn||De.receiveShadow!==ae.receiveShadow)&&(De.receiveShadow=ae.receiveShadow,xt.setValue(H,"receiveShadow",ae.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&X.environment!==null&&(Qt.envMapIntensity.value=X.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=Nv()),Mn){if(xt.setValue(H,"toneMappingExposure",O.toneMappingExposure),De.needsLights&&ua(Qt,Jn),Ae&&re.fog===!0&&q.refreshFogUniforms(Qt,Ae),q.refreshMaterialUniforms(Qt,re,ye,we,C.state.transmissionRenderTarget[T.id]),De.needsLights&&De.numLightProbeGrids>0){let Ft=M,Kt=0;for(let N of C.state.lightProbeGridArray)N.texture!==null&&(Ft.textures[Kt]=N.texture,Ft.min[Kt]=N.boundingBox.min,Ft.max[Kt]=N.boundingBox.max,Ft.resolution[Kt]=N.resolution,Kt++);for(let N in Ft)Ft[N].length=Kt;Qt.probesSH.value=Ft.textures,Qt.probesMin.value=Ft.min,Qt.probesMax.value=Ft.max,Qt.probesResolution.value=Ft.resolution}Dr.upload(H,Ys(De),Qt,R)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Dr.upload(H,Ys(De),Qt,R),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&xt.setValue(H,"center",ae.center),xt.setValue(H,"modelViewMatrix",ae.modelViewMatrix),xt.setValue(H,"normalMatrix",ae.normalMatrix),xt.setValue(H,"modelMatrix",ae.matrixWorld),re.uniformsGroups!==void 0){let Ft=re.uniformsGroups;for(let Kt=0,N=Ft.length;Kt<N;Kt++){let J=Ft[Kt];Pe.update(J,Jt),Pe.bind(J,Jt)}}return Jt}function ua(T,X){T.ambientLightColor.needsUpdate=X,T.lightProbe.needsUpdate=X,T.sunLights.needsUpdate=X,T.sunLightShadows.needsUpdate=X,T.directionalLights.needsUpdate=X,T.directionalLightShadows.needsUpdate=X,T.pointLights.needsUpdate=X,T.pointLightShadows.needsUpdate=X,T.spotLights.needsUpdate=X,T.spotLightShadows.needsUpdate=X,T.rectAreaLights.needsUpdate=X,T.hemisphereLights.needsUpdate=X}function Cc(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(T,X,ce){let re=Be.get(T);re.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),Be.get(T.texture).__webglTexture=X,Be.get(T.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ce,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,X){let ce=Be.get(T);ce.__webglFramebuffer=X,ce.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(T,X=0,ce=0){ie=T,$=X,Y=ce;let re=null,ae=!1,Ae=!1;if(T){let Ce=Be.get(T);if(Ce.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(H.FRAMEBUFFER,Ce.__webglFramebuffer),ue.copy(T.viewport),ve.copy(T.scissor),Se=T.scissorTest,Te.viewport(ue),Te.scissor(ve),Te.setScissorTest(Se),V=-1;return}else if(Ce.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Ce.__hasExternalTextures)R.rebindTextures(T,Be.get(T.texture).__webglTexture,Be.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ze=T.depthTexture;if(Ce.__boundDepthTexture!==Ze){if(Ze!==null&&Be.has(Ze)&&(T.width!==Ze.image.width||T.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}let Ie=T.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Ae=!0);let ke=Be.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ke[X])?re=ke[X][ce]:re=ke[X],ae=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?re=Be.get(T).__webglMultisampledFramebuffer:Array.isArray(ke)?re=ke[ce]:re=ke,ue.copy(T.viewport),ve.copy(T.scissor),Se=T.scissorTest}else ue.copy(Ne).multiplyScalar(ye).floor(),ve.copy(F).multiplyScalar(ye).floor(),Se=Je;if(ce!==0&&(re=I),Te.bindFramebuffer(H.FRAMEBUFFER,re)&&Te.drawBuffers(T,re),Te.viewport(ue),Te.scissor(ve),Te.setScissorTest(Se),ae){let Ce=Be.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ce.__webglTexture,ce)}else if(Ae){let Ce=X;for(let Ie=0;Ie<T.textures.length;Ie++){let ke=Be.get(T.textures[Ie]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ie,ke.__webglTexture,ce,Ce)}}else if(T!==null&&ce!==0){let Ce=Be.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ce.__webglTexture,ce)}V=-1};function ha(T){let X=Be.get(T);return(X.__readFormat!==T.format||X.__readType!==T.type)&&(X.__readFormat=T.format,X.__readType=T.type,X.__formatReadable=mt.textureFormatReadable(T.format),X.__typeReadable=mt.textureTypeReadable(T.type)),X}this.readRenderTargetPixels=function(T,X,ce,re,ae,Ae,Fe,Ce=0){if(!(T&&T.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ie=Ie[Fe],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){Te.bindFramebuffer(H.FRAMEBUFFER,Ie);try{let ke=T.textures[Ce],Ze=ke.format,it=ke.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ce);let Oe=ha(ke);if(Oe.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=T.width-re&&ce>=0&&ce<=T.height-ae&&H.readPixels(X,ce,re,ae,he.convert(Ze),he.convert(it),Ae)}finally{let ke=ie!==null?Be.get(ie).__webglFramebuffer:null;Te.bindFramebuffer(H.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(T,X,ce,re,ae,Ae,Fe,Ce=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ie=Ie[Fe],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(X>=0&&X<=T.width-re&&ce>=0&&ce<=T.height-ae){Te.bindFramebuffer(H.FRAMEBUFFER,Ie);let ke=T.textures[Ce],Ze=ke.format,it=ke.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ce);let Oe=ha(ke);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ut),H.bufferData(H.PIXEL_PACK_BUFFER,Ae.byteLength,H.STREAM_READ),H.readPixels(X,ce,re,ae,he.convert(Ze),he.convert(it),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let qt=ie!==null?Be.get(ie).__webglFramebuffer:null;Te.bindFramebuffer(H.FRAMEBUFFER,qt);let Tt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Sd(H,Tt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ut),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ae),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ut),H.deleteSync(Tt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,X=null,ce=0){let re=Math.pow(2,-ce),ae=Math.floor(T.image.width*re),Ae=Math.floor(T.image.height*re),Fe=X!==null?X.x:0,Ce=X!==null?X.y:0;R.setTexture2D(T,0),H.copyTexSubImage2D(H.TEXTURE_2D,ce,0,0,Fe,Ce,ae,Ae),Te.unbindTexture()},this.copyTextureToTexture=function(T,X,ce=null,re=null,ae=0,Ae=0){let Fe,Ce,Ie,ke,Ze,it,Oe,ut,qt,Tt=T.isCompressedTexture?T.mipmaps[Ae]:T.image;if(ce!==null)Fe=ce.max.x-ce.min.x,Ce=ce.max.y-ce.min.y,Ie=ce.isBox3?ce.max.z-ce.min.z:1,ke=ce.min.x,Ze=ce.min.y,it=ce.isBox3?ce.min.z:0;else{let xt=Math.pow(2,-ae);Fe=Math.floor(Tt.width*xt),Ce=Math.floor(Tt.height*xt),T.isDataArrayTexture?Ie=Tt.depth:T.isData3DTexture?Ie=Math.floor(Tt.depth*xt):Ie=1,ke=0,Ze=0,it=0}re!==null?(Oe=re.x,ut=re.y,qt=re.z):(Oe=0,ut=0,qt=0);let Et=he.convert(X.format),Zt=he.convert(X.type),De;X.isData3DTexture?(R.setTexture3D(X,0),De=H.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(R.setTexture2DArray(X,0),De=H.TEXTURE_2D_ARRAY):(R.setTexture2D(X,0),De=H.TEXTURE_2D),Te.activeTexture(H.TEXTURE0),Te.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,X.flipY),Te.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Te.pixelStorei(H.UNPACK_ALIGNMENT,X.unpackAlignment);let hn=Te.getParameter(H.UNPACK_ROW_LENGTH),Mt=Te.getParameter(H.UNPACK_IMAGE_HEIGHT),ui=Te.getParameter(H.UNPACK_SKIP_PIXELS),Jt=Te.getParameter(H.UNPACK_SKIP_ROWS),xs=Te.getParameter(H.UNPACK_SKIP_IMAGES);Te.pixelStorei(H.UNPACK_ROW_LENGTH,Tt.width),Te.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Tt.height),Te.pixelStorei(H.UNPACK_SKIP_PIXELS,ke),Te.pixelStorei(H.UNPACK_SKIP_ROWS,Ze),Te.pixelStorei(H.UNPACK_SKIP_IMAGES,it);let Mn=T.isDataArrayTexture||T.isData3DTexture,Jn=X.isDataArrayTexture||X.isData3DTexture;if(T.isDepthTexture){let xt=Be.get(T),Qt=Be.get(X),fn=Be.get(xt.__renderTarget),Ft=Be.get(Qt.__renderTarget);Te.bindFramebuffer(H.READ_FRAMEBUFFER,fn.__webglFramebuffer),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Kt=0;Kt<Ie;Kt++)Mn&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Be.get(T).__webglTexture,ae,it+Kt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Be.get(X).__webglTexture,Ae,qt+Kt)),H.blitFramebuffer(ke,Ze,ke+Fe,Ze+Ce,Oe,ut,Oe+Fe,ut+Ce,H.DEPTH_BUFFER_BIT,H.NEAREST);Te.bindFramebuffer(H.READ_FRAMEBUFFER,null),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(ae!==0||T.isRenderTargetTexture||Be.has(T)){let xt=Be.get(T),Qt=Be.get(X);Te.bindFramebuffer(H.READ_FRAMEBUFFER,P),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,k);for(let fn=0;fn<Ie;fn++)Mn?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,xt.__webglTexture,ae,it+fn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,xt.__webglTexture,ae),Jn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Qt.__webglTexture,Ae,qt+fn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Qt.__webglTexture,Ae),ae!==0?H.blitFramebuffer(ke,Ze,ke+Fe,Ze+Ce,Oe,ut,Oe+Fe,ut+Ce,H.COLOR_BUFFER_BIT,H.NEAREST):Jn?H.copyTexSubImage3D(De,Ae,Oe,ut,qt+fn,ke,Ze,Fe,Ce):H.copyTexSubImage2D(De,Ae,Oe,ut,ke,Ze,Fe,Ce);Te.bindFramebuffer(H.READ_FRAMEBUFFER,null),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Jn?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(De,Ae,Oe,ut,qt,Fe,Ce,Ie,Et,Zt,Tt.data):X.isCompressedArrayTexture?H.compressedTexSubImage3D(De,Ae,Oe,ut,qt,Fe,Ce,Ie,Et,Tt.data):H.texSubImage3D(De,Ae,Oe,ut,qt,Fe,Ce,Ie,Et,Zt,Tt):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ae,Oe,ut,Fe,Ce,Et,Zt,Tt.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ae,Oe,ut,Tt.width,Tt.height,Et,Tt.data):H.texSubImage2D(H.TEXTURE_2D,Ae,Oe,ut,Fe,Ce,Et,Zt,Tt);Te.pixelStorei(H.UNPACK_ROW_LENGTH,hn),Te.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Mt),Te.pixelStorei(H.UNPACK_SKIP_PIXELS,ui),Te.pixelStorei(H.UNPACK_SKIP_ROWS,Jt),Te.pixelStorei(H.UNPACK_SKIP_IMAGES,xs),Ae===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&H.generateMipmap(De),Te.unbindTexture()},this.initRenderTarget=function(T){Be.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),Te.unbindTexture()},this.resetState=function(){$=0,Y=0,ie=null,Te.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Fv=[["silla_oficina",2.2,"c"],["escritorio",1.8,"w"],["archivador",1.4,"w"],["papelera",1.2,"w"],["cajas",1,"w"],["rejilla_vent",2,"d",.12]],Mi=[{name:["Oficina \xC1mbar","Amber Office"],hint:["Te has colado entre las paredes. Busca los fusibles y llama al ascensor.","You slipped between the walls. Find the fuses and call the lift."],gen:"rooms",size:70,room:13,wall:"papel_ambar",floor:"moqueta",ceil:"techo",skirt:"#8A7A45",h:2.8,lamp:{m:"fluorescente",gap:6,col:"#FFE9A6",k:1.15,dead:.12,flick:.1},amb:["#A8904A",.17],fog:["#6E5A26",.028],props:[["silla_oficina",1,"c"],["cajas",.8,"w"],["dispensador",.4,"w"],["rejilla_vent",1.5,"d",.12],["papelera",.6,"w"]],goal:"fusibles",n:2,beasts:{rondador:1},hide:"taquilla",step:"moqueta",hum:1,drone:55},{name:["Planta Inacabada","Unfinished Floor"],hint:["Hormig\xF3n, charcos y columnas. Algo respira entre ellas.","Concrete, puddles and columns. Something breathes between them."],gen:"pillars",size:76,wall:"hormigon",floor:"suelo_hormigon",ceil:"hormigon",h:3.4,lamp:{m:"lampara_techo",gap:9,col:"#FFD9A0",k:1.25,dead:.3,flick:.12},amb:["#4B5560",.09],fog:["#22282C",.034],props:[["bidon",2.2,"w"],["palet",1.4,"c"],["cajas",1.4,"w"],["columna_hierro",.8,"c"],["tuberias",2,"d",2.9],["estanteria",.8,"w"]],goal:"fusibles",n:3,beasts:{rondador:1,reptador:1},hide:"taquilla",step:"duro",hum:.5,drone:46},{name:["Sala de Tuber\xEDas","Pipe Works"],hint:["Abre las v\xE1lvulas de presi\xF3n. El ruido atrae a quien no puede verte.","Open the pressure valves. Noise draws the one that cannot see you."],gen:"maze",size:62,wall:"ladrillo",floor:"rejilla",ceil:"oxido",h:2.6,lamp:{m:"lampara_techo",gap:10,col:"#FF9A4D",k:1.2,dead:.25,flick:.2},amb:["#5A2E1A",.1],fog:["#2B140B",.055],props:[["tuberias",9,"d",2.25],["caldera",.7,"w"],["bidon",1.6,"w"],["rejilla_vent",1,"d",.15]],goal:"valvulas",n:3,beasts:{oyente:1},hide:"taquilla",exit:"puerta",step:"metal",hum:.3,drone:38},{name:["Subestaci\xF3n Nueve","Substation Nine"],hint:["Sube los cuatro interruptores para dar corriente a la salida.","Raise the four switches to power the exit."],gen:"halls",size:74,room:12,wall:"metal",floor:"rejilla",ceil:"hormigon",h:3,lamp:{m:"fluorescente",gap:8,col:"#BFE0FF",k:1,dead:.35,flick:.35},amb:["#2F4656",.1],fog:["#0F1A22",.036],props:[["servidor",1.6,"w"],["bidon",1,"w"],["tuberias",3,"d",2.6],["estanteria",1,"w"],["cajas",.8,"w"]],goal:"palancas",n:4,beasts:{rondador:1,polilla:1},hide:"taquilla",step:"metal",hum:1.4,drone:60},{name:["Hotel sin Hu\xE9spedes","Hotel Without Guests"],hint:["Todas las habitaciones est\xE1n ocupadas. Encuentra la llave de recepci\xF3n.","Every room is taken. Find the front desk key."],gen:"halls",size:80,room:13,wall:"papel_hotel",floor:"moqueta_hotel",ceil:"yeso",skirt:"#2A160E",h:2.9,lamp:{m:"aplique",gap:7,col:"#FFC27A",k:1.05,dead:.15,flick:.1},amb:["#5A2A22",.12],fog:["#1C0B0A",.034],props:[["puerta_madera",9,"d",0],["cama",1,"w"],["mesilla",1.2,"w"],["reloj",.6,"w"],["planta",1,"w"],["sofa",.7,"w"],["televisor",.5,"w"],["espejo",.5,"w"]],goal:"llave",n:1,beasts:{farolero:1,maniqui:1},hide:"armario",step:"moqueta",hum:.2,drone:49},{name:["Piscinas Blancas","White Pools"],hint:["El agua est\xE1 tibia. Abre las v\xE1lvulas de desag\xFCe y no hagas olas.","The water is lukewarm. Open the drain valves and make no waves."],gen:"pools",size:80,room:16,wall:"azulejo",floor:"azulejo",ceil:"blanco",h:3.8,lamp:{m:"fluorescente",gap:7,col:"#E4F6FF",k:1.15,dead:.05,flick:.04},amb:["#A9CBD6",.26],fog:["#9FC4CC",.024],props:[["escalerilla",0,"c"],["tumbona",1.4,"w"],["flotador",1.2,"c"],["planta",.5,"w"]],goal:"valvulas",n:3,beasts:{oyente:1,reptador:1},hide:"taquilla",water:-.28,wcol:"#3FA7B8",exit:"puerta",step:"agua",hum:.25,drone:65},{name:["Archivo Infinito","Endless Archive"],hint:["El c\xF3digo de salida est\xE1 repartido en cuatro fichas.","The exit code is split across four index cards."],gen:"aisles",size:78,wall:"yeso",floor:"linoleo",ceil:"techo",skirt:"#3A3B3A",h:3,lamp:{m:"fluorescente",gap:7,col:"#F2F6D8",k:1,dead:.25,flick:.15},amb:["#6A6F58",.12],fog:["#2F3226",.034],row:"archivador",props:[["escritorio",.8,"w"],["cajas",1.4,"w"],["silla_oficina",.6,"c"],["rejilla_vent",1,"d",.12]],goal:"codigo",n:4,beasts:{maniqui:2},hide:"taquilla",step:"duro",hum:.9,drone:52},{name:["Aparcamiento \u22127","Car Park \u22127"],hint:["Los coches siguen calientes. Las polillas siguen tu linterna.","The cars are still warm. The moths follow your torch."],gen:"pillars",size:88,wall:"hormigon",floor:"asfalto",ceil:"hormigon",h:2.9,lamp:{m:"fluorescente",gap:11,col:"#D9FFD6",k:1.05,dead:.45,flick:.2},amb:["#2C3B33",.07],fog:["#0E1512",.034],props:[["coche",3,"c"],["bidon",.7,"w"],["tuberias",1.6,"d",2.5],["cajas",.4,"w"]],goal:"fusibles",n:4,beasts:{rondador:1,polilla:2},hide:"taquilla",step:"duro",hum:.6,drone:43},{name:["Barrio sin Amanecer","Dawnless Suburb"],hint:["Siempre son las tres de la ma\xF1ana. Alguien apaga las farolas.","It is always three in the morning. Someone is putting out the street lamps."],gen:"street",size:96,wall:"ladrillo",wall2:"seto",floor:"asfalto",ceil:null,h:3,lamp:{m:"farola",gap:13,col:"#FFC98A",k:2.3,dead:.2,flick:.1},amb:["#27375A",.14],fog:["#0A1020",.022],props:[["coche",1,"c"],["banco",.7,"c"],["arbol",1.6,"c"]],goal:"llave",n:1,beasts:{farolero:1,rondador:1},hide:"armario",exit:"puerta",step:"duro",hum:0,drone:41},{name:["Supermercado 25 Horas","25-Hour Market"],hint:["Estanter\xEDas llenas y ni un cliente. Los maniqu\xEDes s\xED hacen cola.","Full shelves, no customers. The mannequins, though, are queueing."],gen:"aisles",size:80,wall:"blanco",floor:"linoleo",ceil:"techo",skirt:"#B23A33",h:3.4,lamp:{m:"fluorescente",gap:6,col:"#F4FBFF",k:1.1,dead:.1,flick:.08},amb:["#8E9BA0",.17],fog:["#6C777B",.022],row:"gondola",props:[["carrito",2,"c"],["expendedora",1,"w"],["cajas",1,"w"],["palet",.6,"w"]],goal:"codigo",n:4,beasts:{maniqui:3},hide:"taquilla",exit:"puerta",step:"duro",hum:1,drone:58},{name:["Escuela del Eco","Echo School"],hint:["El timbre no ha sonado nunca. Levanta los interruptores de cada pasillo.","The bell has never rung. Raise the switches in every corridor."],gen:"halls",size:84,room:15,wall:"colegio",floor:"linoleo",ceil:"techo",h:3,lamp:{m:"fluorescente",gap:8,col:"#FFF3CE",k:.95,dead:.3,flick:.15},amb:["#5E6650",.11],fog:["#20261D",.032],props:[["pupitre",7,"c"],["taquilla",0,"w"],["papelera",1,"w"],["puerta_madera",3,"d",0],["reloj",.2,"w"],["globos",.2,"c"]],goal:"palancas",n:5,beasts:{oyente:1,maniqui:1},hide:"taquilla",exit:"puerta",step:"duro",hum:.7,drone:50},{name:["Hospital Apagado","Unlit Hospital"],hint:["El generador ha muerto. Guarda pilas: aqu\xED la oscuridad camina.","The generator is dead. Save batteries: here the dark walks."],gen:"halls",size:84,room:13,wall:"azulejo_verde",floor:"linoleo",ceil:"yeso",h:2.8,lamp:{m:"fluorescente",gap:10,col:"#D4FFE6",k:.9,dead:.65,flick:.4},amb:["#1E332B",.055],fog:["#070D0B",.05],props:[["camilla",2.6,"w"],["silla_ruedas",1.6,"c"],["lavabo",.8,"w"],["cajas",.5,"w"],["puerta_madera",2,"d",0]],goal:"fusibles",n:4,beasts:{reptador:2,rondador:1},hide:"armario",step:"duro",hum:.4,drone:36},{name:["Estaci\xF3n Fantasma","Ghost Station"],hint:["El \xFAltimo tren lleva a\xF1os a punto de salir. Dale corriente.","The last train has been about to leave for years. Give it power."],gen:"metro",size:88,wall:"azulejo",wall2:"ladrillo",floor:"suelo_hormigon",ceil:"hormigon",h:3.8,lamp:{m:"fluorescente",gap:8,col:"#E9F0FF",k:1.1,dead:.25,flick:.2},amb:["#3C4658",.1],fog:["#141922",.028],props:[["banco",2,"w"],["torno",.6,"c"],["expendedora",.8,"w"],["papelera",1.2,"w"],["reloj",.2,"w"]],goal:"palancas",n:4,beasts:{rondador:1,oyente:1},hide:"taquilla",exit:"puerta",step:"duro",hum:.6,drone:44},{name:["Cumplea\xF1os Olvidado","Forgotten Birthday"],hint:["La fiesta era para ti. No te quedes a la tarta.","The party was for you. Don't stay for the cake."],gen:"rooms",size:78,room:15,wall:"papel_fiesta",floor:"madera",ceil:"techo",skirt:"#E9DDBE",h:3,lamp:{m:"lampara_techo",gap:6,col:"#FFD6B0",k:1.1,dead:.15,flick:.12},amb:["#8A5A50",.14],fog:["#3A2320",.03],props:[["mesa_fiesta",2,"c"],["globos",5,"c"],["cajas",.8,"w"],["televisor",.6,"w"],["sofa",.6,"w"]],goal:"llave",n:1,beasts:{maniqui:4},hide:"armario",step:"madera",hum:.3,drone:62},{name:["Invernadero Interior","Indoor Greenhouse"],hint:["Las plantas crecen hacia ti. Riega y busca la puerta.","The plants grow towards you. Water them and find the door."],gen:"maze",size:74,room:4,wall:"seto",floor:"cesped",ceil:"cielo",h:3.4,lamp:{m:"fluorescente",gap:7,col:"#F2C6FF",k:1.2,dead:.12,flick:.06},amb:["#6A7F5A",.17],fog:["#33462F",.036],props:[["bancal",1.8,"c"],["planta",4,"w"],["arbol",.8,"c"],["bidon",.5,"w"]],goal:"valvulas",n:4,beasts:{polilla:2,reptador:1},hide:"taquilla",exit:"puerta",step:"hierba",hum:.4,drone:57},{name:["Granja de Servidores","Server Farm"],hint:["Guardan una copia de cada persona que se perdi\xF3 aqu\xED.","They keep a copy of everyone who got lost here."],gen:"aisles",size:80,wall:"metal",floor:"ventilado",ceil:"metal",h:3,lamp:{m:"fluorescente",gap:9,col:"#8FC4FF",k:1,dead:.3,flick:.1},amb:["#1E3A5E",.12],fog:["#081424",.034],row:"servidor",props:[["escritorio",.6,"w"],["silla_oficina",.6,"c"],["cajas",.6,"w"],["tuberias",1.5,"d",2.6]],goal:"codigo",n:4,beasts:{oyente:1,polilla:1,maniqui:1},hide:"taquilla",step:"metal",hum:1.6,drone:70},{name:["Cine Eterno","Eternal Cinema"],hint:["La pel\xEDcula trata de ti y todav\xEDa no ha terminado.","The film is about you and it isn't over yet."],gen:"aisles",size:78,wall:"cortina",floor:"moqueta_hotel",ceil:"hormigon",h:4.2,lamp:{m:"aplique",gap:8,col:"#FFB070",k:1,dead:.25,flick:.1},amb:["#3A1216",.1],fog:["#0E0405",.034],row:"butacas",props:[["tele_muro",1,"w"],["televisor",.6,"w"],["planta",.5,"w"],["expendedora",.4,"w"]],goal:"fusibles",n:4,beasts:{maniqui:2,farolero:1},hide:"armario",exit:"puerta",step:"moqueta",hum:.1,drone:47},{name:["Lavander\xEDa Continua","Continuous Laundry"],hint:["Todas las lavadoras acaban a la vez. Entonces mira hacia atr\xE1s.","All the washers finish at once. That is when you look behind you."],gen:"rooms",size:80,room:12,wall:"gresite",floor:"azulejo",ceil:"techo",h:2.8,lamp:{m:"fluorescente",gap:6,col:"#E8FFF6",k:1.05,dead:.2,flick:.25},amb:["#4F7A7C",.13],fog:["#24393B",.032],props:[["lavadora",9,"w"],["carrito",.8,"c"],["banco",.7,"w"],["lavabo",.8,"w"],["retrete",.5,"w"]],goal:"valvulas",n:4,beasts:{oyente:1,reptador:1,maniqui:1},hide:"taquilla",step:"duro",hum:.8,drone:53},{name:["Biblioteca Hundida","Sunken Library"],hint:["El agua lee por encima de tu hombro. Re\xFAne las cuatro cifras.","The water reads over your shoulder. Gather the four digits."],gen:"aisles",size:82,wall:"madera",wall2:"libros",floor:"madera",ceil:"madera",h:3.6,lamp:{m:"lampara_techo",gap:8,col:"#FFCF8A",k:1.2,dead:.25,flick:.1},amb:["#4A3823",.12],fog:["#17110A",.032],props:[["escritorio",.8,"w"],["reloj",.6,"w"],["mesilla",.6,"w"],["sofa",.4,"w"],["planta",.6,"w"]],goal:"codigo",n:4,beasts:{oyente:1,reptador:1,farolero:1},hide:"armario",water:.22,wcol:"#3A4A3A",step:"agua",hum:.1,drone:40},{name:["Pradera Pintada","Painted Meadow"],hint:["El cielo es de yeso. Solo una de las puertas es de verdad.","The sky is plaster. Only one of the doors is real."],gen:"void",size:84,wall:"cielo",wall2:"seto",floor:"cesped",ceil:"cielo",h:5,lamp:{m:"fluorescente",gap:8,col:"#FFF6DA",k:1.3,dead:.06,flick:.04},amb:["#A3BE9E",.28],fog:["#A9CBB5",.018],props:[["arbol",2.4,"c"],["banco",.7,"c"],["globos",.6,"c"],["flotador",.4,"c"],["espejo",.6,"c"]],goal:"puertas",n:5,beasts:{maniqui:4,polilla:1},hide:"armario",exit:"puerta",step:"hierba",hum:.2,drone:66},{name:["F\xE1brica Roja","Red Works"],hint:["La cadena no para. Cinco fusibles y mucho silencio.","The line never stops. Five fuses and a lot of silence."],gen:"pillars",size:90,wall:"oxido",floor:"rejilla",ceil:"chapa",h:4.2,lamp:{m:"lampara_techo",gap:9,col:"#FF5A3C",k:1.5,dead:.2,flick:.15},amb:["#5A1410",.12],fog:["#240705",.034],props:[["caldera",1.6,"c"],["palet",1.2,"c"],["bidon",2,"w"],["columna_hierro",1.2,"c"],["tuberias",4,"d",3.4],["estanteria",1.4,"w"]],goal:"fusibles",n:5,beasts:{rondador:2,oyente:1},hide:"taquilla",step:"metal",hum:.5,drone:34},{name:["El Pasillo que Respira","The Breathing Corridor"],hint:["No mires atr\xE1s. CORRE.","Don't look back. RUN."],gen:"linear",size:96,wall:"papel_hotel",floor:"moqueta_hotel",ceil:"yeso",skirt:"#2A160E",h:2.8,lamp:{m:"fluorescente",gap:5,col:"#FF6A55",k:1.1,dead:.1,flick:.4},amb:["#6A1512",.13],fog:["#250605",.04],props:[["cajas",3,"w"],["camilla",2,"w"],["silla_ruedas",2,"c"],["puerta_madera",8,"d",0],["silla_oficina",2,"c"]],goal:"correr",n:0,beasts:{rondador:3},hide:"armario",exit:"puerta",step:"moqueta",hum:.6,drone:31},{name:["Vac\xEDo Blanco","White Void"],hint:["No hay esquinas donde esconderse. Una de las seis puertas zumba distinto.","No corners to hide in. One of the six doors hums differently."],gen:"void",size:90,wall:"blanco",floor:"blanco",ceil:"blanco",h:6,lamp:{m:null,gap:6,col:"#FFFFFF",k:1.1,dead:0,flick:.02},amb:["#D5DBE2",.12],fog:["#AEB6BE",.024],props:[["pedestal",1.2,"c"],["silla_oficina",.3,"c"],["espejo",1.2,"c"]],goal:"puertas",n:6,beasts:{farolero:1,maniqui:3,reptador:1},hide:"armario",exit:"puerta",step:"duro",hum:.8,drone:74},{name:["El Umbral","The Threshold"],hint:["Todos los niveles terminan aqu\xED. Junta los seis fusibles y vuelve a casa.","Every level ends here. Gather the six fuses and go home."],gen:"final",size:96,room:14,wall:"papel_ambar",wall2:"azulejo",floor:"moqueta_gris",ceil:"techo",h:3,lamp:{m:"fluorescente",gap:7,col:"#DCE6FF",k:1,dead:.35,flick:.25},amb:["#3E4454",.1],fog:["#10131B",.034],props:[...Fv,["camilla",.6,"w"],["globos",.6,"c"],["coche",.25,"c"],["butacas",.5,"c"],["lavadora",.6,"w"],["pupitre",.8,"c"],["arbol",.4,"c"]],goal:"fusibles",n:6,beasts:{rondador:1,oyente:1,reptador:1,maniqui:2,farolero:1,polilla:1},hide:"taquilla",step:"moqueta",hum:.8,drone:33}],ji={silla_oficina:[.3,.3,1],escritorio:[.7,.36,1.2],archivador:[.24,.32,1.32],papelera:[.16,.16,.34],dispensador:[.17,.17,1.35],cajas:[.5,.32,.75],columna_hierro:[.18,.18,3],caldera:[.68,.6,2.6],bidon:[.3,.3,.9],palet:[.6,.52,.9],estanteria:[1,.27,2.1],servidor:[.31,.47,2.05],sofa:[.98,.45,.8],cama:[.55,1.05,1],mesilla:[.26,.24,1],televisor:[.45,.25,.97],reloj:[.27,.18,2],planta:[.25,.25,1.1],arbol:[.24,.24,3.6],coche:[.95,2.15,1.45],escalerilla:[.3,.3,1],tumbona:[.33,.95,.6],flotador:[.42,.42,.2],lavabo:[.8,.32,1.9],retrete:[.66,.6,2],camilla:[.56,1,1],silla_ruedas:[.36,.45,.95],pupitre:[.34,.5,.85],taquilla:[.78,.3,2.05],armario:[.65,.34,2.14],expendedora:[.48,.42,1.9],gondola:[1.2,.46,1.8],carrito:[.32,.5,1],mesa_fiesta:[1.12,.46,1],globos:[.1,.1,.1],butacas:[1.2,.32,1],banco:[.88,.32,.9],torno:[.3,.55,1],tren:[4.5,1.2,2.9],lavadora:[.34,.36,1],tele_muro:[1.25,.21,1.75],bancal:[1.1,.4,1.1],espejo:[.5,.2,2.1],pedestal:[.36,.36,1.05],farola:[.12,.12,4.7],cuadro:[.32,.12,2],valvula:[.16,.18,2.6],palanca:[.18,.12,1.5],casa:[3,.3,4]},Hs={rondador:{name:["El Rondador","The Prowler"],tip:["Te busca con la vista. Ag\xE1chate, rompe la l\xEDnea de visi\xF3n y esc\xF3ndete: te pierde en unos segundos.","It hunts by sight. Crouch, break its line of sight and hide: it loses you in a few seconds."]},maniqui:{name:["Los Quietos","The Still Ones"],tip:["Solo se mueven cuando nadie los mira. No les des la espalda; en grupo, turnaos para vigilar.","They only move when nobody is looking. Never turn your back; in a group, take turns watching."]},oyente:{name:["El Oyente","The Listener"],tip:["Es ciego, pero lo oye todo. Camina agachado y nunca corras cerca de \xE9l.","It is blind but hears everything. Walk crouched and never run near it."]},reptador:{name:["El Reptador","The Crawler"],tip:["Vive en la oscuridad y salta de repente. Ap\xFAntale con la linterna y huir\xE1.","It lives in the dark and lunges without warning. Point your torch at it and it flees."]},polilla:{name:["La Polilla","The Moth"],tip:["Persigue la luz y se come las pilas. Apaga la linterna y se ir\xE1.","It chases light and eats batteries. Turn your torch off and it leaves."]},farolero:{name:["El Farolero","The Lamplighter"],tip:["Siempre sabe d\xF3nde est\xE1s, pero va despacio. Se lleva la luz de todo lo que toca.","It always knows where you are, but it is slow. It takes the light from everything it nears."]}};var SM=Math.PI*2;function ap(r=Math.random()*2**32>>>0){let e=r>>>0,t=()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return{next:t,range:(n,i)=>n+t()*(i-n),int:(n,i)=>Math.floor(n+t()*(i-n+1)),pick:n=>n[Math.floor(t()*n.length)],chance:n=>t()<n,shuffle(n){for(let i=n.length-1;i>0;i--){let s=Math.floor(t()*(i+1));[n[i],n[s]]=[n[s],n[i]]}return n}}}var xe=.6,Zi=2.2,Cn=[0,1,0,-1],Pn=[1,0,-1,0],Dv=r=>[0,Math.PI/2,Math.PI,-Math.PI/2][r];function Qo(r,e,t=0){for(let n=0;n<12;n++){let i=Uv(r,e,(e^n*7919^r*104729)>>>0,t);if(i)return i}throw new Error("Nivel imposible: "+r+"/"+e)}function Uv(r,e,t,n){let i=Mi[r],s=ap(t),o=i.size,a=i.gen==="linear"?46:i.size,l=o*a,c=(R,y)=>y*o+R,u=new Uint8Array(l).fill(1),h=new Float32Array(l),f=new Float32Array(l).fill(i.h),d=new Uint8Array(l),p=new Uint8Array(l),_=[],m=[],g=[],b=[],w=[],M=(R,y,x,A,G)=>{for(let D=Math.max(1,y);D<=Math.min(a-2,A);D++)for(let q=Math.max(1,R);q<=Math.min(o-2,x);q++)u[c(q,D)]=G},E=(R,y,x,A,G,D)=>{for(let q=Math.max(1,x);q<=Math.min(a-2,G);q++)for(let Q=Math.max(1,y);Q<=Math.min(o-2,A);Q++)R[c(Q,q)]=D},C=(R,y)=>R+Math.floor(s.next()*(y-R+1)),v=R=>s.next()<R,S=[],B=(R,y,x,A,G,D)=>{let q=x-R+1,Q=A-y+1;if(q<G*1.7&&Q<G*1.7||q<G*2.3&&Q<G*2.3&&v(.25)){S.push({x0:R,z0:y,x1:x,z1:A});return}let U=q>Q?!0:Q>q?!1:v(.5),le=(U?R:y)+Math.floor((U?q:Q)*(.35+s.next()*.3));U?M(le,y,le,A,1):M(R,le,x,le,1);let L=U?Q:q,se=1+Math.floor(L/16)+(v(.4)?1:0);for(let ne=0;ne<se;ne++){let de=D&&v(.55)?C(3,6):2,he=(U?y:R)+C(1,Math.max(1,L-de-2));U?(M(le,he,le,he+de-1,0),(de===2||v(.4))&&E(f,le,he,le,he+de-1,Zi)):(M(he,le,he+de-1,le,0),(de===2||v(.4))&&E(f,he,le,he+de-1,le,Zi))}U?(B(R,y,le-1,A,G,D),B(le+1,y,x,A,G,D)):(B(R,y,x,le-1,G,D),B(R,le+1,x,A,G,D))},O=(R,y,x)=>{for(let A=0;A<R;A++){let G=C(y,x),D=C(4,o-5),q=C(4,a-5);v(.5)?M(D,q,D+G,q,1):M(D,q,D,q+G,1)}},z=[],K=[];switch(i.gen){case"rooms":case"final":{M(1,1,o-2,a-2,0),B(1,1,o-2,a-2,i.room??13,!0),O(Math.floor(o/7),2,5);for(let R of S)if(R.x1-R.x0>9&&R.z1-R.z0>9&&v(.35))for(let y=R.x0+3;y<R.x1-1;y+=5)for(let x=R.z0+3;x<R.z1-1;x+=5)u[c(y,x)]=1;if(i.gen==="final")for(let R of S)v(.4)&&E(d,R.x0,R.z0,R.x1,R.z1,1);break}case"pools":{M(1,1,o-2,a-2,0),B(1,1,o-2,a-2,i.room??16,!0);for(let R of S){let y=R.x1-R.x0,x=R.z1-R.z0;if(y<10||x<10||v(.15)){if(y>7&&x>7)for(let U=R.x0+3;U<R.x1-1;U+=4)for(let Z=R.z0+3;Z<R.z1-1;Z+=4)u[c(U,Z)]=1;continue}let A=3,G=R.x0+A,D=R.z0+A,q=R.x1-A,Q=R.z1-A;E(h,G,D,q,Q,-1.2),E(d,G,D,q,Q,1);for(let U=0;U<4;U++)E(h,G,D+U,Math.min(q,G+3),D+U,-.3*(U+1));if(_.push({m:"escalerilla",x:(q+.5)*xe-.6,z:(Q+1)*xe+.05,y:0,ry:0,s:1}),v(.4)&&q-G>7&&Q-D>7){let U=Math.floor((G+q)/2),Z=Math.floor((D+Q)/2)+1;M(U,Z,U+1,Z+1,1)}}break}case"halls":{let R=i.room??13,y=4;M(1,1,o-2,a-2,1);let x=[];for(let A=2;A<o-y-1;A+=R+y)x.push(A);for(let A of x)M(2,A,o-3,A+y-1,0),M(A,2,A+y-1,a-3,0);for(let A of x)for(let G of x){let D=G+y+1,q=A+y+1,Q=Math.min(o-3,G+R+y-2),U=Math.min(a-3,A+R+y-2);if(Q-D<4||U-q<4)continue;if(M(D,q,Q,U,0),S.push({x0:D,z0:q,x1:Q,z1:U}),E(d,D,q,Q,U,0),Q-D>8&&v(.5)){let L=D+Math.floor((Q-D)/2);M(L,q,L,U,1);let se=C(q+1,U-2);M(L,se,L,se+1,0),E(f,L,se,L,se+1,Zi)}let Z=v(.6)?2:1,le=s.shuffle([0,1,2,3]);for(let L=0,se=0;L<4&&se<Z;L++){let ne=le[L];if(ne===0||ne===2){let de=ne===0?U+1:q-1,he=C(D+1,Q-2);if(de<2||de>a-3||u[c(he,de+Pn[ne])])continue;M(he,de,he+1,de,0),E(f,he,de,he+1,de,Zi),se++}else{let de=ne===1?Q+1:D-1,he=C(q+1,U-2);if(de<2||de>o-3||u[c(de+Cn[ne],he)])continue;M(de,he,de,he+1,0),E(f,de,he,de,he+1,Zi),se++}}}break}case"maze":{let R=i.room??3,y=R+1,x=Math.floor((o-2)/y),A=Math.floor((a-2)/y),G=new Uint8Array(x*A),D=[0];G[0]=1;let q=(U,Z)=>M(1+U*y,1+Z*y,U*y+R,Z*y+R,0),Q=(U,Z,le)=>{let L=1+U*y,se=1+Z*y;le===0&&M(L,se+R,L+R-1,se+R,0),le===1&&M(L+R,se,L+R,se+R-1,0),le===2&&M(L,se-1,L+R-1,se-1,0),le===3&&M(L-1,se,L-1,se+R-1,0)};for(q(0,0);D.length;){let U=D[D.length-1],Z=U%x,le=Math.floor(U/x),L=[0,1,2,3].filter(he=>{let be=Z+Cn[he],Pe=le+Pn[he];return be>=0&&Pe>=0&&be<x&&Pe<A&&!G[Pe*x+be]});if(!L.length){D.pop();continue}let se=L[Math.floor(s.next()*L.length)],ne=Z+Cn[se],de=le+Pn[se];q(ne,de),Q(Z,le,se),G[de*x+ne]=1,D.push(de*x+ne)}for(let U=0;U<A;U++)for(let Z=0;Z<x;Z++)Z<x-1&&v(.2)&&Q(Z,U,1),U<A-1&&v(.2)&&Q(Z,U,0);for(let U=0;U<Math.floor(o/11);U++){let Z=C(2,3)*y-1,le=1+C(0,x-4)*y,L=1+C(0,A-4)*y;M(le,L,le+Z-1,L+Z-1,0),S.push({x0:le,z0:L,x1:le+Z-1,z1:L+Z-1})}break}case"pillars":{M(1,1,o-2,a-2,0);let R=C(7,8);for(let y=R;y<a-4;y+=R)for(let x=R;x<o-4;x+=R)v(.1)||M(x,y,x+1,y+1,1);for(let y=0;y<o/6;y++){let x=C(6,16),A=Math.floor(C(3,o-10)/R)*R,G=Math.floor(C(3,a-10)/R)*R;v(.5)?M(A,G,A+x,G,1):M(A,G,A,G+x,1)}for(let y=0;y<4;y++){let x=C(3,o-16),A=C(3,a-16),G=C(8,11),D=C(7,10);M(x,A,x+G,A+D,1),M(x+1,A+1,x+G-1,A+D-1,0);let q=C(2,G-3);M(x+q,v(.5)?A:A+D,x+q+1,A,0),M(x+q,A+D,x+q+1,A+D,0),E(f,x+q,A,x+q+1,A,Zi),E(f,x+q,A+D,x+q+1,A+D,Zi),S.push({x0:x+1,z0:A+1,x1:x+G-1,z1:A+D-1})}break}case"aisles":{M(1,1,o-2,a-2,0),B(1,1,o-2,a-2,26,!0);let R=S.slice();S.length=0;for(let y of R){let x=y.x1-y.x0,A=y.z1-y.z0;if(S.push(y),x<12||A<10)continue;let G=v(.5);if(i.wall2)if(G)for(let D=y.z0+4;D<y.z1-2;D+=5)for(let q=y.x0+3;q<y.x1-3;q+=9){let Q=Math.min(y.x1-3,q+6);M(q,D,Q,D,1),E(d,q,D,Q,D,2)}else for(let D=y.x0+4;D<y.x1-2;D+=5)for(let q=y.z0+3;q<y.z1-3;q+=9){let Q=Math.min(y.z1-3,q+6);M(D,q,D,Q,1),E(d,D,q,D,Q,2)}else{let D=i.row,q=ji[D],Q=D==="gondola"?2.42:D==="butacas"?2.5:q[0]*2+.01,U=D==="archivador",Z=D==="butacas"?1.55:2.7,le=(y.x0+3)*xe,L=(y.x1-2)*xe,se=(y.z0+3)*xe,ne=(y.z1-2)*xe,[de,he,be,Pe]=G||D==="butacas"?[le,L,se,ne]:[se,ne,le,L],Xe=!(G||D==="butacas");for(let _e=be+.5;_e<Pe;_e+=Z){let He=0,et=D==="butacas"||D==="gondola"?3:11;for(let Re=de+Q/2;Re<he-Q/2;Re+=Q){if(++He>et){He=0,Re+=1.7-Q;continue}for(let ct of U?[-1,1]:[1]){let Ot=U?ct*q[1]:0;U&&v(.08)||K.push(Xe?{x:_e+Ot,z:Re,ry:ct>0?Math.PI/2:-Math.PI/2}:{x:Re,z:_e+Ot,ry:ct>0?D==="butacas"?Math.PI:0:Math.PI})}}}}}break}case"street":{M(1,1,o-2,a-2,0);for(let x=0;x<l;x++)d[x]=u[x]?2:0;let R=15,y=9;for(let x=4;x<a-R;x+=R+y)for(let A=4;A<o-R;A+=R+y){if(E(d,A-1,x-1,A+R,x+R,1),v(.16)){S.push({x0:A,z0:x,x1:A+R-1,z1:x+R-1});continue}let G=A+2,D=x+2,q=A+R-3,Q=x+R-3;M(G,D,q,Q,1),E(d,G,D,q,Q,0),z.push({x0:G,z0:D,x1:q,z1:Q});let U=(G+q+1)/2*xe;if(v(.55)){M(G+1,D+1,q-1,Q-1,0),E(d,G+1,D+1,q-1,Q-1,3),E(f,G+1,D+1,q-1,Q-1,2.6);let Z=Math.floor((G+q)/2);M(Z,Q,Z+1,Q,0),E(d,Z,Q,Z+1,Q,3),E(f,Z,Q,Z+1,Q,Zi),S.push({x0:G+1,z0:D+1,x1:q-1,z1:Q-1});let le=G+2+C(0,5);M(le,D+1,le,D+4,1),m.push({x:U,z:(D+Q+1)/2*xe,y:2.55,ry:0,on:v(.6),flick:v(.3)})}else _.push({m:"casa",x:U,z:(Q+1)*xe+.06,y:0,ry:0,s:(q-G+1)*xe/6.05});_.push({m:"casa",x:U,z:D*xe-.06,y:0,ry:Math.PI,s:(q-G+1)*xe/6.05}),v(.7)&&(M(A-1,x,A-1,x+R-1,1),E(d,A-1,x,A-1,x+R-1,2),M(A-1,x+6,A-1,x+8,0),E(d,A-1,x+6,A-1,x+8,1))}break}case"metro":{let R=Math.floor(a/2);M(2,R-14,o-3,R+14,0),E(f,2,R-14,o-3,R+14,4.6),E(h,1,R-3,o-2,R+3,-.9),E(d,1,R-3,o-2,R+3,1);for(let y of[8,o-13])for(let x of[-1,1])for(let A=0;A<3;A++){let G=x<0?R-3+A:R+3-A;E(h,y,G,y+4,G,-.3*(A+1)+0)}for(let y=7;y<o-6;y+=8)M(y,R-9,y+1,R-8,1),M(y,R+8,y+1,R+9,1);_.push({m:"tren",x:o*xe*.5,z:(R+.5)*xe,y:-.9,ry:0,s:1},{m:"tren",x:o*xe*.5-9.4,z:(R+.5)*xe,y:-.9,ry:0,s:1}),M(1,1,o-2,R-16,0),M(1,R+16,o-2,a-2,0),B(1,1,o-2,R-16,12,!0),B(1,R+16,o-2,a-2,12,!0),E(d,1,1,o-2,R-15,2),E(d,1,R+15,o-2,a-2,2);for(let y of[C(6,14),Math.floor(o/2)-2,o-C(12,20)])M(y,R-17,y+3,R-15,0),M(y,R+15,y+3,R+17,0),E(f,y,R-15,y+3,R-15,2.6),E(f,y,R+15,y+3,R+15,2.6);break}case"linear":{let y=2,A=Math.floor(a/2)-2;for(M(y,A,y+9,A+5-1,0),y+=9;y<o-16;){let G=C(7,13),D=Math.min(o-10,y+G);if(M(y,A,D,A+5-1,0),y=D,y<o-16){let q=Math.max(3,Math.min(a-5-4,A+(v(.5)?1:-1)*C(7,13)));M(y-5+1,Math.min(A,q),y,Math.max(A,q)+5-1,0),A=q,v(.5)&&M(y-1,A+1,y+3,A+1,0)}}M(y,A,o-3,A+5-1,0);break}case"void":{M(1,1,o-2,a-2,0);for(let R=0;R<o/3;R++){let y=C(3,11),x=C(5,o-16),A=C(5,a-16);v(.5)?(M(x,A,x,A+y,1),i.wall2&&E(d,x,A,x,A+y,2)):(M(x,A,x+y,A,1),i.wall2&&E(d,x,A,x+y,A,2))}break}}let I=new Int32Array(l),P=(R,y)=>!u[y]&&!p[y]&&Math.abs(h[R]-h[y])<=.35&&f[y]-h[y]>1.9,k=(R,y)=>{if(y.fill(-1),u[R]||p[R])return 0;let x=[R];y[R]=0;for(let A=0;A<x.length;A++){let G=x[A],D=G%o,q=(G-D)/o;for(let Q=0;Q<4;Q++){let U=c(D+Cn[Q],q+Pn[Q]);y[U]<0&&P(G,U)&&(y[U]=y[G]+1,x.push(U))}}return x.length},$=new Uint8Array(l),Y=-1,ie=0;for(let R=0;R<l;R++)if(!u[R]&&!$[R]){let y=k(R,I);for(let x=0;x<l;x++)I[x]>=0&&($[x]=1);y>ie&&(ie=y,Y=R)}if(ie<(i.gen==="linear"?300:l*.3))return null;k(Y,I);for(let R=0;R<l;R++)!u[R]&&I[R]<0&&h[R]===0&&(u[R]=1);let V=(R,y)=>R>0&&y>0&&R<o-1&&y<a-1&&!u[c(R,y)]&&!p[c(R,y)]&&h[c(R,y)]===0,oe=(R,y,x=2.35)=>{let A=[];for(let G=2;G<a-2;G++)for(let D=2;D<o-2;D++)for(let q=0;q<4;q++){let Q=!0,U=Pn[q]!==0?1:0,Z=Cn[q]!==0?1:0;for(let le=-R;le<=R&&Q;le++){u[c(D-Cn[q]+U*le,G-Pn[q]+Z*le)]||(Q=!1);for(let L=0;L<=y&&Q;L++){let se=D+Cn[q]*L+U*le,ne=G+Pn[q]*L+Z*le;(!V(se,ne)||f[c(se,ne)]<x||I[c(se,ne)]<0)&&(Q=!1)}}Q&&A.push({x:D,z:G,d:q})}return A},ue=(R,y)=>({x:(R.x+.5-Cn[R.d]*.5)*xe+Cn[R.d]*y,z:(R.z+.5-Pn[R.d]*.5)*xe+Pn[R.d]*y,ry:Dv(R.d)}),ve=oe(2,3);if(ve.length<12)return null;let Se=i.gen==="linear"?ve.reduce((R,y)=>y.x<R.x?y:R):ve[Math.floor(s.next()*ve.length)],j=new Int32Array(l);k(c(Se.x,Se.z),j);let te=R=>R.reduce((y,x)=>j[c(x.x,x.z)]>j[c(y.x,y.z)]?x:y);i.gen!=="linear"&&(Se=te(ve),k(c(Se.x,Se.z),j));let pe=ue(Se,.95),we={x:pe.x,z:pe.z,ry:pe.ry};i.gen==="linear"&&(we.ry=Math.PI/2);let ye=j[c(te(ve).x,te(ve).z)],ze=ve.filter(R=>j[c(R.x,R.z)]>ye*(i.gen==="linear"?.93:.72));if(!ze.length)return null;let rt=ze[Math.floor(s.next()*ze.length)],Ne=ue(rt,.02),F=[{x:we.x,z:we.z,r:2},{x:Ne.x,z:Ne.z,r:2.4}],Je=(R,y,x)=>F.every(A=>Math.hypot(A.x-R,A.z-y)>A.r+x),Ye=(R,y,x,A)=>{let G=[];for(let D=Math.floor((y-A+.06)/xe);D<=Math.floor((y+A-.06)/xe);D++)for(let q=Math.floor((R-x+.06)/xe);q<=Math.floor((R+x-.06)/xe);q++)G.push(c(q,D));return G},dt=k(c(Se.x,Se.z),j),pt=(R,y,x,A,G=1,D=!1,q=!0)=>{let Q=ji[R];if(!Q)return!1;let U=Math.abs(Math.sin(A))>.7,Z=(U?Q[1]:Q[0])*G,le=(U?Q[0]:Q[1])*G,L=Ye(y,x,Z,le);for(let ne of L)if(ne<0||ne>=l||p[ne]||u[ne]&&!(D&&!1)||f[ne]<Math.min(i.h,2.3)||h[ne]!==0||j[ne]<0)return!1;if(Q[2]<.4||R==="globos"||R==="papelera")return!0;for(let ne of L)p[ne]=1;if(q){let ne=k(c(Se.x,Se.z),j);if(ne<dt-L.length||ne===0){for(let de of L)p[de]=0;return k(c(Se.x,Se.z),j),!1}dt=ne}else dt-=L.length;return w.push({x0:y-Z,x1:y+Z,z0:x-le,z1:x+le,y0:h[L[0]]??0,y1:(h[L[0]]??0)+Q[2]*G}),!0},Rt=1,lt=R=>{let y={id:Rt++,...R};return g.push(y),y},It=(R,y,x)=>{let A=[],G=s.shuffle(R.slice()).filter(D=>j[c(D.x,D.z)]>x);for(let D=0;D<y&&G.length;D++){let q=G[0],Q=-1;for(let U of G.slice(0,140)){let Z=1e9;for(let se of A)Z=Math.min(Z,Math.hypot(se.x-U.x,se.z-U.z));A.length||(Z=s.next()*100),Z*=.7+s.next()*.6;let le=(U.x+.5)*xe,L=(U.z+.5)*xe;Je(le,L,.9)&&Z>Q&&(Q=Z,q=U)}if(Q<0)break;A.push(q),G.splice(G.indexOf(q),1)}return A},tt=i.n+(i.goal==="correr"||i.goal==="codigo"||i.goal==="puertas"||i.goal==="llave"?0:n),bt="",Ut={valvulas:["valvula","valvula"],palancas:["palanca","palanca"]};if(ve=oe(1,2),Ut[i.goal]){let R=It(ve,tt,ye*.15);if(R.length<tt)return null;for(let y of R){let x=ue(y,.2);lt({k:Ut[i.goal][0],...x,y:0}),F.push({...x,r:1.1}),p[c(y.x,y.z)]=1,w.push({x0:x.x-.18,x1:x.x+.18,z0:x.z-.18,z1:x.z+.18,y0:0,y1:2})}}if(i.goal==="fusibles"){let R=ve.filter(x=>{let A=Math.hypot((x.x+.5)*xe-Ne.x,(x.z+.5)*xe-Ne.z);return A>2.6&&A<11&&Je((x.x+.5)*xe,(x.z+.5)*xe,.6)});if(!R.length)return null;let y=ue(R[Math.floor(s.next()*R.length)],.1);lt({k:"cuadro",...y,y:0}),F.push({...y,r:1.1})}if(i.goal==="puertas"){let R=oe(1,3),y=It(R,tt,ye*.25);if(y.length<tt)return null;let x=Math.floor(s.next()*tt);y.forEach((A,G)=>{let D=ue(A,.02);lt({k:"puerta",...D,y:0,real:G===x}),F.push({...D,r:1.4}),G===x&&(Ne.x=D.x,Ne.z=D.z,Ne.ry=D.ry)})}i.goal==="correr"&&p.fill(0),dt&&(dt=k(c(Se.x,Se.z),j));for(let R of It(oe(1,2),Math.round(o/9),0)){let y=ji[i.hide],x=ue(R,y[1]+.03);Je(x.x,x.z,.8)&&pt(i.hide,x.x,x.z,x.ry)&&(_.push({m:i.hide,...x,y:0,s:1}),b.push({...x,m:i.hide}),F.push({x:x.x,z:x.z,r:1}))}for(let R of K)Je(R.x,R.z,ji[i.row][0]+.2)&&pt(i.row,R.x,R.z,R.ry,1,!1,!1)&&_.push({m:i.row,x:R.x,z:R.z,y:0,ry:R.ry,s:1});if(K.length&&(dt=k(c(Se.x,Se.z),j),dt<l*.25))return null;let ft=0;for(let R=0;R<l;R++)j[R]>=0&&ft++;for(let[R,y,x,A]of i.props){let G=Math.round(ft/1e3*y*1.6);for(let D=0,q=0;D<G&&q<G*14;q++){let Q=C(2,o-3),U=C(2,a-3);if(u[c(Q,U)]||j[c(Q,U)]<0||h[c(Q,U)]!==0)continue;if(x==="c"){let he=R==="coche"?C(0,3)*Math.PI/2:R==="pupitre"?0:C(0,3)*Math.PI/2,be=(Q+(R==="pupitre"?.5:s.next()))*xe,Pe=(U+.5)*xe;if(i.gen==="street"&&(R==="coche"==(d[c(Q,U)]!==0)||d[c(Q,U)]===3)||!Je(be,Pe,.5)||!pt(R,be,Pe,he))continue;_.push({m:R,x:be,z:Pe,y:0,ry:he+(["coche","pupitre","mesa_fiesta","palet","bancal","butacas"].includes(R)?0:(s.next()-.5)*.7),s:1,tint:R==="coche"?s.next():void 0}),D++;continue}let Z=[0,1,2,3].filter(he=>u[c(Q-Cn[he],U-Pn[he])])[0];if(Z===void 0||i.gen==="street"&&d[c(Q,U)]!==3)continue;let le=c(Q-Cn[Z],U-Pn[Z]),L=Pn[Z]!==0?1:0,se=Cn[Z]!==0?1:0;if(x==="d"){let he=R==="tuberias"?2:1,be=!0;for(let Xe=-he;Xe<=he;Xe++){let _e=c(Q+L*Xe,U+se*Xe),He=c(Q-Cn[Z]+L*Xe,U-Pn[Z]+se*Xe);(u[_e]||!u[He]||f[_e]<2.3)&&(be=!1)}let Pe=ue({x:Q,z:U,d:Z},R==="puerta_madera"?.03:.015);if(!be||!Je(Pe.x,Pe.z,.75)||d[le]===2&&i.wall2==="libros"||(A??0)+.1>f[c(Q,U)])continue;_.push({m:R,...Pe,y:A??0,s:1}),F.push({x:Pe.x,z:Pe.z,r:R==="tuberias"?0:.35}),R==="tuberias"&&F.pop(),D++;continue}let ne=ji[R],de=ue({x:Q,z:U,d:Z},ne[1]+.04);!Je(de.x,de.z,Math.max(ne[0],.4))||!pt(R,de.x,de.z,de.ry)||(_.push({m:R,...de,y:0,s:1}),D++)}}if(i.gen==="metro")for(let R of _)R.m==="tren"&&w.push({x0:R.x-4.5,x1:R.x+4.5,z0:R.z-1.2,z1:R.z+1.2,y0:-.9,y1:2.2});k(c(Se.x,Se.z),j);let H=R=>{let y=[];for(let x=2;x<a-2;x++)for(let A=2;A<o-2;A++)j[c(A,x)]>R&&h[c(A,x)]===0&&y.push({x:A,z:x});return y},We=(R,y,x,A=()=>({}))=>{let G=It(H(x),y,x);return G.forEach((D,q)=>{let Q=(D.x+.5)*xe,U=(D.z+.5)*xe;lt({k:R,x:Q,z:U,y:.55,ry:s.next()*6,...A(q)}),F.push({x:Q,z:U,r:.8})}),G.length===y};if(i.goal==="fusibles"&&!We("fusible",tt,ye*.14)||i.goal==="llave"&&!We("llave",1,ye*.45)||i.goal==="codigo"&&(bt=Array.from({length:4},()=>C(0,9)).join(""),!We("nota",4,ye*.14,R=>({d:+bt[R],pos:R+1}))))return null;We("pila",Math.round(o/(i.lamp.dead>.4?11:17)),6),We("termo",Math.round(o/24),10);for(let R of g)if(R.k==="valvula"||R.k==="palanca"||R.k==="cuadro"||R.k==="puerta"){let y=Math.floor((R.x+Math.sin(R.ry)*.75)/xe),x=Math.floor((R.z+Math.cos(R.ry)*.75)/xe);if(j[c(y,x)]<0)return null}if(j[c(Math.floor((Ne.x+Math.sin(Ne.ry)*.9)/xe),Math.floor((Ne.z+Math.cos(Ne.ry)*.9)/xe))]<0)return null;let qe=i.lamp,mt=Math.floor(qe.gap/2);if(qe.m==="aplique")for(let R=0,y=[];R<l*.5;R++){let x=C(2,o-3),A=C(2,a-3);if(u[c(x,A)]||I[c(x,A)]<0||f[c(x,A)]<2.5)continue;let G=[0,1,2,3].filter(q=>u[c(x-Cn[q],A-Pn[q])])[0];if(G===void 0)continue;let D=ue({x,z:A,d:G},.01);y.some(q=>Math.hypot(q.x-D.x,q.z-D.z)<qe.gap*xe*.8)||_.some(q=>q.m!=="tuberias"&&ji[q.m]?.[2]>1.4&&Math.hypot(q.x-D.x,q.z-D.z)<1.1)||_.some(q=>q.m==="puerta_madera"&&Math.hypot(q.x-D.x,q.z-D.z)<.9)||(y.push(D),m.push({...D,y:1.75,on:!v(qe.dead),flick:v(qe.flick)}))}else if(i.gen==="street")for(let R=2;R<a-3;R+=6)for(let y=2;y<o-3;y+=12)V(y,R)&&d[c(y,R)]<2&&Je((y+.5)*xe,(R+.5)*xe,.8)&&pt("farola",(y+.5)*xe,(R+.5)*xe,0)&&m.push({x:(y+.5)*xe,z:(R+.5)*xe,y:4.6,ry:0,on:!v(qe.dead),flick:v(qe.flick)});else for(let R=mt;R<a-1;R+=qe.gap)for(let y=mt;y<o-1;y+=qe.gap){let x=-1;for(let[D,q]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1]]){let Q=y+D,U=R+q;if(Q<2||U<2||Q>o-3||U>a-3)continue;let Z=!u[c(Q,U)]&&f[c(Q,U)]>=i.h-.01;for(let le=0;le<4&&Z;le++)u[c(Q+Cn[le],U+Pn[le])]&&(Z=!1);if(Z){x=c(Q,U);break}}if(x<0)continue;let A=x%o,G=(x-A)/o;m.push({x:(A+.5)*xe,z:(G+.5)*xe,y:f[x],ry:i.gen==="halls"&&u[c(A+2,G)]?Math.PI/2:0,on:!v(qe.dead),flick:v(qe.flick)})}let Te=[],Ct=H(i.gen==="linear"?0:ye*.4);for(let[R,y]of Object.entries(i.beasts))for(let x=0;x<y+(R==="maniqui"?n:n>2?1:0);x++){if(i.gen==="linear"){Te.push({k:R,x:we.x-.2,z:we.z+(x-1)*.8});continue}let A=Ct[Math.floor(s.next()*Ct.length)];for(let G=0;G<30&&Te.some(D=>Math.hypot(D.x-A.x*xe,D.z-A.z*xe)<8);G++)A=Ct[Math.floor(s.next()*Ct.length)];Te.push({k:R,x:(A.x+.5)*xe,z:(A.z+.5)*xe})}let Be=new Map;for(let R of w)for(let y=Math.floor(R.z0/2);y<=Math.floor(R.z1/2);y++)for(let x=Math.floor(R.x0/2);x<=Math.floor(R.x1/2);x++){let A=y*1e3+x,G=Be.get(A);G||Be.set(A,G=[]),G.push(R)}{let R=-1,y=we.ry;for(let x=0;x<16;x++){let A=x*Math.PI/8,G=0;for(;G<16;G+=.3){let D=Math.floor((we.z+Math.cos(A)*G)/xe)*o+Math.floor((we.x+Math.sin(A)*G)/xe);if(u[D]||G>.6&&G<3&&p[D])break}G>R+.01&&(R=G,y=A)}we.ry=y}return{def:i,index:r,seed:e,w:o,h:a,solid:u,floor:h,ceil:f,mat:d,block:p,lamps:m,props:_,objs:g,hides:b,boxes:w,cells:Be,spawn:we,exit:Ne,beasts:Te,code:bt,reach:j,houses:z}}var Si=3,Or=r=>{let e=parseInt(r.slice(1),16),t=n=>(n/=255,n<=.04045?n/12.92:((n+.055)/1.055)**2.4);return[t(e>>16),t(e>>8&255),t(e&255)]};function kr(r,e=1){let t=r.w*Si,n=r.h*Si,i=xe/Si,s=new Float32Array(t*n*4),o=new Float32Array(t*n*4),a=new Uint8Array(t*n);for(let b=0;b<n;b++)for(let w=0;w<t;w++)a[b*t+w]=r.solid[(b/Si|0)*r.w+(w/Si|0)]?0:1;let l=r.def.lamp,c=!r.def.ceil,u=l.m==="aplique"?5.2:c?11:4.2+r.def.h*.85,h=l.m==="aplique"?.9:c?9:(r.def.h*.62)**2,f=Math.ceil(u/i);for(let b of r.lamps){if(!b.on)continue;let w=Or(b.col??l.col),M=b.flick?o:s,E=c&&b.y<3,C=l.k*(E?.45:1)*h*1.25,v=E?5:u,S=(b.x+(l.m==="aplique"?Math.sin(b.ry)*.25:0))/i,B=(b.z+(l.m==="aplique"?Math.cos(b.ry)*.25:0))/i,O=Math.floor(S),z=Math.floor(B);for(let K=Math.max(0,z-f);K<=Math.min(n-1,z+f);K++)for(let I=Math.max(0,O-f);I<=Math.min(t-1,O+f);I++){let P=K*t+I;if(!a[P])continue;let k=I+.5-S,$=K+.5-B,Y=Math.hypot(k,$)*i;if(Y>v)continue;let ie=Math.ceil(Y/i/1.4),V=1;for(let ve=1;ve<ie;ve++){let Se=ve/ie;if(!a[(B+$*Se|0)*t+(S+k*Se|0)]){V=0;break}}if(!V)continue;let oe=1-(Y/v)**4,ue=C/(h+Y*Y)*oe*oe;M[P*4]+=w[0]*ue,M[P*4+1]+=w[1]*ue,M[P*4+2]+=w[2]*ue}}let d=(b,w,M)=>{let E=b.slice(),C=new Float32Array(b.length);for(let v=0;v<w;v++){let S=v%3===0?3:v%3===1?2:1;for(let B=S;B<n-S;B++)for(let O=S;O<t-S;O++){let z=B*t+O;if(!a[z])continue;let K=1,I=E[z*4],P=E[z*4+1],k=E[z*4+2];for(let $ of[z-S,z+S,z-S*t,z+S*t])a[$]&&(K++,I+=E[$*4],P+=E[$*4+1],k+=E[$*4+2]);C[z*4]=I/K,C[z*4+1]=P/K,C[z*4+2]=k/K}[E,C]=[C,E]}for(let v=0;v<t*n;v++)for(let S=0;S<3;S++)b[v*4+S]=b[v*4+S]*.82+E[v*4+S]*M},p=e<1?9:18;d(s,p,.42),r.lamps.some(b=>b.flick&&b.on)&&d(o,p,.42);let _=new Float32Array(t*n);for(let b=0;b<t*n;b++)_[b]=a[b];for(let b of r.boxes)for(let w=Math.floor(b.z0/i);w<b.z1/i;w++)for(let M=Math.floor(b.x0/i);M<b.x1/i;M++)w>=0&&M>=0&&w<n&&M<t&&(_[w*t+M]*=.42);let m=_,g=new Float32Array(t*n);for(let b=0;b<3;b++){for(let w=1;w<n-1;w++)for(let M=1;M<t-1;M++){let E=w*t+M;g[E]=(m[E]*4+(m[E-1]+m[E+1]+m[E-t]+m[E+t])*2+m[E-t-1]+m[E-t+1]+m[E+t-1]+m[E+t+1])/16}[m,g]=[g,m]}for(let b=0;b<t*n;b++)s[b*4+3]=m[b],o[b*4+3]=a[b];for(let b of[s,o])for(let w=0;w<2;w++){let M=b.slice();for(let E=1;E<n-1;E++)for(let C=1;C<t-1;C++){let v=E*t+C;if(a[v]||M[v*4]+M[v*4+1]>0)continue;let S=0,B=0,O=0,z=0;for(let K of[v-1,v+1,v-t,v+t])M[K*4]+M[K*4+1]+M[K*4+2]>0&&(S++,B+=M[K*4],O+=M[K*4+1],z+=M[K*4+2]);S&&(b[v*4]=B/S,b[v*4+1]=O/S,b[v*4+2]=z/S)}}return{W:t,H:n,a:s,b:o,open:a}}function lp(r,e,t,n=1){let i=xe/Si,s=(Math.min(r.H-1,Math.max(0,t/i|0))*r.W+Math.min(r.W-1,Math.max(0,e/i|0)))*4;return(r.a[s]+r.a[s+1]+r.a[s+2]+(r.b[s]+r.b[s+1]+r.b[s+2])*n)/3}var up=1.62,Ov=.92,kv=.27,zv=2.75,Bv=4.9,Hv=1.35,zr=(r,e,t,n=0)=>({id:r,name:e,x:t.spawn.x+Math.cos(t.spawn.ry)*(n%2?.5:-.5)*Math.min(n,1),y:0,z:t.spawn.z-Math.sin(t.spawn.ry)*(n%2?.5:-.5)*Math.min(n,1),vx:0,vy:0,vz:0,yaw:t.spawn.ry,pitch:0,crouch:!1,run:!1,eye:up,stam:100,tired:!1,hp:100,san:100,batt:100,torch:!1,hidden:-1,down:!1,downT:0,pilas:0,termos:0,balizas:5,hurtT:0,bob:0,speed:0,ground:!0,out:!1,hits:0}),nn=r=>Math.floor(r/xe);function hp(r,e,t,n=1.5){for(let i=0;i<2;i++){let s=nn(e.x-t),o=nn(e.x+t),a=nn(e.z-t),l=nn(e.z+t);for(let c=a;c<=l;c++)for(let u=s;u<=o;u++){let h=c*r.w+u;!(u<0||c<0||u>=r.w||c>=r.h)&&!r.solid[h]&&r.floor[h]-e.y<=.36&&r.ceil[h]-e.y>n||cp(e,t,u*xe,(u+1)*xe,c*xe,(c+1)*xe)}for(let c=Math.floor((e.z-t)/2);c<=Math.floor((e.z+t)/2);c++)for(let u=Math.floor((e.x-t)/2);u<=Math.floor((e.x+t)/2);u++)for(let h of r.cells.get(c*1e3+u)??[])e.y<h.y1&&e.y+n>h.y0&&cp(e,t,h.x0,h.x1,h.z0,h.z1)}}function cp(r,e,t,n,i,s){let o=Math.max(t,Math.min(n,r.x)),a=Math.max(i,Math.min(s,r.z)),l=r.x-o,c=r.z-a,u=l*l+c*c;if(u>=e*e)return;if(u>1e-9){let m=Math.sqrt(u),g=(e-m)/m;r.x+=l*g,r.z+=c*g;return}let h=r.x-t,f=n-r.x,d=r.z-i,p=s-r.z,_=Math.min(h,f,d,p);_===h?r.x=t-e:_===f?r.x=n+e:_===d?r.z=i-e:r.z=s+e}function fp(r,e,t,n,i=.14){let s=-9;for(let[o,a]of[[0,0],[i,0],[-i,0],[0,i],[0,-i]]){let l=nn(t+a)*r.w+nn(e+o);!r.solid[l]&&r.floor[l]-n<=.36&&(s=Math.max(s,r.floor[l]))}return s===-9?0:s}function dp(r,e,t,n,i=!1){if(e.hurtT=Math.max(0,e.hurtT-n),e.hidden>=0)return e.vx=e.vz=0,e.speed=0,e.eye+=(1.5-e.eye)*Math.min(1,n*8),e.stam=Math.min(100,e.stam+16*n),0;let s=Math.min(1,Math.hypot(t.x,t.y)),o=s>.1&&!e.down;e.crouch=t.crouch&&!e.down,e.tired&&e.stam>28&&(e.tired=!1),e.run=t.run&&o&&!e.crouch&&!e.tired&&t.y<.3,e.run?(e.stam-=(i?4.5:11)*n,e.stam<=0&&(e.stam=0,e.tired=!0)):e.stam=Math.min(100,e.stam+(o?9:17)*n);let a=r.def.water??-9,l=e.y<a-.15?.62:1,c=e.down?.55:(e.crouch?Hv:e.run?Bv:zv)*l*(e.hurtT>0?1.18:1),u=Math.min(1,n*(e.ground?11:2.5)),h=Math.sin(e.yaw),f=Math.cos(e.yaw),d=-(h*t.y)-f*t.x,p=-(f*t.y)+h*t.x,_=e.down?Math.min(s,1):1;e.vx+=(d*c*_-e.vx)*u,e.vz+=(p*c*_-e.vz)*u,t.jump&&e.ground&&!e.down&&!e.crouch&&(e.vy=3.35,e.ground=!1);let m=e.x,g=e.z;e.x+=e.vx*n,e.z+=e.vz*n,hp(r,e,kv,e.crouch||e.down?1:1.7);let b=fp(r,e.x,e.z,e.y);e.vy-=10.5*n,e.y+=e.vy*n,e.y<=b||e.ground&&e.y-b<.36&&e.vy<=0?(e.y=e.y<b?Math.min(b,e.y+Math.max(2.4*n,(b-e.y)*n*14)):e.ground?Math.max(b,e.y-2.6*n):b,Math.abs(e.y-b)<.02&&(e.y=b),e.vy=0,e.ground=!0):e.ground=!1,e.eye+=((e.down?.55:e.crouch?Ov:up)-e.eye)*Math.min(1,n*9);let w=Math.hypot(e.x-m,e.z-g);return e.speed+=(w/n-e.speed)*Math.min(1,n*12),e.ground&&(e.bob+=w),w}var Gv={rondador:[1.35,4.25],maniqui:[0,4.4],oyente:[1.25,5],reptador:[1.7,6.4],polilla:[1.6,3.6],farolero:[1.15,1.9]},Vv={rondador:.27,maniqui:.27,oyente:.29,reptador:.29,polilla:.2,farolero:.27},ea=class{constructor(e,t=1,n){ee(this,"m",e);ee(this,"peril",t);ee(this,"players",new Map);ee(this,"beasts",[]);ee(this,"ev",[]);ee(this,"taken",new Set);ee(this,"done",new Set);ee(this,"fuses",0);ee(this,"key",!1);ee(this,"open");ee(this,"finished",!1);ee(this,"t",0);ee(this,"lm");ee(this,"opaque");ee(this,"nav");ee(this,"flick",1);ee(this,"gather",0);ee(this,"rnd",Math.random);ee(this,"need");ee(this,"field",new Map);this.lm=n??kr(e,0);let i=e.w*e.h;this.opaque=new Uint8Array(i),this.nav=new Uint8Array(i);for(let s=0;s<i;s++)this.opaque[s]=e.solid[s],this.nav[s]=e.solid[s]||e.block[s]?0:1;for(let s of e.boxes)for(let o=nn(s.z0+.06);o<=nn(s.z1-.06);o++)for(let a=nn(s.x0+.06);a<=nn(s.x1-.06);a++)this.nav[o*e.w+a]=0,s.y1>1.6&&s.x1-s.x0+s.z1-s.z0>1&&(this.opaque[o*e.w+a]=1);this.need=e.objs.filter(s=>s.k==="fusible"||s.k==="valvula"||s.k==="palanca"||s.k==="nota").length,this.open=e.def.goal==="correr",t>0&&e.beasts.forEach((s,o)=>this.beasts.push({id:o,k:s.k,x:s.x,y:0,z:s.z,yaw:this.rnd()*6,st:"quieto",tx:s.x,tz:s.z,path:[],repath:0,mem:0,target:"",cd:0,wait:2+o,pose:o%4,lit:0,lunge:0,seen:!1}))}progress(){let e=this.m.def.goal;return e==="fusibles"?[Math.min(this.fuses,this.need),this.need]:e==="codigo"?[this.m.objs.filter(t=>t.k==="nota"&&this.taken.has(t.id)).length,4]:e==="llave"?[this.key?1:0,1]:e==="puertas"||e==="correr"?[0,0]:[this.done.size,this.need]}los(e,t,n,i){let s=Math.hypot(n-e,i-t),o=Math.ceil(s/.22);for(let a=1;a<o;a++){let l=a/o;if(this.opaque[nn(t+(i-t)*l)*this.m.w+nn(e+(n-e)*l)])return!1}return!0}dim(e,t){let n=1;for(let i of this.beasts)if(i.k==="farolero"){let s=Math.hypot(i.x-e,i.z-t);n=Math.min(n,Math.max(.04,Math.min(1,(s-2.5)/5)))}return n}light(e,t){let n=this.m.def.amb[1];return lp(this.lm,e,t,this.flick)*this.dim(e,t)+n*.35}use(e,t){let n=this.m.objs.find(s=>s.id===t),i=this.players.get(e);if(!(!n||!i||this.taken.has(t)||i.down)&&!(Math.hypot(n.x-i.x,n.z-i.z)>3.2))switch(n.k){case"fusible":this.fuses++,this.taken.add(t),this.ev.push({t:"take",obj:n,id:e});break;case"llave":this.key=!0,this.taken.add(t),this.ev.push({t:"take",obj:n,id:e});break;case"nota":case"pila":case"termo":this.taken.add(t),this.ev.push({t:"take",obj:n,id:e});break;case"valvula":case"palanca":if(this.done.has(t))return;this.done.add(t),this.ev.push({t:"done",obj:n,id:e}),this.noise(n.x,n.z,n.k==="valvula"?22:12),this.done.size>=this.need&&this.unlock();break;case"cuadro":if(this.open)return;this.fuses>=this.need?(this.done.add(t),this.ev.push({t:"done",obj:n,id:e}),this.unlock()):this.ev.push({t:"need",id:e,what:"fuses"});break;case"puerta":if(this.done.has(t))return;this.done.add(t),n.real?(this.ev.push({t:"done",obj:n,id:e}),this.unlock()):(this.ev.push({t:"wrong",obj:n,id:e}),this.noise(n.x,n.z,16));break}}useExit(e){if(this.open)return;let t=this.m.def.goal;t==="llave"?this.key?this.unlock():this.ev.push({t:"need",id:e,what:"key"}):t==="codigo"?this.ev.push({t:"keypad",id:e}):this.ev.push({t:"need",id:e,what:"goal"})}tryCode(e,t){this.open||(t===this.m.code?this.unlock():(this.ev.push({t:"wrong",obj:null,id:e}),this.noise(this.m.exit.x,this.m.exit.z,18)))}unlock(){this.open||(this.open=!0,this.ev.push({t:"open"}),this.noise(this.m.exit.x,this.m.exit.z,14))}noise(e,t,n){this.ev.push({t:"noise",x:e,z:t,r:n});for(let i of this.beasts)(i.k==="oyente"||i.k==="rondador"&&n>11&&i.st!=="correr")&&Math.hypot(i.x-e,i.z-t)<n&&(i.tx=e,i.tz=t,i.mem=i.k==="oyente"?6:4,i.wait=0,i.repath=0,i.st!=="correr"&&(i.st=i.k==="oyente"?"correr":"andar",i.k==="oyente"&&this.ev.push({t:"alert",b:i})))}dist(e){let t=this.field.get(e);if(t&&this.t-t.t<4)return t.d;this.field.size>14&&this.field.clear();let{w:n,floor:i}=this.m,s=t?.d??new Int32Array(n*this.m.h);s.fill(-1),s[e]=0;let o=[e];for(let a=0;a<o.length;a++){let l=o[a];for(let c of[l+1,l-1,l+n,l-n])s[c]<0&&this.nav[c]&&Math.abs(i[l]-i[c])<.35&&(s[c]=s[l]+1,o.push(c))}return this.field.set(e,{t:this.t,d:s}),s}near(e,t){let{w:n,h:i}=this.m,s=nn(e),o=nn(t);for(let a=0;a<5;a++)for(let l=-a;l<=a;l++)for(let c=-a;c<=a;c++){let u=s+c,h=o+l;if(u>0&&h>0&&u<n&&h<i&&Math.max(Math.abs(c),Math.abs(l))===a&&this.nav[h*n+u])return h*n+u}return o*n+s}clearWalk(e,t,n,i){let s=Math.hypot(n-e,i-t),o=Math.ceil(s/.2),a=this.m.w,l=-(i-t)/(s||1)*.27,c=(n-e)/(s||1)*.27,u=this.m.floor[nn(t)*a+nn(e)];for(let h=0;h<=o;h++){let f=h/o,d=e+(n-e)*f,p=t+(i-t)*f;for(let _ of[-1,0,1]){let m=nn(p+c*_)*a+nn(d+l*_);if(!this.nav[m])return!1;if(!_){if(Math.abs(this.m.floor[m]-u)>.35)return!1;u=this.m.floor[m]}}}return!0}walk(e,t,n,i,s){let o=this.m.w;e.repath-=s;let a=t,l=n;if(!this.clearWalk(e.x,e.z,t,n)){let p=this.dist(this.near(t,n)),_=this.near(e.x,e.z);if(p[_]<0)return!0;a=(_%o+.5)*xe,l=(Math.floor(_/o)+.5)*xe;for(let m=0;m<14&&p[_]>0;m++){let g=_;for(let M of[_+1,_-1,_+o,_-o])p[M]>=0&&p[M]<p[g]&&(g=M);if(g===_)break;_=g;let b=(_%o+.5)*xe,w=(Math.floor(_/o)+.5)*xe;if(m>0&&!this.clearWalk(e.x,e.z,b,w))break;a=b,l=w}}let c=a-e.x,u=l-e.z,h=Math.hypot(c,u),f=Math.min(h,i*s);if(h>1e-4){e.x+=c/h*f,e.z+=u/h*f;let _=Math.atan2(c,u)-e.yaw;for(;_>Math.PI;)_-=2*Math.PI;for(;_<-Math.PI;)_+=2*Math.PI;e.yaw+=_*Math.min(1,s*8)}let d={x:e.x,y:e.y,z:e.z};if(hp(this.m,d,Vv[e.k]*.8,1.2),e.x=d.x,e.z=d.z,e.k!=="polilla"){let p=fp(this.m,e.x,e.z,e.y+.1);e.y+=(p-e.y)*Math.min(1,s*9)}return Math.hypot(t-e.x,n-e.z)<.5}roam(e,t,n){if(e.wait>0){e.wait-=n,e.st="quieto";return}if(e.st="andar",this.walk(e,e.tx,e.tz,t,n)){e.wait=1+this.rnd()*3;let{w:i}=this.m,s=-1,o=-1e9,a=0,l=0,c=0;for(let u of this.players.values())a+=u.x,l+=u.z,c++;a/=c||1,l/=c||1;for(let u=0;u<40;u++){let h=Math.floor(this.rnd()*this.nav.length);if(!this.nav[h]||this.m.reach[h]<0)continue;let f=h%i*xe,d=Math.floor(h/i)*xe,p=Math.hypot(f-e.x,d-e.z);if(p<5||p>24)continue;let _=this.rnd()*14-Math.max(0,Math.hypot(f-a,d-l)-13)*.55;_>o&&(o=_,s=h)}s>=0&&(e.tx=(s%i+.5)*xe,e.tz=(Math.floor(s/i)+.5)*xe)}}hit(e,t,n,i=12,s=0,o=1.7){if(e.cd=o,e.st="atacar",e.yaw=Math.atan2(t.x-e.x,t.z-e.z),this.ev.push({t:"hit",id:t.id,dmg:Math.round(n*(.85+this.peril*.15)),san:i,batt:s,by:e.k,bx:e.x,bz:e.z}),n>=34&&this.m.def.goal!=="correr"){e.rest=9-Math.min(1.5,this.peril)*3,e.mem=0,e.target="",e.lunge=0;let a=this.farFrom(e,t);e.tx=a[0],e.tz=a[1]}}farFrom(e,t){let n=[e.x,e.z],i=-1e9;for(let s=0;s<50;s++){let o=Math.floor(this.rnd()*this.nav.length);if(!this.nav[o]||this.m.reach[o]<0)continue;let a=(o%this.m.w+.5)*xe,l=(Math.floor(o/this.m.w)+.5)*xe,c=Math.min(18,Math.hypot(a-t.x,l-t.z))-Math.hypot(a-e.x,l-e.z)*.4;c>i&&(i=c,n=[a,l])}return n}torchOn(e,t,n){if(!e.torch||e.batt<=0||e.hidden>=0)return!1;let i=t.x-e.x,s=t.z-e.z,o=Math.hypot(i,s);return o<n&&(i*Math.sin(e.yaw)+s*Math.cos(e.yaw))/(o||1)>.9&&this.los(e.x,e.z,t.x,t.z)}update(e){this.t+=e;let t=[...this.players.values()].filter(o=>!o.down&&!o.out&&o.hp>0),n=this.m.def.goal==="correr",i=.8+this.peril*.2,s=.55+this.peril*.45;for(let o of this.beasts){o.cd-=e,o.lit=Math.max(0,o.lit-e*.6);let[a,l]=Gv[o.k],c=l*i;if(o.cd>0&&o.st==="atacar"){o.cd<1&&(o.st="quieto");continue}if(o.rest&&o.rest>0){o.rest-=e,o.st="andar",this.walk(o,o.tx,o.tz,Math.max(a,1.6),e)&&(o.st="quieto"),o.k==="polilla"&&(o.y=1.55);continue}let u=null,h=1e9;for(let f of t){let d=Math.hypot(f.x-o.x,f.z-o.z);d<h&&(h=d,u=f)}if(n){if(this.t<4.5+o.id*.35||!u){o.st="quieto";continue}o.st="correr";let f=h>15?6:h>8?4.75:4.05;this.walk(o,u.x+(o.id-1)*.35,u.z,f,e),h<.95&&o.cd<=0&&u.hidden<0&&this.hit(o,u,34,8,0,2.4);continue}switch(o.k){case"rondador":{let f=null,d=1e9;for(let p of t){let _=Math.hypot(p.x-o.x,p.z-o.z),m=this.light(p.x,p.z)>.12,g=15*s;p.crouch&&(g*=.5),p.torch&&p.batt>0?g*=1.35:m||(g*=.55),o.st!=="correr"&&(Math.sin(o.yaw)*(p.x-o.x)+Math.cos(o.yaw)*(p.z-o.z))/(_||1)<.1&&(g*=.35),!(p.hidden>=0&&!(o.target===p.id&&o.mem>4.6&&_<3.5))&&_<g&&_<d&&this.los(o.x,o.z,p.x,p.z)&&(f=p,d=_)}if(f){if(o.st!=="correr"&&(this.ev.push({t:"alert",b:o}),o.st="correr"),o.target=f.id,o.mem=5,o.tx=f.x,o.tz=f.z,d<1.05&&o.cd<=0){f.hidden>=0&&this.ev.push({t:"wrong",obj:null,id:"out:"+f.id}),this.hit(o,f,50);break}this.walk(o,f.x,f.z,c,e)}else o.mem>0&&o.target?(o.mem-=e,o.st="correr",this.walk(o,o.tx,o.tz,c*.85,e)&&(o.st="quieto",o.yaw+=Math.sin(this.t*1.7+o.id)*e*2.4),o.mem<=0&&(o.target="",o.wait=1.5)):this.roam(o,a,e);break}case"maniqui":{let f=!1;for(let m of t){if(m.hidden>=0)continue;let g=o.x-m.x,b=o.z-m.z,w=Math.hypot(g,b);w<26&&(g*Math.sin(m.yaw)+b*Math.cos(m.yaw))/(w||1)>.56&&this.los(m.x,m.z,o.x,o.z)&&(f=!0)}let d=null,p=1e9;for(let m of t)if(m.hidden<0){let g=Math.hypot(m.x-o.x,m.z-o.z);g<p&&(p=g,d=m)}if(o.seen=f,f){o.st==="correr"&&(o.pose=1+Math.floor(this.rnd()*3),p<3&&(o.pose=2+Math.floor(this.rnd()*2)),this.ev.push({t:"alert",b:o})),o.st="quieto",o.mem=.35;break}if(o.mem>0){o.mem-=e;break}if(!d||p>17){o.st="quieto";break}let _=this.dist(this.near(d.x,d.z))[this.near(o.x,o.z)];if(_<0||_>46){o.st="quieto";break}if(p<.95){o.cd<=0&&this.hit(o,d,40,14,0,3.2);break}o.st="correr",this.walk(o,d.x,d.z,c*(p<5?.62:1),e);break}case"oyente":{let f=null,d=0;for(let p of t){let _=Math.hypot(p.x-o.x,p.z-o.z),m=p.hidden>=0?0:p.speed<.4?.9:p.crouch?1.5:p.run?14*s:5.2*s,g=p.y<(this.m.def.water??-9)?1.35:1,b=m*g-_;b>0&&b+1>d&&(d=b+1,f=p)}if(f&&(o.st!=="correr"&&this.ev.push({t:"alert",b:o}),o.st="correr",o.mem=3.2,o.tx=f.x,o.tz=f.z,Math.hypot(f.x-o.x,f.z-o.z)<1.05&&o.cd<=0)){this.hit(o,f,55,12,0,2.6);break}o.mem>0?(o.mem-=e,o.st="correr",this.walk(o,o.tx,o.tz,c,e)&&(o.st="quieto",o.wait=2.2)):this.roam(o,a,e);break}case"reptador":{for(let f of t)this.torchOn(f,o,9)&&(o.lit+=e*2.2);if(o.lit>.75&&o.st!=="huir"){o.st="huir",o.mem=4,this.ev.push({t:"alert",b:o});let f=o.tx,d=o.tz,p=-1;for(let _=0;_<40;_++){let m=Math.floor(this.rnd()*this.nav.length);if(!this.nav[m]||this.m.reach[m]<0||!u)continue;let g=m%this.m.w*xe,b=Math.floor(m/this.m.w)*xe,w=Math.hypot(g-u.x,b-u.z)-Math.hypot(g-o.x,b-o.z)*.7;w>p&&(p=w,f=g,d=b)}o.tx=f,o.tz=d}if(o.st==="huir"){o.mem-=e,(this.walk(o,o.tx,o.tz,c*.95,e)||o.mem<=0)&&(o.st="quieto",o.wait=5,o.lunge=0);break}if(o.lunge>0){if(o.lunge-=e,o.st="correr",!u||u.hidden>=0){o.lunge=0;break}this.walk(o,u.x,u.z,c,e),h<1&&o.cd<=0?(this.hit(o,u,34,10,0,1.2),o.lunge=0,o.wait=3,o.lit=1):o.lunge<=0&&(o.wait=2.5);break}if(u&&o.wait<=0&&u.hidden<0&&h<(this.light(u.x,u.z)<.14?10:5.5)&&this.los(o.x,o.z,u.x,u.z)){o.lunge=2.6,this.ev.push({t:"alert",b:o});break}u&&o.wait<=0&&h<22&&this.light(u.x,u.z)<.16?(o.st="andar",this.walk(o,u.x,u.z,a*1.25,e)):this.roam(o,a,e);break}case"polilla":{let f=null,d=19;for(let p of t)if(p.torch&&p.batt>0&&p.hidden<0){let _=Math.hypot(p.x-o.x,p.z-o.z);_<d&&this.los(o.x,o.z,p.x,p.z)&&(d=_,f=p)}f?(o.st!=="correr"&&this.ev.push({t:"alert",b:o}),o.st="correr",o.mem=2,o.tx=f.x,o.tz=f.z,this.walk(o,f.x+Math.sin(this.t*2.3+o.id)*.7,f.z+Math.cos(this.t*1.9+o.id)*.7,c,e),d<1.3&&o.cd<=0&&(this.hit(o,f,9,5,9,.9),o.st="correr")):o.mem>0?(o.mem-=e,this.walk(o,o.tx,o.tz,c*.7,e)):this.roam(o,a,e),o.y=(this.m.floor[nn(o.z)*this.m.w+nn(o.x)]<0,0+1.55+Math.sin(this.t*1.7+o.id*2)*.22);break}case"farolero":{let f=null,d=1e9;for(let _ of t){let m=Math.hypot(_.x-o.x,_.z-o.z);m<d&&!(_.hidden>=0&&m<7)&&(d=m,f=_)}if(!f){this.roam(o,a,e);break}let p=d<6&&this.los(o.x,o.z,f.x,f.z);if(p&&o.st!=="correr"&&this.ev.push({t:"alert",b:o}),o.st=p?"correr":"andar",d<1.1){o.cd<=0&&this.hit(o,f,45,25,20,3);break}this.walk(o,f.x,f.z,p?c:a,e);break}}}if(this.open&&!this.finished&&t.length){let o=this.m.exit,a=t.filter(c=>Math.hypot(c.x-o.x-Math.sin(o.ry)*.4,c.z-o.z-Math.cos(o.ry)*.4)<(t.length>1?2.6:1.15));this.gather=a.length;let l=[...this.players.values()].filter(c=>!c.out);a.length===l.length&&(this.finished=!0,this.ev.push({t:"complete"}))}}};function ah(r,e){if(e===Lu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Fr||e===Yo){let t=r.getIndex();if(t===null){let s=[],o=r.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)s.push(a);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Fr)for(let s=1;s<=n;s++)i.push(t.getX(0)),i.push(t.getX(s)),i.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(t.getX(s)),i.push(t.getX(s+1)),i.push(t.getX(s+2))):(i.push(t.getX(s+2)),i.push(t.getX(s+1)),i.push(t.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function pc(r){let e=new Map,t=new Map,n=r.clone();return pp(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,o=e.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function pp(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)pp(r.children[n],e.children[n],t)}var mc=class extends gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ph(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new gc(t,at.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new gc(t,at.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Rh(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Yi.extractUrlBase(e);o=Yi.resolveURL(c,this.path)}else o=Yi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Tr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===yp){try{o[at.KHR_BINARY_GLTF]=new Ch(e)}catch(h){i&&i(h);return}s=JSON.parse(o[at.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Uh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case at.KHR_MATERIALS_UNLIT:o[h]=new fh;break;case at.KHR_DRACO_MESH_COMPRESSION:o[h]=new Ph(s,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:o[h]=new Ih;break;case at.KHR_MESH_QUANTIZATION:o[h]=new Lh;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function Wv(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function Yt(r,e,t){let n=r.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},hh=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new Ee(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Tn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Do(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Fo(u),c.distance=h;break;case"spot":c=new xi(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),wi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},fh=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return mn}extendParams(e,t,n){let i=[];e.color=new Ee(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Tn),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Bt))}return Promise.all(i)}},dh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ph=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ue(s,s)}return Promise.all(i)}},mh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},gh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},xh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},vh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Tn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Bt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},yh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},_h=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(s[0],s[1],s[2],Tn),Promise.all(i)}},bh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Mh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(s[0],s[1],s[2],Tn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Bt)),Promise.all(i)}},Sh=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},wh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Th=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Eh=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Ah=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},gc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},Rh=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==jn.TRIANGLES&&c.mode!==jn.TRIANGLE_STRIP&&c.mode!==jn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let p of h){let _=new $e,m=new W,g=new zt,b=new W(1,1,1),w=new Hi(p.geometry,p.material,f);for(let E=0;E<f;E++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,E),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,E),l.SCALE&&b.fromBufferAttribute(l.SCALE,E),w.setMatrixAt(E,_.compose(m,g,b));let M=null;for(let E in l)if(E==="_COLOR_0"){let C=l[E];w.instanceColor=new kn(C.array,C.itemSize,C.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(M===null){let v=w.geometry;M=new Gt,M.name=v.name;for(let S in v.attributes)M.setAttribute(S,v.attributes[S]);for(let S in v.morphAttributes)M.morphAttributes[S]=v.morphAttributes[S];v.index!==null&&M.setIndex(v.index),M.morphTargetsRelative=v.morphTargetsRelative;for(let S of v.groups)M.addGroup(S.start,S.count,S.materialIndex);v.boundingBox!==null&&(M.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(M.boundingSphere=v.boundingSphere.clone()),M.drawRange.start=v.drawRange.start,M.drawRange.count=v.drawRange.count,M.userData=Object.assign({},v.userData),w.geometry=M}let C=l[E];M.setAttribute(E,new kn(C.array,C.itemSize,C.normalized))}Wt.prototype.copy.call(w,p),this.parser.assignFinalMaterial(w),d.push(w)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},yp="glTF",ta=12,mp={JSON:1313821514,BIN:5130562},Ch=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ta),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==yp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ta,s=new DataView(e,ta),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===mp.JSON){let c=new Uint8Array(e,ta+o,a);this.content=n.decode(c)}else if(l===mp.BIN){let c=ta+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ph=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Fh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Fh[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Br[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let p in d.attributes){let _=d.attributes[p],m=l[p];m!==void 0&&(_.normalized=m)}h(d)},a,c,Tn,f)})})}},Ih=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Lh=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},xc=class extends mi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,p=e*c,_=p-c,m=-2*d+3*f,g=d-f,b=1-m,w=g-f+h;for(let M=0;M!==a;M++){let E=o[_+M+a],C=o[_+M+l]*u,v=o[p+M+a],S=o[p+M]*u;s[M]=b*E+w*C+m*v+g*S}return s}},qv=new zt,Nh=class extends xc{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return qv.fromArray(s).normalize().toArray(s),s}},jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Br={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gp={9728:$t,9729:Vt,9984:yl,9985:Lr,9986:Os,9987:yn},xp={33071:Wn,33648:mr,10497:ii},lh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Fh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Xv={CUBICSPLINE:void 0,LINEAR:Es,STEP:Ts},ch={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Yv(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ai({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yn})),r.DefaultMaterial}function Gs(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function wi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Kv(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):r.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):r.attributes.normal;a.push(f)}if(s){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(r.morphAttributes.position=u),i&&(r.morphAttributes.normal=h),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function $v(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jv(r){let e,t=r.extensions&&r.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+uh(t.attributes):e=r.indices+":"+uh(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+uh(r.targets[n]);return e}function uh(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Dh(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Zv(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Jv=new $e,Uh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Wv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?(this.textureLoader=new Lo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Oo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Tr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Gs(s,a,i),wi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())s(u,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Yi.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=lh[i.type],a=Br[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new on(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=lh[i.type],c=Br[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,_,m;if(d&&d!==h){let g=Math.floor(f/d),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,w=t.cache.get(b);w||(_=new c(a,g*d,i.count*d/u),w=new Rs(_,d/u),t.cache.add(b,w)),m=new os(w,l,f%d/u,p)}else a===null?_=new c(i.count*l):_=new c(a,f,i.count*l),m=new on(_,l,p);if(i.sparse!==void 0){let g=lh.SCALAR,b=Br[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,E=new b(o[1],w,i.sparse.count*g),C=new c(o[2],M,i.sparse.count*l);a!==null&&(m=new on(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,S=E.length;v<S;v++){let B=E[v];if(m.setX(B,C[v*l]),l>=2&&m.setY(B,C[v*l+1]),l>=3&&m.setZ(B,C[v*l+2]),l>=4&&m.setW(B,C[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return u.magFilter=gp[f.magFilter]||Vt,u.minFilter=gp[f.minFilter]||yn,u.wrapS=xp[f.wrapS]||ii,u.wrapT=xp[f.wrapT]||ii,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==$t&&u.minFilter!==Vt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let _=d;t.isImageBitmapLoader===!0&&(_=function(m){let g=new Xt(m);g.needsUpdate=!0,d(g)}),t.load(Yi.resolveURL(f,s.path),_,void 0,p)})})}let h=u.then(function(f){return c===!0&&a.revokeObjectURL(l),wi(f,o),f.userData.mimeType=o.mimeType||Zv(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[at.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ls,En.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Sr,En.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ai}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[at.KHR_MATERIALS_UNLIT]){let h=i[at.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new Ee(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Tn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Bt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=an);let u=s.alphaMode||ch.OPAQUE;if(u===ch.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===ch.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==mn&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Ue(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==mn&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==mn){let h=s.emissiveFactor;a.emissive=new Ee().setRGB(h[0],h[1],h[2],Tn)}return s.emissiveTexture!==void 0&&o!==mn&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Bt)),Promise.all(c).then(function(){let h=new o(a);return s.name&&(h.name=s.name),wi(h,s),t.associations.set(h,{materials:e}),s.extensions&&Gs(i,h,s),h})}createUniqueName(e){let t=Lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return vp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=jv(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[at.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=vp(new Gt,c,t),c.mode===jn.TRIANGLE_STRIP?f=f.then(d=>ah(d,Yo)):c.mode===jn.TRIANGLE_FAN&&(f=f.then(d=>ah(d,Fr))),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?Yv(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let _=u[d],m=o[d],g,b=c[d];if(m.mode===jn.TRIANGLES||m.mode===jn.TRIANGLE_STRIP||m.mode===jn.TRIANGLE_FAN||m.mode===void 0){let w=s.isSkinnedMesh===!0,M=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");w&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=w&&M?new Mo(_,b):new _t(_,b),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===jn.LINES)g=new wo(_,b);else if(m.mode===jn.LINE_STRIP)g=new Is(_,b);else if(m.mode===jn.LINE_LOOP)g=new To(_,b);else if(m.mode===jn.POINTS)g=new Ls(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&$v(g,s),g.name=t.createUniqueName(s.name||"mesh_"+e),wi(g,s),m.extensions&&Gs(i,g,m),t.assignFinalMaterial(g),h.push(g)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&Gs(i,h[0],s),h[0];let f=new Ht;s.extensions&&Gs(i,f,s),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new rn(ac.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Xi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),wi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new $e;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new So(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],p=i.samplers[d.sampler],_=d.target,m=_.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,b=i.parameters!==void 0?i.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",b)),c.push(p),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],_=h[3],m=h[4],g=[];for(let w=0,M=f.length;w<M;w++){let E=f[w],C=d[w],v=p[w],S=_[w],B=m[w];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let O=n._createAnimationTracks(E,C,v,S,B);if(O)for(let z=0;z<O.length;z++)g.push(O[z])}let b=new Ns(s,void 0,g);return wi(b,i),b})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Jv)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new W().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new Mr:c.length>1?u=new Ht:c.length===1?u=c[0]:u=new Wt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=o),wi(u,s),s.extensions&&Gs(n,u,s),s.matrix!==void 0){let h=new $e;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Ht;n.name&&(s.name=i.createUniqueName(n.name)),wi(s,n),n.extensions&&Gs(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?s.add(pc(f)):s.add(f)}let c=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof En||f instanceof Xt)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}fs[s.path]===fs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(fs[s.path]){case fs.weights:u=Vi;break;case fs.rotation:u=Wi;break;case fs.translation:case fs.scale:u=us;break;default:n.itemSize===1?u=Vi:u=us;break}let h=i.interpolation!==void 0?Xv[i.interpolation]:Es,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let _=new u(l[d]+"."+fs[s.path],t.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Dh(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Wi?Nh:xc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Qv(r,e,t){let n=e.attributes,i=new On;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new W(l[0],l[1],l[2]),new W(c[0],c[1],c[2])),a.normalized){let u=Dh(Br[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new W,l=new W;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let _=Dh(Br[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new vn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function vp(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=Fh[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return ot.workingColorSpace!==Tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),wi(r,e),Qv(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Kv(r,e.targets,t):r})}var ey=()=>(window.__ZUPI_PLAY_PAGE?"":"/")+"games/trasfondo/";async function sa(r){let e=window.__ZUPI_TRASFONDO?.[r];if(e){let n=atob(e),i=new Uint8Array(n.length);for(let s=0;s<n.length;s++)i[s]=n.charCodeAt(s);return i.buffer}let t=await fetch(ey()+r);if(!t.ok)throw new Error(`No se pudo cargar ${r} (${t.status})`);return t.arrayBuffer()}function ty(){let r=new mc;return r.register(e=>({name:"EXT_texture_webp",async loadTexture(t){let n=e.json,i=n.textures[t],s=n.images[i.extensions?.EXT_texture_webp?.source??i.source??0];if(s.bufferView===void 0)return null;let o=await createImageBitmap(new Blob([await e.getDependency("bufferView",s.bufferView)],{type:s.mimeType??"image/webp"}),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),a=new Xt(o);return a.flipY=!1,a.wrapS=a.wrapT=ii,a.minFilter=yn,a.anisotropy=4,a.needsUpdate=!0,a}})),r}async function _p(r){if(r.cine)return;let e=await Oh("cine.glb");for(let[t,n]of e.parts)r.parts.set(t,n);for(let[t,n]of e.rigs)r.rigs.set(t,n);r.clips.push(...e.clips),r.cine=!0}var na=new Map;function bp(r,e){let t=r+e,n=na.get(t);return n||(n=ny(r,e),n.catch(()=>na.delete(t)),na.set(t,n)),n}async function ny(r,e){let t=await createImageBitmap(new Blob([await sa(r+".webp")],{type:"image/webp"}),{colorSpaceConversion:"none",premultiplyAlpha:"none",...e<2048?{resizeWidth:e,resizeHeight:e,resizeQuality:"high"}:{}}),n=new Xt(t);return n.flipY=!1,n.premultiplyAlpha=!1,n.generateMipmaps=!1,n.minFilter=n.magFilter=Vt,n.colorSpace=$n,n.needsUpdate=!0,n}async function Oh(r="modelos.glb"){let e=await ty().parseAsync(await sa(r),""),t=new Map,n=new Map;e.scene.updateMatrixWorld(!0);for(let i of[...e.scene.children]){if(i.name.startsWith("rig_")){n.set(i.name.slice(4),i);continue}let s=[];i.traverse(o=>{let a=o;a.isMesh&&s.push({geo:a.geometry,mat:a.material,mx:a.matrixWorld.clone()})}),t.set(i.name,s)}return{parts:t,rigs:n,clips:e.animations}}var ia=new Map;function kh(r,e,t,n){let i=`${r}_${e}_${t}`,s=ia.get(i);return s||(s=(async()=>{let o=await createImageBitmap(new Blob([await sa(`t/${r}_${e}.webp`)],{type:"image/webp"}),{colorSpaceConversion:"none",...t<1024?{resizeWidth:t,resizeHeight:t,resizeQuality:"high"}:{}}),a=new Xt(o);return a.flipY=!1,a.wrapS=a.wrapT=ii,a.colorSpace=e==="c"?Bt:$n,a.anisotropy=n,a.needsUpdate=!0,a})(),s.catch(()=>ia.delete(i)),ia.set(i,s)),s}function Mp(){for(let r of[...ia.values(),...na.values()])r.then(e=>{e.dispose(),e.image.close?.()}).catch(()=>{});ia.clear(),na.clear()}var Hr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Gn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},iy=new Xi(-1,1,1,-1,0,1),zh=class extends Gt{constructor(){super(),this.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new wt([0,2,0,0,2,0],2))}},sy=new zh,ds=class{constructor(e){this._mesh=new _t(sy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Gr=class extends Gn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=yi.clone(e.uniforms),this.material=new Dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ds(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ra=class extends Gn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},vc=class extends Gn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var yc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ue);this._width=n.width,this._height=n.height,t=new jt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:tn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gr(Hr),this.copyPass.material.blending=Ki,this.timer=new ko}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ra!==void 0&&(o instanceof ra?n=!0:o instanceof vc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var _c=class extends Gn{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ee}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}};var Sp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ee(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Vr=class r extends Gn{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Ue(e.x,e.y):new Ue(256,256),this.clearColor=new Ee(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new jt(s,o,{type:tn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new jt(s,o,{type:tn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new jt(s,o,{type:tn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}let a=Sp;this.highPassUniforms=yi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Dt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ue(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=yi.clone(Hr.uniforms),this.blendMaterial=new Dt({uniforms:this.copyUniforms,vertexShader:Hr.vertexShader,fragmentShader:Hr.fragmentShader,premultipliedAlpha:!0,blending:zn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ee,this._oldClearAlpha=1,this._basic=new mn,this._fsQuad=new ds(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new Ue(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let i=[],s=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;i.push((o*a+(o+1)*l)/c),s.push(c)}return new Dt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ue(.5,.5)},direction:{value:new Ue(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Dt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Vr.BlurDirectionX=new Ue(1,0);Vr.BlurDirectionY=new Ue(0,1);var Vs=8,gt={uLA:{value:null},uLB:{value:null},uEM:{value:null},uLS:{value:new Ue(1,1)},uFl:{value:1},uPow:{value:1},uTime:{value:0},uCeil:{value:3},uAmb:{value:new Ee},uLC:{value:new Ee},uWat:{value:-99},uPool:{value:0},uHi:{value:1},uCut:{value:1e4},uDk:{value:[new vt,new vt]},uGp:{value:Array.from({length:Vs},()=>new vt)},uGc:{value:Array.from({length:Vs},()=>new Ee)}},ry=`
uniform sampler2D uLA,uLB,uEM; uniform vec2 uLS; uniform float uFl,uPow,uTime,uCeil,uWat,uPool,uHi; uniform float uCut; uniform vec3 uAmb,uLC; uniform vec4 uDk[2]; uniform vec4 uGp[${Vs}]; uniform vec3 uGc[${Vs}];
varying vec3 vWP; varying vec3 vWN;
float tfCut(float z){ return smoothstep(uCut+1.2,uCut-1.2,z); }
float tfDk(vec3 p){ float k=tfCut(p.z); for(int i=0;i<2;i++) if(uDk[i].w>0.5) k=min(k,clamp((distance(uDk[i].xz,p.xz)-2.5)/5.,.04,1.)); return k; }
float tfH(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float tfN(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(tfH(i),tfH(i+vec3(1,0,0)),f.x),mix(tfH(i+vec3(0,1,0)),tfH(i+vec3(1,1,0)),f.x),f.y),mix(mix(tfH(i+vec3(0,0,1)),tfH(i+vec3(1,0,1)),f.x),mix(tfH(i+vec3(0,1,1)),tfH(i+vec3(1,1,1)),f.x),f.y),f.z); }
vec3 tfL(vec2 p){ return texture2D(uLA,p*uLS).rgb+texture2D(uLB,p*uLS).rgb*uFl; }
float tfCau(vec2 p){ float t=uTime*.7; vec2 q=p*2.1; for(int i=0;i<3;i++){ q+=vec2(sin(q.y*1.3+t+float(i)*1.7),cos(q.x*1.2-t*.9+float(i)))*.55; } return pow(.5+.5*sin(q.x+q.y),5.)*1.6; }
`,oy=`
{
  vec3 gN=normalize(vWN); vec3 wN=normalize(inverseTransformDirection(normal,viewMatrix)); vec3 V=normalize(cameraPosition-vWP);
  #ifdef TF_WATER
  gN=vec3(0.,1.,0.);
  #endif
  vec2 sp=vWP.xz+gN.xz*.24; vec3 L0=tfL(sp); float dk=tfDk(vWP)*uPow;
  vec3 Ld=vec3(0.,1.,0.);
  if(uHi>.5){ float e=.42; vec3 w3=vec3(.34); vec2 g=vec2(dot(tfL(sp+vec2(e,0.))-tfL(sp-vec2(e,0.)),w3),dot(tfL(sp+vec2(0.,e))-tfL(sp-vec2(0.,e)),w3)); float s=dot(L0,w3)+.04; Ld=normalize(vec3(g.x/s*1.6,gN.y<-.5?0.:.62,g.y/s*1.6)+gN*.42); } else Ld=normalize(vec3(0.,gN.y<-.5?0.:.7,0.)+gN*.6);
  float hy=clamp(vWP.y/uCeil,0.,1.); float a=max(dot(wN,Ld)*.62+.38,0.); a*=a; a=a*1.12+.06;
  #ifdef TF_SKIN
  a=mix(a,.5,.22);
  #endif
  float up=gN.y<-.5?.62:mix(1.,.86,hy*step(abs(gN.y),.5));
  vec3 irr=L0*dk*a*up; vec3 amb=uAmb*(.72+.28*wN.y)*(.55+.45*uPow);
  float ao=1.;
  #ifdef TF_WORLD
  ao=mix(1.,smoothstep(.12,1.,texture2D(uLA,vWP.xz*uLS).a)*.8+.2,step(.5,abs(gN.y))); ao*=.5+.5*smoothstep(0.,.38,vAO.x); ao*=.62+.38*smoothstep(0.,.3,vAO.y);
  #endif
  for(int i=0;i<${Vs};i++){ if(uGp[i].w<=0.) continue; vec3 d=uGp[i].xyz-vWP; float l=length(d); float f=max(0.,1.-l/(uGp[i].w*4.)); irr+=uGc[i]*f*f/(1.+l*l/(uGp[i].w*uGp[i].w))*(dot(wN,d/max(l,.01))*.5+.5); }
  if(uPool>0.){ float uw=smoothstep(uWat+.05,uWat-.1,vWP.y); vec2 cp=abs(gN.y)>.5?vWP.xz:vec2(vWP.x+vWP.z,vWP.y*1.4); float c=tfCau(cp); irr*=1.+c*(uw*1.3+(1.-uw)*.16*uPool); irr*=mix(vec3(1.),vec3(.55,.92,1.),uw); }
  irr/=1.+max(irr.r,max(irr.g,irr.b))*.2;
  #ifdef TF_SKIN
  irr*=mix(vec3(1.22,.86,.78),vec3(1.),smoothstep(.1,.8,a)); { float nvs=1.-max(dot(wN,V),0.); irr+=irr*vec3(1.,.5,.38)*pow(nvs,3.)*.5; }
  #endif
  reflectedLight.indirectDiffuse+=(irr+amb)*material.diffuseColor*ao;
  // reflejos: se busca en el techo qu\xE9 l\xE1mpara ve cada punto
  float ndv=max(dot(wN,V),0.); float rg=material.roughness; vec3 F0=material.specularColor; vec3 F=F0+(max(vec3(1.-rg),F0)-F0)*pow(1.-ndv,5.);
  vec3 R=reflect(-V,wN); vec3 env;
  if(R.y>.03){ float t=(uCeil-vWP.y)/R.y; float fa=exp(-max(t-2.,0.)*.16); vec2 Q=vWP.xz+R.xz*t; vec2 mid=vWP.xz+R.xz*min(t*.5,2.); float op=texture2D(uLB,mid*uLS).a*texture2D(uLB,Q*uLS).a; vec4 em=textureLod(uEM,Q*uLS,rg*6.+log2(1.+t*.05/R.y)); env=(uLC*(em.r+em.g*uFl)*5.5+tfL(Q)*.32)*fa*op*dk*smoothstep(.03,.22,R.y)+irr*.12; }
  else env=tfL(vWP.xz+R.xz*.9)*.32*dk;
  float gl=1.-rg; reflectedLight.indirectSpecular+=(env*(gl*gl*1.25+.05)+amb*.3)*F*ao;
}
`;function oa(r,e,t,n){return r.defines={...r.defines??{},...e==="world"?{TF_WORLD:1}:e==="water"?{TF_WATER:1}:e==="skin"?{TF_SKIN:1}:{}},r.onBeforeCompile=i=>{Object.assign(i.uniforms,gt,n??{}),t&&(i.uniforms.uNR={value:t}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN; varying vec3 vOP;
${e==="world"?"attribute vec2 aH; varying vec2 vAO;":""}`).replace("#include <project_vertex>",`#include <project_vertex>
      { vec4 wp=vec4(transformed,1.); vec3 wn=objectNormal;
      #ifdef USE_INSTANCING
      wp=instanceMatrix*wp; mat3 im=mat3(instanceMatrix); wn/=vec3(dot(im[0],im[0]),dot(im[1],im[1]),dot(im[2],im[2])); wn=im*wn;
      #endif
      vOP=position; vWP=(modelMatrix*wp).xyz; vWN=normalize(mat3(modelMatrix)*wn); ${e==="world"?"vAO=aH;":""} }`);let s=i.fragmentShader.replace("#include <common>",`#include <common>
${ry}${e==="world"?"varying vec2 vAO;":""}${t?"uniform sampler2D uNR;":""}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${e==="hand"?"reflectedLight.directDiffuse*=.012; reflectedLight.directSpecular*=.004;":""}${oy}`);t&&(s=s.replace("#include <roughnessmap_fragment>","vec3 tfNR=texture2D(uNR,vMapUv).xyz; float roughnessFactor=clamp(tfNR.z,.05,1.);").replace("#include <normal_fragment_maps>","{ vec2 q=tfNR.xy*2.-1.; vec3 gN=normalize(vWN); vec3 T=abs(gN.y)>.5?vec3(1.,0.,0.):cross(vec3(0.,1.,0.),gN); vec3 B=abs(gN.y)>.5?vec3(0.,0.,-1.):vec3(0.,1.,0.); vec3 w=normalize(T*q.x+B*q.y+gN*sqrt(max(0.,1.-dot(q,q)))); normal=normalize((viewMatrix*vec4(w,0.)).xyz); }")),e==="prop"&&(s=s.replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness; if(uHi>.5){ float g=tfN(vWP*3.1)*.6+tfN(vWP*11.)*.4, fi=tfN(vWP*vec3(70.,9.,70.)); diffuseColor.rgb*=.84+.24*g+.05*fi; roughnessFactor=clamp(roughness*(.72+.62*g),.04,1.); }")),e==="cloth"&&(s=s.replace("varying vec3 vWN;","varying vec3 vWN; varying vec3 vOP;").replace("#include <normal_fragment_maps>","if(uHi>.5){ vec3 q=vOP*.9; float dv=length(vViewPosition); float k=smoothstep(7.,1.2,dv); vec3 e=vec3(.004,0.,0.); vec3 w1=q*vec3(9.,17.,9.); float h0=tfN(w1)+.5*tfN(w1*2.3); vec3 g=vec3(tfN(w1+e.xyy*9.)+.5*tfN((w1+e.xyy*9.)*2.3)-h0,tfN(w1+e.yxy*17.)+.5*tfN((w1+e.yxy*17.)*2.3)-h0,tfN(w1+e.yyx*9.)+.5*tfN((w1+e.yyx*9.)*2.3)-h0); normal=normalize(normal-mat3(viewMatrix)*g*2.6); vec3 t=sin(q*1500.); k*=1.-smoothstep(.35,1.1,length(fwidth(q*1500.))*.5); normal=normalize(normal+mat3(viewMatrix)*t*.07*k); diffuseColor.rgb*=.86+.2*tfN(q*7.)+.06*t.x*t.y*k; }")),e!=="world"&&e!=="water"&&(s=s.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance*=tfCut(vWP.z);`)),e==="water"&&(s=s.replace("#include <normal_fragment_maps>","{ vec2 p=vWP.xz; float t=uTime; vec2 g=vec2(cos(p.x*3.1+p.y*1.7+t*1.3)*.05+cos(p.x*7.3-p.y*4.1-t*1.9)*.035+cos(p.x*13.+p.y*9.+t*2.6)*.018, cos(p.y*2.7-p.x*2.2+t*1.1)*.05+sin(p.y*6.1+p.x*5.2-t*2.1)*.035+cos(p.y*14.-p.x*8.+t*2.3)*.018); normal=normalize((viewMatrix*vec4(normalize(vec3(-g.x,1.,-g.y)),0.)).xyz); }").replace("#include <opaque_fragment>",`{ float nv=max(dot(normal,normalize(vViewPosition)),0.); diffuseColor.a=mix(.93,diffuseColor.a,pow(nv,.6)); }
#include <opaque_fragment>`)),i.fragmentShader=s},r.customProgramCacheKey=()=>`tf-${e}-${t?1:0}`,r}var bc={uniforms:{tDiffuse:{value:null},uT:{value:0},uGrain:{value:.034},uSan:{value:0},uHurt:{value:0},uFade:{value:1},uExp:{value:1},uVhs:{value:0},uWet:{value:0},uAsp:{value:1.7},uShock:{value:new vt(.5,.5,0,0)},uFlash:{value:new vt(1,1,1,0)},uCine:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
  uniform sampler2D tDiffuse; uniform vec4 uShock,uFlash; uniform float uCine; uniform float uT,uGrain,uSan,uHurt,uFade,uExp,uVhs,uWet,uAsp; varying vec2 vUv;
  float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  vec3 aces(vec3 x){ x*=.62; return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
  void main(){
    vec2 u=vUv, c=u-.5; float r2=dot(c,c);
    u+=c*r2*(uSan*.22+uVhs*.05); u+=vec2(sin(u.y*9.+uT*1.7),cos(u.x*8.+uT*1.3))*(.006*uSan+.003*uWet);
    if(uVhs>.5){ float l=floor(u.y*240.); u.x+=(h(vec2(l,floor(uT*24.)))-.5)*.0016; float band=smoothstep(.02,0.,abs(u.y-fract(uT*.07))); u.x+=band*(h(vec2(l,floor(uT*30.)))-.5)*.03; }
    if(uShock.w>0.){ vec2 d=(vUv-uShock.xy)*vec2(uAsp,1.); float l=length(d), w=.05+uShock.z*.16; float k=(l-uShock.z)/w; float a=exp(-k*k)*uShock.w; u-=normalize(d+1e-5)*vec2(1./uAsp,1.)*a*k*-.085*smoothstep(0.,.05,l); }
    float ca=(.0006+.006*uSan+.004*uHurt+.0022*uVhs+.0012*uCine+.01*uShock.w)*(r2*3.+.15); vec3 col=vec3(texture2D(tDiffuse,u+c*ca*4.).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-c*ca*4.).b);
    col*=uExp; float lum=dot(col,vec3(.3,.59,.11)); col=mix(col,vec3(lum),uSan*.55+uVhs*.12);
    col*=mix(1.,smoothstep(.75,.12,r2*(1.+uSan*1.2)),.72); col=mix(col,vec3(lum*.6+.05,0.,0.),uHurt*smoothstep(.02,.4,r2));
    if(uCine>0.){ float l2=dot(col,vec3(.3,.59,.11)); vec3 sh=vec3(.80,1.02,1.16), hi=vec3(1.10,1.0,.88); col*=mix(vec3(1.),mix(sh,hi,smoothstep(.04,.7,l2)),.55*uCine); col=mix(vec3(l2),col,1.+.12*uCine); }
    col+=uFlash.rgb*uFlash.w*2.2*(.35+.65*smoothstep(.6,.0,r2)); col*=1.+uFlash.w*.8;
    col=aces(col); col=pow(col,vec3(1./2.2)); if(uVhs>.5){ col=mix(col,vec3(.04)+col*.94,1.); col*=.94+.06*sin(vUv.y*720.); }
    col+=(h(vUv*vec2(1920.,1080.)+fract(uT)*97.)-.5)*(uGrain+uVhs*.05+uSan*.07); gl_FragColor=vec4(col*uFade,1.);
  }`},Mc={uniforms:{tDiffuse:{value:null},tDepth:{value:null},uPx:{value:new Ue},uTan:{value:new Ue},uNF:{value:new Ue(.05,160)},uFocus:{value:3},uDof:{value:0},uAo:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`
  uniform sampler2D tDiffuse,tDepth; uniform vec2 uPx,uTan,uNF; uniform float uFocus,uDof,uAo; varying vec2 vUv;
  float lz(vec2 u){ float d=texture2D(tDepth,u).x; return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x)); }
  vec3 vp(vec2 u){ float z=lz(u); return vec3((u*2.-1.)*uTan*z,-z); }
  float coc(float z){ return clamp(abs(z-uFocus)/max(z,.05)*uDof,0.,1.); }
  float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
  void main(){
    vec4 c0=texture2D(tDiffuse,vUv); float z0=lz(vUv); vec3 col=c0.rgb; float n=ign(gl_FragCoord.xy)*6.2832;
    if(uAo>0.&&z0<30.){ vec3 P=vp(vUv); vec2 px=uPx*1.5; vec3 a=vp(vUv+vec2(px.x,0.))-P,b=P-vp(vUv-vec2(px.x,0.)),c=vp(vUv+vec2(0.,px.y))-P,d=P-vp(vUv-vec2(0.,px.y)); vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d)); float R=.42,o=0.; vec2 rs=min(R/(z0*uTan)*.5,vec2(.12)); for(int i=0;i<12;i++){ float f=(float(i)+.5)/12.; float an=n+float(i)*2.39996; vec3 v=vp(vUv+vec2(cos(an),sin(an))*rs*sqrt(f))-P; float l=dot(v,v); o+=max(0.,dot(N,v)/sqrt(l+1e-5)-.12)*max(0.,1.-l/(R*R)); } col*=1.-uAo*min(1.,o/12.*2.6); }
    if(uDof>0.){ float m=17.*uPx.y*max(1.,1./(uPx.y*900.)), cz=coc(z0); vec3 s=col; float w=1.; for(int i=0;i<40;i++){ float f=(float(i)+.5)/40.; float an=n*.15+float(i)*2.39996; float r=sqrt(f); vec2 u=vUv+vec2(cos(an)*uPx.x/uPx.y,sin(an))*r*m; float z=lz(u),k=coc(z); if(z>z0+.05) k=min(k,cz); float q=smoothstep(r-.12,r+.12,k); vec3 e=texture2D(tDiffuse,u).rgb; q*=1.+min(3.,dot(e,vec3(.33)))*.6; s+=e*q; w+=q; } col=s/w; }
    gl_FragColor=vec4(col,c0.a);
  }`};var ay={papel_ambar:1.8,papel_hotel:1.9,papel_fiesta:2.4,colegio:3,techo:1.2,azulejo:1.25,azulejo_verde:1.5,gresite:.85,ladrillo:1.5,libros:1.5,cortina:2.4,moqueta:1.7,moqueta_gris:1.7,hormigon:3,suelo_hormigon:4.5,madera:1.7,seto:1.5,cesped:2,cielo:5,metal:2.4,rejilla:1.2,ventilado:1.2,linoleo:2.4,asfalto:4},Ti=16,Sc=["#D3A63A","#3F8FC4","#C4503F","#5FA35A"],Bh=class extends Gn{constructor(){super(...arguments);ee(this,"mat",new Dt({uniforms:yi.clone(Mc.uniforms),vertexShader:Mc.vertexShader,fragmentShader:Mc.fragmentShader,depthTest:!1,depthWrite:!1}));ee(this,"q",new ds(this.mat))}render(t,n,i){let s=this.mat.uniforms;s.tDiffuse.value=i.texture,s.tDepth.value=i.depthTexture,s.uPx.value.set(1/i.width,1/i.height),t.setRenderTarget(n),this.q.render(t)}dispose(){this.mat.dispose(),this.q.dispose()}},wc=class{constructor(e,t,n,i){ee(this,"models",e);ee(this,"fx",null);ee(this,"lens",null);ee(this,"rim",null);ee(this,"scene",new vo);ee(this,"cam");ee(this,"r");ee(this,"composer",null);ee(this,"final",null);ee(this,"bloom",null);ee(this,"torch",new xi("#FFF1D6",0,24,.52,.75,1.35));ee(this,"hand",new Ht);ee(this,"lm");ee(this,"map");ee(this,"world",new Ht);ee(this,"insts",[]);ee(this,"disp",[]);ee(this,"protoMat",new Map);ee(this,"flickMats",[]);ee(this,"objs",new Map);ee(this,"beasts",new Map);ee(this,"mates",new Map);ee(this,"doors",[]);ee(this,"glows",[]);ee(this,"dust");ee(this,"cullT",0);ee(this,"W",2);ee(this,"H",2);ee(this,"level",2);ee(this,"sway",{x:0,y:0});ee(this,"ax",new W);ee(this,"fade",0);ee(this,"time",0);ee(this,"expo",1);ee(this,"scale",1);ee(this,"halo");ee(this,"blobG",new Xn(1,1));ee(this,"blobM",new mn({color:"#000",transparent:!0,opacity:.62,depthWrite:!1,fog:!1}));ee(this,"beamG",(()=>{let e=new Co(.05,2.1,5.4,28,1,!0);return e.translate(0,-2.7,0),e.rotateX(-Math.PI/2),e})());ee(this,"beamM",new Dt({transparent:!0,depthWrite:!1,side:an,blending:zn,vertexShader:"varying float k; varying vec3 n,v; void main(){ k=position.z/5.4; n=normalize(normalMatrix*normal); vec4 p=modelViewMatrix*vec4(position,1.); v=normalize(-p.xyz); gl_Position=projectionMatrix*p; }",fragmentShader:"varying float k; varying vec3 n,v; void main(){ float e=abs(dot(normalize(n),v)); gl_FragColor=vec4(vec3(1.,.93,.8)*.16*pow(1.-k,1.7)*e*e,1.); }"}));ee(this,"vis",new Uint8Array(0));ee(this,"visCh",new Set);this.r=new hc({canvas:t,antialias:n===0,powerPreference:"high-performance"}),this.cam=new rn(i,16/9,.05,160),this.cam.rotation.order="YXZ",this.scene.add(this.cam,this.world),this.r.outputColorSpace=Bt,this.r.toneMapping=Kn,this.level=n;let s=document.createElement("canvas");s.width=s.height=256;let o=s.getContext("2d"),a=o.createRadialGradient(128,128,4,128,128,126);for(let[f,d]of[[0,255],[.18,235],[.3,170],[.42,200],[.5,120],[.8,62],[.95,20],[1,0]])a.addColorStop(f,`rgb(${d},${d},${Math.round(d*.96)})`);o.fillStyle="#000",o.fillRect(0,0,256,256),o.fillStyle=a,o.fillRect(0,0,256,256),o.globalAlpha=.09;for(let f=0;f<14;f++)o.strokeStyle=f%2?"#000":"#fff",o.lineWidth=2+f%4,o.beginPath(),o.arc(128+f%3*2,128-f%2*3,12+f*8,f,f+4.4),o.stroke();let l=new cs(s);l.colorSpace=Bt,this.torch.map=l,this.torch.castShadow=n>0,this.torch.shadow.mapSize.setScalar(n>1?1024:512),this.torch.shadow.camera.near=.12,this.torch.shadow.bias=-.0012,this.torch.shadow.normalBias=.02,this.torch.shadow.radius=3,this.scene.add(this.torch,this.torch.target);let c=document.createElement("canvas");c.width=c.height=64;let u=c.getContext("2d"),h=u.createRadialGradient(32,32,0,32,32,32);h.addColorStop(0,"rgba(255,255,255,.9)"),h.addColorStop(.3,"rgba(255,255,255,.28)"),h.addColorStop(1,"rgba(255,255,255,0)"),u.fillStyle=h,u.fillRect(0,0,64,64),this.halo=new cs(c),this.blobM.map=(()=>{let f=document.createElement("canvas");f.width=f.height=64;let d=f.getContext("2d"),p=d.createRadialGradient(32,32,2,32,32,31);return p.addColorStop(0,"rgba(0,0,0,1)"),p.addColorStop(.45,"rgba(0,0,0,.55)"),p.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=p,d.fillRect(0,0,64,64),new cs(f)})();for(let f of[...e.parts.get("linterna")??[],...e.parts.get("mano")??[]]){let d=new _t(f.geo,this.mat(f.mat,"#hand"));d.applyMatrix4(f.mx),d.frustumCulled=!1,this.hand.add(d)}this.hand.position.set(.21,-.2,-.38),this.hand.rotation.set(.05,Math.PI+.08,0),this.cam.add(this.hand),this.applyLevel()}applyLevel(){let e=this.level;this.r.shadowMap.enabled=e>0,this.r.shadowMap.type=Fs,gt.uHi.value=e>0?1:0,this.composer?.dispose(),this.composer=null,this.bloom=null;let t=new jt(4,4,{type:tn,samples:e>=2?4:e?2:0});e>0&&(t.depthTexture=new oi(4,4),t.depthTexture.type=Bn),this.lens?.dispose(),this.lens=null,this.composer=new yc(this.r,t),this.composer.addPass(new _c(this.scene,this.cam)),e>0&&(this.lens=new Bh,this.lens.enabled=e>=2,this.lens.mat.uniforms.uAo.value=.75,this.composer.addPass(this.lens)),e>0&&(this.bloom=new Vr(new Ue(256,256),.32,.6,1.15),this.composer.addPass(this.bloom)),this.final=new Gr({uniforms:yi.clone(bc.uniforms),vertexShader:bc.vertexShader,fragmentShader:bc.fragmentShader}),this.final.material.toneMapped=!1,this.composer.addPass(this.final),this.W>2&&this.resize(this.W,this.H)}resize(e,t){this.W=e,this.H=t;let n=Math.min(window.devicePixelRatio||1,[.8,1,1.5,2][this.level])*(this.level===0?.85:1)*this.scale;this.r.setPixelRatio(n),this.r.setSize(e,t,!1),this.composer?.setPixelRatio(n),this.composer?.setSize(e,t),this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.final&&(this.final.uniforms.uAsp.value=e/t)}mat(e,t=""){let n=e.name+t,i=this.protoMat.get(n);if(i)return i;i=e.clone(),i.vertexColors=!0;let s=/^(pelo|ceja)_/.test(e.name);i.side=s||["hoja","hoja2","ala"].includes(e.name)?an:Yn,s&&(i.transparent=!1,i.alphaTest=.4,i.alphaToCoverage=this.level>0);let o=t.startsWith("#act"),a=t==="#hand"?"hand":o?e.name.startsWith("piel_")?"skin":/^(t_|traje|mochila|tela|bota|guante|cuello)/.test(e.name)?"cloth":"actor":"prop";return o&&e.name.startsWith("luz")&&(i.emissiveIntensity*=.35),oa(i,a),this.protoMat.set(n,i),i}put(e,t,n=""){let i=new Ht;for(let s of this.models.parts.get(e)??[]){let o=new _t(s.geo,this.mat(s.mat,n));o.applyMatrix4(s.mx),o.castShadow=!0,o.receiveShadow=!0,i.add(o)}return t.add(i),i}clear(){for(let e of[...this.beasts.values(),...this.mates.values()])this.scene.remove(e.root),e.lamp&&this.scene.remove(e.lamp,e.lamp.target),e.tag?.material.map?.dispose(),e.tag?.material.dispose();this.beasts.clear(),this.mates.clear(),this.objs.clear(),this.doors=[],this.glows=[];for(let e of this.insts)e.mesh.dispose();this.insts=[],this.world.clear();for(let e of this.disp)e.dispose();this.disp=[],this.flickMats=[],this.dust&&this.scene.remove(this.dust)}warm(){if(this.level>0||!this.composer)return;let e=this.torch.visible,t=this.r.getRenderTarget();this.r.setRenderTarget(this.composer.renderTarget1);for(let n of[!0,!1])this.torch.visible=n,this.r.compile(this.scene,this.cam),this.r.render(this.scene,this.cam);this.r.setRenderTarget(t),this.torch.visible=e}async build(e,t){this.clear(),this.map=e;let n=e.def,i=this.level,s=i===0?512:1024,o=i>1?8:i?4:1;t(.1);let a=new Map,l=new Set([n.wall,n.floor]);if(n.wall2&&l.add(n.wall2),n.ceil&&l.add(n.ceil),n.gen==="street")for(let I of["cesped","madera","yeso","chapa"])l.add(I);n.gen==="pools"&&l.add("gresite"),n.gen==="final"&&l.add("azulejo");let c=0;await Promise.all([...l].map(async I=>{let[P,k]=await Promise.all([kh(I,"c",s,o),kh(I,"n",s,o)]);a.set(I,{c:P,n:k}),t(.1+.45*++c/l.size)})),this.lm=kr(e,i>0?1:.5),t(.7),await new Promise(I=>setTimeout(I));let u=I=>{let P=document.createElement("canvas");P.width=P.height=8;let k=P.getContext("2d",{willReadFrequently:!0});k.drawImage(I.image,0,0,8,8);let $=k.getImageData(0,0,8,8).data,Y=0;for(let ie=0;ie<$.length;ie+=4)Y+=.3*($[ie]/255)**2.2+.59*($[ie+1]/255)**2.2+.11*($[ie+2]/255)**2.2;return Y/64},h=[];for(let I=0;I<e.solid.length;I++)if(!e.solid[I]&&I%3===0){let P=((Math.floor(I/e.w)*Si+1)*this.lm.W+I%e.w*Si+1)*4,k=this.lm.a,$=this.lm.b;h.push(.3*(k[P]+$[P]*.7)+.59*(k[P+1]+$[P+1]*.7)+.11*(k[P+2]+$[P+2]*.7))}h.sort((I,P)=>I-P);let f=(u(a.get(n.wall).c)+u(a.get(n.floor).c))/2;this.expo=Math.max(.3,Math.min(2.2,(.24/Math.max(.01,f*(h[Math.floor(h.length*.7)]??.3)))**.62)),this.lightTextures(e);let d=new Map,p=I=>{let P=d.get(I);if(!P){let k=a.get(I);P=oa(new ai({map:k.c,roughness:1,metalness:["metal","rejilla","ventilado"].includes(I)?.45:0}),"world",k.n),d.set(I,P),this.disp.push(P)}return P},_=new Map,m=(I,P)=>P*e.w+I,g=(I,P,k,$,Y,ie)=>{let V=k+"|"+(I/Ti|0)+"|"+(P/Ti|0),oe=_.get(V);oe||_.set(V,oe={pos:[],nor:[],uv:[],ah:[],idx:[]});let ue=oe.pos.length/3,ve=k==="skirt"?1:ay[k]??2,Se=Math.abs(Y[1])>.5?[1,0,0]:[Y[2],0,-Y[0]];for(let j=0;j<4;j++){let te=$[j];oe.pos.push(...te),oe.nor.push(...Y),oe.uv.push((te[0]*Se[0]+te[2]*Se[2])/ve,Math.abs(Y[1])>.5?te[2]/ve:-te[1]/ve),oe.ah.push(...ie[j])}oe.idx.push(ue,ue+1,ue+2,ue,ue+2,ue+3)},b=n.gen==="street",w=I=>b?e.mat[I]===1||e.mat[I]===2?"cesped":e.mat[I]===3?"madera":"asfalto":n.gen==="pools"&&e.mat[I]===1?"gresite":n.gen==="final"&&e.mat[I]===1?"azulejo":n.floor,M=(I,P)=>b?e.mat[P]===3?"yeso":e.mat[I]===2?"seto":n.wall:e.mat[I]===2&&n.wall2&&n.gen!=="metro"||n.gen==="final"&&e.mat[P]===1||n.gen==="metro"&&e.mat[P]===2?n.wall2:n.gen==="pools"&&e.floor[P]<-.1?"gresite":n.wall,E=(I,P)=>b&&e.mat[I]!==3?e.mat[P]===2?P%e.w===0||P%e.w===e.w-1||P<e.w||P>=e.w*(e.h-1)?4.2:2.1:3:e.ceil[I];for(let I=0;I<e.h;I++)for(let P=0;P<e.w;P++){let k=m(P,I);if(e.solid[k])continue;let $=(Se,j)=>{if(P%Ti&&!e.solid[k-1]&&Se[k-1]===Se[k]&&j(k-1))return 0;let te=P+1;for(;te%Ti&&!e.solid[m(te,I)]&&Se[m(te,I)]===Se[k]&&j(m(te,I));)te++;return te},Y=P*xe,ie=I*xe,V=ie+xe,oe=[[9,9],[9,9],[9,9],[9,9]],ue=w(k),ve=$(e.floor,Se=>w(Se)===ue);if(ve&&g(P,I,ue,[[Y,e.floor[k],ie],[Y,e.floor[k],V],[ve*xe,e.floor[k],V],[ve*xe,e.floor[k],ie]],[0,1,0],oe),!b||e.mat[k]===3){let Se=b?"yeso":n.ceil;ve=$(e.ceil,j=>!b||e.mat[j]===3),ve&&g(P,I,Se,[[Y,e.ceil[k],V],[Y,e.ceil[k],ie],[ve*xe,e.ceil[k],ie],[ve*xe,e.ceil[k],V]],[0,-1,0],oe)}for(let Se=0;Se<4;Se++){let j=[0,1,0,-1][Se],te=[1,0,-1,0][Se],pe=m(P+j,I+te),we=[-j,0,-te],ye=te!==0?1:0,ze=j!==0?1:0,rt=ft=>{let H=ft+te*e.w+j;if(e.solid[ft])return"";if(e.solid[H])return`w${M(H,ft)}|${e.floor[ft]}|${E(ft,H)}`;let We="";return e.floor[H]>e.floor[ft]+.01&&(We+=`f${e.floor[ft]}|${e.floor[H]}`),!b&&e.ceil[H]<e.ceil[ft]-.01&&(We+=`c${e.ceil[H]}|${e.ceil[ft]}`),b&&e.ceil[H]<2.5&&e.ceil[ft]>e.ceil[H]&&(We+=`c${e.ceil[H]}|${e.mat[ft]===3?2.6:3}`),We},Ne=rt(k);if(!Ne)continue;let F=m(P-ye,I-ze),Je=ye?P:I;if(Je%Ti&&rt(F)===Ne)continue;let Ye=1;for(;(Je+Ye)%Ti&&rt(m(P+ye*Ye,I+ze*Ye))===Ne;)Ye++;let dt=(P+(j>0?1:0))*xe,pt=(I+(te>0?1:0))*xe,Rt=[dt,pt],lt=[dt+ye*Ye*xe,pt+ze*Ye*xe],It=(ye?-te:j)>0,[tt,bt]=It?[Rt,lt]:[lt,Rt],Ut=(ft,H,We,qe,mt)=>g(P,I,ft,[[tt[0],H,tt[1]],[bt[0],H,bt[1]],[bt[0],We,bt[1]],[tt[0],We,tt[1]]],we,[[qe,mt+We-H],[qe,mt+We-H],[qe+We-H,mt],[qe+We-H,mt]]);if(Ne[0]==="w"){let ft=E(k,pe);if(Ut(M(pe,k),e.floor[k],ft,0,b&&e.mat[k]!==3?9:0),n.skirt&&e.floor[k]===0){let We=[we[0]*.018,we[2]*.018],qe=.11;g(P,I,"skirt",[[tt[0]+We[0],0,tt[1]+We[1]],[bt[0]+We[0],0,bt[1]+We[1]],[bt[0]+We[0],qe,bt[1]+We[1]],[tt[0]+We[0],qe,tt[1]+We[1]]],we,[[.1,9],[.1,9],[.4,9],[.4,9]]),g(P,I,"skirt",[[tt[0]+We[0],qe,tt[1]+We[1]],[bt[0]+We[0],qe,bt[1]+We[1]],[bt[0],qe,bt[1]],[tt[0],qe,tt[1]]],[0,1,0],[[9,9],[9,9],[9,9],[9,9]])}}else Ne.includes("f")&&Ut(n.gen==="pools"?"gresite":ue,e.floor[k],e.floor[pe],0,9),Ne.includes("c")&&Ut(b?e.mat[k]===3?"yeso":n.wall:M(pe,k),e.ceil[pe],b?e.mat[k]===3?2.6:3:e.ceil[k],9,0)}}for(let I of e.houses){let k=I.x0*xe-.45,$=(I.x1+1)*xe+.45,Y=I.z0*xe-.45,ie=(I.z1+1)*xe+.45,V=2.98,oe=1.7,ue=(Y+ie)/2,ve=2.2,Se=Math.hypot(oe,(ie-Y)/2),j=(ie-Y)/2/Se,te=oe/Se;g(I.x0,I.z0,"chapa",[[k,V,ie],[$,V,ie],[$-ve,V+oe,ue],[k+ve,V+oe,ue]],[0,j,te],[[9,9],[9,9],[9,9],[9,9]]),g(I.x0,I.z0,"chapa",[[$,V,Y],[k,V,Y],[k+ve,V+oe,ue],[$-ve,V+oe,ue]],[0,j,-te],[[9,9],[9,9],[9,9],[9,9]]);for(let pe of[0,1])g(I.x0,I.z0,"chapa",pe?[[$,V,ie],[$,V,Y],[$-ve,V+oe,ue],[$-ve,V+oe,ue]]:[[k,V,Y],[k,V,ie],[k+ve,V+oe,ue],[k+ve,V+oe,ue]],[pe?.6:-.6,.8,0],[[9,9],[9,9],[9,9],[9,9]]);g(I.x0,I.z0,"chapa",[[k,V,Y],[$,V,Y],[$,V,ie],[k,V,ie]],[0,-1,0],[[9,9],[9,9],[9,9],[9,9]])}let C=oa(new ai({color:n.skirt??"#333",roughness:.45}),"world");this.disp.push(C);for(let[I,P]of _){let k=new Gt;k.setAttribute("position",new wt(P.pos,3)),k.setAttribute("normal",new wt(P.nor,3)),k.setAttribute("uv",new wt(P.uv,2)),k.setAttribute("aH",new wt(P.ah,2)),k.setIndex(P.idx);let $=I.split("|")[0],Y=new _t(k,$==="skirt"?C:p($));Y.userData.ck=+I.split("|")[1]+ +I.split("|")[2]*1e3,Y.castShadow=Y.receiveShadow=!0,this.world.add(Y),this.disp.push(k)}if(t(.8),gt.uWat.value=n.water??-99,gt.uPool.value=n.gen==="pools"?1:0,n.water!==void 0){let I=[],P=[];for(let ie=0;ie<e.h;ie++)for(let V=0;V<e.w;V++){let oe=m(V,ie);if(e.solid[oe]||e.floor[oe]>=n.water||V&&!e.solid[oe-1]&&e.floor[oe-1]<n.water&&V%Ti)continue;let ue=V+1;for(;ue%Ti&&!e.solid[m(ue,ie)]&&e.floor[m(ue,ie)]<n.water;)ue++;let ve=I.length/3;I.push(V*xe,n.water,ie*xe,V*xe,n.water,(ie+1)*xe,ue*xe,n.water,(ie+1)*xe,ue*xe,n.water,ie*xe),P.push(ve,ve+1,ve+2,ve,ve+2,ve+3)}let k=new Gt;k.setAttribute("position",new wt(I,3)),k.setAttribute("normal",new wt(I.map((ie,V)=>V%3===1?1:0),3)),k.setIndex(P);let $=oa(new ai({color:n.wcol,roughness:.03,transparent:!0,opacity:n.gen==="pools"?.32:.72,depthWrite:!1}),"water"),Y=new _t(k,$);Y.renderOrder=2,this.world.add(Y),this.disp.push(k,$)}let v=new Map,S=(I,P,k,$,Y,ie=1,V)=>{let oe=v.get(I)??[];oe.push({mx:new $e().compose(new W(P,k,$),new zt().setFromAxisAngle(new W(0,1,0),Y),new W(ie,ie,ie)),tint:V}),v.set(I,oe)};for(let I of e.props)S(I.m,I.x,I.y,I.z,I.ry,I.s,I.tint);if(n.lamp.m)for(let I of e.lamps){let P=I.on?I.flick?"#fl":"#on":"#off";S((b&&I.y<3?"lampara_techo":n.lamp.m)+P,I.x,b&&I.y>3?0:I.y,I.z,I.ry)}for(let[I,P]of v){let[k,$]=I.split("#");this.instance(k,P,$?"#"+$:"")}for(let I of e.objs)this.addObj(I);n.goal!=="puertas"&&this.addDoor(null,e.exit,n.exit!=="puerta"),this.scene.fog=new xo(n.fog[0],n.fog[1]),this.scene.background=new Ee(n.fog[0]),gt.uAmb.value.set(n.amb[0]).multiplyScalar(n.amb[1]*1.5),gt.uLC.value.setRGB(...Or(n.lamp.col)),gt.uCeil.value=b?4.6:n.h;let B=i===0?120:420,O=new Float32Array(B*3);for(let I=0;I<O.length;I++)O[I]=Math.random()*8;let z=new Gt;z.setAttribute("position",new on(O,3));let K=new ls({color:n.lamp.col,size:.014,transparent:!0,opacity:.4,depthWrite:!1,map:this.halo,blending:zn});this.dust=new Ls(z,K),this.dust.frustumCulled=!1,this.scene.add(this.dust),this.disp.push(z,K),t(.92)}lightTextures(e){let{W:t,H:n,a:i,b:s}=this.lm,o=this.expo,a=h=>{let f=new Uint16Array(h.length);for(let d=0;d<h.length;d++)f[d]=yo.toHalfFloat(Math.min(d%4===3?h[d]:h[d]*o,100));return f},l=(h,f=!1)=>{let d=new as(a(h),t,n,Nn,tn);return d.magFilter=Vt,d.minFilter=f?yn:Vt,d.generateMipmaps=f,d.needsUpdate=!0,this.disp.push(d),d};gt.uLA.value=l(i),gt.uLB.value=l(s);let c=new Float32Array(t*n*4),u=xe/Si;for(let h of e.lamps)if(h.on){let f=Math.abs(Math.sin(h.ry))>.7,d=e.def.lamp.m==="fluorescente"||!e.def.lamp.m,p=d?f?.15:.6:.2,_=d?f?.6:.15:.2;for(let m=Math.floor((h.z-_)/u);m<=(h.z+_)/u;m++)for(let g=Math.floor((h.x-p)/u);g<=(h.x+p)/u;g++)if(g>=0&&m>=0&&g<t&&m<n){let b=(Math.min(h.x+p,(g+1)*u)-Math.max(h.x-p,g*u))*(Math.min(h.z+_,(m+1)*u)-Math.max(h.z-_,m*u))/(u*u);c[(m*t+g)*4+(h.flick?1:0)]=Math.max(0,b)*(d?1:.7)}}for(let h=0;h<c.length;h++)c[h]/=o;gt.uEM.value=l(c,!0),gt.uLS.value.set(1/(e.w*xe),1/(e.h*xe))}instance(e,t,n){let i=ji[e]??[1.3,.3,1],s=Math.hypot(i[0],i[1],i[2]/2)+.2;for(let o of this.models.parts.get(e)??[]){let a=this.mat(o.mat,n);if(n&&o.mat.name.startsWith("luz")&&(a.color.setRGB(...Or(n==="#off"?"#55534A":this.map.def.lamp.col)),a.emissive.setRGB(...Or(n==="#off"?"#000000":this.map.def.lamp.col)),a.emissiveIntensity=n==="#off"?0:3.2,n==="#fl"&&this.flickMats.push({m:a,k:3.2})),e==="fluorescente"&&n&&!o.mat.name.startsWith("luz")){let d=n!=="#off";a=this.mat(o.mat,n+"d"),a.emissive.setRGB(...Or(d?this.map.def.lamp.col:"#000000"));let p=o.mat.name==="blanco"?1.5:.5;a.emissiveIntensity=d?p:0,n==="#fl"&&this.flickMats.push({m:a,k:p})}let l=t[0].tint!==void 0&&o.mat.name==="pintura_azul";l&&(a=this.mat(o.mat,"#tint"),a.color.set("#ffffff"));let c=new Hi(o.geo,a,t.length);c.castShadow=!n||e==="farola",c.receiveShadow=!0,c.frustumCulled=!1;let u=t.map(d=>d.mx.clone().multiply(o.mx)),h=t.map(d=>new W().setFromMatrixPosition(d.mx).setY(new W().setFromMatrixPosition(d.mx).y+(n?0:i[2]/2))),f=["#31506E","#7A2A24","#B9B7AE","#2B2D30","#4F6B52","#A9854A"];this.insts.push({mesh:c,mx:u,c:h,r:e==="farola"||e==="casa"||e==="tren"?5.5:s,tint:l?t.map(d=>new Ee(f[Math.floor((d.tint??0)*f.length)])):void 0}),this.world.add(c)}}sight(){let e=this.map,t=e.w*e.h,n=this.cam.position;this.vis.length!==t&&(this.vis=new Uint8Array(t));let i=this.vis;if(e.def.gen==="street"){i.fill(1);return}i.fill(0),this.visCh.clear();let s=64/xe,o=n.x/xe,a=n.z/xe,l=(h,f)=>{for(let d=Math.max(0,f-2);d<=Math.min(e.h-1,f+2);d++)for(let p=Math.max(0,h-2);p<=Math.min(e.w-1,h+2);p++)i[d*e.w+p]=1;this.visCh.add((h/Ti|0)+(f/Ti|0)*1e3)},c=-1,u=-1;for(let h=0;h<540;h++){let f=h/540*Math.PI*2,d=Math.sin(f)*.5,p=Math.cos(f)*.5,_=o,m=a;for(let g=0;g<s;g+=.5){let b=_|0,w=m|0;if(b<0||w<0||b>=e.w||w>=e.h||e.solid[w*e.w+b])break;(b!==c||w!==u)&&(c=b,u=w,i[w*e.w+b]!==2&&(l(b,w),i[w*e.w+b]=2)),_+=d,m+=p}}}cull(){this.sight();let e=this.map,t=e.def.gen==="street";for(let o of this.world.children)o.userData.ck!==void 0&&(o.visible=t||this.visCh.has(o.userData.ck));let n=new pi().setFromProjectionMatrix(new $e().multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse)),i=new vn,s=Math.min(60,3.4/this.map.def.fog[1]*(this.level===0?.45:.75));for(let o of this.insts){let a=0;i.radius=o.r+.9;for(let l=0;l<o.mx.length;l++){let c=o.c[l].distanceTo(this.cam.position);c>s+o.r||!t&&o.r<2.5&&!this.vis[Math.floor(o.c[l].z/xe)*e.w+Math.floor(o.c[l].x/xe)]||(i.center.copy(o.c[l]),!(c>4&&!n.intersectsSphere(i))&&(o.mesh.setMatrixAt(a,o.mx[l]),o.tint&&o.mesh.setColorAt(a,o.tint[l]),a++))}o.mesh.count=a,o.mesh.instanceMatrix.needsUpdate=!0,o.mesh.instanceColor&&(o.mesh.instanceColor.needsUpdate=!0)}}addObj(e){if(e.k==="puerta"){this.addDoor(e,e,!1);return}let t=new Ht;t.position.set(e.x,e.y,e.z),t.rotation.y=e.ry,this.world.add(t),this.objs.set(e.id,t);let n=e.k==="valvula"||e.k==="palanca"||e.k==="cuadro",i=this.put(e.k,t);if(i.name="in",e.k==="valvula"){let s=this.put("volante",t);s.position.set(0,1.12,.16),s.name="rueda"}if(e.k==="palanca"){let s=this.put("palanca_brazo",t);s.position.set(0,1.15,.06),s.rotation.x=.8,s.name="brazo"}if(!n){let s=new br(new Cs({map:this.halo,color:e.k==="fusible"?"#FF6A4D":e.k==="llave"||e.k==="nota"?"#FFE08A":e.k==="pila"?"#FFB13D":"#7CE0A0",transparent:!0,opacity:.32,depthWrite:!1,blending:zn}));s.scale.setScalar(.7),t.add(s),i.scale.setScalar(1.25),this.disp.push(s.material)}}addDoor(e,t,n){let i=new Ht;i.position.set(t.x,0,t.z),i.rotation.y=t.ry,this.world.add(i);let s=[],o=n?1.42:1,a=new mn({color:"#000"}),l=new _t(new Xn(o,n?2.2:2.1),a);if(l.position.set(0,n?1.1:1.05,.012),i.add(l),this.disp.push(a,l.geometry),n){this.put("ascensor_marco",i).position.z=.05;for(let u of[0,1]){let h=this.put("ascensor_hoja",i);h.position.set(u?0:-.7,0,.05),h.userData.s=u?1:-1,s.push(h)}}else{this.put("puerta_marco",i).position.z=.02;let u=this.put("puerta_hoja",i);u.position.set(-.5,0,.07),s.push(u)}let c=this.put("salida",i,e?"#s"+e.id:"#exit");c.position.set(0,Math.min(this.map.def.ceil?this.map.def.h-.06:2.9,2.85),.16),this.map.def.h<2.75&&(c.position.z=.24),this.doors.push({obj:e,leaf:s,open:0,want:!1,glow:l,sign:c,lift:n})}mkActor(e,t){let n=this.models.rigs.get(e);if(!n)return null;let i=pc(n),s=new Ht;s.add(i),this.scene.add(s),s.traverse(u=>{let h=u;if(h.isMesh){let f=h.material;h.material=this.mat(f,"#act"+(t&&f.name==="traje"?t:"")),t&&f.name==="traje"&&h.material.color.set(t),h.castShadow=h.receiveShadow=!0,h.frustumCulled=!1}});let o=new _t(this.blobG,this.blobM);o.rotation.x=-Math.PI/2,o.position.y=.012,o.scale.setScalar({rondador:1.1,reptador:2.1,farolero:1.5,polilla:.9}[e]??1.05),o.renderOrder=1,s.add(o);let a=new zo(i),l=new Map;for(let u of this.models.clips)u.name.startsWith(e+".")&&l.set(u.name.slice(e.length+1),a.clipAction(u));let c={root:s,mixer:a,acts:l,cur:"",x:0,y:0,z:0,yaw:0,play(u,h=1,f=.22){let d=l.get(u)??l.get("quieto")??l.get("pose0");if(!d||(d.timeScale=h,c.cur===u))return;let p=l.get(c.cur);d.reset().play(),p&&f>0?(d.enabled=!0,d.crossFadeFrom(p,f,!1)):p&&p.stop(),c.cur=u}};return c}tag(e,t){let n=document.createElement("canvas");n.width=256,n.height=64;let i=n.getContext("2d");i.font="700 30px system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.lineWidth=6,i.strokeStyle="rgba(0,0,0,.7)",i.strokeText(e,128,32,240),i.fillStyle=t,i.fillText(e,128,32,240);let s=new cs(n);s.colorSpace=Bt;let o=new br(new Cs({map:s,transparent:!0,depthWrite:!1,fog:!1}));return o.scale.set(1,.25,1),o.position.y=2.12,o}syncMates(e,t,n){for(let[i,s]of this.mates)e.some(o=>o.id===i)||(this.scene.remove(s.root),s.lamp&&this.scene.remove(s.lamp,s.lamp.target),this.mates.delete(i));for(let i of e){let s=this.mates.get(i.id),o=Sc[n(i.id)%Sc.length];if(!s){let u=this.mkActor("explorador",o);if(!u)continue;s=u,s.x=i.x,s.y=i.y,s.z=i.z,s.yaw=i.yaw,s.tag=this.tag(i.name,o),s.root.add(s.tag),s.lamp=new xi("#FFF1D6",0,18,.45,.8,1.4),s.beam=new _t(this.beamG,this.beamM),s.beam.frustumCulled=!1,s.beam.renderOrder=3,s.lamp.add(s.beam),this.scene.add(s.lamp,s.lamp.target),this.mates.set(i.id,s)}let a=Math.min(1,t*10);s.x+=(i.x-s.x)*a,s.y+=(i.y-s.y)*a,s.z+=(i.z-s.z)*a;let l=i.yaw-s.yaw;for(;l>Math.PI;)l-=6.2832;for(;l<-Math.PI;)l+=6.2832;s.yaw+=l*a,s.root.position.set(s.x,s.y,s.z),s.root.rotation.y=s.yaw,s.root.visible=i.hidden<0&&!i.out;let c=i.speed>.35;if(s.play(i.down?"caido":i.crouch?c?"agachado":"agachado_quieto":i.run&&c?"correr":c?"andar":"quieto",i.down?1:c?Math.max(.6,i.speed/(i.run?4.9:i.crouch?1.35:2.75)):1),s.mixer.update(t),s.lamp){let u=i.torch&&i.batt>0&&s.root.visible;s.lamp.intensity=u?26:0,s.beam&&(s.beam.visible=u);let h=Math.sin(s.yaw),f=Math.cos(s.yaw),d=Math.cos(i.pitch);s.lamp.position.set(s.x+h*.35-f*.25,s.y+(i.crouch?.8:1.2),s.z+f*.35+h*.25),s.beam?.lookAt(s.x+h*6*d,s.y+1.4+Math.sin(i.pitch)*6,s.z+f*6*d),s.lamp.target.position.set(s.x+h*6*d,s.y+1.4+Math.sin(i.pitch)*6,s.z+f*6*d)}}}syncBeasts(e,t){let n=0;for(let i of gt.uDk.value)i.w=0;for(let i of e){let s=this.beasts.get(i.id);if(!s){let f=this.mkActor(i.k);if(!f)continue;s=f,s.x=i.x,s.y=i.y,s.z=i.z,s.yaw=i.yaw,this.beasts.set(i.id,s)}let o=s.x,a=s.z,l=Math.min(1,t*(i.k==="maniqui"?14:10));s.x+=(i.x-s.x)*l,s.y+=(i.y-s.y)*l,s.z+=(i.z-s.z)*l;let c=i.yaw-s.yaw;for(;c>Math.PI;)c-=6.2832;for(;c<-Math.PI;)c+=6.2832;s.yaw+=c*l,s.root.position.set(s.x,s.y,s.z),s.root.rotation.y=s.yaw;let u=Math.hypot(s.x-o,s.z-a)/Math.max(t,.001);i.k==="maniqui"?s.play("pose"+i.pose,1,0):s.play(i.k==="polilla"?i.st==="correr"?"correr":"quieto":i.st==="atacar"||u>2.4?"correr":u>.25?"andar":"quieto",i.k==="polilla"?1:u>2.4?Math.min(1.7,u/4.2):u>.25?Math.max(.6,u/1.35):1);let h=Math.hypot(s.x-this.cam.position.x,s.z-this.cam.position.z);s.root.visible=h<45,s.root.visible&&s.mixer.update(t),i.k==="farolero"&&n<2&&gt.uDk.value[n++].set(s.x,0,s.z,1)}}markTaken(e){let t=this.objs.get(e);t&&(t.visible=!1)}lensSet(){let e=this.lens;if(!e)return;let t=Math.tan(this.cam.fov*Math.PI/360);e.mat.uniforms.uTan.value.set(t*this.cam.aspect,t)}upGlows(e){let t=this.cam.position;e.sort((n,i)=>((n.x-t.x)**2+(n.z-t.z)**2)/n.r/n.r-((i.x-t.x)**2+(i.z-t.z)**2)/i.r/i.r);for(let n=0;n<Vs;n++){let i=e[n];i?(gt.uGp.value[n].set(i.x,i.y,i.z,i.r),gt.uGc.value[n].copy(i.c)):gt.uGp.value[n].w=0}}airDust(e){let t=this.time,n=this.cam,i=this.dust.geometry.attributes.position,s=i.array,o=[n.position.x,n.position.y,n.position.z];for(let a=0;a<s.length;a+=3){s[a]+=Math.sin(t*.3+a)*e*.05,s[a+1]+=e*.02*Math.sin(a*7),s[a+2]+=Math.cos(t*.26+a)*e*.05;for(let l=0;l<3;l++){let c=s[a+l]-o[l];c>4?s[a+l]-=8*Math.ceil((c-4)/8):c<-4&&(s[a+l]+=8*Math.ceil((-c-4)/8))}}i.needsUpdate=!0}renderCine(e,t){this.time+=e,gt.uTime.value=this.time,gt.uFl.value=t.flick;for(let i of this.flickMats)i.m.emissiveIntensity=i.k*t.flick*gt.uPow.value;if(this.hand.visible=!1,this.cam.updateMatrixWorld(),this.airDust(e),this.cull(),this.upGlows(t.glows),this.lensSet(),this.lens){this.lens.enabled=!0;let i=this.lens.mat.uniforms;i.uFocus.value=t.focus,i.uDof.value=t.dof,i.uAo.value=this.level>=2?.75:0}let n=this.final.uniforms;n.uT.value=this.time%1e3,n.uSan.value=0,n.uHurt.value=0,n.uVhs.value=0,n.uWet.value=0,n.uFade.value=t.fade,n.uCine.value=1,this.composer.render(e)}endCine(){gt.uPow.value=1,gt.uCut.value=1e4;let e=this.final.uniforms;e.uCine.value=0,e.uShock.value.w=0,e.uFlash.value.w=0,this.lens&&(this.lens.enabled=this.level>=2,this.lens.mat.uniforms.uDof.value=0),this.torch.color.set("#FFF1D6"),this.torch.angle=.52,this.torch.distance=24,this.cam.up.set(0,1,0),this.rim&&(this.scene.remove(this.rim,this.rim.target),this.rim=null)}render(e,t,n,i){this.time+=n;let s=this.time;gt.uTime.value=s;let o=Math.sin(s*13.7)*Math.sin(s*5.3)+Math.sin(s*41)*.35;e.flick=o>.55?.08:o>.35?.5:1,gt.uFl.value+=(e.flick-gt.uFl.value)*Math.min(1,n*40);for(let S of this.flickMats)S.m.emissiveIntensity=S.k*gt.uFl.value;let a=this.cam,l=Math.min(1,t.speed/4),c=Math.sin(t.bob*1.9)*.022*l,u=Math.abs(Math.cos(t.bob*1.9))*.034*l;a.position.set(t.x-Math.cos(t.yaw)*c,t.y+t.eye+u-.015,t.z+Math.sin(t.yaw)*c);let h=i.shake;a.rotation.set(t.pitch+(Math.random()-.5)*h,t.yaw+Math.PI+(Math.random()-.5)*h,(t.down?.35:0)+c*.35+Math.sin(s*.7)*.03*i.san);let f=i.fov+(t.run&&t.speed>3.5?5:0);Math.abs(a.fov-f)>.05&&(a.fov+=(f-a.fov)*Math.min(1,n*7),a.updateProjectionMatrix()),a.updateMatrixWorld(),this.sway.x+=(t.yaw-this.sway.x)*Math.min(1,n*13),this.sway.y+=(t.pitch-this.sway.y)*Math.min(1,n*13),Math.abs(t.yaw-this.sway.x)>1&&(this.sway.x=t.yaw);let d=t.torch&&t.batt>0&&t.hidden<0&&!t.down,p=t.batt<12?.35+.65*(Math.sin(s*21)*Math.sin(s*7.1)>-.3?1:.15):1,_=d?105*p*(.55+.45*Math.min(1,t.batt/30)):0;this.torch.intensity+=(_-this.torch.intensity)*Math.min(1,n*26),this.torch.visible=this.level>0||this.torch.intensity>.2;let m=Math.sin(this.sway.x),g=Math.cos(this.sway.x),b=Math.cos(this.sway.y),w=Math.sin(this.sway.y);this.torch.position.set(a.position.x-g*.18,a.position.y-.16,a.position.z+m*.18),this.torch.target.position.set(a.position.x+m*b*5,a.position.y+w*5-.12,a.position.z+g*b*5),this.hand.visible=!i.menu&&t.hidden<0&&!t.down;let M=t.yaw-this.sway.x,E=t.pitch-this.sway.y;this.hand.position.set(.21+M*.12+Math.sin(t.bob*1.9)*.009*l,-.2-E*.12-Math.abs(Math.cos(t.bob*1.9))*.011*l-(t.run?.035:0),-.38);for(let S of e.m.objs){let B=this.objs.get(S.id);if(!B||!B.visible)continue;if(e.taken.has(S.id)){B.visible=!1;continue}let O=Math.hypot(S.x-a.position.x,S.z-a.position.z),z=B.getObjectByName("in");if(S.k==="valvula"){let K=B.getObjectByName("rueda"),I=e.done.has(S.id)?9:0;K.rotation.z+=i.target===S.id&&i.hold>0&&!I?n*5:0,I&&K.userData.a!==1&&(K.userData.a=1)}else if(S.k==="palanca"){let K=B.getObjectByName("brazo");K.rotation.x+=((e.done.has(S.id)?-.8:.8)-K.rotation.x)*Math.min(1,n*7)}else S.k!=="cuadro"&&O<30&&(z.rotation.y=s*.9+S.id,z.position.y=Math.sin(s*1.6+S.id)*.05+(i.target===S.id?.06:0))}for(let S of this.doors){S.want=S.obj?e.done.has(S.obj.id)&&!!S.obj.real:e.open,S.open+=((S.want?1:0)-S.open)*Math.min(1,n*1.6);for(let K of S.leaf)if(S.lift){let I=1-S.open*.86;K.scale.x=I,K.position.x=K.userData.s>0?.7-.7*I:-.7}else K.rotation.y=-S.open*1.75;S.glow.material.color.setRGB(.95*S.open,.92*S.open,.8*S.open).multiplyScalar(1+Math.sin(s*3)*.05);let O=S.obj&&e.done.has(S.obj.id)&&!S.obj.real,z=S.obj?S.obj.real?1:Math.sin(s*(7+S.obj.id)+S.obj.id)>.2?.9:.35:S.want?1:.4;S.sign.traverse(K=>{let I=K.material;I?.name==="luz_verde"&&(I.emissive.set(O?"#FF3A2A":S.want||S.obj?"#4DFF7C":"#FF7A2A"),I.color.copy(I.emissive),I.emissiveIntensity=1.8*z)})}let C=this.glows.slice();for(let S of this.doors)if(S.open>.05){let B=S.glow.getWorldPosition(new W);C.push({x:B.x,y:1.3,z:B.z,r:1.5*S.open,c:new Ee(2.6,2.4,2)})}else{let B=S.sign.getWorldPosition(new W);C.push({x:B.x,y:2.2,z:B.z,r:.6,c:S.obj?new Ee(.1,.6,.2):new Ee(.6,.25,.06)})}for(let S of e.beasts)if(S.k==="farolero"){let B=this.beasts.get(S.id);B&&C.push({x:B.x,y:2,z:B.z,r:1.1,c:new Ee(1.5,.75,.2)})}this.fx&&(this.fx.update(n),C.push(...this.fx.glows())),this.upGlows(C),this.airDust(n),this.lensSet(),this.cullT-=n,this.cullT<=0&&(this.cullT=0,this.cull());let v=this.final.uniforms;v.uT.value=s%1e3,v.uSan.value=i.san,v.uHurt.value=i.hurt,v.uFade.value=i.fade,v.uVhs.value=i.vhs?1:0,v.uWet.value=a.position.y<gt.uWat.value?1:0,this.composer.render(n)}dispose(){this.clear(),this.beamG.dispose(),this.beamM.dispose();for(let e of this.protoMat.values())e.dispose();this.torch.map?.dispose(),this.torch.dispose(),this.halo.dispose(),this.blobM.map?.dispose(),this.blobM.dispose(),this.blobG.dispose(),this.composer?.dispose();for(let e of this.models.parts.values())for(let t of e)t.geo.dispose();this.r.dispose(),this.r.forceContextLoss()}};var wp={rondador:{f:320,q:3,am:3.1,o:52,w:"sawtooth",og:.3,g:.9},maniqui:{f:1800,q:6,am:9,o:0,w:"sine",og:0,g:0},oyente:{f:2600,q:1.2,am:.9,o:196,w:"triangle",og:.2,g:.55},reptador:{f:900,q:5,am:14,o:0,w:"square",og:0,g:.7},polilla:{f:420,q:1.4,am:27,o:0,w:"sine",og:0,g:.9},farolero:{f:240,q:2,am:.45,o:73,w:"sine",og:.5,g:.8}},Tc=class{constructor(e){ee(this,"c");ee(this,"out",null);ee(this,"wet",null);ee(this,"wg",null);ee(this,"noise",null);ee(this,"bed",[]);ee(this,"hum",null);ee(this,"heart",0);ee(this,"voices",new Map);ee(this,"drip",3);ee(this,"def",null);this.c=e.ctx;let t=this.c;if(!t||!e.sfxOut)return;this.out=t.createGain(),this.out.connect(e.sfxOut),this.wet=t.createConvolver(),this.wg=t.createGain(),this.wg.gain.value=.35,this.out.connect(this.wet),this.wet.connect(this.wg),this.wg.connect(e.sfxOut),this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let n=this.noise.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1}stopBed(){for(let e of this.bed)try{e.stop()}catch{}this.bed=[];for(let e of this.voices.values())try{e.src.stop(),e.o.stop(),e.am.stop(),e.g.disconnect()}catch{}this.voices.clear()}quiet(){this.stopBed(),this.def=null}level(e){this.def=e;let t=this.c;if(!t||!this.out||!this.wet||!this.wg)return;this.stopBed();let n=e.ceil?e.step==="agua"?3.2:e.step==="moqueta"?.7:1.3+e.h*.18:.5,i=t.createBuffer(2,Math.floor(t.sampleRate*n),t.sampleRate);for(let u=0;u<2;u++){let h=i.getChannelData(u),f=0;for(let d=0;d<h.length;d++){let p=d/h.length;f+=(Math.random()*2-1-f)*(.5-p*.38),h[d]=f*(1-p)**3}}this.wet.buffer=i,this.wg.gain.value=e.step==="agua"?.75:e.step==="moqueta"?.22:e.ceil?.5:.12;let s=t.createGain();s.gain.value=1e-4,s.gain.linearRampToValueAtTime(.13,t.currentTime+4),s.connect(this.out);let o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=210,o.connect(s);for(let[u,h]of[[1,"sawtooth"],[1.007,"sawtooth"],[1.498,"triangle"],[.5,"sine"]]){let f=t.createOscillator();f.type=h,f.frequency.value=e.drone*u;let d=t.createOscillator(),p=t.createGain();d.frequency.value=.05+Math.random()*.08,p.gain.value=e.drone*.012,d.connect(p),p.connect(f.frequency),f.connect(o),f.start(),d.start(),this.bed.push(f,d)}let a=t.createBufferSource();a.buffer=this.noise,a.loop=!0;let l=t.createBiquadFilter();l.type="bandpass",l.frequency.value=e.ceil?260:520,l.Q.value=.5;let c=t.createGain();c.gain.value=e.ceil?.05:.09,a.connect(l),l.connect(c),c.connect(this.out),a.start(),this.bed.push(a),this.hum=t.createGain(),this.hum.gain.value=0,this.hum.connect(this.out);for(let[u,h]of[[100,.5],[200,.3],[300,.12],[1200,.03]]){let f=t.createOscillator();f.type=u>1e3?"sine":"sawtooth",f.frequency.value=u;let d=t.createGain();d.gain.value=h;let p=t.createBiquadFilter();p.type="lowpass",p.frequency.value=700,f.connect(d),u>1e3?d.connect(this.hum):(d.connect(p),p.connect(this.hum)),f.start(),this.bed.push(f)}this.bed.push({stop:()=>{s.disconnect(),c.disconnect(),this.hum?.disconnect()}})}listener(e,t,n,i){let s=this.c?.listener;if(!s)return;let o=Math.sin(i),a=Math.cos(i),l=this.c.currentTime;s.positionX?(s.positionX.setTargetAtTime(e,l,.03),s.positionY.setTargetAtTime(t,l,.03),s.positionZ.setTargetAtTime(n,l,.03),s.forwardX.setTargetAtTime(o,l,.03),s.forwardY.value=0,s.forwardZ.setTargetAtTime(a,l,.03),s.upX.value=0,s.upY.value=1,s.upZ.value=0):(s.setPosition(e,t,n),s.setOrientation(o,0,a,0,1,0))}pan(e,t,n,i=1.6){let s=this.c.createPanner();return s.panningModel="HRTF",s.distanceModel="inverse",s.refDistance=i,s.rolloffFactor=1.5,s.maxDistance=60,s.positionX.value=e,s.positionY.value=t,s.positionZ.value=n,s.connect(this.out),s}hit(e){let t=this.c;if(!t||!this.out||t.state!=="running")return;let n=t.currentTime+(e.at??0),i=t.createGain();i.gain.setValueAtTime(1e-4,n),i.gain.exponentialRampToValueAtTime(Math.max(2e-4,e.v),n+Math.min(.012,e.dur*.2)),i.gain.exponentialRampToValueAtTime(1e-4,n+e.dur);let s=null;e.pos?(s=this.pan(...e.pos),i.connect(s)):i.connect(this.out);let o;if(e.tone){let a=t.createOscillator();a.type=e.tone,a.frequency.setValueAtTime(e.f,n),e.to&&a.frequency.exponentialRampToValueAtTime(Math.max(20,e.to),n+e.dur),a.connect(i),o=a}else{let a=t.createBufferSource();a.buffer=this.noise,a.loop=!0;let l=t.createBiquadFilter();l.type=e.type??"bandpass",l.Q.value=e.q??1,l.frequency.setValueAtTime(e.f,n),e.to&&l.frequency.exponentialRampToValueAtTime(Math.max(30,e.to),n+e.dur),a.connect(l),l.connect(i),o=a}o.start(n),o.stop(n+e.dur+.05),o.onended=()=>{i.disconnect(),s?.disconnect()}}step(e,t,n,i){let s=.85+Math.random()*.3;if(n){this.hit({f:700*s,to:1700,q:.8,dur:.22,v:t*.5,pos:i}),this.hit({f:320*s,to:180,q:2,dur:.12,v:t*.4,pos:i});return}let o={moqueta:[260,.8,.07,.42],duro:[900,1.4,.055,.42],metal:[1500,7,.16,.34],agua:[1100,1.6,.06,.4],hierba:[2600,.7,.1,.2],madera:[420,3,.09,.5]},[a,l,c,u]=o[e];this.hit({f:a*s,q:l,dur:c,v:t*u,pos:i}),this.hit({f:95*s,to:55,dur:.07,v:t*.35,tone:"sine",pos:i}),e==="metal"&&this.hit({f:610*s,dur:.25,v:t*.03,tone:"triangle",pos:i})}play(e,t){let n=i=>this.hit({pos:t,...i});switch(e){case"pick":n({f:540,to:820,dur:.12,v:.12,tone:"triangle"}),n({f:2600,dur:.06,v:.12});break;case"key":for(let i=0;i<4;i++)n({f:3200+i*420,dur:.12,v:.05,tone:"triangle",at:i*.05});break;case"drink":for(let i=0;i<3;i++)n({f:340+i*40,to:190,q:5,dur:.16,v:.5,at:i*.27});break;case"torch":n({f:2400,dur:.025,v:.3,q:3}),n({f:900,dur:.03,v:.2,at:.03});break;case"lever":n({f:340,dur:.12,v:.9,q:2}),n({f:92,to:60,dur:.8,v:.3,tone:"sawtooth",at:.1}),n({f:2100,dur:.2,v:.2,at:.1,q:8});break;case"valve":n({f:780,to:1250,q:16,dur:.6,v:.9}),n({f:3200,to:900,q:.6,dur:2.2,v:.4,at:.4});break;case"fuse":n({f:1500,dur:.05,v:.5}),n({f:120,dur:1.4,v:.25,tone:"sawtooth",at:.08}),n({f:4200,dur:.25,v:.25,q:.7,at:.06});break;case"open":n({f:330,dur:1.6,v:.22,tone:"triangle"}),n({f:495,dur:1.8,v:.2,tone:"triangle",at:.18}),n({f:160,to:90,q:2,dur:2,v:.7,at:.3});break;case"boom":n({f:74,to:25,dur:2.2,v:1.6,tone:"sine"}),n({f:2200,to:60,type:"lowpass",dur:2,v:2.2}),n({f:430,to:90,dur:.6,v:2,q:.5});for(let i=0;i<6;i++)n({f:800+Math.random()*2200,q:5,dur:.07,v:.5*Math.random(),at:.4+Math.random()*1.4});break;case"spark":for(let i=0;i<4;i++)n({f:2400+Math.random()*2200,to:1200,q:1.4,dur:.05+Math.random()*.08,v:.55,at:Math.random()*.3});n({f:100,dur:.22,v:.12,tone:"sawtooth"});break;case"wrong":n({f:130,to:70,dur:.7,v:.5,tone:"sawtooth"}),n({f:138,to:74,dur:.7,v:.4,tone:"square"});break;case"beep":n({f:880,dur:.06,v:.12,tone:"sine"});break;case"hurt":n({f:180,to:60,dur:.35,v:1,q:.8,type:"lowpass"}),n({f:90,to:38,dur:.5,v:.8,tone:"sine"});for(let i of[622,659,880,932,1318])n({f:i,to:i*.92,dur:.9,v:.09,tone:"sawtooth"});break;case"alert":for(let i of[233,247,370,392])n({f:i,to:i*1.06,dur:1.5,v:.05,tone:"sawtooth"});n({f:52,to:40,dur:1.4,v:.6,tone:"sine"});break;case"down":n({f:110,to:32,dur:2.2,v:.7,tone:"sine"});break;case"locker":n({f:520,dur:.18,v:.9,q:4}),n({f:130,dur:.12,v:.7,tone:"triangle"});break;case"glow":n({f:2200,dur:.04,v:.4}),n({f:700,to:1100,dur:.3,v:.08,tone:"sine",at:.05});break;case"revive":for(let[i,s]of[392,494,587].entries())n({f:s,dur:.4,v:.12,tone:"triangle",at:i*.1});break;case"done":for(let[i,s]of[220,277,330,440,554].entries())n({f:s,dur:2.4-i*.2,v:.1,tone:"triangle",at:i*.16});break;case"lost":for(let[i,s]of[196,185,139,98].entries())n({f:s,dur:1.8,v:.14,tone:"sawtooth",at:i*.3});break}}voice(e){let t=this.c,n=wp[e],i=t.createGain(),s=this.pan(0,0,0,2),o=t.createBiquadFilter(),a=t.createOscillator(),l=t.createGain(),c=t.createBufferSource(),u=t.createOscillator(),h=t.createGain(),f=t.createGain();return i.gain.value=0,c.buffer=this.noise,c.loop=!0,o.type="bandpass",o.frequency.value=n.f,o.Q.value=n.q,f.gain.value=.5,a.frequency.value=n.am,l.gain.value=.5,a.connect(l),l.connect(f.gain),c.connect(o),o.connect(f),u.type=n.w,u.frequency.value=n.o||60,h.gain.value=n.og,u.connect(h),h.connect(f),f.connect(i),i.connect(s),c.start(),a.start(),u.start(),{g:i,p:s,f:o,am:a,src:c,o:u,og:h,next:0}}update(e,t,n,i){let s=this.c;if(!s||!this.out||s.state!=="running"||!this.def)return;let o=s.currentTime;for(let a of t){let l=this.voices.get(a.id);l||(l=this.voice(a.k),this.voices.set(a.id,l)),l.p.positionX.setTargetAtTime(a.x,o,.05),l.p.positionY.setTargetAtTime(a.y+1.4,o,.05),l.p.positionZ.setTargetAtTime(a.z,o,.05);let c=a.st==="correr"||a.st==="huir",u=wp[a.k];if(l.g.gain.setTargetAtTime(a.d>26?0:u.g*(c?1.5:.55),o,.12),l.f.frequency.setTargetAtTime(u.f*(c?1.5:1)*(1+Math.sin(o*2+a.id)*.12),o,.1),u.o&&l.o.frequency.setTargetAtTime(u.o*(a.k==="oyente"?1+Math.sin(o*5.1)*.012+Math.floor(o*1.4)%4*.12:c?1.35:1),o,.06),l.am.frequency.setTargetAtTime(u.am*(c?1.9:1),o,.1),l.next-=e,l.next<=0&&a.d<20){let h=a.st!=="quieto",f=[a.x,a.y,a.z];if(l.next=h?c?.27:.52:1.5+Math.random()*2,a.k==="reptador")for(let d=0;d<4;d++)this.hit({f:1900+Math.random()*900,q:9,dur:.03,v:.7,at:d*.055,pos:f});else a.k==="maniqui"?h&&this.hit({f:2300,to:1500,q:12,dur:.12,v:.8,pos:f}):a.k==="farolero"?this.hit({f:1250,to:1180,dur:.7,v:.05,tone:"triangle",pos:f}):a.k!=="polilla"&&h&&this.step(this.def.step,c?1.5:.8,!1,f)}}if(this.hum?.gain.setTargetAtTime(this.def.hum*.075/(1+(n/1.6)**2),o,.15),i>.15&&(this.heart-=e,this.heart<=0)){this.heart=1.05-i*.55;for(let[a,l]of[[0,.9],[.16,.6]])this.hit({f:62,to:38,dur:.16,v:l*i,tone:"sine",at:a})}if(this.drip-=e,this.drip<=0){this.drip=4+Math.random()*10;let a=Math.random()*6.28,l=7+Math.random()*9,c=s.listener,u=(c.positionX?.value??0)+Math.cos(a)*l,h=(c.positionZ?.value??0)+Math.sin(a)*l,f=[u,1.5,h],d=Math.random();if(this.def.step==="agua"||this.def.step==="duro"&&d<.5)this.hit({f:900+d*900,to:1700,dur:.09,v:.5,tone:"sine",pos:f});else if(d<.35)this.hit({f:210,dur:.35,v:1.6,q:3,pos:f});else if(d<.6)for(let p=0;p<3;p++)this.hit({f:330,dur:.07,v:1.2,q:4,at:p*.24,pos:f});else this.hit({f:480,to:260,q:14,dur:1.3,v:1.1,pos:f})}}dispose(){this.stopBed(),this.out?.disconnect(),this.wg?.disconnect()}};var ly=`
uniform float uSize,uRot,uFlip,uBase; varying vec2 vUv; varying float vZ;
void main(){ vUv=uv; vec2 p=(uv-vec2(.5,uBase))*uSize; if(uFlip>.5) p.x=-p.x; float s=sin(uRot),c=cos(uRot); p=vec2(p.x*c-p.y*s,p.x*s+p.y*c); vec4 v=modelViewMatrix*vec4(0.,0.,0.,1.); v.xy+=p*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz)); v.z+=uSize*.12; vZ=-v.z; gl_Position=projectionMatrix*v; }`,cy=`
uniform sampler2D uTex; uniform float uSeed,uFr,uHot,uOp,uLoop,uFogD; uniform vec3 uFogC,uLit; varying vec2 vUv; varying float vZ;
float fh(vec2 p){ vec3 a=fract(vec3(p.xyx)*.1031); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
float fn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(fh(i),fh(i+vec2(1,0)),f.x),mix(fh(i+vec2(0,1)),fh(i+1.),f.x),f.y); }
vec2 gU;
vec4 cell(float f){ f=uLoop>.5?mod(f,64.):min(f,63.); vec2 c=vec2(mod(f,8.),floor(f/8.)); vec2 u=clamp(gU,.004,.996); vec4 t=texture2D(uTex,vec2((c.x+u.x)/8.,(c.y+1.-u.y)/8.)); vec3 q=t.rgb*t.rgb; return vec4(-log(max(vec3(.004),1.-q))/.55,t.a); }
void main(){ float tt=uFr*.035+uSeed; vec2 e=vec2(fn(vUv*7.+tt),fn(vUv*7.+vec2(31.7,9.2)-tt))-.5, g=vec2(fn(vUv*23.-tt*2.),fn(vUv*23.+vec2(5.1,17.3)+tt*2.))-.5; float am=uLoop>.5?.018*vUv.y:.038; gU=vUv+(e+g*.42)*am*smoothstep(0.,.12,min(min(vUv.x,1.-vUv.x),min(vUv.y+.1,1.-vUv.y))); float f=floor(uFr); vec4 t=mix(cell(f),cell(f+1.),fract(uFr)); float hot=smoothstep(.55,2.2,t.r-t.b*1.1); vec3 c=t.rgb*mix(uLit,vec3(uHot),hot); float a=t.a; float fg=exp(-uFogD*uFogD*vZ*vZ); c=mix(uFogC*a,c,mix(fg,1.,hot*.6)); float n=smoothstep(.15,1.6,vZ); gl_FragColor=vec4(c*uOp*n,a*uOp*n); if(gl_FragColor.a+dot(gl_FragColor.rgb,vec3(1.))<.002) discard; }`,Wr=620,Hh=48,qr=class{constructor(e){ee(this,"g",e);ee(this,"tex",new Map);ee(this,"flips",[]);ee(this,"quad",new Xn(1,1));ee(this,"root",new Ht);ee(this,"chips",[]);ee(this,"chipM",[]);ee(this,"lums",[]);ee(this,"sp",{p:new Float32Array(Wr*3),v:new Float32Array(Wr*3),l:new Float32Array(Wr),d:new Float32Array(Wr),i:0});ee(this,"sg");ee(this,"sm");ee(this,"flares",[]);ee(this,"bolts",[]);ee(this,"boltM",new mn({color:new Ee(3.2,6,9),transparent:!0,blending:zn,depthWrite:!1,side:an,fog:!1}));ee(this,"shock",{on:!1,p:new W,t:0,k:1});ee(this,"flash",{t:0,dur:1,k:0});ee(this,"shake",0);ee(this,"gravity",-9.8);ee(this,"wind",new W);ee(this,"mx",new $e);ee(this,"qt",new zt);ee(this,"v3",new W);let t=new Uo;t.setAttribute("position",new wt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute("iP",new kn(this.sp.p,3).setUsage(Ko)),t.setAttribute("iV",new kn(this.sp.v,3).setUsage(Ko)),t.setAttribute("iL",new kn(this.sp.l,1).setUsage(Ko)),this.sg=t,this.sm=new Dt({transparent:!0,depthWrite:!1,blending:zn,vertexShader:"attribute vec3 iP,iV; attribute float iL; varying float vL; varying vec2 vQ; void main(){ vL=iL; vQ=position.xy; vec4 a=modelViewMatrix*vec4(iP,1.), b=modelViewMatrix*vec4(iP-iV*.028,1.); vec2 d=a.xy/-a.z-b.xy/-b.z; d=length(d)>1e-5?normalize(d):vec2(0.,1.); vec4 v=mix(b,a,position.y); v.xy+=vec2(-d.y,d.x)*position.x*(.0045+.0011*-a.z)*step(.001,iL); v.xy+=d*(position.y-.5)*.012; gl_Position=iL>0.?projectionMatrix*v:vec4(2.,2.,2.,1.); }",fragmentShader:"varying float vL; varying vec2 vQ; void main(){ float k=1.-abs(vQ.x); k*=k*(.25+.75*vQ.y); vec3 c=mix(vec3(1.6,.22,.02),vec3(6.,3.4,1.4),smoothstep(.15,.8,vL)); gl_FragColor=vec4(c*k*min(1.,vL*3.),1.); }"});let n=new _t(t,this.sm);n.frustumCulled=!1,n.renderOrder=6,this.root.add(n),e.scene.add(this.root)}async load(){let e=this.g.level===0?1024:2048;if(await Promise.all(["explosion","polvo","fuego"].map(async t=>{this.tex.has(t)||this.tex.set(t,await bp(t,e))})),!this.chipM.length&&this.g.models.parts.has("cascote1"))for(let t of["cascote1","cascote2","cascote3"])this.chipM.push((this.g.models.parts.get(t)??[]).map(n=>{let i=n.geo.clone().applyMatrix4(n.mx),s=new Hi(i,this.g.mat(n.mat),Hh);return s.count=0,s.castShadow=!0,s.frustumCulled=!1,this.root.add(s),s}))}flip(e,t,n,i,s,o,a={}){let l=this.tex.get(e);if(!l)return null;let c=this.g.scene.fog,u=new Dt({uniforms:{uTex:{value:l},uSize:{value:s},uRot:{value:a.rot??0},uFlip:{value:Math.random()<.5?1:0},uBase:{value:a.base??(e==="explosion"?.42:.04)},uFr:{value:0},uSeed:{value:Math.random()*40},uHot:{value:a.hot??1.5},uOp:{value:a.op??1},uLoop:{value:a.loop?1:0},uFogD:{value:c?.density??0},uFogC:{value:c?.color??new Ee(0)},uLit:{value:new W(1,1,1).multiplyScalar(a.lit??.5)}},vertexShader:ly,fragmentShader:cy,transparent:!0,depthWrite:!1,blending:ml,blendSrc:gl,blendDst:Bo}),h=new _t(this.quad,u);h.position.set(t,n,i),h.frustumCulled=!1,h.renderOrder=4,h.visible=!a.delay,this.root.add(h);let f={m:h,mt:u,t:a.from??0,dur:o,loop:!!a.loop,delay:a.delay??0,vx:a.v?.[0]??0,vy:a.v?.[1]??0,vz:a.v?.[2]??0,grow:a.grow??0,op:a.op??1,lit:a.lit??.5};return this.flips.push(f),f}light(e,t,n,i,s,o,a=!1){this.lums.push({x:e,y:t,z:n,r:i,c:new Ee(...s),t:0,dur:o,fl:a})}sparks(e,t,n,i,s,o=.6,a){let l=this.sp;for(let c=0;c<i;c++){let u=l.i++%Wr,h=Math.random()*6.283,f=Math.asin(Math.random()*2-1),d=s*(.25+Math.random()**2);l.p.set([e,t,n],u*3),l.v.set([Math.cos(h)*Math.cos(f)*d+(a?.[0]??0),Math.abs(Math.sin(f))*d*(.5+o)+(a?.[1]??0),Math.sin(h)*Math.cos(f)*d+(a?.[2]??0)],u*3),l.d[u]=.5+Math.random()*1.5,l.l[u]=1}}debris(e,t,n,i,s,o=.35,a){for(let l=0;l<i;l++){this.chips.length>=Hh*2.4&&this.chips.shift();let c=Math.random()*6.283,u=s*(.35+Math.random());this.chips.push({p:new W(e+Math.cos(c)*.4,t+Math.random()*.6,n+Math.sin(c)*.4),v:new W(Math.cos(c)*u+(a?.[0]??0),(.4+Math.random())*s*.75+(a?.[1]??0),Math.sin(c)*u+(a?.[2]??0)),r:new ri(Math.random()*6,Math.random()*6,0),w:new W((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14),s:o*(.25+Math.random()**2*1.3),k:Math.random()*3|0,rest:!1})}}boom(e,t,n,i=1,s={}){let o=2.6*(s.slow??1);if(this.flip("explosion",e,t,n,5.4*i,o,{hot:2.1,grow:.25,lit:.5}),this.flip("explosion",e+(Math.random()-.5)*2*i,t+.3*i,n+(Math.random()-.5)*i,3.6*i,o*.85,{hot:2.5,delay:.07,rot:(Math.random()-.5)*1.2,grow:.3,lit:.5}),s.dust!==!1)for(let l of[-1,1])this.flip("polvo",e+l*1.1*i,.02,n,5*i,o*1.7,{delay:.1,v:[l*.7,0,0],grow:.35,op:.7,lit:.3});this.sparks(e,t,n,Math.round(90*Math.min(1.6,i)),11*Math.sqrt(i),.8),s.debris!==!1&&this.debris(e,t,n,Math.round(16*Math.min(1.8,i)),6*Math.sqrt(i),.32*Math.sqrt(i)),this.light(e,t+1.1*i,n,3*i,[5.2,2.3,.7],1.9*(s.slow??1)),this.flare(e,t,n,1.4*i,.6*(s.slow??1)),s.shock!==!1&&this.wave(e,t,n,Math.min(1,i*.8)),this.flash={t:0,dur:.4,k:s.flash??.5};let a=this.g.cam.position;this.shake=Math.max(this.shake,Math.min(.09,.45*i/(4+Math.hypot(a.x-e,a.z-n))))}wave(e,t,n,i=1){this.shock={on:!0,p:new W(e,t,n),t:0,k:i*.75}}flare(e,t,n,i,s,o=[1,.62,.3]){let a=new Dt({uniforms:{uK:{value:i},uC:{value:new W(...o)}},transparent:!0,depthWrite:!1,depthTest:!0,blending:zn,vertexShader:"uniform float uK; varying vec2 q; void main(){ q=uv*2.-1.; vec4 v=modelViewMatrix*vec4(0.,0.,0.,1.); v.z+=.4; v.xy+=q*vec2(4.2,.9)*uK; gl_Position=projectionMatrix*v; }",fragmentShader:"uniform float uK; uniform vec3 uC; varying vec2 q; void main(){ float s=exp(-abs(q.y)*34.)*pow(max(0.,1.-abs(q.x)),2.6); vec2 p=q*vec2(4.2,.9); float h=exp(-length(p)*5.2); gl_FragColor=vec4((mix(uC,vec3(.45,.7,1.3),.55)*s*.9+uC*h*1.5)*min(1.5,uK),1.); }"}),l=new _t(this.quad,a);return l.position.set(e,t,n),l.frustumCulled=!1,l.renderOrder=7,l.userData={t:0,dur:s},this.root.add(l),this.flares.push({m:l,mt:a,k:i}),l}bolt(e,t,n=.03,i=.5){let o=[],a=[],l=e.clone(),c=t.clone().sub(e),u=new W,h=c.clone().cross(new W().subVectors(this.g.cam.position,e)).normalize();for(let p=0;p<=14;p++){let _=p/14,m=Math.sin(Math.PI*_)*i;u.copy(e).addScaledVector(c,_),u.x+=(Math.random()-.5)*m,u.y+=(Math.random()-.5)*m,u.z+=(Math.random()-.5)*m;let g=n*(.4+Math.random()*.8);if(o.push(u.x-h.x*g,u.y-h.y*g,u.z-h.z*g,u.x+h.x*g,u.y+h.y*g,u.z+h.z*g),p){let b=p*2;a.push(b-2,b-1,b+1,b-2,b+1,b)}}let f=new Gt;f.setAttribute("position",new wt(o,3)),f.setIndex(a);let d=new _t(f,this.boltM);d.frustumCulled=!1,d.renderOrder=5,this.root.add(d),this.bolts.push({m:d,t:.05+Math.random()*.09}),l.lerp(t,.5),this.light(l.x,l.y,l.z,1.6,[1.2,2.4,4],.12)}update(e,t=e){for(let a=this.flips.length-1;a>=0;a--){let l=this.flips[a];if(l.delay>0)if(l.delay-=e,l.delay<=0)l.m.visible=!0;else continue;l.t+=e;let c=l.t/l.dur;if(!l.loop&&c>=1){this.drop(l);continue}let u=l.mt.uniforms;u.uFr.value=l.loop?l.t/l.dur*64:(1-(1-c)**1.35)*63,u.uOp.value=l.op*(l.loop?Math.min(1,l.t*2+.2):Math.min(1,(1-c)*3));let h=1+l.grow*c;l.loop||l.m.scale.setScalar(h),l.m.position.x+=(l.vx*(1-c*.7)+this.wind.x)*e,l.m.position.y+=l.vy*e,l.m.position.z+=(l.vz*(1-c*.7)+this.wind.z)*e}let n=this.sp,i=!1;for(let a=0;a<Wr;a++)if(n.l[a]>0){i=!0;let l=a*3;n.l[a]-=e/n.d[a],n.v[l+1]+=this.gravity*e;let c=1-e*.9;n.v[l]*=c,n.v[l+1]*=c,n.v[l+2]*=c;for(let u=0;u<3;u++)n.p[l+u]+=n.v[l+u]*e;n.p[l+1]<.02&&n.v[l+1]<0&&(n.p[l+1]=.02,n.v[l+1]*=-.38,n.v[l]*=.6,n.v[l+2]*=.6)}if(i)for(let a of["iP","iV","iL"])this.sg.attributes[a].needsUpdate=!0;let s=[0,0,0];for(let a of this.chips){if(!a.rest){a.v.y+=this.gravity*e,a.p.addScaledVector(a.v,e),a.r.x+=a.w.x*e,a.r.y+=a.w.y*e,a.r.z+=a.w.z*e;let c=a.s*.22;a.p.y<c&&(a.p.y=c,Math.abs(a.v.y)<.9&&(a.rest=!0),a.v.y*=-.32,a.v.x*=.62,a.v.z*=.62,a.w.multiplyScalar(.55))}let l=s[a.k];if(!(l>=Hh||!this.chipM[a.k])){s[a.k]++,this.mx.compose(a.p,this.qt.setFromEuler(a.r),this.v3.setScalar(a.s));for(let c of this.chipM[a.k])c.setMatrixAt(l,this.mx)}}this.chipM.forEach((a,l)=>{for(let c of a)c.count=s[l],c.instanceMatrix.needsUpdate=!0});for(let a=this.lums.length-1;a>=0;a--){let l=this.lums[a];l.t+=e,l.t>l.dur&&this.lums.splice(a,1)}for(let a=this.flares.length-1;a>=0;a--){let l=this.flares[a],c=l.m.userData;c.t+=e;let u=c.t/c.dur;u>=1?(this.root.remove(l.m),l.mt.dispose(),this.flares.splice(a,1)):l.mt.uniforms.uK.value=l.k*(1-u)**1.5}for(let a=this.bolts.length-1;a>=0;a--){let l=this.bolts[a];l.t-=e,l.t<=0&&(this.root.remove(l.m),l.m.geometry.dispose(),this.bolts.splice(a,1))}let o=this.g.final?.uniforms;if(o){let a=o.uShock.value;if(this.shock.on){this.shock.t+=e;let c=this.shock.t,u=this.v3.copy(this.shock.p).project(this.g.cam);c>1.1||u.z>1?(this.shock.on=!1,a.w=0):a.set(u.x*.5+.5,u.y*.5+.5,c*1.25,this.shock.k*(1-c/1.1))}else a.w=0;this.flash.t+=t;let l=Math.max(0,1-this.flash.t/this.flash.dur);o.uFlash.value.set(1,.72,.42,this.flash.k*l*l)}this.shake=Math.max(0,this.shake-e*(.05+this.shake*1.6))}glows(){return this.lums.map(e=>{let t=e.t/e.dur,n=(e.fl?.8+.2*Math.sin(gt.uTime.value*19+e.x*3)*Math.sin(gt.uTime.value*11):1)*(e.dur>50?1:(1-t)**1.6);return{x:e.x,y:e.y,z:e.z,r:e.r,c:e.c.clone().multiplyScalar(n)}})}drop(e){this.root.remove(e.m),e.mt.dispose();let t=this.flips.indexOf(e);t>=0&&this.flips.splice(t,1)}clear(){for(let t of[...this.flips])this.drop(t);for(let t of this.flares)this.root.remove(t.m),t.mt.dispose();this.flares=[];for(let t of this.bolts)this.root.remove(t.m),t.m.geometry.dispose();this.bolts=[],this.chips=[];for(let t of this.chipM)for(let n of t)n.count=0;this.lums=[],this.sp.l.fill(0),this.sg.attributes.iL.needsUpdate=!0,this.shock.on=!1,this.flash.k=0,this.shake=0;let e=this.g.final?.uniforms;e&&(e.uShock.value.w=0,e.uFlash.value.w=0)}dispose(){this.clear(),this.g.scene.remove(this.root),this.tex.clear();for(let e of this.chipM)for(let t of e)t.geometry.dispose(),t.dispose();this.sg.dispose(),this.sm.dispose(),this.boltM.dispose(),this.quad.dispose()}};var Ac={0:"umbral",8:"farolero",16:"tunel"},Ws={umbral:["El Umbral","The Threshold"],farolero:["El que apaga las luces","The One Who Puts Out the Lights"],tunel:["Dos bocas","Two Ends"],casa:["Todos los que encontraron la puerta","Everyone Who Found the Door"]};function Gh(r,e,t){let n=e*t,i={...Mi[1],wall2:void 0,skirt:void 0,water:void 0,props:[],beasts:{},goal:"puertas",...r},s=new Uint8Array(n).fill(1);for(let o=1;o<t-1;o++)for(let a=1;a<e-1;a++)s[o*e+a]=0;return{def:i,index:-1,seed:1,w:e,h:t,solid:s,floor:new Float32Array(n),ceil:new Float32Array(n).fill(i.ceil?i.h:9),mat:new Uint8Array(n),block:new Uint8Array(n),lamps:[],props:[],objs:[],hides:[],boxes:[],cells:new Map,spawn:{x:e*xe/2,z:t*xe/2,ry:0},exit:{x:0,z:0,ry:0},beasts:[],code:"0000",reach:new Int32Array(n),houses:[]}}var Vh=(r,e,t,n={})=>({x:r,z:e,y:t,ry:0,on:!0,flick:!1,...n}),Nt=(r,e,t,n=0,i=1,s=0)=>({m:r,x:e,z:t,y:s,ry:n,s:i,tint:(e*7.3+t*3.1)%1});function Tp(r){let e=Gh({gen:"pillars",wall:"hormigon",floor:"suelo_hormigon",ceil:"metal",h:6.8,lamp:{m:"lampara_techo",gap:7,col:r?"#FF5A38":"#CFE3FF",k:r?.55:.85,dead:0,flick:0},amb:r?["#5A2416",.1]:["#3C4C62",.12],fog:r?["#1E0C07",.03]:["#0E141C",.02]},28,50);for(let t of[10,18,26,34,42])for(let n of[1,2,25,26])for(let i=0;i<2;i++)e.solid[(t+i)*e.w+n]=1;for(let t of[9.5,14.5,19.5,24.5])for(let n of[4.6,12.2])e.lamps.push(Vh(n,t,6.8,{on:!r||n<6==t>15,flick:r}));if(e.props.push(Nt("consola",3.9,14.2,.5),Nt("consola",12.9,14.2,-.5),Nt("consola",2.6,16.6,1.1),Nt("servidor",1.5,8.4,1.571),Nt("servidor",1.5,9.2,1.571),Nt("servidor",15.3,8.4,-1.571),Nt("servidor",15.3,9.2,-1.571),Nt("foco",4.6,9.2,.7+Math.PI),Nt("foco",12.2,9.2,-.7+Math.PI),Nt("bidon",14.9,18.4),Nt("bidon",14.4,19),Nt("cajas",1.7,20.2,1.571),Nt("palet",14.6,24.6,.3),Nt("cajas",14.9,13,-1.571),Nt("silla_oficina",4.6,15.4,2.8)),r)for(let t=0;t<26;t++){let n=t*2.4,i=2.6+t%7*1.05;e.props.push(Nt("cascote"+(1+t%3),8.4+Math.cos(n)*i,9+Math.abs(Math.sin(n))*i*1.6,n,.35+t*37%10/9))}return e}function uy(){let e=Gh({gen:"street",wall:"ladrillo",wall2:"seto",floor:"asfalto",ceil:null,h:3,lamp:{m:"farola",gap:13,col:"#FFC98A",k:1.7,dead:0,flick:0},amb:["#22314F",.13],fog:["#0B1222",.026]},46,108);for(let t=0;t<e.h;t++)for(let n=0;n<46;n++){let i=t*46+n;e.solid[i]?e.mat[i]=2:(n<15||n>30)&&(e.mat[i]=1)}for(let t=0;t<6;t++)for(let n of[0,1]){let i=n?35:3,s=4+t*17;for(let o=s;o<=s+10;o++)for(let a=i;a<=i+7;a++)o<e.h-2&&(e.solid[o*46+a]=1,e.mat[o*46+a]=0);if(s+10<e.h-2){e.houses.push({x0:i,z0:s,x1:i+7,z1:s+10});let o=(n?i:i+8)*xe,a=n?-Math.PI/2:Math.PI/2;e.props.push(Nt("puerta_madera",o,(s+3)*xe,a),Nt("banco",o+(n?-.6:.6),(s+7.5)*xe,a))}}for(let t=0;t<10;t++){let n=t%2?19.2:8.4,i=4+t*6.2;e.lamps.push(Vh(n,i,4.6))}e.props.push(Nt("coche",10.3,13,0),Nt("coche",17.2,22.5,Math.PI),Nt("coche",10.3,41,.05),Nt("coche",17.3,47,Math.PI));for(let t=0;t<9;t++)e.props.push(Nt("arbol",t%2?20.4:7.2,7+t*6.3,t,.9+t%3*.14));return e}function hy(){let r=Gh({gen:"pillars",wall:"azulejo",floor:"suelo_hormigon",ceil:"hormigon",h:4.2,lamp:{m:"fluorescente",gap:8,col:"#E4EEFF",k:.95,dead:0,flick:0},amb:["#33404F",.1],fog:["#10151C",.03]},14,124);for(let e=0;e<14;e++)r.lamps.push(Vh(4.2,3+e*5.2,4.2,{ry:Math.PI/2,flick:e%4===2}));return r.props.push(Nt("banco",1.2,20,1.571),Nt("banco",1.2,33,1.571),Nt("bidon",7.2,27),Nt("cajas",7.3,41,-1.571),Nt("carrito",1.6,45,.7)),r}function Ap(r,e){return r==="sala"?Tp(!1):r==="ruina"?Tp(!0):r==="calle"?uy():r==="tunel"?hy():Qo(0,e)}var sn=(r,e,t)=>new W(r,e,t),li=r=>{let e=new W;return()=>r().face(e)},Ec=(r,e)=>Object.assign(e,{set:r}),Me=8.4,Zn=2.75,Pt=5,Ep=(r,e)=>r.each.push(t=>{if(Math.random()<t*e()){let n=Math.random()*6.28,i=sn(Me+Math.cos(n)*2.5,Zn+Math.sin(n)*2.5,Pt+.3),s=Math.random()<.55;r.vfx.bolt(i,s?sn(Me+(Math.random()-.5)*11,Math.random()<.7?0:6,Pt+2+Math.random()*6):sn(Me+Math.cos(n+1)*2.4,Zn+Math.sin(n+1)*2.4,Pt+.4),.028,.7),s&&r.vfx.sparks(i.x,i.y,i.z,9,5),r.snd.zap(.35)}}),Wh={umbral:Ec("sala",(r,e)=>{let t,n,i=0,s=()=>t,o=()=>n,a=()=>sn(Me,Zn,Pt),l=()=>{e.wide={p:[Me,4.2,8.2],l:[Me,1,14],c:"#9FDCFF",i:60,rp:[3,5.5,22],rc:"#FFD9A8",ri:34}};r.at(0,()=>{e.prop("umbral",Me,0,Pt),e.makePortal(Me,Zn,Pt,2.42,.55),t=e.actor("nora",7.5,12.6,Math.PI+.1),n=e.actor("bruno",9.5,13.1,Math.PI-.12,"cruzado"),e.talk={nora:t,bruno:n},t.look=a,n.look=a,Ep(e,()=>i),e.lums.push({x:3.9,y:1.3,z:14.6,r:.5,c:new Ee(.3,1,.7)},{x:12.9,y:1.3,z:14.6,r:.5,c:new Ee(.3,1,.7)}),e.snd.rumble(.22,2),e.snd.pad([55,82.4,110,164.8],11,.5),l()}),r.shot((h,f)=>(l(),Fn([Me+2.6,5.4,25.5],[Me+.5,2.2,18.6],[Me,2.2,Pt],[Me,2.3,Pt],42,38,{dof:.1})(h,f))).wait(1.3).at(.4,()=>{e.portal.to=.92,e.snd.riser(3.4,.25)}).say("u1",.7),r.at(0,()=>{e.key={c:"#A8DCFF",i:15,a:.7,h:.5},e.rim={c:"#FFC98A",i:24},n.look=()=>sn(Me-1,2.5,Pt),n.feel({fruncir:.35,cejas:.15})}).shot(e.close(o,.42,1.25,{push:.18,side:-.12,fov:27,h:-.03})).wait(.35).say("u2",.4).at(-1.3,()=>{n.look=li(s)}),r.at(0,()=>{t.look=li(o),n.look=li(s),t.anim("hablar").feel({ancho:.28,cejas:.2})}).shot(e.close(s,-.5,1.15,{push:.12,side:.1,fov:27,drift:-.1})).wait(.2).say("u3",.3).at(-1,()=>{t.look=a}),r.at(0,()=>{e.portal.mTo=.45,e.portal.to=1,i=3,e.flick=h=>.65+.35*Math.sign(Math.sin(h*17)+Math.sin(h*7.1)),e.powTo=.8,e.snd.rumble(.6),e.vfx.shake=.012,e.snd.clank(.9)}).shot((h,f)=>(e.wide={p:[Me-5,1.2,10],l:[Me,3,Pt],c:"#FFD0A0",i:30},Fn([Me-2.7,.55,10.8],[Me-1.7,.7,8.6],[Me+.2,2.7,Pt],[Me,2.9,Pt],50,46,{roll:.05,dof:.12})(h,f))).wait(.5).say("u4",.35),r.at(0,()=>{t.anim("radio").feel({fruncir:.6,cejas:.1}),e.portal.mTo=.7,e.key.c="#FFD3A0",e.snd.pulse(26,.24,55,.5)}).shot(e.close(s,.35,1,{push:.22,side:-.08,fov:28,roll:-.03})).wait(.15).say("u5",.15).at(-1.1,()=>t.anim("tenso",1,.2).feel({fruncir:.8,grito:.7})),r.at(0,()=>{i=11,e.snd.siren(!0),e.snd.rumble(1),e.portal.mTo=1,e.portal.to=1.25,e.powTo=.35,n.anim("tenso"),e.each.push(h=>{e.vfx.shake=Math.max(e.vfx.shake,.009),Math.random()<h*2&&e.vfx.flip("polvo",3+Math.random()*11,5.6,7+Math.random()*8,1.6,2,{v:[0,-1.8,0],op:.5,lit:.4})}),e.lums.push({x:2,y:4.5,z:15,r:2,c:new Ee(3,.25,.12),fl:1},{x:14.8,y:4.5,z:15,r:2,c:new Ee(3,.25,.12),fl:1})}).shot((h,f)=>(e.wide={p:[Me,3.4,7.2],l:[Me,1.2,13],c:"#FFB060",i:80,rp:[2,5,18],rc:"#FF4A2A",ri:40},Fn([Me+.4,.75,17.6],[Me-.3,.95,16.4],[Me,1.9,Pt],[Me,2.2,Pt],44,48,{roll:.04,dof:.1})(h,f))).wait(.1).say("u6",.1),r.at(0,()=>{n.look=li(s),n.yaw=Math.PI+.9,n.feel({fruncir:.9,grito:1}).loud=1.35,e.key={c:"#FFB878",i:20,a:-.6,h:.3},e.rim={c:"#FF5A30",i:40}}).shot(e.close(o,.25,.95,{push:.2,fov:32,roll:.07})).wait(.12).say("u7",.05).at(-.25,()=>{e.snd.riser(.9,.7),t.anim("cubrirse",1.3,.1),n.anim("cubrirse",1.3,.1),t.look=n.look=null,e.portal.to=2.6});let c=r.t+.45;r.shot((h,f)=>{e.wide={p:[Me,3,6.4],l:[Me,1,13],c:"#FFA850",i:120,rp:[Me+4,3,18],rc:"#7FC4FF",ri:22};let d=Xr(f);return{p:[Me+2.6-d*.8,.45+d*.3,20.6+d*.6],l:[Me-.1,2.1+d*.3,9],fov:47,roll:-.05+d*.09,dof:.06}}),r.at(.45,()=>{e.portal.to=.01,i=0,e.snd.siren(!1),e.snd.boom(1.3),e.vfx.boom(Me,Zn-.3,Pt+.7,2.1,{flash:.6,slow:1.1}),e.vfx.debris(Me,2.5,Pt+1,30,9,.6,[0,1,7]),e.vfx.sparks(Me,Zn,Pt+1,200,16,.5,[0,0,5]),e.slowTo=.2}).at(.62,()=>{t.anim("salir_volando",1,.06),n.anim("salir_volando",.9,.06);for(let[h,f]of[[t,-.7],[n,.8]]){let d=5.4;e.each.push(p=>{d<=0||(h.x+=f*p*1.4,h.z+=d*p,d-=p*5.5)})}}).at(.9,()=>{e.snd.muffle(!0),e.snd.tinnitus(6),e.vfx.boom(Me-3.4,1.4,Pt+3,1.3,{flash:.15,shock:!1}),e.vfx.boom(Me+3.6,1.2,Pt+4,1.4,{flash:.15,shock:!1})}).wait(3.6).at(-.5,()=>{e.slowTo=.85}),r.shot((h,f)=>(e.wide={p:[Me,3,9],l:[Me,1.5,16],c:"#FFA850",i:100},Fn([Me,1.2,22.5],[Me,1.5,24],[Me,2,8],[Me,2.2,8],46,58,{roll:.06,dof:.05})(h,f))).at(0,()=>{e.vfx.boom(Me,2.2,11.5,2.4,{flash:.3}),e.snd.boom(1)}).at(.4,()=>{e.vfx.boom(Me-.4,2,16.5,2.9,{flash:.5,shock:!1}),e.snd.boom(1.2),e.fadeSp=1.5,e.fadeTo=0}).wait(1.6),r.at(0,()=>{e.snd.rumble(0,.5),e.snd.siren(!1),e.slow=e.slowTo=1,e.flick=()=>1,e.powTo=1,e.swap("ambar",()=>{e.fadeSp=.7})}).wait(.8).at(.2,()=>e.snd.muffle(!1)).say("u8",.3).barrier().wait(.1);let u=()=>e.map.spawn;r.at(0,()=>{e.fade=0,e.fadeTo=1,e.vfx.clear(),e.lums=[],e.snd.hit(.9),e.snd.n({f:120,dur:9,v:.05,tone:"sawtooth",q:600,att:1,flat:!0}),e.snd.pad([110,164.8,220,277.2],10,.45),e.wide={p:[u().x,2.4,u().z],l:[u().x,0,u().z],c:"#FFE9A6",i:2}}).shot((h,f)=>{let d=u(),p=Xr(Math.min(1,f*1.5)),_=Math.sin(d.ry),m=Math.cos(d.ry);return{p:[d.x-_*.2,.16+1.42*Xr(Math.max(0,f*1.5-.5)),d.z-m*.2],l:[d.x+_*5,.5+p*1,d.z+m*5],fov:62-p*4,roll:1.25*(1-p)+Math.sin(h*1.2)*.02,dof:.35*(1-p)}}),r.at(.9,()=>{e.fadeSp=5,e.fadeTo=.1}).at(1.15,()=>{e.fadeTo=1}).at(1.8,()=>{e.fadeTo=.2}).at(2,()=>{e.fadeSp=2,e.fadeTo=1}).wait(1.6).say("u9",.2).at(0,()=>{e.title("TRASFONDO",r.lang==="es"?"Siempre hay una salida":"There is always a way out"),e.snd.braam(55,3.6,.8),e.fadeSp=.5,e.fadeTo=.35}).wait(3.2).at(0,()=>{e.untitle(),e.fadeSp=1.4,e.fadeTo=0}).wait(1)}),farolero:Ec("calle",(r,e)=>{let t,n,i,s=null,o=null,a=()=>t,l=()=>n,c=()=>i,u=13.8,h=d=>{e.wide={p:[u-6,9,d-7],l:[u,1,d],c:"#8FB4FF",i:30,rp:[u+3,5,d+9],rc:"#FFC27A",ri:34}},f=(d,p)=>{e.cutTo=d,e.snd.clank(.9),e.snd.hit(.4),e.vfx.sparks(p%2?19:8.6,4.5,p,26,4,.2)};r.at(0,()=>{e.cut=e.cutTo=70,t=e.actor("nora",u-.7,31,Math.PI),n=e.actor("bruno",u+.7,31.8,Math.PI),i=e.actor("farolero",u,52,Math.PI).show(!1),e.talk={nora:t,bruno:n,farolero:i},t.go(u-.7,14,1.25),n.go(u+.7,14.8,1.25),o=e.prop("coche",16.4,0,28.4,Math.PI-.1),e.snd.rumble(.12,2),e.snd.pad([73.4,110,146.8,174.6],12,.4),e.snd.steps(20,.5,.22,.4)}),r.shot((d,p)=>(h(27),Fn([u+3.4,6.2,11],[u+1.6,2.6,16],[u,1.5,34],[u,1.5,32],44,38,{dof:.1})(d,p))).wait(2.6).at(0,()=>f(56,53.6)).wait(1.1).at(0,()=>{f(50,47.4),t.look=()=>sn(u-4,2,60)}).wait(.9),r.at(0,()=>{t.to=n.to=null,t.anim("tenso"),n.anim("quieto"),t.look=()=>sn(u+2,3,50),t.feel({cejas:.5,fruncir:.2}),e.key={c:"#A9C4FF",i:9,a:.8,h:.6},e.rim={c:"#FFB765",i:34}}).shot(e.close(a,-.55,1.2,{push:.15,side:.1,fov:27})).wait(.2).say("f1",.3),r.at(0,()=>{f(43,41.2),n.look=li(a),n.feel({fruncir:.55})}).shot(e.close(l,.5,1.15,{push:.12,side:-.1,fov:27})).wait(.35).say("f2",.3).at(-.4,()=>{t.yaw=0,n.yaw=.1}),r.at(0,()=>{t.look=n.look=li(c),i.show(!0).put(u,44,Math.PI).go(u,33.5,.75,"quieto","andar"),e.darkFrom=i,e.snd.rumble(.35,2),e.snd.braam(41,4,.6),e.lums.push({x:u+.5,y:1.5,z:43.6,r:1.3,c:new Ee(3,1.5,.35),fl:.2});let d=e.lums[0];e.each.push(()=>{d.z=i.z-.5,d.x=i.x+.4})}).shot((d,p)=>{let _=t.z;return e.wide={p:[u-4,5,_+3],l:[u,1.4,_],c:"#8FB4FF",i:26,rp:[u,3.4,46],rc:"#FFB04A",ri:130},Fn([u+.25,1.35,_-3.2],[u+.1,1.5,_-2.2],[u,1.7,_+8],[u,1.6,_+12],38,30,{focus:16,dof:.35})(d,p)}).wait(1.5).say("f3",.4),r.at(0,()=>{t.anim("tenso").feel({cejas:.7,fruncir:.35}),e.key={c:"#A9C4FF",i:8,a:.9,h:.5},e.rim={c:"#6F93D8",i:22}}).shot(e.close(a,.3,.92,{push:.1,fov:27,side:.05})).wait(.3).say("f4",.45),r.at(0,()=>{e.key={c:"#FFB04A",i:9,a:.35,h:-.7},e.rim={c:"#5E86D6",i:30},f(33,35)}).shot(e.close(c,.22,2.5,{push:.9,h:-.55,fov:30,roll:.04,dof:.4})).wait(.4).say("f5",.35).at(-1.6,()=>f(27,28.8)),r.at(0,()=>{s=e.attach(n,"manoD","carga",[0,.09,0],.62),n.anim("detonador"),n.look=li(a),n.feel({ancho:.35,cejas:.35}),e.key={c:"#FFD0A0",i:13,a:.7,h:.5},e.rim={c:"#FF9A4A",i:30},e.snd.pulse(18,.27,49,.55)}).shot(e.close(l,.3,1.2,{push:.2,fov:28,side:-.08,ly:-.08})).wait(.2).say("f6",.1),r.at(0,()=>{n.look=null,n.anim("lanzar",1.1,.12);let d=t.z;t.look=null,t.yaw=Math.PI,t.go(u-.8,d-24,5)}).at(.78,()=>{s?.removeFromParent();let d=n.face(sn(0,0,0)),p=e.prop("carga",d.x+.3,d.y+.2,d.z,1),_=sn(1.4,5.4,9.5),m=!0;e.snd.n({f:900,to:300,dur:.4,v:.3}),e.each.push(g=>{m&&(_.y-=11*g,p.position.addScaledVector(_,g),p.rotation.x+=g*9,p.rotation.z+=g*5,p.position.y<.08&&(p.position.y=.08,m=!1,e.snd.clank(.5)))})}).at(1,()=>{n.anim("correr",1.1,.15),n.yaw=Math.PI,n.go(u+.8,n.z-24,5)}).shot((d,p)=>(e.wide={p:[u-5,4,22],l:[u,1,29],c:"#8FB4FF",i:40,rp:[u,3,39],rc:"#FFB04A",ri:70},{p:[u+3.2,1+p*.3,n.z-1.9],l:[u+.2,1.5,n.z+4.5],fov:46,roll:.03,dof:.1})).wait(1.5),r.shot(d=>{let p=t.z;return e.wide={p:[u-3,3,p-4],l:[u,1.2,p+1],c:"#A9C4FF",i:34,rp:[u+1,2.4,p+8],rc:"#FF8A3A",ri:150},{p:[u-.2+Math.sin(d*2)*.1,.78,p-3.1-d*.25],l:[u,1.45,p+4],fov:44,roll:Math.sin(d*3)*.02,focus:3.3,dof:.14}}).at(0,()=>{e.snd.steps(9,.19,.7),t.feel({grito:.9,cejas:.5}).loud=1.4,t.line="f7"}).say("f7",.05).at(0,()=>{e.slowTo=.22;let d=i.z-1.2;e.snd.boom(1.4),e.vfx.boom(u+.6,2.2,d,4.2,{flash:.75,slow:1.1}),e.vfx.flip("explosion",u-2.6,4,d+1.5,16,3.4,{delay:.06,hot:1.9,grow:.3}),e.vfx.sparks(u,1.4,d,240,17,1),e.vfx.debris(u,.6,d-1,26,8,.4,[0,2,-5]),e.darkFrom=null,i.show(!1),e.lums.length=0;let p=o,_=7.4;e.each.push(m=>{_<-40||(_-=9.8*m,p.position.y+=_*m,p.position.z-=3.2*m,p.position.x+=.9*m,p.rotation.x+=2.1*m,p.rotation.z+=1.1*m,p.position.y<.2&&_<0&&(_=-99,p.position.y=.5,e.snd.boom(.6),e.vfx.shake=.03,e.vfx.sparks(p.position.x,.4,p.position.z,70,9)))})}).at(.25,()=>e.snd.muffle(!0)).at(1,()=>{e.vfx.boom(15.9,2,27.5,3,{flash:.3,slow:1.1}),e.snd.boom(1)}).wait(2.7).at(-.35,()=>{e.slowTo=1,e.snd.muffle(!1)}),r.shot((d,p)=>{let _=t.z;return e.wide={p:[u-6,5,_-5],l:[u,1,_+4],c:"#A9C4FF",i:40,rp:[u,3,30],rc:"#FF8A3A",ri:160},Fn([u+2.4,.9,9.5],[u+1.7,2.1,7.6],[u-.4,1.9,24],[u-.4,2.6,27],46,42,{dof:.06})(d,p)}).at(0,()=>{for(let[d,p,_]of[[u,30,3.4],[u+2.6,28,2.4],[u-2.8,32,2.8],[u-1,27,1.7],[u+3.4,33,3]])e.fire(d,0,p,_);e.snd.rumble(.4)}).at(.6,()=>{e.vfx.boom(u-3,1.2,31,1.6,{flash:.2,shock:!1}),e.snd.boom(.8)}).wait(2.2),r.at(0,()=>{t.show(!1),n.show(!1),i.show(!0).put(u,32,Math.PI).go(u,20,.7,"quieto","andar"),e.snd.rumble(.3),e.snd.braam(36.7,4.5,.8),e.cutTo=5,e.lums.push({x:u,y:1.5,z:32,r:.8,c:new Ee(2.4,1.1,.2)});let d=e.lums[0];e.each.push(()=>{d.z=i.z-.5})}).shot((d,p)=>(e.wide={p:[u,3,36],l:[u,1.4,28],c:"#FF7A2E",i:160,rp:[u-5,3,22],rc:"#5E86D6",ri:12},Fn([u-.4,.5,21.5],[u-.2,.45,23],[u,1.9,32],[u,2,32],32,28,{focus:9,dof:.3})(d,p))).wait(3.1).at(0,()=>{e.fadeSp=6,e.fadeTo=0,e.snd.clank(1),e.snd.rumble(0,.2)}).wait(1.1)}),tunel:Ec("tunel",(r,e)=>{let t,n,i=[],s=()=>t,o=()=>n,l=(u,h)=>i.forEach((f,d)=>{f.a.show(!0).put(4.2+d*37%50/10-2.5,u+f.o,Math.PI).go(f.a.x*.9+.42000000000000004,u+f.o-60,h*(.92+d%5*.04),"quieto","correr")});r.at(0,()=>{t=e.actor("nora",4.2-.6,44,Math.PI,"correr"),n=e.actor("bruno",4.2+.7,45.4,Math.PI,"correr"),e.talk={nora:t,bruno:n};for(let u=0;u<13;u++){let h=e.actor(u%4===3?"reptador":"rondador",4.2,60+u,Math.PI,"correr");i.push({a:h,o:u%13*.85+u*7%3*.3})}t.go(4.2-.6,12,4.7),n.go(4.2+.7,13.4,4.7),l(53,4.9),e.snd.rumble(.5),e.snd.pulse(60,.21,49,.6),e.snd.steps(34,.17,.55),e.flick=u=>.5+.5*Math.abs(Math.sin(u*13)*Math.sin(u*5));for(let u=0;u<12;u++)e.snd.n({f:300+u*40,to:190,q:6,dur:.9,v:.35,at:.3+u*.6,wet:.7})}),r.shot(u=>{let h=t.z;return e.wide={p:[4.2-1.5,3.2,h-4.5],l:[4.2,1.3,h+1],c:"#DCE8FF",i:38,rp:[4.2,3.4,h+7],rc:"#8FB4FF",ri:70},{p:[4.2+.3+Math.sin(u*1.7)*.2,.62,h-3.3],l:[4.2,1.4,h+5],fov:46,roll:Math.sin(u*2.3)*.03,focus:3.5,dof:.12}}).wait(1.1).at(0,()=>{t.loud=1.3,t.feel({fruncir:.7,grito:.6})}).say("t1",.2),r.at(0,()=>{for(let u of i)u.a.show(!1);t.put(4.2-.7,15.6,0).anim("tenso",1,0),n.put(4.2+.5,17.4,Math.PI-.3).anim("quieto",1,0),t.look=li(o),n.look=()=>sn(4.2-1,4.4,20),n.feel({fruncir:.4,triste:.15}),e.key={c:"#E6EEFF",i:13,a:.75,h:.8},e.rim={c:"#8FB4FF",i:26},e.powTo=.8,e.snd.pad([65.4,98,130.8,155.6],14,.4)}).shot(e.close(o,.55,1.25,{push:.15,side:-.1,fov:28})).wait(.5).at(.3,()=>{n.look=li(s)}).say("t2",.3),r.at(0,()=>{t.feel({cejas:.5,triste:.45,fruncir:.35}),t.anim("quieto")}).shot(e.close(s,-.35,1,{push:.12,side:.08,fov:27})).wait(.15).say("t3",.4),r.at(0,()=>{e.attach(n,"manoD","carga",[0,.09,0],.5),n.anim("detonador"),n.feel({ancho:.35,triste:.35,cejas:.25}),n.yaw=Math.PI-.15,e.lums.push({x:n.x-.2,y:1.25,z:n.z-.4,r:.45,c:new Ee(2.2,.15,.08),fl:.7}),e.key={c:"#FFE2C0",i:13,a:.6,h:.5},e.snd.piano([[0,261.6],[.9,311.1],[1.8,392],[2.9,349.2],[3.9,311.1]],.45)}).shot(e.close(o,.12,1.15,{push:.32,fov:27})).wait(.45).say("t4",.45),r.at(0,()=>{n.yaw=0,n.look=null,n.go(4.2+.4,28,1.3),t.loud=1.45,t.anim("senalar",1,.15).feel({grito:1,triste:.7,cejas:.6}),t.look=li(o),e.snd.muffle(!1)}).shot(e.close(s,.18,.85,{push:-.35,fov:30,roll:-.05})).wait(.1).say("t5",.3),r.at(0,()=>{n.put(4.2+.1,22.5,0),n.go(4.2+.1,29,1.15),l(43,3.4),e.powTo=.55,e.snd.rumble(.6),e.snd.riser(6.2,.6)}).shot((u,h)=>(e.wide={p:[4.2-1,3.3,n.z-3],l:[4.2,1.4,n.z],c:"#BBD0FF",i:26,rp:[4.2,2.6,n.z+11],rc:"#DCE8FF",ri:46},Fn([4.2-.5,.9,19],[4.2-.3,1.1,21.4],[4.2+.1,1.5,30],[4.2+.1,1.5,32],40,34,{focus:4.5,dof:.12})(u,h))).wait(2.4),r.at(0,()=>{n.to=null,n.anim("detonador",1,.2),n.feel({ancho:.5,triste:.2,parpado:.08}),n.look=()=>sn(4.2,1.7,60),e.key={c:"#FFE2C0",i:14,a:-.7,h:.4},e.rim={c:"#BBD0FF",i:40}}).shot(e.close(o,-.35,1,{push:.18,fov:26,side:.06})).wait(.4).say("t6",.35).at(0,()=>{for(let u=0;u<3;u++)e.snd.n({f:1760,dur:.08,v:.25,tone:"sine",at:u*.17});n.feel({ancho:.5,parpado:1})}).wait(.62);let c=[40,35,30,25.5,21.5];r.at(0,()=>{n.show(!1),t.show(!0).put(4.2-.1,15,Math.PI).go(4.2-.1,0,5),t.look=null,t.feel({grito:.8,cejas:.6}),e.lums.length=0,e.snd.rumble(1),e.powTo=.3;for(let u of i)u.a.show(!1)}),c.forEach((u,h)=>r.at(.05+h*.27,()=>{e.vfx.boom(4.2+(h%2?.9:-.9),1.7,u,1.75+h*.12,{flash:.25+h*.1,slow:1.15,shock:h===4}),e.snd.boom(.7+h*.13),e.vfx.flip("explosion",4.2,2.3,u-1,7.5,2.7,{hot:2,grow:.3,delay:.05})})),r.at(.9,()=>{e.slowTo=.24}).at(1.45,()=>{e.snd.muffle(!0),e.snd.tinnitus(7),t.to=null,t.anim("salir_volando",1,.08);let u=6;e.each.push(h=>{u<=0||(t.z-=u*h,u-=h*6)}),t.yaw=0,t.a.yaw=0}).at(2,()=>{e.vfx.flip("explosion",4.2,2,17.5,10,3.2,{hot:2.2,grow:.35}),e.vfx.sparks(4.2,1.6,17,220,13,.5,[0,0,-7]),e.vfx.debris(4.2,1,18,24,6,.45,[0,1,-7]),e.vfx.light(4.2,2,15,5,[9,4,1.2],2)}),r.shot(u=>{let h=Math.max(4.6,t.z);return e.wide={p:[4.2-1.6,3.2,h-4],l:[4.2,1.2,h+1],c:"#DCE8FF",i:30,rp:[4.2,2.8,h+7],rc:"#FF8A3A",ri:170},{p:[4.2+.7,.7,h-3.6],l:[4.2-.05,1.45,h+5],fov:48+u*1.5,roll:Math.sin(u*2)*.03,focus:3.8,dof:.08}}).wait(4.6).at(-.8,()=>{e.fadeSp=1.6,e.fadeTo=0}).wait(.9),r.at(0,()=>{e.slow=e.slowTo=1,e.vfx.clear(),e.snd.rumble(.08,2),e.fadeSp=.6,e.fadeTo=1,e.powTo=.45,e.flick=u=>.4+.3*Math.sign(Math.sin(u*9)+Math.sin(u*4.3));for(let u=0;u<64;u++){let h=u*17%40/40,f=.7+u*29%70/10,d=u*53%100/100*(.15+3.2*h);e.prop("cascote"+(1+u%3),f,d-.1,14.3+4*h,u,.7+h*1.5+u*13%9/14).rotation.x=u%2?.5*h:-.7*h}for(let[u,h]of[[1.6,.9],[6.6,1.2],[4.8,.6]])e.fire(u,0,12.9,h);t.put(4.2-.3,9.2,0).anim("carga",.5,0),t.look=()=>sn(4.2,1.2,15),t.feel({triste:1,cejas:.5,parpado:.15}),e.snd.piano([[.2,261.6],[1.4,311.1],[2.6,392],[4,466.2],[5.4,392],[6.6,311.1],[8,261.6]],.55),e.snd.pad([65.4,98,155.6],10,.35)}).at(.5,()=>{e.snd.muffle(!1);for(let u of[2.2,5.8])e.vfx.flip("polvo",u,0,13.4,4.4,7,{op:.6,grow:.3,lit:.45})}),r.shot((u,h)=>(e.wide={p:[4.2+1,3.4,7],l:[4.2,1,11],c:"#C8D8FF",i:20,rp:[4.2-2,1.4,13],rc:"#FF9A4A",ri:60},Fn([4.2+.9,1.9,4.6],[4.2+.5,1.5,5.8],[4.2,1,14],[4.2,1,14],42,38,{dof:.1})(u,h))).wait(3.2),r.at(0,()=>{e.key={c:"#FFB878",i:10,a:.75,h:.1},e.rim={c:"#9FC0FF",i:22}}).shot(e.close(s,.4,.95,{push:.16,fov:26,side:-.05})).wait(1.1).say("t7",1.1).at(-.9,()=>{t.feel({triste:.8,cejas:.3,parpado:1}),e.fadeSp=.8,e.fadeTo=0}).wait(.5)}),casa:Ec("ruina",(r,e)=>{let t,n=null,i,s=6,o=()=>t,a=()=>i,l=()=>sn(Me,Zn,Pt);r.at(0,()=>{e.prop("umbral",Me,0,Pt);let u=e.makePortal(Me,Zn,Pt,2.42,.9);u.mTo=.25,i=e.actor("farolero",Me+.4,26,Math.PI).show(!1),t=e.actor("nora",Me-.4,23,Math.PI,"correr"),e.talk={nora:t,farolero:i},t.go(Me-.4,13,4.3,"tenso"),t.look=l,Ep(e,()=>s);for(let[h,f,d]of[[2.4,9,2.6],[14.2,10.4,3],[1.9,15.6,2],[14.7,17.6,2.4],[5,7.6,1.5],[12,7.2,1.7],[3,21.5,1.8]])e.fire(h,0,f,d);e.snd.rumble(.7),e.snd.siren(!0),e.snd.pulse(40,.24,55,.6),e.snd.steps(14,.18,.5),e.flick=h=>.55+.45*Math.sin(h*8)*Math.sin(h*3.1),e.each.push(h=>{Math.random()<h*1.6&&e.vfx.debris(3+Math.random()*11,6,8+Math.random()*12,2,1.2,.35,[0,-2,0]),Math.random()<h*5&&e.vfx.sparks(Math.random()*14+1.5,5.5*Math.random(),7+Math.random()*12,5,3)})});let c=()=>{e.wide={p:[Me+1,4,8],l:[Me,1.2,14],c:"#BFE6FF",i:60,rp:[3,3,20],rc:"#FF7A2E",ri:90}};r.shot((u,h)=>(c(),Fn([Me+4.8,.8,19.5],[Me+3.4,1.1,18],[Me-.6,1.9,10],[Me-.2,2.2,8],50,46,{roll:-.04,dof:.08})(u,h))).wait(.9).say("c1",.2),r.at(0,()=>{t.put(Me-.4,12.6,.35).anim("senalar",1,0),t.look=()=>sn(Me+1,1.6,17),t.loud=1.35,t.feel({grito:.8,fruncir:.6}),e.key={c:"#FFC890",i:16,a:.7,h:.4},e.rim={c:"#8FD8FF",i:60}}).shot(e.close(o,.2,1.3,{push:.2,fov:31,roll:.04,side:.06})).wait(.15).say("c2",.3),r.at(0,()=>{e.snd.siren(!1),e.snd.rumble(.35),e.snd.braam(41,4,.7),e.powTo=.35,i.show(!0).put(Me+.6,24,Math.PI).go(Me+.4,19,.7,"quieto","andar"),e.darkFrom=i,t.look=li(a),e.lums.push({x:Me+.9,y:1.5,z:23,r:1.1,c:new Ee(2.6,1.2,.25),fl:.2});let u=e.lums[0];e.each.push(()=>{u.x=i.x+.4,u.z=i.z-.5}),e.key={c:"#FFB04A",i:10,a:.4,h:-.6},e.rim={c:"#FF6A2E",i:46}}).shot(e.close(a,-.2,3.1,{push:.8,h:-.6,fov:34,dof:.35})).wait(.7).say("c3",.6),r.at(0,()=>{t.anim("quieto").feel({fruncir:.3,ancho:.3,triste:.15}).loud=1,t.yaw=.15,e.attach(t,"manoD","baliza",[0,.08,0],1.4),e.key={c:"#FFD0A0",i:13,a:.65,h:.35},e.rim={c:"#8FD8FF",i:60},e.snd.pad([110,164.8,220,261.6],8,.5)}).shot(e.close(o,-.3,1,{push:.22,fov:26,side:.05})).wait(.4).say("c4",.35),r.at(0,()=>{t.look=null,t.anim("lanzar",1.15,.1),s=22,e.portal.to=1.7,e.portal.mTo=.1,e.snd.riser(4.4,.9),e.snd.rumble(1,2),e.snd.pulse(20,.21,65,.7)}).at(.72,()=>{let u=e.prop("baliza",t.x+.3,1.9,t.z+.3,0,1.4),h=sn(.5,3.4,5.6),f={x:0,y:0,z:0,r:1.2,c:new Ee(.7,3,1.1)};e.lums.push(f),e.each.push(d=>{(u.position.y>.1||h.y>0)&&(h.y-=9*d,u.position.addScaledVector(h,d),u.rotation.x+=d*8),f.x=u.position.x,f.y=u.position.y+.2,f.z=u.position.z})}).shot((u,h)=>(e.wide={p:[Me-2,4,9],l:[Me,1.2,15],c:"#CFEFFF",i:80,rp:[Me,3,24],rc:"#FFB04A",ri:60},Fn([Me-2.8,1.1,10.2],[Me-2.2,1.3,9.6],[Me+.4,1.7,17],[Me+.4,1.7,18],48,44,{roll:.03,dof:.06})(u,h))).wait(1.9),r.at(0,()=>{t.go(Me,6.4,5),t.feel({grito:.6,cejas:.5}),e.snd.steps(9,.17,.6)}).shot(u=>{let h=t.z;return e.wide={p:[Me,3.2,h-5],l:[Me,1.3,h+1],c:"#CFEFFF",i:110,rp:[Me+1,3,h+7],rc:"#FF8A3A",ri:110},{p:[Me+1.7,.75,h-2.7],l:[Me+.2,1.5,h+3],fov:48,roll:-.05+u*.03,focus:3,dof:.1}}).wait(.75),r.at(0,()=>{i.anim("correr",.8),i.go(Me+.2,12.5,2.4,"quieto","andar"),i.look=l;let u=1;e.each.push(h=>{e.portal.to>2&&(u=Math.max(.02,u-h*1.1),i.a.root.scale.set(u**.4,1+(1-u)*.5,u**.4),e.vfx.sparks(i.x,1.6,i.z,6,4,.6,[0,2,-7]),e.vfx.bolt(sn(Me,Zn,Pt+.4),sn(i.x,1.7,i.z),.05,1))}),e.key={c:"#CFEFFF",i:40,a:.1,h:.6}}).at(.45,()=>{e.portal.to=3,e.snd.hit(1.2),e.vfx.gravity=1.5,e.vfx.wind.z=-3}).shot(e.close(a,.1,2.7,{push:.6,h:-.35,fov:38,roll:-.06,dof:.25})).wait(1.7),r.shot((u,h)=>(e.wide={p:[Me,3,8],l:[Me,1.4,14],c:"#CFEFFF",i:160,rp:[Me,3,24],rc:"#FF8A3A",ri:60},{p:[Me+.6,1.6,21-h*1.2],l:[Me,2.5,Pt],fov:44-h*12,roll:h*.12,dof:.04})).at(0,()=>{e.slowTo=.5,i.show(!1),e.darkFrom=null,e.lums.length=0,e.snd.muffle(!0)}).at(.75,()=>{e.vfx.gravity=-9.8,e.vfx.wind.z=0,e.portal.to=.01,e.portal.k=.3,s=0,e.snd.muffle(!1),e.snd.boom(1.6),e.slowTo=.25,e.vfx.boom(Me,Zn,Pt+1,3,{flash:1,slow:1.2}),e.vfx.sparks(Me,Zn,Pt+1,300,20,.6,[0,0,6]),e.vfx.debris(Me,2,Pt+2,36,11,.6,[0,1,8])}).at(1.35,()=>{e.vfx.boom(Me-2.4,1.8,11,2.2,{flash:.3}),e.vfx.boom(Me+2.6,1.8,13,2.4,{flash:.4}),e.snd.boom(1.2),e.slowTo=.4}).at(2.3,()=>{e.vfx.boom(Me,1.8,17,3,{flash:1}),e.snd.boom(1),e.fadeSp=1.2,e.fadeTo=0,e.snd.tinnitus(5)}).wait(3.6),r.at(0,()=>{e.snd.rumble(0,.8),e.slow=e.slowTo=1,e.swap("sala",()=>{e.prop("umbral",Me,0,Pt),e.makePortal(Me,Zn,Pt,2.42,0),t=e.actor("nora",Me,10.4,.25,"carga"),e.talk={nora:t},t.look=()=>sn(Me-1,.9,13),t.feel({triste:.5,cejas:.2,parpado:.2});for(let u=0;u<16;u++)e.prop("cascote"+(1+u%3),3.5+u*31%98/10,.05,7.2+u*17%60/10,u,.3+u*7%9/12);e.fire(Me-3.6,0,7.4,.8),e.fire(Me+4,0,8,.6),e.pow=e.powTo=.75,e.flick=()=>1})}).wait(.5).say("c5",.2).barrier().wait(.05),r.at(0,()=>{e.fade=0,e.fadeSp=.5,e.fadeTo=1;for(let u of[Me-2.4,Me+2.8])e.vfx.flip("polvo",u,0,7.6,4.6,9,{op:.45,grow:.3,lit:.6});e.snd.piano([[.4,220],[1.5,277.2],[2.6,329.6],[3.9,440],[5.4,369.9],[6.8,329.6],[8.4,277.2],[10,329.6],[11.6,440]],.6),e.snd.pad([110,164.8,220,277.2],15,.5)}).shot((u,h)=>(e.wide={p:[Me-3,5,14.5],l:[Me,.8,10.4],c:"#E6F0FF",i:44,rp:[Me+2,3.5,6],rc:"#BFE0FF",ri:60},Fn([Me+1.6,2.7,17.6],[Me+.7,1.6,15],[Me,1.7,8],[Me,1.3,9],40,36,{dof:.1})(u,h))).wait(3.4),r.at(0,()=>{t.anim("quieto",1,.9).feel({triste:.25,ancho:.2,cejas:.25}),t.look=()=>sn(Me-.6,1.75,15),e.key={c:"#FFF0DC",i:14,a:.7,h:.6},e.rim={c:"#BFE0FF",i:28}}).shot(e.close(o,.4,1.15,{push:.15,fov:27,side:-.06})).wait(.9).say("c6",1.1).say("c7",.15).at(-1.5,()=>{t.feel({ancho:.2,cejas:1}),t.look=()=>sn(Me+1,1.9,14)}).at(0,()=>{t.feel({ancho:.95,labios:.35,cejas:.6,parpado:.15}),e.snd.pad([146.8,220,293.7,370],6,.6)}).wait(2.2).at(0,()=>{e.title(r.lang==="es"?"EN CASA":"HOME",Ws.casa[r.lang==="es"?0:1]),e.fadeSp=.6,e.fadeTo=.15}).wait(3).at(0,()=>{e.untitle(),e.fadeTo=0}).wait(1.2)})};var Rp={umbral:[{id:"u1",who:"control",fx:"radio",es:"Control a equipo Trasfondo. El Umbral est\xE1 al noventa por ciento.",en:"Control to Backdrop team. The Threshold is at ninety percent."},{id:"u2",who:"bruno",es:"Treinta a\xF1os volando t\xFAneles, y esta puerta me pone la piel de gallina.",en:"Thirty years blowing up tunnels, and this door still gives me goosebumps."},{id:"u3",who:"nora",es:"Tranquilo, Bruno. Entramos, ponemos las balizas y volvemos a cenar.",en:"Easy, Bruno. We go in, we drop the markers, and we're back for dinner."},{id:"u4",who:"control",fx:"radio",es:"Esperad. Algo est\xE1 empujando desde el otro lado.",en:"Wait. Something is pushing from the other side."},{id:"u5",who:"nora",es:"\xBFC\xF3mo que empujando? \xA1Control, corta la corriente!",en:"What do you mean, pushing? Control, cut the power!"},{id:"u6",who:"control",fx:"radio",speed:1.12,es:"\xA1No responde! \xA1Salid de ah\xED ahora mismo!",en:"It's not responding! Get out of there, now!"},{id:"u7",who:"bruno",speed:1.1,es:"\xA1Todos al suelo!",en:"Everybody down!"},{id:"u8",who:"nora",fx:"radio",speed:.94,es:"\xBFMe oye alguien? Esto ya no es el laboratorio.",en:"Can anyone hear me? This isn't the lab anymore."},{id:"u9",who:"nora",fx:"radio",speed:.94,es:"Recluta, si me escuchas: busca la salida. Siempre hay una salida.",en:"Rookie, if you can hear me: find the way out. There is always a way out."}],farolero:[{id:"f1",who:"nora",speed:.95,es:"Bruno, las luces. Se est\xE1n apagando solas.",en:"Bruno, the lights. They're going out by themselves."},{id:"f2",who:"bruno",speed:.94,es:"No se apagan solas. Alguien las apaga.",en:"Not by themselves. Someone is putting them out."},{id:"f3",who:"farolero",fx:"sombra",speed:.86,es:"Hac\xEDa mucho que nadie tra\xEDa luz a mi casa.",en:"It has been so long since anyone brought light into my house."},{id:"f4",who:"nora",es:"\xBFQui\xE9n eres?",en:"Who are you?"},{id:"f5",who:"farolero",fx:"sombra",speed:.86,es:"El que cierra cuando todos se van. Y vosotros no os hab\xE9is ido.",en:"The one who locks up when everybody leaves. And you have not left."},{id:"f6",who:"bruno",speed:1.1,es:"Capitana, tapaos los o\xEDdos. \xA1Esto va a hacer ruido!",en:"Captain, cover your ears. This is going to be loud!"},{id:"f7",who:"nora",speed:1.12,es:"\xA1Corre, Bruno! \xA1Corre!",en:"Run, Bruno! Run!"}],tunel:[{id:"t1",who:"nora",speed:1.1,es:"\xA1Vienen todos a la vez! \xA1Bruno, mu\xE9vete!",en:"They're all coming at once! Bruno, move!"},{id:"t2",who:"bruno",es:"Este t\xFAnel tiene dos bocas, y ellos no se cansan nunca.",en:"This tunnel has two ends, and those things never get tired."},{id:"t3",who:"nora",es:"Ni se te ocurra. Volvemos los dos.",en:"Don't even think about it. We both go back."},{id:"t4",who:"bruno",speed:.95,es:"Treinta a\xF1os volando t\xFAneles, capitana. D\xE9jame volar uno m\xE1s.",en:"Thirty years blowing up tunnels, captain. Let me blow up one more."},{id:"t5",who:"nora",speed:1.08,es:"\xA1Bruno, no!",en:"Bruno, no!"},{id:"t6",who:"bruno",speed:.92,es:"Guardadme un plato caliente.",en:"Save me a hot plate."},{id:"t7",who:"nora",speed:.88,es:"Nos vemos en casa, viejo.",en:"See you at home, old man."}],casa:[{id:"c1",who:"control",fx:"radio",speed:1.1,es:"\xA1Nora, te recibo! \xA1El Umbral se cierra en veinte segundos!",en:"Nora, I read you! The Threshold closes in twenty seconds!"},{id:"c2",who:"nora",speed:1.1,es:"\xA1Recluta, a la puerta! \xA1No mires atr\xE1s!",en:"Rookie, to the door! Don't look back!"},{id:"c3",who:"farolero",fx:"sombra",speed:.86,es:"Si os vais, me quedo a oscuras.",en:"If you leave, I am left in the dark."},{id:"c4",who:"nora",speed:.95,es:"\xBFQuer\xEDas luz? Toda para ti.",en:"You wanted light? It's all yours."},{id:"c5",who:"control",fx:"radio",speed:.95,es:"Equipo Trasfondo, \xBFcu\xE1ntos hab\xE9is vuelto?",en:"Backdrop team, how many of you made it back?"},{id:"c6",who:"nora",speed:.9,es:"Todos los que encontramos la puerta.",en:"Everyone who found the door."},{id:"c7",who:"bruno",fx:"radio",speed:.92,es:"Capitana, \xBFqueda algo de cena?",en:"Captain, is there any dinner left?"}]};var Cp={u1_es:[3.72,"276632799889884111871019912688444136555422210146767799989998755400278754555646757978941798201622111355542013210","210003011111210008000021112211599930100001000110001000011211119910311111110000101110000211001118999211000031011"],u2_es:[4.08,"39899998319999944554321057667974436952158547634543122200028842039831389941584354203995556568831267953147545421332222110000","53334100022444421243694211212222112121421113322343399999922279961222211112321243122121123213232333121123443322222111101234"],u3_es:[4.25,"0269976611146665799732476876655444300000068404699976866222000797898778623896206865653114773220254387633975554224411154444331000","6912210004972221011000000000000000026799940002122201100999100110021100162112501100014993114991000000000100000990169710001110097"],u4_es:[2.76,"3765200647754200000489887999843005997777411421258765864774216886788202597777531221","1139911111211079972121110111199003111100002028721100110116991110011005011111100100"],u5_es:[3.31,"028997789611698740452148755545654310000000000198851459999765300139963049868401662466665530244432000","541110111102322000102511210001110026999997859111005911111000000110110041111001001111100000910002659"],u6_es:[2.14,"3787789851016986653200012577558743379998999998588888884213443210","0011111494011110001012699111011100011111111111111000117930000001"],u7_es:[.99,"39954843497423249996465410000","51221139522299811334322212222"],u8_es:[3.23,"037998309994389538986324776544310000096310598523999986777889745953348666895376664005764344432100","940132101212911111100001011000038769945995610007222210000011110149960000010011000002000001000099"],u9_es:[4.4,"089204899710999973224879973200167301349897311233688320398885224766677525332100000000001233699940799735999678777422477656662454321000","931001011000112114994001119900001005941111695000000990111111991000000001000387899978759997122000112111111000000499301000000010003684"],f1_es:[3.24,"0329698998889977994225686411176532210000000000027999622008998888601974587675673222687665443211000","6300111100111111213920000169611119990657996545993111399001221011000110110000004999100000000196364"],f2_es:[2.3,"13697442783399869643223299965420011100049975974366325731655212210000","00242998222234334321299922112223799999923234443222893222332222223233"],f3_es:[2.74,"1169999963466412366202683235762466210163688899999854476211465334312355233100000000","5932232211100009922125333223332222213523343223124322111399323113423433599996433334"],f4_es:[.9,"020157999875898787742221000","400400111111010011129994124"],f5_es:[4.56,"0148994128731119995379731148643325632016762684222554554321110000000049946993334899721886998321245678889633248723998722332123321011100000","3222334454244873343333322212321013321462223113996222233322110112332333211223999311232312112799611035322229942321212239999954322122111232"],f6_es:[3.21,"141571077434421000047413766421145222454311220011000000004984214995799999942199976686896453100000","522223323324422223432322222289521599223223211899999984343227986232123333324933321114321222224443"],f7_es:[1.32,"019999569994338588888620017885245543000","991111121310000001000000130000011111597"],t1_es:[2.64,"0579999988300899569632887895398652111000000000029798898998556799973850347552000","3011201000000211000396110110011107999254999699410001001121000001210100971111559"],t2_es:[3.21,"069621997228867754210486445369731159921486422200003899339962134643265159742225424655320133100000","412699433241113421113333332222256221112333259999962232241339712249923343232973221100001433332333"],t3_es:[2.57,"06999634893049999301168744776531000000000159996449977884237974212876532110000","74111699410032111000000001111111746995843501101002211005610102900100129993548"],t4_es:[3.93,"396999674149988555764222798789644469520166556534422201572144312642221100039973396457734997788945543443334542122110000","323344100032344311344832121234332121123412113334439998321244223243121212232334422223311122122231011231013333499999996"],t5_es:[.95,"0329697888999777899972111000","4300111100111100111112463026"],t6_es:[1.72,"049998569953355655304699522973147423432221012100000","111332222222111200012122124121223222342110033223332"],t7_es:[1.88,"07998433399888985324876610299842216877322688751113554420","91013930011100104995110000213219991111000001103220000000"],c1_es:[3.4,"159997986200004995785111683223321025667776769997344287211799759987763987662189955287467898523321011110","000111122101103111111899100001101011000000011210799910799111011011001110000221299911110000011110799999"],c2_es:[3.01,"026971158899503899863488883004899732006554432000000000067999788976498426950157976421110000","982110110000009311111010110000001011022000002568996663530122000001111991100001111149998145"],c3_es:[2.28,"23589875322179978663222000013552102896369998763210114652333111111100","99632122563223342213999999923343356333221222216947311112333326999999"],c4_es:[2.07,"0119987766899632367798752111000000299948981198785125876553100","3211210100111199100000000399434599711101200011110096010000003"],c5_es:[2.38,"34015630199302598452178897576420000499752396542575689853334896410013210","11024000211004111999801000011110011111000314995111111146000111000011101"],c6_es:[2.23,"079998389953257873411697741387641259976774257830036776220034322000","941110001129501119912111000110000301210006700100000000000000100684"],c7_es:[1.85,"0494148511874333320000017995897885799579311463233100000","4433323233332232333445252221323312111111279332233012333"],u1_en:[3.78,"02699843699998843473697731123977501042776655531000001872014997355489977335753792478887852264015434368765531120000","99400099321111069900212221167111113399121000012210099118991112399511111131259221000222008710020299942101000399301"],u2_en:[3.81,"059999566544589998421027999987778810011269876544311100046898962201689883221049974217842126642137652100432110111000","951212111000111111270000111000001200036312101100199910011001129950111113999241110011114900000010019910111004999702"],u3_en:[3.94,"0799985658882179998754444200000995199998578876664100289423996400699665301344434541000049999933976411111741576542221000","9411029991100012000111100011299011331111110000000000011069021113200111203111229999000010000001122221999102500020112210"],u4_en:[2.65,"0366999986303100000134999421779877430017955546664137887899739634377665555211000","9300122232129984999999210016100131992041029941011931011212121199911000011078400"],u5_en:[2.66,"0598356778999888765002296332532221000011999742399998763002384056034675443223100","9311731010000000000001212999110001212999100799610000001103501021021121001010110"],u6_en:[2.52,"088334599997327544306988778649755420000028735899995852139987777766555410000","952399701111012299911111110031110035410993199111112129962110111111100115420"],u7_en:[.99,"05526972899968741796543321000","96183100122100002411111000005"],u8_en:[2.77,"02279971199999889977631187875432221000025995532974896188568777871777889975432321000","99930010020010001100059900000101011204990129990249600111001122210110000001111012321"],u9_en:[4.07,"04599800167665310001932581198418877654444100001199889999966876666654331044100001799996434979859894467436665555433321021000","93111110930100010000199411500130000010000000199972100000001121122221100089901996100109910201100018960001110012121000099601"],f1_en:[2.74,"0427999999887617755665433003332100000799518998899875005566446764335654333211322000","9200110101110031000221111019999950099111011100001010001100020006994111000029999600"],f2_en:[2.72,"037998610199995999622199865442111110000012698779979731001896988786777654332001000","950011200012100100099911111100389998029999611000111297002111100010012111000029621"],f3_en:[4.43,"049999976426988874322498888898877777666653101399842005888877777667776449987520047988677774100006995399897767688534976544321222221000","960001123000000007999510000000000110000000009600098000100000000000000000000000000000110000050000001500001010100032111221014999999210"],f4_en:[.77,"0119999988646754434200","9840001110133111100231"],f5_en:[4.76,"0699998776789999788877666511332898762005999730006885569877568767568777778887655443222222100000189998999998789997777752047999888755321101221000","9600012200000000000001111004999111110000000000001000000000000011000000000001120000379999910029811000000010000000111100000000101001368309972000"],f6_en:[2.5,"03994005988412896599996367765432221100005622554239998254699778887543330000","94220004100024121200011001110002999923994299537111010230011001222110000120"],f7_en:[1.04,"0379998897069999986235643222100","9301111000021100011995211100121"],t1_en:[2.18,"05996598995022399987774125654331443200002999899989999874332122100","93011121110036400000011000001006999940997001111100000001001999910"],t2_en:[3.33,"057220126998997546962201328889998876554221000489989999522008889842389999359522872011378754322220000","962996472211110010039914971001112100000999100010001110399951100059100111221001110024322210100000110"],t3_en:[2.34,"0499888864898103875283665442432033100003999479986231298528654321011000","9900000011000263000200122110211099931995000011111991311001111121029610"],t4_en:[3.72,"049996655456899963200589998888860002128977664220116863000253321100000483367631579999888830017777777665322111000","961111210011101119600111111000110009530210012991452221000711000001299111111001111110112310031000000000100379741"],t5_en:[.81,"059999898878886544333000","951211011000001110000120"],t6_en:[1.39,"01269997588887423699961001158654320011000","99960111001011122112220000201111100399510"],t7_en:[1.59,"02555887887952228999987763378711788765323332000","99999111101124651200000000010002000000100001200"],c1_en:[3.5,"059999999998624577436877316455420000000074016994453899852022699994377634877521487523523484111555542220000","930110010112311111241212169512237984109913881212996111015015011109911199210045111063299912425000009998011"],c2_en:[2.04,"0479970116776530437494388654322200002999857970207965443001100","9401110193101010970010411111101231499500000010200111221008720"],c3_en:[2.75,"0599427999888887778888643104899998788888877872110110069999886559987765543100110000","9700582000000000000000023101100000000000111003900930000000100020001112201004884101"],c4_en:[2.2,"058997799997696135665544310431000039903398889975998875433323321000","931000011110000130121111100999318990009911110001111111000099999110"],c5_en:[2.44,"0999611138997310655987776542236888999999888831256676735700476654200100000","9412322291211024995111100015751100001210112169620111126101110001330699400"],c6_en:[1.56,"0899329996988787411962268777878516875543221000","9411691100000000164029992100000006001110013430"],c7_en:[1.75,"0059960005998534753199999899732896876667642200000000","9922310005100000199511111000003110001001111199905601"]};var Np=Cp,py=new Map(Object.values(Rp).flat().map(r=>[r.id,r])),my=(r,e)=>Np[`${r}_${e}`]?.[0]??2,gy={nora:["Nora","Nora","#FFB27A"],bruno:["Bruno","Bruno","#9CCBE8"],control:["Control","Control","#B9E6B0"],farolero:["El Farolero","The Lamplighter","#E8B84A"]},qh=class{constructor(e){ee(this,"lang",e);ee(this,"t",0);ee(this,"cues",[]);ee(this,"shots",[]);ee(this,"lines",[]);ee(this,"bars",[])}at(e,t){return this.cues.push({t:this.t+e,f:t}),this}shot(e){return this.shots.push({t:this.t,f:e}),this}wait(e){return this.t+=e,this}say(e,t=.35){let n=py.get(e);if(!n)throw new Error("Frase desconocida: "+e);let i=my(e,this.lang);return this.lines.push({t:this.t,d:i,l:n}),this.t+=i+t,this}barrier(){return this.bars.push(this.t),this}done(){return this.cues.sort((e,t)=>e.t-t.t),this}},Xr=r=>(r=Math.max(0,Math.min(1,r)),r*r*(3-2*r)),Pp=(r,e,t)=>[r[0]+(e[0]-r[0])*t,r[1]+(e[1]-r[1])*t,r[2]+(e[2]-r[2])*t],Fn=(r,e,t,n,i,s=i,o={})=>(a,l)=>{let c=o.lin?l:Xr(l);return{p:Pp(r,e,c),l:Pp(t,n,c),fov:i+(s-i)*c,roll:o.roll,focus:o.focus,dof:o.dof}},xy=new Set(["cubrirse","salir_volando","lanzar"]),Ip=["abre","ancho","redondo","labios","parpado","cejas","fruncir","grito","triste"],Ei=new zt,ps=new zt,Ai=new W,Lp=new W,aa=new W,Xh=(r,e)=>{let t=null;return r.traverse(n=>{!t&&(n.name===e||n.name.startsWith(e+"_")&&/^\d+$/.test(n.name.slice(e.length+1)))&&(t=n)}),t},Yh=class{constructor(e){ee(this,"a",e);ee(this,"x",0);ee(this,"y",0);ee(this,"z",0);ee(this,"yaw",0);ee(this,"to",null);ee(this,"look",null);ee(this,"exp",{});ee(this,"loud",1);ee(this,"anchor",new W);ee(this,"line","");ee(this,"lineT",0);ee(this,"head");ee(this,"hf",new W);ee(this,"eyes",[]);ee(this,"faces",[]);ee(this,"cur",{});ee(this,"dir",new W(0,0,1));ee(this,"blink",1);ee(this,"sac",new W);ee(this,"sacT",0);ee(this,"noise",Math.random()*99);ee(this,"turn",6);let t=e.root;t.updateMatrixWorld(!0),this.head=Xh(t,"cabeza");let n=t.getWorldQuaternion(new zt),i=new W(0,0,1).applyQuaternion(n);this.head&&this.hf.copy(i).applyQuaternion(this.head.getWorldQuaternion(new zt).invert());for(let s of["ojoI","ojoD"]){let o=Xh(t,s);o&&this.eyes.push({b:o,f:i.clone().applyQuaternion(o.getWorldQuaternion(new zt).invert()),r:o.quaternion.clone()})}t.traverse(s=>{let o=s;o.isMesh&&o.morphTargetDictionary&&o.morphTargetInfluences&&this.faces.push(o)});for(let[s,o]of e.acts)xy.has(s)&&(o.setLoop(ic,1),o.clampWhenFinished=!0)}put(e,t,n,i=0){return this.x=e,this.y=i,this.z=t,this.yaw=n,this.to=null,this.a.yaw=n,this.sync(),this}anim(e,t=1,n=.3){return this.a.play(e,t,n),this}go(e,t,n,i="quieto",s=n>2.2?"correr":"andar"){return this.to={x:e,z:t,sp:n,end:i},this.anim(s,n>2.2?n/4.4:n/1.3,.2),this}feel(e){return this.exp=e,this}show(e){return this.a.root.visible=e,this}sync(){this.a.root.position.set(this.x,this.y,this.z),this.a.root.rotation.y=this.a.yaw}face(e=new W){if(this.eyes.length===2){this.eyes[0].b.getWorldPosition(e);let t=aa.setFromMatrixPosition(this.eyes[1].b.matrixWorld);return e.set((e.x+t.x)/2,(e.y+t.y)/2-.025,(e.z+t.z)/2)}return this.head?(this.head.getWorldPosition(e),e.set(e.x+Math.sin(this.a.yaw)*.07,e.y+.1,e.z+Math.cos(this.a.yaw)*.07)):e.set(this.x,this.y+1.9,this.z)}update(e,t,n){if(this.to){let s=this.to.x-this.x,o=this.to.z-this.z,a=Math.hypot(s,o),l=this.to.sp*e;if(a<=l+.01){this.x=this.to.x,this.z=this.to.z;let c=this.to.end;this.to=null,c&&this.anim(c,1,.35)}else this.x+=s/a*l,this.z+=o/a*l,this.yaw=Math.atan2(s,o)}let i=this.yaw-this.a.yaw;for(;i>Math.PI;)i-=6.28319;for(;i<-Math.PI;)i+=6.28319;if(this.a.yaw+=i*Math.min(1,e*this.turn),this.sync(),this.a.mixer.update(e),this.a.root.updateMatrixWorld(!0),this.head&&this.look){let s=this.look(),o=this.head.getWorldPosition(Ai),a=Lp.copy(s).sub(o);a.y-=.12;let l=this.a.yaw,c=Math.atan2(a.x,a.z)-l;for(;c>Math.PI;)c-=6.28319;for(;c<-Math.PI;)c+=6.28319;let u=c;c=Math.max(-1.05,Math.min(1.05,c))*.86;let h=Math.max(-.4,Math.min(.45,Math.atan2(a.y,Math.hypot(a.x,a.z))));Math.abs(u)>2.3&&(c*=.35),aa.set(Math.sin(l+c)*Math.cos(h),Math.sin(h),Math.cos(l+c)*Math.cos(h)),this.dir.lerp(aa,Math.min(1,e*5)).normalize(),this.head.getWorldQuaternion(Ei);let f=Ai.copy(this.hf).applyQuaternion(Ei);ps.setFromUnitVectors(f,aa.copy(this.dir).lerp(f,.22).normalize()),Ei.premultiply(ps),this.head.parent.getWorldQuaternion(ps).invert(),this.head.quaternion.copy(ps.multiply(Ei)),this.head.updateMatrixWorld(!0)}else this.head&&(this.head.getWorldQuaternion(Ei),this.dir.copy(this.hf).applyQuaternion(Ei));this.sacT-=t,this.sacT<=0&&(this.sacT=.5+Math.random()*1.6,this.sac.set((Math.random()-.5)*.05,(Math.random()-.5)*.03,(Math.random()-.5)*.05));for(let s of this.eyes){if(s.b.quaternion.copy(s.r),s.b.updateMatrixWorld(!0),!this.look)continue;s.b.getWorldQuaternion(Ei);let o=Ai.copy(s.f).applyQuaternion(Ei),a=Lp.copy(this.look()).sub(s.b.getWorldPosition(aa)).normalize().add(this.sac).normalize(),l=o.angleTo(a),c=.42;l>c&&a.lerp(o,1-c/l).normalize(),ps.setFromUnitVectors(o,a),Ei.premultiply(ps),s.b.parent.getWorldQuaternion(ps).invert(),s.b.quaternion.copy(ps.multiply(Ei)),s.b.updateMatrixWorld(!0)}if(this.faces.length){let s=0,o=0,a=this.line?Np[`${this.line}_${n}`]:null;if(a){let _=this.lineT*30,m=Math.floor(_),g=_-m,b=(w,M)=>(w.charCodeAt(M)-48||0)/9;m+1<a[1].length&&(s=b(a[1],m)*(1-g)+b(a[1],m+1)*g,o=b(a[2],m)*(1-g)+b(a[2],m+1)*g),this.lineT+=t,this.lineT>a[0]+.2&&(this.line="")}this.noise+=t;let l=.5+.5*Math.sin(this.noise*7.3+Math.sin(this.noise*3.1)*2),c=this.exp,u=this.loud;this.blink-=t,this.blink<-.16&&(this.blink=1.4+Math.random()*3.4);let h=this.blink<0?Math.sin(Math.PI*Math.min(1,-this.blink/.16)):0,f={abre:Math.min(1.1,s*.9*u)+(c.abre??0),ancho:o*.45+s*.12+(c.ancho??0),redondo:(1-o)*s*.5*l+(c.redondo??0),labios:Math.min(1,o*.5+s*.35)+(c.labios??0),parpado:Math.max(h,c.parpado??0),cejas:(c.cejas??0)+s*.22*l,fruncir:c.fruncir??0,grito:(c.grito??0)*(.35+.65*s),triste:c.triste??0},d=Math.min(1,t*26),p=Math.min(1,t*6);for(let _ of Ip){let m=_==="abre"||_==="ancho"||_==="redondo"||_==="labios"||_==="grito";this.cur[_]=_==="parpado"?f[_]:(this.cur[_]??0)+(f[_]-(this.cur[_]??0))*(m?d:p)}for(let _ of this.faces)for(let m of Ip){let g=_.morphTargetDictionary[m];g!==void 0&&(_.morphTargetInfluences[g]=Math.min(1.15,this.cur[m]))}}}},Kh=class{constructor(e){ee(this,"c");ee(this,"out");ee(this,"mus");ee(this,"wet");ee(this,"lp");ee(this,"nb");ee(this,"dist");ee(this,"buf",new Map);ee(this,"live",new Set);ee(this,"rum",null);ee(this,"sir",null);let t=this.c=e.ctx;if(!t||!e.sfxOut||!e.musicOut){this.c=null;return}this.out=t.createGain(),this.lp=t.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=2e4,this.out.connect(this.lp),this.lp.connect(e.sfxOut),this.mus=t.createGain(),this.mus.gain.value=1.5,this.mus.connect(e.musicOut),this.wet=t.createConvolver();let n=Math.floor(t.sampleRate*2.8),i=t.createBuffer(2,n,t.sampleRate);for(let a=0;a<2;a++){let l=i.getChannelData(a),c=0;for(let u=0;u<n;u++){let h=u/n;c+=(Math.random()*2-1-c)*(.55-h*.45),l[u]=c*(1-h)**2.6}}this.wet.buffer=i;let s=t.createGain();s.gain.value=.5,this.wet.connect(s),s.connect(this.lp),this.nb=t.createBuffer(1,t.sampleRate*3,t.sampleRate);let o=this.nb.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=Math.random()*2-1;this.dist=new Float32Array(new ArrayBuffer(1024*4));for(let a=0;a<1024;a++){let l=a/512-1;this.dist[a]=Math.tanh(l*3.2)}}async load(e,t){let n=this.c;n&&await Promise.all(e.map(async i=>{try{this.buf.has(i)||this.buf.set(i,await n.decodeAudioData(await sa(`v/${i}_${t}.mp3`)))}catch{}}))}keep(e){this.live.add(e),e.addEventListener("ended",()=>this.live.delete(e))}speak(e,t,n=1){let i=this.c,s=this.buf.get(e);if(!i||!s)return;let o=i.createBufferSource();o.buffer=s;let a=i.createGain();a.gain.value=1.5*n;let l=o,c=h=>{l.connect(h),l=h},u=(h,f,d=.7,p=0)=>{let _=i.createBiquadFilter();_.type=h,_.frequency.value=f,_.Q.value=d,_.gain.value=p,c(_)};if(t==="radio"){u("highpass",420),u("lowpass",3e3);let h=i.createWaveShaper();h.curve=this.dist,c(h),a.gain.value=.75*n,this.n({f:2600,q:.6,dur:s.duration+.25,v:.022,flat:!0}),this.n({f:1800,dur:.05,v:.25}),this.n({f:1500,dur:.07,v:.22,at:s.duration+.18})}else if(t==="sombra"){u("lowshelf",220,.7,7);let h=i.createBufferSource();h.buffer=s,h.playbackRate.value=.75;let f=i.createGain();f.gain.value=.5,h.connect(f),f.connect(this.wet),f.connect(this.out),h.start(),this.keep(h);let d=i.createGain();d.gain.value=.8,o.connect(d),d.connect(this.wet)}else{let h=i.createGain();h.gain.value=.1,o.connect(h),h.connect(this.wet),u("peaking",2800,.8,2)}l.connect(a),a.connect(this.out),o.start(),this.keep(o)}n(e){let t=this.c;if(!t)return;let n=t.currentTime+(e.at??0),i=t.createGain(),s=i.gain,o=e.att??.006;s.setValueAtTime(1e-4,n),s.exponentialRampToValueAtTime(e.v,n+o),e.flat&&s.setValueAtTime(e.v,n+e.dur-.03),s.exponentialRampToValueAtTime(1e-4,n+e.dur);let a,l;if(e.tone){let c=t.createOscillator();if(c.type=e.tone,c.detune.value=e.det??0,c.frequency.setValueAtTime(e.f,n),e.to&&c.frequency.exponentialRampToValueAtTime(e.to,n+e.dur),a=c,l=c,e.tone==="sawtooth"){let u=t.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(e.q??900,n),c.connect(u),l=u}}else{let c=t.createBufferSource();c.buffer=this.nb,c.loop=!0;let u=t.createBiquadFilter();u.type=e.type??"bandpass",u.Q.value=e.q??.8,u.frequency.setValueAtTime(e.f,n),e.to&&u.frequency.exponentialRampToValueAtTime(e.to,n+e.dur),c.connect(u),a=c,l=u}if(e.dist){let c=t.createWaveShaper();c.curve=this.dist,l.connect(c),l=c}if(l.connect(i),i.connect(e.mus?this.mus:this.out),e.wet){let c=t.createGain();c.gain.value=e.wet,i.connect(c),c.connect(this.wet)}a.start(n),a.stop(n+e.dur+.05),this.keep(a)}boom(e=1,t=0){this.n({f:78,to:24,dur:2.6,v:.95*e,tone:"sine",at:t,wet:.25}),this.n({f:2600,to:60,type:"lowpass",dur:2.4,v:1.15*e,at:t,wet:.6,dist:!0}),this.n({f:3800,type:"highpass",dur:.09,v:.5*e,at:t}),this.n({f:420,to:90,dur:.7,v:1.3*e,at:t+.03,q:.5,dist:!0});for(let n=0;n<9;n++)this.n({f:700+Math.random()*2600,q:5,dur:.05+Math.random()*.08,v:.22*e*Math.random(),at:t+.5+Math.random()*1.9,wet:.3})}hit(e=1,t=0){this.n({f:62,to:30,dur:1.6,v:.8*e,tone:"sine",at:t,wet:.4}),this.n({f:240,to:70,type:"lowpass",dur:.5,v:.8*e,at:t,wet:.5})}clank(e=1,t=0){this.n({f:520,dur:.18,q:6,v:.9*e,at:t,wet:.6}),this.n({f:131,to:88,dur:.6,v:.35*e,tone:"triangle",at:t,wet:.5}),this.n({f:3400,dur:.3,q:.8,v:.25*e,at:t+.02})}zap(e=1,t=0){this.n({f:3200,to:900,q:1.6,dur:.16,v:.6*e,at:t,wet:.3}),this.n({f:100,dur:.18,v:.24*e,tone:"sawtooth",q:2400,at:t})}steps(e,t,n=.5,i=0){for(let s=0;s<e;s++)this.n({f:850+Math.random()*200,dur:.06,v:n*.7,q:1.3,at:i+s*t}),this.n({f:92,to:52,dur:.09,v:n*.6,tone:"sine",at:i+s*t})}braam(e=49,t=3,n=.5,i=0){for(let[s,o]of[[1,-8],[1,9],[2,4],[1.5,-5],[.5,0]])this.n({f:e*s,dur:t,v:n*.24,tone:"sawtooth",q:620,att:.12,at:i,det:o,mus:!0,wet:.35});this.hit(.7*n,i)}riser(e,t=.4,n=0){for(let[i,s]of[[110,-10],[111,10],[165,0],[220,7]])this.n({f:i,to:i*2.1,dur:e,v:t*.13,att:e*.94,tone:"sawtooth",q:1500,at:n,det:s,mus:!0,wet:.3});this.n({f:400,to:5200,dur:e,v:t*.32,att:e*.95,q:1.1,at:n,wet:.3})}pad(e,t,n=.3,i=0){for(let s of e)for(let o of[-7,6])this.n({f:s,dur:t,v:n*.16,tone:"sawtooth",q:520+s,att:t*.35,at:i,det:o,mus:!0,wet:.5})}pulse(e,t,n=55,i=.4,s=0){for(let o=0;o<e;o++)this.n({f:o%4===3?n*1.19:n,dur:t*.9,v:i*(o%2?.55:1)*.5,tone:"sawtooth",q:340+o*22,at:s+o*t,mus:!0})}piano(e,t=.3,n=0){for(let[i,s]of e)this.n({f:s,dur:3.2,v:t*.6,tone:"triangle",at:n+i,mus:!0,wet:.7}),this.n({f:s*2.003,dur:1.8,v:t*.18,tone:"sine",at:n+i,mus:!0,wet:.7})}rumble(e,t=.6){let n=this.c;if(n){if(!this.rum){this.rum=n.createGain(),this.rum.gain.value=0;let i=n.createBufferSource();i.buffer=this.nb,i.loop=!0,i.playbackRate.value=.5;let s=n.createBiquadFilter();s.type="lowpass",s.frequency.value=130,i.connect(s),s.connect(this.rum),this.rum.connect(this.out),i.start(),this.keep(i)}this.rum.gain.setTargetAtTime(e*1.8,n.currentTime,t/3)}}siren(e){let t=this.c;if(t){if(!this.sir){if(!e)return;this.sir=t.createGain(),this.sir.gain.value=0;let n=t.createOscillator(),i=t.createOscillator(),s=t.createGain(),o=t.createBiquadFilter();n.type="square",n.frequency.value=520,i.type="square",i.frequency.value=1.05,s.gain.value=85,i.connect(s),s.connect(n.frequency),o.type="bandpass",o.frequency.value=900,o.Q.value=.9,n.connect(o),o.connect(this.sir),this.sir.connect(this.out),this.sir.connect(this.wet),n.start(),i.start(),this.keep(n),this.keep(i)}this.sir.gain.setTargetAtTime(e?.045:0,t.currentTime,.08)}}muffle(e){this.c&&this.lp.frequency.setTargetAtTime(e?420:2e4,this.c.currentTime,e?.05:.35)}tinnitus(e=4){this.n({f:6100,dur:e,v:.035,tone:"sine",att:.05})}stop(){if(!this.c)return;for(let t of this.live)try{t.stop()}catch{}this.live.clear(),this.out.gain.value=0,this.mus.gain.value=0;let e=this.c;this.c=null,setTimeout(()=>{this.out.disconnect(),this.lp.disconnect(),this.mus.disconnect(),this.wet.disconnect()},60)}},vy=`
uniform float uT,uK,uM; varying vec2 q;
float h(vec2 p){ vec3 a=fract(vec3(p.xyx)*.1031); a+=dot(a,a.yzx+33.33); return fract((a.x+a.y)*a.z); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); }
float fb(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*n(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
void main(){ float r=length(q), k=min(1.,uK); float ed=k*(1.+.05*uM*(fb(q*5.+uT*2.)-.5)); if(r>ed||uK<=.01) discard; float a=2.6*(1.-r)+uT*(.35+uM*.9); vec2 p=mat2(cos(a),-sin(a),sin(a),cos(a))*q; float f=fb(p*3.2-uT*.15); f=fb(p*4.+f*2.6+uT*.22); float w=pow(f*1.55,2.4); vec3 c=mix(mix(vec3(.004,.02,.06),vec3(.16,.62,1.05),w),mix(vec3(.09,.015,.0),vec3(1.7,.72,.13),w),uM); float rim=smoothstep(ed-.22,ed,r); c+=mix(vec3(.3,1.2,1.9),vec3(2.6,.95,.2),uM)*rim*rim*(.7+.6*fb(vec2(atan(q.y,q.x)*4.,uT*1.6))); c+=vec3(1.,.95,.85)*max(0.,uK-1.)*3.*exp(-r*2.); gl_FragColor=vec4(c*(.35+.45*uK),1.); }`,Fp=`
.tfc{position:absolute;inset:0;z-index:20;pointer-events:none;color:#f6f1e4;font-family:inherit}.tfc .b{position:absolute;left:0;right:0;height:10.5vh;background:#000;transition:transform .9s cubic-bezier(.2,.7,.2,1)}.tfc .b.t{top:0;transform:translateY(-100%)}.tfc .b.d{bottom:0;transform:translateY(100%)}.tfc.in .b{transform:none}
.tfc .sub{position:absolute;left:50%;bottom:calc(10.5vh + 14px);transform:translateX(-50%);width:min(88vw,820px);text-align:center;font-size:clamp(16px,2.1vw,24px);line-height:1.32;font-weight:600;text-shadow:0 0 6px #000,0 2px 4px #000,0 0 18px rgba(0,0,0,.8);text-wrap:balance}.tfc .sub b{display:block;font-size:.72em;letter-spacing:.06em;margin-bottom:2px}
.tfc .skip{position:absolute;right:calc(18px + env(safe-area-inset-right));bottom:calc(5.25vh - 17px);pointer-events:auto;height:34px;padding:0 15px;border-radius:17px;border:1px solid rgba(255,255,255,.4);background:rgba(0,0,0,.45);color:#fff;font:600 14px/1 inherit;font-family:inherit;cursor:pointer}.tfc .skip:hover,.tfc .skip:focus-visible{background:#fff;color:#000}
.tfc .card{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;transition:opacity 1.3s;text-align:center;gap:10px;padding:0 6vw}.tfc .card h1{margin:0;font-size:clamp(38px,9.5vw,132px);font-weight:800;letter-spacing:-.02em;line-height:1;text-shadow:0 0 40px rgba(255,214,120,.35)}.tfc .card p{margin:0;font-size:clamp(14px,1.8vw,21px);font-weight:500;opacity:.88}`,Rc=class{constructor(e,t){ee(this,"name",e);ee(this,"o",t);ee(this,"vfx");ee(this,"snd");ee(this,"g");ee(this,"root",new Ht);ee(this,"actors",[]);ee(this,"plan");ee(this,"t",0);ee(this,"slow",1);ee(this,"slowTo",1);ee(this,"fade",0);ee(this,"fadeTo",1);ee(this,"fadeSp",1.6);ee(this,"busy",!1);ee(this,"over",!1);ee(this,"map",null);ee(this,"key",{c:"#FFE7C4",i:14,a:.75,h:.7});ee(this,"rim",{c:"#7FC4FF",i:26});ee(this,"wide",null);ee(this,"pow",1);ee(this,"powTo",1);ee(this,"flick",()=>1);ee(this,"cut",1e4);ee(this,"cutTo",1e4);ee(this,"lums",[]);ee(this,"portal",null);ee(this,"darkFrom",null);ee(this,"each",[]);ee(this,"ci",0);ee(this,"si",-1);ee(this,"li",0);ee(this,"ui");ee(this,"subE");ee(this,"cardE");ee(this,"subT",0);ee(this,"disp",[]);ee(this,"stopped",!1);ee(this,"seen",0);ee(this,"seenT",0);ee(this,"hand",Math.random()*50);ee(this,"fov",0);ee(this,"ended",!1);ee(this,"sub",null);ee(this,"talk",{});this.g=t.gfx,this.vfx=new qr(this.g),this.snd=new Kh(t.bus),this.plan=new qh(t.lang),this.g.scene.add(this.root);let n=this.ui=document.createElement("div");n.className="tfc",n.dataset.cine="",n.innerHTML='<div class="b t"></div><div class="b d"></div><div class="card"></div><div class="sub" aria-live="polite"></div>',this.subE=n.querySelector(".sub"),this.cardE=n.querySelector(".card");let i=document.createElement("button");i.className="skip",i.textContent=t.skipLabel,i.onclick=()=>this.skip(),t.canSkip&&n.appendChild(i),t.box.appendChild(n)}get lang(){return this.o.lang}async prepare(e){if(e(.05),await _p(this.g.models),this.over||(e(.3),Wh[this.name](this.plan,this),this.plan.done(),await Promise.all([this.vfx.load(),this.snd.load(this.plan.lines.map(i=>i.l.id),this.o.lang)]),this.over))return;e(.5);let t=Wh[this.name].set;if(await this.build(t,i=>e(.5+i*.4)),this.over)return;let n=this.g.rim=new xi("#7FC4FF",0,30,.9,.8,1.4);this.g.scene.add(n,n.target),this.g.torch.angle=.95,this.g.torch.distance=34,this.runCues(),this.frame(.001),e(1),requestAnimationFrame(()=>this.ui.classList.add("in"))}async build(e,t=()=>{}){let n=Ap(e,this.o.seed);this.map=n,await this.g.build(n,t)}swap(e,t){this.busy=!0,this.clearActors(),this.vfx.clear(),this.root.clear(),this.lums=[],this.portal=null,this.each=[],this.wide=null,this.build(e).then(()=>{this.over||(t(),this.busy=!1)}).catch(()=>this.end(!1))}clearActors(){for(let e of this.actors)e.a.mixer.stopAllAction(),this.g.scene.remove(e.a.root);this.actors=[],this.darkFrom=null}actor(e,t,n,i,s="quieto"){let o=this.g.mkActor(e);if(!o)throw new Error("Falta el actor "+e);let a=new Yh(o);return a.put(t,n,i).anim(s,1,0),o.mixer.update(Math.random()*2),a.update(.001,.001,this.o.lang),a.face(a.anchor),this.actors.push(a),a}prop(e,t,n,i,s=0,o=1){let a=this.g.put(e,this.root);return a.position.set(t,n,i),a.rotation.y=s,a.scale.setScalar(o),a}attach(e,t,n,i,s=1,o=[0,0,0]){let a=Xh(e.a.root,t);if(!a)return null;let l=this.g.put(n,a),c=a.getWorldScale(new W).x||1;return l.scale.setScalar(s/c),l.position.set(i[0]/c,i[1]/c,i[2]/c),l.rotation.set(...o),l}fire(e,t,n,i,s=!0){this.vfx.flip("fuego",e,t,n,i,2.1+Math.random()*.5,{loop:!0,hot:1.5,lit:.35,from:Math.random()*2}),s&&this.vfx.light(e,t+.5+i*.45,n,.9+i*.6,[1.9,.72,.17],1e3,!0)}makePortal(e,t,n,i,s=.6){let o=new Dt({uniforms:{uT:{value:0},uK:{value:s},uM:{value:0}},vertexShader:"varying vec2 q; void main(){ q=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:vy,side:an,transparent:!0}),a=new Xn(i*2,i*2),l=new _t(a,o);return l.position.set(e,t,n),this.root.add(l),this.disp.push(o,a),this.portal={m:l,k:s,to:s,m2:0,mTo:0},this.portal}close(e,t,n,i={}){return(s,o)=>{let a=e(),l=a.anchor,c=a.a.yaw+t+(i.drift??0)*o,u=n-(i.push??0)*Xr(o),h=i.side??0,f=Math.cos(c)*h,d=-Math.sin(c)*h;return this.wide=null,this.sub=a,{p:[l.x+Math.sin(c)*u,l.y+(i.h??0),l.z+Math.cos(c)*u],l:[l.x+f,l.y-.05+(i.ly??0),l.z+d],fov:i.fov??28,focus:u-.03,dof:i.dof??.55,roll:i.roll}}}title(e,t=""){this.cardE.innerHTML="";let n=document.createElement("h1");if(n.textContent=e,this.cardE.appendChild(n),t){let i=document.createElement("p");i.textContent=t,this.cardE.appendChild(i)}this.cardE.style.opacity=e?"1":"0"}untitle(){this.cardE.style.opacity="0"}runCues(){let e=this.plan.cues;for(;this.ci<e.length&&e[this.ci].t<=this.t;)e[this.ci++].f()}update(e){if(this.over)return;e=Math.min(.2,e),this.adapt(e);let t=this.t+e;if(this.busy)for(let n of this.plan.bars)this.t<=n&&t>n&&(t=n);this.t=t;try{for(;this.li<this.plan.lines.length&&this.plan.lines[this.li].t<=this.t;){let n=this.plan.lines[this.li++];this.speak(n.l,n.d)}this.runCues(),this.frame(e)}catch(n){console.error(n),this.end(!1);return}this.t>=this.plan.t&&this.end(!1)}speak(e,t){this.snd.speak(e.id,e.fx);let n=this.talk[e.who];n&&!e.fx&&(n.line=e.id,n.lineT=0);let[i,s,o]=gy[e.who];this.subE.innerHTML="";let a=document.createElement("b");a.style.color=o,a.textContent=this.o.lang==="es"?i:s,this.subE.append(a,e[this.o.lang]),this.subE.style.visibility="visible",this.subT=t+.3}frame(e){let t=this.g,n=this.plan,i=t.cam;this.slow+=(this.slowTo-this.slow)*Math.min(1,e*9);let s=e*this.slow;this.hand+=e,this.subT-=e,this.subT<=0&&(this.subE.style.visibility="hidden"),this.fade+=Math.max(-e*this.fadeSp,Math.min(e*this.fadeSp,this.fadeTo-this.fade)),this.pow+=(this.powTo-this.pow)*Math.min(1,e*5),this.cut+=Math.max(-e*26,Math.min(1e5,this.cutTo-this.cut)),gt.uPow.value=this.pow,gt.uCut.value=this.cut;for(let w of this.each)w(s,this.t);for(let w of this.actors)w.a.root.visible&&w.update(s,e,this.o.lang);for(let w of gt.uDk.value)w.w=0;this.darkFrom&&gt.uDk.value[0].set(this.darkFrom.x,0,this.darkFrom.z,1);let o=0;for(;o+1<n.shots.length&&n.shots[o+1].t<=this.t;)o++;let a=n.shots[o],l=o!==this.si;this.si=o;for(let w of this.actors)w.face(Ai),l?w.anchor.copy(Ai):w.anchor.lerp(Ai,Math.min(1,e*7)),l&&w.to&&w.anchor.copy(Ai),(w.to||w.a.cur==="correr")&&(w.anchor.x=Ai.x,w.anchor.z=Ai.z);let c=n.shots[o+1]?.t??n.t,u=a.f(this.t-a.t,Math.max(0,Math.min(1,(this.t-a.t)/Math.max(.01,c-a.t)))),h=this.hand,f=this.o.shake?this.vfx.shake:this.vfx.shake*.25,d=.0045;i.position.set(u.p[0]+Math.sin(h*1.1)*d+Math.sin(h*2.7)*d*.4,u.p[1]+Math.sin(h*1.4+1)*d,u.p[2]+Math.cos(h*.9)*d),i.up.set(0,1,0),i.lookAt(u.l[0],u.l[1],u.l[2]),i.rotateZ((u.roll??0)+Math.sin(h*31)*f*.6),i.rotateX(Math.sin(h*43+1)*f),i.rotateY(Math.sin(h*37+2)*f);let p=u.fov,_=i.aspect;_<1.35&&(p=Math.min(86,2*Math.atan(Math.tan(p*Math.PI/360)*1.35/_)*180/Math.PI)),(Math.abs(p-this.fov)>.01||l)&&(i.fov=this.fov=p,i.updateProjectionMatrix()),i.updateMatrixWorld();let m=t.torch,g=t.rim;if(g){if(this.wide){let w=this.wide;m.color.set(w.c),m.intensity=w.i,m.position.set(...w.p),m.target.position.set(...w.l),g.intensity=w.ri??0,w.rp&&(g.color.set(w.rc??"#7FC4FF"),g.position.set(...w.rp),g.target.position.set(...w.l))}else if(this.sub){let w=this.sub.anchor,M=Math.atan2(i.position.x-w.x,i.position.z-w.z),E=this.key;m.color.set(E.c),m.intensity=E.i,m.position.set(w.x+Math.sin(M+E.a)*1.9,w.y+E.h,w.z+Math.cos(M+E.a)*1.9),m.target.position.copy(w),g.color.set(this.rim.c),g.intensity=this.rim.i;let C=M+Math.PI-.6*Math.sign(E.a);g.position.set(w.x+Math.sin(C)*2,w.y+.75,w.z+Math.cos(C)*2),g.target.position.copy(w)}m.updateMatrixWorld(),m.target.updateMatrixWorld(),g.updateMatrixWorld(),g.target.updateMatrixWorld()}if(this.portal){let w=this.portal,M=w.m.material.uniforms;w.k+=(w.to-w.k)*Math.min(1,s*2.6),w.m2+=(w.mTo-w.m2)*Math.min(1,s*1.6),M.uT.value+=s,M.uK.value=w.k,M.uM.value=w.m2}this.vfx.update(s,e);let b=[...this.vfx.glows(),...this.lums.map(w=>({...w,c:w.fl?w.c.clone().multiplyScalar(1-w.fl+w.fl*Math.abs(Math.sin(this.t*3.3+w.x))):w.c}))];if(this.portal&&this.portal.k>.05){let w=this.portal,M=w.k*(.92+.08*Math.sin(this.t*9)),E=w.m.position;b.push({x:E.x,y:E.y,z:E.z+.9,r:2.6+w.k*.9,c:new Ee((.2+1.2*w.m2)*M,(.65-.05*w.m2)*M,(1-.86*w.m2)*M)})}t.final.uniforms.uExp.value=this.o.exposure(),t.renderCine(s,{flick:this.flick(this.t),fade:this.fade,focus:u.focus??Ai.set(...u.l).distanceTo(i.position),dof:u.dof??.16,glows:b})}adapt(e){if(this.busy||this.t<1||(this.seen++,this.seenT+=e,this.seen<30))return;let t=this.seenT/this.seen;this.seen=this.seenT=0,t>1/24&&this.g.scale>.5&&(this.g.scale=Math.max(.5,this.g.scale-.17),this.g.resize(this.g.W,this.g.H))}skip(){this.over||this.end(!0)}end(e){this.ended||(this.ended=!0,this.dispose(),this.o.onEnd(e))}dispose(){if(!this.stopped){this.stopped=this.over=!0,this.snd.stop(),this.clearActors(),this.vfx.dispose(),this.g.scene.remove(this.root);for(let e of this.disp)e.dispose();for(let e of gt.uDk.value)e.w=0;this.ui.remove(),this.g.endCine(),this.g.scale!==1&&(this.g.scale=1,this.g.resize(this.g.W,this.g.H))}}};var Dp={es:{load:"Atravesando la pared\u2026",play:"Continuar",newg:"Empezar",pick:"Elegir nivel",descent:"Descenso",descentS:"Plantas al azar, cada vez peores. \xBFHasta d\xF3nde bajas?",explore:"Exploraci\xF3n",exploreS:"Pasea por cualquier nivel sin criaturas",beasts:"Criaturas",beastsS:"C\xF3mo se comporta cada una",settings:"Ajustes",cines:"Cinem\xE1ticas",cinesS:"Vuelve a ver la historia",cineL:"Se ve al llegar a esa parte de la historia",skip:"Saltar",credits:"Voces y modelos",creditsS:"Voces sint\xE9ticas: Kokoro 82M (Apache 2.0), Piper davefx (dominio p\xFAblico) y Piper sharvard (Universidad de Edimburgo, CC BY 3.0). Cuerpos de Nora y Bruno a partir de MakeHuman (CC0).",back:"\u2190 Volver",sub:"24 niveles. Una salida en cada uno.",lvl:"NIVEL",floor:"PLANTA",locked:"Completa el anterior",online:"Para jugar con amigos, abre \xABJugar en l\xEDnea\xBB en el men\xFA de pausa o en la pantalla de inicio",wait:"Conectado. Esperando a que el anfitri\xF3n elija nivel\u2026",inRoom:r=>`En la sala: ${r} jugadores`,goal:{fusibles:"Encuentra fusibles y ll\xE9valos al cuadro el\xE9ctrico",valvulas:"Abre las v\xE1lvulas",palancas:"Sube los interruptores",llave:"Encuentra la llave de la salida",codigo:"Re\xFAne las cifras del c\xF3digo",puertas:"Encuentra la puerta de verdad",correr:"\xA1CORRE hasta la salida!"},goExit:"La salida est\xE1 abierta: \xA1ve hacia ella!",goBox:"Lleva los fusibles al cuadro el\xE9ctrico, cerca de la salida",goKey:"Tienes la llave: abre la salida",goCode:"Tienes el c\xF3digo: \xFAsalo en la salida",use:{fusible:"Coger fusible",llave:"Coger la llave",nota:"Leer la ficha",pila:"Coger pila",termo:"Coger termo",valvula:"Mant\xE9n: abrir la v\xE1lvula",palanca:"Mant\xE9n: subir el interruptor",cuadro:"Mant\xE9n: colocar los fusibles",puerta:"Mant\xE9n: abrir la puerta"},exit:"Abrir la salida",hide:"Esconderte",unhide:"Salir",rev:r=>`Mant\xE9n: levantar a ${r}`,got:{fusible:"Fusible",llave:"\xA1La llave!",pila:"Pila de repuesto",termo:"Termo de caldo"},digit:(r,e)=>`Cifra ${r} del c\xF3digo: ${e}`,opened:"Se ha abierto la salida",needF:"Faltan fusibles",needK:"Est\xE1 cerrada con llave",needG:"Todav\xEDa no tiene corriente",wrongDoor:"Detr\xE1s solo hay pared. Algo te devuelve al principio\u2026",wrongCode:"C\xF3digo incorrecto. Eso ha hecho ruido.",code:"C\xF3digo de salida",codeS:r=>`Fichas encontradas: ${r}`,del:"Borrar",noBatt:"Sin pilas",noTherm:"No te queda caldo",noGlow:"No te quedan balizas",drank:"Entras en calor: recuperas la cordura",caught:r=>`Te ha atrapado: ${r}`,dark:"La oscuridad ha podido contigo",fell:r=>`${r} ha ca\xEDdo. \xA1Lev\xE1ntalo!`,downed:"Has ca\xEDdo. Espera a que te levanten",saved:r=>`Has levantado a ${r}`,lives:r=>r===1?"Queda 1 intento":`Quedan ${r} intentos`,gather:(r,e)=>`Esperando al grupo en la salida: ${r}/${e}`,clear:"Nivel superado",next:"Siguiente nivel",nextF:"Seguir bajando",finish:"Terminar y guardar",waitHost:"El anfitri\xF3n elige cu\xE1ndo seguir",time:"Tiempo",hits:"Golpes recibidos",none:"Ninguno",starsT:"Estrellas",newB:"Aqu\xED vive",resume:"Volver al juego",menu:"Men\xFA principal",over:"Te quedas en el trasfondo",overS:r=>`Has llegado al nivel ${r}`,overD:r=>`Has bajado ${r} plantas`,home:"Has vuelto a casa",homeS:"La puerta da a tu habitaci\xF3n. La luz del pasillo zumba un poco.",hostLeft:"Se ha cerrado la sala",hostWait:"Esperando al anfitri\xF3n\u2026",gfx:"Gr\xE1ficos",gfxN:["Baja","Media","Alta","Ultra"],sens:"Sensibilidad",fov:"Campo de visi\xF3n",vhs:"C\xE1mara de v\xEDdeo antigua",shake:"Sacudidas y sustos",on:"S\xED",off:"No",bright:"Brillo",inv:"Invertir eje vertical",lowered:"Calidad gr\xE1fica reducida para que vaya fluido",lock:"Haz clic para mirar con el rat\xF3n",keys:"WASD mover \xB7 May\xFAs correr \xB7 C agacharse \xB7 E usar \xB7 F linterna \xB7 R pila \xB7 Q termo \xB7 G baliza",hp:"Salud",san:"Cordura",stam:"Aguante",empty:"Agotado"},en:{load:"Slipping through the wall\u2026",play:"Continue",newg:"Start",pick:"Choose level",descent:"Descent",descentS:"Random floors, each worse than the last. How far down can you go?",explore:"Exploration",exploreS:"Wander any level without creatures",beasts:"Creatures",beastsS:"How each one behaves",settings:"Settings",cines:"Cutscenes",cinesS:"Watch the story again",cineL:"Unlocks when you reach that part of the story",skip:"Skip",credits:"Voices and models",creditsS:"Synthetic voices: Kokoro 82M (Apache 2.0), Piper davefx (public domain) and Piper sharvard (University of Edinburgh, CC BY 3.0). Nora and Bruno\u2019s bodies are based on MakeHuman (CC0).",back:"\u2190 Back",sub:"24 levels. One way out of each.",lvl:"LEVEL",floor:"FLOOR",locked:"Complete the previous one",online:"To play with friends, open \u201CPlay online\u201D in the pause menu or on the start screen",wait:"Connected. Waiting for the host to choose a level\u2026",inRoom:r=>`In the room: ${r} players`,goal:{fusibles:"Find fuses and take them to the fuse box",valvulas:"Open the valves",palancas:"Raise the switches",llave:"Find the exit key",codigo:"Gather the code digits",puertas:"Find the real door",correr:"RUN for the exit!"},goExit:"The exit is open: go!",goBox:"Take the fuses to the fuse box near the exit",goKey:"You have the key: open the exit",goCode:"You have the code: use it at the exit",use:{fusible:"Take fuse",llave:"Take the key",nota:"Read the card",pila:"Take battery",termo:"Take flask",valvula:"Hold: open the valve",palanca:"Hold: raise the switch",cuadro:"Hold: insert the fuses",puerta:"Hold: open the door"},exit:"Open the exit",hide:"Hide",unhide:"Get out",rev:r=>`Hold: pick ${r} up`,got:{fusible:"Fuse",llave:"The key!",pila:"Spare battery",termo:"Flask of broth"},digit:(r,e)=>`Code digit ${r}: ${e}`,opened:"The exit has opened",needF:"Fuses are missing",needK:"It is locked",needG:"It has no power yet",wrongDoor:"There is only wall behind it. Something sends you back to the start\u2026",wrongCode:"Wrong code. That made noise.",code:"Exit code",codeS:r=>`Cards found: ${r}`,del:"Delete",noBatt:"No batteries left",noTherm:"No broth left",noGlow:"No markers left",drank:"You warm up: your sanity returns",caught:r=>`Caught by: ${r}`,dark:"The darkness got the better of you",fell:r=>`${r} is down. Pick them up!`,downed:"You're down. Wait for someone to pick you up",saved:r=>`You picked ${r} up`,lives:r=>r===1?"1 try left":`${r} tries left`,gather:(r,e)=>`Waiting for the group at the exit: ${r}/${e}`,clear:"Level cleared",next:"Next level",nextF:"Keep going down",finish:"Finish and save",waitHost:"The host decides when to go on",time:"Time",hits:"Hits taken",none:"None",starsT:"Stars",newB:"Here lives",resume:"Back to the game",menu:"Main menu",over:"You stay behind everything",overS:r=>`You reached level ${r}`,overD:r=>`You went down ${r} floors`,home:"You are back home",homeS:"The door opens into your bedroom. The hallway light hums a little.",hostLeft:"The room was closed",hostWait:"Waiting for the host\u2026",gfx:"Graphics",gfxN:["Low","Medium","High","Ultra"],sens:"Sensitivity",fov:"Field of view",vhs:"Old camcorder look",shake:"Shakes and jump scares",on:"On",off:"Off",bright:"Brightness",inv:"Invert vertical axis",lowered:"Graphics quality lowered to keep it smooth",lock:"Click to look with the mouse",keys:"WASD move \xB7 Shift run \xB7 C crouch \xB7 E use \xB7 F torch \xB7 R battery \xB7 Q flask \xB7 G marker",hp:"Health",san:"Sanity",stam:"Stamina",empty:"Empty"}},yy=`
.tf{position:absolute;inset:0;overflow:hidden;color:#f3efe2;font-family:inherit;user-select:none}.tf canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:none}
.tf .hud{position:absolute;inset:0;pointer-events:none;z-index:10;text-shadow:0 1px 3px #000,0 0 10px rgba(0,0,0,.6);font-weight:600}
.tf .goal{position:absolute;left:calc(16px + env(safe-area-inset-left));top:14px;max-width:min(38vw,340px);font-size:14px;line-height:1.35}.tf .goal b{display:block;font-size:11px;letter-spacing:.16em;opacity:.65;font-weight:700}.tf .goal i{font-style:normal;color:#F2D36B}
.tf .bars{position:absolute;left:calc(16px + env(safe-area-inset-left));bottom:16px;width:168px;display:grid;gap:7px}.tf .bar{display:grid;grid-template-columns:62px 1fr;gap:8px;align-items:center;font-size:11px;letter-spacing:.03em}.tf .bar u{display:block;height:5px;border-radius:3px;background:rgba(255,255,255,.16);overflow:hidden}.tf .bar u s{display:block;height:100%;background:#fff;border-radius:3px;transform-origin:left}
.tf .inv{position:absolute;right:calc(16px + env(safe-area-inset-right));bottom:16px;display:flex;gap:14px;font-size:14px;align-items:center}.tf .inv span{display:flex;gap:5px;align-items:center}.tf .inv em{font-style:normal;opacity:.55;font-size:10px;border:1px solid rgba(255,255,255,.35);border-radius:4px;padding:0 4px}
.tf.nohud .zg-touch{display:none}.tf.touch .bars{bottom:auto;top:78px;width:140px}.tf.touch .inv{bottom:auto;top:14px}.tf.touch .inv em{display:none}
.tf .dot{position:absolute;left:50%;top:50%;width:5px;height:5px;margin:-2.5px;border-radius:50%;background:rgba(255,255,255,.55)}.tf .dot.on{width:11px;height:11px;margin:-5.5px;background:none;border:2px solid #F2D36B}
.tf .use{position:absolute;left:50%;top:58%;transform:translateX(-50%);font-size:15px;white-space:nowrap;display:flex;gap:8px;align-items:center}.tf .use em{font-style:normal;background:#f3efe2;color:#15130d;border-radius:5px;padding:1px 8px;text-shadow:none;font-weight:800}.tf.touch .use em{display:none}
.tf .hold{position:absolute;left:50%;top:calc(58% + 30px);width:150px;height:4px;margin-left:-75px;background:rgba(255,255,255,.2);border-radius:2px;overflow:hidden}.tf .hold s{display:block;height:100%;background:#F2D36B}
.tf .msg{position:absolute;left:50%;bottom:21%;transform:translateX(-50%);text-align:center;font-size:17px;width:min(82vw,620px);transition:opacity .35s}
.tf .title{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:max(24vh,156px) 8vw 0;text-align:center;gap:6px;transition:opacity .7s}.tf .title small{letter-spacing:.42em;font-size:13px;opacity:.7;margin-right:-.42em}.tf .title h1{font-size:clamp(30px,5.4vw,62px);font-weight:800;margin:0;letter-spacing:-.01em;line-height:1.05}.tf .title p{margin:8px 0 0;font-size:clamp(14px,1.6vw,18px);max-width:560px;font-weight:500;opacity:.9}
.tf .mates{position:absolute;right:calc(16px + env(safe-area-inset-right));top:14px;font-size:13px;text-align:right;line-height:1.5}.tf.touch .mates{top:44px}
.tf .slats{position:absolute;inset:0;background:repeating-linear-gradient(180deg,rgba(4,5,6,.98) 0 3.4vh,rgba(4,5,6,.05) 4vh 9.2vh,rgba(4,5,6,.98) 9.8vh 11vh);-webkit-mask:linear-gradient(#000,#000);opacity:0;transition:opacity .25s}
.tf .rec{position:absolute;right:20px;top:50%;font:700 14px ui-monospace,Menlo,monospace;letter-spacing:.06em;opacity:.8;text-align:right;line-height:1.5}.tf .load{position:absolute;inset:0;z-index:30;background:#0b0a07;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-weight:600;transition:opacity .5s}.tf .load u{width:220px;height:3px;background:rgba(255,255,255,.14);overflow:hidden;border-radius:2px}.tf .load s{display:block;height:100%;background:#E3C04A;width:0;transition:width .2s}
.tf .lk{position:absolute;left:50%;top:66%;transform:translateX(-50%);font-size:13px;text-align:center;opacity:.9;width:90vw}`+Fp,Up=["quieto","andar","correr","atacar","huir"],_y=[.0012,.0019,.0027,.0038],$h=[65,74,84],Op=[.8,1,1.3,1.65],by={valvula:2.4,palanca:.8,cuadro:1.2,puerta:1},My={async create(r){let e=Dp[r.locale]??Dp.en,t=r.locale==="en"?1:0,n=r.storage,i={gfx:r.quality==="low"?0:r.quality==="medium"?1:2,sens:1,fov:1,vhs:!1,shake:!0,bright:1,inv:!1,...n.get("settings",{})};r.isTouch&&!i.manual&&(i.gfx=Math.min(i.gfx,1));let s={max:1,stars:{},seen:[],beasts:[],cines:[],...n.get("progress",{})},o=()=>n.set("settings",i),a=()=>n.set("progress",s),l=document.createElement("div");l.className="tf"+(r.isTouch?" touch":"");let c=document.createElement("style");c.textContent=yy,l.appendChild(c);let u=document.createElement("canvas");u.tabIndex=0,l.appendChild(u);let h=document.createElement("div");h.className="hud",l.appendChild(h);let f=(N,J="")=>{let me=document.createElement("div");return me.className=N,me.innerHTML=J,h.appendChild(me),me},d=f("slats"),p=f("goal"),_=f("bars",`<div class="bar"><span>${e.hp}</span><u><s style="background:#E2604F"></s></u></div><div class="bar"><span>${e.san}</span><u><s style="background:#8FC7E8"></s></u></div><div class="bar"><span>${e.stam}</span><u><s style="background:#E9E3CF"></s></u></div>`),m=f("inv"),g=f("dot"),b=f("use"),w=f("hold","<s></s>"),M=f("msg"),E=f("mates"),C=f("rec"),v=f("lk"),S=f("title"),B=[..._.querySelectorAll("s")],O=document.createElement("div");O.className="load",O.innerHTML="<span></span><u><s></s></u>",l.appendChild(O);let z=(N,J=e.load)=>{O.style.opacity="1",O.style.display="",O.children[0].textContent=J,O.querySelector("s").style.width=Math.round(N*100)+"%"},K=()=>{O.style.opacity="0",setTimeout(()=>{O.style.opacity==="0"&&(O.style.display="none")},500)};r.root.appendChild(l),z(.05);let I=Jh(l),P=N=>{for(let J of[p,_,m,g,E])J.style.display=N?"":"none";l.classList.toggle("nohud",!N),N||(b.style.display=w.style.display=v.style.display="none",d.style.opacity="0")};P(!1);let k=0,$=(N,J=3)=>{M.textContent=N,M.style.opacity="1",k=J},Y=jh({root:l,canvas:u,toLogical:(N,J)=>{let me=u.getBoundingClientRect();return{x:N-me.left,y:J-me.top}},isTouch:r.isTouch,onEscape:()=>r.requestPause(),bindings:{left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"],up:["KeyW","ArrowUp"],down:["KeyS","ArrowDown"],run:["ShiftLeft","ShiftRight","pad:7","pad:10"],crouch:["KeyC","ControlLeft"],cpad:["pad:1","touch:crouch"],jump:["Space","pad:0"],use:["KeyE","pad:2","touch:use"],torch:["KeyF","pad:5","touch:torch"],batt:["KeyR","pad:4"],drink:["KeyQ","pad:3","touch:drink"],glow:["KeyG","pad:6","touch:glow"],trun:["touch:run"]},touch:{joystick:"left",buttons:[{id:"use",label:"\u270B",big:!0},{id:"run",label:"\u{1F3C3}"},{id:"torch",label:"\u{1F526}"},{id:"crouch",label:"\u2913"},{id:"drink",label:"\u2615"},{id:"glow",label:"\u271A"}]}}),ie,V=new Tc(r.audio);try{ie=new wc(await Oh(),u,i.gfx,$h[i.fov]),ie.fx=new qr(ie)}catch(N){throw I.destroy(),Y.destroy(),l.remove(),N}let oe=!1,ue=0,ve=performance.now(),Se=!1,j="load",te=null,pe=null,we="story",ye=1,ze=3,rt=0,Ne=1,F=zr("host","",{spawn:{x:0,z:0,ry:0}}),Je=0,Ye=0,dt=0,pt=0,Rt=1,lt=0,It=0,tt=-1,bt=0,Ut=9,ft=!1,H=!1,We=0,qe=0,mt=0,Te=0,Ct=0,Be=0,R=0,y=null,x=-9,A=new Map,G=!1,D=!1,q=0,Q=[],U=null,Z=()=>r.net,le=()=>Z()?.role==="guest",L=()=>Z()?.players??[],se=()=>L().length>0,ne=()=>Z()?.me??"host",de=null,he=(N,J)=>{se()&&Z().send(N,J)},be=N=>N==="host"?0:Math.max(1,parseInt(N.slice(1))-1||1),Pe=()=>te?[...te.players.values()].filter(N=>N!==F):[],Xe=N=>L().find(J=>J.id===N)?.name??"",_e=()=>({k:"lv",l:pe.index,seed:Ne,mode:we,depth:ye,lives:ze,taken:[...te.taken],done:[...te.done],fuses:te.fuses,key:te.key,open:te.open}),He=N=>({k:"p",a:[N.x,N.y,N.z,N.yaw,N.pitch,N.speed,N.batt,N.hp].map(J=>Math.round(J*100)/100),f:(N.crouch?1:0)|(N.run?2:0)|(N.torch?4:0)|(N.down?8:0)|(N.hidden>=0?16:0)|(N.out?32:0)});function et(N){if(oe)return;if(N.type==="join"){!le()&&te&&j!=="menu"&&j!=="cine"&&(Ot(N.id,N.name),he(_e(),N.id)),j==="menu"&&ci();return}if(N.type==="leave"){if(N.id&&N.id!=="host"){te?.players.delete(N.id);return}(le()||!N.id)&&($(e.hostLeft,4),j!=="end"&&Pi(!1));return}let J=N.data;if(!J||typeof J!="object")return;Re.set(N.from,performance.now());let me=!le();switch(J.k){case"hi":me&&te&&j!=="menu"&&j!=="cine"&&(Ot(N.from,Xe(N.from)),he(_e(),N.from));break;case"lv":!me&&N.from==="host"&&Mi[J.l]&&(we=J.mode,ye=J.depth,ze=J.lives,ms(J.l,J.seed,J));break;case"p":{if(!te)break;let fe=te.players.get(N.from)??Ot(N.from,Xe(N.from));if(!fe||!Array.isArray(J.a)||J.a.some(Ve=>!Number.isFinite(Ve)))break;let ge=fe.down;[fe.x,fe.y,fe.z,fe.yaw,fe.pitch,fe.speed,fe.batt,fe.hp]=J.a,fe.crouch=!!(J.f&1),fe.run=!!(J.f&2),fe.torch=!!(J.f&4),fe.down=!!(J.f&8),fe.hidden=J.f&16?0:-1,fe.out=!!(J.f&32),fe.down&&!ge&&($(e.fell(fe.name),4),V.play("down",[fe.x,1,fe.z]));break}case"b":if(!me&&te&&J.o===pe?.index)for(let fe of J.a){let ge=te.beasts.find(Ve=>Ve.id===fe[0]);ge&&(ge.x=fe[1],ge.y=fe[2],ge.z=fe[3],ge.yaw=fe[4],ge.st=Up[fe[5]]??"quieto",ge.pose=fe[6])}break;case"ev":if(!me&&te&&N.from==="host"){let fe=J.e,ge=pe.objs.find(St=>St.id===fe.obj)??null,Ve=te.beasts.find(St=>St.id===fe.b);fe.t==="take"&&ge&&(te.taken.add(ge.id),ge.k==="fusible"&&te.fuses++,ge.k==="llave"&&(te.key=!0)),fe.t==="done"&&ge&&te.done.add(ge.id),fe.t==="wrong"&&ge&&te.done.add(ge.id),fe.t==="open"&&(te.open=!0),Qi({...fe,obj:ge,b:Ve})}break;case"use":me&&te?.use(N.from,J.id);break;case"exit":me&&te?.useExit(N.from);break;case"code":me&&te?.tryCode(N.from,String(J.c));break;case"gl":[J.x,J.y,J.z].every(Number.isFinite)&&ae(J.x,J.y,J.z);break;case"up":J.to===ne()&&F.down&&(F.down=!1,F.hp=45,F.downT=0,Ut=0,V.play("revive"));break;case"dead":me&&gs();break;case"resp":me||(ze=J.lives,$(e.lives(ze+1)),(F.out||F.down)&&Xs());break;case"fin":me||(bn(),ye=J.depth,Pi(J.win));break;case"cine":!me&&N.from==="host"&&J.n in Ws&&Ji(J.n,null);break;case"menu":me||(bn(),j="menu",D=!0,ci());break}}let Re=new Map,ct=(N,J)=>performance.now()-(Re.get(N)??performance.now())>J;function Ot(N,J){if(!te||!pe||N===ne())return null;let me=te.players.get(N);return me||(me=zr(N,J||N,pe,be(N)),te.players.set(N,me),Re.set(N,performance.now())),me}function bn(){if(U){let N=U;U=null,N.ended=!0,N.dispose()}}async function Ji(N,J,me=1){bn();let fe=++R;if(I.close(),j="cine",P(!1),S.style.opacity="0",Te=0,M.style.opacity="0",pt=0,V.quiet(),document.pointerLockElement&&document.exitPointerLock(),z(.05,Ws[N][t]),!le()&&J&&he({k:"cine",n:N}),re(),await new Promise(Ve=>setTimeout(Ve,40)),oe||fe!==R)return;ie.fx.clear(),ie.clear();let ge=U=new Rc(N,{gfx:ie,bus:r.audio,box:l,lang:t?"en":"es",shake:i.shake,seed:me,exposure:()=>Op[i.bright],skipLabel:e.skip+" \u25B8",canSkip:!0,onEnd:()=>{U===ge&&(U=null),!(oe||fe!==R)&&(s.cines.includes(N)||(s.cines.push(N),a()),J?J():z(1,e.hostWait))}});try{await ge.prepare(Ve=>{U===ge&&z(Ve,Ws[N][t])})}catch(Ve){if(console.error(Ve),U!==ge||oe||fe!==R)return;bn(),J?J():z(1,e.hostWait);return}oe||fe!==R||(K(),u.focus({preventScroll:!0}),ve=performance.now())}async function ms(N,J,me){bn();let fe=++R;if(I.close(),j="load",P(!1),z(.05,`${we==="descent"?e.floor+" "+ye:e.lvl+" "+(N+1)} \xB7 ${Mi[N].name[t]}`),pt=0,await new Promise(yt=>setTimeout(yt,40)),oe||fe!==R)return;Ne=J;let ge=Qo(N,J,we==="descent"?Math.floor((ye-1)/4):0);pe=ge;let Ve=kr(ge,i.gfx>0?1:.5);if(re(),await ie.build(ge,yt=>z(yt,O.children[0].textContent)),oe||fe!==R)return;ie.warm(),te=new ea(ge,we==="explore"?0:we==="descent"?.6+Math.min(1.6,ye*.08):.35+.65*Math.min(1,N/13),Ve);let St=F;F=zr(ne(),"",ge,be(ne())),(ye>1||me)&&(F.pilas=St.pilas,F.termos=St.termos,F.batt=Math.max(55,St.batt)),te.players.set(F.id,F);for(let yt of L())Ot(yt.id,yt.name);if(me){for(let yt of me.taken){te.taken.add(yt);let dn=ge.objs.find(Sn=>Sn.id===yt);dn?.k==="nota"&&A.set(dn.pos,dn.d)}for(let yt of me.done)te.done.add(yt);te.fuses=me.fuses,te.key=me.key,te.open=me.open||te.open}me?A=new Map([...A].filter(([yt,dn])=>ge.code[yt-1]===String(dn)&&me.taken.length)):(A=new Map,he(_e())),ie.fx.clear(),(ge.def.goal==="correr"||ge.def.goal==="valvulas")&&ie.fx.load(),Ye=0,dt=0,Je=0,It=0,tt=-1,rt=0,Ut=9,ft=H=!1,y=null,D=!1,x=-9,G=!1,We=0,Ct=Be=0,V.level(ge.def),s.seen.includes(N)||(s.seen.push(N),s.seen.length>=12&&r.unlock("explorer"));let nt=we==="explore"?[]:[...new Set(ge.beasts.map(yt=>yt.k))].filter(yt=>!s.beasts.includes(yt));s.beasts.push(...nt),a(),S.innerHTML="";let kt=(yt,dn)=>{let Sn=document.createElement(yt);Sn.textContent=dn,S.appendChild(Sn)};kt("small",we==="descent"?`${e.floor} ${ye}`:`${e.lvl} ${N+1}`),kt("h1",ge.def.name[t]),kt("p",ge.def.hint[t]);for(let yt of nt.slice(0,r.isTouch?1:2))kt("p",`${e.newB}: ${Hs[yt].name[t]}. ${Hs[yt].tip[t]}`);S.style.opacity="1",Te=nt.length?7.5:4.5,ge.def.goal==="correr"&&(Te=3),ge.def.lamp.dead>.6&&(F.torch=!0),j="play",Rt=1,P(!0),K(),ie.render(te,F,.016,Ie()),u.focus({preventScroll:!0}),ve=performance.now()}let Yr=()=>Math.random()*2**31|0,Ri=(N,J,me=1)=>{we=J,ye=me,me===1&&(ze=2+Math.min(2,L().length),F.pilas=F.termos=0,F.batt=100);let fe=Yr(),ge=J==="story"?Ac[N]:void 0;ge&&!s.cines.includes(ge)?Ji(ge,()=>{ms(N,fe)},fe):ms(N,fe)},Kr=N=>{let J=Math.min(23,4+N*3),me=pe?.index??-1,fe=0;do fe=Math.floor(Math.random()*(J+1));while(fe===me);return fe};function Ci(){le()||!pe||Ri(we==="descent"?Kr(ye+1):Math.min(23,pe.index+1),we,ye+1)}function $r(){if(j!=="play"||!pe||!te)return;j="won",document.pointerLockElement&&document.exitPointerLock(),V.play("done");let N=pe.index,J=pe.w*3.2,me=1+(F.hits===0?1:0)+(rt<J?1:0);if(we!=="explore"&&(r.unlock("first_exit"),F.hits===0&&r.unlock("untouched"),Mi[N].goal==="correr"&&r.unlock("runner"),we==="descent"&&ye>=5&&r.unlock("descent5")),we==="story"){s.stars[N+1]=Math.max(s.stars[N+1]??0,me),s.max=Math.max(s.max,Math.min(24,N+2));for(let fe of[8,16,24])N+1===fe&&r.unlock("level"+fe);a()}Rt=.25,setTimeout(()=>{if(oe||j!=="won")return;if(P(!1),we==="story"&&N===23){le()||Ji("casa",()=>{he({k:"fin",depth:ye,win:!0}),Pi(!0)});return}let fe=[{label:e.time,badge:qs(rt),info:!0},{label:e.hits,badge:F.hits?String(F.hits):e.none,info:!0}];we==="story"&&fe.unshift({label:e.starsT,badge:"\u2605".repeat(me)+"\u2606".repeat(3-me),info:!0}),le()?fe.push({label:e.waitHost,info:!0}):fe.push({label:we==="descent"?e.nextF:e.next,icon:"\u25B6",onClick:Ci},we==="explore"?{label:e.menu,onClick:()=>{he({k:"menu"}),Ys()}}:{label:e.finish,onClick:()=>{he({k:"fin",depth:ye,win:!0}),Pi(!0)}}),I.menu({title:e.clear,subtitle:pe.def.name[t],items:fe})},1300)}let qs=N=>`${Math.floor(N/60)}:${String(Math.floor(N%60)).padStart(2,"0")}`;function Pi(N){if(j==="end"||oe)return;j="end",document.pointerLockElement&&document.exitPointerLock(),I.close();let J=(pe?.index??0)+1,me=we==="descent"?ye:J;P(!1),r.end({score:me,win:N,noRecord:we==="explore",players:1+L().length,title:N?J===24&&we==="story"?e.home:e.clear:e.over,subtitle:we==="descent"?e.overD(ye):e.overS(J),stats:[[e.time,qs(rt)],[e.hits,F.hits]]})}function gs(){if(!(le()||!te||j!=="play")&&!(rt-x<3)){if(x=rt,ze--,ze<0){he({k:"fin",depth:ye,win:!1}),j="lost",V.play("lost"),Rt=0,setTimeout(()=>Pi(!1),2300);return}he({k:"resp",lives:ze}),$(e.lives(ze+1));for(let N of te.beasts){let J=te.m.beasts[N.id];(Math.hypot(N.x-te.m.spawn.x,N.z-te.m.spawn.z)<16||te.m.def.goal==="correr")&&(N.x=J.x,N.z=J.z,N.y=0),N.st="quieto",N.mem=0,N.target="",N.wait=4,N.lunge=0,N.rest=0,N.cd=1}te.m.def.goal==="correr"&&(te.t=0),(F.out||F.down||F.hp<=0)&&Xs()}}function Xs(){if(!pe)return;let N=zr(F.id,F.name,pe,be(F.id));Object.assign(F,{...N,pilas:F.pilas,termos:F.termos,batt:Math.max(45,F.batt),balizas:Math.max(2,F.balizas),hits:F.hits,torch:pe.def.lamp.dead>.6}),y=null,We=0,dt=0,pt=0,Rt=1,Ut=0}function jr(N){if(!(F.down||F.out||j!=="play")){if(F.torch=!1,F.hidden>=0&&Ae(),Pe().some(J=>!J.down&&!J.out)){F.down=!0,F.hp=1,F.downT=40,V.play("down"),$(e.downed,5);return}F.out=!0,F.hp=0,We=2.6,Rt=0,V.play("down"),$(N,3.4)}}function Qi(N){let J="obj"in N?N.obj:null,me=J?[J.x,1,J.z]:void 0,fe="id"in N&&N.id===F.id;switch(N.t){case"take":{let ge=J.k;V.play(ge==="llave"?"key":"pick",me),ie.markTaken(J.id),ge==="nota"?(A.set(J.pos,J.d),$(e.digit(J.pos,J.d),4)):ge==="fusible"||ge==="llave"?$(ge==="fusible"?`${e.got[ge]} ${te.progress()[0]}/${te.need}`:e.got[ge]):fe&&($(e.got[ge],1.8),ge==="pila"?F.pilas++:F.termos++);break}case"done":{let ge=ie.fx,Ve=J.x+Math.sin(J.ry)*.25,St=J.z+Math.cos(J.ry)*.25;J.k==="valvula"?ge.flip("polvo",Ve,1.1,St,1.7,2.6,{op:.55,lit:.8,v:[Math.sin(J.ry),.3,Math.cos(J.ry)]}):(ge.sparks(Ve,1.35,St,J.k==="cuadro"?90:45,4.5,.7,[Math.sin(J.ry)*1.6,.5,Math.cos(J.ry)*1.6]),ge.light(Ve,1.4,St,1.4,[1.6,2.6,4],.5),V.play("spark",me))}V.play(J.k==="valvula"?"valve":J.k==="palanca"?"lever":"fuse",me),(J.k==="valvula"||J.k==="palanca")&&$(`${te.done.size}/${te.need}`,2);break;case"open":ie.fx.sparks(pe.exit.x+Math.sin(pe.exit.ry)*.2,2.2,pe.exit.z+Math.cos(pe.exit.ry)*.2,60,3.5,.2),V.play("open",[pe.exit.x,1.5,pe.exit.z]),$(e.opened,3.5);break;case"wrong":if(N.id.startsWith("out:")){N.id.slice(4)===F.id&&Ae();break}J?(V.play("wrong",me),fe&&($(e.wrongDoor,4),F.san=Math.max(5,F.san-20),pt=0,F.x=pe.spawn.x,F.z=pe.spawn.z,F.y=0)):(V.play("wrong"),fe&&$(e.wrongCode));break;case"need":fe&&(V.play("wrong"),$(N.what==="fuses"?e.needF:N.what==="key"?e.needK:e.needG));break;case"keypad":fe&&la("");break;case"alert":if(N.b){let ge=Math.hypot(N.b.x-F.x,N.b.z-F.z);N.b.k==="reptador"&&N.b.st==="huir"&&F.torch&&ge<9?r.unlock("crawler"):ge<16&&((N.b.k!=="maniqui"||ge<5)&&V.play("alert"),Je=Math.max(Je,.8),i.shake&&ge<6&&(lt=Math.max(lt,.02)))}break;case"hit":if(fe&&j==="play"&&!F.down&&!F.out){if(F.hurtT>.9&&N.by!=="polilla")break;if(F.hidden>=0&&Ae(),F.hp-=N.dmg,F.san=Math.max(0,F.san-N.san),F.batt=Math.max(0,F.batt-N.batt),F.hurtT=N.by==="polilla"?F.hurtT:1.6,F.stam=Math.max(F.stam,55),F.tired=!1,N.by!=="polilla"&&F.hits++,dt=Math.min(1,dt+N.dmg/45),Ut=0,V.play("hurt"),i.shake){lt=.05;let ge=Math.atan2(N.bx-F.x,N.bz-F.z);N.dmg>20&&(F.yaw=ge,F.pitch=.05)}F.hp<=0&&jr(e.caught(Hs[N.by].name[t]))}break;case"complete":$r();break}}function la(N){document.pointerLockElement&&document.exitPointerLock();let J=[1,2,3,4].map(fe=>A.get(fe)??"?").join(" "),me=fe=>{V.play("beep");let ge=N+fe;if(ge.length>=4){I.close(),le()?he({k:"code",c:ge},"host"):te?.tryCode(F.id,ge);return}la(ge)};I.menu({title:`${e.code}: ${(N+"____").slice(0,4).split("").join(" ")}`,subtitle:e.codeS(J),columns:5,compact:!0,closeLabel:e.back,onClose:()=>{u.focus()},items:[..."1234567890"].map(fe=>({label:fe,onClick:()=>me(fe)}))})}async function Ys(){j="menu",await ca(),ci()}async function ca(){let N=++R,J=Math.floor(Math.random()*Math.min(24,s.max+2));z(.1);let me=Qo(J,Yr());pe=me,re(),await ie.build(me,fe=>z(fe)),!(oe||N!==R)&&(te=new ea(me,0,ie.lm),F=zr("host","",me),q=F.yaw,V.level(me.def),Rt=.72,K())}function ci(){if(oe)return;if(P(!1),S.style.opacity="0",Te=0,document.pointerLockElement&&document.exitPointerLock(),le()){D=!0,I.menu({title:"Trasfondo",subtitle:e.wait,items:[{label:e.inRoom(1+L().length),info:!0}]});return}let N=s.max,J=[{label:N>1?e.play:e.newg,sub:`${e.lvl} ${N} \xB7 ${Mi[N-1].name[t]}`,icon:"\u25B6",color:"#E3C04A",onClick:()=>Ri(N-1,"story")},{label:e.pick,sub:`\u2605 ${Object.values(s.stars).reduce((me,fe)=>me+fe,0)}/72`,icon:"\u25A6",onClick:()=>ua("story")},{label:e.descent,sub:e.descentS,icon:"\u2913",onClick:()=>Ri(Kr(1),"descent")},{label:e.explore,sub:e.exploreS,icon:"\u25CE",onClick:()=>ua("explore")},{label:e.beasts,sub:e.beastsS,icon:"\u2609",onClick:ha},{label:e.cines,sub:e.cinesS,icon:"\u{1F3AC}",onClick:Cc},{label:e.settings,icon:"\u2699",onClick:()=>T(ci)}];I.menu({title:"Trasfondo",subtitle:se()?e.inRoom(1+L().length):`${e.sub} ${e.online}`,columns:2,items:J})}let ua=N=>I.menu({title:N==="story"?e.pick:e.explore,columns:3,closeLabel:e.back,onClose:ci,items:Mi.map((J,me)=>{let fe=N==="explore"||me<s.max;return{label:`${me+1}. ${J.name[t]}`,sub:fe?e.goal[J.goal]:e.locked,badge:N==="story"&&s.stars[me+1]?"\u2605".repeat(s.stars[me+1]):void 0,disabled:!fe,onClick:()=>Ri(me,N)}})}),Cc=()=>I.menu({title:e.cines,columns:2,closeLabel:e.back,onClose:ci,items:[...Object.keys(Ws).map(N=>{let J=Object.keys(Ac).find(fe=>Ac[+fe]===N),me=s.cines.includes(N)||(J?s.max>+J+1:!!s.stars[24]);return{label:me?Ws[N][t]:"???",sub:me?void 0:e.cineL,icon:"\u25B6",disabled:!me,onClick:()=>{Ji(N,()=>{he({k:"menu"}),Ys()},Yr())}}}),{label:e.credits,sub:e.creditsS,info:!0}]}),ha=()=>I.menu({title:e.beasts,columns:2,closeLabel:e.back,onClose:ci,items:Object.keys(Hs).map(N=>({label:Hs[N].name[t],sub:Hs[N].tip[t],info:!0}))});function T(N){let J=()=>{o(),T(N)},me=fe=>fe?e.on:e.off;I.menu({title:e.settings,columns:2,closeLabel:e.back,onClose:N,items:[{label:e.gfx,badge:e.gfxN[i.gfx],onClick:()=>{i.gfx=(i.gfx+1)%4,i.manual=!0,X(),J()}},{label:e.bright,badge:String(i.bright+1),onClick:()=>{i.bright=(i.bright+1)%4,J()}},{label:e.sens,badge:String(i.sens+1),onClick:()=>{i.sens=(i.sens+1)%4,J()}},{label:e.fov,badge:$h[i.fov]+"\xB0",onClick:()=>{i.fov=(i.fov+1)%3,J()}},{label:e.vhs,badge:me(i.vhs),onClick:()=>{i.vhs=!i.vhs,J()}},{label:e.shake,badge:me(i.shake),onClick:()=>{i.shake=!i.shake,J()}},{label:e.inv,badge:me(i.inv),onClick:()=>{i.inv=!i.inv,J()}}]})}function X(){ie.level=i.gfx,ie.torch.castShadow=i.gfx>0,ie.applyLevel(),Tt()}let ce=new Ht;ie.scene.add(ce);function re(){ce.clear(),Q.length=0}function ae(N,J,me){let fe=new Ht;for(let ge of ie.models.parts.get("baliza")??[]){let Ve=new _t(ge.geo,ie.mat(ge.mat));Ve.applyMatrix4(ge.mx),fe.add(Ve)}fe.position.set(N,J,me),ce.add(fe),ie.glows.push({x:N,y:J+.15,z:me,r:.75,c:new Ee(.25,1.3,.45)}),V.play("glow",[N,J,me])}function Ae(){F.hidden<0||(F.hidden=-1,y&&(F.x=y[0],F.z=y[1]),y=null,V.play("locker"))}function Fe(){if(!te||!pe||F.down||F.out)return null;if(F.hidden>=0)return{kind:"hide",id:-2,label:e.unhide,hold:0};let N=null,J=0,me=Math.sin(F.yaw),fe=Math.cos(F.yaw),ge=(Ve,St,nt,kt,yt)=>{let dn=Ve-F.x,Sn=St-F.z,hi=Math.hypot(dn,Sn);if(hi>nt)return;let Ks=(dn*me+Sn*fe)/(hi||1);if(Ks<.6&&hi>.75)return;let Ke=(1+Ks)*kt/(.6+hi);Ke>J&&(hi<.8||te.los(F.x,F.z,Ve-dn/hi*.4,St-Sn/hi*.4))&&(J=Ke,N=yt())};for(let Ve of Pe())Ve.down&&!Ve.out&&ge(Ve.x,Ve.z,2,3,()=>({kind:"mate",id:-3,p:Ve,label:e.rev(Ve.name),hold:3}));for(let Ve of pe.objs)!te.taken.has(Ve.id)&&!te.done.has(Ve.id)&&!(Ve.k==="cuadro"&&te.open)&&ge(Ve.x,Ve.z,2,1.4,()=>({kind:"obj",id:Ve.id,o:Ve,label:e.use[Ve.k],hold:by[Ve.k]??0}));return!te.open&&pe.def.goal!=="puertas"&&ge(pe.exit.x,pe.exit.z,1.9,1.2,()=>({kind:"exit",id:-1,label:e.exit,hold:0})),pe.hides.forEach(Ve=>ge(Ve.x,Ve.z,1.5,.8,()=>({kind:"hide",id:-2,label:e.hide,hold:0}))),N}function Ce(N){if(!(!te||!pe)){if(N.kind==="obj")le()?he({k:"use",id:N.id},"host"):te.use(F.id,N.id);else if(N.kind==="exit")le()?he({k:"exit"},"host"):te.useExit(F.id);else if(N.kind==="mate"&&N.p)he({k:"up",to:N.p.id}),N.p.down=!1,r.unlock("revive"),$(e.saved(N.p.name)),V.play("revive");else if(N.kind==="hide"){if(F.hidden>=0){Ae();return}let J=-1,me=1.7;if(pe.hides.forEach((ge,Ve)=>{let St=Math.hypot(ge.x-F.x,ge.z-F.z);St<me&&(me=St,J=Ve)}),J<0)return;let fe=pe.hides[J];if(Pe().some(ge=>ge.hidden>=0&&Math.hypot(ge.x-fe.x,ge.z-fe.z)<.3))return;te.beasts.some(ge=>ge.st==="correr"&&Math.hypot(ge.x-F.x,ge.z-F.z)<18)&&r.unlock("hidden"),y=[fe.x+Math.sin(fe.ry)*.75,fe.z+Math.cos(fe.ry)*.75],F.hidden=J,F.x=fe.x,F.z=fe.z,F.yaw=fe.ry,F.pitch=0,F.torch=!1,V.play("locker")}}}let Ie=()=>({fov:$h[i.fov],shake:lt+(i.shake?ie.fx.shake*.6:0),san:Math.min(1,Ye),hurt:dt,fade:pt,vhs:i.vhs,target:tt,hold:It,menu:j==="menu"}),ke=(N,J)=>{if(j!=="play"||I.open||Se)return;let me=_y[i.sens];if(F.yaw-=N*me,F.pitch=Math.max(-1.45,Math.min(1.45,F.pitch-J*me*(i.inv?-1:1))),F.hidden>=0){let fe=pe.hides[F.hidden];if(fe){let ge=F.yaw-fe.ry;for(;ge>Math.PI;)ge-=6.2832;for(;ge<-Math.PI;)ge+=6.2832;F.yaw=fe.ry+Math.max(-.7,Math.min(.7,ge))}}},Ze=N=>{document.pointerLockElement===u&&Math.abs(N.movementX)<400&&ke(N.movementX,N.movementY)},it=new Map,Oe=N=>{if(j==="play"&&!I.open&&N.pointerType==="mouse"&&document.pointerLockElement!==u)try{u.requestPointerLock()?.catch?.(()=>{})}catch{}it.set(N.pointerId,[N.clientX,N.clientY])},ut=N=>{let J=it.get(N.pointerId);if(!J||document.pointerLockElement===u)return;let me=N.pointerType==="mouse"?1.6:2.6;ke((N.clientX-J[0])*me,(N.clientY-J[1])*me),it.set(N.pointerId,[N.clientX,N.clientY])},qt=N=>it.delete(N.pointerId);document.addEventListener("mousemove",Ze),u.addEventListener("pointerdown",Oe),u.addEventListener("pointermove",ut),u.addEventListener("pointerup",qt),u.addEventListener("pointercancel",qt);let Tt=()=>{let N=l.getBoundingClientRect();N.width>2&&N.height>2&&ie.resize(N.width,N.height)},Et=new ResizeObserver(Tt);Et.observe(l),Tt();let Zt=5,De=3;function hn(N){let J=pe,me=ie.fx;if(Zt-=N,Zt<=0){Zt=5+Math.random()*9;let St=J.lamps.filter(kt=>(kt.flick||!kt.on)&&Math.hypot(kt.x-F.x,kt.z-F.z)<11&&te.los(F.x,F.z,kt.x,kt.z)),nt=St[Math.floor(Math.random()*St.length)];nt&&(me.sparks(nt.x,nt.y-.12,nt.z,34,2.4,0),me.light(nt.x,nt.y-.3,nt.z,1.2,[1.5,2.2,3.2],.25),V.play("spark",[nt.x,nt.y,nt.z]))}if(J.def.goal!=="correr"||i.gfx===0||(De-=N,De>0||F.speed<1))return;let fe=0,ge=0,Ve=!1;for(let St=0;St<14&&!Ve;St++){let nt=F.yaw+(Math.random()-.5)*(St<7?.8:6.28),kt=6+Math.random()*9;fe=F.x+Math.sin(nt)*kt,ge=F.z+Math.cos(nt)*kt;let yt=Math.floor(fe/xe),dn=Math.floor(ge/xe);Ve=yt>0&&dn>0&&yt<J.w-1&&dn<J.h-1&&!J.solid[dn*J.w+yt]&&te.los(F.x,F.z,fe,ge)}if(!Ve){De=.3;return}De=3.2+Math.random()*2.6,me.boom(fe,1.3,ge,.95,{flash:.12}),me.shake=Math.min(me.shake,.03),V.play("boom",[fe,1.3,ge])}function Mt(N){let J=te,me=pe;rt+=N,F.id=ne();let fe=!I.open&&!Se&&j==="play";if(fe){let Ke=Zh();for(let pn of Ke)if(pn){let fa=Math.abs(pn.axes[2]??0)>.14?pn.axes[2]:0,Pc=Math.abs(pn.axes[3]??0)>.14?pn.axes[3]:0;(fa||Pc)&&ke(fa*Math.abs(fa)*N*1500,Pc*Math.abs(Pc)*N*1e3)}}let ge=fe?Y.axis():{x:0,y:0};fe&&Y.pressed("cpad")&&(ft=!ft),fe&&Y.pressed("trun")&&(H=!H),H&&Math.hypot(ge.x,ge.y)<.2&&(H=!1),fe&&Y.pressed("run")&&(ft=!1);let Ve={x:ge.x,y:ge.y,run:fe&&(Y.down("run")||H),crouch:fe&&Y.down("crouch")||ft,jump:fe&&Y.pressed("jump")},St=me.def.goal==="correr";if(!F.out){bt+=dp(me,F,Ve,N,St);let Ke=F.run?1.15:F.crouch?.95:.82;bt>Ke&&(bt=0,V.step(me.def.step==="agua"&&F.y>=(me.def.water??-9)?"duro":me.def.gen==="street"&&me.mat[Math.floor(F.z/xe)*me.w+Math.floor(F.x/xe)]===1?"hierba":me.def.step,F.crouch?.18:F.run?.95:.55,F.y<(me.def.water??-9)))}if(fe&&!F.down&&!F.out&&(Y.pressed("torch")&&F.hidden<0&&(F.batt<=0&&F.pilas>0?ui():F.batt<=0?$(e.noBatt,1.6):F.torch=!F.torch,V.play("torch")),Y.pressed("batt")&&(F.pilas>0?ui():$(e.noBatt,1.6)),Y.pressed("drink")&&(F.termos>0?(F.termos--,F.san=Math.min(100,F.san+50),F.hp=Math.min(100,F.hp+25),V.play("drink"),$(e.drank,2.2)):$(e.noTherm,1.6)),Y.pressed("glow")&&F.hidden<0))if(F.balizas>0){F.balizas--;let Ke=F.x+Math.sin(F.yaw)*.4,pn=F.z+Math.cos(F.yaw)*.4;ae(Ke,F.y,pn),he({k:"gl",x:Ke,y:F.y,z:pn})}else $(e.noGlow,1.6);let nt=fe?Fe():null,kt=nt?nt.id:-9;kt!==tt&&(tt=kt,It=0),nt&&(nt.hold>0?Y.down("use")?(It+=N,Math.random()<N*3&&nt.o?.k==="valvula"&&V.hit({f:700+Math.random()*500,q:14,dur:.2,v:.4}),It>=nt.hold&&(It=0,Ce(nt))):It=Math.max(0,It-N*3):Y.pressed("use")&&Ce(nt)),F.torch&&!F.down&&(F.batt=Math.max(0,F.batt-N*(we==="explore"?.15:.42)),F.batt<=0&&(F.torch=!1,V.play("torch"),$(F.pilas?"R":e.noBatt,2)));let yt=J.light(F.x,F.z),dn=ie.glows.some(Ke=>Math.hypot(Ke.x-F.x,Ke.z-F.z)<3),Sn=99,hi=[];for(let Ke of J.beasts){let pn=Math.hypot(Ke.x-F.x,Ke.z-F.z);hi.push({id:Ke.id,k:Ke.k,x:Ke.x,y:Ke.y,z:Ke.z,st:Ke.st,d:pn}),Ke.st==="correr"||Ke.st==="atacar"||Ke.k==="farolero"?Sn=Math.min(Sn,pn):Sn=Math.min(Sn,pn+6)}if(Ut+=N,we!=="explore"&&!F.down&&!F.out){let Ke=yt<.11&&!dn;F.san+=N*(Ke?F.torch?-.12:-.95:yt>.2?.45:0)-N*Math.max(0,1-Sn/9)*1.6,F.san=Math.max(0,Math.min(100,F.san)),F.san<=0?(G=!0,F.hp-=N*2.5,F.hp<=0&&jr(e.dark)):Ut>7&&F.hp<100&&(F.hp=Math.min(100,F.hp+N*2.2))}if(Je+=(Math.max(0,1-Sn/13)-Je)*Math.min(1,N*1.4),Ye+=(Math.max(0,(42-F.san)/42)-Ye)*Math.min(1,N),dt=Math.max(F.hp<35&&!F.out?.22:0,dt-N*.7),lt=Math.max(0,lt-N*.06),F.down&&(F.downT-=N,(F.downT<=0||!Pe().some(Ke=>!Ke.down&&!Ke.out))&&(F.down=!1,F.out=!0,F.hp=0,We=2.2,Rt=0)),We>0&&(We-=N,We<=0))if(le())he({k:"dead"},"host"),We=4;else{let Ke=x;gs(),j==="play"&&F.out&&(rt-Ke<3?Xs():We=1)}if(le()){if(ct("host",4e3)&&$(e.hostWait,1),ct("host",4e4)){$(e.hostLeft,4),Pi(!1);return}for(let Ke of Pe())Ke.id!=="host"&&ct(Ke.id,7e3)&&J.players.delete(Ke.id)}else{for(let Ke of Pe())(ct(Ke.id,7e3)||!L().some(pn=>pn.id===Ke.id))&&J.players.delete(Ke.id);J.update(N)}for(let Ke of J.ev.splice(0))if(le()||he({k:"ev",e:{...Ke,obj:"obj"in Ke?Ke.obj?.id??null:void 0,b:"b"in Ke?Ke.b.id:void 0}}),Qi(Ke),!te)return;hn(N);let Ks=99;for(let Ke of me.lamps)if(Ke.on){let pn=Math.hypot(Ke.x-F.x,Ke.z-F.z);pn<Ks&&(Ks=pn)}V.listener(F.x,F.y+F.eye,F.z,F.yaw),V.update(N,hi,Ks,Math.max(Je,F.hp<35?.5:0))}let ui=()=>{F.pilas--,F.batt=Math.min(100,F.batt+70),V.play("torch")},Jt=0,xs=new Map,Mn=(N,J)=>{xs.get(N)!==J&&(xs.set(N,J),N.innerHTML=J)},Jn=N=>N.replace(/[&<>"]/g,J=>`&#${J.charCodeAt(0)};`);function xt(N){if(k-=N,k<=0&&(M.style.opacity="0"),Te>0&&(Te-=N,(I.open||F.hidden>=0)&&(Te=0),Te<=0&&(S.style.opacity="0")),C.style.display=i.vhs&&j==="play"?"":"none",j!=="play"||!te||!pe)return;let J=Qt;if(g.className="dot"+(J?" on":""),g.style.display=F.hidden>=0||F.out?"none":"",b.style.display=J&&!I.open?"":"none",J&&Mn(b,`<em>E</em>${Jn(J.label)}`),w.style.display=It>.02&&J?"":"none",J&&J.hold&&(w.firstChild.style.width=Math.min(100,It/J.hold*100)+"%"),d.style.opacity=F.hidden>=0?"1":"0",Jt-=N,Jt>0)return;Jt=.1,[F.hp,F.san,F.stam].forEach((nt,kt)=>{B[kt].style.width=Math.max(0,nt)+"%"}),B[2].style.opacity=F.tired?"0.4":"1";let[me,fe]=te.progress(),ge=pe.def.goal,Ve=[...te.players.values()].filter(nt=>!nt.out),St=fe?`${e.goal[ge]} <i>${me}/${fe}</i>`:e.goal[ge];if(te.open&&ge!=="correr")St=`<i>${e.goExit}</i>`;else if(ge==="fusibles"&&me>=fe)St=e.goBox;else if(ge==="llave"&&me)St=e.goKey;else if(ge==="codigo"){let nt=[1,2,3,4].map(kt=>A.get(kt)??"_").join(" ");St=me>=fe?`${e.goCode} <i>${nt}</i>`:`${e.goal[ge]} <i>${nt}</i>`}if(te.open&&Ve.length>1){let nt=pe.exit,kt=Ve.filter(yt=>Math.hypot(yt.x-nt.x,yt.z-nt.z)<3).length;kt&&(St=e.gather(kt,Ve.length))}Mn(p,`<b>${we==="descent"?e.floor+" "+ye:e.lvl+" "+(pe.index+1)} \xB7 ${Jn(pe.def.name[t])}</b>${St}`),Mn(m,`<span><em>F</em>\u{1F526} ${F.torch||F.batt<100?Math.ceil(F.batt)+"%":"100%"}</span><span><em>R</em>\u{1F50B} ${F.pilas}</span><span><em>Q</em>\u2615 ${F.termos}</span><span><em>G</em>\u271A ${F.balizas}</span>`),Mn(E,Pe().map(nt=>`<div style="color:${Sc[be(nt.id)%4]}">${Jn(nt.name)} ${nt.out?"\u2715":nt.down?"\u26A0":"\u25CF"}</div>`).join("")),v.style.display=!r.isTouch&&document.pointerLockElement!==u&&!I.open&&Te<=0?"":"none",Mn(v,`${e.lock}<br><span style="opacity:.7">${e.keys}</span>`),i.vhs&&Mn(C,`<span style="color:#ff5b4d">\u25CF</span> REC<br>${qs(rt)}`)}let Qt=null,fn=0,Ft=1/60;function Kt(N){if(!oe){ue=requestAnimationFrame(Kt);try{let J=Math.min(.1,(N-ve)/1e3);ve=N;let me=Z();if(de?.net!==me&&(de?.off(),de=me?{net:me,off:me.on(et)}:null,me?.role==="guest"&&me.send({k:"hi"})),Y.poll(),U){(!Se||se())&&(!I.open&&!Se&&(Y.pressed("use")||Y.pressed("jump"))?U.skip():O.style.opacity==="0"&&U.update(Math.min(.2,J*(J>=.1?1.5:1)))),Y.endStep();return}if(j==="play"&&te){if(!Se||se()){fn+=J;let fe=0;for(;fn>=Ft&&fe<6&&j==="play";)Mt(Ft),Y.endStep(),fn-=Ft,fe++;fe===6&&(fn=0)}Qt=Se||I.open?null:Fe(),qe-=J,qe<=0&&(qe=.08,he(He(F))),le()||(mt-=J,mt<=0&&(mt=.1,te&&he({k:"b",o:pe.index,a:te.beasts.map(fe=>[fe.id,+fe.x.toFixed(2),+fe.y.toFixed(2),+fe.z.toFixed(2),+fe.yaw.toFixed(2),Up.indexOf(fe.st),fe.pose])}))),!i.manual&&i.gfx>0&&!Se&&rt>5&&(Be++,Ct+=J,Be>=150&&(Ct/Be>1/27&&(i.gfx--,X(),I.toast(e.lowered),rt=Math.max(rt,5)),Be=Ct=0))}else Y.endStep(),j==="menu"&&te&&(q+=J*.06,F.yaw=q,F.pitch=Math.sin(N/5e3)*.06,F.eye=1.5);pt+=Math.max(-J*1.6,Math.min(J*1.1,Rt-pt)),xt(J),te&&pe&&j!=="load"&&j!=="cine"&&!(Se&&!se())&&(ie.syncMates(Pe(),J,be),ie.syncBeasts(te.beasts,J),ie.final.uniforms.uExp.value=Op[i.bright],ie.render(te,F,J,Ie()))}catch(J){cancelAnimationFrame(ue),r.reportError(J)}}}return le()?(j="menu",K(),Rt=0,ci()):Ys().catch(N=>{oe||r.reportError(N)}),ue=requestAnimationFrame(Kt),globalThis.__ZUPI_TEST&&(window.__tf={get sim(){return te},get me(){return F},get state(){return j},get gfx(){return ie},go:Ri,set:i,prog:s,playCine:Ji,get cine(){return U},act:()=>Fe()}),{pause(){Se=!0,document.pointerLockElement&&document.exitPointerLock(),se()||r.audio.suspend()},resume(){Se=!1,r.audio.resume(),ve=performance.now(),fn=0,u.focus({preventScroll:!0})},destroy(){oe=!0,R++,cancelAnimationFrame(ue),de?.off(),bn(),document.removeEventListener("mousemove",Ze),document.pointerLockElement===u&&document.exitPointerLock(),Et.disconnect(),V.dispose(),I.destroy(),Y.destroy(),ie.fx?.dispose(),ie.dispose(),Mp(),l.remove()},onQuality(N){i.manual||(i.gfx=N==="low"?0:N==="medium"?1:2,X())}}}},kp=My;window.__ZUPI_TF=kp;})();
