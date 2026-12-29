/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var F2=Object.defineProperty;var O2=(n,e)=>{for(var t in e)F2(n,t,{get:e[t],enumerable:!0})};var Zy=0,Pm=1,Ky=2;var oh=1,jy=2,Yc=3,Wa=0,Ds=1,Po=2,Al=0,$c=1,Lm=2,Dm=3,Nm=4,Vd=5;var Rl=100,Qy=101,ex=102,tx=103,nx=104,ah=200,Wd=201,Gd=202,ix=203,km=204,Um=205,sx=206,rx=207,ox=208,ax=209,lx=210,cx=211,ux=212,hx=213,fx=214,cd=0,ud=1,hd=2,zc=3,fd=4,dd=5,pd=6,md=7,Fm=0,dx=1,px=2,Lo=0,Om=1,zm=2,Bm=3,Hm=4,Vm=5,Wm=6,Gm=7;var qm=300,la=301,Ga=302,lh=303,ch=304,Oa=1e3,Ao=1001,gd=1002,Pi=1003,qd=1004;var Xm=1005;var Ji=1006,mx=1007;var Zr=1008;var Cr=1009,Ym=1010,$m=1011,Jc=1012,Xd=1013,ho=1014,Ir=1015,fo=1016,Yd=1017,$d=1018,Cl=1020,Jm=35902,Zm=35899,Km=1021,jm=1022,ir=1023,Co=1026,Do=1027,Zc=1028,Jd=1029,qa=1030,Zd=1031;var Kd=1033,uh=33776,hh=33777,fh=33778,dh=33779,jd=35840,Qd=35841,e0=35842,t0=35843,n0=36196,i0=37492,s0=37496,r0=37488,o0=37489,ph=37490,a0=37491,l0=37808,c0=37809,u0=37810,h0=37811,f0=37812,d0=37813,p0=37814,m0=37815,g0=37816,y0=37817,x0=37818,v0=37819,_0=37820,b0=37821,w0=36492,S0=36494,M0=36495,E0=36283,T0=36284,mh=36285,A0=36286;var Vu=2300,yd=2301,od=2302,Em=2303,Tm=2400,Am=2401,Rm=2402;var gx=3200;var Qm=0,yx=1,ca="",Tr="srgb",Sl="srgb-linear",Wu="linear",Ci="srgb";var ad=7680;var xx=519,vx=512,_x=513,bx=514,eg=515,wx=516,Sx=517,tg=518,ng=519,Mx=35044,Il=35048;var ig="300 es",Yr=2e3,Gu=2001;function z2(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var B2={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(B2.Float16Array=Float16Array);function H2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Bc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ex(){let n=Bc("canvas");return n.style.display="block",n}var Sy={},Hc=null;function sg(...n){let e="THREE."+n.shift();Hc?Hc("log",e,...n):console.log(e,...n)}function Tx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Pn(...n){n=Tx(n);let e="THREE."+n.shift();if(Hc)Hc("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Rn(...n){n=Tx(n);let e="THREE."+n.shift();if(Hc)Hc("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ro(...n){let e=n.join(" ");e in Sy||(Sy[e]=!0,Pn(...n))}function Ax(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Rx={[cd]:cd,[hd]:pd,[fd]:fd,[zc]:dd,[ud]:ud,[pd]:hd,[md]:md,[dd]:zc},Io=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Hs=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nm=Math.PI/180,xd=180/Math.PI;function gh(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Hs[n&255]+Hs[n>>8&255]+Hs[n>>16&255]+Hs[n>>24&255]+"-"+Hs[e&255]+Hs[e>>8&255]+"-"+Hs[e>>16&15|64]+Hs[e>>24&255]+"-"+Hs[t&63|128]+Hs[t>>8&255]+"-"+Hs[t>>16&255]+Hs[t>>24&255]+Hs[i&255]+Hs[i>>8&255]+Hs[i>>16&255]+Hs[i>>24&255]).toLowerCase()}function ri(n,e,t){return Math.max(e,Math.min(t,n))}function V2(n,e){return(n%e+e)%e}function im(n,e,t){return(1-t)*n+t*e}function R0(n){return Math.pow(2,Math.floor(Math.log2(n)))}function rg(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function W2(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=rg(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function G2(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=rg(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ug=class ug{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ri(this.x,e.x,t.x),this.y=ri(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ri(this.x,e,t),this.y=ri(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ri(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ri(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ug.prototype.isVector2=!0;var Jn=ug,ei=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,c){let a=i[s+0],u=i[s+1],y=i[s+2],g=i[s+3],d=r[o+0],x=r[o+1],w=r[o+2],A=r[o+3];if(g!==A||a!==d||u!==x||y!==w){let f=a*d+u*x+y*w+g*A;f<0&&(d=-d,x=-x,w=-w,A=-A,f=-f);let p=1-c;if(f<.9995){let _=Math.acos(f),E=Math.sin(_);p=Math.sin(p*_)/E,c=Math.sin(c*_)/E,a=a*p+d*c,u=u*p+x*c,y=y*p+w*c,g=g*p+A*c}else{a=a*p+d*c,u=u*p+x*c,y=y*p+w*c,g=g*p+A*c;let _=1/Math.sqrt(a*a+u*u+y*y+g*g);a*=_,u*=_,y*=_,g*=_}}e[t]=a,e[t+1]=u,e[t+2]=y,e[t+3]=g}static multiplyQuaternionsFlat(e,t,i,s,r,o){let c=i[s],a=i[s+1],u=i[s+2],y=i[s+3],g=r[o],d=r[o+1],x=r[o+2],w=r[o+3];return e[t]=c*w+y*g+a*x-u*d,e[t+1]=a*w+y*d+u*g-c*x,e[t+2]=u*w+y*x+c*d-a*g,e[t+3]=y*w-c*g-a*d-u*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,c=Math.cos,a=Math.sin,u=c(i/2),y=c(s/2),g=c(r/2),d=a(i/2),x=a(s/2),w=a(r/2);switch(o){case"XYZ":this._x=d*y*g+u*x*w,this._y=u*x*g-d*y*w,this._z=u*y*w+d*x*g,this._w=u*y*g-d*x*w;break;case"YXZ":this._x=d*y*g+u*x*w,this._y=u*x*g-d*y*w,this._z=u*y*w-d*x*g,this._w=u*y*g+d*x*w;break;case"ZXY":this._x=d*y*g-u*x*w,this._y=u*x*g+d*y*w,this._z=u*y*w+d*x*g,this._w=u*y*g-d*x*w;break;case"ZYX":this._x=d*y*g-u*x*w,this._y=u*x*g+d*y*w,this._z=u*y*w-d*x*g,this._w=u*y*g+d*x*w;break;case"YZX":this._x=d*y*g+u*x*w,this._y=u*x*g+d*y*w,this._z=u*y*w-d*x*g,this._w=u*y*g-d*x*w;break;case"XZY":this._x=d*y*g-u*x*w,this._y=u*x*g-d*y*w,this._z=u*y*w+d*x*g,this._w=u*y*g+d*x*w;break;default:Pn("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],c=t[5],a=t[9],u=t[2],y=t[6],g=t[10],d=i+c+g;if(d>0){let x=.5/Math.sqrt(d+1);this._w=.25/x,this._x=(y-a)*x,this._y=(r-u)*x,this._z=(o-s)*x}else if(i>c&&i>g){let x=2*Math.sqrt(1+i-c-g);this._w=(y-a)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+u)/x}else if(c>g){let x=2*Math.sqrt(1+c-i-g);this._w=(r-u)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(a+y)/x}else{let x=2*Math.sqrt(1+g-i-c);this._w=(o-s)/x,this._x=(r+u)/x,this._y=(a+y)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ri(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,c=t._x,a=t._y,u=t._z,y=t._w;return this._x=i*y+o*c+s*u-r*a,this._y=s*y+o*a+r*c-i*u,this._z=r*y+o*u+i*a-s*c,this._w=o*y-i*c-s*a-r*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,c=this.dot(e);c<0&&(i=-i,s=-s,r=-r,o=-o,c=-c);let a=1-t;if(c<.9995){let u=Math.acos(c),y=Math.sin(u);a=Math.sin(a*u)/y,t=Math.sin(t*u)/y,this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hg=class hg{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(My.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(My.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,c=e.z,a=e.w,u=2*(o*s-c*i),y=2*(c*t-r*s),g=2*(r*i-o*t);return this.x=t+a*u+o*g-c*y,this.y=i+a*y+c*u-r*g,this.z=s+a*g+r*y-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ri(this.x,e.x,t.x),this.y=ri(this.y,e.y,t.y),this.z=ri(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ri(this.x,e,t),this.y=ri(this.y,e,t),this.z=ri(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ri(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,c=t.y,a=t.z;return this.x=s*a-r*c,this.y=r*o-i*a,this.z=i*c-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sm.copy(this).projectOnVector(e),this.sub(sm)}reflect(e){return this.sub(sm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ri(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hg.prototype.isVector3=!0;var he=hg,sm=new he,My=new ei,fg=class fg{constructor(e,t,i,s,r,o,c,a,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,c,a,u)}set(e,t,i,s,r,o,c,a,u){let y=this.elements;return y[0]=e,y[1]=s,y[2]=c,y[3]=t,y[4]=r,y[5]=a,y[6]=i,y[7]=o,y[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],c=i[3],a=i[6],u=i[1],y=i[4],g=i[7],d=i[2],x=i[5],w=i[8],A=s[0],f=s[3],p=s[6],_=s[1],E=s[4],S=s[7],T=s[2],v=s[5],m=s[8];return r[0]=o*A+c*_+a*T,r[3]=o*f+c*E+a*v,r[6]=o*p+c*S+a*m,r[1]=u*A+y*_+g*T,r[4]=u*f+y*E+g*v,r[7]=u*p+y*S+g*m,r[2]=d*A+x*_+w*T,r[5]=d*f+x*E+w*v,r[8]=d*p+x*S+w*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],c=e[5],a=e[6],u=e[7],y=e[8];return t*o*y-t*c*u-i*r*y+i*c*a+s*r*u-s*o*a}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],c=e[5],a=e[6],u=e[7],y=e[8],g=y*o-c*u,d=c*a-y*r,x=u*r-o*a,w=t*g+i*d+s*x;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=g*A,e[1]=(s*u-y*i)*A,e[2]=(c*i-s*o)*A,e[3]=d*A,e[4]=(y*t-s*a)*A,e[5]=(s*r-c*t)*A,e[6]=x*A,e[7]=(i*a-u*t)*A,e[8]=(o*t-i*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,c){let a=Math.cos(r),u=Math.sin(r);return this.set(i*a,i*u,-i*(a*o+u*c)+o+e,-s*u,s*a,-s*(-u*o+a*c)+c+t,0,0,1),this}scale(e,t){return Ro("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rm.makeScale(e,t)),this}rotate(e){return Ro("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rm.makeRotation(-e)),this}translate(e,t){return Ro("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rm.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fg.prototype.isMatrix3=!0;var Un=fg,rm=new Un,Ey=new Un().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ty=new Un().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function q2(){let n={enabled:!0,workingColorSpace:Sl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ci&&(s.r=ra(s.r),s.g=ra(s.g),s.b=ra(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ci&&(s.r=Oc(s.r),s.g=Oc(s.g),s.b=Oc(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ca?Wu:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Sl]:{primaries:e,whitePoint:i,transfer:Wu,toXYZ:Ey,fromXYZ:Ty,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tr},outputColorSpaceConfig:{drawingBufferColorSpace:Tr}},[Tr]:{primaries:e,whitePoint:i,transfer:Ci,toXYZ:Ey,fromXYZ:Ty,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tr}}}),n}var si=q2();function ra(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Oc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Sc,vd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Sc===void 0&&(Sc=Bc("canvas")),Sc.width=e.width,Sc.height=e.height;let s=Sc.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Sc}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bc("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ra(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ra(t[i]/255)*255):t[i]=ra(t[i]);return{data:t,width:e.width,height:e.height}}else return Pn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},X2=0,Vc=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:X2++}),this.uuid=gh(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?r.push(om(s[o].image)):r.push(om(s[o]))}else r=om(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function om(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Pn("Texture: Unable to serialize Texture."),{})}var Y2=0,am=new he,nr=class n extends Io{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ao,s=Ao,r=Ji,o=Zr,c=ir,a=Cr,u=n.DEFAULT_ANISOTROPY,y=ca){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y2++}),this.uuid=gh(),this.name="",this.source=new Vc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=a,this.offset=new Jn(0,0),this.repeat=new Jn(1,1),this.center=new Jn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Un,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=y,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(am).x}get height(){return this.source.getSize(am).y}get depth(){return this.source.getSize(am).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Pn(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pn(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Oa:e.x=e.x-Math.floor(e.x);break;case Ao:e.x=e.x<0?0:1;break;case gd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Oa:e.y=e.y-Math.floor(e.y);break;case Ao:e.y=e.y<0?0:1;break;case gd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nr.DEFAULT_IMAGE=null;nr.DEFAULT_MAPPING=qm;nr.DEFAULT_ANISOTROPY=1;var dg=class dg{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ri(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,a=e.elements,u=a[0],y=a[4],g=a[8],d=a[1],x=a[5],w=a[9],A=a[2],f=a[6],p=a[10];if(Math.abs(y-d)<.01&&Math.abs(g-A)<.01&&Math.abs(w-f)<.01){if(Math.abs(y+d)<.1&&Math.abs(g+A)<.1&&Math.abs(w+f)<.1&&Math.abs(u+x+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(u+1)/2,S=(x+1)/2,T=(p+1)/2,v=(y+d)/4,m=(g+A)/4,M=(w+f)/4;return E>S&&E>T?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=v/i,r=m/i):S>T?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=v/s,r=M/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=m/r,s=M/r),this.set(i,s,r,t),this}let _=Math.sqrt((f-w)*(f-w)+(g-A)*(g-A)+(d-y)*(d-y));return Math.abs(_)<.001&&(_=1),this.x=(f-w)/_,this.y=(g-A)/_,this.z=(d-y)/_,this.w=Math.acos((u+x+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ri(this.x,e.x,t.x),this.y=ri(this.y,e.y,t.y),this.z=ri(this.z,e.z,t.z),this.w=ri(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ri(this.x,e,t),this.y=ri(this.y,e,t),this.z=ri(this.z,e,t),this.w=ri(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ri(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};dg.prototype.isVector4=!0;var Ei=dg,_d=class extends Io{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ji,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ei(0,0,e,t),this.scissorTest=!1,this.viewport=new Ei(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new nr({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ji,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let c=this.textures[r],a=c.images?c.images[0]:c.image;a.width=e,a.height=t,a.depth=i,c.isData3DTexture!==!0&&(c.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ls=class extends _d{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},qu=class extends nr{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Ao,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bd=class extends nr{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Ao,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Hd=class Hd{constructor(e,t,i,s,r,o,c,a,u,y,g,d,x,w,A,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,c,a,u,y,g,d,x,w,A,f)}set(e,t,i,s,r,o,c,a,u,y,g,d,x,w,A,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=c,p[13]=a,p[2]=u,p[6]=y,p[10]=g,p[14]=d,p[3]=x,p[7]=w,p[11]=A,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hd().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Mc.setFromMatrixColumn(e,0).length(),r=1/Mc.setFromMatrixColumn(e,1).length(),o=1/Mc.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),c=Math.sin(i),a=Math.cos(s),u=Math.sin(s),y=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let d=o*y,x=o*g,w=c*y,A=c*g;t[0]=a*y,t[4]=-a*g,t[8]=u,t[1]=x+w*u,t[5]=d-A*u,t[9]=-c*a,t[2]=A-d*u,t[6]=w+x*u,t[10]=o*a}else if(e.order==="YXZ"){let d=a*y,x=a*g,w=u*y,A=u*g;t[0]=d+A*c,t[4]=w*c-x,t[8]=o*u,t[1]=o*g,t[5]=o*y,t[9]=-c,t[2]=x*c-w,t[6]=A+d*c,t[10]=o*a}else if(e.order==="ZXY"){let d=a*y,x=a*g,w=u*y,A=u*g;t[0]=d-A*c,t[4]=-o*g,t[8]=w+x*c,t[1]=x+w*c,t[5]=o*y,t[9]=A-d*c,t[2]=-o*u,t[6]=c,t[10]=o*a}else if(e.order==="ZYX"){let d=o*y,x=o*g,w=c*y,A=c*g;t[0]=a*y,t[4]=w*u-x,t[8]=d*u+A,t[1]=a*g,t[5]=A*u+d,t[9]=x*u-w,t[2]=-u,t[6]=c*a,t[10]=o*a}else if(e.order==="YZX"){let d=o*a,x=o*u,w=c*a,A=c*u;t[0]=a*y,t[4]=A-d*g,t[8]=w*g+x,t[1]=g,t[5]=o*y,t[9]=-c*y,t[2]=-u*y,t[6]=x*g+w,t[10]=d-A*g}else if(e.order==="XZY"){let d=o*a,x=o*u,w=c*a,A=c*u;t[0]=a*y,t[4]=-g,t[8]=u*y,t[1]=d*g+A,t[5]=o*y,t[9]=x*g-w,t[2]=w*g-x,t[6]=c*y,t[10]=A*g+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($2,e,J2)}lookAt(e,t,i){let s=this.elements;return Mr.subVectors(e,t),Mr.lengthSq()===0&&(Mr.z=1),Mr.normalize(),Na.crossVectors(i,Mr),Na.lengthSq()===0&&(Math.abs(i.z)===1?Mr.x+=1e-4:Mr.z+=1e-4,Mr.normalize(),Na.crossVectors(i,Mr)),Na.normalize(),Nf.crossVectors(Mr,Na),s[0]=Na.x,s[4]=Nf.x,s[8]=Mr.x,s[1]=Na.y,s[5]=Nf.y,s[9]=Mr.y,s[2]=Na.z,s[6]=Nf.z,s[10]=Mr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],c=i[4],a=i[8],u=i[12],y=i[1],g=i[5],d=i[9],x=i[13],w=i[2],A=i[6],f=i[10],p=i[14],_=i[3],E=i[7],S=i[11],T=i[15],v=s[0],m=s[4],M=s[8],N=s[12],R=s[1],I=s[5],B=s[9],L=s[13],D=s[2],z=s[6],W=s[10],O=s[14],se=s[3],U=s[7],F=s[11],H=s[15];return r[0]=o*v+c*R+a*D+u*se,r[4]=o*m+c*I+a*z+u*U,r[8]=o*M+c*B+a*W+u*F,r[12]=o*N+c*L+a*O+u*H,r[1]=y*v+g*R+d*D+x*se,r[5]=y*m+g*I+d*z+x*U,r[9]=y*M+g*B+d*W+x*F,r[13]=y*N+g*L+d*O+x*H,r[2]=w*v+A*R+f*D+p*se,r[6]=w*m+A*I+f*z+p*U,r[10]=w*M+A*B+f*W+p*F,r[14]=w*N+A*L+f*O+p*H,r[3]=_*v+E*R+S*D+T*se,r[7]=_*m+E*I+S*z+T*U,r[11]=_*M+E*B+S*W+T*F,r[15]=_*N+E*L+S*O+T*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],c=e[5],a=e[9],u=e[13],y=e[2],g=e[6],d=e[10],x=e[14],w=e[3],A=e[7],f=e[11],p=e[15],_=a*x-u*d,E=c*x-u*g,S=c*d-a*g,T=o*x-u*y,v=o*d-a*y,m=o*g-c*y;return t*(A*_-f*E+p*S)-i*(w*_-f*T+p*v)+s*(w*E-A*T+p*m)-r*(w*S-A*v+f*m)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],c=e[9],a=e[2],u=e[6],y=e[10];return t*(o*y-c*u)-i*(r*y-c*a)+s*(r*u-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],c=e[5],a=e[6],u=e[7],y=e[8],g=e[9],d=e[10],x=e[11],w=e[12],A=e[13],f=e[14],p=e[15],_=t*c-i*o,E=t*a-s*o,S=t*u-r*o,T=i*a-s*c,v=i*u-r*c,m=s*u-r*a,M=y*A-g*w,N=y*f-d*w,R=y*p-x*w,I=g*f-d*A,B=g*p-x*A,L=d*p-x*f,D=_*L-E*B+S*I+T*R-v*N+m*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/D;return e[0]=(c*L-a*B+u*I)*z,e[1]=(s*B-i*L-r*I)*z,e[2]=(A*m-f*v+p*T)*z,e[3]=(d*v-g*m-x*T)*z,e[4]=(a*R-o*L-u*N)*z,e[5]=(t*L-s*R+r*N)*z,e[6]=(f*S-w*m-p*E)*z,e[7]=(y*m-d*S+x*E)*z,e[8]=(o*B-c*R+u*M)*z,e[9]=(i*R-t*B-r*M)*z,e[10]=(w*v-A*S+p*_)*z,e[11]=(g*S-y*v-x*_)*z,e[12]=(c*N-o*I-a*M)*z,e[13]=(t*I-i*N+s*M)*z,e[14]=(A*E-w*T-f*_)*z,e[15]=(y*T-g*E+d*_)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,c=e.y,a=e.z,u=r*o,y=r*c;return this.set(u*o+i,u*c-s*a,u*a+s*c,0,u*c+s*a,y*c+i,y*a-s*o,0,u*a-s*c,y*a+s*o,r*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,c=t._z,a=t._w,u=r+r,y=o+o,g=c+c,d=r*u,x=r*y,w=r*g,A=o*y,f=o*g,p=c*g,_=a*u,E=a*y,S=a*g,T=i.x,v=i.y,m=i.z;return s[0]=(1-(A+p))*T,s[1]=(x+S)*T,s[2]=(w-E)*T,s[3]=0,s[4]=(x-S)*v,s[5]=(1-(d+p))*v,s[6]=(f+_)*v,s[7]=0,s[8]=(w+E)*m,s[9]=(f-_)*m,s[10]=(1-(d+A))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Mc.set(s[0],s[1],s[2]).length(),c=Mc.set(s[4],s[5],s[6]).length(),a=Mc.set(s[8],s[9],s[10]).length();r<0&&(o=-o),oo.copy(this);let u=1/o,y=1/c,g=1/a;return oo.elements[0]*=u,oo.elements[1]*=u,oo.elements[2]*=u,oo.elements[4]*=y,oo.elements[5]*=y,oo.elements[6]*=y,oo.elements[8]*=g,oo.elements[9]*=g,oo.elements[10]*=g,t.setFromRotationMatrix(oo),i.x=o,i.y=c,i.z=a,this}makePerspective(e,t,i,s,r,o,c=Yr,a=!1){let u=this.elements,y=2*r/(t-e),g=2*r/(i-s),d=(t+e)/(t-e),x=(i+s)/(i-s),w,A;if(a)w=r/(o-r),A=o*r/(o-r);else if(c===Yr)w=-(o+r)/(o-r),A=-2*o*r/(o-r);else if(c===Gu)w=-o/(o-r),A=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return u[0]=y,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=g,u[9]=x,u[13]=0,u[2]=0,u[6]=0,u[10]=w,u[14]=A,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,r,o,c=Yr,a=!1){let u=this.elements,y=2/(t-e),g=2/(i-s),d=-(t+e)/(t-e),x=-(i+s)/(i-s),w,A;if(a)w=1/(o-r),A=o/(o-r);else if(c===Yr)w=-2/(o-r),A=-(o+r)/(o-r);else if(c===Gu)w=-1/(o-r),A=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return u[0]=y,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=g,u[9]=0,u[13]=x,u[2]=0,u[6]=0,u[10]=w,u[14]=A,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Hd.prototype.isMatrix4=!0;var zn=Hd,Mc=new he,oo=new zn,$2=new he(0,0,0),J2=new he(1,1,1),Na=new he,Nf=new he,Mr=new he,Ay=new zn,Ry=new ei,gs=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],c=s[8],a=s[1],u=s[5],y=s[9],g=s[2],d=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(ri(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-y,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ri(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(c,x),this._z=Math.atan2(a,u)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(ri(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-ri(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(d,x),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(ri(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-y,u),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(c,x));break;case"XZY":this._z=Math.asin(-ri(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-y,x),this._y=0);break;default:Pn("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ay.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ay,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ry.setFromEuler(this),this.setFromQuaternion(Ry,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gs.DEFAULT_ORDER="XYZ";var Xu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Z2=0,Cy=new he,Ec=new ei,ea=new zn,kf=new he,Uu=new he,K2=new he,j2=new ei,Iy=new he(1,0,0),Py=new he(0,1,0),Ly=new he(0,0,1),Dy={type:"added"},Q2={type:"removed"},Tc={type:"childadded",child:null},lm={type:"childremoved",child:null},cm=!0,um=!0,$r=class n extends Io{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z2++}),this.uuid=gh(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new he,t=new gs,i=new ei,s=new he(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zn},normalMatrix:{value:new Un}}),this.matrix=new zn,this.matrixWorld=new zn,this.matrixAutoUpdate=cm,this.matrixWorldAutoUpdate=um,this.matrixWorldNeedsUpdate=!1,this.layers=new Xu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ec.setFromAxisAngle(e,t),this.quaternion.multiply(Ec),this}rotateOnWorldAxis(e,t){return Ec.setFromAxisAngle(e,t),this.quaternion.premultiply(Ec),this}rotateX(e){return this.rotateOnAxis(Iy,e)}rotateY(e){return this.rotateOnAxis(Py,e)}rotateZ(e){return this.rotateOnAxis(Ly,e)}translateOnAxis(e,t){return Cy.copy(e).applyQuaternion(this.quaternion),this.position.add(Cy.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Iy,e)}translateY(e){return this.translateOnAxis(Py,e)}translateZ(e){return this.translateOnAxis(Ly,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ea.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?kf.copy(e):kf.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Uu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ea.lookAt(Uu,kf,this.up):ea.lookAt(kf,Uu,this.up),this.quaternion.setFromRotationMatrix(ea),s&&(ea.extractRotation(s.matrixWorld),Ec.setFromRotationMatrix(ea),this.quaternion.premultiply(Ec.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Rn("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dy),Tc.child=e,this.dispatchEvent(Tc),Tc.child=null):Rn("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Q2),lm.child=e,this.dispatchEvent(lm),lm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ea.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ea.multiply(e.parent.matrixWorld)),e.applyMatrix4(ea),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dy),Tc.child=e,this.dispatchEvent(Tc),Tc.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uu,e,K2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uu,j2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let u=0,y=a.length;u<y;u++){let g=a[u];r(e.shapes,g)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,u=this.material.length;a<u;a++)c.push(r(e.materials,this.material[a]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];s.animations.push(r(e.animations,a))}}if(t){let c=o(e.geometries),a=o(e.materials),u=o(e.textures),y=o(e.images),g=o(e.shapes),d=o(e.skeletons),x=o(e.animations),w=o(e.nodes);c.length>0&&(i.geometries=c),a.length>0&&(i.materials=a),u.length>0&&(i.textures=u),y.length>0&&(i.images=y),g.length>0&&(i.shapes=g),d.length>0&&(i.skeletons=d),x.length>0&&(i.animations=x),w.length>0&&(i.nodes=w)}return i.object=s,i;function o(c){let a=[];for(let u in c){let y=c[u];delete y.metadata,a.push(y)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ro('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cm}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ro('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cm=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ro('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),um}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ro('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),um=e}};$r.DEFAULT_UP=new he(0,1,0);var Nt=class extends $r{constructor(){super(),this.isGroup=!0,this.type="Group"}},eb={type:"move"},Wc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new he,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new he),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new he,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new he,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,c=this._targetRay,a=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(let A of e.hand.values()){let f=t.getJointPose(A,i),p=this._getHandJoint(u,A);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let y=u.joints["index-finger-tip"],g=u.joints["thumb-tip"],d=y.position.distanceTo(g.position),x=.02,w=.005;u.inputState.pinching&&d>x+w?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=x-w&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(eb)))}return c!==null&&(c.visible=s!==null),a!==null&&(a.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Cx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ao={h:0,s:0,l:0},xl={h:0,s:0,l:0};function hm(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var hi=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,si.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=si.workingColorSpace){return this.r=e,this.g=t,this.b=i,si.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=si.workingColorSpace){if(e=V2(e,1),t=ri(t,0,1),i=ri(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=hm(o,r,e+1/3),this.g=hm(o,r,e),this.b=hm(o,r,e-1/3)}return si.colorSpaceToWorking(this,s),this}setStyle(e,t=Tr){function i(r){r!==void 0&&parseFloat(r)<1&&Pn("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pn("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Pn("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tr){let i=Cx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Pn("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}copyLinearToSRGB(e){return this.r=Oc(e.r),this.g=Oc(e.g),this.b=Oc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tr){return si.workingToColorSpace(Vs.copy(this),e),Math.round(ri(Vs.r*255,0,255))*65536+Math.round(ri(Vs.g*255,0,255))*256+Math.round(ri(Vs.b*255,0,255))}getHexString(e=Tr){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=si.workingColorSpace){si.workingToColorSpace(Vs.copy(this),t);let i=Vs.r,s=Vs.g,r=Vs.b,o=Math.max(i,s,r),c=Math.min(i,s,r),a,u,y=(c+o)/2;if(c===o)a=0,u=0;else{let g=o-c;switch(u=y<=.5?g/(o+c):g/(2-o-c),o){case i:a=(s-r)/g+(s<r?6:0);break;case s:a=(r-i)/g+2;break;case r:a=(i-s)/g+4;break}a/=6}return e.h=a,e.s=u,e.l=y,e}getRGB(e,t=si.workingColorSpace){return si.workingToColorSpace(Vs.copy(this),t),e.r=Vs.r,e.g=Vs.g,e.b=Vs.b,e}getStyle(e=Tr){si.workingToColorSpace(Vs.copy(this),e);let t=Vs.r,i=Vs.g,s=Vs.b;return e!==Tr?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ao),this.setHSL(ao.h+e,ao.s+t,ao.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ao),e.getHSL(xl),ao.s===0&&(ao.h=xl.h),xl.s===0&&(xl.h=ao.h);let i=im(ao.h,xl.h,t),s=im(ao.s,xl.s,t),r=im(ao.l,xl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vs=new hi;hi.NAMES=Cx;var oa=class extends $r{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gs,this.environmentIntensity=1,this.environmentRotation=new gs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},lo=new he,ta=new he,fm=new he,na=new he,Ac=new he,Rc=new he,Ny=new he,dm=new he,pm=new he,mm=new he,gm=new Ei,ym=new Ei,xm=new Ei,Yu=class n{constructor(e=new he,t=new he,i=new he){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),lo.subVectors(e,t),s.cross(lo);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){lo.subVectors(s,t),ta.subVectors(i,t),fm.subVectors(e,t);let o=lo.dot(lo),c=lo.dot(ta),a=lo.dot(fm),u=ta.dot(ta),y=ta.dot(fm),g=o*u-c*c;if(g===0)return r.set(0,0,0),null;let d=1/g,x=(u*a-c*y)*d,w=(o*y-c*a)*d;return r.set(1-x-w,w,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,na)===null?!1:na.x>=0&&na.y>=0&&na.x+na.y<=1}static getInterpolation(e,t,i,s,r,o,c,a){return this.getBarycoord(e,t,i,s,na)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,na.x),a.addScaledVector(o,na.y),a.addScaledVector(c,na.z),a)}static getInterpolatedAttribute(e,t,i,s,r,o){return gm.setScalar(0),ym.setScalar(0),xm.setScalar(0),gm.fromBufferAttribute(e,t),ym.fromBufferAttribute(e,i),xm.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(gm,r.x),o.addScaledVector(ym,r.y),o.addScaledVector(xm,r.z),o}static isFrontFacing(e,t,i,s){return lo.subVectors(i,t),ta.subVectors(e,t),lo.cross(ta).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return lo.subVectors(this.c,this.b),ta.subVectors(this.a,this.b),lo.cross(ta).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,c;Ac.subVectors(s,i),Rc.subVectors(r,i),dm.subVectors(e,i);let a=Ac.dot(dm),u=Rc.dot(dm);if(a<=0&&u<=0)return t.copy(i);pm.subVectors(e,s);let y=Ac.dot(pm),g=Rc.dot(pm);if(y>=0&&g<=y)return t.copy(s);let d=a*g-y*u;if(d<=0&&a>=0&&y<=0&&a-y>0)return o=a/(a-y),t.copy(i).addScaledVector(Ac,o);mm.subVectors(e,r);let x=Ac.dot(mm),w=Rc.dot(mm);if(w>=0&&x<=w)return t.copy(r);let A=x*u-a*w;if(A<=0&&u>=0&&w<=0)return c=u/(u-w),t.copy(i).addScaledVector(Rc,c);let f=y*w-x*g;if(f<=0&&g-y>=0&&x-w>=0)return Ny.subVectors(r,s),c=(g-y)/(g-y+(x-w)),t.copy(s).addScaledVector(Ny,c);let p=1/(f+A+d);return o=A*p,c=d*p,t.copy(i).addScaledVector(Ac,o).addScaledVector(Rc,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jr=class{constructor(e=new he(1/0,1/0,1/0),t=new he(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(co.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(co.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=co.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,c=r.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,co):co.fromBufferAttribute(r,o),co.applyMatrix4(e.matrixWorld),this.expandByPoint(co);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uf.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Uf.copy(i.boundingBox)),Uf.applyMatrix4(e.matrixWorld),this.union(Uf)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,co),co.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Fu),Ff.subVectors(this.max,Fu),Cc.subVectors(e.a,Fu),Ic.subVectors(e.b,Fu),Pc.subVectors(e.c,Fu),!vm(tb,Cc,Ic,Pc,Ff)))return!1;ka.subVectors(Ic,Cc),Ua.subVectors(Pc,Ic),vl.subVectors(Cc,Pc);let t=[0,-ka.z,ka.y,0,-Ua.z,Ua.y,0,-vl.z,vl.y,ka.z,0,-ka.x,Ua.z,0,-Ua.x,vl.z,0,-vl.x,-ka.y,ka.x,0,-Ua.y,Ua.x,0,-vl.y,vl.x,0];return vm(t,Cc,Ic,Pc,Ff)?(Of.crossVectors(ka,Ua),t=[Of.x,Of.y,Of.z],vm(t,Cc,Ic,Pc,Ff)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,co).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(co).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ia[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ia[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ia[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ia[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ia[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ia[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ia[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ia[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ia),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ia=[new he,new he,new he,new he,new he,new he,new he,new he],co=new he,Uf=new Jr,Cc=new he,Ic=new he,Pc=new he,ka=new he,Ua=new he,vl=new he,Fu=new he,Ff=new he,Of=new he,_l=new he,tb=[1,0,0,0,1,0,0,0,1];function vm(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){_l.fromArray(n,r);let c=s.x*Math.abs(_l.x)+s.y*Math.abs(_l.y)+s.z*Math.abs(_l.z),a=e.dot(_l),u=t.dot(_l),y=i.dot(_l);if(Math.max(-Math.max(a,u,y),Math.min(a,u,y))>c)return!1}return!0}var os=new he,zf=new Jn,nb=0,mi=class extends Io{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Mx,this.updateRanges=[],this.gpuType=Ir,this.version=0,this._normalizationScale=e!==void 0?rg(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zf.fromBufferAttribute(this,t),zf.applyMatrix3(e),this.setXY(t,zf.x,zf.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)os.fromBufferAttribute(this,t),os.applyMatrix3(e),this.setXYZ(t,os.x,os.y,os.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)os.fromBufferAttribute(this,t),os.applyMatrix4(e),this.setXYZ(t,os.x,os.y,os.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)os.fromBufferAttribute(this,t),os.applyNormalMatrix(e),this.setXYZ(t,os.x,os.y,os.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)os.fromBufferAttribute(this,t),os.transformDirection(e),this.setXYZ(t,os.x,os.y,os.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):W2(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):G2(e,this.array)}};var $u=class extends mi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ju=class extends mi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ts=class extends mi{constructor(e,t,i){super(new Float32Array(e),t,i)}},ib=new Jr,Ou=new he,_m=new he,za=class{constructor(e=new he,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ib.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ou.subVectors(e,this.center);let t=Ou.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ou,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_m.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ou.copy(e.center).add(_m)),this.expandByPoint(Ou.copy(e.center).sub(_m))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sb=0,Xr=new zn,bm=new $r,Lc=new he,Er=new Jr,zu=new Jr,Eo=new he,Bf=new he,Hf=new he,Hi=class n extends Io{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sb++}),this.uuid=gh(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(z2(e)?Ju:$u)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Un().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xr.makeRotationFromQuaternion(e),this.applyMatrix4(Xr),this}rotateX(e){return Xr.makeRotationX(e),this.applyMatrix4(Xr),this}rotateY(e){return Xr.makeRotationY(e),this.applyMatrix4(Xr),this}rotateZ(e){return Xr.makeRotationZ(e),this.applyMatrix4(Xr),this}translate(e,t,i){return Xr.makeTranslation(e,t,i),this.applyMatrix4(Xr),this}scale(e,t,i){return Xr.makeScale(e,t,i),this.applyMatrix4(Xr),this}lookAt(e){return bm.lookAt(e),bm.updateMatrix(),this.applyMatrix4(bm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lc).negate(),this.translate(Lc.x,Lc.y,Lc.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ts(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Pn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Rn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new he(-1/0,-1/0,-1/0),new he(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Er.setFromBufferAttribute(r),this.morphTargetsRelative?(Bf.addVectors(this.boundingBox.min,Er.min),Hf.addVectors(this.boundingBox.max,Er.max),this.boundingBox.expandByPoint(Bf),this.boundingBox.expandByPoint(Hf)):(this.boundingBox.expandByPoint(Er.min),this.boundingBox.expandByPoint(Er.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Rn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new za);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Rn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new he,1/0);return}if(e){let i=this.boundingSphere.center;if(Er.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let c=t[r];zu.setFromBufferAttribute(c),this.morphTargetsRelative?(Bf.addVectors(Er.min,zu.min),Hf.addVectors(Er.max,zu.max),Er.expandByPoint(Bf),Er.expandByPoint(Hf)):(Er.expandByPoint(zu.min),Er.expandByPoint(zu.max))}Er.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Eo.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Eo));if(t)for(let r=0,o=t.length;r<o;r++){let c=t[r],a=this.morphTargetsRelative;for(let u=0,y=c.count;u<y;u++)Eo.fromBufferAttribute(c,u),a&&(Lc.fromBufferAttribute(e,u),Eo.add(Lc)),s=Math.max(s,i.distanceToSquared(Eo))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Rn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Rn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new mi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let c=[],a=[],u=new Uint8Array(i.count);for(let N=0;N<i.count;N++)c[N]=new he,a[N]=new he;let y=new he,g=new he,d=new he,x=new Jn,w=new Jn,A=new Jn,f=new he,p=new he;function _(N,R,I){u[N]=u[R]=u[I]=1,y.fromBufferAttribute(i,N),g.fromBufferAttribute(i,R),d.fromBufferAttribute(i,I),x.fromBufferAttribute(r,N),w.fromBufferAttribute(r,R),A.fromBufferAttribute(r,I),g.sub(y),d.sub(y),w.sub(x),A.sub(x);let B=1/(w.x*A.y-A.x*w.y);isFinite(B)&&(f.copy(g).multiplyScalar(A.y).addScaledVector(d,-w.y).multiplyScalar(B),p.copy(d).multiplyScalar(w.x).addScaledVector(g,-A.x).multiplyScalar(B),c[N].add(f),c[R].add(f),c[I].add(f),a[N].add(p),a[R].add(p),a[I].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let N=0,R=E.length;N<R;++N){let I=E[N],B=I.start,L=I.count;for(let D=B,z=Math.min(e.count,B+L);D<z;D+=3)_(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let S=new he,T=new he,v=new he,m=new he;function M(N){v.fromBufferAttribute(s,N),m.copy(v);let R=c[N];S.copy(R),S.sub(v.multiplyScalar(v.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),T.crossVectors(m,R);let B=T.dot(a[N])<0?-1:1;o.setXYZW(N,S.x,S.y,S.z,B)}for(let N=0,R=i.count;N<R;++N)u[N]&&M(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new mi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,x=i.count;d<x;d++)i.setXYZ(d,0,0,0);let s=new he,r=new he,o=new he,c=new he,a=new he,u=new he,y=new he,g=new he;if(e)for(let d=0,x=e.count;d<x;d+=3){let w=e.getX(d+0),A=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,w),r.fromBufferAttribute(t,A),o.fromBufferAttribute(t,f),y.subVectors(o,r),g.subVectors(s,r),y.cross(g),c.fromBufferAttribute(i,w),a.fromBufferAttribute(i,A),u.fromBufferAttribute(i,f),c.add(y),a.add(y),u.add(y),i.setXYZ(w,c.x,c.y,c.z),i.setXYZ(A,a.x,a.y,a.z),i.setXYZ(f,u.x,u.y,u.z)}else for(let d=0,x=t.count;d<x;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),y.subVectors(o,r),g.subVectors(s,r),y.cross(g),i.setXYZ(d+0,y.x,y.y,y.z),i.setXYZ(d+1,y.x,y.y,y.z),i.setXYZ(d+2,y.x,y.y,y.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Eo.fromBufferAttribute(e,t),Eo.normalize(),e.setXYZ(t,Eo.x,Eo.y,Eo.z)}toNonIndexed(){function e(c,a){let u=c.array,y=c.itemSize,g=c.normalized,d=new u.constructor(a.length*y),x=0,w=0;for(let A=0,f=a.length;A<f;A++){c.isInterleavedBufferAttribute?x=a[A]*c.data.stride+c.offset:x=a[A]*y;for(let p=0;p<y;p++)d[w++]=u[x++]}return new mi(d,y,g)}if(this.index===null)return Pn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let c in s){let a=s[c],u=e(a,i);t.setAttribute(c,u)}let r=this.morphAttributes;for(let c in r){let a=[],u=r[c];for(let y=0,g=u.length;y<g;y++){let d=u[y],x=e(d,i);a.push(x)}t.morphAttributes[c]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,a=o.length;c<a;c++){let u=o[c];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let u in a)a[u]!==void 0&&(e[u]=a[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let a in i){let u=i[a];e.data.attributes[a]=u.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let u=this.morphAttributes[a],y=[];for(let g=0,d=u.length;g<d;g++){let x=u[g];y.push(x.toJSON(e.data))}y.length>0&&(s[a]=y,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let u in s){let y=s[u];this.setAttribute(u,y.clone(t))}let r=e.morphAttributes;for(let u in r){let y=[],g=r[u];for(let d=0,x=g.length;d<x;d++)y.push(g[d].clone(t));this.morphAttributes[u]=y}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let u=0,y=o.length;u<y;u++){let g=o[u];this.addGroup(g.start,g.count,g.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wm=new he,rb=new he,ob=new Un,uo=class{constructor(e=new he(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=wm.subVectors(i,t).cross(rb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(wm),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ob.getNormalMatrix(e),s=this.coplanarPoint(wm).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ab=0,Ml=class extends Io{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ab++}),this.uuid=gh(),this.name="",this.type="Material",this.blending=$c,this.side=Wa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=km,this.blendDst=Um,this.blendEquation=Rl,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new hi(0,0,0),this.blendAlpha=0,this.depthFunc=zc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ad,this.stencilZFail=ad,this.stencilZPass=ad,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Pn(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pn(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let c in r){let a=r[c];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new hi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new uo().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Jn().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jn().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var sa=new he,Sm=new he,Vf=new he,Wf=new he,wd=class{constructor(e=new he,t=new he(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sa)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sa.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sa.copy(this.origin).addScaledVector(this.direction,t),sa.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Sm.copy(e).add(t).multiplyScalar(.5),Vf.copy(t).sub(e).normalize(),Wf.copy(this.origin).sub(Sm);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Vf),c=Wf.dot(this.direction),a=-Wf.dot(Vf),u=Wf.lengthSq(),y=Math.abs(1-o*o),g,d,x,w;if(y>0)if(g=o*a-c,d=o*c-a,w=r*y,g>=0)if(d>=-w)if(d<=w){let A=1/y;g*=A,d*=A,x=g*(g+o*d+2*c)+d*(o*g+d+2*a)+u}else d=r,g=Math.max(0,-(o*d+c)),x=-g*g+d*(d+2*a)+u;else d=-r,g=Math.max(0,-(o*d+c)),x=-g*g+d*(d+2*a)+u;else d<=-w?(g=Math.max(0,-(-o*r+c)),d=g>0?-r:Math.min(Math.max(-r,-a),r),x=-g*g+d*(d+2*a)+u):d<=w?(g=0,d=Math.min(Math.max(-r,-a),r),x=d*(d+2*a)+u):(g=Math.max(0,-(o*r+c)),d=g>0?r:Math.min(Math.max(-r,-a),r),x=-g*g+d*(d+2*a)+u);else d=o>0?-r:r,g=Math.max(0,-(o*d+c)),x=-g*g+d*(d+2*a)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Sm).addScaledVector(Vf,d),x}intersectSphere(e,t){if(e.radius<0)return null;sa.subVectors(e.center,this.origin);let i=sa.dot(this.direction),s=sa.dot(sa)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),c=i-o,a=i+o;return a<0?null:c<0?this.at(a,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,c,a,u=1/this.direction.x,y=1/this.direction.y,g=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),y>=0?(r=(e.min.y-d.y)*y,o=(e.max.y-d.y)*y):(r=(e.max.y-d.y)*y,o=(e.min.y-d.y)*y),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),g>=0?(c=(e.min.z-d.z)*g,a=(e.max.z-d.z)*g):(c=(e.max.z-d.z)*g,a=(e.min.z-d.z)*g),i>a||c>s)||((c>i||i!==i)&&(i=c),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,sa)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,c=this.direction,a=c.x,u=c.y,y=c.z,g=e.x-o.x,d=e.y-o.y,x=e.z-o.z,w=t.x-o.x,A=t.y-o.y,f=t.z-o.z,p=i.x-o.x,_=i.y-o.y,E=i.z-o.z,S=Math.abs(a),T=Math.abs(u),v=Math.abs(y),m,M,N,R,I,B,L,D,z,W,O,se;if(S>=T&&S>=v?(N=a,B=g,z=w,se=p,a>=0?(m=u,M=y,R=d,I=x,L=A,D=f,W=_,O=E):(m=y,M=u,R=x,I=d,L=f,D=A,W=E,O=_)):T>=v?(N=u,B=d,z=A,se=_,u>=0?(m=y,M=a,R=x,I=g,L=f,D=w,W=E,O=p):(m=a,M=y,R=g,I=x,L=w,D=f,W=p,O=E)):(N=y,B=x,z=f,se=E,y>=0?(m=a,M=u,R=g,I=d,L=w,D=A,W=p,O=_):(m=u,M=a,R=d,I=g,L=A,D=w,W=_,O=p)),N===0)return null;let U=m/N,F=M/N,H=1/N,Z=R-U*B,q=I-F*B,h=L-U*z,le=D-F*z,de=W-U*se,be=O-F*se,ee=de*le-be*h,We=Z*be-q*de,it=h*q-le*Z;if(s){if(ee<0||We<0||it<0)return null}else if((ee<0||We<0||it<0)&&(ee>0||We>0||it>0))return null;let $e=ee+We+it;if($e===0)return null;let kt=H*(ee*B+We*z+it*se);return($e>0?kt<0:kt>0)?null:this.at(kt/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sd=class extends Ml{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new hi(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gs,this.combine=Fm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ky=new zn,bl=new wd,Gf=new za,Uy=new he,qf=new he,Xf=new he,Yf=new he,Fy=new he,Oy=new he,zy=new he,$f=new Jn,Jf=new Jn,Zf=new Jn,Mm=new Ei,Kf=new Ei,By=new he,jf=new he,wt=class extends $r{constructor(e=new Hi,t=new Sd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],c=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){Kf.setScalar(0);for(let u=0,y=o.length;u<y;u++){let g=a[u];g!==0&&(Mm.fromBufferAttribute(o[u],t),c?Kf.addScaledVector(Mm,g):Kf.addScaledVector(Mm.sub(i),g))}i.add(Kf)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gf.copy(i.boundingSphere),Gf.applyMatrix4(r),bl.copy(e.ray).recast(e.near),!(Gf.containsPoint(bl.origin)===!1&&(bl.intersectSphere(Gf,Uy)===null||bl.origin.distanceToSquared(Uy)>(e.far-e.near)**2))&&(ky.copy(r).invert(),bl.copy(e.ray).applyMatrix4(ky),!(i.boundingBox!==null&&bl.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,bl)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,c=r.index,a=r.attributes.position,u=r.attributes.uv,y=r.attributes.uv1,g=r.attributes.normal,d=r.groups,x=r.drawRange;if(c!==null)if(Array.isArray(o))for(let w=0,A=d.length;w<A;w++){let f=d[w],p=o[f.materialIndex],_=Math.max(f.start,x.start),E=Math.min(c.count,Math.min(f.start+f.count,x.start+x.count));for(let S=_,T=E;S<T;S+=3){let v=c.getX(S),m=c.getX(S+1),M=c.getX(S+2);s=Qf(this,p,e,i,u,y,g,v,m,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let w=Math.max(0,x.start),A=Math.min(c.count,x.start+x.count);for(let f=w,p=A;f<p;f+=3){let _=c.getX(f),E=c.getX(f+1),S=c.getX(f+2);s=Qf(this,o,e,i,u,y,g,_,E,S),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let w=0,A=d.length;w<A;w++){let f=d[w],p=o[f.materialIndex],_=Math.max(f.start,x.start),E=Math.min(a.count,Math.min(f.start+f.count,x.start+x.count));for(let S=_,T=E;S<T;S+=3){let v=S,m=S+1,M=S+2;s=Qf(this,p,e,i,u,y,g,v,m,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let w=Math.max(0,x.start),A=Math.min(a.count,x.start+x.count);for(let f=w,p=A;f<p;f+=3){let _=f,E=f+1,S=f+2;s=Qf(this,o,e,i,u,y,g,_,E,S),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function lb(n,e,t,i,s,r,o,c){let a;if(e.side===Ds?a=i.intersectTriangle(o,r,s,!0,c):a=i.intersectTriangle(s,r,o,e.side===Wa,c),a===null)return null;jf.copy(c),jf.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(jf);return u<t.near||u>t.far?null:{distance:u,point:jf.clone(),object:n}}function Qf(n,e,t,i,s,r,o,c,a,u){n.getVertexAttribute("position",c,qf),n.getVertexAttribute("position",a,Xf),n.getVertexAttribute("position",u,Yf);let y=lb(n,e,t,i,qf,Xf,Yf,By);if(y){let g=new he;Yu.getBarycoord(By,qf,Xf,Yf,g),s&&(n.getVertexAttribute("uv",c,$f),n.getVertexAttribute("uv",a,Jf),n.getVertexAttribute("uv",u,Zf),y.uv=new Jn().addScaledVector($f,g.x).addScaledVector(Jf,g.y).addScaledVector(Zf,g.z)),r&&(n.getVertexAttribute("uv1",c,$f),n.getVertexAttribute("uv1",a,Jf),n.getVertexAttribute("uv1",u,Zf),y.uv1=new Jn().addScaledVector($f,g.x).addScaledVector(Jf,g.y).addScaledVector(Zf,g.z)),o&&(n.getVertexAttribute("normal",c,Fy),n.getVertexAttribute("normal",a,Oy),n.getVertexAttribute("normal",u,zy),y.normal=new he().addScaledVector(Fy,g.x).addScaledVector(Oy,g.y).addScaledVector(zy,g.z),y.normal.dot(i.direction)>0&&y.normal.multiplyScalar(-1));let d={a:c,b:a,c:u,normal:new he,materialIndex:0};Yu.getNormal(qf,Xf,Yf,d.normal),y.face=d,y.barycoord=g}return y}var Ar=class extends nr{constructor(e=null,t=1,i=1,s,r,o,c,a,u=Pi,y=Pi,g,d){super(null,o,c,a,u,y,s,r,g,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var El=class extends mi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Dc=new zn,Hy=new zn,ed=[],Vy=new Jr,cb=new zn,Bu=new wt,Hu=new za,as=class extends wt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new El(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,cb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dc),Vy.copy(e.boundingBox).applyMatrix4(Dc),this.boundingBox.union(Vy)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new za),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dc),Hu.copy(e.boundingSphere).applyMatrix4(Dc),this.boundingSphere.union(Hu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let c=0;c<i.length;c++)i[c]=s[o+c]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Bu.geometry=this.geometry,Bu.material=this.material,Bu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hu.copy(this.boundingSphere),Hu.applyMatrix4(i),e.ray.intersectsSphere(Hu)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dc),Hy.multiplyMatrices(i,Dc),Bu.matrixWorld=Hy,Bu.raycast(e,ed);for(let o=0,c=ed.length;o<c;o++){let a=ed[o];a.instanceId=r,a.object=this,t.push(a)}ed.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new El(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ar(new Float32Array(s*this.count),s,this.count,Zc,Ir));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<i.length;u++)o+=i[u];let c=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=c,r.set(i,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},wl=new za,ub=new Jn(.5,.5),td=new he,Tl=class{constructor(e=new uo,t=new uo,i=new uo,s=new uo,r=new uo,o=new uo){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(i),c[3].copy(s),c[4].copy(r),c[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Yr,i=!1){let s=this.planes,r=e.elements,o=r[0],c=r[1],a=r[2],u=r[3],y=r[4],g=r[5],d=r[6],x=r[7],w=r[8],A=r[9],f=r[10],p=r[11],_=r[12],E=r[13],S=r[14],T=r[15];if(s[0].setComponents(u-o,x-y,p-w,T-_).normalize(),s[1].setComponents(u+o,x+y,p+w,T+_).normalize(),s[2].setComponents(u+c,x+g,p+A,T+E).normalize(),s[3].setComponents(u-c,x-g,p-A,T-E).normalize(),i)s[4].setComponents(a,d,f,S).normalize(),s[5].setComponents(u-a,x-d,p-f,T-S).normalize();else if(s[4].setComponents(u-a,x-d,p-f,T-S).normalize(),t===Yr)s[5].setComponents(u+a,x+d,p+f,T+S).normalize();else if(t===Gu)s[5].setComponents(a,d,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wl)}intersectsSprite(e){wl.center.set(0,0,0);let t=ub.distanceTo(e.center);return wl.radius=.7071067811865476+t,wl.applyMatrix4(e.matrixWorld),this.intersectsSphere(wl)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(td.x=s.normal.x>0?e.max.x:e.min.x,td.y=s.normal.y>0?e.max.y:e.min.y,td.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(td)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wy=new zn,Md=class n{constructor(){this.coordinateSystem=Yr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Wy.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Tl),i[s].setFromProjectionMatrix(Wy,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Tl),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Zu=class extends nr{constructor(e=[],t=la,i,s,r,o,c,a,u,y){super(e,t,i,s,r,o,c,a,u,y),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var aa=class extends nr{constructor(e,t,i=ho,s,r,o,c=Pi,a=Pi,u,y=Co,g=1){if(y!==Co&&y!==Do)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:g};super(d,s,r,o,c,a,y,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ku=class extends aa{constructor(e,t=ho,i=la,s,r,o=Pi,c=Pi,a,u=Co){let y={width:e,height:e,depth:1},g=[y,y,y,y,y,y];super(e,e,t,i,s,r,o,c,a,u),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ju=class extends nr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gc=class n extends Hi{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let c=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],u=[],y=[],g=[],d=0,x=0;w("z","y","x",-1,-1,i,t,e,o,r,0),w("z","y","x",1,-1,i,t,-e,o,r,1),w("x","z","y",1,1,e,i,t,s,o,2),w("x","z","y",1,-1,e,i,-t,s,o,3),w("x","y","z",1,-1,e,t,i,s,r,4),w("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(a),this.setAttribute("position",new ts(u,3)),this.setAttribute("normal",new ts(y,3)),this.setAttribute("uv",new ts(g,2));function w(A,f,p,_,E,S,T,v,m,M,N){let R=S/m,I=T/M,B=S/2,L=T/2,D=v/2,z=m+1,W=M+1,O=0,se=0,U=new he;for(let F=0;F<W;F++){let H=F*I-L;for(let Z=0;Z<z;Z++){let q=Z*R-B;U[A]=q*_,U[f]=H*E,U[p]=D,u.push(U.x,U.y,U.z),U[A]=0,U[f]=0,U[p]=v>0?1:-1,y.push(U.x,U.y,U.z),g.push(Z/m),g.push(1-F/M),O+=1}}for(let F=0;F<M;F++)for(let H=0;H<m;H++){let Z=d+H+z*F,q=d+H+z*(F+1),h=d+(H+1)+z*(F+1),le=d+(H+1)+z*F;a.push(Z,q,le),a.push(q,h,le),se+=6}c.addGroup(x,se,N),x+=se,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Qu=class n extends Hi{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],c=[],a=[],u=new he,y=new Jn;o.push(0,0,0),c.push(0,0,1),a.push(.5,.5);for(let g=0,d=3;g<=t;g++,d+=3){let x=i+g/t*s;u.x=e*Math.cos(x),u.y=e*Math.sin(x),o.push(u.x,u.y,u.z),c.push(0,0,1),y.x=(o[d]/e+1)/2,y.y=(o[d+1]/e+1)/2,a.push(y.x,y.y)}for(let g=1;g<=t;g++)r.push(g,g+1,0);this.setIndex(r),this.setAttribute("position",new ts(o,3)),this.setAttribute("normal",new ts(c,3)),this.setAttribute("uv",new ts(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Ed=class n extends Hi{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];c(s),u(i),y(),this.setAttribute("position",new ts(r,3)),this.setAttribute("normal",new ts(r.slice(),3)),this.setAttribute("uv",new ts(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(_){let E=new he,S=new he,T=new he;for(let v=0;v<t.length;v+=3)x(t[v+0],E),x(t[v+1],S),x(t[v+2],T),a(E,S,T,_)}function a(_,E,S,T){let v=T+1,m=[];for(let M=0;M<=v;M++){m[M]=[];let N=_.clone().lerp(S,M/v),R=E.clone().lerp(S,M/v),I=v-M;for(let B=0;B<=I;B++)B===0&&M===v?m[M][B]=N:m[M][B]=N.clone().lerp(R,B/I)}for(let M=0;M<v;M++)for(let N=0;N<2*(v-M)-1;N++){let R=Math.floor(N/2);N%2===0?(d(m[M][R+1]),d(m[M+1][R]),d(m[M][R])):(d(m[M][R+1]),d(m[M+1][R+1]),d(m[M+1][R]))}}function u(_){let E=new he;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(_),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function y(){let _=new he;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];let S=f(_)/2/Math.PI+.5,T=p(_)/Math.PI+.5;o.push(S,1-T)}w(),g()}function g(){for(let _=0;_<o.length;_+=6){let E=o[_+0],S=o[_+2],T=o[_+4],v=Math.max(E,S,T),m=Math.min(E,S,T);v>.9&&m<.1&&(E<.2&&(o[_+0]+=1),S<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function x(_,E){let S=_*3;E.x=e[S+0],E.y=e[S+1],E.z=e[S+2]}function w(){let _=new he,E=new he,S=new he,T=new he,v=new Jn,m=new Jn,M=new Jn;for(let N=0,R=0;N<r.length;N+=9,R+=6){_.set(r[N+0],r[N+1],r[N+2]),E.set(r[N+3],r[N+4],r[N+5]),S.set(r[N+6],r[N+7],r[N+8]),v.set(o[R+0],o[R+1]),m.set(o[R+2],o[R+3]),M.set(o[R+4],o[R+5]),T.copy(_).add(E).add(S).divideScalar(3);let I=f(T);A(v,R+0,_,I),A(m,R+2,E,I),A(M,R+4,S,I)}}function A(_,E,S,T){T<0&&_.x===1&&(o[E]=_.x-1),S.x===0&&S.z===0&&(o[E]=T/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var eh=class n extends Ed{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Oi=class n extends Hi{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,c=Math.floor(i),a=Math.floor(s),u=c+1,y=a+1,g=e/c,d=t/a,x=[],w=[],A=[],f=[];for(let p=0;p<y;p++){let _=p*d-o;for(let E=0;E<u;E++){let S=E*g-r;w.push(S,-_,0),A.push(0,0,1),f.push(E/c),f.push(1-p/a)}}for(let p=0;p<a;p++)for(let _=0;_<c;_++){let E=_+u*p,S=_+u*(p+1),T=_+1+u*(p+1),v=_+1+u*p;x.push(E,S,v),x.push(S,T,v)}this.setIndex(x),this.setAttribute("position",new ts(w,3)),this.setAttribute("normal",new ts(A,3)),this.setAttribute("uv",new ts(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var th=class n extends Hi{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let a=Math.min(o+c,Math.PI),u=0,y=[],g=new he,d=new he,x=[],w=[],A=[],f=[];for(let p=0;p<=i;p++){let _=[],E=p/i,S=o+E*c,T=e*Math.cos(S),v=Math.sqrt(e*e-T*T),m=0;p===0&&o===0?m=.5/t:p===i&&a===Math.PI&&(m=-.5/t);for(let M=0;M<=t;M++){let N=M/t,R=s+N*r;g.x=-v*Math.cos(R),g.y=T,g.z=v*Math.sin(R),w.push(g.x,g.y,g.z),d.copy(g).normalize(),A.push(d.x,d.y,d.z),f.push(N+m,1-E),_.push(u++)}y.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let E=y[p][_+1],S=y[p][_],T=y[p+1][_],v=y[p+1][_+1];(p!==0||o>0)&&x.push(E,S,v),(p!==i-1||a<Math.PI)&&x.push(S,T,v)}this.setIndex(x),this.setAttribute("position",new ts(w,3)),this.setAttribute("normal",new ts(A,3)),this.setAttribute("uv",new ts(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Pl(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Gy(s))s.isRenderTargetTexture?(Pn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Gy(s[0])){let r=[];for(let o=0,c=s.length;o<c;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Ws(n){let e={};for(let t=0;t<n.length;t++){let i=Pl(n[t]);for(let s in i)e[s]=i[s]}return e}function Gy(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function hb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function og(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:si.workingColorSpace}var Ix={clone:Pl,merge:Ws},fb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,db=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ns=class extends Ml{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fb,this.fragmentShader=db,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pl(e.uniforms),this.uniformsGroups=hb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new hi().setHex(s.value);break;case"v2":this.uniforms[i].value=new Jn().fromArray(s.value);break;case"v3":this.uniforms[i].value=new he().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ei().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Un().fromArray(s.value);break;case"m4":this.uniforms[i].value=new zn().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Td=class extends ns{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ad=class extends Ml{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rd=class extends Ml{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Nc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function nd(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ba=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let c=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(i=2,r=c);for(let a=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let c=i+o>>>1;e<t[c]?o=c:i=c+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cd=class extends Ba{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tm,endingEnd:Tm}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,c=s[r],a=s[o];if(c===void 0)switch(this.getSettings_().endingStart){case Am:r=e,c=2*t-i;break;case Rm:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=i}if(a===void 0)switch(this.getSettings_().endingEnd){case Am:o=e,a=2*i-t;break;case Rm:o=1,a=i+s[1]-s[0];break;default:o=e-1,a=t}let u=(i-t)*.5,y=this.valueSize;this._weightPrev=u/(t-c),this._weightNext=u/(a-i),this._offsetPrev=r*y,this._offsetNext=o*y}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,u=a-c,y=this._offsetPrev,g=this._offsetNext,d=this._weightPrev,x=this._weightNext,w=(i-t)/(s-t),A=w*w,f=A*w,p=-d*f+2*d*A-d*w,_=(1+d)*f+(-1.5-2*d)*A+(-.5+d)*w+1,E=(-1-x)*f+(1.5+x)*A+.5*w,S=x*f-x*A;for(let T=0;T!==c;++T)r[T]=p*o[y+T]+_*o[u+T]+E*o[a+T]+S*o[g+T];return r}},Id=class extends Ba{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,u=a-c,y=(i-t)/(s-t),g=1-y;for(let d=0;d!==c;++d)r[d]=o[u+d]*g+o[a+d]*y;return r}},Pd=class extends Ba{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ld=class extends Ba{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,u=a-c,y=this.inTangents,g=this.outTangents;if(!y||!g){let w=(i-t)/(s-t),A=1-w;for(let f=0;f!==c;++f)r[f]=o[u+f]*A+o[a+f]*w;return r}let d=c*2,x=e-1;for(let w=0;w!==c;++w){let A=o[u+w],f=o[a+w],p=x*d+w*2,_=g[p],E=g[p+1],S=e*d+w*2,T=y[S],v=y[S+1],m=mb(i,t,_,T,s);r[w]=Px(m,A,E,v,f)}return r}};function Px(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function pb(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function mb(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let c=Px(r,e,t,i,s)-n;if(Math.abs(c)<1e-10)break;let a=pb(r,e,t,i,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-c/a))}return r}var Rr=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nc(t,this.TimeBufferType),this.values=Nc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Nc(e.times,Array),values:Nc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),nd(e.settings)&&(i.settings={inTangents:Nc(e.settings.inTangents,Array),outTangents:Nc(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Pd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Id(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ld(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vu:t=this.InterpolantFactoryMethodDiscrete;break;case yd:t=this.InterpolantFactoryMethodLinear;break;case od:t=this.InterpolantFactoryMethodSmooth;break;case Em:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pn("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vu;case this.InterpolantFactoryMethodLinear:return yd;case this.InterpolantFactoryMethodSmooth:return od;case this.InterpolantFactoryMethodBezier:return Em}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;nd(this.settings)&&(qy(this.settings.inTangents,e),qy(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;nd(this.settings)&&(Xy(this.settings.inTangents,e),Xy(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Rn("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Rn("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==r;c++){let a=i[c];if(typeof a=="number"&&isNaN(a)){Rn("KeyframeTrack: Time is not a valid number.",this,c,a),e=!1;break}if(o!==null&&o>a){Rn("KeyframeTrack: Out of order keys.",this,c,a,o),e=!1;break}o=a}if(s!==void 0&&H2(s))for(let c=0,a=s.length;c!==a;++c){let u=s[c];if(isNaN(u)){Rn("KeyframeTrack: Value is not a valid number.",this,c,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===od,r=e.length-1,o=1;for(let c=1;c<r;++c){let a=!1,u=e[c],y=e[c+1];if(u!==y&&(c!==1||u!==e[0]))if(s)a=!0;else{let g=c*i,d=g-i,x=g+i;for(let w=0;w!==i;++w){let A=t[g+w];if(A!==t[d+w]||A!==t[x+w]){a=!0;break}}}if(a){if(c!==o){e[o]=e[c];let g=c*i,d=o*i;for(let x=0;x!==i;++x)t[d+x]=t[g+x]}++o}}if(r>0){e[o]=e[r];for(let c=r*i,a=o*i,u=0;u!==i;++u)t[a+u]=t[c+u];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,nd(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qy(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Xy(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Rr.prototype.ValueTypeName="";Rr.prototype.TimeBufferType=Float32Array;Rr.prototype.ValueBufferType=Float32Array;Rr.prototype.DefaultInterpolation=yd;var Ha=class extends Rr{constructor(e,t,i){super(e,t,i)}};Ha.prototype.ValueTypeName="bool";Ha.prototype.ValueBufferType=Array;Ha.prototype.DefaultInterpolation=Vu;Ha.prototype.InterpolantFactoryMethodLinear=void 0;Ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Dd=class extends Rr{constructor(e,t,i,s){super(e,t,i,s)}};Dd.prototype.ValueTypeName="color";var Nd=class extends Rr{constructor(e,t,i,s){super(e,t,i,s)}};Nd.prototype.ValueTypeName="number";var kd=class extends Ba{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(i-t)/(s-t),u=e*c;for(let y=u+c;u!==y;u+=4)ei.slerpFlat(r,0,o,u-c,o,u,a);return r}},nh=class extends Rr{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new kd(this.times,this.values,this.getValueSize(),e)}};nh.prototype.ValueTypeName="quaternion";nh.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends Rr{constructor(e,t,i){super(e,t,i)}};Va.prototype.ValueTypeName="string";Va.prototype.ValueBufferType=Array;Va.prototype.DefaultInterpolation=Vu;Va.prototype.InterpolantFactoryMethodLinear=void 0;Va.prototype.InterpolantFactoryMethodSmooth=void 0;var Ud=class extends Rr{constructor(e,t,i,s){super(e,t,i,s)}};Ud.prototype.ValueTypeName="vector";var ld={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Yy(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Yy(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Yy(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Fd=class{constructor(e,t,i){let s=this,r=!1,o=0,c=0,a,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(y){c++,r===!1&&s.onStart!==void 0&&s.onStart(y,o,c),r=!0},this.itemEnd=function(y){o++,s.onProgress!==void 0&&s.onProgress(y,o,c),o===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(y){s.onError!==void 0&&s.onError(y)},this.resolveURL=function(y){return y=y.normalize("NFC"),a?a(y):y},this.setURLModifier=function(y){return a=y,this},this.addHandler=function(y,g){return u.push(y,g),this},this.removeHandler=function(y){let g=u.indexOf(y);return g!==-1&&u.splice(g,2),this},this.getHandler=function(y){for(let g=0,d=u.length;g<d;g+=2){let x=u[g],w=u[g+1];if(x.global&&(x.lastIndex=0),x.test(y))return w}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lx=new Fd,qc=class{constructor(e){this.manager=e!==void 0?e:Lx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};qc.DEFAULT_MATERIAL_NAME="__DEFAULT";var kc=new WeakMap,Od=class extends qc{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ld.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let g=kc.get(o);g===void 0&&(g=[],kc.set(o,g)),g.push({onLoad:t,onError:s})}return o}let c=Bc("img");function a(){y(),t&&t(this);let g=kc.get(this)||[];for(let d=0;d<g.length;d++){let x=g[d];x.onLoad&&x.onLoad(this)}kc.delete(this),r.manager.itemEnd(e)}function u(g){y(),s&&s(g),ld.remove(`image:${e}`);let d=kc.get(this)||[];for(let x=0;x<d.length;x++){let w=d[x];w.onError&&w.onError(g)}kc.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function y(){c.removeEventListener("load",a,!1),c.removeEventListener("error",u,!1)}return c.addEventListener("load",a,!1),c.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),ld.add(`image:${e}`,c),r.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var ih=class extends qc{constructor(e){super(e)}load(e,t,i,s){let r=new nr,o=new Od(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){r.image=c,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var id=new he,sd=new ei,To=new he,sh=class extends $r{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zn,this.projectionMatrix=new zn,this.projectionMatrixInverse=new zn,this.coordinateSystem=Yr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(id,sd,To),To.x===1&&To.y===1&&To.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(id,sd,To.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(id,sd,To),To.x===1&&To.y===1&&To.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(id,sd,To.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fa=new he,$y=new Jn,Jy=new Jn,ms=class extends sh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nm*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xd*2*Math.atan(Math.tan(nm*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fa.x,Fa.y).multiplyScalar(-e/Fa.z),Fa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fa.x,Fa.y).multiplyScalar(-e/Fa.z)}getViewSize(e,t){return this.getViewBounds(e,$y,Jy),t.subVectors(Jy,$y)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nm*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*i/u,s*=o.width/a,i*=o.height/u}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var zd=class extends sh{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,c=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,y=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,c-=y*this.view.offsetY,a=c-y*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var rh=class extends Hi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Uc=-90,Fc=1,Xc=class extends $r{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ms(Uc,Fc,e,t);s.layers=this.layers,this.add(s);let r=new ms(Uc,Fc,e,t);r.layers=this.layers,this.add(r);let o=new ms(Uc,Fc,e,t);o.layers=this.layers,this.add(o);let c=new ms(Uc,Fc,e,t);c.layers=this.layers,this.add(c);let a=new ms(Uc,Fc,e,t);a.layers=this.layers,this.add(a);let u=new ms(Uc,Fc,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,c,a]=t;for(let u of t)this.remove(u);if(e===Yr)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Gu)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,a,u,y]=this.children,g=e.getRenderTarget(),d=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;let A=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=A,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,y),e.setRenderTarget(g,d,x),e.xr.enabled=w,i.texture.needsPMREMUpdate=!0}},Bd=class extends ms{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ag="\\[\\]\\.:\\/",gb=new RegExp("["+ag+"]","g"),lg="[^"+ag+"]",yb="[^"+ag.replace("\\.","")+"]",xb=/((?:WC+[\/:])*)/.source.replace("WC",lg),vb=/(WCOD+)?/.source.replace("WCOD",yb),_b=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lg),bb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lg),wb=new RegExp("^"+xb+vb+_b+bb+"$"),Sb=["material","materials","bones","map"],rd=["__proto__","constructor","prototype"],Cm=class{constructor(e,t,i){let s=i||Bi.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Bi=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gb,"")}static parseTrackName(e){let t=wb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Sb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===t||c.uuid===t)return c;let a=i(c.children);if(a)return a}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pn("PropertyBinding: No target node found for track: "+this.path+".");return}if(rd.includes(i)||rd.includes(t.objectIndex)||rd.includes(s)||rd.includes(r)){Rn("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){Rn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Rn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Rn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let y=0;y<e.length;y++)if(e[y].name===u){u=y;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Rn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Rn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Rn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){Rn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let o=e[s];if(o===void 0){let u=t.nodeName;Rn("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Rn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Rn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Rn("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bi.Composite=Cm;Bi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bi.prototype.GetterByBindingType=[Bi.prototype._getValue_direct,Bi.prototype._getValue_array,Bi.prototype._getValue_arrayElement,Bi.prototype._getValue_toArray];Bi.prototype.SetterByBindingTypeAndVersioning=[[Bi.prototype._setValue_direct,Bi.prototype._setValue_direct_setNeedsUpdate,Bi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bi.prototype._setValue_array,Bi.prototype._setValue_array_setNeedsUpdate,Bi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bi.prototype._setValue_arrayElement,Bi.prototype._setValue_arrayElement_setNeedsUpdate,Bi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bi.prototype._setValue_fromArray,Bi.prototype._setValue_fromArray_setNeedsUpdate,Bi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ZT=new Float32Array(1);var pg=class pg{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};pg.prototype.isMatrix2=!0;var Im=pg;function cg(n,e,t,i){let s=Mb(i);switch(t){case Km:return n*e;case Zc:return n*e/s.components*s.byteLength;case Jd:return n*e/s.components*s.byteLength;case qa:return n*e*2/s.components*s.byteLength;case Zd:return n*e*2/s.components*s.byteLength;case jm:return n*e*3/s.components*s.byteLength;case ir:return n*e*4/s.components*s.byteLength;case Kd:return n*e*4/s.components*s.byteLength;case uh:case hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fh:case dh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qd:case t0:return Math.max(n,16)*Math.max(e,8)/4;case jd:case e0:return Math.max(n,8)*Math.max(e,8)/2;case n0:case i0:case r0:case o0:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case s0:case ph:case a0:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case l0:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case c0:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case u0:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case h0:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case f0:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case d0:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case p0:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case m0:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case g0:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case y0:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case x0:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case v0:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _0:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case b0:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case w0:case S0:case M0:return Math.ceil(n/4)*Math.ceil(e/4)*16;case E0:case T0:return Math.ceil(n/4)*Math.ceil(e/4)*8;case mh:case A0:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mb(n){switch(n){case Cr:case Ym:return{byteLength:1,components:1};case Jc:case $m:case fo:return{byteLength:2,components:1};case Yd:case $d:return{byteLength:2,components:4};case ho:case Xd:case Ir:return{byteLength:4,components:1};case Jm:case Zm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Pn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ev(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Tb(n){let e=new WeakMap;function t(a,u){let y=a.array,g=a.usage,d=y.byteLength,x=n.createBuffer();n.bindBuffer(u,x),n.bufferData(u,y,g),a.onUploadCallback();let w;if(y instanceof Float32Array)w=n.FLOAT;else if(typeof Float16Array<"u"&&y instanceof Float16Array)w=n.HALF_FLOAT;else if(y instanceof Uint16Array)w=n.UNSIGNED_SHORT;else if(y instanceof Int16Array)w=n.SHORT;else if(y instanceof Uint32Array)w=n.UNSIGNED_INT;else if(y instanceof Int32Array)w=n.INT;else if(y instanceof Int8Array)w=n.BYTE;else if(y instanceof Uint8Array)w=n.UNSIGNED_BYTE;else if(y instanceof Uint8ClampedArray)w=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+y);return{buffer:x,type:w,bytesPerElement:y.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,u,y){let g=u.array,d=u.updateRanges;if(n.bindBuffer(y,a),d.length===0)n.bufferSubData(y,0,g);else{d.sort(s);let x=0;for(let w=1;w<d.length;w++){let A=d[x],f=d[w];f.start<=A.start+A.count+1?A.count=Math.max(A.count,f.start+f.count-A.start):(++x,d[x]=f)}d.length=x+1;for(let w=0,A=d.length;w<A;w++){let f=d[w];n.bufferSubData(y,f.start*g.BYTES_PER_ELEMENT,g,f.start,f.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(a,u){return a.start-u.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let u=e.get(a);u&&(n.deleteBuffer(u.buffer),e.delete(a))}function c(a,u){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let g=e.get(a);(!g||g.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let y=e.get(a);if(y===void 0)e.set(a,t(a,u));else if(y.version<a.version){if(y.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(y.buffer,a,u),y.version=a.version}}return{get:r,remove:o,update:c}}var Ab=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rb=`#ifdef USE_ALPHAHASH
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
#endif`,Cb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ib=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Db=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Nb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kb=`#ifdef USE_BATCHING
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
#endif`,Ub=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ob=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bb=`#ifdef USE_IRIDESCENCE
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
#endif`,Hb=`#ifdef USE_BUMPMAP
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
#endif`,Vb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$b=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zb=`#define PI 3.141592653589793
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
} // validated`,Kb=`vec3 transformedNormal = objectNormal;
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
#endif`,jb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ew=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nw="gl_FragColor = linearToOutputTexel( gl_FragColor );",iw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sw=`#ifdef USE_ENVMAP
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
#endif`,rw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ow=`#ifdef USE_ENVMAP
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
#endif`,aw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lw=`#ifdef USE_ENVMAP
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
#endif`,cw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dw=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,pw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yw=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,xw=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,vw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_w=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ww=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sw=`PhysicalMaterial material;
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
#endif`,Mw=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Ew=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tw=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Aw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rw=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Cw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Iw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uw=`#if defined( USE_POINTS_UV )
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
#endif`,Fw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ow=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bw=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vw=`#ifdef USE_MORPHTARGETS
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
#endif`,Ww=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$w=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jw=`#ifdef USE_NORMALMAP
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
#endif`,Zw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,oS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,aS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,cS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hS=`float getShadowMask() {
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
}`,fS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dS=`#ifdef USE_SKINNING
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
#endif`,pS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mS=`#ifdef USE_SKINNING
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
#endif`,gS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_S=`#ifdef USE_TRANSMISSION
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
#endif`,bS=`#ifdef USE_TRANSMISSION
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
#endif`,wS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ES=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,TS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,AS=`uniform sampler2D t2D;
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
}`,RS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CS=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LS=`#include <common>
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
}`,DS=`#if DEPTH_PACKING == 3200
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
}`,NS=`#define DISTANCE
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
}`,kS=`#define DISTANCE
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
}`,US=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,FS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OS=`uniform float scale;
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
}`,zS=`uniform vec3 diffuse;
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
}`,BS=`#include <common>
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
}`,HS=`uniform vec3 diffuse;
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
}`,VS=`#define LAMBERT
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
}`,WS=`#define LAMBERT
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
}`,GS=`#define MATCAP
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
}`,qS=`#define MATCAP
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
}`,XS=`#define NORMAL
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
}`,YS=`#define NORMAL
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
}`,$S=`#define PHONG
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
}`,JS=`#define PHONG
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
}`,ZS=`#define STANDARD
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
}`,KS=`#define STANDARD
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
}`,jS=`#define TOON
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
}`,QS=`#define TOON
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
}`,eM=`uniform float size;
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
}`,tM=`uniform vec3 diffuse;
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
}`,nM=`#include <common>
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
}`,iM=`uniform vec3 color;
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
}`,sM=`uniform float rotation;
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
}`,rM=`uniform vec3 diffuse;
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
}`,Qn={alphahash_fragment:Ab,alphahash_pars_fragment:Rb,alphamap_fragment:Cb,alphamap_pars_fragment:Ib,alphatest_fragment:Pb,alphatest_pars_fragment:Lb,aomap_fragment:Db,aomap_pars_fragment:Nb,batching_pars_vertex:kb,batching_vertex:Ub,begin_vertex:Fb,beginnormal_vertex:Ob,bsdfs:zb,iridescence_fragment:Bb,bumpmap_pars_fragment:Hb,clipping_planes_fragment:Vb,clipping_planes_pars_fragment:Wb,clipping_planes_pars_vertex:Gb,clipping_planes_vertex:qb,color_fragment:Xb,color_pars_fragment:Yb,color_pars_vertex:$b,color_vertex:Jb,common:Zb,defaultnormal_vertex:Kb,displacementmap_pars_vertex:jb,displacementmap_vertex:Qb,emissivemap_fragment:ew,emissivemap_pars_fragment:tw,colorspace_fragment:nw,colorspace_pars_fragment:iw,envmap_fragment:sw,envmap_common_pars_fragment:rw,envmap_pars_fragment:ow,envmap_pars_vertex:aw,envmap_physical_pars_fragment:xw,envmap_vertex:lw,fog_vertex:cw,fog_pars_vertex:uw,fog_fragment:hw,fog_pars_fragment:fw,gradientmap_pars_fragment:dw,lightmap_pars_fragment:pw,lights_lambert_fragment:mw,lights_lambert_pars_fragment:gw,lights_pars_begin:yw,lights_toon_fragment:vw,lights_toon_pars_fragment:_w,lights_phong_fragment:bw,lights_phong_pars_fragment:ww,lights_physical_fragment:Sw,lights_physical_pars_fragment:Mw,lights_fragment_begin:Ew,lights_fragment_maps:Tw,lights_fragment_end:Aw,lightprobes_pars_fragment:Rw,logdepthbuf_fragment:Cw,logdepthbuf_pars_fragment:Iw,logdepthbuf_pars_vertex:Pw,logdepthbuf_vertex:Lw,map_fragment:Dw,map_pars_fragment:Nw,map_particle_fragment:kw,map_particle_pars_fragment:Uw,metalnessmap_fragment:Fw,metalnessmap_pars_fragment:Ow,morphinstance_vertex:zw,morphcolor_vertex:Bw,morphnormal_vertex:Hw,morphtarget_pars_vertex:Vw,morphtarget_vertex:Ww,normal_fragment_begin:Gw,normal_fragment_maps:qw,normal_pars_fragment:Xw,normal_pars_vertex:Yw,normal_vertex:$w,normalmap_pars_fragment:Jw,clearcoat_normal_fragment_begin:Zw,clearcoat_normal_fragment_maps:Kw,clearcoat_pars_fragment:jw,iridescence_pars_fragment:Qw,opaque_fragment:eS,packing:tS,premultiplied_alpha_fragment:nS,project_vertex:iS,dithering_fragment:sS,dithering_pars_fragment:rS,roughnessmap_fragment:oS,roughnessmap_pars_fragment:aS,shadowmap_pars_fragment:lS,shadowmap_pars_vertex:cS,shadowmap_vertex:uS,shadowmask_pars_fragment:hS,skinbase_vertex:fS,skinning_pars_vertex:dS,skinning_vertex:pS,skinnormal_vertex:mS,specularmap_fragment:gS,specularmap_pars_fragment:yS,tonemapping_fragment:xS,tonemapping_pars_fragment:vS,transmission_fragment:_S,transmission_pars_fragment:bS,uv_pars_fragment:wS,uv_pars_vertex:SS,uv_vertex:MS,worldpos_vertex:ES,background_vert:TS,background_frag:AS,backgroundCube_vert:RS,backgroundCube_frag:CS,cube_vert:IS,cube_frag:PS,depth_vert:LS,depth_frag:DS,distance_vert:NS,distance_frag:kS,equirect_vert:US,equirect_frag:FS,linedashed_vert:OS,linedashed_frag:zS,meshbasic_vert:BS,meshbasic_frag:HS,meshlambert_vert:VS,meshlambert_frag:WS,meshmatcap_vert:GS,meshmatcap_frag:qS,meshnormal_vert:XS,meshnormal_frag:YS,meshphong_vert:$S,meshphong_frag:JS,meshphysical_vert:ZS,meshphysical_frag:KS,meshtoon_vert:jS,meshtoon_frag:QS,points_vert:eM,points_frag:tM,shadow_vert:nM,shadow_frag:iM,sprite_vert:sM,sprite_frag:rM},vh=class extends Ls{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Zu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gc(5,5,5),r=new ns({name:"CubemapFromEquirect",uniforms:Pl(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ds,blending:Al});r.uniforms.tEquirect.value=t;let o=new wt(s,r),c=t.minFilter;return t.minFilter===Zr&&(t.minFilter=Ji),new Xc(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},P0=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Xc(1,10,null),this._boxMesh=new wt(new Gc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===la||e.mapping===Ga?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nx(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function L0(n,e,t){return new vh(n,{minFilter:Zr,generateMipmaps:e,type:fo,colorSpace:Sl,depthBuffer:t})}function jc(n,e,t){return new ns({name:n,uniforms:e,vertexShader:Qn.cube_vert,fragmentShader:t,side:Ds,blending:Al,depthTest:!1,depthWrite:!1})}function Dx(n){return jc(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nx(n){return jc(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var oM=256,kx=256,aM=512,yg=class{constructor(e){this._cubeMapGenerator=new P0(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(R0(6/r),16),oM),c=Math.min(2*o,kx),a=2/c,u=2/o,y=Math.max(Math.sqrt(Math.max(r*r-u*u/3-a*a/6,0)),.25*u);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=L0(o,!1,!1),i.texture.minFilter=Ji);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=lM());let d=this._blurMaterial.uniforms;return d.envMap.value=g.texture,d.falloff.value=-.5/(y*y),d.level.value=Math.log2(g.width/c),d.sourceSize.value=c,d.radius.value=o>16?Math.ceil(4*y/a):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===la||e.mapping===Ga?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(R0(s),kx),aM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=L0(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function lM(){return jc("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var $t={common:{diffuse:{value:new hi(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Un},alphaMap:{value:null},alphaMapTransform:{value:new Un},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Un}},envmap:{envMap:{value:null},envMapRotation:{value:new Un},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Un}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Un}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Un},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Un},normalScale:{value:new Jn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Un},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Un}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Un}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Un}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new hi(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new hi(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Un},alphaTest:{value:0},uvTransform:{value:new Un}},sprite:{diffuse:{value:new hi(16777215)},opacity:{value:1},center:{value:new Jn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Un},alphaMap:{value:null},alphaMapTransform:{value:new Un},alphaTest:{value:0}}},ko={basic:{uniforms:Ws([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:Qn.meshbasic_vert,fragmentShader:Qn.meshbasic_frag},lambert:{uniforms:Ws([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new hi(0)},envMapIntensity:{value:1}}]),vertexShader:Qn.meshlambert_vert,fragmentShader:Qn.meshlambert_frag},phong:{uniforms:Ws([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new hi(0)},specular:{value:new hi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qn.meshphong_vert,fragmentShader:Qn.meshphong_frag},standard:{uniforms:Ws([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new hi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qn.meshphysical_vert,fragmentShader:Qn.meshphysical_frag},toon:{uniforms:Ws([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new hi(0)}}]),vertexShader:Qn.meshtoon_vert,fragmentShader:Qn.meshtoon_frag},matcap:{uniforms:Ws([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:Qn.meshmatcap_vert,fragmentShader:Qn.meshmatcap_frag},points:{uniforms:Ws([$t.points,$t.fog]),vertexShader:Qn.points_vert,fragmentShader:Qn.points_frag},dashed:{uniforms:Ws([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qn.linedashed_vert,fragmentShader:Qn.linedashed_frag},depth:{uniforms:Ws([$t.common,$t.displacementmap]),vertexShader:Qn.depth_vert,fragmentShader:Qn.depth_frag},normal:{uniforms:Ws([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:Qn.meshnormal_vert,fragmentShader:Qn.meshnormal_frag},sprite:{uniforms:Ws([$t.sprite,$t.fog]),vertexShader:Qn.sprite_vert,fragmentShader:Qn.sprite_frag},background:{uniforms:{uvTransform:{value:new Un},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qn.background_vert,fragmentShader:Qn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Un}},vertexShader:Qn.backgroundCube_vert,fragmentShader:Qn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qn.cube_vert,fragmentShader:Qn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qn.equirect_vert,fragmentShader:Qn.equirect_frag},distance:{uniforms:Ws([$t.common,$t.displacementmap,{referencePosition:{value:new he},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qn.distance_vert,fragmentShader:Qn.distance_frag},shadow:{uniforms:Ws([$t.lights,$t.fog,{color:{value:new hi(0)},opacity:{value:1}}]),vertexShader:Qn.shadow_vert,fragmentShader:Qn.shadow_frag}};ko.physical={uniforms:Ws([ko.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Un},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Un},clearcoatNormalScale:{value:new Jn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Un},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Un},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Un},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Un},sheen:{value:0},sheenColor:{value:new hi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Un},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Un},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Un},transmissionSamplerSize:{value:new Jn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Un},attenuationDistance:{value:0},attenuationColor:{value:new hi(0)},specularColor:{value:new hi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Un},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Un},anisotropyVector:{value:new Jn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Un}}]),vertexShader:Qn.meshphysical_vert,fragmentShader:Qn.meshphysical_frag};var C0={r:0,b:0,g:0},cM=new zn,tv=new Un;tv.set(-1,0,0,0,1,0,0,0,1);function uM(n,e,t,i,s,r){let o=new hi(0),c=s===!0?0:1,a,u,y=null,g=0,d=null,x=new WeakMap,w=null;function A(T){let v=T.isScene===!0?T.background:null;if(v&&v.isTexture){let m=v.mapping;(m===la||m===Ga||m===lh||m===ch)&&T.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=f(T):v=e.get(v)}return v}function f(T){let v=T.background,m=x.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},x.set(T,m));let M=T.backgroundBlurriness;if(m.texture!==v||m.version!==v.pmremVersion||m.blurriness!==M){let N=v.image;if(!(N&&(v.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;w===null&&(w=new yg(n)),m.renderTarget=w.fromTexture(v,M,m.renderTarget),m.texture!==v&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),v.addEventListener("dispose",m.onTextureDispose),m.texture=v),m.version=v.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function p(T){let v=!1,m=A(T);m===null?E(o,c):m&&m.isColor&&(E(m,1),v=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(T,v){let m=A(v);m&&m.isCubeTexture?(u===void 0&&(u=new wt(new Gc(1,1,1),new ns({name:"BackgroundCubeMaterial",uniforms:Pl(ko.backgroundCube.uniforms),vertexShader:ko.backgroundCube.vertexShader,fragmentShader:ko.backgroundCube.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=m,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cM.makeRotationFromEuler(v.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(tv),u.material.toneMapped=si.getTransfer(m.colorSpace)!==Ci,(y!==m||g!==m.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,y=m,g=m.version,d=n.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):m&&m.isTexture&&(a===void 0&&(a=new wt(new Oi(2,2),new ns({name:"BackgroundMaterial",uniforms:Pl(ko.background.uniforms),vertexShader:ko.background.vertexShader,fragmentShader:ko.background.fragmentShader,side:Wa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=m,a.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,a.material.toneMapped=si.getTransfer(m.colorSpace)!==Ci,m.matrixAutoUpdate===!0&&m.updateMatrix(),a.material.uniforms.uvTransform.value.copy(m.matrix),(y!==m||g!==m.version||d!==n.toneMapping)&&(a.material.needsUpdate=!0,y=m,g=m.version,d=n.toneMapping),a.layers.enableAll(),T.unshift(a,a.geometry,a.material,0,0,null))}function E(T,v){T.getRGB(C0,og(n)),t.buffers.color.setClear(C0.r,C0.g,C0.b,v,r)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),x=new WeakMap,w!==null&&(w.dispose(),w=null)}return{getClearColor:function(){return o},setClearColor:function(T,v=1){o.set(T),c=v,E(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,E(o,c)},render:p,addToRenderList:_,dispose:S}}function hM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function c(I,B,L,D,z){let W=!1,O=g(I,D,L,B);r!==O&&(r=O,u(r.object)),W=x(I,D,L,z),W&&w(I,D,L,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,S(I,B,L,D),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function a(){return n.createVertexArray()}function u(I){return n.bindVertexArray(I)}function y(I){return n.deleteVertexArray(I)}function g(I,B,L,D){let z=D.wireframe===!0,W=i[B.id];W===void 0&&(W={},i[B.id]=W);let O=I.isInstancedMesh===!0?I.id:0,se=W[O];se===void 0&&(se={},W[O]=se);let U=se[L.id];U===void 0&&(U={},se[L.id]=U);let F=U[z];return F===void 0&&(F=d(a()),U[z]=F),F}function d(I){let B=[],L=[],D=[];for(let z=0;z<t;z++)B[z]=0,L[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:L,attributeDivisors:D,object:I,attributes:{},index:null}}function x(I,B,L,D){let z=r.attributes,W=B.attributes,O=0,se=L.getAttributes();for(let U in se)if(se[U].location>=0){let H=z[U],Z=W[U];if(Z===void 0&&(U==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),U==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),H===void 0||H.attribute!==Z||Z&&H.data!==Z.data)return!0;O++}return r.attributesNum!==O||r.index!==D}function w(I,B,L,D){let z={},W=B.attributes,O=0,se=L.getAttributes();for(let U in se)if(se[U].location>=0){let H=W[U];H===void 0&&(U==="instanceMatrix"&&I.instanceMatrix&&(H=I.instanceMatrix),U==="instanceColor"&&I.instanceColor&&(H=I.instanceColor));let Z={};Z.attribute=H,H&&H.data&&(Z.data=H.data),z[U]=Z,O++}r.attributes=z,r.attributesNum=O,r.index=D}function A(){let I=r.newAttributes;for(let B=0,L=I.length;B<L;B++)I[B]=0}function f(I){p(I,0)}function p(I,B){let L=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;L[I]=1,D[I]===0&&(n.enableVertexAttribArray(I),D[I]=1),z[I]!==B&&(n.vertexAttribDivisor(I,B),z[I]=B)}function _(){let I=r.newAttributes,B=r.enabledAttributes;for(let L=0,D=B.length;L<D;L++)B[L]!==I[L]&&(n.disableVertexAttribArray(L),B[L]=0)}function E(I,B,L,D,z,W,O){O===!0?n.vertexAttribIPointer(I,B,L,z,W):n.vertexAttribPointer(I,B,L,D,z,W)}function S(I,B,L,D){A();let z=D.attributes,W=L.getAttributes(),O=B.defaultAttributeValues;for(let se in W){let U=W[se];if(U.location>=0){let F=z[se];if(F===void 0&&(se==="instanceMatrix"&&I.instanceMatrix&&(F=I.instanceMatrix),se==="instanceColor"&&I.instanceColor&&(F=I.instanceColor)),F!==void 0){let H=F.normalized,Z=F.itemSize,q=e.get(F);if(q===void 0)continue;let h=q.buffer,le=q.type,de=q.bytesPerElement,be=le===n.INT||le===n.UNSIGNED_INT||F.gpuType===Xd;if(F.isInterleavedBufferAttribute){let ee=F.data,We=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,it=F.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let $e=0;$e<U.locationSize;$e++)p(U.location+$e,ee.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let $e=0;$e<U.locationSize;$e++)f(U.location+$e);n.bindBuffer(n.ARRAY_BUFFER,h);for(let $e=0;$e<U.locationSize;$e++)E(U.location+$e,Z/U.locationSize,le,H,We*de,(it+Z/U.locationSize*$e)*de,be)}else{if(F.isInstancedBufferAttribute){for(let ee=0;ee<U.locationSize;ee++)p(U.location+ee,F.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ee=0;ee<U.locationSize;ee++)f(U.location+ee);n.bindBuffer(n.ARRAY_BUFFER,h);for(let ee=0;ee<U.locationSize;ee++)E(U.location+ee,Z/U.locationSize,le,H,Z*de,Z/U.locationSize*ee*de,be)}}else if(O!==void 0){let H=O[se];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(U.location,H);break;case 3:n.vertexAttrib3fv(U.location,H);break;case 4:n.vertexAttrib4fv(U.location,H);break;default:n.vertexAttrib1fv(U.location,H)}}}}_()}function T(){N();for(let I in i){let B=i[I];for(let L in B){let D=B[L];for(let z in D){let W=D[z];for(let O in W)y(W[O].object),delete W[O];delete D[z]}}delete i[I]}}function v(I){if(i[I.id]===void 0)return;let B=i[I.id];for(let L in B){let D=B[L];for(let z in D){let W=D[z];for(let O in W)y(W[O].object),delete W[O];delete D[z]}}delete i[I.id]}function m(I){for(let B in i){let L=i[B];for(let D in L){let z=L[D];if(z[I.id]===void 0)continue;let W=z[I.id];for(let O in W)y(W[O].object),delete W[O];delete z[I.id]}}}function M(I){for(let B in i){let L=i[B],D=I.isInstancedMesh===!0?I.id:0,z=L[D];if(z!==void 0){for(let W in z){let O=z[W];for(let se in O)y(O[se].object),delete O[se];delete z[W]}delete L[D],Object.keys(L).length===0&&delete i[B]}}}function N(){R(),o=!0,r!==s&&(r=s,u(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:N,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:A,enableAttribute:f,disableUnusedAttributes:_}}function fM(n,e,t){let i;function s(a){i=a}function r(a,u){n.drawArrays(i,a,u),t.update(u,i,1)}function o(a,u,y){y!==0&&(n.drawArraysInstanced(i,a,u,y),t.update(u,i,y))}function c(a,u,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,u,0,y);let d=0;for(let x=0;x<y;x++)d+=u[x];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=c}function dM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==ir&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(m){let M=m===fo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Cr&&m!==Ir&&!M&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function a(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",y=a(u);y!==u&&(Pn("WebGLRenderer:",u,"not supported, using",y,"instead."),u=y);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&Pn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&Pn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:w,maxTextureSize:A,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:S,maxSamples:T,samples:v}}function pM(n){let e=this,t=null,i=0,s=!1,r=!1,o=new uo,c=new Un,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(g,d){let x=g.length!==0||d||i!==0||s;return s=d,i=g.length,x},this.beginShadows=function(){r=!0,y(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,d){t=y(g,d,0)},this.setState=function(g,d,x){let w=g.clippingPlanes,A=g.clipIntersection,f=g.clipShadows,p=n.get(g);if(!s||w===null||w.length===0||r&&!f)r?y(null):u();else{let _=r?0:i,E=_*4,S=p.clippingState||null;a.value=S,S=y(w,d,E,x);for(let T=0;T!==E;++T)S[T]=t[T];p.clippingState=S,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=_}};function u(){a.value!==t&&(a.value=t,a.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function y(g,d,x,w){let A=g!==null?g.length:0,f=null;if(A!==0){if(f=a.value,w!==!0||f===null){let p=x+A*4,_=d.matrixWorldInverse;c.getNormalMatrix(_),(f===null||f.length<p)&&(f=new Float32Array(p));for(let E=0,S=x;E!==A;++E,S+=4)o.copy(g[E]).applyMatrix4(_,c),o.normal.toArray(f,S),f[S+3]=o.constant}a.value=f,a.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,f}}var Ux=256,mM=3,gM=20,nv=256,iv=16,yM=3,xM=new he,vM=new hi,D0=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new P0(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:c=xM}=r,a=this._renderer;this._setSize(o);let u=this._allocateTarget(),y=this._getSourceTarget(!0);t>0&&(y.texture.mipmapsAutoUpdate=!1);let g=a.autoClear,d=a.autoClearColor,x=a.autoClearDepth,w=a.autoClearStencil,A=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,A===null&&(e.background=a.getClearColor(vM));let f=new Xc(i,s,y);return f.position.copy(c),f.update(a,e),a.autoClear=g,a.autoClearColor=d,a.autoClearDepth=x,a.autoClearStencil=w,e.background=A,t>0&&(y.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ux,R0(e))}_fromTexture(e,t){e.mapping===la||e.mapping===Ga?this._setSize(e.image.length===0?Ux:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=L0(e,!1,!1),i=Math.log2(e)-mM;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=L0(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_M(),this._integrationMaterial=bM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/iv);for(let o=0;o<=i;o++){let c=n.lodToRoughness(o,i);if(o>i-yM)r.roughness.value=c,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=c>0?Math.log2(t)+.5*Math.log2(6/(nv*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function _M(){return jc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nv}u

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
	`)}function bM(){return jc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:iv}},`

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
	`)}function wM(){return jc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gM}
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
	`)}function SM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,x=!1){return d==null?null:x?o(d):r(d)}function r(d){if(d&&d.isTexture){let x=d.mapping;if(x===lh||x===ch)if(e.has(d)){let w=e.get(d).texture;return c(w,d.mapping)}else{let w=d.image;if(w&&w.height>0){let A=new vh(w.height);return A.fromEquirectangularTexture(n,d),e.set(d,A),d.addEventListener("dispose",u),c(A.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let x=d.mapping,w=x===lh||x===ch,A=x===la||x===Ga;if(w||A){let f=t.get(d),p=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new D0(n)),f=w?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let _=d.image;return w&&_&&_.height>0||A&&_&&a(_)?(i===null&&(i=new D0(n)),f=w?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",y),f.texture):null}}}return d}function c(d,x){return x===lh?d.mapping=la:x===ch&&(d.mapping=Ga),d}function a(d){let x=0,w=6;for(let A=0;A<w;A++)d[A]!==void 0&&x++;return x===w}function u(d){let x=d.target;x.removeEventListener("dispose",u);let w=e.get(x);w!==void 0&&(e.delete(x),w.dispose())}function y(d){let x=d.target;x.removeEventListener("dispose",y);let w=t.get(x);w!==void 0&&(t.delete(x),w.dispose())}function g(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:g}}function MM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ro("WebGLRenderer: "+i+" extension not supported."),s}}}function EM(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(w=>delete s[w]);function c(w){a(w.target)}function a(w){w.index!==null&&e.remove(w.index);for(let f in w.attributes)e.remove(w.attributes[f]);w.removeEventListener("dispose",c),delete s[w.id],o.unregister(w);let A=r.get(w);A&&(e.remove(A),r.delete(w)),i.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0&&delete w._maxInstanceCount,t.memory.geometries--}function u(w,A){return s[A.id]!==void 0||(A.addEventListener("dispose",c),s[A.id]=new WeakRef(A),o.register(A,A.id,A),t.memory.geometries++),A}function y(w){let A=w.attributes;for(let f in A)e.update(A[f],n.ARRAY_BUFFER)}function g(w){let A=w.index,f=w.attributes.position,p=0;if(f===void 0)return;let _=A!==null?A.count:f.count-1,E=f.count>=65535?Ju:$u,S=new E(Math.ceil(_/3)*6,1),T=S.array;if(A!==null){let m=A.array;p=A.version;for(let M=0,N=0;M<_;M+=3){let R=m[M+0],I=m[M+1],B=m[M+2];T[N++]=R,T[N++]=I,T[N++]=I,T[N++]=B,T[N++]=B,T[N++]=R}}else{p=f.version;for(let m=0,M=0;m<_;m+=3){let N=m+0,R=m+1,I=m+2;T[M++]=N,T[M++]=R,T[M++]=R,T[M++]=I,T[M++]=I,T[M++]=N}}S.version=p;let v=r.get(w);v&&e.remove(v),r.set(w,S)}function d(w){let A=r.get(w);if(A){let f=w.index;f!==null&&A.version<f.version&&g(w)}else g(w);return r.get(w)}function x(){for(let w in s){let A=s[w].deref();A!==void 0&&a(A)}}return{get:u,update:y,getWireframeAttribute:d,dispose:x}}function TM(n,e,t){let i;function s(g){i=g}let r,o;function c(g){r=g.type,o=g.bytesPerElement}function a(g,d){n.drawElements(i,d,r,g*o),t.update(d,i,1)}function u(g,d,x){x!==0&&(n.drawElementsInstanced(i,d,r,g*o,x),t.update(d,i,x))}function y(g,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,g,0,x);let A=0;for(let f=0;f<x;f++)A+=d[f];t.update(A,i,1)}this.setMode=s,this.setIndex=c,this.render=a,this.renderInstances=u,this.renderMultiDraw=y}function AM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,c){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=c*(r/3);break;case n.LINES:t.lines+=c*(r/2);break;case n.LINE_STRIP:t.lines+=c*(r-1);break;case n.LINE_LOOP:t.lines+=c*r;break;case n.POINTS:t.points+=c*r;break;default:Rn("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function RM(n,e,t){let i=new WeakMap,s=new Ei;function r(o,c,a){let u=o.morphTargetInfluences,y=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=y!==void 0?y.length:0,d=i.get(c);if(d===void 0||d.count!==g){let N=function(){m.dispose(),i.delete(c),c.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let x=c.morphAttributes.position!==void 0,w=c.morphAttributes.normal!==void 0,A=c.morphAttributes.color!==void 0,f=c.morphAttributes.position||[],p=c.morphAttributes.normal||[],_=c.morphAttributes.color||[],E=0;x===!0&&(E=1),w===!0&&(E=2),A===!0&&(E=3);let S=c.attributes.position.count*E,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let v=new Float32Array(S*T*4*g),m=new qu(v,S,T,g);m.type=Ir,m.needsUpdate=!0;let M=E*4;for(let R=0;R<g;R++){let I=f[R],B=p[R],L=_[R],D=S*T*4*R;for(let z=0;z<I.count;z++){let W=z*M;x===!0&&(s.fromBufferAttribute(I,z),v[D+W+0]=s.x,v[D+W+1]=s.y,v[D+W+2]=s.z,v[D+W+3]=0),w===!0&&(s.fromBufferAttribute(B,z),v[D+W+4]=s.x,v[D+W+5]=s.y,v[D+W+6]=s.z,v[D+W+7]=0),A===!0&&(s.fromBufferAttribute(L,z),v[D+W+8]=s.x,v[D+W+9]=s.y,v[D+W+10]=s.z,v[D+W+11]=L.itemSize===4?s.w:1)}}d={count:g,texture:m,size:new Jn(S,T)},i.set(c,d),c.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let x=0;for(let A=0;A<u.length;A++)x+=u[A];let w=c.morphTargetsRelative?1:1-x;a.getUniforms().setValue(n,"morphTargetBaseInfluence",w),a.getUniforms().setValue(n,"morphTargetInfluences",u)}a.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function CM(n,e,t,i,s){let r=new WeakMap;function o(u){let y=s.render.frame,g=u.geometry,d=e.get(u,g);if(r.get(d)!==y&&(e.update(d),r.set(d,y)),u.isInstancedMesh&&(u.hasEventListener("dispose",a)===!1&&u.addEventListener("dispose",a),r.get(u)!==y&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,y))),u.isSkinnedMesh){let x=u.skeleton;r.get(x)!==y&&(x.update(),r.set(x,y))}return d}function c(){r=new WeakMap}function a(u){let y=u.target;y.removeEventListener("dispose",a),i.releaseStatesOfObject(y),t.remove(y.instanceMatrix),y.instanceColor!==null&&t.remove(y.instanceColor)}return{update:o,dispose:c}}var IM={[Om]:"LINEAR_TONE_MAPPING",[zm]:"REINHARD_TONE_MAPPING",[Bm]:"CINEON_TONE_MAPPING",[Hm]:"ACES_FILMIC_TONE_MAPPING",[Wm]:"AGX_TONE_MAPPING",[Gm]:"NEUTRAL_TONE_MAPPING",[Vm]:"CUSTOM_TONE_MAPPING"};function PM(n,e,t,i,s,r){let o=new Ls(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,a=null,u=null,y=new Hi;y.setAttribute("position",new ts([-1,3,0,-1,-1,0,3,-1,0],3)),y.setAttribute("uv",new ts([0,2,0,0,2,0],2));let g=new Td({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new wt(y,g),x=new zd(-1,1,1,-1,0,1),w=null,A=null,f=!1,p,_=null,E=[],S=!1,T=performance.now();this.setSize=function(v,m){o.setSize(v,m),c!==null&&c.setSize(v,m),a!==null&&a.setSize(v,m);for(let M=0;M<E.length;M++){let N=E[M];N.setSize&&N.setSize(v,m)}},this.setEffects=function(v){E=v,S=E.length>0&&E[0].isRenderPass===!0;let m=o.width,M=o.height;E.length>0&&c===null&&(c=new Ls(m,M,{type:fo,depthBuffer:!1,stencilBuffer:!1}),a=new Ls(m,M,{type:fo,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&E.some(R=>R.needsDepthTexture===!0);N!==(o.depthTexture!==null)&&(N===!0&&u===null&&(u=new aa(m,M),r===!0&&(u.format=Do,u.type=Cl)),o.dispose(),o.depthTexture=N?u:null,o.resolveDepthBuffer=N,o.storeMultisampledDepthBuffer=N);for(let R=0;R<E.length;R++){let I=E[R];I.setSize&&I.setSize(m,M),N&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(u)}},this.begin=function(v,m){if(f||v.toneMapping===Lo&&E.length===0)return!1;if(_=m,m!==null){let M=m.width,N=m.height;(o.width!==M||o.height!==N)&&this.setSize(M,N)}return S===!1&&v.setRenderTarget(o),p=v.toneMapping,v.toneMapping=Lo,!0},this.hasRenderPass=function(){return S},this.end=function(v){v.toneMapping=p,f=!0;let m=performance.now(),M=(m-T)/1e3;T=m;let N=o,R=c;for(let I=0;I<E.length;I++){let B=E[I];B.enabled!==!1&&(B.render(v,R,N,M),B.needsSwap!==!1&&(N=R,R=R===c?a:c))}if(w!==v.outputColorSpace||A!==v.toneMapping){w=v.outputColorSpace,A=v.toneMapping,g.defines={},si.getTransfer(w)===Ci&&(g.defines.SRGB_TRANSFER="");let I=IM[A];I&&(g.defines[I]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=N.texture,v.setRenderTarget(_),v.render(d,x),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),a!==null&&a.dispose(),u!==null&&u.dispose(),y.dispose(),g.dispose()}}var sv=new nr,rv=new aa(1,1),ov=new Ku(1),av=new qu,lv=new bd,cv=new Zu,Fx=[],Ox=[],zx=new Float32Array(16),Bx=new Float32Array(9),Hx=new Float32Array(4);function Qc(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Fx[s];if(r===void 0&&(r=new Float32Array(s),Fx[s]=r),e!==0){i.toArray(r,0);for(let o=1,c=0;o!==e;++o)c+=t,n[o].toArray(r,c)}return r}function ys(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function xs(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function k0(n,e){let t=Ox[e];t===void 0&&(t=new Int32Array(e),Ox[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function LM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function DM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ys(t,e))return;n.uniform2fv(this.addr,e),xs(t,e)}}function NM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ys(t,e))return;n.uniform3fv(this.addr,e),xs(t,e)}}function kM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ys(t,e))return;n.uniform4fv(this.addr,e),xs(t,e)}}function UM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ys(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xs(t,e)}else{if(ys(t,i))return;Hx.set(i),n.uniformMatrix2fv(this.addr,!1,Hx),xs(t,i)}}function FM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ys(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xs(t,e)}else{if(ys(t,i))return;Bx.set(i),n.uniformMatrix3fv(this.addr,!1,Bx),xs(t,i)}}function OM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ys(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xs(t,e)}else{if(ys(t,i))return;zx.set(i),n.uniformMatrix4fv(this.addr,!1,zx),xs(t,i)}}function zM(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function BM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ys(t,e))return;n.uniform2iv(this.addr,e),xs(t,e)}}function HM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ys(t,e))return;n.uniform3iv(this.addr,e),xs(t,e)}}function VM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ys(t,e))return;n.uniform4iv(this.addr,e),xs(t,e)}}function WM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function GM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ys(t,e))return;n.uniform2uiv(this.addr,e),xs(t,e)}}function qM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ys(t,e))return;n.uniform3uiv(this.addr,e),xs(t,e)}}function XM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ys(t,e))return;n.uniform4uiv(this.addr,e),xs(t,e)}}function U0(n){return n.version===0&&(n.compareFunction=ng,n.needsUpdate=!0),n}function YM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=U0(rv):r=sv,t.setTexture2D(e||r,s)}function $M(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||lv,s)}function JM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=U0(ov):r=cv,t.setTextureCube(e||r,s)}function ZM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||av,s)}function KM(n){switch(n){case 5126:return LM;case 35664:return DM;case 35665:return NM;case 35666:return kM;case 35674:return UM;case 35675:return FM;case 35676:return OM;case 5124:case 35670:return zM;case 35667:case 35671:return BM;case 35668:case 35672:return HM;case 35669:case 35673:return VM;case 5125:return WM;case 36294:return GM;case 36295:return qM;case 36296:return XM;case 35678:case 36198:case 36298:case 36306:case 35682:return YM;case 35679:case 36299:case 36307:return $M;case 35680:case 36300:case 36308:case 36293:return JM;case 36289:case 36303:case 36311:case 36292:return ZM}}function jM(n,e){n.uniform1fv(this.addr,e)}function QM(n,e){let t=Qc(e,this.size,2);n.uniform2fv(this.addr,t)}function e3(n,e){let t=Qc(e,this.size,3);n.uniform3fv(this.addr,t)}function t3(n,e){let t=Qc(e,this.size,4);n.uniform4fv(this.addr,t)}function n3(n,e){let t=Qc(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function i3(n,e){let t=Qc(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function s3(n,e){let t=Qc(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function r3(n,e){n.uniform1iv(this.addr,e)}function o3(n,e){n.uniform2iv(this.addr,e)}function a3(n,e){n.uniform3iv(this.addr,e)}function l3(n,e){n.uniform4iv(this.addr,e)}function c3(n,e){n.uniform1uiv(this.addr,e)}function u3(n,e){n.uniform2uiv(this.addr,e)}function h3(n,e){n.uniform3uiv(this.addr,e)}function f3(n,e){n.uniform4uiv(this.addr,e)}function d3(n,e,t){let i=this.cache,s=e.length,r=k0(t,s);ys(i,r)||(n.uniform1iv(this.addr,r),xs(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=U0(rv):o=sv;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||o,r[c])}function p3(n,e,t){let i=this.cache,s=e.length,r=k0(t,s);ys(i,r)||(n.uniform1iv(this.addr,r),xs(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||lv,r[o])}function m3(n,e,t){let i=this.cache,s=e.length,r=k0(t,s);ys(i,r)||(n.uniform1iv(this.addr,r),xs(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=U0(ov):o=cv;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||o,r[c])}function g3(n,e,t){let i=this.cache,s=e.length,r=k0(t,s);ys(i,r)||(n.uniform1iv(this.addr,r),xs(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||av,r[o])}function y3(n){switch(n){case 5126:return jM;case 35664:return QM;case 35665:return e3;case 35666:return t3;case 35674:return n3;case 35675:return i3;case 35676:return s3;case 5124:case 35670:return r3;case 35667:case 35671:return o3;case 35668:case 35672:return a3;case 35669:case 35673:return l3;case 5125:return c3;case 36294:return u3;case 36295:return h3;case 36296:return f3;case 35678:case 36198:case 36298:case 36306:case 35682:return d3;case 35679:case 36299:case 36307:return p3;case 35680:case 36300:case 36308:case 36293:return m3;case 36289:case 36303:case 36311:case 36292:return g3}}var xg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=KM(t.type)}},vg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=y3(t.type)}},_g=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let c=s[r];c.setValue(e,t[c.id],i)}}},mg=/(\w+)(\])?(\[|\.)?/g;function Vx(n,e){n.seq.push(e),n.map[e.id]=e}function x3(n,e,t){let i=n.name,s=i.length;for(mg.lastIndex=0;;){let r=mg.exec(i),o=mg.lastIndex,c=r[1],a=r[2]==="]",u=r[3];if(a&&(c=c|0),u===void 0||u==="["&&o+2===s){Vx(t,u===void 0?new xg(c,n,e):new vg(c,n,e));break}else{let g=t.map[c];g===void 0&&(g=new _g(c),Vx(t,g)),t=g}}}var Kc=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let c=e.getActiveUniform(t,o),a=e.getUniformLocation(t,c.name);x3(c,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let c=t[r],a=i[c.id];a.needsUpdate!==!1&&c.setValue(e,a.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Wx(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var v3=37297,_3=0;function b3(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let c=o+1;i.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return i.join(`
`)}var Gx=new Un;function w3(n){si._getMatrix(Gx,si.workingColorSpace,n);let e=`mat3( ${Gx.elements.map(t=>t.toFixed(4))} )`;switch(si.getTransfer(n)){case Wu:return[e,"LinearTransferOETF"];case Ci:return[e,"sRGBTransferOETF"];default:return Pn("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function qx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+b3(n.getShaderSource(e),c)}else return r}function S3(n,e){let t=w3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var M3={[Om]:"Linear",[zm]:"Reinhard",[Bm]:"Cineon",[Hm]:"ACESFilmic",[Wm]:"AgX",[Gm]:"Neutral",[Vm]:"Custom"};function E3(n,e){let t=M3[e];return t===void 0?(Pn("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var I0=new he;function T3(){si.getLuminanceCoefficients(I0);let n=I0.x.toFixed(4),e=I0.y.toFixed(4),t=I0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xh).join(`
`)}function R3(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function C3(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,c=1;r.type===n.FLOAT_MAT2&&(c=2),r.type===n.FLOAT_MAT3&&(c=3),r.type===n.FLOAT_MAT4&&(c=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:c}}return t}function xh(n){return n!==""}function Xx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var I3=/^[ \t]*#include +<([\w\d./]+)>/gm;function bg(n){return n.replace(I3,P3)}function P3(n,e){let t=Qn[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bg(t)}var L3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $x(n){return n.replace(L3,D3)}function D3(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jx(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var N3={[oh]:"SHADOWMAP_TYPE_PCF",[Yc]:"SHADOWMAP_TYPE_VSM"};function k3(n){return N3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var U3={[Ga]:"ENVMAP_MODE_REFRACTION"};function F3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":U3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var O3={[Fm]:"ENVMAP_BLENDING_MULTIPLY",[dx]:"ENVMAP_BLENDING_MIX",[px]:"ENVMAP_BLENDING_ADD"};function z3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":O3[n.combine]||"ENVMAP_BLENDING_NONE"}function B3(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,c=t.fragmentShader,a=k3(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",y=F3(t),g=z3(t),d=A3(t),x=R3(r),w=s.createProgram(),A,f,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(xh).join(`
`),A.length>0&&(A+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(xh).join(`
`),f.length>0&&(f+=`
`)):(A=[Jx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+y:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xh).join(`
`),f=[Jx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+y:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Lo?"#define TONE_MAPPING":"",t.toneMapping!==Lo?Qn.tonemapping_pars_fragment:"",t.toneMapping!==Lo?E3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qn.colorspace_pars_fragment,S3("linearToOutputTexel",t.outputColorSpace),T3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xh).join(`
`)),o=bg(o),o=Xx(o,t),o=Yx(o,t),c=bg(c),c=Xx(c,t),c=Yx(c,t),o=$x(o),c=$x(c),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,A=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,f=["#define varying in",t.glslVersion===ig?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ig?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=p+A+o,E=p+f+c,S=Wx(s,s.VERTEX_SHADER,_),T=Wx(s,s.FRAGMENT_SHADER,E);s.attachShader(w,S),s.attachShader(w,T),t.index0AttributeName!==void 0?s.bindAttribLocation(w,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function v(R){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(w)||"",B=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(T)||"",D=I.trim(),z=B.trim(),W=L.trim(),O=!0,se=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,w,S,T);else{let U=qx(s,S,"vertex"),F=qx(s,T,"fragment");Rn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+U+`
`+F)}else D!==""?Pn("WebGLProgram: Program Info Log:",D):(z===""||W==="")&&(se=!1);se&&(R.diagnostics={runnable:O,programLog:D,vertexShader:{log:z,prefix:A},fragmentShader:{log:W,prefix:f}})}s.deleteShader(S),s.deleteShader(T),m=new Kc(s,w),M=C3(s,w)}let m;this.getUniforms=function(){return m===void 0&&v(this),m};let M;this.getAttributes=function(){return M===void 0&&v(this),M};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(w,v3)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_3++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=S,this.fragmentShader=T,this}var H3=0,wg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Sg(e),t.set(e,i)),i}},Sg=class{constructor(e){this.id=H3++,this.code=e,this.usedTimes=0}};function V3(n){return n===qa||n===ph||n===mh}function W3(n,e,t,i,s,r){let o=new Xu,c=new wg,a=new Set,u=[],y=new Map,g=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(m){return a.add(m),m===0?"uv":`uv${m}`}function w(m,M,N,R,I,B){let L=R.fog,D=I.geometry,z=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,W=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,O=e.get(m.envMap||z,W),se=d[m.type],U=i.precision;m.precision!==null&&(U=i.getMaxPrecision(m.precision),U!==m.precision&&Pn("WebGLProgram.getParameters:",m.precision,"not supported, using",U,"instead."));let F=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,H=F!==void 0?F.length:0,Z=0;D.morphAttributes.position!==void 0&&(Z=1),D.morphAttributes.normal!==void 0&&(Z=2),D.morphAttributes.color!==void 0&&(Z=3);let q,h,le,de;if(se){let dt=ko[se];q=dt.vertexShader,h=dt.fragmentShader}else{q=m.vertexShader,h=m.fragmentShader;let dt=c.getVertexShaderStage(m),mt=c.getFragmentShaderStage(m);c.update(m,dt,mt),le=dt.id,de=mt.id}let be=n.getRenderTarget(),ee=n.state.buffers.depth.getReversed(),We=I.isInstancedMesh===!0,it=I.isBatchedMesh===!0,$e=!!m.map,kt=!!m.matcap,Vt=!!O,vt=Vt&&O.isPMREMTexture===!0,Ut=!!m.aoMap,He=!!m.lightMap,Ie=!!m.bumpMap&&m.wireframe===!1,De=!!m.normalMap,tt=!!m.displacementMap,Fe=!!m.emissiveMap,Me=!!m.metalnessMap,Ue=!!m.roughnessMap,ot=m.anisotropy>0,J=m.clearcoat>0,Q=m.diffuseRoughness>0,Oe=m.dispersion>0,nt=m.retroreflectivity>0,Ae=m.iridescence>0,fe=m.sheen>0,ie=m.transmission>0,l=ot&&!!m.anisotropyMap,P=J&&!!m.clearcoatMap,C=J&&!!m.clearcoatNormalMap,K=J&&!!m.clearcoatRoughnessMap,_e=Q&&!!m.diffuseRoughnessMap,oe=Ae&&!!m.iridescenceMap,me=Ae&&!!m.iridescenceThicknessMap,ye=fe&&!!m.sheenColorMap,ne=fe&&!!m.sheenRoughnessMap,Te=!!m.specularMap,re=!!m.specularColorMap,st=!!m.specularIntensityMap,$=ie&&!!m.transmissionMap,ke=ie&&!!m.thicknessMap,Je=!!m.gradientMap,rt=!!m.alphaMap,yt=m.alphaTest>0,ft=!!m.alphaHash,Rt=!!m.extensions,qe=Lo;m.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(qe=n.toneMapping);let Bt=vt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ht={shaderID:se,shaderType:m.type,shaderName:m.name,vertexShader:q,fragmentShader:h,defines:m.defines,customVertexShaderID:le,customFragmentShaderID:de,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:U,batching:it,batchingColor:it&&I._colorsTexture!==null,instancing:We,instancingColor:We&&I.instanceColor!==null,instancingMorph:We&&I.morphTexture!==null,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:si.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:$e,matcap:kt,envMap:Vt,envMapMode:Vt&&O.mapping,envMapPMREM:vt,envMapMaxLod:vt?Bt.length-1:null,envMapSize:vt?Bt[0].width:null,aoMap:Ut,lightMap:He,bumpMap:Ie,normalMap:De,displacementMap:tt,emissiveMap:Fe,normalMapObjectSpace:De&&m.normalMapType===yx,normalMapTangentSpace:De&&m.normalMapType===Qm,packedNormalMap:De&&m.normalMapType===Qm&&V3(m.normalMap.format),metalnessMap:Me,roughnessMap:Ue,anisotropy:ot,anisotropyMap:l,clearcoat:J,clearcoatMap:P,clearcoatNormalMap:C,clearcoatRoughnessMap:K,diffuseRoughness:Q,diffuseRoughnessMap:_e,dispersion:Oe,retroreflection:nt,iridescence:Ae,iridescenceMap:oe,iridescenceThicknessMap:me,sheen:fe,sheenColorMap:ye,sheenRoughnessMap:ne,specularMap:Te,specularColorMap:re,specularIntensityMap:st,transmission:ie,transmissionMap:$,thicknessMap:ke,gradientMap:Je,opaque:m.transparent===!1&&m.blending===$c&&m.alphaToCoverage===!1,alphaMap:rt,alphaTest:yt,alphaHash:ft,combine:m.combine,mapUv:$e&&x(m.map.channel),aoMapUv:Ut&&x(m.aoMap.channel),lightMapUv:He&&x(m.lightMap.channel),bumpMapUv:Ie&&x(m.bumpMap.channel),normalMapUv:De&&x(m.normalMap.channel),displacementMapUv:tt&&x(m.displacementMap.channel),emissiveMapUv:Fe&&x(m.emissiveMap.channel),metalnessMapUv:Me&&x(m.metalnessMap.channel),roughnessMapUv:Ue&&x(m.roughnessMap.channel),anisotropyMapUv:l&&x(m.anisotropyMap.channel),clearcoatMapUv:P&&x(m.clearcoatMap.channel),clearcoatNormalMapUv:C&&x(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&x(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&x(m.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&x(m.iridescenceMap.channel),iridescenceThicknessMapUv:me&&x(m.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&x(m.sheenColorMap.channel),sheenRoughnessMapUv:ne&&x(m.sheenRoughnessMap.channel),specularMapUv:Te&&x(m.specularMap.channel),specularColorMapUv:re&&x(m.specularColorMap.channel),specularIntensityMapUv:st&&x(m.specularIntensityMap.channel),transmissionMapUv:$&&x(m.transmissionMap.channel),thicknessMapUv:ke&&x(m.thicknessMap.channel),alphaMapUv:rt&&x(m.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(De||ot),vertexNormals:!!D.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&($e||rt),fog:!!L,useFog:m.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||D.attributes.normal===void 0&&De===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:ee,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:Z,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:$e&&m.map.isVideoTexture===!0&&si.getTransfer(m.map.colorSpace)===Ci,decodeVideoTextureEmissive:Fe&&m.emissiveMap.isVideoTexture===!0&&si.getTransfer(m.emissiveMap.colorSpace)===Ci,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Po,flipSided:m.side===Ds,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Rt&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&m.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ht.vertexUv1s=a.has(1),Ht.vertexUv2s=a.has(2),Ht.vertexUv3s=a.has(3),a.clear(),Ht}function A(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let N in m.defines)M.push(N),M.push(m.defines[N]);return m.isRawShaderMaterial===!1&&(f(M,m),p(M,m)),M.push(m.customProgramCacheKey),M.join()}function f(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function p(m,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function _(m){let M=d[m.type],N;if(M){let R=ko[M];N=Ix.clone(R.uniforms)}else N=m.uniforms;return N}function E(m,M){let N=y.get(M);return N!==void 0?++N.usedTimes:(N=new B3(n,M,m,s),u.push(N),y.set(M,N)),N}function S(m){if(--m.usedTimes===0){let M=u.indexOf(m);u[M]=u[u.length-1],u.pop(),y.delete(m.cacheKey),m.destroy()}}function T(m){c.remove(m)}function v(){c.dispose()}return{getParameters:w,getProgramCacheKey:A,getUniforms:_,acquireProgram:E,releaseProgram:S,releaseShaderCache:T,programs:u,dispose:v}}function G3(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let c=n.get(o);return c===void 0&&(c={},n.set(o,c)),c}function i(o){n.delete(o)}function s(o,c,a){n.get(o)[c]=a}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function q3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Zx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Kx(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let x=0;return d.isInstancedMesh&&(x+=2),d.isSkinnedMesh&&(x+=1),x}function c(d,x,w,A,f,p){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:x,material:w,materialVariant:o(d),groupOrder:A,renderOrder:d.renderOrder,z:f,group:p},n[e]=_):(_.id=d.id,_.object=d,_.geometry=x,_.material=w,_.materialVariant=o(d),_.groupOrder=A,_.renderOrder=d.renderOrder,_.z=f,_.group=p),e++,_}function a(d,x,w,A,f,p,_){_.reversedDepth===!0&&(f=-f);let E=c(d,x,w,A,f,p);w.transmission>0?i.push(E):w.transparent===!0?s.push(E):t.push(E)}function u(d,x,w,A,f,p){let _=c(d,x,w,A,f,p);w.transmission>0?i.unshift(_):w.transparent===!0?s.unshift(_):t.unshift(_)}function y(d,x){t.length>1&&t.sort(d||q3),i.length>1&&i.sort(x||Zx),s.length>1&&s.sort(x||Zx)}function g(){for(let d=e,x=n.length;d<x;d++){let w=n[d];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:u,finish:g,sort:y}}function X3(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Kx,n.set(i,[o])):s>=r.length?(o=new Kx,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Y3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new he,color:new hi};break;case"SpotLight":t={position:new he,direction:new he,color:new hi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new he,color:new hi,distance:0,decay:0};break;case"HemisphereLight":t={direction:new he,skyColor:new hi,groundColor:new hi};break;case"RectAreaLight":t={color:new hi,position:new he,halfWidth:new he,halfHeight:new he};break}return n[e.id]=t,t}}}function $3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jn};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jn};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jn,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var J3=0;function Z3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function K3(n){let e=new Y3,t=$3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new he,r=new zn,o=new zn;function c(u){let y=0,g=0,d=0,x=0,w=0,A=0,f=0,p=0,_=0,E=0,S=0,T=0,v=0,m=0,M=0,N=0;u.sort(Z3);for(let I=0,B=u.length;I<B;I++){let L=u[I],D=L.color,z=L.intensity,W=L.distance,O=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===qa?O=L.shadow.map.texture:O=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)y+=D.r*z,g+=D.g*z,d+=D.b*z;else if(L.isSunLight){let se=e.get(L);if(se.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let U=L.shadow,F=t.get(L);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[w]=F,i.sunShadowMap[w]=O;let H=U.getViewportCount();for(let Z=0;Z<H;Z++)i.sunShadowMatrix[A+Z]=U.getMatrix(Z),i.sunShadowCascade[A+Z]=U._cascadeData[Z];A+=H,w++}i.sun[x]=se,x++}else if(L.isDirectionalLight){let se=e.get(L);if(se.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let U=L.shadow,F=t.get(L);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,i.directionalShadow[f]=F,i.directionalShadowMap[f]=O,i.directionalShadowMatrix[f]=L.shadow.matrix,T++}i.directional[f]=se,f++}else if(L.isSpotLight){let se=e.get(L);se.position.setFromMatrixPosition(L.matrixWorld),se.color.copy(D).multiplyScalar(z),se.distance=W,se.coneCos=Math.cos(L.angle),se.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),se.decay=L.decay,i.spot[_]=se;let U=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,U.updateMatrices(L),L.castShadow&&N++),i.spotLightMatrix[_]=U.matrix,L.castShadow){let F=t.get(L);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,i.spotShadow[_]=F,i.spotShadowMap[_]=O,m++}_++}else if(L.isRectAreaLight){let se=e.get(L);se.color.copy(D).multiplyScalar(z),se.halfWidth.set(L.width*.5,0,0),se.halfHeight.set(0,L.height*.5,0),i.rectArea[E]=se,E++}else if(L.isPointLight){let se=e.get(L);if(se.color.copy(L.color).multiplyScalar(L.intensity),se.distance=L.distance,se.decay=L.decay,L.castShadow){let U=L.shadow,F=t.get(L);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,F.shadowCameraNear=U.camera.near,F.shadowCameraFar=U.camera.far,i.pointShadow[p]=F,i.pointShadowMap[p]=O,i.pointShadowMatrix[p]=L.shadow.matrix,v++}i.point[p]=se,p++}else if(L.isHemisphereLight){let se=e.get(L);se.skyColor.copy(L.color).multiplyScalar(z),se.groundColor.copy(L.groundColor).multiplyScalar(z),i.hemi[S]=se,S++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=$t.LTC_FLOAT_1,i.rectAreaLTC2=$t.LTC_FLOAT_2):(i.rectAreaLTC1=$t.LTC_HALF_1,i.rectAreaLTC2=$t.LTC_HALF_2)),i.ambient[0]=y,i.ambient[1]=g,i.ambient[2]=d;let R=i.hash;(R.sunLength!==x||R.directionalLength!==f||R.pointLength!==p||R.spotLength!==_||R.rectAreaLength!==E||R.hemiLength!==S||R.numSunShadows!==w||R.numDirectionalShadows!==T||R.numPointShadows!==v||R.numSpotShadows!==m||R.numSpotMaps!==M)&&(i.sun.length=x,i.directional.length=f,i.spot.length=_,i.rectArea.length=E,i.point.length=p,i.hemi.length=S,i.sunShadow.length=w,i.sunShadowMap.length=w,i.sunShadowMatrix.length=A,i.sunShadowCascade.length=A,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+M-N,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=N,R.sunLength=x,R.directionalLength=f,R.pointLength=p,R.spotLength=_,R.rectAreaLength=E,R.hemiLength=S,R.numSunShadows=w,R.numDirectionalShadows=T,R.numPointShadows=v,R.numSpotShadows=m,R.numSpotMaps=M,i.version=J3++)}function a(u,y){let g=0,d=0,x=0,w=0,A=0,f=0,p=y.matrixWorldInverse;for(let _=0,E=u.length;_<E;_++){let S=u[_];if(S.isSunLight){let T=i.sun[g];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),g++}else if(S.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(S.isSpotLight){let T=i.spot[w];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),w++}else if(S.isRectAreaLight){let T=i.rectArea[A];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),A++}else if(S.isPointLight){let T=i.point[x];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),x++}else if(S.isHemisphereLight){let T=i.hemi[f];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),f++}}}return{setup:c,setupView:a,state:i}}function jx(n){let e=new K3(n),t=[],i=[],s=[];function r(g){y.camera=g,t.length=0,i.length=0,s.length=0}function o(g){g.isLightProbeGrid?s.push(g):t.push(g)}function c(g){i.push(g)}function a(){e.setup(t),s.sort((g,d)=>g.priority-d.priority||g.id-d.id)}function u(g){e.setupView(t,g)}let y={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:y,setupLights:a,setupLightsView:u,pushLight:o,pushShadow:c}}function j3(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),c;return o===void 0?(c=new jx(n),e.set(s,[c])):r>=o.length?(c=new jx(n),o.push(c)):c=o[r],c}function i(){e=new WeakMap}return{get:t,dispose:i}}var Q3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eE=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,tE=[new he(1,0,0),new he(-1,0,0),new he(0,1,0),new he(0,-1,0),new he(0,0,1),new he(0,0,-1)],nE=[new he(0,-1,0),new he(0,-1,0),new he(0,0,1),new he(0,0,-1),new he(0,-1,0),new he(0,-1,0)],Qx=new zn,yh=new he,gg=new he;function iE(n,e,t){let i=new Tl,s=new Jn,r=new Jn,o=new Ei,c=new Ad,a=new Rd,u={},y=t.maxTextureSize,g={[Wa]:Ds,[Ds]:Wa,[Po]:Po},d=new ns({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jn},radius:{value:4}},vertexShader:Q3,fragmentShader:eE}),x=d.clone();x.defines.HORIZONTAL_PASS=1;let w=new Hi;w.setAttribute("position",new mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new wt(w,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oh;let p=this.type;this.render=function(v,m,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||v.length===0)return;this.type===jy&&(Pn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oh);let N=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Al),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let L=p!==this.type;L&&m.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(z=>z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,z=v.length;D<z;D++){let W=v[D],O=W.shadow;if(O===void 0){Pn("WebGLShadowMap:",W,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let se=O.getFrameExtents();s.multiply(se),r.copy(O.mapSize),(s.x>y||s.y>y)&&(s.x>y&&(r.x=Math.floor(y/se.x),s.x=r.x*se.x,O.mapSize.x=r.x),s.y>y&&(r.y=Math.floor(y/se.y),s.y=r.y*se.y,O.mapSize.y=r.y));let U=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=U,O.map===null||L===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Yc){if(W.isPointLight){Pn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ls(s.x,s.y,{format:qa,type:fo,minFilter:Ji,magFilter:Ji,generateMipmaps:!1}),O.map.texture.name=W.name+".shadowMap",O.map.depthTexture=new aa(s.x,s.y,Ir),O.map.depthTexture.name=W.name+".shadowMapDepth",O.map.depthTexture.format=Co,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Pi,O.map.depthTexture.magFilter=Pi}else W.isPointLight?(O.map=new vh(s.x),O.map.depthTexture=new Ku(s.x,ho)):(O.map=new Ls(s.x,s.y),O.map.depthTexture=new aa(s.x,s.y,ho)),O.map.depthTexture.name=W.name+".shadowMap",O.map.depthTexture.format=Co,this.type===oh?(O.map.depthTexture.compareFunction=U?tg:eg,O.map.depthTexture.minFilter=Ji,O.map.depthTexture.magFilter=Ji):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Pi,O.map.depthTexture.magFilter=Pi);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let F=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();W.isPointLight!==!0&&O.updateMatrices(W,M);let H=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let Z=0;Z<F;Z++){let q=O.getCamera(Z);if(W.isPointLight){let h=O.camera,le=O.matrix,de=W.distance||h.far;de!==h.far&&(h.far=de,h.updateProjectionMatrix()),yh.setFromMatrixPosition(W.matrixWorld),h.position.copy(yh),gg.copy(h.position),gg.add(tE[Z]),h.up.copy(nE[Z]),h.lookAt(gg),h.updateMatrixWorld(),le.makeTranslation(-yh.x,-yh.y,-yh.z),Qx.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Qx,h.coordinateSystem,h.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,Z),n.clear();else{Z===0&&(n.setRenderTarget(O.map),n.clear());let h=O.getViewport(Z);o.set(r.x*h.x,r.y*h.y,r.x*h.z,r.y*h.w),B.viewport(o)}i=O.getFrustum(Z),S(m,M,q,W,H,this.type)}O.isPointLightShadow!==!0&&this.type===Yc&&_(O,M),O.needsUpdate=!1}p=this.type,f.needsUpdate=!1,n.setRenderTarget(N,R,I)};function _(v,m){let M=e.update(A);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,x.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,x.needsUpdate=!0),v.mapPass===null?v.mapPass=new Ls(s.x,s.y,{format:qa,type:fo}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(m,null,M,d,A,null),x.uniforms.shadow_pass.value=v.mapPass.texture,x.uniforms.resolution.value.set(v.map.width,v.map.height),x.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(m,null,M,x,A,null)}function E(v,m,M,N){let R=null,I=M.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(I!==void 0)R=I;else if(R=M.isPointLight===!0?a:c,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let B=R.uuid,L=m.uuid,D=u[B];D===void 0&&(D={},u[B]=D);let z=D[L];z===void 0&&(z=R.clone(),D[L]=z,m.addEventListener("dispose",T)),R=z}if(R.visible=m.visible,R.wireframe=m.wireframe,N===Yc?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:g[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=n.properties.get(R);B.light=M}return R}function S(v,m,M,N,R,I){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&I===Yc)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,v.matrixWorld);let D=e.update(v),z=v.material;if(Array.isArray(z)){let W=D.groups;for(let O=0,se=W.length;O<se;O++){let U=W[O],F=z[U.materialIndex];if(F&&F.visible){let H=E(v,F,N,I);v.onBeforeShadow(n,v,m,M,D,H,U),n.renderBufferDirect(M,null,D,H,v,U),v.onAfterShadow(n,v,m,M,D,H,U)}}}else if(z.visible){let W=E(v,z,N,I);v.onBeforeShadow(n,v,m,M,D,W,null),n.renderBufferDirect(M,null,D,W,v,null),v.onAfterShadow(n,v,m,M,D,W,null)}}let L=v.children;for(let D=0,z=L.length;D<z;D++)S(L[D],m,M,N,R,I)}function T(v){v.target.removeEventListener("dispose",T);for(let M in u){let N=u[M],R=v.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function sE(n,e){function t(){let $=!1,ke=new Ei,Je=null,rt=new Ei(0,0,0,0);return{setMask:function(yt){Je!==yt&&!$&&(n.colorMask(yt,yt,yt,yt),Je=yt)},setLocked:function(yt){$=yt},setClear:function(yt,ft,Rt,qe,Bt){Bt===!0&&(yt*=qe,ft*=qe,Rt*=qe),ke.set(yt,ft,Rt,qe),rt.equals(ke)===!1&&(n.clearColor(yt,ft,Rt,qe),rt.copy(ke))},reset:function(){$=!1,Je=null,rt.set(-1,0,0,0)}}}function i(){let $=!1,ke=!1,Je=null,rt=null,yt=null;return{setReversed:function(ft){if(ke!==ft){let Rt=e.get("EXT_clip_control");ft?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),ke=ft;let qe=yt;yt=null,this.setClear(qe)}},getReversed:function(){return ke},setTest:function(ft){ft?ee(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(ft){Je!==ft&&!$&&(n.depthMask(ft),Je=ft)},setFunc:function(ft){if(ke&&(ft=Rx[ft]),rt!==ft){switch(ft){case cd:n.depthFunc(n.NEVER);break;case ud:n.depthFunc(n.ALWAYS);break;case hd:n.depthFunc(n.LESS);break;case zc:n.depthFunc(n.LEQUAL);break;case fd:n.depthFunc(n.EQUAL);break;case dd:n.depthFunc(n.GEQUAL);break;case pd:n.depthFunc(n.GREATER);break;case md:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=ft}},setLocked:function(ft){$=ft},setClear:function(ft){yt!==ft&&(yt=ft,ke&&(ft=1-ft),n.clearDepth(ft))},reset:function(){$=!1,Je=null,rt=null,yt=null,ke=!1}}}function s(){let $=!1,ke=null,Je=null,rt=null,yt=null,ft=null,Rt=null,qe=null,Bt=null;return{setTest:function(Ht){$||(Ht?ee(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(Ht){ke!==Ht&&!$&&(n.stencilMask(Ht),ke=Ht)},setFunc:function(Ht,dt,mt){(Je!==Ht||rt!==dt||yt!==mt)&&(n.stencilFunc(Ht,dt,mt),Je=Ht,rt=dt,yt=mt)},setOp:function(Ht,dt,mt){(ft!==Ht||Rt!==dt||qe!==mt)&&(n.stencilOp(Ht,dt,mt),ft=Ht,Rt=dt,qe=mt)},setLocked:function(Ht){$=Ht},setClear:function(Ht){Bt!==Ht&&(n.clearStencil(Ht),Bt=Ht)},reset:function(){$=!1,ke=null,Je=null,rt=null,yt=null,ft=null,Rt=null,qe=null,Bt=null}}}let r=new t,o=new i,c=new s,a={},u=new WeakMap,y={},g={},d={},x=new WeakMap,w=[],A=null,f=!1,p=null,_=null,E=null,S=null,T=null,v=null,m=null,M=new hi(0,0,0),N=0,R=!1,I=null,B=null,L=null,D=null,z=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,se=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(U)[1]),O=se>=1):U.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),O=se>=2);let F=null,H={},Z=n.getParameter(n.SCISSOR_BOX),q=n.getParameter(n.VIEWPORT),h=new Ei().fromArray(Z),le=new Ei().fromArray(q);function de($,ke,Je,rt){let yt=new Uint8Array(4),ft=n.createTexture();n.bindTexture($,ft),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Rt=0;Rt<Je;Rt++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(ke,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(ke+Rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return ft}let be={};be[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),ee(n.DEPTH_TEST),o.setFunc(zc),De(!1),tt(Pm),ee(n.CULL_FACE),He(Al);function ee($){y[$]!==!0&&(n.enable($),y[$]=!0)}function We($){y[$]!==!1&&(n.disable($),y[$]=!1)}function it($,ke){return $===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===ke&&d[n.READ_FRAMEBUFFER]===ke?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ke),d[n.DRAW_FRAMEBUFFER]=ke,d[n.READ_FRAMEBUFFER]=ke,!0):d[$]===ke?!1:(n.bindFramebuffer($,ke),d[$]=ke,!0)}function $e($){return $===n.FRAMEBUFFER&&($=n.DRAW_FRAMEBUFFER),d[$]||null}function kt($,ke){let Je=w,rt=!1;if($){Je=x.get(ke),Je===void 0&&(Je=[],x.set(ke,Je));let yt=$.textures;if(Je.length!==yt.length||Je[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,Rt=yt.length;ft<Rt;ft++)Je[ft]=n.COLOR_ATTACHMENT0+ft;Je.length=yt.length,rt=!0}}else Je[0]!==n.BACK&&(Je[0]=n.BACK,rt=!0);rt&&n.drawBuffers(Je)}function Vt($){return A!==$?(n.useProgram($),A=$,!0):!1}let vt={[Rl]:n.FUNC_ADD,[Qy]:n.FUNC_SUBTRACT,[ex]:n.FUNC_REVERSE_SUBTRACT};vt[tx]=n.MIN,vt[nx]=n.MAX;let Ut={[ah]:n.ZERO,[Wd]:n.ONE,[Gd]:n.SRC_COLOR,[km]:n.SRC_ALPHA,[lx]:n.SRC_ALPHA_SATURATE,[ox]:n.DST_COLOR,[sx]:n.DST_ALPHA,[ix]:n.ONE_MINUS_SRC_COLOR,[Um]:n.ONE_MINUS_SRC_ALPHA,[ax]:n.ONE_MINUS_DST_COLOR,[rx]:n.ONE_MINUS_DST_ALPHA,[cx]:n.CONSTANT_COLOR,[ux]:n.ONE_MINUS_CONSTANT_COLOR,[hx]:n.CONSTANT_ALPHA,[fx]:n.ONE_MINUS_CONSTANT_ALPHA};function He($,ke,Je,rt,yt,ft,Rt,qe,Bt,Ht){if($===Al){f===!0&&(We(n.BLEND),f=!1);return}if(f===!1&&(ee(n.BLEND),f=!0),$!==Vd){if($!==p||Ht!==R){if((_!==Rl||T!==Rl)&&(n.blendEquation(n.FUNC_ADD),_=Rl,T=Rl),Ht)switch($){case $c:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lm:n.blendFunc(n.ONE,n.ONE);break;case Dm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Rn("WebGLState: Invalid blending: ",$);break}else switch($){case $c:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lm:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Dm:Rn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nm:Rn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Rn("WebGLState: Invalid blending: ",$);break}E=null,S=null,v=null,m=null,M.set(0,0,0),N=0,p=$,R=Ht}return}yt=yt||ke,ft=ft||Je,Rt=Rt||rt,(ke!==_||yt!==T)&&(n.blendEquationSeparate(vt[ke],vt[yt]),_=ke,T=yt),(Je!==E||rt!==S||ft!==v||Rt!==m)&&(n.blendFuncSeparate(Ut[Je],Ut[rt],Ut[ft],Ut[Rt]),E=Je,S=rt,v=ft,m=Rt),(qe.equals(M)===!1||Bt!==N)&&(n.blendColor(qe.r,qe.g,qe.b,Bt),M.copy(qe),N=Bt),p=$,R=!1}function Ie($,ke){$.side===Po?We(n.CULL_FACE):ee(n.CULL_FACE);let Je=$.side===Ds;ke&&(Je=!Je),De(Je),$.blending===$c&&$.transparent===!1?He(Al):He($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let rt=$.stencilWrite;c.setTest(rt),rt&&(c.setMask($.stencilWriteMask),c.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),c.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Me($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function De($){I!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),I=$)}function tt($){$!==Zy?(ee(n.CULL_FACE),$!==B&&($===Pm?n.cullFace(n.BACK):$===Ky?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),B=$}function Fe($){$!==L&&(O&&n.lineWidth($),L=$)}function Me($,ke,Je){$?(ee(n.POLYGON_OFFSET_FILL),(D!==ke||z!==Je)&&(D=ke,z=Je,o.getReversed()&&(ke=-ke,Je=-Je),n.polygonOffset(ke,Je))):We(n.POLYGON_OFFSET_FILL)}function Ue($){$?ee(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function ot($){$===void 0&&($=n.TEXTURE0+W-1),F!==$&&(n.activeTexture($),F=$)}function J($,ke,Je){Je===void 0&&(F===null?Je=n.TEXTURE0+W-1:Je=F);let rt=H[Je];rt===void 0&&(rt={type:void 0,texture:void 0},H[Je]=rt),(rt.type!==$||rt.texture!==ke)&&(F!==Je&&(n.activeTexture(Je),F=Je),n.bindTexture($,ke||be[$]),rt.type=$,rt.texture=ke)}function Q(){let $=H[F];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function Oe(){try{n.compressedTexImage2D(...arguments)}catch($){Rn("WebGLState:",$)}}function nt(){try{n.compressedTexImage3D(...arguments)}catch($){Rn("WebGLState:",$)}}function Ae(){try{n.texSubImage2D(...arguments)}catch($){Rn("WebGLState:",$)}}function fe(){try{n.texSubImage3D(...arguments)}catch($){Rn("WebGLState:",$)}}function ie(){try{n.compressedTexSubImage2D(...arguments)}catch($){Rn("WebGLState:",$)}}function l(){try{n.compressedTexSubImage3D(...arguments)}catch($){Rn("WebGLState:",$)}}function P(){try{n.texStorage2D(...arguments)}catch($){Rn("WebGLState:",$)}}function C(){try{n.texStorage3D(...arguments)}catch($){Rn("WebGLState:",$)}}function K(){try{n.texImage2D(...arguments)}catch($){Rn("WebGLState:",$)}}function _e(){try{n.texImage3D(...arguments)}catch($){Rn("WebGLState:",$)}}function oe($){return g[$]!==void 0?g[$]:n.getParameter($)}function me($,ke){g[$]!==ke&&(n.pixelStorei($,ke),g[$]=ke)}function ye($){h.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),h.copy($))}function ne($){le.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),le.copy($))}function Te($,ke){let Je=u.get(ke);Je===void 0&&(Je=new WeakMap,u.set(ke,Je));let rt=Je.get($);rt===void 0&&(rt=n.getUniformBlockIndex(ke,$.name),n.uniformBlockBinding(ke,rt,rt),Je.set($,rt))}function re($,ke,Je){let yt=u.get(ke).get($);a[yt]!==Je&&(n.bindBufferBase(n.UNIFORM_BUFFER,yt,Je),a[yt]=Je)}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),y={},g={},F=null,H={},d={},a={},x=new WeakMap,w=[],A=null,f=!1,p=null,_=null,E=null,S=null,T=null,v=null,m=null,M=new hi(0,0,0),N=0,R=!1,I=null,B=null,L=null,D=null,z=null,h.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:ee,disable:We,bindFramebuffer:it,getBoundFramebuffer:$e,drawBuffers:kt,useProgram:Vt,setBlending:He,setMaterial:Ie,setFlipSided:De,setCullFace:tt,setLineWidth:Fe,setPolygonOffset:Me,setScissorTest:Ue,activeTexture:ot,bindTexture:J,unbindTexture:Q,compressedTexImage2D:Oe,compressedTexImage3D:nt,texImage2D:K,texImage3D:_e,pixelStorei:me,getParameter:oe,updateUBOMapping:Te,uniformBlockBinding:re,texStorage2D:P,texStorage3D:C,texSubImage2D:Ae,texSubImage3D:fe,compressedTexSubImage2D:ie,compressedTexSubImage3D:l,scissor:ye,viewport:ne,reset:st}}function rE(n,e,t,i,s,r,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Jn,y=new WeakMap,g=new Set,d,x=new WeakMap,w=new Set,A=new FinalizationRegistry(P=>w.delete(P)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,C){return f?new OffscreenCanvas(P,C):Bc("canvas")}function _(P,C,K){let _e=1,oe=l(P);if((oe.width>K||oe.height>K)&&(_e=K/Math.max(oe.width,oe.height)),_e<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let me=Math.floor(_e*oe.width),ye=Math.floor(_e*oe.height);d===void 0&&(d=p(me,ye));let ne=C?p(me,ye):d;return ne.width=me,ne.height=ye,ne.getContext("2d").drawImage(P,0,0,me,ye),Pn("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+me+"x"+ye+")."),ne}else return"data"in P&&Pn("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),P;return P}function E(P){return P.type===Ir&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function S(P){n.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,C,K,_e,oe,me=!1){if(P!==null){if(n[P]!==void 0)return n[P];Pn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ye;_e&&(ye=e.get("EXT_texture_norm16"),ye||Pn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=C;if(C===n.RED&&(K===n.FLOAT&&(ne=n.R32F),K===n.HALF_FLOAT&&(ne=n.R16F),K===n.UNSIGNED_BYTE&&(ne=n.R8),K===n.UNSIGNED_SHORT&&ye&&(ne=ye.R16_EXT),K===n.SHORT&&ye&&(ne=ye.R16_SNORM_EXT)),C===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ne=n.R8UI),K===n.UNSIGNED_SHORT&&(ne=n.R16UI),K===n.UNSIGNED_INT&&(ne=n.R32UI),K===n.BYTE&&(ne=n.R8I),K===n.SHORT&&(ne=n.R16I),K===n.INT&&(ne=n.R32I)),C===n.RG&&(K===n.FLOAT&&(ne=n.RG32F),K===n.HALF_FLOAT&&(ne=n.RG16F),K===n.UNSIGNED_BYTE&&(ne=n.RG8),K===n.UNSIGNED_SHORT&&ye&&(ne=ye.RG16_EXT),K===n.SHORT&&ye&&(ne=ye.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(ne=n.RG8UI),K===n.UNSIGNED_SHORT&&(ne=n.RG16UI),K===n.UNSIGNED_INT&&(ne=n.RG32UI),K===n.BYTE&&(ne=n.RG8I),K===n.SHORT&&(ne=n.RG16I),K===n.INT&&(ne=n.RG32I)),C===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),K===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),K===n.UNSIGNED_INT&&(ne=n.RGB32UI),K===n.BYTE&&(ne=n.RGB8I),K===n.SHORT&&(ne=n.RGB16I),K===n.INT&&(ne=n.RGB32I)),C===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),K===n.UNSIGNED_INT&&(ne=n.RGBA32UI),K===n.BYTE&&(ne=n.RGBA8I),K===n.SHORT&&(ne=n.RGBA16I),K===n.INT&&(ne=n.RGBA32I)),C===n.RGB&&(K===n.UNSIGNED_SHORT&&ye&&(ne=ye.RGB16_EXT),K===n.SHORT&&ye&&(ne=ye.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),C===n.RGBA){let Te=me?Wu:si.getTransfer(oe);K===n.FLOAT&&(ne=n.RGBA32F),K===n.HALF_FLOAT&&(ne=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ne=Te===Ci?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&ye&&(ne=ye.RGBA16_EXT),K===n.SHORT&&ye&&(ne=ye.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function m(P,C){let K;return P?C===null||C===ho||C===Cl?K=n.DEPTH24_STENCIL8:C===Ir?K=n.DEPTH32F_STENCIL8:C===Jc&&(K=n.DEPTH24_STENCIL8,Pn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ho||C===Cl?K=n.DEPTH_COMPONENT24:C===Ir?K=n.DEPTH_COMPONENT32F:C===Jc&&(K=n.DEPTH_COMPONENT16),K}function M(P,C){return E(P)===!0||P.isFramebufferTexture&&P.minFilter!==Pi&&P.minFilter!==Ji?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function N(P){let C=new WeakRef(P);i.get(P).__ref=C,w.add(C),A.register(P,C,C)}function R(P){let C=i.get(P).__ref;C!==void 0&&(w.delete(C),A.unregister(C))}function I(P){L(P.target)}function B(P){D(P.target)}function L(P){P.removeEventListener("dispose",I),R(P),W(P),P.isVideoTexture&&y.delete(P),P.isHTMLTexture&&g.delete(P)}function D(P){P.removeEventListener("dispose",B),R(P),se(P)}function z(){for(let P of w){let C=P.deref();C!==void 0&&(C.isRenderTarget===!0?D(C):L(C))}w.clear(),g.clear()}function W(P){let C=i.get(P);if(C.__webglInit===void 0)return;let K=P.source,_e=x.get(K);if(_e){let oe=_e[C.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&O(P),Object.keys(_e).length===0&&x.delete(K)}i.remove(P)}function O(P){let C=i.get(P);n.deleteTexture(C.__webglTexture);let K=P.source,_e=x.get(K);delete _e[C.__cacheKey],o.memory.textures--}function se(P){let C=i.get(P);C.__depthDisposeCallback&&C.__depthDisposeCallback();let K=P.depthTexture;if(K&&K.renderTarget===P&&L(K),P.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(C.__webglFramebuffer[oe]))for(let me=0;me<C.__webglFramebuffer[oe].length;me++)n.deleteFramebuffer(C.__webglFramebuffer[oe][me]);else n.deleteFramebuffer(C.__webglFramebuffer[oe]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[oe])}else{if(Array.isArray(C.__webglFramebuffer))for(let oe=0;oe<C.__webglFramebuffer.length;oe++)n.deleteFramebuffer(C.__webglFramebuffer[oe]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let oe=0;oe<C.__webglColorRenderbuffer.length;oe++)C.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[oe]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let _e=P.textures;for(let oe=0,me=_e.length;oe<me;oe++){let ye=i.get(_e[oe]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),o.memory.textures--),i.remove(_e[oe])}i.remove(P)}let U=0;function F(){U=0}function H(){return U}function Z(P){U=P}function q(){let P=U;return P>=s.maxTextures&&Pn("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,P}function h(P){let C=[];return C.push(P.wrapS),C.push(P.wrapT),C.push(P.wrapR||0),C.push(P.magFilter),C.push(P.minFilter),C.push(P.anisotropy),C.push(P.internalFormat),C.push(P.format),C.push(P.type),C.push(P.generateMipmaps),C.push(P.mipmapsAutoUpdate),C.push(P.premultiplyAlpha),C.push(P.flipY),C.push(P.unpackAlignment),C.push(P.colorSpace),C.join()}function le(P,C){let K=i.get(P);if(P.isVideoTexture&&fe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){let _e=P.image;if(_e===null)Pn("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)Pn("WebGLRenderer: Texture marked for update but image is incomplete");else{He(K,P,C);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+C)}function de(P,C){let K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){He(K,P,C);return}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+C)}function be(P,C){let K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){He(K,P,C);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+C)}function ee(P,C){let K=i.get(P);if(P.version>0&&K.__version!==P.version){Ie(K,P,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+C)}let We={[Oa]:n.REPEAT,[Ao]:n.CLAMP_TO_EDGE,[gd]:n.MIRRORED_REPEAT},it={[Pi]:n.NEAREST,[qd]:n.NEAREST_MIPMAP_NEAREST,[Xm]:n.NEAREST_MIPMAP_LINEAR,[Ji]:n.LINEAR,[mx]:n.LINEAR_MIPMAP_NEAREST,[Zr]:n.LINEAR_MIPMAP_LINEAR},$e={[vx]:n.NEVER,[ng]:n.ALWAYS,[_x]:n.LESS,[eg]:n.LEQUAL,[bx]:n.EQUAL,[tg]:n.GEQUAL,[wx]:n.GREATER,[Sx]:n.NOTEQUAL};function kt(P,C){let K=C.magFilter,_e=C.minFilter;if(C.type===Ir&&C.format!==Co&&C.format!==Do&&e.has("OES_texture_float_linear")===!1&&((K!==Pi||_e!==Pi&&_e!==qd)&&Ro("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Pi,_e=_e!==Pi&&_e!==Ji&&C.mipmaps.length>0?qd:Pi),n.texParameteri(P,n.TEXTURE_WRAP_S,We[C.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,We[C.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,We[C.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,it[K]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,it[_e]),C.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,$e[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Pi||C.minFilter!==Xm&&C.minFilter!==Zr||C.type===Ir&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Vt(P,C){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",I),N(C));let _e=C.source,oe=x.get(_e);oe===void 0&&(oe={},x.set(_e,oe));let me=h(C);if(me!==P.__cacheKey){oe[me]===void 0&&(oe[me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),oe[me].usedTimes++;let ye=oe[P.__cacheKey];ye!==void 0&&(oe[P.__cacheKey].usedTimes--,ye.usedTimes===0&&O(C)),P.__cacheKey=me,P.__webglTexture=oe[me].texture}return K}function vt(P,C,K){return Math.floor(Math.floor(P/K)/C)}function Ut(P,C,K,_e){let me=P.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,K,_e,C.data);else{me.sort((st,$)=>st.start-$.start);let ye=0;for(let st=1;st<me.length;st++){let $=me[ye],ke=me[st],Je=$.start+$.count,rt=vt(ke.start,C.width,4),yt=vt($.start,C.width,4);ke.start<=Je+1&&rt===yt&&vt(ke.start+ke.count-1,C.width,4)===rt?$.count=Math.max($.count,ke.start+ke.count-$.start):(++ye,me[ye]=ke)}me.length=ye+1;let ne=t.getParameter(n.UNPACK_ROW_LENGTH),Te=t.getParameter(n.UNPACK_SKIP_PIXELS),re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let st=0,$=me.length;st<$;st++){let ke=me[st],Je=Math.floor(ke.start/4),rt=Math.ceil(ke.count/4),yt=Je%C.width,ft=Math.floor(Je/C.width),Rt=rt,qe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),t.pixelStorei(n.UNPACK_SKIP_ROWS,ft),t.texSubImage2D(n.TEXTURE_2D,0,yt,ft,Rt,qe,K,_e,C.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ne),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(n.UNPACK_SKIP_ROWS,re)}}function He(P,C,K){let _e=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(_e=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(_e=n.TEXTURE_3D);let oe=Vt(P,C),me=C.source;t.bindTexture(_e,P.__webglTexture,n.TEXTURE0+K);let ye=i.get(me);if(me.version!==ye.__version||oe===!0){if(t.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let qe=si.getPrimaries(si.workingColorSpace),Bt=C.colorSpace===ca?null:si.getPrimaries(C.colorSpace),Ht=C.colorSpace===ca||qe===Bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let Te=_(C.image,!1,s.maxTextureSize);Te=ie(C,Te);let re=r.convert(C.format,C.colorSpace),st=r.convert(C.type),$=v(C.internalFormat,re,st,C.normalized,C.colorSpace,C.isVideoTexture);kt(_e,C);let ke,Je=C.mipmaps,rt=C.isVideoTexture!==!0,yt=ye.__version===void 0||oe===!0,ft=me.dataReady,Rt=M(C,Te);if(C.isDepthTexture)$=m(C.format===Do,C.type),yt&&(rt?t.texStorage2D(n.TEXTURE_2D,1,$,Te.width,Te.height):t.texImage2D(n.TEXTURE_2D,0,$,Te.width,Te.height,0,re,st,null));else if(C.isDataTexture)if(Je.length>0){rt&&yt&&t.texStorage2D(n.TEXTURE_2D,Rt,$,Je[0].width,Je[0].height);for(let qe=0,Bt=Je.length;qe<Bt;qe++)ke=Je[qe],rt?ft&&t.texSubImage2D(n.TEXTURE_2D,qe,0,0,ke.width,ke.height,re,st,ke.data):t.texImage2D(n.TEXTURE_2D,qe,$,ke.width,ke.height,0,re,st,ke.data);C.generateMipmaps=!1}else rt?(yt&&t.texStorage2D(n.TEXTURE_2D,Rt,$,Te.width,Te.height),ft&&Ut(C,Te,re,st)):t.texImage2D(n.TEXTURE_2D,0,$,Te.width,Te.height,0,re,st,Te.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){rt&&yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,$,Je[0].width,Je[0].height,Te.depth);for(let qe=0,Bt=Je.length;qe<Bt;qe++)if(ke=Je[qe],C.format!==ir)if(re!==null)if(rt){if(ft)if(C.layerUpdates.size>0){let Ht=cg(ke.width,ke.height,C.format,C.type);for(let dt of C.layerUpdates){let mt=ke.data.subarray(dt*Ht/ke.data.BYTES_PER_ELEMENT,(dt+1)*Ht/ke.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,qe,0,0,dt,ke.width,ke.height,1,re,mt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,qe,0,0,0,ke.width,ke.height,Te.depth,re,ke.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,qe,$,ke.width,ke.height,Te.depth,0,ke.data,0,0);else Pn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?ft&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,qe,0,0,0,ke.width,ke.height,Te.depth,re,st,ke.data):t.texImage3D(n.TEXTURE_2D_ARRAY,qe,$,ke.width,ke.height,Te.depth,0,re,st,ke.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{rt&&yt&&t.texStorage2D(n.TEXTURE_2D,Rt,$,Je[0].width,Je[0].height);for(let qe=0,Bt=Je.length;qe<Bt;qe++)ke=Je[qe],C.format!==ir?re!==null?rt?ft&&t.compressedTexSubImage2D(n.TEXTURE_2D,qe,0,0,ke.width,ke.height,re,ke.data):t.compressedTexImage2D(n.TEXTURE_2D,qe,$,ke.width,ke.height,0,ke.data):Pn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?ft&&t.texSubImage2D(n.TEXTURE_2D,qe,0,0,ke.width,ke.height,re,st,ke.data):t.texImage2D(n.TEXTURE_2D,qe,$,ke.width,ke.height,0,re,st,ke.data)}else if(C.isDataArrayTexture)if(rt){if(yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,$,Te.width,Te.height,Te.depth),ft)if(C.layerUpdates.size>0){let qe=cg(Te.width,Te.height,C.format,C.type);for(let Bt of C.layerUpdates){let Ht=Te.data.subarray(Bt*qe/Te.data.BYTES_PER_ELEMENT,(Bt+1)*qe/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Bt,Te.width,Te.height,1,re,st,Ht)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,re,st,Te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,$,Te.width,Te.height,Te.depth,0,re,st,Te.data);else if(C.isData3DTexture)rt?(yt&&t.texStorage3D(n.TEXTURE_3D,Rt,$,Te.width,Te.height,Te.depth),ft&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,re,st,Te.data)):t.texImage3D(n.TEXTURE_3D,0,$,Te.width,Te.height,Te.depth,0,re,st,Te.data);else if(C.isFramebufferTexture){if(yt)if(rt)t.texStorage2D(n.TEXTURE_2D,Rt,$,Te.width,Te.height);else{let qe=Te.width,Bt=Te.height;for(let Ht=0;Ht<Rt;Ht++)t.texImage2D(n.TEXTURE_2D,Ht,$,qe,Bt,0,re,st,null),qe>>=1,Bt>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let qe=n.canvas;if(qe.getAttribute("content")!=="drawable"&&qe.setAttribute("content","drawable"),Te.hasAttribute("drawable")||Te.setAttribute("drawable",""),Te.parentNode!==qe){qe.appendChild(Te),g.add(C),qe.onpaint=mt=>{let hn=mt.changedElements;for(let ci of g)hn.includes(ci.image)&&(ci.needsUpdate=!0)},qe.requestPaint();return}let Bt;try{Bt=qe.getElementImageDefaultSize(Te)}catch(mt){if(mt.name!=="InvalidStateError")throw mt;qe.requestPaint();return}let Ht=Math.ceil(Bt.width),dt=Math.ceil(Bt.height);if(Ht===0||dt===0)return;(yt||P.__width!==Ht||P.__height!==dt)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ht,dt,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Ht,P.__height=dt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Te,{width:Ht,height:dt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Je.length>0){if(rt&&yt){let qe=l(Je[0]);t.texStorage2D(n.TEXTURE_2D,Rt,$,qe.width,qe.height)}for(let qe=0,Bt=Je.length;qe<Bt;qe++)ke=Je[qe],rt?ft&&t.texSubImage2D(n.TEXTURE_2D,qe,0,0,re,st,ke):t.texImage2D(n.TEXTURE_2D,qe,$,re,st,ke);C.generateMipmaps=!1}else if(rt){if(yt){let qe=l(Te);t.texStorage2D(n.TEXTURE_2D,Rt,$,qe.width,qe.height)}ft&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re,st,Te)}else t.texImage2D(n.TEXTURE_2D,0,$,re,st,Te);E(C)&&C.mipmapsAutoUpdate===!0&&S(_e),ye.__version=me.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function Ie(P,C,K){if(C.image.length!==6)return;let _e=Vt(P,C),oe=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+K);let me=i.get(oe);if(oe.version!==me.__version||_e===!0){t.activeTexture(n.TEXTURE0+K);let ye=si.getPrimaries(si.workingColorSpace),ne=C.colorSpace===ca?null:si.getPrimaries(C.colorSpace),Te=C.colorSpace===ca||ye===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let re=C.isCompressedTexture||C.image[0].isCompressedTexture,st=C.image[0]&&C.image[0].isDataTexture,$=[];for(let dt=0;dt<6;dt++)!re&&!st?$[dt]=_(C.image[dt],!0,s.maxCubemapSize):$[dt]=st?C.image[dt].image:C.image[dt],$[dt]=ie(C,$[dt]);let ke=$[0],Je=r.convert(C.format,C.colorSpace),rt=r.convert(C.type),yt=v(C.internalFormat,Je,rt,C.normalized,C.colorSpace),ft=C.isVideoTexture!==!0,Rt=me.__version===void 0||_e===!0,qe=oe.dataReady,Bt=M(C,ke);kt(n.TEXTURE_CUBE_MAP,C);let Ht;if(C.isDepthTexture){if(yt=m(C.format===Do,C.type),Rt)if(ft)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,yt,ke.width,ke.height);else for(let dt=0;dt<6;dt++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,yt,ke.width,ke.height,0,Je,rt,null)}else if(re){ft&&Rt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,yt,ke.width,ke.height);for(let dt=0;dt<6;dt++){Ht=$[dt].mipmaps;for(let mt=0;mt<Ht.length;mt++){let hn=Ht[mt];C.format!==ir?Je!==null?ft?qe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,mt,0,0,hn.width,hn.height,Je,hn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,mt,yt,hn.width,hn.height,0,hn.data):Pn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?qe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,mt,0,0,hn.width,hn.height,Je,rt,hn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,mt,yt,hn.width,hn.height,0,Je,rt,hn.data)}}}else{if(Ht=C.mipmaps,ft&&Rt){Ht.length>0&&Bt++;let dt=l($[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,yt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(st){ft?qe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,$[dt].width,$[dt].height,Je,rt,$[dt].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,yt,$[dt].width,$[dt].height,0,Je,rt,$[dt].data);for(let mt=0;mt<Ht.length;mt++){let ci=Ht[mt].image[dt].image;ft?qe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,mt+1,0,0,ci.width,ci.height,Je,rt,ci.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,mt+1,yt,ci.width,ci.height,0,Je,rt,ci.data)}}else{ft?qe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Je,rt,$[dt]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,yt,Je,rt,$[dt]);for(let mt=0;mt<Ht.length;mt++){let hn=Ht[mt];ft?qe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,mt+1,0,0,Je,rt,hn.image[dt]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,mt+1,yt,Je,rt,hn.image[dt])}}}E(C)&&C.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),me.__version=oe.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function De(P,C,K,_e,oe,me){let ye=r.convert(K.format,K.colorSpace),ne=r.convert(K.type),Te=v(K.internalFormat,ye,ne,K.normalized,K.colorSpace),re=i.get(C),st=i.get(K);if(st.__renderTarget=C,!re.__hasExternalTextures){let $=Math.max(1,C.width>>me),ke=Math.max(1,C.height>>me);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,me,Te,$,ke,C.depth,0,ye,ne,null):t.texImage2D(oe,me,Te,$,ke,0,ye,ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Ae(C)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,oe,st.__webglTexture,0,nt(C)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_e,oe,st.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(P,C,K){if(n.bindRenderbuffer(n.RENDERBUFFER,P),C.depthBuffer){let _e=C.depthTexture,oe=_e&&_e.isDepthTexture?_e.type:null,me=m(C.stencilBuffer,oe),ye=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ae(C)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt(C),me,C.width,C.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt(C),me,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,me,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,P)}else{let _e=C.textures;for(let oe=0;oe<_e.length;oe++){let me=_e[oe],ye=r.convert(me.format,me.colorSpace),ne=r.convert(me.type),Te=v(me.internalFormat,ye,ne,me.normalized,me.colorSpace);Ae(C)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt(C),Te,C.width,C.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt(C),Te,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Te,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(P,C,K){let _e=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=i.get(C.depthTexture);oe.__renderTarget=C;let me=_e?C.depthTexture.image[0]:C.depthTexture.image;(!oe.__webglTexture||me.width!==C.width||me.height!==C.height)&&(me.width=C.width,me.height=C.height,C.depthTexture.needsUpdate=!0),_e?ee(C.depthTexture,0):le(C.depthTexture,0);let ye=oe.__webglTexture,ne=nt(C),Te=_e?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,re=C.depthTexture.format===Do?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===Co)Ae(C)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,Te,ye,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,re,Te,ye,0);else if(C.depthTexture.format===Do)Ae(C)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,Te,ye,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,re,Te,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Me(P){let C=i.get(P),K=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){let _e=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),_e){let oe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,_e.removeEventListener("dispose",oe)};_e.addEventListener("dispose",oe),C.__depthDisposeCallback=oe}C.__boundDepthTexture=_e}if(P.depthTexture&&!C.__autoAllocateDepthBuffer)if(K)for(let _e=0;_e<6;_e++)Fe(C.__webglFramebuffer[_e],P,_e);else P.texture.mipmaps.length>0?Fe(C.__webglFramebuffer[0],P,0):Fe(C.__webglFramebuffer,P,0);else if(K){C.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[_e]),C.__webglDepthbuffer[_e]===void 0)C.__webglDepthbuffer[_e]=n.createRenderbuffer(),tt(C.__webglDepthbuffer[_e],P,!1);else{let oe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=C.__webglDepthbuffer[_e];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,me)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),tt(C.__webglDepthbuffer,P,!1);else{let oe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(P,C,K){let _e=i.get(P);C!==void 0&&De(_e.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&Me(P)}function ot(P){let C=P.texture,K=i.get(P),_e=i.get(C);P.addEventListener("dispose",B),N(P);let oe=P.textures,me=P.isWebGLCubeRenderTarget===!0,ye=oe.length>1;if(ye||(_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture()),_e.__version=C.version,o.memory.textures++),me){K.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(C.mipmaps.length>0){K.__webglFramebuffer[ne]=[];for(let Te=0;Te<C.mipmaps.length;Te++)K.__webglFramebuffer[ne][Te]=n.createFramebuffer()}else K.__webglFramebuffer[ne]=n.createFramebuffer()}else{if(C.mipmaps.length>0){K.__webglFramebuffer=[];for(let ne=0;ne<C.mipmaps.length;ne++)K.__webglFramebuffer[ne]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(ye)for(let ne=0,Te=oe.length;ne<Te;ne++){let re=i.get(oe[ne]);re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Ae(P)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ne=0;ne<oe.length;ne++){let Te=oe[ne];K.__webglColorRenderbuffer[ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[ne]);let re=r.convert(Te.format,Te.colorSpace),st=r.convert(Te.type),$=v(Te.internalFormat,re,st,Te.normalized,Te.colorSpace,P.isXRRenderTarget===!0),ke=nt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,$,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,K.__webglColorRenderbuffer[ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(K.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,_e.__webglTexture),kt(n.TEXTURE_CUBE_MAP,C);for(let ne=0;ne<6;ne++)if(C.mipmaps.length>0)for(let Te=0;Te<C.mipmaps.length;Te++)De(K.__webglFramebuffer[ne][Te],P,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te);else De(K.__webglFramebuffer[ne],P,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);E(C)?S(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let ne=0,Te=oe.length;ne<Te;ne++){let re=oe[ne],st=i.get(re),$=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&($=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,st.__webglTexture),kt($,re),De(K.__webglFramebuffer,P,re,n.COLOR_ATTACHMENT0+ne,$,0),E(re)&&S($)}t.unbindTexture()}else{let ne=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ne=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,_e.__webglTexture),kt(ne,C),C.mipmaps.length>0)for(let Te=0;Te<C.mipmaps.length;Te++)De(K.__webglFramebuffer[Te],P,C,n.COLOR_ATTACHMENT0,ne,Te);else De(K.__webglFramebuffer,P,C,n.COLOR_ATTACHMENT0,ne,0);E(C)?S(ne):C.mipmaps.length>0&&n.texParameteri(ne,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Me(P)}function J(P){let C=P.textures;for(let K=0,_e=C.length;K<_e;K++){let oe=C[K];if(E(oe)&&oe.mipmapsAutoUpdate===!0){let me=T(P),ye=i.get(oe).__webglTexture;t.bindTexture(me,ye),S(me),t.unbindTexture()}}}let Q=[];function Oe(P){if(P.samples>0){if(Ae(P)===!1){let C=P.textures,K=P.width,_e=P.height,oe=n.COLOR_BUFFER_BIT,me=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(P),ne=C.length>1;if(ne)for(let re=0;re<C.length;re++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let re=0;re<C.length;re++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[re]);let st=i.get(C[re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,K,_e,0,0,K,_e,oe,n.NEAREST),a===!0&&(Q.length=0,Q.push(n.COLOR_ATTACHMENT0+re),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Q.push(me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ne)for(let re=0;re<C.length;re++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,ye.__webglColorRenderbuffer[re]);let st=i.get(C[re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,st,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&a){let C=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function nt(P){return Math.min(s.maxSamples,P.samples)}function Ae(P){let C=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function fe(P){let C=o.render.frame;y.get(P)!==C&&(y.set(P,C),P.update())}function ie(P,C){let K=P.colorSpace,_e=P.format,oe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==Sl&&K!==ca&&(si.getTransfer(K)===Ci?(_e!==ir||oe!==Cr)&&Pn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Rn("WebGLTextures: Unsupported texture color space:",K)),C}function l(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=q,this.resetTextureUnits=F,this.getTextureUnits=H,this.setTextureUnits=Z,this.setTexture2D=le,this.setTexture2DArray=de,this.setTexture3D=be,this.setTextureCube=ee,this.rebindTextures=Ue,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=De,this.useMultisampledRTT=Ae,this.dispose=z}function oE(n,e){function t(i,s=ca){let r,o=si.getTransfer(s);if(i===Cr)return n.UNSIGNED_BYTE;if(i===Yd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$d)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ym)return n.BYTE;if(i===$m)return n.SHORT;if(i===Jc)return n.UNSIGNED_SHORT;if(i===Xd)return n.INT;if(i===ho)return n.UNSIGNED_INT;if(i===Ir)return n.FLOAT;if(i===fo)return n.HALF_FLOAT;if(i===Km)return n.ALPHA;if(i===jm)return n.RGB;if(i===ir)return n.RGBA;if(i===Co)return n.DEPTH_COMPONENT;if(i===Do)return n.DEPTH_STENCIL;if(i===Zc)return n.RED;if(i===Jd)return n.RED_INTEGER;if(i===qa)return n.RG;if(i===Zd)return n.RG_INTEGER;if(i===Kd)return n.RGBA_INTEGER;if(i===uh||i===hh||i===fh||i===dh)if(o===Ci)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===uh)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===dh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===uh)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hh)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fh)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===dh)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jd||i===Qd||i===e0||i===t0)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===e0)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===t0)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===n0||i===i0||i===s0||i===r0||i===o0||i===ph||i===a0)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===n0||i===i0)return o===Ci?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===s0)return o===Ci?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===r0)return r.COMPRESSED_R11_EAC;if(i===o0)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ph)return r.COMPRESSED_RG11_EAC;if(i===a0)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===l0||i===c0||i===u0||i===h0||i===f0||i===d0||i===p0||i===m0||i===g0||i===y0||i===x0||i===v0||i===_0||i===b0)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===l0)return o===Ci?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===c0)return o===Ci?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===u0)return o===Ci?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===h0)return o===Ci?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===f0)return o===Ci?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===d0)return o===Ci?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===p0)return o===Ci?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===m0)return o===Ci?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===g0)return o===Ci?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===y0)return o===Ci?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===x0)return o===Ci?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===v0)return o===Ci?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_0)return o===Ci?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===b0)return o===Ci?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===w0||i===S0||i===M0)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===w0)return o===Ci?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===S0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===M0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===E0||i===T0||i===mh||i===A0)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===E0)return r.COMPRESSED_RED_RGTC1_EXT;if(i===T0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===A0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cl?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var aE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lE=`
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

}`,Mg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ju(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ns({vertexShader:aE,fragmentShader:lE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new Oi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eg=class extends Io{constructor(e,t){super();let i=this,s=null,r=1,o=null,c="local-floor",a=1,u=null,y=null,g=null,d=null,x=null,w=null,A=typeof XRWebGLBinding<"u",f=new Mg,p={},_=t.getContextAttributes(),E=null,S=null,T=[],v=[],m=new Jn,M=null,N=null,R=new ms;R.viewport=new Ei;let I=new ms;I.viewport=new Ei;let B=[R,I],L=new Bd,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(h){let le=T[h];return le===void 0&&(le=new Wc,T[h]=le),le.getTargetRaySpace()},this.getControllerGrip=function(h){let le=T[h];return le===void 0&&(le=new Wc,T[h]=le),le.getGripSpace()},this.getHand=function(h){let le=T[h];return le===void 0&&(le=new Wc,T[h]=le),le.getHandSpace()};function W(h){let le=v.indexOf(h.inputSource);if(le===-1)return;let de=T[le];de!==void 0&&(de.update(h.inputSource,h.frame,u||o),de.dispatchEvent({type:h.type,data:h.inputSource}))}function O(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",se);for(let h=0;h<T.length;h++){let le=v[h];le!==null&&(v[h]=null,T[h].disconnect(le))}D=null,z=null,f.reset();for(let h in p)delete p[h];if(e.setRenderTarget(E),x=null,d=null,g=null,s=null,S=null,q.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(m.width,m.height,!1),N!==null){let h=N.camera;h.fov=N.fov,h.zoom=N.zoom,h.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(h){r=h,i.isPresenting===!0&&Pn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(h){c=h,i.isPresenting===!0&&Pn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(h){u=h},this.getBaseLayer=function(){return d!==null?d:x},this.getBinding=function(){return g===null&&A&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return w},this.getSession=function(){return s},this.setSession=async function(h){if(s=h,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",O),s.addEventListener("inputsourceschange",se),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(m),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,be=null,ee=null;_.depth&&(ee=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=_.stencil?Do:Co,be=_.stencil?Cl:ho);let We={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};g=this.getBinding(),d=g.createProjectionLayer(We),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Ls(d.textureWidth,d.textureHeight,{format:ir,type:Cr,depthTexture:new aa(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let de={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),S=new Ls(x.framebufferWidth,x.framebufferHeight,{format:ir,type:Cr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(a),u=null,o=await s.requestReferenceSpace(c),q.setContext(s),q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function se(h){for(let le=0;le<h.removed.length;le++){let de=h.removed[le],be=v.indexOf(de);be>=0&&(v[be]=null,T[be].disconnect(de))}for(let le=0;le<h.added.length;le++){let de=h.added[le],be=v.indexOf(de);if(be===-1){for(let We=0;We<T.length;We++)if(We>=v.length){v.push(de),be=We;break}else if(v[We]===null){v[We]=de,be=We;break}if(be===-1)break}let ee=T[be];ee&&ee.connect(de)}}function U(h,le){le===null?h.matrixWorld.copy(h.matrix):h.matrixWorld.multiplyMatrices(le.matrixWorld,h.matrix),h.matrixWorldInverse.copy(h.matrixWorld).invert()}this.updateCamera=function(h){if(s===null)return;let le=h.near,de=h.far;f.texture!==null&&(f.depthNear>0&&(le=f.depthNear),f.depthFar>0&&(de=f.depthFar)),L.near=I.near=R.near=le,L.far=I.far=R.far=de,(D!==L.near||z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,z=L.far),L.layers.mask=h.layers.mask|6,R.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let be=h.parent,ee=L.cameras;U(L,be);for(let We=0;We<ee.length;We++)U(ee[We],be);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&h.isPerspectiveCamera&&(N={camera:h,fov:h.fov,zoom:h.zoom}),F(h,L,be)};function F(h,le,de){de===null?h.matrix.copy(le.matrixWorld):(h.matrix.copy(de.matrixWorld),h.matrix.invert(),h.matrix.multiply(le.matrixWorld)),h.matrix.decompose(h.position,h.quaternion,h.scale),h.updateMatrixWorld(!0),h.projectionMatrix.copy(le.projectionMatrix),h.projectionMatrixInverse.copy(le.projectionMatrixInverse),h.isPerspectiveCamera&&(h.fov=xd*2*Math.atan(1/h.projectionMatrix.elements[5]),h.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&x===null))return a},this.setFoveation=function(h){a=h,d!==null&&(d.fixedFoveation=h),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=h)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(L)},this.getCameraTexture=function(h){return p[h]};let H=null;function Z(h,le){if(y=le.getViewerPose(u||o),w=le,y!==null){let de=y.views;x!==null&&(e.setRenderTargetFramebuffer(S,x.framebuffer),e.setRenderTarget(S));let be=!1;de.length!==L.cameras.length&&(L.cameras.length=0,be=!0);for(let $e=0;$e<de.length;$e++){let kt=de[$e],Vt=null;if(x!==null)Vt=x.getViewport(kt);else{let Ut=g.getViewSubImage(d,kt);Vt=Ut.viewport,$e===0&&(e.setRenderTargetTextures(S,Ut.colorTexture,Ut.depthStencilTexture),e.setRenderTarget(S))}let vt=B[$e];vt===void 0&&(vt=new ms,vt.layers.enable($e),vt.viewport=new Ei,B[$e]=vt),vt.matrix.fromArray(kt.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(kt.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),$e===0&&(L.matrix.copy(vt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),be===!0&&L.cameras.push(vt)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){g=i.getBinding();let $e=g.getDepthInformation(de[0]);$e&&$e.isValid&&$e.texture&&f.init($e,s.renderState)}if(ee&&ee.includes("camera-access")&&A){e.state.unbindTexture(),g=i.getBinding();for(let $e=0;$e<de.length;$e++){let kt=de[$e].camera;if(kt){let Vt=p[kt];Vt||(Vt=new ju,p[kt]=Vt);let vt=g.getCameraImage(kt);Vt.sourceTexture=vt}}}}for(let de=0;de<T.length;de++){let be=v[de],ee=T[de];be!==null&&ee!==void 0&&ee.update(be,le,u||o)}H&&H(h,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),w=null}let q=new ev;q.setAnimationLoop(Z),this.setAnimationLoop=function(h){H=h},this.dispose=function(){}}},cE=new zn,uv=new Un;uv.set(-1,0,0,0,1,0,0,0,1);function uE(n,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function i(f,p){p.color.getRGB(f.fogColor.value,og(n)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,_,E,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),g(f,p)):p.isMeshPhongMaterial?(r(f,p),y(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),d(f,p),p.isMeshPhysicalMaterial&&x(f,p,S)):p.isMeshMatcapMaterial?(r(f,p),w(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),A(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(o(f,p),p.isLineDashedMaterial&&c(f,p)):p.isPointsMaterial?a(f,p,_,E):p.isSpriteMaterial?u(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Ds&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Ds&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let _=e.get(p),E=_.envMap,S=_.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(cE.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(uv),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function o(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function c(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function a(f,p,_,E){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*_,f.scale.value=E*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function u(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function y(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function g(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function x(f,p,_){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ds&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function w(f,p){p.matcap&&(f.matcap.value=p.matcap)}function A(f,p){let _=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function hE(n,e,t,i){let s={},r={};function o(_,E){let S=E.program;i.uniformBlockBinding(_,S,s[_.id])}function c(_,E){let S=s[_.id];S===void 0&&(w(_),S=a(_),s[_.id]=S,_.addEventListener("dispose",f));let T=E.program;i.updateUBOMapping(_,T);let v=e.render.frame;r[_.id]!==v&&(u(_),r[_.id]=v)}function a(_){let E=n.createBuffer(),S=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,S,T),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function u(_){let E=s[_.id],S=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let v=0,m=S.length;v<m;v++){let M=S[v];if(Array.isArray(M))for(let N=0,R=M.length;N<R;N++)y(M[N],v,N,T);else y(M,v,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function y(_,E,S,T){if(d(_,E,S,T)===!0){let v=_.__offset,m=_.value;if(Array.isArray(m)){let M=0;for(let N=0;N<m.length;N++){let R=m[N],I=A(R,!0);g(R,_.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else g(m,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,_.__data)}}function g(_,E,S){typeof _=="number"||typeof _=="boolean"?E[S]=_:_.isMatrix3?(E[S]=_.elements[0],E[S+1]=_.elements[1],E[S+2]=_.elements[2],E[S+3]=0,E[S+4]=_.elements[3],E[S+5]=_.elements[4],E[S+6]=_.elements[5],E[S+7]=0,E[S+8]=_.elements[6],E[S+9]=_.elements[7],E[S+10]=_.elements[8],E[S+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-S),S):_.toArray(E,S)}function d(_,E,S,T){let v=_.value,m=E+"_"+S;if(Array.isArray(v)){T[m]===void 0&&(T[m]=[]);let M=T[m],N=!1;for(let R=0;R<v.length;R++)x(v[R],M,R)===!0&&(N=!0);return N}return x(v,T,m)}function x(_,E,S){if(E[S]===void 0)return typeof _=="number"||typeof _=="boolean"?E[S]=_:ArrayBuffer.isView(_)?E[S]=_.slice():E[S]=_.clone(),!0;{let T=E[S];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return E[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function w(_){let E=_.uniforms,S=0,T=16;for(let m=0,M=E.length;m<M;m++){let N=Array.isArray(E[m])?E[m]:[E[m]];for(let R=0,I=N.length;R<I;R++){let B=N[R],L=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(E[m])||Array.isArray(B.value),z=S;for(let O=0,se=L.length;O<se;O++){let U=L[O],F=A(U,D),H=S%T,Z=H%F.boundary,q=H+Z;S+=Z,q!==0&&T-q<F.storage&&(S+=T-q),O===0&&(z=S),S+=F.storage}let W=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new W((S-z)/Float32Array.BYTES_PER_ELEMENT),B.__offset=z}}let v=S%T;return v>0&&(S+=T-v),_.__size=S,_.__cache={},this}function A(_,E){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Pn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Pn("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(_){let E=_.target;E.removeEventListener("dispose",f),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:c,dispose:p}}var fE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),No=null;function dE(){return No===null&&(No=new Ar(fE,16,16,qa,fo),No.name="DFG_LUT",No.minFilter=Ji,No.magFilter=Ji,No.wrapS=Ao,No.wrapT=Ao,No.generateMipmaps=!1,No.needsUpdate=!0),No}var N0=class{constructor(e={}){let{canvas:t=Ex(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:u=!1,powerPreference:y="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:d=!1,outputBufferType:x=Cr}=e;this.isWebGLRenderer=!0;let w;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=i.getContextAttributes().alpha}else w=o;let A=x,f=new Set([Kd,Zd,Jd]),p=new Set([Cr,ho,Jc,Cl,Yd,$d]),_=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,v=null,m=[],M=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Lo,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,B=null,L=null,D=null,z=null;this._outputColorSpace=Tr;let W=0,O=0,se=null,U=-1,F=null,H=new Ei,Z=new Ei,q=null,h=new hi(0),le=0,de=t.width,be=t.height,ee=1,We=null,it=null,$e=new Ei(0,0,de,be),kt=new Ei(0,0,de,be),Vt=!1,vt=new Tl,Ut=new Md,He=!1,Ie=!1,De=new zn,tt=new he,Fe=new Ei,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function ot(){return se===null?ee:1}let J=i;function Q(k,ae){return t.getContext(k,ae)}let Oe,nt,Ae,fe,ie,l,P,C,K,_e,oe,me,ye,ne,Te,re,st,$,ke,Je,rt,yt,ft;try{let k={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:a,preserveDrawingBuffer:u,powerPreference:y,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Bt,!1),t.addEventListener("webglcontextrestored",Ht,!1),t.addEventListener("webglcontextcreationerror",dt,!1),J===null){let ae="webgl2";if(J=Q(ae,k),J===null)throw Q(ae)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(k){throw t.removeEventListener("webglcontextlost",Bt,!1),t.removeEventListener("webglcontextrestored",Ht,!1),t.removeEventListener("webglcontextcreationerror",dt,!1),Rn("WebGLRenderer: "+k.message),k}function Rt(){Oe=new MM(J),Oe.init(),rt=new oE(J,Oe),nt=new dM(J,Oe,e,rt),Ae=new sE(J,Oe),nt.reversedDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),L=J.createFramebuffer(),D=J.createFramebuffer(),z=J.createFramebuffer(),fe=new AM(J),ie=new G3,l=new rE(J,Oe,Ae,ie,nt,rt,fe),P=new SM(R),C=new Tb(J),yt=new hM(J,C),K=new EM(J,C,fe,yt),_e=new CM(J,K,C,yt,fe),$=new RM(J,nt,l),Te=new pM(ie),oe=new W3(R,P,Oe,nt,yt,Te),me=new uE(R,ie),ye=new X3,ne=new j3(Oe),st=new uM(R,P,Ae,_e,w,a),re=new iE(R,_e,nt),ft=new hE(J,fe,nt,Ae),ke=new fM(J,Oe,fe),Je=new TM(J,Oe,fe),fe.programs=oe.programs,R.capabilities=nt,R.extensions=Oe,R.properties=ie,R.renderLists=ye,R.shadowMap=re,R.state=Ae,R.info=fe}A!==Cr&&(N=new PM(A,t.width,t.height,c,s,r));let qe=new Eg(R,J);this.xr=qe,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let k=Oe.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=Oe.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(k){k===void 0||k===ee||(ee=k,this.setSize(de,be,!1))},this.getSize=function(k){return k.set(de,be)},this.setSize=function(k,ae,Ce=!0){if(qe.isPresenting){Pn("WebGLRenderer: Can't change size while VR device is presenting.");return}de=k,be=ae,t.width=Math.floor(k*ee),t.height=Math.floor(ae*ee),Ce===!0&&(t.style.width=k+"px",t.style.height=ae+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,k,ae)},this.getDrawingBufferSize=function(k){return k.set(de*ee,be*ee).floor()},this.setDrawingBufferSize=function(k,ae,Ce){de=k,be=ae,ee=Ce,t.width=Math.floor(k*Ce),t.height=Math.floor(ae*Ce),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,k,ae)},this.setEffects=function(k){if(A===Cr){Rn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(k){for(let ae=0;ae<k.length;ae++)if(k[ae].isOutputPass===!0){Pn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(k||[])},this.getCurrentViewport=function(k){return k.copy(H)},this.getViewport=function(k){return k.copy($e)},this.setViewport=function(k,ae,Ce,Re){k.isVector4?$e.set(k.x,k.y,k.z,k.w):$e.set(k,ae,Ce,Re),Ae.viewport(H.copy($e).multiplyScalar(ot()).round())},this.getScissor=function(k){return k.copy(kt)},this.setScissor=function(k,ae,Ce,Re){k.isVector4?kt.set(k.x,k.y,k.z,k.w):kt.set(k,ae,Ce,Re),Ae.scissor(Z.copy(kt).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(k){Ae.setScissorTest(Vt=k)},this.setOpaqueSort=function(k){We=k},this.setTransparentSort=function(k){it=k},this.getClearColor=function(k){return k.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(k=!0,ae=!0,Ce=!0){let Re=0;if(k){let Pe=!1;if(se!==null){let bt=se.texture.format;Pe=f.has(bt)}if(Pe){let bt=se.texture.type,Ft=p.has(bt),It=st.getClearColor(),At=st.getClearAlpha(),Qt=It.r,xt=It.g,On=It.b;Ft?(_[0]=Qt,_[1]=xt,_[2]=On,_[3]=At,J.clearBufferuiv(J.COLOR,0,_)):(E[0]=Qt,E[1]=xt,E[2]=On,E[3]=At,J.clearBufferiv(J.COLOR,0,E))}else Re|=J.COLOR_BUFFER_BIT}ae&&(Re|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Ce&&(Re|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Re!==0&&J.clear(Re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(k){k.setRenderer(this),B=k},this.dispose=function(){t.removeEventListener("webglcontextlost",Bt,!1),t.removeEventListener("webglcontextrestored",Ht,!1),t.removeEventListener("webglcontextcreationerror",dt,!1),N!==null&&N.dispose(),st.dispose(),ye.dispose(),ne.dispose(),l.dispose(),ie.dispose(),P.dispose(),_e.dispose(),K.dispose(),yt.dispose(),ft.dispose(),oe.dispose(),qe.dispose(),qe.removeEventListener("sessionstart",Qe),qe.removeEventListener("sessionend",Lt),lt.stop()};function Bt(k){k.preventDefault(),sg("WebGLRenderer: Context Lost."),I=!0}function Ht(){sg("WebGLRenderer: Context Restored."),I=!1;let k=fe.autoReset,ae=re.enabled,Ce=re.autoUpdate,Re=re.needsUpdate,Pe=re.type;Rt(),fe.autoReset=k,re.enabled=ae,re.autoUpdate=Ce,re.needsUpdate=Re,re.type=Pe}function dt(k){Rn("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function mt(k){let ae=k.target;ae.removeEventListener("dispose",mt),hn(ae)}function hn(k){ci(k),ie.remove(k)}function ci(k){let ae=ie.get(k).programs;ae!==void 0&&(ae.forEach(function(Ce){oe.releaseProgram(Ce)}),(k.isShaderMaterial||k.isNodeMaterial)&&oe.releaseShaderCache(k))}this.renderBufferDirect=function(k,ae,Ce,Re,Pe,bt){ae===null&&(ae=Me);let Ft=Pe.isMesh&&Pe.matrixWorld.determinantAffine()<0,It=Vn(k,ae,Ce,Re,Pe);Ae.setMaterial(Re,Ft);let At=Ce.index,Qt=1;if(Re.wireframe===!0){if(At=K.getWireframeAttribute(Ce),At===void 0)return;Qt=2}let xt=Ce.drawRange,On=Ce.attributes.position,Ge=xt.start*Qt,X=(xt.start+xt.count)*Qt;bt!==null&&(Ge=Math.max(Ge,bt.start*Qt),X=Math.min(X,(bt.start+bt.count)*Qt)),At!==null?(Ge=Math.max(Ge,0),X=Math.min(X,At.count)):On!=null&&(Ge=Math.max(Ge,0),X=Math.min(X,On.count));let we=X-Ge;if(we<0||we===1/0)return;yt.setup(Pe,Re,It,Ce,At);let Le,Ve=ke;if(At!==null&&(Le=C.get(At),Ve=Je,Ve.setIndex(Le)),Pe.isMesh)Re.wireframe===!0?(Ae.setLineWidth(Re.wireframeLinewidth*ot()),Ve.setMode(J.LINES)):Ve.setMode(J.TRIANGLES);else if(Pe.isLine){let Mt=Re.linewidth;Mt===void 0&&(Mt=1),Ae.setLineWidth(Mt*ot()),Pe.isLineSegments?Ve.setMode(J.LINES):Pe.isLineLoop?Ve.setMode(J.LINE_LOOP):Ve.setMode(J.LINE_STRIP)}else Pe.isPoints?Ve.setMode(J.POINTS):Pe.isSprite&&Ve.setMode(J.TRIANGLES);if(Pe.isBatchedMesh)if(Oe.get("WEBGL_multi_draw"))Ve.renderMultiDraw(Pe._multiDrawStarts,Pe._multiDrawCounts,Pe._multiDrawCount);else{let Mt=Pe._multiDrawStarts,Ne=Pe._multiDrawCounts,Et=Pe._multiDrawCount,Ye=At?C.get(At).bytesPerElement:1,ze=ie.get(Re).currentProgram.getUniforms();for(let Zt=0;Zt<Et;Zt++)ze.setValue(J,"_gl_DrawID",Zt),Ve.render(Mt[Zt]/Ye,Ne[Zt])}else if(Pe.isInstancedMesh)Ve.renderInstances(Ge,we,Pe.count);else if(Ce.isInstancedBufferGeometry){let Mt=Ce._maxInstanceCount!==void 0?Ce._maxInstanceCount:1/0,Ne=Math.min(Ce.instanceCount,Mt);Ve.renderInstances(Ge,we,Ne)}else Ve.render(Ge,we)};function ve(k,ae,Ce,Re){B!==null&&k.isNodeMaterial&&B.setObject(Re,k),He===!0&&Te.setState(k,Ce,!1),k.transparent===!0&&k.side===Po&&k.forceSinglePass===!1?(k.side=Ds,k.needsUpdate=!0,$n(k,ae,Re),k.side=Wa,k.needsUpdate=!0,$n(k,ae,Re),k.side=Po):$n(k,ae,Re)}this.compile=function(k,ae,Ce=null){Ce===null&&(Ce=k),B!==null&&B.renderStart(k,ae,Ce),v=ne.get(Ce),v.init(ae),M.push(v),Ce.traverseVisible(function(Pe){Pe.isLight&&Pe.layers.test(ae.layers)&&(v.pushLight(Pe),Pe.castShadow&&v.pushShadow(Pe))}),k!==Ce&&k.traverseVisible(function(Pe){Pe.isLight&&Pe.layers.test(ae.layers)&&(v.pushLight(Pe),Pe.castShadow&&v.pushShadow(Pe))}),v.setupLights(),B!==null&&B.updateLights(v.state.lightsArray),Ie=this.localClippingEnabled,He=Te.init(this.clippingPlanes,Ie),He===!0&&Te.setGlobalState(this.clippingPlanes,ae),B!==null&&re.render(v.state.shadowsArray,Ce,ae);let Re=new Set;return k.traverse(function(Pe){if(!(Pe.isMesh||Pe.isPoints||Pe.isLine||Pe.isSprite))return;let bt=Pe.material;if(bt)if(Array.isArray(bt))for(let Ft=0;Ft<bt.length;Ft++){let It=bt[Ft];ve(It,Ce,ae,Pe),Re.add(It)}else ve(bt,Ce,ae,Pe),Re.add(bt)}),v=M.pop(),B!==null&&B.renderEnd(),Re},this.compileAsync=function(k,ae,Ce=null){let Re=this.compile(k,ae,Ce);return new Promise(Pe=>{function bt(){if(Re.forEach(function(Ft){let At=ie.get(Ft).currentProgram;(At===void 0||At.isReady())&&Re.delete(Ft)}),Re.size===0){Pe(k);return}setTimeout(bt,10)}Oe.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Xe=null;function xe(k){Xe&&Xe(k)}function Qe(){lt.stop()}function Lt(){lt.start()}let lt=new ev;lt.setAnimationLoop(xe),typeof self<"u"&&lt.setContext(self),this.setAnimationLoop=function(k){Xe=k,qe.setAnimationLoop(k),k===null?lt.stop():lt.start()},qe.addEventListener("sessionstart",Qe),qe.addEventListener("sessionend",Lt),this.render=function(k,ae){if(ae!==void 0&&ae.isCamera!==!0){Rn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;B!==null&&B.renderStart(k,ae);let Ce=qe.enabled===!0&&qe.isPresenting===!0,Re=N!==null&&(se===null||Ce)&&N.begin(R,se);if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ae.parent===null&&ae.matrixWorldAutoUpdate===!0&&ae.updateMatrixWorld(),qe.enabled===!0&&qe.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(qe.cameraAutoUpdate===!0&&qe.updateCamera(ae),ae=qe.getCamera()),k.isScene===!0&&k.onBeforeRender(R,k,ae,se),v=ne.get(k,M.length),v.init(ae),v.state.textureUnits=l.getTextureUnits(),M.push(v),De.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),ae.isArrayCamera?Ut.setFromArrayCamera(ae):vt.setFromProjectionMatrix(De,Yr,ae.reversedDepth),Ie=this.localClippingEnabled,He=Te.init(this.clippingPlanes,Ie),T=ye.get(k,m.length),T.init(),m.push(T),this.info.render.frame++,qe.enabled===!0&&qe.isPresenting===!0){let Ft=R.xr.getDepthSensingMesh();Ft!==null&&Gt(Ft,ae,-1/0,R.sortObjects)}Gt(k,ae,0,R.sortObjects),T.finish(),B!==null&&B.updateLights(v.state.lightsArray),R.sortObjects===!0&&T.sort(We,it),Ue=qe.enabled===!1||qe.isPresenting===!1||qe.hasDepthSensing()===!1,Ue&&st.addToRenderList(T,k),this.info.autoReset===!0&&this.info.reset(),He===!0&&Te.beginShadows();let Pe=v.state.shadowsArray;if(re.render(Pe,k,ae),He===!0&&Te.endShadows(),(Re&&N.hasRenderPass())===!1){let Ft=T.opaque,It=T.transmissive;if(v.setupLights(),ae.isArrayCamera){let At=ae.cameras;if(It.length>0)for(let Qt=0,xt=At.length;Qt<xt;Qt++){let On=At[Qt];mn(Ft,It,k,On)}Ue&&st.render(k);for(let Qt=0,xt=At.length;Qt<xt;Qt++){let On=At[Qt];Dt(T,k,On,On.viewport)}}else It.length>0&&mn(Ft,It,k,ae),Ue&&st.render(k),Dt(T,k,ae)}se!==null&&O===0&&(l.updateMultisampleRenderTarget(se),l.updateRenderTargetMipmap(se)),Re&&N.end(R),k.isScene===!0&&k.onAfterRender(R,k,ae),yt.resetDefaultState(),U=-1,F=null,M.pop(),M.length>0?(v=M[M.length-1],l.setTextureUnits(v.state.textureUnits),He===!0&&Te.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,B!==null&&B.renderEnd()};function Gt(k,ae,Ce,Re){if(k.visible===!1)return;if(k.layers.test(ae.layers)){if(k.isGroup)Ce=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(ae);else if(k.isLight)v.pushLight(k),k.castShadow&&v.pushShadow(k);else if(k.isSprite){let Ft=ae.isArrayCamera?Ut:vt;if(!k.frustumCulled||k.intersectsFrustum(Ft)){Re&&Fe.setFromMatrixPosition(k.matrixWorld).applyMatrix4(De);let It=_e.update(k),At=k.material;At.visible&&T.push(k,It,At,Ce,Fe.z,null,ae)}}else if(k.isMesh||k.isLine||k.isPoints){let Ft=ae.isArrayCamera?Ut:vt;if(!k.frustumCulled||k.intersectsFrustum(Ft)){let It=_e.update(k),At=k.material;if(Re&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),Fe.copy(k.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Fe.copy(It.boundingSphere.center)),Fe.applyMatrix4(k.matrixWorld).applyMatrix4(De)),Array.isArray(At)){let Qt=It.groups;for(let xt=0,On=Qt.length;xt<On;xt++){let Ge=Qt[xt],X=At[Ge.materialIndex];X&&X.visible&&T.push(k,It,X,Ce,Fe.z,Ge,ae)}}else At.visible&&T.push(k,It,At,Ce,Fe.z,null,ae)}}}let bt=k.children;for(let Ft=0,It=bt.length;Ft<It;Ft++)Gt(bt[Ft],ae,Ce,Re)}function Dt(k,ae,Ce,Re){let{opaque:Pe,transmissive:bt,transparent:Ft}=k;v.setupLightsView(Ce),He===!0&&Te.setGlobalState(R.clippingPlanes,Ce),Re&&Ae.viewport(H.copy(Re)),Pe.length>0&&Ct(Pe,ae,Ce),bt.length>0&&Ct(bt,ae,Ce),Ft.length>0&&Ct(Ft,ae,Ce),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function mn(k,ae,Ce,Re){if((Ce.isScene===!0?Ce.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[Re.id]===void 0){let Ge=Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[Re.id]=new Ls(1,1,{generateMipmaps:!0,type:Ge?fo:Cr,minFilter:Zr,samples:Math.max(4,nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:si.workingColorSpace})}let bt=v.state.transmissionRenderTarget[Re.id],Ft=Re.viewport||H;bt.setSize(Ft.z*R.transmissionResolutionScale,Ft.w*R.transmissionResolutionScale);let It=R.getRenderTarget(),At=R.getActiveCubeFace(),Qt=R.getActiveMipmapLevel();R.setRenderTarget(bt),R.getClearColor(h),le=R.getClearAlpha(),le<1&&R.setClearColor(16777215,.5),R.clear(),Ue&&st.render(Ce);let xt=R.toneMapping;R.toneMapping=Lo;let On=Re.viewport;if(Re.viewport!==void 0&&(Re.viewport=void 0),v.setupLightsView(Re),He===!0&&Te.setGlobalState(R.clippingPlanes,Re),Ct(k,Ce,Re),l.updateMultisampleRenderTarget(bt),l.updateRenderTargetMipmap(bt),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let X=0,we=ae.length;X<we;X++){let Le=ae[X],{object:Ve,geometry:Mt,material:Ne,group:Et}=Le;if(Ne.side===Po&&Ve.layers.test(Re.layers)){let Ye=Ne.side;Ne.side=Ds,Ne.needsUpdate=!0,gn(Ve,Ce,Re,Mt,Ne,Et),Ne.side=Ye,Ne.needsUpdate=!0,Ge=!0}}Ge===!0&&(l.updateMultisampleRenderTarget(bt),l.updateRenderTargetMipmap(bt))}R.setRenderTarget(It,At,Qt),R.setClearColor(h,le),On!==void 0&&(Re.viewport=On),R.toneMapping=xt}function Ct(k,ae,Ce){let Re=ae.isScene===!0?ae.overrideMaterial:null;for(let Pe=0,bt=k.length;Pe<bt;Pe++){let Ft=k[Pe],{object:It,geometry:At,group:Qt}=Ft,xt=Ft.material;xt.allowOverride===!0&&Re!==null&&(xt=Re),It.layers.test(Ce.layers)&&gn(It,ae,Ce,At,xt,Qt)}}function gn(k,ae,Ce,Re,Pe,bt){B!==null&&Pe.isNodeMaterial&&B.setObject(k,Pe),k.onBeforeRender(R,ae,Ce,Re,Pe,bt),k.modelViewMatrix.multiplyMatrices(Ce.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),Pe.onBeforeRender(R,ae,Ce,Re,k,bt),Pe.transparent===!0&&Pe.side===Po&&Pe.forceSinglePass===!1?(Pe.side=Ds,Pe.needsUpdate=!0,R.renderBufferDirect(Ce,ae,Re,Pe,k,bt),Pe.side=Wa,Pe.needsUpdate=!0,R.renderBufferDirect(Ce,ae,Re,Pe,k,bt),Pe.side=Po):R.renderBufferDirect(Ce,ae,Re,Pe,k,bt),k.onAfterRender(R,ae,Ce,Re,Pe,bt)}function tn(k){let ae=0;for(let Ce of k)Ce.texture!==null&&ae++;return ae}function $n(k,ae,Ce){ae.isScene!==!0&&(ae=Me);let Re=ie.get(k),Pe=v.state.lights,bt=v.state.shadowsArray,Ft=Pe.state.version,It=oe.getParameters(k,Pe.state,bt,ae,Ce,v.state.lightProbeGridArray),At=oe.getProgramCacheKey(It),Qt=Re.programs;Re.environment=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?ae.environment:null,Re.fog=ae.fog;let xt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap;Re.envMap=P.get(k.envMap||Re.environment,xt),Re.envMapRotation=Re.environment!==null&&k.envMap===null?ae.environmentRotation:k.envMapRotation,Qt===void 0&&(k.addEventListener("dispose",mt),Qt=new Map,Re.programs=Qt,Re.programVariants=new Map);let On=Qt.get(At);if(On!==void 0){if(Re.currentProgram===On&&Re.lightsStateVersion===Ft)return Hn(k,It),On}else It.uniforms=oe.getUniforms(k),B!==null&&k.isNodeMaterial&&B.build(k,Ce,It),k.onBeforeCompile(It,R),On=oe.acquireProgram(It,At),Qt.set(At,On),Re.uniforms=It.uniforms;let Ge=Re.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Ge.clippingPlanes=Te.uniform),Hn(k,It),Re.needsLights=en(k),Re.lightsStateVersion=Ft,Re.needsLights&&(Ge.ambientLightColor.value=Pe.state.ambient,Ge.sunLights.value=Pe.state.sun,Ge.sunLightShadows.value=Pe.state.sunShadow,Ge.directionalLights.value=Pe.state.directional,Ge.directionalLightShadows.value=Pe.state.directionalShadow,Ge.spotLights.value=Pe.state.spot,Ge.spotLightShadows.value=Pe.state.spotShadow,Ge.rectAreaLights.value=Pe.state.rectArea,Ge.ltc_1.value=Pe.state.rectAreaLTC1,Ge.ltc_2.value=Pe.state.rectAreaLTC2,Ge.pointLights.value=Pe.state.point,Ge.pointLightShadows.value=Pe.state.pointShadow,Ge.hemisphereLights.value=Pe.state.hemi,Ge.sunShadowMatrix.value=Pe.state.sunShadowMatrix,Ge.sunShadowCascade.value=Pe.state.sunShadowCascade,Ge.directionalShadowMatrix.value=Pe.state.directionalShadowMatrix,Ge.spotLightMatrix.value=Pe.state.spotLightMatrix,Ge.spotLightMap.value=Pe.state.spotLightMap,Ge.pointShadowMatrix.value=Pe.state.pointShadowMatrix),Re.numLightProbeGrids=tn(v.state.lightProbeGridArray),Re.currentProgram=On,Re.uniformsList=null,On}function vn(k,ae,Ce,Re,Pe){let bt=ie.get(k),Ft=bt.currentProgram.id+","+Re+","+Pe,It=bt.programVariants.get(Ft);return It===void 0?(It=$n(k,ae,Ce),bt.programVariants.set(Ft,It)):(bt.currentProgram=It,bt.uniformsList=null,bt.outputColorSpace=Re,bt.toneMapping=Pe),It}function Cn(k){if(k.uniformsList===null){let ae=k.currentProgram.getUniforms();k.uniformsList=Kc.seqWithValue(ae.seq,k.uniforms)}return k.uniformsList}function Hn(k,ae){let Ce=ie.get(k);Ce.outputColorSpace=ae.outputColorSpace,Ce.batching=ae.batching,Ce.batchingColor=ae.batchingColor,Ce.instancing=ae.instancing,Ce.instancingColor=ae.instancingColor,Ce.instancingMorph=ae.instancingMorph,Ce.skinning=ae.skinning,Ce.morphTargets=ae.morphTargets,Ce.morphNormals=ae.morphNormals,Ce.morphColors=ae.morphColors,Ce.morphTargetsCount=ae.morphTargetsCount,Ce.numClippingPlanes=ae.numClippingPlanes,Ce.numIntersection=ae.numClipIntersection,Ce.vertexAlphas=ae.vertexAlphas,Ce.vertexTangents=ae.vertexTangents,Ce.toneMapping=ae.toneMapping}function Vn(k,ae,Ce,Re,Pe){ae.isScene!==!0&&(ae=Me),l.resetTextureUnits();let bt=ae.fog,Ft=Re.isMeshStandardMaterial||Re.isMeshLambertMaterial||Re.isMeshPhongMaterial?ae.environment:null,It=se===null?R.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:si.workingColorSpace,At=Re.isMeshStandardMaterial||Re.isMeshLambertMaterial&&!Re.envMap||Re.isMeshPhongMaterial&&!Re.envMap,Qt=P.get(Re.envMap||Ft,At),xt=Re.vertexColors===!0&&!!Ce.attributes.color&&Ce.attributes.color.itemSize===4,On=!!Ce.attributes.tangent&&(!!Re.normalMap||Re.anisotropy>0),Ge=!!Ce.morphAttributes.position,X=!!Ce.morphAttributes.normal,we=!!Ce.morphAttributes.color,Le=Lo;Re.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Le=R.toneMapping);let Ve=Ce.morphAttributes.position||Ce.morphAttributes.normal||Ce.morphAttributes.color,Mt=Ve!==void 0?Ve.length:0,Ne=ie.get(Re),Et=v.state.lights;if(He===!0&&(Ie===!0||k!==F)){let sn=k===F&&Re.id===U;Te.setState(Re,k,sn)}let Ye=!1,ze=!1;Re.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Et.state.version||Pe.isBatchedMesh&&Ne.batching===!1||!Pe.isBatchedMesh&&Ne.batching===!0||Pe.isBatchedMesh&&Ne.batchingColor===!0&&Pe._colorsTexture===null||Pe.isBatchedMesh&&Ne.batchingColor===!1&&Pe._colorsTexture!==null||Pe.isInstancedMesh&&Ne.instancing===!1||!Pe.isInstancedMesh&&Ne.instancing===!0||Pe.isSkinnedMesh&&Ne.skinning===!1||!Pe.isSkinnedMesh&&Ne.skinning===!0||Pe.isInstancedMesh&&Ne.instancingColor===!0&&Pe.instanceColor===null||Pe.isInstancedMesh&&Ne.instancingColor===!1&&Pe.instanceColor!==null||Pe.isInstancedMesh&&Ne.instancingMorph===!0&&Pe.morphTexture===null||Pe.isInstancedMesh&&Ne.instancingMorph===!1&&Pe.morphTexture!==null||Ne.envMap!==Qt||Re.fog===!0&&Ne.fog!==bt||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Te.numPlanes||Ne.numIntersection!==Te.numIntersection)||Ne.vertexAlphas!==xt||Ne.vertexTangents!==On||Ne.morphTargets!==Ge||Ne.morphNormals!==X||Ne.morphColors!==we||Ne.morphTargetsCount!==Mt||Ne.numLightProbeGrids!==tn(v.state.lightProbeGridArray)?Ye=!0:(Ne.outputColorSpace!==It||Ne.toneMapping!==Le)&&(ze=!0):(Ye=!0,Ne.__version=Re.version);let Zt=Ne.currentProgram;(Ye===!0||ze===!0)&&(Zt=ze===!0?vn(Re,ae,Pe,It,Le):$n(Re,ae,Pe),B&&Re.isNodeMaterial&&B.onUpdateProgram(Re,Zt,Ne));let Nn=!1,et=!1,zt=!1,Pt=Zt.getUniforms(),Wt=Ne.uniforms;if(Ae.useProgram(Zt.program)&&(Nn=!0,et=!0,zt=!0),Re.id!==U&&(U=Re.id,et=!0),Nn||F!==k){Ae.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Pt.setValue(J,"projectionMatrix",k.projectionMatrix),Pt.setValue(J,"viewMatrix",k.matrixWorldInverse);let fn=Pt.map.cameraPosition;fn!==void 0&&fn.setValue(J,tt.setFromMatrixPosition(k.matrixWorld)),nt.logarithmicDepthBuffer&&Pt.setValue(J,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(Re.isMeshPhongMaterial||Re.isMeshToonMaterial||Re.isMeshLambertMaterial||Re.isMeshBasicMaterial||Re.isMeshStandardMaterial||Re.isShaderMaterial)&&Pt.setValue(J,"isOrthographic",k.isOrthographicCamera===!0),F!==k&&(F=k,et=!0,zt=!0)}if(Ne.needsLights&&(Et.state.sunShadowMap.length>0&&Pt.setValue(J,"sunShadowMap",Et.state.sunShadowMap,l),Et.state.directionalShadowMap.length>0&&Pt.setValue(J,"directionalShadowMap",Et.state.directionalShadowMap,l),Et.state.spotShadowMap.length>0&&Pt.setValue(J,"spotShadowMap",Et.state.spotShadowMap,l),Et.state.pointShadowMap.length>0&&Pt.setValue(J,"pointShadowMap",Et.state.pointShadowMap,l)),Pe.isSkinnedMesh){Pt.setOptional(J,Pe,"bindMatrix"),Pt.setOptional(J,Pe,"bindMatrixInverse");let sn=Pe.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Pt.setValue(J,"boneTexture",sn.boneTexture,l))}Pe.isBatchedMesh&&(Pt.setOptional(J,Pe,"batchingTexture"),Pt.setValue(J,"batchingTexture",Pe._matricesTexture,l),Pt.setOptional(J,Pe,"batchingIdTexture"),Pt.setValue(J,"batchingIdTexture",Pe._indirectTexture,l),Pt.setOptional(J,Pe,"batchingColorTexture"),Pe._colorsTexture!==null&&Pt.setValue(J,"batchingColorTexture",Pe._colorsTexture,l));let Wn=Ce.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&$.update(Pe,Ce,Zt),(et||Ne.receiveShadow!==Pe.receiveShadow)&&(Ne.receiveShadow=Pe.receiveShadow,Pt.setValue(J,"receiveShadow",Pe.receiveShadow)),(Re.isMeshStandardMaterial||Re.isMeshLambertMaterial||Re.isMeshPhongMaterial)&&Re.envMap===null&&ae.environment!==null&&(Wt.envMapIntensity.value=ae.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=dE()),et){if(Pt.setValue(J,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&Yi(Wt,zt),bt&&Re.fog===!0&&me.refreshFogUniforms(Wt,bt),me.refreshMaterialUniforms(Wt,Re,ee,be,v.state.transmissionRenderTarget[k.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let sn=S,fn=0;for(let Kn of v.state.lightProbeGridArray)Kn.texture!==null&&(sn.textures[fn]=Kn.texture,sn.min[fn]=Kn.boundingBox.min,sn.max[fn]=Kn.boundingBox.max,sn.resolution[fn]=Kn.resolution,sn.intensity[fn]=Kn.intensity,fn++);for(let Kn in sn)sn[Kn].length=fn;Wt.probesSH.value=sn.textures,Wt.probesMin.value=sn.min,Wt.probesMax.value=sn.max,Wt.probesResolution.value=sn.resolution,Wt.probesIntensity.value=sn.intensity}Kc.upload(J,Cn(Ne),Wt,l)}if(Re.isShaderMaterial&&Re.uniformsNeedUpdate===!0&&(Kc.upload(J,Cn(Ne),Wt,l),Re.uniformsNeedUpdate=!1),Re.isSpriteMaterial&&Pt.setValue(J,"center",Pe.center),Pt.setValue(J,"modelViewMatrix",Pe.modelViewMatrix),Pt.setValue(J,"normalMatrix",Pe.normalMatrix),Pt.setValue(J,"modelMatrix",Pe.matrixWorld),Re.uniformsGroups!==void 0){let sn=Re.uniformsGroups;for(let fn=0,Kn=sn.length;fn<Kn;fn++){let xi=sn[fn];ft.update(xi,Zt),ft.bind(xi,Zt)}}return Zt}function Yi(k,ae){k.ambientLightColor.needsUpdate=ae,k.sunLights.needsUpdate=ae,k.sunLightShadows.needsUpdate=ae,k.directionalLights.needsUpdate=ae,k.directionalLightShadows.needsUpdate=ae,k.pointLights.needsUpdate=ae,k.pointLightShadows.needsUpdate=ae,k.spotLights.needsUpdate=ae,k.spotLightShadows.needsUpdate=ae,k.rectAreaLights.needsUpdate=ae,k.hemisphereLights.needsUpdate=ae}function en(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(k,ae,Ce){let Re=ie.get(k);Re.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,Re.__autoAllocateDepthBuffer===!1&&(Re.__useRenderToTexture=!1),ie.get(k.texture).__webglTexture=ae,ie.get(k.depthTexture).__webglTexture=Re.__autoAllocateDepthBuffer?void 0:Ce,Re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,ae){let Ce=ie.get(k);Ce.__webglFramebuffer=ae,Ce.__useDefaultFramebuffer=ae===void 0},this.setRenderTarget=function(k,ae=0,Ce=0){se=k,W=ae,O=Ce;let Re=null,Pe=!1,bt=!1;if(k){let It=ie.get(k);if(It.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(J.FRAMEBUFFER,It.__webglFramebuffer),H.copy(k.viewport),Z.copy(k.scissor),q=k.scissorTest,Ae.viewport(H),Ae.scissor(Z),Ae.setScissorTest(q),U=-1;return}else if(It.__webglFramebuffer===void 0)l.setupRenderTarget(k);else if(It.__hasExternalTextures)l.rebindTextures(k,ie.get(k.texture).__webglTexture,ie.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let xt=k.depthTexture;if(It.__boundDepthTexture!==xt){if(xt!==null&&ie.has(xt)&&(k.width!==xt.image.width||k.height!==xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");l.setupDepthRenderbuffer(k)}}let At=k.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(bt=!0);let Qt=ie.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(Qt[ae])?Re=Qt[ae][Ce]:Re=Qt[ae],Pe=!0):k.samples>0&&l.useMultisampledRTT(k)===!1?Re=ie.get(k).__webglMultisampledFramebuffer:Array.isArray(Qt)?Re=Qt[Ce]:Re=Qt,H.copy(k.viewport),Z.copy(k.scissor),q=k.scissorTest}else H.copy($e).multiplyScalar(ee).round(),Z.copy(kt).multiplyScalar(ee).round(),q=Vt;if(Ce!==0&&(Re=L),Ae.bindFramebuffer(J.FRAMEBUFFER,Re)&&Ae.drawBuffers(k,Re),Ae.viewport(H),Ae.scissor(Z),Ae.setScissorTest(q),Pe){let It=ie.get(k.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+ae,It.__webglTexture,Ce)}else if(bt){let It=ae;for(let At=0;At<k.textures.length;At++){let Qt=ie.get(k.textures[At]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+At,Qt.__webglTexture,Ce,It)}}else if(k!==null&&Ce!==0){let It=ie.get(k.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,It.__webglTexture,Ce)}U=-1};function Dn(k){let ae=ie.get(k);return(ae.__readFormat!==k.format||ae.__readType!==k.type)&&(ae.__readFormat=k.format,ae.__readType=k.type,ae.__formatReadable=nt.textureFormatReadable(k.format),ae.__typeReadable=nt.textureTypeReadable(k.type)),ae}this.readRenderTargetPixels=function(k,ae,Ce,Re,Pe,bt,Ft,It=0){if(!(k&&k.isWebGLRenderTarget)){Rn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=ie.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ft!==void 0&&(At=At[Ft]),Array.isArray(At)&&(At=At[0]),At){let Qt=Ae.getBoundFramebuffer(J.READ_FRAMEBUFFER);Ae.bindFramebuffer(J.READ_FRAMEBUFFER,At);try{let xt=k.textures[It],On=xt.format,Ge=xt.type;k.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+It);let X=Dn(xt);if(X.__formatReadable===!1){Rn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(X.__typeReadable===!1){Rn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ae>=0&&ae<=k.width-Re&&Ce>=0&&Ce<=k.height-Pe&&J.readPixels(ae,Ce,Re,Pe,rt.convert(On),rt.convert(Ge),bt)}finally{Ae.bindFramebuffer(J.READ_FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(k,ae,Ce,Re,Pe,bt,Ft,It=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=ie.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ft!==void 0&&(At=At[Ft]),Array.isArray(At)&&(At=At[0]),At)if(ae>=0&&ae<=k.width-Re&&Ce>=0&&Ce<=k.height-Pe){let Qt=Ae.getBoundFramebuffer(J.READ_FRAMEBUFFER);Ae.bindFramebuffer(J.READ_FRAMEBUFFER,At);let xt=k.textures[It],On=xt.format,Ge=xt.type;k.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+It);let X=Dn(xt);if(X.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(X.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,we),J.bufferData(J.PIXEL_PACK_BUFFER,bt.byteLength,J.STREAM_READ),J.readPixels(ae,Ce,Re,Pe,rt.convert(On),rt.convert(Ge),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),Ae.bindFramebuffer(J.READ_FRAMEBUFFER,Qt);let Le=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await Ax(J,Le,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,we),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,bt),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(we),J.deleteSync(Le),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,ae=null,Ce=0){let Re=Math.pow(2,-Ce),Pe=Math.floor(k.image.width*Re),bt=Math.floor(k.image.height*Re),Ft=ae!==null?ae.x:0,It=ae!==null?ae.y:0;l.setTexture2D(k,0),Ae.activeTexture(J.TEXTURE0),J.copyTexSubImage2D(J.TEXTURE_2D,Ce,0,0,Ft,It,Pe,bt),Ae.unbindTexture()},this.copyTextureToTexture=function(k,ae,Ce=null,Re=null,Pe=0,bt=0){let Ft,It,At,Qt,xt,On,Ge,X,we,Le=k.isCompressedTexture?k.mipmaps[bt]:k.image;if(Ce!==null)Ft=Ce.max.x-Ce.min.x,It=Ce.max.y-Ce.min.y,At=Ce.isBox3?Ce.max.z-Ce.min.z:1,Qt=Ce.min.x,xt=Ce.min.y,On=Ce.isBox3?Ce.min.z:0;else{let Pt=Math.pow(2,-Pe);Ft=Math.floor(k.width*Pt),It=Math.floor(k.height*Pt),k.isDataArrayTexture?At=Le.depth:k.isData3DTexture?At=Math.floor(Le.depth*Pt):At=1,Qt=0,xt=0,On=0}Re!==null?(Ge=Re.x,X=Re.y,we=Re.z):(Ge=0,X=0,we=0);let Ve=rt.convert(ae.format),Mt=rt.convert(ae.type),Ne;ae.isData3DTexture?(l.setTexture3D(ae,0),Ne=J.TEXTURE_3D):ae.isDataArrayTexture||ae.isCompressedArrayTexture?(l.setTexture2DArray(ae,0),Ne=J.TEXTURE_2D_ARRAY):(l.setTexture2D(ae,0),Ne=J.TEXTURE_2D),Ae.activeTexture(J.TEXTURE0),Ae.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,ae.flipY),Ae.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),Ae.pixelStorei(J.UNPACK_ALIGNMENT,ae.unpackAlignment);let Et=Ae.getParameter(J.UNPACK_ROW_LENGTH),Ye=Ae.getParameter(J.UNPACK_IMAGE_HEIGHT),ze=Ae.getParameter(J.UNPACK_SKIP_PIXELS),Zt=Ae.getParameter(J.UNPACK_SKIP_ROWS),Nn=Ae.getParameter(J.UNPACK_SKIP_IMAGES);Ae.pixelStorei(J.UNPACK_ROW_LENGTH,Le.width),Ae.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Le.height),Ae.pixelStorei(J.UNPACK_SKIP_PIXELS,Qt),Ae.pixelStorei(J.UNPACK_SKIP_ROWS,xt),Ae.pixelStorei(J.UNPACK_SKIP_IMAGES,On);let et=k.isDataArrayTexture||k.isData3DTexture,zt=ae.isDataArrayTexture||ae.isData3DTexture;if(k.isDepthTexture){let Pt=ie.get(k),Wt=ie.get(ae),Wn=ie.get(Pt.__renderTarget),sn=ie.get(Wt.__renderTarget);Ae.bindFramebuffer(J.READ_FRAMEBUFFER,Wn.__webglFramebuffer),Ae.bindFramebuffer(J.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let fn=0;fn<At;fn++)et&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ie.get(k).__webglTexture,Pe,On+fn),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ie.get(ae).__webglTexture,bt,we+fn)),J.blitFramebuffer(Qt,xt,Qt+Ft,xt+It,Ge,X,Ge+Ft,X+It,J.DEPTH_BUFFER_BIT,J.NEAREST);Ae.bindFramebuffer(J.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(Pe!==0||k.isRenderTargetTexture||ie.has(k)){let Pt=ie.get(k),Wt=ie.get(ae);Ae.bindFramebuffer(J.READ_FRAMEBUFFER,D),Ae.bindFramebuffer(J.DRAW_FRAMEBUFFER,z);for(let Wn=0;Wn<At;Wn++)et?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Pt.__webglTexture,Pe,On+Wn):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Pt.__webglTexture,Pe),zt?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Wt.__webglTexture,bt,we+Wn):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Wt.__webglTexture,bt),Pe!==0?J.blitFramebuffer(Qt,xt,Qt+Ft,xt+It,Ge,X,Ge+Ft,X+It,J.COLOR_BUFFER_BIT,J.NEAREST):zt?J.copyTexSubImage3D(Ne,bt,Ge,X,we+Wn,Qt,xt,Ft,It):J.copyTexSubImage2D(Ne,bt,Ge,X,Qt,xt,Ft,It);Ae.bindFramebuffer(J.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else zt?k.isDataTexture||k.isData3DTexture?J.texSubImage3D(Ne,bt,Ge,X,we,Ft,It,At,Ve,Mt,Le.data):ae.isCompressedArrayTexture?J.compressedTexSubImage3D(Ne,bt,Ge,X,we,Le.width,Le.height,At,Ve,Le.data):J.texSubImage3D(Ne,bt,Ge,X,we,Ft,It,At,Ve,Mt,Le):k.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,bt,Ge,X,Ft,It,Ve,Mt,Le.data):k.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,bt,Ge,X,Le.width,Le.height,Ve,Le.data):J.texSubImage2D(J.TEXTURE_2D,bt,Ge,X,Ft,It,Ve,Mt,Le);Ae.pixelStorei(J.UNPACK_ROW_LENGTH,Et),Ae.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Ye),Ae.pixelStorei(J.UNPACK_SKIP_PIXELS,ze),Ae.pixelStorei(J.UNPACK_SKIP_ROWS,Zt),Ae.pixelStorei(J.UNPACK_SKIP_IMAGES,Nn),bt===0&&ae.generateMipmaps===!0&&ae.mipmapsAutoUpdate===!0&&J.generateMipmap(Ne),Ae.unbindTexture()},this.initRenderTarget=function(k){ie.get(k).__webglFramebuffer===void 0&&l.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?l.setTextureCube(k,0):k.isData3DTexture?l.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?l.setTexture2DArray(k,0):l.setTexture2D(k,0),Ae.unbindTexture()},this.resetState=function(){W=0,O=0,se=null,Ae.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=si._getDrawingBufferColorSpace(e),t.unpackColorSpace=si._getUnpackColorSpace()}};var Bn=[.6101936608636911,.7086119932610606,.3543059966305303],F0=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],Uo=[-.42,1.06,1.3],Xa={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},Ya={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2,robot:7.5,baby:2.6,signDino:17},_h={daisy:12.5,bloom:10.5,tulip:10,wattle:12,brush:12,toadstool:6,tuft:5,clover:3.2,ladybird:2,can:9,snapPot:8.5,signBee:17},Ll={fig:14,fanpalm:12,treefern:8.5,bigleaf:5,fern:2.6,hibiscus:4,scute:2.8,walker:9,crocFace:24,thicket:8,banana:6.5,signCroc:17},Dl={sheep:2.4,graze:2.4,doze:2,turbine:20,shed:15,fence:4.6,bale:2.8,pine:12,homestead:10,signpost:9,bigBody:26,swing:20,posy:1.7,spike:1.8,snowman:4.6,welcome:13,gum1:11,gum2:11,gum3:8,rock1:1.9,cow:3.8,cowGraze:3.8},bh={ute:[-.766,-.828,.453,.719],gum1:[-.938,-.68,.195,.195],gum2:[-.992,-.688,.203,.203],gum3:[-.961,-.664,.273,.273],spinifex:[-.992,-.984,.992,.977],rock1:[-.945,-.953,.992,.945],rock2:[-.984,-.93,1,.953],mound:[-.695,-.57,.656,.563],dune:[-.93,-.492,.945,.531],daisy:[-1,-.797,.195,.172],bloom:[-1,-.797,.328,.203],tulip:[-.977,-.906,.289,.367],wattle:[-.977,-.867,.211,.18],brush:[-1,-.836,.203,.18],toadstool:[-.914,-.703,.422,.359],tuft:[-.891,-.594,.43,.438],clover:[-.93,-.711,.93,.82],ladybird:[-.977,-.977,.977,.984],can:[-.852,-.57,.398,.398],snapPot:[-.938,-.75,.352,.344],signBee:[-1,-.906,.578,.148],fig:[-.938,-.68,.313,.336],fanpalm:[-.922,-.664,.227,.211],treefern:[-.93,-.672,.305,.297],bigleaf:[-1,-.852,.594,.633],fern:[-1,-.992,1,1],hibiscus:[-.992,-.82,.828,.766],scute:[-.867,-.961,.883,.953],walker:[-.992,-.742,.297,.289],crocFace:[-.75,-.75,.5,.813],thicket:[-1,-.727,.875,.578],banana:[-1,-1,.344,.406],signCroc:[-1,-.703,.625,.172],sheep:[-.875,-.914,.766,.859],graze:[-.859,-.977,.859,.859],doze:[-.938,-.992,.938,.977],turbine:[-.969,-.711,.188,.188],shed:[-.906,-.961,.531,.547],fence:[-1,-.352,.938,.344],bale:[-1,-.797,.781,.789],pine:[-.961,-.672,.195,.195],homestead:[-.813,-.586,.852,.477],signpost:[-1,-.602,.273,.25],bigBody:[-1,-.672,.375,.211],swing:[-.969,-.711,.188,.188],posy:[-.992,-.992,1,1],spike:[-1,-.969,.969,.961],snowman:[-1,-.797,.617,.594],welcome:[-1,-.719,.742,.188],cow:[-1,-1,.516,.68],cowGraze:[-.789,-.953,.594,.813]},hv=[2.073639537722758,-2.073639537722758],fv={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},sr={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#c4875a",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#e58f8a",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#cfa56c",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc",bread:"#f6dfb2",crust:"#c9843f",snag:"#a4502b",sauce:"#d92b20",fish:"#ff8f3a",fishFin:"#f4682a",stem:"#5a9c3c",stemDark:"#4f8c34",leafy:"#86bf48",petalWhite:"#fbf3e8",petal:"#f37fb4",tulip:"#ea4a5e",wattle:"#fbd02a",wattleLeaf:"#7ea25a",brush:"#df2a3b",brushTip:"#ffb84a",toad:"#e2382d",stalk:"#f3e4cc",blade:"#6fb23f",bladeTip:"#b7dc66",tin:"#c9523a",tinRim:"#9ad4e8",terra:"#c9683c",terraRim:"#dc8150",soil:"#5b3b2b",snap:"#64b53d",snapDark:"#3f8e37",snapPink:"#f0638e",bee:"#ffc41f",beeDark:"#3b2a31",wing:"#e2f1f6",grub:"#9ad14d",grubFoot:"#f5a42d",jungle:"#46a04a",jungleVein:"#8fcf62",picket:"#f8efe1",flutter:"#f58cc2",croc:"#6fa552",crocDark:"#3f7d49",crocPale:"#b9d27e",bark2:"#94604f",bark2Pale:"#bd8465",canopy:"#2f9d62",canopyLight:"#6cc258",palm:"#3fb163",palmDark:"#1f8157",frond:"#7ccb52",frondDark:"#2f9455",vine:"#4c9b45",hib:"#ff7fbe",hibDeep:"#d8488f",moon:"#fbe7ae",moonDent:"#c9a570",moonPink:"#ff9db6",ink:"#3b2a4a",star:"#ffe27a",eyeGold:"#ffc936",iris:"#58c27a",wool:"#fbf4e6",woolDark:"#4a3a44",gust:"#e4eefb",zed:"#f2ecff",fleece:"#fbf3e2",fleeceShade:"#e9dcc4",face:"#e8bd9c",faceLight:"#f4d6bd",hoof:"#6b4a3c",horn2:"#a87a48",skyBoard:"#6fb7e6",grassBoard:"#69ab3c",white2:"#f7f5f0",steel2:"#cfd8e2",tinPale:"#dc6f50",timber:"#b98250",timberDark:"#8c5a35",rail:"#cfa878",railDark:"#a67c50",straw:"#eac25a",strawDark:"#cf9e3c",pine:"#2f7d4d",pinePale:"#4fa35f",down:"#7dbb45",downPale:"#a5d160",downGold:"#dccb5a",downDark:"#5da041",creamWall:"#f4e6c8",tray2:"#f2efe6",posy:"#f48fc0",snow:"#f4f7fc",snowBlue:"#dbe6f5",carrot:"#f2852e",scarf:"#e2453a",cowWhite:"#f8f1e4",cowBlack:"#3b3436",cowBrown:"#a4552f",cowBrown2:"#8a4426",muzzle:"#eda79c",roo2:"#a86d44",rooBelly:"#ecd0ab",rooDark:"#5f4232",joey:"#d69c6c",wombat:"#8f6b53",wombat2:"#6f513e",wombatPale:"#c9a88a",wombatNose:"#3d2c2b",wagonBody:"#dfc08c",wagonRoof:"#f6f1e6",swag:"#5f7f4a",jerry:"#d8402c",taxiBody:"#f8c51f",taxiSign:"#ff9d2e",limoBody:"#f7f3ee",limoRoof:"#ece5da",busTop:"#f7f4ec",busBlue:"#2f7fd0",busGold:"#f9c32b",signRed:"#dd3127",farmRed:"#d92f22",dumpYellow:"#f2a713",dumpDark:"#c47f0c",ore:"#b8482a",oreLight:"#cf6238",digOrange:"#f0781c",digDark:"#4a4453",postRed:"#dc2c22",crate:"#3b8fd8",crateDark:"#2c74b8",whip:"#ff8a1e",hoverRed:"#e23222",hoverYellow:"#fccb22",skirting:"#3a3548",hull:"#6fa8dc",hullPale:"#dfe9f2",shipRed:"#e8402e",starGold:"#ffd23c",hideWhite:"#f8f3e8",hideBlack:"#36303a",cowPink:"#f0a79a",horsey:"#fbf7f2",horseyShade:"#eadff0",maneBlue:"#7cc4ee",manePurple:"#b48be6",manePink:"#f79cc8",maneGold:"#ffd76a",hornGold:"#f8bf2c",camelTan:"#d49a5a",camelLight:"#e8bd84",camelTuft:"#a56a36",rugBlue:"#3a7fc4",rugRed:"#cf3b2c",rugCream:"#f4e2bf",lash:"#4a3226",dodgemPink:"#ef4a95",dodgemGold:"#ffc928",dodgemSeat:"#3f9fd8",totBlue:"#2f9fe0",raceGreen:"#1f8f4c",raceGold:"#ffc61a",quadBlue:"#2f80dc",monsterPurple:"#8a4fd0",monsterLime:"#a6dc2c",spring:"#ffcf2a",vanRed:"#e2281f",parcel:"#cf9d62",parcelBlue:"#6fb6e8",string:"#f3e6cf",engineRed:"#d9241c",checkYellow:"#fbd02a",checkWhite:"#fbf6ea",hose:"#ffd23c",amboWhite:"#fbf7f0",amboOrange:"#f2672a",heart:"#e8303a",plaster:"#eeb98d",plasterPad:"#f8dcc0",lampBlue:"#2f8df2",bullHide:"#9c4a28",bullDark:"#6d2f1c",bullNose:"#5a3430",bullHorn:"#f4e6c6",bullRope:"#f4d9a0",policeWhite:"#fbf8f4",policeBlue:"#2152c4",craneBlue:"#22a6d6",craneGold:"#ffbe1e",hookRed:"#e6382c",jetWhite:"#fbf8f2",jetGreen:"#1f8a5b",jetGold:"#ffc528",jetGrey:"#cfd9e0",jetWindow:"#33506c",jetFan:"#e9eef2",jetInk:"#3a4350"};var{sin:O0,cos:dv,abs:pE,PI:Mh}=Math,ua=(n,e,t)=>{let i=t<=n?0:t>=e?1:(t-n)/(e-n);return i*i*(3-2*i)},mE=480,$a=2*Mh/mE,fr=[[8,1,.9],[2.6,3,2.2]],pv=34,wh=[180,330],Sh=[870,1020],z0=204;var mv=5.6,ti=n=>n<=wh[0]||n>=Sh[1]?0:pv*(ua(wh[0],wh[1],n)-ua(Sh[0],Sh[1],n)),gi=n=>fr[0][0]*O0(fr[0][1]*$a*n+fr[0][2])+fr[1][0]*O0(fr[1][1]*$a*n+fr[1][2]),Nl=(n,e)=>gi(n)+e*ti(n),pt={on:!1,shift:0,m:0,lane:0};function Kr(n,e){let t=pt.on&&n>330&&n<870,i=pt.on?ti(n):0,s=pE(e)-i,r=0;if(t&&(r=ua(0,.9,.5+.5*dv((n-375)/90*2*Mh))*mv*(1-ua(-22,-3,e))*(1-ua(34,106,s))+(.5-.5*dv((n-330)/60*2*Mh))*.9*ua(3,22,e)*(1-ua(30,70,s))),s>15&&s<104){let o=e<0?0:2.1;r+=ua(15,58,s)*(1-ua(62,104,s))*(5.2+3.1*O0(n*$a*3+o)+1.5*O0(n*$a*7+o*2.3))}return r}var qs=(n,e)=>{let t=pt.shift-e;return Kr(t,n-gi(t))},Gs=n=>{let e=n.toFixed(9).replace(/0+$/,"");return e.endsWith(".")?e+"0":e},gv=`
uniform vec2 uHills; /* 0: no hills here. 1: a farm road without the split. 2: with it. And how far run is ahead of the loop */
float hillMid(float s) { return ${Gs(fr[0][0])} * sin(${Gs(fr[0][1]*$a)} * s + ${Gs(fr[0][2])}) + ${Gs(fr[1][0])} * sin(${Gs(fr[1][1]*$a)} * s + ${Gs(fr[1][2])}); }
float hill(vec2 p) {
  float run = uHills.y - p.y, u = p.x - hillMid(run), on = uHills.x > 1.5 ? 1.0 : 0.0, g = on * ${Gs(pv)} * (smoothstep(${Gs(wh[0])}, ${Gs(wh[1])}, run) - smoothstep(${Gs(Sh[0])}, ${Gs(Sh[1])}, run)), inside = on * step(330.0, run) * step(run, 870.0), e = abs(u) - g, side = u < 0.0 ? 0.0 : 2.1;
  float big = smoothstep(0.0, 0.9, 0.5 + 0.5 * cos((run - 375.0) * ${Gs(2*Mh/90)})), low = 0.5 - 0.5 * cos((run - 330.0) * ${Gs(2*Mh/60)});
  return inside * (big * ${Gs(mv)} * (1.0 - smoothstep(-22.0, -3.0, u)) * (1.0 - smoothstep(34.0, 106.0, e)) + low * 0.9 * smoothstep(3.0, 22.0, u) * (1.0 - smoothstep(30.0, 70.0, e))) + smoothstep(15.0, 58.0, e) * (1.0 - smoothstep(62.0, 104.0, e)) * (5.2 + 3.1 * sin(run * ${Gs($a*3)} + side) + 1.5 * sin(run * ${Gs($a*7)} + side * 2.3));
}
`;var ha=n=>{let e=[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255);return new he(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var kl=new he(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),gE="#f2b067",Ln=(...n)=>new he(...n),Xs=[{sky:[Ln(.957,.694,.396),Ln(.892,.7,.462),Ln(.725,.69,.625),Ln(.44,.655,.735),Ln(.285,.615,.755),Ln(1,.885,.63)],light:{uSunC:Ln(1.12,.9,.66),uSkyC:Ln(.4,.42,.56),uGndC:Ln(.46,.24,.16),uRimC:Ln(1,.55,.22),uFogC:ha(gE)},dust:[.8,.29,.12]},{sky:[Ln(.985,.8,.765),Ln(.955,.795,.8),Ln(.825,.79,.86),Ln(.555,.745,.9),Ln(.36,.665,.88),Ln(1,.945,.84)],light:{uSunC:Ln(1.1,.97,.8),uSkyC:Ln(.44,.47,.6),uGndC:Ln(.3,.34,.17),uRimC:Ln(.95,.66,.46),uFogC:ha("#f3cbbd")},dust:[.5,.25,.12]},{sky:[Ln(.975,.62,.66),Ln(.83,.525,.73),Ln(.56,.415,.76),Ln(.34,.335,.69),Ln(.185,.215,.53),Ln(.9,.7,.86)],light:{uSunC:Ln(1,.93,.98),uSkyC:Ln(.46,.46,.76),uGndC:Ln(.27,.27,.34),uRimC:Ln(.85,.66,1),uFogC:ha("#c08fc4")},mist:ha("#d3bfdb"),dust:[.42,.21,.17]},{sky:[Ln(.975,.93,.815),Ln(.9,.915,.87),Ln(.745,.865,.92),Ln(.455,.725,.925),Ln(.255,.59,.88),Ln(1,.965,.84)],light:{uSunC:Ln(1.13,1.02,.82),uSkyC:Ln(.43,.5,.62),uGndC:Ln(.31,.36,.18),uRimC:Ln(.95,.8,.54),uFogC:ha("#dfe5d6")},dust:[.56,.33,.16],dusk:[.36,.26,.34],snow:[Ln(.93,.925,.945),Ln(.89,.905,.94),Ln(.825,.865,.93),Ln(.69,.775,.89),Ln(.56,.675,.84),Ln(.985,.96,.945)]}],ut={uL:{value:new he(...Bn)},uSunDir:{value:kl.clone()},uSunC:{value:Xs[0].light.uSunC.clone()},uSkyC:{value:Xs[0].light.uSkyC.clone()},uGndC:{value:Xs[0].light.uGndC.clone()},uRimC:{value:Xs[0].light.uRimC.clone()},uFogC:{value:Xs[0].light.uFogC.clone()},uTex:{value:null},uDent:{value:null},uBend:{value:0},uHeave:{value:new Ei},uHills:{value:new Jn},uSnow:{value:0},uSoft:{value:null},uTime:{value:0},uAloft:{value:0},uHigh:{value:0},uUnder:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uDusk:{value:Ln(.36,.15,.27)},uMoon:{value:0},uWet:{value:0},uMist:{value:0},uSky:{value:Xs[0].sky}};function xv(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],i=new Float32Array(4096),s=7;for(let a=0;a<4096;a++)s=s*16807%2147483647,i[a]=s/2147483647;let r=(a,u,y)=>i[a*57+u*911+y*1733+a*u%13*71&4095],o=new Float32Array(256*256*4);for(let[a,u]of t)for(let y=0;y<256;y++){let g=y/256*a,d=Math.floor(g),x=(d+1)%a,w=g-d;w=w*w*(3-2*w);for(let A=0;A<256;A++){let f=A/256*a,p=Math.floor(f),_=(p+1)%a,E=f-p;E=E*E*(3-2*E);for(let S=0;S<4;S++){let T=r(p,d,S+a),v=r(_,d,S+a),m=r(p,x,S+a),M=r(_,x,S+a),N=T+(v-T)*E;o[(y*256+A)*4+S]+=u*(N+(m+(M-m)*E-N)*w)}}}for(let a=0;a<o.length;a++)e[a]=Math.max(0,Math.min(255,o[a]*255));let c=new Ar(e,256,256,ir);return c.wrapS=c.wrapT=Oa,c.magFilter=Ji,c.minFilter=Zr,c.generateMipmaps=!0,c.anisotropy=2,c.needsUpdate=!0,c}var Tg=n=>n<0?0:n>1?1:n*n*(3-2*n);function vv(){let t=new Float32Array(262144),i=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,c=(A,f,p)=>{let _=Float32Array.from({length:f*f},o);for(let E=0;E<512;E++){let S=E/512*f,T=S|0,v=(T+1)%f,m=S-T;m=m*m*(3-2*m);for(let M=0;M<512;M++){let N=M/512*f,R=N|0,I=(R+1)%f,B=N-R;B=B*B*(3-2*B);let L=_[T*f+R],D=_[T*f+I],z=_[v*f+R],W=_[v*f+I],O=L+(D-L)*B;A[E*512+M]+=p*(O+(z+(W-z)*B-O)*m-.5)}}};c(i,5,.75),c(i,13,.45),c(t,7,9),c(t,19,2.2);let a=Array.from({length:6},()=>o()*9);for(let A=0;A<120;A++){let f=o()*6.283,p=Math.cos(f),_=Math.sin(f),E=A%9===2,S=E?48+o()*30:24+o()*30,T=E?19+o()*9:S*(.6+o()*.3),v=Math.floor(o()*512),m=Math.floor(o()*512),M=2.3+o()*2.4,N=(o()-.5)*2.6,R=o()*9,I=A%11===3,B=Math.ceil(S*1.35),L=t[m*512+v];for(let D=-B;D<=B;D++)for(let z=-B;z<=B;z++){let W=(z*p+D*_)/S,O=(D*p-z*_)/T,se=1+.1*Math.sin(Math.atan2(O,W)*2+R)+.06*Math.sin(Math.atan2(O,W)*3+R*2),U=Math.sqrt(W*W+O*O)/se;if(U>1.34)continue;let F=(m+D&511)*512+(v+z&511),H=Tg((1.12-U)/.62)*.82,Z=Math.exp(-(U-1.06)*(U-1.06)*26);t[F]+=(L-M*(1-U*U*.8)+N*W-t[F])*H+.42*Z,I&&U<.7&&(t[F]+=.17*Tg((.7-U)/.4)*Math.sin(D*1.15+5*Math.exp(-z*z/160)+Math.sin(z*.2+a[A%6])*1.4)*Tg(.5+.7*Math.sin(z*.31+R)+.6*Math.sin(D*.23+R*2)))}}for(let A=0;A<16;A++){let f=o()*512,p=o()*512,_=o()*6.283,E=(o()-.5)*.12,S=7+o()*16;for(let T=0;T<S;T++){_+=E,f+=Math.cos(_),p+=Math.sin(_);let v=Math.sin((T+.5)/S*Math.PI);for(let m=-4;m<=4;m++)for(let M=-4;M<=4;M++){let N=Math.round(f)+M-f,R=Math.round(p)+m-p,I=N*N+R*R;t[(Math.round(p)+m&511)*512+(Math.round(f)+M&511)]-=.16*v*Math.exp(-I/2.6)}}}c(t,59,.4),c(t,101,.16);let u=A=>A/(1+Math.abs(A)*1.7),y=A=>Math.max(0,Math.min(255,Math.round(A*255)));for(let A=0;A<512;A++)for(let f=0;f<512;f++){let p=A*512+f,_=t[A*512+(f+1&511)]-t[A*512+(f-1&511)],E=t[(A+1&511)*512+f]-t[(A-1&511)*512+f];s[p*4]=y(.5+u(_*.44)),s[p*4+1]=y(.5+u(E*.44)),s[p*4+2]=y(.55+t[p]*.045),s[p*4+3]=y(.5+i[p])}let g=new Ar(s,512,512,ir);g.wrapS=g.wrapT=Oa,g.magFilter=Ji,g.minFilter=Zr,g.generateMipmaps=!0,g.anisotropy=2,g.needsUpdate=!0;let d=512/4,x=new Uint8Array(d*d*4);for(let A=0;A<d;A++)for(let f=0;f<d;f++)for(let p=0;p<4;p++){let _=0;for(let E=-2;E<6;E++)for(let S=-2;S<6;S++)_+=s[((A*4+E&511)*512+(f*4+S&511))*4+p];x[(A*d+f)*4+p]=Math.round(_/64)}let w=new Ar(x,d,d,ir);return w.wrapS=w.wrapT=Oa,w.magFilter=w.minFilter=Ji,w.needsUpdate=!0,ut.uSoft.value=w,g}var _v=25,H0=36e-5,bv=n=>ut.uAloft.value?2*Math.sqrt(Math.max(1,n)*ut.uBend.value):0,Ag=(n,e,t)=>ut.uBend.value*Math.max(0,Math.hypot(n-t.x,e-t.z)-_v)**2,Ja=44,wv=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${Ja}.0, d)); }`,Sv=12*Math.PI/480,Th=n=>{let e=ut.uHeave.value;return e.x*(.5-.5*Math.cos(n*Sv+e.y))},Rg=(n,e,t)=>Th(e)+(ut.uHills.value.x?qs(n,e):0)-ut.uHeave.value.z*Math.min(50,Math.max(0,Math.abs(n-t.x)-14))**2,Ah=(n,e,t)=>Rg(n,e,t)-Ag(n,e,t),V0=`uniform float uBend, uAloft; uniform vec4 uHeave; ${gv}
#ifdef HIGH
attribute float high;
#endif
vec3 bend(vec3 w, float hang) {
  vec2 q = w.xz - cameraPosition.xz; float r = length(q), d = max(r - ${_v}.0, 0.0), e = clamp(abs(q.x) - 14.0, 0.0, 50.0);
  #ifndef STIFF
    float up = hang > 0.5 ? 8.4 : clamp(w.y - 1.2, 0.0, 9.0);
    if (uHills.x > 0.5) { if (uHeave.w != 0.0) {
      #ifdef HIGH
        float y = high * 16.0; /* worked out beforehand: summing the hills again for every dot of every flower was most of the farm's work */
      #elif defined(BAKED)
        float y = w.y - hill(w.xz);
      #else
        float y = w.y;
      #endif
      up = clamp(y - 0.25, 0.0, 9.0); up += min(up, 1.1) * 1.3; } } /* flowers nod as well */
    w.z += uHeave.w * 0.11 * (up + hang * 1.5 * max(9.4 - w.y, 0.0)); w.y -= abs(uHeave.w) * up * 0.03;
  #endif
  #ifndef BAKED
    if (uHills.x > 0.5 && uAloft < 0.5) w.y += hill(w.xz);
  #endif
  w.y += (1.0 - uAloft) * uHeave.x * (0.5 - 0.5 * cos(w.z * ${Sv.toFixed(8)} + uHeave.y)) * (1.0 - smoothstep(170.0, 235.0, r)) - uBend * d * d - (1.0 - uAloft) * uHeave.z * e * e; return w;
}
vec3 bend(vec3 w) { return bend(w, 0.0); }
`,yE=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${wv}
invariant gl_Position; // so pieces drawn in different ways still meet exactly, with no pinholes between them
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef COAT
attribute vec2 coat; varying vec2 vW;
#endif
#ifdef NECK
uniform vec3 uP[4];
#endif
${V0}
void main() {
  mat4 m = modelMatrix; vec3 pos = position, nor = nrm.xyz;
  #ifdef NECK // wrap a straight 8 metre tube around a curve
    float t = clamp(position.y / 8.0, 0.0, 1.0), k = 1.0 - t;
    vec3 mid = uP[0] * (k * k * k) + uP[1] * (3.0 * k * k * t) + uP[2] * (3.0 * k * t * t) + uP[3] * (t * t * t);
    vec3 along = normalize((uP[1] - uP[0]) * (k * k) + (uP[2] - uP[1]) * (2.0 * k * t) + (uP[3] - uP[2]) * (t * t));
    vec3 side = normalize(vec3(1.0, 0.0, 0.0) - along * along.x), back = cross(side, along);
    pos = mid + side * position.x + back * position.z + along * (position.y - t * 8.0);
    nor = side * nrm.x + along * nrm.y + back * nrm.z;
  #endif
  #ifdef USE_INSTANCING
    m = m * instanceMatrix;
  #endif
  vec4 w = m * vec4(pos, 1.0);
  #ifdef FOAM
    w.x += 0.5 * sin(uTime * 0.45 + w.z * 0.7); w.y += 0.03 * sin(uTime * 1.3 + w.x * 0.5);
  #endif
  vN = normalize(mat3(m) * nor);
  vC = col.rgb * col.rgb * uTint;
  #ifndef UP
    w.xyz = bend(w.xyz, nrm.w < 0.0 ? 1.0 : 0.0);
  #endif
  vV = cameraPosition - w.xyz;
  #ifdef BACKDROP
    float fog = max(uHaze + 0.22 * uStorm, uMist);
  #else
    float fog = smoothstep(60.0, 260.0, length(vV)) * (0.10 + 0.34 * uStorm); fog = max(fog, murk(length(vV))); // hardly any haze: clay keeps its colour however far away it is
  #endif
  vS = vec3(col.a, abs(nrm.w), fog); /* less than nothing marks a vine */
  #ifdef GROUND
    vUv = w.xz * 0.05; // (bending leaves x and z alone)
  #else
    vUv = vec2(position.x - position.z * 0.3, position.y - position.z * 0.9) * uFreq; // laid on from above and behind, where it is seen from, so dents stay round
    #ifdef BACKDROP
      vUv += modelMatrix[0].xz * 3.7; // different dents in every slice
    #endif
  #endif
  #ifdef ROUND
    vO = position; vM = nrm.xyz;
  #endif
  #ifdef COAT
    vW = coat;
  #endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`,xE=`
uniform sampler2D uTex, uDent; uniform vec3 uL, uSunDir, uSunC, uSkyC, uGndC, uRimC, uFogC; uniform float uLump, uGlow, uTime, uFreq, uWet, uSnow; uniform mat4 modelMatrix;
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef COAT // a ride with a coat that can be painted, see coat.js
uniform vec3 uCoat, uClimb, uWrap; uniform float uBare, uTrim; uniform vec4 uShape, uAt, uRows; varying vec2 vW;
#endif
#ifdef PAINT // patterns pressed into the ute's panels: 1 rainbow, 2 flames, 3 spots, 4 gold
uniform float uKind;
vec3 seam; // the soft groove where two colours of clay meet, and which way it leans
float lick(float v, float h, float n, float seed) { // how far a row of flames reaches, at height v
  float a = v * n + seed + 0.10 * sin(h * 5.0 + seed), i = floor(a), f = abs(fract(a) - 0.5) * 2.0, l = 0.62 + 0.38 * sin(i * 2.4 + seed * 1.7);
  return l * pow(1.0 - f, 1.5);
}
vec3 pattern(vec3 plain) {
  vec3 n = abs(normalize(vM)); vec3 p = vO; seam = vec3(1.0, 0.0, 0.0);
  #ifdef COAT
    p = vO * uAt.w + uAt.xyz;
  #endif
  if (uKind < 0.5 || uKind > 3.5) return plain;
  if (uKind < 1.5) {
    float u = (n.z > 0.75 ? 2.3 - 1.05 * length(vec2(p.x * 0.72, p.y - 0.2)) : 2.52 - p.y + abs(p.x) * 0.9 - 0.9) + 0.022 * sin(p.z * 3.1) + 0.015 * sin(p.x * 5.0 + p.z * 1.3);
    float a = u * 4.1, i = floor(a), f = fract(a), w = max(fwidth(a), 0.001); i = mod(i, 6.0);
    vec3 c0 = i < 0.5 ? vec3(0.80, 0.045, 0.03) : i < 1.5 ? vec3(0.92, 0.27, 0.02) : i < 2.5 ? vec3(0.95, 0.58, 0.03) : i < 3.5 ? vec3(0.12, 0.42, 0.07) : i < 4.5 ? vec3(0.05, 0.25, 0.72) : vec3(0.29, 0.12, 0.62);
    float e = min(f, 1.0 - f); seam = vec3(mix(0.62, 1.0, smoothstep(0.0, 0.10 + w, e)), (f < 0.5 ? 1.0 : -1.0) * (1.0 - smoothstep(0.0, 0.16, e)), 0.0); return c0;
  }
  if (uKind < 2.5) {
    float side = step(0.6, n.z), top = step(0.72, n.y); float v = mix(mix(p.y, p.x, top), p.x, side);
    float from = p.z < 0.08 ? -2.8 : 0.08, len = p.z < 0.08 ? 2.75 : 2.5; float h = mix((p.z - from) / len, (p.y - 0.95) / (p.z < 0.08 ? 1.35 : 0.62), side);
    #ifdef COAT
      h = mix((p.z - uShape.x) / uShape.y, (p.y - uShape.z) / uShape.w, side);
      if (uRows.z > 0.0) { v = p.y - abs(p.x); h = p.z < uRows.x ? (p.z - uShape.x) / uRows.z : p.z < uRows.y ? (p.z - uRows.x) / uRows.z : (p.z - uRows.y) / uRows.w; } // a few rows of them, one behind the other, over the top and down the sides without a break
      if (uClimb.y > 0.0) { h = (p.y - uClimb.x) / uClimb.y; v = uWrap.z > 0.0 ? (atan(vO.x, uWrap.x + uWrap.y * vO.y - vO.z) * 0.159155 * uClimb.z - 0.3) / 3.6 : (p.z - abs(p.x) * 0.6) * uClimb.z; } // up from the ground instead, and all the way round, for something with legs
    #endif
    float k1 = 0.30 + 0.62 * lick(v, h * 3.0, 3.6, 0.3) - h, k2 = 0.16 + 0.60 * lick(v, h * 3.0, 3.6, 0.3) - h * 1.12, k3 = 0.02 + 0.55 * lick(v, h * 3.0, 3.6, 0.3) - h * 1.25;
    float w1 = fwidth(k1), w2 = fwidth(k2), w3 = fwidth(k3); vec3 c = mix(plain, vec3(0.83, 0.09, 0.02), smoothstep(-w1, w1, k1)); c = mix(c, vec3(0.97, 0.36, 0.02), smoothstep(-w2, w2, k2)); c = mix(c, vec3(1.0, 0.72, 0.09), smoothstep(-w3, w3, k3));
    seam = vec3(mix(0.7, 1.0, smoothstep(0.0, 0.035 + w1, abs(k1))), 0.0, 0.0); return c;
  }
  vec3 q = vec3(p.x * 0.8 + p.z * 0.6, p.y * 0.94 + p.x * 0.34, p.z * 0.8 - p.x * 0.6) * 2.55, cell = floor(q), r = fract(sin(vec3(dot(cell, vec3(12.7, 31.1, 7.4)), dot(cell, vec3(26.9, 18.3, 24.6)), dot(cell, vec3(11.3, 27.2, 12.4)))) * 437.5453);
  float d = length(fract(q) - 0.5 - (r - 0.5) * 0.22) - 0.30 - 0.09 * r.x, w = max(fwidth(d), 0.001); seam = vec3(mix(0.72, 1.0, smoothstep(0.0, 0.05 + w, abs(d))), 0.0, 0.0);
  return mix(plain, vec3(0.075, 0.27, 0.045), smoothstep(w, -w, d));
}
#endif
#ifdef MELT
uniform vec3 uMelt; // how far from the camera the change begins and ends, and 1 for the copy that's going, 0 for the one that's coming
#endif
void main() {
  #ifdef MELT
  float melt = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715)))); // one shape melts into another: this one shows in some dots, the other in the rest
  if ((melt < (abs(vV.z) - uMelt.x) / (uMelt.y - uMelt.x)) == (uMelt.z > 0.5)) discard;
  #endif
  vec3 base = clamp(vC, 0.0, 1.2), lit = clamp(vS, 0.0, 1.0); // (and centroid, above) at the edge of a triangle the chip would otherwise guess past its end, which made white specks
  #ifdef PAINT
    #ifdef COAT
      if (uBare < 0.5) { vec3 fresh = pattern(uCoat) * seam.x * (vW.y * 2.0); base = mix(base, clamp(fresh, 0.0, 1.2), uTrim < 0.5 ? vW.x : uKind > 1.5 && uKind < 2.5 ? smoothstep(0.0, 0.4, vW.x) : smoothstep(0.5, 1.0, vW.x)); }
    #else
    base = pattern(base) * seam.x;
    #endif
  #endif
  #ifdef GROUND
    vec4 t1 = texture2D(uDent, vUv), t2 = texture2D(uDent, vUv * 3.0);
    vec2 g = (0.5 - t1.xy) * 1.2 + (0.5 - t2.xy) * 1.1; vec3 b = vec3(g.x, 0.0, g.y) * 2.0;
    base *= (0.84 + 0.32 * t1.a) * (0.87 + 0.26 * t2.z);
    #ifdef TRACKS // chunky tyre marks along the wheel ruts, which fade out before they get thinner than a dot
      vec2 p = vUv * 20.0; float rut = clamp((1.0 - lit.y) * 5.0, 0.0, 1.0), h = p.y * 9.0 + abs(fract(p.x * 1.6 + 0.8 * t1.a) - 0.5) * 4.5 + 1.5 * t1.a, fine = rut * (1.0 - smoothstep(0.8, 2.2, fwidth(h))), bar = smoothstep(-0.25, 0.45, sin(h));
      base *= 1.0 - (0.10 * rut + 0.15 * bar * fine); b.z += cos(h) * fine * 0.55; lit.y = 1.0;
    #endif
    #ifdef WATER // two blues of clay, smeared together along the river
      vec2 p = vUv * 20.0; vec4 s1 = texture2D(uDent, vec2(p.x * 0.013 + uTime * 0.004, p.y * 0.075)); float swirl = smoothstep(0.30, 0.72, s1.a + (t2.a - 0.5) * 0.35);
      base = mix(vec3(0.020, 0.165, 0.43), vec3(0.075, 0.37, 0.66), swirl) * (0.80 + 0.40 * s1.z); b += vec3(0.5 - s1.x, 0.0, 0.5 - s1.y) * vec3(2.0, 0.0, 5.0);
    #endif
  #else
    #ifdef ROUND // dents pressed in from the side, the top and the front, for things that turn and are seen from all around
      vec3 q = vM * vM; q *= q; q /= q.x + q.y + q.z + 1e-5; vec3 o = vO * uFreq;
      vec4 tx = texture2D(uDent, o.zy), ty = texture2D(uDent, o.xz + 0.37), tz = texture2D(uDent, o.xy + 0.71), t = tx * q.x + ty * q.y + tz * q.z;
      vec3 b = mat3(modelMatrix) * (vec3(0.0, 0.5 - tx.y, 0.5 - tx.x) * q.x + vec3(0.5 - ty.x, 0.0, 0.5 - ty.y) * q.y + vec3(0.5 - tz.x, 0.5 - tz.y, 0.0) * q.z) * 2.0;
    #else
      vec4 t = texture2D(uDent, vUv); vec2 g = 1.0 - 2.0 * t.xy; vec3 b = vec3(g.x, g.y, -0.3 * g.x - 0.9 * g.y);
      #ifdef BACKDROP
        b = mat3(modelMatrix) * b;
      #endif
    #endif
    base *= (0.88 + 0.24 * t.z) * (0.93 + 0.14 * t.a);
    #ifdef FOAM
      base = mix(base, vec3(0.045, 0.265, 0.55), smoothstep(40.0, 105.0, length(vV)));
    #endif
  #endif
  vec3 N = normalize(vN + b * uLump);
  #ifdef SNOWY // a thick white blanket on whatever faces the sky
  if (uSnow > 0.0) {
    #ifdef GROUND
      float bare = smoothstep(-0.01, 0.05, base.r - base.g), lie = uSnow * smoothstep(0.02, 0.30, t2.z + 0.55 * t1.a - 0.42 * bare - 0.25); /* thinner on the road, where it's been driven on */
      #ifdef TRACKS
        lie *= 1.0 - 0.80 * rut;
      #endif
    #else
      float lie = uSnow * smoothstep(0.30, 0.56, normalize(vN).y + (t.z - 0.55) * 0.55);
    #endif
    base = mix(base, vec3(0.80, 0.86, 0.95) * (0.86 + 0.24 * (
    #ifdef GROUND
      t2.z
    #else
      t.z
    #endif
    )), lie);
  }
  #endif
  vec3 V = normalize(vV);
  vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0) * lit.y; // light sinks a little way into clay, so its shady edge glows warm
  vec3 c = base * (uSunC * sun + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) * lit.x + uGlow);
  float f = 1.0 - max(dot(N, V), 0.0);
  #ifndef GROUND
    c += uRimC * (f * f * f * 0.34 * lit.x * clamp(dot(N, uSunDir) + 0.35, 0.0, 1.0));
    float h = max(dot(N, normalize(uL + V)), 0.0); h *= h; h *= h; h *= h; h *= h;
    c += uSunC * (h * 0.10 * lit.y);
    #ifdef PAINT // gold shines
      #ifdef COAT
      if (uKind > 3.5 && vW.x > 0.5) {
      #else
      if (uKind > 3.5) {
      #endif
 float g = max(dot(N, normalize(uL + V)), 0.0); g *= g; g *= g; c = c * 0.92 + vec3(1.0, 0.72, 0.25) * (0.22 * g * lit.y + 0.16 * smoothstep(0.35, 0.95, N.y) + 0.30 * f * f * lit.x); }
    #endif
  #endif
  #ifdef GROUND
    c += (uSkyC + uFogC * 0.5) * (uWet * lit.x * (0.01 + 0.13 * f * f * f * f) * smoothstep(0.35, 0.85, t1.z)); // wet ground catches the sky, mostly on its high spots
  #endif
  c = mix(c, uFogC, lit.z);
  gl_FragColor = vec4(sqrt(max(c, 0.0)), 1.0);
}`,vE={value:0};function St({tint:n=[1,1,1],lump:e=.5,freq:t=.62,glow:i=0,ground:s=!1,water:r=!1,neck:o=null,paint:c=!1,coat:a=!1,round:u=c,backdrop:y=!1,up:g=!1,haze:d=.3,tracks:x=!1,foam:w=!1,melt:A=!1,baked:f=!1,stiff:p=!1,snowy:_=!1,high:E=!1,rider:S=!1}={}){let T=new ns({vertexShader:yE,fragmentShader:xE,defines:{},uniforms:{...ut,uAloft:S?ut.uAloft:vE,uTint:{value:new he(...n)},uLump:{value:e},uFreq:{value:t},uGlow:{value:i},uHaze:{value:d}}});return(s||r)&&(T.defines.GROUND=1),r&&(T.defines.WATER=1),o&&(T.defines.NECK=1,T.uniforms.uP={value:o}),(c||a)&&(T.defines.PAINT=1,T.uniforms.uKind={value:0}),a&&(T.defines.COAT=1),u&&(T.defines.ROUND=1),y&&(T.defines.BACKDROP=1),g&&(T.defines.UP=1),x&&(T.defines.TRACKS=1),w&&(T.defines.FOAM=1),f&&(T.defines.BAKED=1),p&&(T.defines.STIFF=1),_&&(T.defines.SNOWY=1),E&&(T.defines.HIGH=1),A&&(T.defines.MELT=1,T.uniforms.uMelt={value:new he(...A)}),T}function fi(n,e=.62,t=!1){return new ns({defines:t?{BAKED:1,STIFF:1}:{},blending:Vd,blendSrc:ah,blendDst:Gd,blendSrcAlpha:ah,blendDstAlpha:Wd,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:n},k:{value:e},uShade:ut.uShade,uDusk:ut.uDusk,uBend:ut.uBend,uHeave:ut.uHeave,uHills:ut.uHills,uMist:ut.uMist},vertexShader:`varying vec3 vT; ${V0} ${wv}
    void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); if (uHills.x > 0.5) { vec3 c = cameraPosition - w.xyz; float l = length(c); w.xyz += c * min(0.5, (0.25 + 0.035 * l) / l); } /* among hills a shadow can be hidden behind one, so its depth counts, but it's held a little towards you, clear of the grass */ gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; uniform vec3 uDusk; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), uDusk, texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function Mv(){let n=new wt(new th(1,48,24,0,Math.PI*2,0,Math.PI*.72),new ns({side:Ds,depthWrite:!1,uniforms:{uSoft:ut.uSoft,uSunDir:ut.uSunDir,uFogC:ut.uFogC,uStorm:ut.uStorm,uFlash:ut.uFlash,uMist:ut.uMist,uSky:ut.uSky,uMoon:ut.uMoon,uUnder:ut.uUnder},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
      vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; varying vec2 vT; uniform vec3 uSunDir, uFogC; uniform float uStorm, uFlash, uMist, uMoon, uUnder; uniform vec3 uSky[6]; uniform sampler2D uSoft;
      void main(){
        vec3 d = vD; vec4 t = texture2D(uSoft, vT);
        float y = max(d.y + uUnder + (t.a - 0.5) * 0.026 + (t.z - 0.55) * 0.012, 0.0);
        vec3 c = mix(uSky[0], uSky[1], smoothstep(0.0, 0.07, y));
        c = mix(c, uSky[2], smoothstep(0.05, 0.14, y));
        c = mix(c, uSky[3], smoothstep(0.115, 0.215, y));
        c = mix(c, uSky[4], smoothstep(0.20, 0.40, y));
        float s = 0.5 + 0.5 * dot(d, uSunDir); s *= s; s *= s * s; c = mix(c, uSky[5], s * (1.0 - 0.62 * smoothstep(0.02, 0.55, y))); // no sun, just a warm glow painted on the side the light comes from
        float w = 2.0 - 2.0 * dot(normalize(vD), uSunDir); c = mix(c, vec3(1.0, 0.88, 0.84), uMoon * (0.46 * exp(-w / 0.014) + 0.40 * exp(-w / 0.050)) * (0.90 + 0.25 * t.z)); // moonlight
        c = mix(c, mix(sqrt(uFogC), vec3(0.36, 0.39, 0.49), smoothstep(0.0, 0.30, y)), uStorm * 0.94) + uFlash * vec3(0.20, 0.19, 0.24); // clouds over; lightning glows softly
        c = mix(c, sqrt(uFogC) * (1.0 + smoothstep(0.03, 0.30, y) * (0.09 * s - 0.09 + (t.a - 0.5) * 0.20)), uMist); float still = 1.0 - uMist * (1.0 - smoothstep(0.10, 0.35, y)); // no brush marks low down in fog, where the land melts into it
        c *= 1.0 + (dot(vec2(0.5) - t.xy, vec2(-0.5, 0.86)) * 0.11 + (t.z - 0.55) * 0.05) * still;
        gl_FragColor = vec4(c, 1.0);
      }`}));return n.frustumCulled=!1,n.renderOrder=-10,n}function Rh(n){let e=new Uint32Array(n,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e))),i=4+e,s={};for(let r in t){if(r==="_spots")continue;let o=t[r],c=new Int16Array(n,i+o.p,o.n*4),a=new Float32Array(o.n*3),u=o.s/32767;for(let y=0;y<o.n;y++)a[y*3]=c[y*4]*u,a[y*3+1]=c[y*4+1]*u,a[y*3+2]=c[y*4+2]*u;s[r]={n:o.n,pos:a,nrm:new Int8Array(n,i+o.r,o.n*4),col:new Uint8Array(n,i+o.c,o.n*4),idx:new Uint16Array(n,i+o.i,o.t)}}return s}function jt(n){let e=new Hi;return e.setAttribute("position",new mi(n.pos,3)),e.setAttribute("nrm",new mi(n.nrm,4,!0)),e.setAttribute("col",new mi(n.col,4,!0)),n.high&&e.setAttribute("high",new mi(n.high,1,!0)),e.setIndex(new mi(n.idx,1)),e.computeBoundingSphere(),e}function Vi(n){let e=0,t=0;for(let o of n)e+=o.m.n,t+=o.m.idx.length;let i={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)};n.some(o=>o.foot!==void 0)&&(i.high=new Uint16Array(e));let s=0,r=0;for(let{m:o,x:c=0,y:a=0,z:u=0,s:y=1,r:g=0,tint:d=1,foot:x=0}of n){let w=Math.cos(g)*y,A=Math.sin(g)*y,f=Math.cos(g),p=Math.sin(g);for(let _=0;_<o.n;_++){let E=s+_,S=o.pos[_*3],T=o.pos[_*3+2],v=o.nrm[_*4],m=o.nrm[_*4+2];i.pos[E*3]=S*w+T*A+c,i.pos[E*3+1]=o.pos[_*3+1]*y+a,i.pos[E*3+2]=T*w-S*A+u,i.high&&(i.high[E]=Math.max(0,Math.min(1,(i.pos[E*3+1]-x)/16))*65535),i.nrm[E*4]=v*f+m*p,i.nrm[E*4+1]=o.nrm[_*4+1],i.nrm[E*4+2]=m*f-v*p,i.nrm[E*4+3]=o.nrm[_*4+3];for(let M=0;M<3;M++)i.col[E*4+M]=Math.min(255,o.col[_*4+M]*d);i.col[E*4+3]=o.col[_*4+3]}for(let _=0;_<o.idx.length;_++)i.idx[r+_]=o.idx[_]+s;s+=o.n,r+=o.idx.length}return i}function W0(n){let e=n.slice().sort((a,u)=>(u.key??u.z??0)-(a.key??a.z??0)),t=Vi(e),i=e.length,s={z0:new Float32Array(i),z1:new Float32Array(i),x0:new Float32Array(i),x1:new Float32Array(i),at:new Uint32Array(i+1)},r=0,o=0;e.forEach(({m:a},u)=>{let y=1e9,g=-1e9,d=1e9,x=-1e9;for(let w=r;w<r+a.n;w++){let A=t.pos[w*3],f=t.pos[w*3+2];f<y&&(y=f),f>g&&(g=f),A<d&&(d=A),A>x&&(x=A)}s.x0[u]=d,s.x1[u]=x,s.z0[u]=y,s.z1[u]=g,r+=a.n,s.at[u+1]=o+=a.idx.length});let c=jt(t);return c.marks=s,c}function G0(n,e=3){let t=n.idx.length/3,i=new Int16Array(t),s=new Float32Array(t),r=1e9,o=-1e9;for(let d=0;d<t;d++){let[x,w,A]=[0,1,2].map(f=>n.pos[n.idx[d*3+f]*3+2]);s[d]=Math.min(x,w,A),i[d]=Math.floor(-Math.max(x,w,A)/e),r=Math.min(r,i[d]),o=Math.max(o,i[d])}let c=o-r+1,a={z0:new Float32Array(c).fill(1e9),z1:new Float32Array(c),at:new Uint32Array(c+1)},u=new n.idx.constructor(n.idx.length);for(let d=0;d<t;d++)a.at[i[d]-r+1]+=3;for(let d=0;d<c;d++)a.at[d+1]+=a.at[d];let y=a.at.slice();for(let d=0;d<t;d++){let x=i[d]-r;u.set(n.idx.subarray(d*3,d*3+3),y[x]),y[x]+=3,a.z0[x]=Math.min(a.z0[x],s[d])}for(let d=0;d<c;d++)a.z1[d]=-(d+r)*e;let g=jt({...n,idx:u});return g.marks=a,g}var po=[0,0],Eh=({z0:n,z1:e},t,i,s=0,r=n.length)=>{for(;s<r&&(n[s]>i||e[s]<t);)s++;for(;r>s&&(n[r-1]>i||e[r-1]<t);)r--;return po[0]=s,po[1]=r,r>s},yv=({x0:n,x1:e,z0:t,z1:i},s,r,o)=>{for(let[c,a,u]of o)if(c*(c>0?e[s]:n[s])+a*((a>0?i[s]:t[s])+r)+u<-2.5)return!1;return!0},_E=(n,e,{sides:t})=>{let[i,s]=po;for(;i<s&&!yv(n,i,e,t);)i++;for(;s>i&&!yv(n,s-1,e,t);)s--;return po[0]=i,po[1]=s,s>i},Fo=new he,B0=new he;function Ev(n,e,t){let i=n.position.z,s=i,r=i;n.updateMatrixWorld(),n.getWorldDirection(B0);for(let a of[-1,1])for(let u of[-1,1]){Fo.set(a,u,.5).unproject(n).sub(n.position);let y=i+Fo.z*e/Fo.dot(B0);s=Math.min(s,y),r=Math.max(r,y)}t.lo=s-3,t.hi=r+3,t.z=i;let{x:o,y:c}=n.position;for(let a of[0,1]){let u=0,y=0,g=-1e9;for(let x of[-1,1]){Fo.set(a?1:-1,x,.5).unproject(n).sub(n.position);let w=Math.hypot(Fo.x,Fo.z),A=(a?Fo.z:-Fo.z)/w,f=(a?-Fo.x:Fo.x)/w,p=A*B0.x+f*B0.z;p>g&&(g=p,u=A,y=f)}let d=t.sides[a];d[0]=u,d[1]=y,d[2]=-(u*o+y*i)}return t}function Tv(n,e,{lo:t,hi:i}){if(Eh(n.geometry.marks,t-e,i-e)){let{at:s}=n.geometry.marks;n.geometry.setDrawRange(s[po[0]],s[po[1]]-s[po[0]]),n.visible=!0}else n.visible=!1}function q0(n,e,t,i,s,r,o,c){let a=n.geometry,u=a.marks,y=t.z-e,g=Math.max(t.lo-e,s&&!i?y+s:y-r),d=Math.min(t.hi-e,s&&i?y-s:y+r);if(!Eh(u,g,d)||!_E(u,e,t)){n.visible=!1;return}let[x,w]=po,A=w,f=w,p=w,_=w;o&&Eh(u,i?y-o[1]:-1e9,i?1e9:y+o[1],x,w)&&([A,f]=po),c&&(i?Eh(u,-1e9,y-c[0],x,w):Eh(u,y+c[0],1e9,x,w))&&([p,_]=po);let E=n.pool||=Array.from({length:5},()=>({start:0,count:0,materialIndex:0})),S=a.groups,T=0,v=x;for(S.length=0;v<w&&T<5;){let m=v>=A&&v<f,M=!m&&v>=p&&v<_,N=m?1:M?n.material.length>2?2:1:0,R=w;for(let B of[A,f,p,_])B>v&&B<R&&(R=B);let I=E[T];T&&E[T-1].materialIndex===N?E[T-1].count+=u.at[R]-u.at[v]:(I.start=u.at[v],I.count=u.at[R]-u.at[v],I.materialIndex=N,S.push(I),T++),v=R}n.visible=!0}var bn=480,qt=60,oi=4.7,dr=450,Rv=8,Ul=205,ja=275,Pr=160,rr=62,Av=(n,e)=>(n=(n%bn+bn)%bn,Math.abs(n-dr)<17||Math.abs(n-rr)<5&&Math.abs(e)<17||Math.abs(n-Ul)<17&&Math.abs(e)<24||Math.abs(n-ja)<14&&e>2&&e<15||Math.abs(n-Pr)<14&&Math.abs(e)<9),fa=Math.PI*2/bn,Cv=[[[15,1,0],[6,3,1]],[[9,2,.6],[4.5,3,2.4]],[[12,2,.5236],[4,5,.5236]],fr],[Za,Ka]=Cv[0],mo=n=>{[Za,Ka]=Cv[n]},Mn=n=>Za[0]*Math.sin(Za[1]*fa*n+Za[2])+Ka[0]*Math.sin(Ka[1]*fa*n+Ka[2])+(pt.m?pt.m*ti(n+pt.shift):0),Ys=n=>Za[0]*Za[1]*fa*Math.cos(Za[1]*fa*n+Za[2])+Ka[0]*Ka[1]*fa*Math.cos(Ka[1]*fa*n+Ka[2])+(pt.m?pt.m*(ti(n+pt.shift+.5)-ti(n+pt.shift-.5)):0),cs=n=>()=>(n=n*16807%2147483647,n/2147483647),eu=(n,e)=>.22*Math.sin(fa*17*n+e)+.14*Math.sin(fa*41*n+e*2.3)+.075*Math.sin(fa*97*n+e*5.1),ni=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),Lg=ni("#ff9d5c"),Iv=ni("#c45f40"),bE=ni("#ad4f36"),wE=ni("#db7a50"),SE=[Lg,Iv,bE,wE],Dg=([n,e,t,i])=>[[-oi-.16,0,.15,n,1],[-oi-.03,.02,1.1,n,1],[-oi,.05,1.5,i,1],[-oi+.14,.13,.55,i,1],[-oi+.36,.15,-.1,e,1],[-oi+.68,.07,-.32,e,1],[-oi+1.15,0,-.04,e,1],[-1.62,.02,.1,e],[-1.42,.02,-.55,e,0,.3],[-1.28,0,-.2,t,0,1],[-.68,0,.2,t,0,1],[-.54,.02,.55,e,0,.3],[-.34,.02,-.1,e],[.34,.02,.1,e],[.54,.02,-.55,e,0,.3],[.68,0,-.2,t,0,1],[1.28,0,.2,t,0,1],[1.42,.02,.55,e,0,.3],[1.62,.02,-.1,e],[oi-1.15,0,.04,e,2],[oi-.68,.07,.32,e,2],[oi-.36,.15,.1,e,2],[oi-.14,.13,-.55,i,2],[oi,.05,-1.5,i,2],[oi+.03,.02,-1.1,n,2],[oi+.16,0,-.15,n,2]];function Ch(n,e,t=SE,i=!0,s=[75,52,32,14]){let r=t[0],o=[...s.map(x=>[-x,0,0,r]),...Dg(t),...s.slice().reverse().map(x=>[x,0,0,r])],c=(e+1)*o.length,a=new Float32Array(c*3),u=new Int8Array(c*4),y=new Uint8Array(c*4),g=[],d=0;for(let x=0;x<=e;x++)for(let w=0;w<o.length;w++,d++){let A=n*qt+x/e*qt,[f,p,_,E,S,T=0]=o[w],v=i?Math.min(1,Math.max(0,(Math.abs((A%bn+bn)%bn-dr)-9.6)/3)):1,m=p*v,M=_*v;a.set([Mn(A)+f+(S?eu(A,S):0),m,-x/e*qt],d*3);let N=Math.hypot(M,1);if(u.set([-M/N*127,127/N,0,127-32*T],d*4),y.set([E[0],E[1],E[2],255],d*4),x<e&&w<o.length-1){let R=d,I=d+o.length;g.push(R,R+1,I,I,R+1,I+1)}}return{n:c,pos:a,nrm:u,col:y,idx:new Uint16Array(g)}}function Ih(){let i=bn/.25,s=new Uint8Array(93*i),r=(o,c)=>c<-46||c>46?0:s[(o%i+i)%i*93+c+46];return{press(o,c){let a=o.attributes.position.array,u=o.index.array;for(let y=0;y<u.length;y+=3){let g=u[y]*3,d=u[y+1]*3,x=u[y+2]*3,w=a[g+1],A=a[d+1],f=a[x+1];if(Math.max(w,A,f)<.012)continue;let p=a[g],_=a[d],E=a[x],S=-a[g+2],T=-a[d+2],v=-a[x+2],m=(T-v)*(p-E)+(E-_)*(S-v);if(!(Math.abs(m)<1e-9))for(let M=Math.ceil(Math.min(S,T,v)/.25);M<=Math.max(S,T,v)/.25;M++){let N=M*.25,R=Mn(c*qt+N);for(let I=Math.max(-46,Math.ceil((Math.min(p,_,E)-R)/.25));I<=Math.min(46,(Math.max(p,_,E)-R)/.25);I++){let B=R+I*.25,L=((T-v)*(B-E)+(E-_)*(N-v))/m,D=((v-S)*(B-E)+(p-E)*(N-v))/m;if(L<-.001||D<-.001||L+D>1.001)continue;let z=Math.round((L*w+D*A+(1-L-D)*f)*500),W=((M+c*qt/.25)%i+i)%i*93+I+46;z>s[W]&&(s[W]=Math.min(255,z))}}}},at(o,c){let a=o/.25,u=c/.25,y=Math.floor(a),g=Math.floor(u),d=a-y,x=u-g;return((r(y,g)*(1-x)+r(y,g+1)*x)*(1-d)+(r(y+1,g)*(1-x)+r(y+1,g+1)*x)*d)/500}}}var Cg=n=>dr+6*Math.sin(n*.03)*Math.min(1,Math.abs(n)/14),Ig=n=>Rv+1.4*Math.sin(n*.06+1)*Math.min(1,Math.abs(n)/10);function ME(n){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,oi+.01,oi,3,1.5],t=[...e.map(f=>-f),0,...e.slice().reverse()],i=ni("#c98350"),s=ni("#9c4a30"),r=ni("#3f9fd8"),o=ni("#2f86c6"),c=Cg,a=Ig,u=[],y=[],g=[],d=[],x=(f,p,_,E,S)=>{let T=Math.abs(p)<oi+.1&&Math.abs(p)>oi-.1;u.push(Mn(f)+p+(T?eu(f,p<0?1:2):0),_,-(f-420));let v=Math.hypot(1,E);y.push(0,127/v,E/v*127,127),g.push(...S,255)},w=f=>{let p=u.length/3;f.forEach((_,E)=>t.forEach((S,T)=>{if(_(S),E&&T){let v=p+E*t.length+T,m=v-t.length,M=u[v*3+2]<u[m*3+2];d.push(...M?[m-1,m,v-1,m,v,v-1]:[m-1,v-1,m,m,v-1,v])}}))},A=f=>Math.abs(f)<=oi;if(n)w([-1,-.6,0,.6,1].map(f=>p=>x(c(p)+f*(a(p)-.1),p,.075,0,Math.abs(f)===1?r:o)));else for(let f of[-1,1])w([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([p,_,E],S)=>T=>x(c(T)+f*(a(T)+p),T,_<0?_:_*(A(T)?.45:1),E*f*(A(T)?.5:1),A(T)?S>2?s:Iv:S>2?i:Lg)));return{n:u.length/3,pos:new Float32Array(u),nrm:new Int8Array(y),col:new Uint8Array(g),idx:new Uint16Array(d)}}function Pg(n,e,t,i,s,r){let o=(t+1)*i,c={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(i-1)*6)},a=ni(s),u=ni(r),y=(g,d)=>{let x=Math.min(1,Math.max(0,g/t)),w=n(x),A=n(Math.min(1,x+.01)),f=n(Math.max(0,x-.01)),p=A[0]-f[0],_=A[1]-f[1],E=Math.hypot(p,_)||1,S=-.25+d/(i-1)*(Math.PI+.5),T=e(x,S);return[w[0]-_/E*Math.cos(S)*T,Math.sin(S)*T*.82,w[1]+p/E*Math.cos(S)*T]};for(let g=0,d=0,x=0;g<=t;g++)for(let w=0;w<i;w++,d++){let A=y(g,w),f=y(Math.max(0,g-.3),w),p=y(Math.min(t,g+.3),w),_=y(g,w-.3),E=y(g,w+.3),S=p.map((N,R)=>N-f[R]),T=E.map((N,R)=>N-_[R]),v=[S[1]*T[2]-S[2]*T[1],S[2]*T[0]-S[0]*T[2],S[0]*T[1]-S[1]*T[0]],m=Math.hypot(...v)||1;v=v.map(N=>N/m),v[1]<0&&w>0&&w<i-1&&(v=v.map(N=>-N));let M=Math.min(1,Math.max(0,1.15-A[1]/(e(.5,1.5)*.6)));c.pos.set(A,d*3),c.nrm.set([v[0]*127,v[1]*127,v[2]*127,127-M*45],d*4),c.col.set([...a.map((N,R)=>N+(u[R]-N)*M),255-M*105],d*4),g&&w&&(c.idx.set([d-i-1,d-1,d-i,d-i,d-1,d],x),x+=6)}return c}function EE(){let n=cs(77),e=[];for(let t=0;t<4;t++)for(let i=-64+n()*5;i<64;i+=6.4+n()*3.6){let s=Cg(i)+((t-1.5)/1.9+(n()-.5)*.12)*(Ig(i)-.6),r=1.5+n()*1.5,o=n()*9,c=(n()-.5)*.22,a=.2+n()*.1,u=Math.abs(i)<36,y=g=>.3*Math.sin((g*2-1)*2.4+o);for(let g of[0,1]){let d=r*(g?.78:1),x=g?-.3-a*.5:0;e.push({m:Pg(w=>[-Math.cos(w*Math.PI)*d+x*.7,y(.5-.5*Math.cos(w*Math.PI))+x],(w,A)=>a*(g?1.05:1)*Math.sqrt(Math.sin(w*Math.PI))*(1-.25*Math.cos(w*Math.PI)**2)*(1+.13*Math.sin(w*9+o)+.08*Math.sin(w*17+A*2+o))+.004,u?11:7,u?6:5,g?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:Mn(s)+i,y:.075,z:-(s-420),r:c})}}for(let t of[-1,1])e.push({m:Pg(i=>{let s=-66+i*132,r=Cg(s)+t*(Ig(s)+.04+.07*Math.sin(s*1.7+t));return[Mn(r)+s,-(r-420)]},(i,s)=>{let r=-66+i*132;return .25*(1+.16*Math.sin(r*2.1+t)+.12*Math.sin(r*3.3+t*2+s)+.06*Math.sin(r*.7))*Math.min(1,(66.3-Math.abs(r))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return Vi(e)}function TE(){let n=[];for(let e of[-1,1])for(let t of[-1,1]){let i=Rv+.35,s=15,r=Pg(o=>{let c=dr+t*AE(i,s,o);return[Mn(c)+e*(oi-.3)+eu(c,e<0?1:2),-(c-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;n.push({m:r,y:-.13})}return n}var AE=(n,e,t)=>n+(e-n)*t;function Oo(n,e,t,i=e,s=!1){let r=cs(n*7919+13),o=[2,3,5].map(A=>[A,r()*6.283,.13/Math.sqrt(A)*(.6+.8*r())]),c=s?9:18,a=s?[[1,.2,.5]]:[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],u=[],y=[],g=[],d=[];a.forEach(([A,f,p],_)=>{for(let E=0;E<=c;E++){let S=E/c*Math.PI*2,T=A*o.reduce((m,[M,N,R])=>m+R*Math.sin(M*S+N),1),v=Math.hypot(1,p);if(u.push(Math.cos(S)*T,f*t,Math.sin(S)*T*.8),y.push(Math.cos(S)*p/v*127,127/v,Math.sin(S)*p/v*127,127),g.push(..._<2?i:e,_?255:190),_&&E<c){let m=_*(c+1)+E,M=m-c-1;d.push(M,m,M+1,M+1,m,m+1)}}});let x=u.length/3,w=(a.length-1)*(c+1);u.push(0,t*.92,0),y.push(0,127,0,127),g.push(...e,255);for(let A=0;A<c;A++)d.push(w+A,x,w+A+1);return{n:x+1,pos:new Float32Array(u),nrm:new Int8Array(y),col:new Uint8Array(g),idx:new Uint16Array(d)}}function Ng(n,e,t=Xa,i=1){if(i>1)return RE(n,e,t,i);let s=n.length,r=new Float32Array(s*12),o=new Float32Array(s*8),c=new Uint16Array(s*6);n.forEach(({name:u,x:y,z:g,s:d},x)=>{let w=t[u]*d,A=e.indexOf(u),f=A%4/4,p=1-(A>>2)/4,[_,E,S,T]=bh[u];[[_,E],[S,E],[S,T],[_,T]].forEach(([v,m],M)=>{r.set([y+v*w,.02,g+m*w],(x*4+M)*3),o.set([f+(v+1)/8,p-(m+1)/8],(x*4+M)*2)}),c.set([0,2,1,0,3,2].map(v=>v+x*4),x*6)});let a=new Hi;return a.setAttribute("position",new mi(r,3)),a.setAttribute("uv",new mi(o,2)),a.setIndex(new mi(c,1)),a.computeBoundingSphere(),a}function RE(n,e,t,i){let s=[],r=[],o=[];for(let{name:a,x:u,z:y,s:g}of n){let d=t[a]*g,x=e.indexOf(a),w=s.length/3,[A,f,p,_]=bh[a],E=d*(p-A)>7?i:d>4?2:1;for(let S=0;S<=E;S++)for(let T=0;T<=E;T++){let v=A+T/E*(p-A),m=f+S/E*(_-f);if(s.push(u+v*d,.02,y+m*d),r.push(x%4/4+(v+1)/8,1-(x>>2)/4-(m+1)/8),T<E&&S<E){let M=w+S*(E+1)+T,N=M+E+1;o.push(M,N,M+1,M+1,N,N+1)}}}let c=new Hi;return c.setAttribute("position",new mi(new Float32Array(s),3)),c.setAttribute("uv",new mi(new Float32Array(r),2)),c.setIndex(s.length/3>65535?new mi(new Uint32Array(o),1):new mi(new Uint16Array(o),1)),c.computeBoundingSphere(),c}function Fl(n,e){let i=[],s=[],r=[],o=[],c=[30,50,70,90,110,130,155,190,240,320];c.forEach((u,y)=>{for(let g=0;g<=40;g++){let d=g/40*Math.PI*2;if(i.push(Math.sin(d)*u,-.3,-Math.cos(d)*u),s.push(0,127,0,127),r.push(...n,255),y<c.length-1&&g<40){let x=y*41+g,w=x+40+1;o.push(x,x+1,w,w,x+1,w+1)}}});let a=new wt(jt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),e);return a.frustumCulled=!1,a.renderOrder=-8,a}function Pv(n,e,t){let i=Ih(),s={ground:St({ground:!0,lump:.5}),floor:St({ground:!0,tracks:!0,lump:.5}),dunes:St({round:!0,lump:.55,freq:.085}),stuff:St({lump:.5,freq:.24}),back:St({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:St({foam:!0,round:!0,lump:.6,freq:.3}),shade:fi(t,.6)};s.shade.depthTest=!1,s.dunes.uniforms.uTint=s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=new Nt;n.add(r);let o=St({water:!0,lump:.5}),c=St({ground:!0,lump:.4}),a=Object.keys(Xa),u=[],y=[],g=null,d=ni("#3f97cc"),x=ni("#7cc3e6");for(let v=0;v<bn/qt;v++){let m=cs(1e3+v*77),M=[],N=[],R=[],I=[],B=[],L=cs(500+v*131),D=(H,Z,q,h,le,de,be=.25)=>{for(let ee=0;ee<12;ee++){let We=m()*qt,it=v*qt+We,$e=Z*(q+(h-q)*Math.pow(m(),1.4)),kt=le+(de-le)*m(),Vt=Mn(it)+$e,vt=-We,Ut=(H.startsWith("gum")?5.5:1.6)*kt;if(!(Av(it,$e)||Math.abs($e)-Math.abs(Ys(it))*2<q-.5||M.some(He=>Math.hypot(He.x-Vt,He.z-vt)<Ut+He.room))){M.push({n:H,x:Vt,z:vt,s:kt,r:(m()-.5)*be*2,tint:.94+m()*.1,room:Ut*.6}),Xa[H]&&N.push({name:H,x:Vt,z:vt,s:kt});return}}},z=()=>m()<.5?-1:1,W=H=>H[Math.floor(m()*H.length)];for(let H of[-1,1])if(L()<.75){let Z=L()*qt,q=v*qt+Z,h=H*(34+L()*22),le=.8+L()*.6;if(Math.abs((q%bn+bn)%bn-dr)<32)continue;let de=Mn(q)+h;M.push({x:de,z:-Z,room:11*le}),I.push({x:de,z:-Z,s:le,r:(L()-.5)*.9}),N.push({name:"dune",x:de,z:-Z,s:le})}for(let H=0;H<13;H++){let Z=L()*qt,q=v*qt+Z,h=1.6+L()*L()*5,le=L()<.5?-1:1,de=le*(oi+3.6+h*1.3+L()*34);if(Math.abs((q%bn+bn)%bn-dr)<14+h*1.3||Math.abs(de)-Math.abs(Ys(q))*h<oi+h*1.3)continue;let be=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(L()*4)];R.push({m:Oo(v*20+H,be,.15/h),x:Mn(q)+de,z:-Z,s:h,r:L()*6})}for(let H=0;H<5;H++){let Z=(H+.2+L()*.6)*qt/5,q=v*qt+Z,h=.7+L()*.9,le=(L()-.5)*2*(H%2?9:3.6);Av(q,le)||(B.push({m:Oo(v*9+H+700,d,.06/h,x),x:Mn(q)+le,z:-Z,s:h,r:L()*6,y:.012}),y.push({s:q,o:le,r:h}))}for(let H=0;H<6;H++)D(W(["gum1","gum2","gum3"]),H%2?1:-1,12,52,.85,1.2);for(let H=0;H<13;H++)D("spinifex",z(),11,34,.8,1.45,3);for(let H=0;H<4;H++)D(W(["rock1","rock2"]),H%2?1:-1,12.8,28,.7,1.7);D("mound",z(),13,26,.9,1.3);for(let H=0;H<26;H++){let Z=m()*qt,q=v*qt+Z,h=z(),le=h*(oi+.5+m()*m()*6.5),de=.12+m()*.24,be=m()<.5?[205,98,62]:[240,188,138];Math.abs(q-dr)<13||M.push({n:"crumb",c:be,x:Mn(q)+le,y:de*.25,z:-Z,s:de,r:m()*6,room:0})}let O=new Nt,se=["","Far"].map(H=>{let Z=new Nt,q=new wt(jt(Vi([{m:Ch(v,H?24:60)},...R,...v===Math.floor(dr/qt)?TE():[]])),s.floor);if(q.renderOrder=-7,H||i.press(q.geometry,v),Z.add(q,new wt(jt(Vi(M.filter(h=>h.n).map(({n:h,c:le,...de})=>{let be=e[h+H];return{...de,m:le?{...be,col:be.col.map((ee,We)=>(We&3)===3?ee:le[We&3])}:be}}))),s.stuff)),I.length){let h=new wt(jt(Vi(I.map(le=>({...le,m:e["dune"+H]})))),s.dunes);h.renderOrder=-1,Z.add(h)}return O.add(Z),Z}),U=new wt(Ng(N,a),s.shade);if(U.renderOrder=-4,O.add(U),v===Math.floor(dr/qt)&&(g=new wt(jt(EE()),s.foam),g.frustumCulled=!1,O.add(g)),v===Math.floor(dr/qt))for(let H of[!1,!0]){let Z=new wt(jt(ME(H)),H?o:s.ground);Z.renderOrder=H?-5:-6,O.add(Z)}let F=new wt(jt(Vi(B)),c);F.renderOrder=-5,F.visible=!1,O.add(F),r.add(O),u.push({g:O,detail:se,pool:F})}let w=cs(5),A=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([v,m,M])=>A.push({m:e["hill"+m],x:Math.sin(v)*265,z:-Math.cos(v)*265,y:5,s:M,r:-v}));let f=new Nt;for(let v of A){let m=new wt(jt(Vi([v])),s.back);m.renderOrder=-9,f.add(m)}let p=[];for(let v=0;v<11;v++){let m=v/11*6.283+w()*.3-.2,M=(v%3?30:48)+w()*20;p.push({m:e[v%2?"cloud1":"cloud2"],x:Math.sin(m)*270,y:M,z:-Math.cos(m)*270,s:1.5+w()*1,r:-m})}let _=new wt(jt(Vi(p)),St({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));_.frustumCulled=!1;let E=Fl(Lg,s.ground),S=!1,T=!1;return _.renderOrder=-9,r.add(f,_,E),{root:r,ground:s.ground,clouds:_.material,pools:y,under:i,foggy(v){T=v,f.visible=_.visible=!v},rainy(v){for(let m of u)m.pool.visible=S||v},update(v,m,M,N=!1,R=!1){let I=N?380:130,B=N?-240:-qt-40,L=N?-360:-qt-18;for(let z=0;z<u.length;z++){let W=R?v-(z+1)*qt:z*qt-v;W-=Math.floor((W+I)/bn)*bn;let O=u[z],se=W>62||W<B;O.g.position.z=R?W+qt-v:-(v+W),O.g.visible=S||(T?W<Ja+8&&W>L:W<(m.y>14?345:300)&&W>L),O.detail[0].visible=S||!se,O.detail[1].visible=S||se}let D=g.parent.position.z-m.z;g.visible=S||(N||R?D>-62&&D<220:D>-220&&D<62),f.position.set(m.x*.85,0,m.z),E.position.set(m.x,0,m.z),_.position.copy(f.position),_.rotation.y=M*.002},showAll(v){S=v,v&&(f.visible=_.visible=!0);for(let m of u)m.pool.visible=v;for(let m of u)m.g.traverse(M=>{M.frustumCulled=!v})}}}var Lv=[250,244,250,246,244,234,250,245,251,247,249,235,252,243,247,245],Dv=[293,289,243,278,291,311,258,272,267,298,284,258,271,293,261,271],Nv=[999,999,339,307,295,308,282,370,321,372,299,370,312,274,341,999,195,225,255,285,243,293,339,265,290,263,339,291,300,284,340,302,290,238,340,313,328,259,320,371,297,306,258,371];var{sin:Ph,cos:Lh,abs:pr,min:q4,max:X4,floor:X0,PI:kg,hypot:kv}=Math;var Ov=ni("#8cc04c"),CE=[Ov,ni("#a86d47"),ni("#93593a"),ni("#c18a5c")],zv=[[120,178,66],[160,207,92],[110,168,62],[172,214,104]],Ol=[{at:120,side:1},{at:475,side:-1},{at:860,side:1}],da=[{at:370,dir:1},{at:590,dir:-1},{at:950,dir:1}],tu=(n,e)=>{let t=pr(((n-e)%bn+bn)%bn);return Math.min(t,bn-t)},Uv=(n,e)=>tu(n,rr)<5&&pr(e)<13||tu(n,Ul)<17&&pr(e)<24||tu(n,ja)<14&&e>2&&e<15||tu(n,Pr)<14&&pr(e)<9||da.some(t=>tu(n,t.at)<5&&pr(e)<19)||Ol.some(t=>tu(n,t.at)<7&&pr(e)<14),Lr=(n,e,t)=>{let i=ni(sr[e]),s=ni(t),r=n.col.slice();for(let o=0;o<r.length;o+=4)pr(r[o]-i[0])+pr(r[o+1]-i[1])+pr(r[o+2]-i[2])<24&&(r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2]);return{...n,col:r}},IE="#f37fb4",PE="#a67be2",LE="#5ea9ee",DE=24,NE={bloom:["petal",IE,PE,LE,"#ff9d4d"],tulip:["tulip","#ea4a5e","#ffca3c","#f58cc2","#8f6fe0"],toadstool:["toad","#e2382d","#9b62d2","#f08a3c"],daisy:["petalWhite","#fbf3e8","#ffd9ea"]},Fv=(n,e)=>({...n,col:n.col.map((t,i)=>(i&3)===3?t:e[i&3])});function Ug(n,{k:e,under:t,mats:i,models:s,kinds:r,shadows:o,blue:c,items:a,dark:u,pads:y,humps:g=[],wet:d,ground:x,cut:w}){let A=new Nt,f=["","Far","Dot"].map(S=>{let T=S&&"Far",v=new Nt,m=new wt(G0(Vi([{m:x(S?24:60)},...typeof y=="function"?y(S):y])),i.floor);if(m.renderOrder=-7,S||t.press(m.geometry,e),v.add(m),g.length){let M=new wt(jt(Vi(g.map(N=>({...N,m:Fv(s["dune"+T],zv[1])})))),i.dunes);M.renderOrder=-1,v.add(M)}return A.add(v),v}),p=[0,1].map(S=>["","Far","Dot"].map(T=>{let v=new wt(W0(a.filter(m=>m.n&&-m.z>=qt/2==!!S).map(({n:m,c:M,v:N,away:R,...I})=>({...I,m:M?Fv(s[m+(T&&"Far")],M):r[m+(T||(R?"Far":""))][N]}))),i.stuff);return A.add(v),v})),_=new wt(Ng(u,Object.keys(o),o,w),i.shade);_.renderOrder=-4,A.add(_);let E=new wt(jt(Vi(d)),c);return E.renderOrder=-5,E.visible=!1,A.add(E),n.add(A),{g:A,detail:f,halves:p,pool:E}}function Bv(n,e,t){mo(1);let i=Ih(),s=new Nt;n.add(s);let r={ground:St({ground:!0,lump:.5}),floor:St({ground:!0,tracks:!0,lump:.5}),dunes:St({round:!0,lump:.55,freq:.085}),stuff:St({lump:.5,freq:.24}),back:St({backdrop:!0,lump:.6,freq:.02,haze:.1}),shade:fi(t,.6),melt:[0,1,2,3].map(()=>St({lump:.5,freq:.24,melt:[0,1,1]}))};r.shade.depthTest=!1,r.dunes.uniforms.uTint=r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=St({ground:!0,lump:.4}),c=[],a=[],u=ni("#3f97cc"),y=ni("#7cc3e6"),g={};for(let S of["daisy","bloom","tulip","wattle","brush","toadstool","tuft","clover","ladybird","can"])for(let T of["","Far","Dot"]){let v=NE[S];g[S+T]=v?v.slice(1).map(m=>Lr(e[S+T],v[0],m)):[e[S+T]]}for(let S=0;S<bn/qt;S++){let T=cs(3100+S*91),v=cs(900+S*137),m=[],M=[],N=[],R=[],I=[],B=()=>T()<.5?-1:1,L=(z,W,O,se,U,F,H,Z)=>{for(let q=0;q<14;q++){let h=T()*qt,le=S*qt+h,de=W*(O+(se-O)*Math.pow(T(),1.35)),be=U+(F-U)*T(),ee=Mn(le)+de,We=-h,it=H*be;if(!(Uv(le,de)||pr(de)-pr(Ys(le))*2<O-.5||m.some($e=>kv($e.x-ee,$e.z-We)<it+$e.room))){m.push({n:z,away:pr(de)>DE,v:X0(T()*g[z].length),x:ee,z:We,s:be,r:Z===void 0?T()*6.28:(T()-.5)*Z+(T()<.3?kg:0),tint:.95+T()*.08,room:it*.6}),M.push({name:z,x:ee,z:We,s:be});return}}};if(S===5){let z=S*qt+26,W=-23,O=Mn(z)+W;m.push({n:"can",v:0,x:O,z:-26,s:1.5,r:.5,tint:1,room:8}),M.push({name:"can",x:O,z:-26,s:1.5})}for(let z of[-1,1])if(v()<.8){let W=v()*qt,O=S*qt+W,se=z*(36+v()*22),U=.8+v()*.6,F=Mn(O)+se;if(m.some(H=>kv(H.x-F,H.z+W)<18))continue;R.push({x:F,z:-W,s:U,r:(v()-.5)*.9,tint:.97+v()*.06}),m.push({x:F,z:-W,room:10*U})}for(let z=0;z<13;z++){let W=v()*qt,O=S*qt+W,se=1.6+v()*v()*5,U=(v()<.5?-1:1)*(oi+3.6+se*1.3+v()*34);pr(U)-pr(Ys(O))*se<oi+se*1.3||N.push({m:Oo(S*20+z+400,zv[X0(v()*4)],.15/se),x:Mn(O)+U,z:-W,s:se,r:v()*6})}for(let z=0;z<5;z++){let W=(z+.2+v()*.6)*qt/5,O=S*qt+W,se=.7+v()*.9,U=(v()-.5)*2*(z%2?9:3.6);Uv(O,U)||(I.push({m:Oo(S*9+z+900,u,.06/se,y),x:Mn(O)+U,z:-W,s:se,r:v()*6,y:.012}),a.push({s:O,o:U,r:se}))}let D=["daisy","bloom","tulip","bloom","wattle","daisy","brush","tulip"];for(let z=0;z<14;z++)L(D[(z*3+S)%8],z%2?1:-1,z<9?12:24,z<9?24:56,.88,1.2,z<9?2.9:3.6,1);for(let z=0;z<2;z++)L("toadstool",z%2?1:-1,13.5,30,.6,1.25,3);for(let z=0;z<8;z++)L("tuft",B(),12.2,38,.8,1.4,1.5);for(let z=0;z<5;z++)L("clover",B(),11.5,24,.75,1.25,1.4,1.4);S%2&&L("ladybird",B(),12,15.5,1.1,1.5,1.4);for(let z=0;z<16;z++){let W=T()*qt,O=S*qt+W,se=B()*(oi+.5+T()*T()*5.5),U=.14+T()*.26;m.push({n:"crumb",c:[[214,200,184],[186,170,160],[236,222,200]][X0(T()*3)],x:Mn(O)+se,y:U*.25,z:-W,s:U,r:T()*6,room:0})}c.push(Ug(s,{k:S,under:i,mats:r,models:e,kinds:g,shadows:_h,blue:o,items:m,dark:M,pads:N,humps:R,wet:I,ground:z=>Ch(S,z,CE,!1)}))}mo(0);let d=cs(8),x=new Nt,w=18,A=2*kg,f=(S,T,v)=>{let m=[],M=[],N=[],R=[];for(let L=0;L<=4;L++){let D=S+(T-S)*L/4;[[v-2,.2],[v-1.4,0],[v+1.4,0],[v+2,-.6]].forEach(([z,W],O)=>{if(m.push(Ph(D)*268,z,-Lh(D)*268),M.push(-Ph(D)*120,-W*127,Lh(D)*120,90),N.push(248,239,225,O?235:190),L&&O){let se=L*4+O,U=se-4;R.push(U-1,se-1,U,U,se-1,se)}})}return{n:m.length/3,pos:new Float32Array(m),nrm:new Int8Array(M),col:new Uint8Array(N),idx:new Uint16Array(R)}};for(let S=0;S<w;S++){let T=A/w,v=-T/2,m=T/2,M=[{m:f(v,m,13)},{m:f(v,m,27)}];for(let R=0;R<6;R++){let I=v+(R+.5)/6*(m-v);M.push({m:e.picket,x:Ph(I)*266,z:-Lh(I)*266,y:-4+d()*1.2,s:1.95+d()*.1,r:-I+(d()-.5)*.06})}for(let R=0;R<2;R++){let I=v+(R+.5)/2*(m-v),B=238+R%2*11,L=1.85+d()*.45;M.push({m:e.hedge,x:Ph(I)*B,z:-Lh(I)*B,y:1+d()*2,s:L,r:-I+(d()<.5?kg:0)+(d()-.5)*.12,tint:.92+d()*.1})}let N=new wt(jt(Vi(M)),r.back);N.renderOrder=-9,N.rotation.y=-(S+.5)*T,x.add(N)}let p=[];for(let S=0;S<11;S++){let T=S/11*6.283+d()*.3,v=(S%3?36:54)+d()*20;p.push({m:e[S%2?"cloud1":"cloud2"],x:Ph(T)*275,y:v,z:-Lh(T)*275,s:1.5+d()*1,r:-T})}let _=new wt(jt(Vi(p)),St({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.12}));_.frustumCulled=!1,_.renderOrder=-8.9;let E=Fl(Ov,r.ground);return s.add(x,_,E),Dh({root:s,under:i,mats:r,chunks:c,pools:a,back:x,clouds:_,plain:E,seen:Lv})}function Dh({root:n,under:e,mats:t,chunks:i,pools:s,back:r,clouds:o,plain:c,at:a=null,aside:u=null,sky:y=null,snug:g=!1,height:d=v=>v.y,bands:[x,w,A,f]=[30,32,78,81],lod:[p,_,E]=[330,-240,-370],seen:S=[],low:T=6}){let v=!1,m=!1,M=!1,N=!1,R={lo:0,hi:0,z:0,sides:[[0,0,0],[0,0,0]]},I=[x,w],B=[A,f],L=t.melt;L[0].uniforms.uMelt.value.set(x,w,1),L[1].uniforms.uMelt.value.set(x,w,0),L[2].uniforms.uMelt.value.set(A,f,1),L[3].uniforms.uMelt.value.set(A,f,0);for(let D of i)D.halves.forEach(z=>{z[0].material=[t.stuff,L[0]],z[1].material=[t.stuff,L[1],L[2]],z[2].material=[t.dots||t.stuff,L[3]]}),D.strips=D.detail.map(z=>z.children.filter(W=>W.geometry.marks));return{chunks:i,root:n,ground:t.ground,clouds:o.material,pools:s,under:e,foggy(D){m=D,r.visible=o.visible=!D,y&&D&&(y.visible=!1)},rainy(D){for(let z of i)z.pool.visible=v||D;y&&(y.visible=v||!D)},update(D,z,W,O=!1,se=!1){M=O||se||d(z)>T;let U=O?380:130,F=O?_:-qt-40,H=O?E:-qt-18;for(let Z=0;Z<i.length;Z++){let q=i[Z],h=se?D-(Z+1)*qt:Z*qt-D;h-=X0((h+U)/bn)*bn,a&&(h=a(q,D,se,h));let le=h>140||h<F-60?2:h>50||h<F?1:0;q.g.position.z=se?h+qt-D:-(D+h),q.g.visible=v||(m?h<Ja+8&&h>H:h<(d(z)>14?345:p)&&h>H),q.detail.forEach((de,be)=>{de.visible=v||be===le})}r.position.set(z.x*.85,0,z.z),c.visible=v||!g||z.y>12,c.position.x=z.x,c.position.z=z.z,o.position.copy(r.position),o.rotation.y=W*.002,y&&y.position.copy(r.position)},focus(D,z){if(v||!n.visible)return;if(Ev(D,(d(D)>14?345:p)+40,R),z){R.lo=-1e6,R.hi=1e6;for(let O of R.sides)O.fill(0)}let W=m?Ja+20:1e9;for(let O=0;O<i.length;O++){let se=i[O];if(!se.g.visible)continue;let U=se.g.position.z;se.strips.forEach((F,H)=>{if(se.detail[H].visible)for(let Z of F)Tv(Z,U,R)}),se.halves.forEach((F,H)=>{let Z=U-qt*((H&1)+.5)/2<R.z,q=!!u&&u(se,H);q?F[0].visible=!1:q0(F[0],U,R,Z,0,w,null,I),q0(F[1],U,R,Z,q?0:x,f,q?null:I,B),Z&&!M&&!N&&!z&&R.z-(U-(H&1)*qt/2)>(S[O*2+(H&1)]??1e9)?F[2].visible=!1:q0(F[2],U,R,Z,A,W,B,null)})}},beyond(D){N=D},showAll(D){if(v=D,D)for(let z of i){for(let W of z.halves)for(let O of W){let se=O.geometry;se.groups.length=0,(z===i[0]?O.material:[0]).forEach((U,F)=>se.addGroup(0,1e9,F)),O.visible=!0}for(let W of z.strips)for(let O of W)O.geometry.setDrawRange(0,1/0)}D&&(r.visible=o.visible=!0),y&&D&&(y.visible=!0);for(let z of i)z.pool.visible=D;for(let z of[...i.map(W=>W.g),r])z.traverse(W=>{W.frustumCulled=!D})}}}var{sin:or,cos:zl,abs:pa,max:kE,floor:Y0,PI:Hv,hypot:Vv}=Math,UE=ni("#4d8a5c"),FE=[UE,ni("#b0705f"),ni("#965a50"),ni("#c98b74")],OE=["#6cab61","#7cb863","#5c9d5d","#8ac26b","#66a874"].map(ni),zE=[75,62,52,44,37,31,25,20,15,10.5],Bl=[{at:120,dir:1},{at:370,dir:-1},{at:590,dir:1},{at:880,dir:-1}],kh=[{at:205},{at:685}],Hl=[{at:450,side:1},{at:812,side:-1},{at:985,side:1}],Og=13.8,zg=[84,104,146,228,318,408,432],Nh=(n,e)=>{let t=pa(((n-e)%bn+bn)%bn);return Math.min(t,bn-t)},BE=Pr+Og+3,Fg=(n,e)=>Nh(n,rr)<6&&pa(e)<14||Nh(n,ja)<14&&e>2&&e<15||Nh(n,BE)<25&&pa(e)<14||Bl.some(t=>Nh(n,t.at)<6&&pa(e)<20)||Hl.some(t=>Nh(n,t.at)<7&&e*t.side>0&&pa(e)<26),HE={hibiscus:["hib","#ff7fbe","#a77bf2","#62aef8","#ff7fbe"]};function VE(n,e,t,i){let s=cs(n*6151+7),r=[2,3].map(w=>[w,s()*6.283,.05]),o=t>9?[[1,-.02,1.5],[.93,.8,.7]]:[[1,.1,.9]],c=[],a=[],u=[],y=[],g=e.map(w=>w*.86);o.forEach(([w,A,f],p)=>{for(let _=0;_<=t;_++){let E=_/t*Hv*2,S=w*(1+.05*zl(6*E)+r.reduce((v,[m,M,N])=>v+N*or(m*E+M),0)),T=Vv(1,f);if(c.push(zl(E)*S,A*i,or(E)*S*.87),a.push(zl(E)*f/T*127,127/T,or(E)*f/T*127,127),u.push(...p||t<10?e:g,p||t<10?255:170),p&&_<t){let v=p*(t+1)+_,m=v-t-1;y.push(m,v,m+1,m+1,v,v+1)}}});let d=c.length/3,x=(o.length-1)*(t+1);c.push(0,i*1.25,0),a.push(0,127,0,127),u.push(...e,255);for(let w=0;w<t;w++)y.push(x+w,d,x+w+1);return{n:d+1,pos:new Float32Array(c),nrm:new Int8Array(a),col:new Uint8Array(u),idx:new Uint16Array(y)}}function Wv(n,e,t){mo(2);let i=Ih(),s=new Nt;n.add(s);let r={ground:St({ground:!0,lump:.5}),floor:St({ground:!0,tracks:!0,lump:.5}),dunes:St({round:!0,lump:.55,freq:.085}),stuff:St({lump:.5,freq:.24}),shade:fi(t,.6),melt:[0,1,2,3].map(()=>St({lump:.5,freq:.24,melt:[0,1,1]}))};r.shade.depthTest=!1,r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=St({ground:!0,lump:.4}),c=[],a=[],u=ni("#3f7fcc"),y=ni("#86a8ea"),g={};for(let E of["fig","fanpalm","treefern","bigleaf","fern","hibiscus","scute","thicket","garland","banana"])for(let S of["","Far","Dot"]){let T=HE[E];g[E+S]=T?T.slice(1).map(v=>Lr(e[E+S],T[0],v)):[e[E+S]]}for(let E of["","Far","Dot"])g["garland"+E]=g["garland"+E].map(S=>{let T=S.nrm.slice();for(let v=3;v<T.length;v+=4)T[v]=-kE(1,T[v]);return{...S,nrm:T}});for(let E=0;E<bn/qt;E++){let S=cs(5200+E*97),T=cs(1700+E*149),v=[],m=[],M=[],N=()=>S()<.5?-1:1,R=(z,W,O,se,U,F,H,Z)=>{for(let q=0;q<14;q++){let h=S()*qt,le=E*qt+h,de=W*(O+(se-O)*Math.pow(S(),1.3)),be=U+(F-U)*S(),ee=Mn(le)+de,We=-h,it=H*be;if(!(Fg(le,de)||pa(de)-pa(Ys(le))*2<O-.5||v.some($e=>Vv($e.x-ee,$e.z-We)<it+$e.room))){v.push({n:z,away:pa(de)>24,v:Y0(S()*g[z].length),x:ee,z:We,s:be,r:Z===void 0?S()*6.28:(S()-.5)*Z,tint:.95+S()*.08,room:it*.6}),pa(de)<22&&m.push({name:z,x:ee,z:We,s:be});return}}};for(let z of[-1,1])for(let W=0;W<12;W++){let O=(W+.5+(z>0?.25:-.1))*5,se=E*qt+O,U=z*(11.6+.25*or(W*2.1+E)),F=.98+.26*or(W*1.9+E*2+z);Fg(se,U)||(v.push({n:"scute",v:0,x:Mn(se)+U,z:-O,s:F,r:-Math.atan(Ys(se))+.1*or(W*3.3),tint:.96+.06*or(W*2.7),room:.7}),m.push({name:"scute",x:Mn(se)+U,z:-O,s:F}))}let I=z=>{let W=[],O=z==="Dot"?2:z?3:5,se=z==="Dot"?5:z?6:10;for(let U=0;U<18;U++)for(let F of[-1,1])for(let H=0;H<O;H++){let Z=cs(E*5e3+U*40+H*2+(F>0?1:0)+3),q=(U+.25+H%2*.5)*qt/18,h=E*qt+q,le=1.72+.2*Z(),de=F*(7.5+H*3.15+.2*Z());W.push({m:VE(U*31+H*7+E,OE[Y0(Z()*5)],se,.17/le),x:Mn(h)+de,z:-q,s:le,r:(Z()-.5)*.3})}return W};for(let z=0;z<5;z++){let W=(z+.2+T()*.6)*qt/5,O=E*qt+W,se=.7+T()*.9,U=(T()-.5)*2*3.6;Fg(O,U)||(M.push({m:Oo(E*9+z+1100,u,.06/se,y),x:Mn(O)+U,z:-W,s:se,r:T()*6,y:.012}),a.push({s:O,o:U,r:se}))}let B=(z,W,O,se,U,F=0,H=!0)=>{let Z=Mn(W)+O,q=-(W-E*qt);v.push({n:z,away:!1,v:0,x:Z,z:q,s:se,r:U-Math.atan(Ys(W)),tint:.95+S()*.08,room:F}),H&&m.push({name:z,x:Z,z:q,s:se})},L=zg.filter(z=>Y0(z/qt)===E);for(let z of L){B("garland",z,0,1,0,0,!1);for(let W of[-1,1])B("fig",z,W*(15.4+.4*or(z)),1.12+.08*or(z*W),W+z,2.6)}for(let z of[-1,1])for(let W=0;W<7;W++){let O=E*qt+(W+.5)*qt/7;B("thicket",O,z*(21.8+.9*or(W*2.4+E+z)),1.04+.16*or(W*1.7+E*3+z),-z*Hv/2+.12*or(W*3.1),0)}let D=["fig","fanpalm","treefern","banana","fanpalm","treefern","banana"];for(let z=0;z<12-L.length*2;z++)R(D[(z*2+E)%7],z%2?1:-1,13.9,18.2,.95,1.25,2.3,1.2);for(let z=0;z<4;z++)R(["fig","fanpalm","fig"][z%3],z%2?1:-1,25,33,1.1,1.4,2.6,1.2);for(let z=0;z<6;z++)R("bigleaf",z%2?1:-1,13.2,18.6,.9,1.35,1.5,1);for(let z=0;z<4;z++)R("hibiscus",z%2?1:-1,13.2,17,.8,1.15,1.5,.9);for(let z=0;z<8;z++)R("fern",N(),13,18.5,.8,1.35,1.1);for(let z=0;z<14;z++){let W=S()*qt,O=E*qt+W,se=N()*(oi+.4+S()*S()*4.5),U=.14+S()*.22;v.push({n:"crumb",c:[[214,176,200],[170,140,180],[232,205,214]][Y0(S()*3)],x:Mn(O)+se,y:U*.25,z:-W,s:U,r:S()*6,room:0})}c.push(Ug(s,{k:E,under:i,mats:r,models:e,kinds:g,shadows:Ll,blue:o,items:v,dark:m,pads:I,wet:M,cut:4,ground:z=>Ch(E,z,FE,!1,zE)}))}mo(0);let d=cs(15),x=new Nt,w=[],A=[];for(let E=0;E<9;E++){let S=E/9*6.283+d()*.3,T=(E%3?34:56)+d()*18;w.push({m:e[E%2?"cloud1":"cloud2"],x:or(S)*285,y:T,z:-zl(S)*285,s:1.2+d()*.8,r:-S,tint:1})}for(let E of w)E.m={...E.m,col:E.m.col.map((S,T)=>S*[.93,.7,.9,1][T&3])};for(let E=0;E<64;E++){let S=E*2.39996,T=.055+.62*Math.pow(d(),1.5),v=330;A.push({m:e.star,x:or(S)*zl(T)*v,y:or(T)*v,z:-zl(S)*zl(T)*v,s:1.5+d()*1.7,r:-S})}let f=new wt(jt(Vi(w)),St({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));f.frustumCulled=!1,f.renderOrder=-8.9;let p=new wt(jt(Vi(A)),St({backdrop:!0,up:!0,round:!0,lump:.4,freq:.3,haze:0,glow:.42}));p.frustumCulled=!1,p.renderOrder=-9.6;let _=Fl(ni("#3f7d63"),r.ground);return _.position.y=-2.4,s.add(x,f,p,_),Dh({root:s,under:i,mats:r,chunks:c,pools:a,back:x,clouds:f,plain:_,sky:p,snug:!0,bands:[21,23,54,57],seen:Dv,low:8.4,lod:[262,-70,-262]})}var{sin:zo,cos:nu,abs:vs,min:Z0,max:Bh,floor:Dr,ceil:Hg,PI:WE,hypot:Fh}=Math,ma=2*WE,Oh=(n,e,t)=>n+(e-n)*t,go=44,Es=122,Wl=232,Zi={at:570,lane:1},Gl=[{at:412,lane:1},{at:846,lane:1}],Qa=[{at:465,lane:-1},{at:825,lane:-1}],Gg=[{at:555,lane:-1},{at:655,lane:1}],iu=[{at:76},{at:735,lane:-1},{at:748,lane:1}],qv=[{at:172},{at:512,lane:-1},{at:690,lane:-1},{at:482,lane:1},{at:800,lane:1},{at:1042}],Xv=[{at:205},{at:345,lane:-1},{at:600,lane:-1},{at:775,lane:-1},{at:345,lane:1},{at:610,lane:1},{at:1076}],qg=[],ga=300,su=698,el={from:886,to:1030,off:7.6},Yv=[375,645],j0=ni("#83b84a"),GE=[j0,ni("#b3835a"),ni("#9a6c48"),ni("#c99c6e")],Vg=["#83b84a","#9cc957","#74a944","#adcf62","#8fbf4e"].map(ni),Gv=[112,96,80,66,54,44,35,27,20,14,8.5],zh=oi+.16,$0=7,Vl=Dg(GE),Wg=n=>{if(n<=Vl[0][0]||n>=Vl[Vl.length-1][0])return[0,0,j0,0];let e=1;for(;Vl[e][0]<n;)e++;let t=Vl[e-1],i=Vl[e],s=(n-t[0])/(i[0]-t[0]);return[Oh(t[1],i[1],s),Oh(t[2],i[2],s),t[3].map((r,o)=>Oh(r,i[3][o],s)),Oh(t[5]||0,i[5]||0,s)]},qE=(n,e)=>{let t=.5+.3*zo(n*ma/480*9+e*.055)+.26*zo(n*ma/480*23-e*.09+1)+.14*zo(e*.21+n*ma/480*5),i=Bh(0,Z0(3.999,t*4)),s=Dr(i);return Vg[s].map((r,o)=>Oh(r,Vg[s+1][o],i-s))};function XE(n,e){let i=[],s=[],r=[],[o,c,a]=[1,2,4].map(g=>Array.from({length:40/g},()=>[]));for(let g of e?[-1,1]:[0]){let d=[...g<=0?Gv.map(f=>({out:-f})):[],...g>0?Array.from({length:$0},(f,p)=>({f:1-p/$0})):[],...Vl.map(f=>({p:f})),...g<0?Array.from({length:$0},(f,p)=>({f:(p+1)/$0})):[],...g>=0?Gv.slice().reverse().map(f=>({out:f})):[]],x=d.length,w=i.length/3;for(let f=0;f<=40;f++){let p=n+f/40*qt,_=e?ti(p):0,E=gi(p),S=gi(p+.5);for(let T of d){let v,m=0,M=0,N=null,R=0;if(T.out)v=g*_+T.out;else if(T.p){let[O,,,,se]=T.p,U=O+(se?eu(p,se):0);v=g*_+U,[,m,M,N,,R=0]=T.p,g&&v*g<0&&(v=0,[m,M,N,R]=Wg(-g*_))}else{let O=Z0(zh+T.f*Bh(0,_-zh),_);v=g*(_-O),_<=zh&&([m,M,N,R]=Wg(-g*_))}let I=Kr(p,v),B=E+v,L=(Kr(p,v+.5)-I)*2,D=(Kr(p+.5,B-S)-I)*2,z=M+L,W=Fh(z,1,D);(!N||N===j0)&&(N=qE(p,v)),i.push(B,I+m,-(p-n)),s.push(-z/W*127,127/W,D/W*127,127-32*R),r.push(N[0],N[1],N[2],255)}}let A=(f,p)=>{for(let _=40-p;_>=0;_-=p)for(let E=0;E<x-1;E++){let S=w+_*x+E,T=S+p*x;f[40/p-1-_/p].push(S,S+1,T,T,S+1,T+1)}};A(o,1),A(c,2),A(a,4)}let u=jt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o.flat())}),y=g=>{let d=new Hi;for(let x of["position","nrm","col"])d.setAttribute(x,u.attributes[x]);return d.setIndex(new mi(new Uint16Array(g.flat()),1)),d.boundingSphere=u.boundingSphere,d};return[u,y(c),y(a)].map((g,d)=>{let x=[o,c,a][d],w=x.length,A=qt/w,f=new Uint32Array(w+1);return x.forEach((p,_)=>{f[_+1]=f[_]+p.length}),g.marks={z0:Float32Array.from({length:w},(p,_)=>-(w-_)*A),z1:Float32Array.from({length:w},(p,_)=>-(w-_-1)*A),at:f},g})}var Bg=({m:n,x:e,z:t,s:i=1,r:s=0,tint:r},o)=>{let c=nu(s)*i,a=zo(s)*i,u=new Float32Array(n.n*3),y=n.nrm.slice(),g=nu(s),d=zo(s);for(let x=0;x<n.n;x++){let w=n.pos[x*3],A=n.pos[x*3+2],f=w*c+A*a+e,p=A*c-w*a+t,_=o-p;u[x*3]=f,u[x*3+1]=n.pos[x*3+1]*i+Kr(_,f-gi(_)),u[x*3+2]=p;let E=n.nrm[x*4],S=n.nrm[x*4+2];y[x*4]=E*g+S*d,y[x*4+2]=S*g-E*d}return{m:{...n,pos:u,nrm:y},tint:r}},$v=Object.keys(Dl),YE=Hg($v.length/4);function $E(n,e){let t=[],i=[],s=[];for(let{name:o,x:c,z:a,s:u}of n){let y=Dl[o]*u,g=$v.indexOf(o),[d,x,w,A]=bh[o],f=Bh(1,Hg(y*(w-d)/3.6)),p=Bh(1,Hg(y*(A-x)/3.6)),_=t.length/3;for(let E=0;E<=p;E++)for(let S=0;S<=f;S++){let T=d+S/f*(w-d),v=x+E/p*(A-x),m=c+T*y,M=a+v*y,N=e-M;if(t.push(m,.04+Kr(N,m-gi(N)),M),i.push((g%4+(T+1)/2)/4,1-(Dr(g/4)+(v+1)/2)/YE),S<f&&E<p){let R=_+E*(f+1)+S,I=R+f+1;s.push(R,I,R+1,R+1,I,I+1)}}}let r=new Hi;return r.setAttribute("position",new mi(new Float32Array(t),3)),r.setAttribute("uv",new mi(new Float32Array(i),2)),r.setIndex(new mi(t.length/3>65535?new Uint32Array(s):new Uint16Array(s),1)),r.computeBoundingSphere(),r}var J0=(n,e,t)=>t-(n.lane||0)*ti(e),K0=(n,e)=>vs(n-go)<5&&vs(e)<10.5||iu.some(t=>{let i=J0(t,n,e);return vs(n-t.at)<14&&i>2&&i<15.5})||vs(n-Es)<13&&vs(e)<13||vs(n-Wl)<7&&vs(e)<9||Gl.some(t=>vs(n-t.at)<21&&vs(J0(t,n,e))<15)||vs(n-Zi.at)<15&&vs(J0(Zi,n,e))<18||Qa.some(t=>{let i=J0(t,n,e);return vs(n-t.at)<20&&i>-14&&i<7.5})||vs(n-(bn*2+Pr))<15&&vs(e)<11,Uh={posy:["posy","#ff7fb8","#ffd23f","#fff4ea","#a987ee","#ff8f5a","#6fb2f5"],spike:["posy","#8a6fe8","#e85fa6","#5a9df0","#f7f0ff"]};function Jv(n,e,t){mo(3);let i=new Nt;n.add(i);let s={baked:!0,snowy:!0},r={...s,stiff:!0},o={lump:.5,freq:.24,...s},c={ground:St({ground:!0,lump:.5,...r}),floor:St({ground:!0,tracks:!0,lump:.5,...r}),stuff:St({...o,high:!0}),stiff:St({...o,stiff:!0}),back:St({backdrop:!0,round:!0,lump:.6,freq:.03,haze:.14,...r}),shade:fi(t,.6,!0),melt:[0,1,2,3].map(U=>St({...o,high:U<3,stiff:U>2,melt:[0,1,1]}))};c.dots=c.stiff,c.floor.uniforms.uTint=c.ground.uniforms.uTint;let a=St({ground:!0,lump:.4,...r}),u=[],y=[],g=ni("#3f97cc"),d=ni("#7cc3e6"),x={},w=[],A=(U,F)=>e[U+F]||e[U+"Far"]||e[U];for(let U of["posy","spike","sheep","graze","doze","cow","cowGraze","fence","bale","pine","homestead","turbine","gum1","gum2","gum3","rock1","snowman"])for(let F of["","Far","Dot",...Uh[U]?["Low"]:[]]){let H=Uh[U],Z=A(U,F);x[U+F]=H?H.slice(1).map(q=>Lr(Z,H[0],q)):[Z]}let f=["turbine","homestead","rock1","bale","fence"],p=[...Array.from({length:bn/qt},(U,F)=>({k:F,base:F*qt,split:!1})),...Array.from({length:14},(U,F)=>({k:F%8,base:180+F*qt,split:!0}))];for(let{k:U,base:F,split:H}of p){pt.on=H;let Z=F+(H?7e3:0),q=cs(5100+Z*13),h=cs(2300+Z*7),le=[],de=[],be=[],ee=[],We=[],it=[],$e=H?[-1,1]:[0],kt=(fe,ie)=>{let l=H?ti(fe):0;return Z0(vs(ie+l),vs(ie-l))},Vt=(fe,ie)=>K0(fe,ie)||!H&&K0(fe+bn*2,ie),vt=(fe,ie,l,P,C,K=0,_e=0,oe={})=>{let me=gi(ie)+l,ye=-(ie-F);return le.push({n:fe,v:_e,x:me,z:ye,s:P,r:C,tint:.95+q()*.08,room:K,away:kt(ie,l)>21,...oe}),Dl[fe]&&de.push({name:fe,x:me,z:ye,s:P}),le[le.length-1]},Ut=(fe,ie,l)=>{for(let P=0;P<12;P++){let C=F+q()*qt,K=$e[Dr(q()*$e.length)],_e=H?ti(C):0,oe=fe+(ie-fe)*Math.pow(q(),1.25),me=K?q()<.42?-K:K:q()<.5?-1:1,ye=K*_e+me*oe;if(kt(C,ye)<fe-.1||Vt(C,ye))continue;let ne=gi(C)+ye,Te=-(C-F);if(!le.some(re=>Fh(re.x-ne,re.z-Te)<l+re.room))return{run:C,u:ye,e:kt(C,ye)}}return null};for(let fe of $e)for(let ie of[-1,1])for(let l=0;l<10;l++){let P=F+(l+.5)*6,C=_e=>gi(_e)+fe*(H?ti(_e):0)+ie*12.3,K=C(P)-gi(P);kt(P,K)<12||Vt(P,K)||le.push({n:"fence",v:0,x:C(P),z:-(P-F),s:1,r:Math.atan2(1,(C(P+3)-C(P-3))/6),tint:.94+q()*.1,room:1.4,away:!1,drape:!0})}let He=H?[...F>=300&&F<840?[[-1,27+6*q(),1.15]]:[],[U%2?1:-1,56+6*q(),1.5]]:[[U%2?1:-1,55+7*q(),1.5],...U%3===1?[[U%2?-1:1,60,1.35]]:[]];for(let[fe,ie,l]of He){let P=F+12+q()*36,C=fe*((H?ti(P):0)+ie);if(Vt(P,C))continue;let K=-fe*.25+(q()-.5)*.5,_e=vt("turbine",P,C,l,K,5*l);_e.away=ie>40,w.push({c:u.length,x:_e.x,y:Kr(P,C)+15*l,z:_e.z,s:l,yaw:K,turn:q()*ma,pace:.8+q()*.4})}if(F===600&&H){vt("homestead",622,2,1.5,.4,13);for(let[fe,ie]of[[606,-6],[602,4],[640,9],[643,-2]])vt("pine",fe,ie,1+.2*q(),q()*6,2.4)}!H&&U===5&&vt("homestead",F+30,-33,1.4,.5,13);for(let fe=0;fe<5;fe++){let ie=Ut(16,52,3.4);ie&&vt("gum"+(1+Dr(q()*3)),ie.run,ie.u,.95+q()*.45,(q()-.5)*1.2,2.4)}if(h()<.7){let fe=Ut(24,46,5);if(fe)for(let ie=-2;ie<=2;ie++){let l=fe.run+ie*4.4,P=fe.u+ie*1.1;l>F&&l<F+qt&&kt(l,P)>17&&!Vt(l,P)&&vt("pine",l,P,.85+q()*.3,q()*6,1.8)}}for(let fe=0;fe<4;fe++){let ie=Ut(15.5,40,3.2);if(!ie)continue;let l=3+Dr(q()*4);for(let P=0;P<l;P++){let C=P*2.4+fe,K=1.5+.9*P**.7,_e=ie.run+K*nu(C),oe=ie.u+K*zo(C);_e<F+.5||_e>F+qt-.5||kt(_e,oe)<14||Vt(_e,oe)||vt(["graze","sheep","graze","doze"][Dr(q()*4)],_e,oe,.95+q()*.25,q()*ma,.6)}}if(H?U%2===0||U===5:U%3!==2){let fe=Ut(18,34,5);if(fe)for(let ie=0,l=2+Dr(h()*3);ie<l;ie++){let P=ie*2.1+h(),C=ie?3.4+h():0,K=fe.run+C*nu(P),_e=fe.u+C*zo(P);K<F+2||K>F+qt-2||kt(K,_e)<15.5||Vt(K,_e)||vt(ie%2?"cowGraze":"cow",K,_e,1+h()*.15,h()*ma,1.8,0,{away:!0})}}if(h()<.6){let fe=Ut(15.5,30,3);if(fe)for(let ie=0;ie<3;ie++)vt("bale",fe.run+ie*2.3,fe.u+.5*zo(ie*2),1,.3+ie*.2,1.1)}let Ie=(fe,ie,l,P,C,K,_e,oe)=>{for(let me=0;me<C;me++){let ye=l+(q()+q()-1)*_e,ne=P+(q()+q()-1)*K,Te=kt(ye,ne);ye<F+.3||ye>F+qt-.3||Te<9.7||vs(Te-12.3)<.75||Vt(ye,ne)||vt(fe,ye,ne,.62+q()*.5,q()*ma,oe,ie,{away:Te>21?2:Te>14?1:0})}};for(let fe of $e)for(let ie of[-1,1])for(let l=0;l<(H?3:4);l++){let P=F+(l+.2+.6*q())*qt/(H?3:4),C=q()<.62?"posy":"spike";Ie(C,Dr(q()*x[C].length),P,fe*(H?ti(P):0)+ie*10.6,5,1,5.5,0)}for(let fe=0;fe<(H?9:7);fe++){let ie=Ut(16,46,1.4),l=q()<.7?"posy":"spike";ie&&Ie(l,Dr(q()*x[l].length),ie.run,ie.u,8,3.6,3.6,0)}for(let fe=0;fe<2;fe++){let ie=Ut(14.5,34,2);ie&&vt("rock1",ie.run,ie.u,1+q(),q()*6,1)}for(let fe of $e)for(let ie=0;ie<12;ie++){let l=F+q()*qt,P=fe*(H?ti(l):0)+(q()<.5?-1:1)*(oi+.5+q()*q()*4),C=.13+q()*.2;kt(l,P)<oi+.4||le.push({n:"crumb",c:[[222,204,176],[178,158,134],[240,228,206]][Dr(q()*3)],x:gi(l)+P,y:C*.25,z:-(l-F),s:C,r:q()*6,room:0})}if(H?U%3===1:U%4===1){let fe=Ut(10.2,11,1.2)||Ut(14,17,1.2);if(fe){let ie=gi(fe.run)+fe.u,l=H?Math.sign(fe.u)||1:0,P=fe.u-l*(H?ti(fe.run):0);it.push({m:e.snowman,x:ie,y:Kr(fe.run,fe.u),z:-(fe.run-F),s:1.05,r:-Math.sign(P)*.5}),le.push({x:ie,z:-(fe.run-F),room:2})}}for(let fe=0;fe<16;fe++){let ie=F+h()*qt,l=1.8+h()*h()*5,P=$e[Dr(h()*$e.length)],C=P*(H?ti(ie):0)+(h()<.5?-1:1)*(11+l+h()*38);if(kt(ie,C)<10+l||ie-F<l||F+qt-ie<l)continue;let K=Vg[Dr(h()*5)],_e={x:gi(ie)+C,z:-(ie-F),s:l,r:h()*6};[ee,We].forEach((oe,me)=>oe.push(Bg({..._e,m:Oo(Z+fe+40,K,.14/l,K,!!me)},F)))}for(let fe of $e)for(let ie=0;ie<4;ie++){let l=F+(ie+.2+h()*.6)*qt/4,P=.7+h()*.8,C=(h()-.5)*6.8,K=fe*(H?ti(l):0)+C;Vt(l,K)||H&&ti(l)<9||be.push(Bg({m:Oo(Z+ie+900+fe*9,g,.06/P,d),x:gi(l)+K,z:-(l-F),s:P,r:h()*6},F))}{let fe=cs(900+Z*3);for(let ie=0,l=0;ie<90&&l<2;ie++){let P=F+5+fe()*(qt-10),C=$e[Dr(fe()*$e.length)],K=C*(H?ti(P):0)+(C?fe()<.25?-C:C:fe()<.5?-1:1)*(15.6+fe()*3.4),_e=gi(P)+K,oe=-(P-F),me=Math.sign(K-C*(H?ti(P):0));if(!(kt(P,K)<15.4||Vt(P,K)||le.some(ye=>ye.n!=="crumb"&&ye.n!=="fence"&&(Fh(ye.x-_e,ye.z-oe)<2.9+ye.room||Fh(ye.x-_e-me*3.3,ye.z-oe+.4)<1.6+ye.room)))){l++;for(let ye of H?[P]:[P,P+bn*2])(H||ye>25&&ye<205||ye>1045&&ye<1100)&&qg.push({at:ye,u:K,split:H})}}}let De=new Nt,tt=XE(F,H).map(fe=>{let ie=new wt(fe,c.floor);return ie.renderOrder=-7,ie}),Fe=ee.length?[ee,We].map(fe=>G0(Vi(fe))):null,Me=({x:fe,z:ie,y:l=0})=>l+Kr(F-ie,fe-gi(F-ie))-.03,Ue=({n:fe,c:ie,v:l,away:P,room:C,drape:K,..._e},oe)=>{let me=ie?{...A(fe,oe&&"Far"),col:A(fe,oe&&"Far").col.map((ye,ne)=>(ne&3)===3?ye:ie[ne&3])}:x[fe+(oe||(P?Uh[fe]&&P<2?"Low":"Far":""))][l];return K?{...Bg({..._e,m:me},F),key:_e.z,foot:1e6}:{..._e,m:me,y:Me(_e),foot:f.includes(fe)?1e6:Me(_e)-(_e.y||0)+.03}},ot=["","Far","Dot"].map((fe,ie)=>{let l=new Nt;if(l.add(tt[ie]),l.children[0].renderOrder=-7,Fe){let P=new wt(Fe[ie?1:0],c.floor);P.renderOrder=-6.8,l.add(P)}return De.add(l),l}),J=fe=>fe.x<gi(F-fe.z),Q=(H?[0,1,2,3]:[0,1]).map(fe=>{let ie=le.filter(l=>l.n&&-l.z>=qt/2==!!(fe&1)&&(!H||J(l)===fe<2));return["","Far","Dot"].map(l=>{let P=new wt(W0(ie.filter((C,K)=>l!=="Dot"||C.n!=="crumb"&&!(Uh[C.n]&&K%2)).map(C=>Ue(l==="Dot"&&Uh[C.n]?{...C,s:C.s*1.3}:C,l))),c.stuff);return De.add(P),P})}),Oe=new wt($E(de,F),c.shade);Oe.renderOrder=-4,De.add(Oe);let nt=new wt(jt(Vi(be)),a);nt.renderOrder=-5,nt.visible=!1,De.add(nt);let Ae=it.length?new wt(jt(Vi(it)),c.stiff):null;Ae&&(Ae.visible=!1,De.add(Ae)),i.add(De),u.push({g:De,detail:ot,halves:Q,pool:nt,snow:Ae,run:H?F:void 0,base:F})}mo(0),pt.on=!1;let _=[["rotor",6],["rotorFar",14],["rotorDot",26]].map(([U,F])=>{let H=new as(jt(e[U]),St({lump:.5,freq:.24,baked:!0,stiff:!0}),F);return H.frustumCulled=!1,i.add(H),H}),E=new zn,S=new zn,T=new zn,v=new he,m=cs(27),M=new Nt;for(let U=0;U<11;U++){let F=U/11*ma+m()*.2-.2,H=1.55+m()*.5,Z=new wt(jt(e[U%2?"down1":"down2"]),c.back);Z.position.set(zo(F)*268,-6,-nu(F)*268),Z.rotation.y=-F,Z.scale.setScalar(H),Z.renderOrder=-9,M.add(Z)}let N=[];for(let U=0;U<12;U++){let F=U/12*ma+m()*.3,H=(U%3?40:62)+m()*22;N.push({m:e[U%2?"cloud1":"cloud2"],x:zo(F)*285,y:H,z:-nu(F)*285,s:1.4+m()*1.1,r:-F})}let R=new wt(jt(Vi(N)),St({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.16,stiff:!0}));R.frustumCulled=!1,R.renderOrder=-8.9;let I=Fl(j0,c.ground);i.add(M,R,I);let D=Dh({root:i,under:{at(U,F){let H=0,Z=0,q=U;if(pt.on){q=U+pt.shift,Z=ti(q);let le=pt.m*Z+F;H=le<0?-1:1,F=le-H*Z,Z<zh&&F*H<-Z&&(F=-H*Z)}let h=vs(F);return h>zh+.5?0:Wg(h>3.4?F-eu(q,F<0?1:2):F)[0]}},mats:c,chunks:u,pools:y,back:M,clouds:R,plain:I,at:(U,F,H,Z)=>{if(!pt.on)return U.run===void 0?Z:999;let q=F+pt.shift,h=le=>H?q-le-qt:le-q;if(U.run!==void 0)return h(U.run);for(let le of[-1,0,2,3]){let de=U.base+le*bn;if(de>=180&&de<1020)continue;let be=h(de);if(be>-150&&be<345)return be}return 999},snug:!0,aside:(U,F)=>U.run!==void 0&&F<2!=pt.m<0&&ti(U.run+(F&1?45:15))>9,bands:[21,23,54,57],height:U=>U.y-qs(U.x,U.z),seen:Nv,lod:[318,-70,-330]}),z=0,W=.7,O=!1,se=!1;return{...D,windy(U){W=.7+2.1*U},snowy(U){O=U;for(let F of u)F.snow&&(F.snow.visible=se||U)},update(U,F,H,Z,q){D.update(U,F,H,Z,q);let h=[0,0,0],le=Z0(.1,Bh(0,H-z));z=H;for(let de of u)if(de.g.visible){let be=vs(de.g.position.z-qt/2+U);for(let ee of de.detail)ee.children[0].renderOrder=-7-be*4e-4,ee.children[1]&&ee.children[1].renderOrder<-6&&(ee.children[1].renderOrder=-6.8-be*4e-4)}for(let de of w){de.turn-=le*W*de.pace;let be=u[de.c];if(!be.g.visible)continue;let ee=de.z+be.g.position.z,We=Fh(de.x-F.x,ee-F.z),it=We>130?2:We>50?1:0,$e=_[it];h[it]>=[6,14,26][it]||(E.makeTranslation(de.x,de.y,ee).multiply(S.makeRotationY(de.yaw)).multiply(T.makeRotationZ(de.turn)).scale(v.setScalar(de.s)),E.multiply(T.makeTranslation(0,0,2.6)),$e.setMatrixAt(h[it]++,E))}_.forEach((de,be)=>{de.count=se?1:h[be],de.instanceMatrix.needsUpdate=!0})},showAll(U){se=U,D.showAll(U);for(let F of _)F.count=1,F.visible=!0;for(let F of u)F.snow&&(F.snow.visible=U||O)}}}var{PI:yo}=Math,xo=(n,e,t,i,s=1,r="wheelRoad",o)=>[[-n,e,i,s,r,1,o],[n,e,i,s,r,1,o],[-n,t,i,s,r,0,o],[n,t,i,s,r,0,o]],vo=[{id:"ute",name:"The ute",cut:0,engine:"ute",voice:"toot"},{id:"wagon",name:"A four-wheel drive",coat:["wagonBody"],like:"teal",mate:[-.34,2.36,.95],driver:[.44,.72,-.42],small:.8,dim:!0,wheels:xo(.92,-1.62,1.42,.52,1,"wheel"),cut:.02,shade:5.4,tall:.55,engine:"ute",voice:"toot",perch:[0,null,-2.1],toys:{surf:[.46,2.73,.45],duck:[0,null,-1.95],teddy:[0,1.12,-2.94],horns:[0,1.52,-2.86],cat:[-.14,null,-.46,{turn:yo/2,size:.85,level:!0,sink:.05}],sunnies:[0,1.74,-1.3,{tip:.12}],dog:[-.4,null,1.72],flag:[-.84,2.48,-.9],pinwheel:[.84,2.48,-.58],balloons:[-.84,2.48,2.08],rockets:[1.3,1.15,0],flowers:{y:1.3,side:[-.72,-.05,.62,1.3,1.98],back:[[.44,1.3],[.74,1.3],[-.74,1.3]],size:.85}}},{id:"taxi",name:"A taxi",coat:["taxiBody"],like:"yellow",mate:[-.4,1.3,.78],driver:[.42,.42,-.02],small:.8,dim:!0,wheels:xo(.88,-1.62,1.52,.46),cut:.28,shade:5,tall:0,engine:"car",voice:"beep",perch:[0,null,-1.9],toys:{surf:[.6,2.16,.55,{tip:.2}],duck:[-.46,null,-1.78],teddy:[0,.98,-2.7],horns:[0,1.1,-2.44],cat:[.52,null,-1.62],sunnies:[0,1.55,-.98,{tip:.15}],dog:[.3,null,2.28],flag:[-.78,1.93,-.18],pinwheel:[.88,1.06,2.56],balloons:[-.88,1.06,2.36],rockets:[1.28,.74,-.04],flowers:{y:1,side:[-.74,-.08,.58],top:[[-.55,2.44],[-.1,2.62],[.62,2.62]],size:.8}}},{id:"limo",name:"A limousine",zoom:1.08,coat:["limoBody"],like:"white",mate:[-.36,1.3,1.45],driver:[.42,.42,-.92],small:.8,dim:!0,wheels:xo(.88,-2.52,2.42,.46),cut:.3,shade:6.2,tall:.25,engine:"car",voice:"posh",perch:[0,null,-2.6],toys:{surf:[.44,.85,{}],duck:[0,null,-2.72],teddy:[0,.98,-3.58],horns:[0,1.12,-3.34],cat:[-.36,null,-.42],sunnies:[0,1.55,-1.88,{tip:.15}],dog:[.42,null,3.04],flag:[-.78,1.93,-1.08],pinwheel:[.78,1.93,-1.08],balloons:[-.88,1.06,3.22],rockets:[1.28,.74,-.05],flowers:{y:.98,side:[-1.5,-.75,0,.75,1.5],top:[[-.55,3.3],[-.1,3.32],[.35,3.3]],size:.8}}},{id:"bus",name:"A school bus",zoom:1.1,coat:["busBlue"],like:"blue",mate:[-.3,2.5,.55],driver:[.5,.98,-1.95],small:.8,dim:!0,wheels:xo(.9,-1.85,1.85,.5),cut:.1,shade:6,tall:.75,engine:"bus",voice:"bus",perch:[0,null,-1.9],toys:{surf:[.46,.4,{}],duck:[.36,null,-2.18],teddy:[0,.78,-3.18],horns:[0,2.5,-2.9],cat:[-.46,null,-1.36],sunnies:[0,1.8,-3.12,{size:1.05}],dog:[.4,null,2.42],flag:[-.92,2.54,-.95],pinwheel:[.92,2.54,-.6],balloons:[-.92,2.54,1.9],rockets:[1.36,.92,0],flowers:{y:1.06,side:[-.9,-.3,.3,.9,2.76],back:[[.02,1.14],[.44,1.14]],size:.9}}},{id:"van",name:"A post van",coat:["vanRed"],like:"red",mate:[-.38,1.46,.92],driver:[.42,.62,-.42],small:.8,dim:!0,wheels:xo(.84,-1.42,1.38,.44),cut:.24,shade:5,tall:.2,engine:"van",voice:"ding",perch:[0,null,-1.75],toys:{surf:[.52,1.62,2.32,{tip:yo/2-.04,size:.82}],duck:[.34,null,-.44,{size:.8}],teddy:[0,.86,-2.3,{size:.85}],horns:[0,1.1,-2.1,{size:.8}],cat:[-.36,null,-.3,{size:.85}],sunnies:[0,1.74,-1.2,{size:.9}],dog:[-.4,null,1.76,{size:.8}],flag:[-.8,2.24,.24],pinwheel:[.8,2.24,.66],balloons:[-.84,2.2,1.7],rockets:[1.28,.86,-.1],flowers:{y:.92,side:[-.7,-.16,.38],back:[[-.4,1.1],[.36,1.1]],size:.8}}},{id:"fire",name:"A fire engine",zoom:1.12,coat:["engineRed"],like:"red",mate:[-.42,2.04,.62],driver:[.5,.98,-1.98],small:.8,dim:!0,wheels:xo(.92,-1.9,1.75,.54,1.1),cut:-.92,shade:6,tall:.75,engine:"truck",voice:"siren",perch:[0,null,-1.5],toys:{surf:[0,-1.42,{turn:yo/2,size:.9}],duck:[0,null,-2.4,{size:.8}],teddy:[0,.72,-3.12],horns:[0,2.44,-2.76],cat:[-.42,null,1.86],sunnies:[0,1.8,-3.06,{size:1}],dog:[-.42,null,2.4,{size:.9}],flag:[-.98,2.4,-.4],pinwheel:[.98,2.4,-.4],balloons:[-.98,2.4,2.6],rockets:[1.28,1.86,.9],flowers:{y:1.36,wave:0,side:[-1.16,.94,1.38,1.82],back:[[-.62,.86],[.02,.86]],size:.85}}},{id:"ambo",name:"An ambulance",zoom:1.06,coat:["amboWhite"],like:"white",mate:[-.38,1.64,1.05],driver:[.42,.74,-.72],small:.8,dim:!0,wheels:xo(.9,-1.72,1.66,.48),cut:.16,shade:5.6,tall:.4,engine:"car",voice:"yelp",perch:[0,null,-2.1],toys:{surf:[.5,.9,{}],duck:[.36,null,-2.06,{size:.8}],teddy:[0,.8,-2.78],horns:[0,1.2,-2.48],cat:[-.36,null,.04,{size:.78}],sunnies:[0,1.88,-1.46,{size:.95}],dog:[-.42,null,2.02,{size:.85}],flag:[-.92,2.46,.26],pinwheel:[.92,2.46,-.3],balloons:[-.92,2.46,2.1],rockets:[1.36,.92,-.1],flowers:{y:1,side:[-.86,-.28,.3,.88],back:[[-.5,1.48],[0,1.48],[.5,1.48]],size:.8}}},{id:"police",name:"A police car",coat:["policeWhite"],like:"white",mate:[-.4,1.3,.78],driver:[.42,.42,-.02],small:.8,dim:!0,wheels:xo(.88,-1.62,1.52,.46),cut:.28,shade:5.2,tall:0,engine:"car",voice:"whoop",perch:[0,null,-1.9],toys:{surf:[.2,1.92,2.1,{tip:yo/2-.12,size:.85}],duck:[-.46,null,-1.78],teddy:[0,1.06,-2.88,{size:.9}],horns:[0,1.1,-2.44],cat:[.52,null,-1.62],sunnies:[0,1.55,-.9,{tip:.15}],dog:[.42,null,.72,{size:.8}],flag:[-.78,1.93,.02],pinwheel:[.88,1.06,2.4],balloons:[-.88,1.06,2.36],rockets:[1.28,.74,-.04],flowers:{y:1.1,side:[-.7,.86],back:[[-.62,.72],[.62,.72]],size:.8}}},{id:"racer",name:"A racing car",coat:["raceGreen"],like:"green",trim:"raceGold",rows:[-.62,1.98,1.95,.95],mate:[0,1.01,1.28],driver:[0,.4,-.16],small:.8,wheels:[[-1.02,-1.72,.46,1.6,"wheelRoad",1],[1.02,-1.72,.46,1.6,"wheelRoad",1],[-1.02,1.55,.54,2,"wheelRoad",0],[1.02,1.55,.54,2,"wheelRoad",0]],cut:.58,shade:5.2,tall:0,engine:"racer",voice:"vroom",fast:1.95,perch:[0,null,-1.5],toys:{surf:[.6,.1,{size:.8}],duck:[0,null,-1.7,{size:.55}],teddy:[0,.62,-2.62,{size:.7}],horns:[0,.78,-1.98,{size:.55}],cat:[-.62,null,.16,{size:.6}],sunnies:[0,.98,-.92,{size:.5}],dog:[0,null,2.3,{size:.7}],flag:[-.83,1.52,2.2],pinwheel:[.83,1.52,2.2],balloons:[-.83,1.52,2.56],rockets:[1.1,.62,.3,{size:.8}],flowers:{y:.62,wave:0,side:[-.3,.2,.7],top:[[-.22,.78],[.22,.78],[-.6,-2.58],[.6,-2.58]],size:.7}}},{id:"monster",name:"A monster truck",zoom:1.12,coat:["monsterPurple"],like:"purple",mate:[-.36,1.7,1.46],driver:[.42,1.3,-.04],small:.8,dim:!0,wheels:xo(1.02,-1.55,1.5,.92,1.2,"wheel","monsterLime"),rims:[166,220,44],cut:.74,shade:6,tall:.75,engine:"monster",voice:"roar",perch:[0,null,-1.6],toys:{surf:[.5,2.86,2,{tip:yo/2-.1,size:.88}],duck:[0,null,-1.74,{size:.85}],teddy:[0,1.56,-2.56],horns:[0,2.86,-.42],cat:[-.26,null,.2,{size:.8}],sunnies:[0,2.4,-.9,{size:.95}],dog:[.4,1.68,1.36,{size:.85}],flag:[-.92,2.02,1],pinwheel:[.92,2.02,1],balloons:[-.9,2.02,2.1],rockets:[1.2,2.18,.1],flowers:{y:1.86,side:[-.5,.05,.6,1.15],back:[[-.4,1.8],[0,1.8],[.4,1.8]],size:.9}}},{id:"dodgem",name:"A dodgem car",coat:["dodgemPink"],like:"pink",mate:[-.42,1.18,1.1],driver:[.38,.52,.22],small:.9,legs:"sit",wheels:[],cut:.72,shade:4.6,tall:0,engine:"dodgem",voice:"boing",loose:1,perch:[0,null,-1.1],toys:{surf:[.4,1.62,1.64,{tip:yo/2-.1,size:.8}],duck:[.4,null,-1.1,{size:.7}],teddy:[0,.72,-1.92,{size:.85}],horns:[0,1.02,-1.52,{size:.75}],cat:[-.36,null,-1.02,{size:.7}],sunnies:[0,1.12,-1.28,{size:.7}],dog:[.44,null,1.12,{size:.75}],flag:[-.62,1.52,1.46],pinwheel:[.86,.88,.66,{size:.9}],balloons:[-.62,1.5,1.46],rockets:[1.4,.66,.5,{size:.85}],flowers:{y:.46,wave:0,side:[-1,-.4,.2,.8],back:[[-.5,.46],[0,.46],[.5,.46]],size:.8}}},{id:"quad",name:"A quad bike",coat:["quadBlue"],like:"blue",mate:[0,1.26,1.16],driver:[0,.98,.1],small:.92,legs:"ride",wheels:[[-.8,-1.02,.46,1.45,"wheel",1],[.8,-1.02,.46,1.45,"wheel",1],[-.8,1.02,.48,1.6,"wheel",0],[.8,1.02,.48,1.6,"wheel",0]],cut:.62,shade:4.4,tall:0,engine:"quad",voice:"rev",bank:1.2,perch:[0,null,-1.1],toys:{surf:[0,.1,{side:1,y:1.24,size:.8,flat:!0,out:.1}],duck:[0,1.3,-1.12,{size:.6}],teddy:[0,1.02,-1.66,{size:.7}],horns:[0,1.52,-.6,{size:.5}],cat:[-.3,1.3,-1.1,{size:.55}],sunnies:[0,1.1,-1.46,{size:.55}],dog:[.32,1.28,-1.1,{size:.5}],flag:[.56,1.6,1.6],pinwheel:[-.56,1.5,-.34,{size:.7}],balloons:[-.56,1.6,1.6],rockets:[.82,1.3,1.12,{size:.62}],flowers:{y:.98,wave:0,side:[-1.2,-.8,.8,1.2],back:[[-.2,1],[.2,1]],size:.75}}},{id:"bike",name:"A motorbike",coat:["postRed"],like:"red",mate:[0,1.12,.98],driver:[0,1,-.02],small:.92,legs:"ride",wheels:[[0,-1.42,.52,1,"wheelBike",1],[0,1.18,.52,1,"wheelBike",0]],cut:.52,shade:4.2,tall:0,engine:"bike",voice:"meep",bank:4.5,perch:[0,null,-1.5],toys:{surf:[0,.52,{side:1,y:1.2,size:.8,flat:!0,out:.12}],duck:[0,1.32,-.8,{size:.5}],teddy:[0,1.36,1.47,{turn:yo,size:.7}],horns:[0,1.44,-1.16,{size:.5}],cat:[-.366,null,1,{size:.45,level:!0,sink:.08}],sunnies:[0,1.28,-1.32,{size:.42}],dog:[0,1.16,-1.62,{size:.6}],flag:[.42,1.55,1.42],pinwheel:[-.56,1.4,-.68,{size:.7}],balloons:[-.42,1.55,1.42],rockets:[.36,.66,1.18,{size:.65}],flowers:{y:1.34,wave:0,side:[.75,1.23],back:[[-.27,1.34],[.27,1.34]],size:.75}}},{id:"tractor",name:"A tractor",coat:["farmRed"],like:"red",mate:[-.36,.98,2.26],driver:[0,1.18,.52],small:.9,legs:"sit",wheels:[[-.72,-1.72,.52,.9,"wheel",1,"cream"],[.72,-1.72,.52,.9,"wheel",1,"cream"],[-.98,.62,.98,1.35,"wheel",0,"cream"],[.98,.62,.98,1.35,"wheel",0,"cream"]],cut:-.3,shade:5.2,tall:.2,engine:"tractor",voice:"putt",perch:[0,null,-1.5],toys:{surf:[.6,2.2,1.4,{tip:yo/2-.36,size:.85}],duck:[0,null,-1.5,{size:.75}],teddy:[0,1.06,-2.44,{size:.8}],horns:[0,1.74,-2.12,{size:.8}],cat:[-.08,null,-.86,{size:.85}],sunnies:[0,1.44,-2.42,{size:.72}],dog:[.42,null,2.42],flag:[-.54,2.74,1.12],pinwheel:[-.96,1.22,1.96],balloons:[-.9,1.22,2.82],rockets:[.7,1.34,-.95,{size:.9}],flowers:{y:1.2,wave:0,side:[1.9,2.3,2.7],back:[[-.6,.92],[0,.92],[.6,.92]],size:.8}}},{id:"dumper",name:"A dump truck",coat:["dumpYellow"],like:"yellow",mate:[-.38,2.1,1.1],driver:[.62,1.52,-1.35],small:.82,dim:!0,wheels:xo(.94,-1.45,1.35,.8,1.35,"wheel","dumpYellow"),cut:-.55,shade:5.6,tall:.6,rims:[242,167,19],engine:"truck",voice:"airhorn",perch:[-.44,null,-1.6],toys:{surf:[.62,.8,{}],duck:[.6,3.02,-1.1,{size:.8}],teddy:[0,1.1,-2.56],horns:[0,1.52,-2.36],cat:[-.46,null,-1.55],sunnies:[.6,2.42,-2.04,{size:.55}],dog:[-.36,null,2.02],flag:[1.16,2.68,-.7],pinwheel:[-1.16,2.68,-.7],balloons:[-1.16,2.66,2.4],rockets:[1.44,1.88,.7],flowers:{y:2.4,side:[-.22,.42,1.08,1.72],size:.95}}},{id:"digger",name:"An excavator",nose:1.9,coat:["digOrange"],like:"teal",mate:[-.4,1.86,.88],driver:[-.5,1.02,-.42],small:.8,dim:!0,wheels:[],cut:.3,shade:5.6,tall:.45,engine:"truck",voice:"backing",perch:[-.5,null,-.6],toys:{surf:[0,1.46,{turn:yo/2}],duck:[.44,null,-.12,{size:.65}],teddy:[-.5,1.24,-1.28,{size:.75}],horns:[-.5,2.5,-1,{size:.6}],cat:[-.52,null,-.46,{turn:-yo/2,size:.72,level:!0}],sunnies:[-.5,1.92,-1.2,{size:.46}],dog:[.36,null,.66,{size:.85}],flag:[.92,2.04,.42],pinwheel:[.92,2.04,1.04],balloons:[-.9,2.4,-.8],rockets:[1.28,1.04,.9],flowers:{y:1.38,side:[.55,1,1.45],back:[[-.66,1.52],[-.16,1.62],[.8,1.56]],size:.95}}},{id:"crane",name:"A crane",nose:.35,coat:["craneBlue"],like:"blue",mate:[.4,1.22,.72],driver:[.48,1.06,-1.08],small:.8,dim:!0,wheels:xo(.92,-1.42,1.36,.62,1.25,"wheel","craneGold"),rims:[255,190,30],cut:.02,shade:6,tall:.6,engine:"truck",voice:"winch",perch:[-.46,null,-.9],toys:{surf:[0,.4,{side:1,y:1.36,size:.8,flat:!0,out:.08}],duck:[.26,null,1.88,{size:.7}],teddy:[.36,.94,-2.62,{size:.85}],horns:[.48,2.5,-1.62,{size:.6}],cat:[.48,null,-1.06,{size:.72}],sunnies:[.48,1.94,-1.98,{size:.48}],dog:[-.5,null,.3,{size:.7}],flag:[.92,1.62,1.34],pinwheel:[.92,1.62,-.16,{size:.9}],balloons:[-.62,1.98,2.1],rockets:[1.36,1.14,.1],flowers:{y:1.06,wave:0,side:[-.66,-.22,.22,.66],back:[[-.1,1.16],[.36,1.12]],size:.85}}},{id:"hover",name:"A hovercraft",coat:["hoverRed"],like:"red",mate:[-.4,.82,.55],driver:[.42,.88,-.34],small:.9,legs:"sit",wheels:[],shade:5,tall:0,engine:"fan",voice:"whoosh",float:.1,slip:.35,bank:-.6,perch:[-.3,null,-1.5],toys:{surf:[-1.1,-.4,{}],duck:[-.32,null,-1.5,{size:.7}],teddy:[.86,.98,-2.3],horns:[0,1.06,-1.8],cat:[.48,null,.8],sunnies:[0,1.04,-2.46,{size:.8}],dog:[-.42,null,-.4],flag:[.98,.98,1.5],pinwheel:[.98,.98,-1.5],balloons:[-.98,.98,1.5],rockets:[1.44,.72,.5],flowers:{y:.86,wave:0,side:[-1.8,-.85,.2,1.3],back:[[-.5,.86],[0,.86],[.5,.86]],size:.9}}},{id:"ship",name:"A space ship",coat:["hull","hullPale"],like:"teal",mate:[0,1.48,1.1],driver:[0,.92,-.55],small:.9,wheels:[],shade:5.2,tall:.3,engine:"ship",voice:"zap",float:.42,bank:2.2,perch:[0,null,-1.5],toys:{surf:[0,2.06,{turn:yo/2}],duck:[-.92,null,.95,{size:.7}],teddy:[0,.95,-2.4,{size:.75}],horns:[0,1.3,-1.72,{size:.6}],cat:[.09,null,-1.56,{size:.72,level:!0,lean:.3}],sunnies:[0,1.1,-2.14,{size:.42}],dog:[0,null,.3,{size:.7}],flag:[.56,1.84,1.7],pinwheel:[-.92,1.16,.2],balloons:[-.56,1.84,1.7],rockets:[1.52,.55,.9,{size:.8}],flowers:{y:.7,wave:0,side:[.55,1,1.45],back:[[0,1.24],[-.34,.95],[.34,.95],[0,.66]],size:.85}}},{id:"plane",name:"A jumbo jet",zoom:2.05,coat:["jetWhite"],like:"white",mate:[-.24,2.3,-3.52],driver:[.38,1.02,-5.36],small:.86,dim:!0,wheels:[],shade:9,tall:0,engine:"jet",voice:"chime",float:0,bank:3.2,fast:1.7,sky:{k:2.6,wide:2.4,high:[13,15,15,18],climb:14,back:42,up:23,stop:38,chest:4.6,tot:3},perch:[0,null,0],toys:{surf:[0,.2,{size:.95}],duck:[0,null,-4.72,{size:.8,sink:.07}],teddy:[0,1.5,-7.36],horns:[0,2.72,-6.42],cat:[0,null,-2.52,{size:.9}],sunnies:[0,2.24,-7.06,{size:1.05}],dog:[0,null,2.52,{size:.9}],flag:[.34,null,3.3,{size:1.1}],pinwheel:[0,5.06,7.3,{size:1.1}],balloons:[-.34,null,3.72,{size:1.15}],rockets:[1.42,1.62,3,{size:1.15}],flowers:{y:1.98,side:[-3.4,-2.4,-1.4,-.4,.6,1.6,2.6],size:.85}}},{id:"cow",name:"A cow",coat:["hideWhite"],like:"white",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"moo",walks:!0,perch:[0,null,1.1],toys:{surf:[0,.34,{side:1,y:1.64,size:.8}],duck:[0,null,-1.44,{on:"head",size:.36}],teddy:[0,1.18,-1.12,{size:.8}],horns:[0,null,-.66,{on:"head",size:.6}],cat:[.05,null,-1.06,{on:"head",size:.45,level:!0,sink:.08,lean:.35}],sunnies:[0,.76,-1.2,{on:"head",size:.44}],dog:[0,null,1.26,{size:.7}],flag:[.46,null,.98,{size:.9}],pinwheel:[.4,null,1.5,{size:.8}],balloons:[-.42,null,1.42],rockets:[.83,1.24,.34,{size:.8,board:!0}],flowers:{y:1.52,side:[-.62,.02,.46,.9],back:[[-.3,1.5],[.3,1.5]],size:.8}}},{id:"bull",name:"A bucking bull",coat:["bullHide"],like:"red",mate:[0,2.04,.88],driver:[0,1.82,.02],small:.9,legs:"ride",wheels:[],shade:4.6,tall:.35,voice:"snort",walks:!0,perch:[0,null,1.2],toys:{surf:[0,.6,{side:1,y:1.6,size:.8}],duck:[0,null,-1.5,{on:"head",size:.36}],teddy:[0,1.16,-1.2,{size:.8}],horns:[0,.98,-.72,{on:"head",size:.55}],cat:[.05,null,-.8,{on:"head",size:.45,level:!0,sink:.08,lean:.35}],sunnies:[0,.6,-1.24,{on:"head",size:.46}],dog:[0,null,1.32,{size:.65}],flag:[.46,null,.98,{size:.9}],pinwheel:[.4,null,1.46,{size:.8}],balloons:[-.42,null,1.42],rockets:[.84,1.24,.46,{size:.8,board:!0}],flowers:{y:1.52,side:[.42,.78,1.1],back:[[-.3,1.5],[.3,1.5]],size:.8}}},{id:"unicorn",name:"A unicorn",coat:["horsey"],like:"white",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"neigh",walks:!0,perch:[0,null,1],toys:{surf:[0,.3,{side:1,y:1.66,size:.8}],duck:[0,null,-1.02,{on:"head",size:.34}],teddy:[0,1.22,-1.06,{size:.75}],horns:[0,1.3,-.52,{on:"head",size:.5}],cat:[.045,null,-.32,{on:"head",size:.37,level:!0,sink:.12}],sunnies:[0,1.04,-.78,{on:"head",size:.44}],dog:[.04,null,1.16,{size:.62}],flag:[.38,null,.92,{size:.9}],pinwheel:[.32,null,1.38,{size:.8}],balloons:[-.4,null,1.3],rockets:[.74,1.32,.26,{size:.76,board:!0}],flowers:{y:1.56,side:[-.52,.08,.5,.9],back:[[-.25,1.5],[.25,1.5]],size:.8}}},{id:"camel",name:"A camel",coat:["camelTan","camelLight","camelTuft"],like:"teal",climb:{"":[1.1,.95,.75],Leg:[.24,1.1,4,0,0],Head:[1.52,1.15,6,-.34,-.95],Tail:[1.14,.62,2,.08,0]},mate:[0,2.12,1.02],driver:[0,1.8,-.72],small:.9,legs:"ride",wheels:[],shade:5,tall:.45,voice:"grumble",walks:!0,perch:[0,null,.2],toys:{surf:[0,.26,{side:1,y:1.78,size:.8}],duck:[0,null,-1.56,{on:"head",size:.34}],teddy:[0,1.32,-1.14,{size:.7}],horns:[0,2.36,-1.04,{size:.55}],cat:[.06,null,-1.1,{on:"head",size:.46,level:!0,sink:.34,lean:.12}],sunnies:[0,1.17,-1.4,{on:"head",size:.38}],dog:[0,null,.16,{size:.8}],flag:[.42,2,1.36,{size:.9}],pinwheel:[.44,1.7,1.62,{size:.8}],balloons:[-.5,2,1.62],rockets:[.8,1.36,.28,{size:.8,board:!0}],flowers:{y:1.68,side:[.62,1,1.36],size:.85}}},{id:"dino",name:"A dinosaur",zoom:1.12,coat:["dino","dinoDark"],like:"green",voice:"rumble",tall:1,walks:!0,toys:{surf:[0,.5,{side:1,y:2.88}],duck:[0,null,-1.5,{on:"head",size:.7}],teddy:[0,2.35,-1.15],horns:[0,.8,-.2,{on:"head",size:.95}],cat:[0,null,-.5,{on:"head",size:.55}],sunnies:[0,.42,-.95,{on:"head",size:.95}],dog:[0,null,1.98],flag:[.62,null,1.5],pinwheel:[-.62,null,1.5],balloons:[-.3,null,2.5],rockets:[null,1.6,.7],flowers:{y:2.02,side:[-.4,.2,.8,1.4],back:[],size:1}}}],tl=n=>vo.find(e=>e.id===n)||vo[0];var lu=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],ql=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],Yl=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],mr={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},$l=Object.values(mr).filter(n=>n.m).map(n=>n.m),Zv=n=>Object.values(mr).find(e=>e.m===n)||{},ru={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},Xl={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},ou={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},cu=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(n=>({...n,wear:n.wear||{hat:n.id,top:n.id,legs:n.id}})),Yg=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],$s=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),Xg=n=>n[0]<<16|n[1]<<8|n[2],JE=(n,e)=>$s(n).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function $g(n){for(let x in n)if(x.startsWith("hat")){let w=n[x];if(!w.lit){w.lit=!0;for(let A=3;A<w.col.length;A+=4)w.col[A]=Math.max(w.col[A],118),w.nrm[A]=Math.sign(w.nrm[A]||1)*Math.max(Math.abs(w.nrm[A]),34)}}let e={},t=new Map,i=x=>e[x]||(e[x]=jt(n[x])),s={},r=56,o=.76,c=x=>Math.floor((x/o+1)*r/2),a=x=>{if(s[x])return s[x];let{pos:w,idx:A}=n[x],f=s[x]=new Float32Array(r*r).fill(9);for(let p=0;p<A.length;p+=3){let[_,E,S]=[A[p]*3,A[p+1]*3,A[p+2]*3],T=(m,M)=>Math.hypot(w[m]-w[M],w[m+2]-w[M+2]),v=Math.min(24,Math.ceil(Math.max(T(_,E),T(E,S),T(S,_))/(o/r)));for(let m=0;m<=v;m++)for(let M=0;M<=v-m;M++){let N=m/v,R=M/v,I=1-N-R,B=c(w[_]*I+w[E]*N+w[S]*R),L=c(w[_+2]*I+w[E+2]*N+w[S+2]*R);B>=0&&L>=0&&B<r&&L<r&&(f[L*r+B]=Math.min(f[L*r+B],w[_+1]*I+w[E+1]*N+w[S+1]*R))}}return f},u={hatCap:[.455,.47,.34],hatPirate:[.44,.44,.28]},y=(x,w)=>{let A=`${x}<${w}`;if(e[A])return e[A];let f=n[x.slice(0,-3)],p=f.pos.slice(),[_,E,S]=u[w],T=x==="hairBunHat"?1:x==="hairMohawkHat"?.56:E;for(let v=0;v<p.length;v+=3){let m=p[v+1],M=Math.hypot(p[v],p[v+2]);if(!(m<=_))if(M<T){let N=Math.min(1,S/M);p[v]*=N,p[v+2]*=N,p[v+1]=Math.min(m,_+.05)}else p[v+1]=_+.09*Math.tanh((m-_)/.09)}return e[A]=jt({...f,pos:d(p,x)})},g=(x,w)=>{if(u[w])return y(x,w);let A=`${x}<${w}`;if(e[A])return e[A];let f=a(w),p=n[x].pos.slice();for(let _=0;_<p.length;_+=3){let E=c(p[_]*1.015),S=c(p[_+2]*1.015);if(E<0||S<0||E>=r||S>=r)continue;let T=9;for(let v=-1;v<2;v++)for(let m=-1;m<2;m++)E+v>=0&&S+m>=0&&E+v<r&&S+m<r&&(T=Math.min(T,f[(S+m)*r+E+v]));p[_+1]=Math.min(p[_+1],T-.012)}return e[A]=jt({...n[x],pos:d(p,x)})},d=(x,w)=>{let A=w==="hairCurlyHat"?1.05:1.5;for(let f=0;f<x.length;f+=3){let p=x[f]/.34,_=(x[f+1]-.3)/.32,E=x[f+2]/.32,S=Math.hypot(p,_,E);if(S>A||S<.5||_<-.1||E>-.27*S)continue;let T=Math.min(1,.9/S);x[f]*=T,x[f+1]=.3+_*.32*T,x[f+2]*=T}return x};return{has:x=>!!n[x],get(x,w,A){let f=w?Object.keys(w):[];if(!f.length)return i(x);let p=x+JSON.stringify(w)+(A||""),_=t.get(p);if(_)return _;let E=A?g(x,A):i(x),S=new Map(f.map(v=>[Xg($s(sr[v])),w[v]])),T=new Uint8Array(n[u[A]?x.slice(0,-3):x].col);for(let v=0;v<T.length;v+=4){let m=S.get(T[v]<<16|T[v+1]<<8|T[v+2]);m&&(T[v]=m[0],T[v+1]=m[1],T[v+2]=m[2])}return _=new Hi,_.setAttribute("position",E.attributes.position),_.setAttribute("nrm",E.attributes.nrm),_.setAttribute("col",new mi(T,4,!0)),_.setIndex(E.index),_.boundingSphere=E.boundingSphere,t.set(p,_),_}}}var Hh=(n,e)=>{let t={};for(let i in n.paint||{})t[i]=$s(sr[n.paint[i]]);if(e)for(let i in n.dye||{})t[i]=JE(e,n.dye[i]);return t},Q0=(n,e)=>{let t=mr[e.hat];return t&&t.m?n.get(t.m,Hh(t,Yl[e.dye])):null},ZE=(n,e,t)=>{let i=Hh(n,e),s=(...o)=>{for(let c of o)if(i[c])return i[c]},r=s("navy","dino","skirt","robe")||$s(sr[n.m==="legsPaws"?"dino":n.m==="legsSkirt"?"skirt":n.m==="legsRobe"?"robe":"navy"]);return{navy:r,cuff:n.bare?t:r,boot:s("boot")||(n.m==="legsPaws"?r:$s(sr[n.m==="legsSkirt"?"shoe":"boot"]))}};function Vh(n,e,{seated:t=!1}={}){let i=new Nt,s=new Nt,r=new Nt,o=new Nt,c=p=>{let _=new wt(n.get("face"),e);return _.frustumCulled=!1,p.add(_),_},a=c(i);i.add(s);let u=c(s);s.add(r,o),r.position.y=.98;let y=c(r),g=c(r),d=c(r),x=c(o),w=[-1,1].map(p=>{let _=c(s);return _.position.set(p*.27,.9,0),_});a.visible=!t,g.scale.set(1.015,1,1.015);let A=null,f={astride(p){A=p,a.visible=!t||!!p},root:i,chest:s,head:r,legs:a,arms:w,back:o,hat:d,look:null,kind:null,wear(p,_){f.look=p;let E=Xl[p.top]||Xl.tee,S=ou[p.legs]||ou.pants,T=Yl[p.dye],v=Hh(E,T),m=$s(lu[p.skin]);u.geometry=n.get(E.m,v),a.geometry=A?n.get(A==="sit"?"legsSit":"legsRide",ZE(S,T,m)):n.get(S.m,S.bare?{...Hh(S,T),skin:m}:Hh(S,T));let[M,N]=E.arm,R=I=>v[I]||$s(sr[I]);w.forEach(I=>{I.geometry=n.get("arm",{shirt:R(M),skin:N?R(N):m})}),y.geometry=n.get("face",{skin:m,cheek:m.map((I,B)=>Math.round(I*[.98,.76,.83][B]))}),f.kind=E.back||null,x.visible=!!E.back&&!t,x.visible&&(x.geometry=n.get("back"+E.back[0].toUpperCase()+E.back.slice(1),E.back==="cape"?{}:v),o.position.set(...fv[E.back])),f.setHat(_?null:Q0(n,p),(mr[p.hat]||{}).over,(mr[p.hat]||{}).m)},air(p,_){if(!d.visible)return;let E=p>.02;if(d.position.y=.66*p+(E?.025*Math.sin(_*3)*p:0),d.rotation.set(.1*p,0,.1*p*Math.sin(_*2.1)),E===f.up)return;f.up=E;let S=ru[f.look.hair],T=E?null:(mr[f.look.hat]||{}).over;g.visible=!!S&&T!=="all",g.visible&&(g.geometry=n.get(T==="top"?S+"Hat":S,{hair:$s(ql[f.look.tint])},T==="top"&&mr[f.look.hat].m))},setHat(p,_,E){f.up=!1,d.visible=!!p,p&&(d.geometry=p);let S=ru[f.look.hair],T=p?_:null;if(g.visible=!!S&&T!=="all",g.visible&&(g.geometry=n.get(T==="top"?S+"Hat":S,{hair:$s(ql[f.look.tint])},T==="top"&&E)),t&&p&&f.open)d.scale.y=1,d.position.y=0;else if(t&&p){let v=p.boundingBox||(p.computeBoundingBox(),p.boundingBox),m=v.max.y>.76?.31/(v.max.y-.45):1;d.scale.y=m,d.position.y=.45*(1-m)}},sway(p,_){x.visible&&(f.kind==="cape"?o.rotation.set(-.02-_*.022-.05*Math.sin(p*9),0,.03*Math.sin(p*5)):f.kind!=="pack"?o.rotation.set(.05*Math.sin(p*7),.28*Math.sin(p*5),0):o.rotation.set(0,0,0))}};return f}var Nr=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(n=>({id:n})),Jl=100,Wh=20,ar=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function au(n,e,t,i,s=n.get(t)){let r=Xg($s(sr[i])),o=e[t].col,c=[],a=[],u=s.index.array;for(let y=0;y<u.length;y+=3){let g=u[y]*4;(Xg([o[g],o[g+1],o[g+2]])===r?c:a).push(u[y],u[y+1],u[y+2])}return[c,a].map(y=>{let g=new Hi;for(let d of["position","nrm","col"])g.setAttribute(d,s.attributes[d]);return g.setIndex(y),g})}function Kv(n,e){let[t,i]=au(n,e,"uteFront","teal"),[s,r]=au(n,e,"uteBack","tray");return{panels:t,front:i,tray:s,back:r}}function jv(){let n=["teal","tray"].map(t=>{let i=St({lump:.45,freq:.36,paint:!0,rider:!0});return i.userData.own=$s(sr[t]).map(s=>s/255),i}),e=t=>{let i=ar.find(r=>r.id===t)||ar[0],s=$s(i.c).map(r=>r/255);n.forEach((r,o)=>{let c=o===1&&!i.kind,a=c?r.userData.own:s;r.uniforms.uTint.value.set(...a.map((u,y)=>(u/r.userData.own[y])**2)),r.uniforms.uKind.value=c?0:i.kind||0})};return e("teal"),{mats:n,set:e}}var Qv="outback-treasure-hunt",e_=()=>4+Math.floor(Math.random()*3),Jg=()=>11+Math.floor(Math.random()*2),_t={coins:0,owned:[],looks:Yg.map(n=>({...n})),ute:"teal",dry:4,mist:Jg(),snow:3,car:"ute",paints:{},won:[],toys:[],bare:1,found:0,place:0,robot:0},ya=(n,e)=>Number.isInteger(n)&&n>=0&&n<e?n:0,KE=(n,e)=>{n=n&&typeof n=="object"?n:{};let t=(i,s)=>Object.prototype.hasOwnProperty.call(s,n[i])?n[i]:e[i];return{hat:t("hat",mr),hair:t("hair",ru),top:t("top",Xl),legs:t("legs",ou),skin:ya(n.skin,lu.length),tint:ya(n.tint,ql.length),dye:n.dye===void 0?e.dye:ya(n.dye,Yl.length)}};try{let n=JSON.parse(localStorage.getItem(Qv));if(n&&typeof n=="object"){_t.coins=Number.isInteger(n.coins)&&n.coins>=0?Math.min(n.coins,Jl):0;let e=[...cu,...ar].filter(i=>i.price).map(i=>i.id);_t.owned=Array.isArray(n.owned)?e.filter(i=>n.owned.includes(i)):[],_t.found=ya(n.found,4),_t.place=ya(n.place,_t.found+1),_t.robot=ya(n.robot,3),n.dry!==void 0&&(_t.dry=ya(n.dry,6)),Number.isInteger(n.mist)&&(_t.mist=ya(n.mist,13)),Number.isInteger(n.snow)&&(_t.snow=ya(n.snow,7)),vo.some(i=>i.id===n.car)&&(_t.car=n.car);let t=i=>Array.isArray(i)?Nr.map(s=>s.id).filter(s=>i.includes(s)):[];if(_t.won=t(n.won),_t.toys=n.bare===1?t(n.toys).filter(i=>_t.won.includes(i)):[],_t.looks=Yg.map((i,s)=>KE(Array.isArray(n.looks)?n.looks[s]:null,i)),ar.some(i=>i.id===n.ute&&(!i.price||_t.owned.includes(i.id)))&&(_t.ute=n.ute),n.paints&&typeof n.paints=="object")for(let{id:i}of vo)i!=="ute"&&ar.some(s=>s.id===n.paints[i]&&(!s.price||_t.owned.includes(s.id)))&&(_t.paints[i]=n.paints[i])}}catch{}var uu=n=>n==="ute"?_t.ute:_t.paints[n]||"own",t_=(n,e)=>{n==="ute"?_t.ute=e:e==="own"?delete _t.paints[n]:_t.paints[n]=e},ep=0,Zl=()=>{clearTimeout(ep),ep=0;try{localStorage.setItem(Qv,JSON.stringify(_t))}catch{}},Bo=()=>{ep||(ep=setTimeout(Zl,1500))};addEventListener("pagehide",Zl);document.addEventListener("visibilitychange",()=>{document.hidden&&Zl()});var wa={};O2(wa,{ah:()=>u1,baa:()=>Zs,beep:()=>m1,boing:()=>Ts,bonk:()=>tT,buzz:()=>pu,chomp:()=>np,choo:()=>h1,chug:()=>a1,clap:()=>tf,click:()=>eo,clonk:()=>b1,clop:()=>_1,cow:()=>Kl,crack:()=>rT,creak:()=>Ql,dig:()=>t1,ding:()=>hu,drop:()=>o1,drum:()=>s1,flap:()=>oT,giggle:()=>kr,gulp:()=>rl,gust:()=>up,hooray:()=>Ho,hop:()=>ec,horn:()=>nf,isSiren:()=>dp,jets:()=>Jh,moo:()=>Zh,motor:()=>tp,munch:()=>ip,nibble:()=>sT,oops:()=>Vo,pat:()=>aT,patter:()=>v1,pay:()=>Kh,pop:()=>mu,present:()=>jh,rain:()=>fu,ratchet:()=>p1,saw:()=>sp,scatter:()=>e1,servo:()=>n1,shears:()=>x1,shutter:()=>w1,siren:()=>fp,skate:()=>y1,skid:()=>l1,sleep:()=>jg,snore:()=>op,snuffle:()=>hp,sparkle:()=>_a,splash:()=>du,squeak:()=>iT,squeal:()=>c1,squelch:()=>jl,step:()=>i1,stomp:()=>g1,stretch:()=>f1,swipe:()=>va,swoosh:()=>ap,tend:()=>Kg,thud:()=>_s,thunder:()=>Qg,toot:()=>rp,toss:()=>Qh,twang:()=>eT,unfold:()=>cp,voice:()=>pp,wake:()=>Qr,whee:()=>ba,whistle:()=>d1,wind:()=>gu,wink:()=>lp,yum:()=>ef,zoom:()=>r1});var Tt,Js,sl;function Qr(){if(Tt){Tt.state==="suspended"&&Tt.resume().catch(()=>{});return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{Tt=new n({latencyHint:.05})}catch{Tt=new n}Js=Tt.createGain(),Js.gain.value=.5,Js.connect(Tt.destination);let e=Tt.createOscillator(),t=Tt.createOscillator(),i=Tt.createBiquadFilter(),s=Tt.createGain(),r=Tt.createOscillator(),o=Tt.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,i.type="lowpass",i.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(i),t.connect(i),i.connect(s),s.connect(Js),e.start(),t.start(),r.start(),sl={o1:e,o2:t,g:s,putt:r,pg:o,f:i}}var n_={ute:[50,16,260,12,.075,.025],car:[62,20,230,19,.06,.012],bus:[38,9,210,9,.09,.03],truck:[33,8,240,8,.095,.034],tractor:[44,7,330,6.2,.08,.052],bike:[74,40,420,21,.055,.026],fan:[118,26,520,33,.04,.016],ship:[146,60,620,5,.03,.012],van:[66,20,300,15,.055,.02],racer:[104,96,640,36,.042,.01],quad:[68,34,400,18,.055,.028],monster:[30,12,300,7,.1,.046],dodgem:[88,40,560,44,.036,.018],jet:[92,26,380,27,.034,.008]};function tp(n,e,t="ute"){if(!Tt)return;let i=Tt.currentTime,[s,r,o,c,a,u]=n_[t]||n_.ute;sl.g.gain.setTargetAtTime(n?a:0,i,.2),sl.pg.gain.setTargetAtTime(n?u:0,i,.2),sl.f.frequency.setTargetAtTime(o,i,.2),sl.o1.frequency.setTargetAtTime(s+e*r,i,.12),sl.o2.frequency.setTargetAtTime((s+e*r)*2,i,.12),sl.putt.frequency.setTargetAtTime(c*(1+e*.42),i,.12)}var lr={t:0,was:-1,stuck:0,again:0};function Kg(n){if(!Tt||document.hidden||(lr.t+=n)<.5)return lr.again;let e=Tt.state==="running"&&Tt.currentTime>lr.was;if(lr.was=Tt.currentTime,lr.stuck=e?0:lr.stuck+lr.t,lr.t=0,lr.stuck>.9&&Tt.state!=="running"&&Tt.resume().catch(()=>{}),lr.stuck>2.4){let t=Tt;Tt=Js=sl=qh=nl=xa=il=jr=void 0,Xh=0,lr.stuck=lr.again<5?-2:-40,lr.was=-1,lr.again++,t.close().catch(()=>{}),Qr()}return lr.again}var Xh=0,jE=26,s_=n=>Xh<jE||n>.25,Yh=n=>{Xh++,n.onended=()=>{Xh=Math.max(0,Xh-1)}};function Ke(n,e,t,i,s="sine",r=1){if(!Tt||!s_(i))return;let o=Tt.currentTime+e,c=Tt.createOscillator(),a=Tt.createGain();c.type=s,c.frequency.setValueAtTime(n,o),r!==1&&c.frequency.exponentialRampToValueAtTime(n*r,o+t),a.gain.setValueAtTime(1e-4,o),a.gain.exponentialRampToValueAtTime(i,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+t),c.connect(a),a.connect(Js),c.start(o),c.stop(o+t+.02),Yh(c)}var QE=[523,587,659,784,880,1047,1175,1319,1568,1760],hu=n=>{let e=QE[n%10];Ke(e,0,.12,.3,"triangle"),Ke(e*1.5,.07,.35,.28,"triangle"),Ke(e*3,.07,.25,.06)},va=()=>Ke(260,0,.12,.16,"sine",2.2),_s=()=>Ke(150,0,.12,.2,"sine",.6),eo=()=>{Ke(420,0,.09,.3,"triangle",1.5),Ke(840,.06,.16,.2,"triangle")},Ho=()=>[523,659,784,1047,784,1047,1319].forEach((n,e)=>{Ke(n,.18+e*.1,e===6?.6:.16,.24,"triangle"),Ke(n/2,.18+e*.1,.16,.12,"square")}),jg=n=>{Tt&&(n?Tt.suspend():Tt.resume()).catch(()=>{})},qh,nl,$h=()=>{if(!qh){qh=Tt.createBuffer(1,Tt.sampleRate,Tt.sampleRate);let e=qh.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let n=Tt.createBufferSource();return n.buffer=qh,n.loop=!0,n};function fu(n){if(!Tt||!nl&&n<.01)return;if(!nl){let i=$h(),s=Tt.createBiquadFilter(),r=Tt.createBiquadFilter(),o=Tt.createGain();r.type="highpass",r.frequency.value=260,s.type="lowpass",s.frequency.value=1500,s.Q.value=.2,o.gain.value=0,i.connect(r),r.connect(s),s.connect(o),o.connect(Js),i.start(),nl={g:o,v:0}}if(Math.abs(n-nl.v)<.02&&(n>0||nl.v===0))return;nl.v=n;let e=nl.g.gain,t=Tt.currentTime;e.cancelScheduledValues(t),e.setTargetAtTime(n*.055,t,.4),n>0&&e.setTargetAtTime(n*.016,t+4,2.5)}function Qg(n=1){if(!Tt)return;let e=Tt.currentTime,t=$h(),i=Tt.createBiquadFilter(),s=Tt.createGain();t.playbackRate.value=.5,i.type="lowpass",i.frequency.setValueAtTime(260,e),i.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*n),e+r)),t.connect(i),i.connect(s),s.connect(Js),t.start(e,Math.random()*.5),t.stop(e+3.4)}function yn(n,e,t,i,s,r=1){if(!Tt||!s_(t))return;let o=Tt.currentTime+n,c=$h(),a=Tt.createBiquadFilter(),u=Tt.createGain();a.type="bandpass",a.Q.value=r,a.frequency.setValueAtTime(i,o),a.frequency.exponentialRampToValueAtTime(s,o+e),u.gain.setValueAtTime(1e-4,o),u.gain.exponentialRampToValueAtTime(t,o+.015),u.gain.exponentialRampToValueAtTime(1e-4,o+e),c.connect(a),a.connect(u),u.connect(Js),c.start(o,Math.random()*.5),c.stop(o+e+.02),Yh(c)}var Gh=null;function Jh(n){if(!Tt)return;let e=Tt.currentTime;if(Gh&&(Gh.gain.cancelScheduledValues(e),Gh.gain.setTargetAtTime(1e-4,e,.12),Gh=null),!n)return;let t=$h(),i=Tt.createBiquadFilter(),s=Tt.createGain();i.type="lowpass",i.Q.value=.8,i.frequency.setValueAtTime(300,e),i.frequency.exponentialRampToValueAtTime(1500,e+.5),i.frequency.exponentialRampToValueAtTime(420,e+n),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.3,e+.18),s.gain.setTargetAtTime(.17,e+.5,.4),s.gain.setTargetAtTime(1e-4,e+n-.3,.25),t.connect(i),i.connect(s),s.connect(Js),t.start(e,Math.random()*.5),t.stop(e+n+1.4),Yh(t),Gh=s,Ke(130,0,.7,.14,"sawtooth",2.6),Ke(392,.05,.5,.1,"triangle",2)}var du=()=>{yn(0,.7,.5,1800,500,.7),yn(.08,.5,.25,3500,1200,.8)},Zh=()=>{Ke(150,0,.55,.3,"sawtooth",.7),Ke(226,.02,.5,.14,"triangle",.7)},np=()=>{yn(0,.12,.7,900,300,2),Ke(120,0,.14,.4,"triangle",.5),yn(.14,.08,.4,700,300,2)},ip=()=>{for(let n=0;n<4;n++)yn(.45+n*.32,.12,.35,650,350,2)},sp=()=>{for(let n=0;n<6;n++)yn(n*.07,.07,.35,n%2?2600:1700,n%2?1800:2600,5)},jl=()=>{yn(0,.25,.4,400,1500,3),Ke(180,.02,.2,.35,"sine",2.6),Ke(520,.2,.12,.25,"triangle",1.5)},Vo=()=>{Ke(440,0,.16,.22,"triangle",.8),Ke(330,.15,.3,.22,"triangle",.7)},e1=n=>{for(let e=0;e<n;e++)Ke(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},Kh=n=>{for(let e=0;e<n;e++)Ke(1100-e*60,e*.11,.12,.2,"triangle");Ke(1320,n*.11+.05,.4,.25,"triangle"),Ke(1980,n*.11+.05,.35,.12)},t1=()=>{yn(0,.28,.42,260,900,1.2),Ke(92,0,.18,.28,"sine",.6),yn(.34,.34,.2,1300,500,1)},n1=n=>{Ke(n?150:210,0,.42,.05,"sawtooth",n?1.5:.66),yn(0,.4,.05,500,700,4)},Ql=()=>{Ke(190,0,.6,.12,"sawtooth",1.7),yn(0,.5,.12,500,900,6)},_a=()=>[1047,1319,1568,2093,2637,3136].forEach((n,e)=>Ke(n,.35+e*.07,.5,.13)),ba=()=>{Ke(300,0,1.1,.25,"triangle",4),Ke(303,0,1.1,.15,"sine",4)},i1=n=>{Ke(n?74:86,0,.13,.42,"sine",.55),yn(0,.06,.1,420,200,1)},s1=()=>{for(let n=0;n<11;n++)Ke(170+n*9,n*.085,.07,.1+n*.018,"triangle",.7)},jh=()=>{yn(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((n,e)=>Ke(n,.04+e*.055,.5,.15,"triangle"))},xa;function pu(n){if(!(!Tt||!xa&&n<.02)){if(!xa){let e=Tt.createOscillator(),t=Tt.createOscillator(),i=Tt.createGain(),s=Tt.createBiquadFilter(),r=Tt.createGain();e.type="sawtooth",e.frequency.value=128,t.frequency.value=7,i.gain.value=9,t.connect(i),i.connect(e.frequency),s.type="lowpass",s.frequency.value=620,r.gain.value=0,e.connect(s),s.connect(r),r.connect(Js),e.start(),t.start(),xa={o:e,g:r,v:0}}Math.abs(n-xa.v)<.015&&(n>0||xa.v===0)||(xa.v=n,xa.g.gain.setTargetAtTime(n*.075,Tt.currentTime,.08),xa.o.frequency.setTargetAtTime(118+n*52,Tt.currentTime,.1))}}var r1=()=>{Ke(190,0,.5,.16,"sawtooth",1.9),Ke(196,.02,.5,.12,"triangle",1.9)},kr=()=>[620,740,660,800,700,900].forEach((n,e)=>Ke(n,.18+e*.075,.09,.14,"triangle",1.25)),rl=()=>{Ke(120,0,.4,.26,"sawtooth",1.8),Ke(300,.3,.22,.2,"triangle",.6),Ke(180,.46,.25,.22,"triangle",1.7)},o1=()=>Ke(900,0,.75,.2,"triangle",.3),a1=n=>{Ke(n%2?74:66,0,.09,.2,"square",.7),yn(0,.05,.1,500,260,1.5)},rp=()=>{Ke(440,0,.12,.2,"square"),Ke(554,0,.12,.14,"square"),Ke(440,.18,.28,.2,"square"),Ke(554,.18,.28,.14,"square")},ec=()=>Ke(330,0,.22,.24,"triangle",2.1),mu=()=>{yn(0,.07,.6,1600,500,1),Ke(700,0,.09,.3,"triangle",.4)},Qh=()=>{Ke(380,0,.35,.2,"sine",1.9),yn(0,.2,.12,900,2200,1)},ef=()=>{ip(),Ke(294,.5,.28,.22,"triangle",1.25),Ke(392,.85,.5,.24,"triangle",.85)},l1=()=>{yn(0,.9,.35,1500,420,1.6),Ke(250,0,.6,.12,"sawtooth",.6)},eT=(n=1)=>{Ke(190*n,0,.17,.16,"triangle",2.3),Ke(300*n,.05,.12,.06,"sine",1.7)},tT=(n=1)=>{Ke(120,0,.16,.3*n,"sine",.55),Ke(260,.01,.22,.2*n,"triangle",1.9),yn(0,.09,.22*n,1800,500,1.2)},c1=()=>{yn(0,.42,.11,2100,1300,5),Ke(760,0,.36,.035,"sawtooth",.82)},Ts=()=>{Ke(210,0,.32,.3,"triangle",2.4),Ke(330,.16,.22,.2,"sine",1.7)};function nT(n){if(!Tt)return;let e=Tt.currentTime+.15,t=Tt.createOscillator(),i=Tt.createGain();t.type="sawtooth",i.gain.setValueAtTime(1e-4,Tt.currentTime);for(let s=0;s<12;s++){let r=e+s*.17,o=50+s*1.2;t.frequency.setValueAtTime(o,r),t.frequency.exponentialRampToValueAtTime(o*.85,r+.15),i.gain.setValueAtTime(1e-4,r),i.gain.exponentialRampToValueAtTime(.15*n,r+.008),i.gain.exponentialRampToValueAtTime(1e-4,r+.15)}t.connect(i),i.connect(Js),t.start(e),t.stop(e+2.1),Yh(t)}var op=(n,e)=>{n?(yn(0,2.5,.2*e,130,240,2.5),nT(e)):(yn(0,1.7,.14*e,640,230,1.2),Ke(420,.1,1.2,.025*e,"sine",.6))},u1=n=>{yn(0,.5+.1*n,.1+.07*n,380+90*n,800+260*n,2.2),Ke(130+26*n,0,.45+.1*n,.07+.035*n,"sawtooth",1.45)},h1=()=>{yn(0,.1,.45,2600,3800,1.5),yn(.1,1.5,.75,1500,210,.7),Ke(210,.1,.55,.3,"sawtooth",.4),Ke(105,.12,.7,.3,"triangle",.45)},ap=n=>yn(0,.45,.34*n,300,1500,1.1),tf=()=>{yn(0,.07,.7,1500,900,.9),Ke(520,.05,.12,.2,"triangle",1.6)},f1=()=>{Ke(150,0,.7,.13,"sawtooth",1.9),Ke(230,.55,.3,.16,"triangle",1.5)},lp=()=>{Ke(880,0,.12,.2,"triangle",1.3),Ke(1320,.11,.4,.22,"triangle")};function Zs(n=1,e=1,t=0){if(!Tt)return;let i=Tt.currentTime+t,s=.5+.35/n*.5,r=Tt.createOscillator(),o=Tt.createBiquadFilter(),c=Tt.createGain(),a=Tt.createOscillator(),u=Tt.createGain(),y=Tt.createGain();r.type="sawtooth",r.frequency.setValueAtTime(330*n,i),r.frequency.linearRampToValueAtTime(385*n,i+.09),r.frequency.linearRampToValueAtTime(290*n,i+s),o.type="bandpass",o.Q.value=1.1,o.frequency.value=950*Math.sqrt(n),a.frequency.value=8.5*Math.sqrt(n),u.gain.value=.42,y.gain.value=.58,a.connect(u),u.connect(y.gain),c.gain.setValueAtTime(1e-4,i),c.gain.exponentialRampToValueAtTime(.42*e,i+.05),c.gain.setValueAtTime(.42*e,i+s*.6),c.gain.exponentialRampToValueAtTime(1e-4,i+s),r.connect(o),o.connect(y),y.connect(c),c.connect(Js),r.start(i),a.start(i),r.stop(i+s+.03),a.stop(i+s+.03)}var d1=()=>{Ke(1500,0,.16,.2,"sine",1.5),Ke(2250,.17,.12,.16,"sine",.72),Ke(1500,.32,.34,.22,"sine",1.75)},p1=(n=0)=>{yn(0,.05,.5,2600,1300,3),Ke(300+n*34,0,.09,.26,"triangle",.8),Ke(620+n*60,.05,.08,.12,"square",.9)},cp=n=>{(n?[196,247,294,370,440,587]:[587,440,370,294,247,196]).forEach((t,i)=>{Ke(t,i*.13,.15,.16,"square",n?1.25:.8),Ke(t/2,i*.13,.16,.24,"triangle",n?1.3:.75),yn(i*.13,.08,.35,n?500+i*260:1800-i*220,n?1400+i*300:700,2)})},m1=()=>[[880,0],[1175,.13],[988,.26],[1568,.42]].forEach(([n,e],t)=>Ke(n,e,t===3?.3:.1,.13,"square",t===3?1.2:1)),g1=()=>{Ke(92,0,.32,.6,"sine",.45),yn(0,.16,.4,420,120,1)},y1=n=>yn(0,.34,.13,n?900:1050,n?1700:1500,1.2),nf=()=>{for(let n of[0,.24])Ke(392,n,.17,.14,"square"),Ke(494,n,.17,.12,"square")},x1=()=>{for(let n=0;n<9;n++)yn(n*.1,.05,.2,3200,5200,4),yn(n*.1+.05,.04,.16,5200,3e3,4)},up=(n,e)=>{yn(0,e,.34*n,260,900,1.4),yn(e*.3,e,.26*n,700,240,1.2)},il;function gu(n){if(!(!Tt||!il&&n<.01)){if(!il){let e=$h(),t=Tt.createBiquadFilter(),i=Tt.createGain(),s=Tt.createOscillator(),r=Tt.createGain();t.type="bandpass",t.frequency.value=420,t.Q.value=.9,s.frequency.value=.23,r.gain.value=170,s.connect(r),r.connect(t.frequency),i.gain.value=0,e.connect(t),t.connect(i),i.connect(Js),e.start(),s.start(),il={g:i,v:0}}Math.abs(n-il.v)<.03&&(n>0||il.v===0)||(il.v=n,il.g.gain.setTargetAtTime(n*.1,Tt.currentTime,.4))}}function Kl(n=1,e=1){if(!Tt)return;let t=Tt.currentTime,i=1.25,s=Tt.createOscillator(),r=Tt.createBiquadFilter(),o=Tt.createGain();s.type="sawtooth",s.frequency.setValueAtTime(128*n,t),s.frequency.linearRampToValueAtTime(172*n,t+.35),s.frequency.linearRampToValueAtTime(140*n,t+i),r.type="lowpass",r.Q.value=3,r.frequency.setValueAtTime(260,t),r.frequency.linearRampToValueAtTime(760,t+.4),r.frequency.linearRampToValueAtTime(420,t+i),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.22*e,t+.14),o.gain.setValueAtTime(.22*e,t+i*.6),o.gain.exponentialRampToValueAtTime(1e-4,t+i),s.connect(r),r.connect(o),o.connect(Js),s.start(t),s.stop(t+i+.05)}var iT=(n=0)=>{let e=[620,760,560,880][n%4];Ke(e,0,.11,.17,"triangle",1.7),Ke(e*1.55,.09,.16,.15,"triangle",n%4===2?1.35:.72),Ke(e*.5,0,.13,.08,"sawtooth",1.5)},sT=()=>{Ke(300,0,.09,.2,"sine",1.9),Ke(190,.08,.1,.2,"sine",.6)},rT=()=>{yn(0,.05,.6,2600,1500,3),yn(.07,.05,.5,3e3,1700,3),yn(.13,.16,.6,2200,700,1.4)},oT=()=>{yn(0,.16,.1,500,180,1)},aT=()=>{Ke(210,0,.09,.2,"sine",.6)},hp=(n=1)=>{for(let[e,t]of[[0,130],[.17,112],[.4,148]])Ke(t*n,e,.12,.2,"sawtooth",.72),yn(e,.1,.12,620,300,1.6)},v1=n=>{Ke(n?250:285,0,.045,.05,"sine",.6)},_1=n=>{Ke(n?330:392,0,.05,.16,"triangle",.6),yn(0,.035,.12,900,500,2)},r_={siren:[690,760,.3,"sine"],yelp:[830,260,.92,"square"],whoop:[800,640,2.3,"sawtooth"]},jr;function o_(n){let[e,t,i,s]=r_[n],r=Tt.createOscillator(),o=Tt.createOscillator(),c=Tt.createBiquadFilter(),a=Tt.createGain(),u=Tt.createOscillator(),y=Tt.createGain(),g=Tt.createGain();r.type="triangle",o.type="sawtooth",r.frequency.value=o.frequency.value=e,g.gain.value=.16,c.type="lowpass",c.frequency.value=1500,a.gain.value=0,u.type=s,u.frequency.value=i,y.gain.value=t,u.connect(y),y.connect(r.detune),y.connect(o.detune),r.connect(c),o.connect(g),g.connect(c),c.connect(a),a.connect(Js);for(let d of[r,o,u])d.start();return{kind:n,g:a,v:0,end(d){for(let x of[r,o,u])x.stop(d);Yh(r)}}}function fp(n,e){if(!Tt||!jr&&e<.01)return;let t=Tt.currentTime;jr&&(e<.01||jr.kind!==n)&&(jr.g.gain.setTargetAtTime(0,t,.12),jr.end(t+.8),jr=null,e<.01)||(jr||(jr=o_(n)),Math.abs(e-jr.v)>.02&&(jr.v=e,jr.g.gain.setTargetAtTime(.075*e,t,.1)))}var Zg=(n,e)=>{if(!Tt)return;let t=Tt.currentTime,i=o_(n);i.g.gain.setTargetAtTime(.1,t,.05),i.g.gain.setTargetAtTime(0,t+e,.14),i.end(t+e+.9)},i_={toot(){for(let n of[0,.22])Ke(349,n,.16,.15,"square"),Ke(440,n,.16,.11,"square")},beep(){for(let n of[0,.13,.26])Ke(587,n,.08,.13,"square"),Ke(740,n,.08,.1,"square")},posh(){[784,988,1175,1568].forEach((n,e)=>{Ke(n,e*.15,.9,.16,"triangle"),Ke(n*2.76,e*.15,.5,.03),Ke(n/2,e*.15,.5,.08)})},bus(){yn(0,.55,.34,5200,2400,.8);for(let n of[233,294])Ke(n,.34,.42,.14,"square")},meep(){for(let n of[0,.15])Ke(880,n,.09,.12,"square"),Ke(1109,n,.09,.06,"square")},putt(){for(let n=0;n<7;n++)Ke(88,n*.1,.08,.34,"sawtooth",.6),yn(n*.1,.05,.22,700,200,1);Ke(262,.72,.3,.14,"square"),Ke(330,.72,.3,.1,"square")},airhorn(){for(let n of[139,175,208])Ke(n,0,.32,.15,"sawtooth"),Ke(n,.36,.7,.15,"sawtooth")},backing(){for(let n of[0,.42,.84])Ke(1245,n,.22,.09,"square");yn(0,1.1,.1,240,520,2)},whoosh(){yn(0,1.1,.42,300,2100,.9),Ke(120,0,.9,.12,"sawtooth",2.1)},zap(){Ke(220,0,.55,.13,"sawtooth",5.2),Ke(1760,.16,.5,.1,"triangle",.28),[1319,1568,2093,2637].forEach((n,e)=>Ke(n,.5+e*.07,.16,.09,"triangle"))},chime(){[659,523].forEach((n,e)=>{Ke(n,e*.42,1.1,.2,"triangle"),Ke(n*2,e*.42,.7,.06),Ke(n*3.01,e*.42,.35,.025)}),yn(.75,1.3,.12,260,1100,.8)},moo(){Kl(.95,1.1)},ding(){for(let n of[0,.16,.32,.48])Ke(2093,n,.24,.1,"triangle"),Ke(2637,n,.2,.05,"triangle");for(let n of[.8,1])Ke(392,n,.14,.12,"square"),Ke(494,n,.14,.08,"square")},siren(){Zg("siren",3.2)},yelp(){Zg("yelp",2.2)},whoop(){Zg("whoop",1.8)},winch(){for(let n=0;n<8;n++)Ke(150+n*9,n*.075,.06,.13,"square",1.1),yn(n*.075,.035,.16,2200,1200,3);Ke(120,0,.62,.1,"sawtooth",1.5),yn(.66,.06,.5,2600,1400,3),Ke(1180,.66,.42,.1,"triangle",.98),Ke(1770,.66,.26,.05,"triangle",.98)},vroom(){let n=0;for(let[e,t]of[[130,.42],[165,.42],[196,.75]])Ke(e,n,t,.13,"sawtooth",1.9),Ke(e*2,n,t,.05,"square",1.9),yn(n,t,.08,700,2200,1),n+=t},rev(){for(let[n,e]of[[0,.32],[.36,.32],[.72,.62]])Ke(84,n,e,.24,"sawtooth",1.7),Ke(168,n,e,.07,"square",1.7)},roar(){for(let n=0;n<12;n++)Ke(58+22*Math.sin(n*.5),n*.085,.1,.28,"sawtooth",n%2?.8:1.2);yn(0,1,.24,240,800,.8),Ke(110,.95,.5,.16,"sawtooth",.6)},boing(){Ke(220,0,.3,.24,"triangle",2.4),Ke(520,.22,.34,.14,"triangle",.45);for(let n=0;n<5;n++)yn(.55+n*.07,.04,.16,5200,3600,3);[523,659,784].forEach((n,e)=>Ke(n,.6+e*.12,.16,.09,"square"))},snort(){yn(0,.24,.34,520,260,1.4),yn(.32,.3,.38,560,240,1.4),Kl(.7,1)},neigh(){for(let n=0;n<9;n++)Ke(980-n*62+n%2*90,n*.075,.1,.11,"sawtooth",.86);yn(.62,.35,.2,900,420,1.2),[1568,1976,2349,3136].forEach((n,e)=>Ke(n,.25+e*.09,.3,.06,"triangle"))},grumble(){for(let n=0;n<13;n++)Ke(96+26*Math.sin(n*.55),n*.075,.085,.24,"sawtooth",n%2?.8:1.15);Ke(210,.2,.7,.1,"triangle",.55)},rumble(){Zh()}},dp=n=>n in r_,b1=()=>{Ke(620,0,.3,.16,"triangle",.97),Ke(1130,0,.2,.09,"triangle",.97),Ke(150,0,.12,.3,"sine",.6)},pp=n=>(i_[n]||i_.toot)(),w1=()=>{for(let n=0;n<9;n++)yn(n*.055,.05,.2,1500+n*130,700,2.2),Ke(150+n*14,n*.055,.04,.09,"square");Ke(420,.52,.12,.14,"triangle",1.5)};var{min:a_,max:gr,abs:Ur,sin:yi,cos:S1,exp:E1,floor:l_,atan2:lT,PI:As}=Math,to=(n,e,t)=>n<e?e:n>t?t:n,yu=(n,e,t)=>n+(e-n)*t,M1=(n,e)=>1-E1(-n*e),Wo=n=>(n=to(n,0,1),n*n*(3-2*n)),tc=(n=0,e=0,t=0)=>new he(n,e,t);function c_({scene:n,M:e,blob:t,G:i,act:s,X:r,Z:o,seen:c,camera:a,next:u,onward:y,met:g}){let d=new Nt;n.add(d);let x=St({lump:.55,freq:.45,round:!0}),w=St({lump:.4,freq:.6,round:!0}),A=(Fe,Me,Ue)=>{let ot=new wt(Fe,Me);return ot.frustumCulled=!1,Ue.add(ot),ot},f=new Oi(1,1);f.rotateX(-As/2);let p=Fe=>{let Me=A(f,fi(t,Fe),d);return Me.renderOrder=-3,Me.position.y=.07,Me},_=1.3,E=4.5,S=new Nt;S.rotation.order="YXZ",S.scale.setScalar(_),d.add(S),A(jt(e.beeBody),x,S).name="bee";let T=jt(e.beeWing),v=[0,1].map(Fe=>{let Me=A(T,w,S);return Me.position.set(Fe?-.42:.42,.74,0),Me}),m=p(.95),M=tc(),N=tc(),R=tc(),I=tc(),B=tc(),L=null;function D(Fe){let Me=r(i.run)+i.o,Ue=o(i.run)+.3,ot=M.x-Me,J=M.z-Ue,Q=Math.hypot(ot,J)||1,Oe=3.9,nt=i.y+8.4;Q>Oe||M.y>nt||M.y<i.y-1||(M.x=Me+ot/Q*Oe,M.z=Ue+J/Q*Oe,L.how||(g.add(Fe),Object.assign(L,{how:"bonk",t:0,lock:ot<0?-1:1,high:to(M.y,3.5,6.5)}),Ts(),kr(.2),s.count("beebonk")))}function z(Fe,Me){let Ue=i.mode==="title",ot=Ue?Ol[0]:u(Ol,30);if(S.visible=m.visible=!!ot&&(Ue||Ur(ot.at-i.run)<c()),!S.visible)return L=null,0;(!L||L.b!==ot)&&(L={b:ot,lock:null,how:null,t:0,said:!1},M.set(r(ot.at)+ot.side*7,5,o(ot.at+1))),R.copy(M);let J=ot.side,Q=ot.at-i.run,Oe=(Q-E)/gr(i.speed,4),nt=3.5,Ae=As,fe=0,ie=0;if(Ue)I.set(.64+.03*yi(Me*.7),.36+.05*yi(Me*1.9),.5).unproject(a).sub(a.position).normalize().multiplyScalar(17).add(a.position),I.distanceTo(M)>8&&M.copy(I),nt=7,Ae=lT(M.x-a.position.x,M.z-a.position.z)+.35*yi(Me*.8),fe=.14*yi(Me*2.6);else if(L.how){let me=L.t+=Fe;if(L.how==="bonk"&&me<1.7){let ye=Wo(me/.5);I.set(r(i.run+5*ye)+i.o+L.lock*(4.2+2.6*ye),L.high+1.6*yi(a_(1,me/.7)*As)-1*ye,o(i.run+3+6*ye)),nt=12,Ae=As+me*11*(1-.5*ye),fe=.9*yi(me*15)*(1-me/1.7),ie=.4*yi(me*12)}else if(L.how==="fed"&&me<2.6){let ye=me-L.wait,ne=gr(i.run+9,ot.at-14);I.set(r(ne)+J*3.2+(ye>0?1.7*yi(ye*5.2):0),4.4+(ye>0?1.4*(1-S1(ye*5.2)):0),o(ne)),nt=ye>0?9:6,fe=ye>0?.4*yi(ye*11):0}else if(L.how==="hit"&&me<1.9){let ye=Wo(me/.7),ne=i.run+E+.2+8.3*ye;I.set(r(ne)+yu(L.lock,i.o*.4+3.4*yi(me*4.4),ye),2+2.8*Wo(me/.45)+.6*ye*yi(me*8),o(ne+1.5*ye*S1(me*4.4))),nt=60,fe=.55*yi(me*4.4+1.5)}else if(L.how==="miss"&&me<.8){let ye=L.lock-i.o;I.set(r(ot.at)+L.lock+(ye<0?-1:1)*gr(0,2.75-Ur(ye)),1.15,o(ot.at)),nt=14,Ae=As+me*9,fe=.4*yi(me*20)}else I.set(r(gr(ot.at,i.run+16))+J*26,15,o(gr(ot.at,i.run+16))),nt=1.7,Ae=J>0?-As/2:As/2}else if(i.tall||!y()||g.has(ot)){L.lock=null,L.said=!1;let me=Wo((26-Q)/14);I.set(r(ot.at)+J*yu(6.6,4.6,me)+.6*yi(Me*3),5+.5*me+.4*yi(Me*2.3),o(ot.at+1)),fe=.3*me*yi(Me*7)}else if(Oe>2.5)I.set(r(ot.at)+J*(6.4+.9*yi(Me*.9)),5+.45*yi(Me*2),o(ot.at+1));else if(Oe>.95){L.said||(L.said=!0,r1());let me=Wo((2.5-Oe)/.9);I.set(r(ot.at)+yu(J*6.4,i.o*.7+J*1.6,me),5.2+1.7*me+.25*yi(Me*9),o(ot.at+1)),nt=5,fe=.28*me*yi(Me*13),ie=-.25*me}else{L.lock===null&&(L.lock=to(i.o+i.vo*.12,-6.5,6.5),B.copy(M),B.z-=o(ot.at));let me=to((.95-Oe)/.95,0,1),ye=me*me*(2.2-1.2*me);if(I.set(yu(B.x,r(ot.at)+L.lock,Wo(me*1.15)),yu(B.y,2,ye),o(ot.at)+yu(B.z,0,me)),nt=60,ie=-.75*yi(a_(1,me*1.2)*As),Q<E+.1){let ne=Ur(i.o-L.lock)<2.3?"hit":"miss";g.add(ot),L.how=ne,L.t=0,ne==="hit"?(s.spill(),s.hop(3),i.shock=.9,s.slow(8,.4),s.count("bee")):(s.puffs(I.set(r(ot.at)+L.lock,.3,o(ot.at)),7),_s(),s.count("beemiss")),I.copy(M)}}M.lerp(I,M1(nt,Fe)),i.tall&&!Ue&&D(ot);let l=to((M.x-R.x)/gr(Fe,.001)*.05,-.6,.6);S.position.copy(M);let P=(Ae-S.rotation.y)%(2*As);P>As&&(P-=2*As),P<-As&&(P+=2*As);let C=M1(8,Fe);S.rotation.y+=P*C,S.rotation.z+=(fe+l-S.rotation.z)*C,S.rotation.x+=(ie-S.rotation.x)*C;let K=.3+.62*yi(Me*47);v[0].rotation.z=K,v[1].rotation.z=As-K;let _e=M.y/Bn[1],oe=to(4.4-M.y*.3,1.6,3.8);return m.position.x=M.x-Bn[0]*_e*.5,m.position.z=M.z-Bn[2]*_e*.5,m.scale.set(oe,1,oe),Ue?0:to(1.15-Ur(Q)/34,0,1)*(L.lock!==null&&!L.how?1.4:1)}let W=8,O=1.16,se=1.12,U=new Nt;d.add(U);let F=["#f58cc2","#a67be2","#5ea9ee"].map(Fe=>jt(Lr(e.grubSeg,"grub",Fe))),H=Object.assign(A(jt(Lr(e.grubHead,"grub","#f58cc2")),w,U),{name:"grubHead"}),Z=(Fe,Me,Ue)=>{let ot=new as(Fe,Me,Ue);return ot.frustumCulled=!1,U.add(ot),ot};H.rotation.order="YXZ";let q=F.map(Fe=>Object.assign(Z(Fe,w,3),{name:"grubSeg"})),h=Z(f,fi(t,.8),W+1),le=Array.from({length:W+1},(Fe,Me)=>({row:Me?q[Me%3]:null,at:l_((Me-1)/3),sq:0,v:0,x:0,y:0})),de=new zn,be=new ei,ee=tc(),We=tc(0,1,0);h.renderOrder=-3,q.forEach((Fe,Me)=>{Fe.count=le.filter(Ue=>Ue.row===Fe).length});let it=null,$e=.7,kt=Fe=>{Fe.v+=11,it&&!it.t&&(it.t=.001)};function Vt(Fe,Me){let Ue=i.mode==="title",ot=Ue?null:u(da,24);if(U.visible=!!ot&&Ur(ot.at-i.run)<c(),!U.visible){it=null;return}if(!it||it.g!==ot){it={g:ot,o:-8.5,over:null,t:0,shy:0,f:i.f};for(let oe of le)oe.sq=oe.v=0}let J=ot.dir,Q=(i.run-ot.at)*i.f,Oe=-Q/gr(i.speed,4);it.f!==i.f&&!(i.turn>0)&&(it.f=i.f,Ur(Q)>5&&(it.over=null,it.t=0));let nt=da.indexOf(ot),Ae=0;i.f<0?Ae=Q>8||it.o>$e+.4?1.6:0:Q<-9?Ae=to(($e-it.o)/gr(Oe-.7,.15),0,2.4):Q>8&&(Ae=1.6),it.o+=Ae*Fe,it.over===null&&Q>-4.6&&(it.over=!i.tall&&!i.sky&&J*i.o<it.o+2&&J*i.o>it.o-11,it.over||s.count("dodge")),it.over&&it.t===0?Q<-2.2?(i.y=gr(i.y,.75*Wo((Q+4.6)/2.4)),i.vy=0,i.nose=.42):(it.t=.001,i.y=gr(i.y,.75),i.vy=6.6,i.nose=0,s.party(1.1),Ts(),kr(),s.count("bounce")):it.t>0&&(it.t+=Fe);let fe=it.over===!1&&Q>-8&&Q<5?gr(0,it.o+2.1-J*i.o):0;it.shy+=(fe-it.shy)*M1(14,Fe);let ie=Me*5.2,l=to(Ae,0,1),P=it.t>0?E1(-it.t*1.6):0,C=o(ot.at),K=r(ot.at);le.forEach((oe,me)=>{let ye=it.o-it.shy*E1(-me*.5)-(me?1.36+(me-1)*O:0)-.1*yi(ie-me*.8)*l,ne=K+J*ye,Te=i.tall&&Ur(Q)<3.6&&Ur(J*ye-i.o)<2.8?.36*Wo((3.6-Ur(Q))/1.2):it.over&&Q>-3.4&&Q<2.8&&Ur(J*ye-i.o)<1.7?.42*Wo((Q+3.4)/1.6):0;oe.v+=((Te-oe.sq)*260-oe.v*11)*Fe,oe.sq+=oe.v*Fe;let re=to(oe.sq,-.25,.5),st=C+.45*yi(me*.75+.6)*(me?1:0),$=.16*gr(0,yi(ie-me*.8))*l+P*.3*Ur(yi(it.t*13-me*.7));oe.x=ne,oe.y=$,oe.z=st,ee.set(se*(1+re*.55),se*(1-re),se*(1+re*.55)),oe.row?oe.row.setMatrixAt(oe.at,de.compose(N.set(ne,$,st),be.setFromAxisAngle(We,-J*As/2),ee)):(H.position.set(ne,$,st),H.scale.copy(ee)),h.setMatrixAt(me,de.compose(N.set(ne-.35,.07,st-.2),be.identity(),ee.set(me?2.5:2.9,1,me?2.4:2.8)))});for(let oe of[...q,h])oe.instanceMatrix.needsUpdate=!0;let _e=Wo((Q+24)/12)*(Q<6?1:0);H.rotation.y=-J*As/2*(1-_e)+-J*As*.92*_e,H.rotation.x=.1*yi(Me*2.3)*l,H.rotation.z=P*.25*yi(it.t*12),!(!i.tall||Q<-3||Q>3||it.t)&&(it.t=.001,kr())}let vt=58,Ut=["#f58cc2","#5ea9ee","#ffb04a"].map(Fe=>jt(Lr(e.flutter,"flutter",Fe))),He=jt(e.flutterBody),Ie=[0,1,2].map(Fe=>{let Me=new Nt,Ue=[0,1].map(()=>A(Ut[Fe%3],w,Me));return A(He,w,Me),Me.rotation.order="YXZ",d.add(Me),Ue[0].position.x=.05,Ue[1].position.x=-.05,{g:Me,w:Ue,shade:p(.6)}}),De=(Fe,Me)=>{let Ue=yi(Fe*91.7+Me*47.3)*9301.7;return Ue-l_(Ue)};function tt(Fe,Me){let Ue=i.mode==="title"||i.back?130:8,ot=Math.ceil((i.s-Ue)/vt),J=ut.uWet.value>0;Ie.forEach((Q,Oe)=>{let nt=ot+((Oe-ot)%3+3)%3,Ae=(nt%11+11)%11,fe=nt*vt;if(Q.g.visible=Q.shade.visible=!J&&Ur(fe-i.s)<c(),!Q.g.visible)return;let ie=Me*.7+Ae*2,l=nt%2?1:-1,P=Mn(fe)+l*(8.6+1.2*De(Ae,1))+1.7*yi(ie),C=3.4+1.6*De(Ae,2)+.7*yi(ie*2.1)+.12*yi(Me*15+Oe),K=-fe+1.7*S1(ie*.8),_e=.95*Ur(yi(Me*8.5+Oe*1.3))+.12;Q.g.position.set(P,C,K),Q.g.rotation.set(.5,ie*.6+Ae,.2*yi(ie)),Q.g.scale.setScalar(1.15),Q.w[0].rotation.z=_e,Q.w[1].rotation.z=As-_e,Q.shade.position.set(P-Bn[0]*C*.6,.07,K-Bn[2]*C*.6),Q.shade.scale.set(1.5,1,1.5)})}return{root:d,step(Fe,Me){let Ue=z(Fe,Me);Vt(Fe,Me),tt(Fe,Me),pu(Ue)},fresh(){L=it=null,pu(0)},solids(Fe){S.visible&&L&&i.mode!=="title"&&Fe(M.x,M.z,1.6,M.y-1.1,M.y+1.1,()=>{M.y=gr(1.2,M.y-.7)},null),U.visible&&le.forEach((Me,Ue)=>Fe(Me.x,Me.z,Ue?.9:1.02,Me.y,Me.y+(Ue?1.66:2.32)*(1-to(Me.sq,-.2,.4)),kt,Me))},hungry(Fe){let Me=L&&!L.how&&!g.has(L.b)&&S.visible?L.b:null,Ue=Me?(Me.at-i.run-E)/gr(i.speed,4):9;return Ue<Fe&&Ue>.12?Me:null},feed(Fe){L.how="fed",L.t=0,L.wait=Fe},mouth(Fe){return Fe.set(M.x,M.y-.5,M.z)},shift(Fe){M.z+=Fe},drift(Fe){return da.forEach((Me,Ue)=>{let ot=Me.at-i.run;ot<34&&ot>-5&&(Fe=i.plan.grub===Ue?to(Fe,-1,0)*Me.dir:Me.dir*5.6)}),Ol.forEach(Me=>{let Ue=Me.at-i.run;Ue<24&&Ue>-3&&(Fe=0)}),Fe},showAll(Fe){for(let Me of d.children)Me.visible=Fe},test:{get fly(){return L},get walk(){return it},bee:S,parts:le,p:M}}}var{min:nc,max:cr,abs:Ks,sin:vi,cos:Go,exp:A1,floor:T1,atan2:u_,PI:ol,random:us,hypot:h_}=Math,ic=bn*2+Pr,Xo=(n,e,t)=>n<e?e:n>t?t:n,qo=(n,e,t)=>n+(e-n)*t,_o=(n,e)=>1-A1(-n*e),bo=n=>(n=Xo(n,0,1),n*n*(3-2*n)),al=(n=0,e=0,t=0)=>new he(n,e,t),R1=2.1;function f_({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:c,Z:a,seen:u,camera:y,next:g,onward:d,met:x}){let w=new Nt;n.add(w);let A=St({lump:.42,freq:.55,round:!0}),f=St({lump:.5,freq:.13,round:!0}),p=(ve,Xe,xe)=>{let Qe=new wt(typeof ve=="string"?jt(e[ve]):ve,Xe);return typeof ve=="string"&&(Qe.name=ve),Qe.frustumCulled=!1,xe.add(Qe),Qe},_=new Oi(1,1);_.rotateX(-ol/2);let E=(ve,Xe,xe,Qe=w)=>{let Lt=new as(ve,Xe,xe);return Lt.frustumCulled=!1,Qe.add(Lt),Lt},S=ve=>{let Xe=Ll[ve],xe=12,Qe=new Oi(Xe*2,Xe*2,xe,xe),Lt=Object.keys(Ll).indexOf(ve),lt=Qe.attributes.uv;Qe.rotateX(-ol/2);for(let Dt=0;Dt<lt.count;Dt++)lt.setXY(Dt,(Lt%4+lt.getX(Dt))/4,(3-T1(Lt/4)+lt.getY(Dt))/4);let Gt=p(Qe,fi(i,.6),w);return Gt.position.y=.06,Gt.renderOrder=-4,Gt},T=new zn,v=new ei,m=new gs,M=al(),N=al(),R=al(),I=()=>r.mode==="collect",B=(ve,Xe)=>{let xe=vi(ve*91.7+Xe*47.3)*9301.7;return xe-T1(xe)},L=(ve,Xe,xe,Qe,Lt,lt,Gt=0,Dt=0,mn=0)=>ve.setMatrixAt(Xe,T.compose(N.set(xe,Qe,Lt),v.setFromEuler(m.set(Gt,Dt,mn)),M.set(lt,lt,lt))),D=44,z=["#46a04a","#7dc84c"].map(ve=>E(jt(Lr(e.jungleLeafFar,"jungle",ve)),A,D/2)),W=Array.from({length:D},()=>({t:9,life:1}));function O(ve,Xe,xe,Qe,Lt,lt,Gt=0){for(let Dt of W){if(!ve)break;if(Dt.t<Dt.life)continue;ve--;let mn=us()*6.283;Object.assign(Dt,{t:0,life:1.1+us()*.8,x:Xe+(us()-.5)*Lt,y:xe+(us()-.5)*Lt*.6,z:Qe+(us()-.5)*2,vx:Go(mn)*lt,vy:lt*(.3+us()*.7),vz:vi(mn)*lt+Gt,r:us()*6,w:(us()-.5)*12,k:.32+us()*.3,fall:Gt?1.5:7})}}function se(ve){let Xe=[0,0];W.forEach((xe,Qe)=>{if(xe.t+=ve,xe.t>=xe.life)return;xe.vy-=xe.fall*ve,xe.vx*=A1(-.8*ve),xe.x+=xe.vx*ve,xe.y=cr(.1,xe.y+xe.vy*ve),xe.z+=xe.vz*ve,xe.r+=xe.w*ve;let Lt=Qe%2;L(z[Lt],Xe[Lt]++,xe.x,xe.y,xe.z,xe.k*nc(1,xe.t*8,(xe.life-xe.t)*4),xe.r,xe.r*.7,xe.r*.4)}),z.forEach((xe,Qe)=>{xe.count=Xe[Qe],xe.visible=Xe[Qe]>0,xe.instanceMatrix.needsUpdate=!0})}let U={p:0,swell:0,wind:0},F=null;function H(ve){let Xe=U.p%1;U.p+=ve/6.8;let xe=U.p%1,Qe=xe<.42?bo(xe/.42):1-bo((xe-.5)/.42),Lt=ic-r.run,lt=r.mode==="title"?.35:bo((170-Lt)/95),Gt=r.mode==="title"?.35:.35+.65*bo((190-Lt)/150);!(F&&F.big>0)&&ie.wake<.2&&(xe<Xe&&op(!0,Gt),Xe<.5&&xe>=.5&&op(!1,Gt));let Dt=F?F.big:0;U.swell+=(Dt-U.swell)*_o(Dt>U.swell?3:9,ve),U.wind+=((F?F.wind:0)-U.wind)*_o(F&&F.wind>0?14:3,ve),ut.uHeave.value.set((.75+1.75*Qe)*(1-.8*lt)+1.5*U.swell,0,.0028,U.wind*(1+.13*vi(ut.uTime.value*11)))}let Z=1.12,q=-1.7,h=(ve,Xe)=>{let xe=new Nt,Qe=new Nt;w.add(xe),xe.scale.setScalar(ve),xe.add(Qe);let Lt=(vn,Cn)=>p(jt(Xe?Xe(e[vn]):e[vn]),A,Cn),lt=[Lt("walker",Qe)],Gt=[Lt("walkerFar",Qe)],Dt=new Nt;Dt.position.set(0,2.9,.93),Qe.add(Dt);let mn=p("walkerEyes",A,Dt),Ct=p("walkerLids",A,Dt),gn=p("walkerLidsFar",A,Dt),tn=[-.5,.5].map(vn=>{let Cn=p("walkerLeg",A,xe);return Cn.position.x=vn,Cn}),$n=[-1,1].map(vn=>{let Cn=new Nt;return Qe.add(Cn),lt.push(Lt("walkerArm",Cn)),Gt.push(Lt("walkerArmFar",Cn)),Cn.position.set(vn*.82,2.95,.15),Cn.rotation.y=vn<0?ol:0,Cn});return{g:xe,body:Qe,eyes:mn,lids:Ct,lids2:gn,legs:tn,arms:$n,whole:lt,rough:Gt,size:ve,shade:S("walker"),up:0,vu:0,eye:0,raise:[0,0]}},le=ve=>{let Xe=ve.col.slice();for(let xe=0;xe<Xe.length;xe+=4){let[Qe,Lt,lt]=[Xe[xe],Xe[xe+1],Xe[xe+2]];if(Lt>Qe*1.15&&Lt>110){let Gt=Xo((Qe-40)/75,0,1);Xe[xe]=qo(214,255,Gt),Xe[xe+1]=qo(96,146,Gt),Xe[xe+2]=qo(190,214,Gt)}}return{...ve,col:Xe}},de=h(Z,null),be=h(.52,le),ee=null,We=new Nt,it=St({lump:.5,freq:.62,glow:.1});w.add(We),[[0,.52,0],[-.52,.12,.16],[.52,.12,.1]].forEach(([ve,Xe,xe],Qe)=>{let Lt=p(s.coin,it,We);Lt.position.set(ve,Xe,xe),Lt.rotation.z=[0,.35,-.35][Qe]});let $e=0;function kt(ve,Xe,xe,Qe,Lt,lt,Gt,Dt,mn,Ct,gn){ve.vu+=(((Dt?1:0)-ve.up)*150-ve.vu*11)*mn,ve.up+=ve.vu*mn,ve.eye+=((Dt?1:0)-ve.eye)*_o(11,mn);let tn=Xo(ve.vu*.035,-.12,.12),$n=vi(Ct*.9+ve.size*9)>.988;ve.g.position.set(Xe,Qe,xe),ve.g.rotation.y=Lt,ve.body.position.y=ve.up+.1*Ks(vi(Gt))*lt,ve.body.rotation.z=.09*vi(Gt)*lt+.02*vi(Ct*1.1),ve.body.scale.set(1-tn*.5,1+tn,1-tn*.5),ve.eyes.visible=ve.eye>.15&&!$n,ve.eyes.scale.set(1,cr(.12,ve.eye),1),ve.lids2.visible=!ve.eyes.visible&&ve.far,ve.lids.visible=!ve.eyes.visible&&!ve.far;for(let vn of ve.whole)vn.visible=!ve.far;for(let vn of ve.rough)vn.visible=ve.far;ve.legs.forEach((vn,Cn)=>{let Hn=Gt+Cn*ol;vn.position.y=ve.up+cr(0,Go(Hn))*.22*lt,vn.rotation.x=vi(Hn)*.55*lt,vn.visible=ve.up>.05}),ve.arms.forEach((vn,Cn)=>{let Hn=gn&&gn[0]===(Cn?1:-1)?gn[1]:0;ve.raise[Cn]+=(Hn-ve.raise[Cn])*_o(12,mn),vn.rotation.z=-1.25+.25*vi(Gt+Cn*ol)*lt+ve.raise[Cn]}),ve.shade.position.set(Xe,.06,xe),ve.shade.scale.setScalar(ve.size*(1-nc(.5,Qe*.08)))}function Vt(ve,Xe){let xe=r.mode==="title"?null:g(Bl,26),Qe=!!xe&&Ks(xe.at-r.run)<u();for(let Ce of[de,be])Ce.g.visible=Ce.shade.visible=Qe;if(!Qe){ee=null,$e=0,We.visible=!1;return}if(!ee||ee.g!==xe){ee={g:xe,o:-11,y:0,vy:0,how:null,five:!1,said:!1,stride:0,f:r.f,calm:0,aside:0};for(let Ce of[de,be])Ce.up=Ce.vu=Ce.eye=0}let Lt=xe.dir,lt=(r.run-xe.at)*r.f,Gt=-lt/cr(r.speed,4),Dt=lt>-54||ee.said;Dt&&!ee.said&&(ee.said=!0,f1()),ee.f!==r.f&&!(r.turn>0)&&(ee.f=r.f,Ks(lt)>7&&(ee.how=null,ee.five=!1));let mn=0;ee.how==="bump"?mn=Xo((ee.aside-ee.o)*9,-15,15):de.up>.8&&(mn=r.f<0||lt>6?ee.o<12.5?2.4:0:lt<-6.5?Xo((q-ee.o)/cr(Gt-.6,.15),0,3.6):0),ee.o+=mn*ve,ee.stride+=(2+nc(9,Ks(mn))*2.2)*ve*(Ks(mn)>.05?1:0);let Ct=Lt*r.o,gn=Ct>ee.o+2.3||Ct<ee.o-5.6,tn=d()&&!r.tall&&(!x.has(xe)||ee.five);ee.calm=cr(0,(ee.calm||0)-ve),!ee.how&&lt>-5&&(ee.how="pass",gn&&tn&&!ee.five&&o.count("dodge")),!I()&&ee.how==="pass"&&gn&&tn&&!ee.five&&lt<-1&&(ee.five=!0,x.add(xe)),Dt&&!r.sky&&[[0,0,r.tall?2.7:2.15],[-3.5,1.1,r.tall?2.3:1.7]].forEach(([Ce,Re,Pe])=>{let bt=Ct-(ee.o+Ce),Ft=-3.6-Re*r.f-(r.tall?.6:0),It=bt<0?-1:1;if(!(Ks(bt)>=Pe||ee.y>2||lt<Ft||lt>2.4)){if(lt>-1.6){r.o+=Lt*It*(Pe-Ks(bt))*_o(16,ve),r.vo*Lt*It<0&&(r.vo=0);return}ee.calm>0||(ee.calm=.7,ee.how="bump",ee.five=!1,ee.aside=r.f<0?cr(ee.o,Ct+8):nc(ee.o-2,Ct-4.6),ee.vy=7.5,de.vu-=7,be.vu-=7,o.bump(),O(16,c(xe.at)+Lt*ee.o,4.6,a(xe.at)+1.5*r.f,4,4),x.has(xe)||o.spill(),x.add(xe),kr(),o.count("bump"))}}),(ee.vy||ee.y>0)&&(ee.vy-=25*ve,ee.y+=ee.vy*ve,ee.y<=0&&(ee.y=ee.vy=0,de.vu-=5,be.vu-=5,_s())),ee.five&&!ee.done&&lt>-.8&&(ee.done=!0,o.hand(R),O(9,R.x,R.y,R.z,.8,3.4),tf(),o.treat(We.position,3),o.party(1.1),o.count("five"),de.vu+=6,be.vu+=7),de.far=be.far=Ks(lt)>58;let $n=Xo(Ks(mn),0,1),vn=bo((lt+26)/16)*(lt<5?1:0),Cn=Lt*qo(.95,.12,vn)*($n||vn?1:.3),Hn=Dt&&de.up>.6&&lt<1.6&&!r.tall&&d()&&ee.how!=="bump",Vn=Hn?[Lt,ee.five&&lt>-3.4?.36:1.15+.12*vi(Xe*8)]:lt>0&&lt<14?[Lt,1.7+.35*vi(Xe*9)]:null,Yi=c(xe.at)+Lt*ee.o,en=a(xe.at);kt(de,Yi,en,ee.y,Cn,$n,ee.stride,Dt,ve,Xe,Vn);let Dn=Hn&&!ee.done&&(ee.five||!x.has(xe));if($e+=((Dn?1:0)-$e)*_o(Dn?9:30,ve),We.visible=$e>.03,We.visible){let Ce=de.arms[Lt>0?1:0];Ce.updateWorldMatrix(!0,!1),Ce.localToWorld(We.position.set(2,1.25,0)),We.position.y+=.35,We.position.z+=.65,We.rotation.set(0,.5*vi(Xe*2.2),.05*vi(Xe*3)),We.scale.setScalar(1.5*$e)}let k=ee.o-3.5,ae=ee.o>-10.9?$n:0;kt(be,c(xe.at)+Lt*k,en+1.1,ee.y*.8+.22*Ks(vi(ee.stride*1.9))*ae,Cn,ae,ee.stride*1.9,Dt&&lt>-48,ve,Xe+1,lt>-20&&lt<14?[Lt,1.6+.4*vi(Xe*11)]:null)}let vt=ve=>{ve.vu-=7,O(5,ve.g.position.x,4.6*ve.size,ve.g.position.z+1,3*ve.size,3)},Ut=Array.from({length:9},()=>({x:0,y:0,z:0})),He=[al(),al(),al(),al()],Ie=new Nt;w.add(Ie),p("crocTail",St({lump:.5,freq:.3,round:!0,neck:He}),Ie);let De=9,tt=E(_,fi(t,.62),De);tt.renderOrder=-3;let Fe=17.5,Me=null,Ue=al();function ot(ve,Xe){let xe=r.mode==="title"?null:g(Hl,26),Qe=!!xe&&Ks(xe.at-r.run)<u();if(Ie.visible=tt.visible=Qe,!Qe){Me=null;return}(!Me||Me.q!==xe)&&(Me={q:xe,how:null,phi:1.1,h:1.2,jump:!1,n:0});let Lt=xe.side,lt=(r.run-xe.at)*r.f,Gt=-lt/cr(r.speed,4),Dt=d()&&!Me.how&&!x.has(xe),mn=.55,Ct=17.8;Me.jump&&Dt&&o.hang(Gt);let gn=(Me.how?-1:1)*(1.1+.1*vi(Xe*1.3)),tn=1.1+.45*vi(Xe*1.9),$n=4,vn=3.2,Cn=Lt*r.o>-1.7;if(Dt&&Gt<3.6&&Gt>mn){let en=(3.6-Gt)*2.75;gn=1-.42*(.5-.5*Go(en)),tn=5+.5*vi(en),vn=6.4,$n=7;let Dn=T1(en/ol);Dn>Me.n&&(Me.n=Dn,Dn%2&&ap(.5))}else if((Dt||Me.how)&&Gt<=mn&&Gt>-mn){Me.sung||(Me.sung=!0,ap(1));let en=(mn-Gt)/(2*mn);gn=qo(1,-1,bo(en)),tn=qo(4.4,r.tall?.9:I()&&(Cn||Me.jump)?2.75:1.35,bo(en*2.6)),vn=4.6,$n=40}Dt&&r.tall&&Gt<.36&&(Me.leap||(Me.leap=!0,o.hop(6.6))),Dt&&Gt<.03&&(x.add(xe),r.tall?Me.how="over":Me.jump?(Me.how="over",o.mateHead(R),o.treat(R.setY(R.y-1),3),o.party(1.2),o.count("over")):Cn?(Me.how="swish",r.whirl=1.5,o.spill(),o.hop(4.6),o.slow(5,1),r.shock=1.3,Ts(),ba(),o.count("swish")):(Me.how="miss",o.count("missed")));let Hn=_o($n,ve);Me.phi+=(gn-Me.phi)*Hn,Me.h+=(tn-Me.h)*Hn,Me.arch=(Me.arch??vn)+(vn-(Me.arch??vn))*_o($n,ve);let Vn=Me.phi,Yi=.1*vi(Xe*2.1);Ie.position.set(c(xe.at)+Lt*Fe,0,a(xe.at)),Ie.rotation.y=Lt*ol/2,He[0].set(0,-.2,0),He[1].set(Lt*vi(Vn*.35)*Ct*.3,Me.arch,-Go(Vn*.35)*Ct*.3),He[2].set(Lt*vi(Vn*.75+Yi)*Ct*.72,Me.arch*.75+Me.h*.4,-Go(Vn*.75+Yi)*Ct*.72),He[3].set(Lt*vi(Vn)*Ct,Me.h,-Go(Vn)*Ct);for(let en=0;en<De;en++){let Dn=(en+.5)/De,k=1-Dn,ae=Ut[en];Ue.set(0,0,0).addScaledVector(He[0],k*k*k).addScaledVector(He[1],3*k*k*Dn).addScaledVector(He[2],3*k*Dn*Dn).addScaledVector(He[3],Dn*Dn*Dn);let Ce=Ie.position.x+Lt*Ue.z,Re=Ie.position.z-Lt*Ue.x,Pe=Ue.y/Bn[1],bt=qo(4.2,2,Dn)*(1+Ue.y*.05);ae.x=Ce,ae.y=Ue.y,ae.z=Re,tt.setMatrixAt(en,T.compose(N.set(Ce-Bn[0]*Pe*.6,.075,Re-Bn[2]*Pe*.6),v.identity(),M.set(bt,1,bt)))}tt.instanceMatrix.needsUpdate=!0}let J=new Nt;w.add(J);let Q=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([ve,Xe,xe])=>{let Qe=p("curl",St({lump:.4,freq:.6,round:!0,glow:.16}),J);return Qe.position.set(ve,Xe,0),Qe.scale.setScalar(xe),Qe}),Oe=p(_,fi(t,.7),w);Oe.renderOrder=-3,Oe.position.y=.07;let nt=p(s.hatBush,A,w),Ae={t:9};function fe(ve,Xe){let xe=r.mode==="title"?null:g(kh,24);if(nt.visible=Ae.t<2,nt.visible){let Ct=Ae.t+=ve,gn=nc(1,Ct/1.7);nt.position.set(Ae.x+Ae.s*4.5*gn,Ae.y+5.5*Ct-2.2*Ct*Ct,Ae.z+(4+9*Ct)*Ct),nt.rotation.set(Ct*5,Ct*7,Ct*3),nt.scale.setScalar(nc(1,(2-Ct)*4))}if(!xe||Ks(xe.at-r.run)>110){F=null,J.visible=Oe.visible=!1;return}(!F||F.q!==xe)&&(F={q:xe,n:0,big:0,wind:0,how:null,held:!1,lock:null,t:0});let Qe=F,Lt=(xe.at-r.run)/cr(r.speed,4);if(d()&&!Qe.how&&!x.has(xe)){for(let[Ct,gn,tn]of[[1,5,.35],[2,3.9,.65],[3,2.8,1]])Lt<gn&&Qe.n<Ct&&(Qe.n=Ct,Qe.big=tn,Qe.wind=-.35*Ct,u1(Ct));Lt<1.55&&Qe.n===3&&(Qe.n=4,Qe.big=0,Qe.wind=1.5,Qe.t=0,r.quake=1,h1(),st.wake=3,Qe.lock=Xo(r.o+r.vo*.15,-6,6)),Qe.n<4&&Qe.n>1&&us()<ve*9*Qe.n&&O(1,c(r.run+8)+(us()-.5)*22,2+us()*4,a(r.run+4+us()*16),1,.6,-13),Qe.n===4&&Lt<.02&&(Qe.how=r.tall?"pass":Ks(r.o-Qe.lock)>2.7?"miss":Qe.held?"held":"blown",x.add(xe),Qe.how==="held"?(o.mateHead(R),o.treat(R.setY(R.y+.8),3),o.party(1.2),kr(),o.count("held")):Qe.how==="blown"?(o.mateHead(R),r.shock=1.4,o.slow(5,.9),O(8,R.x,R.y,R.z,2,3),Vo(),r.hat?(nt.geometry=s[r.hat],Object.assign(Ae,{t:0,x:R.x,y:R.y,z:R.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat")):o.count("blown")):o.count("miss"))}else!Qe.how&&Qe.n<4&&(Qe.n=0,Qe.big=Qe.wind=0);if(Qe.n===4&&(Qe.t+=ve,Qe.wind=1.5*A1(-cr(0,Qe.t-.9)*2.4),Qe.t<1.5)){for(let Ct=0;Ct<2;Ct++)if(us()<.55){let gn=34+us()*14;O(1,c(r.run+gn)+(us()-.5)*26,1+us()*5,a(r.run+gn),1,1.2,30+us()*10)}}let Gt=Qe.n===4?Qe.how?Qe.t0=(Qe.t0??0)-ve*34:Lt*(cr(r.speed,4)+24):99;if(J.visible=Oe.visible=Qe.n===4&&Gt>-22&&Gt<60&&Qe.lock!==null,!J.visible)return;let Dt=r.run+Gt,mn=nc(1,Qe.t*5);J.position.set(c(Dt)+Qe.lock,1.75+.15*vi(Xe*17),a(Dt)),J.scale.setScalar(1.25*mn),Q.forEach((Ct,gn)=>{Ct.rotation.z=-Xe*(9+gn*2)+gn}),Oe.position.x=J.position.x,Oe.position.z=J.position.z,Oe.scale.set(5*mn,1,3.4*mn),us()<ve*26&&O(1,J.position.x,1.6,J.position.z,3,2,20)}let ie={wake:0,look:[0,0],lids:[.42,.42]},l=new Nt;w.add(l);let P=p("crocFace",f,l),C=p("crocFaceFar",f,l),K=S("crocFace"),_e=.46,oe=St({lump:.18,freq:.3,round:!0,glow:.06}),me=["crocEye","crocLid","crocEyeFar","crocLidFar"].map(ve=>jt(e[ve])),ye=[-5.1,5.1].map(ve=>{let Xe=new Nt;Xe.position.set(ve,6.7,-4.6),l.add(Xe);let xe=p("crocEye",oe,Xe),Qe=p("crocLid",f,Xe);return xe.rotation.order="YXZ",{g:Xe,ball:xe,lid:Qe,open:0,v:0}}),ne=E(jt(e.zed),St({lump:.4,freq:.6,round:!0,glow:.22}),3);function Te(ve,Xe){let xe=ic-r.run,Qe=r.mode!=="title"&&xe<u();if(l.visible=K.visible=ne.visible=Qe,!Qe){ie.wake=0;return}let Lt=c(ic),lt=a(ic)-Og,Gt=r.chestT||0,Dt=r.stage;P.visible=xe<90,C.visible=!P.visible;for(let tn of ye)tn.ball.geometry=me[P.visible?0:2],tn.lid.geometry=me[P.visible?1:3];l.position.set(Lt,0,lt),K.position.set(Lt,.06,lt),l.scale.set(1,1+.018*vi(U.p*2*ol-.6),1);let mn=0,Ct=0;if(Dt==="go")mn=xe<46&&xe>27?.34:0;else if(Dt==="chest")mn=Gt>2&&Gt%4>2.9?.3:0;else if(Dt==="open")mn=Gt<.8?0:1,Gt>2.05&&Gt<2.4&&(mn=0),Gt>.8&&Gt<.8+ve*1.5&&Ql(),Gt>2.05&&Gt<2.05+ve*1.5&&lp();else if(Dt==="end"){let tn=(Gt+.6)%5;mn=tn>4.4&&tn<4.7?0:.85,tn>4.4&&tn-ve<=4.4&&lp()}else Dt==="leap"&&(mn=Gt<2.7?1:0,Ct=Gt<2.6?1:0);let gn=Dt==="open"?Gt>.7:Dt==="end"||Dt==="leap"&&Gt<2.7;ie.wake+=((gn?1:0)-ie.wake)*_o(5,ve),Dt==="open"&&Gt>.6&&!ie.told&&(ie.told=!0,st.wake=6),Dt==="go"&&(ie.told=!1),R.set(c(r.run)+r.o,1.6,a(r.run)),ye.forEach((tn,$n)=>{let vn=$n?mn:Ct;tn.v+=((vn-tn.open)*190-tn.v*22)*ve,tn.open+=tn.v*ve,tn.lid.rotation.x=qo(_e,-.72,Xo(tn.open,0,1.1));let Cn=R.x-(Lt+tn.g.position.x),Hn=R.y-6.7,Vn=R.z-(lt-4.6),Yi=Xo(u_(Cn,Vn),-.45,.45),en=Xo(-u_(Hn,h_(Cn,Vn)),-.2,.26),Dn=_o(6,ve);tn.ball.rotation.y+=(Yi-tn.ball.rotation.y)*Dn,tn.ball.rotation.x+=(en-tn.ball.rotation.x)*Dn});for(let tn=0;tn<3;tn++){let $n=(Xe/5.4+tn/3)%1,vn=bo($n*5)*bo((1-$n)*4)*(1-ie.wake)*(.8+1.7*$n);L(ne,tn,Lt+8.6+3.2*$n+.7*vi($n*9+tn),9.4+9*$n,lt-3+2*$n,vn,0,.25*vi(Xe+tn),.22*vi(Xe*1.4+tn*2))}ne.instanceMatrix.needsUpdate=!0}let re=St({backdrop:!0,up:!0,round:!0,lump:.07,freq:.3,haze:0,glow:.13}),st={wake:0,next:9,flick:0},$=new Nt;w.add($);let ke=["moonCat","moonShut","moonOpen","moonTail"].map(ve=>{let Xe=p(ve,re,$);return Xe.renderOrder=-9.5,Xe}),[,Je,rt,yt]=ke;yt.position.set(2.7,-4,-.6);let ft=[.05,.088,4.9],Rt=[-1.925,.034,3.3];$.rotation.order="YXZ";function qe(ve,Xe){$.visible=ut.uStorm.value<.3&&!ut.uMist.value,ut.uMoon.value=$.visible?1:0;let[xe,Qe,Lt]=r.mode==="title"?Rt:ft;R.set(vi(xe)*Go(Qe),vi(Qe),-Go(xe)*Go(Qe)),ut.uSunDir.value.copy(R),$.position.copy(y.position).addScaledVector(R,300),$.rotation.set(Qe,-xe,0),$.scale.setScalar(Lt),st.wake=cr(0,st.wake-ve),(st.next-=ve)<0&&(st.next=13+us()*10,st.wake=cr(st.wake,1.8));let lt=st.wake>0;st.flick+=((lt?1:0)-st.flick)*_o(4,ve),rt.visible=lt,Je.visible=!lt,yt.rotation.z=.16*st.flick*vi(Xe*2.6)}let Bt=24,Ht=3.4,dt=E(jt(e.crumbFar),St({lump:.4,freq:.6,round:!0,glow:.62,tint:[1,.8,.3]}),Bt);function mt(ve){if(dt.visible=ut.uWet.value===0,!dt.visible)return;let Xe=Math.ceil((r.s-(r.mode==="title"||r.back?72:8))/Ht);for(let xe=0;xe<Bt;xe++){let Qe=Xe+((xe-Xe)%Bt+Bt)%Bt,Lt=(Qe%141+141)%141,lt=Qe*Ht,Gt=ve*(.5+.3*B(Lt,3))+Lt,Dt=Mn(lt)+(Lt%2?1:-1)*(6.4+5*B(Lt,1))+1.3*vi(Gt),mn=bo((Ks(lt-r.s)<72?72-Ks(lt-r.s):0)/14)*bo((h_(Dt-y.position.x,-lt-y.position.z)-4)/4);L(dt,xe,Dt,1.2+2.6*B(Lt,2)+.6*vi(Gt*1.7),-lt+1.2*Go(Gt*.9),(.2+.09*vi(ve*2.2+Lt*2))*mn)}dt.instanceMatrix.needsUpdate=!0}function hn(){if(!d()||r.stage!=="go"||!I()||r.tall)return null;let ve=cr(r.speed,4);if(Me&&!Me.how&&!Me.jump&&!x.has(Me.q)&&Ie.visible){let Xe=(Me.q.at-r.run)/ve;if(Xe<1.7&&Xe>.08&&Me.q.side*r.o>-2.4)return{kind:"jump",tb:Xe}}if(F&&!F.how&&!F.held&&!x.has(F.q)&&F.n>2)return{kind:"hold"};if(ee&&!ee.how&&!ee.five&&!x.has(ee.g)){let Xe=r.run-ee.g.at,xe=-Xe/ve;if(xe<2.2&&xe>.1&&ee.g.dir*r.o>ee.o+2.3)return{kind:"five"}}return null}function ci(){let ve=hn();return ve?(o.count("fed"),ve.kind==="jump"?(Me.jump=!0,o.leap(cr(0,ve.tb-.45)),"jump"):ve.kind==="hold"?(F.held=!0,rl(),"hold"):(ee.five=!0,x.add(ee.g),Qh(),"five")):!1}return{root:w,step(ve,Xe){H(ve),Vt(ve,Xe),ot(ve,Xe),fe(ve,Xe),Te(ve,Xe),qe(ve,Xe),mt(Xe),se(ve)},fresh(){ee=Me=F=null,Ae.t=9,nt.visible=!1;for(let ve of W)ve.t=9;for(let ve of ye)ve.open=ve.v=0;ie.wake=0,st.wake=0,U.swell=U.wind=0,w.visible=r.place===2,r.place!==2&&(ut.uHeave.value.set(0,0,0,0),ut.uSunDir.value.copy(kl),ut.uMoon.value=0)},solids(ve){if(ee)for(let Xe of[de,be])Xe.up>.3&&ve(Xe.g.position.x,Xe.g.position.z,Xe===de?1.28:.72,Xe.g.position.y,Xe.g.position.y+5.6*Xe.size,vt,Xe,!0);if(l.visible&&ic-r.run<40)for(let Xe of[-5,-2.5,0,2.5,5])ve(c(ic-1.3)+Xe,a(ic-1.3),2.2,0,3.2,null,null,!0)},whip(ve){if(!Me||Me.how&&Ks(Me.phi)>.98)return null;for(let Xe=1;Xe<De;Xe++){let xe=Ut[Xe-1],Qe=Ut[Xe];if((xe.x-ve)*(Qe.x-ve)>0)continue;let Lt=(ve-xe.x)/(Qe.x-xe.x||1);return{z:qo(xe.z,Qe.z,Lt),y:qo(xe.y,Qe.y,Lt)}}return null},shift(ve){for(let Xe of W)Xe.z+=ve;Ae.z+=ve},meal:hn,press:ci,get five(){let ve=hn();return ve&&ve.kind==="five"||ee&&ee.five&&r.run-ee.g.at<.8?-ee.g.dir:0},get holding(){return!!F&&F.held&&!F.how},drift(ve){return Bl.forEach(Xe=>{let xe=Xe.at-r.run;xe<36&&xe>-5&&(ve=Xe.dir*1.5)}),Hl.forEach(Xe=>{let xe=Xe.at-r.run;xe<32&&xe>-4&&(ve=Xe.side*1.2)}),kh.forEach(Xe=>{let xe=Xe.at-r.run;xe<30&&xe>-4&&(ve=0)}),ve},coinAt(ve){let Xe=Bl.find(Qe=>ve>Qe.at-28&&ve<Qe.at+10);if(Xe)return Xe.dir*3.6;let xe=Hl.find(Qe=>ve>Qe.at-28&&ve<Qe.at+9);return xe?-xe.side*3.6:0},showAll(ve){for(let Xe of w.children)Xe.visible=ve;ve&&(w.visible=rt.visible=Je.visible=!0)},test:{get walk(){return ee},get lash(){return Me},get blow(){return F},face:ie,moon:st,mum:de,kid:be,tail:Ie,head:l,eyes:ye,cat:$,lungs:U,leaves:W,puff:J,hat:nt}}}var{min:bs,max:yr,abs:an,sin:rn,cos:ki,exp:Ea,floor:xu,atan2:wo,PI:wi,random:ai,hypot:mp}=Math,Sa=2*wi,cT=bn*2+Pr,Fr=(n,e,t)=>n<e?e:n>t?t:n,C1=(n,e,t)=>n+(e-n)*t,So=(n,e)=>1-Ea(-n*e),Ma=n=>(n=Fr(n,0,1),n*n*(3-2*n)),vu=(n=0,e=0,t=0)=>new he(n,e,t),d_=1.12;function p_({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:c,Z:a,seen:u,camera:y,onward:g,met:d}){let x=new Nt;n.add(x),x.visible=!1;let w=St({lump:.42,freq:.55,round:!0}),A=St({lump:.45,freq:.3,round:!0,snowy:!0,stiff:!0}),f=St({lump:.5,freq:.13,round:!0,snowy:!0,stiff:!0}),p=St({lump:.5,freq:.24,round:!0,snowy:!0,stiff:!0,baked:!0}),_=St({lump:.5,freq:.62,glow:.1,baked:!0,stiff:!0}),E=(G,pe,j=x)=>{let je=new wt(typeof G=="string"?jt(e[G]):G,pe);return typeof G=="string"&&(je.name=G),je.frustumCulled=!1,j.add(je),je},S=[],T=G=>(G.geometry.boundingSphere.radius+=18,S.push(G),G),v=(G=x)=>{let pe=new Nt;return G.add(pe),pe},m=new Oi(1,1);m.rotateX(-wi/2);let M=(G,pe,j)=>{let je=new as(typeof G=="string"?jt(e[G]):G,pe,j);return je.frustumCulled=!1,je.instanceMatrix.setUsage(Il),x.add(je),je},N=Object.keys(Dl),R=Math.max(4,Math.ceil(N.length/4)),I=(G,pe=1)=>{let j=Dl[G]*pe,je=12,ce=new Oi(j*2,j*2,je,je),ht=N.indexOf(G),Be=ce.attributes.uv;ce.rotateX(-wi/2);for(let Kt=0;Kt<Be.count;Kt++)Be.setXY(Kt,(ht%4+Be.getX(Kt))/4,(R-1-xu(ht/4)+Be.getY(Kt))/R);let Ee=E(ce,fi(i,.6));return Ee.position.y=.06,Ee.renderOrder=-4,Ee},B=new zn,L=new ei,D=new gs(0,0,0,"YXZ"),z=vu(),W=vu(),O=vu(),se=()=>r.mode==="collect",U=(G,pe)=>{let j=rn(G*91.7+pe*47.3)*9301.7;return j-xu(j)},F=(G,pe,j,je,ce,ht,Be=ht,Ee=ht,Kt=0,on=0,ln=0)=>G.setMatrixAt(pe,B.compose(W.set(j,je,ce),L.setFromEuler(D.set(Kt,on,ln)),z.set(ht,Be,Ee))),H=G=>G.lane&&pt.on?Nl(G.at,G.lane):c(G.at),Z=G=>!G.lane||G.lane===pt.lane,q=()=>r.mode!=="title",h=()=>r.tall&&r.car!=="dino",le=(G,pe)=>{let j=G.filter(Z);return r.back?j.findLast(je=>je.at<r.run+pe):j.find(je=>r.run<je.at+pe)},de=G=>G.reduce((pe,j)=>!pe||an(j.at-r.run)<an(pe.at-r.run)?j:pe,null),be=()=>yr(r.speed,4),ee=G=>q()&&an(G-r.run)<u(),We=60,it=M("woolTuft",w,We),$e=Array.from({length:We},()=>({t:9,life:1}));function kt(G,pe,j,je,ce,ht,Be=0){for(let Ee of $e){if(!G)break;if(Ee.t<Ee.life)continue;G--;let Kt=ai()*Sa;Object.assign(Ee,{t:0,life:1.3+ai()*1,x:pe+(ai()-.5)*ce,y:j+(ai()-.5)*ce*.5,z:je+(ai()-.5)*ce,vx:ki(Kt)*ht,vy:ht*(.3+ai()*.7),vz:rn(Kt)*ht+Be,r:ai()*6,w:(ai()-.5)*7,k:.5+ai()*.55})}}function Vt(G){let pe=0;for(let j of $e)j.t+=G,!(j.t>=j.life)&&(j.vy-=5*G,j.vx*=Ea(-.9*G),j.x+=j.vx*G,j.y=yr(.15,j.y+j.vy*G),j.z+=j.vz*G,j.r+=j.w*G,F(it,pe++,j.x,j.y,j.z,j.k*bs(1,j.t*8,(j.life-j.t)*4,yr(0,mp(j.x-y.position.x,j.z-y.position.z)-1.5)/4),void 0,void 0,j.r,j.r*.7,j.r*.4));it.count=pe,it.visible=pe>0,it.instanceMatrix.needsUpdate=!0}let vt=[["sheepFine",10],["sheep",22],["sheepFar",26],["sheepDot",26]].map(([G,pe])=>Object.assign(M(G,w,pe),{name:"sheep"})),Ut=M(m,fi(t,.62),60),He=[0,0,0,0],Ie=0;Ut.renderOrder=-3;let De=(G,pe,j,je,{pitch:ce=0,k:ht=1,squash:Be=0,fine:Ee=!1,top:Kt=0}={})=>{let on=mp(G-y.position.x,j-y.position.z),ln=Ee?0:on<36?1:on<105?2:3,In=vt[ln];if(He[ln]<In.instanceMatrix.count&&F(In,He[ln]++,G,pe,j,ht*(1+Be*.5),ht*(1-Be),ht*(1+Be*.5),ce,je),Kt||Ie>=60||on>170)return;let En=yr(0,pe)/Bn[1]*.7,pi=(2.5+pe*.12)*ht;F(Ut,Ie++,G-Bn[0]*En,.05,j-Bn[2]*En,pi,1,pi)},tt=19,Fe={said:0,next:0,moo:8};function Me(G,pe){Fe.next-=G,Fe.moo-=G,Fe.moo<0&&q()&&(Fe.moo=14+ai()*14,Kl(.9+ai()*.25,.35+ai()*.3));let j=q()?r.run:r.s,je=q()&&!r.back?24:150,ce=Math.ceil((j-(r.back?280:je))/tt),ht=xu((j+(r.back?24:q()?285:60))/tt);for(let Be=ce;Be<=ht&&Be<ce+24;Be++){let Ee=Be*tt+6*U(Be,1),Kt=pt.on?ti(Ee):0,on=Kt?Be%2?1:-1:0,ln=on&&Kt<26?on:U(Be,2)<.5?-1:1,In=on*Kt+ln*(10.3+.7*U(Be,3));if(U(Be,5)<.22||K0(Ee,In)||q()&&Ee>cT-20)continue;let En=gi(Ee)+In,pi=q()?a(Ee):-Ee,An=Ee-j,wn=an(An)<24&&(!on||on===pt.lane||!pt.lane),Gn=wn?Ma((24-an(An))/8):0,_n=pe*8.5+Be*2,_i=an(rn(_n))*Gn*.95,Ze=wo(-(c(r.run)+r.o-En),-(-r.s-pi)),ss=U(Be,4)*Sa;De(En,_i,pi,ss+wo(rn(Ze-ss),ki(Ze-ss))*Gn,{k:1.08,pitch:.16*ki(_n)*Gn,squash:.1*Gn*(an(rn(_n))<.25?1:-.4)}),wn&&Fe.said!==Be&&Fe.next<0&&An<16&&q()&&(Fe.said=Be,Fe.next=6+ai()*6,Zs(.9+.35*U(Be,6),.5))}}let Ue=[["lamb",6],["lambFar",8],["lambDot",10]].map(([G,pe])=>Object.assign(M(G,w,pe),{name:"lamb"})),ot=[0,0,0],J=[],Q=0,Oe=()=>{let G=[];for(let pe of qg)ai()<.22&&!G.some(j=>an(j.at-pe.at)<18&&an(j.u-pe.u)<14)&&G.push(pe);J=G.map((pe,j)=>({q:pe,a:ai()*Sa,v:0,k:ai()*7,kids:[0,1].map(je=>({j:je,x:0,z:0,yaw:0,step:ai(),hop:0}))}))};function nt(G,pe){if(ot.fill(0),Q-=G,q())for(let j of J){let{q:je}=j,ce=je.at-r.run;if(!ee(je.at)||!!je.split!==pt.on)continue;let ht=gi(je.at)+je.u,Be=a(je.at),Ee=Math.sign(je.u-(je.split?Math.sign(je.u)*ti(je.at):0))||1,Kt=an(ce)<34;j.k=(j.k+G)%7.5;let on=j.k<4.4;j.v+=((on?4.1:0)-j.v)*So(on?3:2.2,G),j.a+=j.v/1.55*G,De(ht+Ee*3.3,0,Be-.4,Ee*1.2+.3*rn(pe*.4+je.at),{k:1.05}),Kt&&Q<0&&!on&&(Q=5+ai()*5,Zs(1.75,.34),Zs(1.9,.26,.35));for(let ln of j.kids){let In=j.a-ln.j*1.05,En=bs(1,j.v/2.4),pi=ht+1.55*ki(In),An=Be+1.75*rn(In),wn=wo(-(c(r.run)+r.o-pi),-(-r.s-An)),Gn=En>.35?wo(1.55*rn(In),-1.75*ki(In)):wn;ln.yaw+=wo(rn(Gn-ln.yaw),ki(Gn-ln.yaw))*So(9,G),ln.step+=G*(En>.35?2.5:1.9);let _n=ln.step%1,_i=En>.35||rn(pe*.9+ln.j*2.4+je.at)>.1?1:0;ln.hop+=(_i-ln.hop)*So(6,G);let Ze=4*_n*(1-_n)*ln.hop,ss=Ze*(En>.35?.42:.62),Ia=ln.hop*(En>.35?.42:.1)*ki(_n*wi),Zo=.13*ln.hop*Ea(-_n*9),wr=mp(pi-y.position.x,An-y.position.z),Bs=wr<34?0:wr<90?1:2,fl=Ue[Bs];ot[Bs]<fl.instanceMatrix.count&&F(fl,ot[Bs]++,pi,ss,An,1+Zo*.5,1-Zo,1+Zo*.5,Ia,ln.yaw+(ln.j&&_i&&En<.35?.5*rn(pe*1.9):0)),Ie<60&&wr<150&&F(Ut,Ie++,pi-Bn[0]*ss,.05,An-Bn[2]*ss,1.35,1,1.35)}}Ue.forEach((j,je)=>{j.count=ot[je],j.visible=ot[je]>0,j.instanceMatrix.needsUpdate=!0})}let Ae=T(E("welcome",A)),fe=I("welcome"),ie=T(E("signpost",A)),l=I("signpost",1.25);ie.scale.setScalar(1.25);function P(G){if(Ae.visible=fe.visible=ee(go),Ae.visible){let pe=gi(go),j=a(go),je=Ma((26-an(go-r.run))/10);Ae.position.set(pe,0,j),fe.position.set(pe,.06,j),[[-4.6,.5],[5.2,-.4]].forEach(([ce,ht],Be)=>{let Ee=G*8+Be*1.7;De(pe+ce,11.46+an(rn(Ee))*.6*je,j,wi+ht,{k:.95,pitch:.12*ki(Ee)*je,top:1})})}ie.visible=l.visible=ee(Wl),ie.visible&&(ie.position.set(gi(Wl),0,a(Wl)),l.position.set(gi(Wl),.06,a(Wl)))}let C=["shed","shedFar","shedDot"].map(G=>{let pe=T(E(G,A));return pe.scale.setScalar(d_),pe}),K=I("shed",d_),_e={cut:!1,done:!1};function oe(G){let pe=Es-r.run,j=ee(Es),je=an(pe)<62?0:an(pe)<150?1:2;C.forEach((ce,ht)=>{ce.visible=j&&ht===je,ce.position.set(gi(Es),0,a(Es))}),K.visible=j,K.position.set(gi(Es),.06,a(Es)),!(!j||!g())&&(!_e.cut&&pe<11&&pe>0&&(_e.cut=!0,x1()),_e.cut&&!_e.done&&pe>-8&&ai()<G*26&&kt(1,c(r.run)+r.o+(ai()-.5)*3,1.2+ai()*2.4,a(r.run+2),1,2.4),!_e.done&&pe<.5&&pe>-20&&(_e.done=!0,h()||(o.wool(!0),o.party(1.5),o.count("woolly")),kt(24,c(r.run)+r.o,2,a(r.run),2.6,4.4,-r.speed*.6),Zs(.75,1)))}let me=8,ye=1.15,ne=null,Te=0;function re(G,pe){let j=q()?le(Gl,26)||de(Gl):null;if(!j||!pt.on||an(j.at-r.run)>u()){ne=null;return}(!ne||ne.q!==j)&&(ne={q:j,how:null,wait:0,said:!1,crew:Array.from({length:me},(Ee,Kt)=>({i:Kt,run:j.at-11+Kt*3.1,o:-10.6-2.4*U(Kt,1),y:0,t:-1,done:!1,yaw:0,paid:!1}))});let je=Z(j)&&pt.lane&&g()&&!d.has(j),ce=j.at-r.run;je&&ce<74&&!ne.said&&(ne.said=!0,Zs(.8,.9),Zs(1.1,.7,.25)),je&&!ne.how&&(!se()&&ce<30?$():r.speed<1.2&&ce<22&&(ne.wait+=G,ne.wait>3.2&&(ne.how="shoo",d.add(j),nf(),o.count("shoo")))),ne.how==="leap"&&ce<-16&&d.add(j),je&&(o.mateHead(O),ne.top=bs(ne.top??9,O.y));let ht=r.tall?7.6:Fr(((ne.top??3)+1.3)/.88,5,7.6),Be=bs(-6.3,r.o-5.2);for(let Ee of ne.crew){let Kt=H(j)-gi(j.at),on=()=>gi(Ee.run)+j.lane*ti(Ee.run)+Ee.o,ln=a(Ee.run),In=Ee.o,En=5.2,pi=0,An=0,wn=wi/2*.2*(Ee.i%3-1),Gn=0;if(Ee.t>=0){Ee.t+=G/ye;let _n=bs(1,Ee.t);_n<.62&&(Ee.mid+=Fr(r.o-Ee.mid,-8*G,8*G),Ee.to=2*Ee.mid-Ee.from),Ee.o=C1(Ee.from,Ee.to,_n),Ee.y=ht*4*_n*(1-_n),pi=.75*(.5-_n),wn=-wi/2,An=-.1,!Ee.paid&&_n>.5&&(Ee.paid=!0,Ee.i%2&&o.treat(O.set(on(),Ee.y,ln),1)),_n>=1&&(Ee.t=-1,Ee.y=0,Ee.done=!0,Ee.land=0,_s())}else{if(ne.how==="leap"&&!Ee.done){In=Be,En=13;let _i=je&&Ee.run-r.run<be()*ye*.5+3.6&&Ee.run>r.run-3;_i&&r.o-Ee.o<4.4?Ee.done=Ee.stay=!0:_i&&(Ee.t=0,Ee.from=Ee.o,Ee.mid=r.o,Ee.to=2*r.o-Ee.o,ec(),Zs(.9+Ee.i*.07,.6),o.count("leaps"))}else ne.how==="shoo"?(In=9.2+2*U(Ee.i,2),En=6):Ee.stay?(In=bs(Ee.o,Be-.4),En=13):Ee.done?(In=yr(Ee.o,8.4+2*U(Ee.i,2)),En=3):je&&ce<66&&(In=(Ee.i%3-1)*2.7+.8*U(Ee.i,3));let _n=Fr((In-Ee.o)*6,-En,En);Ee.o+=_n*G,Gn=bs(1,an(_n)/2),Gn>.2?wn=_n>0?-wi/2:wi/2:Ee.done?wn=-wi/2+1.2*U(Ee.i,4):wn=wi+.5*rn(Ee.i*2),Ee.y=an(rn(pe*11+Ee.i))*.42*Gn,pi=.1*rn(pe*11+Ee.i)*Gn,Ee.land=(Ee.land??9)+G,Ee.land<.5&&(An=.22*Ea(-Ee.land*8)*ki(Ee.land*24))}{let _n=Ee.run-r.run,_i=Ee.o-r.o;if(j.lane===pt.lane&&_n>-r.reach[1]-.6&&_n<r.reach[0]+.8&&Ee.y<(ne.top??3)+.5&&an(_i)<1.95){let Ze=(_i<0?-1.95:1.95)-_i;Ee.o+=Ze,Ee.t>=0&&(Ee.from+=Ze,Ee.to+=Ze,Ee.mid+=Ze)}}Ee.yaw+=wo(rn(wn-Ee.yaw),ki(wn-Ee.yaw))*So(12,G),De(on(),Ee.y,ln,Ee.yaw,{pitch:pi,squash:An,fine:Ee.t>=0||an(Ee.run-r.run)<9&&ne.how==="leap",k:1.12})}}let st=G=>{G.t>=0||(G.land=0),Zs(1.2,.5)},$=()=>{ne.how="leap",d1(),o.party(.9),o.count("whistle")},ke=[0,1,2].map(G=>{let pe=v(),j=v(pe),je=G>1,ce=E(m,fi(t,.66));if(pe.rotation.order="YXZ",ce.renderOrder=-3,je){j.position.y=.86;let Ee=v(j);return Ee.position.y=-.86,E("wombat",w,Ee),{g:pe,body:j,sh:ce,wom:je,q:null,step:0,feet:[[-.36,-.52],[.36,-.52],[-.4,.72],[.4,.72]].map(([Kt,on])=>{let ln=E("wombatLeg",w,Ee);return ln.position.set(Kt,.5,on),ln})}}let ht=E("rooLegs",w,j),Be=E("rooTail",w,j);return E("rooBody",w,j),ht.position.set(0,1.1,.18),Be.position.set(0,.95,.62),{g:pe,body:j,legs:ht,tail:Be,sh:ce,wom:je,q:null}}),Je=.56,rt=[],yt=(G,pe)=>{G.how==="over"||G.how==="away"||(G.how="over",G.hop=.02,G.dir=G.g.position.x<pe?-1:1)},ft=()=>{rt=qv.filter(()=>ai()<.38).map(G=>({...G,side:ai()<.5?-1:1,early:1.75+ai()*.75,stops:ai()<.4})).concat(Xv.filter(()=>ai()<.5).map(G=>({...G,wom:!0,side:ai()<.5?-1:1,early:2.5+ai()*.8,stops:ai()<.4})))},Rt={z:0,x:0,dx:0,a:0};function qe(G,pe){if(!q()||r.sky||r.fly&&r.fly.on||G.y>2.2||r.y>(G.wom?1.5:2.6)||!Z(G.q)||G.q.lane&&!pt.lane)return!1;let j=h(),[je,ce,ht]=j?[1.2,1.2,1.4]:r.body,Be=r.facing,Ee=ki(Be),Kt=rn(Be),on=ki(G.yaw),ln=rn(G.yaw),In=G.wom?1.36:1.05,En=G.wom?.6:.56,pi=(je+ce)/2,An=(je-ce)/2;Rt.dx=H(G.q)+G.o-c(r.run)-r.o;let wn=Rt.dx+Kt*An,Gn=-pe+(pe>0?.022*r.speed:0)+Ee*An,_n=an(ki(Be-G.yaw)),_i=an(rn(Be-G.yaw)),Ze=-wn*Kt-Gn*Ee;return Rt.a=Ze,Rt.z=pi+_n*In+_i*En-an(Ze),Rt.x=ht+_i*In+_n*En-an(wn*Ee-Gn*Kt),Rt.x>0&&Rt.z>0&&_n*pi+_i*ht+In>an(wn*ln+Gn*on)&&_i*pi+_n*ht+En>an(wn*on-Gn*ln)}function Bt(G,pe){let j=Rt.dx<0?-1:1,je=Rt.a>0&&Rt.z<Rt.x;if(G.how==="over"){G.o+=j*(je?bs(Rt.x,.12):Rt.x);return}let ce=!d.has(G.q);d.add(G.q),G.how="over",G.hop=.02,G.dir=j,je&&r.stage==="go"?(o.bump(),ce&&o.spill()):(G.o+=j*Rt.x,r.vo=-j*3.4,Ts()),G.wom&&hp(1.25),ce&&(kr(.4),o.count(G.wom?"wombat":"roo"))}function Ht(G,pe){let j=(ce,ht)=>q()?rt.filter(Be=>!!Be.wom===ce&&pt.on&&an(Be.at-r.run)<u()&&(Be.at>r.run-40||r.back)).sort((Be,Ee)=>an(Be.at-r.run)-an(Ee.at-r.run)).slice(0,ht):[],je=[...j(!1,2),...j(!0,1)];for(let ce of ke)if(!je.includes(ce.q)){let ht=je.find(Be=>!!Be.wom===ce.wom&&!ke.some(Ee=>Ee.q===Be));ce.q=null,ht&&Object.assign(ce,{q:ht,dir:0,stopped:!1,o:ht.side*11.4,y:0,k:0,how:null,wait:0,yaw:-ht.side*.6,hop:0,land:9,calm:0})}for(let ce of ke){if(ce.g.visible=ce.sh.visible=!!ce.q,!ce.q)continue;let ht=ce.q,Be=ht.at-r.run,Ee=Be/be(),Kt=Z(ht)&&g()&&!d.has(ht)&&(ht.lane?!!pt.lane:!0),on=0,ln=.95,In=-ht.side*.6+.3*rn(pe*.7);Kt&&!ce.how&&Ee<ht.early&&Be>3&&(ce.how="go",ce.wom?hp():Ts()),Kt&&ce.how==="go"&&ht.stops&&!ce.stopped&&an(ce.o)<1.4&&ce.hop===0&&Be>2&&(ce.stopped=!0,ce.how="stare"),ce.how==="stare"&&(ce.wait+=G,(ce.wait>1.5||Be<-4)&&(ce.how="go")),ce.how&&(ce.calm-=G,Be<-10&&d.add(ht)),ce.wom?ce.how==="go"?on=4.3:ce.how==="away"?on=6.2:ce.how==="over"&&(on=7.4,ln=.8):ce.how==="go"?on=6.4:ce.how==="away"?(on=8.6,ln=1.7):ce.how==="over"&&(on=9.5,ln=4.2);let En=ce.dir||-ht.side,pi=ce.o*En>13.5;if(ce.wom&&on&&!pi&&ce.how!=="over"){ce.o+=En*on*G,ce.y=0,In=En>0?-wi/2:wi/2;let ss=xu(ce.step*2);ce.step+=G*on*.62,xu(ce.step*2)!==ss&&an(Be)<40&&v1(xu(ce.step*2)%2)}else if(on&&!pi){let ss=ce.how==="over"?.95:ce.how==="away"?.72:Je;ce.hop+=G/ss,ce.o+=En*on*G,ce.y=ln*4*ce.hop*(1-ce.hop),In=En>0?-wi/2:wi/2,ce.hop>=1&&(ce.hop=0,ce.y=0,ce.land=0,an(Be)<40&&!ce.wom&&ec(),ce.how!=="go"&&(ce.how="away"))}else ce.hop>0?(ce.hop=bs(1,ce.hop+G/Je),ce.y=ln*4*ce.hop*(1-ce.hop),ce.hop>=1&&(ce.hop=0,ce.land=0)):(ce.y=0,ce.how==="stare"?In=wi:pi&&(In=En>0?-2.4:2.4));qe(ce,Be)?Bt(ce,Kt):Kt&&ce.how&&Be<-r.body[1]-1&&(d.add(ht),o.count(ce.wom?"wombatPast":"rooPast")),ce.land+=G,ce.yaw+=wo(rn(In-ce.yaw),ki(In-ce.yaw))*So(10,G);let An=ce.hop,wn=An>0?rn(An*wi):0,Gn=.16*Ea(-ce.land*7)*ki(ce.land*22),_n=H(ht)+ce.o,_i=a(ht.at);if(ce.g.position.set(_n,ce.y,_i),ce.g.rotation.y=ce.yaw,ce.g.scale.set(1+Gn*.5,1-Gn,1+Gn*.5),ce.wom){let ss=ce.how==="over"||!on||pi?0:1,Ia=ce.how==="over";ce.body.rotation.set(Ia?-2*wi*An*An*(3-2*An):0,0,ss*.085*rn(ce.step*2*wi)),ce.body.position.y=.86+ss*.05*an(rn(ce.step*2*wi)),ce.feet.forEach((wr,Bs)=>{let fl=(ce.step+(Bs===0||Bs===3?0:.5))*2*wi;wr.rotation.x=Ia?Bs<2?1.1:-1.1:ss*.62*rn(fl),wr.position.y=.5+ss*.1*yr(0,ki(fl))});let Zo=ce.y/Bn[1]*.7;ce.sh.position.set(_n-Bn[0]*Zo,.06,_i-Bn[2]*Zo),ce.sh.scale.set(2.3,1,2.3);continue}ce.body.rotation.x=-.42*wn+.03*rn(pe*1.7),ce.legs.rotation.x=An>0?(An<.6?-1*rn(An/.6*wi*.5):C1(-1,.45,(An-.6)/.4))+.42*wn:0,ce.tail.rotation.x=An>0?-.45*wn+.42*wn:0;let Ze=ce.y/Bn[1]*.7;ce.sh.position.set(_n-Bn[0]*Ze,.06,_i-Bn[2]*Ze),ce.sh.scale.set(2.9+ce.y*.2,1,2.9+ce.y*.2)}}let dt=()=>pt.lane||1,mt=[],hn=["bale","baleFar"].map(G=>{let pe=jt(e[G]);return pe.computeBoundingBox(),mt.push(pe.boundingBox.max.y),M(pe,A,3)}),ci=[0,1,2].map(G=>({k:G*.37,n:G,land:9})),ve=!1;function Xe(G,pe){let j=ee(ga)&&pt.on,je=ga-r.run,ce=an(je)>60?1:0;hn.forEach((ht,Be)=>{ht.visible=j&&Be===ce}),j&&(ci.forEach((ht,Be)=>{let Ee=ga+(Be-1)*3.9,Kt=dt()*(ti(Ee)+8.5),on=gi(Ee)+Kt,ln=a(Ee),In=2.6+.7*U(ht.n,2);ht.k+=G/(.92+.1*In),ht.land+=G,ht.k>=1&&(ht.k-=1,ht.n++,ht.land=0,an(je)<26&&!Be&&Ts());let En=Ea(-ht.land*7),pi=mt[0]*(1-.26*En*ki(ht.land*16))-.06+In*4*ht.k*(1-ht.k),An=ht.n%2?Sa*Ma((ht.k-.12)/.76):0,wn=dt()*.9+.7*rn(ht.n*2.1+Be),Gn=.95;F(hn[ce],Be,on,0,ln,1.05*(1+.1*En),1-.26*En*ki(ht.land*16),1.05*(1+.1*En),0,.5+Be*.4);let _n=An+.1*rn(ht.k*Sa),_i=Gn*rn(_n);De(on-_i*rn(wn),pi+Gn-Gn*ki(_n),ln-_i*ki(wn),wn,{pitch:_n,squash:ht.land<.4?.22*En*ki(ht.land*22):0,k:1}),F(Ut,Ie++,on,.05,ln,3.1,1,3.1)}),hn[ce].instanceMatrix.needsUpdate=!0,!ve&&g()&&je<3&&(ve=!0,o.treat(O.set(H({at:ga,lane:pt.lane})+dt()*8,4.5,a(ga)),2),o.party(1.1),Zs(1.15,.8),kr(.3),o.count("bales")))}let xe=v(),Qe=["cow","cowFar","cowDot"].map(G=>E(G,w,xe)),Lt=[[0,.1,0],[.12,1.3,2.4],[-.1,.8,4.4]].flatMap(([G,pe,j],je)=>["balloons","bunchFar"].map(ce=>{let ht=E(ce,w,xe);return ht.position.set(G,2.2,pe-.5),ht.scale.setScalar(1.75),ht.rotation.y=j,ht.i=je,ht.far=ce==="bunchFar",ht})),lt=0;xe.rotation.order="YXZ";function Gt(G){let pe=su-r.run;if(!(xe.visible=ee(su)&&pt.on&&!!pt.lane))return;let je=gi(su)+pt.lane*ti(su)-7.4-Fr(pe,-40,110)*.1+.9*rn(G*.37),ce=5.6+.6*rn(G*.8),ht=a(su),Be=an(pe)<26?0:an(pe)<80?1:2;Qe.forEach((Ee,Kt)=>{Ee.visible=Kt===Be}),xe.position.set(je,ce,ht),xe.rotation.set(.1*rn(G*.9),-1.15+.25*rn(G*.31),.13*rn(G*.7));for(let Ee of Lt)Ee.visible=Ee.far===an(pe)>34,Ee.rotation.z=.06*rn(G*1.3+Ee.i*2)-.08*rn(G*.7);F(Ut,Ie++,je-Bn[0]*4,.05,ht-Bn[2]*4,4.6,1,4.6),g()&&pe<48&&lt<1&&(lt=1,Kl(.85,.8)),g()&&pe<5&&lt<2&&(lt=2,Kl(1.2,.9),o.treat(O.set(je,ce+.6,ht),3),o.party(1.1),o.count("daisy"))}let Dt=v(),mn=["","Far"],Ct=mn.map(G=>E("tractor"+G,w,Dt)),gn=v(Dt),tn=mn.map(G=>E("cart"+G,w,gn)),$n=v(Dt),vn=mn.map(G=>E("farmer"+G,w,$n)),Cn=1.28;Dt.rotation.order="YXZ",gn.position.set(0,0,Cn);for(let G of tn)G.position.z=-Cn;$n.position.set(0,.98,.62);let Hn=[[-.8,.8,.52,1.54],[.8,.8,.52,1.54],[-.66,.42,-1.32,.8],[.66,.42,-1.32,.8]].map(([G,pe,j,je])=>{let ce=E("wheel",w,Dt);return ce.position.set(G,pe,j),ce.scale.setScalar(je),ce.k=je,ce}).concat([-.9,.9].map(G=>{let pe=E("wheel",w,gn);return pe.position.set(G,.46,2.45-Cn),pe.scale.setScalar(.88),pe.k=.88,pe})),Vn={run:el.from,v:0,next:0,left:7,rear:9,beat:0,roll:0,met:!1,bye:!1};function Yi(G,pe){let j=Vn,je=j.run-r.run;if(!(Dt.visible=ee(j.run)&&pt.on&&!!pt.lane))return;let ht=g()&&r.stage==="go"&&je<34&&je>-6&&j.run<el.to-.3,Be=ht?Fr(r.speed+(9.5-je)*.9,je>14?3.5:0,19):0;Be=bs(Be,(el.to-j.run)*1.3),j.v+=(Be-j.v)*So(Be>j.v?2.2:4,G),j.run+=yr(0,j.v)*G,j.rear+=G;let Ee=An=>gi(An)+pt.lane*(ti(An)+el.off+.35*rn(An*.16)),Kt=Ee(j.run),on=wo(-(Ee(j.run+1.5)-Ee(j.run-1.5)),3),ln=bs(1,j.v/9),In=j.rear<1.3?.42*rn(bs(1,j.rear/1.3)*wi):0,En=an(je)<34?0:1,pi=an(rn(pe*13))*.05*ln+(j.v<1&&an(je)<30?.12*an(rn(pe*6)):0);Dt.position.set(Kt,.8*(1-ki(In))+.03*ln*rn(pe*29)-.02,a(j.run)),Dt.rotation.set(In,on,.03*ln*rn(pe*11)),gn.rotation.x=-In+.02*ln*rn(pe*9),gn.rotation.y=.5*(wo(-(Ee(j.run-1.4)-Ee(j.run-4.4)),3)-on),$n.position.y=.98+pi,$n.rotation.y=j.v<1&&an(je)<30?.3*rn(pe*1.4):0;for(let An of[Ct,tn,vn])An.forEach((wn,Gn)=>{wn.visible=Gn===En});j.roll-=j.v*G;for(let An of Hn)An.visible=!En,An.rotation.x=j.roll/(.52*An.k);for(let[An,wn]of[[0,4],[2.5,3.2]])F(Ut,Ie++,Kt-Bn[0]*.6+rn(on)*An,.05,a(j.run)-Bn[2]*.6+ki(on)*An,wn,1,wn*1.1);j.v>1&&an(je)<45&&(j.beat+=G*(5+j.v*.35),j.beat>=1&&(j.beat-=1,j.n=(j.n||0)+1,a1(j.n),j.n%4===0&&o.puffs(O.set(Kt,0,a(j.run)+1),1))),ht&&(!j.met&&je<20&&(j.met=!0,rp(),Zs(1.1,.7,.5),o.count("tractor")),j.met&&!se()&&j.rear>9&&j.run>(el.from+el.to)/2&&!j.tooted&&en(),(j.next-=G)<0&&je<15&&j.left>0&&j.v>3&&(j.left--,j.next=.95,o.treat(O.set(Kt+rn(on)*2.4,1.7,a(j.run)+2.4),1),mu(),o.count("spill2")))}let en=()=>{Vn.tooted=!0,Vn.rear=0,rp(),Zs(1.3,.8,.4),o.party(1.2),o.treat(O.set(c(Vn.run),2.6,a(Vn.run)),2),o.count("wheelie")},Dn=()=>ke.find(G=>G.q&&Z(G.q)&&g()&&!d.has(G.q)&&(G.how==="go"||G.how==="stare")&&G.q.at-r.run>3&&(G.q.at-r.run)/be()<1.9&&an(G.o)<6),k=v(),ae=["bigBody","bigBodyFar"].map(G=>E(G,f,k)),Ce=v(k),Re=[E("bigHead",f,Ce),E("bigEyes",w,Ce),E("bigLids",f,Ce),E("bigHeadFar",f,Ce)],Pe=E("bigTail",f,k),bt=I("bigBody");Ce.position.set(-10.8,14.6,1.6),Pe.position.set(9,14,0),Ce.rotation.order="YXZ";let Ft={shake:9,said:!1,tickle:!1};function It(G,pe){let j=Zi.at-r.run,je=pt.on&&ee(Zi.at);if(k.visible=bt.visible=je,!je)return;let ce=H(Zi),ht=a(Zi.at),Be=Z(Zi)&&pt.lane&&g()&&!d.has(Zi),Ee=Ma((26-an(j))/14)*(pt.lane===1?1:0);Ft.shake+=G;let Kt=Ea(-Ft.shake*1.4)*rn(Ft.shake*17);k.position.set(ce,0,ht),k.rotation.z=.022*Kt,k.scale.set(1,1+.008*rn(pe*1.2)+.02*Kt,1),bt.position.set(ce,.06,ht),ae.forEach((Gn,_n)=>{Gn.visible=an(j)>95==!!_n}),Re[0].visible=an(j)<=95,Re[3].visible=!Re[0].visible,Be&&j<62&&!Ft.said&&(Ft.said=!0,Zs(.42,1)),o.mateHead(O);let on=O.x-(ce-10.8),ln=O.y-14.6,In=O.z-(ht+1.6),En=Fr(wo(on,an(In)+6),-.85,1),pi=Fr(-wo(ln,mp(on,In)),-.2,.62),An=So(3.5,G);Ce.rotation.y+=((j>-4?En:.2)-Ce.rotation.y)*An,Ce.rotation.x+=((j>-4?pi*C1(.5,1,Ee):0)-Ce.rotation.x)*An,Ce.rotation.z=.05*rn(pe*1.1)+.05*Kt;let wn=rn(pe*.8)>.985||Ft.shake<.9;if(Re[1].visible=!wn,Re[2].visible=wn,Pe.rotation.z=(.1+.32*Ea(-Ft.shake*.6))*rn(pe*(Ft.shake<4?11:3)),Be&&j<.4){d.add(Zi);let Gn=Ft.tickle||!se();Ft.shake=Gn?0:2,Gn?(o.treat(O.set(c(r.run)+r.o,6.6,a(r.run)-1),4),o.party(1.6),kr(),Zs(.5,1,.35),kt(14,c(r.run)+r.o,6.6,a(r.run+1),4,1.6,-r.speed*.7),o.count("tickle")):(Zs(.42,.8),o.count("under"))}}let At=14.6,Qt=15,xt=8.75,On=.42,Ge=6.4,X=E("swing",p),we=E("bigRotor",p),Le=E("dish",p),Ve=I("swing"),Mt=E(m,fi(t,.7));we.rotation.order="YXZ",Mt.renderOrder=-3;let Ne=[55,115,180,245,305],Et=M(s.coin,_,Ne.length),Ye={q:null,a:0,t:-1,got:0},ze=vu();function Zt(G,pe){let j=q()?le(Qa,60)||de(Qa):null,je=!!j&&pt.on&&an(j.at-r.run)<u();for(let Gn of[X,we,Le,Ve,Mt,Et])Gn.visible=je;if(!je){Ye.q=null,r.fly=null;return}Ye.q!==j&&(Ye={q:j,a:pt.lane?0:1,t:-1,got:0});let ce=H(j),ht=a(j.at),Be=Kr(j.at,j.lane*ti(j.at)),Ee=j.at-r.run,Kt=Nn(j),on=null;if(Ye.t>=0){let Gn=Ye.a;Ye.t+=G;let _n=bs(1,Ye.t/Ge);for(Ye.a=Sa*(_n-.85*rn(Sa*_n)/Sa),Gn<.35&&Ye.a>=.35&&ba(),Gn<wi&&Ye.a>=wi&&(_a(),o.party(1.6));Ye.got<Ne.length&&Ye.a>Ne[Ye.got]*wi/180;){let _i=Ne[Ye.got++]*wi/180;o.treat(O.set(ce,Be+Qt-(At-4.6)*ki(_i),ht-(At-4.6)*rn(_i)),1)}_n>=1&&(Ye.t=-1,Ye.a=0,Ye.done=!0,d.add(j),_s(),o.count("ride"))}else Kt?(Ye.a+=(.035*rn(pe*1.4)*Ma((an(Ee)-9)/6)-Ye.a)*So(2.5,G),Ee<.14&&Ee>-2&&an(Ye.a)<.05&&(Ye.t=0,Ql(),o.party(1.2))):pt.lane!==j.lane?Ye.a=(Ye.a+G*.45)%Sa:(Ee<-5.5||Ee>9||!Ye.done)&&(Ye.a+=(wi-Ye.a)*So(1.8,G));let ln=Ye.a,In=ce,En=Be+Qt-At*ki(ln),pi=ht-At*rn(ln);X.position.set(ce-xt,Be,ht),X.rotation.y=wi/2,we.position.set(ce-xt+6,Be+Qt,ht),we.rotation.set(0,wi/2,wi+ln),Le.position.set(In,En,pi);let An=Math.min(1.16,(yr(...r.reach)-.1)/2.5);Le.scale.set(An,1,An),Le.rotation.set(.04*rn(pe*2.3),ln,.05*rn(pe*1.7)*(Ye.t>=0?1:.3)),Ve.position.set(ce-xt,.06,ht);let wn=En-Be-.4;Mt.position.set(In-Bn[0]*wn*.35,.07,pi-Bn[2]*wn*.35),Mt.scale.set(7.2+wn*.05,1,7.2+wn*.05),Et.visible=!d.has(j)&&pt.lane===j.lane&&!h(),Ne.forEach((Gn,_n)=>{let _i=Gn*wi/180,Ze=_n<Ye.got;F(Et,_n,ce,Be+Qt-(At-4.6)*ki(_i),ht-(At-4.6)*rn(_i),Ze?0:1.1,void 0,void 0,0,pe*2+_n)}),Et.instanceMatrix.needsUpdate=!0,Z(j)&&pt.lane&&(Ye.t>=0||Ye.done||Kt)&&an(Ee)<6&&(on={y:Ye.t>=0?At*(1-ki(ln))+On:On*Ma((4.9-an(Ee))/1.3),z:Ye.t>=0?-At*rn(ln):0,on:Ye.t>=0,flat:Ye.t>=0?1:Ma((4.9-an(Ee))/1.3),lean:ze.set(0,1,0).applyQuaternion(Le.quaternion)}),r.fly=on}let Nn=G=>Z(G)&&!!pt.lane&&g()&&!h()&&!d.has(G)&&r.stage==="go",et=v(),zt=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([G,pe,j])=>{let je=E("curl",St({lump:.4,freq:.6,round:!0,glow:.16,stiff:!0}),et);return je.position.set(G,pe,0),je.scale.setScalar(j),je}),Pt=E(m,fi(t,.7));Pt.renderOrder=-3,Pt.position.y=.07;let Wt=E(s.hatBush,w),Wn={t:9},sn=null,fn=0;function Kn(G,pe){if(Wt.visible=Wn.t<2,Wt.visible){let Be=Wn.t+=G,Ee=bs(1,Be/1.7);Wt.position.set(Wn.x+Wn.s*4.5*Ee,Wn.y+5.5*Be-2.2*Be*Be,Wn.z+(4+9*Be)*Be),Wt.rotation.set(Be*5,Be*7,Be*3),Wt.scale.setScalar(bs(1,(2-Be)*4))}let j=o.sky().wind||0,je=q()&&pt.on&&pt.lane?le(Gg,24):null,ce=je&&an(je.at-r.run)<100?sn&&sn.q===je?sn:sn={q:je,big:0,n:0,how:null,held:!1,lock:null,t:0}:sn=null,ht=j*(.42+.2*rn(pe*1.3)+.12*rn(pe*3.1))-.05*rn(pe*.9);if(et.visible=Pt.visible=!1,ce){let Be=(je.at-r.run)/be();if(g()&&!ce.how&&!d.has(je)){if(Be<3.6&&ce.n<1&&(ce.n=1,ce.big=.55,up(.5,2.6)),Be<1.6&&ce.n===1&&(ce.n=2,ce.big=1.7,ce.t=0,ce.lock=Fr(r.o+r.vo*.15,-6,6),up(1,2)),ce.n===2&&Be<.02){d.add(je),o.mateHead(O);let Kt=an(r.o-ce.lock)<2.9;o.woolly()&&(o.wool(!1),kt(46,c(r.run)+r.o,2,a(r.run),3.2,4.6,9),mu(),o.count("fleeced")),ce.how=h()?"pass":ce.held?"held":Kt?"blown":"miss",ce.how==="held"?(o.treat(O.setY(O.y+.8),3),o.party(1.2),kr(),o.count("held")):ce.how==="blown"?(r.shock=1.3,o.slow(5.5,.9),Vo(),r.hat&&(Wt.geometry=s[r.hat],Object.assign(Wn,{t:0,x:O.x,y:O.y,z:O.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat"))):o.count("miss")}}else ce.how||(ce.n=0,ce.big=0);if(ce.n===2){ce.t+=G,ce.big=1.7*Ea(-yr(0,ce.t-1.7)*2.2),ce.t<2.2&&ai()<G*14&&kt(1,c(r.run+20+ai()*20)+(ai()-.5)*22,1+ai()*4,a(r.run+24+ai()*14),1,1.2,26+ai()*10);let Kt=ce.how?ce.d0=(ce.d0??0)-G*34:Be*(be()+22);et.visible=Pt.visible=Kt>-22&&Kt<60;let on=r.run+Kt,ln=bs(1,ce.t*5);et.position.set(c(on)+ce.lock,1.75+.15*rn(pe*17),a(on)),et.scale.setScalar(1.3*ln),zt.forEach((In,En)=>{In.rotation.z=-pe*(9+En*2)+En}),Pt.position.x=et.position.x,Pt.position.z=et.position.z,Pt.scale.set(5*ln,1,3.4*ln),ai()<G*20&&kt(1,et.position.x,1.6,et.position.z,3,2,18)}ht=yr(ht,ce.big*(1+.12*rn(pe*11)))}fn+=(ht-fn)*So(ht>fn?5:2.2,G),ut.uHeave.value.set(0,0,0,fn),o.mills(Fr(yr(j*.7,fn*.8),0,1.4)),gu(q()?Fr(j*.6+(ce?ce.big*.35:0),0,1):0)}let xi=null;function $i(){let G=Yv.find(pe=>r.run>pe+2&&r.run<pe+7);G&&G!==xi&&pt.lane===-1&&g()&&r.stage==="go"&&r.speed>6&&r.y<.05&&(xi=G,o.hop(4.4),Ts(),o.party(.7),o.count("hop"))}function ds(){if(!g()||r.stage!=="go"||!se())return null;if(ne&&!ne.how&&Z(ne.q)&&pt.lane&&!d.has(ne.q)){let G=ne.q.at-r.run;if(G<44&&G>8)return{kind:"whistle"}}if(Vn.met&&!Vn.tooted&&Vn.v>3&&an(Vn.run-r.run)<16)return{kind:"toot"};if(Dn())return{kind:"horn"};if(!Ft.tickle&&Z(Zi)&&pt.lane&&!d.has(Zi)){let G=(Zi.at-r.run)/be();if(G<1.9&&G>.1)return{kind:"tickle",tb:G}}return sn&&!sn.how&&!sn.held&&sn.n>0&&!h()&&!d.has(sn.q)?{kind:"hold"}:null}function Os(){let G=ds();if(!G)return!1;if(o.count("fed"),G.kind==="whistle")$();else if(G.kind==="toot")nf(),en();else if(G.kind==="horn"){let pe=Dn();d.add(pe.q),pe.how="over",pe.hop=yr(pe.hop,.02),pe.dir=pe.o-r.o<0?-1:1,nf(),o.party(1),o.treat(O.set(H(pe.q)+pe.o,2.4,a(pe.q.at)),2),o.count("toot")}else G.kind==="tickle"?(Ft.tickle=!0,o.leap(yr(.1,G.tb))):(sn.held=!0,rl());return G.kind}let zs=()=>Ye.t>=0,er={on:!1,p:vu(),l:vu()};return{root:x,meal:ds,press:Os,lead:Zt,step(G,pe){He.fill(0),Ie=0,P(pe),oe(G),re(G,pe),Ht(G,pe),Xe(G,pe),Gt(pe),Yi(G,pe),It(G,pe),Kn(G,pe),$i(),Me(G,pe),nt(G,pe),Vt(G),vt.forEach((j,je)=>{j.count=He[je],j.visible=He[je]>0,j.instanceMatrix.needsUpdate=!0}),Ut.count=Ie,Ut.visible=Ie>0,Ut.instanceMatrix.needsUpdate=!0},fresh(){x.visible=r.place===3,ne=sn=xi=null,ft(),Oe();for(let G of ke)G.q=null;ve=!1,lt=0,Vn={run:el.from,v:0,next:0,left:7,rear:9.5,beat:0,roll:0,met:!1},Ft={shake:9,said:!1,tickle:!1},Ye={q:null,a:0,t:-1,got:0},_e={cut:!1,done:!1},Wn.t=9,Wt.visible=!1,fn=0,r.fly=null,o.wool(!1);for(let G of $e)G.t=9;r.place===3?ut.uHeave.value.set(0,0,0,0):gu(0)},solids(G){if(ne)for(let pe of ne.crew)G(gi(pe.run)+ne.q.lane*ti(pe.run)+pe.o,a(pe.run),.8,pe.y,pe.y+1.62,st,pe);for(let pe of ke)pe.q&&G(pe.g.position.x,pe.g.position.z,pe.wom?.95:.72,pe.y,pe.y+(pe.wom?1.5:3.3),yt,pe,!0);if(Dt.visible){let{x:pe,z:j}=Dt.position,je=Dt.rotation.y;G(pe,j,1.35,0,3.4,null,null,!0),G(pe+rn(je)*2.6,j+ki(je)*2.6,1.15,0,2.6,null,null,!0)}},shift(G){for(let pe of $e)pe.z+=G;Wn.z+=G},five:0,get holding(){return!!sn&&sn.held&&!sn.how},get tied(){return zs()||!!Ye.q&&Nn(Ye.q)&&an(Ye.q.at-r.run)<9},speed(G){if(zs())return 0;let pe=j=>{let je=j-r.run;je>-2&&(G=bs(G,yr(je*1.5,je<.12?0:.8)))};if(Ye.q&&Nn(Ye.q)&&pe(an(Ye.a)<.12||Ye.q.at-r.run<6?Ye.q.at:Ye.q.at-9),ne&&Z(ne.q)&&pt.lane&&g()){let j=ne.q.at-r.run;!ne.how&&!d.has(ne.q)&&j<60?pe(ne.q.at-17):ne.how==="leap"&&j<20&&j>-14?G=bs(G,7.2):ne.how==="shoo"&&j>4&&ne.crew.some(je=>je.o<5)&&(G=bs(G,1.5))}return G},edge(G,pe,j){if(j(go,4,r.tall?4:4.8),j(Es,8,3.3),pe===pt.lane&&(j(ga,7,5.4),j(Vn.run,4,5)),pt.lane===1&&j(Zi.at,8,3.8),pt.lane===-1)for(let je of Qa)pe<0&&j(je.at,5,4.4);return G},inner(G,pe){let j=ti(pe);return pt.lane&&G===-pt.lane&&j>.8?Fr(j-7,1.4,8.8):8.8},drift(G){return Ye.q&&Nn(Ye.q)&&Ye.q.at-r.run<24?0:r.run>Es-20&&r.run<Es+10?Fr(G,-2.6,2.6):G},wander(G){return G*.8},gaze(G){let pe=ne&&ne.how==="leap"&&ne.q.at+12>r.run||q()&&pt.lane===1&&!r.back&&r.run>Zi.at-75&&r.run<Zi.at-6;return Te+=((pe?1:0)-Te)*So(2,G),Te},headroom(){let G=(pe,j,je)=>pe-r.run<j&&pe-r.run>-je;return G(Es,24,10)||G(go,14,3)||pt.lane&&(G(Zi.at,20,12)&&Zi.lane===pt.lane||Gl.some(pe=>pe.lane===pt.lane&&G(pe.at,44,14)))?0:1},low(){return Ma((r.run-Es+12)/8)*Ma((Es+24-r.run)/8)},busy(G,pe){return an(G-Es)<16||[Zi,...Gl,...Gg].some(j=>j.lane===pe&&G>j.at-46&&G<j.at+18)||rt.some(j=>(j.lane||0)===pe&&G>j.at-24&&G<j.at+8)},tight(G,pe){return an(G-Es)<11||an(G-go)<3||[Zi,...Qa].some(j=>j.lane===pe&&an(G-j.at)<11)||Gl.some(j=>j.lane===pe&&G>j.at-18&&G<j.at+17)},camera(G,pe){if(!zs()&&!(er.on&&Ye.done&&Ye.q.at-r.run>-3))return er.on=!1,!1;er.on=!0;let j=r.fly||{y:0,z:0},je=H(Ye.q),ce=a(Ye.q.at);return G.set(je+18.5,5.4+.62*j.y,ce+15.5+.35*j.z),pe.set(je-1.5,2.6+.8*j.y,ce-1+.7*j.z),!0},showAll(G){for(let pe of x.children)pe.visible=G;for(let pe of S)pe.frustumCulled=!G;if(G){x.visible=!0;for(let pe of[...vt,...Ue,Ut,it,Et])pe.count=1}},test:{roos:ke,get twins(){return J},set twins(G){J=G},get leaps(){return rt},set leaps(G){rt=G},get mob(){return ne},get huge(){return Ft},get wheel(){return Ye},get blow(){return sn},get shorn(){return _e},get air(){return fn}}}}var li=bn*2+Pr,rc=[{at:Ul,side:-1},{at:Ul+bn,side:1}],ll=[{at:dr,sharks:1},{at:dr+bn,sharks:2}],gp=[{at:ja},{at:ja+bn}],oc=n=>n.place===3?iu.filter(e=>!e.lane||e.lane===pt.lane):gp,ac=n=>n.place?[]:ll,sf=1.7,m_=1,uT=8.5,hT=5,{min:Yo,max:qi,abs:zi,sin:pn,cos:Ta,exp:I1,atan2:fT,asin:dT,floor:rf,PI:hs,random:xr,sign:pT}=Math,fs=(n,e,t)=>n<e?e:n>t?t:n,Aa=(n,e,t)=>n+(e-n)*t,$o=(n,e)=>1-I1(-n*e),ur=n=>(n=fs(n,0,1),n*n*(3-2*n)),Ui=(n=0,e=0,t=0)=>new he(n,e,t),g_=[[rc[0],{...rc[0],at:Ul-bn}],[ll[0],{...ll[0],at:dr-bn}]],y_=(n,e,t)=>n<e&&n>-t,sc=()=>ut.uMist.value?Ja+12:ut.uAloft.value?345:290;function x_({scene:n,M:e,geo:t,bigShadow:i,greenShadow:s,wildShadow:r,farmShadow:o,blob:c,G:a,ptr:u,camera:y,act:g}){let d=(X,we,Le)=>{let Ve=new wt(t[X]||(t[X]=jt(e[X])),we);return Ve.name=X,Ve.frustumCulled=!1,Le.add(Ve),Ve},x=(X,we=1,Le=Ya,Ve=i,Mt=2)=>{let Ne=Le[X]*we,Et=new Oi(Ne*2,Ne*2,6,6),Ye=Object.keys(Le).indexOf(X),ze=Et.attributes.uv;Et.rotateX(-hs/2);for(let Nn=0;Nn<ze.count;Nn++)ze.setXY(Nn,(Ye%4+ze.getX(Nn))/4,(Mt-1-rf(Ye/4)+ze.getY(Nn))/Mt);let Zt=new wt(Et,fi(Ve,.66));return Zt.position.y=.06,Zt.renderOrder=-4,Zt.frustumCulled=!1,n.add(Zt),Zt},w=(X,we)=>a.back?X.findLast(Le=>Le.at<a.run+we):X.find(Le=>a.run<Le.at+we),A=X=>zi(X.at-a.run)<sc(),f=()=>a.f>0&&!(a.turn>0)&&!a.sky,p=()=>li-(a.sky?a.sky.stop:8.5),_=()=>a.sky?a.sky.chest:1,E=()=>a.sky?3.8:2.5,S=new Set,T=X=>Mn(a.s+X-a.run),v=X=>-(a.s+X-a.run),m=X=>X.lane&&pt.on?Nl(X.at,X.lane):T(X.at),M=()=>a.place===3?Hn:Cn,N=St({lump:.5,freq:.2,round:!0}),R=St({lump:.4,freq:.6,round:!0}),I=(X,we,Le,Ve,Mt,Ne,Et)=>{let Ye=new Nt,ze=new Nt,Zt=[Ui(),Ui(),Ui(),Ui()];n.add(Ye),d(X,N,Ye),d(we,St({lump:.5,freq:.2,round:!0,neck:Zt}),Ye),ze.rotation.order="YXZ",ze.scale.setScalar(Ne),Ye.add(ze),d(Le,R,ze);let Nn=d(Ve,R,ze),et=d("hatBush",R,ze);return Nn.position.set(...Mt),et.visible=!1,{root:Ye,head:ze,jaw:Nn,snack:et,bend:Zt,shades:Et}},B=x("snapPot",1,_h,s,4),L=[I("dinoBody","dinoNeck","dinoHead","dinoJaw",[0,-.08,0],1,[x("dinoLeft"),x("dinoRight")]),I("snapPot","snapStalk","snapHead","snapJaw",[0,-.04,-.1],1.18,[B,B])],D=new Oi(1,1);D.rotateX(-hs/2);let z=new wt(D,fi(c,.85));z.renderOrder=-3,z.frustumCulled=!1,n.add(z);let W=Ui(),O=Ui(),se=Ui(),U=Ui(),F=Ui(),H=null,Z=St({lump:.45,freq:.3,round:!0,stiff:!0}),q=[["signDino",Ya,i,2],["signBee",_h,s,4],["signCroc",Ll,r,4]].map(([X,we,Le,Ve])=>{let Mt=d(X,Z,n);return Mt.geometry.boundingSphere.radius+=18,[Mt,x(X,1,we,Le,Ve)]}),h=()=>q.forEach((X,we)=>{let Le=we===a.place&&zi(rr-a.run)<sc();for(let Ve of X)Ve.visible=Le,Le&&(Ve.position.x=T(rr),Ve.position.z=v(rr))});function le(X,we){if(a.place>1){for(let Be of L){Be.root.visible=!1;for(let Ee of Be.shades)Ee.visible=!1}z.visible=!1,H=null;return}let Le=a.place===1,Ve=L[a.place],Mt=Ve.root,Ne=Ve.head,{jaw:Et,snack:Ye,bend:ze}=Ve,Zt=L[1-a.place];Zt.root.visible=!1;for(let Be of Zt.shades)Be.visible=!1;let Nn=a.mode==="title",et=Nn?g_[0].find(Be=>y_(Be.at-a.run,80,sc())):w(rc,34);Mt.visible=!!et&&A(et);let zt=!Nn&&!a.tall&&f()&&!(et&&S.has(et));if(Ve.shades.forEach((Be,Ee)=>{Be.visible=Mt.visible&&(Le||(et.side<0?Ee===0:Ee===1))}),z.visible=Mt.visible,!Mt.visible){H=null;return}let Pt=et.side,Wt=T(et.at)+Pt*10.6,Wn=v(et.at+2.6),sn=T(et.at);(!H||H.d!==et)&&(H={d:et,t:99,how:null,lock:null},W.set(sn+Pt*6.5,7.2,v(et.at-1)),Ye.visible=!1),Mt.position.set(Wt,Le?0:.06*pn(we*1.7),Wn),Mt.rotation.y=hv[Pt>0?0:1],Ve.shades.forEach(Be=>{Be.position.x=Wt,Be.position.z=Wn});let fn=(et.at+1.3-a.run)/qi(a.speed,4);g.mateHead(F);let Kn=3,xi=Le?.16+.14*qi(0,pn(we*2.2)):.08+.05*pn(we*2),$i=Le?.1*pn(we*1.6):0;if(O.set(sn+Pt*(6.2+.7*pn(we*.9)),7.1+.35*pn(we*1.3),v(et.at-1)),se.copy(F),!Nn&&a.bot.up&&fn<.45&&fn>-.5&&!H.high&&(H.high=!0,g.five(Pt),g.treat(W,3),g.party(1.2),g.count("high5")),!Nn&&a.tall){let Be=ur((26-(et.at-a.run))/14)*ur((a.run-et.at+24)/6+1);fn<2.6&&!H.said&&(H.said=!0,(Le?rl:Zh)()),se.set(T(a.run+3)+a.o,4,v(a.run+3));let Ee=Pt*(T(a.run)+a.o-sn),Kt=ur((Ee-.4)/4);O.lerp(U.set(sn+Pt*qi(5.6,Ee+5.6),4.9+.25*pn(we*5)+2.4*Kt,v(et.at-1)),Be),Kn=4.5,xi+=.3*Be*zi(pn(we*6)),$i=.12*Be*pn(we*7)}else if(!zt&&!H.how)H.lock=null,H.said=!1,!Nn&&zi(et.at-a.run)<30&&(xi+=.12*qi(0,pn(we*5)),$i+=.1*pn(we*3));else if(!H.how){let Be=Ee=>Pt*fs(Pt*Ee,0,4.5);if(fn<2.7&&fn>.72)H.said||(H.said=!0,(Le?rl:Zh)()),O.set(sn+Be(a.o)+Pt*.5,5.3+.2*pn(we*6),v(et.at-.6)),Kn=4.5,xi=.35+.15*pn(we*7);else if(fn<=.72){H.lock===null&&(H.lock=Be(a.o+a.vo*.12),H.rear=0),H.rear+=X,xi=.85;let Ee=zi(a.o-H.lock),Kt=Le&&a.hat?Ee<2.9?"hat":"miss":Ee<1.3?"hit":Ee<2.9&&a.hat?"hat":"miss";fn>.42?(O.set(sn+H.lock+Pt*.8,6.4,v(et.at-.2)),Kn=9):(Kn=13,fn>.14||Kt==="miss"?O.set(sn+H.lock,Kt==="miss"?1.9:4.6,v(et.at)-.5):(O.copy(F),O.x+=Pt*.5,O.y+=Kt==="hat"?1.75:2,O.z-=.7),se.set(O.x,O.y-3,O.z+1.2)),Kt==="hat"&&fn<.26&&W.lerp(U.copy(F).add(de[a.place]),ur(1-fn/.26)),fn<.09&&Kt==="hat"&&(xi=.1),fn<=0&&be(et,Kt)}}if(H.how){H.t+=X;let Be=H.t;if(H.how==="hat"&&Be<2.3){O.set(sn+Pt*Aa(1.5,3.2,ur(Be)),Aa(4.2,5.4,ur(Be*1.4)),v(Yo(et.at+5.5,a.run+1.5+Be*1.6))),Kn=6,se.copy(y.position),xi=Be<.35?.1:.25+.25*pn(Be*20),$i=.12*pn(Be*10);let Ee=Be<1.6?1-rf(qi(0,Be-.4)/.32)*.16:qi(0,1-(Be-1.6)*5);Ye.visible=Ee>.02,Ye.scale.setScalar(qi(Ee,.01));let Kt=-1.15+.2*pn(Be*20),on=.8*Ee;Ye.position.set(0,-.2-on*Ta(Kt),-1.75-.35*Ee-on*pn(Kt)),Ye.rotation.set(Kt,0,0)}else if(H.how==="fed"&&Be<3.6){let Ee=Be-H.wait;O.set(sn+Pt*4.2,5.1+(Ee>0?.25*pn(Ee*9):0),v(et.at+.4)),Kn=7,se.copy(Ee<0&&en?en.p:F),xi=Ee<0?.95:Ee<.18?.06:Ee<2?.22+.24*pn(Ee*20):.16,$i=Ee>2?.22*pn(Ee*10):.06*pn(Ee*10),Ee>=0&&!H.ate&&(H.ate=!0,g.treat(W,3),g.party(1.2));let Kt=Ee<0?0:1-rf(qi(0,Ee-.25)/.36)*.24;Ye.visible=Kt>.05,Ye.scale.setScalar(qi(Kt,.01)*1.05),Ye.position.set(0,-.14,-1.42),Ye.rotation.set(.1,0,.1*pn(Ee*20))}else H.how==="miss"&&Be<1.2?(O.set(sn+H.lock+Pt*.4*ur(Be*2),Be<.45?1.8:3.4,v(et.at)-.5),Kn=8,se.set(O.x,Be<.45?-1.5:1.5,O.z+2),$i=Be>.45?.5*pn(Be*24):0,xi=.05+(Be>.45?.2:0)):H.how==="hit"&&Be<1.2?(O.set(sn+Pt*3,5.6,v(et.at+2)),Kn=7,xi=.2+.2*zi(pn(Be*14))):Ye.visible=!1}if(W.lerp(O,$o(Kn,X)),W.y=qi(W.y,.7),!Nn&&a.tall&&zi(W.z-v(a.run))<6.5){let Be=T(a.run)+a.o+Pt*5.2;Pt*(W.x-Be)<0&&(W.x=Be)}Mt.updateMatrixWorld(),U.copy(W),Mt.worldToLocal(U),Ne.position.copy(U);let ds=U.x,Os=U.y,zs=U.z;U.copy(se),Mt.worldToLocal(U),U.x-=ds,U.y-=Os,U.z-=zs,U.normalize();let er=fs(fT(-U.x,-U.z),-1.5,1.5)*.8,G=fs(dT(fs(U.y,-1,1)),-1.2,.4),pe=$o(10,X);Ne.rotation.y+=(er+$i-Ne.rotation.y)*pe,Ne.rotation.x+=(G-Ne.rotation.x)*pe,Ne.rotation.z=$i*.6,Et.rotation.x+=(-xi-Et.rotation.x)*$o(22,X),ze[0].set(0,Le?2.7:3.55,Le?0:.1),ze[3].set(ds,Os,zs);let j=Ne.rotation.y,je=Ne.rotation.x;ze[2].set(ds+pn(j)*2.2*Ta(je),Os+qi(.5,-pn(je)*2.4+.5),zs+Ta(j)*2.2*Ta(je)),Le?ze[1].set(ds*.05+.35*pn(we*1.3),7.2,zs*.05):ze[1].set(ds*.12,qi(6.6,Aa(6.6,Os+.6,.35)),-2.9);let ce=W.y/Bn[1]*.6,ht=fs(3.8-W.y*.2,1.8,3.6);z.position.set(W.x-Bn[0]*ce,.07,W.z-Bn[2]*ce),z.scale.set(ht,1,ht)}let de=[Ui(0,1.75,-.7),Ui(0,1.75,-.7)];function be(X,we){S.add(X),H.how=we,H.t=0,np(),we==="hat"?(L[a.place].snack.geometry=t[a.hat],a.hat=null,a.lost=!0,a.shock=2,g.slow(2.6,1.9),ip(),g.count("hat")):we==="hit"?(g.hop(5),a.shock=1.2,g.slow(6,.7),g.spill(),g.count("hit")):(g.puffs(U.set(T(X.at)+H.lock,.3,v(X.at)),9),_s(),g.count("miss"))}let ee=-3.4,We=St({lump:.6,freq:.5,round:!0}),it=St({lump:.5,freq:.35,round:!0}),$e=[0,1].map(()=>{let X=new Nt;d("shark",it,X),n.add(X);let we=d("foam",We,n);return X.rotation.order="YXZ",{g:X,f:we,o:4,dir:1,y:ee,vy:0,v:0,turn:-hs/2,pitch:0,froth:0,duck:null,duckT:0}}),kt=2.25,Vt=1.75,vt=.02,Ut=-.16,He=null,Ie=new Set;function De(X,we){if(a.place){for(let ze of $e)ze.g.visible&&(ze.g.visible=ze.f.visible=!1,ze.y=ee,ze.vy=ze.froth=ze.pitch=0,ze.duck=null);return!1}let Le=a.mode==="title",Ve=Le?g_[1].find(ze=>y_(ze.at-a.run,100,170)):w(ll,26),Mt=ll.indexOf(Ve),Ne=Ve&&zi(Ve.at-a.run)<100,Et=Ve&&S.has(Ve)?Ve.side||1:0,Ye=!1;if($e.forEach((ze,Zt)=>{if(ze.g.visible=!!Ne&&Zt<Ve.sharks,ze.f.visible=ze.g.visible,!ze.g.visible){ze.y=ee,ze.vy=ze.froth=ze.pitch=0,ze.duck=null;return}let Nn=Ve.sharks>1?Zt?1.7:-5.6:-5.2,et=Ve.sharks>1?Zt?5.6:-1.7:5.2,zt=(Ve.at-a.run)*a.f,Pt=He&&He.k===ze,Wt=Aa(Nn,et,.5+.5*pn(we*.8+Zt*2.2)),Wn=3.4;zt<-3&&(Wt=fs(Wt,Nn,et)),Et?(Wt=Et*(Ve.sharks>1&&Et>0==(Zt===0)?5.2:7.9),Wn=7.5):!Le&&zt<40&&zt>-1&&(a.mode==="collect"?Wt=a.plan.cut===Mt&&Zt===0?fs(a.o,Nn,et):Ve.sharks>1?Zt?et:Nn:a.dodge>0?Nn+1:et-1:(Wt=fs(a.o,Nn,et),Wn=Ve.sharks>1?2:2.4));let sn=fs((Wt-ze.o)*3,-Wn,Wn);ze.v+=(sn-ze.v)*$o(5,X),Pt||(ze.o+=ze.v*X),zi(ze.v)>.7&&(ze.dir=pT(ze.v)),!Le&&!ze.duck&&!(Et&&zi(ze.o-a.o)>2.7)&&zt>-2&&(zt<9||(zt-2.6)/qi(a.speed,4)<1.15)?(ze.duck=Ve,ze.duckT=0):ze.duck&&(ze.duck!==Ve||zt<-12||Et&&zi(ze.o-a.o)>3.2)&&(ze.duck=null);let fn=Ve.at,Kn=0,xi=ze.y;if(Pt){let G=He.t;Kn=ur((G-.12)/.6)*(1-ur((G-1.6)/.55)),ze.y=Aa(ee,Ut+.05*pn(G*21),Kn),ze.vy=0,fn=a.run+vt,ze.dir=1,ze.turn=-hs/2,ze.v=0,ze.o=a.o-.2+.45*Kn*pn(G*10.5)}else{let G=ze.duckT;ze.duck&&(ze.duckT+=X);let pe=ze.duck?G<.18?-.6:ee:Et?-1+.8*zi(pn(we*5+Zt*1.4)):-1.45+.65*pn(we*3.2+Zt*2.6);ze.vy+=((pe-ze.y)*42-13*ze.vy)*X,ze.y+=ze.vy*X}let $i=-2.75,ds=T(fn)+ze.o;(xi-$i)*(ze.y-$i)<0&&g.drops(U.set(ds,.2,v(fn)),9,2.4),ze.pitch+=(fs((ze.y-xi)/qi(X,.001)*.1,-.55,.4)+Kn*(.07+.045*pn(He?He.t*10.5+1.2:0))-ze.pitch)*$o(9,X);let Os=ze.dir>0?-hs/2:hs/2;ze.turn+=fs((Os-ze.turn)*6,-4.5,4.5)*X,ze.g.position.set(ds,ze.y,v(fn)),ze.g.rotation.set(ze.pitch,ze.turn+(Pt?0:.12*pn(we*7+Zt)),Pt?0:.08*pn(we*3.1));let zs=Pt?Kn>.1?1:0:ze.duck?ze.duckT<.3?1.15:zt>4.5?.55:0:1;ze.froth+=(zs-ze.froth)*$o(Pt?7:9,X);let er=ze.froth;if(ze.f.visible=er>.02,ze.f.position.set(ds,.06,v(fn)),ze.f.rotation.y=ze.turn,ze.f.scale.set(er*(1+.08*pn(we*9)),er*(1+.25*pn(we*7+Zt)),er*(1+.05*pn(we*8+1))),ze.drip=(ze.drip||0)-X,ze.drip<0&&ze.y>-2.2&&(ze.drip=.07,g.drops(U.set(ds+(xr()-.5)*1.4,.15,v(fn)+(xr()-.5)*.5),1,1.6,!0)),!Le&&!He&&!Ie.has(Mt)&&f()&&a.run>=Ve.at-.25&&Zt===Ve.sharks-1){Ie.add(Mt);let G=!Et&&a.run<Ve.at+3&&$e.slice(0,Ve.sharks).find(pe=>zi(pe.o-a.o)<1.65);G&&!a.tall&&!a.whole?(He={k:G,t:0},sp(),g.slow(1.3,2.4),a.shock=2.6,g.count("cut")):g.count("swim")}}),Ve&&zi(Ve.at-a.run)<10&&(Ye=!0),He){let ze=He.t;He.t+=X;let Zt=He.t;for(let Nn of[.65,1.1,1.55])ze<Nn&&Zt>=Nn&&sp();ze<.7&&Zt>=.7&&g.spill(),ze<kt&&Zt>=kt&&jl(),a.gap=Zt<kt?Vt*ur((Zt-.02)/.3)+.03*pn(Zt*40):Vt*(1-ur((Zt-kt)/.16))-.14*pn(fs((Zt-kt-.16)/.3,0,1)*hs),ze<kt+.16&&Zt>=kt+.16&&(g.hop(3.6),g.drops(U.set(T(a.run)+a.o,.3,v(a.run)),14,4)),Zt>kt+.6&&(He=null,a.gap=0)}return Ye&&!a.sky}let tt=new Nt;n.add(tt);let Fe=St({lump:.45,freq:.4,round:!0}),Me=["stall","stallFar"].map(X=>{let we=d(X,Fe,tt);return we.scale.setScalar(m_),we});for(let X of $l)t[X+"Far"]=jt(e[X+"Far"]);let Ue=x("stall",m_),ot=1.382,J=-.16,Q=new WeakMap,Oe=["hatBush","hatCow"],nt=(X,we)=>{if(Q.has(X))return Q.get(X);let Le=X.attributes.position,Ve=Ta(J),Mt=pn(J),Ne=9,Et=-9,Ye=0;for(let Zt of new Set(X.index.array)){let Nn=Le.getX(Zt),et=Le.getY(Zt),zt=Le.getZ(Zt);if(Et=qi(Et,et),Ye=qi(Ye,zi(Nn),zi(zt)),!(we&&Math.hypot(Nn,zt)<.62))for(let Pt of[hs-.2,hs,hs+.2])Ne=Yo(Ne,et*Ve-(zt*Ta(Pt)-Nn*pn(Pt))*Mt)}let ze={low:Ne,wide:Ye,mid:(Ne+Et)/2,up:fs(.98-(Et-Ne),.05,.3)};return Q.set(X,ze),ze},Ae=new WeakMap,fe=X=>{let we=t[X];if(X!=="hatPirate")return we;if(Ae.has(we))return Ae.get(we);let Le=we.attributes.position,Ve=we.attributes.col,Mt=we.index.array,Ne=ze=>Le.getY(ze)<.53&&Ve.getX(ze)<.32&&Ve.getY(ze)<.32,Et=[];for(let ze=0;ze<Mt.length;ze+=3)Ne(Mt[ze])&&Ne(Mt[ze+1])&&Ne(Mt[ze+2])||Et.push(Mt[ze],Mt[ze+1],Mt[ze+2]);let Ye=we.clone();return Ye.setIndex(Et),Ae.set(we,Ye),Ye},ie=$l.slice(0,3).map((X,we)=>{let Le=d(X,R,tt);Le.renderOrder=2;let Ve=new wt(D,fi(c,.62));return Ve.renderOrder=1,Ve.frustumCulled=!1,tt.add(Ve),{n:X,m:Le,dark:Ve,up:0,x:(we-1)*1.42}}),l=null,P=null,C=()=>{let X=ie.map(Le=>Le.n),we=$l.filter(Le=>!X.includes(Le)&&Le!==a.hat);ie.forEach(Le=>{Le.n=we.splice(rf(xr()*we.length),1)[0]})},K=d("hatBush",R,n);K.visible=!1;function _e(X,we){let Le=w(oc(a),30);if(Le!==P&&(P=Le,Le&&C()),tt.visible=Ue.visible=a.mode!=="title"&&!!Le&&A(Le),!tt.visible)return;tt.position.set(m(Le)+uT,0,v(Le.at)),Ue.position.x=tt.position.x,Ue.position.z=tt.position.z;let Ve=zi(Le.at-a.run)>60;Me.forEach((Ne,Et)=>{Ne.visible=Ve===!!Et}),a.stage==="go"&&a.lost&&!l&&f()&&Le.at+1-a.run<.4&&Le.at+1-a.run>-3&&(l={q:Le,t:0,pick:1,done:-1,cost:Yo(hT,_t.coins)},a.stage="shop",document.body.classList.add("shop"),g.price(l.cost));let Mt=l&&l.done<0;if(l&&(l.t+=X),Mt&&u.seen){let Ne=oe();Ne>=0&&(l.pick=Ne)}if(ie.forEach((Ne,Et)=>{let Ye=Mt&&l.pick===Et;Ne.up+=((Ye?1:0)-Ne.up)*$o(12,X);let ze=nt(Ne.m.geometry=fe(Ne.n),Oe.includes(Ne.n));Ne.low=ot-ze.low,Ne.mid=ze.mid;let Zt=ze.wide*2.5*(1-.35*Ne.up);Ne.dark.position.set(Ne.x+.05,ot+.01,.1),Ne.dark.scale.set(Zt,1,Zt*.9),Ne.dark.visible=Ne.m.visible=!(l&&l.done>=0&&l.pick===Et),Ve&&(Ne.m.geometry=t[Ne.n+"Far"]),Ne.m.position.set(Ne.x,Ne.low+Ne.up*ze.up*(1+.45*zi(pn(we*5))),.12+Ne.up*.4),Ne.m.rotation.set(J,hs+Aa(.2*pn(we+Et),.55*pn(we*3),Ne.up),0)}),l&&l.done>=0){let Ne=l.done;l.done+=X;let Et=fs((l.done-.35)/.7,0,1);g.mateHead(F,!0);let Ye=ie[l.pick];Et<1?(K.visible=!0,U.set(tt.position.x+Ye.x,1.3,tt.position.z+.12).lerp(F,ur(Et)),U.y+=pn(Et*hs)*2.6,K.position.copy(U),K.rotation.set(0,hs+ur(Et)*hs*5,0)):(K.visible=!1,a.hat||(a.hat=Ye.n,a.lost=!1,g.party(1.4),hu(6))),l.done>1.9&&(l=null,a.stage="go",document.body.classList.remove("shop"))}}let oe=()=>{let X=-1,we=.34;return ie.forEach((Le,Ve)=>{Le.m.getWorldPosition(U),U.y+=(Le.mid||.6)+Ah(U.x,U.z,y.position),U.project(y);let Mt=Math.hypot((U.x-u.x)*y.aspect,U.y-u.y);Mt<we&&(we=Mt,X=Ve)}),X},me=new Nt,ye=new Nt;n.add(me),me.scale.setScalar(sf),me.add(ye),ye.position.set(0,1.4,-1);let ne=d("chestBase",St({lump:.45,freq:.5,round:!0}),me);ne.geometry.computeBoundingBox();let Te=ne.geometry.boundingBox.max.x*sf,re=ne.geometry.boundingBox.max.z*sf;d("chestLid",ne.material,ye);let st=d("chestBaseFar",ne.material,me),$=d("chestLidFar",ne.material,ye),ke=ye.children[0],Je=x("chest",sf),rt=["#46a04a","#7dbb3c","#2f8a6b"],yt=[["flowerPink","flowerPurple","flowerBlue"].map(X=>jt(e[X])),rt.map(X=>jt(Lr(e.jungleLeaf,"jungle",X))),[0,1,2].map(()=>jt(e.lamb)),[0,1,2].map(()=>jt(e.cog))],ft=9,Rt=9,qe=yt[0].map(X=>{let we=new as(X,St({lump:.4,freq:.8,glow:.05}),Rt);return we.frustumCulled=!1,n.add(we),we}),Bt=new as(D,fi(c,.78),Rt*3);Bt.renderOrder=-3,Bt.frustumCulled=!1,n.add(Bt);let Ht=[-1.35,-1.35,0,-1.48],dt=[e.flowerPink,e.jungleLeaf,null,e.cog].map((X,we)=>X&&Array.from({length:9},(Le,Ve)=>{let Mt=Ta(Ht[we]*Ve/8),Ne=pn(Ht[we]*Ve/8),Et=0;for(let Ye=0;Ye<X.n;Ye++)Et=qi(Et,Math.hypot(X.pos[Ye*3],X.pos[Ye*3+1])*Mt+X.pos[Ye*3+2]*Ne);return Et})),mt=X=>{let we=fs(X,0,1)*8,Le=Yo(7,rf(we));return Aa(dt[a.place][Le],dt[a.place][Le+1],we-Le)},hn=[],ci=X=>{let we=_(),Le=.7*X.k*we;return qi(...[[0,0],[Le,0],[-Le,0],[0,Le],[0,-Le]].map(([Ve,Mt])=>g.under(li-X.z*we-Mt,T(li)+X.x*we+Ve)))/we},ve=(X,we)=>{if(a.place!==2)return 0;let Le=_();X*=Le,we*=Le;let Ve=qi(zi(X)/5.4,we/2.9);return R1*(1-ur((Ve-.82)/.26))/Le},Xe=9,xe={t:0,lid:0,vl:0,hopT:9},Qe=new zn,Lt=new ei,lt=new gs,Gt=Ui();function Dt(X,we){for(let Le=0;Le<X;Le++)hn.push({yaw:hs+(xr()-.5)*2.4,x:(xr()-.5)*2.6,y:2.4+a.high/_(),z:(xr()-.5)*1.2,vx:(xr()-.5)*8,vy:we+xr()*4.5,vz:(xr()-.35)*6,r:xr()*6,w:(xr()-.5)*9,k:(.55+xr()*.45)*(a.place===2?1.5:1),t:0});for(;hn.length>Rt*3;)hn.shift()}function mn(X,we){let Le=a.mode!=="title"&&li-a.run<sc();me.visible=Je.visible=Le;for(let et of[...qe,Bt])et.visible=Le&&hn.length>0;if(!Le)return;st.visible=$.visible=li-a.run>70,ne.visible=ke.visible=!st.visible,a.stage==="gone"&&g.travel();let Ve=T(li),Mt=v(li);xe.t+=X,xe.hopT+=X,Xe+=X,a.chestT=xe.t;let Ne=a.place===2,Et=_(),Ye=E();me.scale.setScalar(sf*Et),a.stage==="go"&&a.run>=p()-.4&&(a.stage="chest",xe.t=0,document.body.classList.add("chest"),_a());let ze=0,Zt=0,Nn=0;if(a.stage==="chest"){let et=xe.t%1.5;Zt=et<.5?.45*pn(et/.5*hs):0,Nn=et<.5?.05*pn(et*38):0,ze=et<.5?.12*pn(et/.5*hs):0}if(a.stage==="open"&&(ze=1.95,xe.t>(Ne?3.3:xe.show||1.5)&&(a.stage="end",xe.t=0,document.body.classList.remove("chest"),document.body.classList.add("end"),g.ended())),a.stage==="end"&&(ze=1.95),a.stage==="leap"&&(ze=xe.t>Ye+.05?0:1.95,xe.t>Ye*.6&&!xe.stuck&&(xe.stuck=!0,jl(),g.party(.9)),xe.t>Ye+.05&&!xe.shut&&(xe.shut=!0,xe.hopT=0,_s(),_a(),Dt(Ne?3:12,5)),xe.t>Ye+1.4)){a.stage="gone";return}xe.hopT<.45&&(Zt=.7*pn(xe.hopT/.45*hs),Nn=.07*pn(xe.hopT*40)),xe.vl+=((ze-xe.lid)*160-xe.vl*13)*X,xe.lid=qi(0,xe.lid+xe.vl*X),ye.rotation.x=-xe.lid,me.position.set(Ve,Zt*Et+a.high,Mt),me.rotation.z=Nn,Je.position.set(Ve,.06+a.high,Mt),Je.scale.setScalar((Ne?.62:1)*Et),hn.forEach(et=>{et.t+=X,et.bed=Ne?0:ci(et);let zt=et.low=Ne?ve(et.x,et.z):et.bed+mt(1)*et.k;et.y<zt&&!et.vy&&(et.y=zt),Ne&&et.y<=zt+.01&&et.vy<=0&&xr()<X*.55&&(et.vy=3.4,et.turn=(xr()-.5)*2),et.turn&&(et.yaw+=et.turn*X*2,et.y<=zt&&(et.turn=0)),(et.y>zt||et.vy>0)&&(et.vy-=12*X,et.x+=et.vx*X,et.y+=et.vy*X,et.z+=et.vz*X,et.r+=et.w*X,et.y<zt&&(et.y=zt,et.vy=et.vy<-3?-et.vy*.35:0,et.vx*=.5,et.vz*=.5,et.vy||(et.vx=et.vz=0)))}),hn.forEach((et,zt)=>{if(et.vy>0)return;let Pt=.8*et.k,Wt=$o(7,X);for(let fn=0;fn<zt;fn++){let Kn=hn[fn];if(Kn.vy>0)continue;let xi=et.x-Kn.x,$i=et.z-Kn.z,ds=Pt+.8*Kn.k,Os=Math.hypot(xi,$i)||.01;if(Os>=ds)continue;let zs=(ds-Os)/Os*.5*Wt;xi=(xi||.01)*zs,$i*=zs,et.x+=xi,et.z+=$i,Kn.x-=xi,Kn.z-=$i}let Wn=Te+Pt-zi(et.x),sn=re+Pt-zi(et.z);if(Wn>0&&sn>0&&(Wn<sn?et.x+=(et.x<0?-Wn:Wn)*Wt*1.6:et.z+=(et.z<0?-sn:sn)*Wt*1.6),Ne&&!a.sky&&a.stage!=="leap"){let fn=et.x-a.o,Kn=et.z-(li-a.run),xi=1.3+Pt-zi(fn),$i=3+Pt-zi(Kn);xi>0&&$i>0&&(et.x+=(fn<0?-xi:xi)*Wt*1.6)}}),qe.forEach((et,zt)=>{for(let Pt=0;Pt<Rt;Pt++){let Wt=hn[Pt*3+zt];if(!Wt)Qe.makeScale(0,0,0);else{let fn=Ne?Wt.landed=Wt.landed||Wt.y<ve(Wt.x,Wt.z)+.02:Wt.vy<=0&&Wt.y<Wt.low+.9*Wt.k?1:0;Wt.flat=(Wt.flat||0)+(fn-(Wt.flat||0))*$o(8,X),Qe.compose(U.set(Ve+Wt.x*Et,(Ne?Wt.y:qi(Wt.y,Wt.bed+mt(Wt.flat)*Wt.k))*Et,Mt+Wt.z*Et),Ne?Lt.setFromEuler(lt.set(pn(Wt.r)*.9*(1-Wt.flat),Wt.yaw,Ta(Wt.r)*.9*(1-Wt.flat))):Lt.setFromEuler(lt.set(Ht[a.place]*Wt.flat,0,Wt.r)),Gt.setScalar(Wt.k*Et*Yo(1,Wt.t*6)))}et.setMatrixAt(Pt,Qe);let Wn=Wt&&!Ne?fs(1-(U.y/Et-Wt.bed-.3)/3,0,1):0,sn=Wn*Et*(Wt?Wt.k*(2.4+1.9*Wn):0);Qe.makeScale(sn,1,sn),Wn&&Qe.setPosition(Ve+(Wt.x-.14*Wt.k)*Et,Wt.bed*Et+.03,Mt+(Wt.z+.06)*Et),Bt.setMatrixAt(Pt*3+zt,Qe)}et.instanceMatrix.needsUpdate=!0}),Bt.instanceMatrix.needsUpdate=!0}let Ct=[[Ui(4.4,8.4,24),Ui(0,3.5,-4)],[Ui(7.4,7,8.5),Ui(3.9,5.7,-18)],[Ui(7.6,8.4,30),Ui(-.6,4.3,-2)]],gn=[[Ui(50,26,58),Ui(-4,10,19)],[Ui(54,27,66),Ui(-4,8.5,21)],[Ui(52,25,72),Ui(-3,19,9)]],tn={on:!1,p:Ui(),l:Ui()},$n=0,vn=c_({scene:n,M:e,blob:c,G:a,act:g,X:T,Z:v,seen:sc,camera:y,next:w,onward:f,met:S}),Cn=f_({scene:n,M:e,blob:c,sheet:r,geo:t,G:a,act:g,X:T,Z:v,seen:sc,camera:y,next:w,onward:f,met:S}),Hn=p_({scene:n,M:e,blob:c,sheet:o,geo:t,G:a,act:g,X:T,Z:v,seen:sc,camera:y,onward:f,met:S}),Vn={snag:d("snag",R,n),fish:d("fish",R,n),flower:d("flowerPink",R,n)},Yi=3.2;for(let X in Vn)Vn[X].visible=!1;let en=null,Dn=0,k=null,ae=Ui(),Ce=Ui(),Re=()=>{if(a.place>1||!f()||a.stage!=="go"||a.mode!=="collect"||a.tall||He||en)return null;let X=qi(a.speed,4),we=H&&!H.how&&!S.has(H.d)&&L[a.place].root.visible?H.d:null,Le=we?(we.at+1.3-a.run)/X:9;if(Le<Yi&&Le>.1)return{food:"snag",long:Yo(.55,qi(.12,Le*.7)),who:we};if(a.place){let Ne=vn.hungry(Yi);return Ne?{food:"flower",long:.5,who:Ne}:null}let Ve=ll.find(Ne=>a.run<Ne.at),Mt=Ve?(Ve.at-a.run)/X:9;return Ve&&!S.has(Ve)&&Mt<Yi+.4&&Mt>.35?{food:"fish",long:.75,who:Ve}:null};function Pe(){if(a.place>1)return M().press();let X=Re();return X?(g.hand(ae),en={...X,t:0,from:ae.clone(),p:ae.clone(),done:!1},S.add(X.who),Qh(),g.count("fed"),X.food==="snag"?(H.how="fed",H.t=0,H.ate=!1,H.wait=X.long,L[a.place].snack.geometry=t.snag):X.food==="flower"?vn.feed(X.long):X.who.side=a.o>0?-1:1,!0):!1}function bt(X,we){let Le=Re();Dn+=((Le?1:0)-Dn)*$o(14,X),a.hold=!!Le,a.five=a.place>1?M().five:0,a.brace=a.place>1&&M().holding,Le&&(k=Le.food);for(let Et in Vn)Vn[Et].visible=!1;if(g.hand(ae),k&&Dn>.03&&!en){let Et=Vn[k];Et.visible=!0,Et.scale.setScalar(.72*Dn),Et.position.set(ae.x,ae.y+(k==="flower"?.5:k==="fish"?.42:.22)*Dn+.06*pn(we*9),ae.z),Et.rotation.set(k==="fish"?1.2:0,k==="fish"?0:.3,(k==="fish"?.35:.16)*pn(we*(k==="fish"?24:9)))}if(!en)return;let Ve=Vn[en.food],Mt=L[a.place].head;en.t+=X;let Ne=Yo(1,en.t/en.long);en.food==="snag"?(O.set(0,-.14,-1.42),Mt.updateWorldMatrix(!0,!1),Mt.localToWorld(O)):en.food==="flower"?vn.mouth(O):O.set(T(en.who.at)+en.who.side*7,.1,v(en.who.at)),en.done||(Ce.copy(en.p),en.p.lerpVectors(en.from,O,Ne),en.p.y+=pn(Ne*hs)*(en.food==="fish"?3:1.5),Ve.visible=!0,Ve.scale.setScalar(Aa(.72,1.05,Ne)),Ve.position.copy(en.p),Ve.rotation.set(en.t*9,en.food==="fish"?hs/2*-en.who.side:0,0)),Ne>=1&&!en.done&&(en.done=!0,en.food==="snag"?(np(),ef()):en.food==="fish"?(du(),ef(),g.drops(O,16,4),g.treat(U.copy(O).setY(1),3),g.party(1.2)):(ef(),g.treat(O,3),g.party(1.2))),en.done&&en.food==="flower"&&vn.root.visible&&en.t<5?(Ve.visible=!0,Ve.scale.setScalar(1),Ve.position.copy(O),Ve.position.y-=.35,Ve.rotation.set(.5,0,.3*pn(we*6))):en.done&&(en=null)}function Ft(X){if(a.stage==="shop"&&l&&l.done<0&&l.t>.5){if(X){let Le=oe();if(Le<0)return!0;l.pick=Le}let we=l.cost;return l.done=0,K.geometry=t[ie[l.pick].n],g.pay(we,U.set(tt.position.x,2.4,tt.position.z)),Kh(we),g.price(0),!0}return a.stage==="chest"&&xe.t>.4?(a.stage="open",xe.t=0,xe.vl=6,Ql(),_a(),a.place===3?xe.show=g.reveal():Ho(),Dt(a.place===2?ft:Rt*3,6),g.burst(U.set(T(li),2.6*_()+a.high,v(li)),26,6),a.place!==3&&g.party(2),!0):(a.stage==="open"&&(Xe=0),a.stage!=="go")}let It=Array.from({length:40},()=>({})),At=[],Qt=0,xt=(X,we,Le,Ve,Mt,Ne=null,Et=null,Ye=!1)=>{Qt<It.length&&At.push(Object.assign(It[Qt++],{x:X,z:we,r:Le,low:Ve,top:Mt,hit:Ne,who:Et,tall:Ye}))},On=X=>{X.vy-=7,g.drops(U.copy(X.g.position).setY(.2),8,2.6)};function Ge(){if(At.length=Qt=0,a.sky)return At;if(a.place===1?vn.solids(xt):a.place>1&&M().solids(xt),a.place<2&&L[a.place].root.visible){let X=L[a.place].head.getWorldDirection(O);for(let we of a.place?[.5,1.6]:[.2,1.2])xt(W.x-X.x*we,W.z-X.z*we,a.place?1.15:.75,W.y-X.y*we-(a.place?1.1+.5*we:.6+.4*we),W.y+1,null,null,!0)}for(let X of $e)X.g.visible&&X.y>-2.6&&xt(X.g.position.x-pn(X.turn)*-.5,X.g.position.z+Ta(X.turn)*.5,.95,-1,X.y+2.5,On,X);if(me.visible&&a.place!==2)for(let X of[-1.45,0,1.45])xt(T(li)+X,v(li),1.95,0,2.6,null,null,!0);return At}return{solid:Ge,whip:X=>a.place===2?Cn.whip(X):null,press:Ft,skipShop(){l&&l.done<0&&(l=null,a.stage="go",document.body.classList.remove("shop"),g.price(0))},pick(X){l&&l.done<0&&(u.seen=!1,l.pick=fs(l.pick+X,0,2),va())},fresh(){qe.forEach((X,we)=>{X.geometry=yt[a.place][we]}),a.high=a.place===2?R1:0,vn.root.visible=a.place===1,vn.fresh(),Cn.fresh(),Hn.fresh(),S.clear(),en=null,Dn=0,k=null,a.hold=!1;for(let X in Vn)Vn[X].visible=!1;H=null,He=null,Ie.clear(),l=P=null,K.visible=L[0].snack.visible=L[1].snack.visible=!1,hn.length=0,xe={t:0,lid:0,vl:0,hopT:9};for(let X of $e)X.o=4,X.y=ee,X.v=X.vy=X.froth=X.pitch=0,X.duck=null;a.gap=0},speed(X){if(a.stage!=="go")return 0;if(a.f<0)return X;let we=(Le,Ve=1.5)=>{let Mt=Le-a.run;Mt>-3&&(X=Yo(X,qi(Mt*Ve,.8)))};if(a.sky)return a.run>li-150&&we(p()+.2,.55),X;if(a.place===3&&(X=Hn.speed(X)),a.lost)for(let Le of oc(a))a.run<Le.at+1.5&&we(Le.at+1.2);return a.run>li-60&&we(p()+.2),X},edge(X,we){let Le=we??a.run,Ve=a.tall&&we===void 0?1:0;if(a.sky)return 8.8;let Mt=8.8,Ne=(Et,Ye,ze)=>{let Zt=zi(Et-Le)-Ye;Zt<28&&(Mt=Yo(Mt,Aa(ze,8.8,ur(fs(Zt/28,0,1)))))};for(let Et of oc(a))X>0&&Ne(Et.at,5+Ve,5-1.7*Ve);if(a.place<3&&Ne(rr,4+Ve,4.7-.7*Ve),a.place===3)return Hn.edge(Mt,X,Ne),Yo(Mt,Hn.inner(X,Le));if(a.place<2)for(let Et of rc)Et.side===X&&Ne(Et.at,9+3*Ve,7.2-2.7*Ve);for(let Et of ac(a))Ne(Et.at,9,7.2);return Mt},drift(X){if(a.f<0)return X;if(a.sky)return a.run>li-125?0:a.mode==="collect"?X*2.2:X;if(a.run>li-45)return 0;if(a.lost){for(let we of oc(a))if(zi(we.at-6-a.run)<16)return 3.3}return a.place===3?Hn.drift(a.mode==="collect"?Hn.wander(X):X):a.mode!=="collect"?X:a.place>1?Cn.drift(X):(rc.forEach(we=>{we.at-a.run<36&&a.run<we.at+3&&(X=-we.side*2)}),a.place?vn.drift(X):(ll.forEach((we,Le)=>{let Ve=we.at-a.run;Ve<40&&Ve>-4&&(Ve>38&&(a.dodge=$e[0].o>0?-1:1),X=a.plan.cut===Le?$e[0].o:we.sharks>1?0:3.3*a.dodge)}),X))},get lookAtStall(){return!!l},get friend(){return a.f>0&&a.place<2&&L[a.place].root.visible&&W.z<v(a.run-6)?W:null},get cutting(){return!!He},get tied(){return a.place===3&&!a.sky&&Hn.tied},coinAt(X){if(a.place===3||a.sky)return 0;if(a.place>1)return Cn.coinAt(X);let we=rc.find(Ve=>X>Ve.at-30&&X<Ve.at+10);if(we)return-we.side*3.3;if(!a.place)return 0;let Le=da.find(Ve=>X>Ve.at-26&&X<Ve.at+9);return Le?Le.dir*4.4:0},get hungry(){return!!(a.place>1?M().meal():Re())},feed:Pe,shift(X){W.z+=X,vn.shift(X),Cn.shift(X),Hn.shift(X),en&&(en.from.z+=X,en.p.z+=X)},busy(X,we){return a.sky?!1:a.place===3?Hn.busy(X,we):(a.place>1?[...Bl,...Hl,...kh]:[...rc,...a.place?Ol:ll]).some(Le=>X>Le.at-42&&X<Le.at+14)},lead(X,we){a.place===3&&Hn.lead(X,we)},step(X,we){$n=X,bt(X,we),h(),le(X,we),a.place===1&&vn.step(X,we),a.place===2&&Cn.step(X,we),a.place===3&&Hn.step(X,we);let Le=De(X,we);return _e(X,we),mn(X,we),Le},leap(){return a.stage==="leap"?fs(xe.t/E(),0,1):a.stage==="gone"?1:-1},get choosing(){return a.stage==="end"&&xe.t>.4&&Xe>.7},poke(){Xe=0},dive(){this.choosing&&(a.stage="leap",xe.t=0,g.fold(),document.body.classList.remove("end"),document.body.classList.add("chest"),ba())},camera(X,we){if(l)return X.set(m(l.q)+5.9,3.1,v(l.q.at)+7.6),we.set(m(l.q)+6.5,1.95,v(l.q.at)),!0;if(He&&He.t<kt+.15)return X.set(T(a.run)+a.o+8.2,4.2,v(a.run)+6.2),we.set(T(a.run)+a.o-.3,1.2,v(a.run)+.2),!0;if(a.sky){if(a.stage==="go")return tn.on=!1;let Le=T(li),Ve=v(li),Mt=tn.on?1-I1(-2.6*$n):1,Ne=gn[a.stage==="end"?1:a.stage==="leap"?2:0];return tn.on=!0,tn.p.lerp(Ne[0],Mt),tn.l.lerp(Ne[1],Mt),X.set(Le,0,Ve).add(tn.p),we.set(Le,0,Ve).add(tn.l),!0}if(a.place===3&&Hn.camera(X,we))return!0;if(a.stage!=="go"&&a.stage!=="shop"&&a.place===2){let Le=T(li),Ve=v(li),Mt=a.stage==="end"?Ct[2]:a.stage==="open"&&xe.t>.75&&xe.t<2.85?Ct[1]:Ct[0],Ne=tn.on?1-I1(-3.4*$n):1;return tn.on=!0,tn.p.lerp(Mt[0],Ne),tn.l.lerp(Mt[1],Ne),X.set(Le,0,Ve).add(tn.p),we.set(Le,0,Ve).add(tn.l),!0}if(tn.on=!1,a.stage!=="go"&&a.stage!=="shop"){let Le=T(li),Ve=v(li);return a.stage==="end"?(X.set(Le+11.6,6,Ve+20.6),we.set(Le-1.3,1.5,Ve+3.4)):(X.set(Le+9.6,5,Ve+16.2),we.set(Le-1.2,2.3,Ve+3)),!0}return!1},hint(X){if(a.stage==="chest"&&xe.t>1){let we=_();return X.set(T(li)+.4*we,1.2*we+a.high,v(li)+1.6*we),!0}return l&&l.done<0&&l.t>2.5&&!u.seen?(ie[l.pick].m.getWorldPosition(X),X.y+=.4,!0):!1},showAll(X){for(let[we]of q)we.frustumCulled=!X;vn.showAll(X),Cn.showAll(X),Hn.showAll(X),X&&(vn.root.visible=!0);for(let we of[z,...L.flatMap(Le=>[Le.root,Le.snack,...Le.shades]),...$e.flatMap(Le=>[Le.g,Le.f]),tt,Ue,K,...Object.values(Vn),me,Je,...qe,Bt,...q.flat()])we.visible=X;X&&hn.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},gaze:X=>a.place===3&&!a.sky?Hn.gaze(X):0,tight:(X,we)=>a.place===3&&Hn.tight(X,we)||a.place<3&&zi(X-rr)<3,headroom:()=>a.mode==="title"?1:a.place===3?Hn.headroom():rr-a.run<15&&rr-a.run>-3?0:1,low:()=>a.place===3&&a.mode!=="title"&&!a.sky?Hn.low():0,test:{sharks:$e,critters:vn,wild:Cn,flock:Hn,met:S,FOOD:Vn,hp:W,SIP:de,BEASTS:L,get toss(){return en},get bite(){return H},get shop(){return l},get chest(){return xe},petals:hn,hats:ie}}}var{sin:Ns,cos:mT,max:lc,min:v_,abs:P1,exp:__,PI:of}=Math,k1=(n,e,t)=>n<e?e:n>t?t:n,Xi=(n,e,t)=>n+(e-n)*t,yp=(n,e)=>1-__(-n*e),gT=n=>(n=k1(n,0,1),n*n*(3-2*n)),L1=n=>(n=k1(n,0,1)-1,1+2.4*n*n*n+1.4*n*n),_u=.53,xp=3.4,D1=.72,cl=-.3,N1=.88,vp=[0,1.36,2.66],_p=.78;function b_(n,e,t,i,s){let r=new Nt,o=new Nt,c=[...Uo];r.visible=!1,r.add(o);let a=(m,M,N)=>{let R=new wt(m,M);return R.frustumCulled=!1,N.add(R),R},u=m=>{let M=new Nt;return m.add(M),M},y={},g=(m,M,N,R=i)=>{let[I,B]=y[m]||(y[m]=au(n,e,m,M));return a(I,t.mats[M==="teal"?0:1],N),a(B,R,N),N},d=g("botCab","teal",u(o)),x=g("botNose","teal",u(o)),w=a(n.get("botHips"),i,o),A=g("botHead","teal",u(o),s);A.rotation.order="YXZ";let f=[-1,1].map(m=>{let M=g("botArm","teal",u(o),s),N=u(M);a(y.botFore?y.botFore[0]:(y.botFore=au(n,e,"botFore","tray"))[0],t.mats[1],N);let R=y.botCuff||(y.botCuff=au(n,e,"botFore","teal",y.botFore[1]));return a(R[0],t.mats[0],N),a(R[1],s,N),N.position.y=-1.02,{g:M,fore:N,s:m,x:0,z:.2,b:.5}}),p=[-1,1].map((m,M)=>{let N=u(r),R=g(M?"botLegR":"botLegL","tray",u(N)),I=g("botBoot","teal",u(N)),B=[M,M+2].map(L=>({m:a(n.get("wheel"),s,N),from:F0[L],z:L<2?-.6:.6}));return{g:N,tray:R,boot:I,wheels:B,s:m,x:0,z:0}}),_=a(n.get("key"),s,o),E=0,S=0,T=0,v=0;return{root:r,torso:o,head:A,seat:c,key:_,land(m){S=v_(1,m)},step(m,M,{k:N,speed:R,steer:I=0,lean:B=0,up:L=0,party:D=!1,five:z=0,face:W=0,look:O=0,spin:se=0,roll:U=0,still:F=!1}){let H=(He,Ie)=>gT((N-He)/(Ie-He)),Z=L1(H(.08,.66)),q=H(.1,.6),h=H(.3,.66),le=L1((N-.48)/.34),de=L1((N-.7)/.3),be=v_(1,R/9)*H(.8,1),ee=Math.floor(E*2);E+=m*(R>.5?.55+.35*be:0);let We=Ns(E*2*of)*be,it=L>.5&&N>.8?1:0;S*=__(-5*m),v+=(it-v)*yp(12,m);let $e=S*mT(S*9)*.16;r.scale.set(Xi(1,N1,Z)*(1+$e*.4),Xi(1,N1,Z)*(1-$e),Xi(1,N1,Z)*(1+$e*.4)),T+=(W-T)*yp(5,m),r.rotation.set(0,T,0),r.position.x=.24*We*H(.8,1);let kt=F?.05*P1(Ns(M*5.2))+(D?.22*P1(Ns(M*7)):0):.1*P1(We),Vt=Xi(_u,xp,Z);o.position.set(0,Vt+(kt-.16*H(0,.1)*(1-H(.1,.3)))*(N<1?N:1),cl),o.rotation.set((.1*be-.16*v)*H(.7,1),-.16*We,(-B*1.4-.1*We+(F?(D?.1:.03)*Ns(M*(D?7:2.1)):0))*H(.6,1),"YXZ"),d.position.set(0,-_u,-cl),x.position.set(0,-_u,-cl+.95*H(.34,.74)),w.scale.setScalar(lc(.01,h)),A.position.set(0,Xi(.9,1.77,de),-.34),A.scale.setScalar(lc(.01,de)),A.rotation.set(-.1*be+.05*Ns(M*2.3)+.12*v,k1(O-I*1.2,-1,1),.07*Ns(M*1.7)+.1*We),f.forEach(He=>{let Ie=He.s*We,De=.75*Ie,tt=.3+.12*be,Fe=.75+.35*Ie;v>.5?(De=-.2,tt=2.35+.18*Ns(M*17+He.s),Fe=.25):z===He.s?(De=.55,tt=1.75+.1*Ns(M*9),Fe=.35):D?(De=.2,tt=He.s>0?2.45+.35*Ns(M*9):1.5+.35*Ns(M*7),Fe=He.s>0?.35+.3*Ns(M*9):.9):F&&(De=.08*Ns(M*2.1),tt=.28+.05*Ns(M*2.1+He.s),Fe=.45);let Me=yp(11,m);He.x+=(De-He.x)*Me,He.z+=(tt-He.z)*Me,He.b+=(Fe-He.b)*Me,He.g.position.set(He.s*Xi(.5,1.42,le),Xi(.9,1.47,le),Xi(0,-.25,le)),He.g.scale.setScalar(lc(.01,le)),He.g.rotation.set(He.x,0,He.s*He.z*H(.5,.95)),He.fore.rotation.set(He.b,0,0)}),p.forEach(He=>{let Ie=lc(0,-He.s*We),De=lc(0,He.s*We),tt=v*He.s,Fe=-.42*Ie+.16*De,Me=.26*Ie;v>.01&&(Fe=Xi(Fe,.75*tt,v),Me=Xi(Me,.1,v)),F&&D&&(Fe=0,Me=.1*lc(0,He.s*Ns(M*7)));let Ue=yp(it?10:16,m),ot=H(.7,1);He.x+=(Fe-He.x)*Ue,He.z+=(Me-He.z)*Ue,He.g.position.set(He.s*D1,Vt,cl),He.g.rotation.set(He.x*ot,-He.s*.3*Ie*ot,He.s*He.z*ot),He.tray.position.set(-He.s*Xi(D1,.6,q),Xi(-_u,.1,q),Xi(-cl,-1.05,q)),He.tray.rotation.x=of/2*q,He.tray.scale.z=Xi(1,.77,q),He.boot.position.set(0,-xp,-.05),He.boot.scale.setScalar(lc(.01,h)),h<1&&(He.boot.position.y=Xi(-Vt+.5,-xp,h)),He.wheels.forEach(J=>{let Q=H(.12,.6);J.m.position.set(Xi(J.from[0]-He.s*D1,0,Q),Xi(J.from[1]-Vt,.52-xp,Q)+.5*Ns(Q*of),Xi(J.from[2]-cl,J.z-.05,Q)),J.m.rotation.x=U})});let vt=H(.2,.62);_.position.set(0,Xi(vp[1]-_u,.7,vt)+.6*Ns(vt*of),Xi(vp[2]-cl,.52,vt)),_.rotation.z=se,_.scale.setScalar(Xi(_p,1.15,vt));let Ut=H(.18,.78);return c[0]=Xi(Uo[0],-1.42,Ut),c[1]=Xi(Uo[1]-_u,1.84,Ut)+1.3*Ns(Ut*of),c[2]=Xi(Uo[2]-cl,-.25,Ut),be>.2&&!it&&Math.floor(E*2)!==ee}}}var{sin:js,cos:af,exp:yT,max:wu,min:bu,abs:Su,hypot:A_,floor:xT,PI:R_}=Math,wp={surf:[.62,2.29,-.55,0],duck:[0,1.52,-1.9,0],teddy:[0,1.29,-2.8,0],horns:[0,1.62,-2.9,0],cat:[-.3,2.32,-.55,0],sunnies:[0,1.86,-1.4,0],flowers:[0,0,0,1],dog:[.5,1.07,1.72,1],flag:[-1,2.44,.14,1],balloons:[-1.08,1.5,2.5,1],pinwheel:[.96,2.44,.14,1],rocketL:[-1.36,1.18,1.18,1],rocketR:[1.36,1.18,1.18,1]},bp=Object.keys(wp),C_=(n,e)=>{let t=new Map,i=[],s=[],r=[],o=[];for(let c=0;c<n.idx.length;c+=3){let a=[n.idx[c],n.idx[c+1],n.idx[c+2]];if(a.every(u=>e(n.pos[u*3],n.pos[u*3+1],n.pos[u*3+2])))for(let u of a){let y=t.get(u);y===void 0&&(y=i.length/3,t.set(u,y),i.push(...n.pos.slice(u*3,u*3+3)),s.push(...n.nrm.slice(u*4,u*4+4)),r.push(...n.col.slice(u*4,u*4+4))),o.push(y)}}return{pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}};function Ra(n,e,t,i=1e9){let{pos:s,idx:r}=n,[o,c,a]=e,[u,y,g]=t,d=i,x=-1;for(let T=0;T<r.length;T+=3){let v=r[T]*3,m=r[T+1]*3,M=r[T+2]*3,N=s[m]-s[v],R=s[m+1]-s[v+1],I=s[m+2]-s[v+2],B=s[M]-s[v],L=s[M+1]-s[v+1],D=s[M+2]-s[v+2],z=y*D-g*L,W=g*B-u*D,O=u*L-y*B,se=N*z+R*W+I*O;if(Su(se)<1e-12)continue;let U=o-s[v],F=c-s[v+1],H=a-s[v+2],Z=(U*z+F*W+H*O)/se;if(Z<0||Z>1)continue;let q=F*I-H*R,h=H*N-U*I,le=U*R-F*N,de=(u*q+y*h+g*le)/se;if(de<0||Z+de>1)continue;let be=(B*q+L*h+D*le)/se;be>1e-4&&be<d&&(d=be,x=T)}if(x<0)return null;let[w,A,f]=[r[x]*3,r[x+1]*3,r[x+2]*3],p=[0,1,2].map(T=>s[A+T]-s[w+T]),_=[0,1,2].map(T=>s[f+T]-s[w+T]),E=[p[1]*_[2]-p[2]*_[1],p[2]*_[0]-p[0]*_[2],p[0]*_[1]-p[1]*_[0]],S=A_(...E)||1;return{p:[o+u*d,c+y*d,a+g*d],n:E.map(T=>T/S),d}}var I_=(n,e)=>{let t=0,i=0;for(let{m:g}of n)t+=g.pos.length/3,i+=g.idx.length;let s=new Float32Array(t*3),r=new Int8Array(t*4),o=new Uint8Array(t*4),c=new Uint16Array(i),a=new he,u=0,y=0;for(let{m:g,at:d,q:x,size:w}of n){let A=g.pos.length/3;for(let f=0;f<A;f++)a.fromArray(g.pos,f*3).multiplyScalar(w).applyQuaternion(x).add(d).toArray(s,(u+f)*3),a.set(g.nrm[f*4],g.nrm[f*4+1],g.nrm[f*4+2]).applyQuaternion(x),r[(u+f)*4]=a.x,r[(u+f)*4+1]=a.y,r[(u+f)*4+2]=a.z,r[(u+f)*4+3]=g.nrm[f*4+3];o.set(g.col,u*4);for(let f=0;f<g.idx.length;f++)c[y+f]=g.idx[f]+u;u+=A,y+=g.idx.length}return e({pos:s,nrm:r,col:o,idx:c})},w_=null,S_=new he(0,0,1),M_=new he(0,1,0);function vT(n,e,t){w_||=[-.72,-.24,.24].map(r=>{let o=C_(n.toyGarland,(a,u,y)=>Su(a-r)<.235&&y>2.62),c=o.pos.slice();for(let a=0;a<c.length;a+=3)c[a]-=r,c[a+1]-=1.33+.05*js((r+.72)/.48*2),c[a+2]-=2.745;return{...o,pos:c}});let i=[],s=(r,o)=>{let c=Ra(e,r,o);if(!c)return;let a=i.length,u=new he(...c.n);u.dot(new he(...o))>0&&u.negate(),i.push({m:w_[a%3],at:new he(...c.p),q:new ei().setFromUnitVectors(S_,u).multiply(new ei().setFromAxisAngle(S_,a*1.3)),size:t.size||1})};(t.side||[]).forEach((r,o)=>{for(let c of[-1,1])s([c*4,t.y+(t.wave??.05)*js(o*2.2+c),r],[-c,0,0])});for(let[r,o]of t.back||[])s([r,o,6],[0,0,-1]);for(let[r,o]of t.top||[])s([r,6,o],[0,-1,0]);return I_(i,jt)}function Sp(n,e,{low:t=.9,n:i=42,keep:s=[],size:r=1}){let{pos:o,idx:c}=e,a=[],u=0,y=7,g=()=>(y=y*16807%2147483647)/2147483647,d=[],x=new he,w=new he,A=new he,f=new he,p=new he,_=new he;for(let E=0;E<c.length;E+=3)f.fromArray(o,c[E]*3),p.fromArray(o,c[E+1]*3),_.fromArray(o,c[E+2]*3),u+=w.subVectors(p,f).cross(A.subVectors(_,f)).length(),a.push(u);for(let E=0;E<i*9&&d.length<i;E++){let S=g()*u,T=0,v=a.length-1;for(;T<v;){let I=T+v>>1;a[I]<S?T=I+1:v=I}let m=T*3;f.fromArray(o,c[m]*3),p.fromArray(o,c[m+1]*3),_.fromArray(o,c[m+2]*3);let M=g(),N=g();M+N>1&&(M=1-M,N=1-N),w.subVectors(p,f),A.subVectors(_,f);let R=w.clone().cross(A).normalize();x.copy(f).addScaledVector(w,M).addScaledVector(A,N),!(x.y<t||R.y<-.25||s.some(([I,B,L,D=.62])=>A_(x.x-I,(x.y-B)*.5,x.z-L)<D)||d.some(I=>I.at.distanceToSquared(x)<.2*r*r))&&(Ra(e,[x.x+R.x*.02,x.y+R.y*.02,x.z+R.z*.02],[R.x,R.y,R.z],2.4)||d.push({m:n.woolTuft,at:x.clone(),q:new ei().setFromUnitVectors(M_,R).multiply(new ei().setFromAxisAngle(M_,g()*6)),size:r*(.62+g()*.42)}))}return I_(d,jt)}var _T=[.62,2.39,-.455],E_=[-.595,.595],U1=new gs(0,0,0,"YXZ"),T_=new ei;function bT(n,[e,t,i]){let s=i.size||1,r=i.turn||0,o=i.side||0,c=i.tip||0,a=[],u=[],y=new he,g=(m,M,N)=>T_.setFromEuler(U1.set(m,M,N,"YXZ")),d=(m,M)=>{let N;if(o){let R=i.y-M*af(c)-m*js(c),I=t+m*af(c)-M*js(c),B=Ra(n,[o*9,R,I],[-o,0,0]);N=B&&B.p[0]*o>0?[B.p[0],R,I]:null}else{let R=e+js(r)*m+af(r)*M,I=t+af(r)*m-js(r)*M,B=Ra(n,[R,9,I],[0,-1,0]);N=B?[R,B.p[1],I]:null}return N&&{l:m,a:M,q:N,up:o?N[0]*o:N[1]}};for(let m of E_)for(let M of[-.24,0,.24])for(let N of[-.1,0,.1]){let R=d((m+N)*s,M*s);R&&a.push(R)}for(let m=-1.44;m<1.46;m+=.12)for(let M of[-.18,0,.18]){let N=d(m*s,M*s*(Su(m)>1.1?.5:1)),R=(m+.095)/1.6;N&&u.push({q:N.q,u:(.155-(R<0?.17:.06)*R*R)*s})}let x=m=>wu(-9,...a.filter(m).map(M=>M.up)),w=x(m=>m.l<0),A=x(m=>m.l>0),f=E_[1]*2*s,p=!i.flat&&w>-9&&A>-9?(w-A)/f:0,_=o&&!i.flat&&a.length?(x(m=>m.a<-.1*s)-x(m=>m.a>.1*s))/(.48*s):0;o?g(c,-Math.atan(p)*o,o*(-R_/2+ET(Math.atan(_),.6))):g(Math.atan(p),r,0);let E=U1.clone(),S=new he(0,1,0).applyQuaternion(T_),T=new he(e,o?i.y:0,t),v=-1e9;for(let{q:m,u:M=0}of[...a,...u])v=wu(v,y.set(...m).sub(T).dot(S)-M);return T.addScaledVector(S,v-.025+(i.out||0)),{at:[T.x,T.y,T.z],tip:E.x,turn:E.y,roll:E.z,size:s}}var wT=null,ST=(n,[e,t,i])=>{let s=new Map;for(let r=0;r<n.pos.length;r+=3){let o=n.pos[r+1]-t;if(o>.13)continue;let c=n.pos[r]-e,a=n.pos[r+2]-i,u=`${Math.round(c/.09)},${Math.round(a/.09)}`,y=s.get(u);(!y||o<y[1])&&s.set(u,[c,o,a])}return[...s.values()]};function MT(n,e,[t,,i,s={}]){let r=s.size||1,o=.75*r,{pos:c,idx:a}=n,u=[],y=new gs(0,0,0,"YXZ"),g=new he,d=new Map;for(let f=0;f<a.length;f+=3){let[p,_,E]=[a[f]*3,a[f+1]*3,a[f+2]*3];bu(c[p],c[_],c[E])<t+o&&wu(c[p],c[_],c[E])>t-o&&bu(c[p+2],c[_+2],c[E+2])<i+o&&wu(c[p+2],c[_+2],c[E+2])>i-o&&u.push(a[f],a[f+1],a[f+2])}let x=(f,p)=>{let _=Math.round(f/.04),E=Math.round(p/.04),S=_*4096+E;if(!d.has(S)){let T=Ra({pos:c,idx:u},[_*.04+.003,9,E*.04+.003],[0,-1,0]);d.set(S,T?T.p[1]:-9)}return d.get(S)},w=s.lean??.5,A=null;for(let f=-w;f<w+.01;f+=w/5||1)for(let p of s.level?[0]:[-.2,-.1,0,.1,.2]){y.set(f,s.turn||0,p);let _=e.map(T=>(g.set(...T).multiplyScalar(r).applyEuler(y),g.y-x(t+g.x,i+g.z))),E=bu(..._),S=0;for(let T of _)S+=bu(T-E,.3*r);S=S/_.length+.02*r*(Su(f)+Su(p)),(!A||S<A.air)&&(A={air:S,y:-E,tip:f,roll:p})}return{...s,at:[t,A.y-(s.sink??.03)*r,i],tip:A.tip,turn:s.turn||0,roll:A.roll,size:r}}var ET=(n,e)=>wu(-e,bu(e,n));function P_(n,e,t){let i=St({lump:.4,freq:.7,round:!0,rider:!0}),s={},r=(R,I,B)=>{let L=new wt(R,i);return B&&L.position.set(...B),L.frustumCulled=!1,I.add(L),L},o=(R,I,B)=>r(n.get(R),I,B);for(let R of bp){let I=new Nt,B=new Nt;I.rotation.order="YXZ",I.add(B),B.visible=!1,s[R]={seat:I,g:B,t:9}}let c=(R,I,B)=>r(B||n.get(R),s[I].g,wp[I].slice(0,3).map(L=>-L)),a=[c("toySurf","surf"),r(n.get("toyBoard"),s.surf.g,_T.map(R=>-R))];c("toyDuck","duck"),c("toyTeddy","teddy"),c("toyHorns","horns"),c("toyPuss","cat"),c("toySunnies","sunnies");let u=c("toyGarland","flowers"),y=u.geometry,g=s.dog.g,d=o("pup",g),x=o("pupHead",g,[0,.78,-.06]),w=o("pupTail",g,[0,.2,.33]),A=s.flag.g,f=s.balloons.g;o("toyFlag",A),o("balloons",f);let p=s.pinwheel.g;o("pinStick",p);let _=o("pinWheel",p,[0,.9,.07]),E=["rocketL","rocketR"].map((R,I)=>(c("",R,jt(C_(e.toyRockets,B=>I?B>0:B<0))),o("flame",s[R].g,[0,0,.92]))),S=R=>R==="rockets"?[s.rocketL,s.rocketR]:[s[R]],T=new Map,v=R=>{let I=R.c.toys,B={};for(let L of bp){if(L==="flowers"){B[L]=R.id==="ute"?{to:t[1],at:[0,0,0],geo:y}:I.flowers?{to:R.seatFor(I.flowers.on,1),at:[0,0,0],geo:vT(e,R.surface(I.flowers.on),I.flowers)}:null;continue}let D=R.id==="ute"?wp[L]:L==="rocketL"&&I.rockets?[I.rockets[0]&&-I.rockets[0],...I.rockets.slice(1)]:L==="rocketR"?I.rockets:I[L];if(!D){B[L]=null;continue}let[z,W,O,se={}]=D;if(R.id==="ute"){B[L]={to:t[se],at:[z,W,O],turn:L==="dog"?-.25:0};continue}if(L==="surf"&&typeof O=="object"){B[L]={to:R.seatFor(O.on,W),...bT(R.surface(O.on),D)};continue}if(z===null){let U=L==="rocketL"?-1:1,F=Ra(R.surface(se.on),[U*6,W,O],[-U,0,0]);z=F?F.p[0]-U*.02:U}if(W===null&&L==="cat"){B[L]={to:R.seatFor(se.on,O),...MT(R.surface(se.on),wT||=ST(e.toyPuss,wp.cat),D)};continue}if(W===null){let U=Ra(R.surface(se.on),[z,9,O],[0,-1,0]);W=U?U.p[1]:1}B[L]={to:R.seatFor(se.on,O),at:[z,W,O],...se}}if(I&&B.surf&&((I.rockets||[])[3]||{}).board){let{at:L,tip:D,turn:z,roll:W,size:O}=B.surf,se=new he(0,1,0).applyEuler(U1.set(D,z,W,"YXZ")).multiplyScalar(.13*O+.2*I.rockets[3].size);B.rocketB=[L[0]+se.x,L[1]+se.y,I.rockets[2]+.1]}return T.set(R,B),B},m=null,M=[],N=()=>{let R=m&&T.get(m);R&&R.rocketB&&s.rocketR.seat.position.set(...M.includes("surf")?R.rocketB:R.rocketR.at)};return{all:s,fit(R){if(m===R)return;m=R;let I=T.get(R)||v(R);a.forEach((B,L)=>{B.visible=R.id==="ute"==!L});for(let B of bp){let{seat:L}=s[B],D=I[B];if(!D){L.removeFromParent();continue}D.to.add(L),L.position.set(...D.at),L.rotation.set(D.tip||0,D.turn||0,D.roll||0),L.scale.setScalar(D.size||1),D.geo&&(u.geometry=D.geo)}N()},show(R){M=R;for(let{id:I}of Nr)for(let B of S(I))B.g.visible=R.includes(I);N()},pop(R){for(let I of S(R))I.g.visible=!0,I.t=0},boost:0,get flames(){return E},get lit(){return s.rocketL.g.visible},step(R,I,B,L,D){let z=bu(1,B/9),W=.2+.8*z;for(let O of bp){let se=s[O];se.t>1.2||(se.t+=R,se.g.scale.setScalar(se.t>1.2?1:wu(.01,1-yT(-se.t*6)*af(se.t*15))))}g.visible&&(x.rotation.set(.1*js(I*2.3),D*.8,.1*js(I*1.3)),w.rotation.z=.7*js(I*13),d.rotation.z=-L*.25,g.position.y=.03*Su(js(I*9))*z),A.visible&&A.rotation.set(.1*W+.05*js(I*7),.35*js(I*6)*W,.07*js(I*5)-L*.4),f.visible&&f.rotation.set(.32*W+.08*js(I*2.7),0,.12*js(I*2.1)-L*.6+.12),p.visible&&(_.rotation.z-=R*(1.2+B*1.1)),s.rocketL.g.visible&&E.forEach((O,se)=>{let U=this.boost,F=1+.55*U;O.scale.set(F,F,.45+.75*z+1.5*U+(.18+.22*U)*js(I*31+se*2)),O.rotation.z=xT(I*12+se)*1.3%(R_*2)})}}}var cc="own",D_=n=>n.map(e=>(e/255)**2),F1=n=>{let[e,t,i]=D_(n);return .3*e+.55*t+.15*i};function Mu(n,e,t){let i=e.map(y=>typeof y=="string"?$s(sr[y]):y),s=F1(i[0]),r=n.attributes.col.array,o=r.length/4,c=new Uint8Array(o*2),a=new Map(i.map(y=>[y.join(),[255,L_(F1(y)/s)]]));t&&a.set($s(sr[t]).join(),[118,128]);for(let y=0;y<o;y++){let g=[r[y*4],r[y*4+1],r[y*4+2]],d=g.join(),x=a.get(d);x||a.set(d,x=TT(g,i)?[255,L_(F1(g)/s)]:[0,128]),c[y*2]=x[0],c[y*2+1]=x[1]}let u=new Hi;for(let y in n.attributes)u.setAttribute(y,n.attributes[y]);return u.setAttribute("coat",new mi(c,2,!0)),u.setIndex(n.index),u.boundingSphere=n.boundingSphere,u}var L_=n=>Math.round(Math.max(.35,Math.min(1.35,n))/2*255),TT=(n,e)=>e.some((t,i)=>e.some((s,r)=>{if(r<=i)return!1;let o=s.map((a,u)=>a-t[u]),c=Math.max(0,Math.min(1,o.reduce((a,u,y)=>a+u*(n[y]-t[y]),0)/o.reduce((a,u)=>a+u*u,0)));return t.every((a,u)=>Math.abs(a+o[u]*c-n[u])<5)}));function Mp({front:n=2.8,back:e=2.8,low:t=.6,high:i=1.3,rows:s=[0,0,0,0],trim:r}={}){let o={uCoat:{value:new he(1,1,1)},uKind:{value:0},uBare:{value:1},uShape:{value:new Ei(-n,(n+e)*.8,t,i)},uRows:{value:new Ei(...s)},uTrim:{value:r?1:0}},c={id:cc,mat(a,[u,y,g]=[0,0,0],d=1,[x,w,A,...f]=[0,0,0]){let p=St({round:!0,...a,coat:!0,rider:!0});return Object.assign(p.uniforms,o,{uAt:{value:new Ei(u,y,g,d)},uClimb:{value:new he(x,w,A)},uWrap:{value:new he(f[0]||0,f[1]||0,f.length)}}),p},set(a){let u=ar.find(y=>y.id===a);c.id=u?a:cc,o.uBare.value=u?0:1,o.uKind.value=u&&u.kind||0,u&&o.uCoat.value.set(...D_($s(u.c)))}};return c}var{sin:Yn,cos:lf,max:vr,min:uc,abs:Tp,exp:AT,floor:cf,atan2:RT,PI:ji}=Math,Rs=(n,e)=>1-AT(-n*e),zr=(n,e,t)=>n+(e-n)*t,Or=(n,e,t)=>n<e?e:n>t?t:n,Mo=n=>(n=Or(n,0,1),n*n*(3-2*n)),CT=n=>"car"+n[0].toUpperCase()+n.slice(1);function IT(n,e,t){let{pos:i,nrm:s,col:r,idx:o}=n,c=[],a=[],u=[],y=[],g=new Map,d=A=>(i[A*3+2]-e)*t,x=A=>{let f=g.get(A);if(f===void 0){f=c.length/3,g.set(A,f),c.push(i[A*3],i[A*3+1],i[A*3+2]);for(let p=0;p<4;p++)a.push(s[A*4+p]),u.push(r[A*4+p])}return f},w=(A,f)=>{let p=A<f?`${A},${f}`:`${f},${A}`,_=g.get(p);if(_===void 0){let E=d(A)/(d(A)-d(f));_=c.length/3,g.set(p,_);for(let S=0;S<3;S++)c.push(zr(i[A*3+S],i[f*3+S],E));for(let S=0;S<4;S++)a.push(Math.round(zr(s[A*4+S],s[f*4+S],E))),u.push(Math.round(zr(r[A*4+S],r[f*4+S],E)))}return _};for(let A=0;A<o.length;A+=3){let f=[o[A],o[A+1],o[A+2]],p=[];for(let _=0;_<3;_++){let E=f[_],S=f[(_+1)%3];d(E)>=0&&p.push(x(E)),d(E)>=0!=d(S)>=0&&p.push(w(E,S))}for(let _=2;_<p.length;_++)y.push(p[0],p[_-1],p[_])}return jt({pos:new Float32Array(c),nrm:new Int8Array(a),col:new Uint8Array(u),idx:c.length/3>65535?new Uint32Array(y):new Uint16Array(y)})}function z_({kit:n,M:e,ute:t,scene:i,fetchFile:s}){let r={lump:.45,freq:.36},o={lump:.4,freq:.7},c=St({lump:.4,freq:.7,round:!0,rider:!0}),a={},u={},y=(f,p,_=c,E)=>{let S=new wt(n.get(f,E),_);return S.frustumCulled=!1,p.add(S),S},g=(f,p)=>{let _=new Nt;return p&&_.position.set(...p),f.add(_),_},d=new Oi(2,2,12,12);d.rotateX(-ji/2);{let f=d.attributes.uv;for(let p=0;p<f.count;p++)f.setY(p,1-f.getY(p))}let x=new wt(d,fi(null,.66));x.renderOrder=-3,x.material.depthTest=!1,x.frustumCulled=!1,x.visible=!1,x.position.y=.055,i.add(x);function w(f,p){let _=tl(f),E=CT(f),S=g(t);S.visible=!1;let T=(_.cut===void 0?[0]:[0,1]).map(()=>{let H=g(S);return{g:H,shell:g(H)}}),v=T[T.length-1],m=H=>_.cut===void 0||H<_.cut?T[0]:v,M=_.walks||_.float!==void 0?g(T[0].shell):T[0].shell,N=e[E].pos.reduce((H,Z,q)=>q%3===2?vr(H,-Z):H,0),R=e[E].pos.reduce((H,Z,q)=>q%3===2?vr(H,Z):H,0),I=Mp({front:N,back:R,low:_.walks?1.1:.55,high:_.walks?1:1.3,rows:_.rows,trim:_.trim}),B=I.mat(r,void 0,1,_.climb&&_.climb[""]),L=(H,Z,q,h,le=_.coat)=>{let de=n.get(H,h),be=new wt(Mu(de,le),I.mat(o,q,1,_.climb&&_.climb[H.slice(E.length)]));return be.frustumCulled=!1,Z.add(be),be},D=new wt(Mu(n.get(E),_.coat,_.trim),B),z=(_.wheels||[]).map(([H,Z,q,h,le,de,be])=>{let ee=m(Z),We=g(ee.g,[H,q,Z]),it=_.rims?L(le,We,[H,q,Z],{hub:_.rims},[_.rims]):y(le,We,c),$e=q/(le==="wheel"?.52:.5);return it.scale.set($e*h,$e,$e),{hub:We,w:it,x:H,y:q,z:Z,r:q,up:0,steers:de}});D.frustumCulled=!1,M.add(D);let W=null,O={id:f,c:_,coat:I,root:S,halves:T,wheels:z,body:M,mate:_.mate,driver:_.driver,mateIn:_.walks||_.float!==void 0?M:m(_.mate[2]).shell,driverIn:_.walks||_.float!==void 0?M:m(_.driver[2]).shell,shadow:p,move:()=>!1,fleece:null,head:null,perch:null,front:0,back:0,seatFor:(H,Z)=>H==="head"?O.head:_.walks||_.float!==void 0?M:m(Z).shell,surface:H=>e[H==="head"?E+"Head":E],part(H){if(!(_.cut===void 0||H===!D.visible)&&(D.visible=!H,H&&!W&&(W=[-1,1].map((Z,q)=>{let h=T[q].shell,le=new wt(Mu(IT(e[E],_.cut,Z),_.coat,_.trim),B),de=L(E+"Cut",h);return le.frustumCulled=!1,h.add(le),de.position.z=_.cut+Z*.059,[le,de]})),W))for(let Z of W)for(let q of Z)q.visible=H}};O_[f]&&(O.move=O_[f]({car:O,c:_,own:E,add:y,dab:L,group:g,fine:c,kit:n,body:M,root:S}));let[se,U,F]=_.perch;return O.front=N,O.back=R,O.wide=uc(1.5,vr(.75,e[E].pos.reduce((H,Z,q)=>q%3?H:vr(H,Tp(Z)),0),...(_.wheels||[]).map(H=>Tp(H[0])+vr(.28,.48*H[2])))),O.perch=[se,U??(Ra(e[E],[se,9,F],[0,-1,0])||{p:[0,1.4]}).p[1],F],O.fleece=new wt(Sp(e,e[E],{low:.95,keep:[_.mate,[_.driver[0],_.driver[1]+.6,_.driver[2]]]}),c),O.fleece.frustumCulled=!1,O.fleece.visible=!1,M.add(O.fleece),O}function A(f){return a[f]?Promise.resolve(a[f]):u[f]||=s(`rides/${f}.bin`).then(p=>{for(let[E,S]of Object.entries(Rh(p)))e[E]||(e[E]=S);let _=new Ar(new Uint8Array(p,p.byteLength-65536,65536),256,256,Zc);return _.magFilter=Ji,_.minFilter=Zr,_.generateMipmaps=!0,_.anisotropy=4,_.needsUpdate=!0,a[f]=w(f,_)}).catch(p=>{throw delete u[f],p})}return{load:A,made:a,shade:x,dress(f){x.material.uniforms.map.value=f.shadow,x.scale.set(f.c.shade,1,f.c.shade)}}}var Ep=({hip:n,front:e,wide:t,back:i,neck:s,tail:r,beat:o,stride:c=.5,brisk:a=1,wild:u=0})=>({own:y,dab:g,group:d,body:x,car:w})=>{let A=[[-t,e],[t,e],[-t,i],[t,i]].map(([R,I])=>{let B=d(w.halves[0].shell,[R,n,I]);return g(y+"Leg",B,[R,n,I]),B}),f=d(x,s),p=d(x,r);g(y+"Head",f,s),g(y+"Tail",p,r),f.rotation.order="YXZ",w.head=f;let _=0,E=0,S=0,T=0,v=-1,m=1,M=2.2,N=0;return(R,I,B)=>{let L=B.brace?0:uc(1,B.speed/9),D=B.speed>.4&&!B.brace?(1.1+L*1.9)*a:0,z=cf(_*2),W=B.up>.4&&!B.brace,O=B.fun>0&&!u?Yn((1.6-B.fun)/1.6*ji):0;_+=D*R;let se=0,U=0,F=0;if(u){let de=B.brace||W||B.dive>.05||B.shock;B.fun>N+.5&&!de&&(v=0,m=1.45),N=B.fun,v>=0?(v+=R/(.95*m),(v>1||de)&&(v=-1,M=2.4+2.2*Math.random())):D&&L>.4&&!de&&(M-=R)<0&&(v=0,m=.85+.25*Math.random()),v>=0&&(se=Yn(ji*Or(v/.4,0,1)),U=Yn(ji*Or((v-.3)/.62,0,1)),F=Yn(ji*v)*m)}let H=(.24*se-.42*U)*m,Z=lf(H),q=Yn(H);A.forEach((de,be)=>{let ee=(_+o[be])*2*ji,We=B.brace?(be<2?.13:-.13)+.035*Yn(I*2.3+be%2*ji):W?be<2?zr(.8,1.4,B.dive):-.8:U>.02&&be>1?zr(Yn(ee)*.4,-1.45,U):se>.02&&be<2?1.15*se:O&&be<2&&T?1.1*O+.25*Yn(I*14+be*3):D?Yn(ee)*(.14+c*L):0;if(de.rotation.x+=(We-de.rotation.x)*Rs(W?9:30,R),de.position.y=n+(W||!D?0:vr(0,lf(ee))*.16*L),u){let it=be<2?e:i,$e=n*Z-it*q+.32*F-n;de.position.z=n*q+it*Z,de.position.y+=vr(be<2?-.16:0,$e)}});let h=D?Tp(Yn(_*2*ji+.6)):0;T=a>1?1:0,x.position.y=h*.12*L+.02*Yn(I*2.1)+.3*O*T+.32*F,x.rotation.set((D?.03*L*Yn(_*4*ji):0)+.2*O*T+H,0,B.brace?.035*Yn(I*2.3):.022*L*Yn(_*2*ji));let le=.5*Yn(I*.7)*vr(0,Yn(I*.23));return E+=((B.look!==null?Or(B.look,-.8,.8):-B.steer*1.1+le)*(1-B.dive)-E)*Rs(4,R),S+=((B.shock?.35:.05*Yn(I*1.5)+.07*Yn(_*4*ji+1)*L+.42*O*(1-T))-.5*B.dive+.3*se-.45*U-S)*Rs(9,R),f.rotation.set(S,E,.04*Yn(I*1.9)),p.rotation.set(-.35*L-.1*Yn(I*2.3)-1.3*U,0,.42*Yn(I*3.1)*(.5+.5*Yn(I*.9))),!!D&&!W&&cf(_*2)!==z}},O1=({own:n,add:e,car:t,group:i},[s,r,o])=>{let c=[-.44,.44].map((y,g)=>{let d=i(t.halves[o<t.c.cut?0:1].shell,[s+y,r,o]),x=St({lump:.4,freq:.7,round:!0});return e(n+"Lamp",d,x,g?void 0:{lampBlue:[236,52,40]}),{g:d,lit:x}}),a=0,u=0;return(y,g,d)=>(u+=((d.siren||d.party?1:0)-u)*Rs(6,y),a+=y*(1.1+.7*u),c.forEach(({g:x,lit:w},A)=>{let f=Yn((a+A*.5)*2*ji),p=vr(0,f)*(.45+.55*u);x.scale.set(1+.26*p,.86+.5*p,1+.26*p),w.uniforms.uGlow.value=u*Mo(f*2.4+.2)*.85}),!1)},PT=[-.42,2.02,1.72],N_=[-.42,1.28,1.02],k_=[[.13,2.05,.62],[.36,1.5,2.35],[.72,1.25,4.3]],z1=[.46,1.46,-.72],U_=[0,1.78,-1.62],LT=[0,-1.42,0],F_=[[.62,.02,.02],[-.1,.36,.3],[-.34,1.72,1.7]],DT=n=>{let e=Or(n,-1,1),t=e<0?0:1,i=e<0?e+1:e;return F_[t].map((s,r)=>zr(s,F_[t+1][r],i))},O_={cow:Ep({hip:1.16,front:-.66,wide:.38,back:.98,neck:[0,1.66,-.86],tail:[0,1.8,1.36],beat:[0,.5,.55,.05]}),unicorn:Ep({hip:1.28,front:-.62,wide:.29,back:.84,neck:[0,1.72,-.72],tail:[0,1.82,1.22],beat:[0,.5,.55,.05],stride:.62,brisk:1.12}),camel:Ep({hip:1.36,front:-.66,wide:.3,back:.88,neck:[0,1.74,-.92],tail:[0,1.8,1.18],beat:[0,.5,.08,.58],stride:.46,brisk:.86}),bull:Ep({hip:1.16,front:-.68,wide:.4,back:.98,neck:[0,1.62,-.92],tail:[0,1.8,1.36],beat:[0,.5,.55,.05],stride:.56,brisk:1,wild:1}),dodgem({own:n,add:e,car:t,group:i}){let s=i(t.halves[1].shell,[0,3.66,1]),r=e(n+"Spark",s);return(o,c,a)=>{let u=cf(c*11),y=Yn(u*12.9898)*43758.5453,g=y-cf(y),d=a.fun>0||a.speed>1&&g<.42+.5*uc(1,a.slide||0);return s.visible=d,d&&(s.rotation.set(g*7,g*40,0),s.scale.setScalar(.55+.75*g+(a.fun>0?.5:0)),r.position.y=.03),!1}},fire(n){let e=O1(n,[0,2.5,-1.94]),t=n.group(n.car.halves[1].shell,[.52,2.44,2.62]);n.add(n.own+"Ladder",t);let i=0;return(s,r,o)=>(e(s,r,o),i+=((o.fun>0?1:o.party?.55+.35*Yn(r*2.4):0)-i)*Rs(4.5,s),t.rotation.x=(.95*i+.004*Yn(r*17)*uc(1,o.speed/9))*(1-o.dive),!1)},ambo:n=>O1(n,[0,2.59,-.62]),police:n=>O1(n,[0,2.06,-.06]),crane({own:n,add:e,group:t,car:i}){let s=i.halves[1].shell,r=t(s,PT),o=t(r),c=t(s),a=t(c),u=t(a),y=t(a),g=t(s,N_),d=t(s,N_);r.rotation.order="YXZ",a.rotation.order="ZXY",e(n+"Boom",r),e(n+"Tip",o),e(n+"Hook",u),e(n+"Rope",y),e(n+"Tube",g),e(n+"Ram",d),i.arm=r,i.bucket=u;let x=0,w=0,A=.3,f=1,p=2.2,_=0,E=0,S=0,T=0,v=0,m=0,M=new he,N=new he;return(R,I,B)=>{let L=B.fun>0?1-B.fun/1.6:0,D=L?Mo(L/.28)*(1-Mo((L-.52)/.46)):0,z=B.party&&!L?.45+.45*Yn(I*5):B.lift||0;x+=(z-x)*Rs(4.5,R);let W=Or(x,-1,1),O=W<0?0:1,se=W<0?W+1:W,[U,F,H]=k_[O].map((ee,We)=>zr(ee,k_[O+1][We],se)),Z=B.dive;A+=(zr(zr(U,.16,D),.05,Z)+.008*Yn(I*1.4)-A)*Rs(7,R),f+=(zr(p<1.85||D>0?2.05:F,.35,Z)-f)*Rs(8,R),p+=(vr(zr(zr(H,.8,D),2.1,Z),2.05*(1-Mo((f-1.55)/.35)))-p)*Rs(9,R);let q=Or(-.4*(B.swing||0)-.1*B.steer,Or(-(A-.16)*1.8,-.4,0),.4);w+=(q*(1-Z)-w)*Rs(4,R),r.rotation.set(A,w,0),o.position.z=-2.4-f,M.set(0,-.02,-2.56-f).applyEuler(r.rotation).add(r.position),c.position.copy(M);let h=vr(.3,M.y-.16-p),le=Or((B.steer-v)/vr(R,.004),-6,6),de=Or((B.speed-m)/vr(R,.004),-14,14);v=B.steer,m=B.speed,T+=(-(9/(.7+h))*E-1.1*T+.3*le+.5*Yn(I*1.9))*R,S+=(-(9/(.7+h))*_-1.1*S+.1*de+.3*Yn(I*1.3))*R,E=Or(E+T*R,-.45,.45)*(1-.8*Z),_=Or(_+S*R,p<2?-.03:-.35,.3)*(1-.8*Z),a.rotation.set(_,0,E),y.scale.y=h,u.position.y=-h,N.set(0,-.16,-1.15).applyEuler(r.rotation).add(r.position).sub(g.position);let be=N.length();for(let ee of[g,d])ee.rotation.set(Math.asin(Or(N.y/be,-1,1)),RT(-N.x,-N.z),0,"YXZ");return d.scale.z=be,!1}},hover({own:n,add:e,group:t,body:i}){let s=[-.6,.6].map(o=>{let c=t(i,[o,1.52,2]);return e(n+"Fan",c),c}),r=0;return(o,c,a)=>(r+=o*(9+a.speed*1.6+(a.fun>0?14:0)),s.forEach((u,y)=>{u.rotation.z=y?r:-r}),!1)},ship({add:n,group:e,body:t}){let i=[-.92,.92].map(s=>{let r=e(t,[s,.7,1.9]);return n("flame",r).scale.setScalar(1.35),r});return(s,r,o)=>{let c=uc(1,o.speed/9)+(o.fun>0?.8:0);return i.forEach((a,u)=>{a.scale.set(1,1,.45+.75*c+.18*Yn(r*31+u*2)),a.rotation.z=cf(r*12+u)*1.3%(ji*2)}),!1}},plane({own:n,add:e,dab:t,group:i,body:s,car:r}){let o=[[1.95,-.5,-1.7,.53],[4.15,-.24,-.22,.46]],c=[],a=new ei().setFromRotationMatrix(new zn().makeBasis(new he(0,0,1),new he(-1,0,0),new he(0,-1,0))),u=new ei,y=[1,-1].map(_=>{let E=i(s,[_*.92,1.16,0]),S=i(E);S.scale.x=_,t(n+"Wing",S,[.92,1.16,0]);for(let[T,v,m,M]of o){let N=i(S,[T,v,m+.1]);N.scale.setScalar(M/.53),e(n+"Fan",N),c.push(N)}return E}),g=e(n+"Gear",s),d=0,x=0,w=0,A=0,f=1,p=0;return(_,E,S)=>{let T=S.fun>0?1-S.fun/1.6:0;return p+=_*(S.sky?15:5+(S.fun>0?12:0)),c.forEach((v,m)=>{v.rotation.z=p+m}),x+=(S.dive-x)*Rs(12,_),w+=((S.party?.34*Yn(E*7):S.sky?.045+.022*Yn(E*2.1)+.05*Tp(S.steer):.012*Yn(E*1.7))-w)*Rs(9,_),d=w*(1-x),y.forEach((v,m)=>{v.rotation.set(0,0,d),u.copy(v.quaternion).slerp(a,Mo(x)),m&&u.set(u.x,-u.y,-u.z,u.w),v.quaternion.copy(u),v.position.y=1.16+1.4*Mo(x)}),A=S.sky&&T?Mo(T/.86)*2*ji*(S.spin||1):0,s.rotation.z=A,s.position.set(1.75*Yn(A),1.75*(1-lf(A))+(A?4.6*Yn(uc(1,T/.9)*ji):0),0),f+=((S.sky?0:1)-f)*Rs(3,_),g.visible=f>.03,g.position.y=.55*(1-f),g.scale.y=vr(.05,f),!1}},digger({c:n,own:e,add:t,dab:i,group:s,fine:r,root:o,car:c}){let a=s(c.halves[0].shell,z1),u=s(a,U_),y=s(u,LT);i(e+"Boom",a,z1),i(e+"Dipper",u,z1.map((M,N)=>M+U_[N])),t(e+"Bucket",y);let g=0,d=0,x=0,w=0,A=0,f=0;c.arm=a,c.bucket=y;let p=26,_=1.32,E=.345,S=2*ji*E+4*_,T=t(e+"Pad",o).geometry;o.children.pop();let v=[0,1].map(M=>{let N=new as(T,r,p*2);return N.frustumCulled=!1,N.instanceMatrix.setUsage(Il),c.halves[M].g.add(N),N}),m=new $r;return(M,N,R)=>{f+=R.speed*M;let I=uc(1,R.speed/9),B=R.dive,L=R.fun>0?1-R.fun/1.6:0,D=L?Mo(L/.26)*(1-Mo((L-.56)/.4)):0,z=L?Mo((L-.28)/.3)*(1-Mo((L-.86)/.14)):0,W=Rs(9,M),O=R.party&&!L?.5+.5*Yn(N*6):R.lift||0;g+=(O-g)*Rs(5.5,M),d+=((R.swing||0)-d)*Rs(5,M);let[se,U,F]=DT(zr(g,-1,D)*(1-B));x+=(se+.03*Yn(N*1.3)+.02*I*Yn(N*9)+.3*B-x)*Rs(14,M),w+=(U+.04*Yn(N*1.3+1)+.5*B-w)*Rs(14,M),A+=(F+.04*Yn(N*1.7)+.95*z-A)*W,a.rotation.set(-x,-R.steer*.35-.42*d,0),u.rotation.x=w,y.rotation.x=-A;let H=[0,0];for(let Z=0;Z<p*2;Z++){let q=(Z%p/p*S-f)%S;q<0&&(q+=S);let h,le,de;if(q<2*_)h=2*E,le=_-q,de=0;else if(q<2*_+ji*E){let ee=(q-2*_)/E;h=E+E*lf(ee),le=-_-E*Yn(ee),de=ee}else if(q<4*_+ji*E)h=0,le=-_+q-2*_-ji*E,de=ji;else{let ee=(q-4*_-ji*E)/E;h=E-E*lf(ee),le=_+E*Yn(ee),de=ji+ee}let be=le<n.cut?0:1;m.position.set(Z<p?-.82:.82,h+.075,le),m.rotation.set(de,0,0),m.updateMatrix(),v[be].setMatrixAt(H[be]++,m.matrix)}return v.forEach((Z,q)=>{Z.count=H[q],Z.instanceMatrix.needsUpdate=!0}),!1}}};var{sin:ks,cos:B_,max:H_,min:NT,abs:V_,exp:kT,PI:hc}=Math,uf=(n=0,e=0,t=0)=>new he(n,e,t),hf=(n,e)=>1-kT(-n*e),ff=(n,e,t)=>n+(e-n)*t,df=.55,pf={mate:[0,2.76,.86],driver:[0,2.66,-.22]},UT=[[-1,-.9],[1,-.9],[-1,2],[1,2]],FT=[0,.5,.55,.05];function W_(n){let e=new Nt,t=new Nt,i=new Nt,s=new Nt,r=[uf(),uf(),uf(),uf()],{coat:o}=tl("dino"),c=Mp({front:3.4,back:3.2,low:1.2,high:1.6}),a={lump:.5,freq:.2},u={lump:.4,freq:.6},y=(S,T,v,m=[0,0,0])=>{let M=new wt(Mu(n.get(S),o),c.mat(T,m.map(N=>N*df),df));return M.frustumCulled=!1,v.add(M),M},g=(S,T,v)=>{let m=new wt(n.get(S),T);return m.frustumCulled=!1,v.add(m),m};e.add(t,s),t.scale.setScalar(df),t.add(i),y("rideBody",a,i),y("dinoNeck",{...a,neck:r},i,[0,2,-3]);let d=new Nt;d.rotation.order="YXZ",i.add(d),y("dinoHead",u,d,[0,8.3,-4.9]);let x=g("dinoJaw",St({...u,round:!0}),d);x.position.y=-.08;let w=UT.map(([S,T])=>{let v=new Nt;return v.position.set(S,3,T),y("rideLeg",a,v,[S,3,T]),t.add(v),v}),A=g("saddle",St({lump:.4,freq:.5,round:!0}),s),f=uf(0,8.3,-4.9),p=0,_=0,E=0;return e.visible=!1,{root:e,deck:s,head:d,coat:c,hide(S){let T=S.rideBody,v=S.saddle,m=T.pos.length/3;return{pos:new Float32Array([...T.pos.map(M=>M*df),...v.pos]),idx:new Uint32Array([...T.idx,...[...v.idx].map(M=>M+m)])}},colour(S){A.geometry=n.get("saddle",{blanket:S})},step(S,T,{speed:v,steer:m,up:M,brace:N,shock:R,party:I,look:B,dive:L=0,low:D=!1}){let z=N?0:NT(1,v/9),W=v>.4&&!N?.9+z*1.75:0,O=Math.floor(p*2);p+=W*S;let se=.12+.46*z,U=M>.4&&!N;w.forEach((le,de)=>{let be=(p+FT[de])*2*hc,ee=N?(de<2?.1:-.1)+.03*ks(T*2.3+de%2*hc):U?de<2?ff(.75,1.5,L):-.75:W?ks(be)*se:0;le.rotation.x+=(ee-le.rotation.x)*hf(U?9:30,S),le.position.y=3+(U||!W?0:H_(0,B_(be))*.42*z)});let F=W?V_(ks(p*2*hc+.6)):0,H=F*.34*z+.05*ks(T*2.1);i.position.y=H,i.rotation.set(W?.035*z*ks(p*4*hc):0,0,.03*z*ks(p*2*hc)),s.position.y=H*df,s.rotation.set(i.rotation.x*.8,0,i.rotation.z*.8);let Z=.55*ks(T*.7)*H_(0,ks(T*.23)),q=B!==null?B:-m*1.5+Z;E+=(q-E)*hf(4,S),f.x+=(-ks(E)*2.6-f.x)*hf(5,S),f.y+=((R?9:(D?6.6:8.3)+.35*ks(p*4*hc)*z+.15*ks(T*1.4))-f.y)*hf(8,S),f.z=ff(D?-5.3:-4.9,-4.2,V_(ks(E))),L&&(f.x*=1-L,f.y=ff(f.y,3.7,L),f.z=ff(f.z,-7.2,L),E*=1-L),d.position.copy(f);let h=R?.35:-.12+.1*ks(p*4*hc+1)*z;return d.rotation.set(h,E*.9,.06*ks(T*1.9)),_+=((R||I?.55+.2*ks(T*14):.1+.05*ks(T*2.4))-_)*hf(14,S),x.rotation.x=-_,r[0].set(0,3.55,.1),r[3].copy(f),r[2].set(f.x+ks(E)*1.9,f.y+.7*(1-L),f.z+B_(E)*2.2),r[1].set(f.x*.12,ff(D?5.9:6.6,3.7,L),-2.7),W&&!U&&Math.floor(p*2)!==O}}}var{sin:un,cos:Qi,max:qn,min:_r,abs:di,exp:q_,sign:Br,hypot:fc,atan2:Hr,asin:X_,random:Cp,floor:Ap,PI:Gi}=Math,Jo=(n=0,e=0,t=0)=>new he(n,e,t),Zn=(n,e,t)=>n<e?e:n>t?t:n,is=(n,e)=>1-q_(-n*e),Us=(n,e,t)=>n+(e-n)*t,Wi=n=>(n=Zn(n,0,1),n*n*(3-2*n)),ul={hip:[.27,.6,.04],arm:[.36,1.02,-.2],tail:[0,.72,.3],neck:[0,1.22,-.06],jaw:[0,.2,-.14]},Rp=1.12,B1=Jo(0,.5,-.05),H1=Jo(0,-.52,-.95),OT=Jo(0,-.47,-.57),G_=[X_(-.52/H1.length()),H1.length()],zT=new ei().setFromAxisAngle(Jo(1,0,0),-Gi/2);function BT(n){let e=St({lump:.4,freq:.6,round:!0,rider:!0}),t=new Nt,i=new Nt,s=(R,I)=>{let B=new Nt;return B.position.set(...R),I.add(B),B},r=(R,I,B)=>{let L=new wt(n.get(R),e);return L.frustumCulled=!1,B&&(L.scale.x=-1),I.add(L),L};t.scale.setScalar(Rp),t.add(i),r("babyBody",i);let o=s(ul.tail,i),c=s(ul.neck,i),a=s(ul.jaw,c);r("babyTail",o),r("babyHead",c),r("babyJaw",a);let u=r("babyLids",c);o.rotation.order=c.rotation.order="YXZ";let y=r("eggTop",c);y.scale.setScalar(.66),y.position.set(.04,.34,.1),y.rotation.set(-.12,.4,-.1);let g={babyPuffer:"babyBeanie",babyCoat:"babyHood"},d=(R,[I,B,L],D)=>[-1,1].map(z=>{let W=s([z*I,B,L],D);return r(R,W,z<0),W}),x=d("babyLeg",ul.hip,t),w=d("babyArm",ul.arm,i),A=d("babyWing",[.17,1.16,.2],i),f=Object.keys(g).map(R=>[r(R,i),r(g[R],c),...[0,1].map(I=>r(R+"Arm",w[I],!I))]),p=0,_=0,E=0,S=0,T=2,v=0,m=0,M=0,N=Jo();return{root:t,head:c,cap:y,mouth:N,skin:e,wear(R){f.forEach((I,B)=>I.forEach((L,D)=>{L.visible=B===R&&(D!==1||!y.visible)}))},land(R=1){S=R},step(R,I,{speed:B,up:L,rise:D=0,trick:z=0,kind:W=0,swim:O=0,want:se=0,look:U=[0,0],glad:F=!1,steer:H=0,eating:Z=!1,fly:q=0,hold:h=0,sit:le=0}){let de=Ap(p);p+=(2.7+.12*qn(0,D))*R*(q>.02?1:0),A.forEach((He,Ie)=>{let De=Ie?1:-1,tt=un(p*2*Gi);if(He.visible=q>.02,!He.visible)return;let Fe=1.32*Wi(q)*(1+.25*un(_r(1,q)*Gi));He.scale.setScalar(qn(.01,Fe)),He.rotation.set(.1+.22*Qi(p*2*Gi),0,De*(.3+.78*tt)*q+De*1.2*(1-q))});let be=_r(1,B/7),ee=L>.12&&!O&&h<.5&&le<.5,We=O?2:B>.4?1.7+be*2:0,it=Ap(_*2);_+=We*R;let $e=_*2*Gi,kt=1-be;S*=q_(-6*R);let Vt=S*Qi(S*9)*.22+(ee?-Zn(D*.02,-.1,.12):0)-.02*un(I*2.6)*kt,vt=ee||O?0:di(un($e))*.13*be+(F?di(un(I*8))*.2:0);t.scale.set(Rp*(1+Vt*.55),Rp*(1-Vt),Rp*(1+Vt*.55)),i.position.y=vt;let Ut=ee?-.1:-.2*be-.09*qn(h,le);return i.rotation.set(Us(Ut,.5,O),0,.07*un($e)*be-H*.16+(F?.1*un(I*8):0)),x.forEach((He,Ie)=>{let De=$e+Ie*Gi,tt=O?un(De)*.7+.5:ee?Us(Ie?.7:-.5,-.55+.28*un(I*7+Ie*Gi),q):We?un(De)*.95*be:0;He.rotation.x+=(tt*(1-qn(h,le))-He.rotation.x)*is(ee?12:40,R),He.position.y=ul.hip[1]+(ee||O||!We?vt*.8:qn(0,Qi(De))*.2*be),He.position.z=ul.hip[2]+(ee?0:.03)}),w.forEach((He,Ie)=>{let De=Ie?1:-1,tt=Z?0:F?2.5+.35*un(I*13+Ie):ee?Us(1.9,1.5+.15*un(I*5+Ie),q):0,Fe=tt||(h>.5?.74:le>.5?.36+.22*De*H:O?1+.7*un($e+Ie*Gi):.35+.45*un($e+Ie*Gi)*be+.08*un(I*2.2+Ie));He.rotation.x+=(Fe-He.rotation.x)*is(Z?34:16,R),He.rotation.z+=((tt?De*.55:h>.5?0:le>.5?De*-.52:De*.22)-He.rotation.z)*is(12,R)}),M+=(F?9:2.6+5*be)*R,o.rotation.set(-.1+(ee?Us(-.35,.34,q):0)+.1*un($e*2)*be,(.22+.16*be+(F?.3:0))*un(M)+H*.35,0),v+=(Zn(U[0],-1.1,1.1)-v)*is(7,R),m+=(Zn(U[1],-.5,.6)-m)*is(7,R),c.position.y=ul.neck[1]+vt*.12,c.rotation.set(-i.rotation.x*.85+m+.06*un($e*2+.8)*be+(F?.16:0),v-H*.2,.09*un(I*1.7)*kt-i.rotation.z*.7),E+=(qn(se,F?.55:.07+.05*un(I*2.4))-E)*is(22,R),a.rotation.x=-E,(T-=R)<0&&(T=1.6+Cp()*3.2),u.visible=T<.12,i.updateWorldMatrix(!0,!0),N.set(0,.22,-.62).applyMatrix4(c.matrixWorld),q>.5&&Ap(p)!==de?"flap":!ee&&!O&&!!We&&Ap(_*2)!==it}}}function Y_(n,{G:e,ute:t,scene:i,shade:s,camera:r,coins:o,coinX:c,coinS:a,ours:u,ahead:y,roadX:g,roadSlope:d,gap:x,fork:w,act:A,sound:f,level:p,rivers:_,FOLLOW:E,END:S}){let T=BT(n),{root:v}=T,m=(Q,Oe=i)=>{let nt=new wt(n.get(Q),T.skin);return nt.frustumCulled=!1,nt.visible=!1,Oe.add(nt),nt},M=new Nt,N=new Nt;i.add(M),M.add(N),N.add(v),M.visible=!1;let R=m("eggWhole"),I=[m("eggTop"),m("eggBottom")].map(Q=>({m:Q,t:9,v:Jo(),r:Jo()})),B=Jo(),L=Jo(),D=.66,z=[.3,.12],W=new Nt,O=new Nt,se=null;N.add(W,O),W.visible=O.visible=!1;let U=(Q,Oe)=>{if(Q.children.length)return!0;if(!Oe.every(nt=>n.has(nt)))return!1;for(let nt of Oe){let Ae=new wt(n.get(nt),T.skin);Ae.frustumCulled=!1,Q.add(Ae)}return!0},F=Q=>qn(.001,Q*(1+.35*un(_r(1,Q)*Gi))),H=12,Z=1.5,q=12,h={on:!1,player:!1,idle:99,x:0,y:0,press:0,wing:!1,fly:0,up:!1,spring:!1,po:0,hops:!1,dip:0,big:!1,kart:0,slide:0,slew:0,spun:0,way:1,bang:0,ram:0,next:0,run:6,o:-3,vs:0,vo:0,h:0,vh:0,yaw:0,kind:0,air:0,long:.85,twist:0,eat:0,chew:0,hatch:-1,capT:0,swim:0,wet:!1,happy:0,side:-1,target:null,leapt:null,squeak:0,ride:0,bump:0,held:0,whip:null,mouth:T.mouth,root:M,tot:T,egg:R,get size(){return e.sky?e.sky.tot:1},fresh(Q,Oe){Object.assign(h,{on:Q,idle:h.player?0:99,vs:0,vo:0,h:Oe?13:0,vh:Oe?-1:0,yaw:0,twist:0,eat:0,chew:0,swim:0,wet:!1,happy:Oe?1.6:0,side:-1,run:e.run+5.5,o:e.mode==="title"?0:-3.2,target:null,leapt:null,ride:0,bump:0,held:0,whip:null,fly:0,up:!1,po:0,hops:!1,dip:0,big:!1,slide:0,slew:0,spun:0,bang:1,ram:0,next:e.time+9,kart:Oe&&e.car==="dodgem"&&e.mode!=="title"?1:0,hatch:Q&&!Oe&&e.mode!=="title"&&!e.sky?0:-1,press:0,air:Oe?.01:0,long:1.2,kind:0}),T.cap.visible=h.hatch>=0,h.capT=0;for(let nt of I)nt.t=9;R.visible=!1,M.visible=Q&&h.hatch<0,s.visible=!1,M.scale.setScalar(h.size),N.position.set(0,0,0),N.rotation.set(0,0,0),e.sky&&(Object.assign(h,{run:e.run+24,o:-7,h:30,vh:0,loop:0,fly:0,air:1,happy:1.2}),v.position.set(0,0,0),W.visible=O.visible=!1)},join(){if(!(h.on||e.stage!=="go")){if(h.fresh(!0,!1),e.sky){h.side=e.o>0?-1:1,h.o=e.o+h.side*7,f.whee();return}h.side=e.o>0?-1:1,h.run=e.run+7*e.f,h.o=Zn(e.o+h.side*3.4,-6,6),h.hatch=-.55,f.whee()}},takes(Q,Oe,nt,Ae){if(!h.on||h.leapt||e.stage!=="go"&&e.stage!=="shop")return!1;let fe=h.hatch>-.9,ie=fe?R.position:M.position,l=di(Oe-ie.x),P=di(nt+ie.z),C=ie.y;return e.sky?l<5&&P<5&&di(C+4.4-Ae)<(Q.kind==="loon"?7.5:5.5)&&(Q.kind!=="loon"||Q.low):fe?h.hatch>-.15&&Q.kind!=="loon"&&l<1.4&&P<1.4&&Ae<2.7:Q.kind==="loon"?Q.low&&l<1.9&&P<1.9&&h.h>.35||l<1&&P<1.3&&C+2.8>Ae-1.9&&C<Ae+.8:Q.kind==="high"||h.ride>.3?l<1.4&&P<1.4&&C+2.8>Ae-.85&&C<Ae+1.1:l<1.5&&P<1.5&&C<Ae+(h.up||h.hops?2.6:1.1)},bite(Q,Oe,nt,Ae){T.head.worldToLocal(L.copy(Oe)).sub(B1);let fe=qn(.01,L.length());Q.big=nt,Q.way=[Hr(L.x,-L.z),X_(Zn(L.y/fe,-1,1)),fe],Q.turned=(Q.turned||new ei).setFromEuler(Ae)},gulp(Q,Oe,nt,Ae){let fe=Wi(Oe/.72),ie=Zn((Oe-.72)/.28,0,1),l=Us(Us(Q.big,.45,fe),.16,ie),P=.54*l,[C,K,_e]=Q.way,oe=C*(1-fe),me=Us(K,G_[0],fe);Oe<.92&&(h.eat=.05);let ye=qn(Us(_e,G_[1],fe),.64+P+.21*qn(0,Qi(oe)*Qi(me+.22))**3+.4*qn(0,un(me))**4),ne=ye*un(me),Te=qn(ye*Qi(me),(.54+P)*Wi((ne+2.25)/.35)*Wi((-.35-ne)/.3));return T.head.localToWorld(nt.set(Te*un(oe),ne,-Te*Qi(oe)).lerp(OT,ie).add(B1)),T.head.getWorldQuaternion(Ae).multiply(zT),Ae.slerp(Q.turned,1-fe),l},over:(Q,Oe,nt,Ae,fe)=>h.on&&M.visible?qn(Oe,Us(Oe,M.position.y+2.95*h.size+.62*Ae,Wi((2.5-fc(Q-M.position.x,nt-M.position.z)/h.size)/1.2)*Wi(fe*5))):Oe,lips:Q=>T.head.localToWorld(Q.copy(H1).add(B1)),out:Jo(0,0,-1),ate(){h.eat=0,h.chew=.42,h.happy=qn(h.happy,0),f.nibble()},hop(Q=1){if(h.on){if(e.sky){h.squeak<=0&&(f.squeak(h.kind),h.squeak=.16),h.loop>0||(h.loop=1.1,h.kind=(h.kind+1)%4,f.whee()),T.cap.visible&&Me();return}if(h.hatch>=0){h.hatch=qn(h.hatch,.9);return}if(h.squeak<=0&&(f.squeak(h.kind),h.squeak=.16),h.hops){h.big=!0,h.eat=qn(h.eat,.2);return}h.h<.05||h.swim>.5?(h.vh=7.4*Q,h.h=qn(h.h,.01),h.air=.001,h.long=2*h.vh/17,h.kind=(h.kind+1)%4,h.swim>.5&&A.drops(B.copy(M.position).setY(.2),9,2.6),h.capT>1.5&&T.cap.visible&&Me()):h.twist<=0&&(h.twist=.5),h.eat=qn(h.eat,.2)}},step(Q,Oe){if(!h.on)return;let nt=e.mode!=="title",Ae=e.back?-1:1,fe=(h.run-e.run)*e.f,ie=h.o-e.o;for(h.squeak-=Q,h.idle+=Q,(di(h.x)>.25||di(h.y)>.25||h.press||h.wing||h.spring)&&(h.idle=0);h.press>0;)h.press--,h.hop();for(let mt of I)Ue(mt,Q);if(e.sky){Ut(Q,Oe);return}if(h.hatch>-.9&&(ot(Q,Oe,fe),h.hatch>=0||R.visible))return;let l=h.player&&h.idle<q,P=e.stage==="chest"||e.stage==="open"||e.stage==="end",C=p().cutting,K=e.stage==="shop",_e=0,oe=0,me=e.stage!=="go"||C;l&&nt&&!P&&!C?(_e=h.x*Ae,oe=-h.y*Ae*e.f):nt&&!me&&([_e,oe]=Vt(fe));{let mt=h.up;h.up=l&&nt&&!P&&!C&&!K&&h.wing&&h.ride<=0&&!h.leapt&&e.stage==="go"&&(h.h>.02||h.vh>0),h.up&&!mt&&(f.whee(),A.count("fly"),h.capT>.8&&T.cap.visible&&Me())}{let mt=h.hops;h.hops=l&&nt&&!P&&!C&&!K&&h.spring&&!h.up&&h.ride<=0&&!h.leapt&&e.stage==="go"&&h.swim<.5&&!(h.wet&&h.h<.05)&&U(W,["pogo","pogoSpring"]),h.hops&&!mt&&(h.dip=0,h.big=!1,h.h<.05&&We(7.4),f.twang(1.3),A.count("pogo"),h.capT>.8&&T.cap.visible&&Me())}let ye=h.leapt?h.kart>.5:nt&&e.car==="dodgem"&&h.ride<=0&&!h.hops&&h.po<.4&&U(O,["carDodgemTot"]);ye&&h.kart<.02&&!O.visible&&f.pop(),h.kart+=Zn((ye?1:0)-h.kart,-Q/.22,Q/.32),h.spun=qn(0,h.spun-Q),h.bang-=Q;let ne=h.kart>.5;if(!nt){vt(Q,Oe,0,e.speed);return}if(h.leapt||e.stage==="leap"||e.stage==="gone"){J(Q,Oe);return}if(P||C||K){let mt=P?[e.place===2?4.2:Fe[0],Fe[1]]:K?[9.5,5.4]:[8.4,-2.6],hn=mt[1]+(l&&P?h.x*.8:0),ci=hn-h.o,ve=mt[0]-fe,Xe=fc(ci,ve),xe=_r(7,Xe*4);h.vs+=((Xe>.05?ve/Xe*xe*e.f:0)-h.vs)*is(10,Q),h.vo+=((Xe>.05?ci/Xe*xe:0)-h.vo)*is(10,Q),h.run+=h.vs*Q,h.o+=h.vo*Q,kt(Q,-8,8),vt(Q,Oe,h.vo,h.vs);return}let Te=e.f*e.speed*(e.turn>0?Qi(e.spin)*e.f:1),re=_r(H,(S-3.4-e.run)*e.f>0&&e.f>0?qn(Z,S-(e.place===2?4.4:3.6)-e.run):H),st=e.tall,$=st?13:7.6,ke=Te+oe*7*e.f,Je=_e*8.4,rt=fe;h.spun>.35&&(ke=Us(ke,Te,.8),Je*=.2);let yt=Zn(rt,ne?-.3:Z,re)-rt;yt&&(ke=Te+e.f*Zn(yt*5,-14,16)+(Br(yt)===Br(oe)?oe*3*e.f:0));let ft=qn(3.4,r.aspect*.4245*(qn(rt,0)+8.6)-1.5),Rt=E*e.o,qe=qn(-_r(7,p().edge(-1,h.run)+.4),e.peek>.3?-9:Rt-ft),Bt=_r(_r(7,p().edge(1,h.run)+.4),e.peek>.3?9:Rt+ft),Ht=st?2.5:2.1,dt=!ne&&rt<$&&rt>-e.reach[1]-.8;if(dt&&di(ie)<Ht){let mt=di(_e)>.3?Br(_e):ie?Br(ie):h.side;(mt>0?Bt-e.o<Ht+.1:e.o-qe<Ht+.1)&&(mt=-mt),mt*ie<0&&rt<e.reach[0]+.8?(ke=Te+e.f*9,Je=-mt*qn(0,1.9-di(ie))*6):Je=mt*qn(di(Je),6.5+(e.vo*mt>0?di(e.vo):0))}h.o<qe?Je=qn(Je,_r(9,(qe-h.o)*5)):h.o>Bt?Je=_r(Je,qn(-9,(Bt-h.o)*5)):Je=Zn(Je,(qe-h.o)*6,(Bt-h.o)*6),dt&&di(ie)<Ht&&(h.o<=qe+.2||h.o>=Bt-.2)&&(ke=Te+e.f*9);{let mt=ne?Zn((Je-h.vo)*.1*e.f,-.75,.75):0;h.slew+=(70*(mt-h.slide)-7.5*h.slew)*Q,h.slide+=h.slew*Q}if(h.vs+=(ke-h.vs)*is(ne?4:9,Q),h.vo+=(Je-h.vo)*is(ne?3.4:11,Q),h.run+=h.vs*Q,h.o+=h.vo*Q,ne&&(h.o<qe-.2||h.o>Bt+.2)){let mt=h.o<qe?1:-1;h.o=mt>0?qe-.2:Bt+.2,h.vo*mt<0&&(h.vo*mt<-3.5&&f.bonk(.4),h.vo*=-.55)}if(di(ie)>1&&(h.side=Br(ie)),ne)de(Q,qe,Bt);else{let mt=(h.run-e.run)*e.f,hn=h.o-e.o;if(mt>-e.reach[1]&&mt<e.reach[0]&&di(hn)<1.65)if(h.o>Bt-.3&&hn>0||h.o<qe+.3&&hn<0)h.run+=e.f*(e.reach[0]-mt)*is(12,Q);else{let ci=Br(hn||h.side)*1.65-hn;h.o+=di(ci)<.5?ci:ci*is(16,Q)}}h.ride>0||kt(Q,qe,Bt),vt(Q,Oe,h.vo,h.vs)},showAll(Q){M.visible=R.visible=s.visible=T.cap.visible=Q;for(let Oe of I)Oe.m.visible=Q;W.visible=Q&&U(W,["pogo","pogoSpring"]),Q&&W.scale.setScalar(1)}},le=(Q,Oe,nt)=>{let Ae=di(Qi(Q)),fe=di(un(Q)),ie=(Ae+fe-1)*.75;return[Ae*nt+fe*Oe-ie,Ae*Oe+fe*nt-ie]};function de(Q,Oe,nt){let Ae=e.s+h.run-e.run,fe=h.o-e.o,ie=(h.run-e.run)*e.f,[l,P]=le(t.rotation.y+Math.atan(d(e.s)),1.94,1.3),[C,K]=le(M.rotation.y+Math.atan(d(Ae)),1.38,1.04),_e=l+C-di(fe),oe=P+K-di(ie);if(_e<=0||oe<=0||e.turn>0)return;let me=Br(fe)||h.side,ye=Br(ie)||1,ne=_e<oe,Te=_r(ne?_e:oe,14*Q),re=ne?(e.vo-h.vo)*me:(e.speed-h.vs*e.f)*ye;if(ne?(me>0?h.o>nt-.2:h.o<Oe+.2)?A.shove(-me*Te,0):h.o+=me*Te:h.run+=ye*e.f*Te,re>3&&h.bang<=0){let st=Zn(re,5,12),$=re>8.5?2:1,ke=ne?Br(ie||.1)*me:Br(fe||.1)*ye;h.bang=1.8,h.ram=0,h.spun=1.25,h.way=ke*$,h.happy=.9,ne?(h.vo=me*(st*.75+2),A.knock(-me*(st*.5+1.5),.88)):(h.vs=e.f*(e.speed+ye*(st*.7+4)),A.knock(-(Br(fe)||1)*1.5,ye>0?.5:1.1)),A.spinOut(-ke*$),B.copy(M.position).lerp(t.position,.45).setY(.75),A.burst(B,18,6),A.puffs(B,5),f.bonk(1),f.giggle(.25),f.squeak(3),A.count("bang");return}if(re>0)if(ne){let st=(e.vo+h.vo)/2;h.vo=st+me*1.4,A.shove(0,st-me*1-e.vo)}else h.vs=e.f*(e.speed+ye*1.5)}let be=2.3,ee=.72,We=Q=>{h.swim>.5&&A.drops(B.copy(M.position).setY(.2),9,2.6),h.vh=Q,h.h=qn(h.h,.01),h.air=.001,h.long=2*Q/17,h.kind=(h.kind+1)%4},it=(Q,Oe)=>Zn((Q+8.5*Oe*Oe)/Oe,5,10.8),$e=We;function kt(Q,Oe,nt){let Ae=e.s+h.run-e.run,fe=g(Ae)+h.o,ie=-Ae,l=!1,P=()=>h.h<.05&&h.vh<=0,C=(oe,me)=>{fe+=oe,ie+=me,h.o+=oe,h.run-=me};h.bump=qn(0,h.bump-Q);for(let oe of p().solid()){let me=fe-oe.x,ye=ie-oe.z,ne=fc(me,ye),Te=oe.r+.5+.45*h.kart;if(ne>14)continue;if(!oe.tall&&oe.low<1&&oe.top>.3){if(ne<oe.r+.25&&h.vh<0&&h.h>oe.top-1.1&&h.h<oe.top+.1){h.h=oe.top,We(7.2),h.happy=qn(h.happy,.3),oe.hit&&oe.hit(oe.who),f.boing(),h.bump<=0&&(f.giggle(),h.bump=1.2),A.count("tot");continue}if(P()){let rt=-h.vs,yt=h.vo*h.vo+rt*rt,ft=yt>1?-(me*h.vo+ye*rt)/yt:9;if(ft>.1&&ft<ee&&fc(me+h.vo*ft,ye+rt*ft)<oe.r){We(it(oe.top+.12,ft));continue}ne<Te&&We(9.6)}}if(ne>=Te||h.h>oe.top-(oe.tall?.15:.5)||h.h+1.7<oe.low)continue;ne<.02&&(me=.02,ye=0,ne=.02);let re=me/ne,st=ye/ne,$=h.vo*re-h.vs*st,ke=Te-ne<.4?1:is(30,Q);l=!0,C(re*(Te-ne)*ke,st*(Te-ne)*ke),$<0&&(h.vo-=$*re,h.vs+=$*st);let Je=h.o>nt-.7?-1:h.o<Oe+.7?1:di(re)>.12?Br(re):h.o>e.o?1:-1;C(Je*8*Q*(1-di(re)),0),oe.tall&&$<-3&&h.bump<=0&&(h.bump=.6,P()&&We(4.4),h.vo+=re*5,f.boing(),f.squeak(1),oe.hit&&oe.hit(oe.who,fe),A.count("totBump"))}h.held=l?h.held+Q:qn(0,h.held-Q*2),h.held>.75&&h.h<1&&e.stage==="go"&&(h.held=0,We(15.5),f.whee());let K=p().whip(fe),_e=h.whip;if(h.duck=K&&h.up&&di(K.z-ie)<7?qn(0,K.y+1.1-be):0,h.whip=K?K.z-ie:null,K&&_e!==null&&P()){let oe=(h.whip-_e)/qn(Q,.001),me=oe?-h.whip/oe:9;me>.08&&me<.6&&K.y<3.4&&(We(Zn((K.y+.9+8.5*me*me)/me,7,12.5)),f.giggle(),A.count("totOver"))}}let Vt=Q=>{if(h.kart>.9&&!h.wet&&!e.wet&&!p().tied&&(e.time>h.next&&(h.next=e.time+11+Cp()*8,h.ram=2.2,f.squeak(3)),h.ram>0))return h.ram-=e.time-(h.last||e.time),h.last=e.time,[Zn((e.o-h.o)*.8,-1,1),Zn((.4-Q)*.5,-1,1)];h.last=e.time;let Oe=null,nt=1e9;for(let ie of o){if(ie.gone||ie.fly>=0||ie.pay>=0||ie.drop<1||!u(ie)||ie.kind==="high"||ie.kind==="loon"&&!ie.low)continue;let l=y(ie)-Q;if(l<-.5||l>26)continue;let P=l+(ie.baby?0:9)+di(ie.o-h.o)*.7;P<nt&&(nt=P,Oe=ie)}Oe&&Oe.kind==="loon"&&y(Oe)-Q<2.6&&h.h<.05&&di(Oe.o-h.o)<1.6?h.hop():h.h<.05&&e.time>(h.again||0)&&(h.again&&h.hop(.85),h.again=e.time+5+Cp()*6);let Ae=Oe?Oe.o:e.o+h.side*3.4;for(let ie of p().solid()){let l=e.s+h.run-e.run,P=(-l-ie.z)*e.f,C=ie.x-g(l);ie.tall&&P>0&&P<8&&ie.low<1.6&&di(Ae-C)<ie.r+1&&(Ae=C+(h.o>C?1:-1)*(ie.r+1.2))}let fe=5.2+1.6*un(e.time*.6);return[Zn((Ae-h.o)*.7,-.85,.85),Zn((fe-Q)*.4,-.8,.8)*1]};function vt(Q,Oe,nt,Ae){let fe=A.sky();T.wear(fe.snow?0:fe.wet?1:-1);let ie=e.s+h.run-e.run,l=e.mode!=="title",P=l&&_(e).some(mt=>di(h.run-mt.at)<4.6),C=e.stage!=="go"&&l;if(!l){let mt=e.reach[0]>7;h.run=e.run+(mt?9.8:tt[0]),h.o=mt?1.5:tt[1]}P!==h.wet&&(h.wet=P,f.splash(),A.drops(B.copy(M.position).setY(.2),12,3));let K=P&&h.h<.3&&h.kart<.5?1:0;if(h.swim+=(K-h.swim)*is(10,Q),P&&(h.drip=(h.drip||0)-Q)<0&&(h.drip=.06,A.drops(B.set(M.position.x+(Cp()-.5)*.9,.12,M.position.z+.4),1,1.4,!0)),h.fly+=((h.up?1:0)-h.fly)*is(h.up?8:6,Q),h.fly<.02&&!h.up&&(h.fly=0),h.up)h.vh+=(Zn((be+(h.duck||0)+.18*un(Oe*3.1)-h.h)*4.5,-5,7.5)-h.vh)*is(7,Q),h.h=qn(.03,h.h+h.vh*Q),h.air+=Q;else if(h.hops)h.vh>0&&h.h>.02&&(h.dip=0),h.dip>0?(h.h=h.vh=0,(h.dip-=Q)<=0&&(h.dip=0,f.twang(h.big?1.5:1+.12*(h.kind%3)),$e(h.big?10.4:8.6),h.big=!1)):(h.vh-=17*Q,h.h+=h.vh*Q,h.air+=Q,h.h<=0&&(h.h=h.vh=0,h.air=0,h.dip=.17,f.pat(),A.puffs(B.copy(M.position),2)));else if((h.h>0||h.vh>0)&&(h.vh-=17*(1-.45*h.fly)*Q,h.h+=h.vh*Q,h.air+=Q,h.h<=0)){let mt=-h.vh;h.h=h.vh=0,h.air=0,T.land(_r(1,mt/7)),P?(A.drops(B.copy(M.position).setY(.2),10,2.8),f.splash()):(f.pat(),A.puffs(B.copy(M.position),3))}let _e=g(ie)+h.o,oe=d(ie),me=fc(Ae,nt),ye=l&&(e.party>0||h.happy>0||h.ride>.9)&&h.h<.05&&!h.hops;h.po+=Zn((h.hops?1:0)-h.po,-Q/.2,Q/.22),h.happy-=Q,h.eat-=Q,h.chew-=Q,h.twist=qn(0,h.twist-Q),T.cap.visible&&(h.capT+=Q);let ne=l?me>1.2?Hr(-(oe*Ae+nt),Ae):C||e.speed<.5?Hr(-(r.position.x-_e),-(r.position.z+ie)):h.yaw:.12*un(Oe*.8);h.yaw+=Hr(un(ne-h.yaw),Qi(ne-h.yaw))*is(me>1.2?12:6,Q);let Te=h.air>0?Zn(h.air/h.long,0,1):0,re=h.kind===1&&Te?-2*Gi*Wi((Te-.1)/.8):0,st=(h.kind===2&&Te?2*Gi*Wi((Te-.05)/.85):0)+(h.twist>0?2*Gi*Wi(1-h.twist/.5):0);M.position.set(_e,h.h-.72*h.swim+.07*h.swim*un(Oe*5),-ie),M.rotation.set(0,h.yaw+st-h.slide*h.kart+(h.spun>0?h.way*2*Gi*(1-(h.spun/1.25)**2.2):0),0),h.out.set(-un(h.yaw),0,-Qi(h.yaw));let $=re-.42*h.fly*(h.up?1:h.fly)+.05*h.fly*un(Oe*3.1);N.position.y=.95*(1-Qi($)),N.position.z=-.95*un($),N.rotation.x=$,N.rotation.z=-(.28*h.fly+.2*h.po)*Zn(nt/8,-1,1)*e.f+.1*h.kart*Zn(h.slide,-.6,.6),M.visible=!0;let ke=h.dip>0?.3*un(Gi*(1-h.dip/.17)):0,Je=F(h.po),rt=Wi(h.kart);if(v.position.set(0,z[0]*rt+D*_r(1,Je)-ke,z[1]*rt),W.visible=h.po>.01,W.visible){W.scale.setScalar(Je);let[mt,hn]=W.children;mt.position.y=-ke/Je,hn.scale.y=1-ke/.52}O.visible=h.kart>.01,O.visible&&(O.scale.setScalar(F(h.kart)),O.rotation.set(.012*un(Oe*23),0,.016*un(Oe*17)));let yt=e.fly&&e.fly.on?1:0;if(h.ride+=Zn(yt-h.ride,-Q/.5,Q/.35),h.ride>0){L.set(...e.perch).applyMatrix4(t.matrixWorld);let mt=Wi(h.ride);M.position.lerp(L,mt),M.position.y+=1.6*un(mt*Gi),h.h=0}let ft=null,Rt=9;if(l&&!C)for(let mt of o){if(mt.gone||mt.fly>=0||!u(mt)||mt.kind==="high")continue;let hn=fc(a(mt)-ie,mt.o-h.o);hn<Rt&&(a(mt)-ie)*e.f>-.5&&(Rt=hn,ft=mt)}let qe=.5*un(Oe*.9)*qn(0,un(Oe*.31)),Bt=0;if(ft){L.set(c(ft)-_e,0,ie-a(ft));let mt=Hr(-L.x,-L.z)-h.yaw;qe=Hr(un(mt),Qi(mt)),Bt=ft.kind==="loon"?.35:0}l||(qe=-.75+.2*un(Oe*.7),Bt=.05);let Ht=T.step(Q,Oe,{fly:h.fly,hold:h.po,sit:h.kart,speed:me*(1-qn(h.po,h.kart)),up:h.h,rise:h.vh,swim:h.swim,want:h.eat>0?.72:ft&&Rt<(h.chew>0?2.4:4)?.5:h.chew>0?.3*di(un(h.chew*15)):0,look:[qe,Bt],glad:ye,steer:Zn(nt/9,-1,1)*e.f,eating:h.eat>0||!!ft&&Rt<2.3});Ht&&l&&(Ht==="flap"?f.flap():f.patter(h.foot=!h.foot));let dt=qn(0,h.h);s.visible=h.swim<.4&&h.ride<.3,s.position.set(_e+Ie*dt,.056,-ie+De*dt),s.rotation.y=h.yaw,s.scale.setScalar(Zn(1-dt*.1,.6,1)*(1+.42*h.kart))}function Ut(Q,Oe){let{k:nt,wide:Ae,tot:fe}=e.sky,ie=e.back?-1:1,l=h.player&&h.idle<q,P=e.stage==="go",C=e.stage==="chest"||e.stage==="open"||e.stage==="end",K=(h.run-e.run)*e.f,_e=h.o-e.o,oe=A.sky(),me=0,ye=0;if(T.wear(oe.snow?0:oe.wet?1:-1),h.leapt||e.stage==="leap"||e.stage==="gone"){He(Q,Oe);return}if(l&&P)me=h.x*ie,ye=-h.y*ie*e.f;else if(P){let lt=null,Gt=1e9;for(let Dt of o){if(Dt.gone||Dt.fly>=0||Dt.pay>=0||Dt.drop<1||!u(Dt)||Dt.kind==="high"||Dt.kind==="loon"&&!Dt.low)continue;let mn=y(Dt)-K;if(mn<0||mn>80)continue;let Ct=mn+(Dt.baby?0:30)+di(Dt.o-h.o)*3;Ct<Gt&&(Gt=Ct,lt=Dt)}me=Zn(((lt?lt.o:e.o+h.side*5)-h.o)*.7,-1,1),ye=Zn((18+4*un(Oe*.5)-K)*.1,-1,1)}let ne=e.f*e.speed*(e.turn>0?Qi(e.spin)*e.f:1),Te=P?Zn(K,-9,33):19,re=C?0:Zn(h.o,-9.2,9.2),st=ne+ye*22*e.f,$=me*8;Te!==K&&(st=ne+e.f*Zn((Te-K)*2,-30,34)),(C||re!==h.o)&&($=Zn((re-h.o)*3,-9,9)),h.vs+=(st-h.vs)*is(6,Q),h.vo+=($-h.vo)*is(6,Q),h.run+=h.vs*Q,h.o+=h.vo*Q,di(_e)>1.5&&(h.side=Br(_e));let ke=Wi((4.6-di(_e))/1.6)*Wi((K+26)/5)*Wi((25-K)/5),Je=Wi((13-di(K))/4)*Wi((10.5-di(_e))/1.5),rt=qn(0,-_e*Ae*e.f*un(t.rotation.z+e.lean*3.2)),yt=C?nt*3.5:qn(nt*2.05,ke*nt*5.4,Je*(nt*1.75+rt))+(l&&h.wing&&P?8:0)+.7*un(Oe*1.9),ft=h.h;h.h+=(yt-h.h)*is(3.6,Q),h.vh=(h.h-ft)/qn(Q,.001),h.fly=_r(1,h.fly+Q*3),h.loop=qn(0,(h.loop||0)-Q),h.happy-=Q,h.eat-=Q,h.chew-=Q,T.cap.visible&&(h.capT+=Q)>2&&Me();let Rt=e.s+h.run-e.run,qe=g(Rt)+h.o*Ae,Bt=h.vs,Ht=C?Hr(-(r.position.x-qe),-(r.position.z+Rt)):di(Bt)>2?Hr(-(d(Rt)*Bt+h.vo*1.2),Bt):h.yaw;h.yaw+=Hr(un(Ht-h.yaw),Qi(Ht-h.yaw))*is(6,Q);let dt=h.loop>0?Wi(1-h.loop/1.1):0,mt=h.kind%2?-2*Gi*dt:0,hn=h.kind%2?0:2*Gi*dt*(h.kind?1:-1),ci=-.42*(C?.2:1)+mt+Zn(h.vh*.012,-.2,.2);M.scale.setScalar(fe),M.visible=!0,M.position.set(qe,e.alt+h.h+(dt?3*un(dt*Gi):0),-Rt),M.rotation.set(0,h.yaw,0),h.out.set(-un(h.yaw),0,-Qi(h.yaw)),N.rotation.set(ci,0,hn-.45*Zn(h.vo/8,-1,1)*e.f),N.position.set(.95*un(N.rotation.z),.95*(1-Qi(ci)*Qi(N.rotation.z)),-.95*un(ci));let ve=null,Xe=26;if(P)for(let lt of o){if(lt.gone||lt.fly>=0||!u(lt)||lt.kind==="high")continue;let Gt=fc(a(lt)-Rt,(lt.o-h.o)*Ae);Gt<Xe&&(a(lt)-Rt)*e.f>-1&&(Xe=Gt,ve=lt)}let xe=.4*un(Oe*.9),Qe=.1;if(ve){let lt=Hr(-(c(ve)-qe),a(ve)-Rt)-h.yaw;xe=Hr(un(lt),Qi(lt))}T.step(Q,Oe,{fly:Wi(h.fly),speed:0,up:2,rise:Zn(h.vh*.3,-3,5),want:h.eat>0?.72:ve&&Xe<14?.5:h.chew>0?.3*di(un(h.chew*15)):0,look:[xe,Qe],steer:Zn(h.vo/9,-1,1)*e.f,eating:h.eat>0||!!ve&&Xe<9})==="flap"&&P&&l&&f.flap();let Lt=e.alt+h.h;s.visible=!0,s.position.set(qe+Ie/.6*1.41*Lt,.056,-Rt+De/.6*1.41*Lt),s.rotation.y=h.yaw,s.scale.setScalar(fe*1.2)}function He(Q,Oe){let{wide:nt,tot:Ae}=e.sky;h.leapt||(h.leapt={t:0,o:h.o,run:h.run,y:e.alt+h.h});let fe=h.leapt,ie=fe.t;fe.t+=Q;let l=Zn((fe.t-.05)/1.35,0,1);if(ie||f.squeak(2),l>=1){M.visible=s.visible=!1;return}h.run=Us(fe.run,S-.5,Wi(l*1.15)),h.o=Us(fe.o,0,Wi(l*1.15));let P=e.s+h.run-e.run;M.scale.setScalar(Ae),M.position.set(g(P)+h.o*nt,l<.5?Us(fe.y,fe.y+7,un(l*Gi)):Us(fe.y+7,e.high-2,((l-.5)/.5)**2),-P),M.rotation.set(0,Hr(fe.o*nt,qn(3,S-fe.run)),0),N.rotation.set(-2*Gi*Wi((l-.15)/.6),0,0),N.position.set(0,.95*(1-Qi(N.rotation.x)),-.95*un(N.rotation.x)),s.visible=!1,T.step(Q,Oe,{fly:1-Wi((l-.5)*3),speed:0,up:2,rise:2,want:.6})}let Ie=0,De=0;h.light=Q=>{Ie=-Q[0]*.6,De=-Q[2]*.6};let tt=[5.3,-.5],Fe=[4.6,3.9];function Me(){T.cap.visible=!1;let Q=I[0];T.cap.getWorldPosition(Q.m.position),Object.assign(Q,{t:0,k:.74}),Q.v.set(h.side*2.4,5.5,-e.speed*e.f*.9),Q.r.set(5,2,-4),Q.m.rotation.set(0,0,0),Q.m.visible=!0}function Ue(Q,Oe){if(Q.t>2.4){Q.m.visible=!1;return}Q.t+=Oe,Q.v.y-=15*Oe,Q.m.position.addScaledVector(Q.v,Oe),Q.m.position.y<.1&&Q.v.y<0&&(Q.m.position.y=.1,Q.v.set(Q.v.x*.6,-Q.v.y*.4,Q.v.z*.55),Q.r.multiplyScalar(.5)),Q.m.rotation.x+=Q.r.x*Oe,Q.m.rotation.y+=Q.r.y*Oe,Q.m.rotation.z+=Q.r.z*Oe,Q.m.scale.setScalar(Q.k*Zn((2.4-Q.t)*2.5,.001,1))}function ot(Q,Oe,nt){let Ae=h.hatch;h.hatch+=Q;let fe=h.hatch,ie=1.12,l=e.speed*e.f;h.run+=(l+Zn(5.5-nt,-3,3)*e.f)*Q;let P=e.s+h.run-e.run,C=g(P)+h.o,K=fe<0?40*fe*fe:0,_e=fe>0&&fe<.3?.7*un(fe/.3*Gi):0;Ae<0&&fe>=0&&(f.thud(),A.puffs(B.set(C,0,-P),5)),h.roll=(h.roll||0)-l*Q/.9;let oe=fe>.35?.22*un(fe*38):0;R.visible=!0,R.scale.setScalar(ie),R.rotation.set(0,d(P)*-1,oe);let me=.8*ie;if(R.rotation.x=fe<1?h.roll%(2*Gi):0,R.position.set(C,K+_e+me-me*Qi(R.rotation.x),-P-me*un(R.rotation.x)),M.visible=!1,s.visible=fe>-.1,s.position.set(C,.056,-P),s.scale.setScalar(.72),s.rotation.y=0,fe>1.25){R.visible=!1,h.hatch=-1,h.idle=h.player?0:99,h.vs=l,h.happy=1.2,h.vh=7.4,h.h=.1,h.air=.001,h.long=.87,h.kind=0,h.yaw=d(P)*-1;let ye=I[1];ye.m.position.set(C,.2,-P),Object.assign(ye,{t:0,k:ie}),ye.v.set(-h.side*1.6,3.2,-l*.7),ye.r.set(-3,1,3),ye.m.rotation.set(0,0,0),ye.m.visible=!0,T.cap.visible=!0,h.capT=0,f.crack(),f.squeak(0),A.burst(B.set(C,1.2,-P),12,5),A.count("hatch")}}function J(Q,Oe){h.leapt||(h.leapt={t:0,o:h.o,run:h.run});let nt=h.leapt,Ae=nt.t;nt.t+=Q;let fe=Zn((nt.t-.05)/.85,0,1);if(Ae||f.squeak(2),fe>=1){M.visible=s.visible=!1;return}let ie=Us(nt.run,S-.1,Wi(fe)),l=Us(nt.o,0,Wi(fe));h.run=ie,h.o=l;let P=e.s+ie-e.run;h.h=0;let C=fe<.55?(e.high+4.6)*un(fe/.55*Gi/2):Us(e.high+4.6,e.high+.4,((fe-.55)/.45)**2);M.position.set(g(P)+l,C,-P),M.rotation.set(0,Hr(-(0-nt.o),qn(.5,S-nt.run)),0),N.rotation.x=-2*Gi*Wi((fe-.15)/.7),N.position.set(0,.95*(1-Qi(N.rotation.x)),-.95*un(N.rotation.x)),s.visible=!1,T.step(Q,Oe,{speed:0,up:2,rise:2,want:.6,sit:h.kart})}return h}var mf=[287,252];function $_(n){let[e,t]=mf,i=new oa,s=new ms(17,e/t,10,80),r={uHeave:[0,0,0,0],uHills:[0,0]};return function({things:c,hide:a=[],list:u,set:y,turn:g=.86}){let d=Math.min(4,u.length),x=Math.ceil(u.length/d),w=new Ls(e*d,t*x,{samples:4,minFilter:Pi,magFilter:Pi});n.properties.get(w).__useRenderToTexture=!1;let A=c.map(Z=>[Z,Z.parent,Z.position.clone(),Z.quaternion.clone(),Z.visible]),f=a.map(Z=>[Z,Z.visible]),p={};for(let Z in r)p[Z]=ut[Z].value.clone(),ut[Z].value.set(...r[Z]);let _=ut.uSunDir.value.clone(),E=ut.uMist.value,S=ut.uStorm.value,T=ut.uSnow.value;ut.uSunDir.value.copy(kl),ut.uMist.value=ut.uStorm.value=ut.uSnow.value=0;for(let Z of c)i.add(Z),Z.position.set(0,0,0),Z.rotation.set(0,0,0),Z.visible=!0;for(let Z of a)Z.visible=!1;let v=Math.PI+g,m=.26,M=new he(-Math.sin(v)*Math.cos(m),Math.sin(m),Math.cos(v)*Math.cos(m)),N=new he(0,1,0).cross(M).normalize(),R=M.clone().cross(N),I=[9,-9,9,-9],B=new Jr,L=new he;i.updateMatrixWorld(!0),i.traverseVisible(Z=>{if(!(!Z.isMesh||Z.material.uniforms.uP)){Z.geometry.boundingBox||Z.geometry.computeBoundingBox(),B.copy(Z.geometry.boundingBox);for(let q=0;q<8;q++){L.set(q&1?B.max.x:B.min.x,q&2?B.max.y:B.min.y,q&4?B.max.z:B.min.z).applyMatrix4(Z.matrixWorld);let h=L.dot(N),le=L.dot(R);I[0]=Math.min(I[0],h),I[1]=Math.max(I[1],h),I[2]=Math.min(I[2],le),I[3]=Math.max(I[3],le)}}});let D=Math.max((I[1]-I[0])*t/e,I[3]-I[2])*1.06,z=D/2/Math.tan(8.5*Math.PI/180),W=N.clone().multiplyScalar((I[0]+I[1])/2).addScaledVector(R,(I[2]+I[3])/2);s.position.copy(W).addScaledVector(M,z),s.lookAt(W),s.near=z*.6,s.far=z*1.5,s.updateProjectionMatrix();let O=n.getClearColor(new hi),se=n.getClearAlpha(),U=n.autoClear,F=n.getRenderTarget();n.setClearColor(0,0),n.autoClear=!1,w.scissorTest=!0,u.forEach((Z,q)=>{y(Z);let h=q%d*e,le=Math.floor(q/d)*t;w.viewport.set(h,le,e,t),w.scissor.set(h,le,e,t),n.setRenderTarget(w),n.clear(),n.render(i,s)}),n.setRenderTarget(F),n.setClearColor(O,se),n.autoClear=U;for(let[Z,q,h,le,de]of A)q.add(Z),Z.position.copy(h),Z.quaternion.copy(le),Z.visible=de;for(let[Z,q]of f)Z.visible=q;for(let Z in p)ut[Z].value.copy(p[Z]);ut.uSunDir.value.copy(_),ut.uMist.value=E,ut.uStorm.value=S,ut.uSnow.value=T;let H=new Uint8Array(e*d*t*x*4);return n.readRenderTargetPixelsAsync(w,0,0,e*d,t*x,H).then(()=>(w.dispose(),u.map((Z,q)=>{let h=document.createElement("canvas");h.width=e,h.height=t;let le=h.getContext("2d"),de=le.createImageData(e,t),be=q%d*e,ee=Math.floor(q/d)*t,We=de.data;for(let it=0;it<t;it++)for(let $e=0;$e<e;$e++){let kt=((ee+t-1-it)*e*d+be+$e)*4,Vt=(it*e+$e)*4,vt=H[kt+3];if(!vt)continue;let Ut=255/vt;We[Vt]=H[kt]*Ut,We[Vt+1]=H[kt+1]*Ut,We[Vt+2]=H[kt+2]*Ut,We[Vt+3]=vt}return le.putImageData(de,0,0),h})))}}var HT=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],dc=(n,e)=>{let t=String(e);n.dataset.n!==t&&(n.dataset.n=t,n.setAttribute("aria-label",t),n.setAttribute("role","img"),n.replaceChildren(...[...t].map(i=>{let s=document.createElement("i"),r=HT[i];return s.className="digit",s.style.backgroundPosition=`${i*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var Cs=n=>document.getElementById(n),{sin:Fs,cos:Ip,PI:pc,min:Pp,max:J_,exp:K_,abs:Z_}=Math,V1=(n,e)=>1-K_(-n*e),Lp=["hat","hair","top","legs"],VT={hat:mr,hair:ru,top:Xl,legs:ou};function j_({kit:n,near:e,blob:t,ute:i,ride:s,pose:r,recolour:o,photos:c,portrait:a,shadow:u,toys:y,onDone:g,onCoins:d,worn:x}){let w=new oa,A=new ms(17,16/9,1,200),f=Cs("builder"),p=new wt(new Oi(2,2),new ns({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:ut.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));p.renderOrder=-10,p.frustumCulled=!1,w.add(p);let _=St({lump:.4,freq:.7,round:!0}),E=Vh(e,_),S=new wt(n.get("stand"),St({lump:.4,freq:.4,round:!0}));w.add(E.root,S);let T=new Oi(1,1);T.rotateX(-pc/2);let v=new wt(T,fi(t,.8));v.position.y=.012,v.renderOrder=-4,S.renderOrder=-8,w.add(v);let m=new Qu(3.7,40);m.rotateX(-pc/2);let M=new wt(m,fi(null,.8));M.renderOrder=-4,w.add(M);let N=()=>{let{map:Ie,half:De,cell:[tt,Fe,Me,Ue]}=u(),ot=m.attributes.position,J=D.zoom;M.material.uniforms.map.value=Ie;for(let Q=0;Q<ot.count;Q++)m.attributes.uv.setXY(Q,tt+Me*(ot.getX(Q)*J/De+1)/2,Fe+Ue*(ot.getZ(Q)*J/De+1)/2);m.attributes.uv.needsUpdate=!0},R=new he(0,-1,0),I=new he,B=new ei,L=new he,D={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,paint:"teal",turn:0,box:!1,back:!1,zoom:1,shot:""},z=(Ie,De)=>{let tt=document.createElement("div");tt.innerHTML=Ie;let Fe=tt.firstElementChild;return De.appendChild(Fe),Fe},W=Lp.flatMap((Ie,De)=>[-1,1].map(tt=>{let Fe=z(`<button class="arr r${De} ${tt<0?"l":""}" aria-label="${tt<0?"previous":"next"} ${Ie}"><img src="${f.dataset.arrow}" alt=""></button>`,f);return Fe.onclick=()=>kt(Ie,tt),Fe}));Lp.forEach((Ie,De)=>{let tt=z(`<img class="what r${De}" src="${f.dataset[Ie]}" alt="">`,f);tt.onclick=()=>kt(Ie,1)});let O=Array.from({length:12},(Ie,De)=>{let tt=z(`<button class="tile"><i></i><canvas width="${mf[0]}" height="${mf[1]}"></canvas><span></span></button>`,Cs("shelf"));return tt.onclick=()=>vt(De),tt}),U=["skin","tint","dye"].map(Ie=>{let De=Cs("pot-"+Ie);return De.onclick=()=>Ut(Ie),De}).map(Ie=>{let De=Ie.querySelector("canvas"),tt=De.getContext("2d"),Fe=new Image,Me="#fff",Ue=()=>{if(!Fe.naturalWidth)return;let[ot,J]=[De.width,De.height];tt.globalCompositeOperation="source-over",tt.clearRect(0,0,ot,J),tt.drawImage(Fe,0,0,ot,J),tt.globalCompositeOperation="multiply",tt.fillStyle=Me,tt.fillRect(0,0,ot,J),tt.globalCompositeOperation="destination-in",tt.drawImage(Fe,0,0,ot,J)};return Fe.onload=Ue,Fe.src=De.dataset.pot,ot=>{ot!==Me&&(Me=ot,Ue())}}),F=[0,1,2].map(Ie=>{let De=Cs("who"+Ie);return De.onclick=()=>{D.who!==Ie&&(de(),ee(Ie),eo())},De});Cs("done").onclick=()=>{de(),be(),g()},Cs("buy").onclick=He,Cs("tabpaint").onclick=()=>H(!1),Cs("tabtoys").onclick=()=>H(!0);let H=Ie=>{D.box!==Ie&&(de(),D.box=Ie,D.back=!1,eo(),it())},Z=Ie=>!Ie.price||_t.owned.includes(Ie.id),q=Ie=>cu.find(De=>De.id===Ie&&!Z(De)),h=()=>{let{id:Ie,like:De}=s().c;return Ie==="ute"?ar:[{id:cc},...ar.filter(tt=>tt.id!==De)]},le=()=>D.who===2?ar.find(Ie=>Ie.id===D.paint&&!Z(Ie)):D.look&&["hat","top","legs"].map(Ie=>q(D.look[Ie])).find(Boolean);function de(){if(D.who===2){let{id:Ie}=s();le()&&(D.paint=uu(Ie)),t_(Ie,D.paint),o(D.paint)}else if(D.look){for(let Ie of["hat","top","legs"])q(D.look[Ie])&&(D.look[Ie]=D.before[Ie]);_t.looks[D.who]=D.look}}let be=()=>Zl();function ee(Ie){D.who=Ie,D.paint=uu(s().id),D.back=!1,Ie<2?(D.look={..._t.looks[Ie]},D.before={...D.look},E.wear(D.look)):(D.look=null,o(D.paint)),E.root.visible=Ie<2,i.visible=Ie===2,D.pop=0,f.classList.toggle("car",Ie===2),F.forEach((De,tt)=>De.classList.toggle("on",tt===Ie)),it()}let We=()=>{let{id:Ie}=s();if(Ie==="ute"||D.shot===Ie)return;D.shot=Ie;let De=h().map(tt=>tt.id);O.forEach(tt=>tt.children[1].getContext("2d").clearRect(0,0,...mf)),c(De).then(tt=>{D.shot===Ie&&tt.forEach((Fe,Me)=>O[Me].children[1].getContext("2d").drawImage(Fe,0,0))},()=>{D.shot=""})};function it(){let Ie=D.who===2&&!D.box&&s().id!=="ute",De=D.who===2?h():cu,tt=le(),Fe=D.who===2&&D.box;if(Cs("tabpaint").classList.toggle("on",!D.box),Cs("tabtoys").classList.toggle("on",D.box),a(Cs("who2").lastChild,s().id,D.who===2?D.paint:void 0),Ie&&We(),O.forEach((Me,Ue)=>{if(Me.classList.toggle("snap",Ie),Me.classList.toggle("toy",Fe),Me.classList.toggle("shut",Fe&&!_t.won.includes(Nr[Ue].id)),Fe){let{id:Oe}=Nr[Ue],nt=_t.won.includes(Oe),Ae=nt?Ue:12;Me.firstChild.style.backgroundPosition=`${Ae%7*100/6}% ${Math.floor(Ae/7)*100}%, center`,Me.classList.toggle("on",nt&&x().includes(Oe)),Me.lastChild.textContent="",delete Me.lastChild.dataset.n,Me.setAttribute("aria-label",nt?Oe:"a present still to win");return}let ot=De[Ue],J=Ue+(D.who===2?12:0),Q=D.who===2?D.paint===ot.id:Lp.every(Oe=>Oe==="hair"||D.look[Oe]===ot.wear[Oe]);Me.firstChild.style.backgroundPosition=Ie?"":`${J%6*20}% ${Math.floor(J/6)*100/3}%`,Me.classList.toggle("on",Q),Z(ot)?(Me.lastChild.textContent="",delete Me.lastChild.dataset.n):dc(Me.lastChild,ot.price),Me.setAttribute("aria-label",ot.id)}),D.look){let Me=Xl[D.look.top],Ue=sr[Object.keys(Me.dye)[0]];[lu[D.look.skin],ql[D.look.tint],Yl[D.look.dye]||Ue].forEach((ot,J)=>U[J](ot))}Cs("buy").style.display=tt?"":"none",tt&&(dc(Cs("cost2"),tt.price),Cs("buy").classList.toggle("poor",_t.coins<tt.price)),dc(Cs("jar"),_t.coins),Cs("heap2").style.transform=`translateY(${(100-96*Pp(1,_t.coins/Jl)**.9).toFixed(1)}%)`}let $e=()=>{D.look?E.wear(D.look):o(D.paint),D.pop=0,it()};function kt(Ie,De){{let tt=Object.keys(VT[Ie]).filter(Me=>!q(Me)),Fe=tt.indexOf(D.look[Ie]);D.look[Ie]=tt[(Fe+De+tt.length)%tt.length]}D.air=Ie==="hair"?4:0,va(),$e()}let Vt=["dog","flag","balloons","pinwheel","rockets","flowers"];function vt(Ie){if(D.who===2&&D.box){let{id:De}=Nr[Ie];if(!_t.won.includes(De)){_s();let Fe=O[Ie];Fe.classList.remove("no"),Fe.offsetWidth,Fe.classList.add("no");return}let tt=x().indexOf(De);for(let Fe of new Set([_t.toys,x()])){let Me=Fe.indexOf(De);tt<0&&Me<0?Fe.push(De):tt>=0&&Me>=0&&Fe.splice(Me,1)}y.show(x()),D.back=Vt.includes(De),tt<0?(y.pop(De),Ts()):va(),Zl(),D.pop=0,it();return}if(D.who===2){let De=h()[Ie];if(D.paint===De.id&&!Z(De))return He();D.paint=De.id}else{let De=cu[Ie];if(!Z(De)&&Lp.every(tt=>tt==="hair"||D.look[tt]===De.wear[tt]))return He();Object.assign(D.look,De.wear,{dye:Ie?0:D.look.dye})}D.air=0,jl(),$e()}function Ut(Ie){let De={skin:lu,tint:ql,dye:Yl}[Ie].length;D.air=Ie==="tint"?4:0,Ie==="tint"&&D.look.hair==="bald"?D.look.hair="short":D.look[Ie]=(D.look[Ie]+1)%De,jl(),$e()}function He(){let Ie=le();if(!Ie)return;let De=tt=>{tt.classList.remove("no"),tt.offsetWidth,tt.classList.add("no")};if(_t.coins<Ie.price){Vo(),De(Cs("buy")),De(Cs("jar").parentNode);return}_t.coins-=Ie.price,_t.owned.push(Ie.id),d(),Kh(Pp(8,Ie.price)),Ho(),D.party=2.2,D.pop=0,de(),Zl(),it()}return{S:D,scene:w,camera:A,redress(){D.look&&E.wear(D.look)},open(Ie=0){D.on=!0,Ie===2&&(D.box=!1),D.zoom=s().c.zoom||1,N(),D.t=0,D.air=D.up=0,D.home=i.parent,w.add(i),i.matrixAutoUpdate=!0,i.position.set(0,0,0),i.rotation.set(0,0,0),i.scale.set(1,1,1);for(let De of i.children)De.position.z=0,De.rotation.x=0;document.body.classList.add("build"),ee(Ie)},close(){D.on=!1,D.home.add(i),i.visible=!0,document.body.classList.remove("build")},step(Ie){D.t+=Ie,D.pop+=Ie,D.party=J_(0,D.party-Ie);let De=D.t,tt=D.who===2,Fe=innerHeight,Me=Pp(Fe/100,innerWidth/178),Ue=tt?D.zoom:1,ot=tt?8.4*Ue:3.3,J=tt?28.7*Ue:11.3;ut.uTime.value=De;let Q=D.pop<.55?Fs(D.pop/.55*pc):0,Oe=D.pop<.9?.1*Fs(D.pop*16)*K_(-D.pop*4):0;if(tt)i.position.y=.22*Q+(D.party>0?.2*Z_(Fs(De*9)):0),i.scale.set(1-Oe*.3,1+Oe*.7,1-Oe*.3),D.turn+=((D.back?1.75:0)-D.turn)*V1(3.5,Ie),r(Ie,De,D.party>0),y.step(Ie,De,3,0,.6*Fs(De*.8));else{let oe=Pp(1,D.pop/.75),me=(1-(1-oe)*(1-oe))*pc*2,ye=D.party>0;E.root.rotation.y=pc+.35+.42*Fs(De*.6)+(D.pop<.75?me:0),E.root.position.y=.24*Q+(ye?.18*Z_(Fs(De*9)):0),E.root.scale.set(1-Oe*.5,1+Oe,1-Oe*.5),E.head.rotation.set(0,.1*Fs(De*.9),.05*Fs(De*1.7)),E.legs.rotation.y=0,E.sway(De,3+4*Q),D.air=J_(0,D.air-Ie),D.up+=((D.air>0?1:0)-D.up)*V1(D.air>0?9:12,Ie),!D.air&&D.up<.02&&(D.up=0),E.air(D.up,De),E.arms.forEach((ne,Te)=>{let re=Te?1:-1;ye||D.pop<.5?I.set(re*(.6+.2*Fs(De*16)),1,.1):Te&&De%9<1.6?I.set(.7+.3*Fs(De*9),1,-.15):I.set(re*.62,-.8+.05*Fs(De*2.2),-.05),B.setFromUnitVectors(R,I.normalize()),ne.quaternion.slerp(B,V1(12,Ie))})}let nt=tt?3.75*Ue:.86;S.scale.set(nt,tt?1.6:1,nt),M.scale.set(Ue,1,Ue),v.scale.set(1.35,1,1.35),v.position.y=.014,v.visible=!tt,M.visible=tt,M.position.set(-Bn[0]*i.position.y*.6,.03,-Bn[2]*i.position.y*.6);let Ae=tt?pc+.8+D.turn+(.55-.1*D.turn)*Fs(De*.45):.35,fe=43.5/100*ot,ie=tt?.3:.12,l=Ip(Ae),P=tt?Fs(Ae):-Fs(Ae),C=tt?-Fs(Ae):Fs(Ae),K=Ip(Ae),_e=tt?1.75*Ue:1.3;A.aspect=innerWidth/Fe,A.fov=2*Math.atan(ot/2*(Fe/(100*Me))/J)*180/pc,A.near=J*.7,A.far=J*1.5,A.updateProjectionMatrix(),p.material.uniforms.a.value=A.aspect,L.set(l*fe,_e,P*fe),A.position.set(L.x+C*J*Ip(ie),_e+Fs(ie)*J,L.z+K*J*Ip(ie)),A.lookAt(L)}}}var{min:AI,max:WT,sin:gf,cos:Q_,random:Ca}=Math,GT=n=>n<0?0:n>1?1:n,Dp=n=>(n=GT(n),n*n*(3-2*n)),Qs=(...n)=>new he(...n),e2={uSunC:Qs(.56,.52,.54),uSkyC:Qs(.46,.48,.58),uGndC:Qs(.36,.25,.22),uRimC:Qs(.34,.33,.42),uFogC:ha("#ad948f")},W1={uSunC:Qs(.5,.46,.45),uSkyC:Qs(.6,.59,.62),uGndC:Qs(.46,.39,.36),uRimC:Qs(.4,.38,.4),uFogC:ha("#dccdbb")},qT={uSunC:Qs(.88,.88,.92),uSkyC:Qs(.56,.62,.76),uGndC:Qs(.46,.5,.6),uRimC:Qs(.7,.76,.95),uFogC:ha("#e3e8ef")},t2=Xs[0].light,XT=W1.uFogC,n2=40;function Eu(n,e,t,i="vec3(0.055, 0.21, 0.44)",s="vec3(0.13, 0.36, 0.58)"){let r=jt(n),o=new rh;o.index=r.index,o.setAttribute("position",r.attributes.position),o.setAttribute("nrm",r.attributes.nrm),o.instanceCount=e;let c=new Float32Array(e*4),a=11;for(let y=0;y<c.length;y++)a=a*16807%2147483647,c[y]=y%4===3?((y-3)/4+.5)/e:a/2147483647;o.setAttribute("seed",new El(c,4));let u=new wt(o,new ns({uniforms:{uTime:ut.uTime,uL:ut.uL,uSunC:ut.uSunC,uSkyC:ut.uSkyC,uGndC:ut.uGndC,uFogC:ut.uFogC,uDent:ut.uDent,uBend:ut.uBend,uHeave:ut.uHeave,uHills:ut.uHills,uHigh:ut.uHigh,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain, uHigh; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${V0}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${n2}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(${i}, ${s}, shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return u.frustumCulled=!1,u.visible=!1,u}function i2({scene:n,M:e,world:t,camera:i}){let s=(q,h,le,de)=>`float big = fract(seed.x * 53.0); vec2 q = ${q===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${q}.0 - cameraPosition.x, ${q}.0) - ${q/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${h}.0 - uTime * (14.0 + 5.0 * big), ${h}.0);
    float k = smoothstep(${le}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${de}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y + uHigh, q.y) + p * k;`,r=Eu(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=Eu(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),c=Eu(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${n2}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),a=(q,h,le)=>`float big = fract(seed.x * 53.0); vec2 q = ${q===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${q}.0 - cameraPosition.x, ${q}.0) - ${q/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float high = ${q===40?"15.0":"30.0"}, y = mod(seed.y * high - uTime * (1.7 + 1.1 * big), high), a = uTime * (0.7 + 0.5 * big) + seed.y * 40.0;
    float k = smoothstep(${h}, distance(q, cameraPosition.xz)) * (0.7 + 0.6 * big) * ${le}; vec3 p = position * vec3(0.17, 0.15, 0.17); mat2 spin = turn(a * 0.8), tip = turn(seed.x * 30.0 + a * 0.5); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + 0.7 * sin(a), y + uHigh, q.y + 0.6 * cos(a * 0.8)) + p * k;`,u=new eh(.55).attributes.position,y={n:u.count,pos:u.array,nrm:Int8Array.from({length:u.count*4},(q,h)=>h%4===3?127:u.array[(h>>2)*3+h%4]*254),col:new Uint8Array(u.count*4).fill(255),idx:Uint16Array.from({length:u.count},(q,h)=>h)},g=["vec3(0.74, 0.80, 0.92)","vec3(0.94, 0.96, 1.0)"],d=[Eu(e.crumbFar,200,a(40,"2.0, 5.0","1.0"),...g),Eu(y,420,a(120,"28.0, 40.0","1.2"),...g)],x=Eu(e.jungleLeafDot,34,"vec2 q = around(vec2(seed.x * 40.0 + uTime * (4.5 + 3.0 * seed.y), seed.z * 40.0 + uTime * 2.2)); float a = uTime * (2.4 + 2.0 * seed.y) + seed.x * 40.0, y = 0.5 + 3.6 * seed.y + 0.7 * sin(a * 0.6); vec3 p = position * (0.17 + 0.10 * fract(seed.x * 31.0)) * smoothstep(3.0, 7.0, distance(q, cameraPosition.xz)); mat2 spin = turn(a), tip = turn(a * 0.7 + seed.z * 9.0); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x, y + uHigh, q.y) + p;","vec3(0.90, 0.28, 0.46)","vec3(1.0, 0.80, 0.36)"),w=new Nt,A=St({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),f=[],p=7,_=()=>(p=p*16807%2147483647)/2147483647;for(let[q,h,le,de]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let be=-1.75+_()*.1;be<1.75;be+=de*(.85+.3*_())){let ee=q+_()*14,We=h+(_()-.5)*5;f.push({m:e[_()<.5?"cloud1Far":"cloud2Far"],x:gf(be)*ee,y:We,z:-Q_(be)*ee,s:le*(.85+.4*_()),r:-be+(_()-.5)*.5,tint:.8+_()*.2})}let E=new wt(jt(Vi(f)),A);E.frustumCulled=!1;let S={uDown:{value:0}},T=["bolt1","bolt2"].map(q=>new wt(jt(e[q]),new ns({uniforms:S,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),v=[r,o,c],m=new Nt;m.add(...T),m.visible=!1,w.add(E,m),w.visible=!1,n.add(...v,...d,x,w);for(let q of[...d,x])q.renderOrder=8;for(let q of T)q.frustumCulled=!1;T.forEach(q=>{q.renderOrder=-8.4}),E.renderOrder=-8.3,c.renderOrder=-2,r.renderOrder=o.renderOrder=8;let M=12,N=6,R=St({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),I=new as(jt(e.cloud1Far),R,M);I.frustumCulled=!1,I.visible=!1,n.add(I);let B=new zn,L=Qs(),D=Qs(),z=new ei,W=Qs(0,1,0),O=(q,h)=>{let le=gf(q*127.1+h*311.7)*43758.5;return le-Math.floor(le)},se=q=>{let h=Math.floor(-i.position.z/N)-1;for(let le=0;le<M;le++){let de=h+le,be=(de%80+80)%80,ee=de%2?1:-1,We=de*N,it=ee*(11+9*O(be,1))+1.8*gf(q*.16+be),$e=.22+.13*O(be,2);I.setMatrixAt(le,B.compose(L.set(Mn(We)+it,$e*3.1+.2*gf(q*.3+be*2)+Rg(Mn(We)+it,-We,i.position),-We),z.setFromAxisAngle(W,O(be,3)*6.28),D.set($e*1.15,$e*1.45,$e*1.5)))}I.instanceMatrix.needsUpdate=!0},U=Qs(),F={kind:"sun",cloud:0,wet:0,mist:0,snow:0,wind:0,place:0,next:0,flash:9,boom:0},H=(q,h,le,de=0)=>{for(let We in e2)ut[We].value.lerpVectors(t2[We],e2[We],q),de&&ut[We].value.lerp(W1[We],de),F.snow&&ut[We].value.lerp(qT[We],F.snow);ut.uMist.value=de,ut.uSkyC.value.addScalar(h*.3),ut.uSunC.value.addScalar(h*.16),ut.uStorm.value=q,ut.uFlash.value=h,ut.uShade.value=(1-.55*q)*(1-.45*de),ut.uWet.value=le,A.uniforms.uGlow.value=.03+.22*h;let be=1-.3*le;t.ground.uniforms.uTint.value.set(be,be*.99,1-.24*le);let ee=1-.5*q;t.clouds.uniforms.uTint.value.set(ee,ee,ee*1.04)},Z=q=>{F.kind=q,F.mist=q==="fog"?1:0,F.wet=q==="rain"||q==="storm"?1:0,F.cloud=F.wet?q==="storm"?1:.78:0,F.snow=q==="snow"?1:0,F.wind=q==="wind"?1:0,ut.uSnow.value=F.snow,ut.uSky.value=F.snow&&Xs[F.place].snow||Xs[F.place].sky,t.snowy(F.snow>0),F.next=3,F.flash=9,F.boom=0,t.rainy(F.wet>0),t.foggy(F.mist>0)};return{S:F,plan(q){if(!q)return Z("sun");let h=ee=>_t[ee]>0?(_t[ee]--,!1):!0,le=h("dry"),de=h("mist");F.place===3&&h("snow")?(_t.snow=e_(),Z("snow")):de?(_t.mist=Jg(),Z("fog")):le?(_t.dry=Ca()<.5?4:5,Z(Ca()<.55?"rain":"storm")):F.place===3&&Ca()<.22?Z("wind"):Z("sun"),Bo()},go(q){F.place=q,t2=Xs[q].light,W1.uFogC=Xs[q].mist||XT,ut.uSky.value=Xs[q].sky},force:Z,clear(){let q=F.snow;F.snow=0,H(0,0,0),F.snow=q,fu(0)},step(q){if(F.flash+=q,F.kind==="storm"&&(F.next-=q)<=0){F.next=8+Ca()*7,F.flash=0,F.boom=.9+Ca()*.9,i.getWorldDirection(U);let ee=Math.atan2(U.x,-U.z)+(Ca()-.5)*.75,We=36,it=176,$e=We*(1.15+Ca()*.3),kt=Ca()<.5;m.position.set(gf(ee)*it,-.075*it,-Q_(ee)*it),m.rotation.y=-ee,m.scale.set(Ca()<.5?-$e:$e,We+.075*it-1,$e),T.forEach((Vt,vt)=>{Vt.visible=vt===0===kt})}F.boom>0&&(F.boom-=q)<=0&&Qg(.9);let h=F.flash,le=h<.12?Dp(h/.12):Math.exp(-(h-.12)*4.2);S.uDown.value=Dp(h/.13)*(h<.5?1.1:WT(0,1.1*(1-Dp((h-.5)/.3)))),H(Dp(F.cloud),h<2?le:0,F.wet,F.mist),I.visible=F.mist>0,F.mist&&se(ut.uTime.value);let de=F.wet>0,be=F.kind==="storm"?1:de?.7:0;for(let ee of v)ee.visible=de,ee.material.uniforms.uRain.value=be;fu(be);for(let ee of d)ee.visible=F.snow>0;x.visible=F.wind>0,w.visible=de,de&&w.position.set(i.position.x,ut.uHigh.value?ut.uHigh.value-34:0,i.position.z),m.visible=h<1.6},get wet(){return F.wet},get slip(){return F.wet||F.snow*.6},showAll(q){for(let h of[...v,...d,x,I,w,m,...T])h.visible=q}}}var s2=[.36,.15,.27],nn=n=>document.getElementById(n),r2=n=>window.ASSETS&&window.ASSETS[n]||`${n}?v=${39}`,{min:Ii,max:xn,abs:Jt,sin:Xt,cos:ws,exp:gc,atan2:hl,floor:no,PI:Ti,hypot:mc,random:Li}=Math,Xn=(n,e,t)=>n<e?e:n>t?t:n,Fn=(n,e,t)=>n+(e-n)*t,Is=(n,e)=>1-gc(-n*e),br=(n=0,e=0,t=0)=>new he(n,e,t),G1=n=>{nn("problem").textContent||(nn("problem").textContent=`problem: ${n} \xB7 v${39}`)};window.addEventListener("error",n=>G1(n.message));window.addEventListener("unhandledrejection",n=>G1(n.reason&&n.reason.message||n.reason));async function YT(){let n=nn("view"),e;try{e=new N0({canvas:n,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{nn("loading").classList.add("no"),nn("stats").textContent=`no 3D \xB7 v${39} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=Sl,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new oa,i=new ms(46,16/9,.5,700);ut.uTex.value=xv(),ut.uDent.value=vv(),ut.uBend.value=H0;let s=async b=>{if(window.ASSETS){if(!window.ASSETS[b])throw new Error(b);return Uint8Array.from(atob(window.ASSETS[b].split(",")[1]),V=>V.charCodeAt(0)).buffer}for(let V=1;;V++){let Y=new AbortController,Se=0,ue=()=>{clearTimeout(Se),Se=setTimeout(()=>Y.abort(),3e4)};try{ue();let ge=await fetch(r2(b),{signal:Y.signal});if(!ge.ok)throw new Error(ge.status);let at=ge.body.getReader(),ct=[];for(;;){let{done:gt,value:Ot}=await at.read();if(gt)break;ue(),ct.push(Ot)}return await new Blob(ct).arrayBuffer()}catch(ge){if(V===3)throw new Error(`${b} didn't arrive (${ge.message})`)}finally{clearTimeout(Se)}await new Promise(ge=>{setTimeout(ge,V*1e3)})}},r=async b=>Rh(await s(b)),o=async b=>{let V=URL.createObjectURL(new Blob([await s(b)],{type:"image/png"}));try{return await new ih().loadAsync(V)}catch{throw new Error(`${b} can't be read`)}finally{URL.revokeObjectURL(V)}},[c,a,u,y,g,d,x,w,A]=await Promise.all([r("models.bin"),r("garden.bin"),r("jungle.bin"),r("farm.bin"),o("shadows.png"),o("shadows2.png"),o("shadows3.png"),o("shadows4.png"),o("shadows5.png")]),f={...c,...a,...u,...y},p={};for(let b of["coin","coinFar","puff","loon"])p[b]=jt(f[b]);let _=$g(f);for(let b of $l)p[b]=_.get(b);let E=[Pv(t,f,g),Bv(t,f,x),Wv(t,f,w),Jv(t,f,A)],S=E[0];t.onBeforeRender=(b,V,Y)=>{var Se;return(Se=S.focus)==null?void 0:Se.call(S,Y)},t.add(Mv());let T=i2({scene:t,M:f,camera:i,world:{get ground(){return S.ground},get clouds(){return S.clouds},rainy:b=>S.rainy(b),foggy:b=>S.foggy(b),snowy:b=>{S.snowy&&S.snowy(b)}}}),v=St({lump:.45,freq:.36,round:!0}),m=St({lump:.4,freq:.7,round:!0,rider:!0}),M=new Nt;M.name="ute",t.add(M);let N=Kv(_,f),R=jv();R.set(_t.ute);let I=[["panels","front"],["tray","back"]].map((b,V)=>{let Y=new Nt,Se=new Nt;return Se.add(new wt(N[b[0]],R.mats[V]),new wt(N[b[1]],v)),Y.add(Se),M.add(Y),{g:Y,shell:Se}}),B=I[1].shell,L=F0.map(([b,V,Y],Se)=>{let ue=new Nt,ge=new wt(_.get("wheel"),m);return ue.position.set(b,V,Y),ue.add(ge),I[Se<2?0:1].g.add(ue),{hub:ue,w:ge,x:b,y:V,z:Y,up:0}}),D={y:0,pitch:0,roll:0},z=(b,V,Y)=>{let Se=0;for(let ue of[-.24,0,.24,Y])for(let ge of[-.11,.11])Se=xn(Se,S.under.at(ue-V,b+ge-Mn(ue-V))-(Jt(ue)===.24?.05:0));return Se},W=[[-.8,-1.3],[.8,-1.3],[-.8,1.3],[.8,1.3]].map(([b,V])=>({x:b,y:0,z:V,up:0})),O=new zn,se=new zn,U=new ei,F=new he(0,1,0),H=b=>{if(M.matrixAutoUpdate=!b||!b.flat,M.matrixAutoUpdate)return;let{x:V,y:Y,z:Se}=M.position,ue=b.flat,ge=1.1,at=ue*(qs(V+ge,Se)-qs(V-ge,Se))/(2*ge),ct=ue*(qs(V,Se+ge)-qs(V,Se-ge))/(2*ge);M.updateMatrix(),U.setFromUnitVectors(F,jo.copy(F).lerp(b.lean,ue).normalize()),O.makeRotationFromQuaternion(U),M.matrix.setPosition(0,0,0).premultiply(O).premultiply(se.set(1,0,0,0,-at,1,-ct,0,0,0,1,0,0,0,0,1)).setPosition(V,Y,Se),M.matrixWorldNeedsUpdate=!0},Z=(b,V,Y,Se,ue)=>{let ge=Ue.wheels.length?Ue.wheels:W,at=ws(Y),ct=Xt(Y),gt=l.speed*.045*(ws(l.spin)<0?-1:1);for(let Mi of ge){let Lu=Se*z(b+Mi.x*at+Mi.z*ct,V-Mi.x*ct+Mi.z*at,gt);Mi.up+=(Lu-Mi.up)*Is(Lu>Mi.up?30:12,ue)}let Ot=0,kn=0,Ai=0,Tn=0,Ri=0,cn=0;for(let Mi of ge)Ot+=Mi.up/ge.length,kn+=Mi.z/ge.length,Ai+=Mi.x*Mi.up,Tn+=Mi.x*Mi.x;for(let Mi of ge)Ri+=(Mi.z-kn)*Mi.up,cn+=(Mi.z-kn)**2;let bi=Tn?Ai/Tn:0,hr=Ri/cn,Da=Ot-kn*hr;if(D.y=Da,D.roll=.6*bi,D.pitch=-.6*hr,Ue.wheels.length)for(let Mi of ge)Mi.hub.position.y=Mi.y+Xn(Mi.up-Da-.6*(bi*Mi.x+hr*Mi.z),-.14,.14)},q=null,h=!1,le={get:(b,V)=>(h&&q?q:_).get(b,V)},de=Vh(le,m),{root:be,chest:ee,head:We,arms:it}=de;be.position.set(...Uo),B.add(be);let $e=[.74,.7,.72],kt=St({lump:.4,freq:.7,round:!0,tint:$e,rider:!0}),Vt=Vh(_,kt,{seated:!0}),vt=P_(_,f,[I[0].shell,B]),Ut=W_(_);M.add(Ut.root);let He=z_({kit:_,M:f,ute:M,scene:t,fetchFile:s}),Ie={id:"ute",c:tl("ute"),halves:I,wheels:L,mate:Uo,driver:[.44,.85,-.5],mateIn:B,driverIn:I[0].shell,coat:R,small:.82,dim:!0,front:2.8,back:2.8,perch:[0,1.42,-1.75],fleece:null},De={id:"dino",c:tl("dino"),halves:[],wheels:[],mate:pf.mate,driver:pf.driver,mateIn:Ut.deck,driverIn:Ut.deck,coat:Ut.coat,small:1,dim:!1,front:3,back:3,perch:[0,3,1.6],fleece:null,head:Ut.head,seatFor:b=>b==="head"?Ut.head:Ut.deck,surface:b=>b==="head"?f.dinoHead:De.hide||=Ut.hide(f)};De.fleece=new wt(Sp(f,Ut.hide(f),{low:1.5,n:60,size:1.35,keep:[pf.mate,pf.driver,[0,2.7,.3,1]]}),m),De.fleece.frustumCulled=De.fleece.visible=!1,Ut.deck.add(De.fleece);let tt=b=>b==="dino"?Promise.resolve(De):b==="ute"?Promise.resolve(Ie):He.load(b),Fe=b=>b==="dino"?De:He.made[b]||Ie,Me,Ue=Ie,ot=Uo,J=!1,Q=()=>l.mode==="title"?_t.toys:l.toys,Oe=()=>{},nt=b=>{let V=(ar.find(Y=>Y.id===b)||ar[0]).c;Ut.colour([1,3,5].map(Y=>parseInt((b==="rainbow"?"#f07db0":V).slice(Y,Y+2),16)))},Ae=(b=uu(Ue.id))=>{Ue.coat.set(b),b===cc&&(b=_t.ute),R.set(b),nt(b===Ut.coat.id?b==="yellow"?"red":"yellow":b)},fe=b=>{let V=b.c;Oe(),Ue.fleece&&(Ue.fleece.visible=!1),Ue=b,l.car=b.id,l.whole=b.c.cut===void 0,l.reach=[b.front+.6,b.back+.4],l.body=[b.front+(V.walks&&b!==De?1:V.nose||0),b.back,b.wide||1.25],l.perch=b.perch,vt.fit(b),J=b!==Ie;let Y=b.c,Se=b.dim??Y.dim;I.forEach(ue=>{ue.g.visible=!J}),Ut.root.visible=b===De;for(let ue in He.made)He.made[ue].root.visible=He.made[ue]===b;b.shadow&&He.dress(b),Ae(),ot=b.mate,b.mateIn.add(be),b.driverIn.add(Vt.root),be.position.set(...ot),Vt.root.position.set(...b.driver),Vt.root.scale.setScalar(b.small??Y.small),kt.uniforms.uTint.value.set(...Se?$e:[1,1,1]),Vt.open=!Se,Vt.astride(Y.legs?Y.legs:null),Vt.look&&Vt.wear(Vt.look)},ie=()=>l.place===3?go:rr,l={stage:"go",run:20,hat:null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},toys:[],mode:"title",s:20,o:0,vo:0,skid:0,drift:0,place:0,nose:0,tilt:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,grab:0,party:0,view:0,time:0,camYaw:Ys(20),puffT:0,face:.5,fly:null,f:1,turn:0,spin:0,look:0,from0:0,swing:1,tapped:-9,whirl:0,quake:0,high:0,brace:!1,five:0,bump:0,asked:0,roam:0,slew:0,bang:0,bangWay:1,squeal:0,facing:0,siren:0,sky:null,left:1,alt:0,zoom:1,roll:1};fe(Ie);let P=b=>{if(b=b&&!!q,b!==h){h=b;for(let V of $l)p[V]=le.get(V);p.mine=Q0(le,_t.looks[0]),de.wear(_t.looks[0]),Me=void 0}},C=()=>{p.mine=Q0(le,_t.looks[0]),de.wear(_t.looks[0]),Vt.wear(_t.looks[1]),Vt.arms.forEach((b,V)=>{let Y=V?1:-1;b.quaternion.setFromUnitVectors(br(0,-1,0),br(-Y*.06,-.16,-1).normalize())}),Ae(),vt.show(Q()),Me=void 0};C();let K=(()=>{let b=new Oi(Xa.ute*2,Xa.ute*2,5,5);b.rotateX(-Ti/2);let V=b.attributes.uv;for(let Se=0;Se<V.count;Se++)V.setXY(Se,V.getX(Se)/4,.75+V.getY(Se)/4);let Y=new wt(b,fi(g,.66));return Y.position.y=.055,Y.renderOrder=-3,Y.material.depthTest=!1,Y.frustumCulled=!1,t.add(Y),Y})(),[_e,oe,me]=["ride","robot","baby"].map(b=>{let V=Ya[b],Y=new Oi(V*2,V*2,5,5),Se=Object.keys(Ya).indexOf(b),ue=Y.attributes.uv;Y.rotateX(-Ti/2);for(let at=0;at<ue.count;at++)ue.setXY(at,(Se%4+ue.getX(at))/4,(1-no(Se/4)+ue.getY(at))/2);let ge=new wt(Y,fi(d,.66));return ge.position.y=.055,ge.renderOrder=-3,ge.material.depthTest=!1,ge.frustumCulled=!1,ge.visible=!1,t.add(ge),ge}),ye=new wt(jt(f.woolly),m);ye.visible=!1,ye.t=9,I[0].shell.add(ye),Ie.fleece=ye;let ne=new wt(_.get("gift"),m);ne.visible=!1,M.add(ne);let Te=b_(_,f,R,v,m),re={k:0,to:0,left:0,wind:1,rate:1,show:-1,clicks:0,spin:0,dash:0,quake:0,five:0,fiveT:0,face:0,wiggle:0,up:!1};M.add(Te.root),l.bot=re,Object.defineProperty(l,"tall",{get:()=>Ue===De||re.k>.5});let st=new wt(_.get("key"),m);st.position.set(...vp),st.scale.setScalar(_p),st.visible=!1,B.add(st);let $=new wt(st.geometry,m);$.visible=!1,$.frustumCulled=!1,t.add($);let ke=b=>{if(b!==re.up&&(re.up=b,Te.root.visible=b,I.forEach(V=>{V.g.visible=!b}),(b?Te.torso:B).add(be),(b?Te.torso:I[0].shell).add(Vt.root),ot=b?Te.seat:Uo,be.position.set(...ot),Vt.root.position.set(.44,b?.32:.85,b?-.2:-.5),!b)){vt.show(Q());for(let V of Q())vt.pop(V)}};Oe=()=>{re.k=re.to=re.dash=re.face=0,re.show=-1,$.visible=!1,ke(!1)};for(let b of[M])b.traverse(V=>{V.frustumCulled=!1});let Je=14,rt=64,yt=56,ft=40,Rt=56,qe=(b,V,Y)=>{let Se=new as(b,V,Y);return Se.frustumCulled=!1,Se.instanceMatrix.setUsage(Il),t.add(Se),Se},Bt=qe(p.coin,St({lump:.5,freq:.62,glow:.07,rider:!0}),rt),Ht=qe(p.coinFar,Bt.material,rt),dt=qe(jt(f.coinTiny),Bt.material,rt),mt=St({lump:.4,freq:.4,round:!0,rider:!0}),hn=["loon","loonFar"].flatMap(b=>[null,[150,104,214],[84,156,226]].map(V=>qe(_.get(b,V?{pink:V}:void 0),mt,6))),ci=qe(p.puff,St({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),yt),ve=qe(jt(f.crumb),St({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12,rider:!0}),ft),Xe=(()=>{let V=new Uint8Array(4096);for(let Se=0;Se<1024;Se++){let ue=mc(Se%32-15.5,no(Se/32)-15.5)/15.5;V[Se*4]=255*Xn(1-ue,0,1)**1.3*1,V[Se*4+3]=255}let Y=new Ar(V,32,32);return Y.magFilter=Y.minFilter=Ji,Y.needsUpdate=!0,Y})(),xe=new Oi(1,1);xe.rotateX(-Ti/2);let Qe=qe(xe,fi(Xe,.7),rt);Qe.position.y=.07,Qe.renderOrder=-3,Qe.material.depthTest=!1;let Lt=qe(jt(f.crumb),St({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),Rt),lt=[],Gt=[],Dt=[],mn=[];for(let b=0;b<Rt;b++)mn.push({t:9,life:1});for(let b=0;b<yt;b++)Gt.push({t:9,life:1});for(let b=0;b<ft;b++)Dt.push({t:9,life:1});l.hat=p.mine?"mine":null;let Ct={x:0,y:0,seen:!1},gn={l:0,r:0},tn=()=>l.sky?l.sky.wide:1,$n=(b,V)=>l.sky.high[l.place]+(l.place===3?l.sky.climb*V*Ki((b-245)/95)*(1-Ki((b-890)/90)):0),vn=b=>l.sky?$n(b.run,b.lane===-1?1:0)+l.sky.k*b.y:b.y,Cn=(b,V)=>l.sky?-Ag(b,V,i.position):Ah(b,V,i.position),Hn=b=>Object.assign(b,{fly:-1,big:1,drop:1,pay:-1,dur:0,wait:0,by:0,gone:!!b.extra}),Vn=b=>l.s+b.run-l.run,Yi=b=>(b.lane?Nl(b.run,b.lane):Mn(Vn(b)))+b.o*tn(),en=b=>!b.lane||!pt.lane||b.lane===pt.lane,Dn=b=>(b.run-l.run)*l.f,k=b=>!b.low&&(b.kind==="high"||b.kind==="loon");function ae(){lt.length=0;for(let ge=0;ge<Je;ge++)lt.push(Hn({extra:!0,i:ge,run:0,o:0,y:1.35}));if(l.mode==="title")return;let b=0,V=ot[1]+3.5,Y=(ge,at,ct,gt)=>lt.push(Hn({i:lt.length,run:ge,o:at,y:ct,kind:gt,lane:b})),Se=(ge,at=ge)=>!!l.sky||!dn.tight(ge,b)&&!dn.tight(at,b)&&!ac(l).some(ct=>ge<ct.at+13&&at>ct.at-13)&&!(l.place===3?iu.filter(ct=>!ct.lane||ct.lane===b):gp).some(ct=>ge<ct.at+8&&at>ct.at-8),ue=(ge,at)=>dn.coinAt(ge)||3.4*Xt(at*.95)+.9*Xt(at*2.3);for(let[ge,at,ct]of l.place===3?[[0,34,208],[-1,214,1004],[1,214,1004],[0,1012,li-26]]:[[0,34,li-26]]){b=ge;for(let gt=at,Ot=0,kn=0;gt<ct;Ot++){if(!Se(gt)){gt+=3,Ot--;continue}if(l.mode!=="collect"){if(Ue.bucket&&Ot%4===2&&!dn.busy(gt,b)&&Se(gt,gt+6)){let Ri=.6*ue(gt,Ot);[-.15,.15,-.15].forEach((cn,bi)=>Y(gt+bi*2.2,Ri,4.35+cn,"high")),gt+=4.4+15;continue}Y(gt,ue(gt,Ot),l.sky?3.2:1.35,"road"),gt+=17;continue}let Ai="ccaccl"[kn%6],Tn=!dn.busy(gt,b)&&Se(gt,gt+6);kn++,Ai==="a"&&Tn?([-.2,.15,-.2].forEach((Ri,cn)=>Y(gt+cn*2.7,.25*(cn-1),V+Ri,"high")),gt+=5.4+14):Ai==="l"&&Tn?(Y(gt,.3*Xt(Ot),V+1.15,"loon"),gt+=15):(Y(gt,(Ot%2?1:-1)*(3.3+2.9*Jt(Xt(Ot*1.7))),(l.sky?3.2:1.9)+1.7*Jt(Xt(Ot*2.9+1)),"side"),gt+=13)}}Ge.on&&Ce(0)}function Ce(b){for(let[V,Y,Se]of l.place===3?[[0,30,200],[-1,262,940],[1,262,940],[0,1036,li-30]]:[[0,30,li-30]])for(let ue=Y,ge=0;ue<Se;ue+=15,ge++){if(ue<b||!l.sky&&(dn.tight(ue,V)||dn.coinAt(ue)||ac(l).some(kn=>Jt(ue-kn.at)<13)||(l.place===3?iu.filter(kn=>!kn.lane||kn.lane===V):gp).some(kn=>Jt(ue-kn.at)<10)||Jt(ue-ie())<8||l.place===3&&Jt(ue-ga)<14))continue;let at=ge%2?1:-1,ct=4.5+1.3*Jt(Xt(ge*1.9)),gt=l.sky?3.2:1.15,Ot=(kn,Ai,Tn,Ri)=>lt.push(Hn({i:lt.length,run:kn,o:Ai,y:Tn,kind:Ri,lane:V,baby:!0,low:Ri==="loon"}));ge%3===1?Ot(ue,at*ct,gt+1.85,"loon"):ge%3===2?(Ot(ue,at*(ct-.4),gt,"road"),Ot(ue+(l.sky?5:2.4),at*ct,gt,"road")):Ot(ue,at*ct,gt,"road")}}let Re=Li()<.5?1:-1;function Pe(b){let V=l.place===3;if(pt.on=V&&l.mode!=="title",pt.shift=l.run-l.s,ut.uHills.value.set(V?pt.on?2:1:0,pt.shift),!pt.on){pt.m=pt.lane=0;return}let Y=ti(l.run),Se=pt.m*Y+l.o*tn(),ue=l.mode!=="collect";if(l.run<z0-14)pt.lane=0;else if(l.run>=z0&&l.run<1020&&(!pt.lane||ue&&l.run<z0+10&&Se*pt.lane<-.5)){let at=pt.lane;pt.lane=ue&&Jt(Se)>.6?Math.sign(Se):at||l.plan.lane,at||(Re=-pt.lane)}let ge=pt.m+Xn(pt.lane-pt.m,-b/.6,b/.6);l.o-=(ge-pt.m)*Y/tn(),Ge.o-=(ge-pt.m)*ti(Ge.run)/tn(),pt.m=ge}function bt(b){l.place=b,mo(b),S=E[b],E.forEach(Y=>{Y.root.visible=Y===S}),T.go(b),ut.uDusk.value.set(...Xs[b].dusk||s2),ci.material.uniforms.uTint.value.set(...Xs[b].dust);for(let Y of[K,_e,oe,me,Qe])Y.material.depthTest=b===3;let V=document.documentElement.classList;E.forEach((Y,Se)=>V.toggle("in"+Se,Se===b))}function Ft(b,V=!1){let{hat:Y,lost:Se}=l,ue=V&&l.place<E.length-1;V&&(_t.place=ue?l.place+1:0,_t.found=xn(_t.found,_t.place),Bo()),bt(_t.place),l.paused=!1,l.mode=b,l.stage="go",document.body.className=b;let ge=b!=="title",at=Fe(_t.car);at!==Ue&&fe(at),Oe(),l.sky=ge&&Ue.c.sky||null,l.alt=0,l.zoom=0,ut.uAloft.value=l.sky?1:0,ut.uBend.value=l.sky?8e-4:H0,ut.uUnder.value=ut.uHigh.value=0,Object.assign(ui,{t:0,k:0,cool:0,auto:0,due:0}),re.wind=1,re.dash=re.quake=re.think=0,l.gift&&(l.gift=null,ne.visible=!1),nn("prize").className="",nn("counter").classList.remove("full"),G(),ue||(l.toys=[..._t.toys]),vt.show(Q()),Object.assign(l,{s:ge?0:20,run:ge?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,nose:0,tilt:0,f:1,turn:0,spin:0,look:0,tapped:-9,whirl:0,quake:0,bump:0,asked:0,roam:0,slew:0,bang:0,squeal:0,siren:6,brace:!1,chestT:0,target:null,hat:p.mine?"mine":null,lost:!1,view:ge?1:0,speed:ge?2:8,tally:{},plan:{hat:Li()<.6?0:1,cut:Li()<.4?0:1,bee:no(Li()*3),grub:no(Li()*3),lane:Re},fly:null}),ue&&Object.assign(l,{hat:Y,lost:Se}),V&&(Object.assign(l,l.sky?{party:1.6}:{y:10.5,vy:-1,party:1.6}),o1()),pt.m=pt.lane=0,Pe(0),l.camYaw=Ys(l.s),ge&&l.next?T.force(l.next):T.plan(ge),l.sky&&T.S.mist&&T.force("sun"),T.S.snow&&ci.material.uniforms.uTint.value.set(.86,.9,.98),ge&&(l.next=null,er());for(let ct of[Gt,Dt,mn])for(let gt of ct)gt.t=9;dn&&dn.fresh(),xt.price(0),zt.t=-1,zt.long=Pt,ge||(Ge.player=!1,Np=!1),Ge.fresh(b==="both"||(ge?Np:Ze.on),V),Qt(ue?l.count:0,!0),ae(),Ko.fresh(),Ct.x=0,Ct.seen=!1,Ct.steer=ze!=="pad",Ye=null,M.visible=!0,M.scale.setScalar(l.sky?l.sky.k:1)}let It=(b,V,Y)=>{b.style.transform=`translateY(${(100-96*Ii(1,V/Y)**.9).toFixed(1)}%)`},At=b=>{_t.coins=Xn(_t.coins+b,0,Jl),Bo(),It(nn("heap2"),_t.coins,Jl)},Qt=(b,V)=>{l.count=b,l.gift&&l.gift.t<1.3&&(b=Wh),dc(nn("count"),b),It(nn("heap"),b,Wh);let Y=nn("counter");Y.classList.remove("bump"),Y.offsetWidth,b&&!V&&Y.classList.add("bump")},xt={under(b,V){let Y=l.s+b-l.run;return S.under.at(Y,V-Mn(Y))},travel(){j(()=>Ft(l.mode,!0),!0)},mateHead(b,V){We.updateWorldMatrix(!0,!1),b.set(0,V?0:.3,0).applyMatrix4(We.matrixWorld)},leap(b){zt.t=0,zt.got=!0,zt.kind=0,zt.long=Xn(b+Pt/2,Pt,1.9),ec(),xt.count("jump")},hang(b){zt.t>=0&&(zt.long=xn(zt.long,zt.t+b+Pt/2))},bump(){l.bump=14,l.speed=0,l.vy=3.4,l.y=xn(l.y,.01),l.nose=.1,l.shock=.9,Ts()},slow(b,V){l.slowV=b,l.slowT=V},shove(b,V){l.o+=b,l.vo=Xn(l.vo+V,-11,11)},knock(b,V){let Y=xn(0,dn.edge(Math.sign(b))-Jt(l.o)*(l.o*b>0?1:-1));l.vo=Xn(b,-Y*3,Y*3),l.speed*=V},spinOut(b){l.bang=1.25,l.bangWay=b,l.shock=.9,xt.slow(xn(6.5,l.speed*.75),.4)},hop(b){l.vy=b,l.y=xn(l.y,.01)},party(b){l.party=b},count(b){l.tally[b]=(l.tally[b]||0)+1},price(b){nn("price").style.display=b?"":"none",dc(nn("cost"),b)},spill(){let b=Ii(5,l.count);if(!b){Vo();return}let V=0;xt.mateHead(jo);for(let Y of X(b))Object.assign(Hn(Y),{gone:!1,run:l.run+14+V*5,o:Xn(l.o*.5+(V%2?1:-1)*(.6+Li()*2.4),-4,4),y:1.35,drop:0,wait:V*.05,from:jo.clone()}),V++;Qt(l.count-V),At(-V),Vo(),e1(V)},pay(b,V){let Y=0;xt.mateHead(jo);for(let Se of X(b))Object.assign(Hn(Se),{gone:!1,pay:0,wait:Y*.11,from:jo.clone(),to:V.clone()}),Y++;Qt(xn(0,l.count-b)),At(-b)},treat(b,V,Y=0){let Se=0;for(let ue of X(V))Object.assign(Hn(ue),{by:Y,gone:!1,run:l.run,fly:0,dur:.45+Se*.16,from:br(b.x+(Se-(V-1)/2)*(Y?.8:.5),b.y+.3*(Se%2),b.z)}),Y&&Ge.bite(ue,ue.from,l.sky?.5:.6,Op.set(0,-l.camYaw,0)),Se++},puffs(b,V){for(let Y of Gt){if(!V)break;if(Y.t<Y.life)continue;V--;let Se=Li()*6.283;Object.assign(Y,{t:0,life:.7+Li()*.4,x:b.x+ws(Se)*.4,y:.25,z:b.z+Xt(Se)*.4,vx:ws(Se)*3,vy:.8+Li(),vz:Xt(Se)*3,size:.45+Li()*.4,r:Li()*6})}},drops(b,V,Y,Se){for(let ue of mn){if(!V)break;if(ue.t<ue.life)continue;V--;let ge=Li()*6.283,at=.4+Li()*.6;Object.assign(ue,{t:0,life:Se?.45:.8,x:b.x,y:b.y,z:b.z,vx:ws(ge)*Y*at,vz:Xt(ge)*Y*at,vy:(Se?1.6:3)+Li()*Y,size:(Se?.1:.16)+Li()*.14})}},wool(b){ye.t=b?0:9,Ue.fleece&&(Ue.fleece.visible=b)},woolly:()=>!!Ue.fleece&&Ue.fleece.visible,sky:()=>T.S,mills:b=>{S.windy&&S.windy(b)},reveal(){return re.show=0,_t.robot||(_t.robot=1,Bo()),J?4.4:x2},fold(){re.show=-1,re.face=0,Pu=0,l.party=0,$.visible=!1,re.up&&bf(.45)},five(b){re.five=b,re.fiveT=1.1,tf()},burst:(...b)=>Ne(...b),hand:b=>b.copy(Pa),ended(){let b=nn("won");b.innerHTML="",l.toys.forEach(V=>{let Y=Nr.findIndex(ue=>ue.id===V),Se=document.createElement("i");Se.style.backgroundPosition=`${Y%7*100/6}% ${no(Y/7)*100}%`,b.appendChild(Se)}),nn("end").classList.toggle("loot",l.toys.length>0)}},On=.5,Ge=Y_(_,{G:l,ute:M,scene:t,shade:me,camera:i,coins:lt,coinX:Yi,coinS:Vn,ours:en,ahead:Dn,roadX:Mn,roadSlope:Ys,gap:ti,fork:pt,act:xt,sound:wa,level:()=>dn,rivers:ac,FOLLOW:On,END:li});Ge.light(Bn);let X=b=>{let V=lt.filter(Y=>Y.extra&&Y.fly<0&&Y.pay<0&&Y.drop>=1);return[...V.filter(Y=>Y.gone),...V.filter(Y=>!Y.gone&&Dn(Y)<-14)].slice(0,b)};function we(b,V,Y=0){if(b.gone||b.fly>=0||b.drop<1)return;let Se=Vn(b),ue=vn(b);if(k(b)&&xt.count("high"),b.kind==="loon"){b.gone=!0,Sn.set(Yi(b),ue,-Se),Ne(Sn,16,5,Y?Ge.out:null),mu(),xt.treat(Sn.setY(ue-(Y?.4:1.2)*(l.sky?2.3:1)),2,Y),xt.count("pop"),Y&&(Ge.happy=.8);return}if(b.fly=0,b.dur=Y?.24:0,b.from=br(Yi(b),ue,-Se),b.by=Y,Y){xt.count("baby");return}l.grab=.45,l.target=b,V||va()}function Le(){let b=Nr.map(ge=>ge.id),V=b.filter(ge=>!l.toys.includes(ge)),Y=V.filter(ge=>!_t.won.includes(ge)),Se=Y.length&&Li()<.6?Y:V.length?V:b,ue=Se[no(Li()*Se.length)];_t.won.includes(ue)||_t.won.push(ue),l.toys.includes(ue)||l.toys.push(ue),l.gift={id:ue,t:0},Qt(xn(0,l.count-Wh),!0),Bo(),s1(),nn("counter").classList.add("full")}function Ve(b,V){let Y=l.gift;if(!Y)return;let Se=Y.t;Y.t+=b;let ue=Y.t,ge=ot[1]+2.65,at=ct=>Se<ct&&ue>=ct;if(at(1.3)&&(nn("counter").classList.remove("full"),Qt(l.count,!0),xt.party(3.2)),ne.visible=ue>1&&ue<2.5,ne.visible){let ct=Ii(1,(ue-1)/.45),gt=xn(0,ue-1.45),Ot=.22*gc(-gt*6)*ws(gt*24)*(ue>1.45?1:0),kn=ue>2.25?1+(ue-2.25)*1.6:1;ne.position.set(0,Fn(ge+7,ge,ct*ct),l.sky?ot[2]:.6),ne.scale.set(kn*(1+Ot*.6),kn*(1-Ot),kn*(1+Ot*.6)),ne.rotation.set(0,.5,ue>1.6?.13*Xt((ue-1.6)*34)*Ii(1,(ue-1.6)*2):0)}if(at(1.45)&&_s(),at(2.5)){ne.getWorldPosition(jo),xt.burst(jo.clone(),40,8),jh(),Ho(),vt.show(Q()),vt.pop(Y.id);let ct=Nr.findIndex(gt=>gt.id===Y.id);nn("prize").firstElementChild.style.backgroundPosition=`${ct%7*100/6}% ${no(ct/7)*100}%`,nn("prize").className="on"}at(2.7)&&(Ts(),Y.id==="rockets"&&(ui.due=9)),ue>5.4&&(nn("prize").className="",l.gift=null)}function Mt(b,V){Qt(l.count+1),At(1),hu(l.count-1),b.gone=!0;let Y=b.by?Ge.out:null;Ne(V,7,3,Y),l.count>=Wh&&!l.gift?Le():l.count%10===0&&(l.party=2.2,Ho(),Ne(V,26,6,Y))}function Ne(b,V,Y,Se){let ue=l.sky?2.4:1;Y*=ue;for(let ge of Dt){if(!V)break;if(ge.t<ge.life)continue;V--;let at=Li()*6.283,ct=Li();if(ge.t=0,ge.life=.6+Li()*.5,ge.x=b.x,ge.y=b.y,ge.z=b.z,ge.vx=ws(at)*Y*ct,ge.vz=Xt(at)*Y*ct,Se){let gt=ge.vx*Se.x+ge.vz*Se.z;gt<.5&&(ge.vx+=Se.x*(.5-2*gt),ge.vz+=Se.z*(.5-2*gt))}ge.vz-=l.speed*l.f*(Se?1:.8),ge.vy=2*ue+Li()*Y,ge.size=(.12+Li()*.14)*(Se?.7:1)*ue}}let Et=()=>{let b=null,V=1,Y=br(),Se=i.aspect;for(let ue of lt){if(ue.gone||ue.fly>=0||ue.drop<1||!en(ue))continue;let ge=Dn(ue),at=Vn(ue),ct=Yi(ue);if(ge>(l.sky?125:T.S.mist?40:62)||ge<(l.sky?4:-9)||(Y.set(ct,vn(ue)+Cn(ct,-at),-at).project(i),Y.z>1||Jt(Y.x)>1.1))continue;let gt=mc(i.position.x-ct,i.position.z+at),Ot=.6*(l.sky?2.3:1)/(gt*.4245),kn=mc((Y.x-Ct.x)*Se,Y.y-Ct.y)/xn(.17,Ot*1.7);kn<V&&(V=kn,b=ue)}return b},Ye=null,ze="remote",Zt={t:0,sum:0},Nn=(b,V)=>{if(Up())return;let Y=b.clientX/innerWidth*2-1,Se=1-b.clientY/innerHeight*2;if(V!==!0&&Ze.on&&Ct.steer===!1&&(l.mode==="drive"||l.mode==="both")&&!Si.S.on){let ue=performance.now(),ge=Math.hypot(Y-Ct.x,Se-Ct.y);if(ue-Zt.t>500?Zt.sum=0:Zt.sum+=ge,Zt.t=ue,Ct.x=Y,Ct.y=Se,wn()||l.stage!=="go"){ze="remote",Ct.seen=!0;return}if(Zt.sum<1.8||Ze.t-Ze.drove<2.5)return}ze="remote",Ct.x=Y,Ct.y=Se,Ct.seen=Ct.steer=!0,gn.l=gn.r=0},et=window.PointerEvent?"pointer":"mouse";addEventListener(et+"move",Nn,{passive:!0}),addEventListener(et+"down",b=>{Nn(b,!0),Qr(),!(Si.S.on||l.paused||Up())&&(b.target.closest&&b.target.closest("button")||dn.press(!0)||Wn("pointer"))});let zt={t:-1,kind:3,land:9,got:!1},Pt=.9,Wt=1.55;function Wn(b){if(!(l.mode==="title"||l.stage!=="go"||l.paused||Si.S.on||l.tapBy!==b&&l.time-l.tapped<.3)){if(l.tapped=l.time,l.tapBy=b,_t.robot&&!J&&(l.mode!=="collect"||b==="driver")){if(ty()||b==="driver")return}else if((l.mode!=="collect"||b==="driver")&&(Iu(),l.fun>0||(l.fun=1.6,l.roll=Jt(l.vo)>.6?Math.sign(l.vo):-l.roll,dp(Ue.c.voice)?l.siren=l.siren>0?0:12:pp(Ue.c.voice)),b==="driver"))return;if(l.mode==="both"&&!Ge.player&&Ge.press++,dn.feed(Pa)){l.grab=.35,l.target=null;return}if(b==="pointer"&&l.mode==="collect"){let V=Et();if(V&&!k(V)){we(V);return}}zt.t<0&&!(l.sky&&l.mode!=="collect")&&(zt.t=0,zt.got=!1,zt.long=Pt,zt.kind=(zt.kind+1)%4,ec(),xt.count("jump"))}}let sn=()=>l.sky?2.4:1.5,fn=()=>li-(l.sky?175:58),Kn=()=>lt.some(b=>!b.gone&&en(b)&&b.fly<0&&Dn(b)<-5&&Dn(b)>-170),xi=()=>l.mode!=="title"&&l.stage==="go"&&!l.paused&&!(l.turn>0)&&l.y<.2&&l.run<fn()&&!dn.cutting&&!dn.tied&&(l.f<0||l.run>14),$i=()=>{l.turn>0||(l.asked=1.6,ds())},ds=()=>{if(xi()){let b=l.f>0;l.asked=0,Os(),l.roam=b&&!Kn()?7:0}};function Os(){xi()&&(l.turn=sn(),l.from0=l.spin,l.swing=l.o*l.f>0?1:-1,Ct.steer=!1,Ct.x=0,l1(),xt.count("turn"))}nn("bot").onclick=()=>{Wn("driver"),nn("bot").blur()},nn("turn").onclick=()=>{$i(),nn("turn").blur()};let zs="",er=()=>{nn("about").textContent=l.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",wind:"windy",snow:"snow"}[l.next]}`:zs};nn("corner").onclick=()=>{if(l.mode!=="title"||pe)return;let b=[null,"fog","rain","storm",...l.place===3?["wind","snow"]:[]];l.next=b[(b.indexOf(l.next||null)+1)%b.length],Qr(),eo(),er()};let G=()=>{let b=l.mode!=="title"&&Ze.on;nn("tip").className=b?"on":"",l.tip=b?8:0},pe=!1,j=(b,V)=>{pe||(pe=!0,V||(Qr(),eo(),b!=="title"&&je()),nn("wipe").className="on",setTimeout(()=>{typeof b=="function"?b():Ft(b),setTimeout(()=>{nn("wipe").className="",pe=!1},90)},230))},je=()=>{try{if(!document.fullscreenElement){let b=document.documentElement.requestFullscreen();b&&b.catch(()=>{})}}catch{}};nn("drive").onclick=()=>j("drive"),nn("collect").onclick=()=>j("collect"),nn("both").onclick=()=>j("both"),nn("build").onclick=nn("me").onclick=()=>j(()=>Si.open(l.mode==="drive"?1:0)),nn("home").onclick=()=>j("title"),nn("again").onclick=()=>{dn.choosing?j(l.mode):dn.poke()},nn("next").onclick=()=>{if(!dn.choosing||pe){dn.poke();return}eo(),dn.dive(),nn("next").blur()},E.forEach((b,V)=>{nn("to"+V).onclick=()=>{V===l.place?(Qr(),Ts(),l.party=1.2):j(()=>{_t.place=V,_t.found=xn(_t.found,V),Bo(),Ft("title")})}}),nn("pads").onclick=()=>{Qr(),eo(),setTimeout(()=>{location.href=`pads.html?v=${39}`},150)};let ce={on:!1},ht=b=>`${b%7*100/6}% ${no(b/7)*100/3}%, center`,Be=vo.map((b,V)=>{let Y=document.createElement("button"),Se=document.createElement("i");return Y.className="tile",Y.setAttribute("aria-label",b.name),Se.style.backgroundPosition=ht(V),Y.appendChild(Se),Y.onclick=()=>pi(b.id,Y),nn("garage").insertBefore(Y,nn("shut")),Y}),Ee=()=>{Be.forEach((b,V)=>b.classList.toggle("on",vo[V].id===_t.car)),In(nn("cars").lastElementChild,_t.car)},Kt=$_(e),on=new Map,ln=(b,V,Y)=>{let Se=b.coat.id,ue=[be,Vt.root,ne,ye,b.fleece,Te.root,...Object.values(vt.all).map(at=>at.seat)].filter(Boolean);if(b.move)b.move(.5,1,{speed:0,steer:0,lean:0,up:0,look:null,dive:0,fun:0});else if(b===De)for(let at=0;at<60;at++)Ut.step(.05,1,{speed:0,steer:0,up:0,look:null});let ge=Kt({things:b===Ie?I.map(at=>at.g):b===De?[Ut.root]:[b.root],hide:ue,list:V,turn:Y,set:at=>b.coat.set(at)});return b.coat.set(Se),ge};function In(b,V=_t.car,Y=uu(V)){let Se=xn(0,vo.findIndex(ct=>ct.id===V)),ue=V+Y,ge=ct=>{let gt=b.firstChild;gt||(gt=document.createElement("canvas"),[gt.width,gt.height]=[ct.width,ct.height],b.appendChild(gt));let Ot=gt.getContext("2d");Ot.clearRect(0,0,ct.width,ct.height),Ot.drawImage(ct,0,0),b.classList.add("snapped")};if(b.style.backgroundPosition=ht(Se),b.dataset.of=ue,b.classList.remove("snapped"),Y===cc||V==="ute"&&Y==="teal")return;let at=Fe(V);if(on.has(ue))return ge(on.get(ue));at.id===V&&ln(at,[Y],-.86).then(([ct])=>{on.set(ue,ct),b.dataset.of===ue&&ge(ct)},()=>{})}let En=b=>{ce.on=b,document.body.classList.toggle("garage",b),document.activeElement&&document.activeElement.blur(),b&&(Gn(),Ee(),ce.all?vo.forEach((V,Y)=>{Fe(V.id).id===V.id&&In(Be[Y].firstChild,V.id)}):ce.all=vo.reduce((V,Y,Se)=>V.then(()=>tt(Y.id)).then(()=>{In(Be[Se].firstChild,Y.id)}).catch(()=>{}),Promise.resolve()))};async function pi(b,V){if(!(pe||ce.wait)){ce.wait=!0,Qr(),eo(),pp(tl(b).voice),V.classList.remove("picked"),V.offsetWidth,V.classList.add("picked"),Be.forEach(Y=>Y.classList.toggle("on",Y===V));try{await Promise.all([tt(b),new Promise(Y=>{setTimeout(Y,750)})]),_t.car=b,Bo(),j(()=>{En(!1),Ft("title"),ce.fresh=!0,Si.open(2)},!0)}catch{_s(),Ee()}ce.wait=!1}}nn("cars").onclick=()=>{Qr(),w1(),j(()=>En(!0),!0)},nn("shut").onclick=()=>j(()=>En(!1)),Ee();let An={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},wn=()=>Si.S.on||l.paused||l.mode==="title"||l.stage==="end",Gn=()=>{fp(null,0),Jh(0),tp(!1,0),fu(0),pu(0),gu(0)},_n=b=>{b===!!l.paused||b&&(pe||Si.S.on||l.mode==="title"||l.stage==="end")||(l.paused=b,document.body.classList.toggle("paused",b),b?(Gn(),gn.l=gn.r=0):(Ct.seen=!1,Ct.steer=ze!=="pad",document.activeElement&&document.activeElement.blur()),eo())};nn("onward").onclick=()=>_n(!1),nn("home3").onclick=()=>j("title"),nn("halt").onclick=()=>_n(!0),nn("me3").onclick=nn("me").onclick,addEventListener("keydown",b=>{if(Up()){b.preventDefault();return}let V=An[b.key];if(b.key==="Enter"&&!wn()&&!(document.activeElement&&document.activeElement.closest("button"))&&!b.repeat){b.preventDefault(),dn.press(!1)||Wn("key");return}if(V){if(V[1]>0&&!wn()&&!b.repeat&&!(Ze.on&&Jt(Ze.y)>.3)&&$i(),b.preventDefault(),wn()){ze="pad",b.repeat||_i(...V);return}!V[0]||Ze.on&&performance.now()-Ze.at<1500||(gn.t=performance.now(),V[0]<0?gn.l=1:gn.r=1,b.repeat||dn.pick(V[0]))}});function _i(b,V){let Y=document.activeElement,Se=[...document.querySelectorAll("button")].filter(Ot=>Ot.offsetWidth&&getComputedStyle(Ot).visibility!=="hidden"),ue=Ot=>{let kn=Ot.getBoundingClientRect();return[kn.left+kn.width/2,kn.top+kn.height/2]};if(!Se.includes(Y)){(ce.on?Be.find(kn=>kn.classList.contains("on")):Si.S.on?nn("shelf").querySelector(".on")||nn("shelf").firstChild:l.paused?nn("onward"):l.stage==="end"?nn("next"):b>0?nn("collect"):nn("drive")).focus({focusVisible:!0});return}let[ge,at]=ue(Y),ct=null,gt=1e9;for(let Ot of Se){if(Ot===Y)continue;let[kn,Ai]=ue(Ot),Tn=(kn-ge)*b+(Ai-at)*V,Ri=Jt((kn-ge)*V)+Jt((Ai-at)*b);if(Tn<8||Ri>Tn*2.2)continue;let cn=Tn*(Ri<(b?Y.offsetHeight:Y.offsetWidth)*.4?.4:1)+Ri*1.8;cn<gt&&(gt=cn,ct=Ot)}ct&&(ct.focus({focusVisible:!0}),va())}let Ze={x:0,y:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0,lead:null,gone:0,t:0,last:0,kid:0,used:-99,hold:0,told:!1,boss:null,lost:0,drove:-99,two:!1,at:-1e9,pull:0},ss=()=>{let b=document.activeElement&&document.activeElement.closest("button");return b&&b.offsetWidth&&getComputedStyle(b).visibility!=="hidden"?b:null},Ia=!1,Zo=()=>{let b=ze==="pad"&&wn();if(b!==Ia&&(Ia=b,document.documentElement.classList.toggle("steer",b)),b&&!pe&&!ss()){let V=ce.on?Be.find(Y=>Y.classList.contains("on")):Si.S.on?nn("shelf").querySelector(".on")||nn("shelf").firstChild:l.paused?nn("onward"):l.stage==="end"?nn("next"):nn("drive");V&&V.focus({focusVisible:!0})}},wr=new Map,Bs=(b,V)=>V==null?void 0:b.find(Y=>Y.i===V);function fl(b,V){let Y=b.n.mid||(b.n.mid={v:[0,0],at:[0,0],t:[0,0]});["x","y"].forEach((Se,ue)=>{let ge=b[Se];Jt(ge)>.3||Jt(ge-Y.at[ue])>.03?(Y.at[ue]=ge,Y.t[ue]=0):(Y.t[ue]+=V)>1.6&&(Y.v[ue]+=(Y.at[ue]-Y.v[ue])*Is(3,V));let at=Y.v[ue];Jt(ge)<1&&(b[Se]=Xn((ge-at)/(1-at*Math.sign(ge-at)),-1,1))})}function o2(b,V){let Y=Ze.t;for(let ge of wr.keys())Bs(b,ge)||wr.delete(ge);let Se=(ge,at)=>{let ct=wr.get(at.i);ct.ghost=!0,ct.was=at.i===Ze.lead?"lead":at.i===Ge.pad?"pal":"",ct.was==="lead"?(Ze.lead=ge.i,Ze.used=Y,Ge.pad===ge.i&&(Ge.pad=null)):ct.was&&(Ge.pad=ge.i),Ze.lost++};for(let ge of b){let at=0;for(let gt of ge.q.axes)at=at*1.37+gt;for(let gt of ge.q.buttons)at=at*1.37+gt.value+(gt.pressed?1:0);let ct=wr.get(ge.i);ct||wr.set(ge.i,ct={born:Y,at:Y,sum:at,ghost:!1,was:"",push:ge.push}),ge.n=ct,ge.held=ge.push||ge.back||Jt(ge.x)>.5||Jt(ge.y)>.5,ge.fresh=ge.push&&!ct.push,ct.push=ge.push,at!==ct.sum&&(ct.sum=at,ct.at=Y,ct.ghost&&ge.held&&(ct.ghost=!1,ct.was==="lead"?(Ge.pad===null&&(Ge.pad=Ze.lead),Ze.lead=ge.i):ct.was==="pal"&&(Ge.pad=ge.i)))}let ue=b.filter(ge=>!ge.n.ghost);Ge.pad===null||Bs(ue,Ge.pad)?Ze.kid=Y:Y-Ze.kid>10&&(Ge.pad=null),V&&!Bs(ue,Ze.lead)&&!Bs(ue,Ge.pad)&&Ze.lead!==null&&Ze.gone>1&&(Ze.lead=Ge.pad=null,Ge.player=!1);for(let ge of ue){if(!ge.held||ge.n.ghost)continue;for(let Ot of ue)Ot!==ge&&!Ot.n.ghost&&Ot.held&&Ot.n.at<ge.n.born&&Se(ge,Ot);if(!V||Ze.lead===null||ge.i===Ze.lead||ge.i===Ge.pad)continue;let at=Bs(ue,Ze.lead),ct=Bs(ue,Ge.pad),gt=Ot=>Ot&&!Ot.n.ghost&&Ot.n.at<ge.n.born&&Ot.n.at>ge.n.born-25;at?Ge.pad!==null&&!ct?Ge.pad=ge.i:(gt(at)||gt(ct))&&(Y-ge.n.born<1.2?ge.n.soon=!0:Se(ge,gt(at)?at:ct)):(Ge.pad!==null||!ge.n.born)&&(Ze.lead=ge.i,Ze.used=Y)}for(let ge of ue)ge.n.soon&&(Y-ge.n.born>1.2||ge.i===Ze.lead||ge.i===Ge.pad)&&(ge.n.soon=!1);return ue.filter(ge=>!ge.n.ghost)}function Au(b){if(Ze.t+=b,Zo(),(Ze.wait-=b)>0)return;let V=[],Y=l.mode!=="title"&&!Si.S.on,Se=Ze.t-Ze.last;Ze.last=Ze.t;let ue=0,ge=0,at=!1,ct=!1;try{for(let cn of navigator.getGamepads?navigator.getGamepads():[])if(cn&&cn.connected&&cn.axes.length>1&&cn.buttons.length){let bi=Mi=>!!(cn.buttons[Mi]&&cn.buttons[Mi].pressed),hr=(bi(15)?1:0)-(bi(14)?1:0)||cn.axes[0],Da=(bi(13)?1:0)-(bi(12)?1:0)||cn.axes[1];V.push({q:cn,i:cn.index,x:hr,y:Da,push:bi(0)||bi(1)||bi(2)||bi(3),back:bi(8)||bi(9)||bi(16)||bi(17)||bi(4)&&bi(5),menu:bi(8)||bi(9)||bi(16)||bi(17)})}V=o2(V,Y);for(let cn of V)fl(cn,Se)}catch{V=[]}!!V.length!==Ze.on&&(Ze.on=!!V.length,document.documentElement.classList.toggle("pad",Ze.on),G(),l.mode==="title"&&Ge.fresh(Ze.on)),V.length>1!==Ze.two&&(Ze.two=V.length>1,document.documentElement.classList.toggle("duo",Ze.two)),Ze.lead!==null&&!Bs(V,Ze.lead)?(l.paused||(Ze.gone+=Se),Ze.gone>1&&Y&&!Ze.told&&Ze.t-Ze.used<25&&(_n(!0),l.paused&&(Ze.told=!0,Ze.lost++,ze="pad")),Ze.gone>15&&(Ze.lead=Ge.pad=null,Ge.player=!1)):(Ze.gone=0,Ze.told=!1);for(let cn of V){let bi=cn.push||Jt(cn.x)>.5||Jt(cn.y)>.5;bi&&(Ze.at=performance.now()),(Y?Ze.lead===null&&(wn()?cn.push:bi)&&cn.i!==Ge.pad:cn.fresh)&&(Ze.lead=cn.i),bi&&cn.i===Ze.lead&&(Ze.used=Ze.t)}wn()||(Ze.boss=null);let gt=null,Ot=Bs(V,Ze.lead);for(let cn of V){if(Y&&Ze.lead!==null&&cn.i!==Ze.lead&&!(wn()&&(!Ot||cn.i===Ze.boss))){if(cn.n.soon){ct=ct||cn.menu;continue}(!gt||cn.i===Ge.pad)&&(gt=cn);continue}Jt(cn.x)>Jt(ue)&&(ue=cn.x),Jt(cn.y)>Jt(ge)&&(ge=cn.y),at=at||cn.push,ct=ct||cn.back}Ze.rx=Ze.ry=0;for(let cn of V)if(cn!==gt&&cn.q.mapping==="standard"){let[,,bi=0,hr=0]=cn.q.axes;Jt(bi)>Jt(Ze.rx)&&(Ze.rx=bi),Jt(hr)>Jt(Ze.ry)&&(Ze.ry=hr)}if(gt&&gt.menu&&!wn()?(Ze.hold+=Se)>.8&&(_n(!0),l.paused&&(Ze.boss=gt.i,Ze.back=ct=!0,ze="pad")):Ze.hold=0,a2(gt),!V.length){Ze.wait=.5,Ze.x=Ze.y=0;return}Ze.y=ge;let kn=ze==="pad";(at||ct||Jt(ue)>.5||Jt(ge)>.5)&&(ze="pad"),Ze.x=Jt(ue)<.18?0:(ue-.18*Math.sign(ue))/.82,Ze.x&&(Ze.drove=Ze.t);let Ai=Jt(ge)>Jt(ue)&&Jt(ge)>.6?Math.sign(ge):0,Tn=Ai?0:ue>.6?1:ue<-.6?-1:0,Ri=(Tn||Ai)&&(Tn!==Ze.side||Ai!==Ze.tilt);if(Ri?Ze.again=.45:(Tn||Ai)&&wn()&&(Ze.again-=b)<=0&&(Ze.again=.17,Ri=!0),Ri&&(wn()?kn&&ss()&&_i(Tn,Ai):Tn&&l.stage!=="go"&&dn.pick(Tn)),Ze.side=Tn,Ze.tilt=Ai,ge>.5&&ge>Jt(ue)*.85&&!wn()){let cn=Ze.pull;Ze.pull+=b,cn<.13&&Ze.pull>=.13&&$i()}else ge<.35&&(Ze.pull=0);if(at&&!Ze.down)if(Qr(),wn()){let cn=ss();cn&&Ia&&cn.click()}else dn.press(!1)||Wn("pad");Ze.down=at,ct&&!Ze.back&&(ce.on?nn("shut").click():Si.S.on?nn("done").click():l.stage==="end"?j("title"):_n(!l.paused)),Ze.back=ct,Zo()}let q1=5,X1=4,Np=!1,kp=0;function a2(b){if(!b){Ge.x=Ge.y=0,Ge.wing=Ge.spring=!1,kp=0;return}let[V,Y]=[0,1].map(at=>{let ct=at?b.y:b.x,gt=b.q.axes[at+2]||0,Ot=Jt(gt)>Jt(ct)?gt:ct;return Jt(Ot)<.18?0:Xn(Ot*1.15,-1,1)}),Se=0,ue=0;if(b.q.buttons.forEach((at,ct)=>{ct>11&&ct<16||at&&(at.pressed||at.value>.4)&&(Se|=1<<ct,!(kp&1<<ct)&&(ct!==q1&&ct!==X1||Ge.h<.05&&!Ge.hops||Ge.swim>.5)&&(ue=1))}),kp=Se,l.paused||pe){Ge.x=Ge.y=0,Ge.wing=Ge.spring=!1;return}if(Ge.wing=!!(Se&1<<q1),Ge.spring=!!(Se&1<<X1),Ge.x=V,Ge.y=Y,!ue&&!Ge.wing&&!Ge.spring&&Jt(V)<.5&&Jt(Y)<.5)return;Qr(),Ge.pad=b.i;let ge=Ge.on;!ge&&l.stage!=="go"||(Ge.player=!0,ge?Ge.press=Ii(2,Ge.press+ue):(Np=!0,Ce(l.run+45),Ge.join()))}let Up=()=>Ze.two&&l.mode!=="title"&&!Si.S.on&&performance.now()-Ze.at<1500;nn("swap").onclick=()=>{let b=[...navigator.getGamepads()].filter(Y=>Y&&Y.connected&&Y.index!==Ze.lead&&!(wr.get(Y.index)||{}).ghost),V=b.find(Y=>Y.index===Ge.pad)||b[0];V&&(Ge.pad=Ze.lead,Ze.lead=V.index,Ge.on&&(Ge.player=!0)),_n(!1)},addEventListener("keyup",b=>{b.key==="ArrowLeft"&&(gn.l=0),b.key==="ArrowRight"&&(gn.r=0)}),addEventListener("contextmenu",b=>b.preventDefault());let yf=[720,810,900,990,1080],l2=[24,25,30,48,50,60,72,75,90,100,120,144,165],Y1=+new URLSearchParams(location.search).get("q")||0,xf=!1,Ko={size:yf.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],away:0,rest(){this.n=this.t0=this.work=0,this.gaps.length=0,this.skip=2},fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,yc())},to(b){this.size=b,this.slow=this.sum=this.good=0,this.skip=1,yc()},tick(b,V=0){if(!this.t0){this.t0=this.last=b;return}if(b-this.last>400){!document.hidden&&l.mode!=="title"&&l.run>2&&this.away++,this.rest(),this.t0=this.last=b;return}this.gaps.push(b-this.last),this.last=b,this.work+=V,this.n++;let Y=b-this.t0;if(Y<1e3)return;$1(),this.fps=this.n*1e3/Y;let Se=this.work/this.n,ue=this.gaps.sort((ct,gt)=>ct-gt),ge=1e3/ue[no(ue.length*.25)],at=l2.find(ct=>Jt(ct-ge)<ct*.03);this.hz=at||Math.round(ge),this.n=0,this.t0=b,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!Y1&&!xf&&this.judge(this.fps)),nn("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${n.height}p \xB7 screen ${this.hz} \xB7 work ${Se.toFixed(1)} \xB7 v${39}${this.sound?` \xB7 sound restarted ${this.sound}`:""}${Ze.lost?` \xB7 controller lost ${Ze.lost}`:""}${this.away?` \xB7 interrupted ${this.away}`:""}`},judge(b){this.hold--;let V=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let Y=this.trial;if(Y.sum+=b,++Y.n<2)return;this.trial=null,Y.sum/2>Y.before+2.5?(this.need=Ii(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=Ii(600,this.wait*4),this.to(Y.from))}else b<V*.9?(this.good=0,this.sum+=b,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(xn(0,this.size-(this.size===yf.length-1?2:1))))):(this.slow=this.sum=0,b>V*.95&&++this.good>=this.need&&this.size<yf.length-1&&this.to(this.size+1))}};function yc(){let b=innerWidth/innerHeight,V=Math.round(innerHeight*(devicePixelRatio||1)),Y=Y1||Ii(xf?1440:yf[Ko.size],V);e.setSize(Math.round(Y*b),Y,!1),i.aspect=b,i.fov=b<1.4?62:46,i.updateProjectionMatrix()}addEventListener("resize",yc),yc();let io=null;function $1(){let b=l.mode!=="title"&&!document.hidden;try{b&&!io&&navigator.wakeLock?(io="asked",navigator.wakeLock.request("screen").then(V=>{io=V,V.addEventListener("release",()=>{io=null}),l.mode==="title"&&V.release()},()=>{io="no"})):!b&&io&&io.release&&io.release()}catch{io="no"}}document.addEventListener("visibilitychange",()=>{jg(document.hidden),document.hidden?(Ko.away++,io==="no"&&(io=null)):$1(),Ko.rest()});let Si=j_({kit:_,near:{get:(b,V,Y)=>(q||_).get(b,V,Y)},blob:Xe,ute:M,toys:vt,worn:Q,recolour:Ae,portrait:In,ride:()=>Ue,photos:b=>ln(Ue,b),onCoins:()=>At(0),shadow:()=>{let b=Object.keys(Ya).indexOf("ride");return Ue===Ie?{map:g,half:Xa.ute,cell:[0,1,.25,-.25]}:Ue===De?{map:d,half:Ya.ride,cell:[b%4/4,1-no(b/4)/2,.25,-.5]}:{map:Ue.shadow,half:Ue.c.shade,cell:[0,0,1,1]}},pose:(b,V,Y)=>{let Se={speed:0,steer:0,lean:0,up:0,brace:!1,shock:!1,party:Y,look:null,dive:0,low:!1,fun:0};if(Ue!==Ie){if(Ue===De){Ut.root.rotation.z=Ut.root.position.y=0,Ut.step(b,V,Se);return}Ue.root.rotation.z=0;for(let ue of Ue.halves)ue.shell.rotation.set(0,0,0),ue.shell.position.y=(Ue.c.float||0)*(1+.35*Xt(V*2.3));Ue.move(b,V,Se)}},onDone:()=>j(()=>{let b=Si.S.hatWas,V=_t.looks[0];Si.close(),xf=!1,Sr&&(Sr.dispose(),Sr=null),Ko.fresh(),yc(),C();let Y=V.hat+V.dye;((l.mode==="title"||!l.lost)&&(l.hat==="mine"||!l.hat)||Y!==b)&&(l.hat=p.mine?"mine":null,l.lost=!1,dn.skipShop()),Qt(l.count,!0),Ue!==Fe(_t.car)&&fe(Fe(_t.car)),l.paused&&(xc(1e-4),Gn()),Ct.seen=!1,gn.l=gn.r=0,Vp=performance.now(),Ee(),ce.fresh&&(ce.fresh=!1,l.party=1.6,l.fun=1.6)})}),Sr=null,Fp=new wt(new Oi(2,2),new ns({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));Fp.frustumCulled=!1,Si.paint=()=>{let b=n.width,V=n.height;Sr?(Sr.width!==b||Sr.height!==V)&&Sr.setSize(b,V):(Sr=new Ls(b,V,{samples:4,minFilter:Pi,magFilter:Pi}),e.properties.get(Sr).__useRenderToTexture=!1),e.setRenderTarget(Sr),e.render(Si.scene,Si.camera),e.setRenderTarget(null),Fp.material.uniforms.map.value=Sr.texture,e.render(Fp,Si.camera)};let J1=Si.open;Si.open=b=>{Si.S.hatWas=_t.looks[0].hat+_t.looks[0].dye,Gn(),T.clear(),ut.uHeave.value.set(0,0,0,0),ut.uHills.value.set(0,0),ut.uAloft.value=ut.uUnder.value=ut.uHigh.value=0,ut.uBend.value=H0,ut.uDusk.value.set(...s2),ut.uSunDir.value.copy(kl),Oe(),Ue!==Fe(_t.car)&&fe(Fe(_t.car)),_e.visible=oe.visible=He.shade.visible=!1,J1(b),xf=!0,Ko.fresh(),yc()};let dn=x_({scene:t,M:f,geo:p,bigShadow:d,greenShadow:x,wildShadow:w,farmShadow:A,blob:Xe,G:l,ptr:Ct,camera:i,act:xt}),Z1=new zn,c2=new ei,vf=new ei,Op=new gs,jo=br(),K1=br(),Pa=br(),Ps=br(),u2=br(0,-1,0),tr=br(),j1=br(),Q1=br(),Sn=br(),La=(b,V,Y,Se,ue,ge,at,ct,gt=0,Ot=0,kn=0)=>{b.setMatrixAt(V,Z1.compose(jo.set(Y,Se,ue),c2.setFromEuler(Op.set(gt,Ot,kn)),K1.set(ge,at,ct)))},Ki=b=>(b=Xn(b,0,1),b*b*(3-2*b)),h2=b=>{let V=Xn((b-.6)/.2,0,1),Y=Xt(V*Ti);return{along:Ki(b/.46),y:b<.3?5.7*Xt(b/.3*Ti/2):b<.6?Fn(5.7,2.3,((b-.3)/.3)**2):b<.8?2.3+.1*Xt(V*38)*Y:Fn(2.3,-5.2,((b-.8)/.2)**2),pitch:b<.14?.5*Ki(b/.14):Fn(.5,-Ti/2,Ki((b-.14)/.38)),roll:.13*Xt(V*32)*Y}},f2=(b,V)=>{let Y=l.sky.k,Se=Xn((b-.6)/.18,0,1),ue=Xt(Se*Ti),ge=37,at=20.5;return{along:Ki(b/.5),y:b<.34?Fn(V,ge,Xt(b/.34*Ti/2)):b<.6?Fn(ge,at,((b-.34)/.26)**2):b<.78?at+.35*Xt(Se*30)*ue:Fn(at,-9.4*Y,((b-.78)/.22)**2),pitch:b<.16?.32*Ki(b/.16):Fn(.32,-Ti/2,Ki((b-.16)/.4)),roll:.06*Xt(Se*26)*ue}},Ru=b=>{let V=(Y,Se,ue)=>b>Y-Se&&b<Y+ue;return b>li-62||V(ie(),24,4)||l.place===3&&(V(Es,28,14)||Qa.some(Y=>Y.lane===pt.lane&&V(Y.at,38,10)))||l.lost&&oc(l).some(Y=>V(Y.at,34,6))},Cu=()=>!!_t.robot&&!J&&!re.up&&re.wind>=1&&l.mode!=="title"&&l.stage==="go"&&!(l.turn>0)&&!dn.cutting&&!dn.tied&&!l.fly&&l.y<.3&&l.run>6&&[0,15,30,45].every(b=>!Ru(l.run+b*l.f));function _f(b=1.25){ke(!0),Object.assign(re,{to:1,k:0,rate:b,wind:0,left:l.mode==="collect"?8:14,clicks:0}),l.stage==="go"&&(l.vy=2.8,l.y=xn(l.y,.01)),cp(!0),xt.count("robot"),ye.visible&&(xt.wool(!1),xt.puffs(M.position,12)),M.getWorldPosition(Sn),xt.burst(Sn.setY(Sn.y+1.4).clone(),22,6)}let bf=(b=.95)=>{re.to&&(re.to=0,re.rate=b,cp(!1))},d2=()=>l.place===2?zg.some(b=>{let V=Jt(b-l.s)%bn;return Ii(V,bn-V)<17}):l.place===3&&pt.lane===1&&Jt(Zi.at-l.run)<24,zp=b=>{l.y>.02||(l.vy=d2()?Ii(b,4.6):b,l.y=.01,Ts(),xt.count("bound"))};function p2(){Te.land(1),re.quake=1,g1(),xt.puffs(Sn.set(Mn(l.s)+l.o,0,-l.s-.5),12);for(let b of lt)!b.gone&&b.fly<0&&b.pay<0&&b.drop>=1&&en(b)&&!k(b)&&Dn(b)>-7&&Dn(b)<13&&we(b,!0)}let ui={t:0,k:0,cool:0,auto:0,due:0},ey=()=>vt.lit&&!re.up&&l.mode!=="title"&&l.stage==="go"&&!l.paused&&!(l.turn>0)&&!l.wet&&!(l.slowT>0)&&!(l.bump>0)&&!dn.cutting&&!dn.tied&&!(l.fly&&l.fly.on)&&l.run<li-(l.sky?200:80)&&!(l.lost&&oc(l).some(b=>b.at-l.run>-4&&b.at-l.run<45));function Iu(b){return ui.t>0||ui.cool>0||!ey()?!1:(ui.t=b?5:3,ui.cool=ui.t+2.5,ui.auto=ui.t+11,ui.due=0,Jh(ui.t),b&&(xt.party(2),ba()),l.vy=xn(l.vy,2.2),l.y=xn(l.y,.01),xt.count("boost"),!0)}function m2(b){ui.cool=xn(0,ui.cool-b),ui.auto=xn(0,ui.auto-b),ui.t>0&&(ui.t-=b)>0&&!ey()&&(ui.t=0,Jh(0)),ui.due>0&&(ui.due-=b)<3?Iu(!0):!ui.t&&!ui.due&&!ui.auto&&!l.gift&&vt.lit&&[0,15,30,45].every(V=>!Ru(l.run+V*l.f)&&!dn.busy(l.run+V*l.f,pt.lane))&&Iu(!1),ui.k+=((ui.t>0?1:0)-ui.k)*Is(ui.t>0?5:2.2,b),ui.k<.002&&(ui.k=0),vt.boost=ui.k}function ty(){return re.up?(re.to&&re.k>.85&&!(l.turn>0)&&zp(9.4),!0):Cu()?(_f(),_t.robot<2&&(_t.robot=2,Bo()),!0):Iu()?!0:(re.wiggle=.5,!1)}function g2(b){if(re.show>=0)v2(b);else if(re.up){let V=ac(l).find(Y=>(Y.at-l.run)*l.f>-12&&(Y.at-l.run)*l.f<44);if(re.to&&re.k>=1&&(re.left-=b,re.left<=0&&l.y<=0&&!V&&!(l.turn>0)&&bf()),re.to&&(Ru(l.run)||l.stage!=="go")&&bf(.8),re.to&&re.k>.9&&l.y<=0&&!(l.turn>0)){let Y=V?(V.at-l.run)*l.f:99;if(Y<12.5&&Y>-9.5){let Se=(Y+12.5)/15.5;Y<9&&(du(),xt.puffs(Sn.set(Mn(l.s)+l.o,0,-l.s),6)),zp(xn(5,8.5*Se)),re.dash=Se,l.speed=xn(l.speed,15.5),xt.count("river")}else l.place===1&&da.some(Se=>(Se.at-l.run)*l.f<6.5&&(Se.at-l.run)*l.f>2)&&zp(9.4)}}else if(_t.robot&&l.mode!=="title"&&!J&&l.stage==="go"){if(re.wind<1&&l.speed>1){let V=no(re.wind*12);re.wind=Ii(1,re.wind+b/(l.mode==="collect"?20:9)),no(re.wind*12)>V&&(re.turnTo=(re.turnTo||0)-Ti/3),re.wind>=1&&(hu(7),st.getWorldPosition(Sn),xt.burst(Sn.clone(),8,3))}if(l.mode==="collect"&&(re.think=(re.think||0)-b)<=0){re.think=.4;let V=ac(l)[1],Y=V?V.at-l.run:0;l.f>0&&Cu()&&(Y>44&&Y<58||!(Y>-10&&Y<260)&&[0,12,24,36,48,60,72].every(Se=>!Ru(l.run+Se)&&!dn.busy(l.run+Se,pt.lane)))&&_f()}}re.up&&(re.k=Xn(re.k+(re.to?b:-b)/re.rate,0,1),!re.to&&re.k<=0&&ke(!1)),re.fiveT=xn(0,re.fiveT-b),re.wiggle=xn(0,re.wiggle-b),st.visible=!!_t.robot&&!$.visible&&!re.up,re.spin+=((re.turnTo||0)-re.spin)*Is(14,b),re.up&&re.to&&re.show<0&&(re.turnTo=(re.turnTo||0)+b*2.4),st.rotation.z=re.spin+.4*re.wiggle*Xt(l.time*40)}function y2(b,V,Y,Se){if(!re.up)return;let ue=dn.friend,ge=0;ue&&(ge=Xn(hl(-(ue.x-M.position.x),-(ue.z-M.position.z)),-1,1)),Te.step(b,V,{k:re.k,speed:Se>=0?0:l.speed,steer:l.steer,lean:l.lean,up:Y,party:l.party>0&&(l.stage!=="go"||l.speed<1),five:re.fiveT>0?re.five:0,face:re.face,look:ge,spin:re.spin,roll:l.wheel,still:l.speed<.6})&&(re.foot=!re.foot,y1(re.foot))}let dl=2.5,Bp=4.3,Hp=6.3,x2=9.2;function v2(b){let V=re.show;re.show+=b;let Y=re.show,Se=gt=>V<gt&&Y>=gt,ue=li-l.run,ge=Mn(l.s+ue),at=-(l.s+ue),ct=qs(ge,at);if(J){$.visible=Y>.4&&Y<3.4;let gt=Ki((Y-.4)/.9),Ot=Ki((Y-1.7)/1);xt.mateHead(Sn);let kn=l.sky?3:1;$.position.set(Fn(ge,Sn.x,Ot),Fn(ct+Fn(1.6,5.8,gt)*kn,Sn.y+2.4*kn,Ot),Fn(at,Sn.z,Ot)),$.rotation.set(0,Y*5,0),$.scale.setScalar(1.5*gt*kn),Se(.45)&&jh(),Se(3.4)&&(xt.burst($.position.clone(),40,8),Ho(),xt.party(3),re.show=-1);return}if($.visible=Y>.4&&Y<dl,$.visible){let gt=Ki((Y-.4)/.8),Ot=Ki((Y-1.3)/(dl-1.3)),kn=Ot*Ot;st.getWorldPosition(Sn),$.position.set(Fn(ge,Sn.x,Ot)+2.6*Xt(Ot*Ti),Fn(ct+Fn(1.6,5.4,gt),Sn.y,kn)+1.8*Xt(Ot*Ti),Fn(at,Sn.z+1.4*Xt(Ot*Ti),Ot)),$.rotation.set(0,(1-Ot)*Y*6,0),$.scale.setScalar(Fn(2.1*gt+.01,_p,kn))}Se(.45)&&jh(),Se(dl)&&(_s(),eo(),re.turnTo=re.spin=0,l.vy=1.6,l.y=xn(l.y,.01),st.getWorldPosition(Sn),xt.burst(Sn.clone(),14,4));for(let gt=0;gt<6;gt++)Se(dl+.25+gt*.27)&&(p1(gt),re.turnTo-=Ti*.72,re.quake=.3+gt*.08);if(Y>dl&&Y<Bp&&!re.up?Pu=.05*((Y-dl)/(Bp-dl)):Pu=0,Se(Bp)&&(_f(1.9),re.turnTo=0),Se(Hp-.4)){let gt=i.position.x-M.position.x,Ot=i.position.z-M.position.z;re.face=hl(-gt,-Ot)+l.yaw}Se(Hp)&&(m1(),re.quake=.5),Se(Hp+.55)&&(xt.party(1e3),Ho(),M.getWorldPosition(Sn),xt.burst(Sn.setY(Sn.y+5).clone(),40,8))}let Pu=0,Ss={up:0,wait:0,dug:-99,fun:0,at:new he};function _2(b,V,Y){let Se=0,ue=0;if(Y)if(Ct.seen&&Ct.steer!==!1)Se=Xn((Jt(Ct.y)<.1?0:Ct.y-.1*Math.sign(Ct.y))/.42,-1,1);else{let at=Xn((-Ze.y-.25)/.6,0,1),ct=Jt(Ze.ry||0)>.15?-Ze.ry:0;Se=Jt(ct)>at?Xn(ct*1.1,-1,1):at,ue=Jt(Ze.rx||0)>.15?Ze.rx:0,!Se&&!ue&&l.run>4&&l.run<30&&(Se=.9*Xt((l.run-4)/26*2*Ti))}else l.mode==="collect"&&(Se=.35*Xt(V*.7));let ge=dn.headroom();return Se=Ii(Se,ge||(Ue.c.id==="crane"?-.5:0)),Ss.wait-=b,Y&&Jt(Se-Ss.up)>.45&&Ss.wait<0&&(n1(Se>Ss.up),Ss.up=Se,Ss.wait=.45),{lift:Se,swing:ue}}function b2(b){Ue.bucket.updateWorldMatrix(!0,!1),Ss.at.set(0,-.36,0).applyMatrix4(Ue.bucket.matrixWorld),b&&(l.scoop=Ss.at);let V=Ss.fun>1.08&&l.fun<=1.08;Ss.fun=l.fun,!(!V||l.stage!=="go"||l.wet)&&(Ue.c.id==="crane"?b1():t1(),xt.puffs(Sn.set(Ss.at.x,0,Ss.at.z),6),xt.count("scoop"),Ss.dug>l.run&&(Ss.dug=-99),l.run-Ss.dug>45&&(l.tally.dig||0)<6&&(Ss.dug=l.run,xt.count("dig"),xt.treat(Sn.set(Ss.at.x,.3,Ss.at.z),1+(l.tally.dig%3===0)),_a()))}let ny=(b,V,Y,Se)=>{let ue=l.scoop;return!!ue&&mc(V-ue.x,(Y-ue.y)*.9,Se-ue.z)<(k(b)?1.8:1.3)};function xc(b){l.time+=b,ut.uTime.value=l.time,Au(b),g2(b);let V=l.mode!=="title",Y=l.mode==="drive"||l.mode==="both",Se=dn.leap(),{sky:ue}=l,ge=ue?ue.k:1,at=tn(),ct=sn();l.zoom=Ii(1,l.zoom+b/3),l.left+=((ue&&l.stage!=="go"?0:1)-l.left)*Is(4,b),ue&&(l.alt=$n(l.run,xn(0,-pt.m))+.3*Xt(l.time*.9));let gt=V&&Ue.c.fast||1,Ot=(l.mode==="drive"?13:l.mode==="both"?10:l.mode==="collect"?8.5:8)*gt;l.slowT=xn(0,l.slowT-b),l.shock=xn(0,l.shock-b),m2(b),Ot*=1+(l.mode==="collect"?.3:.5)*ui.k*(gt>1?.5:1),l.siren=xn(0,l.siren-b),l.wet&&!re.up&&(Ot=Ii(Ot,8.5)),l.slowT>0&&(Ot=Ii(Ot,l.slowV));let kn=Ot;V&&(Ot=dn.speed(Ot)),re.dash>0&&(re.dash-=b,Ot=xn(Ot,15.5));let Ai=l.turn>0;Ai&&(Ot=Ii(Ot,4.2)),l.speed+=(Ot-l.speed)*Is(l.slowT>0||Ot<kn?7:ui.t>0?3:1.7,b),Ot===0&&l.speed<.05&&(l.speed=0),l.bump>0&&(l.speed=0,l.bump=l.bump<.6?0:l.bump*gc(-4.6*b),l.bump||(l.nose=0)),Se>=0&&(l.speed=0);let Tn=Se>=0?ue?f2(Se,l.alt):h2(Se):null;Tn?l.from||(l.from={o:l.o,run:l.run}):l.from=null,Tn&&(l.vo=0,l.o=Fn(l.from.o,0,Tn.along));let Ri=1.2*Xt(l.time*.5),cn=null;Y&&((gn.l||gn.r)&&Ze.on&&performance.now()-(gn.t||0)>1300&&(gn.l=gn.r=0),(gn.l||gn.r)&&l.stage==="go"&&(Ct.x=Xn(Ct.x+(gn.r-gn.l)*b*1.4,-.75,.75),Ct.seen=Ct.steer=!0),Ze.x?(cn=l.f*Math.sign(Ze.x)*Math.pow(Jt(Ze.x),1.4),Ri=l.o+cn*3,Ct.steer=!1):Ct.seen&&Ct.steer!==!1?Ri=l.f*Ct.x*i.aspect*.4245*(ue?ue.back/at:10.5)/(1-On):(Ri=Ze.on?l.o:0,Ze.on&&(cn=0)),Ri=Xn(Ri,-dn.edge(-1),dn.edge(1)));let bi=Ri;V&&(Ri=dn.drift(Ri));let hr=Y&&l.stage==="go"&&Ri===bi,Da=V&&hr&&Ue.c.loose||0,Mi=Math.sign(l.vo),Lu=V&&hr&&!ue?xn(T.slip,Da):0,ly=Mi&&l.o*Mi>dn.edge(Mi)-.6?1:(1-.62*Lu-.08*Da)*(l.bang>.4?.35:1),Du;if(hr&&cn!==null){let te=Xn(cn*(gt>1?9:6.5),(-dn.edge(-1)-l.o)*3,(dn.edge(1)-l.o)*3);Du=(te-l.vo)*(Jt(te)<Jt(l.vo)?8:5)*ly,l.skid=te-l.vo}else{let te=hr?4.4:Y&&l.stage==="go"?6.5:2.4,Yt=(Ri-l.o)*te/2;Du=((hr?Xn(Yt,-7.5,7.5):Yt)-l.vo)*2*te*ly,l.skid=Xn(Yt,-7.5,7.5)-l.vo}let wf=l.f;Ai&&(l.turn=xn(0,l.turn-b),l.spin=l.from0+l.swing*Ti*Ki(1-l.turn/ct),wf=ws(l.spin),l.f=wf<0?-1:1,Du=0,l.skid=0,l.vo=-Xt(l.spin)*l.speed/at,Ri=l.o,!l.turn&&Jt(l.spin)>4&&(l.look-=l.spin,l.spin=0)),l.asked>0&&(l.asked-=b,ds()),l.look+=(l.spin-l.look)*Is(Ai?3.2:4.5,b),l.back=V&&ws(l.look)<0,l.f<0&&!Ai&&(l.run<14||!lt.some(te=>!te.gone&&en(te)&&Dn(te)>-3&&Dn(te)<170)&&!((l.roam-=b)>0))?(l.done1=(l.done1||0)+b)>.35&&(l.done1=0,Os()):l.done1=0,Da?(l.slew+=(62*(Xn(l.skid*l.f*.125,-.75,.75)-l.drift)-6.5*l.slew)*b,l.drift+=l.slew*b,l.squeal-=b,Jt(l.drift)>.34&&l.speed>5&&l.y<.05&&l.squeal<0&&(l.squeal=.09,Sn.set(Mn(l.s)+l.o+1.6*Xt(l.drift),.1,-l.s+1.7*l.f),xt.puffs(Sn,1),l.time>(l.squeak||0)&&(l.squeak=l.time+1.7,c1()))):(l.slew=0,l.drift+=(Xn(l.skid*l.f*.055,-.26,.26)*Lu-l.drift)*Is(6,b)),l.bang=xn(0,l.bang-b),l.vo=Xn(l.vo+Du*b,-11,11),l.stage==="go"||Se>=0?l.o+=l.vo*b:l.vo=0;{let te=(l.speed*wf-l.bump*l.f)*b;l.s+=te,l.run+=te}let cy=l.s>bn?1:l.s<0?-1:0;if(cy){let te=cy*bn;l.s-=te,V||(l.run-=te);for(let Yt of lt)Yt.from&&(Yt.from.z+=te),Yt.to&&(Yt.to.z+=te);for(let Yt of[Gt,Dt,mn])for(let jn of Yt)jn.z+=te;dn.shift(te)}Pe(b),(l.y>0||l.vy>0)&&(l.vy-=17*b,l.y+=l.vy*b,l.y<=0&&(l.y=0,re.up&&l.vy<-5?(l.vy=0,p2()):l.vy<-2.4&&!ue?(l.vy*=-.38,l.y=.01,_s(),Jt(l.o)<oi&&!l.wet&&xt.puffs(Sn.set(Mn(l.s)+l.o,0,-l.s+1),5)):l.vy=0));let uy=Ys(l.s),so=Mn(l.s)+l.o*at,Vr=-l.s,S2=hl(uy*xn(l.speed,1)+(Ai?0:l.f*l.vo*(ue?.8:1)),xn(l.speed,1));l.yaw+=(S2-l.yaw)*Is(ue?5:16,b),l.steer+=((Ai?-.55*l.swing:Xn(l.f*(Ri-l.o)*.16+(Ys(l.s+6*l.f)-uy)*1.2,-.55,.55))-l.steer)*Is(18,b),l.lean+=((Ai?.08*l.swing*Xt(Ti*l.turn/ct):ue?Xn(-l.vo*l.f*.02,-.12,.12):Xn(-Du*l.f*.0016,-.09,.09))-l.lean)*Is(ue?4:9,b);let hy=!ue&&Jt(l.o)<oi-.6,Wp=ue?.002:hy?.012:.03,ii=l.time;dn.lead(b,ii);let ps=Tn?null:l.fly,vc=Tn?Tn.y+l.high*Tn.along:ue?l.alt+ge*l.y:l.y+(ps?ps.y+(ps.z?qs(so,Vr)-qs(so,Vr+ps.z):0):0),Sf=Tn?Vr-Tn.along*(li-(ue?6.8:1.5)-l.from.run):Vr+(ps?ps.z:0),Mf=Tn?Fn(so,Mn(l.s+li-l.run),Tn.along):so;M.visible=Se<1,l.whirl=xn(0,l.whirl-b);let pl=(l.spin-l.yaw-l.drift+4*Ti*(l.whirl>0?Ki(1-l.whirl/1.5):0)+(l.bang>0?l.bangWay*2*Ti*(1-(l.bang/1.25)**2.2):0))*(Tn?1-Tn.along:1);l.facing=pl,Z(Mf,Sf,pl,ue?0:Tn?1-Tn.along:ps&&ps.on?0:1,b),M.position.set(Mf,vc+D.y,Sf),Tn?M.rotation.set(Tn.pitch,pl,Tn.roll,"YXZ"):(l.tilt+=((l.y>.02?l.nose:0)-l.tilt)*Is(11,b),M.rotation.set(Xn(l.vy*.02,-.12,.12)+(ue&&!Ai?.9*l.f*hl($n(l.run+9,xn(0,-pt.m))-$n(l.run-9,xn(0,-pt.m)),18):0)+l.tilt+(l.tall||Ue.c.walks?0:D.pitch),pl,l.tall||Ue.c.walks?0:D.roll,"YXZ")),H(ps);{let te=ue?1/Bn[1]:.6,Yt=(Ue.c.shade||1)*ge;K.position.set(Mf-Bn[0]*vc*te,.055,Sf-Bn[2]*vc*te),He.shade.scale.set(Yt,1,Yt)}K.rotation.y=_e.rotation.y=He.shade.rotation.y=pl-(ws(l.spin)<0?Ti:0),_e.position.copy(K.position),He.shade.position.copy(K.position),He.shade.visible=Se<.36&&!!Ue.shadow&&!(ps&&ps.on),oe.position.copy(K.position),oe.rotation.y=_e.rotation.y+re.face,oe.visible=Se<.36&&re.k>.4,oe.scale.setScalar(Xn(re.k*1.4-.4,.1,1)),K.visible=Se<.36&&!J&&re.k<=.4&&!(ps&&ps.on),_e.visible=Se<.36&&Ue===De&&!(ps&&ps.on),ye.t<1.5&&Ue.fleece&&(ye.t+=b,Ue.fleece.scale.setScalar(xn(.4,1-gc(-ye.t*5)*ws(ye.t*16)*.5)));let Gp=Ii(1,l.speed/6),M2=Wp*(Xt(ii*21)+Xt(ii*33.7))*Gp+.006*Xt(ii*40)+.012,{c:ml}=Ue,E2=ml.walks||ml.float!==void 0;for(let te of Ue.halves)E2?(te.shell.rotation.set(0,0,ml.bank?0:-l.lean*1.2),te.shell.position.y=(ml.float||0)*(1+.35*Xt(ii*2.3))*(Tn?1-Tn.along:1)):(te.shell.rotation.set(Wp*.35*Xt(ii*17)*Gp,0,-l.lean*(ml.bank?0:1)+Wp*.4*Xt(ii*13.3)*Gp),te.shell.position.y=M2+.9*Jt(te.shell.rotation.z)+1.7*Jt(te.shell.rotation.x));if(ml.bank&&(Ue.root.rotation.z=l.lean*ml.bank*(Tn?1-Tn.along:1)),Pu)for(let te of I)te.shell.rotation.z+=Pu*Xt(ii*47);if(Ue.halves.length>1){let[te,Yt]=Ue.halves;te.g.position.z=-l.gap,Yt.g.position.z=l.gap*.85,te.g.rotation.x=Xn(l.gap,-.2,1.3)*.14,Yt.g.rotation.x=-Xn(l.gap,-.2,1.3)*.12,Ue.part&&Ue.part(l.gap>.01)}if(M.scale.z=l.gap<0?1+l.gap:ge,l.wheel-=l.speed*b/.52,Ue.wheels.forEach((te,Yt)=>{te.w.rotation.x=l.wheel*.52/(te.r||.52),te.hub.rotation.y=(J?te.steers:Yt<2)?-l.steer:0}),l.fun=xn(0,(l.fun||0)-b),J){let te=dn.friend,Yt=null;if(te){let Di=hl(-(te.x-Mf),-(te.z-Sf));Yt=Xn(hl(Xt(Di-pl),ws(Di-pl)),-1.25,1.25)}let jn={speed:l.speed,steer:l.steer,lean:l.lean,up:ue?0:vc-(ps?ps.y:0),sky:!!ue,spin:l.roll,brace:!!(ps&&ps.on),shock:l.shock>0,party:l.party>0,look:Yt,dive:Tn?Tn.along:0,low:!V,fun:l.fun,slide:Jt(l.drift)+(l.bang>0?1:0),siren:V&&l.siren>0,...Ue.bucket?_2(b,ii,Y&&l.stage==="go"&&!Tn):null};Ue===De&&(Ut.root.rotation.z=-l.lean*1.2,Ut.root.position.y=Tn?-.9*Tn.along:0),(Ue===De?Ut.step(b,ii,jn):Ue.move(b,ii,jn))&&V&&(Ue===De?i1:_1)(l.foot=!l.foot),l.scoop=null,Ue.bucket&&V&&!Tn&&b2(Y&&l.stage==="go")}re.up||vt.step(b,ii,l.speed,l.steer,Xn(-l.face,-1.2,1.2)),y2(b,ii,Tn?0:vc,Se),Ve(b,ii),l.tip>0&&(l.tip-=b)<=0&&(nn("tip").className="");let _c=l.grab>0&&l.target?l.target:null,fy=1e9;if(!_c&&V)for(let te of lt){let Yt=Dn(te);!te.gone&&!te.low&&en(te)&&te.fly<0&&te.pay<0&&te.drop>=1&&Yt>(ue?8:-2)&&Yt<(ue?62:26)&&Yt<fy&&(fy=Yt,_c=te)}l.grab=xn(0,l.grab-b),l.party=xn(0,l.party-b),M.updateMatrixWorld();let bc=.35*Xt(ii*.6),Ef=0,Nu=0,T2=0;if(_c){let te=Vn(_c);Ps.set(Yi(_c),vn(_c),-te),be.worldToLocal(Ps),bc=Xn(hl(Ps.x,-Ps.z+1.5)*1.15,-1.7,1.7),Nu=Xn(1-(mc(Ps.x,Ps.z)-3)/14,.25,1),Ef=Xn((Ps.y-1)*.12,0,.5)}l.mode==="title"&&(bc=Xt(ii*.7)*.5),dn.lookAtStall?(bc=1.25,Ef=.15,Nu=0):(l.stage==="chest"||l.stage==="open"||l.stage==="end")&&(bc=0,Nu=0),l.party>0&&(bc=l.party>.5?Ti-.35:0),P(l.stage==="shop"),l.hat!==Me&&(Me=l.hat,de.setHat(l.hat?p[l.hat]:null,l.hat==="mine"?(mr[_t.looks[0].hat]||{}).over:Zv(l.hat).over,l.hat==="mine"?(mr[_t.looks[0].hat]||{}).m:l.hat)),de.sway(ii,l.speed*.5),Vt.head.rotation.y=Xn(-l.steer*.7,-.4,.4),l.face+=(bc-l.face)*Is(l.party?7:8,b),ee.rotation.y=-l.face,We.rotation.set(-Ef*.6,0,.05*Xt(ii*3)),de.legs.rotation.y=-l.face*.75;let dy=0,gl=0;zt.t>=0&&(zt.t+=b,gl=Ii(1,zt.t/zt.long),dy=(Wt+.9*(zt.long-Pt))*(1-Math.pow(Jt(2*gl-1),2+2.4*(zt.long-Pt))),gl>=1&&(zt.t=-1,zt.land=0,_s())),zt.land+=b,(l.party>0||l.stage!=="go")&&(zt.land=9);let qp=zt.t>=0&&zt.kind===1?-2*Ti*Ki((gl-.12)/.72):0,A2=zt.t>=0&&zt.kind===2?2*Ti*Ki((gl-.08)/.8):0,py=zt.t>=0&&zt.kind===3?Xt(gl*Ti):0,Xp=zt.t>=0?-.1*Xt(Ii(1,gl*3)*Ti)-.2*py:zt.land<.6?.2*gc(-zt.land*7)*ws(zt.land*22):0;be.rotation.set(qp,A2,.35*py*Xt(ii*20)),be.scale.set(1+Xp*.5,1-Xp,1+Xp*.5),be.position.x=ot[0],be.position.z=ot[2]-1*Xt(qp),be.position.y=ot[1]+dy+1*(1-ws(qp))+(l.party>0&&zt.t<0?Jt(Xt(ii*9))*.28:0)+(J||re.up?0:xn(0,B.position.y));let Tf=l.grab>0;it.forEach((te,Yt)=>{let jn=Yt?1:-1,Di=Yt===1;T2=Di,l.shock>0?Ps.set(jn*(.35+.1*Xt(ii*30)),1,-.1):zt.t>=0?Ps.set(jn*(zt.kind===0?1.1:zt.kind===3?.25:.45),zt.kind===3?.2:1,zt.kind===3?-.9:-.1):l.brace?Ps.set(jn*.16,1,.02):l.five===jn?Ps.set(jn*.95,.85+.12*Xt(ii*9),-.35):l.hold&&Di?Ps.set(.42+.22*Xt(ii*9),1,-.25):l.party>0?Ps.set(jn*(.55+.25*Xt(ii*16)),1,.1):l.mode==="title"&&Di?Ps.set(.75+.35*Xt(ii*7),1,-.2):Di&&(Nu>0||Tf)?Ps.set(.25,Fn(-.1,.75,Tf?1:Nu)+Ef,Tf?-1.1:-.75):Ps.set(jn*.85,-.75+.08*Xt(ii*5),.15),vf.setFromUnitVectors(u2,Ps.normalize()),te.quaternion.slerp(vf,Is(Tf?26:9,b))}),it[1].updateWorldMatrix(!0,!1),Pa.set(0,-.55,0).applyMatrix4(it[1].matrixWorld),Ge.step(b,ii);let my=(te,Yt,jn,Di,qr,Fi)=>{te.drop=1,we(te,!0,1),!(te.fly<0)&&(Sn.set(Yt,jn,Di),Ge.hatch>=-.9?(te.fly=-1,te.dur=0,Mt(te,Sn)):Ge.bite(te,Sn,te.big*Af/Ge.size,Op.set(0,qr,Fi)))};Ye=l.mode==="collect"&&Ct.seen&&l.stage==="go"?Et():null;let wc=l.camYaw-l.look,R2=Ai||Jt(l.spin-l.look)>.3,Yp=[0,0,0,0,0,0],$p=ue?230:95,Af=ue?2.3:1,Wr=0,Jp=0,gy=0,yy=0;if(lt.forEach(te=>{if(te.gone)return;let Yt=Dn(te);if(te.fly<0&&te.pay<0&&te.drop>=1&&(Yt>$p||Yt<(R2?-$p:ue?-34:-12)))return;let jn=Vn(te),Di=.22*Xt(te.i*2.3),qr=1+.045*Xt(te.i*3.7),Fi=Yi(te),es=vn(te)+(k(te)?3.4*Ki(re.k):0)+.12*Af*Xt(ii*2.6+te.i),Ms=-jn,Ni=1,Qo=.55*Xt(ii*2.1+te.i*.8);if(te.pay>=0){te.wait-=b,te.wait<0&&(te.pay+=b/.55);let rs=Ii(1,te.pay);Fi=Fn(te.from.x,te.to.x,rs),es=Fn(te.from.y,te.to.y,rs)+Xt(rs*Ti)*1.6,Ms=Fn(te.from.z,te.to.z,rs),Ni=te.pay>0?.75:0,Qo=rs*10,te.pay>=1&&(te.pay=-1,te.gone=!0,Ni=0)}else if(te.drop<1){te.wait-=b,te.wait<0&&(te.drop=Ii(1,te.drop+b/.75));let rs=te.drop;Fi=Fn(te.from.x,Fi,rs),Ms=Fn(te.from.z,Ms,rs),es=Fn(te.from.y,te.y,rs)+Xt(rs*Ti)*3,Ni=te.wait<0?Ii(1,rs*8):0,Qo=rs*12,rs>.12&&rs<1&&Ge.takes(te,Fi,-Ms,es)&&my(te,Fi,es,Ms,Qo-wc,Di)}else if(te.fly<0){let rs=zt.t>=0&&l.stage==="go",ro=Jt(Fi-so);if(ue&&Jt(Yt)<14&&(es=xn(es,vc+ge*1.75+2.2+xn(0,-(Fi-so)*l.f*Xt(Ue.root.rotation.z)))),Ge.takes(te,Fi,jn,es)?my(te,Fi,es,Ms,Qo-wc,Di):te.low||((ue?k(te)?rs&&Yt>0&&Yt<19&&ro<11:Y&&l.stage==="go"&&Yt>4&&Yt<15&&ro<8:k(te)?rs&&Jt(Yt)<3.2&&ro<4.2||ny(te,Fi,es,Ms):Y&&l.stage==="go"&&Jt(Yt-.6)<2.3&&ro<2.7+1.3*re.k||ny(te,Fi,es,Ms))?we(te,!0):rs&&l.mode==="collect"&&!k(te)&&en(te)&&!zt.got&&Yt>(ue?6:-3)&&Yt<(ue?36:10)&&(zt.got=!0,we(te))),te.gone)return;te.fly<0&&(te.big+=((te===Ye?1.4:l.mode==="collect"?1.12:1)-te.big)*Is(14,b)),Ni=l.mode==="title"?0:Af*te.big*Xn(($p-Jt(Yt))/(ue?60:15),0,1)*l.left}if(te.gone)return;if(te.fly>=0&&te.by){if(te.fly+=b/te.dur,Ni=Ge.gulp(te,Ii(1,te.fly),Sn,vf)*Ge.size,Fi=Sn.x,es=Sn.y,Ms=Sn.z,te.fly>=1){te.fly=-1,te.dur=0,Ge.ate(),Mt(te,Ge.lips(Sn));return}}else if(te.fly>=0){let rs=te.from.distanceTo(Pa);te.dur=te.dur&&te.fly>0?te.dur:Xn(rs*.018,.2,.5),te.fly+=b/te.dur;let ro=Ii(1,te.fly),Df=ro*ro*(3-2*ro);Fi=Fn(te.from.x,Pa.x,Df),es=Fn(te.from.y,Pa.y+.35*ge,Df)+Xt(ro*Ti)*.8*ge,Ms=Fn(te.from.z,Pa.z,Df),Ni=Fn(te.big*Af,.55*ge,Df),Qo=ro*9,es=Ge.over(Fi,es,Ms,Ni,ro),l.grab=xn(l.grab,.1),l.target=te,te.fly>=1&&(te.fly=-1,te.dur=0,Mt(te,Pa),Ni=0)}if(Yt<0&&Ni>0&&(Ni*=Xn((mc(i.position.x-Fi,i.position.y-es,i.position.z-Ms)-1.6)/3,0,1)),Ni<.01||te.gone||Wr>=rt)return;let U2=Wr++,tm=te.i%3+(Jt(Yt)>24?3:0);te.kind==="loon"?Yp[tm]<6&&La(hn[tm],Yp[tm]++,Fi,es,Ms,Ni,Ni,Ni,.05*Xt(ii*1.7+te.i),Qo*.6-wc,.1*Xt(ii*1.3+te.i*2)):te.fly>=0&&te.by?Bt.setMatrixAt(Jp++,Z1.compose(jo.set(Fi,es,Ms),vf,K1.set(Ni,Ni*qr,Ni))):te.fly<0&&Jt(Yt)>(ue?95:56)?La(dt,yy++,Fi,es,Ms,Ni,Ni*qr,Ni,0,-wc+Qo,Di):te.fly<0&&Jt(Yt)>(ue?11:24)?La(Ht,gy++,Fi,es,Ms,Ni,Ni*qr,Ni,0,-wc+Qo,Di):La(Bt,Jp++,Fi,es,Ms,Ni,Ni*qr,Ni,0,-wc+Qo,Di);let wy=xn(0,es)/Bn[1];La(Qe,U2,Fi-Bn[0]*wy,0,Ms-Bn[2]*wy,1.5*Ni,1,1.15*Ni)}),hn.forEach((te,Yt)=>{te.count=Yp[Yt],te.instanceMatrix.needsUpdate=!0}),Qe.count=Wr,Bt.count=Jp,Ht.count=gy,dt.count=yy,dt.instanceMatrix.needsUpdate=Ht.instanceMatrix.needsUpdate=Bt.instanceMatrix.needsUpdate=Qe.instanceMatrix.needsUpdate=!0,l.puffT-=b,l.puffT<=0&&!ue&&T.wet>.35&&!l.wet&&l.speed>3&&l.y<.1&&Se<0){l.puffT=.11-.07*Ii(1,Jt(l.drift)*4),l.side=!l.side;let te=l.side?1:-1;xt.drops(Sn.set(so+te*1,.12,Vr+1.7*l.f),1,.9,!0)}if(l.puffT<=0&&hy&&!l.wet&&l.speed>1&&l.y<.1&&Se<0){l.puffT=(Ai?.14:.34)/l.speed,l.side=!l.side;let te=Gt.find(Yt=>Yt.t>=Yt.life);if(te){let Yt=l.side?1:-1,jn=ws(l.yaw-l.spin),Di=Xt(l.yaw-l.spin),qr=Yt*.98,Fi=1.75+Li()*.3;Object.assign(te,{t:0,life:.75+Li()*.5,x:so+qr*jn-Fi*Di,y:.16,z:Vr+Fi*jn+qr*Di,vx:Yt*(.9+Li()*1.9)+l.vo*.4,vy:.5+Li()*1,vz:-l.speed*wf*.8,size:.3+Li()*.32,r:Li()*6})}}Wr=0,Gt.forEach(te=>{if(te.t+=b,te.t>=te.life)return;let Yt=Wr++,jn=te.t/te.life,Di=te.size*Ii(1,jn*5)*(.45+jn*1.5)*Ii(1,(1-jn)*2.2);te.vz*=gc(-1.5*b),te.vx*=gc(-1.2*b),te.x+=te.vx*b,te.y+=te.vy*b,te.z+=te.vz*b,La(ci,Yt,te.x,te.y,te.z,Di,Di*.86,Di,te.r+jn*1.5,te.r,jn)}),ci.count=Wr,ci.instanceMatrix.needsUpdate=!0,Wr=0,Dt.forEach(te=>{if(te.t+=b,te.t>=te.life)return;let Yt=Wr++;te.vy-=9*ge*b,te.x+=te.vx*b,te.y+=te.vy*b,te.z+=te.vz*b;let jn=te.size*Ii(1,(1-te.t/te.life)*3);La(ve,Yt,te.x,te.y,te.z,jn*1.25,jn*(.75+Yt%3*.15),jn,te.t*7,te.t*5,Yt)}),ve.count=Wr,ve.instanceMatrix.needsUpdate=!0,Wr=0,mn.forEach(te=>{if(te.t+=b,te.t>=te.life||te.y<0){te.t=9;return}let Yt=Wr++;te.vy-=12*b,te.x+=te.vx*b,te.y+=te.vy*b,te.z+=te.vz*b;let jn=te.size*Ii(1,(1-te.t/te.life)*3);La(Lt,Yt,te.x,te.y,te.z,jn,jn*1.25,jn,te.t*4,0,0)}),Lt.count=Wr,Lt.instanceMatrix.needsUpdate=!0;let Zp=dn.step(b,ii);if(Zp&&!l.wet&&V&&du(),l.wet=Zp&&!(re.up&&l.y>.6),Zp&&l.speed>1&&(l.sprayT=(l.sprayT||0)-b)<0){l.sprayT=.045,l.side=!l.side;let te=l.side?1:-1;xt.drops(Sn.set(so+te*1.05,.15,Vr+(Li()-.4)*3),1,1.8)}let C2=(l.place!==2?1:V?.55:0)*hl(l.f*(Mn(l.s+16*l.f)-Mn(l.s)),16);l.camYaw+=(C2-l.camYaw)*Is(3,b),l.view+=((V?1:0)-l.view)*Is(2.6,b),Jt(l.view-(V?1:0))<.002&&(l.view=V?1:0);let Gr=l.view,yl=xn(Ue.c.tall||0,1.25*Ki(re.k)),ku=Ue.c.sky?1-Gr:0,I2=Fn(Ti+.86-.36*ku+(l.place===2?0:.1*Xt(ii*.25)),0,Gr),P2=Fn(10.4+2.6*yl+11.5*ku,9.3+2.4*yl+1.1*xn(0,Ue.back-2.95),Gr)+Xt(Gr*Ti)*2.5,L2=Fn(2.3+.5*yl+3.2*ku,4.7+2.1*yl,Gr),D2=Fn(1,On,Gr),xy=(l.run-Zi.at)*l.f,N2=V&&l.place===3&&pt.lane===1?Ki((xy+14)/10)*Ki((32-xy)/9):0,Kp=Mn(l.s)+D2*l.o*at,Rf=l.camYaw-l.look,vy=Rf+I2,_y=P2+1.5*xn(ui.k,.7*Ki((l.speed-15)/9))*Gr;i.position.set(Kp-Xt(vy)*_y,L2+.8*Xt(l.look)**2-dn.low()*Fn(.7,2,Ue.c.tall||0)-N2*2.1*yl,Vr+ws(vy)*_y);let by=Fn(0,7,Gr);if(tr.set(Kp+Xt(Rf)*by,Fn(.1+1.1*yl+1.5*ku,1.15+.3*yl,Gr),Vr-ws(Rf)*by),ue){let te=Ki(l.zoom),Yt=Rf,jn=Fn(1.5,ue.back+7*xn(ui.k,0),te),Di=Fn(16,24,te),qr=Fn(Mn(l.s)+l.o*at,Kp,te);i.position.set(qr-Xt(Yt)*jn,l.alt+Fn(13.5,ue.up,te)+7*Xt(te*Ti)+2*Xt(l.look)**2,Vr+ws(Yt)*jn),tr.set(qr+Xt(Yt)*Di,l.alt+Fn(7,-2.5,te),Vr-ws(Yt)*Di)}i.lookAt(tr);let jp=V&&dn.camera(j1,Q1);if(l.peek+=((jp?1:0)-l.peek)*Is(dn.cutting?6:jp?2.6:3.2,b),!jp&&l.peek<.003&&(l.peek=0),l.peek>0){let te=l.peek*l.peek*(3-2*l.peek);i.position.lerp(j1,te),tr.lerp(Q1,te)}if(l.place===2&&!ue&&(l.quake=xn(0,l.quake-b*1.6),i.position.y+=Th(i.position.z)+.1*l.quake*Xt(ii*38),tr.y+=Th(tr.z)+.55*Gr*(1-l.peek)),l.place===3&&!ue){let te=qs(so,Vr),Yt=qs(i.position.x,i.position.z);i.position.y+=Fn(xn(Fn(te,Yt,.45),Yt-1.4),te,l.peek),tr.y+=Fn(Fn(te,qs(tr.x,tr.z),.5),te,l.peek)+1.1*dn.gaze(b)*(1-l.peek)}if(re.up&&l.y>0&&!Tn&&(i.position.y+=.5*l.y*(1-l.peek),tr.y+=.62*l.y*(1-l.peek)),re.quake>0&&(re.quake=xn(0,re.quake-b*2.6),i.position.y+=.16*re.quake*Xt(ii*40)),Gr<1){let te=tr.x-i.position.x,Yt=tr.z-i.position.z,jn=mc(te,Yt),Di=(1.15+1.7*ku)*(1-Gr);tr.x+=Yt/jn*Di,tr.z-=te/jn*Di}i.lookAt(tr),i.updateMatrixWorld(),ue&&(ut.uUnder.value=(l.place===2?1.2:.85)*bv(i.position.y),ut.uHigh.value=xn(0,i.position.y-10));let Cf=nn("hint"),If=V&&dn.hint(Sn);If&&(Sn.y+=Ah(Sn.x,Sn.z,i.position),Sn.project(i),Cf.style.transform=`translate(${((Sn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-Sn.y)/2*innerHeight).toFixed(1)}px)`),If!==Cf.on&&(Cf.on=If,Cf.style.display=If?"block":"none");let k2=l.mode==="collect",Pf=Y&&_t.robot===1&&Cu()||V&&k2&&l.stage==="go"&&l.f>0&&!Ai&&zt.t<0&&(dn.hungry||(l.tally.high||0)<5&&lt.some(te=>!te.gone&&k(te)&&te.fly<0&&Dn(te)>(ue?6:-1)&&Dn(te)<(ue?34:9)&&en(te)&&Jt(Yi(te)-so)<4.2*at)),Lf=nn("tap");Pf&&(xt.mateHead(Sn),Sn.y+=Cn(Sn.x,Sn.z),Sn.project(i),Lf.style.transform=`translate(${((Sn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-Sn.y)/2*innerHeight).toFixed(1)}px)`),Pf!==Lf.on&&(Lf.on=Pf,Lf.className=Pf?"on":"");let Qp=Y&&Cu();Qp!==re.shown&&(re.shown=Qp,document.body.classList.toggle("botready",Qp));let em=V&&l.stage==="go"&&l.run<fn()&&!dn.cutting&&!dn.tied&&(l.f<0||Ai||l.run>14&&Kn());em!==l.able&&(l.able=em,document.body.classList.toggle("turnable",em)),S.update(l.s,i.position,ii,!V,l.back),T.step(b),tp(V&&Se<0&&!!Ue.c.engine&&!re.up,Xn(Jt(l.vo)/8+(gt>1?.7*Ii(1,l.speed/26):0),0,1),Ue.c.engine),fp(Ue.c.voice,V&&dp(Ue.c.voice)&&l.stage==="go"&&l.siren>0?.85:0)}let w2=function(){this.array=null};for(let b of E)b.root.traverse(V=>{if(V.geometry&&V.geometry.boundingSphere)for(let Y of[...Object.values(V.geometry.attributes),V.geometry.index])Y&&Y.onUpload(w2)});n.addEventListener("webglcontextlost",()=>location.reload()),_t.car!=="ute"&&_t.car!=="dino"&&await He.load(_t.car).catch(()=>{_t.car="ute"});for(let b of E)b.showAll(!0);fe(De),Ut.colour([24,154,148]),ne.visible=!0,vt.show(Nr.map(b=>b.id)),xc(.016),I.forEach(b=>{b.g.visible=!0}),_e.visible=He.shade.visible=oe.visible=Te.root.visible=$.visible=st.visible=ne.visible=ye.visible=!0,Ge.showAll(!0),dn.showAll(!0),T.showAll(!0);for(let b of[Bt,Ht,Qe,...hn,ci,ve,Lt])b.count=1;e.compile(t,i),e.render(t,i),J1(0),Si.step(.016),M.visible=!0,e.compile(Si.scene,Si.camera),Si.paint(),Si.close(),Sr.dispose(),Sr=null,T.showAll(!1),He.shade.visible=oe.visible=Te.root.visible=$.visible=st.visible=!1,Ge.showAll(!1),fe(Fe(_t.car)),ne.visible=ye.visible=!1,C(),At(0),Qt(0,!0),xc(.016);for(let b of E)b.showAll(!1);dn.showAll(!1),bt(_t.place),l.camYaw=Ys(l.s),dn.fresh(),T.force("sun"),xc(.016),Ee(),document.body.className="title",nn("loading").remove();let Vp=performance.now(),iy=0;window.ASSETS||fetch(r2("people.bin")).then(b=>b.ok?b.arrayBuffer():Promise.reject(b.status)).then(b=>{q=$g(Rh(b)),Si.redress()}).catch(()=>{});function sy(b){requestAnimationFrame(sy);let V=Xn((b-Vp)/1e3,.001,.05);Vp=b;let Y=performance.now();Ko.sound=Kg(V),Ko.tick(b,iy),ce.on?Au(V):Si.S.on?(Au(V),Si.step(V),Si.paint()):(l.paused?Au(V):xc(V),e.render(t,i)),iy=performance.now()-Y}requestAnimationFrame(sy);let ry=e.getContext(),oy=ry.getExtension("WEBGL_debug_renderer_info"),ay=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);zs=`${ay?"Chromium "+ay[1]:"browser ?"} \xB7 ${oy?ry.getParameter(oy.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,er(),window.__game={jets:ui,fire:Iu,yard:ce,pad:Au,bot:Te,B:re,canStand:Cu,noRoom:Ru,standUp:_f,foldUp:bf,robotPress:ty,tailKey:st,flyKey:$,fork:pt,gap:ti,mid:gi,laneX:Nl,hillAt:qs,split:Pe,wool:ye,coinX:Yi,layCoins:ae,heave:Th,ute:M,roadX:Mn,settle:bt,lands:E,mount:fe,ride:Ut,garage:He,bring:tt,quick:Fe,get car(){return Ue},pal:Ge,treats:Ce,toys:vt,spring:zt,tap:Wn,turnRound:Os,grabCoin:we,coinS:Vn,ahead:Dn,full:Le,gift:ne,about:er,get riding(){return J},G:l,coins:lt,renderer:e,stats:Ko,ptr:Ct,camera:i,step:xc,scene:t,level:dn,go:Ft,act:xt,choose:j,stick:Ze,builder:Si,saved:_t,dress:C,buddy:de,driver:Vt,weather:T},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(b=>b.json()).then(({version:b})=>{b!==39&&new URLSearchParams(location.search).get("v")!==String(b)&&location.replace(`?v=${b}`)}).catch(()=>{})}YT().catch(n=>{G1(n&&n.message||n),nn("loading")&&window.stuck()});})();
