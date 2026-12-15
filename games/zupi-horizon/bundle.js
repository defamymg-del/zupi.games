(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ji={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ki={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ed=0,Lh=1,Ad=2;var Uh=1,ml=2,pi=3,ti=0,nn=1,ot=2,ni=0,cs=1,ws=2,Nh=3,Fh=4,Cd=5,Wi=100,Rd=101,Pd=102,Id=103,Dd=104,Ld=200,Ud=201,Nd=202,Fd=203,za=204,ka=205,Od=206,Bd=207,zd=208,kd=209,Vd=210,Gd=211,Hd=212,Wd=213,Xd=214,gl=0,xl=1,_l=2,hs=3,vl=4,yl=5,Ml=6,bl=7,Sl=0,qd=1,Yd=2,Ui=0,Tl=1,wl=2,El=3,Cr=4,Al=5,Cl=6,Rl=7;var Oh=300,Es=301,As=302,$i=303,Pl=304,Bo=306,Hn=1e3,ci=1001,Va=1002,Mn=1003,Zd=1004;var zo=1005;var en=1006,Il=1007;var mi=1008;var Nn=1009,Bh=1010,zh=1011,Rr=1012,Dl=1013,gi=1014,ii=1015,Sn=1016,Ll=1017,Ul=1018,Pr=1020,kh=35902,Vh=35899,Gh=1021,Hh=1022,Yn=1023,lr=1026,Ir=1027,Nl=1028,Fl=1029,Wh=1030,Ol=1031;var Bl=1033,ko=33776,Vo=33777,Go=33778,Ho=33779,zl=35840,kl=35841,Vl=35842,Gl=35843,Hl=36196,Wl=37492,Xl=37496,ql=37808,Yl=37809,Zl=37810,Jl=37811,Kl=37812,$l=37813,jl=37814,Ql=37815,ec=37816,tc=37817,nc=37818,ic=37819,sc=37820,rc=37821,oc=36492,ac=36494,lc=36495,cc=36283,hc=36284,uc=36285,dc=36286;var lo=2300,Ga=2301,Oa=2302,Mh=2400,bh=2401,Sh=2402;var Jd=3200,Kd=3201;var fc=0,$d=1,Tn="",Dt="srgb",us="srgb-linear",co="linear",ht="srgb";var ls=7680;var Th=519,jd=512,Qd=513,ef=514,Xh=515,tf=516,nf=517,sf=518,rf=519,Ha=35044,qh=35048;var Yh="300 es",ei=2e3,ho=2001;var ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qu=1234567,so=Math.PI/180,ds=180/Math.PI;function hi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Zh(i,e){return(i%e+e)%e}function om(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function am(i,e,t){return i!==e?(t-i)/(e-i):0}function ro(i,e,t){return(1-t)*i+t*e}function lm(i,e,t,n){return ro(i,e,1-Math.exp(-t*n))}function cm(i,e=1){return e-Math.abs(Zh(i,e*2)-e)}function hm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function um(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function dm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function fm(i,e){return i+Math.random()*(e-i)}function pm(i){return i*(.5-Math.random())}function mm(i){i!==void 0&&(qu=i);let e=qu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gm(i){return i*so}function xm(i){return i*ds}function _m(i){return(i&i-1)===0&&i!==0}function vm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ym(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Mm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var gn={DEG2RAD:so,RAD2DEG:ds,generateUUID:hi,clamp:je,euclideanModulo:Zh,mapLinear:om,inverseLerp:am,lerp:ro,damp:lm,pingpong:cm,smoothstep:hm,smootherstep:um,randInt:dm,randFloat:fm,randFloatSpread:pm,seededRandom:mm,degToRad:gm,radToDeg:xm,isPowerOfTwo:_m,ceilPowerOfTwo:vm,floorPowerOfTwo:ym,setQuaternionFromProperEuler:Mm,normalize:xt,denormalize:Qn},ce=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,w=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let C=Math.sqrt(b),P=Math.atan2(C,p*w);m=Math.sin(m*P)/C,a=Math.sin(a*P)/C}let v=a*w;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zc.copy(this).projectOnVector(e),this.sub(Zc)}reflect(e){return this.sub(Zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zc=new D,Yu=new bn,Qe=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],w=s[1],b=s[4],v=s[7],C=s[2],P=s[5],A=s[8];return r[0]=o*x+a*w+l*C,r[3]=o*m+a*b+l*P,r[6]=o*p+a*v+l*A,r[1]=c*x+h*w+u*C,r[4]=c*m+h*b+u*P,r[7]=c*p+h*v+u*A,r[2]=d*x+f*w+g*C,r[5]=d*m+f*b+g*P,r[8]=d*p+f*v+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Jc.makeScale(e,t)),this}rotate(e){return this.premultiply(Jc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Jc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jc=new Qe;function Jh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function of(){let i=cr("canvas");return i.style.display="block",i}var Zu={};function hr(i){i in Zu||(Zu[i]=!0,console.warn(i))}function af(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ju=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ku=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bm(){let i={enabled:!0,workingColorSpace:us,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ht&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Tn?co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[us]:{primaries:e,whitePoint:n,transfer:co,toXYZ:Ju,fromXYZ:Ku,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Ju,fromXYZ:Ku,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),i}var at=bm();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gs,Wa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gs===void 0&&(Gs=cr("canvas")),Gs.width=e.width,Gs.height=e.height;let s=Gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ii(t[n]/255)*255):t[n]=Ii(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sm=0,ur=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Kc(s[o].image)):r.push(Kc(s[o]))}else r=Kc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Kc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tm=0,$c=new D,an=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ci,s=ci,r=en,o=mi,a=Yn,l=Nn,c=i.DEFAULT_ANISOTROPY,h=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=hi(),this.name="",this.source=new ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($c).x}get height(){return this.source.getSize($c).y}get depth(){return this.source.getSize($c).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hn:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case Va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hn:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case Va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Oh;an.DEFAULT_ANISOTROPY=1;var Pt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(f+1)/2,C=(p+1)/2,P=(h+d)/4,A=(u+x)/4,I=(g+m)/4;return b>v&&b>C?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=P/n,r=A/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=P/s,r=I/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=A/r,s=I/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-x)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new an(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ur(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kt=class extends Xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},uo=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qa=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yr),ca.subVectors(this.max,Yr),Hs.subVectors(e.a,Yr),Ws.subVectors(e.b,Yr),Xs.subVectors(e.c,Yr),Bi.subVectors(Ws,Hs),zi.subVectors(Xs,Ws),ss.subVectors(Hs,Xs);let t=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-ss.z,ss.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,ss.z,0,-ss.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-ss.y,ss.x,0];return!jc(t,Hs,Ws,Xs,ca)||(t=[1,0,0,0,1,0,0,0,1],!jc(t,Hs,Ws,Xs,ca))?!1:(ha.crossVectors(Bi,zi),t=[ha.x,ha.y,ha.z],jc(t,Hs,Ws,Xs,ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wi=[new D,new D,new D,new D,new D,new D,new D,new D],Kn=new D,la=new di,Hs=new D,Ws=new D,Xs=new D,Bi=new D,zi=new D,ss=new D,Yr=new D,ca=new D,ha=new D,rs=new D;function jc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){rs.fromArray(i,r);let a=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=e.dot(rs),c=t.dot(rs),h=n.dot(rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var wm=new di,Zr=new D,Qc=new D,fi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zr.subVectors(e,this.center);let t=Zr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Zr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zr.copy(e.center).add(Qc)),this.expandByPoint(Zr.copy(e.center).sub(Qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ei=new D,eh=new D,ua=new D,ki=new D,th=new D,da=new D,nh=new D,Xi=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){eh.copy(e).add(t).multiplyScalar(.5),ua.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(eh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ua),a=ki.dot(this.direction),l=-ki.dot(ua),c=ki.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(eh).addScaledVector(ua,d),f}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,s,r){th.subVectors(t,e),da.subVectors(n,e),nh.crossVectors(th,da);let o=this.direction.dot(nh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,e);let l=a*this.direction.dot(da.crossVectors(ki,da));if(l<0)return null;let c=a*this.direction.dot(th.cross(ki));if(c<0||l+c>o)return null;let h=-a*ki.dot(nh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/qs.setFromMatrixColumn(e,0).length(),r=1/qs.setFromMatrixColumn(e,1).length(),o=1/qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Em,e,Am)}lookAt(e,t,n){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Vi.crossVectors(n,Pn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Vi.crossVectors(n,Pn)),Vi.normalize(),fa.crossVectors(Pn,Vi),s[0]=Vi.x,s[4]=fa.x,s[8]=Pn.x,s[1]=Vi.y,s[5]=fa.y,s[9]=Pn.y,s[2]=Vi.z,s[6]=fa.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],w=n[3],b=n[7],v=n[11],C=n[15],P=s[0],A=s[4],I=s[8],M=s[12],S=s[1],E=s[5],L=s[9],U=s[13],O=s[2],W=s[6],Y=s[10],oe=s[14],J=s[3],fe=s[7],k=s[11],V=s[15];return r[0]=o*P+a*S+l*O+c*J,r[4]=o*A+a*E+l*W+c*fe,r[8]=o*I+a*L+l*Y+c*k,r[12]=o*M+a*U+l*oe+c*V,r[1]=h*P+u*S+d*O+f*J,r[5]=h*A+u*E+d*W+f*fe,r[9]=h*I+u*L+d*Y+f*k,r[13]=h*M+u*U+d*oe+f*V,r[2]=g*P+x*S+m*O+p*J,r[6]=g*A+x*E+m*W+p*fe,r[10]=g*I+x*L+m*Y+p*k,r[14]=g*M+x*U+m*oe+p*V,r[3]=w*P+b*S+v*O+C*J,r[7]=w*A+b*E+v*W+C*fe,r[11]=w*I+b*L+v*Y+C*k,r[15]=w*M+b*U+v*oe+C*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],w=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,b=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,C=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,P=t*w+n*b+s*v+r*C;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/P;return e[0]=w*A,e[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*A,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*A,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*A,e[4]=b*A,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*A,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*A,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*A,e[8]=v*A,e[9]=(g*u*r-h*x*r-g*n*f+t*x*f+h*n*p-t*u*p)*A,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*A,e[12]=C*A,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*m+t*u*m)*A,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*A,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,w=l*c,b=l*h,v=l*u,C=n.x,P=n.y,A=n.z;return s[0]=(1-(x+p))*C,s[1]=(f+v)*C,s[2]=(g-b)*C,s[3]=0,s[4]=(f-v)*P,s[5]=(1-(d+p))*P,s[6]=(m+w)*P,s[7]=0,s[8]=(g+b)*A,s[9]=(m-w)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=qs.set(s[0],s[1],s[2]).length(),o=qs.set(s[4],s[5],s[6]).length(),a=qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],$n.copy(this);let c=1/r,h=1/o,u=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,t.setFromRotationMatrix($n),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ei,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===ei)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ho)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ei,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===ei)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ho)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qs=new D,$n=new ut,Em=new D(0,0,0),Am=new D(1,1,1),Vi=new D,fa=new D,Pn=new D,$u=new ut,ju=new bn,Wn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $u.makeRotationFromQuaternion(e),this.setFromRotationMatrix($u,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ju.setFromEuler(this),this.setFromQuaternion(ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cm=0,Qu=new D,Ys=new bn,Ai=new ut,pa=new D,Jr=new D,Rm=new D,Pm=new bn,ed=new D(1,0,0),td=new D(0,1,0),nd=new D(0,0,1),id={type:"added"},Im={type:"removed"},Zs={type:"childadded",child:null},ih={type:"childremoved",child:null},_t=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Wn,n=new bn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new Qe}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(ed,e)}rotateY(e){return this.rotateOnAxis(td,e)}rotateZ(e){return this.rotateOnAxis(nd,e)}translateOnAxis(e,t){return Qu.copy(e).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ed,e)}translateY(e){return this.translateOnAxis(td,e)}translateZ(e){return this.translateOnAxis(nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pa.copy(e):pa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Jr,pa,this.up):Ai.lookAt(pa,Jr,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(Ai),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(id),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Im),ih.child=e,this.dispatchEvent(ih),ih.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(id),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,e,Rm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,Pm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};_t.DEFAULT_UP=new D(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new D,Ci=new D,sh=new D,Ri=new D,Js=new D,Ks=new D,sd=new D,rh=new D,oh=new D,ah=new D,lh=new Pt,ch=new Pt,hh=new Pt,Pi=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),jn.subVectors(e,t),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){jn.subVectors(s,t),Ci.subVectors(n,t),sh.subVectors(e,t);let o=jn.dot(jn),a=jn.dot(Ci),l=jn.dot(sh),c=Ci.dot(Ci),h=Ci.dot(sh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(o,Ri.y),l.addScaledVector(a,Ri.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return lh.setScalar(0),ch.setScalar(0),hh.setScalar(0),lh.fromBufferAttribute(e,t),ch.fromBufferAttribute(e,n),hh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(lh,r.x),o.addScaledVector(ch,r.y),o.addScaledVector(hh,r.z),o}static isFrontFacing(e,t,n,s){return jn.subVectors(n,t),Ci.subVectors(e,t),jn.cross(Ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),jn.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Js.subVectors(s,n),Ks.subVectors(r,n),rh.subVectors(e,n);let l=Js.dot(rh),c=Ks.dot(rh);if(l<=0&&c<=0)return t.copy(n);oh.subVectors(e,s);let h=Js.dot(oh),u=Ks.dot(oh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Js,o);ah.subVectors(e,r);let f=Js.dot(ah),g=Ks.dot(ah);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ks,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return sd.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(sd,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Js,o).addScaledVector(Ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},ma={h:0,s:0,l:0};function uh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=Zh(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=uh(o,r,e+1/3),this.g=uh(o,r,e),this.b=uh(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=lf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return at.workingToColorSpace(on.copy(this),e),Math.round(je(on.r*255,0,255))*65536+Math.round(je(on.g*255,0,255))*256+Math.round(je(on.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Dt){at.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(ma);let n=ro(Gi.h,ma.h,t),s=ro(Gi.s,ma.s,t),r=ro(Gi.l,ma.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Ie;Ie.NAMES=lf;var Dm=0,Xn=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=cs,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=ka,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cs&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==za&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==Wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Th&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},rt=class extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Xt=new D,ga=new ce,Lm=0,Ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ha,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ha&&(e.usage=this.usage),e}};var po=class extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var mo=class extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Fe=class extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},Um=0,Gn=new ut,dh=new _t,$s=new D,In=new di,Kr=new di,jt=new D,nt=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jh(e)?mo:po)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return dh.lookAt(e),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Fe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Kr.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(In.min,Kr.min),In.expandByPoint(jt),jt.addVectors(In.max,Kr.max),In.expandByPoint(jt)):(In.expandByPoint(Kr.min),In.expandByPoint(Kr.max))}In.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)jt.fromBufferAttribute(a,c),l&&($s.fromBufferAttribute(e,c),jt.add($s)),s=Math.max(s,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new D,l[I]=new D;let c=new D,h=new D,u=new D,d=new ce,f=new ce,g=new ce,x=new D,m=new D;function p(I,M,S){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(E),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(E),a[I].add(x),a[M].add(x),a[S].add(x),l[I].add(m),l[M].add(m),l[S].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,M=w.length;I<M;++I){let S=w[I],E=S.start,L=S.count;for(let U=E,O=E+L;U<O;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let b=new D,v=new D,C=new D,P=new D;function A(I){C.fromBufferAttribute(s,I),P.copy(C);let M=a[I];b.copy(M),b.sub(C.multiplyScalar(C.dot(M))).normalize(),v.crossVectors(P,M);let E=v.dot(l[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,E)}for(let I=0,M=w.length;I<M;++I){let S=w[I],E=S.start,L=S.count;for(let U=E,O=E+L;U<O;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ht(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rd=new ut,os=new Xi,xa=new fi,od=new D,_a=new D,va=new D,ya=new D,fh=new D,Ma=new D,ad=new D,ba=new D,et=class extends _t{constructor(e=new nt,t=new rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(fh.fromBufferAttribute(u,e),o?Ma.addScaledVector(fh,h):Ma.addScaledVector(fh.sub(t),h))}t.add(Ma)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),os.copy(e.ray).recast(e.near),!(xa.containsPoint(os.origin)===!1&&(os.intersectSphere(xa,od)===null||os.origin.distanceToSquared(od)>(e.far-e.near)**2))&&(rd.copy(r).invert(),os.copy(e.ray).applyMatrix4(rd),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,C=b;v<C;v+=3){let P=a.getX(v),A=a.getX(v+1),I=a.getX(v+2);s=Sa(this,p,e,n,c,h,u,P,A,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let w=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);s=Sa(this,o,e,n,c,h,u,w,b,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,C=b;v<C;v+=3){let P=v,A=v+1,I=v+2;s=Sa(this,p,e,n,c,h,u,P,A,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let w=m,b=m+1,v=m+2;s=Sa(this,o,e,n,c,h,u,w,b,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Nm(i,e,t,n,s,r,o,a){let l;if(e.side===nn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ti,a),l===null)return null;ba.copy(a),ba.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ba);return c<t.near||c>t.far?null:{distance:c,point:ba.clone(),object:i}}function Sa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,_a),i.getVertexPosition(l,va),i.getVertexPosition(c,ya);let h=Nm(i,e,t,n,_a,va,ya,ad);if(h){let u=new D;Pi.getBarycoord(ad,_a,va,ya,u),s&&(h.uv=Pi.getInterpolatedAttribute(s,a,l,c,u,new ce)),r&&(h.uv1=Pi.getInterpolatedAttribute(r,a,l,c,u,new ce)),o&&(h.normal=Pi.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};Pi.getNormal(_a,va,ya,d.normal),h.face=d,h.barycoord=u}return h}var tn=class i extends nt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2));function g(x,m,p,w,b,v,C,P,A,I,M){let S=v/A,E=C/I,L=v/2,U=C/2,O=P/2,W=A+1,Y=I+1,oe=0,J=0,fe=new D;for(let k=0;k<Y;k++){let V=k*E-U;for(let j=0;j<W;j++){let pe=j*S-L;fe[x]=pe*w,fe[m]=V*b,fe[p]=O,c.push(fe.x,fe.y,fe.z),fe[x]=0,fe[m]=0,fe[p]=P>0?1:-1,h.push(fe.x,fe.y,fe.z),u.push(j/A),u.push(1-k/I),oe+=1}}for(let k=0;k<I;k++)for(let V=0;V<A;V++){let j=d+V+W*k,pe=d+V+W*(k+1),ge=d+(V+1)+W*(k+1),ve=d+(V+1)+W*k;l.push(j,pe,ve),l.push(pe,ge,ve),J+=6}a.addGroup(f,J,M),f+=J,d+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=Cs(i[t]);for(let s in n)e[s]=n[s]}return e}function Fm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Ni={clone:Cs,merge:cn},Om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,St=class extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Om,this.fragmentShader=Bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=Fm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},go=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=new D,ld=new ce,cd=new ce,Nt=class extends go{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ds*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,ld,cd),t.subVectors(cd,ld)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(so*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},js=-90,Qs=1,dr=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nt(js,Qs,e,t);s.layers=this.layers,this.add(s);let r=new Nt(js,Qs,e,t);r.layers=this.layers,this.add(r);let o=new Nt(js,Qs,e,t);o.layers=this.layers,this.add(o);let a=new Nt(js,Qs,e,t);a.layers=this.layers,this.add(a);let l=new Nt(js,Qs,e,t);l.layers=this.layers,this.add(l);let c=new Nt(js,Qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xo=class extends an{constructor(e=[],t=Es,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fr=class extends kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),r=new St({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:ni});r.uniforms.tEquirect.value=t;let o=new et(s,r),a=t.minFilter;return t.minFilter===mi&&(t.minFilter=en),new dr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Et=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},zm={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_o=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fs=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},vo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ha,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new D,mr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},gr=class extends Xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},er,$r=new D,tr=new D,nr=new D,ir=new ce,jr=new ce,cf=new ut,Ta=new D,Qr=new D,wa=new D,hd=new ce,ph=new ce,ud=new ce,yo=class extends _t{constructor(e=new gr){if(super(),this.isSprite=!0,this.type="Sprite",er===void 0){er=new nt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vo(t,5);er.setIndex([0,1,2,0,2,3]),er.setAttribute("position",new mr(n,3,0,!1)),er.setAttribute("uv",new mr(n,2,3,!1))}this.geometry=er,this.material=e,this.center=new ce(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),tr.setFromMatrixScale(this.matrixWorld),cf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),nr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tr.multiplyScalar(-nr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ea(Ta.set(-.5,-.5,0),nr,o,tr,s,r),Ea(Qr.set(.5,-.5,0),nr,o,tr,s,r),Ea(wa.set(.5,.5,0),nr,o,tr,s,r),hd.set(0,0),ph.set(1,0),ud.set(1,1);let a=e.ray.intersectTriangle(Ta,Qr,wa,!1,$r);if(a===null&&(Ea(Qr.set(-.5,.5,0),nr,o,tr,s,r),ph.set(0,1),a=e.ray.intersectTriangle(Ta,wa,Qr,!1,$r),a===null))return;let l=e.ray.origin.distanceTo($r);l<e.near||l>e.far||t.push({distance:l,point:$r.clone(),uv:Pi.getInterpolation($r,Ta,Qr,wa,hd,ph,ud,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ea(i,e,t,n,s,r){ir.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(jr.x=r*ir.x-s*ir.y,jr.y=s*ir.x+r*ir.y):jr.copy(ir),i.copy(e),i.x+=jr.x,i.y+=jr.y,i.applyMatrix4(cf)}var xr=class extends an{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Mn,h=Mn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qi=class extends Ht{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sr=new ut,dd=new ut,Aa=[],fd=new di,km=new ut,eo=new et,to=new fi,Dn=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,km)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),fd.copy(e.boundingBox).applyMatrix4(sr),this.boundingBox.union(fd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),to.copy(e.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(to)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(n),e.ray.intersectsSphere(to)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),dd.multiplyMatrices(n,sr),eo.matrixWorld=dd,eo.raycast(e,Aa);for(let o=0,a=Aa.length;o<a;o++){let l=Aa[o];l.instanceId=r,l.object=this,t.push(l)}Aa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xr(new Float32Array(s*this.count),s,this.count,Nl,ii));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mh=new D,Vm=new D,Gm=new Qe,yn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=mh.subVectors(n,t).cross(Vm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(mh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gm.getNormalMatrix(e),s=this.coplanarPoint(mh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new fi,Hm=new ce(.5,.5),Ca=new D,_r=class{constructor(e=new yn,t=new yn,n=new yn,s=new yn,r=new yn,o=new yn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],w=r[12],b=r[13],v=r[14],C=r[15];if(s[0].setComponents(c-o,f-h,p-g,C-w).normalize(),s[1].setComponents(c+o,f+h,p+g,C+w).normalize(),s[2].setComponents(c+a,f+u,p+x,C+b).normalize(),s[3].setComponents(c-a,f-u,p-x,C-b).normalize(),n)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,p-m,C-v).normalize();else if(s[4].setComponents(c-l,f-d,p-m,C-v).normalize(),t===ei)s[5].setComponents(c+l,f+d,p+m,C+v).normalize();else if(t===ho)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);let t=Hm.distanceTo(e.center);return as.radius=.7071067811865476+t,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ca.x=s.normal.x>0?e.max.x:e.min.x,Ca.y=s.normal.y>0?e.max.y:e.min.y,Ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ya=class extends Xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Za=new D,Ja=new D,pd=new ut,no=new Xi,Ra=new fi,gh=new D,md=new D,Ka=class extends _t{constructor(e=new nt,t=new Ya){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Za.fromBufferAttribute(t,s-1),Ja.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Za.distanceTo(Ja);e.setAttribute("lineDistance",new Fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=r,e.ray.intersectsSphere(Ra)===!1)return;pd.copy(s).invert(),no.copy(e.ray).applyMatrix4(pd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),w=h.getX(x+1),b=Pa(this,e,no,l,p,w,x);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=Pa(this,e,no,l,x,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=Pa(this,e,no,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Pa(this,e,no,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pa(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Za.fromBufferAttribute(a,s),Ja.fromBufferAttribute(a,r),t.distanceSqToSegment(Za,Ja,gh,md)>n)return;gh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(gh);if(!(c<e.near||c>e.far))return{distance:c,point:md.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var gd=new D,xd=new D,Mo=class extends Ka{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)gd.fromBufferAttribute(t,s),xd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gd.distanceTo(xd);e.setAttribute("lineDistance",new Fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var $a=class extends Xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_d=new ut,wh=new Xi,Ia=new fi,Da=new D,bo=class extends _t{constructor(e=new nt,t=new $a){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=r,e.ray.intersectsSphere(Ia)===!1)return;_d.copy(s).invert(),wh.copy(e.ray).applyMatrix4(_d);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);Da.fromBufferAttribute(u,m),vd(Da,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Da.fromBufferAttribute(u,g),vd(Da,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function vd(i,e,t,n,s,r,o){let a=wh.distanceSqToPoint(i);if(a<t){let l=new D;wh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var qn=class extends an{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ps=class extends an{constructor(e,t,n=gi,s,r,o,a=Mn,l=Mn,c,h=lr,u=1){if(h!==lr&&h!==Ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},So=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Di=class i extends nt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,h=new ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(a,3)),this.setAttribute("uv",new Fe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ln=class i extends nt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;w(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(f,2));function w(){let v=new D,C=new D,P=0,A=(t-e)/n;for(let I=0;I<=r;I++){let M=[],S=I/r,E=S*(t-e)+e;for(let L=0;L<=s;L++){let U=L/s,O=U*l+a,W=Math.sin(O),Y=Math.cos(O);C.x=E*W,C.y=-S*n+m,C.z=E*Y,u.push(C.x,C.y,C.z),v.set(W,A,Y).normalize(),d.push(v.x,v.y,v.z),f.push(U,1-S),M.push(g++)}x.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let S=x[M][I],E=x[M+1][I],L=x[M+1][I+1],U=x[M][I+1];(e>0||M!==0)&&(h.push(S,E,U),P+=3),(t>0||M!==r-1)&&(h.push(E,L,U),P+=3)}c.addGroup(p,P,0),p+=P}function b(v){let C=g,P=new ce,A=new D,I=0,M=v===!0?e:t,S=v===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;let E=g;for(let L=0;L<=s;L++){let O=L/s*l+a,W=Math.cos(O),Y=Math.sin(O);A.x=M*Y,A.y=m*S,A.z=M*W,u.push(A.x,A.y,A.z),d.push(0,S,0),P.x=W*.5+.5,P.y=Y*.5*S+.5,f.push(P.x,P.y),g++}for(let L=0;L<s;L++){let U=C+L,O=E+L;v===!0?h.push(O,O+1,U):h.push(O+1,O,U),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ce:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new ut;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(je(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(je(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},vr=class extends Ln{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ja=class extends vr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $h(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var La=new D,xh=new $h,_h=new $h,vh=new $h,yr=class extends Ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(La.subVectors(s[0],s[1]).add(s[0]),c=La);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(La.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=La),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),xh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),_h.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),vh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(xh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),_h.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),vh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(xh.calc(l),_h.calc(l),vh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Wm(i,e){let t=1-i;return t*t*e}function Xm(i,e){return 2*(1-i)*i*e}function qm(i,e){return i*i*e}function oo(i,e,t,n){return Wm(i,e)+Xm(i,t)+qm(i,n)}function Ym(i,e){let t=1-i;return t*t*t*e}function Zm(i,e){let t=1-i;return 3*t*t*i*e}function Jm(i,e){return 3*(1-i)*i*i*e}function Km(i,e){return i*i*i*e}function ao(i,e,t,n,s){return Ym(i,e)+Zm(i,t)+Jm(i,n)+Km(i,s)}var To=class extends Ln{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ao(e,s.x,r.x,o.x,a.x),ao(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qa=class extends Ln{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ao(e,s.x,r.x,o.x,a.x),ao(e,s.y,r.y,o.y,a.y),ao(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wo=class extends Ln{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends Ln{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eo=class extends Ln{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(oo(e,s.x,r.x,o.x),oo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ms=class extends Ln{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(oo(e,s.x,r.x,o.x),oo(e,s.y,r.y,o.y),oo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ao=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(yd(a,l.x,c.x,h.x,u.x),yd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},Eh=Object.freeze({__proto__:null,ArcCurve:ja,CatmullRomCurve3:yr,CubicBezierCurve:To,CubicBezierCurve3:Qa,EllipseCurve:vr,LineCurve:wo,LineCurve3:el,QuadraticBezierCurve:Eo,QuadraticBezierCurve3:ms,SplineCurve:Ao}),tl=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Eh[s.type]().fromJSON(s))}return this}},Co=class extends tl{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new wo(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Eo(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new To(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ao(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new vr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gs=class extends Co{constructor(e){super(e),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Co().fromJSON(s))}return this}};function $m(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=hf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=n0(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ro(r,o,t,a,l,c,0),o}function hf(i,e,t,n,s){let r;if(s===f0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Md(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Md(o/n|0,i[o],i[o+1],r);return r&&Mr(r,r.next)&&(Io(r),r=r.next),r}function xs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Mr(t,t.next)||Ft(t.prev,t,t.next)===0)){if(Io(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ro(i,e,t,n,s,r,o){if(!i)return;!o&&r&&a0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Qm(i,n,s,r):jm(i)){e.push(l.i,i.i,c.i),Io(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=e0(xs(i),e),Ro(i,e,t,n,s,r,2)):o===2&&t0(i,e,t,n,s,r):Ro(xs(i),e,t,n,s,r,1);break}}}function jm(i){let e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&io(s,a,r,l,o,c,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Qm(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ft(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),x=Math.max(a,l,c),m=Math.max(h,u,d),p=Ah(f,g,e,t,n),w=Ah(x,m,e,t,n),b=i.prevZ,v=i.nextZ;for(;b&&b.z>=p&&v&&v.z<=w;){if(b.x>=f&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&io(a,h,l,u,c,d,b.x,b.y)&&Ft(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&io(a,h,l,u,c,d,v.x,v.y)&&Ft(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&io(a,h,l,u,c,d,b.x,b.y)&&Ft(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=w;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&io(a,h,l,u,c,d,v.x,v.y)&&Ft(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function e0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Mr(n,s)&&df(n,t,t.next,s)&&Po(n,s)&&Po(s,n)&&(e.push(n.i,t.i,s.i),Io(t),Io(t.next),t=i=s),t=t.next}while(t!==i);return xs(t)}function t0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&h0(o,a)){let l=ff(o,a);o=xs(o,o.next),l=xs(l,l.next),Ro(o,e,t,n,s,r,0),Ro(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function n0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=hf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(c0(c))}s.sort(i0);for(let r=0;r<s.length;r++)t=s0(s[r],t);return t}function i0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function s0(i,e){let t=r0(i,e);if(!t)return e;let n=ff(t,i);return xs(n,n.next),xs(t,t.next)}function r0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Mr(i,t))return t;do{if(Mr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&uf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Po(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&o0(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function o0(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function a0(i,e,t,n){let s=i;do s.z===0&&(s.z=Ah(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,l0(s)}function l0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Ah(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function c0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function uf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function io(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&uf(i,e,t,n,s,r,o,a)}function h0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!u0(i,e)&&(Po(i,e)&&Po(e,i)&&d0(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||Mr(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Mr(i,e){return i.x===e.x&&i.y===e.y}function df(i,e,t,n){let s=Na(Ft(i,e,t)),r=Na(Ft(i,e,n)),o=Na(Ft(t,n,i)),a=Na(Ft(t,n,e));return!!(s!==r&&o!==a||s===0&&Ua(i,t,e)||r===0&&Ua(i,n,e)||o===0&&Ua(t,i,n)||a===0&&Ua(t,e,n))}function Ua(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Na(i){return i>0?1:i<0?-1:0}function u0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&df(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Po(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function d0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ff(i,e){let t=Ch(i.i,i.x,i.y),n=Ch(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Md(i,e,t,n){let s=Ch(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Io(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ch(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function f0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Rh=class{static triangulate(e,t,n=2){return $m(e,t,n)}},ar=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];bd(e),Sd(n,e);let o=e.length;t.forEach(bd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Sd(n,t[l]);let a=Rh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function bd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Sd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var _s=class i extends nt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=je(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new D,d=new ce,f=new D,g=new D,x=new D,m=0,p=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:m=e[w+1].x-e[w].x,p=e[w+1].y-e[w].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[w+1].x-e[w].x,p=e[w+1].y-e[w].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let w=0;w<=t;w++){let b=n+w*h*s,v=Math.sin(b),C=Math.cos(b);for(let P=0;P<=e.length-1;P++){u.x=e[P].x*v,u.y=e[P].y,u.z=e[P].x*C,o.push(u.x,u.y,u.z),d.x=w/t,d.y=P/(e.length-1),a.push(d.x,d.y);let A=l[3*P+0]*v,I=l[3*P+1],M=l[3*P+0]*C;c.push(A,I,M)}}for(let w=0;w<t;w++)for(let b=0;b<e.length-1;b++){let v=b+w*e.length,C=v,P=v+e.length,A=v+e.length+1,I=v+1;r.push(C,P,I),r.push(A,I,P)}this.setIndex(r),this.setAttribute("position",new Fe(o,3)),this.setAttribute("uv",new Fe(a,2)),this.setAttribute("normal",new Fe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var At=class i extends nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let w=p*d-o;for(let b=0;b<c;b++){let v=b*u-r;g.push(v,-w,0),x.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let b=w+c*p,v=w+c*(p+1),C=w+1+c*(p+1),P=w+1+c*p;f.push(b,v,P),f.push(v,C,P)}this.setIndex(f),this.setAttribute("position",new Fe(g,3)),this.setAttribute("normal",new Fe(x,3)),this.setAttribute("uv",new Fe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},vs=class i extends nt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new D,g=new ce;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let w=p+m,b=w,v=w+n+1,C=w+n+2,P=w+1;a.push(b,v,P),a.push(v,C,P)}}this.setIndex(a),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},br=class i extends nt{constructor(e=new gs([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Fe(s,3)),this.setAttribute("normal",new Fe(r,3)),this.setAttribute("uv",new Fe(o,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;ar.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let w=g[m];ar.isClockWise(w)===!0&&(g[m]=w.reverse())}let x=ar.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let w=g[m];f=f.concat(w)}for(let m=0,p=f.length;m<p;m++){let w=f[m];s.push(w.x,w.y,0),r.push(0,0,1),o.push(w.x,w.y)}for(let m=0,p=x.length;m<p;m++){let w=x[m],b=w[0]+u,v=w[1]+u,C=w[2]+u;n.push(b,v,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return p0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function p0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Li=class i extends nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,d=new D,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let w=[],b=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let C=0;C<=t;C++){let P=C/t;u.x=-e*Math.cos(s+P*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(s+P*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(P+v,1-b),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<t;w++){let b=h[p][w+1],v=h[p][w],C=h[p+1][w],P=h[p+1][w+1];(p!==0||o>0)&&f.push(b,v,P),(p!==n-1||l<Math.PI)&&f.push(v,C,P)}this.setIndex(f),this.setAttribute("position",new Fe(g,3)),this.setAttribute("normal",new Fe(x,3)),this.setAttribute("uv",new Fe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Sr=class i extends nt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,w=(s+1)*f+g;o.push(x,m,w),o.push(m,p,w)}this.setIndex(o),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(l,3)),this.setAttribute("uv",new Fe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ys=class i extends nt{constructor(e=new ms(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new ce,h=new D,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(f,2));function x(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),w(),p()}function m(b){h=e.getPointAt(b/t,h);let v=o.normals[b],C=o.binormals[b];for(let P=0;P<=s;P++){let A=P/s*Math.PI*2,I=Math.sin(A),M=-Math.cos(A);l.x=M*v.x+I*C.x,l.y=M*v.y+I*C.y,l.z=M*v.z+I*C.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=t;b++)for(let v=1;v<=s;v++){let C=(s+1)*(b-1)+(v-1),P=(s+1)*b+(v-1),A=(s+1)*b+v,I=(s+1)*(b-1)+v;g.push(C,P,I),g.push(P,A,I)}}function w(){for(let b=0;b<=t;b++)for(let v=0;v<=s;v++)c.x=b/t,c.y=v/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Eh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Do=class extends St{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dt=class extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tr=class extends dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Yt=class extends Xn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nl=class extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},il=class extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function m0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sl=class extends Ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mh,endingEnd:Mh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bh:r=e,a=2*t-n;break;case Sh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bh:o=e,l=2*n-t;break;case Sh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,w=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,b=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+w*o[c+C]+b*o[l+C]+v*o[u+C];return r}},rl=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ol=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fa(t,this.TimeBufferType),this.values=Fa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fa(e.times,Array),values:Fa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case lo:t=this.InterpolantFactoryMethodDiscrete;break;case Ga:t=this.InterpolantFactoryMethodLinear;break;case Oa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lo;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return Oa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&m0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Ga;var Yi=class extends Un{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=lo;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};al.prototype.ValueTypeName="color";var ll=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};ll.prototype.ValueTypeName="number";var cl=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)bn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Lo=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}};Lo.prototype.ValueTypeName="quaternion";Lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Un{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=lo;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};hl.prototype.ValueTypeName="vector";var Ba={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ul=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},pf=new ul,wr=class{constructor(e){this.manager=e!==void 0?e:pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};wr.DEFAULT_MATERIAL_NAME="__DEFAULT";var rr=new WeakMap,dl=class extends wr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ba.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=rr.get(o);u===void 0&&(u=[],rr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=cr("img");function l(){h(),t&&t(this);let u=rr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}rr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Ba.remove(`image:${e}`);let d=rr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}rr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ba.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Uo=class extends wr{constructor(e){super(e)}load(e,t,n,s){let r=new an,o=new dl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Er=class extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},bs=class extends Er{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},yh=new ut,Td=new D,wd=new D,fl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Td.setFromMatrixPosition(e.matrixWorld),t.position.copy(Td),wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wd),t.updateMatrixWorld(),yh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ph=class extends fl{constructor(){super(new Nt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ds*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},No=class extends Er{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ph}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ss=class extends go{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ih=class extends fl{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends Er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new Ih}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var pl=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Fo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var jh="\\[\\]\\.:\\/",g0=new RegExp("["+jh+"]","g"),Qh="[^"+jh+"]",x0="[^"+jh.replace("\\.","")+"]",_0=/((?:WC+[\/:])*)/.source.replace("WC",Qh),v0=/(WCOD+)?/.source.replace("WCOD",x0),y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),M0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),b0=new RegExp("^"+_0+v0+y0+M0+"$"),S0=["material","materials","bones","map"],Dh=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(g0,"")}static parseTrackName(e){let t=b0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);S0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Dh;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jy=new Float32Array(1);var Ar=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Oo=class extends ui{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function eu(i,e,t,n){let s=T0(n);switch(t){case Gh:return i*e;case Nl:return i*e/s.components*s.byteLength;case Fl:return i*e/s.components*s.byteLength;case Wh:return i*e*2/s.components*s.byteLength;case Ol:return i*e*2/s.components*s.byteLength;case Hh:return i*e*3/s.components*s.byteLength;case Yn:return i*e*4/s.components*s.byteLength;case Bl:return i*e*4/s.components*s.byteLength;case ko:case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Go:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kl:case Gl:return Math.max(i,16)*Math.max(e,8)/4;case zl:case Vl:return Math.max(i,8)*Math.max(e,8)/2;case Hl:case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case oc:case ac:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cc:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case uc:case dc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function T0(i){switch(i){case Nn:case Bh:return{byteLength:1,components:1};case Rr:case zh:case Sn:return{byteLength:2,components:1};case Ll:case Ul:return{byteLength:2,components:4};case gi:case Dl:case ii:return{byteLength:4,components:1};case kh:case Vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Bf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function R0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var P0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I0=`#ifdef USE_ALPHAHASH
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
#endif`,D0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F0=`#ifdef USE_AOMAP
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
#endif`,O0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B0=`#ifdef USE_BATCHING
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
#endif`,z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H0=`#ifdef USE_IRIDESCENCE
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
#endif`,W0=`#ifdef USE_BUMPMAP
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Q0=`#define PI 3.141592653589793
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
} // validated`,eg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tg=`vec3 transformedNormal = objectNormal;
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
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,og="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mg=`uniform bool receiveShadow;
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
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ag=`PhysicalMaterial material;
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
#endif`,Cg=`struct PhysicalMaterial {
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
}`,Rg=`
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zg=`#if defined( USE_POINTS_UV )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`#ifdef USE_MORPHTARGETS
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
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ix=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ox=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,px=`float getShadowMask() {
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
}`,mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gx=`#ifdef USE_SKINNING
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
#endif`,xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sx=`#ifdef USE_TRANSMISSION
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
#endif`,Tx=`#ifdef USE_TRANSMISSION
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Px=`uniform sampler2D t2D;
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`#include <common>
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
}`,Fx=`#if DEPTH_PACKING == 3200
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
}`,Ox=`#define DISTANCE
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
}`,Bx=`#define DISTANCE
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vx=`uniform float scale;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Xx=`#define LAMBERT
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
}`,qx=`#define LAMBERT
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
}`,Yx=`#define MATCAP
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
}`,Zx=`#define MATCAP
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
}`,Jx=`#define NORMAL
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
}`,Kx=`#define NORMAL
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
}`,$x=`#define PHONG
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
}`,jx=`#define PHONG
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
}`,Qx=`#define STANDARD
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
}`,e_=`#define STANDARD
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
}`,t_=`#define TOON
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
}`,n_=`#define TOON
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
}`,i_=`uniform float size;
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
}`,s_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,o_=`uniform vec3 color;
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
}`,a_=`uniform float rotation;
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
}`,l_=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:P0,alphahash_pars_fragment:I0,alphamap_fragment:D0,alphamap_pars_fragment:L0,alphatest_fragment:U0,alphatest_pars_fragment:N0,aomap_fragment:F0,aomap_pars_fragment:O0,batching_pars_vertex:B0,batching_vertex:z0,begin_vertex:k0,beginnormal_vertex:V0,bsdfs:G0,iridescence_fragment:H0,bumpmap_pars_fragment:W0,clipping_planes_fragment:X0,clipping_planes_pars_fragment:q0,clipping_planes_pars_vertex:Y0,clipping_planes_vertex:Z0,color_fragment:J0,color_pars_fragment:K0,color_pars_vertex:$0,color_vertex:j0,common:Q0,cube_uv_reflection_fragment:eg,defaultnormal_vertex:tg,displacementmap_pars_vertex:ng,displacementmap_vertex:ig,emissivemap_fragment:sg,emissivemap_pars_fragment:rg,colorspace_fragment:og,colorspace_pars_fragment:ag,envmap_fragment:lg,envmap_common_pars_fragment:cg,envmap_pars_fragment:hg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:bg,envmap_vertex:dg,fog_vertex:fg,fog_pars_vertex:pg,fog_fragment:mg,fog_pars_fragment:gg,gradientmap_pars_fragment:xg,lightmap_pars_fragment:_g,lights_lambert_fragment:vg,lights_lambert_pars_fragment:yg,lights_pars_begin:Mg,lights_toon_fragment:Sg,lights_toon_pars_fragment:Tg,lights_phong_fragment:wg,lights_phong_pars_fragment:Eg,lights_physical_fragment:Ag,lights_physical_pars_fragment:Cg,lights_fragment_begin:Rg,lights_fragment_maps:Pg,lights_fragment_end:Ig,logdepthbuf_fragment:Dg,logdepthbuf_pars_fragment:Lg,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:Ng,map_fragment:Fg,map_pars_fragment:Og,map_particle_fragment:Bg,map_particle_pars_fragment:zg,metalnessmap_fragment:kg,metalnessmap_pars_fragment:Vg,morphinstance_vertex:Gg,morphcolor_vertex:Hg,morphnormal_vertex:Wg,morphtarget_pars_vertex:Xg,morphtarget_vertex:qg,normal_fragment_begin:Yg,normal_fragment_maps:Zg,normal_pars_fragment:Jg,normal_pars_vertex:Kg,normal_vertex:$g,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:ex,clearcoat_pars_fragment:tx,iridescence_pars_fragment:nx,opaque_fragment:ix,packing:sx,premultiplied_alpha_fragment:rx,project_vertex:ox,dithering_fragment:ax,dithering_pars_fragment:lx,roughnessmap_fragment:cx,roughnessmap_pars_fragment:hx,shadowmap_pars_fragment:ux,shadowmap_pars_vertex:dx,shadowmap_vertex:fx,shadowmask_pars_fragment:px,skinbase_vertex:mx,skinning_pars_vertex:gx,skinning_vertex:xx,skinnormal_vertex:_x,specularmap_fragment:vx,specularmap_pars_fragment:yx,tonemapping_fragment:Mx,tonemapping_pars_fragment:bx,transmission_fragment:Sx,transmission_pars_fragment:Tx,uv_pars_fragment:wx,uv_pars_vertex:Ex,uv_vertex:Ax,worldpos_vertex:Cx,background_vert:Rx,background_frag:Px,backgroundCube_vert:Ix,backgroundCube_frag:Dx,cube_vert:Lx,cube_frag:Ux,depth_vert:Nx,depth_frag:Fx,distanceRGBA_vert:Ox,distanceRGBA_frag:Bx,equirect_vert:zx,equirect_frag:kx,linedashed_vert:Vx,linedashed_frag:Gx,meshbasic_vert:Hx,meshbasic_frag:Wx,meshlambert_vert:Xx,meshlambert_frag:qx,meshmatcap_vert:Yx,meshmatcap_frag:Zx,meshnormal_vert:Jx,meshnormal_frag:Kx,meshphong_vert:$x,meshphong_frag:jx,meshphysical_vert:Qx,meshphysical_frag:e_,meshtoon_vert:t_,meshtoon_frag:n_,points_vert:i_,points_frag:s_,shadow_vert:r_,shadow_frag:o_,sprite_vert:a_,sprite_frag:l_},Ae={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},xi={basic:{uniforms:cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:cn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:cn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:cn([Ae.points,Ae.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:cn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:cn([Ae.common,Ae.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:cn([Ae.sprite,Ae.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:cn([Ae.common,Ae.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:cn([Ae.lights,Ae.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};xi.physical={uniforms:cn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var pc={r:0,b:0,g:0},Rs=new Wn,c_=new ut;function h_(i,e,t,n,s,r,o){let a=new Ie(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function x(b){let v=!1,C=g(b);C===null?p(a,l):C&&C.isColor&&(p(C,1),v=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,v){let C=g(v);C&&(C.isCubeTexture||C.mapping===Bo)?(h===void 0&&(h=new et(new tn(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:Cs(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Rs.copy(v.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(c_.makeRotationFromEuler(Rs)),h.material.toneMapped=at.getTransfer(C.colorSpace)!==ht,(u!==C||d!==C.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new et(new At(2,2),new St({name:"BackgroundMaterial",uniforms:Cs(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=at.getTransfer(C.colorSpace)!==ht,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=C,d=C.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,v){b.getRGB(pc,Kh(i)),n.buffers.color.setClear(pc.r,pc.g,pc.b,v,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:x,addToRenderList:m,dispose:w}}function u_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(S,E,L,U,O){let W=!1,Y=u(U,L,E);r!==Y&&(r=Y,c(r.object)),W=f(S,U,L,O),W&&g(S,U,L,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(S,E,L,U),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,E,L){let U=L.wireframe===!0,O=n[S.id];O===void 0&&(O={},n[S.id]=O);let W=O[E.id];W===void 0&&(W={},O[E.id]=W);let Y=W[U];return Y===void 0&&(Y=d(l()),W[U]=Y),Y}function d(S){let E=[],L=[],U=[];for(let O=0;O<t;O++)E[O]=0,L[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:L,attributeDivisors:U,object:S,attributes:{},index:null}}function f(S,E,L,U){let O=r.attributes,W=E.attributes,Y=0,oe=L.getAttributes();for(let J in oe)if(oe[J].location>=0){let k=O[J],V=W[J];if(V===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(V=S.instanceColor)),k===void 0||k.attribute!==V||V&&k.data!==V.data)return!0;Y++}return r.attributesNum!==Y||r.index!==U}function g(S,E,L,U){let O={},W=E.attributes,Y=0,oe=L.getAttributes();for(let J in oe)if(oe[J].location>=0){let k=W[J];k===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(k=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(k=S.instanceColor));let V={};V.attribute=k,k&&k.data&&(V.data=k.data),O[J]=V,Y++}r.attributes=O,r.attributesNum=Y,r.index=U}function x(){let S=r.newAttributes;for(let E=0,L=S.length;E<L;E++)S[E]=0}function m(S){p(S,0)}function p(S,E){let L=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;L[S]=1,U[S]===0&&(i.enableVertexAttribArray(S),U[S]=1),O[S]!==E&&(i.vertexAttribDivisor(S,E),O[S]=E)}function w(){let S=r.newAttributes,E=r.enabledAttributes;for(let L=0,U=E.length;L<U;L++)E[L]!==S[L]&&(i.disableVertexAttribArray(L),E[L]=0)}function b(S,E,L,U,O,W,Y){Y===!0?i.vertexAttribIPointer(S,E,L,O,W):i.vertexAttribPointer(S,E,L,U,O,W)}function v(S,E,L,U){x();let O=U.attributes,W=L.getAttributes(),Y=E.defaultAttributeValues;for(let oe in W){let J=W[oe];if(J.location>=0){let fe=O[oe];if(fe===void 0&&(oe==="instanceMatrix"&&S.instanceMatrix&&(fe=S.instanceMatrix),oe==="instanceColor"&&S.instanceColor&&(fe=S.instanceColor)),fe!==void 0){let k=fe.normalized,V=fe.itemSize,j=e.get(fe);if(j===void 0)continue;let pe=j.buffer,ge=j.type,ve=j.bytesPerElement,Z=ge===i.INT||ge===i.UNSIGNED_INT||fe.gpuType===Dl;if(fe.isInterleavedBufferAttribute){let re=fe.data,xe=re.stride,Ue=fe.offset;if(re.isInstancedInterleavedBuffer){for(let Le=0;Le<J.locationSize;Le++)p(J.location+Le,re.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Le=0;Le<J.locationSize;Le++)m(J.location+Le);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let Le=0;Le<J.locationSize;Le++)b(J.location+Le,V/J.locationSize,ge,k,xe*ve,(Ue+V/J.locationSize*Le)*ve,Z)}else{if(fe.isInstancedBufferAttribute){for(let re=0;re<J.locationSize;re++)p(J.location+re,fe.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let re=0;re<J.locationSize;re++)m(J.location+re);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let re=0;re<J.locationSize;re++)b(J.location+re,V/J.locationSize,ge,k,V*ve,V/J.locationSize*re*ve,Z)}}else if(Y!==void 0){let k=Y[oe];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(J.location,k);break;case 3:i.vertexAttrib3fv(J.location,k);break;case 4:i.vertexAttrib4fv(J.location,k);break;default:i.vertexAttrib1fv(J.location,k)}}}}w()}function C(){I();for(let S in n){let E=n[S];for(let L in E){let U=E[L];for(let O in U)h(U[O].object),delete U[O];delete E[L]}delete n[S]}}function P(S){if(n[S.id]===void 0)return;let E=n[S.id];for(let L in E){let U=E[L];for(let O in U)h(U[O].object),delete U[O];delete E[L]}delete n[S.id]}function A(S){for(let E in n){let L=n[E];if(L[S.id]===void 0)continue;let U=L[S.id];for(let O in U)h(U[O].object),delete U[O];delete L[S.id]}}function I(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:P,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function d_(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function f_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Yn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Nn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ii&&!I)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:C,maxSamples:P}}function p_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new yn,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,b=w*4,v=p.clippingState||null;l.value=v,v=h(g,d,b,f);for(let C=0;C!==b;++C)v[C]=t[C];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=f;b!==x;++b,v+=4)o.copy(u[b]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function m_(i){let e=new WeakMap;function t(o,a){return a===$i?o.mapping=Es:a===Pl&&(o.mapping=As),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===$i||a===Pl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new fr(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Lr=4,mf=[.125,.215,.35,.446,.526,.582],Ds=20,tu=new Ss,gf=new Ie,nu=null,iu=0,su=0,ru=!1,Is=(1+Math.sqrt(5))/2,Dr=1/Is,xf=[new D(-Is,Dr,0),new D(Is,Dr,0),new D(-Dr,0,Is),new D(Dr,0,Is),new D(0,Is,-Dr),new D(0,Is,Dr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],g_=new D,xc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=g_}=r;nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nu,iu,su),this._renderer.xr.enabled=ru,e.scissorTest=!1,mc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Es||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:Sn,format:Yn,colorSpace:us,depthBuffer:!1},s=_f(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_f(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=x_(r)),this._blurMaterial=__(r,e,t)}return s}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,tu)}_sceneToCubeUV(e,t,n,s,r){let l=new Nt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(gf),u.toneMapping=Ui,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new rt({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new et(new tn,x),p=!1,w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,p=!0):(x.color.copy(gf),p=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let C=this._cubeSize;mc(s,v*C,b>2?C:0,C,C),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Es||e.mapping===As;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new et(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;mc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,tu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xf[(s-r-1)%xf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new et(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ds-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ds;m>Ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ds}`);let p=[],w=0;for(let A=0;A<Ds;++A){let I=A/x,M=Math.exp(-I*I/2);p.push(M),A===0?w+=M:A<m&&(w+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let v=this._sizeLods[s],C=3*v*(s>b-Lr?s-b+Lr:0),P=4*(this._cubeSize-v);mc(t,C,P,3*v,2*v),l.setRenderTarget(t),l.render(u,tu)}};function x_(i){let e=[],t=[],n=[],s=i,r=i-Lr+1+mf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Lr?l=mf[o-i+Lr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,w=new Float32Array(x*g*f),b=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let P=0;P<f;P++){let A=P%3*2/3-1,I=P>2?0:-1,M=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];w.set(M,x*g*P),b.set(d,m*g*P);let S=[P,P,P,P,P,P];v.set(S,p*g*P)}let C=new nt;C.setAttribute("position",new Ht(w,x)),C.setAttribute("uv",new Ht(b,m)),C.setAttribute("faceIndex",new Ht(v,p)),e.push(C),s>Lr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function _f(i,e,t){let n=new kt(i,e,t);return n.texture.mapping=Bo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function __(i,e,t){let n=new Float32Array(Ds),s=new D(0,1,0);return new St({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mu(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function vf(){return new St({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mu(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function yf(){return new St({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function mu(){return`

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
	`}function v_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===$i||l===Pl,h=l===Es||l===As;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new xc(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new xc(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function y_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&hr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function M_(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let w=f.array;x=f.version;for(let b=0,v=w.length;b<v;b+=3){let C=w[b+0],P=w[b+1],A=w[b+2];d.push(C,P,P,A,A,C)}}else if(g!==void 0){let w=g.array;x=g.version;for(let b=0,v=w.length/3-1;b<v;b+=3){let C=b+0,P=b+1,A=b+2;d.push(C,P,P,A,A,C)}}else return;let m=new(Jh(d)?mo:po)(d,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function b_(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*x[w];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function S_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function T_(i,e,t){let n=new WeakMap,s=new Pt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let v=a.attributes.position.count*b,C=1;v>e.maxTextureSize&&(C=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let P=new Float32Array(v*C*4*u),A=new uo(P,v,C,u);A.type=ii,A.needsUpdate=!0;let I=b*4;for(let S=0;S<u;S++){let E=m[S],L=p[S],U=w[S],O=v*C*4*S;for(let W=0;W<E.count;W++){let Y=W*I;f===!0&&(s.fromBufferAttribute(E,W),P[O+Y+0]=s.x,P[O+Y+1]=s.y,P[O+Y+2]=s.z,P[O+Y+3]=0),g===!0&&(s.fromBufferAttribute(L,W),P[O+Y+4]=s.x,P[O+Y+5]=s.y,P[O+Y+6]=s.z,P[O+Y+7]=0),x===!0&&(s.fromBufferAttribute(U,W),P[O+Y+8]=s.x,P[O+Y+9]=s.y,P[O+Y+10]=s.z,P[O+Y+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new ce(v,C)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function w_(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var zf=new an,Mf=new ps(1,1),kf=new uo,Vf=new qa,Gf=new xo,bf=[],Sf=[],Tf=new Float32Array(16),wf=new Float32Array(9),Ef=new Float32Array(4);function Nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=bf[s];if(r===void 0&&(r=new Float32Array(s),bf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vc(i,e){let t=Sf[e];t===void 0&&(t=new Int32Array(e),Sf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function E_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function C_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function P_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Ef.set(n),i.uniformMatrix2fv(this.addr,!1,Ef),Jt(t,n)}}function I_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;wf.set(n),i.uniformMatrix3fv(this.addr,!1,wf),Jt(t,n)}}function D_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Tf.set(n),i.uniformMatrix4fv(this.addr,!1,Tf),Jt(t,n)}}function L_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function U_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function N_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function F_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function O_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function V_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Mf.compareFunction=Xh,r=Mf):r=zf,t.setTexture2D(e||r,s)}function G_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vf,s)}function H_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Gf,s)}function W_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||kf,s)}function X_(i){switch(i){case 5126:return E_;case 35664:return A_;case 35665:return C_;case 35666:return R_;case 35674:return P_;case 35675:return I_;case 35676:return D_;case 5124:case 35670:return L_;case 35667:case 35671:return U_;case 35668:case 35672:return N_;case 35669:case 35673:return F_;case 5125:return O_;case 36294:return B_;case 36295:return z_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return W_}}function q_(i,e){i.uniform1fv(this.addr,e)}function Y_(i,e){let t=Nr(e,this.size,2);i.uniform2fv(this.addr,t)}function Z_(i,e){let t=Nr(e,this.size,3);i.uniform3fv(this.addr,t)}function J_(i,e){let t=Nr(e,this.size,4);i.uniform4fv(this.addr,t)}function K_(i,e){let t=Nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $_(i,e){let t=Nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function j_(i,e){let t=Nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Q_(i,e){i.uniform1iv(this.addr,e)}function ev(i,e){i.uniform2iv(this.addr,e)}function tv(i,e){i.uniform3iv(this.addr,e)}function nv(i,e){i.uniform4iv(this.addr,e)}function iv(i,e){i.uniform1uiv(this.addr,e)}function sv(i,e){i.uniform2uiv(this.addr,e)}function rv(i,e){i.uniform3uiv(this.addr,e)}function ov(i,e){i.uniform4uiv(this.addr,e)}function av(i,e,t){let n=this.cache,s=e.length,r=vc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||zf,r[o])}function lv(i,e,t){let n=this.cache,s=e.length,r=vc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Vf,r[o])}function cv(i,e,t){let n=this.cache,s=e.length,r=vc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Gf,r[o])}function hv(i,e,t){let n=this.cache,s=e.length,r=vc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||kf,r[o])}function uv(i){switch(i){case 5126:return q_;case 35664:return Y_;case 35665:return Z_;case 35666:return J_;case 35674:return K_;case 35675:return $_;case 35676:return j_;case 5124:case 35670:return Q_;case 35667:case 35671:return ev;case 35668:case 35672:return tv;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return hv}}var au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=X_(t.type)}},lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uv(t.type)}},cu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ou=/(\w+)(\])?(\[|\.)?/g;function Af(i,e){i.seq.push(e),i.map[e.id]=e}function dv(i,e,t){let n=i.name,s=n.length;for(ou.lastIndex=0;;){let r=ou.exec(n),o=ou.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Af(t,c===void 0?new au(a,i,e):new lu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new cu(a),Af(t,u)),t=u}}}var Ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);dv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Cf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var fv=37297,pv=0;function mv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Rf=new Qe;function gv(i){at._getMatrix(Rf,at.workingColorSpace,i);let e=`mat3( ${Rf.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case co:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Pf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+mv(i.getShaderSource(e),a)}else return r}function xv(i,e){let t=gv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _v(i,e){let t;switch(e){case Tl:t="Linear";break;case wl:t="Reinhard";break;case El:t="Cineon";break;case Cr:t="ACESFilmic";break;case Cl:t="AgX";break;case Rl:t="Neutral";break;case Al:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gc=new D;function vv(){at.getLuminanceCoefficients(gc);let i=gc.x.toFixed(4),e=gc.y.toFixed(4),t=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function Mv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Wo(i){return i!==""}function If(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Df(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function hu(i){return i.replace(Sv,wv)}var Tv=new Map;function wv(i,e){let t=tt[e];if(t===void 0){let n=Tv.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return hu(t)}var Ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lf(i){return i.replace(Ev,Av)}function Av(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Cv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Uh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ml?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===pi&&(e="SHADOWMAP_TYPE_VSM"),e}function Rv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Es:case As:e="ENVMAP_TYPE_CUBE";break;case Bo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Pv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case As:e="ENVMAP_MODE_REFRACTION";break}return e}function Iv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sl:e="ENVMAP_BLENDING_MULTIPLY";break;case qd:e="ENVMAP_BLENDING_MIX";break;case Yd:e="ENVMAP_BLENDING_ADD";break}return e}function Dv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Lv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Cv(t),c=Rv(t),h=Pv(t),u=Iv(t),d=Dv(t),f=yv(t),g=Mv(r),x=s.createProgram(),m,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wo).join(`
`),p.length>0&&(p+=`
`)):(m=[Uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),p=[Uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?tt.tonemapping_pars_fragment:"",t.toneMapping!==Ui?_v("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,xv("linearToOutputTexel",t.outputColorSpace),vv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),o=hu(o),o=If(o,t),o=Df(o,t),a=hu(a),a=If(a,t),a=Df(a,t),o=Lf(o),a=Lf(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=w+m+o,v=w+p+a,C=Cf(s,s.VERTEX_SHADER,b),P=Cf(s,s.FRAGMENT_SHADER,v);s.attachShader(x,C),s.attachShader(x,P),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(E){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(C)||"",O=s.getShaderInfoLog(P)||"",W=L.trim(),Y=U.trim(),oe=O.trim(),J=!0,fe=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,P);else{let k=Pf(s,C,"vertex"),V=Pf(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+W+`
`+k+`
`+V)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(Y===""||oe==="")&&(fe=!1);fe&&(E.diagnostics={runnable:J,programLog:W,vertexShader:{log:Y,prefix:m},fragmentShader:{log:oe,prefix:p}})}s.deleteShader(C),s.deleteShader(P),I=new Ur(s,x),M=bv(s,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,fv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=P,this}var Uv=0,uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new du(e),t.set(e,n)),n}},du=class{constructor(e){this.id=Uv++,this.code=e,this.usedTimes=0}};function Nv(i,e,t,n,s,r,o){let a=new fo,l=new uu,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,E,L,U){let O=L.fog,W=U.geometry,Y=M.isMeshStandardMaterial?L.environment:null,oe=(M.isMeshStandardMaterial?t:e).get(M.envMap||Y),J=oe&&oe.mapping===Bo?oe.image.height:null,fe=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let k=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,V=k!==void 0?k.length:0,j=0;W.morphAttributes.position!==void 0&&(j=1),W.morphAttributes.normal!==void 0&&(j=2),W.morphAttributes.color!==void 0&&(j=3);let pe,ge,ve,Z;if(fe){let pt=xi[fe];pe=pt.vertexShader,ge=pt.fragmentShader}else pe=M.vertexShader,ge=M.fragmentShader,l.update(M),ve=l.getVertexShaderID(M),Z=l.getFragmentShaderID(M);let re=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Ue=U.isInstancedMesh===!0,Le=U.isBatchedMesh===!0,Je=!!M.map,it=!!M.matcap,y=!!oe,ae=!!M.aoMap,te=!!M.lightMap,q=!!M.bumpMap,Q=!!M.normalMap,Re=!!M.displacementMap,ie=!!M.emissiveMap,he=!!M.metalnessMap,B=!!M.roughnessMap,K=M.anisotropy>0,T=M.clearcoat>0,_=M.dispersion>0,N=M.iridescence>0,X=M.sheen>0,ne=M.transmission>0,$=K&&!!M.anisotropyMap,Te=T&&!!M.clearcoatMap,le=T&&!!M.clearcoatNormalMap,be=T&&!!M.clearcoatRoughnessMap,Se=N&&!!M.iridescenceMap,me=N&&!!M.iridescenceThicknessMap,Ce=X&&!!M.sheenColorMap,Xe=X&&!!M.sheenRoughnessMap,ze=!!M.specularMap,Ee=!!M.specularColorMap,We=!!M.specularIntensityMap,F=ne&&!!M.transmissionMap,_e=ne&&!!M.thicknessMap,we=!!M.gradientMap,Oe=!!M.alphaMap,ye=M.alphaTest>0,de=!!M.alphaHash,ke=!!M.extensions,$e=Ui;M.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&($e=i.toneMapping);let wt={shaderID:fe,shaderType:M.type,shaderName:M.name,vertexShader:pe,fragmentShader:ge,defines:M.defines,customVertexShaderID:ve,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Le,batchingColor:Le&&U._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&U.instanceColor!==null,instancingMorph:Ue&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:us,alphaToCoverage:!!M.alphaToCoverage,map:Je,matcap:it,envMap:y,envMapMode:y&&oe.mapping,envMapCubeUVHeight:J,aoMap:ae,lightMap:te,bumpMap:q,normalMap:Q,displacementMap:d&&Re,emissiveMap:ie,normalMapObjectSpace:Q&&M.normalMapType===$d,normalMapTangentSpace:Q&&M.normalMapType===fc,metalnessMap:he,roughnessMap:B,anisotropy:K,anisotropyMap:$,clearcoat:T,clearcoatMap:Te,clearcoatNormalMap:le,clearcoatRoughnessMap:be,dispersion:_,iridescence:N,iridescenceMap:Se,iridescenceThicknessMap:me,sheen:X,sheenColorMap:Ce,sheenRoughnessMap:Xe,specularMap:ze,specularColorMap:Ee,specularIntensityMap:We,transmission:ne,transmissionMap:F,thicknessMap:_e,gradientMap:we,opaque:M.transparent===!1&&M.blending===cs&&M.alphaToCoverage===!1,alphaMap:Oe,alphaTest:ye,alphaHash:de,combine:M.combine,mapUv:Je&&x(M.map.channel),aoMapUv:ae&&x(M.aoMap.channel),lightMapUv:te&&x(M.lightMap.channel),bumpMapUv:q&&x(M.bumpMap.channel),normalMapUv:Q&&x(M.normalMap.channel),displacementMapUv:Re&&x(M.displacementMap.channel),emissiveMapUv:ie&&x(M.emissiveMap.channel),metalnessMapUv:he&&x(M.metalnessMap.channel),roughnessMapUv:B&&x(M.roughnessMap.channel),anisotropyMapUv:$&&x(M.anisotropyMap.channel),clearcoatMapUv:Te&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:le&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:me&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&x(M.sheenRoughnessMap.channel),specularMapUv:ze&&x(M.specularMap.channel),specularColorMapUv:Ee&&x(M.specularColorMap.channel),specularIntensityMapUv:We&&x(M.specularIntensityMap.channel),transmissionMapUv:F&&x(M.transmissionMap.channel),thicknessMapUv:_e&&x(M.thicknessMap.channel),alphaMapUv:Oe&&x(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Q||K),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(Je||Oe),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:U.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:j,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:Je&&M.map.isVideoTexture===!0&&at.getTransfer(M.map.colorSpace)===ht,decodeVideoTextureEmissive:ie&&M.emissiveMap.isVideoTexture===!0&&at.getTransfer(M.emissiveMap.colorSpace)===ht,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ot,flipSided:M.side===nn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ke&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&M.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return wt.vertexUv1s=c.has(1),wt.vertexUv2s=c.has(2),wt.vertexUv3s=c.has(3),c.clear(),wt}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let E in M.defines)S.push(E),S.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(w(S,M),b(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function w(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function b(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let S=g[M.type],E;if(S){let L=xi[S];E=Ni.clone(L.uniforms)}else E=M.uniforms;return E}function C(M,S){let E;for(let L=0,U=h.length;L<U;L++){let O=h[L];if(O.cacheKey===S){E=O,++E.usedTimes;break}}return E===void 0&&(E=new Lv(i,S,M,r),h.push(E)),E}function P(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:P,releaseShaderCache:A,programs:h,dispose:I}}function Fv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ov(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Nf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ff(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Ov),n.length>1&&n.sort(d||Nf),s.length>1&&s.sort(d||Nf)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Bv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ff,i.set(n,[o])):s>=r.length?(o=new Ff,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function zv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ie};break;case"SpotLight":t={position:new D,direction:new D,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function kv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Vv=0;function Gv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Hv(i){let e=new zv,t=kv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new ut,o=new ut;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,w=0,b=0,v=0,C=0,P=0,A=0;c.sort(Gv);for(let M=0,S=c.length;M<S;M++){let E=c[M],L=E.color,U=E.intensity,O=E.distance,W=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=L.r*U,u+=L.g*U,d+=L.b*U;else if(E.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(E.sh.coefficients[Y],U);A++}else if(E.isDirectionalLight){let Y=e.get(E);if(Y.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let oe=E.shadow,J=t.get(E);J.shadowIntensity=oe.intensity,J.shadowBias=oe.bias,J.shadowNormalBias=oe.normalBias,J.shadowRadius=oe.radius,J.shadowMapSize=oe.mapSize,n.directionalShadow[f]=J,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=E.shadow.matrix,w++}n.directional[f]=Y,f++}else if(E.isSpotLight){let Y=e.get(E);Y.position.setFromMatrixPosition(E.matrixWorld),Y.color.copy(L).multiplyScalar(U),Y.distance=O,Y.coneCos=Math.cos(E.angle),Y.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),Y.decay=E.decay,n.spot[x]=Y;let oe=E.shadow;if(E.map&&(n.spotLightMap[C]=E.map,C++,oe.updateMatrices(E),E.castShadow&&P++),n.spotLightMatrix[x]=oe.matrix,E.castShadow){let J=t.get(E);J.shadowIntensity=oe.intensity,J.shadowBias=oe.bias,J.shadowNormalBias=oe.normalBias,J.shadowRadius=oe.radius,J.shadowMapSize=oe.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=W,v++}x++}else if(E.isRectAreaLight){let Y=e.get(E);Y.color.copy(L).multiplyScalar(U),Y.halfWidth.set(E.width*.5,0,0),Y.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=Y,m++}else if(E.isPointLight){let Y=e.get(E);if(Y.color.copy(E.color).multiplyScalar(E.intensity),Y.distance=E.distance,Y.decay=E.decay,E.castShadow){let oe=E.shadow,J=t.get(E);J.shadowIntensity=oe.intensity,J.shadowBias=oe.bias,J.shadowNormalBias=oe.normalBias,J.shadowRadius=oe.radius,J.shadowMapSize=oe.mapSize,J.shadowCameraNear=oe.camera.near,J.shadowCameraFar=oe.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=E.shadow.matrix,b++}n.point[g]=Y,g++}else if(E.isHemisphereLight){let Y=e.get(E);Y.skyColor.copy(E.color).multiplyScalar(U),Y.groundColor.copy(E.groundColor).multiplyScalar(U),n.hemi[p]=Y,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==w||I.numPointShadows!==b||I.numSpotShadows!==v||I.numSpotMaps!==C||I.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+C-P,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,I.directionalLength=f,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=w,I.numPointShadows=b,I.numSpotShadows=v,I.numSpotMaps=C,I.numLightProbes=A,n.version=Vv++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let b=c[p];if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(b.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Of(i){let e=new Hv(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Wv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Of(i),e.set(s,[a])):r>=o.length?(a=new Of(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qv=`uniform sampler2D shadow_pass;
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
}`;function Yv(i,e,t){let n=new _r,s=new ce,r=new ce,o=new Pt,a=new nl({depthPacking:Kd}),l=new il,c={},h=t.maxTextureSize,u={[ti]:nn,[nn]:ti,[ot]:ot},d=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Xv,fragmentShader:qv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new nt;g.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new et(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uh;let p=this.type;this.render=function(P,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ni),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=p!==pi&&this.type===pi,O=p===pi&&this.type!==pi;for(let W=0,Y=P.length;W<Y;W++){let oe=P[W],J=oe.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let fe=J.getFrameExtents();if(s.multiply(fe),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/fe.x),s.x=r.x*fe.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/fe.y),s.y=r.y*fe.y,J.mapSize.y=r.y)),J.map===null||U===!0||O===!0){let V=this.type!==pi?{minFilter:Mn,magFilter:Mn}:{};J.map!==null&&J.map.dispose(),J.map=new kt(s.x,s.y,V),J.map.texture.name=oe.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let k=J.getViewportCount();for(let V=0;V<k;V++){let j=J.getViewport(V);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),L.viewport(o),J.updateMatrices(oe,V),n=J.getFrustum(),v(A,I,J.camera,oe,this.type)}J.isPointLightShadow!==!0&&this.type===pi&&w(J,I),J.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,S,E)};function w(P,A){let I=e.update(x);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new kt(s.x,s.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(A,null,I,d,x,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(A,null,I,f,x,null)}function b(P,A,I,M){let S=null,E=I.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(E!==void 0)S=E;else if(S=I.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let L=S.uuid,U=A.uuid,O=c[L];O===void 0&&(O={},c[L]=O);let W=O[U];W===void 0&&(W=S.clone(),O[U]=W,A.addEventListener("dispose",C)),S=W}if(S.visible=A.visible,S.wireframe=A.wireframe,M===pi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let L=i.properties.get(S);L.light=I}return S}function v(P,A,I,M,S){if(P.visible===!1)return;if(P.layers.test(A.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&S===pi)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,P.matrixWorld);let U=e.update(P),O=P.material;if(Array.isArray(O)){let W=U.groups;for(let Y=0,oe=W.length;Y<oe;Y++){let J=W[Y],fe=O[J.materialIndex];if(fe&&fe.visible){let k=b(P,fe,M,S);P.onBeforeShadow(i,P,A,I,U,k,J),i.renderBufferDirect(I,null,U,k,P,J),P.onAfterShadow(i,P,A,I,U,k,J)}}}else if(O.visible){let W=b(P,O,M,S);P.onBeforeShadow(i,P,A,I,U,W,null),i.renderBufferDirect(I,null,U,W,P,null),P.onAfterShadow(i,P,A,I,U,W,null)}}let L=P.children;for(let U=0,O=L.length;U<O;U++)v(L[U],A,I,M,S)}function C(P){P.target.removeEventListener("dispose",C);for(let I in c){let M=c[I],S=P.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var Zv={[gl]:xl,[_l]:Ml,[vl]:bl,[hs]:yl,[xl]:gl,[Ml]:_l,[bl]:vl,[yl]:hs};function Jv(i,e){function t(){let F=!1,_e=new Pt,we=null,Oe=new Pt(0,0,0,0);return{setMask:function(ye){we!==ye&&!F&&(i.colorMask(ye,ye,ye,ye),we=ye)},setLocked:function(ye){F=ye},setClear:function(ye,de,ke,$e,wt){wt===!0&&(ye*=$e,de*=$e,ke*=$e),_e.set(ye,de,ke,$e),Oe.equals(_e)===!1&&(i.clearColor(ye,de,ke,$e),Oe.copy(_e))},reset:function(){F=!1,we=null,Oe.set(-1,0,0,0)}}}function n(){let F=!1,_e=!1,we=null,Oe=null,ye=null;return{setReversed:function(de){if(_e!==de){let ke=e.get("EXT_clip_control");de?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),_e=de;let $e=ye;ye=null,this.setClear($e)}},getReversed:function(){return _e},setTest:function(de){de?re(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(de){we!==de&&!F&&(i.depthMask(de),we=de)},setFunc:function(de){if(_e&&(de=Zv[de]),Oe!==de){switch(de){case gl:i.depthFunc(i.NEVER);break;case xl:i.depthFunc(i.ALWAYS);break;case _l:i.depthFunc(i.LESS);break;case hs:i.depthFunc(i.LEQUAL);break;case vl:i.depthFunc(i.EQUAL);break;case yl:i.depthFunc(i.GEQUAL);break;case Ml:i.depthFunc(i.GREATER);break;case bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Oe=de}},setLocked:function(de){F=de},setClear:function(de){ye!==de&&(_e&&(de=1-de),i.clearDepth(de),ye=de)},reset:function(){F=!1,we=null,Oe=null,ye=null,_e=!1}}}function s(){let F=!1,_e=null,we=null,Oe=null,ye=null,de=null,ke=null,$e=null,wt=null;return{setTest:function(pt){F||(pt?re(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(pt){_e!==pt&&!F&&(i.stencilMask(pt),_e=pt)},setFunc:function(pt,Ti,li){(we!==pt||Oe!==Ti||ye!==li)&&(i.stencilFunc(pt,Ti,li),we=pt,Oe=Ti,ye=li)},setOp:function(pt,Ti,li){(de!==pt||ke!==Ti||$e!==li)&&(i.stencilOp(pt,Ti,li),de=pt,ke=Ti,$e=li)},setLocked:function(pt){F=pt},setClear:function(pt){wt!==pt&&(i.clearStencil(pt),wt=pt)},reset:function(){F=!1,_e=null,we=null,Oe=null,ye=null,de=null,ke=null,$e=null,wt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,w=null,b=null,v=null,C=null,P=null,A=new Ie(0,0,0),I=0,M=!1,S=null,E=null,L=null,U=null,O=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,oe=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(J)[1]),Y=oe>=1):J.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Y=oe>=2);let fe=null,k={},V=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),pe=new Pt().fromArray(V),ge=new Pt().fromArray(j);function ve(F,_e,we,Oe){let ye=new Uint8Array(4),de=i.createTexture();i.bindTexture(F,de),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<we;ke++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,Oe,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(_e+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return de}let Z={};Z[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(i.DEPTH_TEST),o.setFunc(hs),q(!1),Q(Lh),re(i.CULL_FACE),ae(ni);function re(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function xe(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Ue(F,_e){return u[F]!==_e?(i.bindFramebuffer(F,_e),u[F]=_e,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_e),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function Le(F,_e){let we=f,Oe=!1;if(F){we=d.get(_e),we===void 0&&(we=[],d.set(_e,we));let ye=F.textures;if(we.length!==ye.length||we[0]!==i.COLOR_ATTACHMENT0){for(let de=0,ke=ye.length;de<ke;de++)we[de]=i.COLOR_ATTACHMENT0+de;we.length=ye.length,Oe=!0}}else we[0]!==i.BACK&&(we[0]=i.BACK,Oe=!0);Oe&&i.drawBuffers(we)}function Je(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let it={[Wi]:i.FUNC_ADD,[Rd]:i.FUNC_SUBTRACT,[Pd]:i.FUNC_REVERSE_SUBTRACT};it[Id]=i.MIN,it[Dd]=i.MAX;let y={[Ld]:i.ZERO,[Ud]:i.ONE,[Nd]:i.SRC_COLOR,[za]:i.SRC_ALPHA,[Vd]:i.SRC_ALPHA_SATURATE,[zd]:i.DST_COLOR,[Od]:i.DST_ALPHA,[Fd]:i.ONE_MINUS_SRC_COLOR,[ka]:i.ONE_MINUS_SRC_ALPHA,[kd]:i.ONE_MINUS_DST_COLOR,[Bd]:i.ONE_MINUS_DST_ALPHA,[Gd]:i.CONSTANT_COLOR,[Hd]:i.ONE_MINUS_CONSTANT_COLOR,[Wd]:i.CONSTANT_ALPHA,[Xd]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(F,_e,we,Oe,ye,de,ke,$e,wt,pt){if(F===ni){x===!0&&(xe(i.BLEND),x=!1);return}if(x===!1&&(re(i.BLEND),x=!0),F!==Cd){if(F!==m||pt!==M){if((p!==Wi||v!==Wi)&&(i.blendEquation(i.FUNC_ADD),p=Wi,v=Wi),pt)switch(F){case cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ws:i.blendFunc(i.ONE,i.ONE);break;case Nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}w=null,b=null,C=null,P=null,A.set(0,0,0),I=0,m=F,M=pt}return}ye=ye||_e,de=de||we,ke=ke||Oe,(_e!==p||ye!==v)&&(i.blendEquationSeparate(it[_e],it[ye]),p=_e,v=ye),(we!==w||Oe!==b||de!==C||ke!==P)&&(i.blendFuncSeparate(y[we],y[Oe],y[de],y[ke]),w=we,b=Oe,C=de,P=ke),($e.equals(A)===!1||wt!==I)&&(i.blendColor($e.r,$e.g,$e.b,wt),A.copy($e),I=wt),m=F,M=!1}function te(F,_e){F.side===ot?xe(i.CULL_FACE):re(i.CULL_FACE);let we=F.side===nn;_e&&(we=!we),q(we),F.blending===cs&&F.transparent===!1?ae(ni):ae(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Oe=F.stencilWrite;a.setTest(Oe),Oe&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ie(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function q(F){S!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),S=F)}function Q(F){F!==Ed?(re(i.CULL_FACE),F!==E&&(F===Lh?i.cullFace(i.BACK):F===Ad?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),E=F}function Re(F){F!==L&&(Y&&i.lineWidth(F),L=F)}function ie(F,_e,we){F?(re(i.POLYGON_OFFSET_FILL),(U!==_e||O!==we)&&(i.polygonOffset(_e,we),U=_e,O=we)):xe(i.POLYGON_OFFSET_FILL)}function he(F){F?re(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function B(F){F===void 0&&(F=i.TEXTURE0+W-1),fe!==F&&(i.activeTexture(F),fe=F)}function K(F,_e,we){we===void 0&&(fe===null?we=i.TEXTURE0+W-1:we=fe);let Oe=k[we];Oe===void 0&&(Oe={type:void 0,texture:void 0},k[we]=Oe),(Oe.type!==F||Oe.texture!==_e)&&(fe!==we&&(i.activeTexture(we),fe=we),i.bindTexture(F,_e||Z[F]),Oe.type=F,Oe.texture=_e)}function T(){let F=k[fe];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ne(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function le(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Se(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function me(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ce(F){pe.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),pe.copy(F))}function Xe(F){ge.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ge.copy(F))}function ze(F,_e){let we=c.get(_e);we===void 0&&(we=new WeakMap,c.set(_e,we));let Oe=we.get(F);Oe===void 0&&(Oe=i.getUniformBlockIndex(_e,F.name),we.set(F,Oe))}function Ee(F,_e){let Oe=c.get(_e).get(F);l.get(_e)!==Oe&&(i.uniformBlockBinding(_e,Oe,F.__bindingPointIndex),l.set(_e,Oe))}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},fe=null,k={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,w=null,b=null,v=null,C=null,P=null,A=new Ie(0,0,0),I=0,M=!1,S=null,E=null,L=null,U=null,O=null,pe.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:xe,bindFramebuffer:Ue,drawBuffers:Le,useProgram:Je,setBlending:ae,setMaterial:te,setFlipSided:q,setCullFace:Q,setLineWidth:Re,setPolygonOffset:ie,setScissorTest:he,activeTexture:B,bindTexture:K,unbindTexture:T,compressedTexImage2D:_,compressedTexImage3D:N,texImage2D:Se,texImage3D:me,updateUBOMapping:ze,uniformBlockBinding:Ee,texStorage2D:le,texStorage3D:be,texSubImage2D:X,texSubImage3D:ne,compressedTexSubImage2D:$,compressedTexSubImage3D:Te,scissor:Ce,viewport:Xe,reset:We}}function Kv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,_){return f?new OffscreenCanvas(T,_):cr("canvas")}function x(T,_,N){let X=1,ne=K(T);if((ne.width>N||ne.height>N)&&(X=N/Math.max(ne.width,ne.height)),X<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let $=Math.floor(X*ne.width),Te=Math.floor(X*ne.height);u===void 0&&(u=g($,Te));let le=_?g($,Te):u;return le.width=$,le.height=Te,le.getContext("2d").drawImage(T,0,0,$,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+$+"x"+Te+")."),le}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(T,_,N,X,ne=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=_;if(_===i.RED&&(N===i.FLOAT&&($=i.R32F),N===i.HALF_FLOAT&&($=i.R16F),N===i.UNSIGNED_BYTE&&($=i.R8)),_===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&($=i.R8UI),N===i.UNSIGNED_SHORT&&($=i.R16UI),N===i.UNSIGNED_INT&&($=i.R32UI),N===i.BYTE&&($=i.R8I),N===i.SHORT&&($=i.R16I),N===i.INT&&($=i.R32I)),_===i.RG&&(N===i.FLOAT&&($=i.RG32F),N===i.HALF_FLOAT&&($=i.RG16F),N===i.UNSIGNED_BYTE&&($=i.RG8)),_===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&($=i.RG8UI),N===i.UNSIGNED_SHORT&&($=i.RG16UI),N===i.UNSIGNED_INT&&($=i.RG32UI),N===i.BYTE&&($=i.RG8I),N===i.SHORT&&($=i.RG16I),N===i.INT&&($=i.RG32I)),_===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&($=i.RGB8UI),N===i.UNSIGNED_SHORT&&($=i.RGB16UI),N===i.UNSIGNED_INT&&($=i.RGB32UI),N===i.BYTE&&($=i.RGB8I),N===i.SHORT&&($=i.RGB16I),N===i.INT&&($=i.RGB32I)),_===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&($=i.RGBA8UI),N===i.UNSIGNED_SHORT&&($=i.RGBA16UI),N===i.UNSIGNED_INT&&($=i.RGBA32UI),N===i.BYTE&&($=i.RGBA8I),N===i.SHORT&&($=i.RGBA16I),N===i.INT&&($=i.RGBA32I)),_===i.RGB&&(N===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),_===i.RGBA){let Te=ne?co:at.getTransfer(X);N===i.FLOAT&&($=i.RGBA32F),N===i.HALF_FLOAT&&($=i.RGBA16F),N===i.UNSIGNED_BYTE&&($=Te===ht?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(T,_){let N;return T?_===null||_===gi||_===Pr?N=i.DEPTH24_STENCIL8:_===ii?N=i.DEPTH32F_STENCIL8:_===Rr&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===gi||_===Pr?N=i.DEPTH_COMPONENT24:_===ii?N=i.DEPTH_COMPONENT32F:_===Rr&&(N=i.DEPTH_COMPONENT16),N}function C(T,_){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Mn&&T.minFilter!==en?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function P(T){let _=T.target;_.removeEventListener("dispose",P),I(_),_.isVideoTexture&&h.delete(_)}function A(T){let _=T.target;_.removeEventListener("dispose",A),S(_)}function I(T){let _=n.get(T);if(_.__webglInit===void 0)return;let N=T.source,X=d.get(N);if(X){let ne=X[_.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&M(T),Object.keys(X).length===0&&d.delete(N)}n.remove(T)}function M(T){let _=n.get(T);i.deleteTexture(_.__webglTexture);let N=T.source,X=d.get(N);delete X[_.__cacheKey],o.memory.textures--}function S(T){let _=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(_.__webglFramebuffer[X]))for(let ne=0;ne<_.__webglFramebuffer[X].length;ne++)i.deleteFramebuffer(_.__webglFramebuffer[X][ne]);else i.deleteFramebuffer(_.__webglFramebuffer[X]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[X])}else{if(Array.isArray(_.__webglFramebuffer))for(let X=0;X<_.__webglFramebuffer.length;X++)i.deleteFramebuffer(_.__webglFramebuffer[X]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let X=0;X<_.__webglColorRenderbuffer.length;X++)_.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[X]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let N=T.textures;for(let X=0,ne=N.length;X<ne;X++){let $=n.get(N[X]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(N[X])}n.remove(T)}let E=0;function L(){E=0}function U(){let T=E;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),E+=1,T}function O(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function W(T,_){let N=n.get(T);if(T.isVideoTexture&&he(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&N.__version!==T.version){let X=T.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(N,T,_);return}}else T.isExternalTexture&&(N.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+_)}function Y(T,_){let N=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){Z(N,T,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+_)}function oe(T,_){let N=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){Z(N,T,_);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+_)}function J(T,_){let N=n.get(T);if(T.version>0&&N.__version!==T.version){re(N,T,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+_)}let fe={[Hn]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[Va]:i.MIRRORED_REPEAT},k={[Mn]:i.NEAREST,[Zd]:i.NEAREST_MIPMAP_NEAREST,[zo]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[Il]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},V={[jd]:i.NEVER,[rf]:i.ALWAYS,[Qd]:i.LESS,[Xh]:i.LEQUAL,[ef]:i.EQUAL,[sf]:i.GEQUAL,[tf]:i.GREATER,[nf]:i.NOTEQUAL};function j(T,_){if(_.type===ii&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===en||_.magFilter===Il||_.magFilter===zo||_.magFilter===mi||_.minFilter===en||_.minFilter===Il||_.minFilter===zo||_.minFilter===mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,fe[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,fe[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,fe[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,k[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,k[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,V[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Mn||_.minFilter!==zo&&_.minFilter!==mi||_.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function pe(T,_){let N=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",P));let X=_.source,ne=d.get(X);ne===void 0&&(ne={},d.set(X,ne));let $=O(_);if($!==T.__cacheKey){ne[$]===void 0&&(ne[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),ne[$].usedTimes++;let Te=ne[T.__cacheKey];Te!==void 0&&(ne[T.__cacheKey].usedTimes--,Te.usedTimes===0&&M(_)),T.__cacheKey=$,T.__webglTexture=ne[$].texture}return N}function ge(T,_,N){return Math.floor(Math.floor(T/N)/_)}function ve(T,_,N,X){let $=T.updateRanges;if($.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,N,X,_.data);else{$.sort((me,Ce)=>me.start-Ce.start);let Te=0;for(let me=1;me<$.length;me++){let Ce=$[Te],Xe=$[me],ze=Ce.start+Ce.count,Ee=ge(Xe.start,_.width,4),We=ge(Ce.start,_.width,4);Xe.start<=ze+1&&Ee===We&&ge(Xe.start+Xe.count-1,_.width,4)===Ee?Ce.count=Math.max(Ce.count,Xe.start+Xe.count-Ce.start):(++Te,$[Te]=Xe)}$.length=Te+1;let le=i.getParameter(i.UNPACK_ROW_LENGTH),be=i.getParameter(i.UNPACK_SKIP_PIXELS),Se=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let me=0,Ce=$.length;me<Ce;me++){let Xe=$[me],ze=Math.floor(Xe.start/4),Ee=Math.ceil(Xe.count/4),We=ze%_.width,F=Math.floor(ze/_.width),_e=Ee,we=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,We),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,We,F,_e,we,N,X,_.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,le),i.pixelStorei(i.UNPACK_SKIP_PIXELS,be),i.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function Z(T,_,N){let X=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(X=i.TEXTURE_3D);let ne=pe(T,_),$=_.source;t.bindTexture(X,T.__webglTexture,i.TEXTURE0+N);let Te=n.get($);if($.version!==Te.__version||ne===!0){t.activeTexture(i.TEXTURE0+N);let le=at.getPrimaries(at.workingColorSpace),be=_.colorSpace===Tn?null:at.getPrimaries(_.colorSpace),Se=_.colorSpace===Tn||le===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let me=x(_.image,!1,s.maxTextureSize);me=B(_,me);let Ce=r.convert(_.format,_.colorSpace),Xe=r.convert(_.type),ze=b(_.internalFormat,Ce,Xe,_.colorSpace,_.isVideoTexture);j(X,_);let Ee,We=_.mipmaps,F=_.isVideoTexture!==!0,_e=Te.__version===void 0||ne===!0,we=$.dataReady,Oe=C(_,me);if(_.isDepthTexture)ze=v(_.format===Ir,_.type),_e&&(F?t.texStorage2D(i.TEXTURE_2D,1,ze,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,ze,me.width,me.height,0,Ce,Xe,null));else if(_.isDataTexture)if(We.length>0){F&&_e&&t.texStorage2D(i.TEXTURE_2D,Oe,ze,We[0].width,We[0].height);for(let ye=0,de=We.length;ye<de;ye++)Ee=We[ye],F?we&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Ee.width,Ee.height,Ce,Xe,Ee.data):t.texImage2D(i.TEXTURE_2D,ye,ze,Ee.width,Ee.height,0,Ce,Xe,Ee.data);_.generateMipmaps=!1}else F?(_e&&t.texStorage2D(i.TEXTURE_2D,Oe,ze,me.width,me.height),we&&ve(_,me,Ce,Xe)):t.texImage2D(i.TEXTURE_2D,0,ze,me.width,me.height,0,Ce,Xe,me.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){F&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,ze,We[0].width,We[0].height,me.depth);for(let ye=0,de=We.length;ye<de;ye++)if(Ee=We[ye],_.format!==Yn)if(Ce!==null)if(F){if(we)if(_.layerUpdates.size>0){let ke=eu(Ee.width,Ee.height,_.format,_.type);for(let $e of _.layerUpdates){let wt=Ee.data.subarray($e*ke/Ee.data.BYTES_PER_ELEMENT,($e+1)*ke/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,$e,Ee.width,Ee.height,1,Ce,wt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Ee.width,Ee.height,me.depth,Ce,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,ze,Ee.width,Ee.height,me.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Ee.width,Ee.height,me.depth,Ce,Xe,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,ze,Ee.width,Ee.height,me.depth,0,Ce,Xe,Ee.data)}else{F&&_e&&t.texStorage2D(i.TEXTURE_2D,Oe,ze,We[0].width,We[0].height);for(let ye=0,de=We.length;ye<de;ye++)Ee=We[ye],_.format!==Yn?Ce!==null?F?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,Ee.width,Ee.height,Ce,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,ze,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?we&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Ee.width,Ee.height,Ce,Xe,Ee.data):t.texImage2D(i.TEXTURE_2D,ye,ze,Ee.width,Ee.height,0,Ce,Xe,Ee.data)}else if(_.isDataArrayTexture)if(F){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,ze,me.width,me.height,me.depth),we)if(_.layerUpdates.size>0){let ye=eu(me.width,me.height,_.format,_.type);for(let de of _.layerUpdates){let ke=me.data.subarray(de*ye/me.data.BYTES_PER_ELEMENT,(de+1)*ye/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,me.width,me.height,1,Ce,Xe,ke)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ce,Xe,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,me.width,me.height,me.depth,0,Ce,Xe,me.data);else if(_.isData3DTexture)F?(_e&&t.texStorage3D(i.TEXTURE_3D,Oe,ze,me.width,me.height,me.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ce,Xe,me.data)):t.texImage3D(i.TEXTURE_3D,0,ze,me.width,me.height,me.depth,0,Ce,Xe,me.data);else if(_.isFramebufferTexture){if(_e)if(F)t.texStorage2D(i.TEXTURE_2D,Oe,ze,me.width,me.height);else{let ye=me.width,de=me.height;for(let ke=0;ke<Oe;ke++)t.texImage2D(i.TEXTURE_2D,ke,ze,ye,de,0,Ce,Xe,null),ye>>=1,de>>=1}}else if(We.length>0){if(F&&_e){let ye=K(We[0]);t.texStorage2D(i.TEXTURE_2D,Oe,ze,ye.width,ye.height)}for(let ye=0,de=We.length;ye<de;ye++)Ee=We[ye],F?we&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Ce,Xe,Ee):t.texImage2D(i.TEXTURE_2D,ye,ze,Ce,Xe,Ee);_.generateMipmaps=!1}else if(F){if(_e){let ye=K(me);t.texStorage2D(i.TEXTURE_2D,Oe,ze,ye.width,ye.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Xe,me)}else t.texImage2D(i.TEXTURE_2D,0,ze,Ce,Xe,me);m(_)&&p(X),Te.__version=$.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function re(T,_,N){if(_.image.length!==6)return;let X=pe(T,_),ne=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+N);let $=n.get(ne);if(ne.version!==$.__version||X===!0){t.activeTexture(i.TEXTURE0+N);let Te=at.getPrimaries(at.workingColorSpace),le=_.colorSpace===Tn?null:at.getPrimaries(_.colorSpace),be=_.colorSpace===Tn||Te===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Se=_.isCompressedTexture||_.image[0].isCompressedTexture,me=_.image[0]&&_.image[0].isDataTexture,Ce=[];for(let de=0;de<6;de++)!Se&&!me?Ce[de]=x(_.image[de],!0,s.maxCubemapSize):Ce[de]=me?_.image[de].image:_.image[de],Ce[de]=B(_,Ce[de]);let Xe=Ce[0],ze=r.convert(_.format,_.colorSpace),Ee=r.convert(_.type),We=b(_.internalFormat,ze,Ee,_.colorSpace),F=_.isVideoTexture!==!0,_e=$.__version===void 0||X===!0,we=ne.dataReady,Oe=C(_,Xe);j(i.TEXTURE_CUBE_MAP,_);let ye;if(Se){F&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,We,Xe.width,Xe.height);for(let de=0;de<6;de++){ye=Ce[de].mipmaps;for(let ke=0;ke<ye.length;ke++){let $e=ye[ke];_.format!==Yn?ze!==null?F?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke,0,0,$e.width,$e.height,ze,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke,We,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke,0,0,$e.width,$e.height,ze,Ee,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke,We,$e.width,$e.height,0,ze,Ee,$e.data)}}}else{if(ye=_.mipmaps,F&&_e){ye.length>0&&Oe++;let de=K(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,We,de.width,de.height)}for(let de=0;de<6;de++)if(me){F?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ce[de].width,Ce[de].height,ze,Ee,Ce[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,We,Ce[de].width,Ce[de].height,0,ze,Ee,Ce[de].data);for(let ke=0;ke<ye.length;ke++){let wt=ye[ke].image[de].image;F?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke+1,0,0,wt.width,wt.height,ze,Ee,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke+1,We,wt.width,wt.height,0,ze,Ee,wt.data)}}else{F?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ze,Ee,Ce[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,We,ze,Ee,Ce[de]);for(let ke=0;ke<ye.length;ke++){let $e=ye[ke];F?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke+1,0,0,ze,Ee,$e.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke+1,We,ze,Ee,$e.image[de])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),$.__version=ne.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function xe(T,_,N,X,ne,$){let Te=r.convert(N.format,N.colorSpace),le=r.convert(N.type),be=b(N.internalFormat,Te,le,N.colorSpace),Se=n.get(_),me=n.get(N);if(me.__renderTarget=_,!Se.__hasExternalTextures){let Ce=Math.max(1,_.width>>$),Xe=Math.max(1,_.height>>$);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,$,be,Ce,Xe,_.depth,0,Te,le,null):t.texImage2D(ne,$,be,Ce,Xe,0,Te,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ie(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,ne,me.__webglTexture,0,Re(_)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,ne,me.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(T,_,N){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){let X=_.depthTexture,ne=X&&X.isDepthTexture?X.type:null,$=v(_.stencilBuffer,ne),Te=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=Re(_);ie(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,$,_.width,_.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,$,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,$,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,T)}else{let X=_.textures;for(let ne=0;ne<X.length;ne++){let $=X[ne],Te=r.convert($.format,$.colorSpace),le=r.convert($.type),be=b($.internalFormat,Te,le,$.colorSpace),Se=Re(_);N&&ie(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,be,_.width,_.height):ie(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,be,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,be,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(_.depthTexture);X.__renderTarget=_,(!X.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),W(_.depthTexture,0);let ne=X.__webglTexture,$=Re(_);if(_.depthTexture.format===lr)ie(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(_.depthTexture.format===Ir)ie(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Je(T){let _=n.get(T),N=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let X=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),X){let ne=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,X.removeEventListener("dispose",ne)};X.addEventListener("dispose",ne),_.__depthDisposeCallback=ne}_.__boundDepthTexture=X}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let X=T.texture.mipmaps;X&&X.length>0?Le(_.__webglFramebuffer[0],T):Le(_.__webglFramebuffer,T)}else if(N){_.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[X]),_.__webglDepthbuffer[X]===void 0)_.__webglDepthbuffer[X]=i.createRenderbuffer(),Ue(_.__webglDepthbuffer[X],T,!1);else{let ne=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=_.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,$)}}else{let X=T.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ue(_.__webglDepthbuffer,T,!1);else{let ne=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,$)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(T,_,N){let X=n.get(T);_!==void 0&&xe(X.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Je(T)}function y(T){let _=T.texture,N=n.get(T),X=n.get(_);T.addEventListener("dispose",A);let ne=T.textures,$=T.isWebGLCubeRenderTarget===!0,Te=ne.length>1;if(Te||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=_.version,o.memory.textures++),$){N.__webglFramebuffer=[];for(let le=0;le<6;le++)if(_.mipmaps&&_.mipmaps.length>0){N.__webglFramebuffer[le]=[];for(let be=0;be<_.mipmaps.length;be++)N.__webglFramebuffer[le][be]=i.createFramebuffer()}else N.__webglFramebuffer[le]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){N.__webglFramebuffer=[];for(let le=0;le<_.mipmaps.length;le++)N.__webglFramebuffer[le]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Te)for(let le=0,be=ne.length;le<be;le++){let Se=n.get(ne[le]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&ie(T)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let le=0;le<ne.length;le++){let be=ne[le];N.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[le]);let Se=r.convert(be.format,be.colorSpace),me=r.convert(be.type),Ce=b(be.internalFormat,Se,me,be.colorSpace,T.isXRRenderTarget===!0),Xe=Re(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,Ce,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,N.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(N.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),j(i.TEXTURE_CUBE_MAP,_);for(let le=0;le<6;le++)if(_.mipmaps&&_.mipmaps.length>0)for(let be=0;be<_.mipmaps.length;be++)xe(N.__webglFramebuffer[le][be],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,be);else xe(N.__webglFramebuffer[le],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(_)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let le=0,be=ne.length;le<be;le++){let Se=ne[le],me=n.get(Se),Ce=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Ce=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ce,me.__webglTexture),j(Ce,Se),xe(N.__webglFramebuffer,T,Se,i.COLOR_ATTACHMENT0+le,Ce,0),m(Se)&&p(Ce)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(le=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,X.__webglTexture),j(le,_),_.mipmaps&&_.mipmaps.length>0)for(let be=0;be<_.mipmaps.length;be++)xe(N.__webglFramebuffer[be],T,_,i.COLOR_ATTACHMENT0,le,be);else xe(N.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,le,0);m(_)&&p(le),t.unbindTexture()}T.depthBuffer&&Je(T)}function ae(T){let _=T.textures;for(let N=0,X=_.length;N<X;N++){let ne=_[N];if(m(ne)){let $=w(T),Te=n.get(ne).__webglTexture;t.bindTexture($,Te),p($),t.unbindTexture()}}}let te=[],q=[];function Q(T){if(T.samples>0){if(ie(T)===!1){let _=T.textures,N=T.width,X=T.height,ne=i.COLOR_BUFFER_BIT,$=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(T),le=_.length>1;if(le)for(let Se=0;Se<_.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let be=T.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Se=0;Se<_.length;Se++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Se]);let me=n.get(_[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,N,X,0,0,N,X,ne,i.NEAREST),l===!0&&(te.length=0,q.length=0,te.push(i.COLOR_ATTACHMENT0+Se),T.depthBuffer&&T.resolveDepthBuffer===!1&&(te.push($),q.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let Se=0;Se<_.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Se]);let me=n.get(_[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Re(T){return Math.min(s.maxSamples,T.samples)}function ie(T){let _=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function he(T){let _=o.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function B(T,_){let N=T.colorSpace,X=T.format,ne=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||N!==us&&N!==Tn&&(at.getTransfer(N)===ht?(X!==Yn||ne!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),_}function K(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=W,this.setTexture2DArray=Y,this.setTexture3D=oe,this.setTextureCube=J,this.rebindTextures=it,this.setupRenderTarget=y,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ie}function $v(i,e){function t(n,s=Tn){let r,o=at.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bh)return i.BYTE;if(n===zh)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===Dl)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===Gh)return i.ALPHA;if(n===Hh)return i.RGB;if(n===Yn)return i.RGBA;if(n===lr)return i.DEPTH_COMPONENT;if(n===Ir)return i.DEPTH_STENCIL;if(n===Nl)return i.RED;if(n===Fl)return i.RED_INTEGER;if(n===Wh)return i.RG;if(n===Ol)return i.RG_INTEGER;if(n===Bl)return i.RGBA_INTEGER;if(n===ko||n===Vo||n===Go||n===Ho)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zl||n===kl||n===Vl||n===Gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hl||n===Wl||n===Xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hl||n===Wl)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ql||n===Yl||n===Zl||n===Jl||n===Kl||n===$l||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ql)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$l)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ql)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oc||n===ac||n===lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===oc)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===hc||n===uc||n===dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qv=`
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

}`,fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new So(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new St({vertexShader:jv,fragmentShader:Qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new At(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pu=class extends ui{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new fu,p={},w=t.getContextAttributes(),b=null,v=null,C=[],P=[],A=new ce,I=null,M=new Nt;M.viewport=new Pt;let S=new Nt;S.viewport=new Pt;let E=[M,S],L=new pl,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let re=C[Z];return re===void 0&&(re=new pr,C[Z]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Z){let re=C[Z];return re===void 0&&(re=new pr,C[Z]=re),re.getGripSpace()},this.getHand=function(Z){let re=C[Z];return re===void 0&&(re=new pr,C[Z]=re),re.getHandSpace()};function W(Z){let re=P.indexOf(Z.inputSource);if(re===-1)return;let xe=C[re];xe!==void 0&&(xe.update(Z.inputSource,Z.frame,c||o),xe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function Y(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",oe);for(let Z=0;Z<C.length;Z++){let re=P[Z];re!==null&&(P[Z]=null,C[Z].disconnect(re))}U=null,O=null,m.reset();for(let Z in p)delete p[Z];e.setRenderTarget(b),f=null,d=null,u=null,s=null,v=null,ve.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",oe),w.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ue=null,Le=null;w.depth&&(Le=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=w.stencil?Ir:lr,Ue=w.stencil?Pr:gi);let Je={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Je),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new kt(d.textureWidth,d.textureHeight,{format:Yn,type:Nn,depthTexture:new ps(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let xe={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new kt(f.framebufferWidth,f.framebufferHeight,{format:Yn,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ve.setContext(s),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(Z){for(let re=0;re<Z.removed.length;re++){let xe=Z.removed[re],Ue=P.indexOf(xe);Ue>=0&&(P[Ue]=null,C[Ue].disconnect(xe))}for(let re=0;re<Z.added.length;re++){let xe=Z.added[re],Ue=P.indexOf(xe);if(Ue===-1){for(let Je=0;Je<C.length;Je++)if(Je>=P.length){P.push(xe),Ue=Je;break}else if(P[Je]===null){P[Je]=xe,Ue=Je;break}if(Ue===-1)break}let Le=C[Ue];Le&&Le.connect(xe)}}let J=new D,fe=new D;function k(Z,re,xe){J.setFromMatrixPosition(re.matrixWorld),fe.setFromMatrixPosition(xe.matrixWorld);let Ue=J.distanceTo(fe),Le=re.projectionMatrix.elements,Je=xe.projectionMatrix.elements,it=Le[14]/(Le[10]-1),y=Le[14]/(Le[10]+1),ae=(Le[9]+1)/Le[5],te=(Le[9]-1)/Le[5],q=(Le[8]-1)/Le[0],Q=(Je[8]+1)/Je[0],Re=it*q,ie=it*Q,he=Ue/(-q+Q),B=he*-q;if(re.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(B),Z.translateZ(he),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Le[10]===-1)Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let K=it+he,T=y+he,_=Re-B,N=ie+(Ue-B),X=ae*y/T*K,ne=te*y/T*K;Z.projectionMatrix.makePerspective(_,N,X,ne,K,T),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function V(Z,re){re===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(re.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let re=Z.near,xe=Z.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),L.near=S.near=M.near=re,L.far=S.far=M.far=xe,(U!==L.near||O!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,O=L.far),L.layers.mask=Z.layers.mask|6,M.layers.mask=L.layers.mask&3,S.layers.mask=L.layers.mask&5;let Ue=Z.parent,Le=L.cameras;V(L,Ue);for(let Je=0;Je<Le.length;Je++)V(Le[Je],Ue);Le.length===2?k(L,M,S):L.projectionMatrix.copy(M.projectionMatrix),j(Z,L,Ue)};function j(Z,re,xe){xe===null?Z.matrix.copy(re.matrixWorld):(Z.matrix.copy(xe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(re.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ds*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Z){return p[Z]};let pe=null;function ge(Z,re){if(h=re.getViewerPose(c||o),g=re,h!==null){let xe=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ue=!1;xe.length!==L.cameras.length&&(L.cameras.length=0,Ue=!0);for(let y=0;y<xe.length;y++){let ae=xe[y],te=null;if(f!==null)te=f.getViewport(ae);else{let Q=u.getViewSubImage(d,ae);te=Q.viewport,y===0&&(e.setRenderTargetTextures(v,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(v))}let q=E[y];q===void 0&&(q=new Nt,q.layers.enable(y),q.viewport=new Pt,E[y]=q),q.matrix.fromArray(ae.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(ae.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(te.x,te.y,te.width,te.height),y===0&&(L.matrix.copy(q.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ue===!0&&L.cameras.push(q)}let Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let y=u.getDepthInformation(xe[0]);y&&y.isValid&&y.texture&&m.init(y,s.renderState)}if(Le&&Le.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let y=0;y<xe.length;y++){let ae=xe[y].camera;if(ae){let te=p[ae];te||(te=new So,p[ae]=te);let q=u.getCameraImage(ae);te.sourceTexture=q}}}}for(let xe=0;xe<C.length;xe++){let Ue=P[xe],Le=C[xe];Ue!==null&&Le!==void 0&&Le.update(Ue,re,c||o)}pe&&pe(Z,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let ve=new Bf;ve.setAnimationLoop(ge),this.setAnimationLoop=function(Z){pe=Z},this.dispose=function(){}}},Ps=new Wn,ey=new ut;function ty(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Kh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=e.get(p),b=w.envMap,v=w.envMapRotation;b&&(m.envMap.value=b,Ps.copy(v),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),m.envMapRotation.value.setFromMatrix4(ey.makeRotationFromEuler(Ps)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ny(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){let v=b.program;n.uniformBlockBinding(w,v)}function c(w,b){let v=s[w.id];v===void 0&&(g(w),v=h(w),s[w.id]=v,w.addEventListener("dispose",m));let C=b.program;n.updateUBOMapping(w,C);let P=e.render.frame;r[w.id]!==P&&(d(w),r[w.id]=P)}function h(w){let b=u();w.__bindingPointIndex=b;let v=i.createBuffer(),C=w.__size,P=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let b=s[w.id],v=w.uniforms,C=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let P=0,A=v.length;P<A;P++){let I=Array.isArray(v[P])?v[P]:[v[P]];for(let M=0,S=I.length;M<S;M++){let E=I[M];if(f(E,P,M,C)===!0){let L=E.__offset,U=Array.isArray(E.value)?E.value:[E.value],O=0;for(let W=0;W<U.length;W++){let Y=U[W],oe=x(Y);typeof Y=="number"||typeof Y=="boolean"?(E.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,L+O,E.__data)):Y.isMatrix3?(E.__data[0]=Y.elements[0],E.__data[1]=Y.elements[1],E.__data[2]=Y.elements[2],E.__data[3]=0,E.__data[4]=Y.elements[3],E.__data[5]=Y.elements[4],E.__data[6]=Y.elements[5],E.__data[7]=0,E.__data[8]=Y.elements[6],E.__data[9]=Y.elements[7],E.__data[10]=Y.elements[8],E.__data[11]=0):(Y.toArray(E.__data,O),O+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,b,v,C){let P=w.value,A=b+"_"+v;if(C[A]===void 0)return typeof P=="number"||typeof P=="boolean"?C[A]=P:C[A]=P.clone(),!0;{let I=C[A];if(typeof P=="number"||typeof P=="boolean"){if(I!==P)return C[A]=P,!0}else if(I.equals(P)===!1)return I.copy(P),!0}return!1}function g(w){let b=w.uniforms,v=0,C=16;for(let A=0,I=b.length;A<I;A++){let M=Array.isArray(b[A])?b[A]:[b[A]];for(let S=0,E=M.length;S<E;S++){let L=M[S],U=Array.isArray(L.value)?L.value:[L.value];for(let O=0,W=U.length;O<W;O++){let Y=U[O],oe=x(Y),J=v%C,fe=J%oe.boundary,k=J+fe;v+=fe,k!==0&&C-k<oe.storage&&(v+=C-k),L.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=oe.storage}}}let P=v%C;return P>0&&(v+=C-P),w.__size=v,w.__cache={},this}function x(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var _c=class{constructor(e={}){let{canvas:t=of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,w=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,C=!1;this._outputColorSpace=Dt;let P=0,A=0,I=null,M=-1,S=null,E=new Pt,L=new Pt,U=null,O=new Ie(0),W=0,Y=t.width,oe=t.height,J=1,fe=null,k=null,V=new Pt(0,0,Y,oe),j=new Pt(0,0,Y,oe),pe=!1,ge=new _r,ve=!1,Z=!1,re=new ut,xe=new D,Ue=new Pt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function it(){return I===null?J:1}let y=n;function ae(R,G){return t.getContext(R,G)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",ye,!1),y===null){let G="webgl2";if(y=ae(G,R),y===null)throw ae(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let te,q,Q,Re,ie,he,B,K,T,_,N,X,ne,$,Te,le,be,Se,me,Ce,Xe,ze,Ee,We;function F(){te=new y_(y),te.init(),ze=new $v(y,te),q=new f_(y,te,e,ze),Q=new Jv(y,te),q.reversedDepthBuffer&&d&&Q.buffers.depth.setReversed(!0),Re=new S_(y),ie=new Fv,he=new Kv(y,te,Q,ie,q,ze,Re),B=new m_(v),K=new v_(v),T=new R0(y),Ee=new u_(y,T),_=new M_(y,T,Re,Ee),N=new w_(y,_,T,Re),me=new T_(y,q,he),le=new p_(ie),X=new Nv(v,B,K,te,q,Ee,le),ne=new ty(v,ie),$=new Bv,Te=new Wv(te),Se=new h_(v,B,K,Q,N,f,l),be=new Yv(v,N,q),We=new ny(y,Re,q,Q),Ce=new d_(y,te,Re),Xe=new b_(y,te,Re),Re.programs=X.programs,v.capabilities=q,v.extensions=te,v.properties=ie,v.renderLists=$,v.shadowMap=be,v.state=Q,v.info=Re}F();let _e=new pu(v,y);this.xr=_e,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let R=te.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=te.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(R){R!==void 0&&(J=R,this.setSize(Y,oe,!1))},this.getSize=function(R){return R.set(Y,oe)},this.setSize=function(R,G,ee=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=R,oe=G,t.width=Math.floor(R*J),t.height=Math.floor(G*J),ee===!0&&(t.style.width=R+"px",t.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(Y*J,oe*J).floor()},this.setDrawingBufferSize=function(R,G,ee){Y=R,oe=G,J=ee,t.width=Math.floor(R*ee),t.height=Math.floor(G*ee),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(V)},this.setViewport=function(R,G,ee,se){R.isVector4?V.set(R.x,R.y,R.z,R.w):V.set(R,G,ee,se),Q.viewport(E.copy(V).multiplyScalar(J).round())},this.getScissor=function(R){return R.copy(j)},this.setScissor=function(R,G,ee,se){R.isVector4?j.set(R.x,R.y,R.z,R.w):j.set(R,G,ee,se),Q.scissor(L.copy(j).multiplyScalar(J).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(R){Q.setScissorTest(pe=R)},this.setOpaqueSort=function(R){fe=R},this.setTransparentSort=function(R){k=R},this.getClearColor=function(R){return R.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,ee=!0){let se=0;if(R){let H=!1;if(I!==null){let Me=I.texture.format;H=Me===Bl||Me===Ol||Me===Fl}if(H){let Me=I.texture.type,Pe=Me===Nn||Me===gi||Me===Rr||Me===Pr||Me===Ll||Me===Ul,Be=Se.getClearColor(),Ne=Se.getClearAlpha(),Ye=Be.r,Ze=Be.g,He=Be.b;Pe?(g[0]=Ye,g[1]=Ze,g[2]=He,g[3]=Ne,y.clearBufferuiv(y.COLOR,0,g)):(x[0]=Ye,x[1]=Ze,x[2]=He,x[3]=Ne,y.clearBufferiv(y.COLOR,0,x))}else se|=y.COLOR_BUFFER_BIT}G&&(se|=y.DEPTH_BUFFER_BIT),ee&&(se|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),y.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Se.dispose(),$.dispose(),Te.dispose(),ie.dispose(),B.dispose(),K.dispose(),N.dispose(),Ee.dispose(),We.dispose(),X.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",li),_e.removeEventListener("sessionend",ku),ns.stop()};function we(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let R=Re.autoReset,G=be.enabled,ee=be.autoUpdate,se=be.needsUpdate,H=be.type;F(),Re.autoReset=R,be.enabled=G,be.autoUpdate=ee,be.needsUpdate=se,be.type=H}function ye(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function de(R){let G=R.target;G.removeEventListener("dispose",de),ke(G)}function ke(R){$e(R),ie.remove(R)}function $e(R){let G=ie.get(R).programs;G!==void 0&&(G.forEach(function(ee){X.releaseProgram(ee)}),R.isShaderMaterial&&X.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,ee,se,H,Me){G===null&&(G=Le);let Pe=H.isMesh&&H.matrixWorld.determinant()<0,Be=em(R,G,ee,se,H);Q.setMaterial(se,Pe);let Ne=ee.index,Ye=1;if(se.wireframe===!0){if(Ne=_.getWireframeAttribute(ee),Ne===void 0)return;Ye=2}let Ze=ee.drawRange,He=ee.attributes.position,st=Ze.start*Ye,vt=(Ze.start+Ze.count)*Ye;Me!==null&&(st=Math.max(st,Me.start*Ye),vt=Math.min(vt,(Me.start+Me.count)*Ye)),Ne!==null?(st=Math.max(st,0),vt=Math.min(vt,Ne.count)):He!=null&&(st=Math.max(st,0),vt=Math.min(vt,He.count));let zt=vt-st;if(zt<0||zt===1/0)return;Ee.setup(H,se,Be,ee,Ne);let Ct,bt=Ce;if(Ne!==null&&(Ct=T.get(Ne),bt=Xe,bt.setIndex(Ct)),H.isMesh)se.wireframe===!0?(Q.setLineWidth(se.wireframeLinewidth*it()),bt.setMode(y.LINES)):bt.setMode(y.TRIANGLES);else if(H.isLine){let qe=se.linewidth;qe===void 0&&(qe=1),Q.setLineWidth(qe*it()),H.isLineSegments?bt.setMode(y.LINES):H.isLineLoop?bt.setMode(y.LINE_LOOP):bt.setMode(y.LINE_STRIP)}else H.isPoints?bt.setMode(y.POINTS):H.isSprite&&bt.setMode(y.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))bt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let qe=H._multiDrawStarts,Lt=H._multiDrawCounts,ct=H._multiDrawCount,Cn=Ne?T.get(Ne).bytesPerElement:1,Vs=ie.get(se).currentProgram.getUniforms();for(let Rn=0;Rn<ct;Rn++)Vs.setValue(y,"_gl_DrawID",Rn),bt.render(qe[Rn]/Cn,Lt[Rn])}else if(H.isInstancedMesh)bt.renderInstances(st,zt,H.count);else if(ee.isInstancedBufferGeometry){let qe=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Lt=Math.min(ee.instanceCount,qe);bt.renderInstances(st,zt,Lt)}else bt.render(st,zt)};function wt(R,G,ee){R.transparent===!0&&R.side===ot&&R.forceSinglePass===!1?(R.side=nn,R.needsUpdate=!0,aa(R,G,ee),R.side=ti,R.needsUpdate=!0,aa(R,G,ee),R.side=ot):aa(R,G,ee)}this.compile=function(R,G,ee=null){ee===null&&(ee=R),p=Te.get(ee),p.init(G),b.push(p),ee.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),R!==ee&&R.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let se=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Me=H.material;if(Me)if(Array.isArray(Me))for(let Pe=0;Pe<Me.length;Pe++){let Be=Me[Pe];wt(Be,ee,H),se.add(Be)}else wt(Me,ee,H),se.add(Me)}),p=b.pop(),se},this.compileAsync=function(R,G,ee=null){let se=this.compile(R,G,ee);return new Promise(H=>{function Me(){if(se.forEach(function(Pe){ie.get(Pe).currentProgram.isReady()&&se.delete(Pe)}),se.size===0){H(R);return}setTimeout(Me,10)}te.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let pt=null;function Ti(R){pt&&pt(R)}function li(){ns.stop()}function ku(){ns.start()}let ns=new Bf;ns.setAnimationLoop(Ti),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(R){pt=R,_e.setAnimationLoop(R),R===null?ns.stop():ns.start()},_e.addEventListener("sessionstart",li),_e.addEventListener("sessionend",ku),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(G),G=_e.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,G,I),p=Te.get(R,b.length),p.init(G),b.push(p),re.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ge.setFromProjectionMatrix(re,ei,G.reversedDepth),Z=this.localClippingEnabled,ve=le.init(this.clippingPlanes,Z),m=$.get(R,w.length),m.init(),w.push(m),_e.enabled===!0&&_e.isPresenting===!0){let Me=v.xr.getDepthSensingMesh();Me!==null&&qc(Me,G,-1/0,v.sortObjects)}qc(R,G,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(fe,k),Je=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Je&&Se.addToRenderList(m,R),this.info.render.frame++,ve===!0&&le.beginShadows();let ee=p.state.shadowsArray;be.render(ee,R,G),ve===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=m.opaque,H=m.transmissive;if(p.setupLights(),G.isArrayCamera){let Me=G.cameras;if(H.length>0)for(let Pe=0,Be=Me.length;Pe<Be;Pe++){let Ne=Me[Pe];Gu(se,H,R,Ne)}Je&&Se.render(R);for(let Pe=0,Be=Me.length;Pe<Be;Pe++){let Ne=Me[Pe];Vu(m,R,Ne,Ne.viewport)}}else H.length>0&&Gu(se,H,R,G),Je&&Se.render(R),Vu(m,R,G);I!==null&&A===0&&(he.updateMultisampleRenderTarget(I),he.updateRenderTargetMipmap(I)),R.isScene===!0&&R.onAfterRender(v,R,G),Ee.resetDefaultState(),M=-1,S=null,b.pop(),b.length>0?(p=b[b.length-1],ve===!0&&le.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function qc(R,G,ee,se){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)ee=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ge.intersectsSprite(R)){se&&Ue.setFromMatrixPosition(R.matrixWorld).applyMatrix4(re);let Pe=N.update(R),Be=R.material;Be.visible&&m.push(R,Pe,Be,ee,Ue.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ge.intersectsObject(R))){let Pe=N.update(R),Be=R.material;if(se&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ue.copy(R.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Ue.copy(Pe.boundingSphere.center)),Ue.applyMatrix4(R.matrixWorld).applyMatrix4(re)),Array.isArray(Be)){let Ne=Pe.groups;for(let Ye=0,Ze=Ne.length;Ye<Ze;Ye++){let He=Ne[Ye],st=Be[He.materialIndex];st&&st.visible&&m.push(R,Pe,st,ee,Ue.z,He)}}else Be.visible&&m.push(R,Pe,Be,ee,Ue.z,null)}}let Me=R.children;for(let Pe=0,Be=Me.length;Pe<Be;Pe++)qc(Me[Pe],G,ee,se)}function Vu(R,G,ee,se){let H=R.opaque,Me=R.transmissive,Pe=R.transparent;p.setupLightsView(ee),ve===!0&&le.setGlobalState(v.clippingPlanes,ee),se&&Q.viewport(E.copy(se)),H.length>0&&oa(H,G,ee),Me.length>0&&oa(Me,G,ee),Pe.length>0&&oa(Pe,G,ee),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Gu(R,G,ee,se){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[se.id]===void 0&&(p.state.transmissionRenderTarget[se.id]=new kt(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Sn:Nn,minFilter:mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let Me=p.state.transmissionRenderTarget[se.id],Pe=se.viewport||E;Me.setSize(Pe.z*v.transmissionResolutionScale,Pe.w*v.transmissionResolutionScale);let Be=v.getRenderTarget(),Ne=v.getActiveCubeFace(),Ye=v.getActiveMipmapLevel();v.setRenderTarget(Me),v.getClearColor(O),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),Je&&Se.render(ee);let Ze=v.toneMapping;v.toneMapping=Ui;let He=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),p.setupLightsView(se),ve===!0&&le.setGlobalState(v.clippingPlanes,se),oa(R,ee,se),he.updateMultisampleRenderTarget(Me),he.updateRenderTargetMipmap(Me),te.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let vt=0,zt=G.length;vt<zt;vt++){let Ct=G[vt],bt=Ct.object,qe=Ct.geometry,Lt=Ct.material,ct=Ct.group;if(Lt.side===ot&&bt.layers.test(se.layers)){let Cn=Lt.side;Lt.side=nn,Lt.needsUpdate=!0,Hu(bt,ee,se,qe,Lt,ct),Lt.side=Cn,Lt.needsUpdate=!0,st=!0}}st===!0&&(he.updateMultisampleRenderTarget(Me),he.updateRenderTargetMipmap(Me))}v.setRenderTarget(Be,Ne,Ye),v.setClearColor(O,W),He!==void 0&&(se.viewport=He),v.toneMapping=Ze}function oa(R,G,ee){let se=G.isScene===!0?G.overrideMaterial:null;for(let H=0,Me=R.length;H<Me;H++){let Pe=R[H],Be=Pe.object,Ne=Pe.geometry,Ye=Pe.group,Ze=Pe.material;Ze.allowOverride===!0&&se!==null&&(Ze=se),Be.layers.test(ee.layers)&&Hu(Be,G,ee,Ne,Ze,Ye)}}function Hu(R,G,ee,se,H,Me){R.onBeforeRender(v,G,ee,se,H,Me),R.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(v,G,ee,se,R,Me),H.transparent===!0&&H.side===ot&&H.forceSinglePass===!1?(H.side=nn,H.needsUpdate=!0,v.renderBufferDirect(ee,G,se,H,R,Me),H.side=ti,H.needsUpdate=!0,v.renderBufferDirect(ee,G,se,H,R,Me),H.side=ot):v.renderBufferDirect(ee,G,se,H,R,Me),R.onAfterRender(v,G,ee,se,H,Me)}function aa(R,G,ee){G.isScene!==!0&&(G=Le);let se=ie.get(R),H=p.state.lights,Me=p.state.shadowsArray,Pe=H.state.version,Be=X.getParameters(R,H.state,Me,G,ee),Ne=X.getProgramCacheKey(Be),Ye=se.programs;se.environment=R.isMeshStandardMaterial?G.environment:null,se.fog=G.fog,se.envMap=(R.isMeshStandardMaterial?K:B).get(R.envMap||se.environment),se.envMapRotation=se.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Ye===void 0&&(R.addEventListener("dispose",de),Ye=new Map,se.programs=Ye);let Ze=Ye.get(Ne);if(Ze!==void 0){if(se.currentProgram===Ze&&se.lightsStateVersion===Pe)return Xu(R,Be),Ze}else Be.uniforms=X.getUniforms(R),R.onBeforeCompile(Be,v),Ze=X.acquireProgram(Be,Ne),Ye.set(Ne,Ze),se.uniforms=Be.uniforms;let He=se.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(He.clippingPlanes=le.uniform),Xu(R,Be),se.needsLights=nm(R),se.lightsStateVersion=Pe,se.needsLights&&(He.ambientLightColor.value=H.state.ambient,He.lightProbe.value=H.state.probe,He.directionalLights.value=H.state.directional,He.directionalLightShadows.value=H.state.directionalShadow,He.spotLights.value=H.state.spot,He.spotLightShadows.value=H.state.spotShadow,He.rectAreaLights.value=H.state.rectArea,He.ltc_1.value=H.state.rectAreaLTC1,He.ltc_2.value=H.state.rectAreaLTC2,He.pointLights.value=H.state.point,He.pointLightShadows.value=H.state.pointShadow,He.hemisphereLights.value=H.state.hemi,He.directionalShadowMap.value=H.state.directionalShadowMap,He.directionalShadowMatrix.value=H.state.directionalShadowMatrix,He.spotShadowMap.value=H.state.spotShadowMap,He.spotLightMatrix.value=H.state.spotLightMatrix,He.spotLightMap.value=H.state.spotLightMap,He.pointShadowMap.value=H.state.pointShadowMap,He.pointShadowMatrix.value=H.state.pointShadowMatrix),se.currentProgram=Ze,se.uniformsList=null,Ze}function Wu(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=Ur.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Xu(R,G){let ee=ie.get(R);ee.outputColorSpace=G.outputColorSpace,ee.batching=G.batching,ee.batchingColor=G.batchingColor,ee.instancing=G.instancing,ee.instancingColor=G.instancingColor,ee.instancingMorph=G.instancingMorph,ee.skinning=G.skinning,ee.morphTargets=G.morphTargets,ee.morphNormals=G.morphNormals,ee.morphColors=G.morphColors,ee.morphTargetsCount=G.morphTargetsCount,ee.numClippingPlanes=G.numClippingPlanes,ee.numIntersection=G.numClipIntersection,ee.vertexAlphas=G.vertexAlphas,ee.vertexTangents=G.vertexTangents,ee.toneMapping=G.toneMapping}function em(R,G,ee,se,H){G.isScene!==!0&&(G=Le),he.resetTextureUnits();let Me=G.fog,Pe=se.isMeshStandardMaterial?G.environment:null,Be=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:us,Ne=(se.isMeshStandardMaterial?K:B).get(se.envMap||Pe),Ye=se.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Ze=!!ee.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),He=!!ee.morphAttributes.position,st=!!ee.morphAttributes.normal,vt=!!ee.morphAttributes.color,zt=Ui;se.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(zt=v.toneMapping);let Ct=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,bt=Ct!==void 0?Ct.length:0,qe=ie.get(se),Lt=p.state.lights;if(ve===!0&&(Z===!0||R!==S)){let pn=R===S&&se.id===M;le.setState(se,R,pn)}let ct=!1;se.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Lt.state.version||qe.outputColorSpace!==Be||H.isBatchedMesh&&qe.batching===!1||!H.isBatchedMesh&&qe.batching===!0||H.isBatchedMesh&&qe.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&qe.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&qe.instancing===!1||!H.isInstancedMesh&&qe.instancing===!0||H.isSkinnedMesh&&qe.skinning===!1||!H.isSkinnedMesh&&qe.skinning===!0||H.isInstancedMesh&&qe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&qe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&qe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&qe.instancingMorph===!1&&H.morphTexture!==null||qe.envMap!==Ne||se.fog===!0&&qe.fog!==Me||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==le.numPlanes||qe.numIntersection!==le.numIntersection)||qe.vertexAlphas!==Ye||qe.vertexTangents!==Ze||qe.morphTargets!==He||qe.morphNormals!==st||qe.morphColors!==vt||qe.toneMapping!==zt||qe.morphTargetsCount!==bt)&&(ct=!0):(ct=!0,qe.__version=se.version);let Cn=qe.currentProgram;ct===!0&&(Cn=aa(se,G,H));let Vs=!1,Rn=!1,qr=!1,Ut=Cn.getUniforms(),kn=qe.uniforms;if(Q.useProgram(Cn.program)&&(Vs=!0,Rn=!0,qr=!0),se.id!==M&&(M=se.id,Rn=!0),Vs||S!==R){Q.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ut.setValue(y,"projectionMatrix",R.projectionMatrix),Ut.setValue(y,"viewMatrix",R.matrixWorldInverse);let vn=Ut.map.cameraPosition;vn!==void 0&&vn.setValue(y,xe.setFromMatrixPosition(R.matrixWorld)),q.logarithmicDepthBuffer&&Ut.setValue(y,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Ut.setValue(y,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,Rn=!0,qr=!0)}if(H.isSkinnedMesh){Ut.setOptional(y,H,"bindMatrix"),Ut.setOptional(y,H,"bindMatrixInverse");let pn=H.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Ut.setValue(y,"boneTexture",pn.boneTexture,he))}H.isBatchedMesh&&(Ut.setOptional(y,H,"batchingTexture"),Ut.setValue(y,"batchingTexture",H._matricesTexture,he),Ut.setOptional(y,H,"batchingIdTexture"),Ut.setValue(y,"batchingIdTexture",H._indirectTexture,he),Ut.setOptional(y,H,"batchingColorTexture"),H._colorsTexture!==null&&Ut.setValue(y,"batchingColorTexture",H._colorsTexture,he));let Vn=ee.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&me.update(H,ee,Cn),(Rn||qe.receiveShadow!==H.receiveShadow)&&(qe.receiveShadow=H.receiveShadow,Ut.setValue(y,"receiveShadow",H.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(kn.envMap.value=Ne,kn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&G.environment!==null&&(kn.envMapIntensity.value=G.environmentIntensity),Rn&&(Ut.setValue(y,"toneMappingExposure",v.toneMappingExposure),qe.needsLights&&tm(kn,qr),Me&&se.fog===!0&&ne.refreshFogUniforms(kn,Me),ne.refreshMaterialUniforms(kn,se,J,oe,p.state.transmissionRenderTarget[R.id]),Ur.upload(y,Wu(qe),kn,he)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Ur.upload(y,Wu(qe),kn,he),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Ut.setValue(y,"center",H.center),Ut.setValue(y,"modelViewMatrix",H.modelViewMatrix),Ut.setValue(y,"normalMatrix",H.normalMatrix),Ut.setValue(y,"modelMatrix",H.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let pn=se.uniformsGroups;for(let vn=0,Yc=pn.length;vn<Yc;vn++){let is=pn[vn];We.update(is,Cn),We.bind(is,Cn)}}return Cn}function tm(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function nm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(R,G,ee){let se=ie.get(R);se.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),ie.get(R.texture).__webglTexture=G,ie.get(R.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ee,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let ee=ie.get(R);ee.__webglFramebuffer=G,ee.__useDefaultFramebuffer=G===void 0};let im=y.createFramebuffer();this.setRenderTarget=function(R,G=0,ee=0){I=R,P=G,A=ee;let se=!0,H=null,Me=!1,Pe=!1;if(R){let Ne=ie.get(R);if(Ne.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(y.FRAMEBUFFER,null),se=!1;else if(Ne.__webglFramebuffer===void 0)he.setupRenderTarget(R);else if(Ne.__hasExternalTextures)he.rebindTextures(R,ie.get(R.texture).__webglTexture,ie.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let He=R.depthTexture;if(Ne.__boundDepthTexture!==He){if(He!==null&&ie.has(He)&&(R.width!==He.image.width||R.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(R)}}let Ye=R.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Pe=!0);let Ze=ie.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ze[G])?H=Ze[G][ee]:H=Ze[G],Me=!0):R.samples>0&&he.useMultisampledRTT(R)===!1?H=ie.get(R).__webglMultisampledFramebuffer:Array.isArray(Ze)?H=Ze[ee]:H=Ze,E.copy(R.viewport),L.copy(R.scissor),U=R.scissorTest}else E.copy(V).multiplyScalar(J).floor(),L.copy(j).multiplyScalar(J).floor(),U=pe;if(ee!==0&&(H=im),Q.bindFramebuffer(y.FRAMEBUFFER,H)&&se&&Q.drawBuffers(R,H),Q.viewport(E),Q.scissor(L),Q.setScissorTest(U),Me){let Ne=ie.get(R.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ne.__webglTexture,ee)}else if(Pe){let Ne=G;for(let Ye=0;Ye<R.textures.length;Ye++){let Ze=ie.get(R.textures[Ye]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+Ye,Ze.__webglTexture,ee,Ne)}}else if(R!==null&&ee!==0){let Ne=ie.get(R.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Ne.__webglTexture,ee)}M=-1},this.readRenderTargetPixels=function(R,G,ee,se,H,Me,Pe,Be=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=ie.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ne=Ne[Pe]),Ne){Q.bindFramebuffer(y.FRAMEBUFFER,Ne);try{let Ye=R.textures[Be],Ze=Ye.format,He=Ye.type;if(!q.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-se&&ee>=0&&ee<=R.height-H&&(R.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+Be),y.readPixels(G,ee,se,H,ze.convert(Ze),ze.convert(He),Me))}finally{let Ye=I!==null?ie.get(I).__webglFramebuffer:null;Q.bindFramebuffer(y.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(R,G,ee,se,H,Me,Pe,Be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=ie.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ne=Ne[Pe]),Ne)if(G>=0&&G<=R.width-se&&ee>=0&&ee<=R.height-H){Q.bindFramebuffer(y.FRAMEBUFFER,Ne);let Ye=R.textures[Be],Ze=Ye.format,He=Ye.type;if(!q.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,st),y.bufferData(y.PIXEL_PACK_BUFFER,Me.byteLength,y.STREAM_READ),R.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+Be),y.readPixels(G,ee,se,H,ze.convert(Ze),ze.convert(He),0);let vt=I!==null?ie.get(I).__webglFramebuffer:null;Q.bindFramebuffer(y.FRAMEBUFFER,vt);let zt=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await af(y,zt,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,st),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,Me),y.deleteBuffer(st),y.deleteSync(zt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,ee=0){let se=Math.pow(2,-ee),H=Math.floor(R.image.width*se),Me=Math.floor(R.image.height*se),Pe=G!==null?G.x:0,Be=G!==null?G.y:0;he.setTexture2D(R,0),y.copyTexSubImage2D(y.TEXTURE_2D,ee,0,0,Pe,Be,H,Me),Q.unbindTexture()};let sm=y.createFramebuffer(),rm=y.createFramebuffer();this.copyTextureToTexture=function(R,G,ee=null,se=null,H=0,Me=null){Me===null&&(H!==0?(hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=H,H=0):Me=0);let Pe,Be,Ne,Ye,Ze,He,st,vt,zt,Ct=R.isCompressedTexture?R.mipmaps[Me]:R.image;if(ee!==null)Pe=ee.max.x-ee.min.x,Be=ee.max.y-ee.min.y,Ne=ee.isBox3?ee.max.z-ee.min.z:1,Ye=ee.min.x,Ze=ee.min.y,He=ee.isBox3?ee.min.z:0;else{let Vn=Math.pow(2,-H);Pe=Math.floor(Ct.width*Vn),Be=Math.floor(Ct.height*Vn),R.isDataArrayTexture?Ne=Ct.depth:R.isData3DTexture?Ne=Math.floor(Ct.depth*Vn):Ne=1,Ye=0,Ze=0,He=0}se!==null?(st=se.x,vt=se.y,zt=se.z):(st=0,vt=0,zt=0);let bt=ze.convert(G.format),qe=ze.convert(G.type),Lt;G.isData3DTexture?(he.setTexture3D(G,0),Lt=y.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(he.setTexture2DArray(G,0),Lt=y.TEXTURE_2D_ARRAY):(he.setTexture2D(G,0),Lt=y.TEXTURE_2D),y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,G.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,G.unpackAlignment);let ct=y.getParameter(y.UNPACK_ROW_LENGTH),Cn=y.getParameter(y.UNPACK_IMAGE_HEIGHT),Vs=y.getParameter(y.UNPACK_SKIP_PIXELS),Rn=y.getParameter(y.UNPACK_SKIP_ROWS),qr=y.getParameter(y.UNPACK_SKIP_IMAGES);y.pixelStorei(y.UNPACK_ROW_LENGTH,Ct.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,Ct.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,Ye),y.pixelStorei(y.UNPACK_SKIP_ROWS,Ze),y.pixelStorei(y.UNPACK_SKIP_IMAGES,He);let Ut=R.isDataArrayTexture||R.isData3DTexture,kn=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let Vn=ie.get(R),pn=ie.get(G),vn=ie.get(Vn.__renderTarget),Yc=ie.get(pn.__renderTarget);Q.bindFramebuffer(y.READ_FRAMEBUFFER,vn.__webglFramebuffer),Q.bindFramebuffer(y.DRAW_FRAMEBUFFER,Yc.__webglFramebuffer);for(let is=0;is<Ne;is++)Ut&&(y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,ie.get(R).__webglTexture,H,He+is),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,ie.get(G).__webglTexture,Me,zt+is)),y.blitFramebuffer(Ye,Ze,Pe,Be,st,vt,Pe,Be,y.DEPTH_BUFFER_BIT,y.NEAREST);Q.bindFramebuffer(y.READ_FRAMEBUFFER,null),Q.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(H!==0||R.isRenderTargetTexture||ie.has(R)){let Vn=ie.get(R),pn=ie.get(G);Q.bindFramebuffer(y.READ_FRAMEBUFFER,sm),Q.bindFramebuffer(y.DRAW_FRAMEBUFFER,rm);for(let vn=0;vn<Ne;vn++)Ut?y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Vn.__webglTexture,H,He+vn):y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Vn.__webglTexture,H),kn?y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,pn.__webglTexture,Me,zt+vn):y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,pn.__webglTexture,Me),H!==0?y.blitFramebuffer(Ye,Ze,Pe,Be,st,vt,Pe,Be,y.COLOR_BUFFER_BIT,y.NEAREST):kn?y.copyTexSubImage3D(Lt,Me,st,vt,zt+vn,Ye,Ze,Pe,Be):y.copyTexSubImage2D(Lt,Me,st,vt,Ye,Ze,Pe,Be);Q.bindFramebuffer(y.READ_FRAMEBUFFER,null),Q.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else kn?R.isDataTexture||R.isData3DTexture?y.texSubImage3D(Lt,Me,st,vt,zt,Pe,Be,Ne,bt,qe,Ct.data):G.isCompressedArrayTexture?y.compressedTexSubImage3D(Lt,Me,st,vt,zt,Pe,Be,Ne,bt,Ct.data):y.texSubImage3D(Lt,Me,st,vt,zt,Pe,Be,Ne,bt,qe,Ct):R.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,Me,st,vt,Pe,Be,bt,qe,Ct.data):R.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,Me,st,vt,Ct.width,Ct.height,bt,Ct.data):y.texSubImage2D(y.TEXTURE_2D,Me,st,vt,Pe,Be,bt,qe,Ct);y.pixelStorei(y.UNPACK_ROW_LENGTH,ct),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,Cn),y.pixelStorei(y.UNPACK_SKIP_PIXELS,Vs),y.pixelStorei(y.UNPACK_SKIP_ROWS,Rn),y.pixelStorei(y.UNPACK_SKIP_IMAGES,qr),Me===0&&G.generateMipmaps&&y.generateMipmap(Lt),Q.unbindTexture()},this.initRenderTarget=function(R){ie.get(R).__webglFramebuffer===void 0&&he.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?he.setTextureCube(R,0):R.isData3DTexture?he.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?he.setTexture2DArray(R,0):he.setTexture2D(R,0),Q.unbindTexture()},this.resetState=function(){P=0,A=0,I=null,Q.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var mt=(i,e,t)=>Math.max(e,Math.min(t,i)),Wf=[{name:"Costa de \xC1mbar",width:13,kind:"asphalt",pts:[[-580,300],[-400,380],[-100,420],[240,400],[520,270],[580,20],[510,-170],[300,-240],[30,-180],[-210,-80],[-430,70],[-580,300]]},{name:"Puerto del Sol",width:11,kind:"asphalt",pts:[[-400,380],[-400,170],[-210,-80]]},{name:"Sierra Clara",width:10,kind:"asphalt",pts:[[30,-180],[-30,-330],[130,-460],[310,-540],[440,-420],[300,-240]]},{name:"Rally de los olivos",width:9,kind:"dirt",pts:[[-430,70],[-550,-100],[-470,-310],[-280,-440],[-30,-330]]},{name:"Paseo del puerto",width:12,kind:"asphalt",pts:[[-100,420],[-80,580],[130,600],[240,400]]},{name:"Gran Vuelta del Norte",width:14,kind:"asphalt",pts:[[-580,300],[-881,407],[-1240,389],[-1480,152],[-1460,-240],[-1240,-570],[-1320,-870],[-1500,-1200],[-1320,-1530],[-840,-1640],[-430,-1420],[50,-1510],[490,-1630],[840,-1440],[1260,-1500],[1500,-1250],[1380,-925],[1490,-560],[1520,-70],[1290,220],[920,310],[520,270]]},{name:"Bajada del Cierzo",width:13,kind:"asphalt",pts:[[840,-1440],[875,-1210],[930,-960],[977,-730],[1100,-480],[985,-270],[760,-285],[510,-170]]},{name:"Barranco Rojo",width:9,kind:"dirt",pts:[[-1240,-570],[-1100,-810],[-906,-865],[-938,-1120],[-680,-1180],[-590,-980],[-375,-890],[-530,-706],[-735,-570],[-470,-310]]},{name:"Paso de las Nubes",width:11,kind:"asphalt",pts:[[310,-540],[225,-743],[390,-876],[380,-1100],[145,-1190],[50,-1510]]},{name:"Camino de la Vega",width:10,kind:"asphalt",pts:[[-840,-1640],[-865,-1390],[-680,-1180],[-338,-1210],[145,-1190]]},{name:"Rambla del Este",width:11,kind:"asphalt",pts:[[920,310],[934,90],[985,-270]]}];function iy(i){let e=[];for(let t=0;t<i.length-1;t++){let n=i[Math.max(0,t-1)],s=i[t],r=i[t+1],o=i[Math.min(i.length-1,t+2)],a=Math.ceil(Math.hypot(r[0]-s[0],r[1]-s[1])/8);for(let l=0;l<a;l++){let c=l/a,h=c*c,u=h*c;e.push([0,1].map(d=>.5*(2*s[d]+(-n[d]+r[d])*c+(2*n[d]-5*s[d]+4*r[d]-o[d])*h+(-n[d]+3*s[d]-3*r[d]+o[d])*u)))}}return e.push(i.at(-1)),e}var lt=Wf.map(i=>({...i,pts:iy(i.pts)})),Hf=lt.flatMap((i,e)=>i.pts.slice(1).map((t,n)=>{let s=i.pts[n],r=t[0]-s[0],o=t[1]-s[1];return{ax:s[0],az:s[1],bx:t[0],bz:t[1],len2:r*r+o*o,width:i.width,kind:i.kind,route:e}})),gu=new Map,Xo=32;function sy(i,e){let t=Math.floor(i/Xo),n=Math.floor(e/Xo),s=t+","+n;if(gu.has(s))return gu.get(s);let r=(t+.5)*Xo,o=(n+.5)*Xo,a=1/0,l=Hf.map(h=>{let u=mt(((r-h.ax)*(h.bx-h.ax)+(o-h.az)*(h.bz-h.az))/h.len2,0,1),d=Math.hypot(h.ax+(h.bx-h.ax)*u-r,h.az+(h.bz-h.az)*u-o);return a=Math.min(a,d),d}),c=Hf.filter((h,u)=>l[u]<=a+Xo*Math.SQRT2);return gu.set(s,c),c}function Tt(i,e){let t,n=1/0,s=0,r=0,o=0;for(let a of sy(i,e)){let l=a.bx-a.ax,c=a.bz-a.az,h=mt(((i-a.ax)*l+(e-a.az)*c)/a.len2,0,1),u=a.ax+l*h,d=a.az+c*h,f=(i-u)**2+(e-d)**2;f<n&&(n=f,t=a,s=h,r=u,o=d)}return{distance:Math.sqrt(n),x:r,z:o,t:s,seg:t}}function Fi(i,e){let t=68*Math.exp(-((i-210)**2/16e4+(e+450)**2/3e4)),n=4+3.2*Math.sin(i*.006)*Math.cos(e*.004)+1.4*Math.sin(e*.019+i*.008),s=mt((720-e)/130,0,1),r=mt(Math.max(Math.abs(i)-590,-e-580)/430,0,1),o=r===0?0:r*r*(3-2*r)*(15+8*Math.sin(i*.006+e*.004)+6*Math.cos(e*.009)+79*Math.exp(-((e+1520)**2/245e3))+91*Math.exp(-((i-560)**2/39e3+(e+938)**2/161e3))+72*Math.exp(-((i-1330)**2/48e3+(e+800)**2/125e3))+85*Math.exp(-((i+1200)**2/59e3+(e+1160)**2/83e3)));return(n+t+o)*s-1.6*(1-s)}var ry=Wf.slice(1).flatMap(i=>[i.pts[0],i.pts.at(-1)]);function gt(i,e){let t=Tt(i,e),n=t.distance-t.seg.width*.5,s=Fi(i,e),r=Fi(t.x,t.z),o=mt((n-1)/13,0,1),a=o*o*(3-2*o),l=r*(1-a)+s*a;for(let[c,h]of ry){let u=(c-i)**2+(h-e)**2;if(u>=1156)continue;let d=mt((Math.sqrt(u)-12)/22,0,1);return Fi(c,h)+(l-Fi(c,h))*d*d*(3-2*d)}return l}function qo(i,e){let t=Tt(i,e);return t.distance<t.seg.width*.5+1?t.seg.kind:e>650?"sand":"grass"}function Qt(i,e){let t=Tt(i,e);return gt(i,e)+.059*mt(t.seg.width*.5+1-t.distance,0,1)}var Vt=[],_i=[{id:"cierzo",name:"Alto del Cierzo",x:840,z:-1440},{id:"molinos",name:"Los Molinos",x:930,z:-960},{id:"rojo",name:"Barranco Rojo",x:-938,z:-1120},{id:"vega",name:"La Vega",x:-338,z:-1210},{id:"calas",name:"Las Calas",x:-1240,z:389},{id:"lomas",name:"Lomas del Este",x:1490,z:-560},{id:"nubes",name:"Paso de las Nubes",x:390,z:-876},{id:"festival",name:"Festival \xC1mbar",x:-105,z:430},{id:"mirador",name:"Mirador de Sierra Clara",x:308,z:-540},{id:"puerto",name:"Puerto del Sol",x:120,z:600},{id:"olivos",name:"Valle de los Olivos",x:-470,z:-310},{id:"pueblo",name:"Villa Clara",x:-400,z:180}],ji=[{id:"coast",name:"Costa de \xC1mbar",type:"sprint",route:0,reverse:!1,reward:1500},{id:"sierra",name:"Ascenso a Sierra Clara",type:"sprint",route:2,reverse:!1,reward:1900},{id:"rally",name:"Rally de los Olivos",type:"sprint",route:3,reverse:!1,reward:1800},{id:"port",name:"Contrarreloj del Puerto",type:"sprint",route:4,reverse:!1,reward:1100},{id:"cierzo",name:"Bajada del Cierzo",type:"sprint",route:6,reverse:!1,reward:2100},{id:"rojo",name:"Rally del Barranco",type:"sprint",route:7,reverse:!1,reward:2700},{id:"norte",name:"Gran Vuelta del Norte",type:"sprint",route:5,reverse:!1,reward:5200}];function oy(){let i=[],e=[];for(let t of lt){let n=[];for(let s of t.pts){let r=i.findIndex(o=>(o.x-s[0])**2+(o.z-s[1])**2<4);r<0&&(r=i.length,i.push({x:s[0],z:s[1]}),e.push([])),n.push(r)}for(let s=1;s<n.length;s++){let r=n[s-1],o=n[s],a=Math.hypot(i[r].x-i[o].x,i[r].z-i[o].z);e[r].push([o,a]),e[o].push([r,a])}}return{nodes:i,edges:e}}var Fr=oy();function Xf(i,e){let t=c=>Fr.nodes.reduce((h,u,d)=>Math.hypot(u.x-c.x,u.z-c.z)<Math.hypot(Fr.nodes[h].x-c.x,Fr.nodes[h].z-c.z)?d:h,0),n=t(i),s=t(e),r=Fr.nodes.map(()=>1/0),o=[],a=new Set;r[n]=0;for(let c=0;c<r.length;c++){let h=-1;for(let u=0;u<r.length;u++)!a.has(u)&&(h<0||r[u]<r[h])&&(h=u);if(h<0||!Number.isFinite(r[h])||h===s)break;a.add(h);for(let[u,d]of Fr.edges[h])r[u]>r[h]+d&&(r[u]=r[h]+d,o[u]=h)}let l=[s];for(;l[0]!==n&&o[l[0]]!==void 0;)l.unshift(o[l[0]]);return l.map(c=>Fr.nodes[c])}function ay(i,e,t,n){let s=n==null?0:Math.max(0,n*5-15),r=n==null?i.length:Math.min(i.length,n*5+2),o=1156,a=-1;for(let l=s;l<r;l++){let c=i[l],h=((c.x??c[0])-e)**2+((c.z??c[1])-t)**2;h<o&&(o=h,a=l)}return a}function qf(i){let e=new nt;e.setAttribute("position",new Fe([-.72,0,.4,0,0,-.52,.72,0,.4,.72,0,.8,0,0,-.06,-.72,0,.8],3)),e.setIndex([0,1,4,0,4,5,1,2,3,1,3,4]);let t=new Dn(e,new rt({color:"#3addff",transparent:!0,opacity:.76,depthWrite:!1,side:ot,polygonOffset:!0,polygonOffsetFactor:-2}),14);t.frustumCulled=!1,t.visible=!1,i.add(t);let n=new _t;return(s,r,o,a)=>{if(t.visible=!1,!a||r?.finish!=null)return;let l=r?lt[r.event.route].pts:o;if(!l.length)return;let c=ay(l,s.x,s.z,r?.at);if(!(c<0)){t.count=0;for(let h=c+1;h<Math.min(c+15,l.length);h++){let u=l[h-1],d=l[h],f=d.x??d[0],g=d.z??d[1],x=f-(u.x??u[0]),m=g-(u.z??u[1]),p=Math.hypot(x,m);if(p<.1||Math.hypot(s.x-f,s.z-g)<5)continue;let w=Qt(f,g);n.position.set(f,w+.092,g),n.rotation.set(Math.atan((w-Qt(f-x,g-m))/p),Math.atan2(-x,-m),0,"YXZ"),n.scale.setScalar(1-.024*(h-c)),n.updateMatrix(),t.setMatrixAt(t.count++,n.matrix)}t.instanceMatrix.needsUpdate=!0,t.visible=t.count>0}}}var Yo=1/120,wn=[{id:"vela",name:"VELA GT",desc:"Gran turismo \xB7 Tracci\xF3n trasera",price:0,mass:1420,power:230,drive:"RWD",grip:1.04,color:"#ff721b",redline:7800},{id:"bruma",name:"BRUMA R",desc:"Rally \xB7 Tracci\xF3n integral",price:4200,mass:1260,power:208,drive:"AWD",grip:.97,color:"#b7d1d9",redline:7400},{id:"rayo",name:"RAYO E",desc:"El\xE9ctrico \xB7 Tracci\xF3n integral",price:7e3,mass:1810,power:340,drive:"AWD",grip:1.09,color:"#43aebc",redline:14e3}];function yc(i=wn[0],e=-100,t=420){return{spec:i,x:e,z:t,y:Qt(e,t)+.72,vx:0,vz:0,vy:0,yaw:Math.PI/2,yawV:0,steer:0,rpm:900,gear:1,slip:0,speed:0,damage:0,wheels:[0,0,0,0],pitch:0,roll:0,km:0,air:!1,impact:0}}var ly={asphalt:1,dirt:.67,grass:.48,sand:.4};function Yf(i,e,t,n={}){let s=i.spec,r=n.assist||{},o=n.upgrades||{},a=n.wet||0,l=-Math.sin(i.yaw),c=-Math.cos(i.yaw),h=Math.cos(i.yaw),u=-Math.sin(i.yaw),d=i.vx*l+i.vz*c,f=i.vx*h+i.vz*u,g=qo(i.x,i.z),x=(ly[g]||.6)*(1-a*(g==="asphalt"?.31:.12))*s.grip*(1+(o.tires||0)*.055),m=-(e.steer||0)*.51/(1+Math.abs(d)/28);i.steer+=(m-i.steer)*(1-Math.exp(-t*7));let p=mt(e.gas||0,0,1),w=mt(e.brake||0,0,1),b=w>.1&&d<.12&&p<.1&&!n.locked;i.reverse=b||d<-.2,i.braking=!b&&w>.1;let v=[0,3.2,2.1,1.52,1.15,.91,.74],P=Math.max(850,Math.abs(d)*v[Math.max(1,i.gear)]*3.45/.335*60/(2*Math.PI));i.rpm+=(Math.min(s.redline+200,P+p*350)-i.rpm)*(1-Math.exp(-t*11)),r.manual||(i.rpm>s.redline*.88&&i.gear<6?i.gear++:i.rpm<1900&&i.gear>1&&i.gear--),e.shift&&r.manual&&(i.gear=mt(i.gear+e.shift,1,6));let A=.52+.48*Math.sin(mt(i.rpm/s.redline,0,1)*Math.PI),I=p*s.power*1e3*A/Math.max(11,Math.abs(d))*(1+(o.engine||0)*.085);I=Math.min(I,s.mass*x*9.81*(s.drive==="AWD"?.85:.64)),b&&(I=-w*s.mass*3);let M=b?0:w*s.mass*11*(1+(o.brakes||0)*.07);r.abs!==!1&&(M=Math.min(M,s.mass*x*9.81)),r.traction!==!1&&Math.abs(i.slip)>.24&&(I*=.7);let S=d*.33*Math.abs(d)+d*12+Math.tanh(d)*(g==="asphalt"?165:g==="dirt"?440:700),E=(I-Math.sign(d)*M-S)/s.mass;Math.abs(d)<.2&&p<.05&&!b?d=0:d+=E*t,!b&&w>0&&d<0&&p===0&&(d=0);let L=d*Math.tan(i.steer)/2.65,U=x*9.81/Math.max(3,Math.abs(d)),O=e.handbrake&&Math.abs(d)>5;i.yawV+=(mt(L,-U,U)*(O?1.38:1)-i.yawV)*(1-Math.exp(-t*(r.stability===!1?3.4:6.5))),i.yaw+=i.yawV*t,f+=i.yawV*d*t;let W=Math.sqrt(Math.max(.12,1-(E/(x*11.7))**2)),Y=x*9.81*W*(O?.45:1);f-=mt(f*(1-Math.exp(-t*(O?2:10)*x)),-Y*t,Y*t),!O&&r.stability!==!1&&(f*=Math.exp(-t*1.6)),d*=Math.exp(-Math.abs(f*i.yawV)*t*.046),O&&(d*=Math.exp(-t*.32));let oe=-Math.sin(i.yaw),J=-Math.cos(i.yaw),fe=Math.cos(i.yaw),k=-Math.sin(i.yaw);i.vx=oe*d+fe*f,i.vz=J*d+k*f;let V=.849,j=1.38,pe=[];for(let xe of[-1,1])for(let Ue of[-1,1])pe.push(Qt(i.x+fe*xe*V-oe*Ue*j,i.z+k*xe*V-J*Ue*j));let ge=pe.reduce((xe,Ue)=>xe+Ue)/4+.72,ve=ge-i.y,Z=(pe[0]+pe[2]-pe[1]-pe[3])/(4*j),re=(pe[2]+pe[3]-pe[0]-pe[1])/(4*V);i.slopeF=Math.atan(Z),i.slopeR=Math.atan(re),i.vy+=(Math.max(0,9.81+ve*160-i.vy*19)-9.81)*t,i.y+=i.vy*t,i.y<ge-.125&&(i.y=ge-.125,i.vy=Math.max(i.vy,0)),i.air=i.y>ge+.18,!i.air&&Math.abs(d)>.05&&(i.vx-=oe*Z*9.81*t,i.vz-=J*Z*9.81*t),i.pitch+=(i.slopeF+mt(E*.004,-.046,.043)-i.pitch)*(1-Math.exp(-t*9)),i.roll+=(i.slopeR-i.yawV*d*.0035-i.roll)*(1-Math.exp(-t*8)),i.wheelOffsets=pe.map((xe,Ue)=>{let Le=-.36+(Ue%2===0?1:-1)*j*Math.sin(i.pitch)+(Ue<2?-1:1)*V*Math.sin(i.roll);return mt(xe+.358-i.y,Le-.175,Le+.145)}),n.locked&&(i.vx=i.vz=i.vy=i.yawV=0,i.reverse=!1),i.x+=i.vx*t,i.z+=i.vz*t,i.impact=Math.max(0,i.impact-t);for(let xe of Vt){let Ue=i.x-xe.x,Le=i.z-xe.z,Je=(xe.r||1)+1.45,it=Math.hypot(Ue,Le);if(it<Je&&i.y<xe.y+xe.h){let y=it>.001?Ue/it:1,ae=it>.001?Le/it:0;i.x=xe.x+y*Je,i.z=xe.z+ae*Je;let te=i.vx*y+i.vz*ae;te<0&&(i.vx-=te*1.28*y,i.vz-=te*1.28*ae,i.damage=Math.min(100,i.damage+Math.abs(te)*.4),i.impact=Math.abs(te)>.7?.3:i.impact)}}return(Math.abs(i.x)>1700||i.z<-1810||i.z>690)&&(i.x=mt(i.x,-1700,1700),i.z=mt(i.z,-1810,690),i.vx*=.8,i.vz*=.8),i.speed=Math.hypot(i.vx,i.vz),i.slip=Math.atan2(f,Math.max(1,Math.abs(d))),i.km+=i.speed*t/1e3,i}var bc=8,cy="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Mc="zupi-hz7-",Ls=()=>performance.now();function xu(i=6){return Array.from(crypto.getRandomValues(new Uint8Array(i)),e=>cy[e&31]).join("")}var hy=i=>typeof i=="string"&&/^[A-HJ-NP-Z2-9]{6}$/.test(i),Zf=i=>Number.isInteger(i)&&i>=1&&i<=bc,Zn=(i,e,t)=>Number.isFinite(i)&&i>=e&&i<=t,Jf=i=>Math.round(i*1e3)/1e3,uy=wn.map(i=>i.id);function Kf(i,e,t){return[i.spec.id,e,...[i.x,i.y,i.z,i.yaw,i.pitch,i.roll,i.steer,i.speed].map(Jf),+!!i.braking,+!!t]}function Sc(i){return Array.isArray(i)&&i.length===12&&uy.includes(i[0])&&typeof i[1]=="string"&&/^#[a-f0-9]{6}$/i.test(i[1])&&Zn(i[2],-1830,1830)&&Zn(i[3],-8,260)&&Zn(i[4],-1830,1830)&&Zn(i[5],-1e6,1e6)&&i.slice(6,9).every(e=>Zn(e,-4,4))&&Zn(i[9],0,160)&&i.slice(10).every(e=>e===1||e===0)}function _u(i){let e=lt[i.route].pts,t=e.filter((n,s)=>s%5===0);return t.at(-1)!==e.at(-1)&&t.push(e.at(-1)),t}function dy(i,e,t,n){if(i.finish!=null||n<0||!Sc(e))return;let[s,r]=t[i.at]||[];Math.hypot(s-e[2],r-e[4])<20&&++i.at===t.length&&(i.finish=Jf(n))}function wc(i){return[...i].sort((e,t)=>(e.finish??1/0)-(t.finish??1/0)||t.at-e.at||e.id-t.id)}function fy(i){return Array.isArray(i)&&i.length>0&&i.length<=bc&&i.every(e=>e&&Zf(e.id)&&Sc(e.a)&&Number.isInteger(e.at)&&Zn(e.at,1,1e3)&&(e.finish===null||Zn(e.finish,0,1e7)))&&new Set(i.map(e=>e.id)).size===i.length}var Ns=(i,e)=>{if(i?.open)try{i.send(e)}catch{i.close()}},Zo=(i,e)=>{Ns(i,{t:"bye",reason:e}),setTimeout(()=>i.close(),190)},Us={full:"Sala completa.",closed:"El anfitri\xF3n ha cerrado la sala.",busy:"La sala est\xE1 en carrera.",denied:"El anfitri\xF3n ha rechazado tu solicitud.",kick:"El anfitri\xF3n ha cerrado tu conexi\xF3n.",timeout:"La sala no responde. Vuelve a intentarlo."},Tc=class{constructor(e){this.h=e,this.waiting=new Map,this.links=new Map,this.pending=new Map,this.members=new Map,this.board=[],this.phase="idle",this.message="",this.pin="",this.serial=0,this.lastPin=""}get active(){return this.phase==="live"}get host(){return this.id===1}get total(){return this.board.length}notify(){this.h.refresh()}leave(e=""){let t=this.active,n=this.peer;this.peer=null,this.phase="idle",clearInterval(this.interval),clearTimeout(this.deadline),clearTimeout(this.recovery);for(let s of this.waiting.values())clearTimeout(s);this.waiting.clear();for(let s of[...this.links.keys(),...this.pending.keys()])Ns(s,{t:"bye",reason:"closed"});Ns(this.up,{t:"bye"}),this.links.clear(),this.pending.clear(),this.members.clear(),this.board=[],this.up=null,this.event=null,this.id=0,this.ping=null,this.pin="",this.message=e,this.weather=null,n&&setTimeout(()=>n.destroy(),180),t&&this.h.exit(e),this.notify()}async connect(e){if(this.phase!=="idle")return;let t=e===void 0;if(!t&&!hy(e)){this.message="Escribe los seis caracteres del c\xF3digo.",this.notify();return}this.lastPin=t?"":e,this.pin=t?xu():e,this.tag=xu(4),this.id=t?1:0,this.phase="connecting",this.message="Conectando\u2026",this.notify();let n=t?Mc+this.pin:Mc+"car-"+this.tag+xu(10),s;try{s=this.h.create(n)}catch{return this.leave("No se pudo abrir la conexi\xF3n WebRTC. Entra desde el cat\xE1logo de ZUPI.")}this.peer=s;let r=()=>this.peer===s;this.deadline=setTimeout(()=>{r()&&this.leave(Us.timeout)},2e4),s.on("connection",o=>{if(!r()||!t||!this.active||!/^zupi-hz7-car-[A-HJ-NP-Z2-9]{14}$/.test(o.peer)||o.serialization!=="json"){o.close();return}this.incoming(o)}),s.on("call",o=>o.close()),s.on("error",o=>{r()&&(o.type==="network"&&this.active||this.active&&t&&["peer-unavailable","webrtc","connection-closed"].includes(o.type)||this.leave(o.type==="unavailable-id"?"C\xF3digo ocupado. Vuelve a crear la sala.":o.type==="peer-unavailable"?"No encuentro esa sala. Revisa el c\xF3digo.":"Conexi\xF3n interrumpida. Revisa tu red y vuelve a intentarlo."))}),s.on("close",()=>{r()&&this.leave("Conexi\xF3n cerrada.")}),s.on("disconnected",()=>{r()&&(clearTimeout(this.recovery),this.recovery=setTimeout(()=>{if(r()&&s.disconnected)try{s.reconnect()}catch{this.leave(Us.timeout)}},1600))}),s.on("open",()=>{if(!r()||this.phase!=="connecting")return;if(t){this.live(1);return}this.phase="asking",this.message="Buscando sala\u2026",this.notify();let o=s.connect(Mc+e,{serialization:"json",reliable:!0});if(!o)return this.leave(Us.timeout);this.up=o,o.on("open",()=>{r()&&(this.message="Esperando la aceptaci\xF3n del anfitri\xF3n\u2026",this.notify(),clearTimeout(this.deadline),this.deadline=setTimeout(()=>{r()&&this.leave(Us.timeout)},5e4),Ns(o,{t:"hi",a:this.h.pose()}))}),o.on("data",l=>{r()&&this.receive(l)});let a=()=>{r()&&this.leave("Has perdido la conexi\xF3n. Puedes volver a solicitar acceso.")};o.on("close",a),o.on("error",a)})}incoming(e){let t=()=>{clearTimeout(this.waiting.get(e)),this.waiting.delete(e),this.pending.delete(e)&&this.notify();let o=this.links.get(e);o&&(this.links.delete(e),this.members.delete(o),this.tick(),this.notify(),this.h.toast("Piloto "+o+" ha salido"))};e.on("error",t),e.on("close",t);let n=!1,s=setTimeout(()=>{this.links.has(e)||(t(),Zo(e,"timeout"))},45e3);this.waiting.set(e,s);let r=-100;e.on("data",o=>{if(!this.active||!this.host||!o||!e.open)return;let a=this.links.get(e);if(!a){if(!this.waiting.has(e)||n||o.t!=="hi"||!Sc(o.a))return;if(n=!0,this.event||this.links.size+this.pending.size>=bc-1){clearTimeout(s),this.waiting.delete(e),Zo(e,this.event?"busy":"full");return}this.pending.set(e,{tag:e.peer.slice((Mc+"car-").length).slice(0,4),a:o.a,expire:s}),this.notify(),this.h.toast("Solicitud de acceso \xB7 Abre Online");return}let l=this.members.get(a);if(o.t==="bye"){t(),e.close();return}o.t==="frame"&&Ls()-r>22&&Sc(o.a)&&(r=Ls(),l.seen=r,l.a=o.a,Zn(o.ping,0,1e12)&&(l.echo=o.ping))})}decide(e,t){let n=this.pending.get(e);if(!n||!this.active||!this.host)return;if(this.pending.delete(e),clearTimeout(n.expire),this.waiting.delete(e),!t||this.event||!e.open||this.links.size>=bc-1){Zo(e,this.event?"busy":"denied"),this.notify();return}let s=2;for(;this.members.has(s);)s++;this.links.set(e,s),this.members.set(s,{id:s,a:n.a,seen:Ls(),at:1,finish:null}),Ns(e,{t:"ok",id:s}),this.tick(),this.notify(),this.h.toast("Se ha unido el piloto "+s)}kick(e){for(let[t,n]of this.links)if(n===e){this.links.delete(t),this.members.delete(e),Zo(t,"kick"),this.tick(),this.notify();return}}live(e){clearTimeout(this.deadline),this.id=e,this.phase="live",this.seen=Ls(),this.message="",this.event=null,this.round=0,this.h.enter(e);let t={id:e,at:1,finish:null,a:this.h.pose()};this.board=[t],e===1&&this.members.set(e,t),this.interval=setInterval(()=>this.tick(),75),this.tick(),this.notify()}launch(e){if(!(!this.active||!this.host||this.pending.size||e&&this.links.size<1)){this.round=++this.serial,this.event=e,this.start=Ls()+4e3,this.route=e?_u(e):null;for(let t of this.members.values())t.at=1,t.finish=null;this.h.race(e,this.start),this.tick(),this.notify()}}tick(){if(!this.active)return;let e=Ls();if(!this.host){if(e-this.seen>2e4){this.leave(Us.timeout);return}if(this.up?.dataChannel?.bufferedAmount>32e3)return;Ns(this.up,{t:"frame",a:this.h.pose(),ping:e});return}let t=this.members.get(1);t.a=this.h.pose();let n=(e-this.start)/1e3;for(let[o,a]of this.links)e-this.members.get(a).seen>2e4&&(this.links.delete(o),this.members.delete(a),Zo(o,"timeout"),this.notify());if(this.event)for(let o of this.members.values())dy(o,o.a,this.route,n);let s=Array.from(this.members.values(),({id:o,a,at:l,finish:c})=>({id:o,a,at:l,finish:c})),r=this.h.climate();for(let[o,a]of this.links)o.dataChannel?.bufferedAmount>48e3||Ns(o,{t:"state",board:s,echo:this.members.get(a).echo,round:this.round,event:this.event?.id||"",elapsed:this.event?n:0,climate:r});this.sync(s)}receive(e){if(!e)return;if(e.t==="bye"){this.leave(Object.hasOwn(Us,e.reason)?Us[e.reason]:"Sala cerrada.");return}if(this.phase==="asking"&&e.t==="ok"&&Zf(e.id)&&e.id!==1){this.live(e.id);return}if(!this.active||e.t!=="state"||!fy(e.board)||!e.board.some(s=>s.id===1)||!e.board.some(s=>s.id===this.id))return;let t=Ls();this.seen=t,Zn(e.echo,t-2e4,t)&&(this.ping=Math.round(t-e.echo));let n=e.climate;if(Array.isArray(n)&&Zn(n[0],0,24)&&["clear","rain"].includes(n[1])&&(this.weather={hour:n[0],weather:n[1]}),Number.isSafeInteger(e.round)&&e.round>this.round&&Zn(e.elapsed,-5,1e7)){let s=ji.find(r=>r.id===e.event);(!e.event||s)&&(this.round=e.round,this.event=s||null,this.start=t-e.elapsed*1e3-Math.min(this.ping||0,400)/2,this.h.race(this.event,this.start))}this.sync(e.board)}sync(e){let t=this.board.length!==e.length||e.some(n=>!this.board.some(s=>s.id===n.id&&s.finish===n.finish));this.board=e,this.h.snap(e),t&&this.notify()}};function Gt(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function xn(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new qn(n);return s.colorSpace=Dt,s.wrapS=s.wrapT=Hn,s.anisotropy=4,s}function Ec(i){let e=Gt(i),t=Float32Array.from({length:65536},()=>e()-.5);return(n,s,r=256)=>{let o=Math.floor(n),a=Math.floor(s),l=n-o,c=s-a;l*=l*(3-2*l),c*=c*(3-2*c);let h=o&r-1,u=o+1&r-1,d=(a&r-1)*256,f=(a+1&r-1)*256;return(t[d+h]*(1-l)+t[d+u]*l)*(1-c)+(t[f+h]*(1-l)+t[f+u]*l)*c}}function $f(){let i=Gt(36),e=xn(1024,512,(t,n,s)=>{let r=t.createLinearGradient(0,0,0,s);for(let[o,a]of[[0,"#608db7"],[.31,"#afcce3"],[.45,"#fff2dc"],[.5,"#eddabe"],[.501,"#696256"],[.58,"#474643"],[1,"#151921"]])r.addColorStop(o,a);t.fillStyle=r,t.fillRect(0,0,n,s);for(let o=0;o<210;o++){let a=i()*n,l=254-i()*i()*68;t.fillStyle=o%3?"#1e2b2b":"#394143",t.beginPath(),t.ellipse(a,l+17,3+i()*19,7+i()*21,0,0,Math.PI*2),t.fill(),t.fillRect(a-2,l+5,4,268-l)}for(let o=0;o<14;o++)t.fillStyle=o%2?"#f9eee2":"#131e28",t.fillRect(i()*n,211+i()*40,19+i()*82,2+i()*8)});return e.mapping=$i,e}function Ac(){return xn(64,64,(i,e,t)=>{let n=i.createRadialGradient(32,32,1,32,32,32);n.addColorStop(0,"#15131be8"),n.addColorStop(.52,"#1c170e70"),n.addColorStop(1,"#17161300"),i.fillStyle=n,i.fillRect(0,0,e,t)})}function jf(){let i=Gt(215),e=xn(512,2048,(t,n,s)=>{t.fillStyle="black",t.fillRect(0,0,n,s),t.translate(256,0),t.scale(32,32),t.fillStyle="#ff0000";for(let r=0;r<2;r++)for(let o=0;o<24;o++)(o+r)%2===0&&t.fillRect(-6+o*.5,4+r*.5,.5,.5);for(let r of[-1,1]){for(let o=0;o<8;o++){let a=8.2+o*7.1+(r===1?2:0),l=r*3;t.fillStyle="#ed0000",t.fillRect(l-1.28,a,2.56,.127);for(let c of[-1,1])t.fillRect(l+c*1.22-.06,a,.12,.87);t.fillStyle="#00f000",t.fillRect(l-.86,a+.29,1.72,.079),t.font="bold .78px sans-serif",t.textAlign="center",t.fillStyle="#db0000",t.fillText(String(o*2+(r===1?2:1)).padStart(2,"0"),l,a-.34)}for(let o=0;o<25;o++)t.fillStyle=o%2?"#00ff00":"#dd0000",t.fillRect(r*6.28-.094,1.3+2.42*o,.188,2.4)}t.globalCompositeOperation="lighter";for(let r=0;r<19;r++){let o=(i()>.5?1:-1)*(2.1+i()*1.28),a=5+i()*58,l=i()*3-1.5,c=i()*25+6;for(let h of[-1,1])for(let u=0;u<6;u++){let d=o+h*.79+.043*u,f=t.createLinearGradient(0,a,0,a-c);f.addColorStop(0,"#0000ff00"),f.addColorStop(.24,"#0000ff48"),f.addColorStop(.61,"#0000ff74"),f.addColorStop(1,"#0000ff00"),t.strokeStyle=f,t.lineWidth=.024+i()*.021,t.beginPath(),t.moveTo(d,a),t.quadraticCurveTo(d,a-c*.62,d+l,a-c),t.stroke()}}});return e.colorSpace=Tn,e.wrapS=e.wrapT=ci,e.flipY=!1,e}function Qf(i,e,t){i.onBeforeCompile=n=>{n.uniforms.groundVariation={value:e},n.uniforms.sand={value:t},n.vertexShader=`varying vec3 land;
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
     float fields=texture2D(groundVariation,ground*.0036).r;
     float tract=smoothstep(.39,.61,fields+.25*(m-.5));
     float rows=sin(dot(ground,vec2(.45,1.23))+4.*div+9.*fields)*.5+.5;
     meadow*=mix(vec3(.69,.98,.79),vec3(1.48,1.31,.84),tract)*(.95+.09*rows);
     diffuseColor.rgb*=mix(meadow,mix(dirt,vec3(.69,.53,.32),dunes*.63),max(bare*.83,dunes));
   `)}}function ep(){let i=Ec(435),e=Gt(826);return xn(256,512,(t,n,s)=>{let r=t.createImageData(n,s);for(let o=0;o<s;o++)for(let a=0;a<n;a++){let l=a/n,c=o/s,h=i(l*16,c*16,16),u=l*6+c*11+.19*h,d=l*6-c*11+.19*h,f=u-Math.floor(u),g=d-Math.floor(d),x=Math.min(f,g,1-f,1-g),m=91+36*h+24*i(l*128,c*8,128)+29*(e()-.5)-55*Math.exp(-21*x)+32*(g+f-.57)+31*Math.exp(-1700*(x-.09)**2);r.data.set([m*1.16,m*.91,m*.678,255],4*(o*n+a))}t.putImageData(r,0,0)})}function tp(){return xn(512,512,(i,e,t)=>{let n=Gt(799);for(let s=0;s<4;s++){let r=s*128,o=i.createLinearGradient(0,0,0,t);for(let[a,l]of[[0,"#131e29"],[.065,"#597487"],[.43,"#9bafbb"],[.56,"#515d60"],[.565,"#354845"],[.73,"#16262a"],[1,"#384149"]])o.addColorStop(a,l);i.fillStyle=o,i.fillRect(r,0,128,t),i.fillStyle="rgba(6,23,36,"+n()*.44+")",i.fillRect(r,0,128,t);for(let a=0;a<3;a++)i.fillStyle="#ffedbe45",i.fillRect(r+16,31+a*19,87,3);for(let a=0;a<18;a++)i.fillStyle="#101b2380",i.fillRect(r+n()*124,277+n()*36,3+n()*8,119);i.fillStyle="#151c22",i.fillRect(r,0,6,t),i.fillRect(r,133,128,8),i.fillRect(r,428,128,12),i.fillStyle="#b8c6c1",i.fillRect(r+6,0,1.8,t),i.fillRect(r,141,128,2)}})}function np(){let e=new Uint8Array(262144),t=Gt(881);for(let s=0;s<e.length;s+=4)e[s]=e[s+1]=128,e[s+2]=Math.floor(t()*256);for(let s=0;s<1230;s++){let r=t()*256,o=t()*256,a=.45+3.1*t()**3;for(let l=Math.floor(o-a);l<=o+a;l++)for(let c=Math.floor(r-a);c<=r+a;c++){let h=(c-r)/a,u=(l-o)/a,d=h*h+u*u;if(d>=1)continue;let f=((l&255)*256+(c&255))*4;e[f]=128+121*h,e[f+1]=128+121*u,e[f+3]=255*Math.min(1,(1-d)*4)}}let n=new xr(e,256,256);return n.wrapS=n.wrapT=Hn,n.generateMipmaps=!0,n.minFilter=mi,n.magFilter=en,n.needsUpdate=!0,n}function ip(){let i=xn(512,256,(e,t,n)=>{let s=Gt(117);e.fillStyle="#24262b",e.fillRect(0,0,t,n);for(let r=0;r<11e3;r++)e.fillStyle=r%2?"#53535a44":"#03040966",e.fillRect(t*s(),n*s(),2*s()+1,1);for(let r of[118,124,132,138])e.fillStyle="#505053",e.fillRect(0,r-1,t,1),e.fillStyle="#08090b",e.fillRect(0,r,t,2);for(let r=-32;r<=t+32;r+=16)for(let o of[-1,1])e.beginPath(),e.moveTo(r,128+o*2),e.lineTo(r+7,128+o*10),e.lineTo(r+9,128+o*23),e.lineTo(r+15,128+o*32),e.lineWidth=2,e.strokeStyle="#09090b",e.stroke()});return i.repeat.x=2,i.offset.y=1/9,new dt({map:i,roughness:.79,bumpMap:i,bumpScale:.0018})}function sp({mesh:i,line:e,block:t,canvasMap:n,steering:s,shell:r,carbon:o,chrome:a,trim:l,black:c,paint:h}){let u=n(640,320,()=>{});u.generateMipmaps=!1,u.minFilter=en;let d=new Et;d.position.set(.015,.762,-.441),d.rotation.set(-.12,-.2,0),r.add(d),t(0,0,-.015,.343,.18,.029,c,d),t(0,0,-.025,.347,.184,.023,a,d);let f=i(new At(.326,.163),new rt({map:u,toneMapped:!1}),d);f.position.z=.001,f.castShadow=!1,f.receiveShadow=!1;let g=new rt({color:"#cfab89"});for(let C=0;C<38;C++){let P=(C/38-.5)*2.65;t(-.39+.226*Math.sin(P),.786+.127*Math.cos(P),-.441,.009,.0016,.0016,g).rotation.z=-P*.77}for(let C of[-1,1]){let P=C*.097;t(C*.116,.02,-.029,.046,.15,.014,o,s).rotation.z=-C*.18,t(C*.114,.077,-.019,.02,.004,.004,a,s),C>0&&t(.114,.077,-.019,.004,.02,.004,a,s);for(let A=0;A<3;A++)t(P+C*(A-1)*.017,0,.024,.012,.014,.006,l,s),t(P+C*(A-1)*.017,.002,.027,.007,.002,.001,g,s);for(let A=0;A<18;A++){let I=(.135+A*.071)*C;t(.154*Math.sin(I),.154*Math.cos(I),.017,.0054,.0016,.002,g,s).rotation.z=-I}e([[C*.018,.006,.039],[0,-.002,.039],[0,.008,.039],[C*.017,.013,.039]],.0019,a,s)}t(-.677,.719,-.388,.263,.173,.018,o),t(-.672,.802,-.375,.246,.004,.004,h);for(let C=0;C<6;C++)t(-.687,.773-C*.015,-.377,.146,.006,.022,l);t(-.686,.741,-.363,.045,.009,.009,a);let x=new Et;r.add(x),x.position.set(-.076,1.204,-.314),x.rotation.y=-.19,t(0,0,-.012,.231,.076,.022,c,x),t(0,.049,-.018,.017,.065,.016,l,x);let m=new rt({toneMapped:!1}),p=i(new At(.216,.062),m,x);p.castShadow=p.receiveShadow=!1,x.visible=!1;let w=new Et;r.add(w);for(let C of[-1,1]){let P=new Di(1,32),A=P.attributes.uv;for(let M=0;M<A.count;M++)A.setXY(M,(C<0?.025:.615)+A.getX(M)*.36,.18+A.getY(M)*.64);let I=i(P,m,w);I.position.set(C*1.058,.946,-.57),I.scale.set(.118,.046,1),I.rotation.y=-C*.16,I.castShadow=I.receiveShadow=!1}w.visible=!1;let b=1;function v(C,P){if(b+=P,!C.interior){b=1;return}if(b<.108)return;b=0;let A=u.image.getContext("2d");A.fillStyle="#132b35",A.fillRect(0,0,640,320),A.save(),A.translate(309,177),A.rotate(C.yaw),A.scale(.6,.6),A.translate(-C.x,-C.z),A.fillStyle="#14566a",A.fillRect(-2400,650,4800,860),A.lineJoin="round",A.lineCap="round";for(let S of lt){A.beginPath();for(let[E,L]of S.pts)A.lineTo(E,L);A.strokeStyle="#071822",A.lineWidth=20,A.stroke(),A.strokeStyle=S.kind==="dirt"?"#d8ae75":"#7f9da8",A.lineWidth=11,A.stroke()}if(C.route?.length){A.beginPath();for(let S of C.route)A.lineTo(S.x,S.z);A.strokeStyle="#bdff4e",A.lineWidth=12,A.stroke()}for(let S of _i)A.fillStyle="#ffffe8",A.beginPath(),A.arc(S.x,S.z,7,0,Math.PI*2),A.fill();C.destination&&(A.fillStyle="#ff752e",A.beginPath(),A.arc(C.destination.x,C.destination.z,13,0,Math.PI*2),A.fill()),A.restore(),A.fillStyle="#bbff42",A.strokeStyle="#0a1e2c",A.lineWidth=6,A.beginPath(),A.moveTo(309,140),A.lineTo(335,200),A.lineTo(309,190),A.lineTo(283,200),A.closePath(),A.stroke(),A.fill(),A.fillStyle="#07171df1",A.fillRect(0,0,640,59),A.fillRect(0,262,640,58);let I=lt[Tt(C.x,C.z).seg.route].name;A.textAlign="left",A.font="bold 30px sans-serif",A.fillStyle="#c1ff4f",A.fillText("ZUPI   /   NAV",19,41),A.fillStyle="white",A.fillText(I.toUpperCase(),19,301,410),A.textAlign="right",A.font="bold 31px sans-serif";let M=Math.floor(C.hour*60);A.fillText(String(Math.floor(M/60)%24).padStart(2,"0")+":"+String(M%60).padStart(2,"0"),615,41),A.fillStyle="#c1ff4f",A.fillText(C.destination?Math.round(Math.hypot(C.x-C.destination.x,C.z-C.destination.z))+" m":["N","NE","E","SE","S","SO","O","NO"][(Math.round(-C.yaw*4/Math.PI)%8+8)%8],611,301),u.needsUpdate=!0}return{update:v,mirrorBody:x,rearMat:m,glints:w}}function rp(){let i=null,e=1,t=new Nt(24,3.48,.2,480);function n(s,r,o,a,l,c){if(a.glints.visible=a.mirrorBody.visible=l,!l){e=1;return}if(i||(i=new kt(384,110),i.texture.repeat.x=-1,i.texture.offset.x=1),a.rearMat.map!==i.texture&&(a.rearMat.map=i.texture,a.rearMat.needsUpdate=!0,e=1),e+=c,e<.095)return;e=0;let h=Math.sin(o.yaw),u=Math.cos(o.yaw);t.position.set(o.x+h*2.39,o.y+.56,o.z+u*2.39),t.lookAt(o.x+h*44,o.y-1.6-42*Math.sin(o.pitch),o.z+u*44);let d=s.getRenderTarget(),f=s.shadowMap.autoUpdate;try{s.shadowMap.autoUpdate=!1,s.setRenderTarget(i),s.render(r,t)}finally{s.setRenderTarget(d),s.shadowMap.autoUpdate=f}}return{update:n,dispose(){i?.dispose()}}}function op({spec:i,canvasMap:e,strip:t,block:n,line:s,shell:r,hood:o,ridge:a,belt:l,fascia:c,paint:h,chrome:u,trim:d,black:f,batch:g}){let x=new Et,m=new Et;r.add(x,m);let p=new dt({color:"#161b22",roughness:.27,metalness:.34}),w=new dt({color:"#ede7d7",roughness:.39}),b=e(128,128,E=>{for(let L=0;L<32;L++)for(let U=0;U<32;U++){let O=L*4,W=U*4,Y=(L+U)%4<2,oe=E.createLinearGradient(O,W,O+(Y?4:0),W+(Y?0:4));oe.addColorStop(0,Y?"#13171c":"#2e323a"),oe.addColorStop(.5,Y?"#30343b":"#464d56"),oe.addColorStop(1,"#0e1114"),E.fillStyle=oe,E.fillRect(O,W,4,4)}});b.wrapS=b.wrapT=Hn,b.repeat.set(3,2);let v=new dt({map:b,roughness:.27,metalness:.44,side:ot}),C=e(768,320,(E,L,U)=>{E.fillStyle="#10151f",E.fillRect(0,0,L,U),E.fillStyle="#efece5",E.fillRect(9,9,750,302),E.fillStyle="#171f24",E.fillRect(9,9,750,76),E.fillStyle="#bdff40",E.fillRect(9,9,32,76),E.fillStyle="white",E.font="italic 900 51px sans-serif",E.fillText("ZUPI   /   HORIZON",67,65,620),E.fillStyle="#10151a",E.font="italic 900 224px sans-serif",E.fillText({vela:"07",bruma:"24",rayo:"88"}[i.id],85,272,385);for(let O=0;O<3;O++){let W=447+87*O;E.fillStyle=O===2?"#547209":"#18232b",E.beginPath(),E.moveTo(W,282),E.lineTo(W+65,110),E.lineTo(W+133,110),E.lineTo(W+68,282),E.fill()}}),P=new dt({map:C,roughness:.37,side:ot}),A=-2.25,I=-.89;for(let E of[-1,1]){for(let[U,O,W]of[[.013,.126,p],[.139,.152,w]]){for(let[Y,oe]of[[A,I],[1.76,2.218]])t(28,3,(J,fe)=>{let k=Y+(oe-Y)*J,V=U+(O-U)*fe,j=o(k,E*V/(l(k)*.904));return j[1]+=.0045,j},W,E<0,x);t(18,3,(Y,oe)=>{let J=-.244+1.025*Y,fe=U+(O-U)*oe;return[E*fe,a(J)-.054*(fe/a(J,2))**2+.003,J]},W,E<0,x)}t(10,3,(U,O)=>{let W=(-U+.5)*E*.52-.054;return[E*(l(W)-.022+.023*O+.008),.473+.204*O,W]},P,!1,x);for(let U=0;U<2;U++)t(28,2,(O,W)=>{let Y=-.846+O*1.689,oe=.184+.098*U+W*(U?.014:.075)+.058*O*O,J=l(Y)*(.959+.026*O**5+.006*U+.004*W);return[E*J,oe,Y]},U?w:p,E>0,x);for(let U=0;U<4;U++){let O=-1.372+U*.068,W=[.416,.49,.576].map(Y=>{let oe=o(O,E*Y/(l(O)*.904));return oe[1]+=.009,oe});s(W,.014,f)}t(12,2,(U,O)=>[E*(.899+.089*O+.047*U*U),.148-.032*O+.027*U,-.946+U*1.908],v,E<0);for(let U of[1.759,2.068])s([[E*.578,.876,U],[E*.576,1.012,2.005],[E*.568,1.139,2.127]],.018,d,m);let L=n(E*.997,1.18,2.096,.022,.146,.333,v,m);L.rotation.x=-.19,s([[E*1.009,1.16,1.953],[E*1.009,1.186,2.07],[E*1.009,1.215,2.244]],.008,h,m),s([[E*.849,.903,-.653],[E*.986,.94,-.671],[E*1.151,.944,-.682]],.008,u)}for(let E=0;E<2;E++)t(18,8,(L,U)=>{let O=2*L-1;return[O,1.145+.034*O*O+.047*U-.014*Math.sin(U*Math.PI)-E*.026*Math.sin(U*Math.PI),1.944+U*.296+.015*O*O]},v,!0,m);t(32,3,(E,L)=>{let U=2*E-1;return c(-1,U*.987,.127+L*.016,.049+.049*(1-L))},v,!0);let M=e(512,128,(E,L,U)=>{E.fillStyle="#06080a",E.fillRect(0,0,L,U);for(let O=0;O<20;O++)for(let W=0;W<48;W++){let Y=W*12+(O%2?6:0),oe=O*10;E.beginPath();for(let J=0;J<6;J++){let fe=Math.PI*J/3;E.lineTo(Y+6*Math.sin(fe),oe+6*Math.cos(fe))}E.closePath(),E.strokeStyle="#4b535d",E.lineWidth=1.2,E.stroke()}}),S=new dt({map:M,roughness:.48,metalness:.45,side:ot});return t(32,8,(E,L)=>c(-1,(E*2-1)*(.64-.127*L),.234+L*(i.id==="rayo"?.089:.168),.024),S,!0),g(m),g(x),{vinyl:x,wing:m,ink:p,carbon:v}}function ap(i){let e=Gt(54),t=i(512,512,(s,r,o)=>{s.translate(256,256);let a=s.createRadialGradient(0,0,161,0,0,256);for(let[l,c]of[[0,"#0b0c0d"],[.29,"#1d2022"],[.55,"#25272a"],[.91,"#101111"],[1,"#242528"]])a.addColorStop(l,c);s.fillStyle=a,s.fillRect(-256,-256,512,512);for(let l=0;l<160;l++)s.rotate(Math.PI/80),s.fillStyle=l%4?"#4a4b4d":"#777779",s.fillRect(-1,-239,1,7);for(let l of["Z U P I    S P O R T","265 / 35    ZR 20"]){s.save(),s.fillStyle="#cecbbf",s.textAlign="center",s.font="900 22px sans-serif",s.rotate(-l.length*.044+.044);for(let c of l)s.fillText(c,0,-203),s.rotate(.088);s.restore(),s.rotate(Math.PI)}for(let l of[191,196,226,229])s.strokeStyle="#595959",s.lineWidth=1.5,s.beginPath(),s.arc(0,0,l,0,Math.PI*2),s.stroke()}),n=i(384,384,(s,r,o)=>{s.translate(192,192);for(let a=192;a>0;a--){let l=Math.round(85+e()*65);s.fillStyle="rgb("+l+","+l+","+(l+2)+")",s.beginPath(),s.arc(0,0,a,0,Math.PI*2),s.fill()}for(let a=0;a<25;a++){s.rotate(Math.PI*2/25);for(let l=0;l<3;l++)s.fillStyle="#16171b",s.beginPath(),s.arc(l*8,124+l*23,4.7,0,Math.PI*2),s.fill()}});return{side:new dt({map:t,roughness:.72}),disc:new dt({map:n,metalness:.62,roughness:.39})}}function Oi(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new nt,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=lp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=lp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function lp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ht(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var py=D,Kt=Math.PI,Jn=(i,e,t)=>i+(e-i)*t,vi=(i,e=0,t=.55)=>new dt({color:i,metalness:e,roughness:t});function Or(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new qn(n);return s.colorSpace=Dt,s}function Cc(i){i.updateMatrixWorld(!0);let e=new Map;for(let t of[...i.children]){if(!t.isMesh)continue;let n=t.geometry.index?t.geometry.toNonIndexed():t.geometry.clone();n.applyMatrix4(t.matrix),n.attributes.uv||n.setAttribute("uv",new Ht(new Float32Array(n.attributes.position.count*2),2)),e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(n),i.remove(t),t.geometry.dispose()}for(let[t,n]of e){let s=new et(Oi(n),t);s.castShadow=!t.transparent,s.receiveShadow=!0,i.add(s),n.forEach(r=>r.dispose())}}function cp(i){return(e,t=1)=>{let n=0;for(;n<i.length-2&&i[n+1][0]<e;)n++;let s=i[n],r=i[n+1],o=i[n-1]||s,a=i[n+2]||r,l=r[0]-s[0],c=mt((e-s[0])/l,0,1);return Jn(s[t],r[t],c*c*(3-2*c))+c*(1-c)*l*((1-c)*(r[t]-o[t])/(r[0]-o[0])-c*(a[t]-s[t])/(a[0]-s[0]))}}function Br(i,e=i.color,t=!1){let n=i.id==="bruma",s=i.id==="rayo",r=!t,o=new Et,a=new Et,l=new Et;o.add(a),a.add(l),l.position.y=-.72;let c=new Tr({color:e,metalness:.55,roughness:.24,clearcoat:1,clearcoatRoughness:.061}),h=vi("#101318",.08,.76),u=vi("#1d232c",.48,.29),d=vi("#bbc1c9",.86,.24),f=vi("#070a0d",.25,.36),g=vi("#656974",.55,.45),x=new Tr({color:"#28415c",metalness:.37,roughness:.1,clearcoat:1,transparent:r,opacity:r?.76:1,side:ti}),m=vi("#ddf2ff"),p=vi("#cf0613"),w=vi("#343843");m.emissive.set("#caf1ff"),p.emissive.set("#ff0011"),w.emissive.set("#e5faff");let b,v;function C(y="ZUPI"){if(!b||y===v)return;v=y;let ae=b.image.getContext("2d");ae.fillStyle="#11151c",ae.fillRect(0,0,384,94),ae.fillStyle="#bdff41",ae.fillRect(0,0,13,94),ae.strokeStyle="#808994",ae.lineWidth=4,ae.strokeRect(3,3,378,88);for(let te of[23,365])ae.fillStyle="#b9bfc4",ae.beginPath(),ae.arc(te,47,5,0,Kt*2),ae.fill();ae.fillStyle="white",ae.font="bold 72px sans-serif",ae.textAlign="center",ae.fillText(y,194,74,318),b.needsUpdate=!0}let P=vi("#bbc1c9",.79,.25),A=vi("#eb3b19",.22,.33);function I(y,ae,te=l){let q=new et(y,ae);return te.add(q),q.castShadow=q.receiveShadow=!0,q}function M(y,ae,te,q,Q,Re,ie,he=l){let B=I(new tn(q,Q,Re),ie,he);return B.position.set(y,ae,te),B}function S(y,ae,te,q,Q,Re,ie,he=l){let B=I(new Li(1,r?16:8,r?8:4),ie,he);return B.position.set(y,ae,te),B.scale.set(q,Q,Re),B}function E(y,ae,te,q=l){return I(new ys(new yr(y.map(Q=>new py(...Q))),r?Math.max(3,y.length*2):Math.max(2,y.length-1),ae,r?6:4,!1),te,q)}function L(y,ae,te,q,Q=!1,Re=l){let ie=new nt,he=[],B=[],K=[];for(let T=0;T<=y;T++)for(let _=0;_<=ae;_++)if(he.push(...te(T/y,_/ae)),B.push(T/y,_/ae),T*_){let N=(T-1)*(ae+1)+_-1,X=N+ae+1;Q?K.push(N,N+1,X,X,N+1,X+1):K.push(N,X,N+1,X,X+1,N+1)}return ie.setAttribute("position",new Fe(he,3)),ie.setAttribute("uv",new Fe(B,2)),ie.setIndex(K),ie.computeVertexNormals(),I(ie,q,Re)}function U(y,ae,te,q,Q,Re,ie=l,he="x",B=32){let K=I(new ln(q,q,Q,B),Re,ie);return K.position.set(y,ae,te),he==="x"?K.rotation.z=Kt/2:K.rotation.x=Kt/2,K}let O=cp([[-2.25,.815,.548,.58],[-2.1,.944,.65,.66],[-1.85,.984,.785,.715],[-1.38,1.005,.852,.764],[-.91,.956,.818,.801],[-.25,.939,.813,.809],[.55,.96,.85,.835],[1.35,1.042,.931,.857],[1.85,1.008,.91,.884],[2.05,.986,.893,.874],[2.15,.948,.872,.878],[2.22,.842,.821,.869]]),W=cp([[-1.12,.777,.808],[-.91,.898,.77],[-.34,1.213,.678],[.02,1.296,.65],[.55,1.29,.654],[.87,1.239,.66],[1.38,n?1.13:1.04,.723],[1.79,.889,.788]]),Y=(y,ae=1)=>W(y,ae)+(ae===1?(n?.123:s?.037:0)*Math.sin(Kt*(y+1.12)/2.91):0),oe=(y,ae)=>O(y,3)+(O(y,2)-O(y,3))*Math.pow(ae,3)+.014*Math.sin(Kt*ae),J=(y,ae)=>[ae*O(y)*.904,oe(y,Math.abs(ae)),y];for(let[y,ae]of[[-2.25,-.89],[1.48,2.22]])L(r?21:8,16,(te,q)=>J(Jn(y,ae,te),2*q-1),c);let fe=y=>Math.abs(Math.abs(y)-1.38),k=y=>fe(y)<.41?.359+Math.sqrt(.41**2-fe(y)**2):.145,V=[-2.25,-2.16,-2.1,-1.98,-1.87];for(let y of[-1.38,1.38]){V.push(y-.44,y-.412);for(let ae=0;ae<=24;ae++)V.push(y-.41*Math.cos(Kt*ae/24));V.push(y+.412,y+.44),y<0&&V.push(-.83,-.65,-.42,-.18,.13,.43,.62,.75,.88)}V.push(1.9,2,2.08,2.14,2.185,2.22);for(let y of[-1,1]){let ae=(ie,he)=>{let B=O(ie),K=O(ie,2),T=k(ie),_=mt((fe(ie)-.4)*4,0,1),N=[[.904,K],[.947,K-.008],[.982,K-.029],[.996,K-.058],[1,Jn(K-.058,T,.2)],[1-.023*_,Jn(K-.058,T,.57)],[1-.062*_,Jn(K-.058,T,.9)],[.994-.04*_,T],[.86,T]],[X,ne]=N[Math.round(he*8)];return[y*X*B,ne,ie]};L(V.length-1,8,(ie,he)=>ae(V[Math.round(ie*(V.length-1))],he),c,y<0);for(let ie of[-1.38,1.38]){let he=Array.from({length:21},(B,K)=>{let T=ie-.41*Math.cos(K*Kt/20);return[y*O(T)*.996,.36+.41*Math.sin(K*Kt/20),T]});E(he,.013,n?u:c),L(r?24:12,1,(B,K)=>[y*(.55+.43*K),.353+.407*Math.sin(B*Kt),ie-.407*Math.cos(B*Kt)],h,y>0)}L(24,2,(ie,he)=>{let B=Jn(-1.12,1.79,ie);return J(B,y*(.63+.37*he))},c,y<0);let te=(ie,he)=>[Y(ie,2)*he,Y(ie)-.054*he*he,ie],q=ie=>[y*O(ie)*.891,O(ie,2)+.002,ie];for(let[ie,he,B]of[[-1.12,-.245,x],[-.245,.782,c],[.782,1.79,x]])L(r?12:5,6,(K,T)=>te(Jn(ie,he,K),y*T),B,y<0);let Q=(ie,he)=>te(ie,y).map((B,K)=>Jn(B,q(ie)[K],he));for(let[ie,he,B]of[[-1.12,-.925,c],[-.925,.55,x],[.55,.614,u],[.614,1.208,x],[1.208,1.79,c]])L(r?12:6,2,(K,T)=>Q(Jn(ie,he,K),T),B,y<0);let Re=(ie,he,B)=>Array.from({length:13},(K,T)=>Q(Jn(ie,he,T/12),B));if(E(Re(-1.1,1.77,0),.032,c),E(Re(-.926,1.21,.99),.016,u),E([[y*.82,.824,-.76],[y*.987,.906,-.671],[y*1.04,.932,-.675]],.027,u),S(y*1.055,.95,-.675,.152,.066,.094,c),S(y*1.055,.946,-.623,.131,.054,.049,u),E([[y*.905,.165,-.99],[y*.932,.135,-.61],[y*.946,.129,.45],[y*.976,.161,.985]],.042,u),r){E([[y*.952,.79,-.826],[y*.95,.68,-.813],[y*.918,.283,-.78],[y*.9,.223,-.61],[y*.913,.227,.28],[y*.945,.3,.49],[y*.955,.54,.572],[y*.965,.815,.576]],.005,f),S(y*.959,.726,.36,.017,.024,.094,u);let ie=(he,B)=>{let K=.669+he*.219;return[y*(O(K)+.014-.008*B),.642+.048*he-B*(.284+.065*he),K+.025*B]};L(6,2,ie,u,y<0);for(let he=0;he<4;he++)E([ie(.09,he*.192+.21),ie(.89,he*.192+.18)],.012,f);E([ie(0,0),ie(.65,0),ie(1,0),ie(.99,.52),ie(.99,.99)],.014,c),E([-.95,-1.25,-1.65,-2.05,-2.18].map(he=>{let[B,K]=J(he,y*(.615-.07*(he+1)));return[B,K+.004,he]}),.003,u),L(22,4,(he,B)=>{let K=-2.17+he*1.12,[T,_]=J(K,y*(.328+he*.153+B*.094));return[T,_+Math.sin(he*Kt)*Math.sin(B*Kt)*.024+.001,K]},c,y<0)}}function j(y,ae,te,q=0){let Q=y<0?-2.25:2.22,Re=1-ae*ae,ie=y>0?.042*Math.exp(-((te-.425)**2)/.003)-.044*Math.exp(-((te-.648)**2)/.008):.032*Math.sin(te*12);return[ae*O(Q),te,Q+y*(Re*(.074+ie)+q)]}for(let y of[-1,1]){L(r?32:12,r?18:6,(te,q)=>{let Q=te*2-1;return j(y,Q,Jn(.156,oe(y<0?-2.25:2.22,Math.min(1,Math.abs(Q)/.904)),q))},c,y<0),L(r?24:12,1,(te,q)=>{let Q=te*2-1;return j(y,Q,oe(y<0?-2.25:2.22,Math.min(1,Math.abs(Q)/.904)),q*-.11*(1-Q*Q))},c,y<0);let ae=(te,q,Q,Re,ie,he)=>L(r?32:12,r?6:2,(B,K)=>j(y,(B*2-1)*Jn(te,q,K),Q+K*Re,ie),he,y<0);ae(.983,.999,.122,.054,.03,u),L(r?24:12,1,(te,q)=>j(y,(te*2-1)*.988,.124,.03-.21*q),u,y>0);for(let te of[-1,1]){let q=y===1?2.22:-2.25;E([[te*O(q)*.976,.146,q+y*.023],[te*O(q-y*.17)*.947,.139,q-y*.175],[te*O(q-y*.36)*.975,.136,q-y*.356]],.03,u)}if(y<0){ae(.907,.796,.209,s?.128:.213,.014,f);for(let te of[-1,1])E([[te*.81,.187,-2.27],[te*.701,.19,-2.303],[te*.538,.21,-2.325],[te*.466,.341,-2.302],[te*.41,.423,-2.295]],.026,c),E([[te*.759,.245,-2.28],[te*.74,.349,-2.283],[te*.702,.428,-2.275]],.017,u);if(r)for(let te=0;te<4;te++)ae(.78,.78,.235+te*.028,.009,.017,u)}else if(ae(.969,.78,.159,.248,.021,f),ae(.607,.477,.168,.192,.032,u),ae(.462,.398,.161,.173,.04,f),ae(.345,.289,.422,.147,.019,u),ae(.98,.974,.744,.027,.014,u),ae(.948,.984,.568,.19,.015,f),ae(.95,.95,.684,.017,.024,p),r){for(let te of[-1,1]){for(let q=0;q<4;q++){let Q=.347+q*.025;L(8,1,(Re,ie)=>j(1,te*(.628+Re*(.24+q*.014)),Q+.021*Re+ie*.013,.023+ie*.008),u,te<0)}E([j(1,te*.36,.172,.051),j(1,te*.65,.179,.048),j(1,te*.89,.218,.04)],.005,d)}for(let te of[-3,-2,-1,1,2,3])M(te*.106,.199,2.27,.018,.155,.2,u).rotation.x=.26;b=Or(384,94,()=>{}),C(),I(new At(.51,.126),new rt({map:b})).position.set(0,.499,2.332)}for(let te of[-1,1]){let q=(Q,Re,ie)=>E(Q.map(([he,B,K])=>j(y,te*he,B,K)),Re,ie);if(y===1){if(q([[.28,.71,.023],[.78,.702,.027],[.969,.729,.026],[1.112,.752,-.049],[1.158,.792,-.238]],.018,p),q([[.425,.459,.045],[.738,.459,.046],[.948,.52,.028],[1.096,.588,-.043]],.013,u),q([[.75,.308,.038],[.92,.351,.031],[1.005,.381,.001]],.011,p),q([[.56,.625,.034],[.838,.635,.031],[.95,.678,.031]],.01,p),r)for(let Q=0;Q<6;Q++){let Re=.449+.057*Q;q([[Re,.658,.028],[Re+.026,.68,.028]],.008,p)}if(q([[.57,.607,.018],[.69,.607,.018]],.012,w),!s&&r)for(let Q of[.544,.68])U(te*Q,.259,2.255,.062,.129,d,l,"z"),U(te*Q,.259,2.298,.052,.045,f,l,"z")}else{let Q=[[.46,.501,.008],[.84,.517,.009],[1.035,.575,-.07],[1.106,.655,-.219]];q(Q,.069,u),q(Q.map(([Re,ie,he])=>[Re,ie+.021,he+.058]),.017,m),q([[.665,.485,.08],[.927,.487,.065],[1.033,.538,-.015]],.012,m)}}}if(E([[-.925,.866,2.14],[-.72,.865,2.248],[0,.88,2.29],[.72,.865,2.248],[.925,.866,2.14]],.021,u),r){for(let y of[-1,1]){let ae=[[y*.09,.645,2.269],[0,.601,2.27],[0,.641,2.275],[y*.082,.663,2.272]];E(ae,.008,d),E([[y*.57,.892,1.58],[y*.737,.877,1.86],[y*.771,.857,2.12]],.004,u)}for(let y=0;y<3;y++)E([[-.674,.979-y*.022,1.468+y*.069],[0,1.026-y*.024,1.468+y*.069],[.674,.979-y*.022,1.468+y*.069]],.009,u)}if(M(0,.211,0,1.55,.186,4.36,h),n){for(let y of[-.57,.57])M(y,1,1.919,.042,.28,.099,u).rotation.x=.28;M(0,1.15,1.946,1.93,.047,.245,u).rotation.x=-.14}let pe=null,ge=new Et;if(l.add(ge),ge.position.set(-.39,.68,-.414),ge.rotation.x=-.23,r){for(let q of[-1,1]){S(q*.399,.718,.416,.242,.442,.119,h).rotation.x=.173,S(q*.39,.433,.168,.251,.116,.331,u);for(let Q of[-1,1])S(q*.4+Q*.167,.734,.343,.066,.274,.094,u);M(q*.836,.568,.03,.118,.41,1.85,h)}L(24,8,(q,Q)=>{let Re=2*q-1;return[.844*Re,.835+.023*Math.cos(Re*2.7)+.015*Math.sin(Q*Kt),-1.024+.485*Q+.077*Re*Re]},h,!0);for(let q of[-1,1])E([[q*.824,.812,-.924],[q*.749,.978,-.648],[q*.653,1.179,-.236],[q*.627,1.245,.085]],.038,h),E([[q*.813,.835,-.943],[q*.811,.851,-.596],[q*.811,.851,.075],[q*.827,.893,.72]],.043,u),E([[q*.82,.811,-.882],[q*.788,.773,-.39],[q*.786,.782,.195]],.012,d),M(q*.783,.662,-.042,.131,.32,1.78,h),M(q*.682,.701,-.523,.295,.246,.21,u);M(0,.692,-.697,1.618,.298,.344,h),M(-.681,.723,-.505,.294,.206,.219,u),E([[-.782,.82,-.466],[-.335,.83,-.519],[0,.823,-.517],[.373,.827,-.515],[.797,.814,-.455]],.006,c);for(let q=0;q<5;q++)M(.365,.798-.014*q,-.512,.73,.006,.02,u);M(.341,.718,-.501,.783,.009,.021,d);for(let q of[-1,1])M(-.39+q*.202,.76,-.501,.036,.155,.06,u).rotation.z=-q*.18,M(-.39+q*.127,.735,-.451,.041,.123,.018,d).rotation.z=-q*.18;E([[-.625,.811,-.498],[-.543,.869,-.478],[-.39,.906,-.476],[-.228,.869,-.478],[-.163,.818,-.498]],.035,h),M(-.39,.761,-.516,.41,.175,.057,f);let y=Or(640,216,()=>{}),ae=I(new At(.389,.142),new rt({map:y,toneMapped:!1}));ae.position.set(-.39,.773,-.467),ae.rotation.x=-.125;let te="";pe=q=>{let Q=Math.round(q.speed*3.6),Re=q.reverse?"R":q.gear,ie=Math.floor(30*q.rpm/i.redline),he=[Q,Re,ie].join("/");if(he===te)return;te=he;let B=y.image.getContext("2d");B.fillStyle="#061017",B.fillRect(0,0,640,216);for(let K=0;K<30;K++)B.fillStyle=K>=ie?"#27333c":K>24?"#ff4924":"#afff37",B.fillRect(24+20*K,14,15,10+K*.55);B.textAlign="center",B.fillStyle="#f4faff",B.font="italic bold 109px sans-serif",B.fillText(Q,292,130),B.fillStyle="#b8ff42",B.font="bold 83px sans-serif",B.fillText(Re,424,134),B.fillStyle="#b1c9d2",B.font="bold 24px sans-serif",B.fillText("KM/H",292,161),B.font="bold 20px sans-serif",B.fillText("ZUPI",108,116),B.fillText(i.name,531,184),y.needsUpdate=!0},M(0,.48,-.133,.182,.145,.975,h),I(new Sr(.164,.019,8,40),u,ge),M(0,0,0,.298,.035,.02,d,ge),M(0,.165,0,.027,.039,.043,c,ge);for(let q of[-1,1])M(q*.093,.001,.012,.06,.044,.019,f,ge);M(0,-.077,0,.038,.15,.02,d,ge),U(0,0,.017,.066,.04,h,ge,"z")}let ve=r?op({spec:i,canvasMap:Or,strip:L,block:M,line:E,shell:l,hood:J,ridge:Y,belt:O,fascia:j,paint:c,chrome:d,trim:u,black:f,batch:Cc}):null;ve&&(ve.wing.visible=!n);let Z=r?sp({mesh:I,line:E,block:M,canvasMap:Or,steering:ge,shell:l,carbon:ve.carbon,chrome:d,trim:u,black:f,paint:c}):null;r&&Cc(ge);let re=r?ap(Or):null,xe=r?ip():h,Ue=[];for(let y of[-1,1])for(let ae of[-1,1]){let te=new Et,q=new Et;o.add(te),te.add(q),te.position.set(y*.849,-.36,ae*1.38);let Q=[[.244,-.12],[.323,-.122],[.352,-.102],[.358,-.083],[.358,.083],[.352,.102],[.323,.122],[.259,.125],[.244,.113],[.244,-.12]],Re=I(new _s(Q.map(([ie,he])=>new ce(ie,he)),r?44:16),xe,q);if(Re.rotation.z=-Kt/2,U(0,0,0,.255,.19,f,q,"x",r?32:12),r){for(let[B,K,T,_]of[[.244,.014,.124,P],[.21,.006,.085,u],[.308,.004,.123,u],[.276,.004,.125,f]]){let N=I(new Sr(B,K,5,40),_,q);N.position.x=y*T,N.rotation.y=Kt/2}U(y*.099,0,0,.198,.013,g,q);let ie=I(new vs(.258,.338,48),re.side,q);ie.rotation.y=y*Kt/2,ie.position.x=y*.128;let he=I(new Di(.196,40),re.disc,q);he.rotation.y=y*Kt/2,he.position.x=y*.106,U(y*.122,0,0,.063,.043,u,q);for(let B=0;B<5;B++){let K=Kt*2*B/5;U(y*.15,.039*Math.sin(K),.039*Math.cos(K),.007,.01,d,q,"x",6);for(let T of[-1,1]){let _=M(y*.123,.142*Math.sin(K+T*.143),.142*Math.cos(K+T*.143),.031,.025,.201,P,q);_.rotation.x=-K-T*.257}}M(y*.105,.042,.163,.038,.158,.068,A,te).rotation.x=.26}else U(y*.115,0,0,.19,.021,d,q,"x",10);Cc(q),Ue.push({pivot:te,spin:q,front:ae})}let Le=[];if(r)for(let y of[-1,1]){let ae=new No("#d5eaff",0,72,.4,.6,1.3);ae.position.set(y*.68,-.125,-2.36),ae.target.position.set(y*1.55,-1.7,-32),a.add(ae,ae.target),Le.push(ae)}let Je=Or(128,256,(y,ae,te)=>{let q=y.createImageData(ae,te);for(let Q=0;Q<ae*te;Q++){let Re=(Q%ae-ae/2)*3.2/ae,ie=(Math.floor(Q/ae)-te/2)*5.82/te,he=Math.hypot(Math.max(0,Math.abs(Re)-.59),Math.max(0,Math.abs(ie)-1.81)),B=Math.hypot(Math.abs(Re)-.844,Math.abs(ie)-1.38);q.data[Q*4+3]=255*Math.max(.94*Math.exp(-2.51*he*he),.97*Math.exp(-26*B*B))}y.putImageData(q,0,0)}),it=I(new At(3.2,5.82),new rt({map:Je,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),o);if(it.geometry.rotateX(-Kt/2),it.receiveShadow=it.castShadow=!1,it.position.y=-.693,Cc(l),t){let y=[];l.traverse(te=>{if(!te.isMesh)return;let q=te.geometry.clone(),Q=[],Re=te.material.color;for(let ie=0;ie<q.attributes.position.count;ie++)Q.push(Re.r,Re.g,Re.b);q.setAttribute("color",new Fe(Q,3)),y.push(q)});let ae=Oi(y);for(let te of[...l.children])te.geometry?.dispose(),l.remove(te);y.forEach(te=>te.dispose()),I(ae,new Yt({vertexColors:!0,side:ot}))}return{root:o,body:a,paint:c,glass:x,rear:p,head:m,back:w,beams:Le,steering:ge,wheels:Ue,kit:ve,caliper:A,cabin:Z,rims:P,setPlate:C,update(y,ae,te){Z?.update(y,ae),pe&&(y.interior||!pe.initialized)&&(pe(y),pe.initialized=!0),o.position.set(y.x,y.y,y.z),o.rotation.y=y.yaw,a.rotation.x=y.pitch,a.rotation.z=y.roll,ge.rotation.z=y.steer*2.7;let q=y.wheelOffsets||[-.36,-.36,-.36,-.36];it.position.y=q.reduce((Q,Re)=>Q+Re)/4-.311,it.rotation.x=y.slopeF||0,it.rotation.z=y.slopeR||0,it.visible=!y.air,Ue.forEach((Q,Re)=>{Q.pivot.position.y=q[Re],Q.pivot.rotation.y=Q.front===-1?y.steer:0,Q.spin.rotation.x-=(y.reverse?-1:1)*y.speed*ae/.358}),m.emissiveIntensity=te?3:.66,Le.forEach(Q=>Q.intensity=te?94:0),p.emissiveIntensity=y.braking?3:.66,w.emissiveIntensity=y.reverse?2:0},dispose(){o.traverse(y=>{y.geometry?.dispose(),y.material&&(y.material.map?.isRenderTargetTexture||y.material.map?.dispose(),y.material.dispose())})}}}var Rc=i=>"Piloto "+String(i).padStart(2,"0");function hp(i,e,{el:t,button:n,closeMenu:s,blocked:r}){let o=h=>t("h2",h,e),a=h=>t("p",h,e),l=()=>t("div",null,e,"roomLine"),c=(h,u,d,f=!1)=>n(h,u,d,f);if(t("small","HORIZON    /    ONLINE     \u2022     2\u20138 PILOTOS",e,"roomEyebrow"),i.phase==="idle"){if(o("Conduce con amigos"),r){a("Termina la contrarreloj individual antes de entrar en una sala.");return}if(!window.horizonPeer){a("Las salas se abren desde el cat\xE1logo de ZUPI. Este archivo conserva el modo individual."),location.protocol!=="file:"&&c("Abrir en ZUPI",e,()=>location.assign("/play.html?play=zupi-horizon&start=1"),!0);return}a("Conducci\xF3n libre y siete carreras sin contacto. El anfitri\xF3n acepta a cada piloto y elige cu\xE1ndo salir. Los resultados se quedan en la sala.");let h=l();c("Crear sala privada",h,()=>i.connect(),!0).id="hostRoom";let u=l(),d=t("input",null,u,"roomInput");d.type="text",d.placeholder="C\xD3DIGO",d.autocomplete="off",d.spellcheck=!1,d.maxLength=6,d.value=i.lastPin,d.setAttribute("aria-label","C\xF3digo de sala"),d.oninput=()=>{d.value=d.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6)};let f=()=>i.connect(d.value.trim().toUpperCase());d.onkeydown=g=>{g.key==="Enter"&&(g.preventDefault(),f())},c("Unirme",u,f).id="joinRoom",i.message&&(t("p",i.message,e,"roomNotice").role="status"),a("Solo con personas de confianza. WebRTC y PeerJS usan datos de conexi\xF3n como la IP. Sin chat, c\xE1mara ni micr\xF3fono. Tu partida individual se conserva aparte.")}else if(!i.active)o(i.message),i.phase==="asking"&&a("Dile al anfitri\xF3n tu identificador de solicitud \xB7 "+i.tag),c("Cancelar",e,()=>i.leave());else{o(i.host?"Tu sala privada":"Sala privada");let h=l();t("b",i.pin,h,"roomPin").id="roomCode";let u=c("Copiar c\xF3digo",h,async()=>{try{await navigator.clipboard.writeText(i.pin),u.textContent="Copiado"}catch{u.textContent="C\xF3digo \xB7 "+i.pin}});for(let[x,m]of i.pending){let p=l();t("strong","Solicitud \xB7 "+m.tag,p),c("Aceptar",p,()=>i.decide(x,!0),!0).classList.add("allowDriver"),c("Rechazar",p,()=>i.decide(x,!1))}let d=i.event?.name||"Conducci\xF3n libre";a(d+"  \xB7  "+i.total+"/8  \xB7  "+Rc(i.id)+(i.host?"  \xB7  Anfitri\xF3n":""));let f=t("div",null,e,"roomRoster");for(let[x,m]of wc(i.board).entries()){let p=t("div",null,f,"roomDriver");t("i",null,p).style.backgroundColor=m.a[1],t("b",(i.event?x+1+"\xBA  ":"")+Rc(m.id)+(m.id===i.id?" \xB7 T\xFA":""),p),t("span",m.finish!=null?m.finish.toFixed(2)+" s":wn.find(w=>w.id===m.a[0]).name,p),i.host&&m.id!==1&&c("Expulsar",p,()=>i.kick(m.id))}let g=l();if(c("Conducir",g,s,!0).id="driveRoom",c(i.host?"Cerrar sala":"Salir de la sala",g,()=>i.leave()).id="leaveRoom",i.host)if(i.event)c("Terminar carrera y volver al paseo",e,()=>i.launch(null));else if(i.total>1&&!i.pending.size){let x=l(),m=t("select",null,x);m.setAttribute("aria-label","Recorrido online");for(let p of ji)t("option",p.name,m).value=p.id;c("Iniciar carrera",x,()=>i.launch(ji.find(p=>p.id===m.value)),!0).id="raceRoom"}else a("Comparte el c\xF3digo y acepta a tus amigos para iniciar una carrera.");else a("El anfitri\xF3n controla el clima y la salida. El reloj sigue en marcha al abrir el men\xFA.")}}function up(i){let e=new Map;function t(o){let a=e.get(o);a&&(i.remove(a.car.root),a.label.material.map.dispose(),a.car.dispose(),e.delete(o))}function n(o,a){for(let l of e.keys())o.some(c=>c.id===l)||t(l);for(let{id:l,a:c}of o){if(l===a)continue;let h=e.get(l);if(!h){let u=Br(wn.find(g=>g.id===c[0]),c[1],!0),d=xn(256,56,(g,x,m)=>{g.fillStyle="#061322df",g.fillRect(0,0,x,m),g.fillStyle="#63e4ff",g.fillRect(0,0,9,m),g.fillStyle="white",g.font="800 32px sans-serif",g.textAlign="center",g.fillText(Rc(l).toUpperCase(),132,40)}),f=new yo(new gr({map:d,transparent:!0,depthWrite:!1,toneMapped:!1}));f.position.y=1.38,u.root.add(f),i.add(u.root),u.root.name="online-"+l,e.set(l,h={car:u,label:f,actual:c.slice(),target:c})}h.target=c}}function s(o,a){for(let{car:l,label:c,actual:h,target:u}of e.values()){let f=Math.hypot(u[2]-h[2],u[4]-h[4])>14?1:1-Math.exp(-16*o);for(let m=2;m<=9;m++){let p=u[m]-h[m];h[m]+=f*(m===5?Math.atan2(Math.sin(p),Math.cos(p)):p)}let g=Math.hypot(h[2]-a.x,h[4]-a.z);if(l.root.visible=g<370&&g>1.8,!l.root.visible)continue;let x=Math.max(1.38,Math.min(7,g*.115));c.scale.set(x,x*.219,1),c.visible=g<145,l.update({x:h[2],y:h[3],z:h[4],yaw:h[5],pitch:h[6],roll:h[7],steer:h[8],speed:h[9],braking:!!u[10]},o,!!u[11])}}function r(o,a,l){for(let[c,{target:h}]of e)o.fillStyle="#56eaff",o.strokeStyle="#082630",o.lineWidth=2/l,o.beginPath(),o.arc(h[2],h[4],5/l,0,2*Math.PI),o.fill(),o.stroke(),a&&(o.font="bold "+15/l+"px Arial",o.fillText(Rc(c),h[2]+8/l,h[4]-6/l))}return{sync:n,update:s,map:r,clear(){for(let o of[...e.keys()])t(o)}}}function dp(){let i=100,e=100,t=0,n=0,s=0,r=0;function o(a,l,c){let h=Math.min(100,Math.max(55,Math.round((Number(l.renderScale)||1)*100))),u=Number(l.adaptiveFps),d=l.cinematic&&l.quality!=="low"&&[30,60,120,144].includes(u)?u:0;if((e!==h||t!==d)&&(e=i=h,t=d,n=s=r=0),!c||!t||a<=0||a>.25||!Number.isFinite(a))return n=s=r=0,(c?i:e)/100;if(n+=a,s++,n>=1){let f=s/n;f<t*.91?(i=Math.max(55,i-(f<t*.7?10:5)),r=0):f>=t*.985?++r>=4&&(i=Math.min(e,i+5),r=0):r=0,n=s=0}return i/100}return{sample:o}}var Fn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},my=new Ss(-1,1,1,-1,0,1),vu=class extends nt{constructor(){super(),this.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Fe([0,2,0,0,2,0],2))}},gy=new vu,yi=class{constructor(e){this._mesh=new et(gy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,my)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var xy=`
varying vec2 vUv;
uniform sampler2D hdr,depthMap;
uniform vec2 pixel,clipRange;
uniform float motion,acuity,occlusion,flare,aspect,bloom;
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
 // Peripheral speed blur. Keep the vehicle, instruments and distant skyline sharp.
 if(motion>.001){
   vec2 offset=vUv-vec2(.5,.67);
   float side=smoothstep(.16,.38,abs(offset.x))*smoothstep(-.09,.24,-offset.y);
   if(side>.001){
     vec2 stride=offset*(side*.012*motion);
     vec3 blur=vec3(0.);
     for(int i=1;i<=3;i++)blur+=texture2D(hdr,vUv+stride*float(i)).rgb+texture2D(hdr,vUv-stride*float(i)).rgb;
     c=mix(c,blur/6.,side*motion*.88);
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
}`;function fp(i){let e=i.extensions.has("EXT_color_buffer_float"),t=new ce,n=new D,s=new D,r={hdr:{value:null},depthMap:{value:null},pixel:{value:new ce},clipRange:{value:new ce},aspect:{value:1},motion:{value:0},acuity:{value:.55},flare:{value:0},occlusion:{value:1},bloom:{value:0},solar:{value:new ce},tint:{value:new Ie}},o=null,a=new St({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:xy}),l=new yi(a);function c(){o&&(o.dispose(),o=null,r.hdr.value=r.depthMap.value=null)}function h(u,d,f,g,x,m=0){let p=u.scene;i.getDrawingBufferSize(t);let w=Math.min(1,Math.max(.55,Number(x)||1)),b=Math.max(1,Math.round(t.x*w)),v=Math.max(1,Math.round(t.y*w));o||(o=new kt(b,v,{type:e?Sn:Nn,depthTexture:new ps(b,v,gi)}),r.hdr.value=o.texture,r.depthMap.value=o.depthTexture),(o.width!==b||o.height!==v)&&o.setSize(b,v),r.pixel.value.set(1/b,1/v),r.aspect.value=d.aspect,r.clipRange.value.set(d.near,d.far),r.motion.value=f.motionBlur?gn.smoothstep(m,11,45):0,r.acuity.value=f.detailStrength??.58,r.occlusion.value=f.contactShadows?1:0,r.bloom.value=f.bloom?1:0;let C=u.sun;n.subVectors(C.position,C.target.position).normalize(),r.tint.value.copy(C.color),d.updateMatrixWorld(),s.copy(d.position).addScaledVector(n,300).project(d),r.solar.value.set(s.x*.5+.5,s.y*.5+.5),r.flare.value=f.sunRays&&s.z<1&&Math.abs(s.x)<1.07&&Math.abs(s.y)<1.07?gn.smoothstep(n.y,0,.14)*(1-g.wet*.9):0;try{i.setRenderTarget(o),i.render(p,d)}finally{i.setRenderTarget(null)}l.render(i)}return{render:h,release:c,dispose(){c(),a.dispose(),l.dispose()}}}function _y(){let i=Gt(981),e=xn(256,256,(t,n,s)=>{let r=t.createImageData(n,s),o=Float32Array.from({length:n*s},()=>i()**1.8),a=(l,c)=>o[(l&255)+256*(c&255)];for(let l=0;l<n*s;l++){let c=l%n,h=l>>8;r.data.set([128+121*(a(c-1,h)-a(c+1,h)),128+121*(a(c,h-1)-a(c,h+1)),55+197*o[l],255],4*l)}t.putImageData(r,0,0)});return e.colorSpace=Tn,e}function pp(i,e){let t=_y(),n={sunDir:{value:new D},darkness:{value:0},lampMap:{value:null},wetLevel:{value:0},elapsed:{value:0},grit:{value:t},raceGrid:{value:jf()},pools:{value:e},mirrorFrame:{value:null},mirrorVP:{value:new ut},mirrorOn:{value:0},plane:{value:new Pt(0,1,0,0)}};return i.onBeforeCompile=s=>{Object.assign(s.uniforms,n),s.vertexShader=`varying vec3 pavement;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pavement=(modelMatrix*vec4(position,1.)).xyz;`),s.fragmentShader=`
   varying vec3 pavement;
   uniform sampler2D grit,pools,mirrorFrame,lampMap,raceGrid;uniform float darkness; uniform vec3 sunDir;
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

   `).replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(roughnessFactor+.23*grain+(weather-.5)*.31-puddle*.31-.094*roll-.071*inlay.b+.073*stripe,.085,.93);
   `).replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    vec2 bump=(chips.xy-.5)*(.143-.118*puddle)*detailFade;
    normal=normalize(normal+mat3(viewMatrix)*vec3(bump.x,0.,bump.y));
   `).replace("#include <opaque_fragment>",`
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
   `)},{u:n,dispose(){t.dispose(),n.raceGrid.value.dispose()}}}function mp(){let i=new Nt,e=new D,t=new D,n=new D,s=new yn,r=new ut,o,a=-10;function l(c,h,u,d,f,g,x){let m=h.surface.u;if(m.mirrorOn.value=0,g==="low"||f<.06)return;let p=g==="medium"?480:g==="high"?704:960,w=Math.min(1536,Math.max(1,Math.round(p/u.aspect)));if(o||(o=new kt(p,w)),(o.width!==p||o.height!==w)&&(o.setSize(p,w),a=-10),x-a>=(g==="medium"?.045:.023)||x<a){a=x;let{x:b,z:v}=d,C=Qt(b,v);n.set(Qt(b-1,v)-Qt(b+1,v),2,Qt(b,v-1)-Qt(b,v+1)).normalize(),s.setFromNormalAndCoplanarPoint(n,t.set(b,C,v)),m.plane.value.set(n.x,n.y,n.z,s.constant),u.updateMatrixWorld(),i.position.copy(u.position).addScaledVector(n,-2*s.distanceToPoint(u.position)),u.getWorldDirection(e).reflect(n),i.up.set(0,1,0).applyQuaternion(u.quaternion).reflect(n),i.lookAt(t.copy(i.position).add(e)),i.projectionMatrix.copy(u.projectionMatrix),i.projectionMatrix.elements[0]*=.89,i.projectionMatrix.elements[5]*=.89,i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.updateMatrixWorld(),r.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),m.mirrorVP.value.copy(r);let P=c.getRenderTarget(),A=c.shadowMap.autoUpdate,I=h.ground.map(M=>M.visible);try{h.ground.forEach(M=>M.visible=!1),c.shadowMap.autoUpdate=!1,c.setRenderTarget(o),c.render(h.scene,i)}finally{h.ground.forEach((M,S)=>M.visible=I[S]),c.setRenderTarget(P),c.shadowMap.autoUpdate=A}}m.mirrorFrame.value=o.texture,m.mirrorOn.value=gn.smoothstep(f,.055,.92)}return{update:l,dispose(){o?.dispose()}}}function vy(i,e,t){i.customProgramCacheKey=()=>t?"horizon-window-v5":"horizon-varnish-v5",i.onBeforeCompile=n=>{Object.assign(n.uniforms,{localSky:e.sky,localWeight:e.weight,coatGrain:e.detail,coatRain:e.rain}),n.vertexShader=`varying vec3 panelPosition;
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
     float strength=localWeight*clear*${t?"(.42+.40*fres)":"(.15+.55*fres)"};
     float fleck=(finish.b-.5)*fade*clear;
     outgoingLight*=1.+fleck*.38;
     outgoingLight=outgoingLight*(1.-strength*.7)+nearColour*strength*1.3;
     outgoingLight+=nearColour*(.27*bead+max(.0,facet.y)*1.8);
     outgoingLight*=1.-.39*max(.0,-facet.y);
    }
    #include <opaque_fragment>
  `)}}function gp(){let i={value:null},e={value:null},t={value:0},n={value:0},s,r,o,a=!1,l=0,c=0,h=1/0,u=1/0,d=-1;function f(g,x,m,p,w,b,v,C){if(n.value=0,w.quality==="low"||!w.reflections||p.interior)return;e.value??(e.value=np()),t.value=v.wet;let P=w.quality==="medium"?96:w.quality==="high"?144:224;if((!s||s.width!==P)&&(s?.dispose(),s=new fr(P,{generateMipmaps:!1,minFilter:en}),r=new dr(.32,750,s),r.coordinateSystem=g.coordinateSystem,r.updateCoordinateSystem(),i.value=s.texture,h=1/0,a=!1,l=0),o!==m){o=m;for(let M of[m.paint,m.glass])vy(M,{sky:i,weight:n,detail:e,rain:t},M===m.glass),M.needsUpdate=!0}let A=Math.hypot(p.x-h,p.z-u),I=v.hour+v.wet*5;if(l!==0||A>22||b>=c&&(A>1.3||Math.abs(d-I)>.08||b-c>1.35)){let M=C&&(!a||A>22);A>22&&!M&&(l=0,a=!1),(l===0||M)&&(h=p.x,u=p.z,d=I,r.position.set(p.x,p.y+.37,p.z),r.updateMatrixWorld(!0));let S=g.getRenderTarget(),E=g.shadowMap.autoUpdate,L=x.surface.u.mirrorOn.value;try{m.root.visible=!1,g.shadowMap.autoUpdate=!1,x.surface.u.mirrorOn.value=0,M?(r.update(g,x.scene),l=0):(g.setRenderTarget(s,l),g.render(x.scene,r.children[l]),l=(l+1)%6),l===0&&(a=!0),c=b+(P===96?.13:.028)}finally{g.setRenderTarget(S),m.root.visible=!0,g.shadowMap.autoUpdate=E,x.surface.u.mirrorOn.value=L}}n.value=a?1:0}return{weight:n,update:f,dispose(){e.value?.dispose(),s?.dispose()}}}function xp(){let i=new fs,e=new Nt(36,1,.08,52),t=Gt(878),n=Math.PI*2,s=xn(1024,512,(u,d,f)=>{u.fillStyle="#192733",u.fillRect(0,0,d,f),u.fillStyle="#4b535f",u.fillRect(0,f/2,d,f/2);for(let g=0;g<8;g++)u.fillStyle=g%2?"#ffffff":"#c3dfff",u.fillRect(g*128+7,107,111,25),u.fillRect(g*128+6,176,7,82),u.fillStyle=g%2?"#829ba3":"#eaf9fa",u.fillRect(g*128+16,204,82,5);u.fillStyle="#0c1522",u.fillRect(0,242,d,22)});s.mapping=$i,i.environment=s,i.environmentIntensity=2.1;let r=xn(2048,512,(u,d,f)=>{let g=u.createLinearGradient(0,0,0,f);for(let[x,m]of[[0,"#060c14"],[.46,"#172431"],[.87,"#293948"],[1,"#0e1920"]])g.addColorStop(x,m);u.fillStyle=g,u.fillRect(0,0,d,f);for(let x=0;x<d;x+=16)u.fillStyle="#050d1650",u.fillRect(x,0,6,f),u.fillStyle="#ffffff0a",u.fillRect(x+6,0,2,f);for(let x of[6,246,1778,2018])u.shadowBlur=41,u.shadowColor="#9fd4ff",u.fillStyle="#e6f4ff",u.fillRect(x,44,10,415),u.shadowBlur=0;u.fillStyle="#0a1119",u.fillRect(400,199,1248,189),u.font="italic 1000 116px sans-serif",u.textAlign="center",u.fillStyle="#bbff42",u.fillText("ZUPI",669,323),u.fillStyle="#f0f7ff",u.fillText("HORIZON",1176,323),u.fillStyle="#bdff4a",u.fillRect(0,477,d,5)});r.repeat.set(4,1);let o=xn(512,512,(u,d,f)=>{u.fillStyle="#4e5965",u.fillRect(0,0,d,f);for(let g=0;g<4e4;g++)u.fillStyle=g%2?"#ffffff16":"#0000081d",u.fillRect(t()*512,t()*512,t()*2,1);u.fillStyle="#263340",u.fillRect(0,0,512,2),u.fillRect(0,0,2,512)});o.repeat.set(10,10);function a(u,d,f){let g=new et(u,d);return g.position.y=f,i.add(g),g}let l=new ln(11,11,6.6,112,1,!0);l.scale(-1,1,1),a(l,new rt({map:r,side:ot}),3.18),a(new Di(12,104),new dt({map:o,roughness:.36,metalness:.27}),-.054).rotation.x=-Math.PI/2,a(new ln(3.41,3.44,.089,112),new dt({color:"#3b4651",roughness:.31,metalness:.42}),-.045);for(let[u,d,f,g]of[[3.31,.014,"#c1ff45",.003],[3.22,.004,"#d9e8ef",.003],[4.4,.025,"#e1efff",-.05],[3.1,.19,"#e9f4ff",4.6],[5.3,.056,"#e9f4ff",4.55]])a(new vs(u,u+d,128),new rt({color:f,side:ot}),g).rotation.x=-Math.PI/2;i.background=new Ie("#0a1520"),i.add(new bs("#f0f6ff","#909092",1.25));for(let[u,d,f,g,x]of[[-5,6,-3,"#fff2e4",2.4],[2,3,5,"#c7e9ff",2.7],[3,2,-4,"#deefff",1.15]]){let m=new Ts(g,x);m.position.set(u,d,f),i.add(m)}function c(u,d,f,g){let x=innerWidth,m=innerHeight,p=x/m,w=document.querySelector("#menu").getBoundingClientRect(),b=w.width<x*.7,v=b?x-w.width:x,C=b?m:m-w.height,P=Math.max(6,8.89*m/v,3.36*m/Math.max(1,C)),A=Math.min(P,8);e.fov=360/Math.PI*Math.atan(Math.tan(Math.PI/10)*P/A),e.aspect=p,e.setViewOffset(x,m,b?-w.width/2:0,b?0:w.height/2,x,m),e.position.set(Math.sin(g)*A,.71+A*.17,Math.cos(g)*A),e.lookAt(0,.7,0);let I=d.root.parent;try{i.add(d.root),d.update({...f,x:0,y:.72,z:0,pitch:0,yaw:0,roll:0,steer:0,wheelOffsets:null,slopeF:0,slopeR:0,air:!1,reverse:!1,braking:!1},0,!1),u.render(i,e)}finally{I.add(d.root)}}function h(){i.traverse(u=>{u.geometry?.dispose(),u.material?.map?.dispose(),u.material?.dispose()}),s.dispose()}return{render:c,dispose:h}}var _p={type:"change"},Mu={type:"start"},yp={type:"end"},Pc=new Xi,vp=new yn,yy=Math.cos(70*gn.DEG2RAD),$t=new D,En=2*Math.PI,yt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},yu=1e-6,Ic=class extends Oo{constructor(e,t=null){super(e,t),this.state=yt.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ji.ROTATE,MIDDLE:Ji.DOLLY,RIGHT:Ji.PAN},this.touches={ONE:Ki.ROTATE,TWO:Ki.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new bn,this._lastTargetPosition=new D,this._quat=new bn().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ar,this._sphericalDelta=new Ar,this._scale=1,this._panOffset=new D,this._rotateStart=new ce,this._rotateEnd=new ce,this._rotateDelta=new ce,this._panStart=new ce,this._panEnd=new ce,this._panDelta=new ce,this._dollyStart=new ce,this._dollyEnd=new ce,this._dollyDelta=new ce,this._dollyDirection=new D,this._mouse=new ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=by.bind(this),this._onPointerDown=My.bind(this),this._onPointerUp=Sy.bind(this),this._onContextMenu=Py.bind(this),this._onMouseWheel=Ey.bind(this),this._onKeyDown=Ay.bind(this),this._onTouchStart=Cy.bind(this),this._onTouchMove=Ry.bind(this),this._onMouseDown=Ty.bind(this),this._onMouseMove=wy.bind(this),this._interceptControlDown=Iy.bind(this),this._interceptControlUp=Dy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_p),this.update(),this.state=yt.NONE}update(e=null){let t=this.object.position;$t.copy(t).sub(this.target),$t.applyQuaternion(this._quat),this._spherical.setFromVector3($t),this.autoRotate&&this.state===yt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=En:n>Math.PI&&(n-=En),s<-Math.PI?s+=En:s>Math.PI&&(s-=En),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if($t.setFromSpherical(this._spherical),$t.applyQuaternion(this._quatInverse),t.copy(this.target).add($t),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=$t.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=$t.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Pc.origin.copy(this.object.position),Pc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Pc.direction))<yy?this.object.lookAt(this.target):(vp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Pc.intersectPlane(vp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>yu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>yu||this._lastTargetPosition.distanceToSquared(this.target)>yu?(this.dispatchEvent(_p),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?En/60*this.autoRotateSpeed*e:En/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){$t.setFromMatrixColumn(t,0),$t.multiplyScalar(-e),this._panOffset.add($t)}_panUp(e,t){this.screenSpacePanning===!0?$t.setFromMatrixColumn(t,1):($t.setFromMatrixColumn(t,0),$t.crossVectors(this.object.up,$t)),$t.multiplyScalar(e),this._panOffset.add($t)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;$t.copy(s).sub(this.target);let r=$t.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(En*this._rotateDelta.x/t.clientHeight),this._rotateUp(En*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(En*this._rotateDelta.x/t.clientHeight),this._rotateUp(En*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function My(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function by(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Sy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yp),this.state=yt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ty(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ji.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=yt.DOLLY;break;case Ji.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=yt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=yt.ROTATE}break;case Ji.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=yt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=yt.PAN}break;default:this.state=yt.NONE}this.state!==yt.NONE&&this.dispatchEvent(Mu)}function wy(i){switch(this.state){case yt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case yt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case yt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ey(i){this.enabled===!1||this.enableZoom===!1||this.state!==yt.NONE||(i.preventDefault(),this.dispatchEvent(Mu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(yp))}function Ay(i){this.enabled!==!1&&this._handleKeyDown(i)}function Cy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ki.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=yt.TOUCH_ROTATE;break;case Ki.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=yt.TOUCH_PAN;break;default:this.state=yt.NONE}break;case 2:switch(this.touches.TWO){case Ki.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=yt.TOUCH_DOLLY_PAN;break;case Ki.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=yt.TOUCH_DOLLY_ROTATE;break;default:this.state=yt.NONE}break;default:this.state=yt.NONE}this.state!==yt.NONE&&this.dispatchEvent(Mu)}function Ry(i){switch(this._trackPointer(i),this.state){case yt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case yt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case yt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case yt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=yt.NONE}}function Py(i){this.enabled!==!1&&i.preventDefault()}function Iy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Dy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var zr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Dc=class extends Fn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof St?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ni.clone(e.uniforms),this.material=new St({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new yi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Jo=class extends Fn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Lc=class extends Fn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Uc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ce);this._width=n.width,this._height=n.height,t=new kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Dc(zr),this.copyPass.material.blending=ni,this.clock=new Fo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Jo!==void 0&&(o instanceof Jo?n=!0:o instanceof Lc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Nc=class extends Fn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ie}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Mp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ie(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var kr=class i extends Fn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ce(e.x,e.y):new ce(256,256),this.clearColor=new Ie(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new kt(r,o,{type:Sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new kt(r,o,{type:Sn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new kt(r,o,{type:Sn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Mp;this.highPassUniforms=Ni.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new St({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ce(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ni.clone(zr.uniforms),this.blendMaterial=new St({uniforms:this.copyUniforms,vertexShader:zr.vertexShader,fragmentShader:zr.fragmentShader,blending:ws,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ie,this._oldClearAlpha=1,this._basic=new rt,this._fsQuad=new yi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ce(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new St({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ce(.5,.5)},direction:{value:new ce(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new St({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};kr.BlurDirectionX=new ce(1,0);kr.BlurDirectionY=new ce(0,1);var Ko={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Fc=class extends Fn{constructor(){super(),this.uniforms=Ni.clone(Ko.uniforms),this.material=new Do({name:Ko.name,uniforms:this.uniforms,vertexShader:Ko.vertexShader,fragmentShader:Ko.fragmentShader}),this._fsQuad=new yi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===ht&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Tl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===El?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Cr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Cl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Rl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Al&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var bp=`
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
}`;function Sp(i,e,t,n,s){i.customProgramCacheKey=()=>"ridge-v4-"+s,i.onBeforeCompile=r=>{Object.assign(r.uniforms,{stones:{value:e},skySun:t,raininess:n,farLayer:{value:1-s}}),r.vertexShader=`varying vec3 crag;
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
   #include <opaque_fragment>`)}}function Tp(i,e,t,n){i.material.onBeforeCompile=s=>{Object.assign(s.uniforms,{seaNoise:{value:e},seconds:t,seaNight:n}),s.vertexShader=`varying vec3 seaPoint;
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
   #include <opaque_fragment>`)}}function wp(i,e,t){let n={value:new D(1,.4,.4)},s={value:0},r={value:0},o=new et(new Li(480,40,22),new St({uniforms:{sun:n,time:s,wet:r,clouds:{value:e}},depthWrite:!1,side:nn,vertexShader:`
  varying vec3 ray;
  void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:bp}));o.renderOrder=-20,i.add(o);let a=Ec(134),l=[];for(let c=0;c<2;c++){let h=[],u=[],d=[],f=t?276:640,g=t?7:17;for(let w=0;w<=f;w++){let b=w/f*Math.PI*2,v=Math.sin(b),C=Math.cos(b),P=v*4+c*31,A=C*4,I=gn.smoothstep(C,.94,1),M=(1-I)*((c?32:53)+a(P,A)*45+a(P*4,A*4)*16+a(P*15,A*15)*9+a(P*34,A*34)*4);for(let S=0;S<=g;S++){let E=S/g,L=a(P*5+E,A*5+E),U=287+E*150+L*15+a(P*18,A*18+E*9)*7,O=-92*(1-E)+(M+(27+a(P*2,A*2)*18+a(P*8,A*8)*7)*I)*E+Math.sin(Math.PI*E)*(L*15+a(P*12+E*2,A*12-E*2)*6+a(P*24+E*6,A*24)*2.1);h.push(v*U,O,C*U);let W=new Ie(c?"#4f5c52":"#6d787c").lerp(new Ie("#c7af91"),Math.max(0,L*.63+E-.88));if(d.push(W.r,W.g,W.b),w&&S){let Y=w*(g+1)+S;u.push(Y-g-2,Y-1,Y,Y-g-2,Y,Y-g-1)}}}let x=new nt;x.setAttribute("position",new Fe(h,3)),x.setAttribute("color",new Fe(d,3)),x.setIndex(u),x.computeVertexNormals();let m=new Yt({vertexColors:!0,side:ot,fog:!1,depthWrite:!1});Sp(m,e,n,r,c);let p=new et(x,m);p.renderOrder=-19+c,i.add(p),l.push(p)}return function(h,u,d,f,g){o.position.copy(h.position),n.value.copy(u),s.value=d,r.value=f,l.forEach((x,m)=>{x.position.copy(h.position),x.position.x-=h.position.x*(.025+.038*m),x.position.z-=h.position.z*(.025+.038*m),x.position.y-=h.position.y*.18,x.material.emissive.setRGB(.17,.206,.245).multiplyScalar((g+.037)*(m?.63:1.28)+f*.09)})}}function Ap(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new qn(n);return s.colorSpace=Dt,s.anisotropy=4,s}function Ly(){let i=Gt(113);return Ap(512,256,(e,t,n)=>{for(let s=0;s<78;s++){let r=s/80,o=r*t,a=Math.sin(r*Math.PI)**.64;for(let l of[-1,1]){let c=(.64+i()*.36)*a*119;e.beginPath(),e.moveTo(o,128),e.quadraticCurveTo(o+21,128+l*c*.67,Math.min(t,o+18+c*.5),128+l*c),e.quadraticCurveTo(o+31,128+l*c*.46,o+7,128),e.closePath();let h=69+i()*31,u=23+i()*17,d=e.createLinearGradient(o,128,o+30,128+l*c);d.addColorStop(0,"hsl("+h+",36%,"+u*.61+"%)"),d.addColorStop(.48,"hsl("+h+",39%,"+u+"%)"),d.addColorStop(.85,"hsl("+(h-5)+",46%,"+(u+9)+"%)"),d.addColorStop(1,s%6?"#999348":"#bd9550"),e.fillStyle=d,e.fill()}}e.beginPath(),e.moveTo(0,122),e.lineTo(512,129),e.lineTo(0,135),e.fillStyle="#787538",e.fill()})}function Uy(i,e){let t=Gt(77),n=[],s=[],r=[],o=[],a=e?10:i?14:23,l=e?3:i?5:7;for(let h=0;h<a;h++){let u=h*2.39996,d=h/a,f=2.3+t()*.93,g=.71+t()*.27-d*.19;for(let x=0;x<=l;x++){let m=x/l,p=f*m*(.44+d*.9),w=u+m*.13,b=f*((1.36-d*.77)*m-(.47+d*.67)*m*m);for(let v of[-1,0,1]){let C=v*.56;if(n.push(Math.cos(w)*p-Math.sin(w)*C,b-.31*Math.abs(v)+.05*v,Math.sin(w)*p+Math.cos(w)*C),s.push(m,.5+v*.5),o.push(g,g,g),x>0&&v>-1){let P=n.length/3-1;r.push(P-4,P-3,P,P-4,P,P-1)}}}}let c=new nt;for(let[h,u,d]of[["position",n,3],["uv",s,2],["color",o,3]])c.setAttribute(h,new Fe(u,d));return c.setIndex(r),c.computeVertexNormals(),c}function Ny(i){let e=new ln(.194,.29,1,i?5:9,i?2:8),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getY(n)+.5,r=1+.079*Math.cos(s*25.133)+.28*s**8;t.setXYZ(n,t.getX(n)*r+.38*s**2,s,t.getZ(n)*r)}return e.computeVertexNormals(),e}function Ep(i){return Ap(1024,256,(e,t,n)=>{e.fillStyle=i?"#bbff3c":"#111923",e.fillRect(0,0,t,n);for(let s=0;s<7;s++){e.fillStyle=s%2?"#ffffff19":"#25304924";let r=s*139;e.beginPath(),e.moveTo(r,0),e.lineTo(r+82,0),e.lineTo(r-134,256),e.lineTo(r-213,256),e.fill()}e.fillStyle=i?"#101724":"#bcff40",e.fillRect(0,245,t,11),e.textAlign="center",e.font="italic 1000 135px sans-serif",e.fillText("ZUPI",244,156,334),i||(e.fillStyle="#f9fbff"),e.fillText("HORIZON",701,156,575),e.font="bold 30px sans-serif",e.fillText("C O S T A    D E    \xC1 M B A R      /      0 1",512,213)})}function Cp(i,e){let t=Gt(440),n=[],s={value:0},r=new Map,o=new dt({color:"#29343f",roughness:.5,metalness:.36}),a=new dt({color:"#bcbbb1",metalness:.55,roughness:.35}),l=new rt({color:"#fff4dc"}),c=new Yt({color:"#c6b8a2"}),h=new Yt({color:"#b6f23a"}),u=new rt({map:Ep(!0),side:ot}),d=new rt({map:Ep(!1)}),f=D,g=new f(0,1,0);function x(k,V){r.has(V)||r.set(V,[]),r.get(V).push(k)}function m(k,V,j,pe,ge=j){let ve=new f(...k),Z=new f(...V),re=ve.clone().lerp(Z,.5),xe=Z.sub(ve),Ue=new tn(j,xe.length(),ge);Ue.applyQuaternion(new bn().setFromUnitVectors(g,xe.normalize())),x(Ue.translate(...re.toArray()),pe)}function p(k,V,j,pe,ge,ve,Z){x(new tn(pe,ge,ve).translate(k,V,j),Z)}function w(k,V,j,pe,ge){Vt.push({x:k,y:V,z:j,r:pe,h:ge})}function b(k,V,j){if(Tt(k,V).distance<8.5||n.some(ve=>Math.hypot(ve.x-k,ve.z-V)<6))return;let pe=gt(k,V)-.23,ge=(5.9+t()*4)*j;n.push({x:k,y:pe,z:V,h:ge,scale:j}),w(k,pe,V,.32,ge)}let v=[];function C(k,V,j){let pe=gt(k,V),ge=7.8;p(k,pe+.27,V,.38,1.05,.38,o),m([k,pe,V],[k,pe+ge,V],.125,a),m([k,pe+ge-1.07,V],[k,pe+ge+.35,V-j*1.28],.105,a),m([k,pe+ge+.35,V-j*1.28],[k,pe+ge+.35,V-j*2.53],.126,a),p(k,pe+ge+.31,V-j*2.25,.42,.15,1.23,o),p(k,pe+ge+.224,V-j*2.25,.35,.04,1.05,l),v.push([k,V-j*2.25,pe+ge+.18]),w(k,pe,V,.17,ge)}function P(k,V,j){let pe=gt(k,V);m([k,pe-.2,V],[k,pe+5.73,V],.04,a),w(k,pe,V,.04,5.73);let ge=new At(4.3,.96,12,2);ge.rotateZ(Math.PI/2);let ve=ge.attributes.position;for(let Z=0;Z<ve.count;Z++){let re=(ve.getY(Z)+2.15)/4.3,xe=(ve.getX(Z)+.48)*(.74+.26*Math.sin(Math.PI*re));ve.setXYZ(Z,k+xe*.85,pe+1.4+re*4.3,V+j*xe*.47+.05*Math.sin(re*7))}ge.computeVertexNormals(),x(ge,u)}let A=lt[0].pts,I=-1/0;for(let k=1;k<A.length;k++){let[V,j]=A[k];if(!(V>222||V<-324||j<345||V-I<12)){I=V;for(let pe of[-1,1])pe>0&&Math.abs(V+100)<16||b(V,j+pe*(11+t()*1.25),.88+t()*.27)}}for(let k of[-176,-144,-112,-80,-48,-16,16,48,80,112,144,176]){let V=Tt(k,419);if(V.seg.route===0)for(let j of[-1,1])Tt(k,V.z+j*8.46).distance>7.5&&C(k,V.z+j*8.46,j)}for(let k of[-133,-126,-119,-112,-98,-89,-82,-75,-68,-61]){let V=Tt(k,420).z;for(let j of[-1,1])Tt(k,V+j*8.17).distance>7.32&&P(k,V+j*8.17,j)}let M=lt[4].pts;for(let k=1;k<M.length-1;k+=2){let[V,j]=M[k],[pe,ge]=M[k+1],ve=Math.atan2(ge-j,pe-V);for(let Z of[-1,1])b(V-Math.sin(ve)*Z*10,j+Math.cos(ve)*Z*10,.87+t()*.38)}let S=new rt({map:Ly(),vertexColors:!0,side:ot,alphaTest:.39});function E(k,V){k.onBeforeCompile=j=>{j.uniforms.seconds=s,k===u&&(j.fragmentShader=j.fragmentShader.replace("#include <map_fragment>",tt.map_fragment.replace("vMapUv","(gl_FrontFacing ? vMapUv : vec2(vMapUv.x,1.-vMapUv.y))"))),j.vertexShader=`uniform float seconds;
`+j.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+V)},k.customProgramCacheKey=()=>V}E(S,"transformed.y+=.13*uv.x*uv.x*sin(seconds*2.3+instanceMatrix[3].x+position.z);"),E(u,"transformed.z+=.13*uv.y*sin(position.y*3.1+seconds*3.+position.x*.2);");let L=ep();L.repeat.set(1,4);let U=new Yt({map:L,emissive:"#775538",emissiveMap:L,emissiveIntensity:.42}),O=[!1,!0].map(k=>{let V=[new Dn(Ny(k),U,n.length),new Dn(Uy(e,k),S,n.length)];return V.forEach(j=>{j.castShadow=!k,i.add(j)}),V}),W=new _t;n.forEach(({x:k,y:V,z:j,h:pe,scale:ge},ve)=>{let Z=t()*6.28;W.position.set(k,V,j),W.scale.set(ge,pe,ge),W.rotation.set(0,Z,0),W.updateMatrix(),n[ve].stem=W.matrix.clone(),W.position.set(k+.38*Math.cos(Z)*ge,V+pe,j-.38*Math.sin(Z)*ge),W.scale.setScalar(ge),W.updateMatrix(),n[ve].top=W.matrix.clone()});let Y=1/0,oe=1/0;function J(k){if(!(Math.hypot(k.x-Y,k.z-oe)<8)){Y=k.x,oe=k.z;for(let V of O)for(let j of V)j.count=0;for(let V of n){let j=(V.x-k.x)**2+(V.z-k.z)**2;if(j>(e?260:480)**2)continue;let[pe,ge]=O[j<(e?64:95)**2?0:1];pe.setMatrixAt(pe.count++,V.stem),ge.setMatrixAt(ge.count++,V.top)}for(let V of O)for(let j of V)j.visible=j.count>0,j.instanceMatrix.needsUpdate=!0,j.visible&&j.computeBoundingSphere()}}function fe(k){let V=Tt(k,419).z,j=gt(k,V);for(let pe of[-1,1]){let ge=V+7.82*pe,ve=gt(k,ge);p(k,ve+.46,ge,1.51,1.35,1.27,o),w(k,ve,ge,.83,7.88);for(let Z of[-1,1]){let re=k+Z*.54;if(m([re,ve,ge],[re,j+7.3,ge],.16,a),Z===1)for(let xe=0;xe<6;xe++)m([k+.54*(xe%2?1:-1),j+1+xe,ge],[k+.54*(xe%2?-1:1),j+2+xe,ge],.078,a);pe===1&&m([re,j+6.05,V-7.9],[re,j+6.05,V+7.9],.13,a)}p(k,ve+1,ge,.96,.095,1.3,h)}p(k,j+6.96,V,1.19,1.88,16.3,o);for(let pe of[-1,1]){let ge=new At(9.54,1.85).rotateY(pe*Math.PI/2).translate(k+pe*.61,j+6.96,V);x(ge,d);for(let ve=0;ve<6;ve++)p(k,j+6.2+ve*.29,V+pe*(5.2+ve*.45),1.236,.195,1.04,h)}for(let pe=-6;pe<=6;pe+=2)p(k,j+5.992,V+pe,.6,.078,.53,l)}fe(-54);for(let k of[-143,-127,-77,-61]){let V=390,j=gt(k,V);p(k,j+.01,V,15.8,1.48,10,c);for(let ve of[-1,1])for(let Z of[-1,1]){let re=ve>0?5.8:4.7;m([k+Z*7.61,j,V+ve*4.82],[k+Z*7.61,j+re,V+ve*4.82],.158,o),w(k+Z*7.61,j,V+ve*4.82,.13,re)}for(let ve=0;ve<4;ve++)w(k-6+ve*4,j,V,4.52,1);for(let ve=-3;ve<=3;ve++)p(k+ve*2.35,j+1.24,V+4.72,.064,1.02,.08,a);p(k,j+1.74,V+4.72,15.6,.06,.085,a),p(k,j+1.05,V+4.69,15.65,.53,.095,o);for(let ve=0;ve<4;ve++)p(k,j+.9+ve*.28,V+2.9-ve*1.2,15,.39,1.2,o);let pe=new At(15.8,10.05,14,9);pe.rotateX(-Math.PI/2);let ge=pe.attributes.position;for(let ve=0;ve<ge.count;ve++){let Z=ge.getX(ve)/7.9,re=ge.getZ(ve)/5.025;ge.setY(ve,5.16+.56*re-.78*(1-Z*Z)*(1-.55*re*re))}pe.computeVertexNormals(),x(pe.translate(k,j,V),c)}c.side=ot;for(let[k,V]of r){let j=new et(Oi(V),k);j.castShadow=!0,j.receiveShadow=!0,i.add(j),V.forEach(pe=>pe.dispose())}return{lamps:v,update(k,V,j){J(j),s.value=k,S.color.setScalar(.06+V*.99),U.emissiveIntensity=V*.64,u.color.setScalar(.45+V*.55),l.color.setScalar(.94+2.6*(1-V))},dispose(){for(let k of O)for(let V of k)V.dispose()}}}function Rp(i,e=!1){let t=new rt({vertexColors:!0,map:i,alphaTest:.48,side:ot}),n={value:0};t.onBeforeCompile=l=>{l.uniforms.wind=n,l.vertexShader=`uniform float wind;
`+l.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   transformed.x+=.107*uv.y*uv.y*sin(wind*1.6+position.z*.24+position.x*.57);
`)};let s=Ac(),r=new rt({map:s,transparent:!0,opacity:.83,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});function o(l,c,h){let u=Gt((c*73856093^h*19349663^8241)>>>0),d=[],f=[],g=[],x=[],m=[],p=[];function w(I,M,S,E,L){let U=gt(I,M)-E*.035,O=u()*Math.PI;for(let W=0;W<2;W++){let Y=O+W*Math.PI/2,oe=Math.sin(Y)*S/2,J=Math.cos(Y)*S/2,fe=d.length/3,k=.79+.19*Math.sin(I*1.7+M*2.9);for(let j of[.32,.38,1.14,1.06])L===3?p.push(j*k*.85,j*k*.88,j*k*.41):p.push(j*k*.97,j*k*1.09,j*k*1.04);d.push(I-oe,U,M-J,I+oe,U,M+J,I+oe,U+E,M+J,I-oe,U+E,M-J);for(let j=0;j<4;j++)x.push(0,1,0);let V=L*.25+.002;f.push(V,.001,V+.246,.001,V+.246,.998,V,.998),g.push(fe,fe+1,fe+2,fe,fe+2,fe+3)}if(L!==3){m.push([I,U+E*.035+.064,M,S*.94]);let W={x:I,y:U,z:M,r:L===2?.32:.16,h:E};Vt.push(W),l.userData.trees.push(W)}}l.userData.trees=[];for(let I=0;I<97;I++){let M=(c+u()-.5)*160,S=(h+u()-.5)*160,E=Tt(M,S);if(S>648||S<-650&&M>700&&M<1100&&E.distance<75&&u()<.87||E.distance<E.seg.width*.5+4.6||Math.hypot(M+400,S-180)<72||Math.hypot(M+105,S-428)<72||E.seg.route===4&&E.distance<15||S>345&&E.distance<14||Math.sin(M*.038)+Math.sin(S*.042)<-.28&&u()>.21)continue;let L=u()<.19?2:Math.floor(u()*2),U=6+u()*9;w(M,S,U*(L===2?.32:.89+u()*.38),U,L)}for(let I=0;I<390;I++){let M=(c+u()-.5)*160,S=(h+u()-.5)*160;if(S>659)continue;let E=Tt(M,S),L=E.distance-E.seg.width*.5;if(!(L<1.38||L>17))for(let U=0;U<4;U++)w(M+u()-.5,S+u()-.5,.48+u()*.52,.14+u()*.37,3)}let b=Gt(4213+c*13579+h*271828);for(let I=0;I<(e?480:1700);I++){let M=(c+b()-.5)*160,S=(h+b()-.5)*160;if(S>630||Math.hypot(M+105,S-420)<77)continue;let E=Tt(M,S),L=E.distance-E.seg.width*.5;if(L<1.6||L>11||E.seg.route===4||Math.sin(M*.38+S*.41)<-.45)continue;let U=.27+b()*.58;for(let O=0;O<5;O++)w(M+b()-.5,S+b()-.5,U*(1.3+b()),U*(.48+b()*.48),3)}let v=new nt;v.setAttribute("position",new Fe(d,3)),v.setAttribute("normal",new Fe(x,3)),v.setAttribute("uv",new Fe(f,2)),v.setAttribute("color",new Fe(p,3)),v.setIndex(g);let C=new et(v,t);C.castShadow=!0,l.add(C);let P=new Dn(new At(1,1).rotateX(-Math.PI/2),r,m.length),A=new _t;m.forEach(([I,M,S,E],L)=>{A.position.set(I,M,S),A.scale.set(E,1,E),A.rotation.set(-Math.atan((gt(I,S+1)-gt(I,S-1))*.5),0,Math.atan((gt(I+1,S)-gt(I-1,S))*.5)),A.updateMatrix(),P.setMatrixAt(L,A.matrix)}),l.add(P)}function a(l){for(let c of l.userData.trees){let h=Vt.indexOf(c);h!==-1&&(Vt[h]=Vt[Vt.length-1],Vt.pop())}for(let c of l.children)c.geometry.dispose(),c.isInstancedMesh&&c.dispose()}return{grow:o,release:a,wind:n,shade:s,foliage:t}}function Pp(i,e,t){let n=new rt({map:e,side:ot,alphaTest:.49,vertexColors:!0}),s={value:t?145:316};n.onBeforeCompile=o=>{o.uniforms.radius=s,o.vertexShader=`uniform float radius;
`+o.vertexShader.replace("#include <begin_vertex>",`
  #include <begin_vertex>
  float rangeXZ=length(position.xz-cameraPosition.xz);
  transformed.y-=26.*(1.-smoothstep(radius-54.,radius+22.,rangeXZ)+smoothstep(530.,725.,rangeXZ));
  `)};let r=Gt(282822);for(let o=-4;o<4;o++)for(let a=-4;a<2;a++){let l=[],c=[],h=[],u=[];for(let f=0;f<(t?370:825);f++){let g=(o+r())*500,x=(a+r())*500;if(x>642||Math.sin(g*.027+Math.sin(x*.019))+Math.cos(x*.036-g*.014)<-.12&&r()<.86)continue;let p=Fi(g,x)-2.4;if(p<5&&r()<.7)continue;let w=9+r()*13,b=w*(.28+r()*.32),v=r()<.6?0:.25,C=.42+r()*.46;for(let P=0;P<2;P++){let A=P?b:0,I=P?0:b,M=l.length/3;l.push(g-A,p,x-I,g+A,p,x+I,g+A,p+w,x+I,g-A,p+w,x-I),c.push(v+.002,.001,v+.248,.001,v+.248,.998,v+.002,.998);for(let S of[.26,.29,.88,.99])u.push(S*C*.78,S*C,S*C*.93);h.push(M,M+1,M+2,M,M+2,M+3)}}if(!h.length)continue;let d=new nt;d.setAttribute("position",new Fe(l,3)),d.setAttribute("uv",new Fe(c,2)),d.setAttribute("color",new Fe(u,3)),d.setIndex(h),i.add(new et(d,n))}return(o,a)=>{n.color.setScalar(o),s.value=a?145:316}}function Ip(i){let e=new dt({vertexColors:!0,roughness:.71,side:ot}),t=[],n=[],s=[],r=[];function o(d,f,g,x,m,p=0){d.index&&(d=d.toNonIndexed()),d.deleteAttribute("uv");let w=new Ie(f),b=d.attributes.position.count,v=new Float32Array(3*b);for(let C=0;C<b;C++)w.toArray(v,3*C);d.setAttribute("color",new Ht(v,3)),t.push(d.rotateZ(p).translate(g,x,m))}function a(d=0,f=0,g=0){let x=new et(Oi(t),e);return t.forEach(m=>m.dispose()),t=[],x.position.set(d,f,g),x.castShadow=!0,x.receiveShadow=!0,i.add(x),x}let l="#eeeade",c="#30323a",h="#c84123",u=(d,f,g,x,m,p,w,b=0)=>o(new tn(x,m,p),w,d,f,g,b);for(let[d,f]of[[1150,-1010],[1200,-890],[1245,-760],[1160,-650],[670,-890],[615,-1030],[-1e3,274],[-1130,224],[-1280,212],[-530,-1520],[-430,-1550]]){if(Tt(d,f).distance<35)continue;let g=gt(d,f);o(new ln(1.05,2.1,62,12),l,d,g+29,f),u(d,g+60,f,3.8,3.1,8,l),u(d,g+61.75,f,1.1,.5,1.1,h),Vt.push({x:d,y:g,z:f,h:62,r:2.1}),a(),o(new Li(2,12,8),l,0,0,0);for(let x=0;x<3;x++){let m=x*2*Math.PI/3,p=new gs;p.moveTo(-.5,1),p.lineTo(-1.6,6),p.lineTo(.1,26),p.lineTo(.65,26),p.lineTo(.6,1),o(new br(p),l,0,0,0,m),u(-27*Math.sin(m)+.4*Math.cos(m),27*Math.cos(m)+.4*Math.sin(m),0,.55,2,.15,h,m)}n.push(a(d,g+60,f+4.4))}for(let d of[6,8,10]){let f=lt[d].pts,g;for(let x=2;x<f.length-1;x+=7){let[m,p]=f[x],w=f[x+1][0]-m,b=f[x+1][1]-p,v=13/Math.hypot(w,b),C=m+b*v,P=p-w*v,A=gt(C,P);if(Tt(C,P).distance<11){g=null;continue}o(new ln(.13,.21,11,7),"#644e36",C,A+5,P),u(C,A+9.7,P,3.6,.18,.18,c),Vt.push({x:C,z:P,y:A,r:.21,h:11});for(let I of[-1.52,1.52])if(u(C+I,A+9.96,P,.16,.45,.16,l),g){let M=g.clone();M.x+=I;let S=new D(C+I,A+10.2,P),E=M.clone().lerp(S,.5);E.y-=1.4,o(new ys(new ms(M,E,S),8,.035,3),c,0,0,0)}g=new D(C,A+10.2,P),t.length>48&&a()}t.length&&a()}for(let[d,f,g,x]of[[-13,68,227,h],[175,96,132,"#f5a41c"],[-750,142,-800,"#a92138"],[865,135,-600,h],[1020,155,-390,"#d08c29"],[-1280,116,22,"#157a86"]]){let m=[[1.4,0],[2,2],[5,6],[7,10],[7.6,14],[7.2,17],[5.3,20],[3,21.4],[0,22]].map(p=>new ce(...p));for(let p=0;p<20;p++)o(new _s(m,3,p*Math.PI/10,Math.PI/10),p%4===0?l:x,0,0,0);u(0,-2.5,0,2,1.55,2,"#754433");for(let p of[-1,1])u(p,-1,0,.09,2.6,.07,c);s.push({m:a(d,f,g),x:d,y:f})}for(let d=0;d<11;d++){o(new ln(1.5,.75,1.9,10).scale(4,1,1),l,0,.2,0),u(0,7,0,.16,14,.16,c);for(let f of[-1,1]){let g=new gs;g.moveTo(.25*f,2),g.lineTo(5*f,2.6),g.quadraticCurveTo(2*f,6,.25*f,f>0?14:11),o(new br(g),f>0?l:[h,"#368aa4","#ffb347"][d%3],0,0,0)}r.push(a(-1500+300*d,-.75,795+d%3*62))}return d=>{n.forEach((f,g)=>{f.rotation.z=g+d*(.57+g*.012)}),s.forEach(({m:f,x:g,y:x},m)=>{f.position.x=g+52*Math.sin(m+d*.019),f.position.y=x+5*Math.sin(m+d*.15),f.rotation.y=d*.06}),r.forEach((f,g)=>{f.position.x=-1800+(300+300*g+d*(4+g%4))%3600,f.rotation.z=.043*Math.sin(g+d*1.1),f.position.y=-.74+.11*Math.cos(g+d*1.8)})}}async function Dp(i,e,t){let n=new fs;n.background=new Ie("#accadc"),n.fog=new _o("#accadc",.0013);let s=[],r=t.quality==="low",o=new Uo,[a,l,c,h,u]=await Promise.all(["grass","earth","road","clouds","trees"].map(async B=>{let K=await o.loadAsync("./textures/"+B+".webp");return B!=="clouds"&&(K.colorSpace=Dt),B!=="trees"&&(K.wrapS=K.wrapT=Hn),K.anisotropy=Math.min(B==="trees"?2:r?4:8,i.capabilities.getMaxAnisotropy()),K}));a.repeat.set(29,29);let d=Rp(u,r),f=wp(n,h,r),g=$f();n.environment=g,Vt.length=0;let x=new Ts("#fff0d6",3.3);x.castShadow=!0;let m=["high","ultra","cinema"].includes(t.quality)?2048:1024;x.shadow.mapSize.set(m,m),x.shadow.camera.left=-40,x.shadow.camera.right=40,x.shadow.camera.top=40,x.shadow.camera.bottom=-40,x.shadow.camera.near=1,x.shadow.camera.far=240,x.shadow.normalBias=.026,x.shadow.bias=-2e-4,n.add(x,x.target);let p=new bs("#cfebff","#575539",1.8);n.add(p);let w=7881,b=()=>(w=Math.imul(w,1664525)+1013904223>>>0)/4294967296,v=new Yt({map:a,vertexColors:!0});Qf(v,h,l);let C=new dt({map:c,color:"#dad9da",roughness:.78,metalness:.03}),P=pp(C,h),A=new Yt({map:l,color:"#e3ccb1"}),I=new Yt({color:"#dcd9c9"}),M=new Yt({color:"#ad9b82"});function S(B,K,T,_=0,N=.055){let X=[],ne=[],$=[],Te=0;for(let Se=0;Se<B.length;Se++){let me=B[Math.max(0,Se-1)],Ce=B[Math.min(B.length-1,Se+1)],Xe=Ce[0]-me[0],ze=Ce[1]-me[1],Ee=Math.hypot(Xe,ze)||1;Se&&(Te+=Math.hypot(B[Se][0]-me[0],B[Se][1]-me[1]));for(let We of[-1,1]){let F=B[Se][0]+-ze/Ee*(We*K/2+_),_e=B[Se][1]+Xe/Ee*(We*K/2+_);X.push(F,gt(F,_e)+N,_e),ne.push(We===-1?0:1,Te/21)}if(Se){if((T===I||T===A&&K>11.8)&&E.some(([F,_e])=>Math.hypot((B[Se][0]+me[0])*.5-F,(B[Se][1]+me[1])*.5-_e)<11))continue;let We=(Se-1)*2;$.push(We,We+1,We+2,We+1,We+3,We+2)}}if(!$.length)return;let le=new nt;le.setAttribute("position",new Fe(X,3)),le.setAttribute("uv",new Fe(ne,2)),le.setIndex($),le.computeVertexNormals();let be=new et(le,T);return be.receiveShadow=!0,n.add(be),s.push(be),be}let E=lt.slice(1).flatMap(B=>[B.pts[0],B.pts.at(-1)]);for(let[B,K]of lt.entries()){let T=[];for(let _=1;_<K.pts.length;_++){let N=K.pts[_-1],X=K.pts[_];for(let ne=0;ne<3;ne++)T.push([N[0]+(X[0]-N[0])*ne/3,N[1]+(X[1]-N[1])*ne/3])}if(T.push(K.pts.at(-1)),S(T,K.width+2.6,A,0,.014),S(T,K.width,K.kind==="dirt"?A:C,0,.056+B*.002),K.kind==="asphalt"){S(T,.135,I,-K.width/2+.44,.081),S(T,.135,I,K.width/2-.44,.081);for(let _=0;_<T.length-1;_+=5)S(T.slice(_,_+2),.126,I,0,.083)}}let L=new et(new At(5e3,3500,40,25),new dt({color:"#126e89",roughness:.22,metalness:.57,transparent:!0,opacity:.96}));L.rotation.x=-Math.PI/2,L.position.set(0,-.8,2350),Tp(L,h,P.u.elapsed,P.u.darkness),n.add(L);let U=Cp(n,r),O=Ip(n),W=new Map,Y=document.createElement("canvas");Y.width=1024,Y.height=256;let oe=Y.getContext("2d");oe.fillStyle="black",oe.fillRect(0,0,1024,256);for(let[B,K]of U.lamps){let T=512+B*2.56,_=128+(K-410)*2.56,N=oe.createRadialGradient(T,_,0,T,_,38);N.addColorStop(0,"#ffffff"),N.addColorStop(.4,"#848484"),N.addColorStop(1,"#00000000"),oe.fillStyle=N,oe.fillRect(T-39,_-39,78,78)}let J=new qn(Y);J.flipY=!1,P.u.lampMap.value=J;let fe=new nt;fe.setAttribute("position",new Fe(U.lamps.flatMap(([B,K,T])=>[B,T,K]),3));let k=new bo(fe,new St({transparent:!0,blending:ws,depthWrite:!1,uniforms:{brightness:P.u.darkness},vertexShader:`
    void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(1150./max(1.,-p.z),3.,135.);}`,fragmentShader:`uniform float brightness;void main(){float d=length(gl_PointCoord-.5)*2.;
   gl_FragColor=vec4(1.,.823,.556,brightness*(.19*exp(-d*d*4.)+.7*exp(-d*d*67.))*(1.-smoothstep(.6,1.,d)));}
   `}));n.add(k);let V=2;function j(B,K){w=(B*73856093^K*19349663^8241)>>>0;let T=new Et,_=new At(160,160,r?24:32,r?24:32);_.rotateX(-Math.PI/2);let N=_.attributes.position,X=[];for(let $=0;$<N.count;$++){let Te=N.getX($)+B*160,le=N.getZ($)+K*160,be=gt(Te,le);N.setXYZ($,Te,be-.082*gn.smoothstep(12-Tt(Te,le).distance,1,6),le);let Se=new Ie(le>640?"#fff1c8":be>35?"#c1ab90":"#e1e2bd"),me=Math.sin(Te*.17+le*.13)*.042+Math.sin(le*.093+Math.cos(Te*.043)*1.6)*.032;Se.offsetHSL(0,0,me),X.push(Se.r,Se.g,Se.b)}_.setAttribute("color",new Fe(X,3)),_.computeVertexNormals();let ne=new et(_,v);ne.receiveShadow=!0,T.add(ne),d.grow(T,B,K),n.add(T),W.set(B+","+K,T)}let pe=["#e5d6bd","#d5ba95","#e9dfc9","#a8b8b9"].map(B=>new dt({color:B,roughness:.88})),ge=new dt({map:tp(),color:"#d9e8f1",roughness:.23,metalness:.36}),ve=new dt({color:"#ae735a",roughness:1});function Z(B,K,T,_,N,X,ne,$){let Te=new et(new tn(N,X,ne),$);if($===ge){let le=Te.geometry.attributes.uv;for(let be=0;be<le.count;be++){let Se=Math.floor(be/4),me=N<2?.25:Se<2?1.5:3;le.setX(be,le.getX(be)*me)}}return Te.position.set(K,T,_),Te.castShadow=!0,Te.receiveShadow=!0,B.add(Te),s.push(Te),Te}w=712;for(let B=0;B<22;B++){let K=75+B*12,T=-400+(B%2?34:-36),_=gt(T,K),N=7+B%5*2;if(Tt(T,K).distance<15)continue;let X=new Et;n.add(X),Z(X,T,_+N/2-.75,K,12,N+1.5,9,pe[B%4]),Z(X,T,_+N+.2,K,13,.4,10,ve),Z(X,T,_+.14,K,16,.28,13,M);for(let ne=2;ne<N;ne+=2.6)for(let $=-1;$<=1;$++)for(let Te of[-1,1])Z(X,T+$*3.1,_+ne,K+Te*4.53,1.3,1.6,.09,ge),Z(X,T+$*3.1,_+ne-.9,K+Te*4.6,1.7,.12,.35,M);Vt.push({x:T,z:K,r:7.7,y:_,h:N})}let re=new dt({color:"#29445c",roughness:.5});function xe(B,K,T,_,N=10){let X=document.createElement("canvas");X.width=512,X.height=128;let ne=X.getContext("2d");ne.fillStyle="#111f31",ne.fillRect(0,0,512,128),ne.fillStyle="#b5ff3d",ne.fillRect(0,116,512,12),ne.fillStyle="#fff",ne.font="800 44px sans-serif",ne.textAlign="center",ne.fillText(B,256,78,466);let $=new et(new At(N,N/4),new rt({map:Object.assign(new qn(X),{colorSpace:Dt}),side:ot}));return $.position.set(K,T,_),n.add($),s.push($),$}for(let B of _i){let K=B.x,T=B.z-16;for(let N=0;N<16&&Tt(K,T).distance<12;N++)K=B.x+Math.sin(N*2.4)*21,T=B.z+Math.cos(N*2.4)*21;if(Tt(K,T).distance<12)continue;let _=gt(K,T);xe(B.name.toUpperCase(),K,_+2.19,T,5.3);for(let N of[-1.97,1.97])Z(n,K+N,_+.94,T,.077,2.54,.077,re),Vt.push({x:K+N,y:_,z:T,h:3,r:.1})}let Ue=new Yt({color:"#e4e0cc"}),Le=new Yt({color:"#ff9f31"});for(let B of lt)if(B.kind==="asphalt"){let K=B.pts;for(let T=1;T<K.length-1;T+=r?5:3){let[_,N]=K[T],X=K[T+1][0]-_,ne=K[T+1][1]-N,$=(B.width/2+1.04)/Math.hypot(X,ne);for(let Te of[-1,1]){let le=_-Te*ne*$,be=N+Te*X*$,Se=gt(le,be);Tt(le,be).distance<B.width*.5+.7||(Z(n,le,Se+.34,be,.128,.85,.132,Ue),Z(n,le,Se+.689,be,.136,.172,.144,re),Z(n,le,Se+.712,be,.139,.054,.148,Le))}}}for(let B of[-145,-72]){let T=gt(B,454);Z(n,B,T+1.9,454,22,5.6,11,ge),Z(n,B,T+4.73,454,25,.41,14,Ue),Z(n,B,T+4.36,454,25,.32,14,re);for(let _=-5;_<=5;_++)Z(n,B+_*2,T+2,454-5.7,.135,5,.25,M);Vt.push({x:B,z:454,r:11,y:T,h:5})}n.updateMatrixWorld(!0);let Je=new Map;for(let B of s){let K=B.geometry.index?B.geometry.toNonIndexed():B.geometry.clone();K.applyMatrix4(B.matrixWorld);let T=B.material.uuid+(B.geometry.type==="BoxGeometry"?":"+Math.floor(B.position.x/480)+":"+Math.floor(B.position.z/480):"");Je.has(T)||Je.set(T,[B.material,[]]),Je.get(T)[1].push(K),B.removeFromParent(),B.geometry.dispose()}for(let[B,K]of Je.values()){let T=new et(Oi(K),B);T.receiveShadow=!0,T.geometry.computeBoundingSphere(),T.castShadow=![C,A,I].includes(B),n.add(T),K.forEach(_=>_.dispose())}let it=new At(4120,3200,r?124:190,r?96:150);it.rotateX(-Math.PI/2),it.translate(0,0,-580);let y=it.attributes.position;for(let B=0;B<y.count;B++){let K=y.getX(B),T=y.getZ(B);y.setY(B,gt(K,T)-1.5)}it.computeVertexNormals();let ae=Pp(n,u,r),te=new et(it,new Yt({color:"#7a7a4c"}));te.receiveShadow=!0,n.add(te);let q=t.hour,Q=t.weather==="rain"?1:0,Re=new nt,ie=[];for(let B=0;B<(r?400:1550);B++){let K=b()*51,T=b()*51,_=b()*21;ie.push(K,_,T,K+.018,_+.19,T+.012)}Re.setAttribute("position",new Fe(ie,3));let he=new Mo(Re,new St({transparent:!0,depthWrite:!1,uniforms:{seconds:P.u.elapsed,wet:P.u.wetLevel,night:P.u.darkness},vertexShader:`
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
    }`}));return he.frustumCulled=!1,n.add(he),{scene:n,sun:x,roads:lt,asphalt:C,surface:P,ground:[C,A,I,v,te,L,he],update(B,K,T,_){q+=(T.hour-q)*Math.min(1,_*.7),Q+=((T.weather==="rain"?1:0)-Q)*Math.min(1,_*.15);let N=(q-6)/12*Math.PI,X=new D(-Math.cos(N)*.46,Math.sin(N),-Math.cos(N)*.89+.08).normalize(),ne=gn.smoothstep(X.y,-.11,.36);f(e,X,K,Q,ne),U.update(K,ne,B),O(K),d.wind.value=K,ae(.055+.89*ne*(1-Q*.5),T.quality==="low"),d.foliage.color.setScalar((.06+ne*.81)*(1-Q*.4)),x.position.set(B.x+X.x*100,B.y+X.y*100,B.z+X.z*100),x.target.position.set(B.x,B.y,B.z),x.color.set("#ff9858").lerp(new Ie("#fff4e8"),gn.smoothstep(X.y,.07,.63)),p.color.set("#7199d4").lerp(new Ie("#cce2ff"),Math.max(0,X.y)),p.groundColor.set("#785748").lerp(new Ie("#635e50"),Math.max(0,X.y)),x.intensity=ne*(5.24+X.y*.37)*(1-Q*.82),p.intensity=(.12+ne*1.24)*(1-Q*.19),n.environmentIntensity=(.108+ne*.84)*(1-Q*.3),n.fog.color.set("#15243a").lerp(new Ie("#ccac98").lerp(new Ie("#acbed1"),Math.min(1,Math.max(X.y,0)+Q*.8)),ne),n.fog.density=.00138+Q*.0024,C.roughness=.64-Q*.21,C.color.setRGB(.86,.785,.716).multiplyScalar(1-Q*.51),P.u.sunDir.value.copy(X),P.u.darkness.value=1-gn.smoothstep(X.y,.005,.23),k.visible=P.u.darkness.value>.015,P.u.wetLevel.value=Q,P.u.elapsed.value=K,he.visible=Q>.1,he.position.set(B.x,B.y+3,B.z),L.material.roughness=.18+Math.sin(K*.4)*.03,L.position.y=-.8+Math.sin(K*.35)*.1,V=T.quality==="low"?1:2;let $=Math.round(B.x/160),Te=Math.round(B.z/160);for(let le=$-V;le<=$+V;le++)for(let be=Te-V;be<=Te+V;be++)Math.abs(le)>12||be<-13||be>5||W.has(le+","+be)||j(le,be);for(let[le,be]of W){let[Se,me]=le.split(",").map(Number);(Math.abs(Se-$)>V+1||Math.abs(me-Te)>V+1)&&(n.remove(be),d.release(be),W.delete(le))}return{wet:Q,hour:q,sectors:W.size}},dispose(){J.dispose(),P.dispose(),U.dispose(),g.dispose(),Vt.length=0,u.dispose(),h.dispose(),d.shade.dispose(),n.traverse(B=>{if(B.geometry?.dispose(),B.material)for(let K of Array.isArray(B.material)?B.material:[B.material])K.map?.dispose(),K.dispose()}),a.dispose(),l.dispose(),c.dispose()}}}function Lp(i){let e=new At(1,1).rotateX(-Math.PI/2),t=Ac(),n=new Dn(e,new rt({color:"#111114",transparent:!0,opacity:.38,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),360),s=new Dn(new At,new rt({map:t,transparent:!0,opacity:.43,depthWrite:!1,side:ot}),60),r=new qi(new Float32Array(60),1);s.geometry.setAttribute("lifetime",r),s.material.onBeforeCompile=f=>{f.vertexShader=`attribute float lifetime; varying float intensity;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 intensity=lifetime;`),f.fragmentShader=`varying float intensity;
`+f.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.a*=intensity;`)};let o=t.image.getContext("2d");o.globalCompositeOperation="source-in",o.fillStyle="white",o.fillRect(0,0,64,64),t.needsUpdate=!0;for(let f of[n,s])f.frustumCulled=!1,f.count=0,f.instanceMatrix.setUsage(qh),i.add(f);let a=0,l=0,c=0,h=null,u=Array.from({length:60},()=>({life:0,p:new D,color:new Ie})),d=new _t;return{update(f,g,x,m,p,w){let b=(Math.abs(f.slip)>.124||w)&&f.speed>6,v=p!=="asphalt",C=m>.33,P=!f.air&&(b||(v||C)&&f.speed>9);if(c+=g,P||(h=null),P&&c>.032){c=0;let I=[-1,1].map(M=>{let S=f.x+Math.sin(f.yaw)*1.38+Math.cos(f.yaw)*M*.849,E=f.z+Math.cos(f.yaw)*1.38-Math.sin(f.yaw)*M*.849;return new D(S,Qt(S,E)+.017,E)});for(let M=0;M<2;M++){let S=I[M];if(h&&b&&!v){let L=S.clone().sub(h[M]),U=L.length();U<4&&U>.02&&(d.position.copy(h[M]).lerp(S,.5),d.rotation.set(-Math.asin(L.y/U),Math.atan2(L.x,L.z),0,"YXZ"),d.scale.set(.205,1,U+.023),d.updateMatrix(),n.setMatrixAt(a,d.matrix),a=(a+1)%360,n.count=Math.min(360,n.count+1),n.instanceMatrix.needsUpdate=!0)}let E=u[l];l=(l+1)%60,E.life=1,E.p.copy(S),E.seed=Math.random()-.5,E.v=C?2.45:1.04,E.color.set(C?"#b6cbdb":v?"#b29364":"#c3c4c6")}h=I}let A=0;for(let I of u)I.life>0&&(I.life=Math.max(0,I.life-g*I.v),I.p.y+=g*(.48+I.seed*.5),I.p.x+=I.seed*g,d.position.copy(I.p),d.scale.setScalar(.32+(1-I.life)*1.45),d.quaternion.copy(x.quaternion),d.updateMatrix(),r.setX(A,I.life),s.setColorAt(A,I.color),s.setMatrixAt(A++,d.matrix));s.count=A,A&&(r.needsUpdate=!0,s.instanceMatrix.needsUpdate=!0,s.instanceColor.needsUpdate=!0)},dispose(){n.dispose(),s.dispose(),t.dispose()}}}var Oc=class{start(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.3,this.master.connect(this.ctx.destination),this.engine=this.ctx.createGain(),this.engine.gain.value=0,this.engine.connect(this.master),this.oscs=[];for(let r=1;r<=5;r++){let o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type=r%2?"sawtooth":"triangle",a.gain.value=.1/r,o.connect(a),a.connect(this.engine),o.start(),this.oscs.push(o)}let t=this.ctx.createBuffer(1,this.ctx.sampleRate*2,this.ctx.sampleRate),n=t.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;let s=this.ctx.createBufferSource();s.buffer=t,s.loop=!0,this.filter=this.ctx.createBiquadFilter(),this.filter.type="bandpass",this.filter.frequency.value=1700,this.noise=this.ctx.createGain(),this.noise.gain.value=0,s.connect(this.filter),this.filter.connect(this.noise),this.noise.connect(this.master),s.start(),this.noiseSource=s,this.radio=this.ctx.createGain(),this.radio.gain.value=.05,this.radio.connect(this.master),this.tick=0}update(e,t,n,s,r){if(!this.ctx)return;let o=this.ctx.currentTime;if(this.master.gain.setTargetAtTime(n.volume??.35,o,.1),this.oscs.forEach((a,l)=>a.frequency.setTargetAtTime((e.spec.id==="rayo"?e.rpm/25:e.rpm/60)*(l+1),o,.045)),this.engine.gain.setTargetAtTime(s?0:.13+(t.gas||0)*.2,o,.09),this.noise.gain.setTargetAtTime(s?0:Math.min(.25,e.speed*.0015+Math.abs(e.slip)*.16),o,.1),this.radio.gain.setTargetAtTime(n.radio||0,o,.1),!s&&(this.tick-=r)<=0){this.tick=.32;let a=[48,55,60,55,50,57,62,57,45,52,57,52,43,50,55,50],l=a[(this.note=(this.note||0)+1)%a.length],c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type="triangle",c.frequency.value=440*2**((l-69)/12),h.gain.setValueAtTime(.12,o),h.gain.exponentialRampToValueAtTime(1e-4,o+.55),c.connect(h),h.connect(this.radio),c.start(),c.stop(o+.6),c.onended=()=>{c.disconnect(),h.disconnect()}}}dispose(){this.ctx?.close()}};var Vr="zupi:g:zupi-horizon:local-driver:v1";function $o(){return{v:1,credits:0,xp:0,owned:["vela"],selected:"vela",paints:{vela:"#ff721b"},finish:"metal",custom:{},upgrades:{},races:{},discovered:[],distance:0,settings:{quality:"medium",volume:.35,radio:.12,abs:!0,traction:!0,stability:!0,manual:!1,deadzone:.13,sensitivity:1,hour:17.2,cinematic:!0,guidance:!0,motionBlur:!0,contactShadows:!0,sunRays:!0,renderScale:1,adaptiveFps:"0",detailStrength:.6,reflections:!0,wetReflections:!0,weather:"clear"}}}function Up(i){try{i??(i=localStorage);let e=JSON.parse(i.getItem(Vr));if(!e)return $o();if(e.v!==1)throw Error("version");return{...$o(),...e,settings:{...$o().settings,...e.settings}}}catch{return $o()}}function bu(i,e){try{e??(e=localStorage);let t=e.getItem(Vr);if(t){if(JSON.parse(t).v!==1)return!1;e.setItem(Vr+":backup",t)}return e.setItem(Vr,JSON.stringify(i)),!0}catch{return!1}}function Np(i,e,t,n,s){var u;let r=JSON.parse(e),o=d=>{if(!d)throw Error("Copia de Horizon no v\xE1lida")},a=d=>Number.isFinite(d)&&d>=0&&d<=Number.MAX_SAFE_INTEGER,l=d=>typeof d=="string"&&/^#[a-f0-9]{6}$/i.test(d);o(r?.v===1&&Array.isArray(r.owned)&&r.owned.includes("vela")&&r.owned.every(d=>t.includes(d))),o(r.owned.includes(r.selected)&&Array.isArray(r.discovered)&&r.discovered.every(d=>s.includes(d))),o(a(r.distance)&&a(r.credits)&&a(r.xp)),o(r.paints&&r.races&&r.upgrades&&["metal","gloss","matte"].includes(r.finish));let c=JSON.parse(JSON.stringify(i)),h=!c.distance&&!c.xp&&!c.credits&&c.owned.length===1&&!Object.keys(c.custom).length&&c.paints.vela===$o().paints.vela;h&&(c.selected=r.selected,c.finish=r.finish);for(let d of["distance","credits","xp"])c[d]=Math.max(i[d],r[d]);for(let d of["owned","discovered"])c[d]=[...new Set([...i[d],...r[d]])];for(let d of r.owned){let f=r.upgrades[d];if(f){(u=c.upgrades)[d]??(u[d]={});for(let x of["engine","tires","brakes"]){let m=f[x]??0;o(Number.isInteger(m)&&m>=0&&m<=3),c.upgrades[d][x]=Math.max(c.upgrades[d][x]??0,m)}}r.paints[d]!==void 0&&(o(l(r.paints[d])),(h||!c.paints[d])&&(c.paints[d]=r.paints[d]));let g=r.custom?.[d];if(g){let x={};g.finish!==void 0&&(o(["metal","gloss","matte"].includes(g.finish)),x.finish=g.finish);for(let m of["stripe","rims","caliper"])g[m]!==void 0&&(o(l(g[m])),x[m]=g[m]);for(let m of["wing","vinyl"])g[m]!==void 0&&(o(typeof g[m]=="boolean"),x[m]=g[m]);g.plate!==void 0&&(o(typeof g.plate=="string"&&/^[A-Z0-9 -]{0,8}$/.test(g.plate)),x.plate=g.plate),c.custom[d]={...x,...c.custom[d]}}}for(let d of n){let f=r.races[d];f&&(o(a(f.best)&&f.best>0&&Number.isSafeInteger(f.count)&&f.count>0),c.races[d]={best:Math.min(f.best,c.races[d]?.best??1/0),count:Math.max(f.count,c.races[d]?.count??0)})}return c}function Fp(i,e){try{e??(e=localStorage);let t=e.getItem(Vr);if(t){if(JSON.parse(t).v!==1)return!1;e.setItem(Vr+":before-import",t)}return bu(i,e)}catch{return!1}}var De=i=>document.getElementById(i),Ot,It,Bt,Si,ea,An,zs=new Oc,ue=Up(),z=yc(wn.find(i=>i.id===ue.selected)||wn[0]),ft="menu",dn="home",ta=!1,_n=0,Os=0,kc=0,jo=0,Su=0,zc=0,Tu=0,Bc=0,Bu=0,Ge=null,zn=null,es=[],Vc=0,na=!1,un=new Set,ri=new Set,Mt=new Nt(60,1,.1,2200),Gc=new Set,Bn={wet:0},Bs=new D,Mi=new D,Wt=new D,Xr={low:{ratio:.65,shadow:!1,far:700,traffic:10},medium:{ratio:1,shadow:!0,far:1100,traffic:19},high:{ratio:1.35,shadow:!0,far:1500,traffic:24},ultra:{ratio:1.7,shadow:!0,far:1900,traffic:30},cinema:{ratio:2,shadow:!0,far:2200,traffic:32}},ia=[],Fy=dp(),Wc=1,Vp=rp(),Gp=mp(),Au=gp(),Hr=!0,Cu,Ru,Pu=-2.24,Hp,sa,wu,Ke=new Tc({create:i=>window.horizonPeer(i),pose:()=>Kf(z,ue.paints[z.spec.id]||z.spec.color,ta||Bn.hour<7||Bn.hour>18),climate:()=>[ue.settings.hour,ue.settings.weather],toast:oi,refresh(){if(na)return;let i=document.querySelector("[data-tab=online]");i.classList.toggle("request",Ke.pending.size>0),i.textContent=Ke.pending.size?"Online \xB7 "+Ke.pending.size:"Online";for(let e of["events","garage","profile"])document.querySelector("[data-tab="+e+"]").disabled=Ke.phase!=="idle";document.body.classList.toggle("inRoom",Ke.active),ft==="menu"&&(dn==="online"||dn==="home")&&ra()},enter(i){ue.distance=Math.max(ue.distance,z.km),fn(),wu=z,Wp(i,[-100,420],[-80,420.6]),ia.forEach(e=>e.visual.root.visible=!1),(ft!=="menu"||dn!=="online")&&si("online")},exit(i){sa.clear(),Ge=null,Wr(),z=wu,wu=null,ai=!0,ks={...z},Os=0,na||(De("mapDialog").close(),si("online"),i&&oi(i))},race(i,e){i?zu(i,e):(Ge=null,Wr(),oi("Conducci\xF3n libre"))},snap(i){if(sa.sync(i,Ke.id),!Ge?.online)return;let e=i.find(t=>t.id===Ke.id);!e||e.at>Ge.checkpoints.length||(e.at!==Ge.at&&(Ge.at=e.at,Wr()),e.finish!==null&&Ge.finish==null&&(Ge.finish=e.finish,oi("Meta \xB7 "+e.finish.toFixed(2)+" s \xB7 Clasificaci\xF3n en Online")))}});function Wp(i,e,t){let n=Math.atan2(-(t[0]-e[0]),-(t[1]-e[1])),s=i%2?-2.25:2.25,r=Math.floor((i-1)/2)*5.5;z=yc(z.spec,e[0]+s*Math.cos(n)+r*Math.sin(n),e[1]-s*Math.sin(n)+r*Math.cos(n)),z.yaw=n,ks={...z},Os=0,ai=!0,Vc=0}function oi(i){De("toast").textContent=i,De("toast").classList.add("on"),zc=3.5}function fn(){Ke.active||(ue.distance=Math.max(ue.distance,z.km));let i=bu(ue);return De("saveStatus").textContent=i?"Progreso local en este navegador \xB7 Copia de respaldo autom\xE1tica":"No se ha podido guardar. Exporta una copia desde Piloto.",i}function Gr(){Hr=!0;let i=ue.custom?.[z.spec.id]||{},e=i.finish??ue.finish;Bt.kit.vinyl.visible=i.vinyl??!0,Bt.kit.wing.visible=z.spec.id!=="bruma"&&(i.wing??!0),Bt.kit.ink.color.set(i.stripe||"#161b22"),Bt.rims.color.set(i.rims||"#bbc1c9"),Bt.setPlate(i.plate||"ZUPI"),Bt.caliper.color.set(i.caliper||"#eb3b19"),Bt.paint.color.set(ue.paints[z.spec.id]||z.spec.color),Bt.paint.clearcoat=e==="matte"?.08:1,Bt.paint.roughness=e==="matte"?.78:e==="gloss"?.12:.185,Bt.paint.metalness=e==="metal"?.63:.13}function Xp(){let i=Xr[ue.settings.quality]||Xr.medium;Ot.shadowMap.enabled=i.shadow;let e=["high","ultra","cinema"].includes(ue.settings.quality)?2048:1024;It.sun.shadow.mapSize.x!==e&&(It.sun.shadow.mapSize.set(e,e),It.sun.shadow.map?.dispose(),It.sun.shadow.map=null),Mt.far=i.far,Mt.fov=ue.settings.fov||60,Mt.updateProjectionMatrix(),qp(),It.asphalt.needsUpdate=!0}function qp(){Hr=!0;let i=innerWidth,e=innerHeight,t=Xr[ue.settings.quality]||Xr.medium;Ot.setPixelRatio(Math.min(t.ratio*Math.min(devicePixelRatio||1,1.5),Math.sqrt(8294400/(i*e)))),Ot.setSize(i,e,!1),Mt.aspect=i/e,Mt.fov=(ue.settings.fov||60)+Math.max(0,(1-i/e)*36),Mt.updateProjectionMatrix(),Si?.setPixelRatio(Ot.getPixelRatio()),Si?.setSize(i,e)}function Op(){ai=!0;let i=Tt(z.x,z.z),e=i.seg;z.x=i.x,z.z=i.z,z.y=Qt(z.x,z.z)+.72,z.vx=z.vz=z.vy=z.yawV=0,z.yaw=Math.atan2(-(e.bx-e.ax),-(e.bz-e.az)),z.damage=0,ks={...z},Mt.position.set(z.x+7,z.y+3,z.z+7),Bs.set(z.x,z.y+.5,z.z),oi("Veh\xEDculo recuperado")}function Iu(){let i=navigator.getGamepads?.()[0],e=(un.has("KeyD")||un.has("ArrowRight")||ri.has("right")?1:0)-(un.has("KeyA")||un.has("ArrowLeft")||ri.has("left")?1:0),t=un.has("KeyW")||un.has("ArrowUp")||ri.has("gas")?1:0,n=un.has("KeyS")||un.has("ArrowDown")||ri.has("brake")?1:0;if(i){let s=i.axes[0]||0,r=ue.settings.deadzone??.13;Math.abs(s)>r&&(e=Math.sign(s)*(Math.abs(s)-r)/(1-r)),t=Math.max(t,i.buttons[7]?.value||0),n=Math.max(n,i.buttons[6]?.value||0),i.buttons[9]?.pressed&&!Iu.start&&si(),Iu.start=i.buttons[9]?.pressed}return{steer:mt(e*(ue.settings.sensitivity||1),-1,1),gas:t,brake:n,handbrake:un.has("Space")||ri.has("handbrake")||!!i?.buttons[0]?.pressed,shift:Gc.has("KeyE")?1:Gc.has("KeyQ")?-1:0}}function Du(i){let e=wn.find(n=>n.id===i);if(!e||!ue.owned.includes(i))return;let t=z;It.scene.remove(Bt.root),Bt.dispose(),z=yc(e,t.x,t.z),z.yaw=t.yaw,z.km=t.km,Bt=Br(e,ue.paints[i]||e.color),It.scene.add(Bt.root),ks={...z},ue.selected=i,Gr(),fn(),ra()}function Oy(i){let e=wn.find(t=>t.id===i);!e||ue.owned.includes(i)||ue.credits<e.price||(ue.credits-=e.price,ue.owned.push(i),fn(),Du(i),oi(e.name+" a\xF1adido a tu colecci\xF3n"))}function zu(i,e=null){if(Ke.phase!=="idle"&&e===null)return;let t=lt[i.route],n=t.pts[0],s=t.pts[1];z.x=n[0],z.z=n[1],z.y=Qt(z.x,z.z)+.72,z.yaw=Math.atan2(-(s[0]-n[0]),-(s[1]-n[1])),z.vx=z.vz=z.vy=0,e!==null&&Wp(Ke.id,n,s);let r=_u(i);ks={...z},Mt.position.set(z.x+7,z.y+3,z.z+7),Ge={event:i,time:0,at:1,checkpoints:r,countdown:e===null?3:4,online:e!==null,start:e},ts(),oi(Ge.online?"Carrera privada \xB7 "+i.name:"Salida en 3 segundos"),Wr()}var Bp=new rt({color:"#c0f56f",transparent:!0,opacity:.8}),bi;function Wr(){if(bi&&(It.scene.remove(bi),bi.traverse(n=>n.geometry?.dispose())),bi=null,!Ge)return;let i=Ge.checkpoints[Ge.at];if(!i)return;bi=new Et;for(let n of[-1,1]){let s=new et(new ln(.13,.13,7,8),Bp);s.position.set(n*7,3.5,0),bi.add(s)}let e=new et(new tn(14,.14,.14),Bp);e.position.y=7,bi.add(e),bi.position.set(i[0],gt(i[0],i[1]),i[1]);let t=Ge.checkpoints[Ge.at-1];bi.rotation.y=Math.atan2(i[0]-t[0],i[1]-t[1]),It.scene.add(bi)}function By(i){if(!Ge)return;if(Ge.online){let t=(performance.now()-Ge.start)/1e3;Ge.countdown=Math.max(0,-t),Ge.time=Ge.finish??Math.max(0,t);return}if(Ge.countdown>0){Ge.countdown-=i;return}Ge.time+=i;let e=Ge.checkpoints[Ge.at];if(e&&Math.hypot(z.x-e[0],z.z-e[1])<20)if(Ge.at++,Ge.at>=Ge.checkpoints.length){let t=Ge.event,n=ue.races[t.id],s=!n,r=n?Math.min(n.best,Ge.time):Ge.time;ue.races[t.id]={best:r,count:(n?.count||0)+1};let o=s?t.reward:Math.round(t.reward*.35);ue.credits+=o,ue.xp+=s?300:100,oi("Meta \xB7 "+Ge.time.toFixed(2)+" s \xB7 +"+o+" CR"),Ge=null,Wr(),fn()}else Wr()}var Lu=lt[5].pts.concat(lt[0].pts.slice(1,lt[0].pts.findIndex(([i,e])=>i===520&&e===270)).reverse());Lu.push(Lu[0]);var Eu=lt[0].pts.findIndex(([i,e])=>i===520&&e===270),zy=lt[5].pts.findIndex(([i,e])=>i===840&&e===-1440),ky=lt[6].pts.concat(lt[0].pts.slice(Eu,Eu+lt[0].pts.slice(Eu).findIndex(([i,e])=>i===510&&e===-170)).reverse(),lt[5].pts.slice(zy,-1).reverse()),Yp=[lt[0].pts,Lu,ky],Uu=i=>i%4===2?2:i%3===0?0:1,Zp=()=>(Xr[ue.settings.quality]||Xr.medium).traffic;function Jp(){for(let i=ia.length;i<Zp();i++){let e=wn[(i+1)%3],t=Br(e,["#e2dfd3","#566270","#436a77","#6c5345"][i%4],!0);t.root.scale.setScalar(1),t.root.visible=!1,It.scene.add(t.root),ia.push({visual:t,t:i===0?72:i===1?49:i===2?48:i*149.33%Yp[Uu(i)].length,speed:i%3===0?12:18,dir:Uu(i)===2?i%8===2?-1:1:i%2?1:-1,pos:new D})}}function Vy(i){let e=Zp();ia.forEach((t,n)=>{let s=Yp[Uu(n)];if(n>=e){t.visual.root.visible=!1;return}t.t=(t.t+s.length-1)%(s.length-1);let r=Math.floor(t.t)%(s.length-1),o=s[r],a=s[r+1],l=t.t%1,c=a[0]-o[0],h=a[1]-o[1],u=Math.hypot(c,h),d=2.7*t.dir,f=o[0]+c*l-h/u*d,g=o[1]+h*l+c/u*d,x=Math.hypot(z.x-(f+c/u*8*t.dir),z.z-(g+h/u*8*t.dir))<8;t.t+=t.dir*((x?0:t.speed)*i)/u;let m=Qt(f,g)+.72,p=t.dir*Math.atan((gt(...a)-gt(...o))/u),w={x:f,z:g,y:m,yaw:Math.atan2(-c*t.dir,-h*t.dir),pitch:p,slopeF:p,roll:0,speed:x?0:t.speed,steer:0,wheelOffsets:[1,-1,1,-1].map(v=>-.36+v*1.38*Math.sin(p))};t.pos.set(f,m,g);let b=Math.hypot(z.x-f,z.z-g);if(t.visual.root.visible=b<(ue.settings.quality==="low"?140:250),t.visual.root.visible&&t.visual.update(w,i,ta),b<3.6&&ft==="drive"){let v=(z.x-f)/Math.max(.01,b),C=(z.z-g)/Math.max(.01,b);z.x=f+v*3.6,z.z=g+C*3.6,z.vx*=.25,z.vz*=.25,z.damage=Math.min(100,z.damage+2),t.t-=.2*t.dir}})}function Gy(i,e){z.speed>7&&Math.abs(z.slip)>.15&&(Vc+=z.speed*Math.abs(z.slip)*i*8),Cu.update(z,i,Mt,Bn.wet,qo(z.x,z.z),e.handbrake)}var ai=!0,zp=new D;function Hy(i){let e=new D(-Math.sin(z.yaw),0,-Math.cos(z.yaw)),t=new D(Math.cos(z.yaw),0,-Math.sin(z.yaw)),n=new D(z.x,z.y,z.z);if(ft==="photo"){ai=!0,An.enabled=!0,An.target.copy(n).add(new D(0,-.03,0)),An.update();return}An.enabled=!1;let s=ft==="menu"||_n===5;if(s){let r=.67+jo*.066;Wt.set(z.x+Math.sin(r)*5.35,z.y+.69,z.z+Math.cos(r)*5.35),Mi.copy(n).add(new D(0,-.045,0)),ft==="menu"&&dn==="home"&&Mt.aspect>1.3&&Mi.add(new D(-1.11*Math.cos(r),.04,1.11*Math.sin(r)))}else if(_n<2){let r=(_n===0?4.49+Math.max(0,1.67-Mt.aspect)*1.8+Math.max(0,60-Mt.fov)*.055:8.1)+Math.min(.8,z.speed*.016)+Math.max(0,1-Mt.aspect)*4.6;Wt.copy(n).addScaledVector(e,-r).addScaledVector(t,z.yawV*.47),Wt.y+=(_n===0?1.26:2.86)-Math.sin(z.pitch)*r,Mi.copy(n).addScaledVector(e,4.35).y+=(_n===0?-1.02:.15)+4.35*Math.sin(z.pitch)}else _n===2?(Wt.copy(n).addScaledVector(e,1.15).add(new D(0,.39,0)),Mi.copy(n).addScaledVector(e,30)):_n===3?(Wt.copy(n).addScaledVector(e,2.4).add(new D(0,.2,0)),Mi.copy(n).addScaledVector(e,30)):(Wt.copy(n).addScaledVector(t,-.39).addScaledVector(e,-.168).add(new D(0,.318,0)),Mi.copy(n).addScaledVector(t,-.39).addScaledVector(e,30).y+=-1.58);if(_n>=2&&!s)Wt.y+=Math.sin(z.pitch)*Wt.clone().sub(n).dot(e),Mi.y+=Math.sin(z.pitch)*30,Mt.position.copy(Wt),Bs.copy(Mi);else{Wt.y=Math.max(Wt.y,gt(Wt.x,Wt.z)+.37);for(let r of Vt){if(Math.abs(r.x-z.x)>r.r+12||Math.abs(r.z-z.z)>r.r+12)continue;let o=Wt.x-z.x,a=Wt.z-z.z,l=mt(((r.x-z.x)*o+(r.z-z.z)*a)/(o*o+a*a||1),0,1);l>.18&&Math.hypot(z.x+l*o-r.x,z.z+l*a-r.z)<r.r+.57&&Wt.y<r.y+r.h&&(Wt.lerp(n,mt(1.16-l,0,.53)),Wt.y=Math.max(Wt.y,z.y+1.53))}if(ai)Mt.position.copy(Wt),Bs.copy(Mi);else{let r=n.clone().sub(zp);Mt.position.add(r),Bs.add(r),Mt.position.lerp(Wt,1-Math.exp(-i*8)),Bs.lerp(Mi,1-Math.exp(-i*12))}}ai=!1,zp.copy(n),Mt.lookAt(Bs)}var Hc=1,Qi={x:0,z:-560},Fs;function Wy(){if(Fs)return Fs;Fs=document.createElement("canvas"),Fs.width=850,Fs.height=615;let i=Fs.getContext("2d"),e=i.createImageData(850,615);for(let t=0;t<615;t++)for(let n=0;n<850;n++){let s=n*4-1700,r=t*4-1810,o=Fi(s,r),a=4*(t*850+n),l=mt(7*(Fi(s+4,r+4)-o),-29,29)-(o>13&&o%12<1.05?11:0);e.data.set([46+o*.55+l,81+o*.29+l,70+o*.22+l,255],a)}return i.putImageData(e,0,0),Fs}function Qo(){let i=De("mapCanvas");return Math.min(i.width/3700,i.height/2750)*Hc}function Nu(i,e=!1){if(e&&i.clientWidth){let a=Math.max(1e3,Math.round(i.clientWidth*1.6)),l=Math.round(a*i.clientHeight/i.clientWidth);(i.width!==a||i.height!==l)&&(i.width=a,i.height=l)}let t=i.getContext("2d"),n=i.width,s=i.height,r=e?Qo():.42,o=e?Qi:z;t.fillStyle="#142e37",t.fillRect(0,0,n,s),t.save(),t.translate(n/2,s/2),t.scale(r,r),t.translate(-o.x,-o.z),t.fillStyle="#425649",t.fillRect(-1700,-1810,3400,2460),e&&t.drawImage(Wy(),-1700,-1810,3400,2460),t.fillStyle="#347b8c",t.fillRect(-1700,650,3400,150);for(let a of lt){t.beginPath();for(let l=0;l<a.pts.length;l++){let c=a.pts[l];l?t.lineTo(...c):t.moveTo(...c)}t.lineWidth=a.width+3,t.strokeStyle=a.kind==="dirt"?"#b8a77b":"#b4c6c6",t.stroke()}es.length&&(t.beginPath(),es.forEach((a,l)=>l?t.lineTo(a.x,a.z):t.moveTo(a.x,a.z)),t.strokeStyle="#c0f56f",t.lineWidth=7,t.stroke());for(let a of _i)t.fillStyle=ue.discovered.includes(a.id)?"#c0f56f":"#eef0e1",t.beginPath(),t.arc(a.x,a.z,e?4/r:5,0,7),t.fill(),e&&(t.fillStyle="#fff",t.font="bold "+Math.min(20/r,73)+"px Arial",t.lineWidth=3/r,t.strokeStyle="#20312d",t.textAlign=a.id==="mirador"?"right":"left",t.strokeText(a.name,a.x+(a.id==="mirador"?-32:32),a.z-26),t.fillText(a.name,a.x+(a.id==="mirador"?-32:32),a.z-26),t.textAlign="left");Ke.active&&sa.map(t,e,r);for(let a of ia)a.visual.root.visible&&(t.fillStyle="#9bbabc",t.fillRect(a.pos.x-3,a.pos.z-3,6,6));if(Ge){let a=Ge.checkpoints[Ge.at];a&&(t.strokeStyle="#c0f56f",t.lineWidth=4,t.beginPath(),t.arc(a[0],a[1],18,0,7),t.stroke())}zn&&(t.strokeStyle="#c0f56f",t.lineWidth=4,t.beginPath(),t.arc(zn.x,zn.z,12,0,7),t.stroke()),t.save(),t.translate(z.x,z.z),t.rotate(-z.yaw),t.fillStyle="#fff",t.strokeStyle="#183f4e",t.lineWidth=3,t.beginPath(),t.moveTo(0,-14),t.lineTo(-8,9),t.lineTo(0,5),t.lineTo(8,9),t.closePath(),t.fill(),t.stroke(),t.restore(),t.restore()}function Fu(){ft!=="photo"&&(Kp(),De("mapDialog").showModal(),Qi={x:0,z:-560},Hc=1,Nu(De("mapCanvas"),!0))}function Kp(){ft="menu",De("photo").style.display="none",un.clear(),ri.clear()}function si(i="home"){Ke.phase!=="idle"&&["garage","profile","events"].includes(i)&&(i="online"),ai=!0,De("toast").classList.remove("on"),Kp(),Xc(!0),dn=i,ra(),De("menu").open||De("menu").showModal()}function ts(){ai=!0,Xc(!1),De("photo").style.display="none",fn(),ft="drive",De("menu").close(),De("mapDialog").close(),un.clear(),ri.clear(),zs.start(),dn="home"}function Ou(){ft="photo",De("toast").classList.remove("on"),De("menu").close(),De("mapDialog").close(),Mt.position.set(z.x+4.37,z.y+.81,z.z+3.76),An.target.set(z.x,z.y,z.z),An.enabled=!0,De("photo").style.display="block",Xc(!0)}function Xc(i){for(let e of["brand","top","dash","mapbox","help","touch","race"])De(e).style.visibility=i?"hidden":""}function Xy(){Ke.active||(ue.distance=Math.max(ue.distance,z.km));let i=new Blob([JSON.stringify(ue,null,2)],{type:"application/json"}),e=document.createElement("a");e.href=URL.createObjectURL(i),e.download="ZUPI-Horizon-progreso.json",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),1e3)}function Ve(i,e,t,n){let s=document.createElement(i);return e!=null&&(s.textContent=e),n&&(s.className=n),t.appendChild(s),s}function hn(i,e,t,n=!1){let s=Ve("button",i,e,n?"primary":"");return s.onclick=t,s}function $p(){let i=ue.settings.quality==="low";for(let e of document.querySelectorAll("#panel [data-graphics]"))e.disabled=i||e.dataset.graphics==="film"&&!ue.settings.cinematic}function qt(i,e,t,n){let s=Ve("label",i,De("panel"),"setting"),r=Ve(t==="select"?"select":"input",null,s);if(t==="select")for(let[o,a]of n){let l=Ve("option",a,r);l.value=o}else r.type=t;if(t==="range"&&(r.min=n[0],r.max=n[1],r.step=n[2],e==="renderScale"||e==="detailStrength")){let o=Ve("output",null,s);r.oninput=()=>o.textContent=Math.round(+r.value*100)+" %"}t==="checkbox"?r.checked=!!ue.settings[e]:r.value=ue.settings[e],["reflections","wetReflections","cinematic"].includes(e)&&(r.dataset.graphics="lighting"),["motionBlur","contactShadows","sunRays","renderScale","detailStrength","adaptiveFps"].includes(e)&&(r.dataset.graphics="film"),r.dataset.key=e,r.oninput?.(),r.onchange=()=>{if(ue.settings[e]=t==="checkbox"?r.checked:t==="range"?+r.value:r.value,e==="quality"&&(ue.settings.customQuality=!0,Jp()),(e==="quality"||e==="fov")&&Xp(),(e==="quality"||e==="cinematic")&&$p(),e==="weather"||e==="hour")for(let o of document.querySelectorAll(".looks button"))o.setAttribute("aria-pressed","false");fn()}}function ra(){let i=De("panel");if(De("menu").dataset.page=dn,i.replaceChildren(),document.querySelectorAll("#tabs button").forEach(e=>e.classList.toggle("active",e.dataset.tab===dn)),dn==="home"){Ve("h2",z.spec.name,i),Ve("p",z.spec.desc+" \xB7 "+z.spec.power+" kW",i);let e=Ve("div",null,i,"actions");hn("SALIR A CONDUCIR",e,ts,!0),hn("Modo fotograf\xEDa",e,Ou),hn("Mapa de la regi\xF3n",e,Fu),window.horizonPeer&&hn(Ke.active?"VER SALA \xB7 "+Ke.total+"/8":"JUGAR ONLINE",e,()=>si("online")),Ve("p",Ke.active?"Sala privada \xB7 Sin premios individuales":"Individual \xB7 7 contrarrelojes \xB7 Progreso local",i)}if(dn==="online"&&hp(Ke,i,{el:Ve,button:hn,closeMenu:ts,blocked:!!Ge&&!Ke.active}),dn==="events"){Ve("h2","Corre por \xC1mbar",i);let e=Ve("div",null,i,"cards");for(let t of ji){let n=Ve("div",null,e,"card");Ve("h3",t.name,n),Ve("small",lt[t.route].kind==="dirt"?"TIERRA \xB7 CONTRARRELOJ":"ASFALTO \xB7 CONTRARRELOJ",n),Ve("p",(ue.races[t.id]?"Mejor tiempo "+ue.races[t.id].best.toFixed(2)+" s":"Primera victoria +"+t.reward+" CR")+" \xB7 Pasa por todos los puntos de control.",n),hn("Participar",n,()=>zu(t),!0)}}if(dn==="garage"){let e=Ve("div",null,i,"studioTitle");Ve("h2",z.spec.name,e),Ve("span",ue.credits+" CR",e),Ve("small",z.spec.desc+"  \xB7  "+z.spec.power+" kW  /  "+z.spec.mass+" kg",i,"spec");let t=Ve("label","Girar c\xE1mara",i,"setting"),n=Ve("input",null,t);n.type="range",n.min=-180,n.max=180,n.step=1,n.value=Math.round(Pu*180/Math.PI),n.oninput=()=>{Pu=Number(n.value)*Math.PI/180,Hr=!0};let s=Ve("details",null,i);Ve("summary","Colecci\xF3n y concesionario",s);let r=Ve("div",null,s,"cards");for(let m of wn){let p=Ve("div",null,r,"card");Ve("h3",m.name,p),Ve("small",m.desc,p),Ve("p",m.power+" kW \xB7 "+m.mass+" kg",p);let w=ue.owned.includes(m.id),b=hn(z.spec.id===m.id?"Seleccionado":w?"Conducir":m.price+" CR",p,()=>w?Du(m.id):Oy(m.id));b.disabled=z.spec.id===m.id||!w&&ue.credits<m.price}let o=ue.custom[z.spec.id]||{},a=Ve("label","Pintura",i,"setting"),l=Ve("input",null,a);l.type="color",l.value=ue.paints[z.spec.id]||z.spec.color,l.oninput=()=>{ue.paints[z.spec.id]=l.value,Gr()},l.onchange=fn;let c=Ve("label","Acabado",i,"setting"),h=Ve("select",null,c);for(let[m,p]of[["metal","Metalizado"],["gloss","Brillante"],["matte","Mate"]]){let w=Ve("option",p,h);w.value=m}h.value=o.finish??ue.finish,h.onchange=()=>{ue.custom[z.spec.id]=o,o.finish=h.value,Gr(),fn()};for(let[m,p,w]of[["vinyl","Dorsal y franjas",!0],["stripe","Color de franjas","#161b22"],["rims","Llantas","#bbc1c9"],["caliper","Pinzas de freno","#eb3b19"],["wing","Aler\xF3n de carbono",!0]]){if(m==="wing"&&z.spec.id==="bruma")continue;let b=Ve("label",p,i,"setting"),v=Ve("input",null,b),C=typeof w=="boolean";v.type=C?"checkbox":"color",v.dataset.part=m,v[C?"checked":"value"]=o[m]??w,m==="stripe"&&(v.disabled=o.vinyl===!1),v.oninput=()=>{ue.custom[z.spec.id]=o,o[m]=C?v.checked:v.value,m==="vinyl"&&(i.querySelector("[data-part=stripe]").disabled=!v.checked),Gr()},v.onchange=fn}let u=Ve("label","Matr\xEDcula",i,"setting"),d=Ve("input",null,u);d.type="text",d.maxLength=8,d.autocomplete="off",d.placeholder="ZUPI",d.value=o.plate||"",d.oninput=()=>{d.value=d.value.toUpperCase().replace(/[^A-Z0-9 -]/g,"").slice(0,8),ue.custom[z.spec.id]=o,o.plate=d.value.trim(),Gr()},d.onchange=fn;let f=Ve("details",null,i);Ve("summary","Mejoras mec\xE1nicas",f);let g=ue.upgrades[z.spec.id]||{};for(let[m,p]of[["engine","Potencia"],["tires","Neum\xE1ticos"],["brakes","Frenos"]]){let w=g[m]||0,b=Ve("div",p+" \xB7 Nivel "+w+"/3",f,"setting"),v=700*(w+1),C=hn(w>=3?"M\xE1ximo":v+" CR",b,()=>{var P,A;ue.credits<v||w>=3||(ue.credits-=v,(P=ue.upgrades)[A=z.spec.id]??(P[A]={}),ue.upgrades[z.spec.id][m]=w+1,fn(),ra())});C.disabled=w>=3||ue.credits<v}let x=Ve("div",null,i,"actions");hn("Conducir",x,ts,!0),hn("Foto en carretera",x,Ou)}if(dn==="settings"){Ve("h2","A tu medida",i),qt("Calidad gr\xE1fica","quality","select",[["low","Bajo"],["medium","Medio"],["high","Alto"],["ultra","Ultra"],["cinema","Cinem\xE1tico"]]);let e=Ve("div",null,i,"looks");for(let[t,n,s]of[["Mediod\xEDa",13,"clear"],["Sol del valle",16,"clear"],["Atardecer",17.2,"clear"],["Lluvia",17.2,"rain"],["Noche",21,"clear"]]){let r=hn(t,e,()=>{ue.settings.hour=n,ue.settings.weather=s,i.querySelector("[data-key=hour]").value=n,i.querySelector("[data-key=weather]").value=s;for(let o of e.children)o.setAttribute("aria-pressed",String(o===r));fn()});r.setAttribute("aria-pressed",String(ue.settings.hour===n&&ue.settings.weather===s))}if(qt("Gu\xEDa de carrera y GPS en carretera","guidance","checkbox"),qt("Campo de visi\xF3n","fov","range",[45,90,1]),qt("Reflejos del coche \xB7 Medio o superior","reflections","checkbox"),qt("Reflejos en la lluvia \xB7 Medio o superior","wetReflections","checkbox"),qt("Realismo cinematogr\xE1fico \xB7 Medio o superior","cinematic","checkbox"),qt("Resoluci\xF3n din\xE1mica \xB7 Cine","adaptiveFps","select",[["0","Fija"],["30","Objetivo 30 FPS"],["60","Objetivo 60 FPS"],["120","Objetivo 120 FPS"],["144","Objetivo 144 FPS"]]),qt("Escala m\xE1xima \xB7 Cine","renderScale","range",[.55,1,.05]),qt("Nitidez \xB7 Cine","detailStrength","range",[0,1,.05]),qt("Sombras de contacto \xB7 Cine","contactShadows","checkbox"),qt("Desenfoque lateral a alta velocidad \xB7 Cine","motionBlur","checkbox"),qt("Rayos solares \xB7 Cine","sunRays","checkbox"),$p(),qt("Bloom","bloom","checkbox"),qt("Sonido","volume","range",[0,1,.05]),qt("Radio original","radio","range",[0,1,.05]),qt("Hora del d\xEDa","hour","range",[0,23.9,.1]),qt("Clima","weather","select",[["clear","Despejado"],["rain","Lluvia / asfalto mojado"]]),Ke.active&&!Ke.host){for(let t of i.querySelectorAll(".looks button,[data-key=weather],[data-key=hour]"))t.disabled=!0;Ve("p","El anfitri\xF3n elige la hora y el clima de la sala.",i)}for(let[t,n]of[["abs","ABS"],["traction","Control de tracci\xF3n"],["stability","Control de estabilidad"],["manual","Cambio manual"],["fps","Mostrar FPS"]])qt(n,t,"checkbox");qt("Sensibilidad","sensitivity","range",[.4,1.5,.05]),qt("Zona muerta del mando","deadzone","range",[.05,.35,.01]),Ve("p","WASD / flechas conducir \xB7 Espacio freno de mano \xB7 C c\xE1maras \xB7 M mapa \xB7 R recuperar \xB7 L luces \xB7 Esc pausa \xB7 Q/E marchas. Mando con gatillos y joystick. La calidad recomendada inicial es Medio.",i)}if(dn==="profile"){Ve("h2","Tu viaje",i);let e=Ve("div",null,i,"cards");for(let[o,a]of[[ue.credits+" CR","Cr\xE9ditos"],["Nv. "+(1+Math.floor(ue.xp/500)),"Nivel"],[ue.discovered.length+"/"+_i.length,"Lugares descubiertos"],[Math.max(ue.distance,z.km).toFixed(2)+" km","Distancia"]]){let l=Ve("div",null,e,"card");Ve("b",o,l,"stat"),Ve("p",a,l)}let t=Ve("div",null,i,"actions");hn("Exportar progreso",t,Xy);let n=Ve("input",null,t);n.type="file",n.accept="application/json,.json",n.hidden=!0;let s=hn("Importar progreso",t,()=>n.click());s.disabled=!!Ge;let r=Ve("p",Ge?"Termina la carrera antes de importar.":"Al importar se conservan los coches y las mejores marcas de ambas partidas. Se mantiene el saldo m\xE1s alto.",i);r.setAttribute("role","status"),n.onchange=async()=>{let o=n.files[0];if(n.value="",!!o)try{if(o.size>131072)throw Error();let a=await o.text();if(!r.isConnected||Ge||ft!=="menu")return;let l=Np({...ue,distance:Math.max(ue.distance,z.km)},a,wn.map(h=>h.id),ji.map(h=>h.id),_i.map(h=>h.id));r.replaceChildren(),Ve("span","Tras combinar \xB7 "+l.owned.length+" coches \xB7 "+l.credits+" CR \xB7 "+l.distance.toFixed(2)+" km ",r);let c=hn("Combinar partidas",r,()=>{if(!Fp(l)){r.textContent="No se pudo guardar la copia. La partida actual sigue intacta.";return}ue=l,z.km=l.distance,Du(l.selected),De("saveStatus").textContent="Progreso combinado en este navegador."},!0);c.dataset.action="import"}catch{r.textContent="Archivo incompatible. Selecciona una copia JSON exportada desde Piloto."}},hn("Reparar veh\xEDculo \xB7 gratis",t,()=>{z.damage=0,oi("Veh\xEDculo reparado")}),Ve("p","Este piloto es local a este navegador. ZUPI a\xFAn no dispone de un servidor de cuentas y recompensas conectado a Horizon. Las salas online son independientes del progreso individual.",i)}}function qy(){De("speed").textContent=Math.round(z.speed*3.6),De("gear").textContent=z.reverse?"R":z.gear,De("rpm").style.width=Math.min(100,z.rpm/z.spec.redline*100)+"%",De("bank").textContent=Ke.active?Ke.pending.size?"SOLICITUD \xB7 PAUSA \u2192 ONLINE":"P"+Ke.id+" \xB7 "+Ke.total+"/8"+(Ke.host?" \xB7 HOST":Ke.ping!=null?" \xB7 "+Ke.ping+" ms":""):ue.credits.toLocaleString("es-ES")+" CR",De("eventName").textContent=Ge?Ge.event.name.toUpperCase():"CONDUCCI\xD3N LIBRE";let i={asphalt:"ASFALTO",grass:"HIERBA",dirt:"TIERRA",sand:"ARENA"};if(De("surface").textContent=(i[qo(z.x,z.z)]||"CAMINO")+(Bn.wet>.3?" \xB7 MOJADO":""),De("driveInfo").textContent=[ue.settings.abs?"ABS":"",ue.settings.traction?"TCS":"",ue.settings.stability?"ESC":"",Vc>0?"DRIFT "+Math.floor(Vc):"",z.damage>1?"DA\xD1OS "+Math.round(z.damage)+"%":"",ue.settings.fps?Bu+" FPS":"",ue.settings.fps&&ue.settings.cinematic&&ue.settings.quality!=="low"?Math.round(Wc*100)+" %":""].filter(Boolean).join(" \xB7 "),Ge){if(De("raceLabel").textContent=Ge.countdown>0?"SALIDA":"CONTRARRELOJ",De("raceTime").textContent=Ge.countdown>0?Math.ceil(Ge.countdown):Ge.time.toFixed(2)+" s",De("raceCheck").textContent=Math.min(Ge.at,Ge.checkpoints.length-1)+" / "+(Ge.checkpoints.length-1),Ge.online&&Ge.countdown<=0){let t=wc(Ke.board).findIndex(n=>n.id===Ke.id)+1;De("raceLabel").textContent=(Ge.finish!=null?"META":"ONLINE")+" \xB7 "+t+"\xBA / "+Ke.total}}else De("raceLabel").textContent="",De("raceTime").textContent="",De("raceCheck").textContent="";let e=_i.reduce((t,n)=>Math.hypot(t.x-z.x,t.z-z.z)<Math.hypot(n.x-z.x,n.z-z.z)?t:n);De("place").textContent=zn?"DESTINO \xB7 "+Math.round(Math.hypot(z.x-zn.x,z.z-zn.z))+" m":e.name.toUpperCase()}var ks;function Yy(i){if(na)return;requestAnimationFrame(Qp);let e=(i-kc)/1e3||.016,t=Math.min(.06,e);kc=i,jo+=t,Wc=Fy.sample(e,ue.settings,ft==="drive"),Tu++,Bc+=e,Bc>.8&&(Bu=Math.round(Tu/Bc),Tu=Bc=0),Ot.info.reset();let n=Iu(),s=ks||{...z};if(ft==="drive"){Os+=t;let l=0;for(;Os>=Yo&&l++<8;)s={...z},z.braking=n.brake>.1,z.reverse=n.brake>.1&&z.vx*-Math.sin(z.yaw)+z.vz*-Math.cos(z.yaw)<0,Ge?.countdown>0&&(n.gas=0,n.brake=1),Yf(z,n,Yo,{locked:Ge?.countdown>0,assist:ue.settings,upgrades:ue.upgrades[z.spec.id],wet:Bn.wet}),n.shift=0,Os-=Yo;if(ks=s,By(t),Ke.active||Vy(t),Gy(t,n),!Ke.active)for(let c of _i)!ue.discovered.includes(c.id)&&Math.hypot(z.x-c.x,z.z-c.z)<28&&(ue.discovered.push(c.id),ue.credits+=250,ue.xp+=100,oi(c.name+" descubierto \xB7 +250 CR"),fn());Su+=t,Su>12&&(fn(),Su=0)}else Os=0;if(Gc.clear(),ft==="menu"&&dn==="garage"){An.enabled=!1,Ru??(Ru=xp()),Au.weight.value=0,Bt.cabin.glints.visible=Bt.cabin.mirrorBody.visible=!1,Hr&&(Ru.render(Ot,Bt,z,Pu),Hr=!1),zs.update(z,n,ue.settings,!0,t);return}Hr=!0,Hy(t),Bn=It.update(z,jo,Ke.weather?{...ue.settings,...Ke.weather}:ue.settings,t),Ke.active&&sa.update(t,z);let r=ft==="drive"?Os/Yo:1,o={...z,x:s.x+(z.x-s.x)*r,y:s.y+(z.y-s.y)*r,z:s.z+(z.z-s.z)*r};o.interior=ft==="drive"&&_n===4;let a=o.interior&&Mt.aspect>1.45&&Mt.fov>=56;document.body.classList.contains("cockpit")!==a&&document.body.classList.toggle("cockpit",a),o.hour=Bn.hour,o.route=es,o.destination=zn,Hp(z,Ge,es,ft==="drive"&&ue.settings.guidance),Bt.update(o,ft==="drive"?t:0,ta||Bn.hour<7||Bn.hour>18),Au.update(Ot,It,Bt,o,ue.settings,jo,Bn,ft==="photo"),Gp.update(Ot,It,Mt,o,ue.settings.wetReflections?Bn.wet:0,ue.settings.quality,jo),Vp.update(Ot,It.scene,o,Bt.cabin,o.interior&&ue.settings.quality!=="low",t),zs.update(z,n,ue.settings,ft!=="drive",t),jp(),zc>0&&(zc-=t,zc<=0&&De("toast").classList.remove("on")),qy(),(!a||innerWidth<900||!matchMedia("(pointer:fine)").matches)&&Nu(De("mini")),De("mapDialog").open&&Nu(De("mapCanvas"),!0)}function jp(){if(ue.settings.quality!=="low"&&ue.settings.cinematic){ea??(ea=fp(Ot)),ea.render(It,Mt,ue.settings,Bn,ft==="drive"?Wc:ue.settings.renderScale,ft==="drive"&&_n<2?z.speed:0);return}ea?.release(),ue.settings.bloom?(Si||(Si=new Uc(Ot),Si.addPass(new Nc(It.scene,Mt)),Si.addPass(new kr(new ce(innerWidth,innerHeight),.25,.5,.86)),Si.addPass(new Fc)),Si.render()):Ot.render(It.scene,Mt)}async function Zy(){try{Ot=new _c({canvas:De("view"),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0}),Ot.info.autoReset=!1,Ot.outputColorSpace=Dt,Ot.toneMapping=Cr,Ot.toneMappingExposure=1.04,Ot.shadowMap.type=ml;let i=Ot.getContext(),e=i.getExtension("WEBGL_debug_renderer_info"),t=e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):"";!ue.settings.customQuality&&(/swiftshader|llvmpipe|software/i.test(t)||matchMedia("(pointer:coarse)").matches)&&(ue.settings.quality="low"),It=await Dp(Ot,Mt,ue.settings),sa=up(It.scene),Hp=qf(It.scene),Cu=Lp(It.scene),Bt=Br(z.spec,ue.paints[z.spec.id]),It.scene.add(Bt.root),z.km=ue.distance,z.yaw=-Math.PI/2,An=new Ic(Mt,De("view")),An.minDistance=2.84,An.enablePan=!1,An.maxDistance=18,An.maxPolarAngle=Math.PI*.48,An.enableDamping=!0,Mt.position.set(z.x+7,z.y+3,z.z+8),Bs.set(z.x,z.y,z.z),It.update(z,0,ue.settings,.016),Jp(),Xp(),Gr(),window.addEventListener("resize",qp),window.addEventListener("keydown",r=>{if(!r.target.closest("input,select,textarea")&&(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(r.code)&&r.preventDefault(),un.has(r.code)||Gc.add(r.code),un.add(r.code),!r.repeat)){if(r.code==="Escape"){if(r.preventDefault(),De("mapDialog").open){De("mapClose").click();return}ft==="photo"?kp():ft==="drive"?si():ts()}r.code==="KeyC"&&ft==="drive"&&(_n=(_n+1)%6,ai=!0,oi(["C\xE1mara cercana","C\xE1mara lejana","Cap\xF3","Parachoques","Interior","Cinem\xE1tica"][_n])),r.code==="KeyM"&&Fu(),r.code==="KeyR"&&ft==="drive"&&Op(),r.code==="KeyL"&&(ta=!ta)}}),window.addEventListener("keyup",r=>un.delete(r.code)),window.addEventListener("blur",()=>{un.clear(),ri.clear(),ft==="drive"&&si()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(un.clear(),ri.clear(),fn(),ft==="drive"&&si()),kc=performance.now()}),window.addEventListener("pagehide",()=>{Ke.phase!=="idle"&&Ke.leave(),fn()}),document.querySelectorAll("[data-touch]").forEach(r=>{r.addEventListener("pointerdown",o=>{o.preventDefault(),r.setPointerCapture(o.pointerId),ri.add(r.dataset.touch),zs.start()});for(let o of["pointerup","pointercancel","lostpointercapture"])r.addEventListener(o,()=>ri.delete(r.dataset.touch))}),De("touchCamera").onclick=()=>{_n=(_n+1)%6,ai=!0},De("touchMap").onclick=Fu,De("pause").onclick=()=>si(),De("close").onclick=ts,De("menu").addEventListener("cancel",r=>{r.preventDefault(),ts()}),document.querySelectorAll("[data-tab]").forEach(r=>r.onclick=()=>{dn=r.dataset.tab,ra()}),De("mapClose").onclick=()=>{De("mapDialog").close(),De("menu").open||(ft="drive")},De("mapDialog").addEventListener("cancel",r=>{r.preventDefault(),De("mapClose").click()});let n=De("mapCanvas"),s;n.onpointerdown=r=>{s={x:r.clientX,y:r.clientY,px:Qi.x,pz:Qi.z},n.setPointerCapture(r.pointerId)},n.onpointermove=r=>{if(!s)return;let o=n.getBoundingClientRect();Qi.x=s.px-(r.clientX-s.x)*n.width/o.width/Qo(),Qi.z=s.pz-(r.clientY-s.y)*n.height/o.height/Qo()},n.onpointerup=r=>{if(s){if(Math.hypot(r.clientX-s.x,r.clientY-s.y)<6){let o=n.getBoundingClientRect();zn={x:((r.clientX-o.left)*n.width/o.width-n.width/2)/Qo()+Qi.x,z:((r.clientY-o.top)*n.height/o.height-n.height/2)/Qo()+Qi.z},zn.x=mt(zn.x,-1700,1700),zn.z=mt(zn.z,-1810,650),es=Xf(z,zn),De("mapNote").textContent="Itinerario calculado \xB7 "+Math.round(es.reduce((a,l,c)=>c?a+Math.hypot(l.x-es[c-1].x,l.z-es[c-1].z):0,0))+" m por carretera"}s=null}},n.onwheel=r=>{r.preventDefault(),Hc=mt(Hc*(r.deltaY>0?.85:1.15),.6,4)},n.onpointercancel=()=>s=null,De("photoExit").onclick=kp,De("photoSave").onclick=()=>{jp(),De("view").toBlob(r=>{if(!r)return;let o=document.createElement("a");o.href=URL.createObjectURL(r),o.download="ZUPI-Horizon-foto.png",o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),1e3)})},window.addEventListener("message",r=>{r.origin!==location.origin||!r.data?.zupiHorizon||(r.data.type==="pause"&&ft==="drive"&&si(),r.data.type==="resume"&&ts(),r.data.type==="dispose"&&(na=!0,Ke.leave(),zs.dispose(),Ru?.dispose(),Gp.dispose(),Au.dispose(),Vp.dispose(),Cu.dispose(),It.dispose(),Bt.dispose(),Si?.passes.forEach(o=>o.dispose()),ea?.dispose(),Si?.dispose(),Ot.dispose()))}),De("loading").style.display="none",si(),kc=performance.now(),requestAnimationFrame(Qp),window.__horizon={renderer:t,car:z,getCar:()=>z,online:()=>({phase:Ke.phase,id:Ke.id,count:Ke.total,ping:Ke.ping,event:Ke.event?.id,rows:Ke.board.map(r=>({id:r.id,x:r.a[2],z:r.a[4],at:r.at,finish:r.finish}))}),getData:()=>ue,scene:It.scene,stats:()=>({fps:Bu,sectors:Bn.sectors,sceneScale:ea&&ue.settings.cinematic&&ue.settings.quality!=="low"?Wc:1,calls:Ot.info.render.calls,triangles:Ot.info.render.triangles}),startEvent:zu,reset:Op,openMenu:si,photoMode:Ou}}catch(i){De("loading").style.display="none",De("fatal").hidden=!1;let e=De("fatal");/webgl|context/i.test(i.message)?(Ve("h2","Horizon necesita WebGL 2",e),Ve("p","Este navegador no ha podido iniciar los gr\xE1ficos 3D. Prueba con la aceleraci\xF3n gr\xE1fica activada o con otro navegador compatible.",e),hn("Reintentar",e,()=>location.reload(),!0)):e.textContent="Horizon no puede iniciarse en este navegador. "+i.message,console.error(i)}}function Qp(i){try{Yy(i)}catch(e){na=!0,zs.dispose(),De("fatal").hidden=!1,De("fatal").textContent="No se ha podido continuar. Recarga para recuperar el \xFAltimo guardado. "+e.message,console.error(e)}}function kp(){ai=!0,ft="drive",De("photo").style.display="none",Xc(!1),An.enabled=!1,zs.start()}Zy();})();
