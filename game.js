/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var f2=Object.defineProperty;var d2=(n,e)=>{for(var t in e)f2(n,t,{get:e[t],enumerable:!0})};var Cx=0,ym=1,Ix=2;var th=1,Px=2,Bc=3,Oa=0,Ts=1,_o=2,bl=0,Hc=1,vm=2,_m=3,bm=4,Ld=5;var wl=100,Lx=101,Dx=102,Nx=103,Ux=104,nh=200,Dd=201,Nd=202,kx=203,wm=204,Sm=205,Fx=206,Ox=207,zx=208,Bx=209,Hx=210,Vx=211,Wx=212,Gx=213,qx=214,Qf=0,ed=1,td=2,Lc=3,nd=4,id=5,sd=6,rd=7,Mm=0,Xx=1,Yx=2,bo=0,Em=1,Tm=2,Am=3,Rm=4,Cm=5,Im=6,Pm=7;var Lm=300,ta=301,za=302,ih=303,sh=304,Da=1e3,go=1001,od=1002,wi=1003,Ud=1004;var Dm=1005;var Hi=1006,$x=1007;var Or=1008;var br=1009,Nm=1010,Um=1011,Vc=1012,kd=1013,jr=1014,wr=1015,Qr=1016,Fd=1017,Od=1018,Sl=1020,km=35902,Fm=35899,Om=1021,zm=1022,Ys=1023,yo=1026,wo=1027,Wc=1028,zd=1029,Ba=1030,Bd=1031;var Hd=1033,rh=33776,oh=33777,ah=33778,lh=33779,Vd=35840,Wd=35841,Gd=35842,qd=35843,Xd=36196,Yd=37492,$d=37496,Jd=37488,Zd=37489,ch=37490,Kd=37491,jd=37808,Qd=37809,e0=37810,t0=37811,n0=37812,i0=37813,s0=37814,r0=37815,o0=37816,a0=37817,l0=37818,c0=37819,u0=37820,h0=37821,f0=36492,d0=36494,p0=36495,m0=36283,g0=36284,uh=36285,x0=36286;var Fu=2300,ad=2301,Zf=2302,fm=2303,dm=2400,pm=2401,mm=2402;var Jx=3200;var Bm=0,Zx=1,na="",yr="srgb",xl="srgb-linear",Ou="linear",vi="srgb";var Kf=7680;var Kx=519,jx=512,Qx=513,ey=514,Hm=515,ty=516,ny=517,Vm=518,Wm=519,iy=35044,Ml=35048;var Gm="300 es",Ur=2e3,zu=2001;function p2(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var m2={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(m2.Float16Array=Float16Array);function g2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Dc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sy(){let n=Dc("canvas");return n.style.display="block",n}var nx={},Nc=null;function qm(...n){let e="THREE."+n.shift();Nc?Nc("log",e,...n):console.log(e,...n)}function ry(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Mn(...n){n=ry(n);let e="THREE."+n.shift();if(Nc)Nc("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Sn(...n){n=ry(n);let e="THREE."+n.shift();if(Nc)Nc("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function xo(...n){let e=n.join(" ");e in nx||(nx[e]=!0,Mn(...n))}function oy(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var ay={[Qf]:Qf,[td]:sd,[nd]:nd,[Lc]:id,[ed]:ed,[sd]:td,[rd]:rd,[id]:Lc},vo=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ns=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wp=Math.PI/180,ld=180/Math.PI;function hh(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ns[n&255]+Ns[n>>8&255]+Ns[n>>16&255]+Ns[n>>24&255]+"-"+Ns[e&255]+Ns[e>>8&255]+"-"+Ns[e>>16&15|64]+Ns[e>>24&255]+"-"+Ns[t&63|128]+Ns[t>>8&255]+"-"+Ns[t>>16&255]+Ns[t>>24&255]+Ns[i&255]+Ns[i>>8&255]+Ns[i>>16&255]+Ns[i>>24&255]).toLowerCase()}function Zn(n,e,t){return Math.max(e,Math.min(t,n))}function x2(n,e){return(n%e+e)%e}function Gp(n,e,t){return(1-t)*n+t*e}function y0(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Xm(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function y2(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Xm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function v2(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Xm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Km=class Km{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Zn(this.x,e.x,t.x),this.y=Zn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Zn(this.x,e,t),this.y=Zn(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Zn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Km.prototype.isVector2=!0;var On=Km,ti=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,l){let a=i[s+0],u=i[s+1],g=i[s+2],m=i[s+3],h=r[o+0],y=r[o+1],w=r[o+2],A=r[o+3];if(m!==A||a!==h||u!==y||g!==w){let f=a*h+u*y+g*w+m*A;f<0&&(h=-h,y=-y,w=-w,A=-A,f=-f);let d=1-l;if(f<.9995){let v=Math.acos(f),S=Math.sin(v);d=Math.sin(d*v)/S,l=Math.sin(l*v)/S,a=a*d+h*l,u=u*d+y*l,g=g*d+w*l,m=m*d+A*l}else{a=a*d+h*l,u=u*d+y*l,g=g*d+w*l,m=m*d+A*l;let v=1/Math.sqrt(a*a+u*u+g*g+m*m);a*=v,u*=v,g*=v,m*=v}}e[t]=a,e[t+1]=u,e[t+2]=g,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,r,o){let l=i[s],a=i[s+1],u=i[s+2],g=i[s+3],m=r[o],h=r[o+1],y=r[o+2],w=r[o+3];return e[t]=l*w+g*m+a*y-u*h,e[t+1]=a*w+g*h+u*m-l*y,e[t+2]=u*w+g*y+l*h-a*m,e[t+3]=g*w-l*m-a*h-u*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,u=l(i/2),g=l(s/2),m=l(r/2),h=a(i/2),y=a(s/2),w=a(r/2);switch(o){case"XYZ":this._x=h*g*m+u*y*w,this._y=u*y*m-h*g*w,this._z=u*g*w+h*y*m,this._w=u*g*m-h*y*w;break;case"YXZ":this._x=h*g*m+u*y*w,this._y=u*y*m-h*g*w,this._z=u*g*w-h*y*m,this._w=u*g*m+h*y*w;break;case"ZXY":this._x=h*g*m-u*y*w,this._y=u*y*m+h*g*w,this._z=u*g*w+h*y*m,this._w=u*g*m-h*y*w;break;case"ZYX":this._x=h*g*m-u*y*w,this._y=u*y*m+h*g*w,this._z=u*g*w-h*y*m,this._w=u*g*m+h*y*w;break;case"YZX":this._x=h*g*m+u*y*w,this._y=u*y*m+h*g*w,this._z=u*g*w-h*y*m,this._w=u*g*m-h*y*w;break;case"XZY":this._x=h*g*m-u*y*w,this._y=u*y*m-h*g*w,this._z=u*g*w+h*y*m,this._w=u*g*m+h*y*w;break;default:Mn("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],u=t[2],g=t[6],m=t[10],h=i+l+m;if(h>0){let y=.5/Math.sqrt(h+1);this._w=.25/y,this._x=(g-a)*y,this._y=(r-u)*y,this._z=(o-s)*y}else if(i>l&&i>m){let y=2*Math.sqrt(1+i-l-m);this._w=(g-a)/y,this._x=.25*y,this._y=(s+o)/y,this._z=(r+u)/y}else if(l>m){let y=2*Math.sqrt(1+l-i-m);this._w=(r-u)/y,this._x=(s+o)/y,this._y=.25*y,this._z=(a+g)/y}else{let y=2*Math.sqrt(1+m-i-l);this._w=(o-s)/y,this._x=(r+u)/y,this._y=(a+g)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Zn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,u=t._z,g=t._w;return this._x=i*g+o*l+s*u-r*a,this._y=s*g+o*a+r*l-i*u,this._z=r*g+o*u+i*a-s*l,this._w=o*g-i*l-s*a-r*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let u=Math.acos(l),g=Math.sin(u);a=Math.sin(a*u)/g,t=Math.sin(t*u)/g,this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jm=class jm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ix.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ix.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,u=2*(o*s-l*i),g=2*(l*t-r*s),m=2*(r*i-o*t);return this.x=t+a*u+o*m-l*g,this.y=i+a*g+l*u-r*m,this.z=s+a*m+r*g-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Zn(this.x,e.x,t.x),this.y=Zn(this.y,e.y,t.y),this.z=Zn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Zn(this.x,e,t),this.y=Zn(this.y,e,t),this.z=Zn(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-i*a,this.z=i*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return qp.copy(this).projectOnVector(e),this.sub(qp)}reflect(e){return this.sub(qp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Zn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jm.prototype.isVector3=!0;var fe=jm,qp=new fe,ix=new ti,Qm=class Qm{constructor(e,t,i,s,r,o,l,a,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,u)}set(e,t,i,s,r,o,l,a,u){let g=this.elements;return g[0]=e,g[1]=s,g[2]=l,g[3]=t,g[4]=r,g[5]=a,g[6]=i,g[7]=o,g[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[3],a=i[6],u=i[1],g=i[4],m=i[7],h=i[2],y=i[5],w=i[8],A=s[0],f=s[3],d=s[6],v=s[1],S=s[4],b=s[7],T=s[2],M=s[5],p=s[8];return r[0]=o*A+l*v+a*T,r[3]=o*f+l*S+a*M,r[6]=o*d+l*b+a*p,r[1]=u*A+g*v+m*T,r[4]=u*f+g*S+m*M,r[7]=u*d+g*b+m*p,r[2]=h*A+y*v+w*T,r[5]=h*f+y*S+w*M,r[8]=h*d+y*b+w*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],u=e[7],g=e[8];return t*o*g-t*l*u-i*r*g+i*l*a+s*r*u-s*o*a}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],u=e[7],g=e[8],m=g*o-l*u,h=l*a-g*r,y=u*r-o*a,w=t*m+i*h+s*y;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=m*A,e[1]=(s*u-g*i)*A,e[2]=(l*i-s*o)*A,e[3]=h*A,e[4]=(g*t-s*a)*A,e[5]=(s*r-l*t)*A,e[6]=y*A,e[7]=(i*a-u*t)*A,e[8]=(o*t-i*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,l){let a=Math.cos(r),u=Math.sin(r);return this.set(i*a,i*u,-i*(a*o+u*l)+o+e,-s*u,s*a,-s*(-u*o+a*l)+l+t,0,0,1),this}scale(e,t){return xo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xp.makeScale(e,t)),this}rotate(e){return xo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xp.makeRotation(-e)),this}translate(e,t){return xo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Qm.prototype.isMatrix3=!0;var Rn=Qm,Xp=new Rn,sx=new Rn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rx=new Rn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _2(){let n={enabled:!0,workingColorSpace:xl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vi&&(s.r=jo(s.r),s.g=jo(s.g),s.b=jo(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vi&&(s.r=Pc(s.r),s.g=Pc(s.g),s.b=Pc(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===na?Ou:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xl]:{primaries:e,whitePoint:i,transfer:Ou,toXYZ:sx,fromXYZ:rx,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yr},outputColorSpaceConfig:{drawingBufferColorSpace:yr}},[yr]:{primaries:e,whitePoint:i,transfer:vi,toXYZ:sx,fromXYZ:rx,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yr}}}),n}var Jn=_2();function jo(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Pc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gc,cd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{gc===void 0&&(gc=Dc("canvas")),gc.width=e.width,gc.height=e.height;let s=gc.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=gc}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dc("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=jo(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(jo(t[i]/255)*255):t[i]=jo(t[i]);return{data:t,width:e.width,height:e.height}}else return Mn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},b2=0,Uc=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:b2++}),this.uuid=hh(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Yp(s[o].image)):r.push(Yp(s[o]))}else r=Yp(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Yp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Mn("Texture: Unable to serialize Texture."),{})}var w2=0,$p=new fe,Xs=class n extends vo{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=go,s=go,r=Hi,o=Or,l=Ys,a=br,u=n.DEFAULT_ANISOTROPY,g=na){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w2++}),this.uuid=hh(),this.name="",this.source=new Uc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=a,this.offset=new On(0,0),this.repeat=new On(1,1),this.center=new On(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($p).x}get height(){return this.source.getSize($p).y}get depth(){return this.source.getSize($p).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Mn(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Mn(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Da:e.x=e.x-Math.floor(e.x);break;case go:e.x=e.x<0?0:1;break;case od:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Da:e.y=e.y-Math.floor(e.y);break;case go:e.y=e.y<0?0:1;break;case od:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xs.DEFAULT_IMAGE=null;Xs.DEFAULT_MAPPING=Lm;Xs.DEFAULT_ANISOTROPY=1;var eg=class eg{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Zn(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,a=e.elements,u=a[0],g=a[4],m=a[8],h=a[1],y=a[5],w=a[9],A=a[2],f=a[6],d=a[10];if(Math.abs(g-h)<.01&&Math.abs(m-A)<.01&&Math.abs(w-f)<.01){if(Math.abs(g+h)<.1&&Math.abs(m+A)<.1&&Math.abs(w+f)<.1&&Math.abs(u+y+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(u+1)/2,b=(y+1)/2,T=(d+1)/2,M=(g+h)/4,p=(m+A)/4,E=(w+f)/4;return S>b&&S>T?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=M/i,r=p/i):b>T?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=E/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=p/r,s=E/r),this.set(i,s,r,t),this}let v=Math.sqrt((f-w)*(f-w)+(m-A)*(m-A)+(h-g)*(h-g));return Math.abs(v)<.001&&(v=1),this.x=(f-w)/v,this.y=(m-A)/v,this.z=(h-g)/v,this.w=Math.acos((u+y+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Zn(this.x,e.x,t.x),this.y=Zn(this.y,e.y,t.y),this.z=Zn(this.z,e.z,t.z),this.w=Zn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Zn(this.x,e,t),this.y=Zn(this.y,e,t),this.z=Zn(this.z,e,t),this.w=Zn(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};eg.prototype.isVector4=!0;var _i=eg,ud=class extends vo{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new _i(0,0,e,t),this.scissorTest=!1,this.viewport=new _i(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Xs({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Hi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=e,a.height=t,a.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Uc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Es=class extends ud{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Bu=class extends Xs{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wi,this.minFilter=wi,this.wrapR=go,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hd=class extends Xs{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wi,this.minFilter=wi,this.wrapR=go,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pd=class Pd{constructor(e,t,i,s,r,o,l,a,u,g,m,h,y,w,A,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,u,g,m,h,y,w,A,f)}set(e,t,i,s,r,o,l,a,u,g,m,h,y,w,A,f){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=l,d[13]=a,d[2]=u,d[6]=g,d[10]=m,d[14]=h,d[3]=y,d[7]=w,d[11]=A,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pd().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/xc.setFromMatrixColumn(e,0).length(),r=1/xc.setFromMatrixColumn(e,1).length(),o=1/xc.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),l=Math.sin(i),a=Math.cos(s),u=Math.sin(s),g=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let h=o*g,y=o*m,w=l*g,A=l*m;t[0]=a*g,t[4]=-a*m,t[8]=u,t[1]=y+w*u,t[5]=h-A*u,t[9]=-l*a,t[2]=A-h*u,t[6]=w+y*u,t[10]=o*a}else if(e.order==="YXZ"){let h=a*g,y=a*m,w=u*g,A=u*m;t[0]=h+A*l,t[4]=w*l-y,t[8]=o*u,t[1]=o*m,t[5]=o*g,t[9]=-l,t[2]=y*l-w,t[6]=A+h*l,t[10]=o*a}else if(e.order==="ZXY"){let h=a*g,y=a*m,w=u*g,A=u*m;t[0]=h-A*l,t[4]=-o*m,t[8]=w+y*l,t[1]=y+w*l,t[5]=o*g,t[9]=A-h*l,t[2]=-o*u,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let h=o*g,y=o*m,w=l*g,A=l*m;t[0]=a*g,t[4]=w*u-y,t[8]=h*u+A,t[1]=a*m,t[5]=A*u+h,t[9]=y*u-w,t[2]=-u,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let h=o*a,y=o*u,w=l*a,A=l*u;t[0]=a*g,t[4]=A-h*m,t[8]=w*m+y,t[1]=m,t[5]=o*g,t[9]=-l*g,t[2]=-u*g,t[6]=y*m+w,t[10]=h-A*m}else if(e.order==="XZY"){let h=o*a,y=o*u,w=l*a,A=l*u;t[0]=a*g,t[4]=-m,t[8]=u*g,t[1]=h*m+A,t[5]=o*g,t[9]=y*m-w,t[2]=w*m-y,t[6]=l*g,t[10]=A*m+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S2,e,M2)}lookAt(e,t,i){let s=this.elements;return gr.subVectors(e,t),gr.lengthSq()===0&&(gr.z=1),gr.normalize(),Ca.crossVectors(i,gr),Ca.lengthSq()===0&&(Math.abs(i.z)===1?gr.x+=1e-4:gr.z+=1e-4,gr.normalize(),Ca.crossVectors(i,gr)),Ca.normalize(),Mf.crossVectors(gr,Ca),s[0]=Ca.x,s[4]=Mf.x,s[8]=gr.x,s[1]=Ca.y,s[5]=Mf.y,s[9]=gr.y,s[2]=Ca.z,s[6]=Mf.z,s[10]=gr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[4],a=i[8],u=i[12],g=i[1],m=i[5],h=i[9],y=i[13],w=i[2],A=i[6],f=i[10],d=i[14],v=i[3],S=i[7],b=i[11],T=i[15],M=s[0],p=s[4],E=s[8],D=s[12],R=s[1],P=s[5],O=s[9],L=s[13],I=s[2],F=s[6],V=s[10],B=s[14],K=s[3],z=s[7],k=s[11],q=s[15];return r[0]=o*M+l*R+a*I+u*K,r[4]=o*p+l*P+a*F+u*z,r[8]=o*E+l*O+a*V+u*k,r[12]=o*D+l*L+a*B+u*q,r[1]=g*M+m*R+h*I+y*K,r[5]=g*p+m*P+h*F+y*z,r[9]=g*E+m*O+h*V+y*k,r[13]=g*D+m*L+h*B+y*q,r[2]=w*M+A*R+f*I+d*K,r[6]=w*p+A*P+f*F+d*z,r[10]=w*E+A*O+f*V+d*k,r[14]=w*D+A*L+f*B+d*q,r[3]=v*M+S*R+b*I+T*K,r[7]=v*p+S*P+b*F+T*z,r[11]=v*E+S*O+b*V+T*k,r[15]=v*D+S*L+b*B+T*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],u=e[13],g=e[2],m=e[6],h=e[10],y=e[14],w=e[3],A=e[7],f=e[11],d=e[15],v=a*y-u*h,S=l*y-u*m,b=l*h-a*m,T=o*y-u*g,M=o*h-a*g,p=o*m-l*g;return t*(A*v-f*S+d*b)-i*(w*v-f*T+d*M)+s*(w*S-A*T+d*p)-r*(w*b-A*M+f*p)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],u=e[6],g=e[10];return t*(o*g-l*u)-i*(r*g-l*a)+s*(r*u-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],u=e[7],g=e[8],m=e[9],h=e[10],y=e[11],w=e[12],A=e[13],f=e[14],d=e[15],v=t*l-i*o,S=t*a-s*o,b=t*u-r*o,T=i*a-s*l,M=i*u-r*l,p=s*u-r*a,E=g*A-m*w,D=g*f-h*w,R=g*d-y*w,P=m*f-h*A,O=m*d-y*A,L=h*d-y*f,I=v*L-S*O+b*P+T*R-M*D+p*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/I;return e[0]=(l*L-a*O+u*P)*F,e[1]=(s*O-i*L-r*P)*F,e[2]=(A*p-f*M+d*T)*F,e[3]=(h*M-m*p-y*T)*F,e[4]=(a*R-o*L-u*D)*F,e[5]=(t*L-s*R+r*D)*F,e[6]=(f*b-w*p-d*S)*F,e[7]=(g*p-h*b+y*S)*F,e[8]=(o*O-l*R+u*E)*F,e[9]=(i*R-t*O-r*E)*F,e[10]=(w*M-A*b+d*v)*F,e[11]=(m*b-g*M-y*v)*F,e[12]=(l*D-o*P-a*E)*F,e[13]=(t*P-i*D+s*E)*F,e[14]=(A*S-w*T-f*v)*F,e[15]=(g*T-m*S+h*v)*F,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,l=e.y,a=e.z,u=r*o,g=r*l;return this.set(u*o+i,u*l-s*a,u*a+s*l,0,u*l+s*a,g*l+i,g*a-s*o,0,u*a-s*l,g*a+s*o,r*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,u=r+r,g=o+o,m=l+l,h=r*u,y=r*g,w=r*m,A=o*g,f=o*m,d=l*m,v=a*u,S=a*g,b=a*m,T=i.x,M=i.y,p=i.z;return s[0]=(1-(A+d))*T,s[1]=(y+b)*T,s[2]=(w-S)*T,s[3]=0,s[4]=(y-b)*M,s[5]=(1-(h+d))*M,s[6]=(f+v)*M,s[7]=0,s[8]=(w+S)*p,s[9]=(f-v)*p,s[10]=(1-(h+A))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=xc.set(s[0],s[1],s[2]).length(),l=xc.set(s[4],s[5],s[6]).length(),a=xc.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Yr.copy(this);let u=1/o,g=1/l,m=1/a;return Yr.elements[0]*=u,Yr.elements[1]*=u,Yr.elements[2]*=u,Yr.elements[4]*=g,Yr.elements[5]*=g,Yr.elements[6]*=g,Yr.elements[8]*=m,Yr.elements[9]*=m,Yr.elements[10]*=m,t.setFromRotationMatrix(Yr),i.x=o,i.y=l,i.z=a,this}makePerspective(e,t,i,s,r,o,l=Ur,a=!1){let u=this.elements,g=2*r/(t-e),m=2*r/(i-s),h=(t+e)/(t-e),y=(i+s)/(i-s),w,A;if(a)w=r/(o-r),A=o*r/(o-r);else if(l===Ur)w=-(o+r)/(o-r),A=-2*o*r/(o-r);else if(l===zu)w=-o/(o-r),A=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=g,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=m,u[9]=y,u[13]=0,u[2]=0,u[6]=0,u[10]=w,u[14]=A,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,r,o,l=Ur,a=!1){let u=this.elements,g=2/(t-e),m=2/(i-s),h=-(t+e)/(t-e),y=-(i+s)/(i-s),w,A;if(a)w=1/(o-r),A=o/(o-r);else if(l===Ur)w=-2/(o-r),A=-(o+r)/(o-r);else if(l===zu)w=-1/(o-r),A=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=g,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=m,u[9]=0,u[13]=y,u[2]=0,u[6]=0,u[10]=w,u[14]=A,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Pd.prototype.isMatrix4=!0;var Dn=Pd,xc=new fe,Yr=new Dn,S2=new fe(0,0,0),M2=new fe(1,1,1),Ca=new fe,Mf=new fe,gr=new fe,ox=new Dn,ax=new ti,ls=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],u=s[5],g=s[9],m=s[2],h=s[6],y=s[10];switch(t){case"XYZ":this._y=Math.asin(Zn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-g,y),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Zn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(l,y),this._z=Math.atan2(a,u)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,y),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Zn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,y),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Zn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-g,u),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(l,y));break;case"XZY":this._z=Math.asin(-Zn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-g,y),this._y=0);break;default:Mn("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ox.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ox,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ax.setFromEuler(this),this.setFromQuaternion(ax,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ls.DEFAULT_ORDER="XYZ";var Hu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},E2=0,lx=new fe,yc=new ti,Yo=new Dn,Ef=new fe,Pu=new fe,T2=new fe,A2=new ti,cx=new fe(1,0,0),ux=new fe(0,1,0),hx=new fe(0,0,1),fx={type:"added"},R2={type:"removed"},vc={type:"childadded",child:null},Jp={type:"childremoved",child:null},Zp=!0,Kp=!0,kr=class n extends vo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E2++}),this.uuid=hh(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new fe,t=new ls,i=new ti,s=new fe(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dn},normalMatrix:{value:new Rn}}),this.matrix=new Dn,this.matrixWorld=new Dn,this.matrixAutoUpdate=Zp,this.matrixWorldAutoUpdate=Kp,this.matrixWorldNeedsUpdate=!1,this.layers=new Hu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yc.setFromAxisAngle(e,t),this.quaternion.multiply(yc),this}rotateOnWorldAxis(e,t){return yc.setFromAxisAngle(e,t),this.quaternion.premultiply(yc),this}rotateX(e){return this.rotateOnAxis(cx,e)}rotateY(e){return this.rotateOnAxis(ux,e)}rotateZ(e){return this.rotateOnAxis(hx,e)}translateOnAxis(e,t){return lx.copy(e).applyQuaternion(this.quaternion),this.position.add(lx.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cx,e)}translateY(e){return this.translateOnAxis(ux,e)}translateZ(e){return this.translateOnAxis(hx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yo.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ef.copy(e):Ef.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Pu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yo.lookAt(Pu,Ef,this.up):Yo.lookAt(Ef,Pu,this.up),this.quaternion.setFromRotationMatrix(Yo),s&&(Yo.extractRotation(s.matrixWorld),yc.setFromRotationMatrix(Yo),this.quaternion.premultiply(yc.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Sn("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fx),vc.child=e,this.dispatchEvent(vc),vc.child=null):Sn("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(R2),Jp.child=e,this.dispatchEvent(Jp),Jp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yo.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yo.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yo),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fx),vc.child=e,this.dispatchEvent(vc),vc.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pu,e,T2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pu,A2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let u=0,g=a.length;u<g;u++){let m=a[u];r(e.shapes,m)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,u=this.material.length;a<u;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),u=o(e.textures),g=o(e.images),m=o(e.shapes),h=o(e.skeletons),y=o(e.animations),w=o(e.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),u.length>0&&(i.textures=u),g.length>0&&(i.images=g),m.length>0&&(i.shapes=m),h.length>0&&(i.skeletons=h),y.length>0&&(i.animations=y),w.length>0&&(i.nodes=w)}return i.object=s,i;function o(l){let a=[];for(let u in l){let g=l[u];delete g.metadata,a.push(g)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xo('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zp}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xo('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zp=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xo('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xo('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kp=e}};kr.DEFAULT_UP=new fe(0,1,0);var It=class extends kr{constructor(){super(),this.isGroup=!0,this.type="Group"}},C2={type:"move"},kc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new fe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new fe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new fe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new fe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(let A of e.hand.values()){let f=t.getJointPose(A,i),d=this._getHandJoint(u,A);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let g=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],h=g.position.distanceTo(m.position),y=.02,w=.005;u.inputState.pinching&&h>y+w?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=y-w&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(C2)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new It;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ly={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$r={h:0,s:0,l:0},fl={h:0,s:0,l:0};function jp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ni=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Jn.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Jn.workingColorSpace){return this.r=e,this.g=t,this.b=i,Jn.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Jn.workingColorSpace){if(e=x2(e,1),t=Zn(t,0,1),i=Zn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=jp(o,r,e+1/3),this.g=jp(o,r,e),this.b=jp(o,r,e-1/3)}return Jn.colorSpaceToWorking(this,s),this}setStyle(e,t=yr){function i(r){r!==void 0&&parseFloat(r)<1&&Mn("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Mn("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Mn("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yr){let i=ly[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Mn("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jo(e.r),this.g=jo(e.g),this.b=jo(e.b),this}copyLinearToSRGB(e){return this.r=Pc(e.r),this.g=Pc(e.g),this.b=Pc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yr){return Jn.workingToColorSpace(Us.copy(this),e),Math.round(Zn(Us.r*255,0,255))*65536+Math.round(Zn(Us.g*255,0,255))*256+Math.round(Zn(Us.b*255,0,255))}getHexString(e=yr){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Jn.workingColorSpace){Jn.workingToColorSpace(Us.copy(this),t);let i=Us.r,s=Us.g,r=Us.b,o=Math.max(i,s,r),l=Math.min(i,s,r),a,u,g=(l+o)/2;if(l===o)a=0,u=0;else{let m=o-l;switch(u=g<=.5?m/(o+l):m/(2-o-l),o){case i:a=(s-r)/m+(s<r?6:0);break;case s:a=(r-i)/m+2;break;case r:a=(i-s)/m+4;break}a/=6}return e.h=a,e.s=u,e.l=g,e}getRGB(e,t=Jn.workingColorSpace){return Jn.workingToColorSpace(Us.copy(this),t),e.r=Us.r,e.g=Us.g,e.b=Us.b,e}getStyle(e=yr){Jn.workingToColorSpace(Us.copy(this),e);let t=Us.r,i=Us.g,s=Us.b;return e!==yr?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL($r),this.setHSL($r.h+e,$r.s+t,$r.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($r),e.getHSL(fl),$r.s===0&&($r.h=fl.h),fl.s===0&&(fl.h=$r.h);let i=Gp($r.h,fl.h,t),s=Gp($r.s,fl.s,t),r=Gp($r.l,fl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Us=new ni;ni.NAMES=ly;var Qo=class extends kr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ls,this.environmentIntensity=1,this.environmentRotation=new ls,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jr=new fe,$o=new fe,Qp=new fe,Jo=new fe,_c=new fe,bc=new fe,dx=new fe,em=new fe,tm=new fe,nm=new fe,im=new _i,sm=new _i,rm=new _i,Vu=class n{constructor(e=new fe,t=new fe,i=new fe){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Jr.subVectors(e,t),s.cross(Jr);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Jr.subVectors(s,t),$o.subVectors(i,t),Qp.subVectors(e,t);let o=Jr.dot(Jr),l=Jr.dot($o),a=Jr.dot(Qp),u=$o.dot($o),g=$o.dot(Qp),m=o*u-l*l;if(m===0)return r.set(0,0,0),null;let h=1/m,y=(u*a-l*g)*h,w=(o*g-l*a)*h;return r.set(1-y-w,w,y)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Jo)===null?!1:Jo.x>=0&&Jo.y>=0&&Jo.x+Jo.y<=1}static getInterpolation(e,t,i,s,r,o,l,a){return this.getBarycoord(e,t,i,s,Jo)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,Jo.x),a.addScaledVector(o,Jo.y),a.addScaledVector(l,Jo.z),a)}static getInterpolatedAttribute(e,t,i,s,r,o){return im.setScalar(0),sm.setScalar(0),rm.setScalar(0),im.fromBufferAttribute(e,t),sm.fromBufferAttribute(e,i),rm.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(im,r.x),o.addScaledVector(sm,r.y),o.addScaledVector(rm,r.z),o}static isFrontFacing(e,t,i,s){return Jr.subVectors(i,t),$o.subVectors(e,t),Jr.cross($o).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jr.subVectors(this.c,this.b),$o.subVectors(this.a,this.b),Jr.cross($o).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,l;_c.subVectors(s,i),bc.subVectors(r,i),em.subVectors(e,i);let a=_c.dot(em),u=bc.dot(em);if(a<=0&&u<=0)return t.copy(i);tm.subVectors(e,s);let g=_c.dot(tm),m=bc.dot(tm);if(g>=0&&m<=g)return t.copy(s);let h=a*m-g*u;if(h<=0&&a>=0&&g<=0&&a-g>0)return o=a/(a-g),t.copy(i).addScaledVector(_c,o);nm.subVectors(e,r);let y=_c.dot(nm),w=bc.dot(nm);if(w>=0&&y<=w)return t.copy(r);let A=y*u-a*w;if(A<=0&&u>=0&&w<=0)return l=u/(u-w),t.copy(i).addScaledVector(bc,l);let f=g*w-y*m;if(f<=0&&m-g>=0&&y-w>=0)return dx.subVectors(r,s),l=(m-g)/(m-g+(y-w)),t.copy(s).addScaledVector(dx,l);let d=1/(f+A+h);return o=A*d,l=h*d,t.copy(i).addScaledVector(_c,o).addScaledVector(bc,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fr=class{constructor(e=new fe(1/0,1/0,1/0),t=new fe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Zr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Zr):Zr.fromBufferAttribute(r,o),Zr.applyMatrix4(e.matrixWorld),this.expandByPoint(Zr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tf.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tf.copy(i.boundingBox)),Tf.applyMatrix4(e.matrixWorld),this.union(Tf)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Zr),Zr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Lu),Af.subVectors(this.max,Lu),wc.subVectors(e.a,Lu),Sc.subVectors(e.b,Lu),Mc.subVectors(e.c,Lu),!om(I2,wc,Sc,Mc,Af)))return!1;Ia.subVectors(Sc,wc),Pa.subVectors(Mc,Sc),dl.subVectors(wc,Mc);let t=[0,-Ia.z,Ia.y,0,-Pa.z,Pa.y,0,-dl.z,dl.y,Ia.z,0,-Ia.x,Pa.z,0,-Pa.x,dl.z,0,-dl.x,-Ia.y,Ia.x,0,-Pa.y,Pa.x,0,-dl.y,dl.x,0];return om(t,wc,Sc,Mc,Af)?(Rf.crossVectors(Ia,Pa),t=[Rf.x,Rf.y,Rf.z],om(t,wc,Sc,Mc,Af)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zo[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zo[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zo[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zo[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zo[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zo[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zo[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zo[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zo),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zo=[new fe,new fe,new fe,new fe,new fe,new fe,new fe,new fe],Zr=new fe,Tf=new Fr,wc=new fe,Sc=new fe,Mc=new fe,Ia=new fe,Pa=new fe,dl=new fe,Lu=new fe,Af=new fe,Rf=new fe,pl=new fe,I2=[1,0,0,0,1,0,0,0,1];function om(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){pl.fromArray(n,r);let l=s.x*Math.abs(pl.x)+s.y*Math.abs(pl.y)+s.z*Math.abs(pl.z),a=e.dot(pl),u=t.dot(pl),g=i.dot(pl);if(Math.max(-Math.max(a,u,g),Math.min(a,u,g))>l)return!1}return!0}var Zi=new fe,Cf=new On,P2=0,ri=class extends vo{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=iy,this.updateRanges=[],this.gpuType=wr,this.version=0,this._normalizationScale=e!==void 0?Xm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Cf.fromBufferAttribute(this,t),Cf.applyMatrix3(e),this.setXY(t,Cf.x,Cf.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zi.fromBufferAttribute(this,t),Zi.applyMatrix3(e),this.setXYZ(t,Zi.x,Zi.y,Zi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zi.fromBufferAttribute(this,t),Zi.applyMatrix4(e),this.setXYZ(t,Zi.x,Zi.y,Zi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zi.fromBufferAttribute(this,t),Zi.applyNormalMatrix(e),this.setXYZ(t,Zi.x,Zi.y,Zi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zi.fromBufferAttribute(this,t),Zi.transformDirection(e),this.setXYZ(t,Zi.x,Zi.y,Zi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):y2(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):v2(e,this.array)}};var Wu=class extends ri{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Gu=class extends ri{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Yi=class extends ri{constructor(e,t,i){super(new Float32Array(e),t,i)}},L2=new Fr,Du=new fe,am=new fe,Na=class{constructor(e=new fe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):L2.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Du.subVectors(e,this.center);let t=Du.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Du,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(am.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Du.copy(e.center).add(am)),this.expandByPoint(Du.copy(e.center).sub(am))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},D2=0,Nr=new Dn,lm=new kr,Ec=new fe,xr=new Fr,Nu=new Fr,po=new fe,If=new fe,Pf=new fe,Ni=class n extends vo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D2++}),this.uuid=hh(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(p2(e)?Gu:Wu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Rn().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nr.makeRotationFromQuaternion(e),this.applyMatrix4(Nr),this}rotateX(e){return Nr.makeRotationX(e),this.applyMatrix4(Nr),this}rotateY(e){return Nr.makeRotationY(e),this.applyMatrix4(Nr),this}rotateZ(e){return Nr.makeRotationZ(e),this.applyMatrix4(Nr),this}translate(e,t,i){return Nr.makeTranslation(e,t,i),this.applyMatrix4(Nr),this}scale(e,t,i){return Nr.makeScale(e,t,i),this.applyMatrix4(Nr),this}lookAt(e){return lm.lookAt(e),lm.updateMatrix(),this.applyMatrix4(lm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ec).negate(),this.translate(Ec.x,Ec.y,Ec.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yi(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Mn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Sn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new fe(-1/0,-1/0,-1/0),new fe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];xr.setFromBufferAttribute(r),this.morphTargetsRelative?(If.addVectors(this.boundingBox.min,xr.min),Pf.addVectors(this.boundingBox.max,xr.max),this.boundingBox.expandByPoint(If),this.boundingBox.expandByPoint(Pf)):(this.boundingBox.expandByPoint(xr.min),this.boundingBox.expandByPoint(xr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Sn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Na);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Sn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new fe,1/0);return}if(e){let i=this.boundingSphere.center;if(xr.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];Nu.setFromBufferAttribute(l),this.morphTargetsRelative?(If.addVectors(xr.min,Nu.min),Pf.addVectors(xr.max,Nu.max),xr.expandByPoint(If),xr.expandByPoint(Pf)):(xr.expandByPoint(Nu.min),xr.expandByPoint(Nu.max))}xr.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)po.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(po));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let u=0,g=l.count;u<g;u++)po.fromBufferAttribute(l,u),a&&(Ec.fromBufferAttribute(e,u),po.add(Ec)),s=Math.max(s,i.distanceToSquared(po))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Sn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Sn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ri(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let l=[],a=[],u=new Uint8Array(i.count);for(let D=0;D<i.count;D++)l[D]=new fe,a[D]=new fe;let g=new fe,m=new fe,h=new fe,y=new On,w=new On,A=new On,f=new fe,d=new fe;function v(D,R,P){u[D]=u[R]=u[P]=1,g.fromBufferAttribute(i,D),m.fromBufferAttribute(i,R),h.fromBufferAttribute(i,P),y.fromBufferAttribute(r,D),w.fromBufferAttribute(r,R),A.fromBufferAttribute(r,P),m.sub(g),h.sub(g),w.sub(y),A.sub(y);let O=1/(w.x*A.y-A.x*w.y);isFinite(O)&&(f.copy(m).multiplyScalar(A.y).addScaledVector(h,-w.y).multiplyScalar(O),d.copy(h).multiplyScalar(w.x).addScaledVector(m,-A.x).multiplyScalar(O),l[D].add(f),l[R].add(f),l[P].add(f),a[D].add(d),a[R].add(d),a[P].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let D=0,R=S.length;D<R;++D){let P=S[D],O=P.start,L=P.count;for(let I=O,F=Math.min(e.count,O+L);I<F;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let b=new fe,T=new fe,M=new fe,p=new fe;function E(D){M.fromBufferAttribute(s,D),p.copy(M);let R=l[D];b.copy(R),b.sub(M.multiplyScalar(M.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(p.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(p,b).normalize()),T.crossVectors(p,R);let O=T.dot(a[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,O)}for(let D=0,R=i.count;D<R;++D)u[D]&&E(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ri(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,y=i.count;h<y;h++)i.setXYZ(h,0,0,0);let s=new fe,r=new fe,o=new fe,l=new fe,a=new fe,u=new fe,g=new fe,m=new fe;if(e)for(let h=0,y=e.count;h<y;h+=3){let w=e.getX(h+0),A=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,w),r.fromBufferAttribute(t,A),o.fromBufferAttribute(t,f),g.subVectors(o,r),m.subVectors(s,r),g.cross(m),l.fromBufferAttribute(i,w),a.fromBufferAttribute(i,A),u.fromBufferAttribute(i,f),l.add(g),a.add(g),u.add(g),i.setXYZ(w,l.x,l.y,l.z),i.setXYZ(A,a.x,a.y,a.z),i.setXYZ(f,u.x,u.y,u.z)}else for(let h=0,y=t.count;h<y;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),g.subVectors(o,r),m.subVectors(s,r),g.cross(m),i.setXYZ(h+0,g.x,g.y,g.z),i.setXYZ(h+1,g.x,g.y,g.z),i.setXYZ(h+2,g.x,g.y,g.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)po.fromBufferAttribute(e,t),po.normalize(),e.setXYZ(t,po.x,po.y,po.z)}toNonIndexed(){function e(l,a){let u=l.array,g=l.itemSize,m=l.normalized,h=new u.constructor(a.length*g),y=0,w=0;for(let A=0,f=a.length;A<f;A++){l.isInterleavedBufferAttribute?y=a[A]*l.data.stride+l.offset:y=a[A]*g;for(let d=0;d<g;d++)h[w++]=u[y++]}return new ri(h,g,m)}if(this.index===null)return Mn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let a=s[l],u=e(a,i);t.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let a=[],u=r[l];for(let g=0,m=u.length;g<m;g++){let h=u[g],y=e(h,i);a.push(y)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let u=o[l];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let u in a)a[u]!==void 0&&(e[u]=a[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let a in i){let u=i[a];e.data.attributes[a]=u.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let u=this.morphAttributes[a],g=[];for(let m=0,h=u.length;m<h;m++){let y=u[m];g.push(y.toJSON(e.data))}g.length>0&&(s[a]=g,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let u in s){let g=s[u];this.setAttribute(u,g.clone(t))}let r=e.morphAttributes;for(let u in r){let g=[],m=r[u];for(let h=0,y=m.length;h<y;h++)g.push(m[h].clone(t));this.morphAttributes[u]=g}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let u=0,g=o.length;u<g;u++){let m=o[u];this.addGroup(m.start,m.count,m.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var cm=new fe,N2=new fe,U2=new Rn,Kr=class{constructor(e=new fe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=cm.subVectors(i,t).cross(N2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(cm),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||U2.getNormalMatrix(e),s=this.coplanarPoint(cm).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},k2=0,yl=class extends vo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:k2++}),this.uuid=hh(),this.name="",this.type="Material",this.blending=Hc,this.side=Oa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wm,this.blendDst=Sm,this.blendEquation=wl,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ni(0,0,0),this.blendAlpha=0,this.depthFunc=Lc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kf,this.stencilZFail=Kf,this.stencilZPass=Kf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Mn(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Mn(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ni().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Kr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new On().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new On().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ko=new fe,um=new fe,Lf=new fe,Df=new fe,fd=class{constructor(e=new fe,t=new fe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ko)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ko.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ko.copy(this.origin).addScaledVector(this.direction,t),Ko.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){um.copy(e).add(t).multiplyScalar(.5),Lf.copy(t).sub(e).normalize(),Df.copy(this.origin).sub(um);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Lf),l=Df.dot(this.direction),a=-Df.dot(Lf),u=Df.lengthSq(),g=Math.abs(1-o*o),m,h,y,w;if(g>0)if(m=o*a-l,h=o*l-a,w=r*g,m>=0)if(h>=-w)if(h<=w){let A=1/g;m*=A,h*=A,y=m*(m+o*h+2*l)+h*(o*m+h+2*a)+u}else h=r,m=Math.max(0,-(o*h+l)),y=-m*m+h*(h+2*a)+u;else h=-r,m=Math.max(0,-(o*h+l)),y=-m*m+h*(h+2*a)+u;else h<=-w?(m=Math.max(0,-(-o*r+l)),h=m>0?-r:Math.min(Math.max(-r,-a),r),y=-m*m+h*(h+2*a)+u):h<=w?(m=0,h=Math.min(Math.max(-r,-a),r),y=h*(h+2*a)+u):(m=Math.max(0,-(o*r+l)),h=m>0?r:Math.min(Math.max(-r,-a),r),y=-m*m+h*(h+2*a)+u);else h=o>0?-r:r,m=Math.max(0,-(o*h+l)),y=-m*m+h*(h+2*a)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(um).addScaledVector(Lf,h),y}intersectSphere(e,t){if(e.radius<0)return null;Ko.subVectors(e.center,this.origin);let i=Ko.dot(this.direction),s=Ko.dot(Ko)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=i-o,a=i+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,l,a,u=1/this.direction.x,g=1/this.direction.y,m=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,s=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,s=(e.min.x-h.x)*u),g>=0?(r=(e.min.y-h.y)*g,o=(e.max.y-h.y)*g):(r=(e.max.y-h.y)*g,o=(e.min.y-h.y)*g),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),m>=0?(l=(e.min.z-h.z)*m,a=(e.max.z-h.z)*m):(l=(e.max.z-h.z)*m,a=(e.min.z-h.z)*m),i>a||l>s)||((l>i||i!==i)&&(i=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ko)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,l=this.direction,a=l.x,u=l.y,g=l.z,m=e.x-o.x,h=e.y-o.y,y=e.z-o.z,w=t.x-o.x,A=t.y-o.y,f=t.z-o.z,d=i.x-o.x,v=i.y-o.y,S=i.z-o.z,b=Math.abs(a),T=Math.abs(u),M=Math.abs(g),p,E,D,R,P,O,L,I,F,V,B,K;if(b>=T&&b>=M?(D=a,O=m,F=w,K=d,a>=0?(p=u,E=g,R=h,P=y,L=A,I=f,V=v,B=S):(p=g,E=u,R=y,P=h,L=f,I=A,V=S,B=v)):T>=M?(D=u,O=h,F=A,K=v,u>=0?(p=g,E=a,R=y,P=m,L=f,I=w,V=S,B=d):(p=a,E=g,R=m,P=y,L=w,I=f,V=d,B=S)):(D=g,O=y,F=f,K=S,g>=0?(p=a,E=u,R=m,P=h,L=w,I=A,V=d,B=v):(p=u,E=a,R=h,P=m,L=A,I=w,V=v,B=d)),D===0)return null;let z=p/D,k=E/D,q=1/D,ee=R-z*O,X=P-k*O,x=L-z*F,oe=I-k*F,ue=V-z*K,ye=B-k*K,te=ue*oe-ye*x,Ge=ee*ye-X*ue,Qe=x*X-oe*ee;if(s){if(te<0||Ge<0||Qe<0)return null}else if((te<0||Ge<0||Qe<0)&&(te>0||Ge>0||Qe>0))return null;let Ke=te+Ge+Qe;if(Ke===0)return null;let zt=q*(te*O+Ge*F+Qe*K);return(Ke>0?zt<0:zt>0)?null:this.at(zt/Ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dd=class extends yl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ni(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ls,this.combine=Mm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},px=new Dn,ml=new fd,Nf=new Na,mx=new fe,Uf=new fe,kf=new fe,Ff=new fe,gx=new fe,xx=new fe,yx=new fe,Of=new On,zf=new On,Bf=new On,hm=new _i,Hf=new _i,vx=new fe,Vf=new fe,St=class extends kr{constructor(e=new Ni,t=new dd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],l=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){Hf.setScalar(0);for(let u=0,g=o.length;u<g;u++){let m=a[u];m!==0&&(hm.fromBufferAttribute(o[u],t),l?Hf.addScaledVector(hm,m):Hf.addScaledVector(hm.sub(i),m))}i.add(Hf)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Nf.copy(i.boundingSphere),Nf.applyMatrix4(r),ml.copy(e.ray).recast(e.near),!(Nf.containsPoint(ml.origin)===!1&&(ml.intersectSphere(Nf,mx)===null||ml.origin.distanceToSquared(mx)>(e.far-e.near)**2))&&(px.copy(r).invert(),ml.copy(e.ray).applyMatrix4(px),!(i.boundingBox!==null&&ml.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ml)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,u=r.attributes.uv,g=r.attributes.uv1,m=r.attributes.normal,h=r.groups,y=r.drawRange;if(l!==null)if(Array.isArray(o))for(let w=0,A=h.length;w<A;w++){let f=h[w],d=o[f.materialIndex],v=Math.max(f.start,y.start),S=Math.min(l.count,Math.min(f.start+f.count,y.start+y.count));for(let b=v,T=S;b<T;b+=3){let M=l.getX(b),p=l.getX(b+1),E=l.getX(b+2);s=Wf(this,d,e,i,u,g,m,M,p,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let w=Math.max(0,y.start),A=Math.min(l.count,y.start+y.count);for(let f=w,d=A;f<d;f+=3){let v=l.getX(f),S=l.getX(f+1),b=l.getX(f+2);s=Wf(this,o,e,i,u,g,m,v,S,b),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let w=0,A=h.length;w<A;w++){let f=h[w],d=o[f.materialIndex],v=Math.max(f.start,y.start),S=Math.min(a.count,Math.min(f.start+f.count,y.start+y.count));for(let b=v,T=S;b<T;b+=3){let M=b,p=b+1,E=b+2;s=Wf(this,d,e,i,u,g,m,M,p,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let w=Math.max(0,y.start),A=Math.min(a.count,y.start+y.count);for(let f=w,d=A;f<d;f+=3){let v=f,S=f+1,b=f+2;s=Wf(this,o,e,i,u,g,m,v,S,b),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function F2(n,e,t,i,s,r,o,l){let a;if(e.side===Ts?a=i.intersectTriangle(o,r,s,!0,l):a=i.intersectTriangle(s,r,o,e.side===Oa,l),a===null)return null;Vf.copy(l),Vf.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(Vf);return u<t.near||u>t.far?null:{distance:u,point:Vf.clone(),object:n}}function Wf(n,e,t,i,s,r,o,l,a,u){n.getVertexAttribute("position",l,Uf),n.getVertexAttribute("position",a,kf),n.getVertexAttribute("position",u,Ff);let g=F2(n,e,t,i,Uf,kf,Ff,vx);if(g){let m=new fe;Vu.getBarycoord(vx,Uf,kf,Ff,m),s&&(n.getVertexAttribute("uv",l,Of),n.getVertexAttribute("uv",a,zf),n.getVertexAttribute("uv",u,Bf),g.uv=new On().addScaledVector(Of,m.x).addScaledVector(zf,m.y).addScaledVector(Bf,m.z)),r&&(n.getVertexAttribute("uv1",l,Of),n.getVertexAttribute("uv1",a,zf),n.getVertexAttribute("uv1",u,Bf),g.uv1=new On().addScaledVector(Of,m.x).addScaledVector(zf,m.y).addScaledVector(Bf,m.z)),o&&(n.getVertexAttribute("normal",l,gx),n.getVertexAttribute("normal",a,xx),n.getVertexAttribute("normal",u,yx),g.normal=new fe().addScaledVector(gx,m.x).addScaledVector(xx,m.y).addScaledVector(yx,m.z),g.normal.dot(i.direction)>0&&g.normal.multiplyScalar(-1));let h={a:l,b:a,c:u,normal:new fe,materialIndex:0};Vu.getNormal(Uf,kf,Ff,h.normal),g.face=h,g.barycoord=m}return g}var vr=class extends Xs{constructor(e=null,t=1,i=1,s,r,o,l,a,u=wi,g=wi,m,h){super(null,o,l,a,u,g,s,r,m,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vl=class extends ri{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tc=new Dn,_x=new Dn,Gf=[],bx=new Fr,O2=new Dn,Uu=new St,ku=new Na,Ki=class extends St{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,O2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Tc),bx.copy(e.boundingBox).applyMatrix4(Tc),this.boundingBox.union(bx)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Na),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Tc),ku.copy(e.boundingSphere).applyMatrix4(Tc),this.boundingSphere.union(ku)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[o+l]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Uu.geometry=this.geometry,Uu.material=this.material,Uu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ku.copy(this.boundingSphere),ku.applyMatrix4(i),e.ray.intersectsSphere(ku)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tc),_x.multiplyMatrices(i,Tc),Uu.matrixWorld=_x,Uu.raycast(e,Gf);for(let o=0,l=Gf.length;o<l;o++){let a=Gf[o];a.instanceId=r,a.object=this,t.push(a)}Gf.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new vr(new Float32Array(s*this.count),s,this.count,Wc,wr));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<i.length;u++)o+=i[u];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(i,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gl=new Na,z2=new On(.5,.5),qf=new fe,_l=class{constructor(e=new Kr,t=new Kr,i=new Kr,s=new Kr,r=new Kr,o=new Kr){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ur,i=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],u=r[3],g=r[4],m=r[5],h=r[6],y=r[7],w=r[8],A=r[9],f=r[10],d=r[11],v=r[12],S=r[13],b=r[14],T=r[15];if(s[0].setComponents(u-o,y-g,d-w,T-v).normalize(),s[1].setComponents(u+o,y+g,d+w,T+v).normalize(),s[2].setComponents(u+l,y+m,d+A,T+S).normalize(),s[3].setComponents(u-l,y-m,d-A,T-S).normalize(),i)s[4].setComponents(a,h,f,b).normalize(),s[5].setComponents(u-a,y-h,d-f,T-b).normalize();else if(s[4].setComponents(u-a,y-h,d-f,T-b).normalize(),t===Ur)s[5].setComponents(u+a,y+h,d+f,T+b).normalize();else if(t===zu)s[5].setComponents(a,h,f,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gl)}intersectsSprite(e){gl.center.set(0,0,0);let t=z2.distanceTo(e.center);return gl.radius=.7071067811865476+t,gl.applyMatrix4(e.matrixWorld),this.intersectsSphere(gl)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(qf.x=s.normal.x>0?e.max.x:e.min.x,qf.y=s.normal.y>0?e.max.y:e.min.y,qf.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wx=new Dn,pd=class n{constructor(){this.coordinateSystem=Ur,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];wx.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new _l),i[s].setFromProjectionMatrix(wx,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new _l),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var qu=class extends Xs{constructor(e=[],t=ta,i,s,r,o,l,a,u,g){super(e,t,i,s,r,o,l,a,u,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ea=class extends Xs{constructor(e,t,i=jr,s,r,o,l=wi,a=wi,u,g=yo,m=1){if(g!==yo&&g!==wo)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:m};super(h,s,r,o,l,a,g,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Uc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xu=class extends ea{constructor(e,t=jr,i=ta,s,r,o=wi,l=wi,a,u=yo){let g={width:e,height:e,depth:1},m=[g,g,g,g,g,g];super(e,e,t,i,s,r,o,l,a,u),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yu=class extends Xs{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fc=class n extends Ni{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],u=[],g=[],m=[],h=0,y=0;w("z","y","x",-1,-1,i,t,e,o,r,0),w("z","y","x",1,-1,i,t,-e,o,r,1),w("x","z","y",1,1,e,i,t,s,o,2),w("x","z","y",1,-1,e,i,-t,s,o,3),w("x","y","z",1,-1,e,t,i,s,r,4),w("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(a),this.setAttribute("position",new Yi(u,3)),this.setAttribute("normal",new Yi(g,3)),this.setAttribute("uv",new Yi(m,2));function w(A,f,d,v,S,b,T,M,p,E,D){let R=b/p,P=T/E,O=b/2,L=T/2,I=M/2,F=p+1,V=E+1,B=0,K=0,z=new fe;for(let k=0;k<V;k++){let q=k*P-L;for(let ee=0;ee<F;ee++){let X=ee*R-O;z[A]=X*v,z[f]=q*S,z[d]=I,u.push(z.x,z.y,z.z),z[A]=0,z[f]=0,z[d]=M>0?1:-1,g.push(z.x,z.y,z.z),m.push(ee/p),m.push(1-k/E),B+=1}}for(let k=0;k<E;k++)for(let q=0;q<p;q++){let ee=h+q+F*k,X=h+q+F*(k+1),x=h+(q+1)+F*(k+1),oe=h+(q+1)+F*k;a.push(ee,X,oe),a.push(X,x,oe),K+=6}l.addGroup(y,K,D),y+=K,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var $u=class n extends Ni{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],l=[],a=[],u=new fe,g=new On;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let m=0,h=3;m<=t;m++,h+=3){let y=i+m/t*s;u.x=e*Math.cos(y),u.y=e*Math.sin(y),o.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(o[h]/e+1)/2,g.y=(o[h+1]/e+1)/2,a.push(g.x,g.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Yi(o,3)),this.setAttribute("normal",new Yi(l,3)),this.setAttribute("uv",new Yi(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var md=class n extends Ni{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];l(s),u(i),g(),this.setAttribute("position",new Yi(r,3)),this.setAttribute("normal",new Yi(r.slice(),3)),this.setAttribute("uv",new Yi(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(v){let S=new fe,b=new fe,T=new fe;for(let M=0;M<t.length;M+=3)y(t[M+0],S),y(t[M+1],b),y(t[M+2],T),a(S,b,T,v)}function a(v,S,b,T){let M=T+1,p=[];for(let E=0;E<=M;E++){p[E]=[];let D=v.clone().lerp(b,E/M),R=S.clone().lerp(b,E/M),P=M-E;for(let O=0;O<=P;O++)O===0&&E===M?p[E][O]=D:p[E][O]=D.clone().lerp(R,O/P)}for(let E=0;E<M;E++)for(let D=0;D<2*(M-E)-1;D++){let R=Math.floor(D/2);D%2===0?(h(p[E][R+1]),h(p[E+1][R]),h(p[E][R])):(h(p[E][R+1]),h(p[E+1][R+1]),h(p[E+1][R]))}}function u(v){let S=new fe;for(let b=0;b<r.length;b+=3)S.x=r[b+0],S.y=r[b+1],S.z=r[b+2],S.normalize().multiplyScalar(v),r[b+0]=S.x,r[b+1]=S.y,r[b+2]=S.z}function g(){let v=new fe;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let b=f(v)/2/Math.PI+.5,T=d(v)/Math.PI+.5;o.push(b,1-T)}w(),m()}function m(){for(let v=0;v<o.length;v+=6){let S=o[v+0],b=o[v+2],T=o[v+4],M=Math.max(S,b,T),p=Math.min(S,b,T);M>.9&&p<.1&&(S<.2&&(o[v+0]+=1),b<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function y(v,S){let b=v*3;S.x=e[b+0],S.y=e[b+1],S.z=e[b+2]}function w(){let v=new fe,S=new fe,b=new fe,T=new fe,M=new On,p=new On,E=new On;for(let D=0,R=0;D<r.length;D+=9,R+=6){v.set(r[D+0],r[D+1],r[D+2]),S.set(r[D+3],r[D+4],r[D+5]),b.set(r[D+6],r[D+7],r[D+8]),M.set(o[R+0],o[R+1]),p.set(o[R+2],o[R+3]),E.set(o[R+4],o[R+5]),T.copy(v).add(S).add(b).divideScalar(3);let P=f(T);A(M,R+0,v,P),A(p,R+2,S,P),A(E,R+4,b,P)}}function A(v,S,b,T){T<0&&v.x===1&&(o[S]=v.x-1),b.x===0&&b.z===0&&(o[S]=T/2/Math.PI+.5)}function f(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Ju=class n extends md{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ci=class n extends Ni{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(i),a=Math.floor(s),u=l+1,g=a+1,m=e/l,h=t/a,y=[],w=[],A=[],f=[];for(let d=0;d<g;d++){let v=d*h-o;for(let S=0;S<u;S++){let b=S*m-r;w.push(b,-v,0),A.push(0,0,1),f.push(S/l),f.push(1-d/a)}}for(let d=0;d<a;d++)for(let v=0;v<l;v++){let S=v+u*d,b=v+u*(d+1),T=v+1+u*(d+1),M=v+1+u*d;y.push(S,b,M),y.push(b,T,M)}this.setIndex(y),this.setAttribute("position",new Yi(w,3)),this.setAttribute("normal",new Yi(A,3)),this.setAttribute("uv",new Yi(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zu=class n extends Ni{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let a=Math.min(o+l,Math.PI),u=0,g=[],m=new fe,h=new fe,y=[],w=[],A=[],f=[];for(let d=0;d<=i;d++){let v=[],S=d/i,b=o+S*l,T=e*Math.cos(b),M=Math.sqrt(e*e-T*T),p=0;d===0&&o===0?p=.5/t:d===i&&a===Math.PI&&(p=-.5/t);for(let E=0;E<=t;E++){let D=E/t,R=s+D*r;m.x=-M*Math.cos(R),m.y=T,m.z=M*Math.sin(R),w.push(m.x,m.y,m.z),h.copy(m).normalize(),A.push(h.x,h.y,h.z),f.push(D+p,1-S),v.push(u++)}g.push(v)}for(let d=0;d<i;d++)for(let v=0;v<t;v++){let S=g[d][v+1],b=g[d][v],T=g[d+1][v],M=g[d+1][v+1];(d!==0||o>0)&&y.push(S,b,M),(d!==i-1||a<Math.PI)&&y.push(b,T,M)}this.setIndex(y),this.setAttribute("position",new Yi(w,3)),this.setAttribute("normal",new Yi(A,3)),this.setAttribute("uv",new Yi(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function El(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Sx(s))s.isRenderTargetTexture?(Mn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Sx(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function ks(n){let e={};for(let t=0;t<n.length;t++){let i=El(n[t]);for(let s in i)e[s]=i[s]}return e}function Sx(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function B2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ym(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Jn.workingColorSpace}var cy={clone:El,merge:ks},H2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,V2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$i=class extends yl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H2,this.fragmentShader=V2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=El(e.uniforms),this.uniformsGroups=B2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ni().setHex(s.value);break;case"v2":this.uniforms[i].value=new On().fromArray(s.value);break;case"v3":this.uniforms[i].value=new fe().fromArray(s.value);break;case"v4":this.uniforms[i].value=new _i().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Rn().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Dn().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gd=class extends $i{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var xd=class extends yl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yd=class extends yl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ac(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Xf(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ua=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let a=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let l=i+o>>>1;e<t[l]?o=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vd=class extends Ua{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dm,endingEnd:dm}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case pm:r=e,l=2*t-i;break;case mm:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(a===void 0)switch(this.getSettings_().endingEnd){case pm:o=e,a=2*i-t;break;case mm:o=1,a=i+s[1]-s[0];break;default:o=e-1,a=t}let u=(i-t)*.5,g=this.valueSize;this._weightPrev=u/(t-l),this._weightNext=u/(a-i),this._offsetPrev=r*g,this._offsetNext=o*g}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,u=a-l,g=this._offsetPrev,m=this._offsetNext,h=this._weightPrev,y=this._weightNext,w=(i-t)/(s-t),A=w*w,f=A*w,d=-h*f+2*h*A-h*w,v=(1+h)*f+(-1.5-2*h)*A+(-.5+h)*w+1,S=(-1-y)*f+(1.5+y)*A+.5*w,b=y*f-y*A;for(let T=0;T!==l;++T)r[T]=d*o[g+T]+v*o[u+T]+S*o[a+T]+b*o[m+T];return r}},_d=class extends Ua{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,u=a-l,g=(i-t)/(s-t),m=1-g;for(let h=0;h!==l;++h)r[h]=o[u+h]*m+o[a+h]*g;return r}},bd=class extends Ua{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wd=class extends Ua{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,u=a-l,g=this.inTangents,m=this.outTangents;if(!g||!m){let w=(i-t)/(s-t),A=1-w;for(let f=0;f!==l;++f)r[f]=o[u+f]*A+o[a+f]*w;return r}let h=l*2,y=e-1;for(let w=0;w!==l;++w){let A=o[u+w],f=o[a+w],d=y*h+w*2,v=m[d],S=m[d+1],b=e*h+w*2,T=g[b],M=g[b+1],p=G2(i,t,v,T,s);r[w]=uy(p,A,S,M,f)}return r}};function uy(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function W2(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function G2(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let l=uy(r,e,t,i,s)-n;if(Math.abs(l)<1e-10)break;let a=W2(r,e,t,i,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var _r=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ac(t,this.TimeBufferType),this.values=Ac(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ac(e.times,Array),values:Ac(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Xf(e.settings)&&(i.settings={inTangents:Ac(e.settings.inTangents,Array),outTangents:Ac(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new bd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _d(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fu:t=this.InterpolantFactoryMethodDiscrete;break;case ad:t=this.InterpolantFactoryMethodLinear;break;case Zf:t=this.InterpolantFactoryMethodSmooth;break;case fm:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Mn("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fu;case this.InterpolantFactoryMethodLinear:return ad;case this.InterpolantFactoryMethodSmooth:return Zf;case this.InterpolantFactoryMethodBezier:return fm}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Xf(this.settings)&&(Mx(this.settings.inTangents,e),Mx(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Xf(this.settings)&&(Ex(this.settings.inTangents,e),Ex(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Sn("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Sn("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=i[l];if(typeof a=="number"&&isNaN(a)){Sn("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){Sn("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&g2(s))for(let l=0,a=s.length;l!==a;++l){let u=s[l];if(isNaN(u)){Sn("KeyframeTrack: Value is not a valid number.",this,l,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Zf,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,u=e[l],g=e[l+1];if(u!==g&&(l!==1||u!==e[0]))if(s)a=!0;else{let m=l*i,h=m-i,y=m+i;for(let w=0;w!==i;++w){let A=t[m+w];if(A!==t[h+w]||A!==t[y+w]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let m=l*i,h=o*i;for(let y=0;y!==i;++y)t[h+y]=t[m+y]}++o}}if(r>0){e[o]=e[r];for(let l=r*i,a=o*i,u=0;u!==i;++u)t[a+u]=t[l+u];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Xf(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Ex(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}_r.prototype.ValueTypeName="";_r.prototype.TimeBufferType=Float32Array;_r.prototype.ValueBufferType=Float32Array;_r.prototype.DefaultInterpolation=ad;var ka=class extends _r{constructor(e,t,i){super(e,t,i)}};ka.prototype.ValueTypeName="bool";ka.prototype.ValueBufferType=Array;ka.prototype.DefaultInterpolation=Fu;ka.prototype.InterpolantFactoryMethodLinear=void 0;ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Sd=class extends _r{constructor(e,t,i,s){super(e,t,i,s)}};Sd.prototype.ValueTypeName="color";var Md=class extends _r{constructor(e,t,i,s){super(e,t,i,s)}};Md.prototype.ValueTypeName="number";var Ed=class extends Ua{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(i-t)/(s-t),u=e*l;for(let g=u+l;u!==g;u+=4)ti.slerpFlat(r,0,o,u-l,o,u,a);return r}},Ku=class extends _r{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ed(this.times,this.values,this.getValueSize(),e)}};Ku.prototype.ValueTypeName="quaternion";Ku.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends _r{constructor(e,t,i){super(e,t,i)}};Fa.prototype.ValueTypeName="string";Fa.prototype.ValueBufferType=Array;Fa.prototype.DefaultInterpolation=Fu;Fa.prototype.InterpolantFactoryMethodLinear=void 0;Fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Td=class extends _r{constructor(e,t,i,s){super(e,t,i,s)}};Td.prototype.ValueTypeName="vector";var jf={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Tx(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Tx(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Tx(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ad=class{constructor(e,t,i){let s=this,r=!1,o=0,l=0,a,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(g){l++,r===!1&&s.onStart!==void 0&&s.onStart(g,o,l),r=!0},this.itemEnd=function(g){o++,s.onProgress!==void 0&&s.onProgress(g,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(g){s.onError!==void 0&&s.onError(g)},this.resolveURL=function(g){return g=g.normalize("NFC"),a?a(g):g},this.setURLModifier=function(g){return a=g,this},this.addHandler=function(g,m){return u.push(g,m),this},this.removeHandler=function(g){let m=u.indexOf(g);return m!==-1&&u.splice(m,2),this},this.getHandler=function(g){for(let m=0,h=u.length;m<h;m+=2){let y=u[m],w=u[m+1];if(y.global&&(y.lastIndex=0),y.test(g))return w}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hy=new Ad,Oc=class{constructor(e){this.manager=e!==void 0?e:hy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rc=new WeakMap,Rd=class extends Oc{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=jf.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let m=Rc.get(o);m===void 0&&(m=[],Rc.set(o,m)),m.push({onLoad:t,onError:s})}return o}let l=Dc("img");function a(){g(),t&&t(this);let m=Rc.get(this)||[];for(let h=0;h<m.length;h++){let y=m[h];y.onLoad&&y.onLoad(this)}Rc.delete(this),r.manager.itemEnd(e)}function u(m){g(),s&&s(m),jf.remove(`image:${e}`);let h=Rc.get(this)||[];for(let y=0;y<h.length;y++){let w=h[y];w.onError&&w.onError(m)}Rc.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function g(){l.removeEventListener("load",a,!1),l.removeEventListener("error",u,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),jf.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var ju=class extends Oc{constructor(e){super(e)}load(e,t,i,s){let r=new Xs,o=new Rd(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var Yf=new fe,$f=new ti,mo=new fe,Qu=class extends kr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dn,this.projectionMatrix=new Dn,this.projectionMatrixInverse=new Dn,this.coordinateSystem=Ur,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yf,$f,mo),mo.x===1&&mo.y===1&&mo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yf,$f,mo.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Yf,$f,mo),mo.x===1&&mo.y===1&&mo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yf,$f,mo.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},La=new fe,Ax=new On,Rx=new On,as=class extends Qu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ld*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ld*2*Math.atan(Math.tan(Wp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){La.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(La.x,La.y).multiplyScalar(-e/La.z),La.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(La.x,La.y).multiplyScalar(-e/La.z)}getViewSize(e,t){return this.getViewBounds(e,Ax,Rx),t.subVectors(Rx,Ax)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wp*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*i/u,s*=o.width/a,i*=o.height/u}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Cd=class extends Qu{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,l-=g*this.view.offsetY,a=l-g*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var eh=class extends Ni{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Cc=-90,Ic=1,zc=class extends kr{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new as(Cc,Ic,e,t);s.layers=this.layers,this.add(s);let r=new as(Cc,Ic,e,t);r.layers=this.layers,this.add(r);let o=new as(Cc,Ic,e,t);o.layers=this.layers,this.add(o);let l=new as(Cc,Ic,e,t);l.layers=this.layers,this.add(l);let a=new as(Cc,Ic,e,t);a.layers=this.layers,this.add(a);let u=new as(Cc,Ic,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,l,a]=t;for(let u of t)this.remove(u);if(e===Ur)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===zu)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,u,g]=this.children,m=e.getRenderTarget(),h=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;let A=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=A,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(m,h,y),e.xr.enabled=w,i.texture.needsPMREMUpdate=!0}},Id=class extends as{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var $m="\\[\\]\\.:\\/",q2=new RegExp("["+$m+"]","g"),Jm="[^"+$m+"]",X2="[^"+$m.replace("\\.","")+"]",Y2=/((?:WC+[\/:])*)/.source.replace("WC",Jm),$2=/(WCOD+)?/.source.replace("WCOD",X2),J2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jm),Z2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jm),K2=new RegExp("^"+Y2+$2+J2+Z2+"$"),j2=["material","materials","bones","map"],Jf=["__proto__","constructor","prototype"],gm=class{constructor(e,t,i){let s=i||Di.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Di=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(q2,"")}static parseTrackName(e){let t=K2.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);j2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=i(l.children);if(a)return a}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Mn("PropertyBinding: No target node found for track: "+this.path+".");return}if(Jf.includes(i)||Jf.includes(t.objectIndex)||Jf.includes(s)||Jf.includes(r)){Sn("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){Sn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Sn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Sn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let g=0;g<e.length;g++)if(e[g].name===u){u=g;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Sn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Sn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Sn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){Sn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let o=e[s];if(o===void 0){let u=t.nodeName;Sn("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Sn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Sn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Sn("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Di.Composite=gm;Di.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Di.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Di.prototype.GetterByBindingType=[Di.prototype._getValue_direct,Di.prototype._getValue_array,Di.prototype._getValue_arrayElement,Di.prototype._getValue_toArray];Di.prototype.SetterByBindingTypeAndVersioning=[[Di.prototype._setValue_direct,Di.prototype._setValue_direct_setNeedsUpdate,Di.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Di.prototype._setValue_array,Di.prototype._setValue_array_setNeedsUpdate,Di.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Di.prototype._setValue_arrayElement,Di.prototype._setValue_arrayElement_setNeedsUpdate,Di.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Di.prototype._setValue_fromArray,Di.prototype._setValue_fromArray_setNeedsUpdate,Di.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ST=new Float32Array(1);var tg=class tg{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};tg.prototype.isMatrix2=!0;var xm=tg;function Zm(n,e,t,i){let s=Q2(i);switch(t){case Om:return n*e;case Wc:return n*e/s.components*s.byteLength;case zd:return n*e/s.components*s.byteLength;case Ba:return n*e*2/s.components*s.byteLength;case Bd:return n*e*2/s.components*s.byteLength;case zm:return n*e*3/s.components*s.byteLength;case Ys:return n*e*4/s.components*s.byteLength;case Hd:return n*e*4/s.components*s.byteLength;case rh:case oh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ah:case lh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wd:case qd:return Math.max(n,16)*Math.max(e,8)/4;case Vd:case Gd:return Math.max(n,8)*Math.max(e,8)/2;case Xd:case Yd:case Jd:case Zd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $d:case ch:case Kd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case e0:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case t0:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case n0:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case i0:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case s0:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case r0:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case o0:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case a0:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case l0:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case c0:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case u0:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case h0:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case f0:case d0:case p0:return Math.ceil(n/4)*Math.ceil(e/4)*16;case m0:case g0:return Math.ceil(n/4)*Math.ceil(e/4)*8;case uh:case x0:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Q2(n){switch(n){case br:case Nm:return{byteLength:1,components:1};case Vc:case Um:case Qr:return{byteLength:2,components:1};case Fd:case Od:return{byteLength:2,components:4};case jr:case kd:case wr:return{byteLength:4,components:1};case km:case Fm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Mn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Dy(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function tb(n){let e=new WeakMap;function t(a,u){let g=a.array,m=a.usage,h=g.byteLength,y=n.createBuffer();n.bindBuffer(u,y),n.bufferData(u,g,m),a.onUploadCallback();let w;if(g instanceof Float32Array)w=n.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)w=n.HALF_FLOAT;else if(g instanceof Uint16Array)w=n.UNSIGNED_SHORT;else if(g instanceof Int16Array)w=n.SHORT;else if(g instanceof Uint32Array)w=n.UNSIGNED_INT;else if(g instanceof Int32Array)w=n.INT;else if(g instanceof Int8Array)w=n.BYTE;else if(g instanceof Uint8Array)w=n.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)w=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:y,type:w,bytesPerElement:g.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,u,g){let m=u.array,h=u.updateRanges;if(n.bindBuffer(g,a),h.length===0)n.bufferSubData(g,0,m);else{h.sort(s);let y=0;for(let w=1;w<h.length;w++){let A=h[y],f=h[w];f.start<=A.start+A.count+1?A.count=Math.max(A.count,f.start+f.count-A.start):(++y,h[y]=f)}h.length=y+1;for(let w=0,A=h.length;w<A;w++){let f=h[w];n.bufferSubData(g,f.start*m.BYTES_PER_ELEMENT,m,f.start,f.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(a,u){return a.start-u.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let u=e.get(a);u&&(n.deleteBuffer(u.buffer),e.delete(a))}function l(a,u){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let m=e.get(a);(!m||m.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let g=e.get(a);if(g===void 0)e.set(a,t(a,u));else if(g.version<a.version){if(g.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(g.buffer,a,u),g.version=a.version}}return{get:r,remove:o,update:l}}var nb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ib=`#ifdef USE_ALPHAHASH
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
#endif`,sb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ob=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ab=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lb=`#ifdef USE_AOMAP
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
#endif`,cb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ub=`#ifdef USE_BATCHING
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
#endif`,hb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,db=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mb=`#ifdef USE_IRIDESCENCE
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
#endif`,gb=`#ifdef USE_BUMPMAP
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
#endif`,xb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_b=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Eb=`#define PI 3.141592653589793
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
} // validated`,Tb=`vec3 transformedNormal = objectNormal;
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
#endif`,Ab=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ib=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Db=`#ifdef USE_ENVMAP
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
#endif`,Nb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ub=`#ifdef USE_ENVMAP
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
#endif`,kb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fb=`#ifdef USE_ENVMAP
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
#endif`,Ob=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vb=`#ifdef USE_GRADIENTMAP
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
}`,Wb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yb=`#ifdef USE_ANISOTROPY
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
#endif`,$b=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jb=`PhysicalMaterial material;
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
#endif`,Qb=`uniform sampler2D dfgLUT;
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
}`,ew=`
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
#endif`,tw=`#if defined( RE_IndirectDiffuse )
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
#endif`,nw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ow=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hw=`#if defined( USE_POINTS_UV )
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
#endif`,fw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mw=`#if defined( USE_MORPHCOLORS )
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
#endif`,gw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xw=`#ifdef USE_MORPHTARGETS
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
#endif`,yw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_w=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ww=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mw=`#ifdef USE_NORMALMAP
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
#endif`,Ew=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Aw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Iw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ow=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bw=`float getShadowMask() {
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
}`,Hw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vw=`#ifdef USE_SKINNING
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
#endif`,Ww=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gw=`#ifdef USE_SKINNING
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
#endif`,qw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$w=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jw=`#ifdef USE_TRANSMISSION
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
#endif`,Zw=`#ifdef USE_TRANSMISSION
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
#endif`,Kw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nS=`uniform sampler2D t2D;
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
}`,iS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sS=`uniform float backgroundBlurriness;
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
}`,rS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aS=`#include <common>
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
}`,lS=`#if DEPTH_PACKING == 3200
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
}`,cS=`#define DISTANCE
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
}`,uS=`#define DISTANCE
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
}`,hS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dS=`uniform float scale;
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
}`,pS=`uniform vec3 diffuse;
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
}`,mS=`#include <common>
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
}`,gS=`uniform vec3 diffuse;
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
}`,xS=`#define LAMBERT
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
}`,yS=`#define LAMBERT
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
}`,vS=`#define MATCAP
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
}`,_S=`#define MATCAP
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
}`,bS=`#define NORMAL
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
}`,wS=`#define NORMAL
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
}`,SS=`#define PHONG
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
}`,MS=`#define PHONG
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
}`,ES=`#define STANDARD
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
}`,TS=`#define STANDARD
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
}`,AS=`#define TOON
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
}`,RS=`#define TOON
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
}`,CS=`uniform float size;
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
}`,IS=`uniform vec3 diffuse;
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
}`,PS=`#include <common>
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
}`,LS=`uniform vec3 color;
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
}`,DS=`uniform float rotation;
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
}`,NS=`uniform vec3 diffuse;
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
}`,zn={alphahash_fragment:nb,alphahash_pars_fragment:ib,alphamap_fragment:sb,alphamap_pars_fragment:rb,alphatest_fragment:ob,alphatest_pars_fragment:ab,aomap_fragment:lb,aomap_pars_fragment:cb,batching_pars_vertex:ub,batching_vertex:hb,begin_vertex:fb,beginnormal_vertex:db,bsdfs:pb,iridescence_fragment:mb,bumpmap_pars_fragment:gb,clipping_planes_fragment:xb,clipping_planes_pars_fragment:yb,clipping_planes_pars_vertex:vb,clipping_planes_vertex:_b,color_fragment:bb,color_pars_fragment:wb,color_pars_vertex:Sb,color_vertex:Mb,common:Eb,defaultnormal_vertex:Tb,displacementmap_pars_vertex:Ab,displacementmap_vertex:Rb,emissivemap_fragment:Cb,emissivemap_pars_fragment:Ib,colorspace_fragment:Pb,colorspace_pars_fragment:Lb,envmap_fragment:Db,envmap_common_pars_fragment:Nb,envmap_pars_fragment:Ub,envmap_pars_vertex:kb,envmap_physical_pars_fragment:Yb,envmap_vertex:Fb,fog_vertex:Ob,fog_pars_vertex:zb,fog_fragment:Bb,fog_pars_fragment:Hb,gradientmap_pars_fragment:Vb,lightmap_pars_fragment:Wb,lights_lambert_fragment:Gb,lights_lambert_pars_fragment:qb,lights_pars_begin:Xb,lights_toon_fragment:$b,lights_toon_pars_fragment:Jb,lights_phong_fragment:Zb,lights_phong_pars_fragment:Kb,lights_physical_fragment:jb,lights_physical_pars_fragment:Qb,lights_fragment_begin:ew,lights_fragment_maps:tw,lights_fragment_end:nw,lightprobes_pars_fragment:iw,logdepthbuf_fragment:sw,logdepthbuf_pars_fragment:rw,logdepthbuf_pars_vertex:ow,logdepthbuf_vertex:aw,map_fragment:lw,map_pars_fragment:cw,map_particle_fragment:uw,map_particle_pars_fragment:hw,metalnessmap_fragment:fw,metalnessmap_pars_fragment:dw,morphinstance_vertex:pw,morphcolor_vertex:mw,morphnormal_vertex:gw,morphtarget_pars_vertex:xw,morphtarget_vertex:yw,normal_fragment_begin:vw,normal_fragment_maps:_w,normal_pars_fragment:bw,normal_pars_vertex:ww,normal_vertex:Sw,normalmap_pars_fragment:Mw,clearcoat_normal_fragment_begin:Ew,clearcoat_normal_fragment_maps:Tw,clearcoat_pars_fragment:Aw,iridescence_pars_fragment:Rw,opaque_fragment:Cw,packing:Iw,premultiplied_alpha_fragment:Pw,project_vertex:Lw,dithering_fragment:Dw,dithering_pars_fragment:Nw,roughnessmap_fragment:Uw,roughnessmap_pars_fragment:kw,shadowmap_pars_fragment:Fw,shadowmap_pars_vertex:Ow,shadowmap_vertex:zw,shadowmask_pars_fragment:Bw,skinbase_vertex:Hw,skinning_pars_vertex:Vw,skinning_vertex:Ww,skinnormal_vertex:Gw,specularmap_fragment:qw,specularmap_pars_fragment:Xw,tonemapping_fragment:Yw,tonemapping_pars_fragment:$w,transmission_fragment:Jw,transmission_pars_fragment:Zw,uv_pars_fragment:Kw,uv_pars_vertex:jw,uv_vertex:Qw,worldpos_vertex:eS,background_vert:tS,background_frag:nS,backgroundCube_vert:iS,backgroundCube_frag:sS,cube_vert:rS,cube_frag:oS,depth_vert:aS,depth_frag:lS,distance_vert:cS,distance_frag:uS,equirect_vert:hS,equirect_frag:fS,linedashed_vert:dS,linedashed_frag:pS,meshbasic_vert:mS,meshbasic_frag:gS,meshlambert_vert:xS,meshlambert_frag:yS,meshmatcap_vert:vS,meshmatcap_frag:_S,meshnormal_vert:bS,meshnormal_frag:wS,meshphong_vert:SS,meshphong_frag:MS,meshphysical_vert:ES,meshphysical_frag:TS,meshtoon_vert:AS,meshtoon_frag:RS,points_vert:CS,points_frag:IS,shadow_vert:PS,shadow_frag:LS,sprite_vert:DS,sprite_frag:NS},ph=class extends Es{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new qu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fc(5,5,5),r=new $i({name:"CubemapFromEquirect",uniforms:El(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ts,blending:bl});r.uniforms.tEquirect.value=t;let o=new St(s,r),l=t.minFilter;return t.minFilter===Or&&(t.minFilter=Hi),new zc(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},b0=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new zc(1,10,null),this._boxMesh=new St(new Fc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ta||e.mapping===za?(this._cubemapMaterial===null&&(this._cubemapMaterial=dy(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fy(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dy(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fy(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function w0(n,e,t){return new ph(n,{minFilter:Or,generateMipmaps:e,type:Qr,colorSpace:xl,depthBuffer:t})}function qc(n,e,t){return new $i({name:n,uniforms:e,vertexShader:zn.cube_vert,fragmentShader:t,side:Ts,blending:bl,depthTest:!1,depthWrite:!1})}function fy(n){return qc(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dy(n){return qc(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var US=256,py=256,kS=512,sg=class{constructor(e){this._cubeMapGenerator=new b0(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(y0(6/r),16),US),l=Math.min(2*o,py),a=2/l,u=2/o,g=Math.max(Math.sqrt(Math.max(r*r-u*u/3-a*a/6,0)),.25*u);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=w0(o,!1,!1),i.texture.minFilter=Hi);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=FS());let h=this._blurMaterial.uniforms;return h.envMap.value=m.texture,h.falloff.value=-.5/(g*g),h.level.value=Math.log2(m.width/l),h.sourceSize.value=l,h.radius.value=o>16?Math.ceil(4*g/a):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ta||e.mapping===za?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(y0(s),py),kS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=w0(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function FS(){return qc("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Gt={common:{diffuse:{value:new ni(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rn},alphaMap:{value:null},alphaMapTransform:{value:new Rn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rn}},envmap:{envMap:{value:null},envMapRotation:{value:new Rn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rn},normalScale:{value:new On(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ni(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ni(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rn},alphaTest:{value:0},uvTransform:{value:new Rn}},sprite:{diffuse:{value:new ni(16777215)},opacity:{value:1},center:{value:new On(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rn},alphaMap:{value:null},alphaMapTransform:{value:new Rn},alphaTest:{value:0}}},Mo={basic:{uniforms:ks([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:zn.meshbasic_vert,fragmentShader:zn.meshbasic_frag},lambert:{uniforms:ks([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new ni(0)},envMapIntensity:{value:1}}]),vertexShader:zn.meshlambert_vert,fragmentShader:zn.meshlambert_frag},phong:{uniforms:ks([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new ni(0)},specular:{value:new ni(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zn.meshphong_vert,fragmentShader:zn.meshphong_frag},standard:{uniforms:ks([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new ni(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zn.meshphysical_vert,fragmentShader:zn.meshphysical_frag},toon:{uniforms:ks([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new ni(0)}}]),vertexShader:zn.meshtoon_vert,fragmentShader:zn.meshtoon_frag},matcap:{uniforms:ks([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:zn.meshmatcap_vert,fragmentShader:zn.meshmatcap_frag},points:{uniforms:ks([Gt.points,Gt.fog]),vertexShader:zn.points_vert,fragmentShader:zn.points_frag},dashed:{uniforms:ks([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zn.linedashed_vert,fragmentShader:zn.linedashed_frag},depth:{uniforms:ks([Gt.common,Gt.displacementmap]),vertexShader:zn.depth_vert,fragmentShader:zn.depth_frag},normal:{uniforms:ks([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:zn.meshnormal_vert,fragmentShader:zn.meshnormal_frag},sprite:{uniforms:ks([Gt.sprite,Gt.fog]),vertexShader:zn.sprite_vert,fragmentShader:zn.sprite_frag},background:{uniforms:{uvTransform:{value:new Rn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zn.background_vert,fragmentShader:zn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rn}},vertexShader:zn.backgroundCube_vert,fragmentShader:zn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zn.cube_vert,fragmentShader:zn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zn.equirect_vert,fragmentShader:zn.equirect_frag},distance:{uniforms:ks([Gt.common,Gt.displacementmap,{referencePosition:{value:new fe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zn.distance_vert,fragmentShader:zn.distance_frag},shadow:{uniforms:ks([Gt.lights,Gt.fog,{color:{value:new ni(0)},opacity:{value:1}}]),vertexShader:zn.shadow_vert,fragmentShader:zn.shadow_frag}};Mo.physical={uniforms:ks([Mo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rn},clearcoatNormalScale:{value:new On(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Rn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rn},sheen:{value:0},sheenColor:{value:new ni(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rn},transmissionSamplerSize:{value:new On},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rn},attenuationDistance:{value:0},attenuationColor:{value:new ni(0)},specularColor:{value:new ni(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rn},anisotropyVector:{value:new On},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rn}}]),vertexShader:zn.meshphysical_vert,fragmentShader:zn.meshphysical_frag};var v0={r:0,b:0,g:0},OS=new Dn,Ny=new Rn;Ny.set(-1,0,0,0,1,0,0,0,1);function zS(n,e,t,i,s,r){let o=new ni(0),l=s===!0?0:1,a,u,g=null,m=0,h=null,y=new WeakMap,w=null;function A(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let p=M.mapping;(p===ta||p===za||p===ih||p===sh)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=f(T):M=e.get(M)}return M}function f(T){let M=T.background,p=y.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},y.set(T,p));let E=T.backgroundBlurriness;if(p.texture!==M||p.version!==M.pmremVersion||p.blurriness!==E){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;w===null&&(w=new sg(n)),p.renderTarget=w.fromTexture(M,E,p.renderTarget),p.texture!==M&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),M.addEventListener("dispose",p.onTextureDispose),p.texture=M),p.version=M.pmremVersion,p.blurriness=E}return p.renderTarget.texture}function d(T){let M=!1,p=A(T);p===null?S(o,l):p&&p.isColor&&(S(p,1),M=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(T,M){let p=A(M);p&&p.isCubeTexture?(u===void 0&&(u=new St(new Fc(1,1,1),new $i({name:"BackgroundCubeMaterial",uniforms:El(Mo.backgroundCube.uniforms),vertexShader:Mo.backgroundCube.vertexShader,fragmentShader:Mo.backgroundCube.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=p,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(OS.makeRotationFromEuler(M.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Ny),u.material.toneMapped=Jn.getTransfer(p.colorSpace)!==vi,(g!==p||m!==p.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,g=p,m=p.version,h=n.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):p&&p.isTexture&&(a===void 0&&(a=new St(new Ci(2,2),new $i({name:"BackgroundMaterial",uniforms:El(Mo.background.uniforms),vertexShader:Mo.background.vertexShader,fragmentShader:Mo.background.fragmentShader,side:Oa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=p,a.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,a.material.toneMapped=Jn.getTransfer(p.colorSpace)!==vi,p.matrixAutoUpdate===!0&&p.updateMatrix(),a.material.uniforms.uvTransform.value.copy(p.matrix),(g!==p||m!==p.version||h!==n.toneMapping)&&(a.material.needsUpdate=!0,g=p,m=p.version,h=n.toneMapping),a.layers.enableAll(),T.unshift(a,a.geometry,a.material,0,0,null))}function S(T,M){T.getRGB(v0,Ym(n)),t.buffers.color.setClear(v0.r,v0.g,v0.b,M,r)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),y=new WeakMap,w!==null&&(w.dispose(),w=null)}return{getClearColor:function(){return o},setClearColor:function(T,M=1){o.set(T),l=M,S(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,S(o,l)},render:d,addToRenderList:v,dispose:b}}function BS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function l(P,O,L,I,F){let V=!1,B=m(P,I,L,O);r!==B&&(r=B,u(r.object)),V=y(P,I,L,F),V&&w(P,I,L,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,b(P,O,L,I),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function a(){return n.createVertexArray()}function u(P){return n.bindVertexArray(P)}function g(P){return n.deleteVertexArray(P)}function m(P,O,L,I){let F=I.wireframe===!0,V=i[O.id];V===void 0&&(V={},i[O.id]=V);let B=P.isInstancedMesh===!0?P.id:0,K=V[B];K===void 0&&(K={},V[B]=K);let z=K[L.id];z===void 0&&(z={},K[L.id]=z);let k=z[F];return k===void 0&&(k=h(a()),z[F]=k),k}function h(P){let O=[],L=[],I=[];for(let F=0;F<t;F++)O[F]=0,L[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:I,object:P,attributes:{},index:null}}function y(P,O,L,I){let F=r.attributes,V=O.attributes,B=0,K=L.getAttributes();for(let z in K)if(K[z].location>=0){let q=F[z],ee=V[z];if(ee===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor)),q===void 0||q.attribute!==ee||ee&&q.data!==ee.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function w(P,O,L,I){let F={},V=O.attributes,B=0,K=L.getAttributes();for(let z in K)if(K[z].location>=0){let q=V[z];q===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(q=P.instanceColor));let ee={};ee.attribute=q,q&&q.data&&(ee.data=q.data),F[z]=ee,B++}r.attributes=F,r.attributesNum=B,r.index=I}function A(){let P=r.newAttributes;for(let O=0,L=P.length;O<L;O++)P[O]=0}function f(P){d(P,0)}function d(P,O){let L=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;L[P]=1,I[P]===0&&(n.enableVertexAttribArray(P),I[P]=1),F[P]!==O&&(n.vertexAttribDivisor(P,O),F[P]=O)}function v(){let P=r.newAttributes,O=r.enabledAttributes;for(let L=0,I=O.length;L<I;L++)O[L]!==P[L]&&(n.disableVertexAttribArray(L),O[L]=0)}function S(P,O,L,I,F,V,B){B===!0?n.vertexAttribIPointer(P,O,L,F,V):n.vertexAttribPointer(P,O,L,I,F,V)}function b(P,O,L,I){A();let F=I.attributes,V=L.getAttributes(),B=O.defaultAttributeValues;for(let K in V){let z=V[K];if(z.location>=0){let k=F[K];if(k===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(k=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(k=P.instanceColor)),k!==void 0){let q=k.normalized,ee=k.itemSize,X=e.get(k);if(X===void 0)continue;let x=X.buffer,oe=X.type,ue=X.bytesPerElement,ye=oe===n.INT||oe===n.UNSIGNED_INT||k.gpuType===kd;if(k.isInterleavedBufferAttribute){let te=k.data,Ge=te.isInterleavedBuffer===!0?te.stride:te.itemSize,Qe=k.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let Ke=0;Ke<z.locationSize;Ke++)d(z.location+Ke,te.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ke=0;Ke<z.locationSize;Ke++)f(z.location+Ke);n.bindBuffer(n.ARRAY_BUFFER,x);for(let Ke=0;Ke<z.locationSize;Ke++)S(z.location+Ke,ee/z.locationSize,oe,q,Ge*ue,(Qe+ee/z.locationSize*Ke)*ue,ye)}else{if(k.isInstancedBufferAttribute){for(let te=0;te<z.locationSize;te++)d(z.location+te,k.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let te=0;te<z.locationSize;te++)f(z.location+te);n.bindBuffer(n.ARRAY_BUFFER,x);for(let te=0;te<z.locationSize;te++)S(z.location+te,ee/z.locationSize,oe,q,ee*ue,ee/z.locationSize*te*ue,ye)}}else if(B!==void 0){let q=B[K];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(z.location,q);break;case 3:n.vertexAttrib3fv(z.location,q);break;case 4:n.vertexAttrib4fv(z.location,q);break;default:n.vertexAttrib1fv(z.location,q)}}}}v()}function T(){D();for(let P in i){let O=i[P];for(let L in O){let I=O[L];for(let F in I){let V=I[F];for(let B in V)g(V[B].object),delete V[B];delete I[F]}}delete i[P]}}function M(P){if(i[P.id]===void 0)return;let O=i[P.id];for(let L in O){let I=O[L];for(let F in I){let V=I[F];for(let B in V)g(V[B].object),delete V[B];delete I[F]}}delete i[P.id]}function p(P){for(let O in i){let L=i[O];for(let I in L){let F=L[I];if(F[P.id]===void 0)continue;let V=F[P.id];for(let B in V)g(V[B].object),delete V[B];delete F[P.id]}}}function E(P){for(let O in i){let L=i[O],I=P.isInstancedMesh===!0?P.id:0,F=L[I];if(F!==void 0){for(let V in F){let B=F[V];for(let K in B)g(B[K].object),delete B[K];delete F[V]}delete L[I],Object.keys(L).length===0&&delete i[O]}}}function D(){R(),o=!0,r!==s&&(r=s,u(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:p,initAttributes:A,enableAttribute:f,disableUnusedAttributes:v}}function HS(n,e,t){let i;function s(a){i=a}function r(a,u){n.drawArrays(i,a,u),t.update(u,i,1)}function o(a,u,g){g!==0&&(n.drawArraysInstanced(i,a,u,g),t.update(u,i,g))}function l(a,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,u,0,g);let h=0;for(let y=0;y<g;y++)h+=u[y];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function VS(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==Ys&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(p){let E=p===Qr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==br&&p!==wr&&!E&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function a(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",g=a(u);g!==u&&(Mn("WebGLRenderer:",u,"not supported, using",g,"instead."),u=g);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&Mn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&Mn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let y=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:y,maxVertexTextures:w,maxTextureSize:A,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:b,maxSamples:T,samples:M}}function WS(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Kr,l=new Rn,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){let y=m.length!==0||h||i!==0||s;return s=h,i=m.length,y},this.beginShadows=function(){r=!0,g(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,h){t=g(m,h,0)},this.setState=function(m,h,y){let w=m.clippingPlanes,A=m.clipIntersection,f=m.clipShadows,d=n.get(m);if(!s||w===null||w.length===0||r&&!f)r?g(null):u();else{let v=r?0:i,S=v*4,b=d.clippingState||null;a.value=b,b=g(w,h,S,y);for(let T=0;T!==S;++T)b[T]=t[T];d.clippingState=b,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=v}};function u(){a.value!==t&&(a.value=t,a.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function g(m,h,y,w){let A=m!==null?m.length:0,f=null;if(A!==0){if(f=a.value,w!==!0||f===null){let d=y+A*4,v=h.matrixWorldInverse;l.getNormalMatrix(v),(f===null||f.length<d)&&(f=new Float32Array(d));for(let S=0,b=y;S!==A;++S,b+=4)o.copy(m[S]).applyMatrix4(v,l),o.normal.toArray(f,b),f[b+3]=o.constant}a.value=f,a.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,f}}var my=256,GS=3,qS=20,Uy=256,ky=16,XS=3,YS=new fe,$S=new ni,S0=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new b0(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:l=YS}=r,a=this._renderer;this._setSize(o);let u=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);let m=a.autoClear,h=a.autoClearColor,y=a.autoClearDepth,w=a.autoClearStencil,A=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,A===null&&(e.background=a.getClearColor($S));let f=new zc(i,s,g);return f.position.copy(l),f.update(a,e),a.autoClear=m,a.autoClearColor=h,a.autoClearDepth=y,a.autoClearStencil=w,e.background=A,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(my,y0(e))}_fromTexture(e,t){e.mapping===ta||e.mapping===za?this._setSize(e.image.length===0?my:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=w0(e,!1,!1),i=Math.log2(e)-GS;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=w0(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=JS(),this._integrationMaterial=ZS());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ky);for(let o=0;o<=i;o++){let l=n.lodToRoughness(o,i);if(o>i-XS)r.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=l>0?Math.log2(t)+.5*Math.log2(6/(Uy*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=KS());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function JS(){return qc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Uy}u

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
	`)}function ZS(){return qc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ky}},`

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
	`)}function KS(){return qc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qS}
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
	`)}function jS(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,y=!1){return h==null?null:y?o(h):r(h)}function r(h){if(h&&h.isTexture){let y=h.mapping;if(y===ih||y===sh)if(e.has(h)){let w=e.get(h).texture;return l(w,h.mapping)}else{let w=h.image;if(w&&w.height>0){let A=new ph(w.height);return A.fromEquirectangularTexture(n,h),e.set(h,A),h.addEventListener("dispose",u),l(A.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let y=h.mapping,w=y===ih||y===sh,A=y===ta||y===za;if(w||A){let f=t.get(h),d=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new S0(n)),f=w?i.fromEquirectangular(h,f):i.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{let v=h.image;return w&&v&&v.height>0||A&&v&&a(v)?(i===null&&(i=new S0(n)),f=w?i.fromEquirectangular(h):i.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",g),f.texture):null}}}return h}function l(h,y){return y===ih?h.mapping=ta:y===sh&&(h.mapping=za),h}function a(h){let y=0,w=6;for(let A=0;A<w;A++)h[A]!==void 0&&y++;return y===w}function u(h){let y=h.target;y.removeEventListener("dispose",u);let w=e.get(y);w!==void 0&&(e.delete(y),w.dispose())}function g(h){let y=h.target;y.removeEventListener("dispose",g);let w=t.get(y);w!==void 0&&(t.delete(y),w.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function QS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&xo("WebGLRenderer: "+i+" extension not supported."),s}}}function eM(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(w=>delete s[w]);function l(w){a(w.target)}function a(w){w.index!==null&&e.remove(w.index);for(let f in w.attributes)e.remove(w.attributes[f]);w.removeEventListener("dispose",l),delete s[w.id],o.unregister(w);let A=r.get(w);A&&(e.remove(A),r.delete(w)),i.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0&&delete w._maxInstanceCount,t.memory.geometries--}function u(w,A){return s[A.id]!==void 0||(A.addEventListener("dispose",l),s[A.id]=new WeakRef(A),o.register(A,A.id,A),t.memory.geometries++),A}function g(w){let A=w.attributes;for(let f in A)e.update(A[f],n.ARRAY_BUFFER)}function m(w){let A=w.index,f=w.attributes.position,d=0;if(f===void 0)return;let v=A!==null?A.count:f.count-1,S=f.count>=65535?Gu:Wu,b=new S(Math.ceil(v/3)*6,1),T=b.array;if(A!==null){let p=A.array;d=A.version;for(let E=0,D=0;E<v;E+=3){let R=p[E+0],P=p[E+1],O=p[E+2];T[D++]=R,T[D++]=P,T[D++]=P,T[D++]=O,T[D++]=O,T[D++]=R}}else{d=f.version;for(let p=0,E=0;p<v;p+=3){let D=p+0,R=p+1,P=p+2;T[E++]=D,T[E++]=R,T[E++]=R,T[E++]=P,T[E++]=P,T[E++]=D}}b.version=d;let M=r.get(w);M&&e.remove(M),r.set(w,b)}function h(w){let A=r.get(w);if(A){let f=w.index;f!==null&&A.version<f.version&&m(w)}else m(w);return r.get(w)}function y(){for(let w in s){let A=s[w].deref();A!==void 0&&a(A)}}return{get:u,update:g,getWireframeAttribute:h,dispose:y}}function tM(n,e,t){let i;function s(m){i=m}let r,o;function l(m){r=m.type,o=m.bytesPerElement}function a(m,h){n.drawElements(i,h,r,m*o),t.update(h,i,1)}function u(m,h,y){y!==0&&(n.drawElementsInstanced(i,h,r,m*o,y),t.update(h,i,y))}function g(m,h,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,m,0,y);let A=0;for(let f=0;f<y;f++)A+=h[f];t.update(A,i,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=u,this.renderMultiDraw=g}function nM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:Sn("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function iM(n,e,t){let i=new WeakMap,s=new _i;function r(o,l,a){let u=o.morphTargetInfluences,g=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=g!==void 0?g.length:0,h=i.get(l);if(h===void 0||h.count!==m){let D=function(){p.dispose(),i.delete(l),l.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let y=l.morphAttributes.position!==void 0,w=l.morphAttributes.normal!==void 0,A=l.morphAttributes.color!==void 0,f=l.morphAttributes.position||[],d=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],S=0;y===!0&&(S=1),w===!0&&(S=2),A===!0&&(S=3);let b=l.attributes.position.count*S,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*T*4*m),p=new Bu(M,b,T,m);p.type=wr,p.needsUpdate=!0;let E=S*4;for(let R=0;R<m;R++){let P=f[R],O=d[R],L=v[R],I=b*T*4*R;for(let F=0;F<P.count;F++){let V=F*E;y===!0&&(s.fromBufferAttribute(P,F),M[I+V+0]=s.x,M[I+V+1]=s.y,M[I+V+2]=s.z,M[I+V+3]=0),w===!0&&(s.fromBufferAttribute(O,F),M[I+V+4]=s.x,M[I+V+5]=s.y,M[I+V+6]=s.z,M[I+V+7]=0),A===!0&&(s.fromBufferAttribute(L,F),M[I+V+8]=s.x,M[I+V+9]=s.y,M[I+V+10]=s.z,M[I+V+11]=L.itemSize===4?s.w:1)}}h={count:m,texture:p,size:new On(b,T)},i.set(l,h),l.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let y=0;for(let A=0;A<u.length;A++)y+=u[A];let w=l.morphTargetsRelative?1:1-y;a.getUniforms().setValue(n,"morphTargetBaseInfluence",w),a.getUniforms().setValue(n,"morphTargetInfluences",u)}a.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function sM(n,e,t,i,s){let r=new WeakMap;function o(u){let g=s.render.frame,m=u.geometry,h=e.get(u,m);if(r.get(h)!==g&&(e.update(h),r.set(h,g)),u.isInstancedMesh&&(u.hasEventListener("dispose",a)===!1&&u.addEventListener("dispose",a),r.get(u)!==g&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,g))),u.isSkinnedMesh){let y=u.skeleton;r.get(y)!==g&&(y.update(),r.set(y,g))}return h}function l(){r=new WeakMap}function a(u){let g=u.target;g.removeEventListener("dispose",a),i.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:o,dispose:l}}var rM={[Em]:"LINEAR_TONE_MAPPING",[Tm]:"REINHARD_TONE_MAPPING",[Am]:"CINEON_TONE_MAPPING",[Rm]:"ACES_FILMIC_TONE_MAPPING",[Im]:"AGX_TONE_MAPPING",[Pm]:"NEUTRAL_TONE_MAPPING",[Cm]:"CUSTOM_TONE_MAPPING"};function oM(n,e,t,i,s,r){let o=new Es(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,u=null,g=new Ni;g.setAttribute("position",new Yi([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new Yi([0,2,0,0,2,0],2));let m=new gd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new St(g,m),y=new Cd(-1,1,1,-1,0,1),w=null,A=null,f=!1,d,v=null,S=[],b=!1,T=performance.now();this.setSize=function(M,p){o.setSize(M,p),l!==null&&l.setSize(M,p),a!==null&&a.setSize(M,p);for(let E=0;E<S.length;E++){let D=S[E];D.setSize&&D.setSize(M,p)}},this.setEffects=function(M){S=M,b=S.length>0&&S[0].isRenderPass===!0;let p=o.width,E=o.height;S.length>0&&l===null&&(l=new Es(p,E,{type:Qr,depthBuffer:!1,stencilBuffer:!1}),a=new Es(p,E,{type:Qr,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&S.some(R=>R.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&u===null&&(u=new ea(p,E),r===!0&&(u.format=wo,u.type=Sl)),o.dispose(),o.depthTexture=D?u:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let R=0;R<S.length;R++){let P=S[R];P.setSize&&P.setSize(p,E),D&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(u)}},this.begin=function(M,p){if(f||M.toneMapping===bo&&S.length===0)return!1;if(v=p,p!==null){let E=p.width,D=p.height;(o.width!==E||o.height!==D)&&this.setSize(E,D)}return b===!1&&M.setRenderTarget(o),d=M.toneMapping,M.toneMapping=bo,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=d,f=!0;let p=performance.now(),E=(p-T)/1e3;T=p;let D=o,R=l;for(let P=0;P<S.length;P++){let O=S[P];O.enabled!==!1&&(O.render(M,R,D,E),O.needsSwap!==!1&&(D=R,R=R===l?a:l))}if(w!==M.outputColorSpace||A!==M.toneMapping){w=M.outputColorSpace,A=M.toneMapping,m.defines={},Jn.getTransfer(w)===vi&&(m.defines.SRGB_TRANSFER="");let P=rM[A];P&&(m.defines[P]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(v),M.render(h,y),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),u!==null&&u.dispose(),g.dispose(),m.dispose()}}var Fy=new Xs,Oy=new ea(1,1),zy=new Xu(1),By=new Bu,Hy=new hd,Vy=new qu,gy=[],xy=[],yy=new Float32Array(16),vy=new Float32Array(9),_y=new Float32Array(4);function Xc(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=gy[s];if(r===void 0&&(r=new Float32Array(s),gy[s]=r),e!==0){i.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,n[o].toArray(r,l)}return r}function cs(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function us(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function E0(n,e){let t=xy[e];t===void 0&&(t=new Int32Array(e),xy[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function aM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function lM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cs(t,e))return;n.uniform2fv(this.addr,e),us(t,e)}}function cM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cs(t,e))return;n.uniform3fv(this.addr,e),us(t,e)}}function uM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cs(t,e))return;n.uniform4fv(this.addr,e),us(t,e)}}function hM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cs(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),us(t,e)}else{if(cs(t,i))return;_y.set(i),n.uniformMatrix2fv(this.addr,!1,_y),us(t,i)}}function fM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cs(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),us(t,e)}else{if(cs(t,i))return;vy.set(i),n.uniformMatrix3fv(this.addr,!1,vy),us(t,i)}}function dM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cs(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),us(t,e)}else{if(cs(t,i))return;yy.set(i),n.uniformMatrix4fv(this.addr,!1,yy),us(t,i)}}function pM(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function mM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cs(t,e))return;n.uniform2iv(this.addr,e),us(t,e)}}function gM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cs(t,e))return;n.uniform3iv(this.addr,e),us(t,e)}}function xM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cs(t,e))return;n.uniform4iv(this.addr,e),us(t,e)}}function yM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cs(t,e))return;n.uniform2uiv(this.addr,e),us(t,e)}}function _M(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cs(t,e))return;n.uniform3uiv(this.addr,e),us(t,e)}}function bM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cs(t,e))return;n.uniform4uiv(this.addr,e),us(t,e)}}function T0(n){return n.version===0&&(n.compareFunction=Wm,n.needsUpdate=!0),n}function wM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=T0(Oy):r=Fy,t.setTexture2D(e||r,s)}function SM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Hy,s)}function MM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=T0(zy):r=Vy,t.setTextureCube(e||r,s)}function EM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||By,s)}function TM(n){switch(n){case 5126:return aM;case 35664:return lM;case 35665:return cM;case 35666:return uM;case 35674:return hM;case 35675:return fM;case 35676:return dM;case 5124:case 35670:return pM;case 35667:case 35671:return mM;case 35668:case 35672:return gM;case 35669:case 35673:return xM;case 5125:return yM;case 36294:return vM;case 36295:return _M;case 36296:return bM;case 35678:case 36198:case 36298:case 36306:case 35682:return wM;case 35679:case 36299:case 36307:return SM;case 35680:case 36300:case 36308:case 36293:return MM;case 36289:case 36303:case 36311:case 36292:return EM}}function AM(n,e){n.uniform1fv(this.addr,e)}function RM(n,e){let t=Xc(e,this.size,2);n.uniform2fv(this.addr,t)}function CM(n,e){let t=Xc(e,this.size,3);n.uniform3fv(this.addr,t)}function IM(n,e){let t=Xc(e,this.size,4);n.uniform4fv(this.addr,t)}function PM(n,e){let t=Xc(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function LM(n,e){let t=Xc(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function DM(n,e){let t=Xc(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function NM(n,e){n.uniform1iv(this.addr,e)}function UM(n,e){n.uniform2iv(this.addr,e)}function kM(n,e){n.uniform3iv(this.addr,e)}function FM(n,e){n.uniform4iv(this.addr,e)}function OM(n,e){n.uniform1uiv(this.addr,e)}function zM(n,e){n.uniform2uiv(this.addr,e)}function BM(n,e){n.uniform3uiv(this.addr,e)}function HM(n,e){n.uniform4uiv(this.addr,e)}function VM(n,e,t){let i=this.cache,s=e.length,r=E0(t,s);cs(i,r)||(n.uniform1iv(this.addr,r),us(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=T0(Oy):o=Fy;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function WM(n,e,t){let i=this.cache,s=e.length,r=E0(t,s);cs(i,r)||(n.uniform1iv(this.addr,r),us(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Hy,r[o])}function GM(n,e,t){let i=this.cache,s=e.length,r=E0(t,s);cs(i,r)||(n.uniform1iv(this.addr,r),us(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=T0(zy):o=Vy;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function qM(n,e,t){let i=this.cache,s=e.length,r=E0(t,s);cs(i,r)||(n.uniform1iv(this.addr,r),us(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||By,r[o])}function XM(n){switch(n){case 5126:return AM;case 35664:return RM;case 35665:return CM;case 35666:return IM;case 35674:return PM;case 35675:return LM;case 35676:return DM;case 5124:case 35670:return NM;case 35667:case 35671:return UM;case 35668:case 35672:return kM;case 35669:case 35673:return FM;case 5125:return OM;case 36294:return zM;case 36295:return BM;case 36296:return HM;case 35678:case 36198:case 36298:case 36306:case 35682:return VM;case 35679:case 36299:case 36307:return WM;case 35680:case 36300:case 36308:case 36293:return GM;case 36289:case 36303:case 36311:case 36292:return qM}}var rg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=TM(t.type)}},og=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=XM(t.type)}},ag=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},ng=/(\w+)(\])?(\[|\.)?/g;function by(n,e){n.seq.push(e),n.map[e.id]=e}function YM(n,e,t){let i=n.name,s=i.length;for(ng.lastIndex=0;;){let r=ng.exec(i),o=ng.lastIndex,l=r[1],a=r[2]==="]",u=r[3];if(a&&(l=l|0),u===void 0||u==="["&&o+2===s){by(t,u===void 0?new rg(l,n,e):new og(l,n,e));break}else{let m=t.map[l];m===void 0&&(m=new ag(l),by(t,m)),t=m}}}var Gc=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);YM(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=i[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function wy(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var $M=37297,JM=0;function ZM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;i.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}var Sy=new Rn;function KM(n){Jn._getMatrix(Sy,Jn.workingColorSpace,n);let e=`mat3( ${Sy.elements.map(t=>t.toFixed(4))} )`;switch(Jn.getTransfer(n)){case Ou:return[e,"LinearTransferOETF"];case vi:return[e,"sRGBTransferOETF"];default:return Mn("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function My(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ZM(n.getShaderSource(e),l)}else return r}function jM(n,e){let t=KM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var QM={[Em]:"Linear",[Tm]:"Reinhard",[Am]:"Cineon",[Rm]:"ACESFilmic",[Im]:"AgX",[Pm]:"Neutral",[Cm]:"Custom"};function eE(n,e){let t=QM[e];return t===void 0?(Mn("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _0=new fe;function tE(){Jn.getLuminanceCoefficients(_0);let n=_0.x.toFixed(4),e=_0.y.toFixed(4),t=_0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dh).join(`
`)}function iE(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function sE(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:l}}return t}function dh(n){return n!==""}function Ey(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ty(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rE=/^[ \t]*#include +<([\w\d./]+)>/gm;function lg(n){return n.replace(rE,oE)}function oE(n,e){let t=zn[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return lg(t)}var aE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ay(n){return n.replace(aE,lE)}function lE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ry(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var cE={[th]:"SHADOWMAP_TYPE_PCF",[Bc]:"SHADOWMAP_TYPE_VSM"};function uE(n){return cE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hE={[za]:"ENVMAP_MODE_REFRACTION"};function fE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":hE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dE={[Mm]:"ENVMAP_BLENDING_MULTIPLY",[Xx]:"ENVMAP_BLENDING_MIX",[Yx]:"ENVMAP_BLENDING_ADD"};function pE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":dE[n.combine]||"ENVMAP_BLENDING_NONE"}function mE(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=uE(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=fE(t),m=pE(t),h=nE(t),y=iE(r),w=s.createProgram(),A,f,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(dh).join(`
`),A.length>0&&(A+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(dh).join(`
`),f.length>0&&(f+=`
`)):(A=[Ry(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dh).join(`
`),f=[Ry(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+g:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bo?"#define TONE_MAPPING":"",t.toneMapping!==bo?zn.tonemapping_pars_fragment:"",t.toneMapping!==bo?eE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",zn.colorspace_pars_fragment,jM("linearToOutputTexel",t.outputColorSpace),tE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(dh).join(`
`)),o=lg(o),o=Ey(o,t),o=Ty(o,t),l=lg(l),l=Ey(l,t),l=Ty(l,t),o=Ay(o),l=Ay(l),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,A=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,f=["#define varying in",t.glslVersion===Gm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=d+A+o,S=d+f+l,b=wy(s,s.VERTEX_SHADER,v),T=wy(s,s.FRAGMENT_SHADER,S);s.attachShader(w,b),s.attachShader(w,T),t.index0AttributeName!==void 0?s.bindAttribLocation(w,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function M(R){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(w)||"",O=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(T)||"",I=P.trim(),F=O.trim(),V=L.trim(),B=!0,K=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,w,b,T);else{let z=My(s,b,"vertex"),k=My(s,T,"fragment");Sn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+z+`
`+k)}else I!==""?Mn("WebGLProgram: Program Info Log:",I):(F===""||V==="")&&(K=!1);K&&(R.diagnostics={runnable:B,programLog:I,vertexShader:{log:F,prefix:A},fragmentShader:{log:V,prefix:f}})}s.deleteShader(b),s.deleteShader(T),p=new Gc(s,w),E=sE(s,w)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(w,$M)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=JM++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=b,this.fragmentShader=T,this}var gE=0,cg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ug(e),t.set(e,i)),i}},ug=class{constructor(e){this.id=gE++,this.code=e,this.usedTimes=0}};function xE(n){return n===Ba||n===ch||n===uh}function yE(n,e,t,i,s,r){let o=new Hu,l=new cg,a=new Set,u=[],g=new Map,m=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(p){return a.add(p),p===0?"uv":`uv${p}`}function w(p,E,D,R,P,O){let L=R.fog,I=P.geometry,F=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,B=e.get(p.envMap||F,V),K=h[p.type],z=i.precision;p.precision!==null&&(z=i.getMaxPrecision(p.precision),z!==p.precision&&Mn("WebGLProgram.getParameters:",p.precision,"not supported, using",z,"instead."));let k=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,q=k!==void 0?k.length:0,ee=0;I.morphAttributes.position!==void 0&&(ee=1),I.morphAttributes.normal!==void 0&&(ee=2),I.morphAttributes.color!==void 0&&(ee=3);let X,x,oe,ue;if(K){let gt=Mo[K];X=gt.vertexShader,x=gt.fragmentShader}else{X=p.vertexShader,x=p.fragmentShader;let gt=l.getVertexShaderStage(p),on=l.getFragmentShaderStage(p);l.update(p,gt,on),oe=gt.id,ue=on.id}let ye=n.getRenderTarget(),te=n.state.buffers.depth.getReversed(),Ge=P.isInstancedMesh===!0,Qe=P.isBatchedMesh===!0,Ke=!!p.map,zt=!!p.matcap,wt=!!B,mt=wt&&B.isPMREMTexture===!0,Ct=!!p.aoMap,qe=!!p.lightMap,Le=!!p.bumpMap&&p.wireframe===!1,Ne=!!p.normalMap,st=!!p.displacementMap,Be=!!p.emissiveMap,Me=!!p.metalnessMap,He=!!p.roughnessMap,Q=p.anisotropy>0,H=p.clearcoat>0,Ye=p.diffuseRoughness>0,ct=p.dispersion>0,Je=p.retroreflectivity>0,ie=p.iridescence>0,be=p.sheen>0,le=p.transmission>0,c=Q&&!!p.anisotropyMap,N=H&&!!p.clearcoatMap,C=H&&!!p.clearcoatNormalMap,j=H&&!!p.clearcoatRoughnessMap,he=Ye&&!!p.diffuseRoughnessMap,de=ie&&!!p.iridescenceMap,ve=ie&&!!p.iridescenceThicknessMap,_e=be&&!!p.sheenColorMap,se=be&&!!p.sheenRoughnessMap,Pe=!!p.specularMap,re=!!p.specularColorMap,it=!!p.specularIntensityMap,Z=le&&!!p.transmissionMap,Oe=le&&!!p.thicknessMap,rt=!!p.gradientMap,tt=!!p.alphaMap,yt=p.alphaTest>0,ft=!!p.alphaHash,Pt=!!p.extensions,nt=bo;p.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(nt=n.toneMapping);let jt=mt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,je={shaderID:K,shaderType:p.type,shaderName:p.name,vertexShader:X,fragmentShader:x,defines:p.defines,customVertexShaderID:oe,customFragmentShaderID:ue,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:z,batching:Qe,batchingColor:Qe&&P._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&P.instanceColor!==null,instancingMorph:Ge&&P.morphTexture!==null,outputColorSpace:ye===null?n.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Jn.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ke,matcap:zt,envMap:wt,envMapMode:wt&&B.mapping,envMapPMREM:mt,envMapMaxLod:mt?jt.length-1:null,envMapSize:mt?jt[0].width:null,aoMap:Ct,lightMap:qe,bumpMap:Le,normalMap:Ne,displacementMap:st,emissiveMap:Be,normalMapObjectSpace:Ne&&p.normalMapType===Zx,normalMapTangentSpace:Ne&&p.normalMapType===Bm,packedNormalMap:Ne&&p.normalMapType===Bm&&xE(p.normalMap.format),metalnessMap:Me,roughnessMap:He,anisotropy:Q,anisotropyMap:c,clearcoat:H,clearcoatMap:N,clearcoatNormalMap:C,clearcoatRoughnessMap:j,diffuseRoughness:Ye,diffuseRoughnessMap:he,dispersion:ct,retroreflection:Je,iridescence:ie,iridescenceMap:de,iridescenceThicknessMap:ve,sheen:be,sheenColorMap:_e,sheenRoughnessMap:se,specularMap:Pe,specularColorMap:re,specularIntensityMap:it,transmission:le,transmissionMap:Z,thicknessMap:Oe,gradientMap:rt,opaque:p.transparent===!1&&p.blending===Hc&&p.alphaToCoverage===!1,alphaMap:tt,alphaTest:yt,alphaHash:ft,combine:p.combine,mapUv:Ke&&y(p.map.channel),aoMapUv:Ct&&y(p.aoMap.channel),lightMapUv:qe&&y(p.lightMap.channel),bumpMapUv:Le&&y(p.bumpMap.channel),normalMapUv:Ne&&y(p.normalMap.channel),displacementMapUv:st&&y(p.displacementMap.channel),emissiveMapUv:Be&&y(p.emissiveMap.channel),metalnessMapUv:Me&&y(p.metalnessMap.channel),roughnessMapUv:He&&y(p.roughnessMap.channel),anisotropyMapUv:c&&y(p.anisotropyMap.channel),clearcoatMapUv:N&&y(p.clearcoatMap.channel),clearcoatNormalMapUv:C&&y(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&y(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&y(p.diffuseRoughnessMap.channel),iridescenceMapUv:de&&y(p.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&y(p.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&y(p.sheenColorMap.channel),sheenRoughnessMapUv:se&&y(p.sheenRoughnessMap.channel),specularMapUv:Pe&&y(p.specularMap.channel),specularColorMapUv:re&&y(p.specularColorMap.channel),specularIntensityMapUv:it&&y(p.specularIntensityMap.channel),transmissionMapUv:Z&&y(p.transmissionMap.channel),thicknessMapUv:Oe&&y(p.thicknessMap.channel),alphaMapUv:tt&&y(p.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ne||Q),vertexNormals:!!I.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(Ke||tt),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||I.attributes.normal===void 0&&Ne===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:te,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ee,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:nt,decodeVideoTexture:Ke&&p.map.isVideoTexture===!0&&Jn.getTransfer(p.map.colorSpace)===vi,decodeVideoTextureEmissive:Be&&p.emissiveMap.isVideoTexture===!0&&Jn.getTransfer(p.emissiveMap.colorSpace)===vi,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===_o,flipSided:p.side===Ts,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Pt&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&p.extensions.multiDraw===!0||Qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return je.vertexUv1s=a.has(1),je.vertexUv2s=a.has(2),je.vertexUv3s=a.has(3),a.clear(),je}function A(p){let E=[];if(p.shaderID?E.push(p.shaderID):(E.push(p.customVertexShaderID),E.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)E.push(D),E.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(f(E,p),d(E,p)),E.push(p.customProgramCacheKey),E.join()}function f(p,E){p.push(E.precision),p.push(E.outputColorSpace),p.push(E.envMapMode),p.push(E.envMapPMREM),p.push(E.envMapMaxLod),p.push(E.envMapSize),p.push(E.mapUv),p.push(E.alphaMapUv),p.push(E.lightMapUv),p.push(E.aoMapUv),p.push(E.bumpMapUv),p.push(E.normalMapUv),p.push(E.displacementMapUv),p.push(E.emissiveMapUv),p.push(E.metalnessMapUv),p.push(E.roughnessMapUv),p.push(E.anisotropyMapUv),p.push(E.clearcoatMapUv),p.push(E.clearcoatNormalMapUv),p.push(E.clearcoatRoughnessMapUv),p.push(E.diffuseRoughnessMapUv),p.push(E.iridescenceMapUv),p.push(E.iridescenceThicknessMapUv),p.push(E.sheenColorMapUv),p.push(E.sheenRoughnessMapUv),p.push(E.specularMapUv),p.push(E.specularColorMapUv),p.push(E.specularIntensityMapUv),p.push(E.transmissionMapUv),p.push(E.thicknessMapUv),p.push(E.combine),p.push(E.fogExp2),p.push(E.sizeAttenuation),p.push(E.morphTargetsCount),p.push(E.numSunLights),p.push(E.numDirLights),p.push(E.numPointLights),p.push(E.numSpotLights),p.push(E.numSpotLightMaps),p.push(E.numHemiLights),p.push(E.numRectAreaLights),p.push(E.numSunLightShadows),p.push(E.numDirLightShadows),p.push(E.numPointLightShadows),p.push(E.numSpotLightShadows),p.push(E.numSpotLightShadowsWithMaps),p.push(E.numLightProbeGrids),p.push(E.shadowMapType),p.push(E.toneMapping),p.push(E.numClippingPlanes),p.push(E.numClipIntersection),p.push(E.depthPacking)}function d(p,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function v(p){let E=h[p.type],D;if(E){let R=Mo[E];D=cy.clone(R.uniforms)}else D=p.uniforms;return D}function S(p,E){let D=g.get(E);return D!==void 0?++D.usedTimes:(D=new mE(n,E,p,s),u.push(D),g.set(E,D)),D}function b(p){if(--p.usedTimes===0){let E=u.indexOf(p);u[E]=u[u.length-1],u.pop(),g.delete(p.cacheKey),p.destroy()}}function T(p){l.remove(p)}function M(){l.dispose()}return{getParameters:w,getProgramCacheKey:A,getUniforms:v,acquireProgram:S,releaseProgram:b,releaseShaderCache:T,programs:u,dispose:M}}function vE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function s(o,l,a){n.get(o)[l]=a}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function _E(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Cy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Iy(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h){let y=0;return h.isInstancedMesh&&(y+=2),h.isSkinnedMesh&&(y+=1),y}function l(h,y,w,A,f,d){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:y,material:w,materialVariant:o(h),groupOrder:A,renderOrder:h.renderOrder,z:f,group:d},n[e]=v):(v.id=h.id,v.object=h,v.geometry=y,v.material=w,v.materialVariant=o(h),v.groupOrder=A,v.renderOrder=h.renderOrder,v.z=f,v.group=d),e++,v}function a(h,y,w,A,f,d,v){v.reversedDepth===!0&&(f=-f);let S=l(h,y,w,A,f,d);w.transmission>0?i.push(S):w.transparent===!0?s.push(S):t.push(S)}function u(h,y,w,A,f,d){let v=l(h,y,w,A,f,d);w.transmission>0?i.unshift(v):w.transparent===!0?s.unshift(v):t.unshift(v)}function g(h,y){t.length>1&&t.sort(h||_E),i.length>1&&i.sort(y||Cy),s.length>1&&s.sort(y||Cy)}function m(){for(let h=e,y=n.length;h<y;h++){let w=n[h];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:u,finish:m,sort:g}}function bE(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Iy,n.set(i,[o])):s>=r.length?(o=new Iy,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function wE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new fe,color:new ni};break;case"SpotLight":t={position:new fe,direction:new fe,color:new ni,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new fe,color:new ni,distance:0,decay:0};break;case"HemisphereLight":t={direction:new fe,skyColor:new ni,groundColor:new ni};break;case"RectAreaLight":t={color:new ni,position:new fe,halfWidth:new fe,halfHeight:new fe};break}return n[e.id]=t,t}}}function SE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new On};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new On};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new On,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ME=0;function EE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function TE(n){let e=new wE,t=SE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new fe,r=new Dn,o=new Dn;function l(u){let g=0,m=0,h=0,y=0,w=0,A=0,f=0,d=0,v=0,S=0,b=0,T=0,M=0,p=0,E=0,D=0;u.sort(EE);for(let P=0,O=u.length;P<O;P++){let L=u[P],I=L.color,F=L.intensity,V=L.distance,B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ba?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)g+=I.r*F,m+=I.g*F,h+=I.b*F;else if(L.isSunLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,k=t.get(L);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[w]=k,i.sunShadowMap[w]=B;let q=z.getViewportCount();for(let ee=0;ee<q;ee++)i.sunShadowMatrix[A+ee]=z.getMatrix(ee),i.sunShadowCascade[A+ee]=z._cascadeData[ee];A+=q,w++}i.sun[y]=K,y++}else if(L.isDirectionalLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,k=t.get(L);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,i.directionalShadow[f]=k,i.directionalShadowMap[f]=B,i.directionalShadowMatrix[f]=L.shadow.matrix,T++}i.directional[f]=K,f++}else if(L.isSpotLight){let K=e.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(I).multiplyScalar(F),K.distance=V,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,i.spot[v]=K;let z=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,z.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[v]=z.matrix,L.castShadow){let k=t.get(L);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,i.spotShadow[v]=k,i.spotShadowMap[v]=B,p++}v++}else if(L.isRectAreaLight){let K=e.get(L);K.color.copy(I).multiplyScalar(F),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),i.rectArea[S]=K,S++}else if(L.isPointLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let z=L.shadow,k=t.get(L);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,k.shadowCameraNear=z.camera.near,k.shadowCameraFar=z.camera.far,i.pointShadow[d]=k,i.pointShadowMap[d]=B,i.pointShadowMatrix[d]=L.shadow.matrix,M++}i.point[d]=K,d++}else if(L.isHemisphereLight){let K=e.get(L);K.skyColor.copy(L.color).multiplyScalar(F),K.groundColor.copy(L.groundColor).multiplyScalar(F),i.hemi[b]=K,b++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Gt.LTC_FLOAT_1,i.rectAreaLTC2=Gt.LTC_FLOAT_2):(i.rectAreaLTC1=Gt.LTC_HALF_1,i.rectAreaLTC2=Gt.LTC_HALF_2)),i.ambient[0]=g,i.ambient[1]=m,i.ambient[2]=h;let R=i.hash;(R.sunLength!==y||R.directionalLength!==f||R.pointLength!==d||R.spotLength!==v||R.rectAreaLength!==S||R.hemiLength!==b||R.numSunShadows!==w||R.numDirectionalShadows!==T||R.numPointShadows!==M||R.numSpotShadows!==p||R.numSpotMaps!==E)&&(i.sun.length=y,i.directional.length=f,i.spot.length=v,i.rectArea.length=S,i.point.length=d,i.hemi.length=b,i.sunShadow.length=w,i.sunShadowMap.length=w,i.sunShadowMatrix.length=A,i.sunShadowCascade.length=A,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+E-D,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=D,R.sunLength=y,R.directionalLength=f,R.pointLength=d,R.spotLength=v,R.rectAreaLength=S,R.hemiLength=b,R.numSunShadows=w,R.numDirectionalShadows=T,R.numPointShadows=M,R.numSpotShadows=p,R.numSpotMaps=E,i.version=ME++)}function a(u,g){let m=0,h=0,y=0,w=0,A=0,f=0,d=g.matrixWorldInverse;for(let v=0,S=u.length;v<S;v++){let b=u[v];if(b.isSunLight){let T=i.sun[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(d),m++}else if(b.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),h++}else if(b.isSpotLight){let T=i.spot[w];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),w++}else if(b.isRectAreaLight){let T=i.rectArea[A];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(d),o.identity(),r.copy(b.matrixWorld),r.premultiply(d),o.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),A++}else if(b.isPointLight){let T=i.point[y];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(d),y++}else if(b.isHemisphereLight){let T=i.hemi[f];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(d),f++}}}return{setup:l,setupView:a,state:i}}function Py(n){let e=new TE(n),t=[],i=[],s=[];function r(m){g.camera=m,t.length=0,i.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):t.push(m)}function l(m){i.push(m)}function a(){e.setup(t),s.sort((m,h)=>m.priority-h.priority||m.id-h.id)}function u(m){e.setupView(t,m)}let g={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:g,setupLights:a,setupLightsView:u,pushLight:o,pushShadow:l}}function AE(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new Py(n),e.set(s,[l])):r>=o.length?(l=new Py(n),o.push(l)):l=o[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var RE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CE=`uniform sampler2D shadow_pass;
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
}`,IE=[new fe(1,0,0),new fe(-1,0,0),new fe(0,1,0),new fe(0,-1,0),new fe(0,0,1),new fe(0,0,-1)],PE=[new fe(0,-1,0),new fe(0,-1,0),new fe(0,0,1),new fe(0,0,-1),new fe(0,-1,0),new fe(0,-1,0)],Ly=new Dn,fh=new fe,ig=new fe;function LE(n,e,t){let i=new _l,s=new On,r=new On,o=new _i,l=new xd,a=new yd,u={},g=t.maxTextureSize,m={[Oa]:Ts,[Ts]:Oa,[_o]:_o},h=new $i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new On},radius:{value:4}},vertexShader:RE,fragmentShader:CE}),y=h.clone();y.defines.HORIZONTAL_PASS=1;let w=new Ni;w.setAttribute("position",new ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new St(w,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=th;let d=this.type;this.render=function(M,p,E){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;this.type===Px&&(Mn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=th);let D=n.getRenderTarget(),R=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),O=n.state;O.setBlending(bl),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=d!==this.type;L&&p.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=M.length;I<F;I++){let V=M[I],B=V.shadow;if(B===void 0){Mn("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let K=B.getFrameExtents();s.multiply(K),r.copy(B.mapSize),(s.x>g||s.y>g)&&(s.x>g&&(r.x=Math.floor(g/K.x),s.x=r.x*K.x,B.mapSize.x=r.x),s.y>g&&(r.y=Math.floor(g/K.y),s.y=r.y*K.y,B.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=z,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Bc){if(V.isPointLight){Mn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Es(s.x,s.y,{format:Ba,type:Qr,minFilter:Hi,magFilter:Hi,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new ea(s.x,s.y,wr),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=yo,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=wi,B.map.depthTexture.magFilter=wi}else V.isPointLight?(B.map=new ph(s.x),B.map.depthTexture=new Xu(s.x,jr)):(B.map=new Es(s.x,s.y),B.map.depthTexture=new ea(s.x,s.y,jr)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=yo,this.type===th?(B.map.depthTexture.compareFunction=z?Vm:Hm,B.map.depthTexture.minFilter=Hi,B.map.depthTexture.magFilter=Hi):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=wi,B.map.depthTexture.magFilter=wi);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let k=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,E);let q=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:E.layers;for(let ee=0;ee<k;ee++){let X=B.getCamera(ee);if(V.isPointLight){let x=B.camera,oe=B.matrix,ue=V.distance||x.far;ue!==x.far&&(x.far=ue,x.updateProjectionMatrix()),fh.setFromMatrixPosition(V.matrixWorld),x.position.copy(fh),ig.copy(x.position),ig.add(IE[ee]),x.up.copy(PE[ee]),x.lookAt(ig),x.updateMatrixWorld(),oe.makeTranslation(-fh.x,-fh.y,-fh.z),Ly.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ly,x.coordinateSystem,x.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,ee),n.clear();else{ee===0&&(n.setRenderTarget(B.map),n.clear());let x=B.getViewport(ee);o.set(r.x*x.x,r.y*x.y,r.x*x.z,r.y*x.w),O.viewport(o)}i=B.getFrustum(ee),b(p,E,X,V,q,this.type)}B.isPointLightShadow!==!0&&this.type===Bc&&v(B,E),B.needsUpdate=!1}d=this.type,f.needsUpdate=!1,n.setRenderTarget(D,R,P)};function v(M,p){let E=e.update(A);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,y.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,y.needsUpdate=!0),M.mapPass===null?M.mapPass=new Es(s.x,s.y,{format:Ba,type:Qr}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(p,null,E,h,A,null),y.uniforms.shadow_pass.value=M.mapPass.texture,y.uniforms.resolution.value.set(M.map.width,M.map.height),y.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(p,null,E,y,A,null)}function S(M,p,E,D){let R=null,P=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)R=P;else if(R=E.isPointLight===!0?a:l,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let O=R.uuid,L=p.uuid,I=u[O];I===void 0&&(I={},u[O]=I);let F=I[L];F===void 0&&(F=R.clone(),I[L]=F,p.addEventListener("dispose",T)),R=F}if(R.visible=p.visible,R.wireframe=p.wireframe,D===Bc?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:m[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=n.properties.get(R);O.light=E}return R}function b(M,p,E,D,R,P){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===Bc)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let I=e.update(M),F=M.material;if(Array.isArray(F)){let V=I.groups;for(let B=0,K=V.length;B<K;B++){let z=V[B],k=F[z.materialIndex];if(k&&k.visible){let q=S(M,k,D,P);M.onBeforeShadow(n,M,p,E,I,q,z),n.renderBufferDirect(E,null,I,q,M,z),M.onAfterShadow(n,M,p,E,I,q,z)}}}else if(F.visible){let V=S(M,F,D,P);M.onBeforeShadow(n,M,p,E,I,V,null),n.renderBufferDirect(E,null,I,V,M,null),M.onAfterShadow(n,M,p,E,I,V,null)}}let L=M.children;for(let I=0,F=L.length;I<F;I++)b(L[I],p,E,D,R,P)}function T(M){M.target.removeEventListener("dispose",T);for(let E in u){let D=u[E],R=M.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function DE(n,e){function t(){let Z=!1,Oe=new _i,rt=null,tt=new _i(0,0,0,0);return{setMask:function(yt){rt!==yt&&!Z&&(n.colorMask(yt,yt,yt,yt),rt=yt)},setLocked:function(yt){Z=yt},setClear:function(yt,ft,Pt,nt,jt){jt===!0&&(yt*=nt,ft*=nt,Pt*=nt),Oe.set(yt,ft,Pt,nt),tt.equals(Oe)===!1&&(n.clearColor(yt,ft,Pt,nt),tt.copy(Oe))},reset:function(){Z=!1,rt=null,tt.set(-1,0,0,0)}}}function i(){let Z=!1,Oe=!1,rt=null,tt=null,yt=null;return{setReversed:function(ft){if(Oe!==ft){let Pt=e.get("EXT_clip_control");ft?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),Oe=ft;let nt=yt;yt=null,this.setClear(nt)}},getReversed:function(){return Oe},setTest:function(ft){ft?te(n.DEPTH_TEST):Ge(n.DEPTH_TEST)},setMask:function(ft){rt!==ft&&!Z&&(n.depthMask(ft),rt=ft)},setFunc:function(ft){if(Oe&&(ft=ay[ft]),tt!==ft){switch(ft){case Qf:n.depthFunc(n.NEVER);break;case ed:n.depthFunc(n.ALWAYS);break;case td:n.depthFunc(n.LESS);break;case Lc:n.depthFunc(n.LEQUAL);break;case nd:n.depthFunc(n.EQUAL);break;case id:n.depthFunc(n.GEQUAL);break;case sd:n.depthFunc(n.GREATER);break;case rd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}tt=ft}},setLocked:function(ft){Z=ft},setClear:function(ft){yt!==ft&&(yt=ft,Oe&&(ft=1-ft),n.clearDepth(ft))},reset:function(){Z=!1,rt=null,tt=null,yt=null,Oe=!1}}}function s(){let Z=!1,Oe=null,rt=null,tt=null,yt=null,ft=null,Pt=null,nt=null,jt=null;return{setTest:function(je){Z||(je?te(n.STENCIL_TEST):Ge(n.STENCIL_TEST))},setMask:function(je){Oe!==je&&!Z&&(n.stencilMask(je),Oe=je)},setFunc:function(je,gt,on){(rt!==je||tt!==gt||yt!==on)&&(n.stencilFunc(je,gt,on),rt=je,tt=gt,yt=on)},setOp:function(je,gt,on){(ft!==je||Pt!==gt||nt!==on)&&(n.stencilOp(je,gt,on),ft=je,Pt=gt,nt=on)},setLocked:function(je){Z=je},setClear:function(je){jt!==je&&(n.clearStencil(je),jt=je)},reset:function(){Z=!1,Oe=null,rt=null,tt=null,yt=null,ft=null,Pt=null,nt=null,jt=null}}}let r=new t,o=new i,l=new s,a={},u=new WeakMap,g={},m={},h={},y=new WeakMap,w=[],A=null,f=!1,d=null,v=null,S=null,b=null,T=null,M=null,p=null,E=new ni(0,0,0),D=0,R=!1,P=null,O=null,L=null,I=null,F=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=K>=1):z.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=K>=2);let k=null,q={},ee=n.getParameter(n.SCISSOR_BOX),X=n.getParameter(n.VIEWPORT),x=new _i().fromArray(ee),oe=new _i().fromArray(X);function ue(Z,Oe,rt,tt){let yt=new Uint8Array(4),ft=n.createTexture();n.bindTexture(Z,ft),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pt=0;Pt<rt;Pt++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(Oe,0,n.RGBA,1,1,tt,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(Oe+Pt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return ft}let ye={};ye[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),ye[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ye[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),te(n.DEPTH_TEST),o.setFunc(Lc),Ne(!1),st(ym),te(n.CULL_FACE),qe(bl);function te(Z){g[Z]!==!0&&(n.enable(Z),g[Z]=!0)}function Ge(Z){g[Z]!==!1&&(n.disable(Z),g[Z]=!1)}function Qe(Z,Oe){return Z===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===Oe&&h[n.READ_FRAMEBUFFER]===Oe?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Oe),h[n.DRAW_FRAMEBUFFER]=Oe,h[n.READ_FRAMEBUFFER]=Oe,!0):h[Z]===Oe?!1:(n.bindFramebuffer(Z,Oe),h[Z]=Oe,!0)}function Ke(Z){return Z===n.FRAMEBUFFER&&(Z=n.DRAW_FRAMEBUFFER),h[Z]||null}function zt(Z,Oe){let rt=w,tt=!1;if(Z){rt=y.get(Oe),rt===void 0&&(rt=[],y.set(Oe,rt));let yt=Z.textures;if(rt.length!==yt.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,Pt=yt.length;ft<Pt;ft++)rt[ft]=n.COLOR_ATTACHMENT0+ft;rt.length=yt.length,tt=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,tt=!0);tt&&n.drawBuffers(rt)}function wt(Z){return A!==Z?(n.useProgram(Z),A=Z,!0):!1}let mt={[wl]:n.FUNC_ADD,[Lx]:n.FUNC_SUBTRACT,[Dx]:n.FUNC_REVERSE_SUBTRACT};mt[Nx]=n.MIN,mt[Ux]=n.MAX;let Ct={[nh]:n.ZERO,[Dd]:n.ONE,[Nd]:n.SRC_COLOR,[wm]:n.SRC_ALPHA,[Hx]:n.SRC_ALPHA_SATURATE,[zx]:n.DST_COLOR,[Fx]:n.DST_ALPHA,[kx]:n.ONE_MINUS_SRC_COLOR,[Sm]:n.ONE_MINUS_SRC_ALPHA,[Bx]:n.ONE_MINUS_DST_COLOR,[Ox]:n.ONE_MINUS_DST_ALPHA,[Vx]:n.CONSTANT_COLOR,[Wx]:n.ONE_MINUS_CONSTANT_COLOR,[Gx]:n.CONSTANT_ALPHA,[qx]:n.ONE_MINUS_CONSTANT_ALPHA};function qe(Z,Oe,rt,tt,yt,ft,Pt,nt,jt,je){if(Z===bl){f===!0&&(Ge(n.BLEND),f=!1);return}if(f===!1&&(te(n.BLEND),f=!0),Z!==Ld){if(Z!==d||je!==R){if((v!==wl||T!==wl)&&(n.blendEquation(n.FUNC_ADD),v=wl,T=wl),je)switch(Z){case Hc:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vm:n.blendFunc(n.ONE,n.ONE);break;case _m:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Sn("WebGLState: Invalid blending: ",Z);break}else switch(Z){case Hc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vm:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _m:Sn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bm:Sn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Sn("WebGLState: Invalid blending: ",Z);break}S=null,b=null,M=null,p=null,E.set(0,0,0),D=0,d=Z,R=je}return}yt=yt||Oe,ft=ft||rt,Pt=Pt||tt,(Oe!==v||yt!==T)&&(n.blendEquationSeparate(mt[Oe],mt[yt]),v=Oe,T=yt),(rt!==S||tt!==b||ft!==M||Pt!==p)&&(n.blendFuncSeparate(Ct[rt],Ct[tt],Ct[ft],Ct[Pt]),S=rt,b=tt,M=ft,p=Pt),(nt.equals(E)===!1||jt!==D)&&(n.blendColor(nt.r,nt.g,nt.b,jt),E.copy(nt),D=jt),d=Z,R=!1}function Le(Z,Oe){Z.side===_o?Ge(n.CULL_FACE):te(n.CULL_FACE);let rt=Z.side===Ts;Oe&&(rt=!rt),Ne(rt),Z.blending===Hc&&Z.transparent===!1?qe(bl):qe(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let tt=Z.stencilWrite;l.setTest(tt),tt&&(l.setMask(Z.stencilWriteMask),l.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),l.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Me(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):Ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(Z){P!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),P=Z)}function st(Z){Z!==Cx?(te(n.CULL_FACE),Z!==O&&(Z===ym?n.cullFace(n.BACK):Z===Ix?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ge(n.CULL_FACE),O=Z}function Be(Z){Z!==L&&(B&&n.lineWidth(Z),L=Z)}function Me(Z,Oe,rt){Z?(te(n.POLYGON_OFFSET_FILL),(I!==Oe||F!==rt)&&(I=Oe,F=rt,o.getReversed()&&(Oe=-Oe,rt=-rt),n.polygonOffset(Oe,rt))):Ge(n.POLYGON_OFFSET_FILL)}function He(Z){Z?te(n.SCISSOR_TEST):Ge(n.SCISSOR_TEST)}function Q(Z){Z===void 0&&(Z=n.TEXTURE0+V-1),k!==Z&&(n.activeTexture(Z),k=Z)}function H(Z,Oe,rt){rt===void 0&&(k===null?rt=n.TEXTURE0+V-1:rt=k);let tt=q[rt];tt===void 0&&(tt={type:void 0,texture:void 0},q[rt]=tt),(tt.type!==Z||tt.texture!==Oe)&&(k!==rt&&(n.activeTexture(rt),k=rt),n.bindTexture(Z,Oe||ye[Z]),tt.type=Z,tt.texture=Oe)}function Ye(){let Z=q[k];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function ct(){try{n.compressedTexImage2D(...arguments)}catch(Z){Sn("WebGLState:",Z)}}function Je(){try{n.compressedTexImage3D(...arguments)}catch(Z){Sn("WebGLState:",Z)}}function ie(){try{n.texSubImage2D(...arguments)}catch(Z){Sn("WebGLState:",Z)}}function be(){try{n.texSubImage3D(...arguments)}catch(Z){Sn("WebGLState:",Z)}}function le(){try{n.compressedTexSubImage2D(...arguments)}catch(Z){Sn("WebGLState:",Z)}}function c(){try{n.compressedTexSubImage3D(...arguments)}catch(Z){Sn("WebGLState:",Z)}}function N(){try{n.texStorage2D(...arguments)}catch(Z){Sn("WebGLState:",Z)}}function C(){try{n.texStorage3D(...arguments)}catch(Z){Sn("WebGLState:",Z)}}function j(){try{n.texImage2D(...arguments)}catch(Z){Sn("WebGLState:",Z)}}function he(){try{n.texImage3D(...arguments)}catch(Z){Sn("WebGLState:",Z)}}function de(Z){return m[Z]!==void 0?m[Z]:n.getParameter(Z)}function ve(Z,Oe){m[Z]!==Oe&&(n.pixelStorei(Z,Oe),m[Z]=Oe)}function _e(Z){x.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),x.copy(Z))}function se(Z){oe.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),oe.copy(Z))}function Pe(Z,Oe){let rt=u.get(Oe);rt===void 0&&(rt=new WeakMap,u.set(Oe,rt));let tt=rt.get(Z);tt===void 0&&(tt=n.getUniformBlockIndex(Oe,Z.name),n.uniformBlockBinding(Oe,tt,tt),rt.set(Z,tt))}function re(Z,Oe,rt){let yt=u.get(Oe).get(Z);a[yt]!==rt&&(n.bindBufferBase(n.UNIFORM_BUFFER,yt,rt),a[yt]=rt)}function it(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),g={},m={},k=null,q={},h={},a={},y=new WeakMap,w=[],A=null,f=!1,d=null,v=null,S=null,b=null,T=null,M=null,p=null,E=new ni(0,0,0),D=0,R=!1,P=null,O=null,L=null,I=null,F=null,x.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:te,disable:Ge,bindFramebuffer:Qe,getBoundFramebuffer:Ke,drawBuffers:zt,useProgram:wt,setBlending:qe,setMaterial:Le,setFlipSided:Ne,setCullFace:st,setLineWidth:Be,setPolygonOffset:Me,setScissorTest:He,activeTexture:Q,bindTexture:H,unbindTexture:Ye,compressedTexImage2D:ct,compressedTexImage3D:Je,texImage2D:j,texImage3D:he,pixelStorei:ve,getParameter:de,updateUBOMapping:Pe,uniformBlockBinding:re,texStorage2D:N,texStorage3D:C,texSubImage2D:ie,texSubImage3D:be,compressedTexSubImage2D:le,compressedTexSubImage3D:c,scissor:_e,viewport:se,reset:it}}function NE(n,e,t,i,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new On,g=new WeakMap,m=new Set,h,y=new WeakMap,w=new Set,A=new FinalizationRegistry(N=>w.delete(N)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(N,C){return f?new OffscreenCanvas(N,C):Dc("canvas")}function v(N,C,j){let he=1,de=c(N);if((de.width>j||de.height>j)&&(he=j/Math.max(de.width,de.height)),he<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ve=Math.floor(he*de.width),_e=Math.floor(he*de.height);h===void 0&&(h=d(ve,_e));let se=C?d(ve,_e):h;return se.width=ve,se.height=_e,se.getContext("2d").drawImage(N,0,0,ve,_e),Mn("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ve+"x"+_e+")."),se}else return"data"in N&&Mn("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),N;return N}function S(N){return N.type===wr&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function b(N){n.generateMipmap(N)}function T(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(N,C,j,he,de,ve=!1){if(N!==null){if(n[N]!==void 0)return n[N];Mn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let _e;he&&(_e=e.get("EXT_texture_norm16"),_e||Mn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=C;if(C===n.RED&&(j===n.FLOAT&&(se=n.R32F),j===n.HALF_FLOAT&&(se=n.R16F),j===n.UNSIGNED_BYTE&&(se=n.R8),j===n.UNSIGNED_SHORT&&_e&&(se=_e.R16_EXT),j===n.SHORT&&_e&&(se=_e.R16_SNORM_EXT)),C===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(se=n.R8UI),j===n.UNSIGNED_SHORT&&(se=n.R16UI),j===n.UNSIGNED_INT&&(se=n.R32UI),j===n.BYTE&&(se=n.R8I),j===n.SHORT&&(se=n.R16I),j===n.INT&&(se=n.R32I)),C===n.RG&&(j===n.FLOAT&&(se=n.RG32F),j===n.HALF_FLOAT&&(se=n.RG16F),j===n.UNSIGNED_BYTE&&(se=n.RG8),j===n.UNSIGNED_SHORT&&_e&&(se=_e.RG16_EXT),j===n.SHORT&&_e&&(se=_e.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(se=n.RG8UI),j===n.UNSIGNED_SHORT&&(se=n.RG16UI),j===n.UNSIGNED_INT&&(se=n.RG32UI),j===n.BYTE&&(se=n.RG8I),j===n.SHORT&&(se=n.RG16I),j===n.INT&&(se=n.RG32I)),C===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(se=n.RGB8UI),j===n.UNSIGNED_SHORT&&(se=n.RGB16UI),j===n.UNSIGNED_INT&&(se=n.RGB32UI),j===n.BYTE&&(se=n.RGB8I),j===n.SHORT&&(se=n.RGB16I),j===n.INT&&(se=n.RGB32I)),C===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),j===n.UNSIGNED_INT&&(se=n.RGBA32UI),j===n.BYTE&&(se=n.RGBA8I),j===n.SHORT&&(se=n.RGBA16I),j===n.INT&&(se=n.RGBA32I)),C===n.RGB&&(j===n.UNSIGNED_SHORT&&_e&&(se=_e.RGB16_EXT),j===n.SHORT&&_e&&(se=_e.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),C===n.RGBA){let Pe=ve?Ou:Jn.getTransfer(de);j===n.FLOAT&&(se=n.RGBA32F),j===n.HALF_FLOAT&&(se=n.RGBA16F),j===n.UNSIGNED_BYTE&&(se=Pe===vi?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&_e&&(se=_e.RGBA16_EXT),j===n.SHORT&&_e&&(se=_e.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function p(N,C){let j;return N?C===null||C===jr||C===Sl?j=n.DEPTH24_STENCIL8:C===wr?j=n.DEPTH32F_STENCIL8:C===Vc&&(j=n.DEPTH24_STENCIL8,Mn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===jr||C===Sl?j=n.DEPTH_COMPONENT24:C===wr?j=n.DEPTH_COMPONENT32F:C===Vc&&(j=n.DEPTH_COMPONENT16),j}function E(N,C){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==wi&&N.minFilter!==Hi?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function D(N){let C=new WeakRef(N);i.get(N).__ref=C,w.add(C),A.register(N,C,C)}function R(N){let C=i.get(N).__ref;C!==void 0&&(w.delete(C),A.unregister(C))}function P(N){L(N.target)}function O(N){I(N.target)}function L(N){N.removeEventListener("dispose",P),R(N),V(N),N.isVideoTexture&&g.delete(N),N.isHTMLTexture&&m.delete(N)}function I(N){N.removeEventListener("dispose",O),R(N),K(N)}function F(){for(let N of w){let C=N.deref();C!==void 0&&(C.isRenderTarget===!0?I(C):L(C))}w.clear(),m.clear()}function V(N){let C=i.get(N);if(C.__webglInit===void 0)return;let j=N.source,he=y.get(j);if(he){let de=he[C.__cacheKey];de.usedTimes--,de.usedTimes===0&&B(N),Object.keys(he).length===0&&y.delete(j)}i.remove(N)}function B(N){let C=i.get(N);n.deleteTexture(C.__webglTexture);let j=N.source,he=y.get(j);delete he[C.__cacheKey],o.memory.textures--}function K(N){let C=i.get(N);C.__depthDisposeCallback&&C.__depthDisposeCallback();let j=N.depthTexture;if(j&&j.renderTarget===N&&L(j),N.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(C.__webglFramebuffer[de]))for(let ve=0;ve<C.__webglFramebuffer[de].length;ve++)n.deleteFramebuffer(C.__webglFramebuffer[de][ve]);else n.deleteFramebuffer(C.__webglFramebuffer[de]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[de])}else{if(Array.isArray(C.__webglFramebuffer))for(let de=0;de<C.__webglFramebuffer.length;de++)n.deleteFramebuffer(C.__webglFramebuffer[de]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let de=0;de<C.__webglColorRenderbuffer.length;de++)C.__webglColorRenderbuffer[de]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[de]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let he=N.textures;for(let de=0,ve=he.length;de<ve;de++){let _e=i.get(he[de]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),o.memory.textures--),i.remove(he[de])}i.remove(N)}let z=0;function k(){z=0}function q(){return z}function ee(N){z=N}function X(){let N=z;return N>=s.maxTextures&&Mn("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,N}function x(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.mipmapsAutoUpdate),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function oe(N,C){let j=i.get(N);if(N.isVideoTexture&&be(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&j.__version!==N.version){let he=N.image;if(he===null)Mn("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Mn("WebGLRenderer: Texture marked for update but image is incomplete");else{qe(j,N,C);return}}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+C)}function ue(N,C){let j=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){qe(j,N,C);return}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+C)}function ye(N,C){let j=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){qe(j,N,C);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+C)}function te(N,C){let j=i.get(N);if(N.version>0&&j.__version!==N.version){Le(j,N,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+C)}let Ge={[Da]:n.REPEAT,[go]:n.CLAMP_TO_EDGE,[od]:n.MIRRORED_REPEAT},Qe={[wi]:n.NEAREST,[Ud]:n.NEAREST_MIPMAP_NEAREST,[Dm]:n.NEAREST_MIPMAP_LINEAR,[Hi]:n.LINEAR,[$x]:n.LINEAR_MIPMAP_NEAREST,[Or]:n.LINEAR_MIPMAP_LINEAR},Ke={[jx]:n.NEVER,[Wm]:n.ALWAYS,[Qx]:n.LESS,[Hm]:n.LEQUAL,[ey]:n.EQUAL,[Vm]:n.GEQUAL,[ty]:n.GREATER,[ny]:n.NOTEQUAL};function zt(N,C){let j=C.magFilter,he=C.minFilter;if(C.type===wr&&C.format!==yo&&C.format!==wo&&e.has("OES_texture_float_linear")===!1&&((j!==wi||he!==wi&&he!==Ud)&&xo("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=wi,he=he!==wi&&he!==Hi&&C.mipmaps.length>0?Ud:wi),n.texParameteri(N,n.TEXTURE_WRAP_S,Ge[C.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Ge[C.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Ge[C.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Qe[j]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Qe[he]),C.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Ke[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===wi||C.minFilter!==Dm&&C.minFilter!==Or||C.type===wr&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let de=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function wt(N,C){let j=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",P),D(C));let he=C.source,de=y.get(he);de===void 0&&(de={},y.set(he,de));let ve=x(C);if(ve!==N.__cacheKey){de[ve]===void 0&&(de[ve]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),de[ve].usedTimes++;let _e=de[N.__cacheKey];_e!==void 0&&(de[N.__cacheKey].usedTimes--,_e.usedTimes===0&&B(C)),N.__cacheKey=ve,N.__webglTexture=de[ve].texture}return j}function mt(N,C,j){return Math.floor(Math.floor(N/j)/C)}function Ct(N,C,j,he){let ve=N.updateRanges;if(ve.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,j,he,C.data);else{ve.sort((it,Z)=>it.start-Z.start);let _e=0;for(let it=1;it<ve.length;it++){let Z=ve[_e],Oe=ve[it],rt=Z.start+Z.count,tt=mt(Oe.start,C.width,4),yt=mt(Z.start,C.width,4);Oe.start<=rt+1&&tt===yt&&mt(Oe.start+Oe.count-1,C.width,4)===tt?Z.count=Math.max(Z.count,Oe.start+Oe.count-Z.start):(++_e,ve[_e]=Oe)}ve.length=_e+1;let se=t.getParameter(n.UNPACK_ROW_LENGTH),Pe=t.getParameter(n.UNPACK_SKIP_PIXELS),re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let it=0,Z=ve.length;it<Z;it++){let Oe=ve[it],rt=Math.floor(Oe.start/4),tt=Math.ceil(Oe.count/4),yt=rt%C.width,ft=Math.floor(rt/C.width),Pt=tt,nt=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),t.pixelStorei(n.UNPACK_SKIP_ROWS,ft),t.texSubImage2D(n.TEXTURE_2D,0,yt,ft,Pt,nt,j,he,C.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,re)}}function qe(N,C,j){let he=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(he=n.TEXTURE_3D);let de=wt(N,C),ve=C.source;t.bindTexture(he,N.__webglTexture,n.TEXTURE0+j);let _e=i.get(ve);if(ve.version!==_e.__version||de===!0){if(t.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let nt=Jn.getPrimaries(Jn.workingColorSpace),jt=C.colorSpace===na?null:Jn.getPrimaries(C.colorSpace),je=C.colorSpace===na||nt===jt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let Pe=v(C.image,!1,s.maxTextureSize);Pe=le(C,Pe);let re=r.convert(C.format,C.colorSpace),it=r.convert(C.type),Z=M(C.internalFormat,re,it,C.normalized,C.colorSpace,C.isVideoTexture);zt(he,C);let Oe,rt=C.mipmaps,tt=C.isVideoTexture!==!0,yt=_e.__version===void 0||de===!0,ft=ve.dataReady,Pt=E(C,Pe);if(C.isDepthTexture)Z=p(C.format===wo,C.type),yt&&(tt?t.texStorage2D(n.TEXTURE_2D,1,Z,Pe.width,Pe.height):t.texImage2D(n.TEXTURE_2D,0,Z,Pe.width,Pe.height,0,re,it,null));else if(C.isDataTexture)if(rt.length>0){tt&&yt&&t.texStorage2D(n.TEXTURE_2D,Pt,Z,rt[0].width,rt[0].height);for(let nt=0,jt=rt.length;nt<jt;nt++)Oe=rt[nt],tt?ft&&t.texSubImage2D(n.TEXTURE_2D,nt,0,0,Oe.width,Oe.height,re,it,Oe.data):t.texImage2D(n.TEXTURE_2D,nt,Z,Oe.width,Oe.height,0,re,it,Oe.data);C.generateMipmaps=!1}else tt?(yt&&t.texStorage2D(n.TEXTURE_2D,Pt,Z,Pe.width,Pe.height),ft&&Ct(C,Pe,re,it)):t.texImage2D(n.TEXTURE_2D,0,Z,Pe.width,Pe.height,0,re,it,Pe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){tt&&yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,Z,rt[0].width,rt[0].height,Pe.depth);for(let nt=0,jt=rt.length;nt<jt;nt++)if(Oe=rt[nt],C.format!==Ys)if(re!==null)if(tt){if(ft)if(C.layerUpdates.size>0){let je=Zm(Oe.width,Oe.height,C.format,C.type);for(let gt of C.layerUpdates){let on=Oe.data.subarray(gt*je/Oe.data.BYTES_PER_ELEMENT,(gt+1)*je/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,gt,Oe.width,Oe.height,1,re,on)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,Oe.width,Oe.height,Pe.depth,re,Oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,Z,Oe.width,Oe.height,Pe.depth,0,Oe.data,0,0);else Mn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?ft&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,Oe.width,Oe.height,Pe.depth,re,it,Oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,nt,Z,Oe.width,Oe.height,Pe.depth,0,re,it,Oe.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{tt&&yt&&t.texStorage2D(n.TEXTURE_2D,Pt,Z,rt[0].width,rt[0].height);for(let nt=0,jt=rt.length;nt<jt;nt++)Oe=rt[nt],C.format!==Ys?re!==null?tt?ft&&t.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,Oe.width,Oe.height,re,Oe.data):t.compressedTexImage2D(n.TEXTURE_2D,nt,Z,Oe.width,Oe.height,0,Oe.data):Mn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?ft&&t.texSubImage2D(n.TEXTURE_2D,nt,0,0,Oe.width,Oe.height,re,it,Oe.data):t.texImage2D(n.TEXTURE_2D,nt,Z,Oe.width,Oe.height,0,re,it,Oe.data)}else if(C.isDataArrayTexture)if(tt){if(yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,Z,Pe.width,Pe.height,Pe.depth),ft)if(C.layerUpdates.size>0){let nt=Zm(Pe.width,Pe.height,C.format,C.type);for(let jt of C.layerUpdates){let je=Pe.data.subarray(jt*nt/Pe.data.BYTES_PER_ELEMENT,(jt+1)*nt/Pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,jt,Pe.width,Pe.height,1,re,it,je)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Pe.width,Pe.height,Pe.depth,re,it,Pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Z,Pe.width,Pe.height,Pe.depth,0,re,it,Pe.data);else if(C.isData3DTexture)tt?(yt&&t.texStorage3D(n.TEXTURE_3D,Pt,Z,Pe.width,Pe.height,Pe.depth),ft&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Pe.width,Pe.height,Pe.depth,re,it,Pe.data)):t.texImage3D(n.TEXTURE_3D,0,Z,Pe.width,Pe.height,Pe.depth,0,re,it,Pe.data);else if(C.isFramebufferTexture){if(yt)if(tt)t.texStorage2D(n.TEXTURE_2D,Pt,Z,Pe.width,Pe.height);else{let nt=Pe.width,jt=Pe.height;for(let je=0;je<Pt;je++)t.texImage2D(n.TEXTURE_2D,je,Z,nt,jt,0,re,it,null),nt>>=1,jt>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let nt=n.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),Pe.hasAttribute("drawable")||Pe.setAttribute("drawable",""),Pe.parentNode!==nt){nt.appendChild(Pe),m.add(C),nt.onpaint=on=>{let Ln=on.changedElements;for(let Qt of m)Ln.includes(Qt.image)&&(Qt.needsUpdate=!0)},nt.requestPaint();return}let jt;try{jt=nt.getElementImageDefaultSize(Pe)}catch(on){if(on.name!=="InvalidStateError")throw on;nt.requestPaint();return}let je=Math.ceil(jt.width),gt=Math.ceil(jt.height);if(je===0||gt===0)return;(yt||N.__width!==je||N.__height!==gt)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,je,gt,0,n.RGBA,n.UNSIGNED_BYTE,null),N.__width=je,N.__height=gt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Pe,{width:je,height:gt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(rt.length>0){if(tt&&yt){let nt=c(rt[0]);t.texStorage2D(n.TEXTURE_2D,Pt,Z,nt.width,nt.height)}for(let nt=0,jt=rt.length;nt<jt;nt++)Oe=rt[nt],tt?ft&&t.texSubImage2D(n.TEXTURE_2D,nt,0,0,re,it,Oe):t.texImage2D(n.TEXTURE_2D,nt,Z,re,it,Oe);C.generateMipmaps=!1}else if(tt){if(yt){let nt=c(Pe);t.texStorage2D(n.TEXTURE_2D,Pt,Z,nt.width,nt.height)}ft&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re,it,Pe)}else t.texImage2D(n.TEXTURE_2D,0,Z,re,it,Pe);S(C)&&C.mipmapsAutoUpdate===!0&&b(he),_e.__version=ve.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function Le(N,C,j){if(C.image.length!==6)return;let he=wt(N,C),de=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+j);let ve=i.get(de);if(de.version!==ve.__version||he===!0){t.activeTexture(n.TEXTURE0+j);let _e=Jn.getPrimaries(Jn.workingColorSpace),se=C.colorSpace===na?null:Jn.getPrimaries(C.colorSpace),Pe=C.colorSpace===na||_e===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let re=C.isCompressedTexture||C.image[0].isCompressedTexture,it=C.image[0]&&C.image[0].isDataTexture,Z=[];for(let gt=0;gt<6;gt++)!re&&!it?Z[gt]=v(C.image[gt],!0,s.maxCubemapSize):Z[gt]=it?C.image[gt].image:C.image[gt],Z[gt]=le(C,Z[gt]);let Oe=Z[0],rt=r.convert(C.format,C.colorSpace),tt=r.convert(C.type),yt=M(C.internalFormat,rt,tt,C.normalized,C.colorSpace),ft=C.isVideoTexture!==!0,Pt=ve.__version===void 0||he===!0,nt=de.dataReady,jt=E(C,Oe);zt(n.TEXTURE_CUBE_MAP,C);let je;if(C.isDepthTexture){if(yt=p(C.format===wo,C.type),Pt)if(ft)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,yt,Oe.width,Oe.height);else for(let gt=0;gt<6;gt++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,yt,Oe.width,Oe.height,0,rt,tt,null)}else if(re){ft&&Pt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,jt,yt,Oe.width,Oe.height);for(let gt=0;gt<6;gt++){je=Z[gt].mipmaps;for(let on=0;on<je.length;on++){let Ln=je[on];C.format!==Ys?rt!==null?ft?nt&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,on,0,0,Ln.width,Ln.height,rt,Ln.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,on,yt,Ln.width,Ln.height,0,Ln.data):Mn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?nt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,on,0,0,Ln.width,Ln.height,rt,tt,Ln.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,on,yt,Ln.width,Ln.height,0,rt,tt,Ln.data)}}}else{if(je=C.mipmaps,ft&&Pt){je.length>0&&jt++;let gt=c(Z[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,jt,yt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(it){ft?nt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Z[gt].width,Z[gt].height,rt,tt,Z[gt].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,yt,Z[gt].width,Z[gt].height,0,rt,tt,Z[gt].data);for(let on=0;on<je.length;on++){let Qt=je[on].image[gt].image;ft?nt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,on+1,0,0,Qt.width,Qt.height,rt,tt,Qt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,on+1,yt,Qt.width,Qt.height,0,rt,tt,Qt.data)}}else{ft?nt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,rt,tt,Z[gt]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,yt,rt,tt,Z[gt]);for(let on=0;on<je.length;on++){let Ln=je[on];ft?nt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,on+1,0,0,rt,tt,Ln.image[gt]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,on+1,yt,rt,tt,Ln.image[gt])}}}S(C)&&C.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),ve.__version=de.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function Ne(N,C,j,he,de,ve){let _e=r.convert(j.format,j.colorSpace),se=r.convert(j.type),Pe=M(j.internalFormat,_e,se,j.normalized,j.colorSpace),re=i.get(C),it=i.get(j);if(it.__renderTarget=C,!re.__hasExternalTextures){let Z=Math.max(1,C.width>>ve),Oe=Math.max(1,C.height>>ve);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,ve,Pe,Z,Oe,C.depth,0,_e,se,null):t.texImage2D(de,ve,Pe,Z,Oe,0,_e,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),ie(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,de,it.__webglTexture,0,Je(C)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,de,it.__webglTexture,ve),t.bindFramebuffer(n.FRAMEBUFFER,null)}function st(N,C,j){if(n.bindRenderbuffer(n.RENDERBUFFER,N),C.depthBuffer){let he=C.depthTexture,de=he&&he.isDepthTexture?he.type:null,ve=p(C.stencilBuffer,de),_e=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ie(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je(C),ve,C.width,C.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je(C),ve,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,ve,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,N)}else{let he=C.textures;for(let de=0;de<he.length;de++){let ve=he[de],_e=r.convert(ve.format,ve.colorSpace),se=r.convert(ve.type),Pe=M(ve.internalFormat,_e,se,ve.normalized,ve.colorSpace);ie(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je(C),Pe,C.width,C.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je(C),Pe,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Be(N,C,j){let he=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=i.get(C.depthTexture);de.__renderTarget=C;let ve=he?C.depthTexture.image[0]:C.depthTexture.image;(!de.__webglTexture||ve.width!==C.width||ve.height!==C.height)&&(ve.width=C.width,ve.height=C.height,C.depthTexture.needsUpdate=!0),he?te(C.depthTexture,0):oe(C.depthTexture,0);let _e=de.__webglTexture,se=Je(C),Pe=he?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,re=C.depthTexture.format===wo?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===yo)ie(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,Pe,_e,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,re,Pe,_e,0);else if(C.depthTexture.format===wo)ie(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,Pe,_e,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,re,Pe,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Me(N){let C=i.get(N),j=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let he=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),he){let de=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,he.removeEventListener("dispose",de)};he.addEventListener("dispose",de),C.__depthDisposeCallback=de}C.__boundDepthTexture=he}if(N.depthTexture&&!C.__autoAllocateDepthBuffer)if(j)for(let he=0;he<6;he++)Be(C.__webglFramebuffer[he],N,he);else N.texture.mipmaps.length>0?Be(C.__webglFramebuffer[0],N,0):Be(C.__webglFramebuffer,N,0);else if(j){C.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[he]),C.__webglDepthbuffer[he]===void 0)C.__webglDepthbuffer[he]=n.createRenderbuffer(),st(C.__webglDepthbuffer[he],N,!1);else{let de=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=C.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,ve)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),st(C.__webglDepthbuffer,N,!1);else{let de=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,ve)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(N,C,j){let he=i.get(N);C!==void 0&&Ne(he.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Me(N)}function Q(N){let C=N.texture,j=i.get(N),he=i.get(C);N.addEventListener("dispose",O),D(N);let de=N.textures,ve=N.isWebGLCubeRenderTarget===!0,_e=de.length>1;if(_e||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=C.version,o.memory.textures++),ve){j.__webglFramebuffer=[];for(let se=0;se<6;se++)if(C.mipmaps.length>0){j.__webglFramebuffer[se]=[];for(let Pe=0;Pe<C.mipmaps.length;Pe++)j.__webglFramebuffer[se][Pe]=n.createFramebuffer()}else j.__webglFramebuffer[se]=n.createFramebuffer()}else{if(C.mipmaps.length>0){j.__webglFramebuffer=[];for(let se=0;se<C.mipmaps.length;se++)j.__webglFramebuffer[se]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(_e)for(let se=0,Pe=de.length;se<Pe;se++){let re=i.get(de[se]);re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&ie(N)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let se=0;se<de.length;se++){let Pe=de[se];j.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[se]);let re=r.convert(Pe.format,Pe.colorSpace),it=r.convert(Pe.type),Z=M(Pe.internalFormat,re,it,Pe.normalized,Pe.colorSpace,N.isXRRenderTarget===!0),Oe=Je(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,Z,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,j.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),st(j.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ve){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),zt(n.TEXTURE_CUBE_MAP,C);for(let se=0;se<6;se++)if(C.mipmaps.length>0)for(let Pe=0;Pe<C.mipmaps.length;Pe++)Ne(j.__webglFramebuffer[se][Pe],N,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe);else Ne(j.__webglFramebuffer[se],N,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);S(C)?b(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let se=0,Pe=de.length;se<Pe;se++){let re=de[se],it=i.get(re),Z=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Z=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,it.__webglTexture),zt(Z,re),Ne(j.__webglFramebuffer,N,re,n.COLOR_ATTACHMENT0+se,Z,0),S(re)&&b(Z)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(se=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,he.__webglTexture),zt(se,C),C.mipmaps.length>0)for(let Pe=0;Pe<C.mipmaps.length;Pe++)Ne(j.__webglFramebuffer[Pe],N,C,n.COLOR_ATTACHMENT0,se,Pe);else Ne(j.__webglFramebuffer,N,C,n.COLOR_ATTACHMENT0,se,0);S(C)?b(se):C.mipmaps.length>0&&n.texParameteri(se,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Me(N)}function H(N){let C=N.textures;for(let j=0,he=C.length;j<he;j++){let de=C[j];if(S(de)&&de.mipmapsAutoUpdate===!0){let ve=T(N),_e=i.get(de).__webglTexture;t.bindTexture(ve,_e),b(ve),t.unbindTexture()}}}let Ye=[];function ct(N){if(N.samples>0){if(ie(N)===!1){let C=N.textures,j=N.width,he=N.height,de=n.COLOR_BUFFER_BIT,ve=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(N),se=C.length>1;if(se)for(let re=0;re<C.length;re++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let re=0;re<C.length;re++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[re]);let it=i.get(C[re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,j,he,0,0,j,he,de,n.NEAREST),a===!0&&(Ye.length=0,Ye.push(n.COLOR_ATTACHMENT0+re),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Ye.push(ve),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let re=0;re<C.length;re++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,_e.__webglColorRenderbuffer[re]);let it=i.get(C[re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,it,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&a){let C=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Je(N){return Math.min(s.maxSamples,N.samples)}function ie(N){let C=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function be(N){let C=o.render.frame;g.get(N)!==C&&(g.set(N,C),N.update())}function le(N,C){let j=N.colorSpace,he=N.format,de=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||j!==xl&&j!==na&&(Jn.getTransfer(j)===vi?(he!==Ys||de!==br)&&Mn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Sn("WebGLTextures: Unsupported texture color space:",j)),C}function c(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(u.width=N.naturalWidth||N.width,u.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(u.width=N.displayWidth,u.height=N.displayHeight):(u.width=N.width,u.height=N.height),u}this.allocateTextureUnit=X,this.resetTextureUnits=k,this.getTextureUnits=q,this.setTextureUnits=ee,this.setTexture2D=oe,this.setTexture2DArray=ue,this.setTexture3D=ye,this.setTextureCube=te,this.rebindTextures=He,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=ie,this.dispose=F}function UE(n,e){function t(i,s=na){let r,o=Jn.getTransfer(s);if(i===br)return n.UNSIGNED_BYTE;if(i===Fd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Od)return n.UNSIGNED_SHORT_5_5_5_1;if(i===km)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nm)return n.BYTE;if(i===Um)return n.SHORT;if(i===Vc)return n.UNSIGNED_SHORT;if(i===kd)return n.INT;if(i===jr)return n.UNSIGNED_INT;if(i===wr)return n.FLOAT;if(i===Qr)return n.HALF_FLOAT;if(i===Om)return n.ALPHA;if(i===zm)return n.RGB;if(i===Ys)return n.RGBA;if(i===yo)return n.DEPTH_COMPONENT;if(i===wo)return n.DEPTH_STENCIL;if(i===Wc)return n.RED;if(i===zd)return n.RED_INTEGER;if(i===Ba)return n.RG;if(i===Bd)return n.RG_INTEGER;if(i===Hd)return n.RGBA_INTEGER;if(i===rh||i===oh||i===ah||i===lh)if(o===vi)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===rh)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ah)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===rh)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oh)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ah)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lh)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vd||i===Wd||i===Gd||i===qd)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xd||i===Yd||i===$d||i===Jd||i===Zd||i===ch||i===Kd)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xd||i===Yd)return o===vi?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$d)return o===vi?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Jd)return r.COMPRESSED_R11_EAC;if(i===Zd)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ch)return r.COMPRESSED_RG11_EAC;if(i===Kd)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===jd||i===Qd||i===e0||i===t0||i===n0||i===i0||i===s0||i===r0||i===o0||i===a0||i===l0||i===c0||i===u0||i===h0)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===jd)return o===vi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qd)return o===vi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===e0)return o===vi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===t0)return o===vi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===n0)return o===vi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===i0)return o===vi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===s0)return o===vi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===r0)return o===vi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===o0)return o===vi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===a0)return o===vi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===l0)return o===vi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===c0)return o===vi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===u0)return o===vi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===h0)return o===vi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===f0||i===d0||i===p0)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===f0)return o===vi?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===d0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===p0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===m0||i===g0||i===uh||i===x0)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===m0)return r.COMPRESSED_RED_RGTC1_EXT;if(i===g0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===x0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Sl?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var kE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FE=`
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

}`,hg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Yu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $i({vertexShader:kE,fragmentShader:FE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new Ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fg=class extends vo{constructor(e,t){super();let i=this,s=null,r=1,o=null,l="local-floor",a=1,u=null,g=null,m=null,h=null,y=null,w=null,A=typeof XRWebGLBinding<"u",f=new hg,d={},v=t.getContextAttributes(),S=null,b=null,T=[],M=[],p=new On,E=null,D=null,R=new as;R.viewport=new _i;let P=new as;P.viewport=new _i;let O=[R,P],L=new Id,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(x){let oe=T[x];return oe===void 0&&(oe=new kc,T[x]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(x){let oe=T[x];return oe===void 0&&(oe=new kc,T[x]=oe),oe.getGripSpace()},this.getHand=function(x){let oe=T[x];return oe===void 0&&(oe=new kc,T[x]=oe),oe.getHandSpace()};function V(x){let oe=M.indexOf(x.inputSource);if(oe===-1)return;let ue=T[oe];ue!==void 0&&(ue.update(x.inputSource,x.frame,u||o),ue.dispatchEvent({type:x.type,data:x.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",K);for(let x=0;x<T.length;x++){let oe=M[x];oe!==null&&(M[x]=null,T[x].disconnect(oe))}I=null,F=null,f.reset();for(let x in d)delete d[x];if(e.setRenderTarget(S),y=null,h=null,m=null,s=null,b=null,X.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(p.width,p.height,!1),D!==null){let x=D.camera;x.fov=D.fov,x.zoom=D.zoom,x.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(x){r=x,i.isPresenting===!0&&Mn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(x){l=x,i.isPresenting===!0&&Mn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(x){u=x},this.getBaseLayer=function(){return h!==null?h:y},this.getBinding=function(){return m===null&&A&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return w},this.getSession=function(){return s},this.setSession=async function(x){if(s=x,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(p),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,ye=null,te=null;v.depth&&(te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=v.stencil?wo:yo,ye=v.stencil?Sl:jr);let Ge={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};m=this.getBinding(),h=m.createProjectionLayer(Ge),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new Es(h.textureWidth,h.textureHeight,{format:Ys,type:br,depthTexture:new ea(h.textureWidth,h.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ue={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};y=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),b=new Es(y.framebufferWidth,y.framebufferHeight,{format:Ys,type:br,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(a),u=null,o=await s.requestReferenceSpace(l),X.setContext(s),X.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function K(x){for(let oe=0;oe<x.removed.length;oe++){let ue=x.removed[oe],ye=M.indexOf(ue);ye>=0&&(M[ye]=null,T[ye].disconnect(ue))}for(let oe=0;oe<x.added.length;oe++){let ue=x.added[oe],ye=M.indexOf(ue);if(ye===-1){for(let Ge=0;Ge<T.length;Ge++)if(Ge>=M.length){M.push(ue),ye=Ge;break}else if(M[Ge]===null){M[Ge]=ue,ye=Ge;break}if(ye===-1)break}let te=T[ye];te&&te.connect(ue)}}function z(x,oe){oe===null?x.matrixWorld.copy(x.matrix):x.matrixWorld.multiplyMatrices(oe.matrixWorld,x.matrix),x.matrixWorldInverse.copy(x.matrixWorld).invert()}this.updateCamera=function(x){if(s===null)return;let oe=x.near,ue=x.far;f.texture!==null&&(f.depthNear>0&&(oe=f.depthNear),f.depthFar>0&&(ue=f.depthFar)),L.near=P.near=R.near=oe,L.far=P.far=R.far=ue,(I!==L.near||F!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,F=L.far),L.layers.mask=x.layers.mask|6,R.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let ye=x.parent,te=L.cameras;z(L,ye);for(let Ge=0;Ge<te.length;Ge++)z(te[Ge],ye);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&x.isPerspectiveCamera&&(D={camera:x,fov:x.fov,zoom:x.zoom}),k(x,L,ye)};function k(x,oe,ue){ue===null?x.matrix.copy(oe.matrixWorld):(x.matrix.copy(ue.matrixWorld),x.matrix.invert(),x.matrix.multiply(oe.matrixWorld)),x.matrix.decompose(x.position,x.quaternion,x.scale),x.updateMatrixWorld(!0),x.projectionMatrix.copy(oe.projectionMatrix),x.projectionMatrixInverse.copy(oe.projectionMatrixInverse),x.isPerspectiveCamera&&(x.fov=ld*2*Math.atan(1/x.projectionMatrix.elements[5]),x.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&y===null))return a},this.setFoveation=function(x){a=x,h!==null&&(h.fixedFoveation=x),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=x)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(L)},this.getCameraTexture=function(x){return d[x]};let q=null;function ee(x,oe){if(g=oe.getViewerPose(u||o),w=oe,g!==null){let ue=g.views;y!==null&&(e.setRenderTargetFramebuffer(b,y.framebuffer),e.setRenderTarget(b));let ye=!1;ue.length!==L.cameras.length&&(L.cameras.length=0,ye=!0);for(let Ke=0;Ke<ue.length;Ke++){let zt=ue[Ke],wt=null;if(y!==null)wt=y.getViewport(zt);else{let Ct=m.getViewSubImage(h,zt);wt=Ct.viewport,Ke===0&&(e.setRenderTargetTextures(b,Ct.colorTexture,Ct.depthStencilTexture),e.setRenderTarget(b))}let mt=O[Ke];mt===void 0&&(mt=new as,mt.layers.enable(Ke),mt.viewport=new _i,O[Ke]=mt),mt.matrix.fromArray(zt.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(zt.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(wt.x,wt.y,wt.width,wt.height),Ke===0&&(L.matrix.copy(mt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ye===!0&&L.cameras.push(mt)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){m=i.getBinding();let Ke=m.getDepthInformation(ue[0]);Ke&&Ke.isValid&&Ke.texture&&f.init(Ke,s.renderState)}if(te&&te.includes("camera-access")&&A){e.state.unbindTexture(),m=i.getBinding();for(let Ke=0;Ke<ue.length;Ke++){let zt=ue[Ke].camera;if(zt){let wt=d[zt];wt||(wt=new Yu,d[zt]=wt);let mt=m.getCameraImage(zt);wt.sourceTexture=mt}}}}for(let ue=0;ue<T.length;ue++){let ye=M[ue],te=T[ue];ye!==null&&te!==void 0&&te.update(ye,oe,u||o)}q&&q(x,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),w=null}let X=new Dy;X.setAnimationLoop(ee),this.setAnimationLoop=function(x){q=x},this.dispose=function(){}}},OE=new Dn,Wy=new Rn;Wy.set(-1,0,0,0,1,0,0,0,1);function zE(n,e){function t(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function i(f,d){d.color.getRGB(f.fogColor.value,Ym(n)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function s(f,d,v,S,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(f,d):d.isMeshLambertMaterial?(r(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(f,d),m(f,d)):d.isMeshPhongMaterial?(r(f,d),g(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(f,d),h(f,d),d.isMeshPhysicalMaterial&&y(f,d,b)):d.isMeshMatcapMaterial?(r(f,d),w(f,d)):d.isMeshDepthMaterial?r(f,d):d.isMeshDistanceMaterial?(r(f,d),A(f,d)):d.isMeshNormalMaterial?r(f,d):d.isLineBasicMaterial?(o(f,d),d.isLineDashedMaterial&&l(f,d)):d.isPointsMaterial?a(f,d,v,S):d.isSpriteMaterial?u(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,t(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===Ts&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,t(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===Ts&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,t(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,t(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let v=e.get(d),S=v.envMap,b=v.envMapRotation;S&&(f.envMap.value=S,f.envMapRotation.value.setFromMatrix4(OE.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Wy),f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,f.aoMapTransform))}function o(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform))}function l(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function a(f,d,v,S){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*v,f.scale.value=S*.5,d.map&&(f.map.value=d.map,t(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function u(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function g(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function m(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function h(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function y(f,d,v){f.ior.value=d.ior,d.diffuseRoughness>0&&(f.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ts&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.retroreflectivity>0&&(f.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,f.specularIntensityMapTransform))}function w(f,d){d.matcap&&(f.matcap.value=d.matcap)}function A(f,d){let v=e.get(d).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function BE(n,e,t,i){let s={},r={};function o(v,S){let b=S.program;i.uniformBlockBinding(v,b,s[v.id])}function l(v,S){let b=s[v.id];b===void 0&&(w(v),b=a(v),s[v.id]=b,v.addEventListener("dispose",f));let T=S.program;i.updateUBOMapping(v,T);let M=e.render.frame;r[v.id]!==M&&(u(v),r[v.id]=M)}function a(v){let S=n.createBuffer(),b=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,b,T),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function u(v){let S=s[v.id],b=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let M=0,p=b.length;M<p;M++){let E=b[M];if(Array.isArray(E))for(let D=0,R=E.length;D<R;D++)g(E[D],M,D,T);else g(E,M,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(v,S,b,T){if(h(v,S,b,T)===!0){let M=v.__offset,p=v.value;if(Array.isArray(p)){let E=0;for(let D=0;D<p.length;D++){let R=p[D],P=A(R,!0);m(R,v.__data,E),E+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else m(p,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function m(v,S,b){typeof v=="number"||typeof v=="boolean"?S[b]=v:v.isMatrix3?(S[b]=v.elements[0],S[b+1]=v.elements[1],S[b+2]=v.elements[2],S[b+3]=0,S[b+4]=v.elements[3],S[b+5]=v.elements[4],S[b+6]=v.elements[5],S[b+7]=0,S[b+8]=v.elements[6],S[b+9]=v.elements[7],S[b+10]=v.elements[8],S[b+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-b),b):v.toArray(S,b)}function h(v,S,b,T){let M=v.value,p=S+"_"+b;if(Array.isArray(M)){T[p]===void 0&&(T[p]=[]);let E=T[p],D=!1;for(let R=0;R<M.length;R++)y(M[R],E,R)===!0&&(D=!0);return D}return y(M,T,p)}function y(v,S,b){if(S[b]===void 0)return typeof v=="number"||typeof v=="boolean"?S[b]=v:ArrayBuffer.isView(v)?S[b]=v.slice():S[b]=v.clone(),!0;{let T=S[b];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return S[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function w(v){let S=v.uniforms,b=0,T=16;for(let p=0,E=S.length;p<E;p++){let D=Array.isArray(S[p])?S[p]:[S[p]];for(let R=0,P=D.length;R<P;R++){let O=D[R],L=Array.isArray(O.value)?O.value:[O.value],I=Array.isArray(S[p])||Array.isArray(O.value),F=b;for(let B=0,K=L.length;B<K;B++){let z=L[B],k=A(z,I),q=b%T,ee=q%k.boundary,X=q+ee;b+=ee,X!==0&&T-X<k.storage&&(b+=T-X),B===0&&(F=b),b+=k.storage}let V=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new V((b-F)/Float32Array.BYTES_PER_ELEMENT),O.__offset=F}}let M=b%T;return M>0&&(b+=T-M),v.__size=b,v.__cache={},this}function A(v,S){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Mn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Mn("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function f(v){let S=v.target;S.removeEventListener("dispose",f),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:l,dispose:d}}var HE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),So=null;function VE(){return So===null&&(So=new vr(HE,16,16,Ba,Qr),So.name="DFG_LUT",So.minFilter=Hi,So.magFilter=Hi,So.wrapS=go,So.wrapT=go,So.generateMipmaps=!1,So.needsUpdate=!0),So}var M0=class{constructor(e={}){let{canvas:t=sy(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:u=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:y=br}=e;this.isWebGLRenderer=!0;let w;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=i.getContextAttributes().alpha}else w=o;let A=y,f=new Set([Hd,Bd,zd]),d=new Set([br,jr,Vc,Sl,Fd,Od]),v=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,p=[],E=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bo,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,O=null,L=null,I=null,F=null;this._outputColorSpace=yr;let V=0,B=0,K=null,z=-1,k=null,q=new _i,ee=new _i,X=null,x=new ni(0),oe=0,ue=t.width,ye=t.height,te=1,Ge=null,Qe=null,Ke=new _i(0,0,ue,ye),zt=new _i(0,0,ue,ye),wt=!1,mt=new _l,Ct=new pd,qe=!1,Le=!1,Ne=new Dn,st=new fe,Be=new _i,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function Q(){return K===null?te:1}let H=i;function Ye(U,ce){return t.getContext(U,ce)}let ct,Je,ie,be,le,c,N,C,j,he,de,ve,_e,se,Pe,re,it,Z,Oe,rt,tt,yt,ft;try{let U={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:u,powerPreference:g,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",jt,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",gt,!1),H===null){let ce="webgl2";if(H=Ye(ce,U),H===null)throw Ye(ce)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(U){throw t.removeEventListener("webglcontextlost",jt,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",gt,!1),Sn("WebGLRenderer: "+U.message),U}function Pt(){ct=new QS(H),ct.init(),tt=new UE(H,ct),Je=new VS(H,ct,e,tt),ie=new DE(H,ct),Je.reversedDepthBuffer&&h&&ie.buffers.depth.setReversed(!0),L=H.createFramebuffer(),I=H.createFramebuffer(),F=H.createFramebuffer(),be=new nM(H),le=new vE,c=new NE(H,ct,ie,le,Je,tt,be),N=new jS(R),C=new tb(H),yt=new BS(H,C),j=new eM(H,C,be,yt),he=new sM(H,j,C,yt,be),Z=new iM(H,Je,c),Pe=new WS(le),de=new yE(R,N,ct,Je,yt,Pe),ve=new zE(R,le),_e=new bE,se=new AE(ct),it=new zS(R,N,ie,he,w,a),re=new LE(R,he,Je),ft=new BE(H,be,Je,ie),Oe=new HS(H,ct,be),rt=new tM(H,ct,be),be.programs=de.programs,R.capabilities=Je,R.extensions=ct,R.properties=le,R.renderLists=_e,R.shadowMap=re,R.state=ie,R.info=be}A!==br&&(D=new oM(A,t.width,t.height,l,s,r));let nt=new fg(R,H);this.xr=nt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let U=ct.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=ct.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(U){U===void 0||U===te||(te=U,this.setSize(ue,ye,!1))},this.getSize=function(U){return U.set(ue,ye)},this.setSize=function(U,ce,Ie=!0){if(nt.isPresenting){Mn("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=U,ye=ce,t.width=Math.floor(U*te),t.height=Math.floor(ce*te),Ie===!0&&(t.style.width=U+"px",t.style.height=ce+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,U,ce)},this.getDrawingBufferSize=function(U){return U.set(ue*te,ye*te).floor()},this.setDrawingBufferSize=function(U,ce,Ie){ue=U,ye=ce,te=Ie,t.width=Math.floor(U*Ie),t.height=Math.floor(ce*Ie),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,U,ce)},this.setEffects=function(U){if(A===br){Sn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let ce=0;ce<U.length;ce++)if(U[ce].isOutputPass===!0){Mn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(q)},this.getViewport=function(U){return U.copy(Ke)},this.setViewport=function(U,ce,Ie,Ae){U.isVector4?Ke.set(U.x,U.y,U.z,U.w):Ke.set(U,ce,Ie,Ae),ie.viewport(q.copy(Ke).multiplyScalar(Q()).round())},this.getScissor=function(U){return U.copy(zt)},this.setScissor=function(U,ce,Ie,Ae){U.isVector4?zt.set(U.x,U.y,U.z,U.w):zt.set(U,ce,Ie,Ae),ie.scissor(ee.copy(zt).multiplyScalar(Q()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(U){ie.setScissorTest(wt=U)},this.setOpaqueSort=function(U){Ge=U},this.setTransparentSort=function(U){Qe=U},this.getClearColor=function(U){return U.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(U=!0,ce=!0,Ie=!0){let Ae=0;if(U){let Ce=!1;if(K!==null){let $e=K.texture.format;Ce=f.has($e)}if(Ce){let $e=K.texture.type,Rt=d.has($e),Fe=it.getClearColor(),Lt=it.getClearAlpha(),W=Fe.r,pe=Fe.g,De=Fe.b;Rt?(v[0]=W,v[1]=pe,v[2]=De,v[3]=Lt,H.clearBufferuiv(H.COLOR,0,v)):(S[0]=W,S[1]=pe,S[2]=De,S[3]=Lt,H.clearBufferiv(H.COLOR,0,S))}else Ae|=H.COLOR_BUFFER_BIT}ce&&(Ae|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Ie&&(Ae|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Ae!==0&&H.clear(Ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),O=U},this.dispose=function(){t.removeEventListener("webglcontextlost",jt,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",gt,!1),D!==null&&D.dispose(),it.dispose(),_e.dispose(),se.dispose(),c.dispose(),le.dispose(),N.dispose(),he.dispose(),j.dispose(),yt.dispose(),ft.dispose(),de.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",ot),nt.removeEventListener("sessionend",bt),Dt.stop()};function jt(U){U.preventDefault(),qm("WebGLRenderer: Context Lost."),P=!0}function je(){qm("WebGLRenderer: Context Restored."),P=!1;let U=be.autoReset,ce=re.enabled,Ie=re.autoUpdate,Ae=re.needsUpdate,Ce=re.type;Pt(),be.autoReset=U,re.enabled=ce,re.autoUpdate=Ie,re.needsUpdate=Ae,re.type=Ce}function gt(U){Sn("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function on(U){let ce=U.target;ce.removeEventListener("dispose",on),Ln(ce)}function Ln(U){Qt(U),le.remove(U)}function Qt(U){let ce=le.get(U).programs;ce!==void 0&&(ce.forEach(function(Ie){de.releaseProgram(Ie)}),(U.isShaderMaterial||U.isNodeMaterial)&&de.releaseShaderCache(U))}this.renderBufferDirect=function(U,ce,Ie,Ae,Ce,$e){ce===null&&(ce=Me);let Rt=Ce.isMesh&&Ce.matrixWorld.determinantAffine()<0,Fe=Bn(U,ce,Ie,Ae,Ce);ie.setMaterial(Ae,Rt);let Lt=Ie.index,W=1;if(Ae.wireframe===!0){if(Lt=j.getWireframeAttribute(Ie),Lt===void 0)return;W=2}let pe=Ie.drawRange,De=Ie.attributes.position,Re=pe.start*W,ht=(pe.start+pe.count)*W;$e!==null&&(Re=Math.max(Re,$e.start*W),ht=Math.min(ht,($e.start+$e.count)*W)),Lt!==null?(Re=Math.max(Re,0),ht=Math.min(ht,Lt.count)):De!=null&&(Re=Math.max(Re,0),ht=Math.min(ht,De.count));let lt=ht-Re;if(lt<0||lt===1/0)return;yt.setup(Ce,Ae,Fe,Ie,Lt);let vt,Tt=Oe;if(Lt!==null&&(vt=C.get(Lt),Tt=rt,Tt.setIndex(vt)),Ce.isMesh)Ae.wireframe===!0?(ie.setLineWidth(Ae.wireframeLinewidth*Q()),Tt.setMode(H.LINES)):Tt.setMode(H.TRIANGLES);else if(Ce.isLine){let ze=Ae.linewidth;ze===void 0&&(ze=1),ie.setLineWidth(ze*Q()),Ce.isLineSegments?Tt.setMode(H.LINES):Ce.isLineLoop?Tt.setMode(H.LINE_LOOP):Tt.setMode(H.LINE_STRIP)}else Ce.isPoints?Tt.setMode(H.POINTS):Ce.isSprite&&Tt.setMode(H.TRIANGLES);if(Ce.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))Tt.renderMultiDraw(Ce._multiDrawStarts,Ce._multiDrawCounts,Ce._multiDrawCount);else{let ze=Ce._multiDrawStarts,Se=Ce._multiDrawCounts,Zt=Ce._multiDrawCount,Ee=Lt?C.get(Lt).bytesPerElement:1,Wt=le.get(Ae).currentProgram.getUniforms();for(let an=0;an<Zt;an++)Wt.setValue(H,"_gl_DrawID",an),Tt.render(ze[an]/Ee,Se[an])}else if(Ce.isInstancedMesh)Tt.renderInstances(Re,lt,Ce.count);else if(Ie.isInstancedBufferGeometry){let ze=Ie._maxInstanceCount!==void 0?Ie._maxInstanceCount:1/0,Se=Math.min(Ie.instanceCount,ze);Tt.renderInstances(Re,lt,Se)}else Tt.render(Re,lt)};function xe(U,ce,Ie,Ae){O!==null&&U.isNodeMaterial&&O.setObject(Ae,U),qe===!0&&Pe.setState(U,Ie,!1),U.transparent===!0&&U.side===_o&&U.forceSinglePass===!1?(U.side=Ts,U.needsUpdate=!0,fn(U,ce,Ae),U.side=Oa,U.needsUpdate=!0,fn(U,ce,Ae),U.side=_o):fn(U,ce,Ae)}this.compile=function(U,ce,Ie=null){Ie===null&&(Ie=U),O!==null&&O.renderStart(U,ce,Ie),M=se.get(Ie),M.init(ce),E.push(M),Ie.traverseVisible(function(Ce){Ce.isLight&&Ce.layers.test(ce.layers)&&(M.pushLight(Ce),Ce.castShadow&&M.pushShadow(Ce))}),U!==Ie&&U.traverseVisible(function(Ce){Ce.isLight&&Ce.layers.test(ce.layers)&&(M.pushLight(Ce),Ce.castShadow&&M.pushShadow(Ce))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),Le=this.localClippingEnabled,qe=Pe.init(this.clippingPlanes,Le),qe===!0&&Pe.setGlobalState(this.clippingPlanes,ce),O!==null&&re.render(M.state.shadowsArray,Ie,ce);let Ae=new Set;return U.traverse(function(Ce){if(!(Ce.isMesh||Ce.isPoints||Ce.isLine||Ce.isSprite))return;let $e=Ce.material;if($e)if(Array.isArray($e))for(let Rt=0;Rt<$e.length;Rt++){let Fe=$e[Rt];xe(Fe,Ie,ce,Ce),Ae.add(Fe)}else xe($e,Ie,ce,Ce),Ae.add($e)}),M=E.pop(),O!==null&&O.renderEnd(),Ae},this.compileAsync=function(U,ce,Ie=null){let Ae=this.compile(U,ce,Ie);return new Promise(Ce=>{function $e(){if(Ae.forEach(function(Rt){let Lt=le.get(Rt).currentProgram;(Lt===void 0||Lt.isReady())&&Ae.delete(Rt)}),Ae.size===0){Ce(U);return}setTimeout($e,10)}ct.get("KHR_parallel_shader_compile")!==null?$e():setTimeout($e,10)})};let et=null;function Ue(U){et&&et(U)}function ot(){Dt.stop()}function bt(){Dt.start()}let Dt=new Dy;Dt.setAnimationLoop(Ue),typeof self<"u"&&Dt.setContext(self),this.setAnimationLoop=function(U){et=U,nt.setAnimationLoop(U),U===null?Dt.stop():Dt.start()},nt.addEventListener("sessionstart",ot),nt.addEventListener("sessionend",bt),this.render=function(U,ce){if(ce!==void 0&&ce.isCamera!==!0){Sn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;O!==null&&O.renderStart(U,ce);let Ie=nt.enabled===!0&&nt.isPresenting===!0,Ae=D!==null&&(K===null||Ie)&&D.begin(R,K);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ce.parent===null&&ce.matrixWorldAutoUpdate===!0&&ce.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(ce),ce=nt.getCamera()),U.isScene===!0&&U.onBeforeRender(R,U,ce,K),M=se.get(U,E.length),M.init(ce),M.state.textureUnits=c.getTextureUnits(),E.push(M),Ne.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),ce.isArrayCamera?Ct.setFromArrayCamera(ce):mt.setFromProjectionMatrix(Ne,Ur,ce.reversedDepth),Le=this.localClippingEnabled,qe=Pe.init(this.clippingPlanes,Le),T=_e.get(U,p.length),T.init(),p.push(T),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Rt=R.xr.getDepthSensingMesh();Rt!==null&&Vt(Rt,ce,-1/0,R.sortObjects)}Vt(U,ce,0,R.sortObjects),T.finish(),O!==null&&O.updateLights(M.state.lightsArray),R.sortObjects===!0&&T.sort(Ge,Qe),He=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,He&&it.addToRenderList(T,U),this.info.autoReset===!0&&this.info.reset(),qe===!0&&Pe.beginShadows();let Ce=M.state.shadowsArray;if(re.render(Ce,U,ce),qe===!0&&Pe.endShadows(),(Ae&&D.hasRenderPass())===!1){let Rt=T.opaque,Fe=T.transmissive;if(M.setupLights(),ce.isArrayCamera){let Lt=ce.cameras;if(Fe.length>0)for(let W=0,pe=Lt.length;W<pe;W++){let De=Lt[W];Nt(Rt,Fe,U,De)}He&&it.render(U);for(let W=0,pe=Lt.length;W<pe;W++){let De=Lt[W];Ft(T,U,De,De.viewport)}}else Fe.length>0&&Nt(Rt,Fe,U,ce),He&&it.render(U),Ft(T,U,ce)}K!==null&&B===0&&(c.updateMultisampleRenderTarget(K),c.updateRenderTargetMipmap(K)),Ae&&D.end(R),U.isScene===!0&&U.onAfterRender(R,U,ce),yt.resetDefaultState(),z=-1,k=null,E.pop(),E.length>0?(M=E[E.length-1],c.setTextureUnits(M.state.textureUnits),qe===!0&&Pe.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,O!==null&&O.renderEnd()};function Vt(U,ce,Ie,Ae){if(U.visible===!1)return;if(U.layers.test(ce.layers)){if(U.isGroup)Ie=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(ce);else if(U.isLight)M.pushLight(U),U.castShadow&&M.pushShadow(U);else if(U.isSprite){let Rt=ce.isArrayCamera?Ct:mt;if(!U.frustumCulled||U.intersectsFrustum(Rt)){Ae&&Be.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Ne);let Fe=he.update(U),Lt=U.material;Lt.visible&&T.push(U,Fe,Lt,Ie,Be.z,null,ce)}}else if(U.isMesh||U.isLine||U.isPoints){let Rt=ce.isArrayCamera?Ct:mt;if(!U.frustumCulled||U.intersectsFrustum(Rt)){let Fe=he.update(U),Lt=U.material;if(Ae&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Be.copy(U.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Be.copy(Fe.boundingSphere.center)),Be.applyMatrix4(U.matrixWorld).applyMatrix4(Ne)),Array.isArray(Lt)){let W=Fe.groups;for(let pe=0,De=W.length;pe<De;pe++){let Re=W[pe],ht=Lt[Re.materialIndex];ht&&ht.visible&&T.push(U,Fe,ht,Ie,Be.z,Re,ce)}}else Lt.visible&&T.push(U,Fe,Lt,Ie,Be.z,null,ce)}}}let $e=U.children;for(let Rt=0,Fe=$e.length;Rt<Fe;Rt++)Vt($e[Rt],ce,Ie,Ae)}function Ft(U,ce,Ie,Ae){let{opaque:Ce,transmissive:$e,transparent:Rt}=U;M.setupLightsView(Ie),qe===!0&&Pe.setGlobalState(R.clippingPlanes,Ie),Ae&&ie.viewport(q.copy(Ae)),Ce.length>0&&Ut(Ce,ce,Ie),$e.length>0&&Ut($e,ce,Ie),Rt.length>0&&Ut(Rt,ce,Ie),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Nt(U,ce,Ie,Ae){if((Ie.isScene===!0?Ie.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Ae.id]===void 0){let Re=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Ae.id]=new Es(1,1,{generateMipmaps:!0,type:Re?Qr:br,minFilter:Or,samples:Math.max(4,Je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jn.workingColorSpace})}let $e=M.state.transmissionRenderTarget[Ae.id],Rt=Ae.viewport||q;$e.setSize(Rt.z*R.transmissionResolutionScale,Rt.w*R.transmissionResolutionScale);let Fe=R.getRenderTarget(),Lt=R.getActiveCubeFace(),W=R.getActiveMipmapLevel();R.setRenderTarget($e),R.getClearColor(x),oe=R.getClearAlpha(),oe<1&&R.setClearColor(16777215,.5),R.clear(),He&&it.render(Ie);let pe=R.toneMapping;R.toneMapping=bo;let De=Ae.viewport;if(Ae.viewport!==void 0&&(Ae.viewport=void 0),M.setupLightsView(Ae),qe===!0&&Pe.setGlobalState(R.clippingPlanes,Ae),Ut(U,Ie,Ae),c.updateMultisampleRenderTarget($e),c.updateRenderTargetMipmap($e),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let ht=0,lt=ce.length;ht<lt;ht++){let vt=ce[ht],{object:Tt,geometry:ze,material:Se,group:Zt}=vt;if(Se.side===_o&&Tt.layers.test(Ae.layers)){let Ee=Se.side;Se.side=Ts,Se.needsUpdate=!0,_n(Tt,Ie,Ae,ze,Se,Zt),Se.side=Ee,Se.needsUpdate=!0,Re=!0}}Re===!0&&(c.updateMultisampleRenderTarget($e),c.updateRenderTargetMipmap($e))}R.setRenderTarget(Fe,Lt,W),R.setClearColor(x,oe),De!==void 0&&(Ae.viewport=De),R.toneMapping=pe}function Ut(U,ce,Ie){let Ae=ce.isScene===!0?ce.overrideMaterial:null;for(let Ce=0,$e=U.length;Ce<$e;Ce++){let Rt=U[Ce],{object:Fe,geometry:Lt,group:W}=Rt,pe=Rt.material;pe.allowOverride===!0&&Ae!==null&&(pe=Ae),Fe.layers.test(Ie.layers)&&_n(Fe,ce,Ie,Lt,pe,W)}}function _n(U,ce,Ie,Ae,Ce,$e){O!==null&&Ce.isNodeMaterial&&O.setObject(U,Ce),U.onBeforeRender(R,ce,Ie,Ae,Ce,$e),U.modelViewMatrix.multiplyMatrices(Ie.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),Ce.onBeforeRender(R,ce,Ie,Ae,U,$e),Ce.transparent===!0&&Ce.side===_o&&Ce.forceSinglePass===!1?(Ce.side=Ts,Ce.needsUpdate=!0,R.renderBufferDirect(Ie,ce,Ae,Ce,U,$e),Ce.side=Oa,Ce.needsUpdate=!0,R.renderBufferDirect(Ie,ce,Ae,Ce,U,$e),Ce.side=_o):R.renderBufferDirect(Ie,ce,Ae,Ce,U,$e),U.onAfterRender(R,ce,Ie,Ae,Ce,$e)}function Ht(U){let ce=0;for(let Ie of U)Ie.texture!==null&&ce++;return ce}function fn(U,ce,Ie){ce.isScene!==!0&&(ce=Me);let Ae=le.get(U),Ce=M.state.lights,$e=M.state.shadowsArray,Rt=Ce.state.version,Fe=de.getParameters(U,Ce.state,$e,ce,Ie,M.state.lightProbeGridArray),Lt=de.getProgramCacheKey(Fe),W=Ae.programs;Ae.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?ce.environment:null,Ae.fog=ce.fog;let pe=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;Ae.envMap=N.get(U.envMap||Ae.environment,pe),Ae.envMapRotation=Ae.environment!==null&&U.envMap===null?ce.environmentRotation:U.envMapRotation,W===void 0&&(U.addEventListener("dispose",on),W=new Map,Ae.programs=W,Ae.programVariants=new Map);let De=W.get(Lt);if(De!==void 0){if(Ae.currentProgram===De&&Ae.lightsStateVersion===Rt)return ci(U,Fe),De}else Fe.uniforms=de.getUniforms(U),O!==null&&U.isNodeMaterial&&O.build(U,Ie,Fe),U.onBeforeCompile(Fe,R),De=de.acquireProgram(Fe,Lt),W.set(Lt,De),Ae.uniforms=Fe.uniforms;let Re=Ae.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Re.clippingPlanes=Pe.uniform),ci(U,Fe),Ae.needsLights=Ti(U),Ae.lightsStateVersion=Rt,Ae.needsLights&&(Re.ambientLightColor.value=Ce.state.ambient,Re.sunLights.value=Ce.state.sun,Re.sunLightShadows.value=Ce.state.sunShadow,Re.directionalLights.value=Ce.state.directional,Re.directionalLightShadows.value=Ce.state.directionalShadow,Re.spotLights.value=Ce.state.spot,Re.spotLightShadows.value=Ce.state.spotShadow,Re.rectAreaLights.value=Ce.state.rectArea,Re.ltc_1.value=Ce.state.rectAreaLTC1,Re.ltc_2.value=Ce.state.rectAreaLTC2,Re.pointLights.value=Ce.state.point,Re.pointLightShadows.value=Ce.state.pointShadow,Re.hemisphereLights.value=Ce.state.hemi,Re.sunShadowMatrix.value=Ce.state.sunShadowMatrix,Re.sunShadowCascade.value=Ce.state.sunShadowCascade,Re.directionalShadowMatrix.value=Ce.state.directionalShadowMatrix,Re.spotLightMatrix.value=Ce.state.spotLightMatrix,Re.spotLightMap.value=Ce.state.spotLightMap,Re.pointShadowMatrix.value=Ce.state.pointShadowMatrix),Ae.numLightProbeGrids=Ht(M.state.lightProbeGridArray),Ae.currentProgram=De,Ae.uniformsList=null,De}function En(U,ce,Ie,Ae,Ce){let $e=le.get(U),Rt=$e.currentProgram.id+","+Ae+","+Ce,Fe=$e.programVariants.get(Rt);return Fe===void 0?(Fe=fn(U,ce,Ie),$e.programVariants.set(Rt,Fe)):($e.currentProgram=Fe,$e.uniformsList=null,$e.outputColorSpace=Ae,$e.toneMapping=Ce),Fe}function At(U){if(U.uniformsList===null){let ce=U.currentProgram.getUniforms();U.uniformsList=Gc.seqWithValue(ce.seq,U.uniforms)}return U.uniformsList}function ci(U,ce){let Ie=le.get(U);Ie.outputColorSpace=ce.outputColorSpace,Ie.batching=ce.batching,Ie.batchingColor=ce.batchingColor,Ie.instancing=ce.instancing,Ie.instancingColor=ce.instancingColor,Ie.instancingMorph=ce.instancingMorph,Ie.skinning=ce.skinning,Ie.morphTargets=ce.morphTargets,Ie.morphNormals=ce.morphNormals,Ie.morphColors=ce.morphColors,Ie.morphTargetsCount=ce.morphTargetsCount,Ie.numClippingPlanes=ce.numClippingPlanes,Ie.numIntersection=ce.numClipIntersection,Ie.vertexAlphas=ce.vertexAlphas,Ie.vertexTangents=ce.vertexTangents,Ie.toneMapping=ce.toneMapping}function Bn(U,ce,Ie,Ae,Ce){ce.isScene!==!0&&(ce=Me),c.resetTextureUnits();let $e=ce.fog,Rt=Ae.isMeshStandardMaterial||Ae.isMeshLambertMaterial||Ae.isMeshPhongMaterial?ce.environment:null,Fe=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Jn.workingColorSpace,Lt=Ae.isMeshStandardMaterial||Ae.isMeshLambertMaterial&&!Ae.envMap||Ae.isMeshPhongMaterial&&!Ae.envMap,W=N.get(Ae.envMap||Rt,Lt),pe=Ae.vertexColors===!0&&!!Ie.attributes.color&&Ie.attributes.color.itemSize===4,De=!!Ie.attributes.tangent&&(!!Ae.normalMap||Ae.anisotropy>0),Re=!!Ie.morphAttributes.position,ht=!!Ie.morphAttributes.normal,lt=!!Ie.morphAttributes.color,vt=bo;Ae.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(vt=R.toneMapping);let Tt=Ie.morphAttributes.position||Ie.morphAttributes.normal||Ie.morphAttributes.color,ze=Tt!==void 0?Tt.length:0,Se=le.get(Ae),Zt=M.state.lights;if(qe===!0&&(Le===!0||U!==k)){let sn=U===k&&Ae.id===z;Pe.setState(Ae,U,sn)}let Ee=!1,Wt=!1;Ae.version===Se.__version?Se.needsLights&&Se.lightsStateVersion!==Zt.state.version||Ce.isBatchedMesh&&Se.batching===!1||!Ce.isBatchedMesh&&Se.batching===!0||Ce.isBatchedMesh&&Se.batchingColor===!0&&Ce._colorsTexture===null||Ce.isBatchedMesh&&Se.batchingColor===!1&&Ce._colorsTexture!==null||Ce.isInstancedMesh&&Se.instancing===!1||!Ce.isInstancedMesh&&Se.instancing===!0||Ce.isSkinnedMesh&&Se.skinning===!1||!Ce.isSkinnedMesh&&Se.skinning===!0||Ce.isInstancedMesh&&Se.instancingColor===!0&&Ce.instanceColor===null||Ce.isInstancedMesh&&Se.instancingColor===!1&&Ce.instanceColor!==null||Ce.isInstancedMesh&&Se.instancingMorph===!0&&Ce.morphTexture===null||Ce.isInstancedMesh&&Se.instancingMorph===!1&&Ce.morphTexture!==null||Se.envMap!==W||Ae.fog===!0&&Se.fog!==$e||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==Pe.numPlanes||Se.numIntersection!==Pe.numIntersection)||Se.vertexAlphas!==pe||Se.vertexTangents!==De||Se.morphTargets!==Re||Se.morphNormals!==ht||Se.morphColors!==lt||Se.morphTargetsCount!==ze||Se.numLightProbeGrids!==Ht(M.state.lightProbeGridArray)?Ee=!0:(Se.outputColorSpace!==Fe||Se.toneMapping!==vt)&&(Wt=!0):(Ee=!0,Se.__version=Ae.version);let an=Se.currentProgram;(Ee===!0||Wt===!0)&&(an=Wt===!0?En(Ae,ce,Ce,Fe,vt):fn(Ae,ce,Ce),O&&Ae.isNodeMaterial&&O.onUpdateProgram(Ae,an,Se));let ui=!1,Hn=!1,Qn=!1,qt=an.getUniforms(),dn=Se.uniforms;if(ie.useProgram(an.program)&&(ui=!0,Hn=!0,Qn=!0),Ae.id!==z&&(z=Ae.id,Hn=!0),ui||k!==U){ie.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),qt.setValue(H,"projectionMatrix",U.projectionMatrix),qt.setValue(H,"viewMatrix",U.matrixWorldInverse);let Cn=qt.map.cameraPosition;Cn!==void 0&&Cn.setValue(H,st.setFromMatrixPosition(U.matrixWorld)),Je.logarithmicDepthBuffer&&qt.setValue(H,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(Ae.isMeshPhongMaterial||Ae.isMeshToonMaterial||Ae.isMeshLambertMaterial||Ae.isMeshBasicMaterial||Ae.isMeshStandardMaterial||Ae.isShaderMaterial)&&qt.setValue(H,"isOrthographic",U.isOrthographicCamera===!0),k!==U&&(k=U,Hn=!0,Qn=!0)}if(Se.needsLights&&(Zt.state.sunShadowMap.length>0&&qt.setValue(H,"sunShadowMap",Zt.state.sunShadowMap,c),Zt.state.directionalShadowMap.length>0&&qt.setValue(H,"directionalShadowMap",Zt.state.directionalShadowMap,c),Zt.state.spotShadowMap.length>0&&qt.setValue(H,"spotShadowMap",Zt.state.spotShadowMap,c),Zt.state.pointShadowMap.length>0&&qt.setValue(H,"pointShadowMap",Zt.state.pointShadowMap,c)),Ce.isSkinnedMesh){qt.setOptional(H,Ce,"bindMatrix"),qt.setOptional(H,Ce,"bindMatrixInverse");let sn=Ce.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),qt.setValue(H,"boneTexture",sn.boneTexture,c))}Ce.isBatchedMesh&&(qt.setOptional(H,Ce,"batchingTexture"),qt.setValue(H,"batchingTexture",Ce._matricesTexture,c),qt.setOptional(H,Ce,"batchingIdTexture"),qt.setValue(H,"batchingIdTexture",Ce._indirectTexture,c),qt.setOptional(H,Ce,"batchingColorTexture"),Ce._colorsTexture!==null&&qt.setValue(H,"batchingColorTexture",Ce._colorsTexture,c));let Fn=Ie.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&Z.update(Ce,Ie,an),(Hn||Se.receiveShadow!==Ce.receiveShadow)&&(Se.receiveShadow=Ce.receiveShadow,qt.setValue(H,"receiveShadow",Ce.receiveShadow)),(Ae.isMeshStandardMaterial||Ae.isMeshLambertMaterial||Ae.isMeshPhongMaterial)&&Ae.envMap===null&&ce.environment!==null&&(dn.envMapIntensity.value=ce.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=VE()),Hn){if(qt.setValue(H,"toneMappingExposure",R.toneMappingExposure),Se.needsLights&&Wi(dn,Qn),$e&&Ae.fog===!0&&ve.refreshFogUniforms(dn,$e),ve.refreshMaterialUniforms(dn,Ae,te,ye,M.state.transmissionRenderTarget[U.id]),Se.needsLights&&Se.numLightProbeGrids>0){let sn=b,Cn=0;for(let ki of M.state.lightProbeGridArray)ki.texture!==null&&(sn.textures[Cn]=ki.texture,sn.min[Cn]=ki.boundingBox.min,sn.max[Cn]=ki.boundingBox.max,sn.resolution[Cn]=ki.resolution,sn.intensity[Cn]=ki.intensity,Cn++);for(let ki in sn)sn[ki].length=Cn;dn.probesSH.value=sn.textures,dn.probesMin.value=sn.min,dn.probesMax.value=sn.max,dn.probesResolution.value=sn.resolution,dn.probesIntensity.value=sn.intensity}Gc.upload(H,At(Se),dn,c)}if(Ae.isShaderMaterial&&Ae.uniformsNeedUpdate===!0&&(Gc.upload(H,At(Se),dn,c),Ae.uniformsNeedUpdate=!1),Ae.isSpriteMaterial&&qt.setValue(H,"center",Ce.center),qt.setValue(H,"modelViewMatrix",Ce.modelViewMatrix),qt.setValue(H,"normalMatrix",Ce.normalMatrix),qt.setValue(H,"modelMatrix",Ce.matrixWorld),Ae.uniformsGroups!==void 0){let sn=Ae.uniformsGroups;for(let Cn=0,ki=sn.length;Cn<ki;Cn++){let Ds=sn[Cn];ft.update(Ds,an),ft.bind(Ds,an)}}return an}function Wi(U,ce){U.ambientLightColor.needsUpdate=ce,U.sunLights.needsUpdate=ce,U.sunLightShadows.needsUpdate=ce,U.directionalLights.needsUpdate=ce,U.directionalLightShadows.needsUpdate=ce,U.pointLights.needsUpdate=ce,U.pointLightShadows.needsUpdate=ce,U.spotLights.needsUpdate=ce,U.spotLightShadows.needsUpdate=ce,U.rectAreaLights.needsUpdate=ce,U.hemisphereLights.needsUpdate=ce}function Ti(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(U,ce,Ie){let Ae=le.get(U);Ae.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,Ae.__autoAllocateDepthBuffer===!1&&(Ae.__useRenderToTexture=!1),le.get(U.texture).__webglTexture=ce,le.get(U.depthTexture).__webglTexture=Ae.__autoAllocateDepthBuffer?void 0:Ie,Ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,ce){let Ie=le.get(U);Ie.__webglFramebuffer=ce,Ie.__useDefaultFramebuffer=ce===void 0},this.setRenderTarget=function(U,ce=0,Ie=0){K=U,V=ce,B=Ie;let Ae=null,Ce=!1,$e=!1;if(U){let Fe=le.get(U);if(Fe.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer(H.FRAMEBUFFER,Fe.__webglFramebuffer),q.copy(U.viewport),ee.copy(U.scissor),X=U.scissorTest,ie.viewport(q),ie.scissor(ee),ie.setScissorTest(X),z=-1;return}else if(Fe.__webglFramebuffer===void 0)c.setupRenderTarget(U);else if(Fe.__hasExternalTextures)c.rebindTextures(U,le.get(U.texture).__webglTexture,le.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let pe=U.depthTexture;if(Fe.__boundDepthTexture!==pe){if(pe!==null&&le.has(pe)&&(U.width!==pe.image.width||U.height!==pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");c.setupDepthRenderbuffer(U)}}let Lt=U.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&($e=!0);let W=le.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(W[ce])?Ae=W[ce][Ie]:Ae=W[ce],Ce=!0):U.samples>0&&c.useMultisampledRTT(U)===!1?Ae=le.get(U).__webglMultisampledFramebuffer:Array.isArray(W)?Ae=W[Ie]:Ae=W,q.copy(U.viewport),ee.copy(U.scissor),X=U.scissorTest}else q.copy(Ke).multiplyScalar(te).round(),ee.copy(zt).multiplyScalar(te).round(),X=wt;if(Ie!==0&&(Ae=L),ie.bindFramebuffer(H.FRAMEBUFFER,Ae)&&ie.drawBuffers(U,Ae),ie.viewport(q),ie.scissor(ee),ie.setScissorTest(X),Ce){let Fe=le.get(U.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Fe.__webglTexture,Ie)}else if($e){let Fe=ce;for(let Lt=0;Lt<U.textures.length;Lt++){let W=le.get(U.textures[Lt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Lt,W.__webglTexture,Ie,Fe)}}else if(U!==null&&Ie!==0){let Fe=le.get(U.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Fe.__webglTexture,Ie)}z=-1};function pi(U){let ce=le.get(U);return(ce.__readFormat!==U.format||ce.__readType!==U.type)&&(ce.__readFormat=U.format,ce.__readType=U.type,ce.__formatReadable=Je.textureFormatReadable(U.format),ce.__typeReadable=Je.textureTypeReadable(U.type)),ce}this.readRenderTargetPixels=function(U,ce,Ie,Ae,Ce,$e,Rt,Fe=0){if(!(U&&U.isWebGLRenderTarget)){Sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=le.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Rt!==void 0&&(Lt=Lt[Rt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let W=ie.getBoundFramebuffer(H.READ_FRAMEBUFFER);ie.bindFramebuffer(H.READ_FRAMEBUFFER,Lt);try{let pe=U.textures[Fe],De=pe.format,Re=pe.type;U.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Fe);let ht=pi(pe);if(ht.__formatReadable===!1){Sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ce>=0&&ce<=U.width-Ae&&Ie>=0&&Ie<=U.height-Ce&&H.readPixels(ce,Ie,Ae,Ce,tt.convert(De),tt.convert(Re),$e)}finally{ie.bindFramebuffer(H.READ_FRAMEBUFFER,W)}}},this.readRenderTargetPixelsAsync=async function(U,ce,Ie,Ae,Ce,$e,Rt,Fe=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=le.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Rt!==void 0&&(Lt=Lt[Rt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(ce>=0&&ce<=U.width-Ae&&Ie>=0&&Ie<=U.height-Ce){let W=ie.getBoundFramebuffer(H.READ_FRAMEBUFFER);ie.bindFramebuffer(H.READ_FRAMEBUFFER,Lt);let pe=U.textures[Fe],De=pe.format,Re=pe.type;U.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Fe);let ht=pi(pe);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,lt),H.bufferData(H.PIXEL_PACK_BUFFER,$e.byteLength,H.STREAM_READ),H.readPixels(ce,Ie,Ae,Ce,tt.convert(De),tt.convert(Re),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),ie.bindFramebuffer(H.READ_FRAMEBUFFER,W);let vt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await oy(H,vt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,lt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,$e),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(lt),H.deleteSync(vt),$e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,ce=null,Ie=0){let Ae=Math.pow(2,-Ie),Ce=Math.floor(U.image.width*Ae),$e=Math.floor(U.image.height*Ae),Rt=ce!==null?ce.x:0,Fe=ce!==null?ce.y:0;c.setTexture2D(U,0),ie.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,Ie,0,0,Rt,Fe,Ce,$e),ie.unbindTexture()},this.copyTextureToTexture=function(U,ce,Ie=null,Ae=null,Ce=0,$e=0){let Rt,Fe,Lt,W,pe,De,Re,ht,lt,vt=U.isCompressedTexture?U.mipmaps[$e]:U.image;if(Ie!==null)Rt=Ie.max.x-Ie.min.x,Fe=Ie.max.y-Ie.min.y,Lt=Ie.isBox3?Ie.max.z-Ie.min.z:1,W=Ie.min.x,pe=Ie.min.y,De=Ie.isBox3?Ie.min.z:0;else{let qt=Math.pow(2,-Ce);Rt=Math.floor(U.width*qt),Fe=Math.floor(U.height*qt),U.isDataArrayTexture?Lt=vt.depth:U.isData3DTexture?Lt=Math.floor(vt.depth*qt):Lt=1,W=0,pe=0,De=0}Ae!==null?(Re=Ae.x,ht=Ae.y,lt=Ae.z):(Re=0,ht=0,lt=0);let Tt=tt.convert(ce.format),ze=tt.convert(ce.type),Se;ce.isData3DTexture?(c.setTexture3D(ce,0),Se=H.TEXTURE_3D):ce.isDataArrayTexture||ce.isCompressedArrayTexture?(c.setTexture2DArray(ce,0),Se=H.TEXTURE_2D_ARRAY):(c.setTexture2D(ce,0),Se=H.TEXTURE_2D),ie.activeTexture(H.TEXTURE0),ie.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,ce.flipY),ie.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),ie.pixelStorei(H.UNPACK_ALIGNMENT,ce.unpackAlignment);let Zt=ie.getParameter(H.UNPACK_ROW_LENGTH),Ee=ie.getParameter(H.UNPACK_IMAGE_HEIGHT),Wt=ie.getParameter(H.UNPACK_SKIP_PIXELS),an=ie.getParameter(H.UNPACK_SKIP_ROWS),ui=ie.getParameter(H.UNPACK_SKIP_IMAGES);ie.pixelStorei(H.UNPACK_ROW_LENGTH,vt.width),ie.pixelStorei(H.UNPACK_IMAGE_HEIGHT,vt.height),ie.pixelStorei(H.UNPACK_SKIP_PIXELS,W),ie.pixelStorei(H.UNPACK_SKIP_ROWS,pe),ie.pixelStorei(H.UNPACK_SKIP_IMAGES,De);let Hn=U.isDataArrayTexture||U.isData3DTexture,Qn=ce.isDataArrayTexture||ce.isData3DTexture;if(U.isDepthTexture){let qt=le.get(U),dn=le.get(ce),Fn=le.get(qt.__renderTarget),sn=le.get(dn.__renderTarget);ie.bindFramebuffer(H.READ_FRAMEBUFFER,Fn.__webglFramebuffer),ie.bindFramebuffer(H.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let Cn=0;Cn<Lt;Cn++)Hn&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,le.get(U).__webglTexture,Ce,De+Cn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,le.get(ce).__webglTexture,$e,lt+Cn)),H.blitFramebuffer(W,pe,W+Rt,pe+Fe,Re,ht,Re+Rt,ht+Fe,H.DEPTH_BUFFER_BIT,H.NEAREST);ie.bindFramebuffer(H.READ_FRAMEBUFFER,null),ie.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Ce!==0||U.isRenderTargetTexture||le.has(U)){let qt=le.get(U),dn=le.get(ce);ie.bindFramebuffer(H.READ_FRAMEBUFFER,I),ie.bindFramebuffer(H.DRAW_FRAMEBUFFER,F);for(let Fn=0;Fn<Lt;Fn++)Hn?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.__webglTexture,Ce,De+Fn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,qt.__webglTexture,Ce),Qn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,dn.__webglTexture,$e,lt+Fn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,dn.__webglTexture,$e),Ce!==0?H.blitFramebuffer(W,pe,W+Rt,pe+Fe,Re,ht,Re+Rt,ht+Fe,H.COLOR_BUFFER_BIT,H.NEAREST):Qn?H.copyTexSubImage3D(Se,$e,Re,ht,lt+Fn,W,pe,Rt,Fe):H.copyTexSubImage2D(Se,$e,Re,ht,W,pe,Rt,Fe);ie.bindFramebuffer(H.READ_FRAMEBUFFER,null),ie.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Qn?U.isDataTexture||U.isData3DTexture?H.texSubImage3D(Se,$e,Re,ht,lt,Rt,Fe,Lt,Tt,ze,vt.data):ce.isCompressedArrayTexture?H.compressedTexSubImage3D(Se,$e,Re,ht,lt,vt.width,vt.height,Lt,Tt,vt.data):H.texSubImage3D(Se,$e,Re,ht,lt,Rt,Fe,Lt,Tt,ze,vt):U.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,$e,Re,ht,Rt,Fe,Tt,ze,vt.data):U.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,$e,Re,ht,vt.width,vt.height,Tt,vt.data):H.texSubImage2D(H.TEXTURE_2D,$e,Re,ht,Rt,Fe,Tt,ze,vt);ie.pixelStorei(H.UNPACK_ROW_LENGTH,Zt),ie.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ee),ie.pixelStorei(H.UNPACK_SKIP_PIXELS,Wt),ie.pixelStorei(H.UNPACK_SKIP_ROWS,an),ie.pixelStorei(H.UNPACK_SKIP_IMAGES,ui),$e===0&&ce.generateMipmaps===!0&&ce.mipmapsAutoUpdate===!0&&H.generateMipmap(Se),ie.unbindTexture()},this.initRenderTarget=function(U){le.get(U).__webglFramebuffer===void 0&&c.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?c.setTextureCube(U,0):U.isData3DTexture?c.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?c.setTexture2DArray(U,0):c.setTexture2D(U,0),ie.unbindTexture()},this.resetState=function(){V=0,B=0,K=null,ie.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ur}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Jn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Jn._getUnpackColorSpace()}};var In=[.6101936608636911,.7086119932610606,.3543059966305303],A0=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],Eo=[-.42,1.06,1.3],Ha={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},Va={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2,robot:7.5,baby:2.6,signDino:17},mh={daisy:12.5,bloom:10.5,tulip:10,wattle:12,brush:12,toadstool:6,tuft:5,clover:3.2,ladybird:2,can:9,snapPot:8.5,signBee:17},Tl={fig:14,fanpalm:12,treefern:8.5,bigleaf:5,fern:2.6,hibiscus:4,scute:2.8,walker:9,crocFace:24,thicket:8,banana:6.5,signCroc:17},Al={sheep:2.4,graze:2.4,doze:2,turbine:20,shed:15,fence:4.6,bale:2.8,pine:12,homestead:10,signpost:9,bigBody:26,swing:20,posy:1.7,spike:1.8,snowman:4.6,welcome:13,gum1:11,gum2:11,gum3:8,rock1:1.9,cow:3.8,cowGraze:3.8},gh={ute:[-.766,-.828,.453,.719],gum1:[-.938,-.68,.195,.195],gum2:[-.992,-.688,.203,.203],gum3:[-.961,-.664,.273,.273],spinifex:[-.992,-.984,.992,.977],rock1:[-.945,-.953,.992,.945],rock2:[-.984,-.93,1,.953],mound:[-.695,-.57,.656,.563],dune:[-.93,-.492,.945,.531],daisy:[-1,-.797,.195,.172],bloom:[-1,-.797,.328,.203],tulip:[-.977,-.906,.289,.367],wattle:[-.977,-.867,.211,.18],brush:[-1,-.836,.203,.18],toadstool:[-.914,-.703,.422,.359],tuft:[-.891,-.594,.43,.438],clover:[-.93,-.711,.93,.82],ladybird:[-.977,-.977,.977,.984],can:[-.852,-.57,.398,.398],snapPot:[-.938,-.75,.352,.344],signBee:[-1,-.906,.578,.148],fig:[-.938,-.68,.313,.336],fanpalm:[-.922,-.664,.227,.211],treefern:[-.93,-.672,.305,.297],bigleaf:[-1,-.852,.594,.633],fern:[-1,-.992,1,1],hibiscus:[-.992,-.82,.828,.766],scute:[-.867,-.961,.883,.953],walker:[-.992,-.742,.297,.289],crocFace:[-.75,-.75,.5,.813],thicket:[-1,-.727,.875,.578],banana:[-1,-1,.344,.406],signCroc:[-1,-.703,.625,.172],sheep:[-.875,-.914,.766,.859],graze:[-.859,-.977,.859,.859],doze:[-.938,-.992,.938,.977],turbine:[-.969,-.711,.188,.188],shed:[-.906,-.961,.531,.547],fence:[-1,-.352,.938,.344],bale:[-1,-.797,.781,.789],pine:[-.961,-.672,.195,.195],homestead:[-.813,-.586,.852,.477],signpost:[-1,-.602,.273,.25],bigBody:[-1,-.672,.375,.211],swing:[-.969,-.711,.188,.188],posy:[-.992,-.992,1,1],spike:[-1,-.969,.969,.961],snowman:[-1,-.797,.617,.594],welcome:[-1,-.719,.742,.188],cow:[-1,-1,.516,.68],cowGraze:[-.789,-.953,.594,.813]},Gy=[2.073639537722758,-2.073639537722758],qy={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},rr={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#c4875a",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#e58f8a",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#cfa56c",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc",bread:"#f6dfb2",crust:"#c9843f",snag:"#a4502b",sauce:"#d92b20",fish:"#ff8f3a",fishFin:"#f4682a",stem:"#5a9c3c",stemDark:"#4f8c34",leafy:"#86bf48",petalWhite:"#fbf3e8",petal:"#f37fb4",tulip:"#ea4a5e",wattle:"#fbd02a",wattleLeaf:"#7ea25a",brush:"#df2a3b",brushTip:"#ffb84a",toad:"#e2382d",stalk:"#f3e4cc",blade:"#6fb23f",bladeTip:"#b7dc66",tin:"#c9523a",tinRim:"#9ad4e8",terra:"#c9683c",terraRim:"#dc8150",soil:"#5b3b2b",snap:"#64b53d",snapDark:"#3f8e37",snapPink:"#f0638e",bee:"#ffc41f",beeDark:"#3b2a31",wing:"#e2f1f6",grub:"#9ad14d",grubFoot:"#f5a42d",jungle:"#46a04a",jungleVein:"#8fcf62",picket:"#f8efe1",flutter:"#f58cc2",croc:"#6fa552",crocDark:"#3f7d49",crocPale:"#b9d27e",bark2:"#94604f",bark2Pale:"#bd8465",canopy:"#2f9d62",canopyLight:"#6cc258",palm:"#3fb163",palmDark:"#1f8157",frond:"#7ccb52",frondDark:"#2f9455",vine:"#4c9b45",hib:"#ff7fbe",hibDeep:"#d8488f",moon:"#fbe7ae",moonDent:"#c9a570",moonPink:"#ff9db6",ink:"#3b2a4a",star:"#ffe27a",eyeGold:"#ffc936",iris:"#58c27a",wool:"#fbf4e6",woolDark:"#4a3a44",gust:"#e4eefb",zed:"#f2ecff",fleece:"#fbf3e2",fleeceShade:"#e9dcc4",face:"#e8bd9c",faceLight:"#f4d6bd",hoof:"#6b4a3c",horn2:"#a87a48",skyBoard:"#6fb7e6",grassBoard:"#69ab3c",white2:"#f7f5f0",steel2:"#cfd8e2",tinPale:"#dc6f50",timber:"#b98250",timberDark:"#8c5a35",rail:"#cfa878",railDark:"#a67c50",straw:"#eac25a",strawDark:"#cf9e3c",pine:"#2f7d4d",pinePale:"#4fa35f",down:"#7dbb45",downPale:"#a5d160",downGold:"#dccb5a",downDark:"#5da041",creamWall:"#f4e6c8",tray2:"#f2efe6",posy:"#f48fc0",snow:"#f4f7fc",snowBlue:"#dbe6f5",carrot:"#f2852e",scarf:"#e2453a",cowWhite:"#f8f1e4",cowBlack:"#3b3436",cowBrown:"#a4552f",cowBrown2:"#8a4426",muzzle:"#eda79c",roo2:"#a86d44",rooBelly:"#ecd0ab",rooDark:"#5f4232",joey:"#d69c6c",wombat:"#8f6b53",wombat2:"#6f513e",wombatPale:"#c9a88a",wombatNose:"#3d2c2b",wagonBody:"#dfc08c",wagonRoof:"#f6f1e6",swag:"#5f7f4a",jerry:"#d8402c",taxiBody:"#f8c51f",taxiSign:"#ff9d2e",limoBody:"#f7f3ee",limoRoof:"#ece5da",busTop:"#f7f4ec",busBlue:"#2f7fd0",busGold:"#f9c32b",signRed:"#dd3127",farmRed:"#d92f22",dumpYellow:"#f2a713",dumpDark:"#c47f0c",ore:"#b8482a",oreLight:"#cf6238",digOrange:"#f0781c",digDark:"#4a4453",postRed:"#dc2c22",crate:"#3b8fd8",crateDark:"#2c74b8",whip:"#ff8a1e",hoverRed:"#e23222",hoverYellow:"#fccb22",skirting:"#3a3548",hull:"#6fa8dc",hullPale:"#dfe9f2",shipRed:"#e8402e",starGold:"#ffd23c",hideWhite:"#f8f3e8",hideBlack:"#36303a",cowPink:"#f0a79a",horsey:"#fbf7f2",horseyShade:"#eadff0",maneBlue:"#7cc4ee",manePurple:"#b48be6",manePink:"#f79cc8",maneGold:"#ffd76a",hornGold:"#f8bf2c",camelTan:"#d49a5a",camelLight:"#e8bd84",camelTuft:"#a56a36",rugBlue:"#3a7fc4",rugRed:"#cf3b2c",rugCream:"#f4e2bf",lash:"#4a3226",dodgemPink:"#ef4a95",dodgemGold:"#ffc928",dodgemSeat:"#3f9fd8",totBlue:"#2f9fe0",raceGreen:"#1f8f4c",raceGold:"#ffc61a",quadBlue:"#2f80dc",monsterPurple:"#8a4fd0",monsterLime:"#a6dc2c",spring:"#ffcf2a",vanRed:"#e2281f",parcel:"#cf9d62",parcelBlue:"#6fb6e8",string:"#f3e6cf",engineRed:"#d9241c",checkYellow:"#fbd02a",checkWhite:"#fbf6ea",hose:"#ffd23c",amboWhite:"#fbf7f0",amboOrange:"#f2672a",heart:"#e8303a",plaster:"#eeb98d",plasterPad:"#f8dcc0",lampBlue:"#2f8df2",bullHide:"#9c4a28",bullDark:"#6d2f1c",bullNose:"#5a3430",bullHorn:"#f4e6c6",bullRope:"#f4d9a0"};var{sin:R0,cos:Xy,abs:WE,PI:vh}=Math,ia=(n,e,t)=>{let i=t<=n?0:t>=e?1:(t-n)/(e-n);return i*i*(3-2*i)},GE=480,Wa=2*vh/GE,or=[[8,1,.9],[2.6,3,2.2]],Yy=34,xh=[180,330],yh=[870,1020],C0=204;var $y=5.6,Gn=n=>n<=xh[0]||n>=yh[1]?0:Yy*(ia(xh[0],xh[1],n)-ia(yh[0],yh[1],n)),oi=n=>or[0][0]*R0(or[0][1]*Wa*n+or[0][2])+or[1][0]*R0(or[1][1]*Wa*n+or[1][2]),Rl=(n,e)=>oi(n)+e*Gn(n),xt={on:!1,shift:0,m:0,lane:0};function zr(n,e){let t=xt.on&&n>330&&n<870,i=xt.on?Gn(n):0,s=WE(e)-i,r=0;if(t&&(r=ia(0,.9,.5+.5*Xy((n-375)/90*2*vh))*$y*(1-ia(-22,-3,e))*(1-ia(34,106,s))+(.5-.5*Xy((n-330)/60*2*vh))*.9*ia(3,22,e)*(1-ia(30,70,s))),s>15&&s<104){let o=e<0?0:2.1;r+=ia(15,58,s)*(1-ia(62,104,s))*(5.2+3.1*R0(n*Wa*3+o)+1.5*R0(n*Wa*7+o*2.3))}return r}var Os=(n,e)=>{let t=xt.shift-e;return zr(t,n-oi(t))},Fs=n=>{let e=n.toFixed(9).replace(/0+$/,"");return e.endsWith(".")?e+"0":e},Jy=`
uniform vec2 uHills; /* 0: no hills here. 1: a farm road without the split. 2: with it. And how far run is ahead of the loop */
float hillMid(float s) { return ${Fs(or[0][0])} * sin(${Fs(or[0][1]*Wa)} * s + ${Fs(or[0][2])}) + ${Fs(or[1][0])} * sin(${Fs(or[1][1]*Wa)} * s + ${Fs(or[1][2])}); }
float hill(vec2 p) {
  float run = uHills.y - p.y, u = p.x - hillMid(run), on = uHills.x > 1.5 ? 1.0 : 0.0, g = on * ${Fs(Yy)} * (smoothstep(${Fs(xh[0])}, ${Fs(xh[1])}, run) - smoothstep(${Fs(yh[0])}, ${Fs(yh[1])}, run)), inside = on * step(330.0, run) * step(run, 870.0), e = abs(u) - g, side = u < 0.0 ? 0.0 : 2.1;
  float big = smoothstep(0.0, 0.9, 0.5 + 0.5 * cos((run - 375.0) * ${Fs(2*vh/90)})), low = 0.5 - 0.5 * cos((run - 330.0) * ${Fs(2*vh/60)});
  return inside * (big * ${Fs($y)} * (1.0 - smoothstep(-22.0, -3.0, u)) * (1.0 - smoothstep(34.0, 106.0, e)) + low * 0.9 * smoothstep(3.0, 22.0, u) * (1.0 - smoothstep(30.0, 70.0, e))) + smoothstep(15.0, 58.0, e) * (1.0 - smoothstep(62.0, 104.0, e)) * (5.2 + 3.1 * sin(run * ${Fs(Wa*3)} + side) + 1.5 * sin(run * ${Fs(Wa*7)} + side * 2.3));
}
`;var sa=n=>{let e=[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255);return new fe(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var Cl=new fe(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),qE="#f2b067",Tn=(...n)=>new fe(...n),zs=[{sky:[Tn(.957,.694,.396),Tn(.892,.7,.462),Tn(.725,.69,.625),Tn(.44,.655,.735),Tn(.285,.615,.755),Tn(1,.885,.63)],light:{uSunC:Tn(1.12,.9,.66),uSkyC:Tn(.4,.42,.56),uGndC:Tn(.46,.24,.16),uRimC:Tn(1,.55,.22),uFogC:sa(qE)},dust:[.8,.29,.12]},{sky:[Tn(.985,.8,.765),Tn(.955,.795,.8),Tn(.825,.79,.86),Tn(.555,.745,.9),Tn(.36,.665,.88),Tn(1,.945,.84)],light:{uSunC:Tn(1.1,.97,.8),uSkyC:Tn(.44,.47,.6),uGndC:Tn(.3,.34,.17),uRimC:Tn(.95,.66,.46),uFogC:sa("#f3cbbd")},dust:[.5,.25,.12]},{sky:[Tn(.975,.62,.66),Tn(.83,.525,.73),Tn(.56,.415,.76),Tn(.34,.335,.69),Tn(.185,.215,.53),Tn(.9,.7,.86)],light:{uSunC:Tn(1,.93,.98),uSkyC:Tn(.46,.46,.76),uGndC:Tn(.27,.27,.34),uRimC:Tn(.85,.66,1),uFogC:sa("#c08fc4")},mist:sa("#d3bfdb"),dust:[.42,.21,.17]},{sky:[Tn(.975,.93,.815),Tn(.9,.915,.87),Tn(.745,.865,.92),Tn(.455,.725,.925),Tn(.255,.59,.88),Tn(1,.965,.84)],light:{uSunC:Tn(1.13,1.02,.82),uSkyC:Tn(.43,.5,.62),uGndC:Tn(.31,.36,.18),uRimC:Tn(.95,.8,.54),uFogC:sa("#dfe5d6")},dust:[.56,.33,.16],dusk:[.36,.26,.34],snow:[Tn(.93,.925,.945),Tn(.89,.905,.94),Tn(.825,.865,.93),Tn(.69,.775,.89),Tn(.56,.675,.84),Tn(.985,.96,.945)]}],Et={uL:{value:new fe(...In)},uSunDir:{value:Cl.clone()},uSunC:{value:zs[0].light.uSunC.clone()},uSkyC:{value:zs[0].light.uSkyC.clone()},uGndC:{value:zs[0].light.uGndC.clone()},uRimC:{value:zs[0].light.uRimC.clone()},uFogC:{value:zs[0].light.uFogC.clone()},uTex:{value:null},uDent:{value:null},uBend:{value:0},uHeave:{value:new _i},uHills:{value:new On},uSnow:{value:0},uSoft:{value:null},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uDusk:{value:Tn(.36,.15,.27)},uMoon:{value:0},uWet:{value:0},uMist:{value:0},uSky:{value:zs[0].sky}};function Ky(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],i=new Float32Array(4096),s=7;for(let a=0;a<4096;a++)s=s*16807%2147483647,i[a]=s/2147483647;let r=(a,u,g)=>i[a*57+u*911+g*1733+a*u%13*71&4095],o=new Float32Array(256*256*4);for(let[a,u]of t)for(let g=0;g<256;g++){let m=g/256*a,h=Math.floor(m),y=(h+1)%a,w=m-h;w=w*w*(3-2*w);for(let A=0;A<256;A++){let f=A/256*a,d=Math.floor(f),v=(d+1)%a,S=f-d;S=S*S*(3-2*S);for(let b=0;b<4;b++){let T=r(d,h,b+a),M=r(v,h,b+a),p=r(d,y,b+a),E=r(v,y,b+a),D=T+(M-T)*S;o[(g*256+A)*4+b]+=u*(D+(p+(E-p)*S-D)*w)}}}for(let a=0;a<o.length;a++)e[a]=Math.max(0,Math.min(255,o[a]*255));let l=new vr(e,256,256,Ys);return l.wrapS=l.wrapT=Da,l.magFilter=Hi,l.minFilter=Or,l.generateMipmaps=!0,l.anisotropy=2,l.needsUpdate=!0,l}var dg=n=>n<0?0:n>1?1:n*n*(3-2*n);function jy(){let t=new Float32Array(262144),i=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,l=(A,f,d)=>{let v=Float32Array.from({length:f*f},o);for(let S=0;S<512;S++){let b=S/512*f,T=b|0,M=(T+1)%f,p=b-T;p=p*p*(3-2*p);for(let E=0;E<512;E++){let D=E/512*f,R=D|0,P=(R+1)%f,O=D-R;O=O*O*(3-2*O);let L=v[T*f+R],I=v[T*f+P],F=v[M*f+R],V=v[M*f+P],B=L+(I-L)*O;A[S*512+E]+=d*(B+(F+(V-F)*O-B)*p-.5)}}};l(i,5,.75),l(i,13,.45),l(t,7,9),l(t,19,2.2);let a=Array.from({length:6},()=>o()*9);for(let A=0;A<120;A++){let f=o()*6.283,d=Math.cos(f),v=Math.sin(f),S=A%9===2,b=S?48+o()*30:24+o()*30,T=S?19+o()*9:b*(.6+o()*.3),M=Math.floor(o()*512),p=Math.floor(o()*512),E=2.3+o()*2.4,D=(o()-.5)*2.6,R=o()*9,P=A%11===3,O=Math.ceil(b*1.35),L=t[p*512+M];for(let I=-O;I<=O;I++)for(let F=-O;F<=O;F++){let V=(F*d+I*v)/b,B=(I*d-F*v)/T,K=1+.1*Math.sin(Math.atan2(B,V)*2+R)+.06*Math.sin(Math.atan2(B,V)*3+R*2),z=Math.sqrt(V*V+B*B)/K;if(z>1.34)continue;let k=(p+I&511)*512+(M+F&511),q=dg((1.12-z)/.62)*.82,ee=Math.exp(-(z-1.06)*(z-1.06)*26);t[k]+=(L-E*(1-z*z*.8)+D*V-t[k])*q+.42*ee,P&&z<.7&&(t[k]+=.17*dg((.7-z)/.4)*Math.sin(I*1.15+5*Math.exp(-F*F/160)+Math.sin(F*.2+a[A%6])*1.4)*dg(.5+.7*Math.sin(F*.31+R)+.6*Math.sin(I*.23+R*2)))}}for(let A=0;A<16;A++){let f=o()*512,d=o()*512,v=o()*6.283,S=(o()-.5)*.12,b=7+o()*16;for(let T=0;T<b;T++){v+=S,f+=Math.cos(v),d+=Math.sin(v);let M=Math.sin((T+.5)/b*Math.PI);for(let p=-4;p<=4;p++)for(let E=-4;E<=4;E++){let D=Math.round(f)+E-f,R=Math.round(d)+p-d,P=D*D+R*R;t[(Math.round(d)+p&511)*512+(Math.round(f)+E&511)]-=.16*M*Math.exp(-P/2.6)}}}l(t,59,.4),l(t,101,.16);let u=A=>A/(1+Math.abs(A)*1.7),g=A=>Math.max(0,Math.min(255,Math.round(A*255)));for(let A=0;A<512;A++)for(let f=0;f<512;f++){let d=A*512+f,v=t[A*512+(f+1&511)]-t[A*512+(f-1&511)],S=t[(A+1&511)*512+f]-t[(A-1&511)*512+f];s[d*4]=g(.5+u(v*.44)),s[d*4+1]=g(.5+u(S*.44)),s[d*4+2]=g(.55+t[d]*.045),s[d*4+3]=g(.5+i[d])}let m=new vr(s,512,512,Ys);m.wrapS=m.wrapT=Da,m.magFilter=Hi,m.minFilter=Or,m.generateMipmaps=!0,m.anisotropy=2,m.needsUpdate=!0;let h=512/4,y=new Uint8Array(h*h*4);for(let A=0;A<h;A++)for(let f=0;f<h;f++)for(let d=0;d<4;d++){let v=0;for(let S=-2;S<6;S++)for(let b=-2;b<6;b++)v+=s[((A*4+S&511)*512+(f*4+b&511))*4+d];y[(A*h+f)*4+d]=Math.round(v/64)}let w=new vr(y,h,h,Ys);return w.wrapS=w.wrapT=Da,w.magFilter=w.minFilter=Hi,w.needsUpdate=!0,Et.uSoft.value=w,m}var Qy=25,pg=36e-5,XE=(n,e,t)=>pg*Math.max(0,Math.hypot(n-t.x,e-t.z)-Qy)**2,Ga=44,ev=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${Ga}.0, d)); }`,tv=12*Math.PI/480,bh=n=>{let e=Et.uHeave.value;return e.x*(.5-.5*Math.cos(n*tv+e.y))},mg=(n,e,t)=>bh(e)+(Et.uHills.value.x?Os(n,e):0)-Et.uHeave.value.z*Math.min(50,Math.max(0,Math.abs(n-t.x)-14))**2,Yc=(n,e,t)=>mg(n,e,t)-XE(n,e,t),P0=`uniform float uBend; uniform vec4 uHeave; ${Jy}
#ifdef HIGH
attribute float high;
#endif
vec3 bend(vec3 w, float hang) {
  vec2 q = w.xz - cameraPosition.xz; float r = length(q), d = max(r - ${Qy}.0, 0.0), e = clamp(abs(q.x) - 14.0, 0.0, 50.0);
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
    if (uHills.x > 0.5) w.y += hill(w.xz);
  #endif
  w.y += uHeave.x * (0.5 - 0.5 * cos(w.z * ${tv.toFixed(8)} + uHeave.y)) * (1.0 - smoothstep(170.0, 235.0, r)) - uBend * d * d - uHeave.z * e * e; return w;
}
vec3 bend(vec3 w) { return bend(w, 0.0); }
`,YE=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${ev}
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
${P0}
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
}`,$E=`
uniform sampler2D uTex, uDent; uniform vec3 uL, uSunDir, uSunC, uSkyC, uGndC, uRimC, uFogC; uniform float uLump, uGlow, uTime, uFreq, uWet, uSnow; uniform mat4 modelMatrix;
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef COAT // a ride with a coat that can be painted, see coat.js
uniform vec3 uCoat; uniform float uBare; uniform vec4 uShape, uAt; varying vec2 vW;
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
      if (uBare < 0.5) { vec3 fresh = pattern(uCoat) * seam.x * (vW.y * 2.0); base = mix(base, clamp(fresh, 0.0, 1.2), vW.x); }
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
}`;function Mt({tint:n=[1,1,1],lump:e=.5,freq:t=.62,glow:i=0,ground:s=!1,water:r=!1,neck:o=null,paint:l=!1,coat:a=!1,round:u=l,backdrop:g=!1,up:m=!1,haze:h=.3,tracks:y=!1,foam:w=!1,melt:A=!1,baked:f=!1,stiff:d=!1,snowy:v=!1,high:S=!1}={}){let b=new $i({vertexShader:YE,fragmentShader:$E,defines:{},uniforms:{...Et,uTint:{value:new fe(...n)},uLump:{value:e},uFreq:{value:t},uGlow:{value:i},uHaze:{value:h}}});return(s||r)&&(b.defines.GROUND=1),r&&(b.defines.WATER=1),o&&(b.defines.NECK=1,b.uniforms.uP={value:o}),(l||a)&&(b.defines.PAINT=1,b.uniforms.uKind={value:0}),a&&(b.defines.COAT=1),u&&(b.defines.ROUND=1),g&&(b.defines.BACKDROP=1),m&&(b.defines.UP=1),y&&(b.defines.TRACKS=1),w&&(b.defines.FOAM=1),f&&(b.defines.BAKED=1),d&&(b.defines.STIFF=1),v&&(b.defines.SNOWY=1),S&&(b.defines.HIGH=1),A&&(b.defines.MELT=1,b.uniforms.uMelt={value:new fe(...A)}),b}function ii(n,e=.62,t=!1){return new $i({defines:t?{BAKED:1,STIFF:1}:{},blending:Ld,blendSrc:nh,blendDst:Nd,blendSrcAlpha:nh,blendDstAlpha:Dd,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:n},k:{value:e},uShade:Et.uShade,uDusk:Et.uDusk,uBend:Et.uBend,uHeave:Et.uHeave,uHills:Et.uHills,uMist:Et.uMist},vertexShader:`varying vec3 vT; ${P0} ${ev}
    void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); if (uHills.x > 0.5) { vec3 c = cameraPosition - w.xyz; float l = length(c); w.xyz += c * min(0.5, (0.25 + 0.035 * l) / l); } /* among hills a shadow can be hidden behind one, so its depth counts, but it's held a little towards you, clear of the grass */ gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; uniform vec3 uDusk; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), uDusk, texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function nv(){let n=new St(new Zu(1,48,20,0,Math.PI*2,0,Math.PI*.6),new $i({side:Ts,depthWrite:!1,uniforms:{uSoft:Et.uSoft,uSunDir:Et.uSunDir,uFogC:Et.uFogC,uStorm:Et.uStorm,uFlash:Et.uFlash,uMist:Et.uMist,uSky:Et.uSky,uMoon:Et.uMoon},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
      vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; varying vec2 vT; uniform vec3 uSunDir, uFogC; uniform float uStorm, uFlash, uMist, uMoon; uniform vec3 uSky[6]; uniform sampler2D uSoft;
      void main(){
        vec3 d = vD; vec4 t = texture2D(uSoft, vT);
        float y = max(d.y + (t.a - 0.5) * 0.026 + (t.z - 0.55) * 0.012, 0.0);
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
      }`}));return n.frustumCulled=!1,n.renderOrder=-10,n}function wh(n){let e=new Uint32Array(n,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e))),i=4+e,s={};for(let r in t){if(r==="_spots")continue;let o=t[r],l=new Int16Array(n,i+o.p,o.n*4),a=new Float32Array(o.n*3),u=o.s/32767;for(let g=0;g<o.n;g++)a[g*3]=l[g*4]*u,a[g*3+1]=l[g*4+1]*u,a[g*3+2]=l[g*4+2]*u;s[r]={n:o.n,pos:a,nrm:new Int8Array(n,i+o.r,o.n*4),col:new Uint8Array(n,i+o.c,o.n*4),idx:new Uint16Array(n,i+o.i,o.t)}}return s}function Xt(n){let e=new Ni;return e.setAttribute("position",new ri(n.pos,3)),e.setAttribute("nrm",new ri(n.nrm,4,!0)),e.setAttribute("col",new ri(n.col,4,!0)),n.high&&e.setAttribute("high",new ri(n.high,1,!0)),e.setIndex(new ri(n.idx,1)),e.computeBoundingSphere(),e}function Ui(n){let e=0,t=0;for(let o of n)e+=o.m.n,t+=o.m.idx.length;let i={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)};n.some(o=>o.foot!==void 0)&&(i.high=new Uint16Array(e));let s=0,r=0;for(let{m:o,x:l=0,y:a=0,z:u=0,s:g=1,r:m=0,tint:h=1,foot:y=0}of n){let w=Math.cos(m)*g,A=Math.sin(m)*g,f=Math.cos(m),d=Math.sin(m);for(let v=0;v<o.n;v++){let S=s+v,b=o.pos[v*3],T=o.pos[v*3+2],M=o.nrm[v*4],p=o.nrm[v*4+2];i.pos[S*3]=b*w+T*A+l,i.pos[S*3+1]=o.pos[v*3+1]*g+a,i.pos[S*3+2]=T*w-b*A+u,i.high&&(i.high[S]=Math.max(0,Math.min(1,(i.pos[S*3+1]-y)/16))*65535),i.nrm[S*4]=M*f+p*d,i.nrm[S*4+1]=o.nrm[v*4+1],i.nrm[S*4+2]=p*f-M*d,i.nrm[S*4+3]=o.nrm[v*4+3];for(let E=0;E<3;E++)i.col[S*4+E]=Math.min(255,o.col[v*4+E]*h);i.col[S*4+3]=o.col[v*4+3]}for(let v=0;v<o.idx.length;v++)i.idx[r+v]=o.idx[v]+s;s+=o.n,r+=o.idx.length}return i}function L0(n){let e=n.slice().sort((a,u)=>(u.key??u.z??0)-(a.key??a.z??0)),t=Ui(e),i=e.length,s={z0:new Float32Array(i),z1:new Float32Array(i),x0:new Float32Array(i),x1:new Float32Array(i),at:new Uint32Array(i+1)},r=0,o=0;e.forEach(({m:a},u)=>{let g=1e9,m=-1e9,h=1e9,y=-1e9;for(let w=r;w<r+a.n;w++){let A=t.pos[w*3],f=t.pos[w*3+2];f<g&&(g=f),f>m&&(m=f),A<h&&(h=A),A>y&&(y=A)}s.x0[u]=h,s.x1[u]=y,s.z0[u]=g,s.z1[u]=m,r+=a.n,s.at[u+1]=o+=a.idx.length});let l=Xt(t);return l.marks=s,l}function D0(n,e=3){let t=n.idx.length/3,i=new Int16Array(t),s=new Float32Array(t),r=1e9,o=-1e9;for(let h=0;h<t;h++){let[y,w,A]=[0,1,2].map(f=>n.pos[n.idx[h*3+f]*3+2]);s[h]=Math.min(y,w,A),i[h]=Math.floor(-Math.max(y,w,A)/e),r=Math.min(r,i[h]),o=Math.max(o,i[h])}let l=o-r+1,a={z0:new Float32Array(l).fill(1e9),z1:new Float32Array(l),at:new Uint32Array(l+1)},u=new n.idx.constructor(n.idx.length);for(let h=0;h<t;h++)a.at[i[h]-r+1]+=3;for(let h=0;h<l;h++)a.at[h+1]+=a.at[h];let g=a.at.slice();for(let h=0;h<t;h++){let y=i[h]-r;u.set(n.idx.subarray(h*3,h*3+3),g[y]),g[y]+=3,a.z0[y]=Math.min(a.z0[y],s[h])}for(let h=0;h<l;h++)a.z1[h]=-(h+r)*e;let m=Xt({...n,idx:u});return m.marks=a,m}var eo=[0,0],_h=({z0:n,z1:e},t,i,s=0,r=n.length)=>{for(;s<r&&(n[s]>i||e[s]<t);)s++;for(;r>s&&(n[r-1]>i||e[r-1]<t);)r--;return eo[0]=s,eo[1]=r,r>s},Zy=({x0:n,x1:e,z0:t,z1:i},s,r,o)=>{for(let[l,a,u]of o)if(l*(l>0?e[s]:n[s])+a*((a>0?i[s]:t[s])+r)+u<-2.5)return!1;return!0},JE=(n,e,{sides:t})=>{let[i,s]=eo;for(;i<s&&!Zy(n,i,e,t);)i++;for(;s>i&&!Zy(n,s-1,e,t);)s--;return eo[0]=i,eo[1]=s,s>i},To=new fe,I0=new fe;function iv(n,e,t){let i=n.position.z,s=i,r=i;n.updateMatrixWorld(),n.getWorldDirection(I0);for(let a of[-1,1])for(let u of[-1,1]){To.set(a,u,.5).unproject(n).sub(n.position);let g=i+To.z*e/To.dot(I0);s=Math.min(s,g),r=Math.max(r,g)}t.lo=s-3,t.hi=r+3,t.z=i;let{x:o,y:l}=n.position;for(let a of[0,1]){let u=0,g=0,m=-1e9;for(let y of[-1,1]){To.set(a?1:-1,y,.5).unproject(n).sub(n.position);let w=Math.hypot(To.x,To.z),A=(a?To.z:-To.z)/w,f=(a?-To.x:To.x)/w,d=A*I0.x+f*I0.z;d>m&&(m=d,u=A,g=f)}let h=t.sides[a];h[0]=u,h[1]=g,h[2]=-(u*o+g*i)}return t}function sv(n,e,{lo:t,hi:i}){if(_h(n.geometry.marks,t-e,i-e)){let{at:s}=n.geometry.marks;n.geometry.setDrawRange(s[eo[0]],s[eo[1]]-s[eo[0]]),n.visible=!0}else n.visible=!1}function N0(n,e,t,i,s,r,o,l){let a=n.geometry,u=a.marks,g=t.z-e,m=Math.max(t.lo-e,s&&!i?g+s:g-r),h=Math.min(t.hi-e,s&&i?g-s:g+r);if(!_h(u,m,h)||!JE(u,e,t)){n.visible=!1;return}let[y,w]=eo,A=w,f=w,d=w,v=w;o&&_h(u,i?g-o[1]:-1e9,i?1e9:g+o[1],y,w)&&([A,f]=eo),l&&(i?_h(u,-1e9,g-l[0],y,w):_h(u,g+l[0],1e9,y,w))&&([d,v]=eo);let S=n.pool||=Array.from({length:5},()=>({start:0,count:0,materialIndex:0})),b=a.groups,T=0,M=y;for(b.length=0;M<w&&T<5;){let p=M>=A&&M<f,E=!p&&M>=d&&M<v,D=p?1:E?n.material.length>2?2:1:0,R=w;for(let O of[A,f,d,v])O>M&&O<R&&(R=O);let P=S[T];T&&S[T-1].materialIndex===D?S[T-1].count+=u.at[R]-u.at[M]:(P.start=u.at[M],P.count=u.at[R]-u.at[M],P.materialIndex=D,b.push(P),T++),M=R}n.visible=!0}var mn=480,Bt=60,Kn=4.7,ar=450,ov=8,Il=205,Ya=275,Sr=160,$s=62,rv=(n,e)=>(n=(n%mn+mn)%mn,Math.abs(n-ar)<17||Math.abs(n-$s)<5&&Math.abs(e)<17||Math.abs(n-Il)<17&&Math.abs(e)<24||Math.abs(n-Ya)<14&&e>2&&e<15||Math.abs(n-Sr)<14&&Math.abs(e)<9),ra=Math.PI*2/mn,av=[[[15,1,0],[6,3,1]],[[9,2,.6],[4.5,3,2.4]],[[12,2,.5236],[4,5,.5236]],or],[qa,Xa]=av[0],to=n=>{[qa,Xa]=av[n]},yn=n=>qa[0]*Math.sin(qa[1]*ra*n+qa[2])+Xa[0]*Math.sin(Xa[1]*ra*n+Xa[2])+(xt.m?xt.m*Gn(n+xt.shift):0),Bs=n=>qa[0]*qa[1]*ra*Math.cos(qa[1]*ra*n+qa[2])+Xa[0]*Xa[1]*ra*Math.cos(Xa[1]*ra*n+Xa[2])+(xt.m?xt.m*(Gn(n+xt.shift+.5)-Gn(n+xt.shift-.5)):0),Qi=n=>()=>(n=n*16807%2147483647,n/2147483647),$c=(n,e)=>.22*Math.sin(ra*17*n+e)+.14*Math.sin(ra*41*n+e*2.3)+.075*Math.sin(ra*97*n+e*5.1),qn=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),vg=qn("#ff9d5c"),lv=qn("#c45f40"),ZE=qn("#ad4f36"),KE=qn("#db7a50"),jE=[vg,lv,ZE,KE],_g=([n,e,t,i])=>[[-Kn-.16,0,.15,n,1],[-Kn-.03,.02,1.1,n,1],[-Kn,.05,1.5,i,1],[-Kn+.14,.13,.55,i,1],[-Kn+.36,.15,-.1,e,1],[-Kn+.68,.07,-.32,e,1],[-Kn+1.15,0,-.04,e,1],[-1.62,.02,.1,e],[-1.42,.02,-.55,e,0,.3],[-1.28,0,-.2,t,0,1],[-.68,0,.2,t,0,1],[-.54,.02,.55,e,0,.3],[-.34,.02,-.1,e],[.34,.02,.1,e],[.54,.02,-.55,e,0,.3],[.68,0,-.2,t,0,1],[1.28,0,.2,t,0,1],[1.42,.02,.55,e,0,.3],[1.62,.02,-.1,e],[Kn-1.15,0,.04,e,2],[Kn-.68,.07,.32,e,2],[Kn-.36,.15,.1,e,2],[Kn-.14,.13,-.55,i,2],[Kn,.05,-1.5,i,2],[Kn+.03,.02,-1.1,n,2],[Kn+.16,0,-.15,n,2]];function Sh(n,e,t=jE,i=!0,s=[75,52,32,14]){let r=t[0],o=[...s.map(y=>[-y,0,0,r]),..._g(t),...s.slice().reverse().map(y=>[y,0,0,r])],l=(e+1)*o.length,a=new Float32Array(l*3),u=new Int8Array(l*4),g=new Uint8Array(l*4),m=[],h=0;for(let y=0;y<=e;y++)for(let w=0;w<o.length;w++,h++){let A=n*Bt+y/e*Bt,[f,d,v,S,b,T=0]=o[w],M=i?Math.min(1,Math.max(0,(Math.abs((A%mn+mn)%mn-ar)-9.6)/3)):1,p=d*M,E=v*M;a.set([yn(A)+f+(b?$c(A,b):0),p,-y/e*Bt],h*3);let D=Math.hypot(E,1);if(u.set([-E/D*127,127/D,0,127-32*T],h*4),g.set([S[0],S[1],S[2],255],h*4),y<e&&w<o.length-1){let R=h,P=h+o.length;m.push(R,R+1,P,P,R+1,P+1)}}return{n:l,pos:a,nrm:u,col:g,idx:new Uint16Array(m)}}function Mh(){let i=mn/.25,s=new Uint8Array(93*i),r=(o,l)=>l<-46||l>46?0:s[(o%i+i)%i*93+l+46];return{press(o,l){let a=o.attributes.position.array,u=o.index.array;for(let g=0;g<u.length;g+=3){let m=u[g]*3,h=u[g+1]*3,y=u[g+2]*3,w=a[m+1],A=a[h+1],f=a[y+1];if(Math.max(w,A,f)<.012)continue;let d=a[m],v=a[h],S=a[y],b=-a[m+2],T=-a[h+2],M=-a[y+2],p=(T-M)*(d-S)+(S-v)*(b-M);if(!(Math.abs(p)<1e-9))for(let E=Math.ceil(Math.min(b,T,M)/.25);E<=Math.max(b,T,M)/.25;E++){let D=E*.25,R=yn(l*Bt+D);for(let P=Math.max(-46,Math.ceil((Math.min(d,v,S)-R)/.25));P<=Math.min(46,(Math.max(d,v,S)-R)/.25);P++){let O=R+P*.25,L=((T-M)*(O-S)+(S-v)*(D-M))/p,I=((M-b)*(O-S)+(d-S)*(D-M))/p;if(L<-.001||I<-.001||L+I>1.001)continue;let F=Math.round((L*w+I*A+(1-L-I)*f)*500),V=((E+l*Bt/.25)%i+i)%i*93+P+46;F>s[V]&&(s[V]=Math.min(255,F))}}}},at(o,l){let a=o/.25,u=l/.25,g=Math.floor(a),m=Math.floor(u),h=a-g,y=u-m;return((r(g,m)*(1-y)+r(g,m+1)*y)*(1-h)+(r(g+1,m)*(1-y)+r(g+1,m+1)*y)*h)/500}}}var gg=n=>ar+6*Math.sin(n*.03)*Math.min(1,Math.abs(n)/14),xg=n=>ov+1.4*Math.sin(n*.06+1)*Math.min(1,Math.abs(n)/10);function QE(n){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,Kn+.01,Kn,3,1.5],t=[...e.map(f=>-f),0,...e.slice().reverse()],i=qn("#c98350"),s=qn("#9c4a30"),r=qn("#3f9fd8"),o=qn("#2f86c6"),l=gg,a=xg,u=[],g=[],m=[],h=[],y=(f,d,v,S,b)=>{let T=Math.abs(d)<Kn+.1&&Math.abs(d)>Kn-.1;u.push(yn(f)+d+(T?$c(f,d<0?1:2):0),v,-(f-420));let M=Math.hypot(1,S);g.push(0,127/M,S/M*127,127),m.push(...b,255)},w=f=>{let d=u.length/3;f.forEach((v,S)=>t.forEach((b,T)=>{if(v(b),S&&T){let M=d+S*t.length+T,p=M-t.length,E=u[M*3+2]<u[p*3+2];h.push(...E?[p-1,p,M-1,p,M,M-1]:[p-1,M-1,p,p,M-1,M])}}))},A=f=>Math.abs(f)<=Kn;if(n)w([-1,-.6,0,.6,1].map(f=>d=>y(l(d)+f*(a(d)-.1),d,.075,0,Math.abs(f)===1?r:o)));else for(let f of[-1,1])w([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([d,v,S],b)=>T=>y(l(T)+f*(a(T)+d),T,v<0?v:v*(A(T)?.45:1),S*f*(A(T)?.5:1),A(T)?b>2?s:lv:b>2?i:vg)));return{n:u.length/3,pos:new Float32Array(u),nrm:new Int8Array(g),col:new Uint8Array(m),idx:new Uint16Array(h)}}function yg(n,e,t,i,s,r){let o=(t+1)*i,l={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(i-1)*6)},a=qn(s),u=qn(r),g=(m,h)=>{let y=Math.min(1,Math.max(0,m/t)),w=n(y),A=n(Math.min(1,y+.01)),f=n(Math.max(0,y-.01)),d=A[0]-f[0],v=A[1]-f[1],S=Math.hypot(d,v)||1,b=-.25+h/(i-1)*(Math.PI+.5),T=e(y,b);return[w[0]-v/S*Math.cos(b)*T,Math.sin(b)*T*.82,w[1]+d/S*Math.cos(b)*T]};for(let m=0,h=0,y=0;m<=t;m++)for(let w=0;w<i;w++,h++){let A=g(m,w),f=g(Math.max(0,m-.3),w),d=g(Math.min(t,m+.3),w),v=g(m,w-.3),S=g(m,w+.3),b=d.map((D,R)=>D-f[R]),T=S.map((D,R)=>D-v[R]),M=[b[1]*T[2]-b[2]*T[1],b[2]*T[0]-b[0]*T[2],b[0]*T[1]-b[1]*T[0]],p=Math.hypot(...M)||1;M=M.map(D=>D/p),M[1]<0&&w>0&&w<i-1&&(M=M.map(D=>-D));let E=Math.min(1,Math.max(0,1.15-A[1]/(e(.5,1.5)*.6)));l.pos.set(A,h*3),l.nrm.set([M[0]*127,M[1]*127,M[2]*127,127-E*45],h*4),l.col.set([...a.map((D,R)=>D+(u[R]-D)*E),255-E*105],h*4),m&&w&&(l.idx.set([h-i-1,h-1,h-i,h-i,h-1,h],y),y+=6)}return l}function e3(){let n=Qi(77),e=[];for(let t=0;t<4;t++)for(let i=-64+n()*5;i<64;i+=6.4+n()*3.6){let s=gg(i)+((t-1.5)/1.9+(n()-.5)*.12)*(xg(i)-.6),r=1.5+n()*1.5,o=n()*9,l=(n()-.5)*.22,a=.2+n()*.1,u=Math.abs(i)<36,g=m=>.3*Math.sin((m*2-1)*2.4+o);for(let m of[0,1]){let h=r*(m?.78:1),y=m?-.3-a*.5:0;e.push({m:yg(w=>[-Math.cos(w*Math.PI)*h+y*.7,g(.5-.5*Math.cos(w*Math.PI))+y],(w,A)=>a*(m?1.05:1)*Math.sqrt(Math.sin(w*Math.PI))*(1-.25*Math.cos(w*Math.PI)**2)*(1+.13*Math.sin(w*9+o)+.08*Math.sin(w*17+A*2+o))+.004,u?11:7,u?6:5,m?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:yn(s)+i,y:.075,z:-(s-420),r:l})}}for(let t of[-1,1])e.push({m:yg(i=>{let s=-66+i*132,r=gg(s)+t*(xg(s)+.04+.07*Math.sin(s*1.7+t));return[yn(r)+s,-(r-420)]},(i,s)=>{let r=-66+i*132;return .25*(1+.16*Math.sin(r*2.1+t)+.12*Math.sin(r*3.3+t*2+s)+.06*Math.sin(r*.7))*Math.min(1,(66.3-Math.abs(r))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return Ui(e)}function t3(){let n=[];for(let e of[-1,1])for(let t of[-1,1]){let i=ov+.35,s=15,r=yg(o=>{let l=ar+t*n3(i,s,o);return[yn(l)+e*(Kn-.3)+$c(l,e<0?1:2),-(l-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;n.push({m:r,y:-.13})}return n}var n3=(n,e,t)=>n+(e-n)*t;function Ao(n,e,t,i=e,s=!1){let r=Qi(n*7919+13),o=[2,3,5].map(A=>[A,r()*6.283,.13/Math.sqrt(A)*(.6+.8*r())]),l=s?9:18,a=s?[[1,.2,.5]]:[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],u=[],g=[],m=[],h=[];a.forEach(([A,f,d],v)=>{for(let S=0;S<=l;S++){let b=S/l*Math.PI*2,T=A*o.reduce((p,[E,D,R])=>p+R*Math.sin(E*b+D),1),M=Math.hypot(1,d);if(u.push(Math.cos(b)*T,f*t,Math.sin(b)*T*.8),g.push(Math.cos(b)*d/M*127,127/M,Math.sin(b)*d/M*127,127),m.push(...v<2?i:e,v?255:190),v&&S<l){let p=v*(l+1)+S,E=p-l-1;h.push(E,p,E+1,E+1,p,p+1)}}});let y=u.length/3,w=(a.length-1)*(l+1);u.push(0,t*.92,0),g.push(0,127,0,127),m.push(...e,255);for(let A=0;A<l;A++)h.push(w+A,y,w+A+1);return{n:y+1,pos:new Float32Array(u),nrm:new Int8Array(g),col:new Uint8Array(m),idx:new Uint16Array(h)}}function bg(n,e,t=Ha,i=1){if(i>1)return i3(n,e,t,i);let s=n.length,r=new Float32Array(s*12),o=new Float32Array(s*8),l=new Uint16Array(s*6);n.forEach(({name:u,x:g,z:m,s:h},y)=>{let w=t[u]*h,A=e.indexOf(u),f=A%4/4,d=1-(A>>2)/4,[v,S,b,T]=gh[u];[[v,S],[b,S],[b,T],[v,T]].forEach(([M,p],E)=>{r.set([g+M*w,.02,m+p*w],(y*4+E)*3),o.set([f+(M+1)/8,d-(p+1)/8],(y*4+E)*2)}),l.set([0,2,1,0,3,2].map(M=>M+y*4),y*6)});let a=new Ni;return a.setAttribute("position",new ri(r,3)),a.setAttribute("uv",new ri(o,2)),a.setIndex(new ri(l,1)),a.computeBoundingSphere(),a}function i3(n,e,t,i){let s=[],r=[],o=[];for(let{name:a,x:u,z:g,s:m}of n){let h=t[a]*m,y=e.indexOf(a),w=s.length/3,[A,f,d,v]=gh[a],S=h*(d-A)>7?i:h>4?2:1;for(let b=0;b<=S;b++)for(let T=0;T<=S;T++){let M=A+T/S*(d-A),p=f+b/S*(v-f);if(s.push(u+M*h,.02,g+p*h),r.push(y%4/4+(M+1)/8,1-(y>>2)/4-(p+1)/8),T<S&&b<S){let E=w+b*(S+1)+T,D=E+S+1;o.push(E,D,E+1,E+1,D,D+1)}}}let l=new Ni;return l.setAttribute("position",new ri(new Float32Array(s),3)),l.setAttribute("uv",new ri(new Float32Array(r),2)),l.setIndex(s.length/3>65535?new ri(new Uint32Array(o),1):new ri(new Uint16Array(o),1)),l.computeBoundingSphere(),l}function Pl(n,e){let i=[],s=[],r=[],o=[],l=[30,50,70,90,110,130,155,190,240,320];l.forEach((u,g)=>{for(let m=0;m<=40;m++){let h=m/40*Math.PI*2;if(i.push(Math.sin(h)*u,-.3,-Math.cos(h)*u),s.push(0,127,0,127),r.push(...n,255),g<l.length-1&&m<40){let y=g*41+m,w=y+40+1;o.push(y,y+1,w,w,y+1,w+1)}}});let a=new St(Xt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),e);return a.frustumCulled=!1,a.renderOrder=-8,a}function cv(n,e,t){let i=Mh(),s={ground:Mt({ground:!0,lump:.5}),floor:Mt({ground:!0,tracks:!0,lump:.5}),dunes:Mt({round:!0,lump:.55,freq:.085}),stuff:Mt({lump:.5,freq:.24}),back:Mt({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:Mt({foam:!0,round:!0,lump:.6,freq:.3}),shade:ii(t,.6)};s.shade.depthTest=!1,s.dunes.uniforms.uTint=s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=new It;n.add(r);let o=Mt({water:!0,lump:.5}),l=Mt({ground:!0,lump:.4}),a=Object.keys(Ha),u=[],g=[],m=null,h=qn("#3f97cc"),y=qn("#7cc3e6");for(let M=0;M<mn/Bt;M++){let p=Qi(1e3+M*77),E=[],D=[],R=[],P=[],O=[],L=Qi(500+M*131),I=(q,ee,X,x,oe,ue,ye=.25)=>{for(let te=0;te<12;te++){let Ge=p()*Bt,Qe=M*Bt+Ge,Ke=ee*(X+(x-X)*Math.pow(p(),1.4)),zt=oe+(ue-oe)*p(),wt=yn(Qe)+Ke,mt=-Ge,Ct=(q.startsWith("gum")?5.5:1.6)*zt;if(!(rv(Qe,Ke)||Math.abs(Ke)-Math.abs(Bs(Qe))*2<X-.5||E.some(qe=>Math.hypot(qe.x-wt,qe.z-mt)<Ct+qe.room))){E.push({n:q,x:wt,z:mt,s:zt,r:(p()-.5)*ye*2,tint:.94+p()*.1,room:Ct*.6}),Ha[q]&&D.push({name:q,x:wt,z:mt,s:zt});return}}},F=()=>p()<.5?-1:1,V=q=>q[Math.floor(p()*q.length)];for(let q of[-1,1])if(L()<.75){let ee=L()*Bt,X=M*Bt+ee,x=q*(34+L()*22),oe=.8+L()*.6;if(Math.abs((X%mn+mn)%mn-ar)<32)continue;let ue=yn(X)+x;E.push({x:ue,z:-ee,room:11*oe}),P.push({x:ue,z:-ee,s:oe,r:(L()-.5)*.9}),D.push({name:"dune",x:ue,z:-ee,s:oe})}for(let q=0;q<13;q++){let ee=L()*Bt,X=M*Bt+ee,x=1.6+L()*L()*5,oe=L()<.5?-1:1,ue=oe*(Kn+3.6+x*1.3+L()*34);if(Math.abs((X%mn+mn)%mn-ar)<14+x*1.3||Math.abs(ue)-Math.abs(Bs(X))*x<Kn+x*1.3)continue;let ye=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(L()*4)];R.push({m:Ao(M*20+q,ye,.15/x),x:yn(X)+ue,z:-ee,s:x,r:L()*6})}for(let q=0;q<5;q++){let ee=(q+.2+L()*.6)*Bt/5,X=M*Bt+ee,x=.7+L()*.9,oe=(L()-.5)*2*(q%2?9:3.6);rv(X,oe)||(O.push({m:Ao(M*9+q+700,h,.06/x,y),x:yn(X)+oe,z:-ee,s:x,r:L()*6,y:.012}),g.push({s:X,o:oe,r:x}))}for(let q=0;q<6;q++)I(V(["gum1","gum2","gum3"]),q%2?1:-1,12,52,.85,1.2);for(let q=0;q<13;q++)I("spinifex",F(),11,34,.8,1.45,3);for(let q=0;q<4;q++)I(V(["rock1","rock2"]),q%2?1:-1,12.8,28,.7,1.7);I("mound",F(),13,26,.9,1.3);for(let q=0;q<26;q++){let ee=p()*Bt,X=M*Bt+ee,x=F(),oe=x*(Kn+.5+p()*p()*6.5),ue=.12+p()*.24,ye=p()<.5?[205,98,62]:[240,188,138];Math.abs(X-ar)<13||E.push({n:"crumb",c:ye,x:yn(X)+oe,y:ue*.25,z:-ee,s:ue,r:p()*6,room:0})}let B=new It,K=["","Far"].map(q=>{let ee=new It,X=new St(Xt(Ui([{m:Sh(M,q?24:60)},...R,...M===Math.floor(ar/Bt)?t3():[]])),s.floor);if(X.renderOrder=-7,q||i.press(X.geometry,M),ee.add(X,new St(Xt(Ui(E.filter(x=>x.n).map(({n:x,c:oe,...ue})=>{let ye=e[x+q];return{...ue,m:oe?{...ye,col:ye.col.map((te,Ge)=>(Ge&3)===3?te:oe[Ge&3])}:ye}}))),s.stuff)),P.length){let x=new St(Xt(Ui(P.map(oe=>({...oe,m:e["dune"+q]})))),s.dunes);x.renderOrder=-1,ee.add(x)}return B.add(ee),ee}),z=new St(bg(D,a),s.shade);if(z.renderOrder=-4,B.add(z),M===Math.floor(ar/Bt)&&(m=new St(Xt(e3()),s.foam),m.frustumCulled=!1,B.add(m)),M===Math.floor(ar/Bt))for(let q of[!1,!0]){let ee=new St(Xt(QE(q)),q?o:s.ground);ee.renderOrder=q?-5:-6,B.add(ee)}let k=new St(Xt(Ui(O)),l);k.renderOrder=-5,k.visible=!1,B.add(k),r.add(B),u.push({g:B,detail:K,pool:k})}let w=Qi(5),A=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([M,p,E])=>A.push({m:e["hill"+p],x:Math.sin(M)*265,z:-Math.cos(M)*265,y:5,s:E,r:-M}));let f=new It;for(let M of A){let p=new St(Xt(Ui([M])),s.back);p.renderOrder=-9,f.add(p)}let d=[];for(let M=0;M<11;M++){let p=M/11*6.283+w()*.3-.2,E=(M%3?30:48)+w()*20;d.push({m:e[M%2?"cloud1":"cloud2"],x:Math.sin(p)*270,y:E,z:-Math.cos(p)*270,s:1.5+w()*1,r:-p})}let v=new St(Xt(Ui(d)),Mt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));v.frustumCulled=!1;let S=Pl(vg,s.ground),b=!1,T=!1;return v.renderOrder=-9,r.add(f,v,S),{root:r,ground:s.ground,clouds:v.material,pools:g,under:i,foggy(M){T=M,f.visible=v.visible=!M},rainy(M){for(let p of u)p.pool.visible=b||M},update(M,p,E,D=!1,R=!1){let P=D?380:130,O=D?-240:-Bt-40,L=D?-360:-Bt-18;for(let F=0;F<u.length;F++){let V=R?M-(F+1)*Bt:F*Bt-M;V-=Math.floor((V+P)/mn)*mn;let B=u[F],K=V>62||V<O;B.g.position.z=R?V+Bt-M:-(M+V),B.g.visible=b||(T?V<Ga+8&&V>L:V<300&&V>L),B.detail[0].visible=b||!K,B.detail[1].visible=b||K}let I=m.parent.position.z-p.z;m.visible=b||(D||R?I>-62&&I<220:I>-220&&I<62),f.position.set(p.x*.85,0,p.z),S.position.set(p.x,0,p.z),v.position.copy(f.position),v.rotation.y=E*.002},showAll(M){b=M,M&&(f.visible=v.visible=!0);for(let p of u)p.pool.visible=M;for(let p of u)p.g.traverse(E=>{E.frustumCulled=!M})}}}var uv=[250,244,250,246,244,234,250,245,251,247,249,235,252,243,247,245],hv=[293,289,243,278,291,311,258,272,267,298,284,258,271,293,261,271],fv=[999,999,339,307,295,308,282,370,321,372,299,370,312,274,341,999,195,225,255,285,243,293,339,265,290,263,339,291,300,284,340,302,290,238,340,313,328,259,320,371,297,306,258,371];var{sin:Eh,cos:Th,abs:lr,min:yC,max:vC,floor:U0,PI:wg,hypot:dv}=Math;var gv=qn("#8cc04c"),s3=[gv,qn("#a86d47"),qn("#93593a"),qn("#c18a5c")],xv=[[120,178,66],[160,207,92],[110,168,62],[172,214,104]],Ll=[{at:120,side:1},{at:475,side:-1},{at:860,side:1}],oa=[{at:370,dir:1},{at:590,dir:-1},{at:950,dir:1}],Jc=(n,e)=>{let t=lr(((n-e)%mn+mn)%mn);return Math.min(t,mn-t)},pv=(n,e)=>Jc(n,$s)<5&&lr(e)<13||Jc(n,Il)<17&&lr(e)<24||Jc(n,Ya)<14&&e>2&&e<15||Jc(n,Sr)<14&&lr(e)<9||oa.some(t=>Jc(n,t.at)<5&&lr(e)<19)||Ll.some(t=>Jc(n,t.at)<7&&lr(e)<14),Mr=(n,e,t)=>{let i=qn(rr[e]),s=qn(t),r=n.col.slice();for(let o=0;o<r.length;o+=4)lr(r[o]-i[0])+lr(r[o+1]-i[1])+lr(r[o+2]-i[2])<24&&(r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2]);return{...n,col:r}},r3="#f37fb4",o3="#a67be2",a3="#5ea9ee",l3=24,c3={bloom:["petal",r3,o3,a3,"#ff9d4d"],tulip:["tulip","#ea4a5e","#ffca3c","#f58cc2","#8f6fe0"],toadstool:["toad","#e2382d","#9b62d2","#f08a3c"],daisy:["petalWhite","#fbf3e8","#ffd9ea"]},mv=(n,e)=>({...n,col:n.col.map((t,i)=>(i&3)===3?t:e[i&3])});function Sg(n,{k:e,under:t,mats:i,models:s,kinds:r,shadows:o,blue:l,items:a,dark:u,pads:g,humps:m=[],wet:h,ground:y,cut:w}){let A=new It,f=["","Far","Dot"].map(b=>{let T=b&&"Far",M=new It,p=new St(D0(Ui([{m:y(b?24:60)},...typeof g=="function"?g(b):g])),i.floor);if(p.renderOrder=-7,b||t.press(p.geometry,e),M.add(p),m.length){let E=new St(Xt(Ui(m.map(D=>({...D,m:mv(s["dune"+T],xv[1])})))),i.dunes);E.renderOrder=-1,M.add(E)}return A.add(M),M}),d=[0,1].map(b=>["","Far","Dot"].map(T=>{let M=new St(L0(a.filter(p=>p.n&&-p.z>=Bt/2==!!b).map(({n:p,c:E,v:D,away:R,...P})=>({...P,m:E?mv(s[p+(T&&"Far")],E):r[p+(T||(R?"Far":""))][D]}))),i.stuff);return A.add(M),M})),v=new St(bg(u,Object.keys(o),o,w),i.shade);v.renderOrder=-4,A.add(v);let S=new St(Xt(Ui(h)),l);return S.renderOrder=-5,S.visible=!1,A.add(S),n.add(A),{g:A,detail:f,halves:d,pool:S}}function yv(n,e,t){to(1);let i=Mh(),s=new It;n.add(s);let r={ground:Mt({ground:!0,lump:.5}),floor:Mt({ground:!0,tracks:!0,lump:.5}),dunes:Mt({round:!0,lump:.55,freq:.085}),stuff:Mt({lump:.5,freq:.24}),back:Mt({backdrop:!0,lump:.6,freq:.02,haze:.1}),shade:ii(t,.6),melt:[0,1,2,3].map(()=>Mt({lump:.5,freq:.24,melt:[0,1,1]}))};r.shade.depthTest=!1,r.dunes.uniforms.uTint=r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=Mt({ground:!0,lump:.4}),l=[],a=[],u=qn("#3f97cc"),g=qn("#7cc3e6"),m={};for(let b of["daisy","bloom","tulip","wattle","brush","toadstool","tuft","clover","ladybird","can"])for(let T of["","Far","Dot"]){let M=c3[b];m[b+T]=M?M.slice(1).map(p=>Mr(e[b+T],M[0],p)):[e[b+T]]}for(let b=0;b<mn/Bt;b++){let T=Qi(3100+b*91),M=Qi(900+b*137),p=[],E=[],D=[],R=[],P=[],O=()=>T()<.5?-1:1,L=(F,V,B,K,z,k,q,ee)=>{for(let X=0;X<14;X++){let x=T()*Bt,oe=b*Bt+x,ue=V*(B+(K-B)*Math.pow(T(),1.35)),ye=z+(k-z)*T(),te=yn(oe)+ue,Ge=-x,Qe=q*ye;if(!(pv(oe,ue)||lr(ue)-lr(Bs(oe))*2<B-.5||p.some(Ke=>dv(Ke.x-te,Ke.z-Ge)<Qe+Ke.room))){p.push({n:F,away:lr(ue)>l3,v:U0(T()*m[F].length),x:te,z:Ge,s:ye,r:ee===void 0?T()*6.28:(T()-.5)*ee+(T()<.3?wg:0),tint:.95+T()*.08,room:Qe*.6}),E.push({name:F,x:te,z:Ge,s:ye});return}}};if(b===5){let F=b*Bt+26,V=-23,B=yn(F)+V;p.push({n:"can",v:0,x:B,z:-26,s:1.5,r:.5,tint:1,room:8}),E.push({name:"can",x:B,z:-26,s:1.5})}for(let F of[-1,1])if(M()<.8){let V=M()*Bt,B=b*Bt+V,K=F*(36+M()*22),z=.8+M()*.6,k=yn(B)+K;if(p.some(q=>dv(q.x-k,q.z+V)<18))continue;R.push({x:k,z:-V,s:z,r:(M()-.5)*.9,tint:.97+M()*.06}),p.push({x:k,z:-V,room:10*z})}for(let F=0;F<13;F++){let V=M()*Bt,B=b*Bt+V,K=1.6+M()*M()*5,z=(M()<.5?-1:1)*(Kn+3.6+K*1.3+M()*34);lr(z)-lr(Bs(B))*K<Kn+K*1.3||D.push({m:Ao(b*20+F+400,xv[U0(M()*4)],.15/K),x:yn(B)+z,z:-V,s:K,r:M()*6})}for(let F=0;F<5;F++){let V=(F+.2+M()*.6)*Bt/5,B=b*Bt+V,K=.7+M()*.9,z=(M()-.5)*2*(F%2?9:3.6);pv(B,z)||(P.push({m:Ao(b*9+F+900,u,.06/K,g),x:yn(B)+z,z:-V,s:K,r:M()*6,y:.012}),a.push({s:B,o:z,r:K}))}let I=["daisy","bloom","tulip","bloom","wattle","daisy","brush","tulip"];for(let F=0;F<14;F++)L(I[(F*3+b)%8],F%2?1:-1,F<9?12:24,F<9?24:56,.88,1.2,F<9?2.9:3.6,1);for(let F=0;F<2;F++)L("toadstool",F%2?1:-1,13.5,30,.6,1.25,3);for(let F=0;F<8;F++)L("tuft",O(),12.2,38,.8,1.4,1.5);for(let F=0;F<5;F++)L("clover",O(),11.5,24,.75,1.25,1.4,1.4);b%2&&L("ladybird",O(),12,15.5,1.1,1.5,1.4);for(let F=0;F<16;F++){let V=T()*Bt,B=b*Bt+V,K=O()*(Kn+.5+T()*T()*5.5),z=.14+T()*.26;p.push({n:"crumb",c:[[214,200,184],[186,170,160],[236,222,200]][U0(T()*3)],x:yn(B)+K,y:z*.25,z:-V,s:z,r:T()*6,room:0})}l.push(Sg(s,{k:b,under:i,mats:r,models:e,kinds:m,shadows:mh,blue:o,items:p,dark:E,pads:D,humps:R,wet:P,ground:F=>Sh(b,F,s3,!1)}))}to(0);let h=Qi(8),y=new It,w=18,A=2*wg,f=(b,T,M)=>{let p=[],E=[],D=[],R=[];for(let L=0;L<=4;L++){let I=b+(T-b)*L/4;[[M-2,.2],[M-1.4,0],[M+1.4,0],[M+2,-.6]].forEach(([F,V],B)=>{if(p.push(Eh(I)*268,F,-Th(I)*268),E.push(-Eh(I)*120,-V*127,Th(I)*120,90),D.push(248,239,225,B?235:190),L&&B){let K=L*4+B,z=K-4;R.push(z-1,K-1,z,z,K-1,K)}})}return{n:p.length/3,pos:new Float32Array(p),nrm:new Int8Array(E),col:new Uint8Array(D),idx:new Uint16Array(R)}};for(let b=0;b<w;b++){let T=A/w,M=-T/2,p=T/2,E=[{m:f(M,p,13)},{m:f(M,p,27)}];for(let R=0;R<6;R++){let P=M+(R+.5)/6*(p-M);E.push({m:e.picket,x:Eh(P)*266,z:-Th(P)*266,y:-4+h()*1.2,s:1.95+h()*.1,r:-P+(h()-.5)*.06})}for(let R=0;R<2;R++){let P=M+(R+.5)/2*(p-M),O=238+R%2*11,L=1.85+h()*.45;E.push({m:e.hedge,x:Eh(P)*O,z:-Th(P)*O,y:1+h()*2,s:L,r:-P+(h()<.5?wg:0)+(h()-.5)*.12,tint:.92+h()*.1})}let D=new St(Xt(Ui(E)),r.back);D.renderOrder=-9,D.rotation.y=-(b+.5)*T,y.add(D)}let d=[];for(let b=0;b<11;b++){let T=b/11*6.283+h()*.3,M=(b%3?36:54)+h()*20;d.push({m:e[b%2?"cloud1":"cloud2"],x:Eh(T)*275,y:M,z:-Th(T)*275,s:1.5+h()*1,r:-T})}let v=new St(Xt(Ui(d)),Mt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.12}));v.frustumCulled=!1,v.renderOrder=-8.9;let S=Pl(gv,r.ground);return s.add(y,v,S),Ah({root:s,under:i,mats:r,chunks:l,pools:a,back:y,clouds:v,plain:S,seen:uv})}function Ah({root:n,under:e,mats:t,chunks:i,pools:s,back:r,clouds:o,plain:l,at:a=null,aside:u=null,sky:g=null,snug:m=!1,height:h=M=>M.y,bands:[y,w,A,f]=[30,32,78,81],lod:[d,v,S]=[330,-240,-370],seen:b=[],low:T=6}){let M=!1,p=!1,E=!1,D=!1,R={lo:0,hi:0,z:0,sides:[[0,0,0],[0,0,0]]},P=[y,w],O=[A,f],L=t.melt;L[0].uniforms.uMelt.value.set(y,w,1),L[1].uniforms.uMelt.value.set(y,w,0),L[2].uniforms.uMelt.value.set(A,f,1),L[3].uniforms.uMelt.value.set(A,f,0);for(let I of i)I.halves.forEach(F=>{F[0].material=[t.stuff,L[0]],F[1].material=[t.stuff,L[1],L[2]],F[2].material=[t.dots||t.stuff,L[3]]}),I.strips=I.detail.map(F=>F.children.filter(V=>V.geometry.marks));return{chunks:i,root:n,ground:t.ground,clouds:o.material,pools:s,under:e,foggy(I){p=I,r.visible=o.visible=!I,g&&I&&(g.visible=!1)},rainy(I){for(let F of i)F.pool.visible=M||I;g&&(g.visible=M||!I)},update(I,F,V,B=!1,K=!1){E=B||K||h(F)>T;let z=B?380:130,k=B?v:-Bt-40,q=B?S:-Bt-18;for(let ee=0;ee<i.length;ee++){let X=i[ee],x=K?I-(ee+1)*Bt:ee*Bt-I;x-=U0((x+z)/mn)*mn,a&&(x=a(X,I,K,x));let oe=x>140||x<k-60?2:x>50||x<k?1:0;X.g.position.z=K?x+Bt-I:-(I+x),X.g.visible=M||(p?x<Ga+8&&x>q:x<d&&x>q),X.detail.forEach((ue,ye)=>{ue.visible=M||ye===oe})}r.position.set(F.x*.85,0,F.z),l.visible=M||!m||F.y>12,l.position.x=F.x,l.position.z=F.z,o.position.copy(r.position),o.rotation.y=V*.002,g&&g.position.copy(r.position)},focus(I,F){if(M||!n.visible)return;if(iv(I,d+40,R),F){R.lo=-1e6,R.hi=1e6;for(let B of R.sides)B.fill(0)}let V=p?Ga+20:1e9;for(let B=0;B<i.length;B++){let K=i[B];if(!K.g.visible)continue;let z=K.g.position.z;K.strips.forEach((k,q)=>{if(K.detail[q].visible)for(let ee of k)sv(ee,z,R)}),K.halves.forEach((k,q)=>{let ee=z-Bt*((q&1)+.5)/2<R.z,X=!!u&&u(K,q);X?k[0].visible=!1:N0(k[0],z,R,ee,0,w,null,P),N0(k[1],z,R,ee,X?0:y,f,X?null:P,O),ee&&!E&&!D&&!F&&R.z-(z-(q&1)*Bt/2)>(b[B*2+(q&1)]??1e9)?k[2].visible=!1:N0(k[2],z,R,ee,A,V,O,null)})}},beyond(I){D=I},showAll(I){if(M=I,I)for(let F of i){for(let V of F.halves)for(let B of V){let K=B.geometry;K.groups.length=0,(F===i[0]?B.material:[0]).forEach((z,k)=>K.addGroup(0,1e9,k)),B.visible=!0}for(let V of F.strips)for(let B of V)B.geometry.setDrawRange(0,1/0)}I&&(r.visible=o.visible=!0),g&&I&&(g.visible=!0);for(let F of i)F.pool.visible=I;for(let F of[...i.map(V=>V.g),r])F.traverse(V=>{V.frustumCulled=!I})}}}var{sin:Js,cos:Dl,abs:aa,max:u3,floor:k0,PI:vv,hypot:_v}=Math,h3=qn("#4d8a5c"),f3=[h3,qn("#b0705f"),qn("#965a50"),qn("#c98b74")],d3=["#6cab61","#7cb863","#5c9d5d","#8ac26b","#66a874"].map(qn),p3=[75,62,52,44,37,31,25,20,15,10.5],Nl=[{at:120,dir:1},{at:370,dir:-1},{at:590,dir:1},{at:880,dir:-1}],Ch=[{at:205},{at:685}],Ul=[{at:450,side:1},{at:812,side:-1},{at:985,side:1}],Eg=13.8,Tg=[84,104,146,228,318,408,432],Rh=(n,e)=>{let t=aa(((n-e)%mn+mn)%mn);return Math.min(t,mn-t)},m3=Sr+Eg+3,Mg=(n,e)=>Rh(n,$s)<6&&aa(e)<14||Rh(n,Ya)<14&&e>2&&e<15||Rh(n,m3)<25&&aa(e)<14||Nl.some(t=>Rh(n,t.at)<6&&aa(e)<20)||Ul.some(t=>Rh(n,t.at)<7&&e*t.side>0&&aa(e)<26),g3={hibiscus:["hib","#ff7fbe","#a77bf2","#62aef8","#ff7fbe"]};function x3(n,e,t,i){let s=Qi(n*6151+7),r=[2,3].map(w=>[w,s()*6.283,.05]),o=t>9?[[1,-.02,1.5],[.93,.8,.7]]:[[1,.1,.9]],l=[],a=[],u=[],g=[],m=e.map(w=>w*.86);o.forEach(([w,A,f],d)=>{for(let v=0;v<=t;v++){let S=v/t*vv*2,b=w*(1+.05*Dl(6*S)+r.reduce((M,[p,E,D])=>M+D*Js(p*S+E),0)),T=_v(1,f);if(l.push(Dl(S)*b,A*i,Js(S)*b*.87),a.push(Dl(S)*f/T*127,127/T,Js(S)*f/T*127,127),u.push(...d||t<10?e:m,d||t<10?255:170),d&&v<t){let M=d*(t+1)+v,p=M-t-1;g.push(p,M,p+1,p+1,M,M+1)}}});let h=l.length/3,y=(o.length-1)*(t+1);l.push(0,i*1.25,0),a.push(0,127,0,127),u.push(...e,255);for(let w=0;w<t;w++)g.push(y+w,h,y+w+1);return{n:h+1,pos:new Float32Array(l),nrm:new Int8Array(a),col:new Uint8Array(u),idx:new Uint16Array(g)}}function bv(n,e,t){to(2);let i=Mh(),s=new It;n.add(s);let r={ground:Mt({ground:!0,lump:.5}),floor:Mt({ground:!0,tracks:!0,lump:.5}),dunes:Mt({round:!0,lump:.55,freq:.085}),stuff:Mt({lump:.5,freq:.24}),shade:ii(t,.6),melt:[0,1,2,3].map(()=>Mt({lump:.5,freq:.24,melt:[0,1,1]}))};r.shade.depthTest=!1,r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=Mt({ground:!0,lump:.4}),l=[],a=[],u=qn("#3f7fcc"),g=qn("#86a8ea"),m={};for(let S of["fig","fanpalm","treefern","bigleaf","fern","hibiscus","scute","thicket","garland","banana"])for(let b of["","Far","Dot"]){let T=g3[S];m[S+b]=T?T.slice(1).map(M=>Mr(e[S+b],T[0],M)):[e[S+b]]}for(let S of["","Far","Dot"])m["garland"+S]=m["garland"+S].map(b=>{let T=b.nrm.slice();for(let M=3;M<T.length;M+=4)T[M]=-u3(1,T[M]);return{...b,nrm:T}});for(let S=0;S<mn/Bt;S++){let b=Qi(5200+S*97),T=Qi(1700+S*149),M=[],p=[],E=[],D=()=>b()<.5?-1:1,R=(F,V,B,K,z,k,q,ee)=>{for(let X=0;X<14;X++){let x=b()*Bt,oe=S*Bt+x,ue=V*(B+(K-B)*Math.pow(b(),1.3)),ye=z+(k-z)*b(),te=yn(oe)+ue,Ge=-x,Qe=q*ye;if(!(Mg(oe,ue)||aa(ue)-aa(Bs(oe))*2<B-.5||M.some(Ke=>_v(Ke.x-te,Ke.z-Ge)<Qe+Ke.room))){M.push({n:F,away:aa(ue)>24,v:k0(b()*m[F].length),x:te,z:Ge,s:ye,r:ee===void 0?b()*6.28:(b()-.5)*ee,tint:.95+b()*.08,room:Qe*.6}),aa(ue)<22&&p.push({name:F,x:te,z:Ge,s:ye});return}}};for(let F of[-1,1])for(let V=0;V<12;V++){let B=(V+.5+(F>0?.25:-.1))*5,K=S*Bt+B,z=F*(11.6+.25*Js(V*2.1+S)),k=.98+.26*Js(V*1.9+S*2+F);Mg(K,z)||(M.push({n:"scute",v:0,x:yn(K)+z,z:-B,s:k,r:-Math.atan(Bs(K))+.1*Js(V*3.3),tint:.96+.06*Js(V*2.7),room:.7}),p.push({name:"scute",x:yn(K)+z,z:-B,s:k}))}let P=F=>{let V=[],B=F==="Dot"?2:F?3:5,K=F==="Dot"?5:F?6:10;for(let z=0;z<18;z++)for(let k of[-1,1])for(let q=0;q<B;q++){let ee=Qi(S*5e3+z*40+q*2+(k>0?1:0)+3),X=(z+.25+q%2*.5)*Bt/18,x=S*Bt+X,oe=1.72+.2*ee(),ue=k*(7.5+q*3.15+.2*ee());V.push({m:x3(z*31+q*7+S,d3[k0(ee()*5)],K,.17/oe),x:yn(x)+ue,z:-X,s:oe,r:(ee()-.5)*.3})}return V};for(let F=0;F<5;F++){let V=(F+.2+T()*.6)*Bt/5,B=S*Bt+V,K=.7+T()*.9,z=(T()-.5)*2*3.6;Mg(B,z)||(E.push({m:Ao(S*9+F+1100,u,.06/K,g),x:yn(B)+z,z:-V,s:K,r:T()*6,y:.012}),a.push({s:B,o:z,r:K}))}let O=(F,V,B,K,z,k=0,q=!0)=>{let ee=yn(V)+B,X=-(V-S*Bt);M.push({n:F,away:!1,v:0,x:ee,z:X,s:K,r:z-Math.atan(Bs(V)),tint:.95+b()*.08,room:k}),q&&p.push({name:F,x:ee,z:X,s:K})},L=Tg.filter(F=>k0(F/Bt)===S);for(let F of L){O("garland",F,0,1,0,0,!1);for(let V of[-1,1])O("fig",F,V*(15.4+.4*Js(F)),1.12+.08*Js(F*V),V+F,2.6)}for(let F of[-1,1])for(let V=0;V<7;V++){let B=S*Bt+(V+.5)*Bt/7;O("thicket",B,F*(21.8+.9*Js(V*2.4+S+F)),1.04+.16*Js(V*1.7+S*3+F),-F*vv/2+.12*Js(V*3.1),0)}let I=["fig","fanpalm","treefern","banana","fanpalm","treefern","banana"];for(let F=0;F<12-L.length*2;F++)R(I[(F*2+S)%7],F%2?1:-1,13.9,18.2,.95,1.25,2.3,1.2);for(let F=0;F<4;F++)R(["fig","fanpalm","fig"][F%3],F%2?1:-1,25,33,1.1,1.4,2.6,1.2);for(let F=0;F<6;F++)R("bigleaf",F%2?1:-1,13.2,18.6,.9,1.35,1.5,1);for(let F=0;F<4;F++)R("hibiscus",F%2?1:-1,13.2,17,.8,1.15,1.5,.9);for(let F=0;F<8;F++)R("fern",D(),13,18.5,.8,1.35,1.1);for(let F=0;F<14;F++){let V=b()*Bt,B=S*Bt+V,K=D()*(Kn+.4+b()*b()*4.5),z=.14+b()*.22;M.push({n:"crumb",c:[[214,176,200],[170,140,180],[232,205,214]][k0(b()*3)],x:yn(B)+K,y:z*.25,z:-V,s:z,r:b()*6,room:0})}l.push(Sg(s,{k:S,under:i,mats:r,models:e,kinds:m,shadows:Tl,blue:o,items:M,dark:p,pads:P,wet:E,cut:4,ground:F=>Sh(S,F,f3,!1,p3)}))}to(0);let h=Qi(15),y=new It,w=[],A=[];for(let S=0;S<9;S++){let b=S/9*6.283+h()*.3,T=(S%3?34:56)+h()*18;w.push({m:e[S%2?"cloud1":"cloud2"],x:Js(b)*285,y:T,z:-Dl(b)*285,s:1.2+h()*.8,r:-b,tint:1})}for(let S of w)S.m={...S.m,col:S.m.col.map((b,T)=>b*[.93,.7,.9,1][T&3])};for(let S=0;S<64;S++){let b=S*2.39996,T=.055+.62*Math.pow(h(),1.5),M=330;A.push({m:e.star,x:Js(b)*Dl(T)*M,y:Js(T)*M,z:-Dl(b)*Dl(T)*M,s:1.5+h()*1.7,r:-b})}let f=new St(Xt(Ui(w)),Mt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));f.frustumCulled=!1,f.renderOrder=-8.9;let d=new St(Xt(Ui(A)),Mt({backdrop:!0,up:!0,round:!0,lump:.4,freq:.3,haze:0,glow:.42}));d.frustumCulled=!1,d.renderOrder=-9.6;let v=Pl(qn("#3f7d63"),r.ground);return v.position.y=-2.4,s.add(y,f,d,v),Ah({root:s,under:i,mats:r,chunks:l,pools:a,back:y,clouds:f,plain:v,sky:d,snug:!0,bands:[21,23,54,57],seen:hv,low:8.4,lod:[262,-70,-262]})}var{sin:Ro,cos:Zc,abs:hs,min:z0,max:Nh,floor:Er,ceil:Rg,PI:y3,hypot:Ph}=Math,la=2*y3,Lh=(n,e,t)=>n+(e-n)*t,no=44,vs=122,Fl=232,Vi={at:570,lane:1},Ol=[{at:412,lane:1},{at:846,lane:1}],$a=[{at:465,lane:-1},{at:825,lane:-1}],Pg=[{at:555,lane:-1},{at:655,lane:1}],Kc=[{at:76},{at:735,lane:-1},{at:748,lane:1}],Sv=[{at:172},{at:512,lane:-1},{at:690,lane:-1},{at:482,lane:1},{at:800,lane:1},{at:1042}],Mv=[{at:205},{at:345,lane:-1},{at:600,lane:-1},{at:775,lane:-1},{at:345,lane:1},{at:610,lane:1},{at:1076}],Lg=[],ca=300,jc=698,Ja={from:886,to:1030,off:7.6},Ev=[375,645],H0=qn("#83b84a"),v3=[H0,qn("#b3835a"),qn("#9a6c48"),qn("#c99c6e")],Cg=["#83b84a","#9cc957","#74a944","#adcf62","#8fbf4e"].map(qn),wv=[112,96,80,66,54,44,35,27,20,14,8.5],Dh=Kn+.16,F0=7,kl=_g(v3),Ig=n=>{if(n<=kl[0][0]||n>=kl[kl.length-1][0])return[0,0,H0,0];let e=1;for(;kl[e][0]<n;)e++;let t=kl[e-1],i=kl[e],s=(n-t[0])/(i[0]-t[0]);return[Lh(t[1],i[1],s),Lh(t[2],i[2],s),t[3].map((r,o)=>Lh(r,i[3][o],s)),Lh(t[5]||0,i[5]||0,s)]},_3=(n,e)=>{let t=.5+.3*Ro(n*la/480*9+e*.055)+.26*Ro(n*la/480*23-e*.09+1)+.14*Ro(e*.21+n*la/480*5),i=Nh(0,z0(3.999,t*4)),s=Er(i);return Cg[s].map((r,o)=>Lh(r,Cg[s+1][o],i-s))};function b3(n,e){let i=[],s=[],r=[],[o,l,a]=[1,2,4].map(m=>Array.from({length:40/m},()=>[]));for(let m of e?[-1,1]:[0]){let h=[...m<=0?wv.map(f=>({out:-f})):[],...m>0?Array.from({length:F0},(f,d)=>({f:1-d/F0})):[],...kl.map(f=>({p:f})),...m<0?Array.from({length:F0},(f,d)=>({f:(d+1)/F0})):[],...m>=0?wv.slice().reverse().map(f=>({out:f})):[]],y=h.length,w=i.length/3;for(let f=0;f<=40;f++){let d=n+f/40*Bt,v=e?Gn(d):0,S=oi(d),b=oi(d+.5);for(let T of h){let M,p=0,E=0,D=null,R=0;if(T.out)M=m*v+T.out;else if(T.p){let[B,,,,K]=T.p,z=B+(K?$c(d,K):0);M=m*v+z,[,p,E,D,,R=0]=T.p,m&&M*m<0&&(M=0,[p,E,D,R]=Ig(-m*v))}else{let B=z0(Dh+T.f*Nh(0,v-Dh),v);M=m*(v-B),v<=Dh&&([p,E,D,R]=Ig(-m*v))}let P=zr(d,M),O=S+M,L=(zr(d,M+.5)-P)*2,I=(zr(d+.5,O-b)-P)*2,F=E+L,V=Ph(F,1,I);(!D||D===H0)&&(D=_3(d,M)),i.push(O,P+p,-(d-n)),s.push(-F/V*127,127/V,I/V*127,127-32*R),r.push(D[0],D[1],D[2],255)}}let A=(f,d)=>{for(let v=40-d;v>=0;v-=d)for(let S=0;S<y-1;S++){let b=w+v*y+S,T=b+d*y;f[40/d-1-v/d].push(b,b+1,T,T,b+1,T+1)}};A(o,1),A(l,2),A(a,4)}let u=Xt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o.flat())}),g=m=>{let h=new Ni;for(let y of["position","nrm","col"])h.setAttribute(y,u.attributes[y]);return h.setIndex(new ri(new Uint16Array(m.flat()),1)),h.boundingSphere=u.boundingSphere,h};return[u,g(l),g(a)].map((m,h)=>{let y=[o,l,a][h],w=y.length,A=Bt/w,f=new Uint32Array(w+1);return y.forEach((d,v)=>{f[v+1]=f[v]+d.length}),m.marks={z0:Float32Array.from({length:w},(d,v)=>-(w-v)*A),z1:Float32Array.from({length:w},(d,v)=>-(w-v-1)*A),at:f},m})}var Ag=({m:n,x:e,z:t,s:i=1,r:s=0,tint:r},o)=>{let l=Zc(s)*i,a=Ro(s)*i,u=new Float32Array(n.n*3),g=n.nrm.slice(),m=Zc(s),h=Ro(s);for(let y=0;y<n.n;y++){let w=n.pos[y*3],A=n.pos[y*3+2],f=w*l+A*a+e,d=A*l-w*a+t,v=o-d;u[y*3]=f,u[y*3+1]=n.pos[y*3+1]*i+zr(v,f-oi(v)),u[y*3+2]=d;let S=n.nrm[y*4],b=n.nrm[y*4+2];g[y*4]=S*m+b*h,g[y*4+2]=b*m-S*h}return{m:{...n,pos:u,nrm:g},tint:r}},Tv=Object.keys(Al),w3=Rg(Tv.length/4);function S3(n,e){let t=[],i=[],s=[];for(let{name:o,x:l,z:a,s:u}of n){let g=Al[o]*u,m=Tv.indexOf(o),[h,y,w,A]=gh[o],f=Nh(1,Rg(g*(w-h)/3.6)),d=Nh(1,Rg(g*(A-y)/3.6)),v=t.length/3;for(let S=0;S<=d;S++)for(let b=0;b<=f;b++){let T=h+b/f*(w-h),M=y+S/d*(A-y),p=l+T*g,E=a+M*g,D=e-E;if(t.push(p,.04+zr(D,p-oi(D)),E),i.push((m%4+(T+1)/2)/4,1-(Er(m/4)+(M+1)/2)/w3),b<f&&S<d){let R=v+S*(f+1)+b,P=R+f+1;s.push(R,P,R+1,R+1,P,P+1)}}}let r=new Ni;return r.setAttribute("position",new ri(new Float32Array(t),3)),r.setAttribute("uv",new ri(new Float32Array(i),2)),r.setIndex(new ri(t.length/3>65535?new Uint32Array(s):new Uint16Array(s),1)),r.computeBoundingSphere(),r}var O0=(n,e,t)=>t-(n.lane||0)*Gn(e),B0=(n,e)=>hs(n-no)<5&&hs(e)<10.5||Kc.some(t=>{let i=O0(t,n,e);return hs(n-t.at)<14&&i>2&&i<15.5})||hs(n-vs)<13&&hs(e)<13||hs(n-Fl)<7&&hs(e)<9||Ol.some(t=>hs(n-t.at)<21&&hs(O0(t,n,e))<15)||hs(n-Vi.at)<15&&hs(O0(Vi,n,e))<18||$a.some(t=>{let i=O0(t,n,e);return hs(n-t.at)<20&&i>-14&&i<7.5})||hs(n-(mn*2+Sr))<15&&hs(e)<11,Ih={posy:["posy","#ff7fb8","#ffd23f","#fff4ea","#a987ee","#ff8f5a","#6fb2f5"],spike:["posy","#8a6fe8","#e85fa6","#5a9df0","#f7f0ff"]};function Av(n,e,t){to(3);let i=new It;n.add(i);let s={baked:!0,snowy:!0},r={...s,stiff:!0},o={lump:.5,freq:.24,...s},l={ground:Mt({ground:!0,lump:.5,...r}),floor:Mt({ground:!0,tracks:!0,lump:.5,...r}),stuff:Mt({...o,high:!0}),stiff:Mt({...o,stiff:!0}),back:Mt({backdrop:!0,round:!0,lump:.6,freq:.03,haze:.14,...r}),shade:ii(t,.6,!0),melt:[0,1,2,3].map(z=>Mt({...o,high:z<3,stiff:z>2,melt:[0,1,1]}))};l.dots=l.stiff,l.floor.uniforms.uTint=l.ground.uniforms.uTint;let a=Mt({ground:!0,lump:.4,...r}),u=[],g=[],m=qn("#3f97cc"),h=qn("#7cc3e6"),y={},w=[],A=(z,k)=>e[z+k]||e[z+"Far"]||e[z];for(let z of["posy","spike","sheep","graze","doze","cow","cowGraze","fence","bale","pine","homestead","turbine","gum1","gum2","gum3","rock1","snowman"])for(let k of["","Far","Dot",...Ih[z]?["Low"]:[]]){let q=Ih[z],ee=A(z,k);y[z+k]=q?q.slice(1).map(X=>Mr(ee,q[0],X)):[ee]}let f=["turbine","homestead","rock1","bale","fence"],d=[...Array.from({length:mn/Bt},(z,k)=>({k,base:k*Bt,split:!1})),...Array.from({length:14},(z,k)=>({k:k%8,base:180+k*Bt,split:!0}))];for(let{k:z,base:k,split:q}of d){xt.on=q;let ee=k+(q?7e3:0),X=Qi(5100+ee*13),x=Qi(2300+ee*7),oe=[],ue=[],ye=[],te=[],Ge=[],Qe=[],Ke=q?[-1,1]:[0],zt=(be,le)=>{let c=q?Gn(be):0;return z0(hs(le+c),hs(le-c))},wt=(be,le)=>B0(be,le)||!q&&B0(be+mn*2,le),mt=(be,le,c,N,C,j=0,he=0,de={})=>{let ve=oi(le)+c,_e=-(le-k);return oe.push({n:be,v:he,x:ve,z:_e,s:N,r:C,tint:.95+X()*.08,room:j,away:zt(le,c)>21,...de}),Al[be]&&ue.push({name:be,x:ve,z:_e,s:N}),oe[oe.length-1]},Ct=(be,le,c)=>{for(let N=0;N<12;N++){let C=k+X()*Bt,j=Ke[Er(X()*Ke.length)],he=q?Gn(C):0,de=be+(le-be)*Math.pow(X(),1.25),ve=j?X()<.42?-j:j:X()<.5?-1:1,_e=j*he+ve*de;if(zt(C,_e)<be-.1||wt(C,_e))continue;let se=oi(C)+_e,Pe=-(C-k);if(!oe.some(re=>Ph(re.x-se,re.z-Pe)<c+re.room))return{run:C,u:_e,e:zt(C,_e)}}return null};for(let be of Ke)for(let le of[-1,1])for(let c=0;c<10;c++){let N=k+(c+.5)*6,C=he=>oi(he)+be*(q?Gn(he):0)+le*12.3,j=C(N)-oi(N);zt(N,j)<12||wt(N,j)||oe.push({n:"fence",v:0,x:C(N),z:-(N-k),s:1,r:Math.atan2(1,(C(N+3)-C(N-3))/6),tint:.94+X()*.1,room:1.4,away:!1,drape:!0})}let qe=q?[...k>=300&&k<840?[[-1,27+6*X(),1.15]]:[],[z%2?1:-1,56+6*X(),1.5]]:[[z%2?1:-1,55+7*X(),1.5],...z%3===1?[[z%2?-1:1,60,1.35]]:[]];for(let[be,le,c]of qe){let N=k+12+X()*36,C=be*((q?Gn(N):0)+le);if(wt(N,C))continue;let j=-be*.25+(X()-.5)*.5,he=mt("turbine",N,C,c,j,5*c);he.away=le>40,w.push({c:u.length,x:he.x,y:zr(N,C)+15*c,z:he.z,s:c,yaw:j,turn:X()*la,pace:.8+X()*.4})}if(k===600&&q){mt("homestead",622,2,1.5,.4,13);for(let[be,le]of[[606,-6],[602,4],[640,9],[643,-2]])mt("pine",be,le,1+.2*X(),X()*6,2.4)}!q&&z===5&&mt("homestead",k+30,-33,1.4,.5,13);for(let be=0;be<5;be++){let le=Ct(16,52,3.4);le&&mt("gum"+(1+Er(X()*3)),le.run,le.u,.95+X()*.45,(X()-.5)*1.2,2.4)}if(x()<.7){let be=Ct(24,46,5);if(be)for(let le=-2;le<=2;le++){let c=be.run+le*4.4,N=be.u+le*1.1;c>k&&c<k+Bt&&zt(c,N)>17&&!wt(c,N)&&mt("pine",c,N,.85+X()*.3,X()*6,1.8)}}for(let be=0;be<4;be++){let le=Ct(15.5,40,3.2);if(!le)continue;let c=3+Er(X()*4);for(let N=0;N<c;N++){let C=N*2.4+be,j=1.5+.9*N**.7,he=le.run+j*Zc(C),de=le.u+j*Ro(C);he<k+.5||he>k+Bt-.5||zt(he,de)<14||wt(he,de)||mt(["graze","sheep","graze","doze"][Er(X()*4)],he,de,.95+X()*.25,X()*la,.6)}}if(q?z%2===0||z===5:z%3!==2){let be=Ct(18,34,5);if(be)for(let le=0,c=2+Er(x()*3);le<c;le++){let N=le*2.1+x(),C=le?3.4+x():0,j=be.run+C*Zc(N),he=be.u+C*Ro(N);j<k+2||j>k+Bt-2||zt(j,he)<15.5||wt(j,he)||mt(le%2?"cowGraze":"cow",j,he,1+x()*.15,x()*la,1.8,0,{away:!0})}}if(x()<.6){let be=Ct(15.5,30,3);if(be)for(let le=0;le<3;le++)mt("bale",be.run+le*2.3,be.u+.5*Ro(le*2),1,.3+le*.2,1.1)}let Le=(be,le,c,N,C,j,he,de)=>{for(let ve=0;ve<C;ve++){let _e=c+(X()+X()-1)*he,se=N+(X()+X()-1)*j,Pe=zt(_e,se);_e<k+.3||_e>k+Bt-.3||Pe<9.7||hs(Pe-12.3)<.75||wt(_e,se)||mt(be,_e,se,.62+X()*.5,X()*la,de,le,{away:Pe>21?2:Pe>14?1:0})}};for(let be of Ke)for(let le of[-1,1])for(let c=0;c<(q?3:4);c++){let N=k+(c+.2+.6*X())*Bt/(q?3:4),C=X()<.62?"posy":"spike";Le(C,Er(X()*y[C].length),N,be*(q?Gn(N):0)+le*10.6,5,1,5.5,0)}for(let be=0;be<(q?9:7);be++){let le=Ct(16,46,1.4),c=X()<.7?"posy":"spike";le&&Le(c,Er(X()*y[c].length),le.run,le.u,8,3.6,3.6,0)}for(let be=0;be<2;be++){let le=Ct(14.5,34,2);le&&mt("rock1",le.run,le.u,1+X(),X()*6,1)}for(let be of Ke)for(let le=0;le<12;le++){let c=k+X()*Bt,N=be*(q?Gn(c):0)+(X()<.5?-1:1)*(Kn+.5+X()*X()*4),C=.13+X()*.2;zt(c,N)<Kn+.4||oe.push({n:"crumb",c:[[222,204,176],[178,158,134],[240,228,206]][Er(X()*3)],x:oi(c)+N,y:C*.25,z:-(c-k),s:C,r:X()*6,room:0})}if(q?z%3===1:z%4===1){let be=Ct(10.2,11,1.2)||Ct(14,17,1.2);if(be){let le=oi(be.run)+be.u,c=q?Math.sign(be.u)||1:0,N=be.u-c*(q?Gn(be.run):0);Qe.push({m:e.snowman,x:le,y:zr(be.run,be.u),z:-(be.run-k),s:1.05,r:-Math.sign(N)*.5}),oe.push({x:le,z:-(be.run-k),room:2})}}for(let be=0;be<16;be++){let le=k+x()*Bt,c=1.8+x()*x()*5,N=Ke[Er(x()*Ke.length)],C=N*(q?Gn(le):0)+(x()<.5?-1:1)*(11+c+x()*38);if(zt(le,C)<10+c||le-k<c||k+Bt-le<c)continue;let j=Cg[Er(x()*5)],he={x:oi(le)+C,z:-(le-k),s:c,r:x()*6};[te,Ge].forEach((de,ve)=>de.push(Ag({...he,m:Ao(ee+be+40,j,.14/c,j,!!ve)},k)))}for(let be of Ke)for(let le=0;le<4;le++){let c=k+(le+.2+x()*.6)*Bt/4,N=.7+x()*.8,C=(x()-.5)*6.8,j=be*(q?Gn(c):0)+C;wt(c,j)||q&&Gn(c)<9||ye.push(Ag({m:Ao(ee+le+900+be*9,m,.06/N,h),x:oi(c)+j,z:-(c-k),s:N,r:x()*6},k))}{let be=Qi(900+ee*3);for(let le=0,c=0;le<90&&c<2;le++){let N=k+5+be()*(Bt-10),C=Ke[Er(be()*Ke.length)],j=C*(q?Gn(N):0)+(C?be()<.25?-C:C:be()<.5?-1:1)*(15.6+be()*3.4),he=oi(N)+j,de=-(N-k),ve=Math.sign(j-C*(q?Gn(N):0));if(!(zt(N,j)<15.4||wt(N,j)||oe.some(_e=>_e.n!=="crumb"&&_e.n!=="fence"&&(Ph(_e.x-he,_e.z-de)<2.9+_e.room||Ph(_e.x-he-ve*3.3,_e.z-de+.4)<1.6+_e.room)))){c++;for(let _e of q?[N]:[N,N+mn*2])(q||_e>25&&_e<205||_e>1045&&_e<1100)&&Lg.push({at:_e,u:j,split:q})}}}let Ne=new It,st=b3(k,q).map(be=>{let le=new St(be,l.floor);return le.renderOrder=-7,le}),Be=te.length?[te,Ge].map(be=>D0(Ui(be))):null,Me=({x:be,z:le,y:c=0})=>c+zr(k-le,be-oi(k-le))-.03,He=({n:be,c:le,v:c,away:N,room:C,drape:j,...he},de)=>{let ve=le?{...A(be,de&&"Far"),col:A(be,de&&"Far").col.map((_e,se)=>(se&3)===3?_e:le[se&3])}:y[be+(de||(N?Ih[be]&&N<2?"Low":"Far":""))][c];return j?{...Ag({...he,m:ve},k),key:he.z,foot:1e6}:{...he,m:ve,y:Me(he),foot:f.includes(be)?1e6:Me(he)-(he.y||0)+.03}},Q=["","Far","Dot"].map((be,le)=>{let c=new It;if(c.add(st[le]),c.children[0].renderOrder=-7,Be){let N=new St(Be[le?1:0],l.floor);N.renderOrder=-6.8,c.add(N)}return Ne.add(c),c}),H=be=>be.x<oi(k-be.z),Ye=(q?[0,1,2,3]:[0,1]).map(be=>{let le=oe.filter(c=>c.n&&-c.z>=Bt/2==!!(be&1)&&(!q||H(c)===be<2));return["","Far","Dot"].map(c=>{let N=new St(L0(le.filter((C,j)=>c!=="Dot"||C.n!=="crumb"&&!(Ih[C.n]&&j%2)).map(C=>He(c==="Dot"&&Ih[C.n]?{...C,s:C.s*1.3}:C,c))),l.stuff);return Ne.add(N),N})}),ct=new St(S3(ue,k),l.shade);ct.renderOrder=-4,Ne.add(ct);let Je=new St(Xt(Ui(ye)),a);Je.renderOrder=-5,Je.visible=!1,Ne.add(Je);let ie=Qe.length?new St(Xt(Ui(Qe)),l.stiff):null;ie&&(ie.visible=!1,Ne.add(ie)),i.add(Ne),u.push({g:Ne,detail:Q,halves:Ye,pool:Je,snow:ie,run:q?k:void 0,base:k})}to(0),xt.on=!1;let v=[["rotor",6],["rotorFar",14],["rotorDot",26]].map(([z,k])=>{let q=new Ki(Xt(e[z]),Mt({lump:.5,freq:.24,baked:!0,stiff:!0}),k);return q.frustumCulled=!1,i.add(q),q}),S=new Dn,b=new Dn,T=new Dn,M=new fe,p=Qi(27),E=new It;for(let z=0;z<11;z++){let k=z/11*la+p()*.2-.2,q=1.55+p()*.5,ee=new St(Xt(e[z%2?"down1":"down2"]),l.back);ee.position.set(Ro(k)*268,-6,-Zc(k)*268),ee.rotation.y=-k,ee.scale.setScalar(q),ee.renderOrder=-9,E.add(ee)}let D=[];for(let z=0;z<12;z++){let k=z/12*la+p()*.3,q=(z%3?40:62)+p()*22;D.push({m:e[z%2?"cloud1":"cloud2"],x:Ro(k)*285,y:q,z:-Zc(k)*285,s:1.4+p()*1.1,r:-k})}let R=new St(Xt(Ui(D)),Mt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.16,stiff:!0}));R.frustumCulled=!1,R.renderOrder=-8.9;let P=Pl(H0,l.ground);i.add(E,R,P);let I=Ah({root:i,under:{at(z,k){let q=0,ee=0,X=z;if(xt.on){X=z+xt.shift,ee=Gn(X);let oe=xt.m*ee+k;q=oe<0?-1:1,k=oe-q*ee,ee<Dh&&k*q<-ee&&(k=-q*ee)}let x=hs(k);return x>Dh+.5?0:Ig(x>3.4?k-$c(X,k<0?1:2):k)[0]}},mats:l,chunks:u,pools:g,back:E,clouds:R,plain:P,at:(z,k,q,ee)=>{if(!xt.on)return z.run===void 0?ee:999;let X=k+xt.shift,x=oe=>q?X-oe-Bt:oe-X;if(z.run!==void 0)return x(z.run);for(let oe of[-1,0,2,3]){let ue=z.base+oe*mn;if(ue>=180&&ue<1020)continue;let ye=x(ue);if(ye>-150&&ye<345)return ye}return 999},snug:!0,aside:(z,k)=>z.run!==void 0&&k<2!=xt.m<0&&Gn(z.run+(k&1?45:15))>9,bands:[21,23,54,57],height:z=>z.y-Os(z.x,z.z),seen:fv,lod:[318,-70,-330]}),F=0,V=.7,B=!1,K=!1;return{...I,windy(z){V=.7+2.1*z},snowy(z){B=z;for(let k of u)k.snow&&(k.snow.visible=K||z)},update(z,k,q,ee,X){I.update(z,k,q,ee,X);let x=[0,0,0],oe=z0(.1,Nh(0,q-F));F=q;for(let ue of u)if(ue.g.visible){let ye=hs(ue.g.position.z-Bt/2+z);for(let te of ue.detail)te.children[0].renderOrder=-7-ye*4e-4,te.children[1]&&te.children[1].renderOrder<-6&&(te.children[1].renderOrder=-6.8-ye*4e-4)}for(let ue of w){ue.turn-=oe*V*ue.pace;let ye=u[ue.c];if(!ye.g.visible)continue;let te=ue.z+ye.g.position.z,Ge=Ph(ue.x-k.x,te-k.z),Qe=Ge>130?2:Ge>50?1:0,Ke=v[Qe];x[Qe]>=[6,14,26][Qe]||(S.makeTranslation(ue.x,ue.y,te).multiply(b.makeRotationY(ue.yaw)).multiply(T.makeRotationZ(ue.turn)).scale(M.setScalar(ue.s)),S.multiply(T.makeTranslation(0,0,2.6)),Ke.setMatrixAt(x[Qe]++,S))}v.forEach((ue,ye)=>{ue.count=K?1:x[ye],ue.instanceMatrix.needsUpdate=!0})},showAll(z){K=z,I.showAll(z);for(let k of v)k.count=1,k.visible=!0;for(let k of u)k.snow&&(k.snow.visible=z||B)}}}var{PI:Co}=Math,ua=(n,e,t,i,s=1,r="wheelRoad",o)=>[[-n,e,i,s,r,1,o],[n,e,i,s,r,1,o],[-n,t,i,s,r,0,o],[n,t,i,s,r,0,o]],io=[{id:"ute",name:"The ute",cut:0,engine:"ute",voice:"toot"},{id:"wagon",name:"A four-wheel drive",coat:["wagonBody"],like:"teal",mate:[-.34,2.36,.95],driver:[.44,.72,-.42],small:.8,dim:!0,wheels:ua(.92,-1.62,1.42,.52,1,"wheel"),cut:.02,shade:5.4,tall:.55,engine:"ute",voice:"toot",perch:[0,null,-2.1],toys:{surf:[.46,2.73,.45],duck:[0,null,-1.95],teddy:[0,1.12,-2.94],horns:[0,1.52,-2.86],cat:[-.14,null,-.46,{turn:Co/2,size:.85,level:!0,sink:.05}],sunnies:[0,1.74,-1.3,{tip:.12}],dog:[-.4,null,1.72],flag:[-.84,2.48,-.9],pinwheel:[.84,2.48,-.58],balloons:[-.84,2.48,2.08],rockets:[1.3,1.15,0],flowers:{y:1.3,side:[-.72,-.05,.62,1.3,1.98],back:[[.44,1.3],[.74,1.3],[-.74,1.3]],size:.85}}},{id:"taxi",name:"A taxi",coat:["taxiBody"],like:"yellow",mate:[-.4,1.3,.78],driver:[.42,.42,-.02],small:.8,dim:!0,wheels:ua(.88,-1.62,1.52,.46),cut:.28,shade:5,tall:0,engine:"car",voice:"beep",perch:[0,null,-1.9],toys:{surf:[.6,2.16,.55,{tip:.2}],duck:[-.46,null,-1.78],teddy:[0,.98,-2.7],horns:[0,1.1,-2.44],cat:[.52,null,-1.62],sunnies:[0,1.55,-.98,{tip:.15}],dog:[.3,null,2.28],flag:[-.78,1.93,-.18],pinwheel:[.88,1.06,2.56],balloons:[-.88,1.06,2.36],rockets:[1.28,.74,-.04],flowers:{y:1,side:[-.74,-.08,.58],top:[[-.55,2.44],[-.1,2.62],[.62,2.62]],size:.8}}},{id:"limo",name:"A limousine",zoom:1.08,coat:["limoBody"],like:"white",mate:[-.36,1.3,1.45],driver:[.42,.42,-.92],small:.8,dim:!0,wheels:ua(.88,-2.52,2.42,.46),cut:.3,shade:6.2,tall:.25,engine:"car",voice:"posh",perch:[0,null,-2.6],toys:{surf:[.44,.85,{}],duck:[0,null,-2.72],teddy:[0,.98,-3.58],horns:[0,1.12,-3.34],cat:[-.36,null,-.42],sunnies:[0,1.55,-1.88,{tip:.15}],dog:[.42,null,3.04],flag:[-.78,1.93,-1.08],pinwheel:[.78,1.93,-1.08],balloons:[-.88,1.06,3.22],rockets:[1.28,.74,-.05],flowers:{y:.98,side:[-1.5,-.75,0,.75,1.5],top:[[-.55,3.3],[-.1,3.32],[.35,3.3]],size:.8}}},{id:"bus",name:"A school bus",zoom:1.1,coat:["busBlue"],like:"blue",mate:[-.3,2.5,.55],driver:[.5,.98,-1.95],small:.8,dim:!0,wheels:ua(.9,-1.85,1.85,.5),cut:.1,shade:6,tall:.75,engine:"bus",voice:"bus",perch:[0,null,-1.9],toys:{surf:[.46,.4,{}],duck:[.36,null,-2.18],teddy:[0,.78,-3.18],horns:[0,2.5,-2.9],cat:[-.46,null,-1.36],sunnies:[0,1.8,-3.12,{size:1.05}],dog:[.4,null,2.42],flag:[-.92,2.54,-.95],pinwheel:[.92,2.54,-.6],balloons:[-.92,2.54,1.9],rockets:[1.36,.92,0],flowers:{y:1.06,side:[-.9,-.3,.3,.9,2.76],back:[[.02,1.14],[.44,1.14]],size:.9}}},{id:"van",name:"A post van",coat:["vanRed"],like:"red",mate:[-.38,1.46,.92],driver:[.42,.62,-.42],small:.8,dim:!0,wheels:ua(.84,-1.42,1.38,.44),cut:.24,shade:5,tall:.2,engine:"van",voice:"ding",perch:[0,null,-1.75],toys:{surf:[.52,1.62,2.32,{tip:Co/2-.04,size:.82}],duck:[.34,null,-.44,{size:.8}],teddy:[0,.86,-2.3,{size:.85}],horns:[0,1.1,-2.1,{size:.8}],cat:[-.36,null,-.3,{size:.85}],sunnies:[0,1.74,-1.2,{size:.9}],dog:[-.4,null,1.76,{size:.8}],flag:[-.8,2.24,.24],pinwheel:[.8,2.24,.66],balloons:[-.84,2.2,1.7],rockets:[1.28,.86,-.1],flowers:{y:.92,side:[-.7,-.16,.38],back:[[-.4,1.1],[.36,1.1]],size:.8}}},{id:"fire",name:"A fire engine",zoom:1.12,coat:["engineRed"],like:"red",mate:[-.42,2.04,.62],driver:[.5,.98,-1.98],small:.8,dim:!0,wheels:ua(.92,-1.9,1.75,.54,1.1),cut:-.92,shade:6,tall:.75,engine:"truck",voice:"siren",perch:[0,null,-1.5],toys:{surf:[0,-1.42,{turn:Co/2,size:.9}],duck:[0,null,-2.4,{size:.8}],teddy:[0,.72,-3.12],horns:[0,2.44,-2.76],cat:[-.42,null,1.86],sunnies:[0,1.8,-3.06,{size:1}],dog:[-.42,null,2.4,{size:.9}],flag:[-.98,2.4,-.4],pinwheel:[.98,2.4,-.4],balloons:[-.98,2.4,2.6],rockets:[1.28,1.86,.9],flowers:{y:1.36,wave:0,side:[-1.16,.94,1.38,1.82],back:[[-.62,.86],[.02,.86]],size:.85}}},{id:"ambo",name:"An ambulance",zoom:1.06,coat:["amboWhite"],like:"white",mate:[-.38,1.64,1.05],driver:[.42,.74,-.72],small:.8,dim:!0,wheels:ua(.9,-1.72,1.66,.48),cut:.16,shade:5.6,tall:.4,engine:"car",voice:"yelp",perch:[0,null,-2.1],toys:{surf:[.5,.9,{}],duck:[.36,null,-2.06,{size:.8}],teddy:[0,.8,-2.78],horns:[0,1.2,-2.48],cat:[-.36,null,.04,{size:.78}],sunnies:[0,1.88,-1.46,{size:.95}],dog:[-.42,null,2.02,{size:.85}],flag:[-.92,2.46,.26],pinwheel:[.92,2.46,-.3],balloons:[-.92,2.46,2.1],rockets:[1.36,.92,-.1],flowers:{y:1,side:[-.86,-.28,.3,.88],back:[[-.5,1.48],[0,1.48],[.5,1.48]],size:.8}}},{id:"racer",name:"A racing car",coat:["raceGreen"],like:"green",mate:[0,1.01,1.28],driver:[0,.4,-.16],small:.8,wheels:[[-1.02,-1.72,.46,1.6,"wheelRoad",1],[1.02,-1.72,.46,1.6,"wheelRoad",1],[-1.02,1.55,.54,2,"wheelRoad",0],[1.02,1.55,.54,2,"wheelRoad",0]],cut:.58,shade:5.2,tall:0,engine:"racer",voice:"vroom",perch:[0,null,-1.5],toys:{surf:[.6,.1,{size:.8}],duck:[0,null,-1.7,{size:.55}],teddy:[0,.62,-2.62,{size:.7}],horns:[0,.78,-1.98,{size:.55}],cat:[-.62,null,.16,{size:.6}],sunnies:[0,.98,-.92,{size:.5}],dog:[0,null,2.3,{size:.7}],flag:[-.83,1.52,2.2],pinwheel:[.83,1.52,2.2],balloons:[-.83,1.52,2.56],rockets:[1.1,.62,.3,{size:.8}],flowers:{y:.62,wave:0,side:[-.3,.2,.7],top:[[-.22,.78],[.22,.78],[-.6,-2.58],[.6,-2.58]],size:.7}}},{id:"monster",name:"A monster truck",zoom:1.12,coat:["monsterPurple"],like:"purple",mate:[-.36,1.7,1.46],driver:[.42,1.3,-.04],small:.8,dim:!0,wheels:ua(1.02,-1.55,1.5,.92,1.2,"wheel","monsterLime"),rims:[166,220,44],cut:.74,shade:6,tall:.75,engine:"monster",voice:"roar",perch:[0,null,-1.6],toys:{surf:[.5,2.86,2,{tip:Co/2-.1,size:.88}],duck:[0,null,-1.74,{size:.85}],teddy:[0,1.56,-2.56],horns:[0,2.86,-.42],cat:[-.26,null,.2,{size:.8}],sunnies:[0,2.4,-.9,{size:.95}],dog:[.4,1.68,1.36,{size:.85}],flag:[-.92,2.02,1],pinwheel:[.92,2.02,1],balloons:[-.9,2.02,2.1],rockets:[1.2,2.18,.1],flowers:{y:1.86,side:[-.5,.05,.6,1.15],back:[[-.4,1.8],[0,1.8],[.4,1.8]],size:.9}}},{id:"dodgem",name:"A dodgem car",coat:["dodgemPink"],like:"pink",mate:[-.42,1.18,1.1],driver:[.38,.52,.22],small:.9,legs:"sit",wheels:[],cut:.72,shade:4.6,tall:0,engine:"dodgem",voice:"boing",loose:1,perch:[0,null,-1.1],toys:{surf:[.4,1.62,1.64,{tip:Co/2-.1,size:.8}],duck:[.4,null,-1.1,{size:.7}],teddy:[0,.72,-1.92,{size:.85}],horns:[0,1.02,-1.52,{size:.75}],cat:[-.36,null,-1.02,{size:.7}],sunnies:[0,1.12,-1.28,{size:.7}],dog:[.44,null,1.12,{size:.75}],flag:[-.62,1.52,1.46],pinwheel:[.86,.88,.66,{size:.9}],balloons:[-.62,1.5,1.46],rockets:[1.4,.66,.5,{size:.85}],flowers:{y:.46,wave:0,side:[-1,-.4,.2,.8],back:[[-.5,.46],[0,.46],[.5,.46]],size:.8}}},{id:"quad",name:"A quad bike",coat:["quadBlue"],like:"blue",mate:[0,1.26,1.16],driver:[0,.98,.1],small:.92,legs:"ride",wheels:[[-.8,-1.02,.46,1.45,"wheel",1],[.8,-1.02,.46,1.45,"wheel",1],[-.8,1.02,.48,1.6,"wheel",0],[.8,1.02,.48,1.6,"wheel",0]],cut:.62,shade:4.4,tall:0,engine:"quad",voice:"rev",bank:1.2,perch:[0,null,-1.1],toys:{surf:[0,.1,{side:1,y:1.24,size:.8,flat:!0,out:.1}],duck:[0,1.3,-1.12,{size:.6}],teddy:[0,1.02,-1.66,{size:.7}],horns:[0,1.52,-.6,{size:.5}],cat:[-.3,1.3,-1.1,{size:.55}],sunnies:[0,1.1,-1.46,{size:.55}],dog:[.32,1.28,-1.1,{size:.5}],flag:[.56,1.6,1.6],pinwheel:[-.56,1.5,-.34,{size:.7}],balloons:[-.56,1.6,1.6],rockets:[.82,1.3,1.12,{size:.62}],flowers:{y:.98,wave:0,side:[-1.2,-.8,.8,1.2],back:[[-.2,1],[.2,1]],size:.75}}},{id:"bike",name:"A motorbike",coat:["postRed"],like:"red",mate:[0,1.12,.98],driver:[0,1,-.02],small:.92,legs:"ride",wheels:[[0,-1.42,.52,1,"wheelBike",1],[0,1.18,.52,1,"wheelBike",0]],cut:.52,shade:4.2,tall:0,engine:"bike",voice:"meep",bank:4.5,perch:[0,null,-1.5],toys:{surf:[0,.52,{side:1,y:1.2,size:.8,flat:!0,out:.12}],duck:[0,1.32,-.8,{size:.5}],teddy:[0,1.36,1.47,{turn:Co,size:.7}],horns:[0,1.44,-1.16,{size:.5}],cat:[-.366,null,1,{size:.45,level:!0,sink:.08}],sunnies:[0,1.28,-1.32,{size:.42}],dog:[0,1.16,-1.62,{size:.6}],flag:[.42,1.55,1.42],pinwheel:[-.56,1.4,-.68,{size:.7}],balloons:[-.42,1.55,1.42],rockets:[.36,.66,1.18,{size:.65}],flowers:{y:1.34,wave:0,side:[.75,1.23],back:[[-.27,1.34],[.27,1.34]],size:.75}}},{id:"tractor",name:"A tractor",coat:["farmRed"],like:"red",mate:[-.36,.98,2.26],driver:[0,1.18,.52],small:.9,legs:"sit",wheels:[[-.72,-1.72,.52,.9,"wheel",1,"cream"],[.72,-1.72,.52,.9,"wheel",1,"cream"],[-.98,.62,.98,1.35,"wheel",0,"cream"],[.98,.62,.98,1.35,"wheel",0,"cream"]],cut:-.3,shade:5.2,tall:.2,engine:"tractor",voice:"putt",perch:[0,null,-1.5],toys:{surf:[.6,2.2,1.4,{tip:Co/2-.36,size:.85}],duck:[0,null,-1.5,{size:.75}],teddy:[0,1.06,-2.44,{size:.8}],horns:[0,1.74,-2.12,{size:.8}],cat:[-.08,null,-.86,{size:.85}],sunnies:[0,1.44,-2.42,{size:.72}],dog:[.42,null,2.42],flag:[-.54,2.74,1.12],pinwheel:[-.96,1.22,1.96],balloons:[-.9,1.22,2.82],rockets:[.7,1.34,-.95,{size:.9}],flowers:{y:1.2,wave:0,side:[1.9,2.3,2.7],back:[[-.6,.92],[0,.92],[.6,.92]],size:.8}}},{id:"dumper",name:"A dump truck",coat:["dumpYellow"],like:"yellow",mate:[-.38,2.1,1.1],driver:[.62,1.52,-1.35],small:.82,dim:!0,wheels:ua(.94,-1.45,1.35,.8,1.35,"wheel","dumpYellow"),cut:-.55,shade:5.6,tall:.6,rims:[242,167,19],engine:"truck",voice:"airhorn",perch:[-.44,null,-1.6],toys:{surf:[.62,.8,{}],duck:[.6,3.02,-1.1,{size:.8}],teddy:[0,1.1,-2.56],horns:[0,1.52,-2.36],cat:[-.46,null,-1.55],sunnies:[.6,2.42,-2.04,{size:.55}],dog:[-.36,null,2.02],flag:[1.16,2.68,-.7],pinwheel:[-1.16,2.68,-.7],balloons:[-1.16,2.66,2.4],rockets:[1.44,1.88,.7],flowers:{y:2.4,side:[-.22,.42,1.08,1.72],size:.95}}},{id:"digger",name:"An excavator",nose:1.9,coat:["digOrange"],like:"teal",mate:[-.4,1.86,.88],driver:[-.5,1.02,-.42],small:.8,dim:!0,wheels:[],cut:.3,shade:5.6,tall:.45,engine:"truck",voice:"backing",perch:[-.5,null,-.6],toys:{surf:[0,1.46,{turn:Co/2}],duck:[.44,null,-.12,{size:.65}],teddy:[-.5,1.24,-1.28,{size:.75}],horns:[-.5,2.5,-1,{size:.6}],cat:[-.52,null,-.46,{turn:-Co/2,size:.72,level:!0}],sunnies:[-.5,1.92,-1.2,{size:.46}],dog:[.36,null,.66,{size:.85}],flag:[.92,2.04,.42],pinwheel:[.92,2.04,1.04],balloons:[-.9,2.4,-.8],rockets:[1.28,1.04,.9],flowers:{y:1.38,side:[.55,1,1.45],back:[[-.66,1.52],[-.16,1.62],[.8,1.56]],size:.95}}},{id:"hover",name:"A hovercraft",coat:["hoverRed"],like:"red",mate:[-.4,.82,.55],driver:[.42,.88,-.34],small:.9,legs:"sit",wheels:[],shade:5,tall:0,engine:"fan",voice:"whoosh",float:.1,slip:.35,bank:-.6,perch:[-.3,null,-1.5],toys:{surf:[-1.1,-.4,{}],duck:[-.32,null,-1.5,{size:.7}],teddy:[.86,.98,-2.3],horns:[0,1.06,-1.8],cat:[.48,null,.8],sunnies:[0,1.04,-2.46,{size:.8}],dog:[-.42,null,-.4],flag:[.98,.98,1.5],pinwheel:[.98,.98,-1.5],balloons:[-.98,.98,1.5],rockets:[1.44,.72,.5],flowers:{y:.86,wave:0,side:[-1.8,-.85,.2,1.3],back:[[-.5,.86],[0,.86],[.5,.86]],size:.9}}},{id:"ship",name:"A space ship",coat:["hull","hullPale"],like:"teal",mate:[0,1.48,1.1],driver:[0,.92,-.55],small:.9,wheels:[],shade:5.2,tall:.3,engine:"ship",voice:"zap",float:.42,bank:2.2,perch:[0,null,-1.5],toys:{surf:[0,2.06,{turn:Co/2}],duck:[-.92,null,.95,{size:.7}],teddy:[0,.95,-2.4,{size:.75}],horns:[0,1.3,-1.72,{size:.6}],cat:[.09,null,-1.56,{size:.72,level:!0,lean:.3}],sunnies:[0,1.1,-2.14,{size:.42}],dog:[0,null,.3,{size:.7}],flag:[.56,1.84,1.7],pinwheel:[-.92,1.16,.2],balloons:[-.56,1.84,1.7],rockets:[1.52,.55,.9,{size:.8}],flowers:{y:.7,wave:0,side:[.55,1,1.45],back:[[0,1.24],[-.34,.95],[.34,.95],[0,.66]],size:.85}}},{id:"cow",name:"A cow",coat:["hideWhite"],like:"white",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"moo",walks:!0,perch:[0,null,1.1],toys:{surf:[0,.34,{side:1,y:1.64,size:.8}],duck:[0,null,-1.44,{on:"head",size:.36}],teddy:[0,1.18,-1.12,{size:.8}],horns:[0,null,-.66,{on:"head",size:.6}],cat:[.05,null,-1.06,{on:"head",size:.45,level:!0,sink:.08,lean:.35}],sunnies:[0,.76,-1.2,{on:"head",size:.44}],dog:[0,null,1.26,{size:.7}],flag:[.46,null,.98,{size:.9}],pinwheel:[.4,null,1.5,{size:.8}],balloons:[-.42,null,1.42],rockets:[.83,1.24,.34,{size:.8,board:!0}],flowers:{y:1.52,side:[-.62,.02,.46,.9],back:[[-.3,1.5],[.3,1.5]],size:.8}}},{id:"bull",name:"A bucking bull",coat:["bullHide"],like:"red",mate:[0,2.04,.88],driver:[0,1.82,.02],small:.9,legs:"ride",wheels:[],shade:4.6,tall:.35,voice:"snort",walks:!0,perch:[0,null,1.2],toys:{surf:[0,.6,{side:1,y:1.6,size:.8}],duck:[0,null,-1.5,{on:"head",size:.36}],teddy:[0,1.16,-1.2,{size:.8}],horns:[0,.98,-.72,{on:"head",size:.55}],cat:[.05,null,-.8,{on:"head",size:.45,level:!0,sink:.08,lean:.35}],sunnies:[0,.6,-1.24,{on:"head",size:.46}],dog:[0,null,1.32,{size:.65}],flag:[.46,null,.98,{size:.9}],pinwheel:[.4,null,1.46,{size:.8}],balloons:[-.42,null,1.42],rockets:[.84,1.24,.46,{size:.8,board:!0}],flowers:{y:1.52,side:[.42,.78,1.1],back:[[-.3,1.5],[.3,1.5]],size:.8}}},{id:"unicorn",name:"A unicorn",coat:["horsey"],like:"white",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"neigh",walks:!0,perch:[0,null,1],toys:{surf:[0,.3,{side:1,y:1.66,size:.8}],duck:[0,null,-1.02,{on:"head",size:.34}],teddy:[0,1.22,-1.06,{size:.75}],horns:[0,1.3,-.52,{on:"head",size:.5}],cat:[.045,null,-.32,{on:"head",size:.37,level:!0,sink:.12}],sunnies:[0,1.04,-.78,{on:"head",size:.44}],dog:[.04,null,1.16,{size:.62}],flag:[.38,null,.92,{size:.9}],pinwheel:[.32,null,1.38,{size:.8}],balloons:[-.4,null,1.3],rockets:[.74,1.32,.26,{size:.76,board:!0}],flowers:{y:1.56,side:[-.52,.08,.5,.9],back:[[-.25,1.5],[.25,1.5]],size:.8}}},{id:"camel",name:"A camel",coat:["camelTan","camelLight","camelTuft"],like:"teal",mate:[0,2.12,1.02],driver:[0,1.8,-.72],small:.9,legs:"ride",wheels:[],shade:5,tall:.45,voice:"grumble",walks:!0,perch:[0,null,.2],toys:{surf:[0,.26,{side:1,y:1.78,size:.8}],duck:[0,null,-1.56,{on:"head",size:.34}],teddy:[0,1.32,-1.14,{size:.7}],horns:[0,2.36,-1.04,{size:.55}],cat:[.06,null,-1.1,{on:"head",size:.46,level:!0,sink:.34,lean:.12}],sunnies:[0,1.17,-1.4,{on:"head",size:.38}],dog:[0,null,.16,{size:.8}],flag:[.42,2,1.36,{size:.9}],pinwheel:[.44,1.7,1.62,{size:.8}],balloons:[-.5,2,1.62],rockets:[.8,1.36,.28,{size:.8,board:!0}],flowers:{y:1.68,side:[.62,1,1.36],size:.85}}},{id:"dino",name:"A dinosaur",zoom:1.12,coat:["dino","dinoDark"],like:"green",voice:"rumble",tall:1,walks:!0,toys:{surf:[0,.5,{side:1,y:2.88}],duck:[0,null,-1.5,{on:"head",size:.7}],teddy:[0,2.35,-1.15],horns:[0,.8,-.2,{on:"head",size:.95}],cat:[0,null,-.5,{on:"head",size:.55}],sunnies:[0,.42,-.95,{on:"head",size:.95}],dog:[0,null,1.98],flag:[.62,null,1.5],pinwheel:[-.62,null,1.5],balloons:[-.3,null,2.5],rockets:[null,1.6,.7],flowers:{y:2.02,side:[-.4,.2,.8,1.4],back:[],size:1}}}],Za=n=>io.find(e=>e.id===n)||io[0];var nu=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],zl=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],Hl=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],cr={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},Vl=Object.values(cr).filter(n=>n.m).map(n=>n.m),Rv=n=>Object.values(cr).find(e=>e.m===n)||{},Qc={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},Bl={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},eu={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},iu=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(n=>({...n,wear:n.wear||{hat:n.id,top:n.id,legs:n.id}})),Ng=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],Zs=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),Dg=n=>n[0]<<16|n[1]<<8|n[2],M3=(n,e)=>Zs(n).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function Ug(n){for(let h in n)if(h.startsWith("hat")){let y=n[h];if(!y.lit){y.lit=!0;for(let w=3;w<y.col.length;w+=4)y.col[w]=Math.max(y.col[w],118),y.nrm[w]=Math.sign(y.nrm[w]||1)*Math.max(Math.abs(y.nrm[w]),34)}}let e={},t=new Map,i=h=>e[h]||(e[h]=Xt(n[h])),s={},r=56,o=.76,l=h=>Math.floor((h/o+1)*r/2),a=h=>{if(s[h])return s[h];let{pos:y,idx:w}=n[h],A=s[h]=new Float32Array(r*r).fill(9);for(let f=0;f<w.length;f+=3){let[d,v,S]=[w[f]*3,w[f+1]*3,w[f+2]*3],b=(M,p)=>Math.hypot(y[M]-y[p],y[M+2]-y[p+2]),T=Math.min(24,Math.ceil(Math.max(b(d,v),b(v,S),b(S,d))/(o/r)));for(let M=0;M<=T;M++)for(let p=0;p<=T-M;p++){let E=M/T,D=p/T,R=1-E-D,P=l(y[d]*R+y[v]*E+y[S]*D),O=l(y[d+2]*R+y[v+2]*E+y[S+2]*D);P>=0&&O>=0&&P<r&&O<r&&(A[O*r+P]=Math.min(A[O*r+P],y[d+1]*R+y[v+1]*E+y[S+1]*D))}}return A},u={hatCap:[.455,.47,.34],hatPirate:[.44,.44,.28]},g=(h,y)=>{let w=`${h}<${y}`;if(e[w])return e[w];let A=n[h.slice(0,-3)],f=A.pos.slice(),[d,v,S]=u[y],b=h==="hairBunHat"?1:h==="hairMohawkHat"?.56:v;for(let T=0;T<f.length;T+=3){let M=f[T+1],p=Math.hypot(f[T],f[T+2]);if(!(M<=d))if(p<b){let E=Math.min(1,S/p);f[T]*=E,f[T+2]*=E,f[T+1]=Math.min(M,d+.05)}else f[T+1]=d+.09*Math.tanh((M-d)/.09)}return e[w]=Xt({...A,pos:f})},m=(h,y)=>{if(u[y])return g(h,y);let w=`${h}<${y}`;if(e[w])return e[w];let A=a(y),f=n[h].pos.slice();for(let d=0;d<f.length;d+=3){let v=l(f[d]*1.015),S=l(f[d+2]*1.015);if(v<0||S<0||v>=r||S>=r)continue;let b=9;for(let T=-1;T<2;T++)for(let M=-1;M<2;M++)v+T>=0&&S+M>=0&&v+T<r&&S+M<r&&(b=Math.min(b,A[(S+M)*r+v+T]));f[d+1]=Math.min(f[d+1],b-.012)}return e[w]=Xt({...n[h],pos:f})};return{has:h=>!!n[h],get(h,y,w){let A=y?Object.keys(y):[];if(!A.length)return i(h);let f=h+JSON.stringify(y)+(w||""),d=t.get(f);if(d)return d;let v=w?m(h,w):i(h),S=new Map(A.map(T=>[Dg(Zs(rr[T])),y[T]])),b=new Uint8Array(n[u[w]?h.slice(0,-3):h].col);for(let T=0;T<b.length;T+=4){let M=S.get(b[T]<<16|b[T+1]<<8|b[T+2]);M&&(b[T]=M[0],b[T+1]=M[1],b[T+2]=M[2])}return d=new Ni,d.setAttribute("position",v.attributes.position),d.setAttribute("nrm",v.attributes.nrm),d.setAttribute("col",new ri(b,4,!0)),d.setIndex(v.index),d.boundingSphere=v.boundingSphere,t.set(f,d),d}}}var Uh=(n,e)=>{let t={};for(let i in n.paint||{})t[i]=Zs(rr[n.paint[i]]);if(e)for(let i in n.dye||{})t[i]=M3(e,n.dye[i]);return t},V0=(n,e)=>{let t=cr[e.hat];return t&&t.m?n.get(t.m,Uh(t,Hl[e.dye])):null},E3=(n,e,t)=>{let i=Uh(n,e),s=(...o)=>{for(let l of o)if(i[l])return i[l]},r=s("navy","dino","skirt","robe")||Zs(rr[n.m==="legsPaws"?"dino":n.m==="legsSkirt"?"skirt":n.m==="legsRobe"?"robe":"navy"]);return{navy:r,cuff:n.bare?t:r,boot:s("boot")||(n.m==="legsPaws"?r:Zs(rr[n.m==="legsSkirt"?"shoe":"boot"]))}};function kh(n,e,{seated:t=!1}={}){let i=new It,s=new It,r=new It,o=new It,l=d=>{let v=new St(n.get("face"),e);return v.frustumCulled=!1,d.add(v),v},a=l(i);i.add(s);let u=l(s);s.add(r,o),r.position.y=.98;let g=l(r),m=l(r),h=l(r),y=l(o),w=[-1,1].map(d=>{let v=l(s);return v.position.set(d*.27,.9,0),v});a.visible=!t,m.scale.set(1.015,1,1.015);let A=null,f={astride(d){A=d,a.visible=!t||!!d},root:i,chest:s,head:r,legs:a,arms:w,back:o,hat:h,look:null,kind:null,wear(d,v){f.look=d;let S=Bl[d.top]||Bl.tee,b=eu[d.legs]||eu.pants,T=Hl[d.dye],M=Uh(S,T),p=Zs(nu[d.skin]);u.geometry=n.get(S.m,M),a.geometry=A?n.get(A==="sit"?"legsSit":"legsRide",E3(b,T,p)):n.get(b.m,b.bare?{...Uh(b,T),skin:p}:Uh(b,T));let[E,D]=S.arm,R=P=>M[P]||Zs(rr[P]);w.forEach(P=>{P.geometry=n.get("arm",{shirt:R(E),skin:D?R(D):p})}),g.geometry=n.get("face",{skin:p,cheek:p.map((P,O)=>Math.round(P*[.98,.76,.83][O]))}),f.kind=S.back||null,y.visible=!!S.back&&!t,y.visible&&(y.geometry=n.get("back"+S.back[0].toUpperCase()+S.back.slice(1),S.back==="cape"?{}:M),o.position.set(...qy[S.back])),f.setHat(v?null:V0(n,d),(cr[d.hat]||{}).over,(cr[d.hat]||{}).m)},air(d,v){if(!h.visible)return;let S=d>.02;if(h.position.y=.66*d+(S?.025*Math.sin(v*3)*d:0),h.rotation.set(.1*d,0,.1*d*Math.sin(v*2.1)),S===f.up)return;f.up=S;let b=Qc[f.look.hair],T=S?null:(cr[f.look.hat]||{}).over;m.visible=!!b&&T!=="all",m.visible&&(m.geometry=n.get(T==="top"?b+"Hat":b,{hair:Zs(zl[f.look.tint])},T==="top"&&cr[f.look.hat].m))},setHat(d,v,S){f.up=!1,h.visible=!!d,d&&(h.geometry=d);let b=Qc[f.look.hair],T=d?v:null;if(m.visible=!!b&&T!=="all",m.visible&&(m.geometry=n.get(T==="top"?b+"Hat":b,{hair:Zs(zl[f.look.tint])},T==="top"&&S)),t&&d&&f.open)h.scale.y=1,h.position.y=0;else if(t&&d){let M=d.boundingBox||(d.computeBoundingBox(),d.boundingBox),p=M.max.y>.76?.31/(M.max.y-.45):1;h.scale.y=p,h.position.y=.45*(1-p)}},sway(d,v){y.visible&&(f.kind==="cape"?o.rotation.set(-.02-v*.022-.05*Math.sin(d*9),0,.03*Math.sin(d*5)):f.kind!=="pack"?o.rotation.set(.05*Math.sin(d*7),.28*Math.sin(d*5),0):o.rotation.set(0,0,0))}};return f}var Tr=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(n=>({id:n})),Wl=100,Fh=20,Ks=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function tu(n,e,t,i,s=n.get(t)){let r=Dg(Zs(rr[i])),o=e[t].col,l=[],a=[],u=s.index.array;for(let g=0;g<u.length;g+=3){let m=u[g]*4;(Dg([o[m],o[m+1],o[m+2]])===r?l:a).push(u[g],u[g+1],u[g+2])}return[l,a].map(g=>{let m=new Ni;for(let h of["position","nrm","col"])m.setAttribute(h,s.attributes[h]);return m.setIndex(g),m})}function Cv(n,e){let[t,i]=tu(n,e,"uteFront","teal"),[s,r]=tu(n,e,"uteBack","tray");return{panels:t,front:i,tray:s,back:r}}function Iv(){let n=["teal","tray"].map(t=>{let i=Mt({lump:.45,freq:.36,paint:!0});return i.userData.own=Zs(rr[t]).map(s=>s/255),i}),e=t=>{let i=Ks.find(r=>r.id===t)||Ks[0],s=Zs(i.c).map(r=>r/255);n.forEach((r,o)=>{let l=o===1&&!i.kind,a=l?r.userData.own:s;r.uniforms.uTint.value.set(...a.map((u,g)=>(u/r.userData.own[g])**2)),r.uniforms.uKind.value=l?0:i.kind||0})};return e("teal"),{mats:n,set:e}}var Pv="outback-treasure-hunt",Lv=()=>4+Math.floor(Math.random()*3),kg=()=>11+Math.floor(Math.random()*2),_t={coins:0,owned:[],looks:Ng.map(n=>({...n})),ute:"teal",dry:4,mist:kg(),snow:3,car:"ute",paints:{},won:[],toys:[],bare:1,found:0,place:0,robot:0},ha=(n,e)=>Number.isInteger(n)&&n>=0&&n<e?n:0,T3=(n,e)=>{n=n&&typeof n=="object"?n:{};let t=(i,s)=>Object.prototype.hasOwnProperty.call(s,n[i])?n[i]:e[i];return{hat:t("hat",cr),hair:t("hair",Qc),top:t("top",Bl),legs:t("legs",eu),skin:ha(n.skin,nu.length),tint:ha(n.tint,zl.length),dye:n.dye===void 0?e.dye:ha(n.dye,Hl.length)}};try{let n=JSON.parse(localStorage.getItem(Pv));if(n&&typeof n=="object"){_t.coins=Number.isInteger(n.coins)&&n.coins>=0?Math.min(n.coins,Wl):0;let e=[...iu,...Ks].filter(i=>i.price).map(i=>i.id);_t.owned=Array.isArray(n.owned)?e.filter(i=>n.owned.includes(i)):[],_t.found=ha(n.found,4),_t.place=ha(n.place,_t.found+1),_t.robot=ha(n.robot,3),n.dry!==void 0&&(_t.dry=ha(n.dry,6)),Number.isInteger(n.mist)&&(_t.mist=ha(n.mist,13)),Number.isInteger(n.snow)&&(_t.snow=ha(n.snow,7)),io.some(i=>i.id===n.car)&&(_t.car=n.car);let t=i=>Array.isArray(i)?Tr.map(s=>s.id).filter(s=>i.includes(s)):[];if(_t.won=t(n.won),_t.toys=n.bare===1?t(n.toys).filter(i=>_t.won.includes(i)):[],_t.looks=Ng.map((i,s)=>T3(Array.isArray(n.looks)?n.looks[s]:null,i)),Ks.some(i=>i.id===n.ute&&(!i.price||_t.owned.includes(i.id)))&&(_t.ute=n.ute),n.paints&&typeof n.paints=="object")for(let{id:i}of io)i!=="ute"&&Ks.some(s=>s.id===n.paints[i]&&(!s.price||_t.owned.includes(s.id)))&&(_t.paints[i]=n.paints[i])}}catch{}var su=n=>n==="ute"?_t.ute:_t.paints[n]||"own",Dv=(n,e)=>{n==="ute"?_t.ute=e:e==="own"?delete _t.paints[n]:_t.paints[n]=e},W0=0,Gl=()=>{clearTimeout(W0),W0=0;try{localStorage.setItem(Pv,JSON.stringify(_t))}catch{}},Io=()=>{W0||(W0=setTimeout(Gl,1500))};addEventListener("pagehide",Gl);document.addEventListener("visibilitychange",()=>{document.hidden&&Gl()});var ga={};d2(ga,{ah:()=>Zg,baa:()=>Hs,beep:()=>t1,boing:()=>_s,bonk:()=>I3,buzz:()=>lu,chomp:()=>X0,choo:()=>Kg,chug:()=>Yg,clap:()=>$h,click:()=>Hr,clop:()=>o1,cow:()=>ql,crack:()=>N3,creak:()=>Yl,dig:()=>Hg,ding:()=>ru,drop:()=>Xg,drum:()=>Gg,flap:()=>U3,giggle:()=>Ar,gulp:()=>el,gust:()=>ep,hooray:()=>Po,hop:()=>$l,horn:()=>Jh,jets:()=>Vh,moo:()=>Wh,motor:()=>G0,munch:()=>Y0,nibble:()=>D3,oops:()=>Lo,pat:()=>k3,patter:()=>r1,pay:()=>Gh,pop:()=>cu,present:()=>qh,rain:()=>ou,ratchet:()=>e1,saw:()=>$0,scatter:()=>Bg,servo:()=>Vg,shears:()=>s1,shutter:()=>a1,skate:()=>i1,skid:()=>$g,sleep:()=>Og,snore:()=>Z0,snuffle:()=>tp,sparkle:()=>pa,splash:()=>au,squeak:()=>L3,squeal:()=>Jg,squelch:()=>Xl,step:()=>Wg,stomp:()=>n1,stretch:()=>jg,swipe:()=>da,swoosh:()=>K0,tend:()=>Fg,thud:()=>fs,thunder:()=>zg,toot:()=>J0,toss:()=>Xh,twang:()=>C3,unfold:()=>Q0,voice:()=>np,wake:()=>Br,whee:()=>ma,whistle:()=>Qg,wind:()=>uu,wink:()=>j0,yum:()=>Yh,zoom:()=>qg});var kt,Qs,Qa;function Br(){if(kt){kt.state==="suspended"&&kt.resume().catch(()=>{});return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{kt=new n({latencyHint:.05})}catch{kt=new n}Qs=kt.createGain(),Qs.gain.value=.5,Qs.connect(kt.destination);let e=kt.createOscillator(),t=kt.createOscillator(),i=kt.createBiquadFilter(),s=kt.createGain(),r=kt.createOscillator(),o=kt.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,i.type="lowpass",i.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(i),t.connect(i),i.connect(s),s.connect(Qs),e.start(),t.start(),r.start(),Qa={o1:e,o2:t,g:s,putt:r,pg:o,f:i}}var Nv={ute:[50,16,260,12,.075,.025],car:[62,20,230,19,.06,.012],bus:[38,9,210,9,.09,.03],truck:[33,8,240,8,.095,.034],tractor:[44,7,330,6.2,.08,.052],bike:[74,40,420,21,.055,.026],fan:[118,26,520,33,.04,.016],ship:[146,60,620,5,.03,.012],van:[66,20,300,15,.055,.02],racer:[104,96,640,36,.042,.01],quad:[68,34,400,18,.055,.028],monster:[30,12,300,7,.1,.046],dodgem:[88,40,560,44,.036,.018]};function G0(n,e,t="ute"){if(!kt)return;let i=kt.currentTime,[s,r,o,l,a,u]=Nv[t]||Nv.ute;Qa.g.gain.setTargetAtTime(n?a:0,i,.2),Qa.pg.gain.setTargetAtTime(n?u:0,i,.2),Qa.f.frequency.setTargetAtTime(o,i,.2),Qa.o1.frequency.setTargetAtTime(s+e*r,i,.12),Qa.o2.frequency.setTargetAtTime((s+e*r)*2,i,.12),Qa.putt.frequency.setTargetAtTime(l*(1+e*.42),i,.12)}var js={t:0,was:-1,stuck:0,again:0};function Fg(n){if(!kt||document.hidden||(js.t+=n)<.5)return js.again;let e=kt.state==="running"&&kt.currentTime>js.was;if(js.was=kt.currentTime,js.stuck=e?0:js.stuck+js.t,js.t=0,js.stuck>.9&&kt.state!=="running"&&kt.resume().catch(()=>{}),js.stuck>2.4){let t=kt;kt=Qs=Qa=zh=Ka=fa=ja=void 0,Bh=0,js.stuck=js.again<5?-2:-40,js.was=-1,js.again++,t.close().catch(()=>{}),Br()}return js.again}var Bh=0,A3=26,kv=n=>Bh<A3||n>.25,q0=n=>{Bh++,n.onended=()=>{Bh=Math.max(0,Bh-1)}};function Ze(n,e,t,i,s="sine",r=1){if(!kt||!kv(i))return;let o=kt.currentTime+e,l=kt.createOscillator(),a=kt.createGain();l.type=s,l.frequency.setValueAtTime(n,o),r!==1&&l.frequency.exponentialRampToValueAtTime(n*r,o+t),a.gain.setValueAtTime(1e-4,o),a.gain.exponentialRampToValueAtTime(i,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+t),l.connect(a),a.connect(Qs),l.start(o),l.stop(o+t+.02),q0(l)}var R3=[523,587,659,784,880,1047,1175,1319,1568,1760],ru=n=>{let e=R3[n%10];Ze(e,0,.12,.3,"triangle"),Ze(e*1.5,.07,.35,.28,"triangle"),Ze(e*3,.07,.25,.06)},da=()=>Ze(260,0,.12,.16,"sine",2.2),fs=()=>Ze(150,0,.12,.2,"sine",.6),Hr=()=>{Ze(420,0,.09,.3,"triangle",1.5),Ze(840,.06,.16,.2,"triangle")},Po=()=>[523,659,784,1047,784,1047,1319].forEach((n,e)=>{Ze(n,.18+e*.1,e===6?.6:.16,.24,"triangle"),Ze(n/2,.18+e*.1,.16,.12,"square")}),Og=n=>{kt&&(n?kt.suspend():kt.resume()).catch(()=>{})},zh,Ka,Hh=()=>{if(!zh){zh=kt.createBuffer(1,kt.sampleRate,kt.sampleRate);let e=zh.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let n=kt.createBufferSource();return n.buffer=zh,n.loop=!0,n};function ou(n){if(!kt||!Ka&&n<.01)return;if(!Ka){let i=Hh(),s=kt.createBiquadFilter(),r=kt.createBiquadFilter(),o=kt.createGain();r.type="highpass",r.frequency.value=260,s.type="lowpass",s.frequency.value=1500,s.Q.value=.2,o.gain.value=0,i.connect(r),r.connect(s),s.connect(o),o.connect(Qs),i.start(),Ka={g:o,v:0}}if(Math.abs(n-Ka.v)<.02&&(n>0||Ka.v===0))return;Ka.v=n;let e=Ka.g.gain,t=kt.currentTime;e.cancelScheduledValues(t),e.setTargetAtTime(n*.055,t,.4),n>0&&e.setTargetAtTime(n*.016,t+4,2.5)}function zg(n=1){if(!kt)return;let e=kt.currentTime,t=Hh(),i=kt.createBiquadFilter(),s=kt.createGain();t.playbackRate.value=.5,i.type="lowpass",i.frequency.setValueAtTime(260,e),i.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*n),e+r)),t.connect(i),i.connect(s),s.connect(Qs),t.start(e,Math.random()*.5),t.stop(e+3.4)}function vn(n,e,t,i,s,r=1){if(!kt||!kv(t))return;let o=kt.currentTime+n,l=Hh(),a=kt.createBiquadFilter(),u=kt.createGain();a.type="bandpass",a.Q.value=r,a.frequency.setValueAtTime(i,o),a.frequency.exponentialRampToValueAtTime(s,o+e),u.gain.setValueAtTime(1e-4,o),u.gain.exponentialRampToValueAtTime(t,o+.015),u.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(a),a.connect(u),u.connect(Qs),l.start(o,Math.random()*.5),l.stop(o+e+.02),q0(l)}var Oh=null;function Vh(n){if(!kt)return;let e=kt.currentTime;if(Oh&&(Oh.gain.cancelScheduledValues(e),Oh.gain.setTargetAtTime(1e-4,e,.12),Oh=null),!n)return;let t=Hh(),i=kt.createBiquadFilter(),s=kt.createGain();i.type="lowpass",i.Q.value=.8,i.frequency.setValueAtTime(300,e),i.frequency.exponentialRampToValueAtTime(1500,e+.5),i.frequency.exponentialRampToValueAtTime(420,e+n),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.3,e+.18),s.gain.setTargetAtTime(.17,e+.5,.4),s.gain.setTargetAtTime(1e-4,e+n-.3,.25),t.connect(i),i.connect(s),s.connect(Qs),t.start(e,Math.random()*.5),t.stop(e+n+1.4),q0(t),Oh=s,Ze(130,0,.7,.14,"sawtooth",2.6),Ze(392,.05,.5,.1,"triangle",2)}var au=()=>{vn(0,.7,.5,1800,500,.7),vn(.08,.5,.25,3500,1200,.8)},Wh=()=>{Ze(150,0,.55,.3,"sawtooth",.7),Ze(226,.02,.5,.14,"triangle",.7)},X0=()=>{vn(0,.12,.7,900,300,2),Ze(120,0,.14,.4,"triangle",.5),vn(.14,.08,.4,700,300,2)},Y0=()=>{for(let n=0;n<4;n++)vn(.45+n*.32,.12,.35,650,350,2)},$0=()=>{for(let n=0;n<6;n++)vn(n*.07,.07,.35,n%2?2600:1700,n%2?1800:2600,5)},Xl=()=>{vn(0,.25,.4,400,1500,3),Ze(180,.02,.2,.35,"sine",2.6),Ze(520,.2,.12,.25,"triangle",1.5)},Lo=()=>{Ze(440,0,.16,.22,"triangle",.8),Ze(330,.15,.3,.22,"triangle",.7)},Bg=n=>{for(let e=0;e<n;e++)Ze(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},Gh=n=>{for(let e=0;e<n;e++)Ze(1100-e*60,e*.11,.12,.2,"triangle");Ze(1320,n*.11+.05,.4,.25,"triangle"),Ze(1980,n*.11+.05,.35,.12)},Hg=()=>{vn(0,.28,.42,260,900,1.2),Ze(92,0,.18,.28,"sine",.6),vn(.34,.34,.2,1300,500,1)},Vg=n=>{Ze(n?150:210,0,.42,.05,"sawtooth",n?1.5:.66),vn(0,.4,.05,500,700,4)},Yl=()=>{Ze(190,0,.6,.12,"sawtooth",1.7),vn(0,.5,.12,500,900,6)},pa=()=>[1047,1319,1568,2093,2637,3136].forEach((n,e)=>Ze(n,.35+e*.07,.5,.13)),ma=()=>{Ze(300,0,1.1,.25,"triangle",4),Ze(303,0,1.1,.15,"sine",4)},Wg=n=>{Ze(n?74:86,0,.13,.42,"sine",.55),vn(0,.06,.1,420,200,1)},Gg=()=>{for(let n=0;n<11;n++)Ze(170+n*9,n*.085,.07,.1+n*.018,"triangle",.7)},qh=()=>{vn(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((n,e)=>Ze(n,.04+e*.055,.5,.15,"triangle"))},fa;function lu(n){if(!(!kt||!fa&&n<.02)){if(!fa){let e=kt.createOscillator(),t=kt.createOscillator(),i=kt.createGain(),s=kt.createBiquadFilter(),r=kt.createGain();e.type="sawtooth",e.frequency.value=128,t.frequency.value=7,i.gain.value=9,t.connect(i),i.connect(e.frequency),s.type="lowpass",s.frequency.value=620,r.gain.value=0,e.connect(s),s.connect(r),r.connect(Qs),e.start(),t.start(),fa={o:e,g:r,v:0}}Math.abs(n-fa.v)<.015&&(n>0||fa.v===0)||(fa.v=n,fa.g.gain.setTargetAtTime(n*.075,kt.currentTime,.08),fa.o.frequency.setTargetAtTime(118+n*52,kt.currentTime,.1))}}var qg=()=>{Ze(190,0,.5,.16,"sawtooth",1.9),Ze(196,.02,.5,.12,"triangle",1.9)},Ar=()=>[620,740,660,800,700,900].forEach((n,e)=>Ze(n,.18+e*.075,.09,.14,"triangle",1.25)),el=()=>{Ze(120,0,.4,.26,"sawtooth",1.8),Ze(300,.3,.22,.2,"triangle",.6),Ze(180,.46,.25,.22,"triangle",1.7)},Xg=()=>Ze(900,0,.75,.2,"triangle",.3),Yg=n=>{Ze(n%2?74:66,0,.09,.2,"square",.7),vn(0,.05,.1,500,260,1.5)},J0=()=>{Ze(440,0,.12,.2,"square"),Ze(554,0,.12,.14,"square"),Ze(440,.18,.28,.2,"square"),Ze(554,.18,.28,.14,"square")},$l=()=>Ze(330,0,.22,.24,"triangle",2.1),cu=()=>{vn(0,.07,.6,1600,500,1),Ze(700,0,.09,.3,"triangle",.4)},Xh=()=>{Ze(380,0,.35,.2,"sine",1.9),vn(0,.2,.12,900,2200,1)},Yh=()=>{Y0(),Ze(294,.5,.28,.22,"triangle",1.25),Ze(392,.85,.5,.24,"triangle",.85)},$g=()=>{vn(0,.9,.35,1500,420,1.6),Ze(250,0,.6,.12,"sawtooth",.6)},C3=(n=1)=>{Ze(190*n,0,.17,.16,"triangle",2.3),Ze(300*n,.05,.12,.06,"sine",1.7)},I3=(n=1)=>{Ze(120,0,.16,.3*n,"sine",.55),Ze(260,.01,.22,.2*n,"triangle",1.9),vn(0,.09,.22*n,1800,500,1.2)},Jg=()=>{vn(0,.42,.11,2100,1300,5),Ze(760,0,.36,.035,"sawtooth",.82)},_s=()=>{Ze(210,0,.32,.3,"triangle",2.4),Ze(330,.16,.22,.2,"sine",1.7)};function P3(n){if(!kt)return;let e=kt.currentTime+.15,t=kt.createOscillator(),i=kt.createGain();t.type="sawtooth",i.gain.setValueAtTime(1e-4,kt.currentTime);for(let s=0;s<12;s++){let r=e+s*.17,o=50+s*1.2;t.frequency.setValueAtTime(o,r),t.frequency.exponentialRampToValueAtTime(o*.85,r+.15),i.gain.setValueAtTime(1e-4,r),i.gain.exponentialRampToValueAtTime(.15*n,r+.008),i.gain.exponentialRampToValueAtTime(1e-4,r+.15)}t.connect(i),i.connect(Qs),t.start(e),t.stop(e+2.1),q0(t)}var Z0=(n,e)=>{n?(vn(0,2.5,.2*e,130,240,2.5),P3(e)):(vn(0,1.7,.14*e,640,230,1.2),Ze(420,.1,1.2,.025*e,"sine",.6))},Zg=n=>{vn(0,.5+.1*n,.1+.07*n,380+90*n,800+260*n,2.2),Ze(130+26*n,0,.45+.1*n,.07+.035*n,"sawtooth",1.45)},Kg=()=>{vn(0,.1,.45,2600,3800,1.5),vn(.1,1.5,.75,1500,210,.7),Ze(210,.1,.55,.3,"sawtooth",.4),Ze(105,.12,.7,.3,"triangle",.45)},K0=n=>vn(0,.45,.34*n,300,1500,1.1),$h=()=>{vn(0,.07,.7,1500,900,.9),Ze(520,.05,.12,.2,"triangle",1.6)},jg=()=>{Ze(150,0,.7,.13,"sawtooth",1.9),Ze(230,.55,.3,.16,"triangle",1.5)},j0=()=>{Ze(880,0,.12,.2,"triangle",1.3),Ze(1320,.11,.4,.22,"triangle")};function Hs(n=1,e=1,t=0){if(!kt)return;let i=kt.currentTime+t,s=.5+.35/n*.5,r=kt.createOscillator(),o=kt.createBiquadFilter(),l=kt.createGain(),a=kt.createOscillator(),u=kt.createGain(),g=kt.createGain();r.type="sawtooth",r.frequency.setValueAtTime(330*n,i),r.frequency.linearRampToValueAtTime(385*n,i+.09),r.frequency.linearRampToValueAtTime(290*n,i+s),o.type="bandpass",o.Q.value=1.1,o.frequency.value=950*Math.sqrt(n),a.frequency.value=8.5*Math.sqrt(n),u.gain.value=.42,g.gain.value=.58,a.connect(u),u.connect(g.gain),l.gain.setValueAtTime(1e-4,i),l.gain.exponentialRampToValueAtTime(.42*e,i+.05),l.gain.setValueAtTime(.42*e,i+s*.6),l.gain.exponentialRampToValueAtTime(1e-4,i+s),r.connect(o),o.connect(g),g.connect(l),l.connect(Qs),r.start(i),a.start(i),r.stop(i+s+.03),a.stop(i+s+.03)}var Qg=()=>{Ze(1500,0,.16,.2,"sine",1.5),Ze(2250,.17,.12,.16,"sine",.72),Ze(1500,.32,.34,.22,"sine",1.75)},e1=(n=0)=>{vn(0,.05,.5,2600,1300,3),Ze(300+n*34,0,.09,.26,"triangle",.8),Ze(620+n*60,.05,.08,.12,"square",.9)},Q0=n=>{(n?[196,247,294,370,440,587]:[587,440,370,294,247,196]).forEach((t,i)=>{Ze(t,i*.13,.15,.16,"square",n?1.25:.8),Ze(t/2,i*.13,.16,.24,"triangle",n?1.3:.75),vn(i*.13,.08,.35,n?500+i*260:1800-i*220,n?1400+i*300:700,2)})},t1=()=>[[880,0],[1175,.13],[988,.26],[1568,.42]].forEach(([n,e],t)=>Ze(n,e,t===3?.3:.1,.13,"square",t===3?1.2:1)),n1=()=>{Ze(92,0,.32,.6,"sine",.45),vn(0,.16,.4,420,120,1)},i1=n=>vn(0,.34,.13,n?900:1050,n?1700:1500,1.2),Jh=()=>{for(let n of[0,.24])Ze(392,n,.17,.14,"square"),Ze(494,n,.17,.12,"square")},s1=()=>{for(let n=0;n<9;n++)vn(n*.1,.05,.2,3200,5200,4),vn(n*.1+.05,.04,.16,5200,3e3,4)},ep=(n,e)=>{vn(0,e,.34*n,260,900,1.4),vn(e*.3,e,.26*n,700,240,1.2)},ja;function uu(n){if(!(!kt||!ja&&n<.01)){if(!ja){let e=Hh(),t=kt.createBiquadFilter(),i=kt.createGain(),s=kt.createOscillator(),r=kt.createGain();t.type="bandpass",t.frequency.value=420,t.Q.value=.9,s.frequency.value=.23,r.gain.value=170,s.connect(r),r.connect(t.frequency),i.gain.value=0,e.connect(t),t.connect(i),i.connect(Qs),e.start(),s.start(),ja={g:i,v:0}}Math.abs(n-ja.v)<.03&&(n>0||ja.v===0)||(ja.v=n,ja.g.gain.setTargetAtTime(n*.1,kt.currentTime,.4))}}function ql(n=1,e=1){if(!kt)return;let t=kt.currentTime,i=1.25,s=kt.createOscillator(),r=kt.createBiquadFilter(),o=kt.createGain();s.type="sawtooth",s.frequency.setValueAtTime(128*n,t),s.frequency.linearRampToValueAtTime(172*n,t+.35),s.frequency.linearRampToValueAtTime(140*n,t+i),r.type="lowpass",r.Q.value=3,r.frequency.setValueAtTime(260,t),r.frequency.linearRampToValueAtTime(760,t+.4),r.frequency.linearRampToValueAtTime(420,t+i),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.22*e,t+.14),o.gain.setValueAtTime(.22*e,t+i*.6),o.gain.exponentialRampToValueAtTime(1e-4,t+i),s.connect(r),r.connect(o),o.connect(Qs),s.start(t),s.stop(t+i+.05)}var L3=(n=0)=>{let e=[620,760,560,880][n%4];Ze(e,0,.11,.17,"triangle",1.7),Ze(e*1.55,.09,.16,.15,"triangle",n%4===2?1.35:.72),Ze(e*.5,0,.13,.08,"sawtooth",1.5)},D3=()=>{Ze(300,0,.09,.2,"sine",1.9),Ze(190,.08,.1,.2,"sine",.6)},N3=()=>{vn(0,.05,.6,2600,1500,3),vn(.07,.05,.5,3e3,1700,3),vn(.13,.16,.6,2200,700,1.4)},U3=()=>{vn(0,.16,.1,500,180,1)},k3=()=>{Ze(210,0,.09,.2,"sine",.6)},tp=(n=1)=>{for(let[e,t]of[[0,130],[.17,112],[.4,148]])Ze(t*n,e,.12,.2,"sawtooth",.72),vn(e,.1,.12,620,300,1.6)},r1=n=>{Ze(n?250:285,0,.045,.05,"sine",.6)},o1=n=>{Ze(n?330:392,0,.05,.16,"triangle",.6),vn(0,.035,.12,900,500,2)},Uv={toot(){for(let n of[0,.22])Ze(349,n,.16,.15,"square"),Ze(440,n,.16,.11,"square")},beep(){for(let n of[0,.13,.26])Ze(587,n,.08,.13,"square"),Ze(740,n,.08,.1,"square")},posh(){[784,988,1175,1568].forEach((n,e)=>{Ze(n,e*.15,.9,.16,"triangle"),Ze(n*2.76,e*.15,.5,.03),Ze(n/2,e*.15,.5,.08)})},bus(){vn(0,.55,.34,5200,2400,.8);for(let n of[233,294])Ze(n,.34,.42,.14,"square")},meep(){for(let n of[0,.15])Ze(880,n,.09,.12,"square"),Ze(1109,n,.09,.06,"square")},putt(){for(let n=0;n<7;n++)Ze(88,n*.1,.08,.34,"sawtooth",.6),vn(n*.1,.05,.22,700,200,1);Ze(262,.72,.3,.14,"square"),Ze(330,.72,.3,.1,"square")},airhorn(){for(let n of[139,175,208])Ze(n,0,.32,.15,"sawtooth"),Ze(n,.36,.7,.15,"sawtooth")},backing(){for(let n of[0,.42,.84])Ze(1245,n,.22,.09,"square");vn(0,1.1,.1,240,520,2)},whoosh(){vn(0,1.1,.42,300,2100,.9),Ze(120,0,.9,.12,"sawtooth",2.1)},zap(){Ze(220,0,.55,.13,"sawtooth",5.2),Ze(1760,.16,.5,.1,"triangle",.28),[1319,1568,2093,2637].forEach((n,e)=>Ze(n,.5+e*.07,.16,.09,"triangle"))},moo(){ql(.95,1.1)},ding(){for(let n of[0,.16,.32,.48])Ze(2093,n,.24,.1,"triangle"),Ze(2637,n,.2,.05,"triangle");for(let n of[.8,1])Ze(392,n,.14,.12,"square"),Ze(494,n,.14,.08,"square")},siren(){for(let n=0;n<2;n++)Ze(440,n*.95,.52,.1,"triangle",2),Ze(880,n*.95+.48,.52,.1,"triangle",.5),Ze(442,n*.95,.52,.03,"sawtooth",2),Ze(884,n*.95+.48,.52,.03,"sawtooth",.5);Ze(175,1.95,.42,.14,"sawtooth"),Ze(220,1.95,.42,.1,"sawtooth")},yelp(){for(let n=0;n<6;n++)Ze(n%2?660:880,n*.24,.23,.11,"triangle"),Ze(n%2?660:880,n*.24,.23,.022,"square")},vroom(){let n=0;for(let[e,t]of[[130,.42],[165,.42],[196,.75]])Ze(e,n,t,.13,"sawtooth",1.9),Ze(e*2,n,t,.05,"square",1.9),vn(n,t,.08,700,2200,1),n+=t},rev(){for(let[n,e]of[[0,.32],[.36,.32],[.72,.62]])Ze(84,n,e,.24,"sawtooth",1.7),Ze(168,n,e,.07,"square",1.7)},roar(){for(let n=0;n<12;n++)Ze(58+22*Math.sin(n*.5),n*.085,.1,.28,"sawtooth",n%2?.8:1.2);vn(0,1,.24,240,800,.8),Ze(110,.95,.5,.16,"sawtooth",.6)},boing(){Ze(220,0,.3,.24,"triangle",2.4),Ze(520,.22,.34,.14,"triangle",.45);for(let n=0;n<5;n++)vn(.55+n*.07,.04,.16,5200,3600,3);[523,659,784].forEach((n,e)=>Ze(n,.6+e*.12,.16,.09,"square"))},snort(){vn(0,.24,.34,520,260,1.4),vn(.32,.3,.38,560,240,1.4),ql(.7,1)},neigh(){for(let n=0;n<9;n++)Ze(980-n*62+n%2*90,n*.075,.1,.11,"sawtooth",.86);vn(.62,.35,.2,900,420,1.2),[1568,1976,2349,3136].forEach((n,e)=>Ze(n,.25+e*.09,.3,.06,"triangle"))},grumble(){for(let n=0;n<13;n++)Ze(96+26*Math.sin(n*.55),n*.075,.085,.24,"sawtooth",n%2?.8:1.15);Ze(210,.2,.7,.1,"triangle",.55)},rumble(){Wh()}},np=n=>(Uv[n]||Uv.toot)(),a1=()=>{for(let n=0;n<9;n++)vn(n*.055,.05,.2,1500+n*130,700,2.2),Ze(150+n*14,n*.055,.04,.09,"square");Ze(420,.52,.12,.14,"triangle",1.5)};var{min:Fv,max:ur,abs:Rr,sin:ai,cos:l1,exp:u1,floor:Ov,atan2:F3,PI:bs}=Math,Vr=(n,e,t)=>n<e?e:n>t?t:n,hu=(n,e,t)=>n+(e-n)*t,c1=(n,e)=>1-u1(-n*e),Do=n=>(n=Vr(n,0,1),n*n*(3-2*n)),Jl=(n=0,e=0,t=0)=>new fe(n,e,t);function zv({scene:n,M:e,blob:t,G:i,act:s,X:r,Z:o,seen:l,camera:a,next:u,onward:g,met:m}){let h=new It;n.add(h);let y=Mt({lump:.55,freq:.45,round:!0}),w=Mt({lump:.4,freq:.6,round:!0}),A=(Be,Me,He)=>{let Q=new St(Be,Me);return Q.frustumCulled=!1,He.add(Q),Q},f=new Ci(1,1);f.rotateX(-bs/2);let d=Be=>{let Me=A(f,ii(t,Be),h);return Me.renderOrder=-3,Me.position.y=.07,Me},v=1.3,S=4.5,b=new It;b.rotation.order="YXZ",b.scale.setScalar(v),h.add(b),A(Xt(e.beeBody),y,b).name="bee";let T=Xt(e.beeWing),M=[0,1].map(Be=>{let Me=A(T,w,b);return Me.position.set(Be?-.42:.42,.74,0),Me}),p=d(.95),E=Jl(),D=Jl(),R=Jl(),P=Jl(),O=Jl(),L=null;function I(Be){let Me=r(i.run)+i.o,He=o(i.run)+.3,Q=E.x-Me,H=E.z-He,Ye=Math.hypot(Q,H)||1,ct=3.9,Je=i.y+8.4;Ye>ct||E.y>Je||E.y<i.y-1||(E.x=Me+Q/Ye*ct,E.z=He+H/Ye*ct,L.how||(m.add(Be),Object.assign(L,{how:"bonk",t:0,lock:Q<0?-1:1,high:Vr(E.y,3.5,6.5)}),_s(),Ar(.2),s.count("beebonk")))}function F(Be,Me){let He=i.mode==="title",Q=He?Ll[0]:u(Ll,30);if(b.visible=p.visible=!!Q&&(He||Rr(Q.at-i.run)<l()),!b.visible)return L=null,0;(!L||L.b!==Q)&&(L={b:Q,lock:null,how:null,t:0,said:!1},E.set(r(Q.at)+Q.side*7,5,o(Q.at+1))),R.copy(E);let H=Q.side,Ye=Q.at-i.run,ct=(Ye-S)/ur(i.speed,4),Je=3.5,ie=bs,be=0,le=0;if(He)P.set(.64+.03*ai(Me*.7),.36+.05*ai(Me*1.9),.5).unproject(a).sub(a.position).normalize().multiplyScalar(17).add(a.position),P.distanceTo(E)>8&&E.copy(P),Je=7,ie=F3(E.x-a.position.x,E.z-a.position.z)+.35*ai(Me*.8),be=.14*ai(Me*2.6);else if(L.how){let ve=L.t+=Be;if(L.how==="bonk"&&ve<1.7){let _e=Do(ve/.5);P.set(r(i.run+5*_e)+i.o+L.lock*(4.2+2.6*_e),L.high+1.6*ai(Fv(1,ve/.7)*bs)-1*_e,o(i.run+3+6*_e)),Je=12,ie=bs+ve*11*(1-.5*_e),be=.9*ai(ve*15)*(1-ve/1.7),le=.4*ai(ve*12)}else if(L.how==="fed"&&ve<2.6){let _e=ve-L.wait,se=ur(i.run+9,Q.at-14);P.set(r(se)+H*3.2+(_e>0?1.7*ai(_e*5.2):0),4.4+(_e>0?1.4*(1-l1(_e*5.2)):0),o(se)),Je=_e>0?9:6,be=_e>0?.4*ai(_e*11):0}else if(L.how==="hit"&&ve<1.9){let _e=Do(ve/.7),se=i.run+S+.2+8.3*_e;P.set(r(se)+hu(L.lock,i.o*.4+3.4*ai(ve*4.4),_e),2+2.8*Do(ve/.45)+.6*_e*ai(ve*8),o(se+1.5*_e*l1(ve*4.4))),Je=60,be=.55*ai(ve*4.4+1.5)}else if(L.how==="miss"&&ve<.8){let _e=L.lock-i.o;P.set(r(Q.at)+L.lock+(_e<0?-1:1)*ur(0,2.75-Rr(_e)),1.15,o(Q.at)),Je=14,ie=bs+ve*9,be=.4*ai(ve*20)}else P.set(r(ur(Q.at,i.run+16))+H*26,15,o(ur(Q.at,i.run+16))),Je=1.7,ie=H>0?-bs/2:bs/2}else if(i.tall||!g()||m.has(Q)){L.lock=null,L.said=!1;let ve=Do((26-Ye)/14);P.set(r(Q.at)+H*hu(6.6,4.6,ve)+.6*ai(Me*3),5+.5*ve+.4*ai(Me*2.3),o(Q.at+1)),be=.3*ve*ai(Me*7)}else if(ct>2.5)P.set(r(Q.at)+H*(6.4+.9*ai(Me*.9)),5+.45*ai(Me*2),o(Q.at+1));else if(ct>.95){L.said||(L.said=!0,qg());let ve=Do((2.5-ct)/.9);P.set(r(Q.at)+hu(H*6.4,i.o*.7+H*1.6,ve),5.2+1.7*ve+.25*ai(Me*9),o(Q.at+1)),Je=5,be=.28*ve*ai(Me*13),le=-.25*ve}else{L.lock===null&&(L.lock=Vr(i.o+i.vo*.12,-6.5,6.5),O.copy(E),O.z-=o(Q.at));let ve=Vr((.95-ct)/.95,0,1),_e=ve*ve*(2.2-1.2*ve);if(P.set(hu(O.x,r(Q.at)+L.lock,Do(ve*1.15)),hu(O.y,2,_e),o(Q.at)+hu(O.z,0,ve)),Je=60,le=-.75*ai(Fv(1,ve*1.2)*bs),Ye<S+.1){let se=Rr(i.o-L.lock)<2.3?"hit":"miss";m.add(Q),L.how=se,L.t=0,se==="hit"?(s.spill(),s.hop(3),i.shock=.9,s.slow(8,.4),s.count("bee")):(s.puffs(P.set(r(Q.at)+L.lock,.3,o(Q.at)),7),fs(),s.count("beemiss")),P.copy(E)}}E.lerp(P,c1(Je,Be)),i.tall&&!He&&I(Q);let c=Vr((E.x-R.x)/ur(Be,.001)*.05,-.6,.6);b.position.copy(E);let N=(ie-b.rotation.y)%(2*bs);N>bs&&(N-=2*bs),N<-bs&&(N+=2*bs);let C=c1(8,Be);b.rotation.y+=N*C,b.rotation.z+=(be+c-b.rotation.z)*C,b.rotation.x+=(le-b.rotation.x)*C;let j=.3+.62*ai(Me*47);M[0].rotation.z=j,M[1].rotation.z=bs-j;let he=E.y/In[1],de=Vr(4.4-E.y*.3,1.6,3.8);return p.position.x=E.x-In[0]*he*.5,p.position.z=E.z-In[2]*he*.5,p.scale.set(de,1,de),He?0:Vr(1.15-Rr(Ye)/34,0,1)*(L.lock!==null&&!L.how?1.4:1)}let V=8,B=1.16,K=1.12,z=new It;h.add(z);let k=["#f58cc2","#a67be2","#5ea9ee"].map(Be=>Xt(Mr(e.grubSeg,"grub",Be))),q=Object.assign(A(Xt(Mr(e.grubHead,"grub","#f58cc2")),w,z),{name:"grubHead"}),ee=(Be,Me,He)=>{let Q=new Ki(Be,Me,He);return Q.frustumCulled=!1,z.add(Q),Q};q.rotation.order="YXZ";let X=k.map(Be=>Object.assign(ee(Be,w,3),{name:"grubSeg"})),x=ee(f,ii(t,.8),V+1),oe=Array.from({length:V+1},(Be,Me)=>({row:Me?X[Me%3]:null,at:Ov((Me-1)/3),sq:0,v:0,x:0,y:0})),ue=new Dn,ye=new ti,te=Jl(),Ge=Jl(0,1,0);x.renderOrder=-3,X.forEach((Be,Me)=>{Be.count=oe.filter(He=>He.row===Be).length});let Qe=null,Ke=.7,zt=Be=>{Be.v+=11,Qe&&!Qe.t&&(Qe.t=.001)};function wt(Be,Me){let He=i.mode==="title",Q=He?null:u(oa,24);if(z.visible=!!Q&&Rr(Q.at-i.run)<l(),!z.visible){Qe=null;return}if(!Qe||Qe.g!==Q){Qe={g:Q,o:-8.5,over:null,t:0,shy:0,f:i.f};for(let de of oe)de.sq=de.v=0}let H=Q.dir,Ye=(i.run-Q.at)*i.f,ct=-Ye/ur(i.speed,4);Qe.f!==i.f&&!(i.turn>0)&&(Qe.f=i.f,Rr(Ye)>5&&(Qe.over=null,Qe.t=0));let Je=oa.indexOf(Q),ie=0;i.f<0?ie=Ye>8||Qe.o>Ke+.4?1.6:0:Ye<-9?ie=Vr((Ke-Qe.o)/ur(ct-.7,.15),0,2.4):Ye>8&&(ie=1.6),Qe.o+=ie*Be,Qe.over===null&&Ye>-4.6&&(Qe.over=!i.tall&&H*i.o<Qe.o+2&&H*i.o>Qe.o-11,Qe.over||s.count("dodge")),Qe.over&&Qe.t===0?Ye<-2.2?(i.y=ur(i.y,.75*Do((Ye+4.6)/2.4)),i.vy=0,i.nose=.42):(Qe.t=.001,i.y=ur(i.y,.75),i.vy=6.6,i.nose=0,s.party(1.1),_s(),Ar(),s.count("bounce")):Qe.t>0&&(Qe.t+=Be);let be=Qe.over===!1&&Ye>-8&&Ye<5?ur(0,Qe.o+2.1-H*i.o):0;Qe.shy+=(be-Qe.shy)*c1(14,Be);let le=Me*5.2,c=Vr(ie,0,1),N=Qe.t>0?u1(-Qe.t*1.6):0,C=o(Q.at),j=r(Q.at);oe.forEach((de,ve)=>{let _e=Qe.o-Qe.shy*u1(-ve*.5)-(ve?1.36+(ve-1)*B:0)-.1*ai(le-ve*.8)*c,se=j+H*_e,Pe=i.tall&&Rr(Ye)<3.6&&Rr(H*_e-i.o)<2.8?.36*Do((3.6-Rr(Ye))/1.2):Qe.over&&Ye>-3.4&&Ye<2.8&&Rr(H*_e-i.o)<1.7?.42*Do((Ye+3.4)/1.6):0;de.v+=((Pe-de.sq)*260-de.v*11)*Be,de.sq+=de.v*Be;let re=Vr(de.sq,-.25,.5),it=C+.45*ai(ve*.75+.6)*(ve?1:0),Z=.16*ur(0,ai(le-ve*.8))*c+N*.3*Rr(ai(Qe.t*13-ve*.7));de.x=se,de.y=Z,de.z=it,te.set(K*(1+re*.55),K*(1-re),K*(1+re*.55)),de.row?de.row.setMatrixAt(de.at,ue.compose(D.set(se,Z,it),ye.setFromAxisAngle(Ge,-H*bs/2),te)):(q.position.set(se,Z,it),q.scale.copy(te)),x.setMatrixAt(ve,ue.compose(D.set(se-.35,.07,it-.2),ye.identity(),te.set(ve?2.5:2.9,1,ve?2.4:2.8)))});for(let de of[...X,x])de.instanceMatrix.needsUpdate=!0;let he=Do((Ye+24)/12)*(Ye<6?1:0);q.rotation.y=-H*bs/2*(1-he)+-H*bs*.92*he,q.rotation.x=.1*ai(Me*2.3)*c,q.rotation.z=N*.25*ai(Qe.t*12),!(!i.tall||Ye<-3||Ye>3||Qe.t)&&(Qe.t=.001,Ar())}let mt=58,Ct=["#f58cc2","#5ea9ee","#ffb04a"].map(Be=>Xt(Mr(e.flutter,"flutter",Be))),qe=Xt(e.flutterBody),Le=[0,1,2].map(Be=>{let Me=new It,He=[0,1].map(()=>A(Ct[Be%3],w,Me));return A(qe,w,Me),Me.rotation.order="YXZ",h.add(Me),He[0].position.x=.05,He[1].position.x=-.05,{g:Me,w:He,shade:d(.6)}}),Ne=(Be,Me)=>{let He=ai(Be*91.7+Me*47.3)*9301.7;return He-Ov(He)};function st(Be,Me){let He=i.mode==="title"||i.back?130:8,Q=Math.ceil((i.s-He)/mt),H=Et.uWet.value>0;Le.forEach((Ye,ct)=>{let Je=Q+((ct-Q)%3+3)%3,ie=(Je%11+11)%11,be=Je*mt;if(Ye.g.visible=Ye.shade.visible=!H&&Rr(be-i.s)<l(),!Ye.g.visible)return;let le=Me*.7+ie*2,c=Je%2?1:-1,N=yn(be)+c*(8.6+1.2*Ne(ie,1))+1.7*ai(le),C=3.4+1.6*Ne(ie,2)+.7*ai(le*2.1)+.12*ai(Me*15+ct),j=-be+1.7*l1(le*.8),he=.95*Rr(ai(Me*8.5+ct*1.3))+.12;Ye.g.position.set(N,C,j),Ye.g.rotation.set(.5,le*.6+ie,.2*ai(le)),Ye.g.scale.setScalar(1.15),Ye.w[0].rotation.z=he,Ye.w[1].rotation.z=bs-he,Ye.shade.position.set(N-In[0]*C*.6,.07,j-In[2]*C*.6),Ye.shade.scale.set(1.5,1,1.5)})}return{root:h,step(Be,Me){let He=F(Be,Me);wt(Be,Me),st(Be,Me),lu(He)},fresh(){L=Qe=null,lu(0)},solids(Be){b.visible&&L&&i.mode!=="title"&&Be(E.x,E.z,1.6,E.y-1.1,E.y+1.1,()=>{E.y=ur(1.2,E.y-.7)},null),z.visible&&oe.forEach((Me,He)=>Be(Me.x,Me.z,He?.9:1.02,Me.y,Me.y+(He?1.66:2.32)*(1-Vr(Me.sq,-.2,.4)),zt,Me))},hungry(Be){let Me=L&&!L.how&&!m.has(L.b)&&b.visible?L.b:null,He=Me?(Me.at-i.run-S)/ur(i.speed,4):9;return He<Be&&He>.12?Me:null},feed(Be){L.how="fed",L.t=0,L.wait=Be},mouth(Be){return Be.set(E.x,E.y-.5,E.z)},shift(Be){E.z+=Be},drift(Be){return oa.forEach((Me,He)=>{let Q=Me.at-i.run;Q<34&&Q>-5&&(Be=i.plan.grub===He?Vr(Be,-1,0)*Me.dir:Me.dir*5.6)}),Ll.forEach(Me=>{let He=Me.at-i.run;He<24&&He>-3&&(Be=0)}),Be},showAll(Be){for(let Me of h.children)Me.visible=Be},test:{get fly(){return L},get walk(){return Qe},bee:b,parts:oe,p:E}}}var{min:Zl,max:er,abs:Vs,sin:fi,cos:No,exp:f1,floor:h1,atan2:Bv,PI:tl,random:es,hypot:Hv}=Math,Kl=mn*2+Sr,ko=(n,e,t)=>n<e?e:n>t?t:n,Uo=(n,e,t)=>n+(e-n)*t,so=(n,e)=>1-f1(-n*e),ro=n=>(n=ko(n,0,1),n*n*(3-2*n)),nl=(n=0,e=0,t=0)=>new fe(n,e,t),d1=2.1;function Vv({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:l,Z:a,seen:u,camera:g,next:m,onward:h,met:y}){let w=new It;n.add(w);let A=Mt({lump:.42,freq:.55,round:!0}),f=Mt({lump:.5,freq:.13,round:!0}),d=(xe,et,Ue)=>{let ot=new St(typeof xe=="string"?Xt(e[xe]):xe,et);return typeof xe=="string"&&(ot.name=xe),ot.frustumCulled=!1,Ue.add(ot),ot},v=new Ci(1,1);v.rotateX(-tl/2);let S=(xe,et,Ue,ot=w)=>{let bt=new Ki(xe,et,Ue);return bt.frustumCulled=!1,ot.add(bt),bt},b=xe=>{let et=Tl[xe],Ue=12,ot=new Ci(et*2,et*2,Ue,Ue),bt=Object.keys(Tl).indexOf(xe),Dt=ot.attributes.uv;ot.rotateX(-tl/2);for(let Ft=0;Ft<Dt.count;Ft++)Dt.setXY(Ft,(bt%4+Dt.getX(Ft))/4,(3-h1(bt/4)+Dt.getY(Ft))/4);let Vt=d(ot,ii(i,.6),w);return Vt.position.y=.06,Vt.renderOrder=-4,Vt},T=new Dn,M=new ti,p=new ls,E=nl(),D=nl(),R=nl(),P=()=>r.mode==="collect",O=(xe,et)=>{let Ue=fi(xe*91.7+et*47.3)*9301.7;return Ue-h1(Ue)},L=(xe,et,Ue,ot,bt,Dt,Vt=0,Ft=0,Nt=0)=>xe.setMatrixAt(et,T.compose(D.set(Ue,ot,bt),M.setFromEuler(p.set(Vt,Ft,Nt)),E.set(Dt,Dt,Dt))),I=44,F=["#46a04a","#7dc84c"].map(xe=>S(Xt(Mr(e.jungleLeafFar,"jungle",xe)),A,I/2)),V=Array.from({length:I},()=>({t:9,life:1}));function B(xe,et,Ue,ot,bt,Dt,Vt=0){for(let Ft of V){if(!xe)break;if(Ft.t<Ft.life)continue;xe--;let Nt=es()*6.283;Object.assign(Ft,{t:0,life:1.1+es()*.8,x:et+(es()-.5)*bt,y:Ue+(es()-.5)*bt*.6,z:ot+(es()-.5)*2,vx:No(Nt)*Dt,vy:Dt*(.3+es()*.7),vz:fi(Nt)*Dt+Vt,r:es()*6,w:(es()-.5)*12,k:.32+es()*.3,fall:Vt?1.5:7})}}function K(xe){let et=[0,0];V.forEach((Ue,ot)=>{if(Ue.t+=xe,Ue.t>=Ue.life)return;Ue.vy-=Ue.fall*xe,Ue.vx*=f1(-.8*xe),Ue.x+=Ue.vx*xe,Ue.y=er(.1,Ue.y+Ue.vy*xe),Ue.z+=Ue.vz*xe,Ue.r+=Ue.w*xe;let bt=ot%2;L(F[bt],et[bt]++,Ue.x,Ue.y,Ue.z,Ue.k*Zl(1,Ue.t*8,(Ue.life-Ue.t)*4),Ue.r,Ue.r*.7,Ue.r*.4)}),F.forEach((Ue,ot)=>{Ue.count=et[ot],Ue.visible=et[ot]>0,Ue.instanceMatrix.needsUpdate=!0})}let z={p:0,swell:0,wind:0},k=null;function q(xe){let et=z.p%1;z.p+=xe/6.8;let Ue=z.p%1,ot=Ue<.42?ro(Ue/.42):1-ro((Ue-.5)/.42),bt=Kl-r.run,Dt=r.mode==="title"?.35:ro((170-bt)/95),Vt=r.mode==="title"?.35:.35+.65*ro((190-bt)/150);!(k&&k.big>0)&&le.wake<.2&&(Ue<et&&Z0(!0,Vt),et<.5&&Ue>=.5&&Z0(!1,Vt));let Ft=k?k.big:0;z.swell+=(Ft-z.swell)*so(Ft>z.swell?3:9,xe),z.wind+=((k?k.wind:0)-z.wind)*so(k&&k.wind>0?14:3,xe),Et.uHeave.value.set((.75+1.75*ot)*(1-.8*Dt)+1.5*z.swell,0,.0028,z.wind*(1+.13*fi(Et.uTime.value*11)))}let ee=1.12,X=-1.7,x=(xe,et)=>{let Ue=new It,ot=new It;w.add(Ue),Ue.scale.setScalar(xe),Ue.add(ot);let bt=(En,At)=>d(Xt(et?et(e[En]):e[En]),A,At),Dt=[bt("walker",ot)],Vt=[bt("walkerFar",ot)],Ft=new It;Ft.position.set(0,2.9,.93),ot.add(Ft);let Nt=d("walkerEyes",A,Ft),Ut=d("walkerLids",A,Ft),_n=d("walkerLidsFar",A,Ft),Ht=[-.5,.5].map(En=>{let At=d("walkerLeg",A,Ue);return At.position.x=En,At}),fn=[-1,1].map(En=>{let At=new It;return ot.add(At),Dt.push(bt("walkerArm",At)),Vt.push(bt("walkerArmFar",At)),At.position.set(En*.82,2.95,.15),At.rotation.y=En<0?tl:0,At});return{g:Ue,body:ot,eyes:Nt,lids:Ut,lids2:_n,legs:Ht,arms:fn,whole:Dt,rough:Vt,size:xe,shade:b("walker"),up:0,vu:0,eye:0,raise:[0,0]}},oe=xe=>{let et=xe.col.slice();for(let Ue=0;Ue<et.length;Ue+=4){let[ot,bt,Dt]=[et[Ue],et[Ue+1],et[Ue+2]];if(bt>ot*1.15&&bt>110){let Vt=ko((ot-40)/75,0,1);et[Ue]=Uo(214,255,Vt),et[Ue+1]=Uo(96,146,Vt),et[Ue+2]=Uo(190,214,Vt)}}return{...xe,col:et}},ue=x(ee,null),ye=x(.52,oe),te=null,Ge=new It,Qe=Mt({lump:.5,freq:.62,glow:.1});w.add(Ge),[[0,.52,0],[-.52,.12,.16],[.52,.12,.1]].forEach(([xe,et,Ue],ot)=>{let bt=d(s.coin,Qe,Ge);bt.position.set(xe,et,Ue),bt.rotation.z=[0,.35,-.35][ot]});let Ke=0;function zt(xe,et,Ue,ot,bt,Dt,Vt,Ft,Nt,Ut,_n){xe.vu+=(((Ft?1:0)-xe.up)*150-xe.vu*11)*Nt,xe.up+=xe.vu*Nt,xe.eye+=((Ft?1:0)-xe.eye)*so(11,Nt);let Ht=ko(xe.vu*.035,-.12,.12),fn=fi(Ut*.9+xe.size*9)>.988;xe.g.position.set(et,ot,Ue),xe.g.rotation.y=bt,xe.body.position.y=xe.up+.1*Vs(fi(Vt))*Dt,xe.body.rotation.z=.09*fi(Vt)*Dt+.02*fi(Ut*1.1),xe.body.scale.set(1-Ht*.5,1+Ht,1-Ht*.5),xe.eyes.visible=xe.eye>.15&&!fn,xe.eyes.scale.set(1,er(.12,xe.eye),1),xe.lids2.visible=!xe.eyes.visible&&xe.far,xe.lids.visible=!xe.eyes.visible&&!xe.far;for(let En of xe.whole)En.visible=!xe.far;for(let En of xe.rough)En.visible=xe.far;xe.legs.forEach((En,At)=>{let ci=Vt+At*tl;En.position.y=xe.up+er(0,No(ci))*.22*Dt,En.rotation.x=fi(ci)*.55*Dt,En.visible=xe.up>.05}),xe.arms.forEach((En,At)=>{let ci=_n&&_n[0]===(At?1:-1)?_n[1]:0;xe.raise[At]+=(ci-xe.raise[At])*so(12,Nt),En.rotation.z=-1.25+.25*fi(Vt+At*tl)*Dt+xe.raise[At]}),xe.shade.position.set(et,.06,Ue),xe.shade.scale.setScalar(xe.size*(1-Zl(.5,ot*.08)))}function wt(xe,et){let Ue=r.mode==="title"?null:m(Nl,26),ot=!!Ue&&Vs(Ue.at-r.run)<u();for(let Ie of[ue,ye])Ie.g.visible=Ie.shade.visible=ot;if(!ot){te=null,Ke=0,Ge.visible=!1;return}if(!te||te.g!==Ue){te={g:Ue,o:-11,y:0,vy:0,how:null,five:!1,said:!1,stride:0,f:r.f,calm:0,aside:0};for(let Ie of[ue,ye])Ie.up=Ie.vu=Ie.eye=0}let bt=Ue.dir,Dt=(r.run-Ue.at)*r.f,Vt=-Dt/er(r.speed,4),Ft=Dt>-54||te.said;Ft&&!te.said&&(te.said=!0,jg()),te.f!==r.f&&!(r.turn>0)&&(te.f=r.f,Vs(Dt)>7&&(te.how=null,te.five=!1));let Nt=0;te.how==="bump"?Nt=ko((te.aside-te.o)*9,-15,15):ue.up>.8&&(Nt=r.f<0||Dt>6?te.o<12.5?2.4:0:Dt<-6.5?ko((X-te.o)/er(Vt-.6,.15),0,3.6):0),te.o+=Nt*xe,te.stride+=(2+Zl(9,Vs(Nt))*2.2)*xe*(Vs(Nt)>.05?1:0);let Ut=bt*r.o,_n=Ut>te.o+2.3||Ut<te.o-5.6,Ht=h()&&!r.tall&&(!y.has(Ue)||te.five);te.calm=er(0,(te.calm||0)-xe),!te.how&&Dt>-5&&(te.how="pass",_n&&Ht&&!te.five&&o.count("dodge")),!P()&&te.how==="pass"&&_n&&Ht&&!te.five&&Dt<-1&&(te.five=!0,y.add(Ue)),Ft&&[[0,0,r.tall?2.7:2.15],[-3.5,1.1,r.tall?2.3:1.7]].forEach(([Ie,Ae,Ce])=>{let $e=Ut-(te.o+Ie),Rt=-3.6-Ae*r.f-(r.tall?.6:0),Fe=$e<0?-1:1;if(!(Vs($e)>=Ce||te.y>2||Dt<Rt||Dt>2.4)){if(Dt>-1.6){r.o+=bt*Fe*(Ce-Vs($e))*so(16,xe),r.vo*bt*Fe<0&&(r.vo=0);return}te.calm>0||(te.calm=.7,te.how="bump",te.five=!1,te.aside=r.f<0?er(te.o,Ut+8):Zl(te.o-2,Ut-4.6),te.vy=7.5,ue.vu-=7,ye.vu-=7,o.bump(),B(16,l(Ue.at)+bt*te.o,4.6,a(Ue.at)+1.5*r.f,4,4),y.has(Ue)||o.spill(),y.add(Ue),Ar(),o.count("bump"))}}),(te.vy||te.y>0)&&(te.vy-=25*xe,te.y+=te.vy*xe,te.y<=0&&(te.y=te.vy=0,ue.vu-=5,ye.vu-=5,fs())),te.five&&!te.done&&Dt>-.8&&(te.done=!0,o.hand(R),B(9,R.x,R.y,R.z,.8,3.4),$h(),o.treat(Ge.position,3),o.party(1.1),o.count("five"),ue.vu+=6,ye.vu+=7),ue.far=ye.far=Vs(Dt)>58;let fn=ko(Vs(Nt),0,1),En=ro((Dt+26)/16)*(Dt<5?1:0),At=bt*Uo(.95,.12,En)*(fn||En?1:.3),ci=Ft&&ue.up>.6&&Dt<1.6&&!r.tall&&h()&&te.how!=="bump",Bn=ci?[bt,te.five&&Dt>-3.4?.36:1.15+.12*fi(et*8)]:Dt>0&&Dt<14?[bt,1.7+.35*fi(et*9)]:null,Wi=l(Ue.at)+bt*te.o,Ti=a(Ue.at);zt(ue,Wi,Ti,te.y,At,fn,te.stride,Ft,xe,et,Bn);let pi=ci&&!te.done&&(te.five||!y.has(Ue));if(Ke+=((pi?1:0)-Ke)*so(pi?9:30,xe),Ge.visible=Ke>.03,Ge.visible){let Ie=ue.arms[bt>0?1:0];Ie.updateWorldMatrix(!0,!1),Ie.localToWorld(Ge.position.set(2,1.25,0)),Ge.position.y+=.35,Ge.position.z+=.65,Ge.rotation.set(0,.5*fi(et*2.2),.05*fi(et*3)),Ge.scale.setScalar(1.5*Ke)}let U=te.o-3.5,ce=te.o>-10.9?fn:0;zt(ye,l(Ue.at)+bt*U,Ti+1.1,te.y*.8+.22*Vs(fi(te.stride*1.9))*ce,At,ce,te.stride*1.9,Ft&&Dt>-48,xe,et+1,Dt>-20&&Dt<14?[bt,1.6+.4*fi(et*11)]:null)}let mt=xe=>{xe.vu-=7,B(5,xe.g.position.x,4.6*xe.size,xe.g.position.z+1,3*xe.size,3)},Ct=Array.from({length:9},()=>({x:0,y:0,z:0})),qe=[nl(),nl(),nl(),nl()],Le=new It;w.add(Le),d("crocTail",Mt({lump:.5,freq:.3,round:!0,neck:qe}),Le);let Ne=9,st=S(v,ii(t,.62),Ne);st.renderOrder=-3;let Be=17.5,Me=null,He=nl();function Q(xe,et){let Ue=r.mode==="title"?null:m(Ul,26),ot=!!Ue&&Vs(Ue.at-r.run)<u();if(Le.visible=st.visible=ot,!ot){Me=null;return}(!Me||Me.q!==Ue)&&(Me={q:Ue,how:null,phi:1.1,h:1.2,jump:!1,n:0});let bt=Ue.side,Dt=(r.run-Ue.at)*r.f,Vt=-Dt/er(r.speed,4),Ft=h()&&!Me.how&&!y.has(Ue),Nt=.55,Ut=17.8;Me.jump&&Ft&&o.hang(Vt);let _n=(Me.how?-1:1)*(1.1+.1*fi(et*1.3)),Ht=1.1+.45*fi(et*1.9),fn=4,En=3.2,At=bt*r.o>-1.7;if(Ft&&Vt<3.6&&Vt>Nt){let Ti=(3.6-Vt)*2.75;_n=1-.42*(.5-.5*No(Ti)),Ht=5+.5*fi(Ti),En=6.4,fn=7;let pi=h1(Ti/tl);pi>Me.n&&(Me.n=pi,pi%2&&K0(.5))}else if((Ft||Me.how)&&Vt<=Nt&&Vt>-Nt){Me.sung||(Me.sung=!0,K0(1));let Ti=(Nt-Vt)/(2*Nt);_n=Uo(1,-1,ro(Ti)),Ht=Uo(4.4,r.tall?.9:P()&&(At||Me.jump)?2.75:1.35,ro(Ti*2.6)),En=4.6,fn=40}Ft&&r.tall&&Vt<.36&&(Me.leap||(Me.leap=!0,o.hop(6.6))),Ft&&Vt<.03&&(y.add(Ue),r.tall?Me.how="over":Me.jump?(Me.how="over",o.mateHead(R),o.treat(R.setY(R.y-1),3),o.party(1.2),o.count("over")):At?(Me.how="swish",r.whirl=1.5,o.spill(),o.hop(4.6),o.slow(5,1),r.shock=1.3,_s(),ma(),o.count("swish")):(Me.how="miss",o.count("missed")));let ci=so(fn,xe);Me.phi+=(_n-Me.phi)*ci,Me.h+=(Ht-Me.h)*ci,Me.arch=(Me.arch??En)+(En-(Me.arch??En))*so(fn,xe);let Bn=Me.phi,Wi=.1*fi(et*2.1);Le.position.set(l(Ue.at)+bt*Be,0,a(Ue.at)),Le.rotation.y=bt*tl/2,qe[0].set(0,-.2,0),qe[1].set(bt*fi(Bn*.35)*Ut*.3,Me.arch,-No(Bn*.35)*Ut*.3),qe[2].set(bt*fi(Bn*.75+Wi)*Ut*.72,Me.arch*.75+Me.h*.4,-No(Bn*.75+Wi)*Ut*.72),qe[3].set(bt*fi(Bn)*Ut,Me.h,-No(Bn)*Ut);for(let Ti=0;Ti<Ne;Ti++){let pi=(Ti+.5)/Ne,U=1-pi,ce=Ct[Ti];He.set(0,0,0).addScaledVector(qe[0],U*U*U).addScaledVector(qe[1],3*U*U*pi).addScaledVector(qe[2],3*U*pi*pi).addScaledVector(qe[3],pi*pi*pi);let Ie=Le.position.x+bt*He.z,Ae=Le.position.z-bt*He.x,Ce=He.y/In[1],$e=Uo(4.2,2,pi)*(1+He.y*.05);ce.x=Ie,ce.y=He.y,ce.z=Ae,st.setMatrixAt(Ti,T.compose(D.set(Ie-In[0]*Ce*.6,.075,Ae-In[2]*Ce*.6),M.identity(),E.set($e,1,$e)))}st.instanceMatrix.needsUpdate=!0}let H=new It;w.add(H);let Ye=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([xe,et,Ue])=>{let ot=d("curl",Mt({lump:.4,freq:.6,round:!0,glow:.16}),H);return ot.position.set(xe,et,0),ot.scale.setScalar(Ue),ot}),ct=d(v,ii(t,.7),w);ct.renderOrder=-3,ct.position.y=.07;let Je=d(s.hatBush,A,w),ie={t:9};function be(xe,et){let Ue=r.mode==="title"?null:m(Ch,24);if(Je.visible=ie.t<2,Je.visible){let Ut=ie.t+=xe,_n=Zl(1,Ut/1.7);Je.position.set(ie.x+ie.s*4.5*_n,ie.y+5.5*Ut-2.2*Ut*Ut,ie.z+(4+9*Ut)*Ut),Je.rotation.set(Ut*5,Ut*7,Ut*3),Je.scale.setScalar(Zl(1,(2-Ut)*4))}if(!Ue||Vs(Ue.at-r.run)>110){k=null,H.visible=ct.visible=!1;return}(!k||k.q!==Ue)&&(k={q:Ue,n:0,big:0,wind:0,how:null,held:!1,lock:null,t:0});let ot=k,bt=(Ue.at-r.run)/er(r.speed,4);if(h()&&!ot.how&&!y.has(Ue)){for(let[Ut,_n,Ht]of[[1,5,.35],[2,3.9,.65],[3,2.8,1]])bt<_n&&ot.n<Ut&&(ot.n=Ut,ot.big=Ht,ot.wind=-.35*Ut,Zg(Ut));bt<1.55&&ot.n===3&&(ot.n=4,ot.big=0,ot.wind=1.5,ot.t=0,r.quake=1,Kg(),it.wake=3,ot.lock=ko(r.o+r.vo*.15,-6,6)),ot.n<4&&ot.n>1&&es()<xe*9*ot.n&&B(1,l(r.run+8)+(es()-.5)*22,2+es()*4,a(r.run+4+es()*16),1,.6,-13),ot.n===4&&bt<.02&&(ot.how=r.tall?"pass":Vs(r.o-ot.lock)>2.7?"miss":ot.held?"held":"blown",y.add(Ue),ot.how==="held"?(o.mateHead(R),o.treat(R.setY(R.y+.8),3),o.party(1.2),Ar(),o.count("held")):ot.how==="blown"?(o.mateHead(R),r.shock=1.4,o.slow(5,.9),B(8,R.x,R.y,R.z,2,3),Lo(),r.hat?(Je.geometry=s[r.hat],Object.assign(ie,{t:0,x:R.x,y:R.y,z:R.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat")):o.count("blown")):o.count("miss"))}else!ot.how&&ot.n<4&&(ot.n=0,ot.big=ot.wind=0);if(ot.n===4&&(ot.t+=xe,ot.wind=1.5*f1(-er(0,ot.t-.9)*2.4),ot.t<1.5)){for(let Ut=0;Ut<2;Ut++)if(es()<.55){let _n=34+es()*14;B(1,l(r.run+_n)+(es()-.5)*26,1+es()*5,a(r.run+_n),1,1.2,30+es()*10)}}let Vt=ot.n===4?ot.how?ot.t0=(ot.t0??0)-xe*34:bt*(er(r.speed,4)+24):99;if(H.visible=ct.visible=ot.n===4&&Vt>-22&&Vt<60&&ot.lock!==null,!H.visible)return;let Ft=r.run+Vt,Nt=Zl(1,ot.t*5);H.position.set(l(Ft)+ot.lock,1.75+.15*fi(et*17),a(Ft)),H.scale.setScalar(1.25*Nt),Ye.forEach((Ut,_n)=>{Ut.rotation.z=-et*(9+_n*2)+_n}),ct.position.x=H.position.x,ct.position.z=H.position.z,ct.scale.set(5*Nt,1,3.4*Nt),es()<xe*26&&B(1,H.position.x,1.6,H.position.z,3,2,20)}let le={wake:0,look:[0,0],lids:[.42,.42]},c=new It;w.add(c);let N=d("crocFace",f,c),C=d("crocFaceFar",f,c),j=b("crocFace"),he=.46,de=Mt({lump:.18,freq:.3,round:!0,glow:.06}),ve=["crocEye","crocLid","crocEyeFar","crocLidFar"].map(xe=>Xt(e[xe])),_e=[-5.1,5.1].map(xe=>{let et=new It;et.position.set(xe,6.7,-4.6),c.add(et);let Ue=d("crocEye",de,et),ot=d("crocLid",f,et);return Ue.rotation.order="YXZ",{g:et,ball:Ue,lid:ot,open:0,v:0}}),se=S(Xt(e.zed),Mt({lump:.4,freq:.6,round:!0,glow:.22}),3);function Pe(xe,et){let Ue=Kl-r.run,ot=r.mode!=="title"&&Ue<u();if(c.visible=j.visible=se.visible=ot,!ot){le.wake=0;return}let bt=l(Kl),Dt=a(Kl)-Eg,Vt=r.chestT||0,Ft=r.stage;N.visible=Ue<90,C.visible=!N.visible;for(let Ht of _e)Ht.ball.geometry=ve[N.visible?0:2],Ht.lid.geometry=ve[N.visible?1:3];c.position.set(bt,0,Dt),j.position.set(bt,.06,Dt),c.scale.set(1,1+.018*fi(z.p*2*tl-.6),1);let Nt=0,Ut=0;if(Ft==="go")Nt=Ue<46&&Ue>27?.34:0;else if(Ft==="chest")Nt=Vt>2&&Vt%4>2.9?.3:0;else if(Ft==="open")Nt=Vt<.8?0:1,Vt>2.05&&Vt<2.4&&(Nt=0),Vt>.8&&Vt<.8+xe*1.5&&Yl(),Vt>2.05&&Vt<2.05+xe*1.5&&j0();else if(Ft==="end"){let Ht=(Vt+.6)%5;Nt=Ht>4.4&&Ht<4.7?0:.85,Ht>4.4&&Ht-xe<=4.4&&j0()}else Ft==="leap"&&(Nt=Vt<2.7?1:0,Ut=Vt<2.6?1:0);let _n=Ft==="open"?Vt>.7:Ft==="end"||Ft==="leap"&&Vt<2.7;le.wake+=((_n?1:0)-le.wake)*so(5,xe),Ft==="open"&&Vt>.6&&!le.told&&(le.told=!0,it.wake=6),Ft==="go"&&(le.told=!1),R.set(l(r.run)+r.o,1.6,a(r.run)),_e.forEach((Ht,fn)=>{let En=fn?Nt:Ut;Ht.v+=((En-Ht.open)*190-Ht.v*22)*xe,Ht.open+=Ht.v*xe,Ht.lid.rotation.x=Uo(he,-.72,ko(Ht.open,0,1.1));let At=R.x-(bt+Ht.g.position.x),ci=R.y-6.7,Bn=R.z-(Dt-4.6),Wi=ko(Bv(At,Bn),-.45,.45),Ti=ko(-Bv(ci,Hv(At,Bn)),-.2,.26),pi=so(6,xe);Ht.ball.rotation.y+=(Wi-Ht.ball.rotation.y)*pi,Ht.ball.rotation.x+=(Ti-Ht.ball.rotation.x)*pi});for(let Ht=0;Ht<3;Ht++){let fn=(et/5.4+Ht/3)%1,En=ro(fn*5)*ro((1-fn)*4)*(1-le.wake)*(.8+1.7*fn);L(se,Ht,bt+8.6+3.2*fn+.7*fi(fn*9+Ht),9.4+9*fn,Dt-3+2*fn,En,0,.25*fi(et+Ht),.22*fi(et*1.4+Ht*2))}se.instanceMatrix.needsUpdate=!0}let re=Mt({backdrop:!0,up:!0,round:!0,lump:.07,freq:.3,haze:0,glow:.13}),it={wake:0,next:9,flick:0},Z=new It;w.add(Z);let Oe=["moonCat","moonShut","moonOpen","moonTail"].map(xe=>{let et=d(xe,re,Z);return et.renderOrder=-9.5,et}),[,rt,tt,yt]=Oe;yt.position.set(2.7,-4,-.6);let ft=[.05,.088,4.9],Pt=[-1.925,.034,3.3];Z.rotation.order="YXZ";function nt(xe,et){Z.visible=Et.uStorm.value<.3&&!Et.uMist.value,Et.uMoon.value=Z.visible?1:0;let[Ue,ot,bt]=r.mode==="title"?Pt:ft;R.set(fi(Ue)*No(ot),fi(ot),-No(Ue)*No(ot)),Et.uSunDir.value.copy(R),Z.position.copy(g.position).addScaledVector(R,300),Z.rotation.set(ot,-Ue,0),Z.scale.setScalar(bt),it.wake=er(0,it.wake-xe),(it.next-=xe)<0&&(it.next=13+es()*10,it.wake=er(it.wake,1.8));let Dt=it.wake>0;it.flick+=((Dt?1:0)-it.flick)*so(4,xe),tt.visible=Dt,rt.visible=!Dt,yt.rotation.z=.16*it.flick*fi(et*2.6)}let jt=24,je=3.4,gt=S(Xt(e.crumbFar),Mt({lump:.4,freq:.6,round:!0,glow:.62,tint:[1,.8,.3]}),jt);function on(xe){if(gt.visible=Et.uWet.value===0,!gt.visible)return;let et=Math.ceil((r.s-(r.mode==="title"||r.back?72:8))/je);for(let Ue=0;Ue<jt;Ue++){let ot=et+((Ue-et)%jt+jt)%jt,bt=(ot%141+141)%141,Dt=ot*je,Vt=xe*(.5+.3*O(bt,3))+bt,Ft=yn(Dt)+(bt%2?1:-1)*(6.4+5*O(bt,1))+1.3*fi(Vt),Nt=ro((Vs(Dt-r.s)<72?72-Vs(Dt-r.s):0)/14)*ro((Hv(Ft-g.position.x,-Dt-g.position.z)-4)/4);L(gt,Ue,Ft,1.2+2.6*O(bt,2)+.6*fi(Vt*1.7),-Dt+1.2*No(Vt*.9),(.2+.09*fi(xe*2.2+bt*2))*Nt)}gt.instanceMatrix.needsUpdate=!0}function Ln(){if(!h()||r.stage!=="go"||!P()||r.tall)return null;let xe=er(r.speed,4);if(Me&&!Me.how&&!Me.jump&&!y.has(Me.q)&&Le.visible){let et=(Me.q.at-r.run)/xe;if(et<1.7&&et>.08&&Me.q.side*r.o>-2.4)return{kind:"jump",tb:et}}if(k&&!k.how&&!k.held&&!y.has(k.q)&&k.n>2)return{kind:"hold"};if(te&&!te.how&&!te.five&&!y.has(te.g)){let et=r.run-te.g.at,Ue=-et/xe;if(Ue<2.2&&Ue>.1&&te.g.dir*r.o>te.o+2.3)return{kind:"five"}}return null}function Qt(){let xe=Ln();return xe?(o.count("fed"),xe.kind==="jump"?(Me.jump=!0,o.leap(er(0,xe.tb-.45)),"jump"):xe.kind==="hold"?(k.held=!0,el(),"hold"):(te.five=!0,y.add(te.g),Xh(),"five")):!1}return{root:w,step(xe,et){q(xe),wt(xe,et),Q(xe,et),be(xe,et),Pe(xe,et),nt(xe,et),on(et),K(xe)},fresh(){te=Me=k=null,ie.t=9,Je.visible=!1;for(let xe of V)xe.t=9;for(let xe of _e)xe.open=xe.v=0;le.wake=0,it.wake=0,z.swell=z.wind=0,w.visible=r.place===2,r.place!==2&&(Et.uHeave.value.set(0,0,0,0),Et.uSunDir.value.copy(Cl),Et.uMoon.value=0)},solids(xe){if(te)for(let et of[ue,ye])et.up>.3&&xe(et.g.position.x,et.g.position.z,et===ue?1.28:.72,et.g.position.y,et.g.position.y+5.6*et.size,mt,et,!0);if(c.visible&&Kl-r.run<40)for(let et of[-5,-2.5,0,2.5,5])xe(l(Kl-1.3)+et,a(Kl-1.3),2.2,0,3.2,null,null,!0)},whip(xe){if(!Me||Me.how&&Vs(Me.phi)>.98)return null;for(let et=1;et<Ne;et++){let Ue=Ct[et-1],ot=Ct[et];if((Ue.x-xe)*(ot.x-xe)>0)continue;let bt=(xe-Ue.x)/(ot.x-Ue.x||1);return{z:Uo(Ue.z,ot.z,bt),y:Uo(Ue.y,ot.y,bt)}}return null},shift(xe){for(let et of V)et.z+=xe;ie.z+=xe},meal:Ln,press:Qt,get five(){let xe=Ln();return xe&&xe.kind==="five"||te&&te.five&&r.run-te.g.at<.8?-te.g.dir:0},get holding(){return!!k&&k.held&&!k.how},drift(xe){return Nl.forEach(et=>{let Ue=et.at-r.run;Ue<36&&Ue>-5&&(xe=et.dir*1.5)}),Ul.forEach(et=>{let Ue=et.at-r.run;Ue<32&&Ue>-4&&(xe=et.side*1.2)}),Ch.forEach(et=>{let Ue=et.at-r.run;Ue<30&&Ue>-4&&(xe=0)}),xe},coinAt(xe){let et=Nl.find(ot=>xe>ot.at-28&&xe<ot.at+10);if(et)return et.dir*3.6;let Ue=Ul.find(ot=>xe>ot.at-28&&xe<ot.at+9);return Ue?-Ue.side*3.6:0},showAll(xe){for(let et of w.children)et.visible=xe;xe&&(w.visible=tt.visible=rt.visible=!0)},test:{get walk(){return te},get lash(){return Me},get blow(){return k},face:le,moon:it,mum:ue,kid:ye,tail:Le,head:c,eyes:_e,cat:Z,lungs:z,leaves:V,puff:H,hat:Je}}}var{min:ds,max:hr,abs:nn,sin:Kt,cos:Mi,exp:va,floor:fu,atan2:oo,PI:mi,random:jn,hypot:ip}=Math,xa=2*mi,O3=mn*2+Sr,Cr=(n,e,t)=>n<e?e:n>t?t:n,p1=(n,e,t)=>n+(e-n)*t,ao=(n,e)=>1-va(-n*e),ya=n=>(n=Cr(n,0,1),n*n*(3-2*n)),du=(n=0,e=0,t=0)=>new fe(n,e,t),Wv=1.12;function Gv({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:l,Z:a,seen:u,camera:g,onward:m,met:h}){let y=new It;n.add(y),y.visible=!1;let w=Mt({lump:.42,freq:.55,round:!0}),A=Mt({lump:.45,freq:.3,round:!0,snowy:!0,stiff:!0}),f=Mt({lump:.5,freq:.13,round:!0,snowy:!0,stiff:!0}),d=Mt({lump:.5,freq:.24,round:!0,snowy:!0,stiff:!0,baked:!0}),v=Mt({lump:.5,freq:.62,glow:.1,baked:!0,stiff:!0}),S=(Y,me,J=y)=>{let ke=new St(typeof Y=="string"?Xt(e[Y]):Y,me);return typeof Y=="string"&&(ke.name=Y),ke.frustumCulled=!1,J.add(ke),ke},b=[],T=Y=>(Y.geometry.boundingSphere.radius+=18,b.push(Y),Y),M=(Y=y)=>{let me=new It;return Y.add(me),me},p=new Ci(1,1);p.rotateX(-mi/2);let E=(Y,me,J)=>{let ke=new Ki(typeof Y=="string"?Xt(e[Y]):Y,me,J);return ke.frustumCulled=!1,ke.instanceMatrix.setUsage(Ml),y.add(ke),ke},D=Object.keys(Al),R=Math.max(4,Math.ceil(D.length/4)),P=(Y,me=1)=>{let J=Al[Y]*me,ke=12,ae=new Ci(J*2,J*2,ke,ke),ut=D.indexOf(Y),dt=ae.attributes.uv;ae.rotateX(-mi/2);for(let ln=0;ln<dt.count;ln++)dt.setXY(ln,(ut%4+dt.getX(ln))/4,(R-1-fu(ut/4)+dt.getY(ln))/R);let We=S(ae,ii(i,.6));return We.position.y=.06,We.renderOrder=-4,We},O=new Dn,L=new ti,I=new ls(0,0,0,"YXZ"),F=du(),V=du(),B=du(),K=()=>r.mode==="collect",z=(Y,me)=>{let J=Kt(Y*91.7+me*47.3)*9301.7;return J-fu(J)},k=(Y,me,J,ke,ae,ut,dt=ut,We=ut,ln=0,$t=0,tn=0)=>Y.setMatrixAt(me,O.compose(V.set(J,ke,ae),L.setFromEuler(I.set(ln,$t,tn)),F.set(ut,dt,We))),q=Y=>Y.lane&&xt.on?Rl(Y.at,Y.lane):l(Y.at),ee=Y=>!Y.lane||Y.lane===xt.lane,X=()=>r.mode!=="title",x=()=>r.tall&&r.car!=="dino",oe=(Y,me)=>{let J=Y.filter(ee);return r.back?J.findLast(ke=>ke.at<r.run+me):J.find(ke=>r.run<ke.at+me)},ue=Y=>Y.reduce((me,J)=>!me||nn(J.at-r.run)<nn(me.at-r.run)?J:me,null),ye=()=>hr(r.speed,4),te=Y=>X()&&nn(Y-r.run)<u(),Ge=60,Qe=E("woolTuft",w,Ge),Ke=Array.from({length:Ge},()=>({t:9,life:1}));function zt(Y,me,J,ke,ae,ut,dt=0){for(let We of Ke){if(!Y)break;if(We.t<We.life)continue;Y--;let ln=jn()*xa;Object.assign(We,{t:0,life:1.3+jn()*1,x:me+(jn()-.5)*ae,y:J+(jn()-.5)*ae*.5,z:ke+(jn()-.5)*ae,vx:Mi(ln)*ut,vy:ut*(.3+jn()*.7),vz:Kt(ln)*ut+dt,r:jn()*6,w:(jn()-.5)*7,k:.5+jn()*.55})}}function wt(Y){let me=0;for(let J of Ke)J.t+=Y,!(J.t>=J.life)&&(J.vy-=5*Y,J.vx*=va(-.9*Y),J.x+=J.vx*Y,J.y=hr(.15,J.y+J.vy*Y),J.z+=J.vz*Y,J.r+=J.w*Y,k(Qe,me++,J.x,J.y,J.z,J.k*ds(1,J.t*8,(J.life-J.t)*4,hr(0,ip(J.x-g.position.x,J.z-g.position.z)-1.5)/4),void 0,void 0,J.r,J.r*.7,J.r*.4));Qe.count=me,Qe.visible=me>0,Qe.instanceMatrix.needsUpdate=!0}let mt=[["sheepFine",10],["sheep",22],["sheepFar",26],["sheepDot",26]].map(([Y,me])=>Object.assign(E(Y,w,me),{name:"sheep"})),Ct=E(p,ii(t,.62),60),qe=[0,0,0,0],Le=0;Ct.renderOrder=-3;let Ne=(Y,me,J,ke,{pitch:ae=0,k:ut=1,squash:dt=0,fine:We=!1,top:ln=0}={})=>{let $t=ip(Y-g.position.x,J-g.position.z),tn=We?0:$t<36?1:$t<105?2:3,bn=mt[tn];if(qe[tn]<bn.instanceMatrix.count&&k(bn,qe[tn]++,Y,me,J,ut*(1+dt*.5),ut*(1-dt),ut*(1+dt*.5),ae,ke),ln||Le>=60||$t>170)return;let wn=hr(0,me)/In[1]*.7,Ve=(2.5+me*.12)*ut;k(Ct,Le++,Y-In[0]*wn,.05,J-In[2]*wn,Ve,1,Ve)},st=19,Be={said:0,next:0,moo:8};function Me(Y,me){Be.next-=Y,Be.moo-=Y,Be.moo<0&&X()&&(Be.moo=14+jn()*14,ql(.9+jn()*.25,.35+jn()*.3));let J=X()?r.run:r.s,ke=X()&&!r.back?24:150,ae=Math.ceil((J-(r.back?280:ke))/st),ut=fu((J+(r.back?24:X()?285:60))/st);for(let dt=ae;dt<=ut&&dt<ae+24;dt++){let We=dt*st+6*z(dt,1),ln=xt.on?Gn(We):0,$t=ln?dt%2?1:-1:0,tn=$t&&ln<26?$t:z(dt,2)<.5?-1:1,bn=$t*ln+tn*(10.3+.7*z(dt,3));if(z(dt,5)<.22||B0(We,bn)||X()&&We>O3-20)continue;let wn=oi(We)+bn,Ve=X()?a(We):-We,xn=We-J,Nn=nn(xn)<24&&(!$t||$t===xt.lane||!xt.lane),Un=Nn?ya((24-nn(xn))/8):0,pn=me*8.5+dt*2,Wn=nn(Kt(pn))*Un*.95,Ji=oo(-(l(r.run)+r.o-wn),-(-r.s-Ve)),ms=z(dt,4)*xa;Ne(wn,Wn,Ve,ms+oo(Kt(Ji-ms),Mi(Ji-ms))*Un,{k:1.08,pitch:.16*Mi(pn)*Un,squash:.1*Un*(nn(Kt(pn))<.25?1:-.4)}),Nn&&Be.said!==dt&&Be.next<0&&xn<16&&X()&&(Be.said=dt,Be.next=6+jn()*6,Hs(.9+.35*z(dt,6),.5))}}let He=[["lamb",6],["lambFar",8],["lambDot",10]].map(([Y,me])=>Object.assign(E(Y,w,me),{name:"lamb"})),Q=[0,0,0],H=[],Ye=0,ct=()=>{let Y=[];for(let me of Lg)jn()<.22&&!Y.some(J=>nn(J.at-me.at)<18&&nn(J.u-me.u)<14)&&Y.push(me);H=Y.map((me,J)=>({q:me,a:jn()*xa,v:0,k:jn()*7,kids:[0,1].map(ke=>({j:ke,x:0,z:0,yaw:0,step:jn(),hop:0}))}))};function Je(Y,me){if(Q.fill(0),Ye-=Y,X())for(let J of H){let{q:ke}=J,ae=ke.at-r.run;if(!te(ke.at)||!!ke.split!==xt.on)continue;let ut=oi(ke.at)+ke.u,dt=a(ke.at),We=Math.sign(ke.u-(ke.split?Math.sign(ke.u)*Gn(ke.at):0))||1,ln=nn(ae)<34;J.k=(J.k+Y)%7.5;let $t=J.k<4.4;J.v+=(($t?4.1:0)-J.v)*ao($t?3:2.2,Y),J.a+=J.v/1.55*Y,Ne(ut+We*3.3,0,dt-.4,We*1.2+.3*Kt(me*.4+ke.at),{k:1.05}),ln&&Ye<0&&!$t&&(Ye=5+jn()*5,Hs(1.75,.34),Hs(1.9,.26,.35));for(let tn of J.kids){let bn=J.a-tn.j*1.05,wn=ds(1,J.v/2.4),Ve=ut+1.55*Mi(bn),xn=dt+1.75*Kt(bn),Nn=oo(-(l(r.run)+r.o-Ve),-(-r.s-xn)),Un=wn>.35?oo(1.55*Kt(bn),-1.75*Mi(bn)):Nn;tn.yaw+=oo(Kt(Un-tn.yaw),Mi(Un-tn.yaw))*ao(9,Y),tn.step+=Y*(wn>.35?2.5:1.9);let pn=tn.step%1,Wn=wn>.35||Kt(me*.9+tn.j*2.4+ke.at)>.1?1:0;tn.hop+=(Wn-tn.hop)*ao(6,Y);let Ji=4*pn*(1-pn)*tn.hop,ms=Ji*(wn>.35?.42:.62),uo=tn.hop*(wn>.35?.42:.1)*Mi(pn*mi),Bo=.13*tn.hop*va(-pn*9),Ho=ip(Ve-g.position.x,xn-g.position.z),qr=Ho<34?0:Ho<90?1:2,Vo=He[qr];Q[qr]<Vo.instanceMatrix.count&&k(Vo,Q[qr]++,Ve,ms,xn,1+Bo*.5,1-Bo,1+Bo*.5,uo,tn.yaw+(tn.j&&Wn&&wn<.35?.5*Kt(me*1.9):0)),Le<60&&Ho<150&&k(Ct,Le++,Ve-In[0]*ms,.05,xn-In[2]*ms,1.35,1,1.35)}}He.forEach((J,ke)=>{J.count=Q[ke],J.visible=Q[ke]>0,J.instanceMatrix.needsUpdate=!0})}let ie=T(S("welcome",A)),be=P("welcome"),le=T(S("signpost",A)),c=P("signpost",1.25);le.scale.setScalar(1.25);function N(Y){if(ie.visible=be.visible=te(no),ie.visible){let me=oi(no),J=a(no),ke=ya((26-nn(no-r.run))/10);ie.position.set(me,0,J),be.position.set(me,.06,J),[[-4.6,.5],[5.2,-.4]].forEach(([ae,ut],dt)=>{let We=Y*8+dt*1.7;Ne(me+ae,11.46+nn(Kt(We))*.6*ke,J,mi+ut,{k:.95,pitch:.12*Mi(We)*ke,top:1})})}le.visible=c.visible=te(Fl),le.visible&&(le.position.set(oi(Fl),0,a(Fl)),c.position.set(oi(Fl),.06,a(Fl)))}let C=["shed","shedFar","shedDot"].map(Y=>{let me=T(S(Y,A));return me.scale.setScalar(Wv),me}),j=P("shed",Wv),he={cut:!1,done:!1};function de(Y){let me=vs-r.run,J=te(vs),ke=nn(me)<62?0:nn(me)<150?1:2;C.forEach((ae,ut)=>{ae.visible=J&&ut===ke,ae.position.set(oi(vs),0,a(vs))}),j.visible=J,j.position.set(oi(vs),.06,a(vs)),!(!J||!m())&&(!he.cut&&me<11&&me>0&&(he.cut=!0,s1()),he.cut&&!he.done&&me>-8&&jn()<Y*26&&zt(1,l(r.run)+r.o+(jn()-.5)*3,1.2+jn()*2.4,a(r.run+2),1,2.4),!he.done&&me<.5&&me>-20&&(he.done=!0,x()||(o.wool(!0),o.party(1.5),o.count("woolly")),zt(24,l(r.run)+r.o,2,a(r.run),2.6,4.4,-r.speed*.6),Hs(.75,1)))}let ve=8,_e=1.15,se=null,Pe=0;function re(Y,me){let J=X()?oe(Ol,26)||ue(Ol):null;if(!J||!xt.on||nn(J.at-r.run)>u()){se=null;return}(!se||se.q!==J)&&(se={q:J,how:null,wait:0,said:!1,crew:Array.from({length:ve},(We,ln)=>({i:ln,run:J.at-11+ln*3.1,o:-10.6-2.4*z(ln,1),y:0,t:-1,done:!1,yaw:0,paid:!1}))});let ke=ee(J)&&xt.lane&&m()&&!h.has(J),ae=J.at-r.run;ke&&ae<74&&!se.said&&(se.said=!0,Hs(.8,.9),Hs(1.1,.7,.25)),ke&&!se.how&&(!K()&&ae<30?Z():r.speed<1.2&&ae<22&&(se.wait+=Y,se.wait>3.2&&(se.how="shoo",h.add(J),Jh(),o.count("shoo")))),se.how==="leap"&&ae<-16&&h.add(J),ke&&(o.mateHead(B),se.top=ds(se.top??9,B.y));let ut=r.tall?7.6:Cr(((se.top??3)+1.3)/.88,5,7.6),dt=ds(-6.3,r.o-5.2);for(let We of se.crew){let ln=q(J)-oi(J.at),$t=()=>oi(We.run)+J.lane*Gn(We.run)+We.o,tn=a(We.run),bn=We.o,wn=5.2,Ve=0,xn=0,Nn=mi/2*.2*(We.i%3-1),Un=0;if(We.t>=0){We.t+=Y/_e;let pn=ds(1,We.t);pn<.62&&(We.mid+=Cr(r.o-We.mid,-8*Y,8*Y),We.to=2*We.mid-We.from),We.o=p1(We.from,We.to,pn),We.y=ut*4*pn*(1-pn),Ve=.75*(.5-pn),Nn=-mi/2,xn=-.1,!We.paid&&pn>.5&&(We.paid=!0,We.i%2&&o.treat(B.set($t(),We.y,tn),1)),pn>=1&&(We.t=-1,We.y=0,We.done=!0,We.land=0,fs())}else{if(se.how==="leap"&&!We.done){bn=dt,wn=13;let Wn=ke&&We.run-r.run<ye()*_e*.5+3.6&&We.run>r.run-3;Wn&&r.o-We.o<4.4?We.done=We.stay=!0:Wn&&(We.t=0,We.from=We.o,We.mid=r.o,We.to=2*r.o-We.o,$l(),Hs(.9+We.i*.07,.6),o.count("leaps"))}else se.how==="shoo"?(bn=9.2+2*z(We.i,2),wn=6):We.stay?(bn=ds(We.o,dt-.4),wn=13):We.done?(bn=hr(We.o,8.4+2*z(We.i,2)),wn=3):ke&&ae<66&&(bn=(We.i%3-1)*2.7+.8*z(We.i,3));let pn=Cr((bn-We.o)*6,-wn,wn);We.o+=pn*Y,Un=ds(1,nn(pn)/2),Un>.2?Nn=pn>0?-mi/2:mi/2:We.done?Nn=-mi/2+1.2*z(We.i,4):Nn=mi+.5*Kt(We.i*2),We.y=nn(Kt(me*11+We.i))*.42*Un,Ve=.1*Kt(me*11+We.i)*Un,We.land=(We.land??9)+Y,We.land<.5&&(xn=.22*va(-We.land*8)*Mi(We.land*24))}{let pn=We.run-r.run,Wn=We.o-r.o;if(J.lane===xt.lane&&pn>-r.reach[1]-.6&&pn<r.reach[0]+.8&&We.y<(se.top??3)+.5&&nn(Wn)<1.95){let Ji=(Wn<0?-1.95:1.95)-Wn;We.o+=Ji,We.t>=0&&(We.from+=Ji,We.to+=Ji,We.mid+=Ji)}}We.yaw+=oo(Kt(Nn-We.yaw),Mi(Nn-We.yaw))*ao(12,Y),Ne($t(),We.y,tn,We.yaw,{pitch:Ve,squash:xn,fine:We.t>=0||nn(We.run-r.run)<9&&se.how==="leap",k:1.12})}}let it=Y=>{Y.t>=0||(Y.land=0),Hs(1.2,.5)},Z=()=>{se.how="leap",Qg(),o.party(.9),o.count("whistle")},Oe=[0,1,2].map(Y=>{let me=M(),J=M(me),ke=Y>1,ae=S(p,ii(t,.66));if(me.rotation.order="YXZ",ae.renderOrder=-3,ke){J.position.y=.86;let We=M(J);return We.position.y=-.86,S("wombat",w,We),{g:me,body:J,sh:ae,wom:ke,q:null,step:0,feet:[[-.36,-.52],[.36,-.52],[-.4,.72],[.4,.72]].map(([ln,$t])=>{let tn=S("wombatLeg",w,We);return tn.position.set(ln,.5,$t),tn})}}let ut=S("rooLegs",w,J),dt=S("rooTail",w,J);return S("rooBody",w,J),ut.position.set(0,1.1,.18),dt.position.set(0,.95,.62),{g:me,body:J,legs:ut,tail:dt,sh:ae,wom:ke,q:null}}),rt=.56,tt=[],yt=(Y,me)=>{Y.how==="over"||Y.how==="away"||(Y.how="over",Y.hop=.02,Y.dir=Y.g.position.x<me?-1:1)},ft=()=>{tt=Sv.filter(()=>jn()<.38).map(Y=>({...Y,side:jn()<.5?-1:1,early:1.75+jn()*.75,stops:jn()<.4})).concat(Mv.filter(()=>jn()<.5).map(Y=>({...Y,wom:!0,side:jn()<.5?-1:1,early:2.5+jn()*.8,stops:jn()<.4})))},Pt={z:0,x:0,dx:0,a:0};function nt(Y,me){if(!X()||r.fly&&r.fly.on||Y.y>2.2||r.y>(Y.wom?1.5:2.6)||!ee(Y.q)||Y.q.lane&&!xt.lane)return!1;let J=x(),[ke,ae,ut]=J?[1.2,1.2,1.4]:r.body,dt=r.facing,We=Mi(dt),ln=Kt(dt),$t=Mi(Y.yaw),tn=Kt(Y.yaw),bn=Y.wom?1.36:1.05,wn=Y.wom?.6:.56,Ve=(ke+ae)/2,xn=(ke-ae)/2;Pt.dx=q(Y.q)+Y.o-l(r.run)-r.o;let Nn=Pt.dx+ln*xn,Un=-me+We*xn,pn=nn(Mi(dt-Y.yaw)),Wn=nn(Kt(dt-Y.yaw)),Ji=-Nn*ln-Un*We;return Pt.a=Ji,Pt.z=Ve+pn*bn+Wn*wn-nn(Ji)+(Ji>0?.02*r.speed:0),Pt.x=ut+Wn*bn+pn*wn-nn(Nn*We-Un*ln),Pt.x>0&&Pt.z>0&&pn*Ve+Wn*ut+bn>nn(Nn*tn+Un*$t)&&Wn*Ve+pn*ut+wn>nn(Nn*$t-Un*tn)}function jt(Y,me){let J=Pt.dx<0?-1:1,ke=Pt.a>0&&Pt.z<Pt.x;if(Y.how==="over"){Y.o+=J*(ke?ds(Pt.x,.12):Pt.x);return}let ae=!h.has(Y.q);h.add(Y.q),Y.how="over",Y.hop=.02,Y.dir=J,ke&&r.stage==="go"?(o.bump(),ae&&o.spill()):(Y.o+=J*Pt.x,r.vo=-J*3.4,_s()),Y.wom&&tp(1.25),ae&&(Ar(.4),o.count(Y.wom?"wombat":"roo"))}function je(Y,me){let J=(ae,ut)=>X()?tt.filter(dt=>!!dt.wom===ae&&xt.on&&nn(dt.at-r.run)<u()&&(dt.at>r.run-40||r.back)).sort((dt,We)=>nn(dt.at-r.run)-nn(We.at-r.run)).slice(0,ut):[],ke=[...J(!1,2),...J(!0,1)];for(let ae of Oe)if(!ke.includes(ae.q)){let ut=ke.find(dt=>!!dt.wom===ae.wom&&!Oe.some(We=>We.q===dt));ae.q=null,ut&&Object.assign(ae,{q:ut,dir:0,stopped:!1,o:ut.side*11.4,y:0,k:0,how:null,wait:0,yaw:-ut.side*.6,hop:0,land:9,calm:0})}for(let ae of Oe){if(ae.g.visible=ae.sh.visible=!!ae.q,!ae.q)continue;let ut=ae.q,dt=ut.at-r.run,We=dt/ye(),ln=ee(ut)&&m()&&!h.has(ut)&&(ut.lane?!!xt.lane:!0),$t=0,tn=.95,bn=-ut.side*.6+.3*Kt(me*.7);ln&&!ae.how&&We<ut.early&&dt>3&&(ae.how="go",ae.wom?tp():_s()),ln&&ae.how==="go"&&ut.stops&&!ae.stopped&&nn(ae.o)<1.4&&ae.hop===0&&dt>2&&(ae.stopped=!0,ae.how="stare"),ae.how==="stare"&&(ae.wait+=Y,(ae.wait>1.5||dt<-4)&&(ae.how="go")),ae.how&&(ae.calm-=Y,dt<-10&&h.add(ut)),ae.wom?ae.how==="go"?$t=4.3:ae.how==="away"?$t=6.2:ae.how==="over"&&($t=7.4,tn=.8):ae.how==="go"?$t=6.4:ae.how==="away"?($t=8.6,tn=1.7):ae.how==="over"&&($t=9.5,tn=4.2);let wn=ae.dir||-ut.side,Ve=ae.o*wn>13.5;if(ae.wom&&$t&&!Ve&&ae.how!=="over"){ae.o+=wn*$t*Y,ae.y=0,bn=wn>0?-mi/2:mi/2;let ms=fu(ae.step*2);ae.step+=Y*$t*.62,fu(ae.step*2)!==ms&&nn(dt)<40&&r1(fu(ae.step*2)%2)}else if($t&&!Ve){let ms=ae.how==="over"?.95:ae.how==="away"?.72:rt;ae.hop+=Y/ms,ae.o+=wn*$t*Y,ae.y=tn*4*ae.hop*(1-ae.hop),bn=wn>0?-mi/2:mi/2,ae.hop>=1&&(ae.hop=0,ae.y=0,ae.land=0,nn(dt)<40&&!ae.wom&&$l(),ae.how!=="go"&&(ae.how="away"))}else ae.hop>0?(ae.hop=ds(1,ae.hop+Y/rt),ae.y=tn*4*ae.hop*(1-ae.hop),ae.hop>=1&&(ae.hop=0,ae.land=0)):(ae.y=0,ae.how==="stare"?bn=mi:Ve&&(bn=wn>0?-2.4:2.4));nt(ae,dt)?jt(ae,ln):ln&&ae.how&&dt<-r.body[1]-1&&(h.add(ut),o.count(ae.wom?"wombatPast":"rooPast")),ae.land+=Y,ae.yaw+=oo(Kt(bn-ae.yaw),Mi(bn-ae.yaw))*ao(10,Y);let xn=ae.hop,Nn=xn>0?Kt(xn*mi):0,Un=.16*va(-ae.land*7)*Mi(ae.land*22),pn=q(ut)+ae.o,Wn=a(ut.at);if(ae.g.position.set(pn,ae.y,Wn),ae.g.rotation.y=ae.yaw,ae.g.scale.set(1+Un*.5,1-Un,1+Un*.5),ae.wom){let ms=ae.how==="over"||!$t||Ve?0:1,uo=ae.how==="over";ae.body.rotation.set(uo?-2*mi*xn*xn*(3-2*xn):0,0,ms*.085*Kt(ae.step*2*mi)),ae.body.position.y=.86+ms*.05*nn(Kt(ae.step*2*mi)),ae.feet.forEach((Ho,qr)=>{let Vo=(ae.step+(qr===0||qr===3?0:.5))*2*mi;Ho.rotation.x=uo?qr<2?1.1:-1.1:ms*.62*Kt(Vo),Ho.position.y=.5+ms*.1*hr(0,Mi(Vo))});let Bo=ae.y/In[1]*.7;ae.sh.position.set(pn-In[0]*Bo,.06,Wn-In[2]*Bo),ae.sh.scale.set(2.3,1,2.3);continue}ae.body.rotation.x=-.42*Nn+.03*Kt(me*1.7),ae.legs.rotation.x=xn>0?(xn<.6?-1*Kt(xn/.6*mi*.5):p1(-1,.45,(xn-.6)/.4))+.42*Nn:0,ae.tail.rotation.x=xn>0?-.45*Nn+.42*Nn:0;let Ji=ae.y/In[1]*.7;ae.sh.position.set(pn-In[0]*Ji,.06,Wn-In[2]*Ji),ae.sh.scale.set(2.9+ae.y*.2,1,2.9+ae.y*.2)}}let gt=()=>xt.lane||1,on=[],Ln=["bale","baleFar"].map(Y=>{let me=Xt(e[Y]);return me.computeBoundingBox(),on.push(me.boundingBox.max.y),E(me,A,3)}),Qt=[0,1,2].map(Y=>({k:Y*.37,n:Y,land:9})),xe=!1;function et(Y,me){let J=te(ca)&&xt.on,ke=ca-r.run,ae=nn(ke)>60?1:0;Ln.forEach((ut,dt)=>{ut.visible=J&&dt===ae}),J&&(Qt.forEach((ut,dt)=>{let We=ca+(dt-1)*3.9,ln=gt()*(Gn(We)+8.5),$t=oi(We)+ln,tn=a(We),bn=2.6+.7*z(ut.n,2);ut.k+=Y/(.92+.1*bn),ut.land+=Y,ut.k>=1&&(ut.k-=1,ut.n++,ut.land=0,nn(ke)<26&&!dt&&_s());let wn=va(-ut.land*7),Ve=on[0]*(1-.26*wn*Mi(ut.land*16))-.06+bn*4*ut.k*(1-ut.k),xn=ut.n%2?xa*ya((ut.k-.12)/.76):0,Nn=gt()*.9+.7*Kt(ut.n*2.1+dt),Un=.95;k(Ln[ae],dt,$t,0,tn,1.05*(1+.1*wn),1-.26*wn*Mi(ut.land*16),1.05*(1+.1*wn),0,.5+dt*.4);let pn=xn+.1*Kt(ut.k*xa),Wn=Un*Kt(pn);Ne($t-Wn*Kt(Nn),Ve+Un-Un*Mi(pn),tn-Wn*Mi(Nn),Nn,{pitch:pn,squash:ut.land<.4?.22*wn*Mi(ut.land*22):0,k:1}),k(Ct,Le++,$t,.05,tn,3.1,1,3.1)}),Ln[ae].instanceMatrix.needsUpdate=!0,!xe&&m()&&ke<3&&(xe=!0,o.treat(B.set(q({at:ca,lane:xt.lane})+gt()*8,4.5,a(ca)),2),o.party(1.1),Hs(1.15,.8),Ar(.3),o.count("bales")))}let Ue=M(),ot=["cow","cowFar","cowDot"].map(Y=>S(Y,w,Ue)),bt=[[0,.1,0],[.12,1.3,2.4],[-.1,.8,4.4]].flatMap(([Y,me,J],ke)=>["balloons","bunchFar"].map(ae=>{let ut=S(ae,w,Ue);return ut.position.set(Y,2.2,me-.5),ut.scale.setScalar(1.75),ut.rotation.y=J,ut.i=ke,ut.far=ae==="bunchFar",ut})),Dt=0;Ue.rotation.order="YXZ";function Vt(Y){let me=jc-r.run;if(!(Ue.visible=te(jc)&&xt.on&&!!xt.lane))return;let ke=oi(jc)+xt.lane*Gn(jc)-7.4-Cr(me,-40,110)*.1+.9*Kt(Y*.37),ae=5.6+.6*Kt(Y*.8),ut=a(jc),dt=nn(me)<26?0:nn(me)<80?1:2;ot.forEach((We,ln)=>{We.visible=ln===dt}),Ue.position.set(ke,ae,ut),Ue.rotation.set(.1*Kt(Y*.9),-1.15+.25*Kt(Y*.31),.13*Kt(Y*.7));for(let We of bt)We.visible=We.far===nn(me)>34,We.rotation.z=.06*Kt(Y*1.3+We.i*2)-.08*Kt(Y*.7);k(Ct,Le++,ke-In[0]*4,.05,ut-In[2]*4,4.6,1,4.6),m()&&me<48&&Dt<1&&(Dt=1,ql(.85,.8)),m()&&me<5&&Dt<2&&(Dt=2,ql(1.2,.9),o.treat(B.set(ke,ae+.6,ut),3),o.party(1.1),o.count("daisy"))}let Ft=M(),Nt=["","Far"],Ut=Nt.map(Y=>S("tractor"+Y,w,Ft)),_n=M(Ft),Ht=Nt.map(Y=>S("cart"+Y,w,_n)),fn=M(Ft),En=Nt.map(Y=>S("farmer"+Y,w,fn)),At=1.28;Ft.rotation.order="YXZ",_n.position.set(0,0,At);for(let Y of Ht)Y.position.z=-At;fn.position.set(0,.98,.62);let ci=[[-.8,.8,.52,1.54],[.8,.8,.52,1.54],[-.66,.42,-1.32,.8],[.66,.42,-1.32,.8]].map(([Y,me,J,ke])=>{let ae=S("wheel",w,Ft);return ae.position.set(Y,me,J),ae.scale.setScalar(ke),ae.k=ke,ae}).concat([-.9,.9].map(Y=>{let me=S("wheel",w,_n);return me.position.set(Y,.46,2.45-At),me.scale.setScalar(.88),me.k=.88,me})),Bn={run:Ja.from,v:0,next:0,left:7,rear:9,beat:0,roll:0,met:!1,bye:!1};function Wi(Y,me){let J=Bn,ke=J.run-r.run;if(!(Ft.visible=te(J.run)&&xt.on&&!!xt.lane))return;let ut=m()&&r.stage==="go"&&ke<34&&ke>-6&&J.run<Ja.to-.3,dt=ut?Cr(r.speed+(9.5-ke)*.9,ke>14?3.5:0,19):0;dt=ds(dt,(Ja.to-J.run)*1.3),J.v+=(dt-J.v)*ao(dt>J.v?2.2:4,Y),J.run+=hr(0,J.v)*Y,J.rear+=Y;let We=xn=>oi(xn)+xt.lane*(Gn(xn)+Ja.off+.35*Kt(xn*.16)),ln=We(J.run),$t=oo(-(We(J.run+1.5)-We(J.run-1.5)),3),tn=ds(1,J.v/9),bn=J.rear<1.3?.42*Kt(ds(1,J.rear/1.3)*mi):0,wn=nn(ke)<34?0:1,Ve=nn(Kt(me*13))*.05*tn+(J.v<1&&nn(ke)<30?.12*nn(Kt(me*6)):0);Ft.position.set(ln,.8*(1-Mi(bn))+.03*tn*Kt(me*29)-.02,a(J.run)),Ft.rotation.set(bn,$t,.03*tn*Kt(me*11)),_n.rotation.x=-bn+.02*tn*Kt(me*9),_n.rotation.y=.5*(oo(-(We(J.run-1.4)-We(J.run-4.4)),3)-$t),fn.position.y=.98+Ve,fn.rotation.y=J.v<1&&nn(ke)<30?.3*Kt(me*1.4):0;for(let xn of[Ut,Ht,En])xn.forEach((Nn,Un)=>{Nn.visible=Un===wn});J.roll-=J.v*Y;for(let xn of ci)xn.visible=!wn,xn.rotation.x=J.roll/(.52*xn.k);for(let[xn,Nn]of[[0,4],[2.5,3.2]])k(Ct,Le++,ln-In[0]*.6+Kt($t)*xn,.05,a(J.run)-In[2]*.6+Mi($t)*xn,Nn,1,Nn*1.1);J.v>1&&nn(ke)<45&&(J.beat+=Y*(5+J.v*.35),J.beat>=1&&(J.beat-=1,J.n=(J.n||0)+1,Yg(J.n),J.n%4===0&&o.puffs(B.set(ln,0,a(J.run)+1),1))),ut&&(!J.met&&ke<20&&(J.met=!0,J0(),Hs(1.1,.7,.5),o.count("tractor")),J.met&&!K()&&J.rear>9&&J.run>(Ja.from+Ja.to)/2&&!J.tooted&&Ti(),(J.next-=Y)<0&&ke<15&&J.left>0&&J.v>3&&(J.left--,J.next=.95,o.treat(B.set(ln+Kt($t)*2.4,1.7,a(J.run)+2.4),1),cu(),o.count("spill2")))}let Ti=()=>{Bn.tooted=!0,Bn.rear=0,J0(),Hs(1.3,.8,.4),o.party(1.2),o.treat(B.set(l(Bn.run),2.6,a(Bn.run)),2),o.count("wheelie")},pi=()=>Oe.find(Y=>Y.q&&ee(Y.q)&&m()&&!h.has(Y.q)&&(Y.how==="go"||Y.how==="stare")&&Y.q.at-r.run>3&&(Y.q.at-r.run)/ye()<1.9&&nn(Y.o)<6),U=M(),ce=["bigBody","bigBodyFar"].map(Y=>S(Y,f,U)),Ie=M(U),Ae=[S("bigHead",f,Ie),S("bigEyes",w,Ie),S("bigLids",f,Ie),S("bigHeadFar",f,Ie)],Ce=S("bigTail",f,U),$e=P("bigBody");Ie.position.set(-10.8,14.6,1.6),Ce.position.set(9,14,0),Ie.rotation.order="YXZ";let Rt={shake:9,said:!1,tickle:!1};function Fe(Y,me){let J=Vi.at-r.run,ke=xt.on&&te(Vi.at);if(U.visible=$e.visible=ke,!ke)return;let ae=q(Vi),ut=a(Vi.at),dt=ee(Vi)&&xt.lane&&m()&&!h.has(Vi),We=ya((26-nn(J))/14)*(xt.lane===1?1:0);Rt.shake+=Y;let ln=va(-Rt.shake*1.4)*Kt(Rt.shake*17);U.position.set(ae,0,ut),U.rotation.z=.022*ln,U.scale.set(1,1+.008*Kt(me*1.2)+.02*ln,1),$e.position.set(ae,.06,ut),ce.forEach((Un,pn)=>{Un.visible=nn(J)>95==!!pn}),Ae[0].visible=nn(J)<=95,Ae[3].visible=!Ae[0].visible,dt&&J<62&&!Rt.said&&(Rt.said=!0,Hs(.42,1)),o.mateHead(B);let $t=B.x-(ae-10.8),tn=B.y-14.6,bn=B.z-(ut+1.6),wn=Cr(oo($t,nn(bn)+6),-.85,1),Ve=Cr(-oo(tn,ip($t,bn)),-.2,.62),xn=ao(3.5,Y);Ie.rotation.y+=((J>-4?wn:.2)-Ie.rotation.y)*xn,Ie.rotation.x+=((J>-4?Ve*p1(.5,1,We):0)-Ie.rotation.x)*xn,Ie.rotation.z=.05*Kt(me*1.1)+.05*ln;let Nn=Kt(me*.8)>.985||Rt.shake<.9;if(Ae[1].visible=!Nn,Ae[2].visible=Nn,Ce.rotation.z=(.1+.32*va(-Rt.shake*.6))*Kt(me*(Rt.shake<4?11:3)),dt&&J<.4){h.add(Vi);let Un=Rt.tickle||!K();Rt.shake=Un?0:2,Un?(o.treat(B.set(l(r.run)+r.o,6.6,a(r.run)-1),4),o.party(1.6),Ar(),Hs(.5,1,.35),zt(14,l(r.run)+r.o,6.6,a(r.run+1),4,1.6,-r.speed*.7),o.count("tickle")):(Hs(.42,.8),o.count("under"))}}let Lt=14.6,W=15,pe=8.75,De=.42,Re=6.4,ht=S("swing",d),lt=S("bigRotor",d),vt=S("dish",d),Tt=P("swing"),ze=S(p,ii(t,.7));lt.rotation.order="YXZ",ze.renderOrder=-3;let Se=[55,115,180,245,305],Zt=E(s.coin,v,Se.length),Ee={q:null,a:0,t:-1,got:0},Wt=du();function an(Y,me){let J=X()?oe($a,60)||ue($a):null,ke=!!J&&xt.on&&nn(J.at-r.run)<u();for(let Un of[ht,lt,vt,Tt,ze,Zt])Un.visible=ke;if(!ke){Ee.q=null,r.fly=null;return}Ee.q!==J&&(Ee={q:J,a:xt.lane?0:1,t:-1,got:0});let ae=q(J),ut=a(J.at),dt=zr(J.at,J.lane*Gn(J.at)),We=J.at-r.run,ln=ui(J),$t=null;if(Ee.t>=0){let Un=Ee.a;Ee.t+=Y;let pn=ds(1,Ee.t/Re);for(Ee.a=xa*(pn-.85*Kt(xa*pn)/xa),Un<.35&&Ee.a>=.35&&ma(),Un<mi&&Ee.a>=mi&&(pa(),o.party(1.6));Ee.got<Se.length&&Ee.a>Se[Ee.got]*mi/180;){let Wn=Se[Ee.got++]*mi/180;o.treat(B.set(ae,dt+W-(Lt-4.6)*Mi(Wn),ut-(Lt-4.6)*Kt(Wn)),1)}pn>=1&&(Ee.t=-1,Ee.a=0,Ee.done=!0,h.add(J),fs(),o.count("ride"))}else ln?(Ee.a+=(.035*Kt(me*1.4)*ya((nn(We)-9)/6)-Ee.a)*ao(2.5,Y),We<.14&&We>-2&&nn(Ee.a)<.05&&(Ee.t=0,Yl(),o.party(1.2))):xt.lane!==J.lane?Ee.a=(Ee.a+Y*.45)%xa:(We<-5.5||We>9||!Ee.done)&&(Ee.a+=(mi-Ee.a)*ao(1.8,Y));let tn=Ee.a,bn=ae,wn=dt+W-Lt*Mi(tn),Ve=ut-Lt*Kt(tn);ht.position.set(ae-pe,dt,ut),ht.rotation.y=mi/2,lt.position.set(ae-pe+6,dt+W,ut),lt.rotation.set(0,mi/2,mi+tn),vt.position.set(bn,wn,Ve);let xn=Math.min(1.16,(hr(...r.reach)-.1)/2.5);vt.scale.set(xn,1,xn),vt.rotation.set(.04*Kt(me*2.3),tn,.05*Kt(me*1.7)*(Ee.t>=0?1:.3)),Tt.position.set(ae-pe,.06,ut);let Nn=wn-dt-.4;ze.position.set(bn-In[0]*Nn*.35,.07,Ve-In[2]*Nn*.35),ze.scale.set(7.2+Nn*.05,1,7.2+Nn*.05),Zt.visible=!h.has(J)&&xt.lane===J.lane&&!x(),Se.forEach((Un,pn)=>{let Wn=Un*mi/180,Ji=pn<Ee.got;k(Zt,pn,ae,dt+W-(Lt-4.6)*Mi(Wn),ut-(Lt-4.6)*Kt(Wn),Ji?0:1.1,void 0,void 0,0,me*2+pn)}),Zt.instanceMatrix.needsUpdate=!0,ee(J)&&xt.lane&&(Ee.t>=0||Ee.done||ln)&&nn(We)<6&&($t={y:Ee.t>=0?Lt*(1-Mi(tn))+De:De*ya((4.9-nn(We))/1.3),z:Ee.t>=0?-Lt*Kt(tn):0,on:Ee.t>=0,flat:Ee.t>=0?1:ya((4.9-nn(We))/1.3),lean:Wt.set(0,1,0).applyQuaternion(vt.quaternion)}),r.fly=$t}let ui=Y=>ee(Y)&&!!xt.lane&&m()&&!x()&&!h.has(Y)&&r.stage==="go",Hn=M(),Qn=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([Y,me,J])=>{let ke=S("curl",Mt({lump:.4,freq:.6,round:!0,glow:.16,stiff:!0}),Hn);return ke.position.set(Y,me,0),ke.scale.setScalar(J),ke}),qt=S(p,ii(t,.7));qt.renderOrder=-3,qt.position.y=.07;let dn=S(s.hatBush,w),Fn={t:9},sn=null,Cn=0;function ki(Y,me){if(dn.visible=Fn.t<2,dn.visible){let dt=Fn.t+=Y,We=ds(1,dt/1.7);dn.position.set(Fn.x+Fn.s*4.5*We,Fn.y+5.5*dt-2.2*dt*dt,Fn.z+(4+9*dt)*dt),dn.rotation.set(dt*5,dt*7,dt*3),dn.scale.setScalar(ds(1,(2-dt)*4))}let J=o.sky().wind||0,ke=X()&&xt.on&&xt.lane?oe(Pg,24):null,ae=ke&&nn(ke.at-r.run)<100?sn&&sn.q===ke?sn:sn={q:ke,big:0,n:0,how:null,held:!1,lock:null,t:0}:sn=null,ut=J*(.42+.2*Kt(me*1.3)+.12*Kt(me*3.1))-.05*Kt(me*.9);if(Hn.visible=qt.visible=!1,ae){let dt=(ke.at-r.run)/ye();if(m()&&!ae.how&&!h.has(ke)){if(dt<3.6&&ae.n<1&&(ae.n=1,ae.big=.55,ep(.5,2.6)),dt<1.6&&ae.n===1&&(ae.n=2,ae.big=1.7,ae.t=0,ae.lock=Cr(r.o+r.vo*.15,-6,6),ep(1,2)),ae.n===2&&dt<.02){h.add(ke),o.mateHead(B);let ln=nn(r.o-ae.lock)<2.9;o.woolly()&&(o.wool(!1),zt(46,l(r.run)+r.o,2,a(r.run),3.2,4.6,9),cu(),o.count("fleeced")),ae.how=x()?"pass":ae.held?"held":ln?"blown":"miss",ae.how==="held"?(o.treat(B.setY(B.y+.8),3),o.party(1.2),Ar(),o.count("held")):ae.how==="blown"?(r.shock=1.3,o.slow(5.5,.9),Lo(),r.hat&&(dn.geometry=s[r.hat],Object.assign(Fn,{t:0,x:B.x,y:B.y,z:B.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat"))):o.count("miss")}}else ae.how||(ae.n=0,ae.big=0);if(ae.n===2){ae.t+=Y,ae.big=1.7*va(-hr(0,ae.t-1.7)*2.2),ae.t<2.2&&jn()<Y*14&&zt(1,l(r.run+20+jn()*20)+(jn()-.5)*22,1+jn()*4,a(r.run+24+jn()*14),1,1.2,26+jn()*10);let ln=ae.how?ae.d0=(ae.d0??0)-Y*34:dt*(ye()+22);Hn.visible=qt.visible=ln>-22&&ln<60;let $t=r.run+ln,tn=ds(1,ae.t*5);Hn.position.set(l($t)+ae.lock,1.75+.15*Kt(me*17),a($t)),Hn.scale.setScalar(1.3*tn),Qn.forEach((bn,wn)=>{bn.rotation.z=-me*(9+wn*2)+wn}),qt.position.x=Hn.position.x,qt.position.z=Hn.position.z,qt.scale.set(5*tn,1,3.4*tn),jn()<Y*20&&zt(1,Hn.position.x,1.6,Hn.position.z,3,2,18)}ut=hr(ut,ae.big*(1+.12*Kt(me*11)))}Cn+=(ut-Cn)*ao(ut>Cn?5:2.2,Y),Et.uHeave.value.set(0,0,0,Cn),o.mills(Cr(hr(J*.7,Cn*.8),0,1.4)),uu(X()?Cr(J*.6+(ae?ae.big*.35:0),0,1):0)}let Ds=null;function ps(){let Y=Ev.find(me=>r.run>me+2&&r.run<me+7);Y&&Y!==Ds&&xt.lane===-1&&m()&&r.stage==="go"&&r.speed>6&&r.y<.05&&(Ds=Y,o.hop(4.4),_s(),o.party(.7),o.count("hop"))}function xi(){if(!m()||r.stage!=="go"||!K())return null;if(se&&!se.how&&ee(se.q)&&xt.lane&&!h.has(se.q)){let Y=se.q.at-r.run;if(Y<44&&Y>8)return{kind:"whistle"}}if(Bn.met&&!Bn.tooted&&Bn.v>3&&nn(Bn.run-r.run)<16)return{kind:"toot"};if(pi())return{kind:"horn"};if(!Rt.tickle&&ee(Vi)&&xt.lane&&!h.has(Vi)){let Y=(Vi.at-r.run)/ye();if(Y<1.9&&Y>.1)return{kind:"tickle",tb:Y}}return sn&&!sn.how&&!sn.held&&sn.n>0&&!x()&&!h.has(sn.q)?{kind:"hold"}:null}function lo(){let Y=xi();if(!Y)return!1;if(o.count("fed"),Y.kind==="whistle")Z();else if(Y.kind==="toot")Jh(),Ti();else if(Y.kind==="horn"){let me=pi();h.add(me.q),me.how="over",me.hop=hr(me.hop,.02),me.dir=me.o-r.o<0?-1:1,Jh(),o.party(1),o.treat(B.set(q(me.q)+me.o,2.4,a(me.q.at)),2),o.count("toot")}else Y.kind==="tickle"?(Rt.tickle=!0,o.leap(hr(.1,Y.tb))):(sn.held=!0,el());return Y.kind}let qi=()=>Ee.t>=0,co={on:!1,p:du(),l:du()};return{root:y,meal:xi,press:lo,lead:an,step(Y,me){qe.fill(0),Le=0,N(me),de(Y),re(Y,me),je(Y,me),et(Y,me),Vt(me),Wi(Y,me),Fe(Y,me),ki(Y,me),ps(),Me(Y,me),Je(Y,me),wt(Y),mt.forEach((J,ke)=>{J.count=qe[ke],J.visible=qe[ke]>0,J.instanceMatrix.needsUpdate=!0}),Ct.count=Le,Ct.visible=Le>0,Ct.instanceMatrix.needsUpdate=!0},fresh(){y.visible=r.place===3,se=sn=Ds=null,ft(),ct();for(let Y of Oe)Y.q=null;xe=!1,Dt=0,Bn={run:Ja.from,v:0,next:0,left:7,rear:9.5,beat:0,roll:0,met:!1},Rt={shake:9,said:!1,tickle:!1},Ee={q:null,a:0,t:-1,got:0},he={cut:!1,done:!1},Fn.t=9,dn.visible=!1,Cn=0,r.fly=null,o.wool(!1);for(let Y of Ke)Y.t=9;r.place===3?Et.uHeave.value.set(0,0,0,0):uu(0)},solids(Y){if(se)for(let me of se.crew)Y(oi(me.run)+se.q.lane*Gn(me.run)+me.o,a(me.run),.8,me.y,me.y+1.62,it,me);for(let me of Oe)me.q&&Y(me.g.position.x,me.g.position.z,me.wom?.95:.72,me.y,me.y+(me.wom?1.5:3.3),yt,me,!0);if(Ft.visible){let{x:me,z:J}=Ft.position,ke=Ft.rotation.y;Y(me,J,1.35,0,3.4,null,null,!0),Y(me+Kt(ke)*2.6,J+Mi(ke)*2.6,1.15,0,2.6,null,null,!0)}},shift(Y){for(let me of Ke)me.z+=Y;Fn.z+=Y},five:0,get holding(){return!!sn&&sn.held&&!sn.how},get tied(){return qi()||!!Ee.q&&ui(Ee.q)&&nn(Ee.q.at-r.run)<9},speed(Y){if(qi())return 0;let me=J=>{let ke=J-r.run;ke>-2&&(Y=ds(Y,hr(ke*1.5,ke<.12?0:.8)))};if(Ee.q&&ui(Ee.q)&&me(nn(Ee.a)<.12||Ee.q.at-r.run<6?Ee.q.at:Ee.q.at-9),se&&ee(se.q)&&xt.lane&&m()){let J=se.q.at-r.run;!se.how&&!h.has(se.q)&&J<60?me(se.q.at-17):se.how==="leap"&&J<20&&J>-14?Y=ds(Y,7.2):se.how==="shoo"&&J>4&&se.crew.some(ke=>ke.o<5)&&(Y=ds(Y,1.5))}return Y},edge(Y,me,J){if(J(no,4,r.tall?4:4.8),J(vs,8,3.3),me===xt.lane&&(J(ca,7,5.4),J(Bn.run,4,5)),xt.lane===1&&J(Vi.at,8,3.8),xt.lane===-1)for(let ke of $a)me<0&&J(ke.at,5,4.4);return Y},inner(Y,me){let J=Gn(me);return xt.lane&&Y===-xt.lane&&J>.8?Cr(J-7,1.4,8.8):8.8},drift(Y){return Ee.q&&ui(Ee.q)&&Ee.q.at-r.run<24?0:r.run>vs-20&&r.run<vs+10?Cr(Y,-2.6,2.6):Y},wander(Y){return Y*.8},gaze(Y){let me=se&&se.how==="leap"&&se.q.at+12>r.run||X()&&xt.lane===1&&!r.back&&r.run>Vi.at-75&&r.run<Vi.at-6;return Pe+=((me?1:0)-Pe)*ao(2,Y),Pe},headroom(){let Y=(me,J,ke)=>me-r.run<J&&me-r.run>-ke;return Y(vs,24,10)||Y(no,14,3)||xt.lane&&(Y(Vi.at,20,12)&&Vi.lane===xt.lane||Ol.some(me=>me.lane===xt.lane&&Y(me.at,44,14)))?0:1},low(){return ya((r.run-vs+12)/8)*ya((vs+24-r.run)/8)},busy(Y,me){return nn(Y-vs)<16||[Vi,...Ol,...Pg].some(J=>J.lane===me&&Y>J.at-46&&Y<J.at+18)||tt.some(J=>(J.lane||0)===me&&Y>J.at-24&&Y<J.at+8)},tight(Y,me){return nn(Y-vs)<11||nn(Y-no)<3||[Vi,...$a].some(J=>J.lane===me&&nn(Y-J.at)<11)||Ol.some(J=>J.lane===me&&Y>J.at-18&&Y<J.at+17)},camera(Y,me){if(!qi()&&!(co.on&&Ee.done&&Ee.q.at-r.run>-3))return co.on=!1,!1;co.on=!0;let J=r.fly||{y:0,z:0},ke=q(Ee.q),ae=a(Ee.q.at);return Y.set(ke+18.5,5.4+.62*J.y,ae+15.5+.35*J.z),me.set(ke-1.5,2.6+.8*J.y,ae-1+.7*J.z),!0},showAll(Y){for(let me of y.children)me.visible=Y;for(let me of b)me.frustumCulled=!Y;if(Y){y.visible=!0;for(let me of[...mt,...He,Ct,Qe,Zt])me.count=1}},test:{roos:Oe,get twins(){return H},set twins(Y){H=Y},get leaps(){return tt},set leaps(Y){tt=Y},get mob(){return se},get huge(){return Rt},get wheel(){return Ee},get blow(){return sn},get shorn(){return he},get air(){return Cn}}}}var di=mn*2+Sr,Ql=[{at:Il,side:-1},{at:Il+mn,side:1}],il=[{at:ar,sharks:1},{at:ar+mn,sharks:2}],rp=[{at:Ya},{at:Ya+mn}],ec=n=>n.place===3?Kc.filter(e=>!e.lane||e.lane===xt.lane):rp,tc=n=>n.place?[]:il,qv=di-8.5,sp=1.7,Xv=1,z3=8.5,Zh=2.5,B3=5,{min:Fo,max:Oi,abs:Ii,sin:hn,cos:_a,exp:Jv,atan2:H3,asin:V3,floor:Kh,PI:ts,random:fr,sign:W3}=Math,ns=(n,e,t)=>n<e?e:n>t?t:n,ba=(n,e,t)=>n+(e-n)*t,Oo=(n,e)=>1-Jv(-n*e),tr=n=>(n=ns(n,0,1),n*n*(3-2*n)),Gi=(n=0,e=0,t=0)=>new fe(n,e,t),Yv=[[Ql[0],{...Ql[0],at:Il-mn}],[il[0],{...il[0],at:ar-mn}]],$v=(n,e,t)=>n<e&&n>-t,jl=()=>Et.uMist.value?Ga+12:290;function Zv({scene:n,M:e,geo:t,bigShadow:i,greenShadow:s,wildShadow:r,farmShadow:o,blob:l,G:a,ptr:u,camera:g,act:m}){let h=(W,pe,De)=>{let Re=new St(t[W]||(t[W]=Xt(e[W])),pe);return Re.name=W,Re.frustumCulled=!1,De.add(Re),Re},y=(W,pe=1,De=Va,Re=i,ht=2)=>{let lt=De[W]*pe,vt=new Ci(lt*2,lt*2,6,6),Tt=Object.keys(De).indexOf(W),ze=vt.attributes.uv;vt.rotateX(-ts/2);for(let Zt=0;Zt<ze.count;Zt++)ze.setXY(Zt,(Tt%4+ze.getX(Zt))/4,(ht-1-Kh(Tt/4)+ze.getY(Zt))/ht);let Se=new St(vt,ii(Re,.66));return Se.position.y=.06,Se.renderOrder=-4,Se.frustumCulled=!1,n.add(Se),Se},w=(W,pe)=>a.back?W.findLast(De=>De.at<a.run+pe):W.find(De=>a.run<De.at+pe),A=W=>Ii(W.at-a.run)<jl(),f=()=>a.f>0&&!(a.turn>0),d=new Set,v=W=>yn(a.s+W-a.run),S=W=>-(a.s+W-a.run),b=W=>W.lane&&xt.on?Rl(W.at,W.lane):v(W.at),T=()=>a.place===3?Ht:_n,M=Mt({lump:.5,freq:.2,round:!0}),p=Mt({lump:.4,freq:.6,round:!0}),E=(W,pe,De,Re,ht,lt,vt)=>{let Tt=new It,ze=new It,Se=[Gi(),Gi(),Gi(),Gi()];n.add(Tt),h(W,M,Tt),h(pe,Mt({lump:.5,freq:.2,round:!0,neck:Se}),Tt),ze.rotation.order="YXZ",ze.scale.setScalar(lt),Tt.add(ze),h(De,p,ze);let Zt=h(Re,p,ze),Ee=h("hatBush",p,ze);return Zt.position.set(...ht),Ee.visible=!1,{root:Tt,head:ze,jaw:Zt,snack:Ee,bend:Se,shades:vt}},D=y("snapPot",1,mh,s,4),R=[E("dinoBody","dinoNeck","dinoHead","dinoJaw",[0,-.08,0],1,[y("dinoLeft"),y("dinoRight")]),E("snapPot","snapStalk","snapHead","snapJaw",[0,-.04,-.1],1.18,[D,D])],P=new Ci(1,1);P.rotateX(-ts/2);let O=new St(P,ii(l,.85));O.renderOrder=-3,O.frustumCulled=!1,n.add(O);let L=Gi(),I=Gi(),F=Gi(),V=Gi(),B=Gi(),K=null,z=Mt({lump:.45,freq:.3,round:!0,stiff:!0}),k=[["signDino",Va,i,2],["signBee",mh,s,4],["signCroc",Tl,r,4]].map(([W,pe,De,Re])=>{let ht=h(W,z,n);return ht.geometry.boundingSphere.radius+=18,[ht,y(W,1,pe,De,Re)]}),q=()=>k.forEach((W,pe)=>{let De=pe===a.place&&Ii($s-a.run)<jl();for(let Re of W)Re.visible=De,De&&(Re.position.x=v($s),Re.position.z=S($s))});function ee(W,pe){if(a.place>1){for(let J of R){J.root.visible=!1;for(let ke of J.shades)ke.visible=!1}O.visible=!1,K=null;return}let De=a.place===1,Re=R[a.place],ht=Re.root,lt=Re.head,{jaw:vt,snack:Tt,bend:ze}=Re,Se=R[1-a.place];Se.root.visible=!1;for(let J of Se.shades)J.visible=!1;let Zt=a.mode==="title",Ee=Zt?Yv[0].find(J=>$v(J.at-a.run,80,jl())):w(Ql,34);ht.visible=!!Ee&&A(Ee);let Wt=!Zt&&!a.tall&&f()&&!(Ee&&d.has(Ee));if(Re.shades.forEach((J,ke)=>{J.visible=ht.visible&&(De||(Ee.side<0?ke===0:ke===1))}),O.visible=ht.visible,!ht.visible){K=null;return}let an=Ee.side,ui=v(Ee.at)+an*10.6,Hn=S(Ee.at+2.6),Qn=v(Ee.at);(!K||K.d!==Ee)&&(K={d:Ee,t:99,how:null,lock:null},L.set(Qn+an*6.5,7.2,S(Ee.at-1)),Tt.visible=!1),ht.position.set(ui,De?0:.06*hn(pe*1.7),Hn),ht.rotation.y=Gy[an>0?0:1],Re.shades.forEach(J=>{J.position.x=ui,J.position.z=Hn});let qt=(Ee.at+1.3-a.run)/Oi(a.speed,4);m.mateHead(B);let dn=3,Fn=De?.16+.14*Oi(0,hn(pe*2.2)):.08+.05*hn(pe*2),sn=De?.1*hn(pe*1.6):0;if(I.set(Qn+an*(6.2+.7*hn(pe*.9)),7.1+.35*hn(pe*1.3),S(Ee.at-1)),F.copy(B),!Zt&&a.bot.up&&qt<.45&&qt>-.5&&!K.high&&(K.high=!0,m.five(an),m.treat(L,3),m.party(1.2),m.count("high5")),!Zt&&a.tall){let J=tr((26-(Ee.at-a.run))/14)*tr((a.run-Ee.at+24)/6+1);qt<2.6&&!K.said&&(K.said=!0,(De?el:Wh)()),F.set(v(a.run+3)+a.o,4,S(a.run+3));let ke=an*(v(a.run)+a.o-Qn),ae=tr((ke-.4)/4);I.lerp(V.set(Qn+an*Oi(5.6,ke+5.6),4.9+.25*hn(pe*5)+2.4*ae,S(Ee.at-1)),J),dn=4.5,Fn+=.3*J*Ii(hn(pe*6)),sn=.12*J*hn(pe*7)}else if(!Wt&&!K.how)K.lock=null,K.said=!1,!Zt&&Ii(Ee.at-a.run)<30&&(Fn+=.12*Oi(0,hn(pe*5)),sn+=.1*hn(pe*3));else if(!K.how){let J=ke=>an*ns(an*ke,0,4.5);if(qt<2.7&&qt>.72)K.said||(K.said=!0,(De?el:Wh)()),I.set(Qn+J(a.o)+an*.5,5.3+.2*hn(pe*6),S(Ee.at-.6)),dn=4.5,Fn=.35+.15*hn(pe*7);else if(qt<=.72){K.lock===null&&(K.lock=J(a.o+a.vo*.12),K.rear=0),K.rear+=W,Fn=.85;let ke=Ii(a.o-K.lock),ae=De&&a.hat?ke<2.9?"hat":"miss":ke<1.3?"hit":ke<2.9&&a.hat?"hat":"miss";qt>.42?(I.set(Qn+K.lock+an*.8,6.4,S(Ee.at-.2)),dn=9):(dn=13,qt>.14||ae==="miss"?I.set(Qn+K.lock,ae==="miss"?1.9:4.6,S(Ee.at)-.5):(I.copy(B),I.x+=an*.5,I.y+=ae==="hat"?1.75:2,I.z-=.7),F.set(I.x,I.y-3,I.z+1.2)),ae==="hat"&&qt<.26&&L.lerp(V.copy(B).add(X[a.place]),tr(1-qt/.26)),qt<.09&&ae==="hat"&&(Fn=.1),qt<=0&&x(Ee,ae)}}if(K.how){K.t+=W;let J=K.t;if(K.how==="hat"&&J<2.3){I.set(Qn+an*ba(1.5,3.2,tr(J)),ba(4.2,5.4,tr(J*1.4)),S(Fo(Ee.at+5.5,a.run+1.5+J*1.6))),dn=6,F.copy(g.position),Fn=J<.35?.1:.25+.25*hn(J*20),sn=.12*hn(J*10);let ke=J<1.6?1-Kh(Oi(0,J-.4)/.32)*.16:Oi(0,1-(J-1.6)*5);Tt.visible=ke>.02,Tt.scale.setScalar(Oi(ke,.01));let ae=-1.15+.2*hn(J*20),ut=.8*ke;Tt.position.set(0,-.2-ut*_a(ae),-1.75-.35*ke-ut*hn(ae)),Tt.rotation.set(ae,0,0)}else if(K.how==="fed"&&J<3.6){let ke=J-K.wait;I.set(Qn+an*4.2,5.1+(ke>0?.25*hn(ke*9):0),S(Ee.at+.4)),dn=7,F.copy(ke<0&&At?At.p:B),Fn=ke<0?.95:ke<.18?.06:ke<2?.22+.24*hn(ke*20):.16,sn=ke>2?.22*hn(ke*10):.06*hn(ke*10),ke>=0&&!K.ate&&(K.ate=!0,m.treat(L,3),m.party(1.2));let ae=ke<0?0:1-Kh(Oi(0,ke-.25)/.36)*.24;Tt.visible=ae>.05,Tt.scale.setScalar(Oi(ae,.01)*1.05),Tt.position.set(0,-.14,-1.42),Tt.rotation.set(.1,0,.1*hn(ke*20))}else K.how==="miss"&&J<1.2?(I.set(Qn+K.lock+an*.4*tr(J*2),J<.45?1.8:3.4,S(Ee.at)-.5),dn=8,F.set(I.x,J<.45?-1.5:1.5,I.z+2),sn=J>.45?.5*hn(J*24):0,Fn=.05+(J>.45?.2:0)):K.how==="hit"&&J<1.2?(I.set(Qn+an*3,5.6,S(Ee.at+2)),dn=7,Fn=.2+.2*Ii(hn(J*14))):Tt.visible=!1}if(L.lerp(I,Oo(dn,W)),L.y=Oi(L.y,.7),!Zt&&a.tall&&Ii(L.z-S(a.run))<6.5){let J=v(a.run)+a.o+an*5.2;an*(L.x-J)<0&&(L.x=J)}ht.updateMatrixWorld(),V.copy(L),ht.worldToLocal(V),lt.position.copy(V);let Cn=V.x,ki=V.y,Ds=V.z;V.copy(F),ht.worldToLocal(V),V.x-=Cn,V.y-=ki,V.z-=Ds,V.normalize();let ps=ns(H3(-V.x,-V.z),-1.5,1.5)*.8,xi=ns(V3(ns(V.y,-1,1)),-1.2,.4),lo=Oo(10,W);lt.rotation.y+=(ps+sn-lt.rotation.y)*lo,lt.rotation.x+=(xi-lt.rotation.x)*lo,lt.rotation.z=sn*.6,vt.rotation.x+=(-Fn-vt.rotation.x)*Oo(22,W),ze[0].set(0,De?2.7:3.55,De?0:.1),ze[3].set(Cn,ki,Ds);let qi=lt.rotation.y,co=lt.rotation.x;ze[2].set(Cn+hn(qi)*2.2*_a(co),ki+Oi(.5,-hn(co)*2.4+.5),Ds+_a(qi)*2.2*_a(co)),De?ze[1].set(Cn*.05+.35*hn(pe*1.3),7.2,Ds*.05):ze[1].set(Cn*.12,Oi(6.6,ba(6.6,ki+.6,.35)),-2.9);let Y=L.y/In[1]*.6,me=ns(3.8-L.y*.2,1.8,3.6);O.position.set(L.x-In[0]*Y,.07,L.z-In[2]*Y),O.scale.set(me,1,me)}let X=[Gi(0,1.75,-.7),Gi(0,1.75,-.7)];function x(W,pe){d.add(W),K.how=pe,K.t=0,X0(),pe==="hat"?(R[a.place].snack.geometry=t[a.hat],a.hat=null,a.lost=!0,a.shock=2,m.slow(2.6,1.9),Y0(),m.count("hat")):pe==="hit"?(m.hop(5),a.shock=1.2,m.slow(6,.7),m.spill(),m.count("hit")):(m.puffs(V.set(v(W.at)+K.lock,.3,S(W.at)),9),fs(),m.count("miss"))}let oe=-3.4,ue=Mt({lump:.6,freq:.5,round:!0}),ye=Mt({lump:.5,freq:.35,round:!0}),te=[0,1].map(()=>{let W=new It;h("shark",ye,W),n.add(W);let pe=h("foam",ue,n);return W.rotation.order="YXZ",{g:W,f:pe,o:4,dir:1,y:oe,vy:0,v:0,turn:-ts/2,pitch:0,froth:0,duck:null,duckT:0}}),Ge=2.25,Qe=1.75,Ke=.02,zt=-.16,wt=null,mt=new Set;function Ct(W,pe){if(a.place){for(let ze of te)ze.g.visible&&(ze.g.visible=ze.f.visible=!1,ze.y=oe,ze.vy=ze.froth=ze.pitch=0,ze.duck=null);return!1}let De=a.mode==="title",Re=De?Yv[1].find(ze=>$v(ze.at-a.run,100,170)):w(il,26),ht=il.indexOf(Re),lt=Re&&Ii(Re.at-a.run)<100,vt=Re&&d.has(Re)?Re.side||1:0,Tt=!1;if(te.forEach((ze,Se)=>{if(ze.g.visible=!!lt&&Se<Re.sharks,ze.f.visible=ze.g.visible,!ze.g.visible){ze.y=oe,ze.vy=ze.froth=ze.pitch=0,ze.duck=null;return}let Zt=Re.sharks>1?Se?1.7:-5.6:-5.2,Ee=Re.sharks>1?Se?5.6:-1.7:5.2,Wt=(Re.at-a.run)*a.f,an=wt&&wt.k===ze,ui=ba(Zt,Ee,.5+.5*hn(pe*.8+Se*2.2)),Hn=3.4;Wt<-3&&(ui=ns(ui,Zt,Ee)),vt?(ui=vt*(Re.sharks>1&&vt>0==(Se===0)?5.2:7.9),Hn=7.5):!De&&Wt<40&&Wt>-1&&(a.mode==="collect"?ui=a.plan.cut===ht&&Se===0?ns(a.o,Zt,Ee):Re.sharks>1?Se?Ee:Zt:a.dodge>0?Zt+1:Ee-1:(ui=ns(a.o,Zt,Ee),Hn=Re.sharks>1?2:2.4));let Qn=ns((ui-ze.o)*3,-Hn,Hn);ze.v+=(Qn-ze.v)*Oo(5,W),an||(ze.o+=ze.v*W),Ii(ze.v)>.7&&(ze.dir=W3(ze.v)),!De&&!ze.duck&&!(vt&&Ii(ze.o-a.o)>2.7)&&Wt>-2&&(Wt<9||(Wt-2.6)/Oi(a.speed,4)<1.15)?(ze.duck=Re,ze.duckT=0):ze.duck&&(ze.duck!==Re||Wt<-12||vt&&Ii(ze.o-a.o)>3.2)&&(ze.duck=null);let qt=Re.at,dn=0,Fn=ze.y;if(an){let xi=wt.t;dn=tr((xi-.12)/.6)*(1-tr((xi-1.6)/.55)),ze.y=ba(oe,zt+.05*hn(xi*21),dn),ze.vy=0,qt=a.run+Ke,ze.dir=1,ze.turn=-ts/2,ze.v=0,ze.o=a.o-.2+.45*dn*hn(xi*10.5)}else{let xi=ze.duckT;ze.duck&&(ze.duckT+=W);let lo=ze.duck?xi<.18?-.6:oe:vt?-1+.8*Ii(hn(pe*5+Se*1.4)):-1.45+.65*hn(pe*3.2+Se*2.6);ze.vy+=((lo-ze.y)*42-13*ze.vy)*W,ze.y+=ze.vy*W}let sn=-2.75,Cn=v(qt)+ze.o;(Fn-sn)*(ze.y-sn)<0&&m.drops(V.set(Cn,.2,S(qt)),9,2.4),ze.pitch+=(ns((ze.y-Fn)/Oi(W,.001)*.1,-.55,.4)+dn*(.07+.045*hn(wt?wt.t*10.5+1.2:0))-ze.pitch)*Oo(9,W);let ki=ze.dir>0?-ts/2:ts/2;ze.turn+=ns((ki-ze.turn)*6,-4.5,4.5)*W,ze.g.position.set(Cn,ze.y,S(qt)),ze.g.rotation.set(ze.pitch,ze.turn+(an?0:.12*hn(pe*7+Se)),an?0:.08*hn(pe*3.1));let Ds=an?dn>.1?1:0:ze.duck?ze.duckT<.3?1.15:Wt>4.5?.55:0:1;ze.froth+=(Ds-ze.froth)*Oo(an?7:9,W);let ps=ze.froth;if(ze.f.visible=ps>.02,ze.f.position.set(Cn,.06,S(qt)),ze.f.rotation.y=ze.turn,ze.f.scale.set(ps*(1+.08*hn(pe*9)),ps*(1+.25*hn(pe*7+Se)),ps*(1+.05*hn(pe*8+1))),ze.drip=(ze.drip||0)-W,ze.drip<0&&ze.y>-2.2&&(ze.drip=.07,m.drops(V.set(Cn+(fr()-.5)*1.4,.15,S(qt)+(fr()-.5)*.5),1,1.6,!0)),!De&&!wt&&!mt.has(ht)&&f()&&a.run>=Re.at-.25&&Se===Re.sharks-1){mt.add(ht);let xi=!vt&&a.run<Re.at+3&&te.slice(0,Re.sharks).find(lo=>Ii(lo.o-a.o)<1.65);xi&&!a.tall&&!a.whole?(wt={k:xi,t:0},$0(),m.slow(1.3,2.4),a.shock=2.6,m.count("cut")):m.count("swim")}}),Re&&Ii(Re.at-a.run)<10&&(Tt=!0),wt){let ze=wt.t;wt.t+=W;let Se=wt.t;for(let Zt of[.65,1.1,1.55])ze<Zt&&Se>=Zt&&$0();ze<.7&&Se>=.7&&m.spill(),ze<Ge&&Se>=Ge&&Xl(),a.gap=Se<Ge?Qe*tr((Se-.02)/.3)+.03*hn(Se*40):Qe*(1-tr((Se-Ge)/.16))-.14*hn(ns((Se-Ge-.16)/.3,0,1)*ts),ze<Ge+.16&&Se>=Ge+.16&&(m.hop(3.6),m.drops(V.set(v(a.run)+a.o,.3,S(a.run)),14,4)),Se>Ge+.6&&(wt=null,a.gap=0)}return Tt}let qe=new It;n.add(qe);let Le=Mt({lump:.45,freq:.4,round:!0}),Ne=["stall","stallFar"].map(W=>{let pe=h(W,Le,qe);return pe.scale.setScalar(Xv),pe});for(let W of Vl)t[W+"Far"]=Xt(e[W+"Far"]);let st=y("stall",Xv),Be=1.382,Me=-.16,He=new WeakMap,Q=["hatBush","hatCow"],H=(W,pe)=>{if(He.has(W))return He.get(W);let De=W.attributes.position,Re=_a(Me),ht=hn(Me),lt=9,vt=-9,Tt=0;for(let Se of new Set(W.index.array)){let Zt=De.getX(Se),Ee=De.getY(Se),Wt=De.getZ(Se);if(vt=Oi(vt,Ee),Tt=Oi(Tt,Ii(Zt),Ii(Wt)),!(pe&&Math.hypot(Zt,Wt)<.62))for(let an of[ts-.2,ts,ts+.2])lt=Fo(lt,Ee*Re-(Wt*_a(an)-Zt*hn(an))*ht)}let ze={low:lt,wide:Tt,mid:(lt+vt)/2,up:ns(.98-(vt-lt),.05,.3)};return He.set(W,ze),ze},Ye=new WeakMap,ct=W=>{let pe=t[W];if(W!=="hatPirate")return pe;if(Ye.has(pe))return Ye.get(pe);let De=pe.attributes.position,Re=pe.attributes.col,ht=pe.index.array,lt=ze=>De.getY(ze)<.53&&Re.getX(ze)<.32&&Re.getY(ze)<.32,vt=[];for(let ze=0;ze<ht.length;ze+=3)lt(ht[ze])&&lt(ht[ze+1])&&lt(ht[ze+2])||vt.push(ht[ze],ht[ze+1],ht[ze+2]);let Tt=pe.clone();return Tt.setIndex(vt),Ye.set(pe,Tt),Tt},Je=Vl.slice(0,3).map((W,pe)=>{let De=h(W,p,qe);De.renderOrder=2;let Re=new St(P,ii(l,.62));return Re.renderOrder=1,Re.frustumCulled=!1,qe.add(Re),{n:W,m:De,dark:Re,up:0,x:(pe-1)*1.42}}),ie=null,be=null,le=()=>{let W=Je.map(De=>De.n),pe=Vl.filter(De=>!W.includes(De)&&De!==a.hat);Je.forEach(De=>{De.n=pe.splice(Kh(fr()*pe.length),1)[0]})},c=h("hatBush",p,n);c.visible=!1;function N(W,pe){let De=w(ec(a),30);if(De!==be&&(be=De,De&&le()),qe.visible=st.visible=a.mode!=="title"&&!!De&&A(De),!qe.visible)return;qe.position.set(b(De)+z3,0,S(De.at)),st.position.x=qe.position.x,st.position.z=qe.position.z;let Re=Ii(De.at-a.run)>60;Ne.forEach((lt,vt)=>{lt.visible=Re===!!vt}),a.stage==="go"&&a.lost&&!ie&&f()&&De.at+1-a.run<.4&&De.at+1-a.run>-3&&(ie={q:De,t:0,pick:1,done:-1,cost:Fo(B3,_t.coins)},a.stage="shop",document.body.classList.add("shop"),m.price(ie.cost));let ht=ie&&ie.done<0;if(ie&&(ie.t+=W),ht&&u.seen){let lt=C();lt>=0&&(ie.pick=lt)}if(Je.forEach((lt,vt)=>{let Tt=ht&&ie.pick===vt;lt.up+=((Tt?1:0)-lt.up)*Oo(12,W);let ze=H(lt.m.geometry=ct(lt.n),Q.includes(lt.n));lt.low=Be-ze.low,lt.mid=ze.mid;let Se=ze.wide*2.5*(1-.35*lt.up);lt.dark.position.set(lt.x+.05,Be+.01,.1),lt.dark.scale.set(Se,1,Se*.9),lt.dark.visible=lt.m.visible=!(ie&&ie.done>=0&&ie.pick===vt),Re&&(lt.m.geometry=t[lt.n+"Far"]),lt.m.position.set(lt.x,lt.low+lt.up*ze.up*(1+.45*Ii(hn(pe*5))),.12+lt.up*.4),lt.m.rotation.set(Me,ts+ba(.2*hn(pe+vt),.55*hn(pe*3),lt.up),0)}),ie&&ie.done>=0){let lt=ie.done;ie.done+=W;let vt=ns((ie.done-.35)/.7,0,1);m.mateHead(B,!0);let Tt=Je[ie.pick];vt<1?(c.visible=!0,V.set(qe.position.x+Tt.x,1.3,qe.position.z+.12).lerp(B,tr(vt)),V.y+=hn(vt*ts)*2.6,c.position.copy(V),c.rotation.set(0,ts+tr(vt)*ts*5,0)):(c.visible=!1,a.hat||(a.hat=Tt.n,a.lost=!1,m.party(1.4),ru(6))),ie.done>1.9&&(ie=null,a.stage="go",document.body.classList.remove("shop"))}}let C=()=>{let W=-1,pe=.34;return Je.forEach((De,Re)=>{De.m.getWorldPosition(V),V.y+=(De.mid||.6)+Yc(V.x,V.z,g.position),V.project(g);let ht=Math.hypot((V.x-u.x)*g.aspect,V.y-u.y);ht<pe&&(pe=ht,W=Re)}),W},j=new It,he=new It;n.add(j),j.scale.setScalar(sp),j.add(he),he.position.set(0,1.4,-1);let de=h("chestBase",Mt({lump:.45,freq:.5,round:!0}),j);de.geometry.computeBoundingBox();let ve=de.geometry.boundingBox.max.x*sp,_e=de.geometry.boundingBox.max.z*sp;h("chestLid",de.material,he);let se=h("chestBaseFar",de.material,j),Pe=h("chestLidFar",de.material,he),re=he.children[0],it=y("chest",sp),Z=["#46a04a","#7dbb3c","#2f8a6b"],Oe=[["flowerPink","flowerPurple","flowerBlue"].map(W=>Xt(e[W])),Z.map(W=>Xt(Mr(e.jungleLeaf,"jungle",W))),[0,1,2].map(()=>Xt(e.lamb)),[0,1,2].map(()=>Xt(e.cog))],rt=9,tt=9,yt=Oe[0].map(W=>{let pe=new Ki(W,Mt({lump:.4,freq:.8,glow:.05}),tt);return pe.frustumCulled=!1,n.add(pe),pe}),ft=new Ki(P,ii(l,.78),tt*3);ft.renderOrder=-3,ft.frustumCulled=!1,n.add(ft);let Pt=[-1.35,-1.35,0,-1.48],nt=[e.flowerPink,e.jungleLeaf,null,e.cog].map((W,pe)=>W&&Array.from({length:9},(De,Re)=>{let ht=_a(Pt[pe]*Re/8),lt=hn(Pt[pe]*Re/8),vt=0;for(let Tt=0;Tt<W.n;Tt++)vt=Oi(vt,Math.hypot(W.pos[Tt*3],W.pos[Tt*3+1])*ht+W.pos[Tt*3+2]*lt);return vt})),jt=W=>{let pe=ns(W,0,1)*8,De=Fo(7,Kh(pe));return ba(nt[a.place][De],nt[a.place][De+1],pe-De)},je=[],gt=W=>{let pe=.7*W.k;return Oi(...[[0,0],[pe,0],[-pe,0],[0,pe],[0,-pe]].map(([De,Re])=>m.under(di-W.z-Re,v(di)+W.x+De)))},on=(W,pe)=>{if(a.place!==2)return 0;let De=Oi(Ii(W)/5.4,pe/2.9);return d1*(1-tr((De-.82)/.26))},Ln=9,Qt={t:0,lid:0,vl:0,hopT:9},xe=new Dn,et=new ti,Ue=new ls,ot=Gi();function bt(W,pe){for(let De=0;De<W;De++)je.push({yaw:ts+(fr()-.5)*2.4,x:(fr()-.5)*2.6,y:2.4+a.high,z:(fr()-.5)*1.2,vx:(fr()-.5)*8,vy:pe+fr()*4.5,vz:(fr()-.35)*6,r:fr()*6,w:(fr()-.5)*9,k:(.55+fr()*.45)*(a.place===2?1.5:1),t:0});for(;je.length>tt*3;)je.shift()}function Dt(W,pe){let De=a.mode!=="title"&&di-a.run<jl();j.visible=it.visible=De;for(let Se of[...yt,ft])Se.visible=De&&je.length>0;if(!De)return;se.visible=Pe.visible=di-a.run>70,de.visible=re.visible=!se.visible,a.stage==="gone"&&m.travel();let Re=v(di),ht=S(di);Qt.t+=W,Qt.hopT+=W,Ln+=W,a.chestT=Qt.t;let lt=a.place===2;a.stage==="go"&&a.run>=qv-.4&&(a.stage="chest",Qt.t=0,document.body.classList.add("chest"),pa());let vt=0,Tt=0,ze=0;if(a.stage==="chest"){let Se=Qt.t%1.5;Tt=Se<.5?.45*hn(Se/.5*ts):0,ze=Se<.5?.05*hn(Se*38):0,vt=Se<.5?.12*hn(Se/.5*ts):0}if(a.stage==="open"&&(vt=1.95,Qt.t>(lt?3.3:Qt.show||1.5)&&(a.stage="end",Qt.t=0,document.body.classList.remove("chest"),document.body.classList.add("end"),m.ended())),a.stage==="end"&&(vt=1.95),a.stage==="leap"&&(vt=Qt.t>Zh+.05?0:1.95,Qt.t>Zh*.6&&!Qt.stuck&&(Qt.stuck=!0,Xl(),m.party(.9)),Qt.t>Zh+.05&&!Qt.shut&&(Qt.shut=!0,Qt.hopT=0,fs(),pa(),bt(lt?3:12,5)),Qt.t>Zh+1.4)){a.stage="gone";return}Qt.hopT<.45&&(Tt=.7*hn(Qt.hopT/.45*ts),ze=.07*hn(Qt.hopT*40)),Qt.vl+=((vt-Qt.lid)*160-Qt.vl*13)*W,Qt.lid=Oi(0,Qt.lid+Qt.vl*W),he.rotation.x=-Qt.lid,j.position.set(Re,Tt+a.high,ht),j.rotation.z=ze,it.position.set(Re,.06+a.high,ht),it.scale.setScalar(lt?.62:1),je.forEach(Se=>{Se.t+=W,Se.bed=lt?0:gt(Se);let Zt=Se.low=lt?on(Se.x,Se.z):Se.bed+jt(1)*Se.k;Se.y<Zt&&!Se.vy&&(Se.y=Zt),lt&&Se.y<=Zt+.01&&Se.vy<=0&&fr()<W*.55&&(Se.vy=3.4,Se.turn=(fr()-.5)*2),Se.turn&&(Se.yaw+=Se.turn*W*2,Se.y<=Zt&&(Se.turn=0)),(Se.y>Zt||Se.vy>0)&&(Se.vy-=12*W,Se.x+=Se.vx*W,Se.y+=Se.vy*W,Se.z+=Se.vz*W,Se.r+=Se.w*W,Se.y<Zt&&(Se.y=Zt,Se.vy=Se.vy<-3?-Se.vy*.35:0,Se.vx*=.5,Se.vz*=.5,Se.vy||(Se.vx=Se.vz=0)))}),je.forEach((Se,Zt)=>{if(Se.vy>0)return;let Ee=.8*Se.k,Wt=Oo(7,W);for(let Hn=0;Hn<Zt;Hn++){let Qn=je[Hn];if(Qn.vy>0)continue;let qt=Se.x-Qn.x,dn=Se.z-Qn.z,Fn=Ee+.8*Qn.k,sn=Math.hypot(qt,dn)||.01;if(sn>=Fn)continue;let Cn=(Fn-sn)/sn*.5*Wt;qt=(qt||.01)*Cn,dn*=Cn,Se.x+=qt,Se.z+=dn,Qn.x-=qt,Qn.z-=dn}let an=ve+Ee-Ii(Se.x),ui=_e+Ee-Ii(Se.z);if(an>0&&ui>0&&(an<ui?Se.x+=(Se.x<0?-an:an)*Wt*1.6:Se.z+=(Se.z<0?-ui:ui)*Wt*1.6),lt&&a.stage!=="leap"){let Hn=Se.x-a.o,Qn=Se.z-(di-a.run),qt=1.3+Ee-Ii(Hn),dn=3+Ee-Ii(Qn);qt>0&&dn>0&&(Se.x+=(Hn<0?-qt:qt)*Wt*1.6)}}),yt.forEach((Se,Zt)=>{for(let Ee=0;Ee<tt;Ee++){let Wt=je[Ee*3+Zt];if(!Wt)xe.makeScale(0,0,0);else{let Hn=lt?Wt.landed=Wt.landed||Wt.y<on(Wt.x,Wt.z)+.02:Wt.vy<=0&&Wt.y<Wt.low+.9*Wt.k?1:0;Wt.flat=(Wt.flat||0)+(Hn-(Wt.flat||0))*Oo(8,W),xe.compose(V.set(Re+Wt.x,lt?Wt.y:Oi(Wt.y,Wt.bed+jt(Wt.flat)*Wt.k),ht+Wt.z),lt?et.setFromEuler(Ue.set(hn(Wt.r)*.9*(1-Wt.flat),Wt.yaw,_a(Wt.r)*.9*(1-Wt.flat))):et.setFromEuler(Ue.set(Pt[a.place]*Wt.flat,0,Wt.r)),ot.setScalar(Wt.k*Fo(1,Wt.t*6)))}Se.setMatrixAt(Ee,xe);let an=Wt&&!lt?ns(1-(V.y-Wt.bed-.3)/3,0,1):0,ui=an*(Wt?Wt.k*(2.4+1.9*an):0);xe.makeScale(ui,1,ui),an&&xe.setPosition(Re+Wt.x-.14*Wt.k,Wt.bed+.03,ht+Wt.z+.06),ft.setMatrixAt(Ee*3+Zt,xe)}Se.instanceMatrix.needsUpdate=!0}),ft.instanceMatrix.needsUpdate=!0}let Vt=[[Gi(4.4,8.4,24),Gi(0,3.5,-4)],[Gi(7.4,7,8.5),Gi(3.9,5.7,-18)],[Gi(7.6,8.4,30),Gi(-.6,4.3,-2)]],Ft={on:!1,p:Gi(),l:Gi()},Nt=0,Ut=zv({scene:n,M:e,blob:l,G:a,act:m,X:v,Z:S,seen:jl,camera:g,next:w,onward:f,met:d}),_n=Vv({scene:n,M:e,blob:l,sheet:r,geo:t,G:a,act:m,X:v,Z:S,seen:jl,camera:g,next:w,onward:f,met:d}),Ht=Gv({scene:n,M:e,blob:l,sheet:o,geo:t,G:a,act:m,X:v,Z:S,seen:jl,camera:g,onward:f,met:d}),fn={snag:h("snag",p,n),fish:h("fish",p,n),flower:h("flowerPink",p,n)},En=3.2;for(let W in fn)fn[W].visible=!1;let At=null,ci=0,Bn=null,Wi=Gi(),Ti=Gi(),pi=()=>{if(a.place>1||!f()||a.stage!=="go"||a.mode!=="collect"||a.tall||wt||At)return null;let W=Oi(a.speed,4),pe=K&&!K.how&&!d.has(K.d)&&R[a.place].root.visible?K.d:null,De=pe?(pe.at+1.3-a.run)/W:9;if(De<En&&De>.1)return{food:"snag",long:Fo(.55,Oi(.12,De*.7)),who:pe};if(a.place){let lt=Ut.hungry(En);return lt?{food:"flower",long:.5,who:lt}:null}let Re=il.find(lt=>a.run<lt.at),ht=Re?(Re.at-a.run)/W:9;return Re&&!d.has(Re)&&ht<En+.4&&ht>.35?{food:"fish",long:.75,who:Re}:null};function U(){if(a.place>1)return T().press();let W=pi();return W?(m.hand(Wi),At={...W,t:0,from:Wi.clone(),p:Wi.clone(),done:!1},d.add(W.who),Xh(),m.count("fed"),W.food==="snag"?(K.how="fed",K.t=0,K.ate=!1,K.wait=W.long,R[a.place].snack.geometry=t.snag):W.food==="flower"?Ut.feed(W.long):W.who.side=a.o>0?-1:1,!0):!1}function ce(W,pe){let De=pi();ci+=((De?1:0)-ci)*Oo(14,W),a.hold=!!De,a.five=a.place>1?T().five:0,a.brace=a.place>1&&T().holding,De&&(Bn=De.food);for(let vt in fn)fn[vt].visible=!1;if(m.hand(Wi),Bn&&ci>.03&&!At){let vt=fn[Bn];vt.visible=!0,vt.scale.setScalar(.72*ci),vt.position.set(Wi.x,Wi.y+(Bn==="flower"?.5:Bn==="fish"?.42:.22)*ci+.06*hn(pe*9),Wi.z),vt.rotation.set(Bn==="fish"?1.2:0,Bn==="fish"?0:.3,(Bn==="fish"?.35:.16)*hn(pe*(Bn==="fish"?24:9)))}if(!At)return;let Re=fn[At.food],ht=R[a.place].head;At.t+=W;let lt=Fo(1,At.t/At.long);At.food==="snag"?(I.set(0,-.14,-1.42),ht.updateWorldMatrix(!0,!1),ht.localToWorld(I)):At.food==="flower"?Ut.mouth(I):I.set(v(At.who.at)+At.who.side*7,.1,S(At.who.at)),At.done||(Ti.copy(At.p),At.p.lerpVectors(At.from,I,lt),At.p.y+=hn(lt*ts)*(At.food==="fish"?3:1.5),Re.visible=!0,Re.scale.setScalar(ba(.72,1.05,lt)),Re.position.copy(At.p),Re.rotation.set(At.t*9,At.food==="fish"?ts/2*-At.who.side:0,0)),lt>=1&&!At.done&&(At.done=!0,At.food==="snag"?(X0(),Yh()):At.food==="fish"?(au(),Yh(),m.drops(I,16,4),m.treat(V.copy(I).setY(1),3),m.party(1.2)):(Yh(),m.treat(I,3),m.party(1.2))),At.done&&At.food==="flower"&&Ut.root.visible&&At.t<5?(Re.visible=!0,Re.scale.setScalar(1),Re.position.copy(I),Re.position.y-=.35,Re.rotation.set(.5,0,.3*hn(pe*6))):At.done&&(At=null)}function Ie(W){if(a.stage==="shop"&&ie&&ie.done<0&&ie.t>.5){if(W){let De=C();if(De<0)return!0;ie.pick=De}let pe=ie.cost;return ie.done=0,c.geometry=t[Je[ie.pick].n],m.pay(pe,V.set(qe.position.x,2.4,qe.position.z)),Gh(pe),m.price(0),!0}return a.stage==="chest"&&Qt.t>.4?(a.stage="open",Qt.t=0,Qt.vl=6,Yl(),pa(),a.place===3?Qt.show=m.reveal():Po(),bt(a.place===2?rt:tt*3,6),m.burst(V.set(v(di),2.6+a.high,S(di)),26,6),a.place!==3&&m.party(2),!0):(a.stage==="open"&&(Ln=0),a.stage!=="go")}let Ae=Array.from({length:40},()=>({})),Ce=[],$e=0,Rt=(W,pe,De,Re,ht,lt=null,vt=null,Tt=!1)=>{$e<Ae.length&&Ce.push(Object.assign(Ae[$e++],{x:W,z:pe,r:De,low:Re,top:ht,hit:lt,who:vt,tall:Tt}))},Fe=W=>{W.vy-=7,m.drops(V.copy(W.g.position).setY(.2),8,2.6)};function Lt(){if(Ce.length=$e=0,a.place===1?Ut.solids(Rt):a.place>1&&T().solids(Rt),a.place<2&&R[a.place].root.visible){let W=R[a.place].head.getWorldDirection(I);for(let pe of a.place?[.5,1.6]:[.2,1.2])Rt(L.x-W.x*pe,L.z-W.z*pe,a.place?1.15:.75,L.y-W.y*pe-(a.place?1.1+.5*pe:.6+.4*pe),L.y+1,null,null,!0)}for(let W of te)W.g.visible&&W.y>-2.6&&Rt(W.g.position.x-hn(W.turn)*-.5,W.g.position.z+_a(W.turn)*.5,.95,-1,W.y+2.5,Fe,W);if(j.visible&&a.place!==2)for(let W of[-1.45,0,1.45])Rt(v(di)+W,S(di),1.95,0,2.6,null,null,!0);return Ce}return{solid:Lt,whip:W=>a.place===2?_n.whip(W):null,press:Ie,skipShop(){ie&&ie.done<0&&(ie=null,a.stage="go",document.body.classList.remove("shop"),m.price(0))},pick(W){ie&&ie.done<0&&(u.seen=!1,ie.pick=ns(ie.pick+W,0,2),da())},fresh(){yt.forEach((W,pe)=>{W.geometry=Oe[a.place][pe]}),a.high=a.place===2?d1:0,Ut.root.visible=a.place===1,Ut.fresh(),_n.fresh(),Ht.fresh(),d.clear(),At=null,ci=0,Bn=null,a.hold=!1;for(let W in fn)fn[W].visible=!1;K=null,wt=null,mt.clear(),ie=be=null,c.visible=R[0].snack.visible=R[1].snack.visible=!1,je.length=0,Qt={t:0,lid:0,vl:0,hopT:9};for(let W of te)W.o=4,W.y=oe,W.v=W.vy=W.froth=W.pitch=0,W.duck=null;a.gap=0},speed(W){if(a.stage!=="go")return 0;if(a.f<0)return W;let pe=De=>{let Re=De-a.run;Re>-3&&(W=Fo(W,Oi(Re*1.5,.8)))};if(a.place===3&&(W=Ht.speed(W)),a.lost)for(let De of ec(a))a.run<De.at+1.5&&pe(De.at+1.2);return a.run>di-60&&pe(qv+.2),W},edge(W,pe){let De=pe??a.run,Re=a.tall&&pe===void 0?1:0,ht=8.8,lt=(vt,Tt,ze)=>{let Se=Ii(vt-De)-Tt;Se<28&&(ht=Fo(ht,ba(ze,8.8,tr(ns(Se/28,0,1)))))};for(let vt of ec(a))W>0&&lt(vt.at,5+Re,5-1.7*Re);if(a.place<3&&lt($s,4+Re,4.7-.7*Re),a.place===3)return Ht.edge(ht,W,lt),Fo(ht,Ht.inner(W,De));if(a.place<2)for(let vt of Ql)vt.side===W&&lt(vt.at,9+3*Re,7.2-2.7*Re);for(let vt of tc(a))lt(vt.at,9,7.2);return ht},drift(W){if(a.f<0)return W;if(a.run>di-45)return 0;if(a.lost){for(let pe of ec(a))if(Ii(pe.at-6-a.run)<16)return 3.3}return a.place===3?Ht.drift(a.mode==="collect"?Ht.wander(W):W):a.mode!=="collect"?W:a.place>1?_n.drift(W):(Ql.forEach(pe=>{pe.at-a.run<36&&a.run<pe.at+3&&(W=-pe.side*2)}),a.place?Ut.drift(W):(il.forEach((pe,De)=>{let Re=pe.at-a.run;Re<40&&Re>-4&&(Re>38&&(a.dodge=te[0].o>0?-1:1),W=a.plan.cut===De?te[0].o:pe.sharks>1?0:3.3*a.dodge)}),W))},get lookAtStall(){return!!ie},get friend(){return a.f>0&&a.place<2&&R[a.place].root.visible&&L.z<S(a.run-6)?L:null},get cutting(){return!!wt},get tied(){return a.place===3&&Ht.tied},coinAt(W){if(a.place===3)return 0;if(a.place>1)return _n.coinAt(W);let pe=Ql.find(Re=>W>Re.at-30&&W<Re.at+10);if(pe)return-pe.side*3.3;if(!a.place)return 0;let De=oa.find(Re=>W>Re.at-26&&W<Re.at+9);return De?De.dir*4.4:0},get hungry(){return!!(a.place>1?T().meal():pi())},feed:U,shift(W){L.z+=W,Ut.shift(W),_n.shift(W),Ht.shift(W),At&&(At.from.z+=W,At.p.z+=W)},busy(W,pe){return a.place===3?Ht.busy(W,pe):(a.place>1?[...Nl,...Ul,...Ch]:[...Ql,...a.place?Ll:il]).some(De=>W>De.at-42&&W<De.at+14)},lead(W,pe){a.place===3&&Ht.lead(W,pe)},step(W,pe){Nt=W,ce(W,pe),q(),ee(W,pe),a.place===1&&Ut.step(W,pe),a.place===2&&_n.step(W,pe),a.place===3&&Ht.step(W,pe);let De=Ct(W,pe);return N(W,pe),Dt(W,pe),De},leap(){return a.stage==="leap"?ns(Qt.t/Zh,0,1):a.stage==="gone"?1:-1},get choosing(){return a.stage==="end"&&Qt.t>.4&&Ln>.7},poke(){Ln=0},dive(){this.choosing&&(a.stage="leap",Qt.t=0,m.fold(),document.body.classList.remove("end"),document.body.classList.add("chest"),ma())},camera(W,pe){if(ie)return W.set(b(ie.q)+5.9,3.1,S(ie.q.at)+7.6),pe.set(b(ie.q)+6.5,1.95,S(ie.q.at)),!0;if(wt&&wt.t<Ge+.15)return W.set(v(a.run)+a.o+8.2,4.2,S(a.run)+6.2),pe.set(v(a.run)+a.o-.3,1.2,S(a.run)+.2),!0;if(a.place===3&&Ht.camera(W,pe))return!0;if(a.stage!=="go"&&a.stage!=="shop"&&a.place===2){let De=v(di),Re=S(di),ht=a.stage==="end"?Vt[2]:a.stage==="open"&&Qt.t>.75&&Qt.t<2.85?Vt[1]:Vt[0],lt=Ft.on?1-Jv(-3.4*Nt):1;return Ft.on=!0,Ft.p.lerp(ht[0],lt),Ft.l.lerp(ht[1],lt),W.set(De,0,Re).add(Ft.p),pe.set(De,0,Re).add(Ft.l),!0}if(Ft.on=!1,a.stage!=="go"&&a.stage!=="shop"){let De=v(di),Re=S(di);return a.stage==="end"?(W.set(De+11.6,6,Re+20.6),pe.set(De-1.3,1.5,Re+3.4)):(W.set(De+9.6,5,Re+16.2),pe.set(De-1.2,2.3,Re+3)),!0}return!1},hint(W){return a.stage==="chest"&&Qt.t>1?(W.set(v(di)+.4,1.2+a.high,S(di)+1.6),!0):ie&&ie.done<0&&ie.t>2.5&&!u.seen?(Je[ie.pick].m.getWorldPosition(W),W.y+=.4,!0):!1},showAll(W){for(let[pe]of k)pe.frustumCulled=!W;Ut.showAll(W),_n.showAll(W),Ht.showAll(W),W&&(Ut.root.visible=!0);for(let pe of[O,...R.flatMap(De=>[De.root,De.snack,...De.shades]),...te.flatMap(De=>[De.g,De.f]),qe,st,c,...Object.values(fn),j,it,...yt,ft,...k.flat()])pe.visible=W;W&&je.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},gaze:W=>a.place===3?Ht.gaze(W):0,tight:(W,pe)=>a.place===3&&Ht.tight(W,pe)||a.place<3&&Ii(W-$s)<3,headroom:()=>a.mode==="title"?1:a.place===3?Ht.headroom():$s-a.run<15&&$s-a.run>-3?0:1,low:()=>a.place===3&&a.mode!=="title"?Ht.low():0,test:{sharks:te,critters:Ut,wild:_n,flock:Ht,met:d,FOOD:fn,hp:L,SIP:X,BEASTS:R,get toss(){return At},get bite(){return K},get shop(){return ie},get chest(){return Qt},petals:je,hats:Je}}}var{sin:As,cos:G3,max:nc,min:Kv,abs:m1,exp:jv,PI:jh}=Math,v1=(n,e,t)=>n<e?e:n>t?t:n,zi=(n,e,t)=>n+(e-n)*t,op=(n,e)=>1-jv(-n*e),q3=n=>(n=v1(n,0,1),n*n*(3-2*n)),g1=n=>(n=v1(n,0,1)-1,1+2.4*n*n*n+1.4*n*n),pu=.53,ap=3.4,x1=.72,sl=-.3,y1=.88,lp=[0,1.36,2.66],cp=.78;function Qv(n,e,t,i,s){let r=new It,o=new It,l=[...Eo];r.visible=!1,r.add(o);let a=(p,E,D)=>{let R=new St(p,E);return R.frustumCulled=!1,D.add(R),R},u=p=>{let E=new It;return p.add(E),E},g={},m=(p,E,D,R=i)=>{let[P,O]=g[p]||(g[p]=tu(n,e,p,E));return a(P,t.mats[E==="teal"?0:1],D),a(O,R,D),D},h=m("botCab","teal",u(o)),y=m("botNose","teal",u(o)),w=a(n.get("botHips"),i,o),A=m("botHead","teal",u(o),s);A.rotation.order="YXZ";let f=[-1,1].map(p=>{let E=m("botArm","teal",u(o),s),D=u(E);a(g.botFore?g.botFore[0]:(g.botFore=tu(n,e,"botFore","tray"))[0],t.mats[1],D);let R=g.botCuff||(g.botCuff=tu(n,e,"botFore","teal",g.botFore[1]));return a(R[0],t.mats[0],D),a(R[1],s,D),D.position.y=-1.02,{g:E,fore:D,s:p,x:0,z:.2,b:.5}}),d=[-1,1].map((p,E)=>{let D=u(r),R=m(E?"botLegR":"botLegL","tray",u(D)),P=m("botBoot","teal",u(D)),O=[E,E+2].map(L=>({m:a(n.get("wheel"),s,D),from:A0[L],z:L<2?-.6:.6}));return{g:D,tray:R,boot:P,wheels:O,s:p,x:0,z:0}}),v=a(n.get("key"),s,o),S=0,b=0,T=0,M=0;return{root:r,torso:o,head:A,seat:l,key:v,land(p){b=Kv(1,p)},step(p,E,{k:D,speed:R,steer:P=0,lean:O=0,up:L=0,party:I=!1,five:F=0,face:V=0,look:B=0,spin:K=0,roll:z=0,still:k=!1}){let q=(qe,Le)=>q3((D-qe)/(Le-qe)),ee=g1(q(.08,.66)),X=q(.1,.6),x=q(.3,.66),oe=g1((D-.48)/.34),ue=g1((D-.7)/.3),ye=Kv(1,R/9)*q(.8,1),te=Math.floor(S*2);S+=p*(R>.5?.55+.35*ye:0);let Ge=As(S*2*jh)*ye,Qe=L>.5&&D>.8?1:0;b*=jv(-5*p),M+=(Qe-M)*op(12,p);let Ke=b*G3(b*9)*.16;r.scale.set(zi(1,y1,ee)*(1+Ke*.4),zi(1,y1,ee)*(1-Ke),zi(1,y1,ee)*(1+Ke*.4)),T+=(V-T)*op(5,p),r.rotation.set(0,T,0),r.position.x=.24*Ge*q(.8,1);let zt=k?.05*m1(As(E*5.2))+(I?.22*m1(As(E*7)):0):.1*m1(Ge),wt=zi(pu,ap,ee);o.position.set(0,wt+(zt-.16*q(0,.1)*(1-q(.1,.3)))*(D<1?D:1),sl),o.rotation.set((.1*ye-.16*M)*q(.7,1),-.16*Ge,(-O*1.4-.1*Ge+(k?(I?.1:.03)*As(E*(I?7:2.1)):0))*q(.6,1),"YXZ"),h.position.set(0,-pu,-sl),y.position.set(0,-pu,-sl+.95*q(.34,.74)),w.scale.setScalar(nc(.01,x)),A.position.set(0,zi(.9,1.77,ue),-.34),A.scale.setScalar(nc(.01,ue)),A.rotation.set(-.1*ye+.05*As(E*2.3)+.12*M,v1(B-P*1.2,-1,1),.07*As(E*1.7)+.1*Ge),f.forEach(qe=>{let Le=qe.s*Ge,Ne=.75*Le,st=.3+.12*ye,Be=.75+.35*Le;M>.5?(Ne=-.2,st=2.35+.18*As(E*17+qe.s),Be=.25):F===qe.s?(Ne=.55,st=1.75+.1*As(E*9),Be=.35):I?(Ne=.2,st=qe.s>0?2.45+.35*As(E*9):1.5+.35*As(E*7),Be=qe.s>0?.35+.3*As(E*9):.9):k&&(Ne=.08*As(E*2.1),st=.28+.05*As(E*2.1+qe.s),Be=.45);let Me=op(11,p);qe.x+=(Ne-qe.x)*Me,qe.z+=(st-qe.z)*Me,qe.b+=(Be-qe.b)*Me,qe.g.position.set(qe.s*zi(.5,1.42,oe),zi(.9,1.47,oe),zi(0,-.25,oe)),qe.g.scale.setScalar(nc(.01,oe)),qe.g.rotation.set(qe.x,0,qe.s*qe.z*q(.5,.95)),qe.fore.rotation.set(qe.b,0,0)}),d.forEach(qe=>{let Le=nc(0,-qe.s*Ge),Ne=nc(0,qe.s*Ge),st=M*qe.s,Be=-.42*Le+.16*Ne,Me=.26*Le;M>.01&&(Be=zi(Be,.75*st,M),Me=zi(Me,.1,M)),k&&I&&(Be=0,Me=.1*nc(0,qe.s*As(E*7)));let He=op(Qe?10:16,p),Q=q(.7,1);qe.x+=(Be-qe.x)*He,qe.z+=(Me-qe.z)*He,qe.g.position.set(qe.s*x1,wt,sl),qe.g.rotation.set(qe.x*Q,-qe.s*.3*Le*Q,qe.s*qe.z*Q),qe.tray.position.set(-qe.s*zi(x1,.6,X),zi(-pu,.1,X),zi(-sl,-1.05,X)),qe.tray.rotation.x=jh/2*X,qe.tray.scale.z=zi(1,.77,X),qe.boot.position.set(0,-ap,-.05),qe.boot.scale.setScalar(nc(.01,x)),x<1&&(qe.boot.position.y=zi(-wt+.5,-ap,x)),qe.wheels.forEach(H=>{let Ye=q(.12,.6);H.m.position.set(zi(H.from[0]-qe.s*x1,0,Ye),zi(H.from[1]-wt,.52-ap,Ye)+.5*As(Ye*jh),zi(H.from[2]-sl,H.z-.05,Ye)),H.m.rotation.x=z})});let mt=q(.2,.62);v.position.set(0,zi(lp[1]-pu,.7,mt)+.6*As(mt*jh),zi(lp[2]-sl,.52,mt)),v.rotation.z=K,v.scale.setScalar(zi(cp,1.15,mt));let Ct=q(.18,.78);return l[0]=zi(Eo[0],-1.42,Ct),l[1]=zi(Eo[1]-pu,1.84,Ct)+1.3*As(Ct*jh),l[2]=zi(Eo[2]-sl,-.25,Ct),ye>.2&&!Qe&&Math.floor(S*2)!==te}}}var{sin:Ws,cos:Qh,exp:X3,max:gu,min:mu,abs:xu,hypot:r_,floor:Y3,PI:o_}=Math,hp={surf:[.62,2.29,-.55,0],duck:[0,1.52,-1.9,0],teddy:[0,1.29,-2.8,0],horns:[0,1.62,-2.9,0],cat:[-.3,2.32,-.55,0],sunnies:[0,1.86,-1.4,0],flowers:[0,0,0,1],dog:[.5,1.07,1.72,1],flag:[-1,2.44,.14,1],balloons:[-1.08,1.5,2.5,1],pinwheel:[.96,2.44,.14,1],rocketL:[-1.36,1.18,1.18,1],rocketR:[1.36,1.18,1.18,1]},up=Object.keys(hp),a_=(n,e)=>{let t=new Map,i=[],s=[],r=[],o=[];for(let l=0;l<n.idx.length;l+=3){let a=[n.idx[l],n.idx[l+1],n.idx[l+2]];if(a.every(u=>e(n.pos[u*3],n.pos[u*3+1],n.pos[u*3+2])))for(let u of a){let g=t.get(u);g===void 0&&(g=i.length/3,t.set(u,g),i.push(...n.pos.slice(u*3,u*3+3)),s.push(...n.nrm.slice(u*4,u*4+4)),r.push(...n.col.slice(u*4,u*4+4))),o.push(g)}}return{pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}};function wa(n,e,t,i=1e9){let{pos:s,idx:r}=n,[o,l,a]=e,[u,g,m]=t,h=i,y=-1;for(let T=0;T<r.length;T+=3){let M=r[T]*3,p=r[T+1]*3,E=r[T+2]*3,D=s[p]-s[M],R=s[p+1]-s[M+1],P=s[p+2]-s[M+2],O=s[E]-s[M],L=s[E+1]-s[M+1],I=s[E+2]-s[M+2],F=g*I-m*L,V=m*O-u*I,B=u*L-g*O,K=D*F+R*V+P*B;if(xu(K)<1e-12)continue;let z=o-s[M],k=l-s[M+1],q=a-s[M+2],ee=(z*F+k*V+q*B)/K;if(ee<0||ee>1)continue;let X=k*P-q*R,x=q*D-z*P,oe=z*R-k*D,ue=(u*X+g*x+m*oe)/K;if(ue<0||ee+ue>1)continue;let ye=(O*X+L*x+I*oe)/K;ye>1e-4&&ye<h&&(h=ye,y=T)}if(y<0)return null;let[w,A,f]=[r[y]*3,r[y+1]*3,r[y+2]*3],d=[0,1,2].map(T=>s[A+T]-s[w+T]),v=[0,1,2].map(T=>s[f+T]-s[w+T]),S=[d[1]*v[2]-d[2]*v[1],d[2]*v[0]-d[0]*v[2],d[0]*v[1]-d[1]*v[0]],b=r_(...S)||1;return{p:[o+u*h,l+g*h,a+m*h],n:S.map(T=>T/b),d:h}}var l_=(n,e)=>{let t=0,i=0;for(let{m}of n)t+=m.pos.length/3,i+=m.idx.length;let s=new Float32Array(t*3),r=new Int8Array(t*4),o=new Uint8Array(t*4),l=new Uint16Array(i),a=new fe,u=0,g=0;for(let{m,at:h,q:y,size:w}of n){let A=m.pos.length/3;for(let f=0;f<A;f++)a.fromArray(m.pos,f*3).multiplyScalar(w).applyQuaternion(y).add(h).toArray(s,(u+f)*3),a.set(m.nrm[f*4],m.nrm[f*4+1],m.nrm[f*4+2]).applyQuaternion(y),r[(u+f)*4]=a.x,r[(u+f)*4+1]=a.y,r[(u+f)*4+2]=a.z,r[(u+f)*4+3]=m.nrm[f*4+3];o.set(m.col,u*4);for(let f=0;f<m.idx.length;f++)l[g+f]=m.idx[f]+u;u+=A,g+=m.idx.length}return e({pos:s,nrm:r,col:o,idx:l})},e_=null,t_=new fe(0,0,1),n_=new fe(0,1,0);function $3(n,e,t){e_||=[-.72,-.24,.24].map(r=>{let o=a_(n.toyGarland,(a,u,g)=>xu(a-r)<.235&&g>2.62),l=o.pos.slice();for(let a=0;a<l.length;a+=3)l[a]-=r,l[a+1]-=1.33+.05*Ws((r+.72)/.48*2),l[a+2]-=2.745;return{...o,pos:l}});let i=[],s=(r,o)=>{let l=wa(e,r,o);if(!l)return;let a=i.length,u=new fe(...l.n);u.dot(new fe(...o))>0&&u.negate(),i.push({m:e_[a%3],at:new fe(...l.p),q:new ti().setFromUnitVectors(t_,u).multiply(new ti().setFromAxisAngle(t_,a*1.3)),size:t.size||1})};(t.side||[]).forEach((r,o)=>{for(let l of[-1,1])s([l*4,t.y+(t.wave??.05)*Ws(o*2.2+l),r],[-l,0,0])});for(let[r,o]of t.back||[])s([r,o,6],[0,0,-1]);for(let[r,o]of t.top||[])s([r,6,o],[0,-1,0]);return l_(i,Xt)}function fp(n,e,{low:t=.9,n:i=42,keep:s=[],size:r=1}){let{pos:o,idx:l}=e,a=[],u=0,g=7,m=()=>(g=g*16807%2147483647)/2147483647,h=[],y=new fe,w=new fe,A=new fe,f=new fe,d=new fe,v=new fe;for(let S=0;S<l.length;S+=3)f.fromArray(o,l[S]*3),d.fromArray(o,l[S+1]*3),v.fromArray(o,l[S+2]*3),u+=w.subVectors(d,f).cross(A.subVectors(v,f)).length(),a.push(u);for(let S=0;S<i*9&&h.length<i;S++){let b=m()*u,T=0,M=a.length-1;for(;T<M;){let P=T+M>>1;a[P]<b?T=P+1:M=P}let p=T*3;f.fromArray(o,l[p]*3),d.fromArray(o,l[p+1]*3),v.fromArray(o,l[p+2]*3);let E=m(),D=m();E+D>1&&(E=1-E,D=1-D),w.subVectors(d,f),A.subVectors(v,f);let R=w.clone().cross(A).normalize();y.copy(f).addScaledVector(w,E).addScaledVector(A,D),!(y.y<t||R.y<-.25||s.some(([P,O,L,I=.62])=>r_(y.x-P,(y.y-O)*.5,y.z-L)<I)||h.some(P=>P.at.distanceToSquared(y)<.2*r*r))&&(wa(e,[y.x+R.x*.02,y.y+R.y*.02,y.z+R.z*.02],[R.x,R.y,R.z],2.4)||h.push({m:n.woolTuft,at:y.clone(),q:new ti().setFromUnitVectors(n_,R).multiply(new ti().setFromAxisAngle(n_,m()*6)),size:r*(.62+m()*.42)}))}return l_(h,Xt)}var J3=[.62,2.39,-.455],i_=[-.595,.595],_1=new ls(0,0,0,"YXZ"),s_=new ti;function Z3(n,[e,t,i]){let s=i.size||1,r=i.turn||0,o=i.side||0,l=i.tip||0,a=[],u=[],g=new fe,m=(p,E,D)=>s_.setFromEuler(_1.set(p,E,D,"YXZ")),h=(p,E)=>{let D;if(o){let R=i.y-E*Qh(l)-p*Ws(l),P=t+p*Qh(l)-E*Ws(l),O=wa(n,[o*9,R,P],[-o,0,0]);D=O&&O.p[0]*o>0?[O.p[0],R,P]:null}else{let R=e+Ws(r)*p+Qh(r)*E,P=t+Qh(r)*p-Ws(r)*E,O=wa(n,[R,9,P],[0,-1,0]);D=O?[R,O.p[1],P]:null}return D&&{l:p,a:E,q:D,up:o?D[0]*o:D[1]}};for(let p of i_)for(let E of[-.24,0,.24])for(let D of[-.1,0,.1]){let R=h((p+D)*s,E*s);R&&a.push(R)}for(let p=-1.44;p<1.46;p+=.12)for(let E of[-.18,0,.18]){let D=h(p*s,E*s*(xu(p)>1.1?.5:1)),R=(p+.095)/1.6;D&&u.push({q:D.q,u:(.155-(R<0?.17:.06)*R*R)*s})}let y=p=>gu(-9,...a.filter(p).map(E=>E.up)),w=y(p=>p.l<0),A=y(p=>p.l>0),f=i_[1]*2*s,d=!i.flat&&w>-9&&A>-9?(w-A)/f:0,v=o&&!i.flat&&a.length?(y(p=>p.a<-.1*s)-y(p=>p.a>.1*s))/(.48*s):0;o?m(l,-Math.atan(d)*o,o*(-o_/2+eT(Math.atan(v),.6))):m(Math.atan(d),r,0);let S=_1.clone(),b=new fe(0,1,0).applyQuaternion(s_),T=new fe(e,o?i.y:0,t),M=-1e9;for(let{q:p,u:E=0}of[...a,...u])M=gu(M,g.set(...p).sub(T).dot(b)-E);return T.addScaledVector(b,M-.025+(i.out||0)),{at:[T.x,T.y,T.z],tip:S.x,turn:S.y,roll:S.z,size:s}}var K3=null,j3=(n,[e,t,i])=>{let s=new Map;for(let r=0;r<n.pos.length;r+=3){let o=n.pos[r+1]-t;if(o>.13)continue;let l=n.pos[r]-e,a=n.pos[r+2]-i,u=`${Math.round(l/.09)},${Math.round(a/.09)}`,g=s.get(u);(!g||o<g[1])&&s.set(u,[l,o,a])}return[...s.values()]};function Q3(n,e,[t,,i,s={}]){let r=s.size||1,o=.75*r,{pos:l,idx:a}=n,u=[],g=new ls(0,0,0,"YXZ"),m=new fe,h=new Map;for(let f=0;f<a.length;f+=3){let[d,v,S]=[a[f]*3,a[f+1]*3,a[f+2]*3];mu(l[d],l[v],l[S])<t+o&&gu(l[d],l[v],l[S])>t-o&&mu(l[d+2],l[v+2],l[S+2])<i+o&&gu(l[d+2],l[v+2],l[S+2])>i-o&&u.push(a[f],a[f+1],a[f+2])}let y=(f,d)=>{let v=Math.round(f/.04),S=Math.round(d/.04),b=v*4096+S;if(!h.has(b)){let T=wa({pos:l,idx:u},[v*.04+.003,9,S*.04+.003],[0,-1,0]);h.set(b,T?T.p[1]:-9)}return h.get(b)},w=s.lean??.5,A=null;for(let f=-w;f<w+.01;f+=w/5||1)for(let d of s.level?[0]:[-.2,-.1,0,.1,.2]){g.set(f,s.turn||0,d);let v=e.map(T=>(m.set(...T).multiplyScalar(r).applyEuler(g),m.y-y(t+m.x,i+m.z))),S=mu(...v),b=0;for(let T of v)b+=mu(T-S,.3*r);b=b/v.length+.02*r*(xu(f)+xu(d)),(!A||b<A.air)&&(A={air:b,y:-S,tip:f,roll:d})}return{...s,at:[t,A.y-(s.sink??.03)*r,i],tip:A.tip,turn:s.turn||0,roll:A.roll,size:r}}var eT=(n,e)=>gu(-e,mu(e,n));function c_(n,e,t){let i=Mt({lump:.4,freq:.7,round:!0}),s={},r=(R,P,O)=>{let L=new St(R,i);return O&&L.position.set(...O),L.frustumCulled=!1,P.add(L),L},o=(R,P,O)=>r(n.get(R),P,O);for(let R of up){let P=new It,O=new It;P.rotation.order="YXZ",P.add(O),O.visible=!1,s[R]={seat:P,g:O,t:9}}let l=(R,P,O)=>r(O||n.get(R),s[P].g,hp[P].slice(0,3).map(L=>-L)),a=[l("toySurf","surf"),r(n.get("toyBoard"),s.surf.g,J3.map(R=>-R))];l("toyDuck","duck"),l("toyTeddy","teddy"),l("toyHorns","horns"),l("toyPuss","cat"),l("toySunnies","sunnies");let u=l("toyGarland","flowers"),g=u.geometry,m=s.dog.g,h=o("pup",m),y=o("pupHead",m,[0,.78,-.06]),w=o("pupTail",m,[0,.2,.33]),A=s.flag.g,f=s.balloons.g;o("toyFlag",A),o("balloons",f);let d=s.pinwheel.g;o("pinStick",d);let v=o("pinWheel",d,[0,.9,.07]),S=["rocketL","rocketR"].map((R,P)=>(l("",R,Xt(a_(e.toyRockets,O=>P?O>0:O<0))),o("flame",s[R].g,[0,0,.92]))),b=R=>R==="rockets"?[s.rocketL,s.rocketR]:[s[R]],T=new Map,M=R=>{let P=R.c.toys,O={};for(let L of up){if(L==="flowers"){O[L]=R.id==="ute"?{to:t[1],at:[0,0,0],geo:g}:P.flowers?{to:R.seatFor(P.flowers.on,1),at:[0,0,0],geo:$3(e,R.surface(P.flowers.on),P.flowers)}:null;continue}let I=R.id==="ute"?hp[L]:L==="rocketL"&&P.rockets?[P.rockets[0]&&-P.rockets[0],...P.rockets.slice(1)]:L==="rocketR"?P.rockets:P[L];if(!I){O[L]=null;continue}let[F,V,B,K={}]=I;if(R.id==="ute"){O[L]={to:t[K],at:[F,V,B],turn:L==="dog"?-.25:0};continue}if(L==="surf"&&typeof B=="object"){O[L]={to:R.seatFor(B.on,V),...Z3(R.surface(B.on),I)};continue}if(F===null){let z=L==="rocketL"?-1:1,k=wa(R.surface(K.on),[z*6,V,B],[-z,0,0]);F=k?k.p[0]-z*.02:z}if(V===null&&L==="cat"){O[L]={to:R.seatFor(K.on,B),...Q3(R.surface(K.on),K3||=j3(e.toyPuss,hp.cat),I)};continue}if(V===null){let z=wa(R.surface(K.on),[F,9,B],[0,-1,0]);V=z?z.p[1]:1}O[L]={to:R.seatFor(K.on,B),at:[F,V,B],...K}}if(P&&O.surf&&((P.rockets||[])[3]||{}).board){let{at:L,tip:I,turn:F,roll:V,size:B}=O.surf,K=new fe(0,1,0).applyEuler(_1.set(I,F,V,"YXZ")).multiplyScalar(.13*B+.2*P.rockets[3].size);O.rocketB=[L[0]+K.x,L[1]+K.y,P.rockets[2]+.1]}return T.set(R,O),O},p=null,E=[],D=()=>{let R=p&&T.get(p);R&&R.rocketB&&s.rocketR.seat.position.set(...E.includes("surf")?R.rocketB:R.rocketR.at)};return{all:s,fit(R){if(p===R)return;p=R;let P=T.get(R)||M(R);a.forEach((O,L)=>{O.visible=R.id==="ute"==!L});for(let O of up){let{seat:L}=s[O],I=P[O];if(!I){L.removeFromParent();continue}I.to.add(L),L.position.set(...I.at),L.rotation.set(I.tip||0,I.turn||0,I.roll||0),L.scale.setScalar(I.size||1),I.geo&&(u.geometry=I.geo)}D()},show(R){E=R;for(let{id:P}of Tr)for(let O of b(P))O.g.visible=R.includes(P);D()},pop(R){for(let P of b(R))P.g.visible=!0,P.t=0},boost:0,get flames(){return S},get lit(){return s.rocketL.g.visible},step(R,P,O,L,I){let F=mu(1,O/9),V=.2+.8*F;for(let B of up){let K=s[B];K.t>1.2||(K.t+=R,K.g.scale.setScalar(K.t>1.2?1:gu(.01,1-X3(-K.t*6)*Qh(K.t*15))))}m.visible&&(y.rotation.set(.1*Ws(P*2.3),I*.8,.1*Ws(P*1.3)),w.rotation.z=.7*Ws(P*13),h.rotation.z=-L*.25,m.position.y=.03*xu(Ws(P*9))*F),A.visible&&A.rotation.set(.1*V+.05*Ws(P*7),.35*Ws(P*6)*V,.07*Ws(P*5)-L*.4),f.visible&&f.rotation.set(.32*V+.08*Ws(P*2.7),0,.12*Ws(P*2.1)-L*.6+.12),d.visible&&(v.rotation.z-=R*(1.2+O*1.1)),s.rocketL.g.visible&&S.forEach((B,K)=>{let z=this.boost,k=1+.55*z;B.scale.set(k,k,.45+.75*F+1.5*z+(.18+.22*z)*Ws(P*31+K*2)),B.rotation.z=Y3(P*12+K)*1.3%(o_*2)})}}}var ic="own",h_=n=>n.map(e=>(e/255)**2),b1=n=>{let[e,t,i]=h_(n);return .3*e+.55*t+.15*i};function yu(n,e){let t=e.map(u=>typeof u=="string"?Zs(rr[u]):u),i=b1(t[0]),s=n.attributes.col.array,r=s.length/4,o=new Uint8Array(r*2),l=new Map(t.map(u=>[u.join(),[255,u_(b1(u)/i)]]));for(let u=0;u<r;u++){let g=[s[u*4],s[u*4+1],s[u*4+2]],m=g.join(),h=l.get(m);h||l.set(m,h=tT(g,t)?[255,u_(b1(g)/i)]:[0,128]),o[u*2]=h[0],o[u*2+1]=h[1]}let a=new Ni;for(let u in n.attributes)a.setAttribute(u,n.attributes[u]);return a.setAttribute("coat",new ri(o,2,!0)),a.setIndex(n.index),a.boundingSphere=n.boundingSphere,a}var u_=n=>Math.round(Math.max(.35,Math.min(1.35,n))/2*255),tT=(n,e)=>e.some((t,i)=>e.some((s,r)=>{if(r<=i)return!1;let o=s.map((a,u)=>a-t[u]),l=Math.max(0,Math.min(1,o.reduce((a,u,g)=>a+u*(n[g]-t[g]),0)/o.reduce((a,u)=>a+u*u,0)));return t.every((a,u)=>Math.abs(a+o[u]*l-n[u])<5)}));function dp({front:n=2.8,back:e=2.8,low:t=.6,high:i=1.3}={}){let s={uCoat:{value:new fe(1,1,1)},uKind:{value:0},uBare:{value:1},uShape:{value:new _i(-n,(n+e)*.8,t,i)}},r={id:ic,mat(o,[l,a,u]=[0,0,0],g=1){let m=Mt({round:!0,...o,coat:!0});return Object.assign(m.uniforms,s,{uAt:{value:new _i(l,a,u,g)}}),m},set(o){let l=Ks.find(a=>a.id===o);r.id=l?o:ic,s.uBare.value=l?0:1,s.uKind.value=l&&l.kind||0,l&&s.uCoat.value.set(...h_(Zs(l.c)))}};return r}var{sin:li,cos:gp,max:Ma,min:vu,abs:S1,exp:nT,floor:ef,PI:is}=Math,Sa=(n,e)=>1-nT(-n*e),sc=(n,e,t)=>n+(e-n)*t,tf=(n,e,t)=>n<e?e:n>t?t:n,pp=n=>(n=tf(n,0,1),n*n*(3-2*n)),iT=n=>"car"+n[0].toUpperCase()+n.slice(1);function sT(n,e,t){let{pos:i,nrm:s,col:r,idx:o}=n,l=[],a=[],u=[],g=[],m=new Map,h=A=>(i[A*3+2]-e)*t,y=A=>{let f=m.get(A);if(f===void 0){f=l.length/3,m.set(A,f),l.push(i[A*3],i[A*3+1],i[A*3+2]);for(let d=0;d<4;d++)a.push(s[A*4+d]),u.push(r[A*4+d])}return f},w=(A,f)=>{let d=A<f?`${A},${f}`:`${f},${A}`,v=m.get(d);if(v===void 0){let S=h(A)/(h(A)-h(f));v=l.length/3,m.set(d,v);for(let b=0;b<3;b++)l.push(sc(i[A*3+b],i[f*3+b],S));for(let b=0;b<4;b++)a.push(Math.round(sc(s[A*4+b],s[f*4+b],S))),u.push(Math.round(sc(r[A*4+b],r[f*4+b],S)))}return v};for(let A=0;A<o.length;A+=3){let f=[o[A],o[A+1],o[A+2]],d=[];for(let v=0;v<3;v++){let S=f[v],b=f[(v+1)%3];h(S)>=0&&d.push(y(S)),h(S)>=0!=h(b)>=0&&d.push(w(S,b))}for(let v=2;v<d.length;v++)g.push(d[0],d[v-1],d[v])}return Xt({pos:new Float32Array(l),nrm:new Int8Array(a),col:new Uint8Array(u),idx:l.length/3>65535?new Uint32Array(g):new Uint16Array(g)})}function g_({kit:n,M:e,ute:t,scene:i,fetchFile:s}){let r={lump:.45,freq:.36},o={lump:.4,freq:.7},l=Mt({lump:.4,freq:.7,round:!0}),a={},u={},g=(f,d,v=l,S)=>{let b=new St(n.get(f,S),v);return b.frustumCulled=!1,d.add(b),b},m=(f,d)=>{let v=new It;return d&&v.position.set(...d),f.add(v),v},h=new Ci(2,2,5,5);h.rotateX(-is/2);{let f=h.attributes.uv;for(let d=0;d<f.count;d++)f.setY(d,1-f.getY(d))}let y=new St(h,ii(null,.66));y.renderOrder=-3,y.material.depthTest=!1,y.frustumCulled=!1,y.visible=!1,y.position.y=.055,i.add(y);function w(f,d){let v=Za(f),S=iT(f),b=m(t);b.visible=!1;let T=(v.cut===void 0?[0]:[0,1]).map(()=>{let q=m(b);return{g:q,shell:m(q)}}),M=T[T.length-1],p=q=>v.cut===void 0||q<v.cut?T[0]:M,E=v.walks||v.float!==void 0?m(T[0].shell):T[0].shell,D=e[S].pos.reduce((q,ee,X)=>X%3===2?Ma(q,-ee):q,0),R=e[S].pos.reduce((q,ee,X)=>X%3===2?Ma(q,ee):q,0),P=dp({front:D,back:R,low:v.walks?1.1:.55,high:v.walks?1:1.3}),O=P.mat(r),L=(q,ee,X,x,oe=v.coat)=>{let ue=n.get(q,x),ye=new St(yu(ue,oe),P.mat(o,X));return ye.frustumCulled=!1,ee.add(ye),ye},I=new St(yu(n.get(S),v.coat),O),F=(v.wheels||[]).map(([q,ee,X,x,oe,ue,ye])=>{let te=p(ee),Ge=m(te.g,[q,X,ee]),Qe=v.rims?L(oe,Ge,[q,X,ee],{hub:v.rims},[v.rims]):g(oe,Ge,l),Ke=X/(oe==="wheel"?.52:.5);return Qe.scale.set(Ke*x,Ke,Ke),{hub:Ge,w:Qe,x:q,y:X,z:ee,r:X,up:0,steers:ue}});I.frustumCulled=!1,E.add(I);let V=null,B={id:f,c:v,coat:P,root:b,halves:T,wheels:F,body:E,mate:v.mate,driver:v.driver,mateIn:v.walks||v.float!==void 0?E:p(v.mate[2]).shell,driverIn:v.walks||v.float!==void 0?E:p(v.driver[2]).shell,shadow:d,move:()=>!1,fleece:null,head:null,perch:null,front:0,back:0,seatFor:(q,ee)=>q==="head"?B.head:v.walks||v.float!==void 0?E:p(ee).shell,surface:q=>e[q==="head"?S+"Head":S],part(q){if(!(v.cut===void 0||q===!I.visible)&&(I.visible=!q,q&&!V&&(V=[-1,1].map((ee,X)=>{let x=T[X].shell,oe=new St(yu(sT(e[S],v.cut,ee),v.coat),O),ue=L(S+"Cut",x);return oe.frustumCulled=!1,x.add(oe),ue.position.z=v.cut+ee*.059,[oe,ue]})),V))for(let ee of V)for(let X of ee)X.visible=q}};m_[f]&&(B.move=m_[f]({car:B,c:v,own:S,add:g,dab:L,group:m,fine:l,kit:n,body:E,root:b}));let[K,z,k]=v.perch;return B.front=D,B.back=R,B.wide=vu(1.5,Ma(.75,e[S].pos.reduce((q,ee,X)=>X%3?q:Ma(q,S1(ee)),0),...(v.wheels||[]).map(q=>S1(q[0])+Ma(.28,.48*q[2])))),B.perch=[K,z??(wa(e[S],[K,9,k],[0,-1,0])||{p:[0,1.4]}).p[1],k],B.fleece=new St(fp(e,e[S],{low:.95,keep:[v.mate,[v.driver[0],v.driver[1]+.6,v.driver[2]]]}),l),B.fleece.frustumCulled=!1,B.fleece.visible=!1,E.add(B.fleece),B}function A(f){return a[f]?Promise.resolve(a[f]):u[f]||=s(`rides/${f}.bin`).then(d=>{for(let[S,b]of Object.entries(wh(d)))e[S]||(e[S]=b);let v=new vr(new Uint8Array(d,d.byteLength-65536,65536),256,256,Wc);return v.magFilter=Hi,v.minFilter=Or,v.generateMipmaps=!0,v.anisotropy=4,v.needsUpdate=!0,a[f]=w(f,v)}).catch(d=>{throw delete u[f],d})}return{load:A,made:a,shade:y,dress(f){y.material.uniforms.map.value=f.shadow,y.scale.set(f.c.shade,1,f.c.shade)}}}var mp=({hip:n,front:e,wide:t,back:i,neck:s,tail:r,beat:o,stride:l=.5,brisk:a=1,wild:u=0})=>({own:g,dab:m,group:h,body:y,car:w})=>{let A=[[-t,e],[t,e],[-t,i],[t,i]].map(([R,P])=>{let O=h(w.halves[0].shell,[R,n,P]);return m(g+"Leg",O,[R,n,P]),O}),f=h(y,s),d=h(y,r);m(g+"Head",f,s),m(g+"Tail",d,r),f.rotation.order="YXZ",w.head=f;let v=0,S=0,b=0,T=0,M=-1,p=1,E=2.2,D=0;return(R,P,O)=>{let L=O.brace?0:vu(1,O.speed/9),I=O.speed>.4&&!O.brace?(1.1+L*1.9)*a:0,F=ef(v*2),V=O.up>.4&&!O.brace,B=O.fun>0&&!u?li((1.6-O.fun)/1.6*is):0;v+=I*R;let K=0,z=0,k=0;if(u){let ue=O.brace||V||O.dive>.05||O.shock;O.fun>D+.5&&!ue&&(M=0,p=1.45),D=O.fun,M>=0?(M+=R/(.95*p),(M>1||ue)&&(M=-1,E=2.4+2.2*Math.random())):I&&L>.4&&!ue&&(E-=R)<0&&(M=0,p=.85+.25*Math.random()),M>=0&&(K=li(is*tf(M/.4,0,1)),z=li(is*tf((M-.3)/.62,0,1)),k=li(is*M)*p)}let q=(.24*K-.42*z)*p,ee=gp(q),X=li(q);A.forEach((ue,ye)=>{let te=(v+o[ye])*2*is,Ge=O.brace?(ye<2?.13:-.13)+.035*li(P*2.3+ye%2*is):V?ye<2?sc(.8,1.4,O.dive):-.8:z>.02&&ye>1?sc(li(te)*.4,-1.45,z):K>.02&&ye<2?1.15*K:B&&ye<2&&T?1.1*B+.25*li(P*14+ye*3):I?li(te)*(.14+l*L):0;if(ue.rotation.x+=(Ge-ue.rotation.x)*Sa(V?9:30,R),ue.position.y=n+(V||!I?0:Ma(0,gp(te))*.16*L),u){let Qe=ye<2?e:i,Ke=n*ee-Qe*X+.32*k-n;ue.position.z=n*X+Qe*ee,ue.position.y+=Ma(ye<2?-.16:0,Ke)}});let x=I?S1(li(v*2*is+.6)):0;T=a>1?1:0,y.position.y=x*.12*L+.02*li(P*2.1)+.3*B*T+.32*k,y.rotation.set((I?.03*L*li(v*4*is):0)+.2*B*T+q,0,O.brace?.035*li(P*2.3):.022*L*li(v*2*is));let oe=.5*li(P*.7)*Ma(0,li(P*.23));return S+=((O.look!==null?tf(O.look,-.8,.8):-O.steer*1.1+oe)*(1-O.dive)-S)*Sa(4,R),b+=((O.shock?.35:.05*li(P*1.5)+.07*li(v*4*is+1)*L+.42*B*(1-T))-.5*O.dive+.3*K-.45*z-b)*Sa(9,R),f.rotation.set(b,S,.04*li(P*1.9)),d.rotation.set(-.35*L-.1*li(P*2.3)-1.3*z,0,.42*li(P*3.1)*(.5+.5*li(P*.9))),!!I&&!V&&ef(v*2)!==F}},f_=({own:n,add:e,fine:t,car:i,group:s},[r,o,l])=>{let a=[-.44,.44].map((g,m)=>{let h=s(i.halves[l<i.c.cut?0:1].shell,[r+g,o,l]);return e(n+"Lamp",h,t,m?void 0:{lampBlue:[236,52,40]}),h}),u=0;return(g,m,h)=>(u+=g*(h.fun>0||h.party?2.6:1.3),a.forEach((y,w)=>{let A=Ma(0,li((u+w*.5)*2*is));y.scale.set(1+.22*A,.86+.42*A,1+.22*A)}),!1)},w1=[.46,1.46,-.72],d_=[0,1.78,-1.62],rT=[0,-1.42,0],p_=[[.62,.02,.02],[-.1,.36,.3],[-.34,1.72,1.7]],oT=n=>{let e=tf(n,-1,1),t=e<0?0:1,i=e<0?e+1:e;return p_[t].map((s,r)=>sc(s,p_[t+1][r],i))},m_={cow:mp({hip:1.16,front:-.66,wide:.38,back:.98,neck:[0,1.66,-.86],tail:[0,1.8,1.36],beat:[0,.5,.55,.05]}),unicorn:mp({hip:1.28,front:-.62,wide:.29,back:.84,neck:[0,1.72,-.72],tail:[0,1.82,1.22],beat:[0,.5,.55,.05],stride:.62,brisk:1.12}),camel:mp({hip:1.36,front:-.66,wide:.3,back:.88,neck:[0,1.74,-.92],tail:[0,1.8,1.18],beat:[0,.5,.08,.58],stride:.46,brisk:.86}),bull:mp({hip:1.16,front:-.68,wide:.4,back:.98,neck:[0,1.62,-.92],tail:[0,1.8,1.36],beat:[0,.5,.55,.05],stride:.56,brisk:1,wild:1}),dodgem({own:n,add:e,car:t,group:i}){let s=i(t.halves[1].shell,[0,3.66,1]),r=e(n+"Spark",s);return(o,l,a)=>{let u=ef(l*11),g=li(u*12.9898)*43758.5453,m=g-ef(g),h=a.fun>0||a.speed>1&&m<.42+.5*vu(1,a.slide||0);return s.visible=h,h&&(s.rotation.set(m*7,m*40,0),s.scale.setScalar(.55+.75*m+(a.fun>0?.5:0)),r.position.y=.03),!1}},fire(n){let e=f_(n,[0,2.5,-1.94]),t=n.group(n.car.halves[1].shell,[.52,2.44,2.62]);n.add(n.own+"Ladder",t);let i=0;return(s,r,o)=>(e(s,r,o),i+=((o.fun>0?1:o.party?.55+.35*li(r*2.4):0)-i)*Sa(4.5,s),t.rotation.x=(.95*i+.004*li(r*17)*vu(1,o.speed/9))*(1-o.dive),!1)},ambo:n=>f_(n,[0,2.59,-.62]),hover({own:n,add:e,group:t,body:i}){let s=[-.6,.6].map(o=>{let l=t(i,[o,1.52,2]);return e(n+"Fan",l),l}),r=0;return(o,l,a)=>(r+=o*(9+a.speed*1.6+(a.fun>0?14:0)),s.forEach((u,g)=>{u.rotation.z=g?r:-r}),!1)},ship({add:n,group:e,body:t}){let i=[-.92,.92].map(s=>{let r=e(t,[s,.7,1.9]);return n("flame",r).scale.setScalar(1.35),r});return(s,r,o)=>{let l=vu(1,o.speed/9)+(o.fun>0?.8:0);return i.forEach((a,u)=>{a.scale.set(1,1,.45+.75*l+.18*li(r*31+u*2)),a.rotation.z=ef(r*12+u)*1.3%(is*2)}),!1}},digger({c:n,own:e,add:t,dab:i,group:s,fine:r,root:o,car:l}){let a=s(l.halves[0].shell,w1),u=s(a,d_),g=s(u,rT);i(e+"Boom",a,w1),i(e+"Dipper",u,w1.map((E,D)=>E+d_[D])),t(e+"Bucket",g);let m=0,h=0,y=0,w=0,A=0,f=0;l.arm=a,l.bucket=g;let d=26,v=1.32,S=.345,b=2*is*S+4*v,T=t(e+"Pad",o).geometry;o.children.pop();let M=[0,1].map(E=>{let D=new Ki(T,r,d*2);return D.frustumCulled=!1,D.instanceMatrix.setUsage(Ml),l.halves[E].g.add(D),D}),p=new kr;return(E,D,R)=>{f+=R.speed*E;let P=vu(1,R.speed/9),O=R.dive,L=R.fun>0?1-R.fun/1.6:0,I=L?pp(L/.26)*(1-pp((L-.56)/.4)):0,F=L?pp((L-.28)/.3)*(1-pp((L-.86)/.14)):0,V=Sa(9,E),B=R.party&&!L?.5+.5*li(D*6):R.lift||0;m+=(B-m)*Sa(5.5,E),h+=((R.swing||0)-h)*Sa(5,E);let[K,z,k]=oT(sc(m,-1,I)*(1-O));y+=(K+.03*li(D*1.3)+.02*P*li(D*9)+.3*O-y)*Sa(14,E),w+=(z+.04*li(D*1.3+1)+.5*O-w)*Sa(14,E),A+=(k+.04*li(D*1.7)+.95*F-A)*V,a.rotation.set(-y,-R.steer*.35-.42*h,0),u.rotation.x=w,g.rotation.x=-A;let q=[0,0];for(let ee=0;ee<d*2;ee++){let X=(ee%d/d*b-f)%b;X<0&&(X+=b);let x,oe,ue;if(X<2*v)x=2*S,oe=v-X,ue=0;else if(X<2*v+is*S){let te=(X-2*v)/S;x=S+S*gp(te),oe=-v-S*li(te),ue=te}else if(X<4*v+is*S)x=0,oe=-v+X-2*v-is*S,ue=is;else{let te=(X-4*v-is*S)/S;x=S-S*gp(te),oe=v+S*li(te),ue=is+te}let ye=oe<n.cut?0:1;p.position.set(ee<d?-.82:.82,x+.075,oe),p.rotation.set(ue,0,0),p.updateMatrix(),M[ye].setMatrixAt(q[ye]++,p.matrix)}return M.forEach((ee,X)=>{ee.count=q[X],ee.instanceMatrix.needsUpdate=!0}),!1}}};var{sin:Rs,cos:x_,max:y_,min:aT,abs:v_,exp:lT,PI:rc}=Math,nf=(n=0,e=0,t=0)=>new fe(n,e,t),sf=(n,e)=>1-lT(-n*e),rf=(n,e,t)=>n+(e-n)*t,of=.55,af={mate:[0,2.76,.86],driver:[0,2.66,-.22]},cT=[[-1,-.9],[1,-.9],[-1,2],[1,2]],uT=[0,.5,.55,.05];function __(n){let e=new It,t=new It,i=new It,s=new It,r=[nf(),nf(),nf(),nf()],{coat:o}=Za("dino"),l=dp({front:3.4,back:3.2,low:1.2,high:1.6}),a={lump:.5,freq:.2},u={lump:.4,freq:.6},g=(b,T,M,p=[0,0,0])=>{let E=new St(yu(n.get(b),o),l.mat(T,p.map(D=>D*of),of));return E.frustumCulled=!1,M.add(E),E},m=(b,T,M)=>{let p=new St(n.get(b),T);return p.frustumCulled=!1,M.add(p),p};e.add(t,s),t.scale.setScalar(of),t.add(i),g("rideBody",a,i),g("dinoNeck",{...a,neck:r},i,[0,2,-3]);let h=new It;h.rotation.order="YXZ",i.add(h),g("dinoHead",u,h,[0,8.3,-4.9]);let y=m("dinoJaw",Mt({...u,round:!0}),h);y.position.y=-.08;let w=cT.map(([b,T])=>{let M=new It;return M.position.set(b,3,T),g("rideLeg",a,M,[b,3,T]),t.add(M),M}),A=m("saddle",Mt({lump:.4,freq:.5,round:!0}),s),f=nf(0,8.3,-4.9),d=0,v=0,S=0;return e.visible=!1,{root:e,deck:s,head:h,coat:l,hide(b){let T=b.rideBody,M=b.saddle,p=T.pos.length/3;return{pos:new Float32Array([...T.pos.map(E=>E*of),...M.pos]),idx:new Uint32Array([...T.idx,...[...M.idx].map(E=>E+p)])}},colour(b){A.geometry=n.get("saddle",{blanket:b})},step(b,T,{speed:M,steer:p,up:E,brace:D,shock:R,party:P,look:O,dive:L=0,low:I=!1}){let F=D?0:aT(1,M/9),V=M>.4&&!D?.9+F*1.75:0,B=Math.floor(d*2);d+=V*b;let K=.12+.46*F,z=E>.4&&!D;w.forEach((oe,ue)=>{let ye=(d+uT[ue])*2*rc,te=D?(ue<2?.1:-.1)+.03*Rs(T*2.3+ue%2*rc):z?ue<2?rf(.75,1.5,L):-.75:V?Rs(ye)*K:0;oe.rotation.x+=(te-oe.rotation.x)*sf(z?9:30,b),oe.position.y=3+(z||!V?0:y_(0,x_(ye))*.42*F)});let k=V?v_(Rs(d*2*rc+.6)):0,q=k*.34*F+.05*Rs(T*2.1);i.position.y=q,i.rotation.set(V?.035*F*Rs(d*4*rc):0,0,.03*F*Rs(d*2*rc)),s.position.y=q*of,s.rotation.set(i.rotation.x*.8,0,i.rotation.z*.8);let ee=.55*Rs(T*.7)*y_(0,Rs(T*.23)),X=O!==null?O:-p*1.5+ee;S+=(X-S)*sf(4,b),f.x+=(-Rs(S)*2.6-f.x)*sf(5,b),f.y+=((R?9:(I?6.6:8.3)+.35*Rs(d*4*rc)*F+.15*Rs(T*1.4))-f.y)*sf(8,b),f.z=rf(I?-5.3:-4.9,-4.2,v_(Rs(S))),L&&(f.x*=1-L,f.y=rf(f.y,3.7,L),f.z=rf(f.z,-7.2,L),S*=1-L),h.position.copy(f);let x=R?.35:-.12+.1*Rs(d*4*rc+1)*F;return h.rotation.set(x,S*.9,.06*Rs(T*1.9)),v+=((R||P?.55+.2*Rs(T*14):.1+.05*Rs(T*2.4))-v)*sf(14,b),y.rotation.x=-v,r[0].set(0,3.55,.1),r[3].copy(f),r[2].set(f.x+Rs(S)*1.9,f.y+.7*(1-L),f.z+x_(S)*2.2),r[1].set(f.x*.12,rf(I?5.9:6.6,3.7,L),-2.7),V&&!z&&Math.floor(d*2)!==B}}}var{sin:An,cos:nr,max:Vn,min:Ir,abs:Ai,exp:w_,sign:Wr,hypot:_u,atan2:oc,asin:S_,random:vp,floor:xp,PI:ss}=Math,zo=(n=0,e=0,t=0)=>new fe(n,e,t),bi=(n,e,t)=>n<e?e:n>t?t:n,Cs=(n,e)=>1-w_(-n*e),Pr=(n,e,t)=>n+(e-n)*t,dr=n=>(n=bi(n,0,1),n*n*(3-2*n)),rl={hip:[.27,.6,.04],arm:[.36,1.02,-.2],tail:[0,.72,.3],neck:[0,1.22,-.06],jaw:[0,.2,-.14]},yp=1.12,M1=zo(0,.5,-.05),E1=zo(0,-.52,-.95),hT=zo(0,-.47,-.57),b_=[S_(-.52/E1.length()),E1.length()],fT=new ti().setFromAxisAngle(zo(1,0,0),-ss/2);function dT(n){let e=Mt({lump:.4,freq:.6,round:!0}),t=new It,i=new It,s=(R,P)=>{let O=new It;return O.position.set(...R),P.add(O),O},r=(R,P,O)=>{let L=new St(n.get(R),e);return L.frustumCulled=!1,O&&(L.scale.x=-1),P.add(L),L};t.scale.setScalar(yp),t.add(i),r("babyBody",i);let o=s(rl.tail,i),l=s(rl.neck,i),a=s(rl.jaw,l);r("babyTail",o),r("babyHead",l),r("babyJaw",a);let u=r("babyLids",l);o.rotation.order=l.rotation.order="YXZ";let g=r("eggTop",l);g.scale.setScalar(.66),g.position.set(.04,.34,.1),g.rotation.set(-.12,.4,-.1);let m={babyPuffer:"babyBeanie",babyCoat:"babyHood"},h=(R,[P,O,L],I)=>[-1,1].map(F=>{let V=s([F*P,O,L],I);return r(R,V,F<0),V}),y=h("babyLeg",rl.hip,t),w=h("babyArm",rl.arm,i),A=h("babyWing",[.17,1.16,.2],i),f=Object.keys(m).map(R=>[r(R,i),r(m[R],l),...[0,1].map(P=>r(R+"Arm",w[P],!P))]),d=0,v=0,S=0,b=0,T=2,M=0,p=0,E=0,D=zo();return{root:t,head:l,cap:g,mouth:D,skin:e,wear(R){f.forEach((P,O)=>P.forEach((L,I)=>{L.visible=O===R&&(I!==1||!g.visible)}))},land(R=1){b=R},step(R,P,{speed:O,up:L,rise:I=0,trick:F=0,kind:V=0,swim:B=0,want:K=0,look:z=[0,0],glad:k=!1,steer:q=0,eating:ee=!1,fly:X=0,hold:x=0,sit:oe=0}){let ue=xp(d);d+=(2.7+.12*Vn(0,I))*R*(X>.02?1:0),A.forEach((qe,Le)=>{let Ne=Le?1:-1,st=An(d*2*ss);if(qe.visible=X>.02,!qe.visible)return;let Be=1.32*dr(X)*(1+.25*An(Ir(1,X)*ss));qe.scale.setScalar(Vn(.01,Be)),qe.rotation.set(.1+.22*nr(d*2*ss),0,Ne*(.3+.78*st)*X+Ne*1.2*(1-X))});let ye=Ir(1,O/7),te=L>.12&&!B&&x<.5&&oe<.5,Ge=B?2:O>.4?1.7+ye*2:0,Qe=xp(v*2);v+=Ge*R;let Ke=v*2*ss,zt=1-ye;b*=w_(-6*R);let wt=b*nr(b*9)*.22+(te?-bi(I*.02,-.1,.12):0)-.02*An(P*2.6)*zt,mt=te||B?0:Ai(An(Ke))*.13*ye+(k?Ai(An(P*8))*.2:0);t.scale.set(yp*(1+wt*.55),yp*(1-wt),yp*(1+wt*.55)),i.position.y=mt;let Ct=te?-.1:-.2*ye-.09*Vn(x,oe);return i.rotation.set(Pr(Ct,.5,B),0,.07*An(Ke)*ye-q*.16+(k?.1*An(P*8):0)),y.forEach((qe,Le)=>{let Ne=Ke+Le*ss,st=B?An(Ne)*.7+.5:te?Pr(Le?.7:-.5,-.55+.28*An(P*7+Le*ss),X):Ge?An(Ne)*.95*ye:0;qe.rotation.x+=(st*(1-Vn(x,oe))-qe.rotation.x)*Cs(te?12:40,R),qe.position.y=rl.hip[1]+(te||B||!Ge?mt*.8:Vn(0,nr(Ne))*.2*ye),qe.position.z=rl.hip[2]+(te?0:.03)}),w.forEach((qe,Le)=>{let Ne=Le?1:-1,st=ee?0:k?2.5+.35*An(P*13+Le):te?Pr(1.9,1.5+.15*An(P*5+Le),X):0,Be=st||(x>.5?.74:oe>.5?.36+.22*Ne*q:B?1+.7*An(Ke+Le*ss):.35+.45*An(Ke+Le*ss)*ye+.08*An(P*2.2+Le));qe.rotation.x+=(Be-qe.rotation.x)*Cs(ee?34:16,R),qe.rotation.z+=((st?Ne*.55:x>.5?0:oe>.5?Ne*-.52:Ne*.22)-qe.rotation.z)*Cs(12,R)}),E+=(k?9:2.6+5*ye)*R,o.rotation.set(-.1+(te?Pr(-.35,.34,X):0)+.1*An(Ke*2)*ye,(.22+.16*ye+(k?.3:0))*An(E)+q*.35,0),M+=(bi(z[0],-1.1,1.1)-M)*Cs(7,R),p+=(bi(z[1],-.5,.6)-p)*Cs(7,R),l.position.y=rl.neck[1]+mt*.12,l.rotation.set(-i.rotation.x*.85+p+.06*An(Ke*2+.8)*ye+(k?.16:0),M-q*.2,.09*An(P*1.7)*zt-i.rotation.z*.7),S+=(Vn(K,k?.55:.07+.05*An(P*2.4))-S)*Cs(22,R),a.rotation.x=-S,(T-=R)<0&&(T=1.6+vp()*3.2),u.visible=T<.12,i.updateWorldMatrix(!0,!0),D.set(0,.22,-.62).applyMatrix4(l.matrixWorld),X>.5&&xp(d)!==ue?"flap":!te&&!B&&!!Ge&&xp(v*2)!==Qe}}}function M_(n,{G:e,ute:t,scene:i,shade:s,camera:r,coins:o,coinX:l,coinS:a,ours:u,ahead:g,roadX:m,roadSlope:h,gap:y,fork:w,act:A,sound:f,level:d,rivers:v,FOLLOW:S,END:b}){let T=dT(n),{root:M}=T,p=(Q,H=i)=>{let Ye=new St(n.get(Q),T.skin);return Ye.frustumCulled=!1,Ye.visible=!1,H.add(Ye),Ye},E=new It,D=new It;i.add(E),E.add(D),D.add(M),E.visible=!1;let R=p("eggWhole"),P=[p("eggTop"),p("eggBottom")].map(Q=>({m:Q,t:9,v:zo(),r:zo()})),O=zo(),L=zo(),I=.66,F=[.3,.12],V=new It,B=new It,K=null;D.add(V,B),V.visible=B.visible=!1;let z=(Q,H)=>{if(Q.children.length)return!0;if(!H.every(Ye=>n.has(Ye)))return!1;for(let Ye of H){let ct=new St(n.get(Ye),T.skin);ct.frustumCulled=!1,Q.add(ct)}return!0},k=Q=>Vn(.001,Q*(1+.35*An(Ir(1,Q)*ss))),q=12,ee=1.5,X=12,x={on:!1,player:!1,idle:99,x:0,y:0,press:0,wing:!1,fly:0,up:!1,spring:!1,po:0,hops:!1,dip:0,big:!1,kart:0,slide:0,slew:0,spun:0,way:1,bang:0,ram:0,next:0,run:6,o:-3,vs:0,vo:0,h:0,vh:0,yaw:0,kind:0,air:0,long:.85,twist:0,eat:0,chew:0,hatch:-1,capT:0,swim:0,wet:!1,happy:0,side:-1,target:null,leapt:null,squeak:0,ride:0,bump:0,held:0,whip:null,mouth:T.mouth,root:E,tot:T,egg:R,fresh(Q,H){Object.assign(x,{on:Q,idle:x.player?0:99,vs:0,vo:0,h:H?13:0,vh:H?-1:0,yaw:0,twist:0,eat:0,chew:0,swim:0,wet:!1,happy:H?1.6:0,side:-1,run:e.run+5.5,o:e.mode==="title"?0:-3.2,target:null,leapt:null,ride:0,bump:0,held:0,whip:null,fly:0,up:!1,po:0,hops:!1,dip:0,big:!1,slide:0,slew:0,spun:0,bang:1,ram:0,next:e.time+9,kart:H&&e.car==="dodgem"&&e.mode!=="title"?1:0,hatch:Q&&!H&&e.mode!=="title"?0:-1,press:0,air:H?.01:0,long:1.2,kind:0}),T.cap.visible=x.hatch>=0,x.capT=0;for(let Ye of P)Ye.t=9;R.visible=!1,E.visible=Q&&x.hatch<0,s.visible=!1},join(){x.on||e.stage!=="go"||(x.fresh(!0,!1),x.side=e.o>0?-1:1,x.run=e.run+7*e.f,x.o=bi(e.o+x.side*3.4,-6,6),x.hatch=-.55,f.whee())},takes(Q,H,Ye,ct){if(!x.on||x.leapt||e.stage!=="go"&&e.stage!=="shop")return!1;let Je=x.hatch>-.9,ie=Je?R.position:E.position,be=Ai(H-ie.x),le=Ai(Ye+ie.z),c=ie.y;return Je?x.hatch>-.15&&Q.kind!=="loon"&&be<1.4&&le<1.4&&ct<2.7:Q.kind==="loon"?Q.low&&be<1.9&&le<1.9&&x.h>.35||be<1&&le<1.3&&c+2.8>ct-1.9&&c<ct+.8:Q.kind==="high"||x.ride>.3?be<1.4&&le<1.4&&c+2.8>ct-.85&&c<ct+1.1:be<1.5&&le<1.5&&c<ct+(x.up||x.hops?2.6:1.1)},bite(Q,H,Ye,ct){T.head.worldToLocal(L.copy(H)).sub(M1);let Je=Vn(.01,L.length());Q.big=Ye,Q.way=[oc(L.x,-L.z),S_(bi(L.y/Je,-1,1)),Je],Q.turned=(Q.turned||new ti).setFromEuler(ct)},gulp(Q,H,Ye,ct){let Je=dr(H/.72),ie=bi((H-.72)/.28,0,1),be=Pr(Pr(Q.big,.45,Je),.16,ie),le=.54*be,[c,N,C]=Q.way,j=c*(1-Je),he=Pr(N,b_[0],Je);H<.92&&(x.eat=.05);let de=Vn(Pr(C,b_[1],Je),.64+le+.21*Vn(0,nr(j)*nr(he+.22))**3+.4*Vn(0,An(he))**4),ve=de*An(he),_e=Vn(de*nr(he),(.54+le)*dr((ve+2.25)/.35)*dr((-.35-ve)/.3));return T.head.localToWorld(Ye.set(_e*An(j),ve,-_e*nr(j)).lerp(hT,ie).add(M1)),T.head.getWorldQuaternion(ct).multiply(fT),ct.slerp(Q.turned,1-Je),be},over:(Q,H,Ye,ct,Je)=>x.on&&E.visible?Vn(H,Pr(H,E.position.y+2.95+.62*ct,dr((2.5-_u(Q-E.position.x,Ye-E.position.z))/1.2)*dr(Je*5))):H,lips:Q=>T.head.localToWorld(Q.copy(E1).add(M1)),out:zo(0,0,-1),ate(){x.eat=0,x.chew=.42,x.happy=Vn(x.happy,0),f.nibble()},hop(Q=1){if(x.on){if(x.hatch>=0){x.hatch=Vn(x.hatch,.9);return}if(x.squeak<=0&&(f.squeak(x.kind),x.squeak=.16),x.hops){x.big=!0,x.eat=Vn(x.eat,.2);return}x.h<.05||x.swim>.5?(x.vh=7.4*Q,x.h=Vn(x.h,.01),x.air=.001,x.long=2*x.vh/17,x.kind=(x.kind+1)%4,x.swim>.5&&A.drops(O.copy(E.position).setY(.2),9,2.6),x.capT>1.5&&T.cap.visible&&st()):x.twist<=0&&(x.twist=.5),x.eat=Vn(x.eat,.2)}},step(Q,H){if(!x.on)return;let Ye=e.mode!=="title",ct=e.back?-1:1,Je=(x.run-e.run)*e.f,ie=x.o-e.o;for(x.squeak-=Q,x.idle+=Q,(Ai(x.x)>.25||Ai(x.y)>.25||x.press||x.wing||x.spring)&&(x.idle=0);x.press>0;)x.press--,x.hop();for(let je of P)Be(je,Q);if(x.hatch>-.9&&(Me(Q,H,Je),x.hatch>=0||R.visible))return;let be=x.player&&x.idle<X,le=e.stage==="chest"||e.stage==="open"||e.stage==="end",c=d().cutting,N=e.stage==="shop",C=0,j=0,he=e.stage!=="go"||c;be&&Ye&&!le&&!c?(C=x.x*ct,j=-x.y*ct*e.f):Ye&&!he&&([C,j]=wt(Je));{let je=x.up;x.up=be&&Ye&&!le&&!c&&!N&&x.wing&&x.ride<=0&&!x.leapt&&e.stage==="go"&&(x.h>.02||x.vh>0),x.up&&!je&&(f.whee(),A.count("fly"),x.capT>.8&&T.cap.visible&&st())}{let je=x.hops;x.hops=be&&Ye&&!le&&!c&&!N&&x.spring&&!x.up&&x.ride<=0&&!x.leapt&&e.stage==="go"&&x.swim<.5&&!(x.wet&&x.h<.05)&&z(V,["pogo","pogoSpring"]),x.hops&&!je&&(x.dip=0,x.big=!1,x.h<.05&&Ge(7.4),f.twang(1.3),A.count("pogo"),x.capT>.8&&T.cap.visible&&st())}let de=x.leapt?x.kart>.5:Ye&&e.car==="dodgem"&&x.ride<=0&&!x.hops&&x.po<.4&&z(B,["carDodgemTot"]);de&&x.kart<.02&&!B.visible&&f.pop(),x.kart+=bi((de?1:0)-x.kart,-Q/.22,Q/.32),x.spun=Vn(0,x.spun-Q),x.bang-=Q;let ve=x.kart>.5;if(!Ye){mt(Q,H,0,e.speed);return}if(x.leapt||e.stage==="leap"||e.stage==="gone"){He(Q,H);return}if(le||c||N){let je=le?[e.place===2?4.2:Ne[0],Ne[1]]:N?[9.5,5.4]:[8.4,-2.6],gt=je[1]+(be&&le?x.x*.8:0),on=gt-x.o,Ln=je[0]-Je,Qt=_u(on,Ln),xe=Ir(7,Qt*4);x.vs+=((Qt>.05?Ln/Qt*xe*e.f:0)-x.vs)*Cs(10,Q),x.vo+=((Qt>.05?on/Qt*xe:0)-x.vo)*Cs(10,Q),x.run+=x.vs*Q,x.o+=x.vo*Q,zt(Q,-8,8),mt(Q,H,x.vo,x.vs);return}let _e=e.f*e.speed*(e.turn>0?nr(e.spin)*e.f:1),se=Ir(q,(b-3.4-e.run)*e.f>0&&e.f>0?Vn(ee,b-(e.place===2?4.4:3.6)-e.run):q),Pe=e.tall,re=Pe?13:7.6,it=_e+j*7*e.f,Z=C*8.4,Oe=Je;x.spun>.35&&(it=Pr(it,_e,.8),Z*=.2);let rt=bi(Oe,ve?-.3:ee,se)-Oe;rt&&(it=_e+e.f*bi(rt*5,-14,16)+(Wr(rt)===Wr(j)?j*3*e.f:0));let tt=Vn(3.4,r.aspect*.4245*(Vn(Oe,0)+8.6)-1.5),yt=S*e.o,ft=Vn(-Ir(7,d().edge(-1,x.run)+.4),e.peek>.3?-9:yt-tt),Pt=Ir(Ir(7,d().edge(1,x.run)+.4),e.peek>.3?9:yt+tt),nt=Pe?2.5:2.1,jt=!ve&&Oe<re&&Oe>-e.reach[1]-.8;if(jt&&Ai(ie)<nt){let je=Ai(C)>.3?Wr(C):ie?Wr(ie):x.side;(je>0?Pt-e.o<nt+.1:e.o-ft<nt+.1)&&(je=-je),je*ie<0&&Oe<e.reach[0]+.8?(it=_e+e.f*9,Z=-je*Vn(0,1.9-Ai(ie))*6):Z=je*Vn(Ai(Z),6.5+(e.vo*je>0?Ai(e.vo):0))}x.o<ft?Z=Vn(Z,Ir(9,(ft-x.o)*5)):x.o>Pt?Z=Ir(Z,Vn(-9,(Pt-x.o)*5)):Z=bi(Z,(ft-x.o)*6,(Pt-x.o)*6),jt&&Ai(ie)<nt&&(x.o<=ft+.2||x.o>=Pt-.2)&&(it=_e+e.f*9);{let je=ve?bi((Z-x.vo)*.1*e.f,-.75,.75):0;x.slew+=(70*(je-x.slide)-7.5*x.slew)*Q,x.slide+=x.slew*Q}if(x.vs+=(it-x.vs)*Cs(ve?4:9,Q),x.vo+=(Z-x.vo)*Cs(ve?3.4:11,Q),x.run+=x.vs*Q,x.o+=x.vo*Q,ve&&(x.o<ft-.2||x.o>Pt+.2)){let je=x.o<ft?1:-1;x.o=je>0?ft-.2:Pt+.2,x.vo*je<0&&(x.vo*je<-3.5&&f.bonk(.4),x.vo*=-.55)}if(Ai(ie)>1&&(x.side=Wr(ie)),ve)ue(Q,ft,Pt);else{let je=(x.run-e.run)*e.f,gt=x.o-e.o;if(je>-e.reach[1]&&je<e.reach[0]&&Ai(gt)<1.65)if(x.o>Pt-.3&&gt>0||x.o<ft+.3&&gt<0)x.run+=e.f*(e.reach[0]-je)*Cs(12,Q);else{let on=Wr(gt||x.side)*1.65-gt;x.o+=Ai(on)<.5?on:on*Cs(16,Q)}}x.ride>0||zt(Q,ft,Pt),mt(Q,H,x.vo,x.vs)},showAll(Q){E.visible=R.visible=s.visible=T.cap.visible=Q;for(let H of P)H.m.visible=Q;V.visible=Q&&z(V,["pogo","pogoSpring"]),Q&&V.scale.setScalar(1)}},oe=(Q,H,Ye)=>{let ct=Ai(nr(Q)),Je=Ai(An(Q)),ie=(ct+Je-1)*.75;return[ct*Ye+Je*H-ie,ct*H+Je*Ye-ie]};function ue(Q,H,Ye){let ct=e.s+x.run-e.run,Je=x.o-e.o,ie=(x.run-e.run)*e.f,[be,le]=oe(t.rotation.y+Math.atan(h(e.s)),1.94,1.3),[c,N]=oe(E.rotation.y+Math.atan(h(ct)),1.38,1.04),C=be+c-Ai(Je),j=le+N-Ai(ie);if(C<=0||j<=0||e.turn>0)return;let he=Wr(Je)||x.side,de=Wr(ie)||1,ve=C<j,_e=Ir(ve?C:j,14*Q),se=ve?(e.vo-x.vo)*he:(e.speed-x.vs*e.f)*de;if(ve?(he>0?x.o>Ye-.2:x.o<H+.2)?A.shove(-he*_e,0):x.o+=he*_e:x.run+=de*e.f*_e,se>3&&x.bang<=0){let Pe=bi(se,5,12),re=se>8.5?2:1,it=ve?Wr(ie||.1)*he:Wr(Je||.1)*de;x.bang=1.8,x.ram=0,x.spun=1.25,x.way=it*re,x.happy=.9,ve?(x.vo=he*(Pe*.75+2),A.knock(-he*(Pe*.5+1.5),.88)):(x.vs=e.f*(e.speed+de*(Pe*.7+4)),A.knock(-(Wr(Je)||1)*1.5,de>0?.5:1.1)),A.spinOut(-it*re),O.copy(E.position).lerp(t.position,.45).setY(.75),A.burst(O,18,6),A.puffs(O,5),f.bonk(1),f.giggle(.25),f.squeak(3),A.count("bang");return}if(se>0)if(ve){let Pe=(e.vo+x.vo)/2;x.vo=Pe+he*1.4,A.shove(0,Pe-he*1-e.vo)}else x.vs=e.f*(e.speed+de*1.5)}let ye=2.3,te=.72,Ge=Q=>{x.swim>.5&&A.drops(O.copy(E.position).setY(.2),9,2.6),x.vh=Q,x.h=Vn(x.h,.01),x.air=.001,x.long=2*Q/17,x.kind=(x.kind+1)%4},Qe=(Q,H)=>bi((Q+8.5*H*H)/H,5,10.8),Ke=Ge;function zt(Q,H,Ye){let ct=e.s+x.run-e.run,Je=m(ct)+x.o,ie=-ct,be=!1,le=()=>x.h<.05&&x.vh<=0,c=(j,he)=>{Je+=j,ie+=he,x.o+=j,x.run-=he};x.bump=Vn(0,x.bump-Q);for(let j of d().solid()){let he=Je-j.x,de=ie-j.z,ve=_u(he,de),_e=j.r+.5+.45*x.kart;if(ve>14)continue;if(!j.tall&&j.low<1&&j.top>.3){if(ve<j.r+.25&&x.vh<0&&x.h>j.top-1.1&&x.h<j.top+.1){x.h=j.top,Ge(7.2),x.happy=Vn(x.happy,.3),j.hit&&j.hit(j.who),f.boing(),x.bump<=0&&(f.giggle(),x.bump=1.2),A.count("tot");continue}if(le()){let Oe=-x.vs,rt=x.vo*x.vo+Oe*Oe,tt=rt>1?-(he*x.vo+de*Oe)/rt:9;if(tt>.1&&tt<te&&_u(he+x.vo*tt,de+Oe*tt)<j.r){Ge(Qe(j.top+.12,tt));continue}ve<_e&&Ge(9.6)}}if(ve>=_e||x.h>j.top-(j.tall?.15:.5)||x.h+1.7<j.low)continue;ve<.02&&(he=.02,de=0,ve=.02);let se=he/ve,Pe=de/ve,re=x.vo*se-x.vs*Pe,it=_e-ve<.4?1:Cs(30,Q);be=!0,c(se*(_e-ve)*it,Pe*(_e-ve)*it),re<0&&(x.vo-=re*se,x.vs+=re*Pe);let Z=x.o>Ye-.7?-1:x.o<H+.7?1:Ai(se)>.12?Wr(se):x.o>e.o?1:-1;c(Z*8*Q*(1-Ai(se)),0),j.tall&&re<-3&&x.bump<=0&&(x.bump=.6,le()&&Ge(4.4),x.vo+=se*5,f.boing(),f.squeak(1),j.hit&&j.hit(j.who,Je),A.count("totBump"))}x.held=be?x.held+Q:Vn(0,x.held-Q*2),x.held>.75&&x.h<1&&e.stage==="go"&&(x.held=0,Ge(15.5),f.whee());let N=d().whip(Je),C=x.whip;if(x.duck=N&&x.up&&Ai(N.z-ie)<7?Vn(0,N.y+1.1-ye):0,x.whip=N?N.z-ie:null,N&&C!==null&&le()){let j=(x.whip-C)/Vn(Q,.001),he=j?-x.whip/j:9;he>.08&&he<.6&&N.y<3.4&&(Ge(bi((N.y+.9+8.5*he*he)/he,7,12.5)),f.giggle(),A.count("totOver"))}}let wt=Q=>{if(x.kart>.9&&!x.wet&&!e.wet&&!d().tied&&(e.time>x.next&&(x.next=e.time+11+vp()*8,x.ram=2.2,f.squeak(3)),x.ram>0))return x.ram-=e.time-(x.last||e.time),x.last=e.time,[bi((e.o-x.o)*.8,-1,1),bi((.4-Q)*.5,-1,1)];x.last=e.time;let H=null,Ye=1e9;for(let ie of o){if(ie.gone||ie.fly>=0||ie.pay>=0||ie.drop<1||!u(ie)||ie.kind==="high"||ie.kind==="loon"&&!ie.low)continue;let be=g(ie)-Q;if(be<-.5||be>26)continue;let le=be+(ie.baby?0:9)+Ai(ie.o-x.o)*.7;le<Ye&&(Ye=le,H=ie)}H&&H.kind==="loon"&&g(H)-Q<2.6&&x.h<.05&&Ai(H.o-x.o)<1.6?x.hop():x.h<.05&&e.time>(x.again||0)&&(x.again&&x.hop(.85),x.again=e.time+5+vp()*6);let ct=H?H.o:e.o+x.side*3.4;for(let ie of d().solid()){let be=e.s+x.run-e.run,le=(-be-ie.z)*e.f,c=ie.x-m(be);ie.tall&&le>0&&le<8&&ie.low<1.6&&Ai(ct-c)<ie.r+1&&(ct=c+(x.o>c?1:-1)*(ie.r+1.2))}let Je=5.2+1.6*An(e.time*.6);return[bi((ct-x.o)*.7,-.85,.85),bi((Je-Q)*.4,-.8,.8)*1]};function mt(Q,H,Ye,ct){let Je=A.sky();T.wear(Je.snow?0:Je.wet?1:-1);let ie=e.s+x.run-e.run,be=e.mode!=="title",le=be&&v(e).some(je=>Ai(x.run-je.at)<4.6),c=e.stage!=="go"&&be;be||(x.run=e.run+Le[0],x.o=Le[1]),le!==x.wet&&(x.wet=le,f.splash(),A.drops(O.copy(E.position).setY(.2),12,3));let N=le&&x.h<.3&&x.kart<.5?1:0;if(x.swim+=(N-x.swim)*Cs(10,Q),le&&(x.drip=(x.drip||0)-Q)<0&&(x.drip=.06,A.drops(O.set(E.position.x+(vp()-.5)*.9,.12,E.position.z+.4),1,1.4,!0)),x.fly+=((x.up?1:0)-x.fly)*Cs(x.up?8:6,Q),x.fly<.02&&!x.up&&(x.fly=0),x.up)x.vh+=(bi((ye+(x.duck||0)+.18*An(H*3.1)-x.h)*4.5,-5,7.5)-x.vh)*Cs(7,Q),x.h=Vn(.03,x.h+x.vh*Q),x.air+=Q;else if(x.hops)x.vh>0&&x.h>.02&&(x.dip=0),x.dip>0?(x.h=x.vh=0,(x.dip-=Q)<=0&&(x.dip=0,f.twang(x.big?1.5:1+.12*(x.kind%3)),Ke(x.big?10.4:8.6),x.big=!1)):(x.vh-=17*Q,x.h+=x.vh*Q,x.air+=Q,x.h<=0&&(x.h=x.vh=0,x.air=0,x.dip=.17,f.pat(),A.puffs(O.copy(E.position),2)));else if((x.h>0||x.vh>0)&&(x.vh-=17*(1-.45*x.fly)*Q,x.h+=x.vh*Q,x.air+=Q,x.h<=0)){let je=-x.vh;x.h=x.vh=0,x.air=0,T.land(Ir(1,je/7)),le?(A.drops(O.copy(E.position).setY(.2),10,2.8),f.splash()):(f.pat(),A.puffs(O.copy(E.position),3))}let C=m(ie)+x.o,j=h(ie),he=_u(ct,Ye),de=be&&(e.party>0||x.happy>0||x.ride>.9)&&x.h<.05&&!x.hops;x.po+=bi((x.hops?1:0)-x.po,-Q/.2,Q/.22),x.happy-=Q,x.eat-=Q,x.chew-=Q,x.twist=Vn(0,x.twist-Q),T.cap.visible&&(x.capT+=Q);let ve=be?he>1.2?oc(-(j*ct+Ye),ct):c||e.speed<.5?oc(-(r.position.x-C),-(r.position.z+ie)):x.yaw:.12*An(H*.8);x.yaw+=oc(An(ve-x.yaw),nr(ve-x.yaw))*Cs(he>1.2?12:6,Q);let _e=x.air>0?bi(x.air/x.long,0,1):0,se=x.kind===1&&_e?-2*ss*dr((_e-.1)/.8):0,Pe=(x.kind===2&&_e?2*ss*dr((_e-.05)/.85):0)+(x.twist>0?2*ss*dr(1-x.twist/.5):0);E.position.set(C,x.h-.72*x.swim+.07*x.swim*An(H*5),-ie),E.rotation.set(0,x.yaw+Pe-x.slide*x.kart+(x.spun>0?x.way*2*ss*(1-(x.spun/1.25)**2.2):0),0),x.out.set(-An(x.yaw),0,-nr(x.yaw));let re=se-.42*x.fly*(x.up?1:x.fly)+.05*x.fly*An(H*3.1);D.position.y=.95*(1-nr(re)),D.position.z=-.95*An(re),D.rotation.x=re,D.rotation.z=-(.28*x.fly+.2*x.po)*bi(Ye/8,-1,1)*e.f+.1*x.kart*bi(x.slide,-.6,.6),E.visible=!0;let it=x.dip>0?.3*An(ss*(1-x.dip/.17)):0,Z=k(x.po),Oe=dr(x.kart);if(M.position.set(0,F[0]*Oe+I*Ir(1,Z)-it,F[1]*Oe),V.visible=x.po>.01,V.visible){V.scale.setScalar(Z);let[je,gt]=V.children;je.position.y=-it/Z,gt.scale.y=1-it/.52}B.visible=x.kart>.01,B.visible&&(B.scale.setScalar(k(x.kart)),B.rotation.set(.012*An(H*23),0,.016*An(H*17)));let rt=e.fly&&e.fly.on?1:0;if(x.ride+=bi(rt-x.ride,-Q/.5,Q/.35),x.ride>0){L.set(...e.perch).applyMatrix4(t.matrixWorld);let je=dr(x.ride);E.position.lerp(L,je),E.position.y+=1.6*An(je*ss),x.h=0}let tt=null,yt=9;if(be&&!c)for(let je of o){if(je.gone||je.fly>=0||!u(je)||je.kind==="high")continue;let gt=_u(a(je)-ie,je.o-x.o);gt<yt&&(a(je)-ie)*e.f>-.5&&(yt=gt,tt=je)}let ft=.5*An(H*.9)*Vn(0,An(H*.31)),Pt=0;if(tt){L.set(l(tt)-C,0,ie-a(tt));let je=oc(-L.x,-L.z)-x.yaw;ft=oc(An(je),nr(je)),Pt=tt.kind==="loon"?.35:0}be||(ft=-.75+.2*An(H*.7),Pt=.05);let nt=T.step(Q,H,{fly:x.fly,hold:x.po,sit:x.kart,speed:he*(1-Vn(x.po,x.kart)),up:x.h,rise:x.vh,swim:x.swim,want:x.eat>0?.72:tt&&yt<(x.chew>0?2.4:4)?.5:x.chew>0?.3*Ai(An(x.chew*15)):0,look:[ft,Pt],glad:de,steer:bi(Ye/9,-1,1)*e.f,eating:x.eat>0||!!tt&&yt<2.3});nt&&be&&(nt==="flap"?f.flap():f.patter(x.foot=!x.foot));let jt=Vn(0,x.h);s.visible=x.swim<.4&&x.ride<.3,s.position.set(C+Ct*jt,.056,-ie+qe*jt),s.rotation.y=x.yaw,s.scale.setScalar(bi(1-jt*.1,.6,1)*(1+.42*x.kart))}let Ct=0,qe=0;x.light=Q=>{Ct=-Q[0]*.6,qe=-Q[2]*.6};let Le=[5.3,-.5],Ne=[4.6,3.9];function st(){T.cap.visible=!1;let Q=P[0];T.cap.getWorldPosition(Q.m.position),Object.assign(Q,{t:0,k:.74}),Q.v.set(x.side*2.4,5.5,-e.speed*e.f*.9),Q.r.set(5,2,-4),Q.m.rotation.set(0,0,0),Q.m.visible=!0}function Be(Q,H){if(Q.t>2.4){Q.m.visible=!1;return}Q.t+=H,Q.v.y-=15*H,Q.m.position.addScaledVector(Q.v,H),Q.m.position.y<.1&&Q.v.y<0&&(Q.m.position.y=.1,Q.v.set(Q.v.x*.6,-Q.v.y*.4,Q.v.z*.55),Q.r.multiplyScalar(.5)),Q.m.rotation.x+=Q.r.x*H,Q.m.rotation.y+=Q.r.y*H,Q.m.rotation.z+=Q.r.z*H,Q.m.scale.setScalar(Q.k*bi((2.4-Q.t)*2.5,.001,1))}function Me(Q,H,Ye){let ct=x.hatch;x.hatch+=Q;let Je=x.hatch,ie=1.12,be=e.speed*e.f;x.run+=(be+bi(5.5-Ye,-3,3)*e.f)*Q;let le=e.s+x.run-e.run,c=m(le)+x.o,N=Je<0?40*Je*Je:0,C=Je>0&&Je<.3?.7*An(Je/.3*ss):0;ct<0&&Je>=0&&(f.thud(),A.puffs(O.set(c,0,-le),5)),x.roll=(x.roll||0)-be*Q/.9;let j=Je>.35?.22*An(Je*38):0;R.visible=!0,R.scale.setScalar(ie),R.rotation.set(0,h(le)*-1,j);let he=.8*ie;if(R.rotation.x=Je<1?x.roll%(2*ss):0,R.position.set(c,N+C+he-he*nr(R.rotation.x),-le-he*An(R.rotation.x)),E.visible=!1,s.visible=Je>-.1,s.position.set(c,.056,-le),s.scale.setScalar(.72),s.rotation.y=0,Je>1.25){R.visible=!1,x.hatch=-1,x.idle=x.player?0:99,x.vs=be,x.happy=1.2,x.vh=7.4,x.h=.1,x.air=.001,x.long=.87,x.kind=0,x.yaw=h(le)*-1;let de=P[1];de.m.position.set(c,.2,-le),Object.assign(de,{t:0,k:ie}),de.v.set(-x.side*1.6,3.2,-be*.7),de.r.set(-3,1,3),de.m.rotation.set(0,0,0),de.m.visible=!0,T.cap.visible=!0,x.capT=0,f.crack(),f.squeak(0),A.burst(O.set(c,1.2,-le),12,5),A.count("hatch")}}function He(Q,H){x.leapt||(x.leapt={t:0,o:x.o,run:x.run});let Ye=x.leapt,ct=Ye.t;Ye.t+=Q;let Je=bi((Ye.t-.05)/.85,0,1);if(ct||f.squeak(2),Je>=1){E.visible=s.visible=!1;return}let ie=Pr(Ye.run,b-.1,dr(Je)),be=Pr(Ye.o,0,dr(Je));x.run=ie,x.o=be;let le=e.s+ie-e.run;x.h=0;let c=Je<.55?(e.high+4.6)*An(Je/.55*ss/2):Pr(e.high+4.6,e.high+.4,((Je-.55)/.45)**2);E.position.set(m(le)+be,c,-le),E.rotation.set(0,oc(-(0-Ye.o),Vn(.5,b-Ye.run)),0),D.rotation.x=-2*ss*dr((Je-.15)/.7),D.position.set(0,.95*(1-nr(D.rotation.x)),-.95*An(D.rotation.x)),s.visible=!1,T.step(Q,H,{speed:0,up:2,rise:2,want:.6,sit:x.kart})}return x}var lf=[287,252];function E_(n){let[e,t]=lf,i=new Qo,s=new as(17,e/t,10,80),r={uHeave:[0,0,0,0],uHills:[0,0]};return function({things:l,hide:a=[],list:u,set:g,turn:m=.86}){let h=Math.min(4,u.length),y=Math.ceil(u.length/h),w=new Es(e*h,t*y,{samples:4,minFilter:wi,magFilter:wi});n.properties.get(w).__useRenderToTexture=!1;let A=l.map(ee=>[ee,ee.parent,ee.position.clone(),ee.quaternion.clone(),ee.visible]),f=a.map(ee=>[ee,ee.visible]),d={};for(let ee in r)d[ee]=Et[ee].value.clone(),Et[ee].value.set(...r[ee]);let v=Et.uSunDir.value.clone(),S=Et.uMist.value,b=Et.uStorm.value,T=Et.uSnow.value;Et.uSunDir.value.copy(Cl),Et.uMist.value=Et.uStorm.value=Et.uSnow.value=0;for(let ee of l)i.add(ee),ee.position.set(0,0,0),ee.rotation.set(0,0,0),ee.visible=!0;for(let ee of a)ee.visible=!1;let M=Math.PI+m,p=.26,E=new fe(-Math.sin(M)*Math.cos(p),Math.sin(p),Math.cos(M)*Math.cos(p)),D=new fe(0,1,0).cross(E).normalize(),R=E.clone().cross(D),P=[9,-9,9,-9],O=new Fr,L=new fe;i.updateMatrixWorld(!0),i.traverseVisible(ee=>{if(!(!ee.isMesh||ee.material.uniforms.uP)){ee.geometry.boundingBox||ee.geometry.computeBoundingBox(),O.copy(ee.geometry.boundingBox);for(let X=0;X<8;X++){L.set(X&1?O.max.x:O.min.x,X&2?O.max.y:O.min.y,X&4?O.max.z:O.min.z).applyMatrix4(ee.matrixWorld);let x=L.dot(D),oe=L.dot(R);P[0]=Math.min(P[0],x),P[1]=Math.max(P[1],x),P[2]=Math.min(P[2],oe),P[3]=Math.max(P[3],oe)}}});let I=Math.max((P[1]-P[0])*t/e,P[3]-P[2])*1.06,F=I/2/Math.tan(8.5*Math.PI/180),V=D.clone().multiplyScalar((P[0]+P[1])/2).addScaledVector(R,(P[2]+P[3])/2);s.position.copy(V).addScaledVector(E,F),s.lookAt(V),s.near=F*.6,s.far=F*1.5,s.updateProjectionMatrix();let B=n.getClearColor(new ni),K=n.getClearAlpha(),z=n.autoClear,k=n.getRenderTarget();n.setClearColor(0,0),n.autoClear=!1,w.scissorTest=!0,u.forEach((ee,X)=>{g(ee);let x=X%h*e,oe=Math.floor(X/h)*t;w.viewport.set(x,oe,e,t),w.scissor.set(x,oe,e,t),n.setRenderTarget(w),n.clear(),n.render(i,s)}),n.setRenderTarget(k),n.setClearColor(B,K),n.autoClear=z;for(let[ee,X,x,oe,ue]of A)X.add(ee),ee.position.copy(x),ee.quaternion.copy(oe),ee.visible=ue;for(let[ee,X]of f)ee.visible=X;for(let ee in d)Et[ee].value.copy(d[ee]);Et.uSunDir.value.copy(v),Et.uMist.value=S,Et.uStorm.value=b,Et.uSnow.value=T;let q=new Uint8Array(e*h*t*y*4);return n.readRenderTargetPixelsAsync(w,0,0,e*h,t*y,q).then(()=>(w.dispose(),u.map((ee,X)=>{let x=document.createElement("canvas");x.width=e,x.height=t;let oe=x.getContext("2d"),ue=oe.createImageData(e,t),ye=X%h*e,te=Math.floor(X/h)*t,Ge=ue.data;for(let Qe=0;Qe<t;Qe++)for(let Ke=0;Ke<e;Ke++){let zt=((te+t-1-Qe)*e*h+ye+Ke)*4,wt=(Qe*e+Ke)*4,mt=q[zt+3];if(!mt)continue;let Ct=255/mt;Ge[wt]=q[zt]*Ct,Ge[wt+1]=q[zt+1]*Ct,Ge[wt+2]=q[zt+2]*Ct,Ge[wt+3]=mt}return oe.putImageData(ue,0,0),x})))}}var pT=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],ac=(n,e)=>{let t=String(e);n.dataset.n!==t&&(n.dataset.n=t,n.setAttribute("aria-label",t),n.setAttribute("role","img"),n.replaceChildren(...[...t].map(i=>{let s=document.createElement("i"),r=pT[i];return s.className="digit",s.style.backgroundPosition=`${i*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var ws=n=>document.getElementById(n),{sin:Is,cos:_p,PI:lc,min:bp,max:T_,exp:R_,abs:A_}=Math,T1=(n,e)=>1-R_(-n*e),wp=["hat","hair","top","legs"],mT={hat:cr,hair:Qc,top:Bl,legs:eu};function C_({kit:n,near:e,blob:t,ute:i,ride:s,pose:r,recolour:o,photos:l,portrait:a,shadow:u,toys:g,onDone:m,onCoins:h,worn:y}){let w=new Qo,A=new as(17,16/9,1,200),f=ws("builder"),d=new St(new Ci(2,2),new $i({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:Et.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));d.renderOrder=-10,d.frustumCulled=!1,w.add(d);let v=Mt({lump:.4,freq:.7,round:!0}),S=kh(e,v),b=new St(n.get("stand"),Mt({lump:.4,freq:.4,round:!0}));w.add(S.root,b);let T=new Ci(1,1);T.rotateX(-lc/2);let M=new St(T,ii(t,.8));M.position.y=.012,M.renderOrder=-4,b.renderOrder=-8,w.add(M);let p=new $u(3.7,40);p.rotateX(-lc/2);let E=new St(p,ii(null,.8));E.renderOrder=-4,w.add(E);let D=()=>{let{map:Le,half:Ne,cell:[st,Be,Me,He]}=u(),Q=p.attributes.position,H=I.zoom;E.material.uniforms.map.value=Le;for(let Ye=0;Ye<Q.count;Ye++)p.attributes.uv.setXY(Ye,st+Me*(Q.getX(Ye)*H/Ne+1)/2,Be+He*(Q.getZ(Ye)*H/Ne+1)/2);p.attributes.uv.needsUpdate=!0},R=new fe(0,-1,0),P=new fe,O=new ti,L=new fe,I={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,paint:"teal",turn:0,box:!1,back:!1,zoom:1,shot:""},F=(Le,Ne)=>{let st=document.createElement("div");st.innerHTML=Le;let Be=st.firstElementChild;return Ne.appendChild(Be),Be},V=wp.flatMap((Le,Ne)=>[-1,1].map(st=>{let Be=F(`<button class="arr r${Ne} ${st<0?"l":""}" aria-label="${st<0?"previous":"next"} ${Le}"><img src="${f.dataset.arrow}" alt=""></button>`,f);return Be.onclick=()=>zt(Le,st),Be}));wp.forEach((Le,Ne)=>{let st=F(`<img class="what r${Ne}" src="${f.dataset[Le]}" alt="">`,f);st.onclick=()=>zt(Le,1)});let B=Array.from({length:12},(Le,Ne)=>{let st=F(`<button class="tile"><i></i><canvas width="${lf[0]}" height="${lf[1]}"></canvas><span></span></button>`,ws("shelf"));return st.onclick=()=>mt(Ne),st}),z=["skin","tint","dye"].map(Le=>{let Ne=ws("pot-"+Le);return Ne.onclick=()=>Ct(Le),Ne}).map(Le=>{let Ne=Le.querySelector("canvas"),st=Ne.getContext("2d"),Be=new Image,Me="#fff",He=()=>{if(!Be.naturalWidth)return;let[Q,H]=[Ne.width,Ne.height];st.globalCompositeOperation="source-over",st.clearRect(0,0,Q,H),st.drawImage(Be,0,0,Q,H),st.globalCompositeOperation="multiply",st.fillStyle=Me,st.fillRect(0,0,Q,H),st.globalCompositeOperation="destination-in",st.drawImage(Be,0,0,Q,H)};return Be.onload=He,Be.src=Ne.dataset.pot,Q=>{Q!==Me&&(Me=Q,He())}}),k=[0,1,2].map(Le=>{let Ne=ws("who"+Le);return Ne.onclick=()=>{I.who!==Le&&(ue(),te(Le),Hr())},Ne});ws("done").onclick=()=>{ue(),ye(),m()},ws("buy").onclick=qe,ws("tabpaint").onclick=()=>q(!1),ws("tabtoys").onclick=()=>q(!0);let q=Le=>{I.box!==Le&&(ue(),I.box=Le,I.back=!1,Hr(),Qe())},ee=Le=>!Le.price||_t.owned.includes(Le.id),X=Le=>iu.find(Ne=>Ne.id===Le&&!ee(Ne)),x=()=>{let{id:Le,like:Ne}=s().c;return Le==="ute"?Ks:[{id:ic},...Ks.filter(st=>st.id!==Ne)]},oe=()=>I.who===2?Ks.find(Le=>Le.id===I.paint&&!ee(Le)):I.look&&["hat","top","legs"].map(Le=>X(I.look[Le])).find(Boolean);function ue(){if(I.who===2){let{id:Le}=s();oe()&&(I.paint=su(Le)),Dv(Le,I.paint),o(I.paint)}else if(I.look){for(let Le of["hat","top","legs"])X(I.look[Le])&&(I.look[Le]=I.before[Le]);_t.looks[I.who]=I.look}}let ye=()=>Gl();function te(Le){I.who=Le,I.paint=su(s().id),I.back=!1,Le<2?(I.look={..._t.looks[Le]},I.before={...I.look},S.wear(I.look)):(I.look=null,o(I.paint)),S.root.visible=Le<2,i.visible=Le===2,I.pop=0,f.classList.toggle("car",Le===2),k.forEach((Ne,st)=>Ne.classList.toggle("on",st===Le)),Qe()}let Ge=()=>{let{id:Le}=s();if(Le==="ute"||I.shot===Le)return;I.shot=Le;let Ne=x().map(st=>st.id);B.forEach(st=>st.children[1].getContext("2d").clearRect(0,0,...lf)),l(Ne).then(st=>{I.shot===Le&&st.forEach((Be,Me)=>B[Me].children[1].getContext("2d").drawImage(Be,0,0))},()=>{I.shot=""})};function Qe(){let Le=I.who===2&&!I.box&&s().id!=="ute",Ne=I.who===2?x():iu,st=oe(),Be=I.who===2&&I.box;if(ws("tabpaint").classList.toggle("on",!I.box),ws("tabtoys").classList.toggle("on",I.box),a(ws("who2").lastChild,s().id,I.who===2?I.paint:void 0),Le&&Ge(),B.forEach((Me,He)=>{if(Me.classList.toggle("snap",Le),Me.classList.toggle("toy",Be),Me.classList.toggle("shut",Be&&!_t.won.includes(Tr[He].id)),Be){let{id:ct}=Tr[He],Je=_t.won.includes(ct),ie=Je?He:12;Me.firstChild.style.backgroundPosition=`${ie%7*100/6}% ${Math.floor(ie/7)*100}%, center`,Me.classList.toggle("on",Je&&y().includes(ct)),Me.lastChild.textContent="",delete Me.lastChild.dataset.n,Me.setAttribute("aria-label",Je?ct:"a present still to win");return}let Q=Ne[He],H=He+(I.who===2?12:0),Ye=I.who===2?I.paint===Q.id:wp.every(ct=>ct==="hair"||I.look[ct]===Q.wear[ct]);Me.firstChild.style.backgroundPosition=Le?"":`${H%6*20}% ${Math.floor(H/6)*100/3}%`,Me.classList.toggle("on",Ye),ee(Q)?(Me.lastChild.textContent="",delete Me.lastChild.dataset.n):ac(Me.lastChild,Q.price),Me.setAttribute("aria-label",Q.id)}),I.look){let Me=Bl[I.look.top],He=rr[Object.keys(Me.dye)[0]];[nu[I.look.skin],zl[I.look.tint],Hl[I.look.dye]||He].forEach((Q,H)=>z[H](Q))}ws("buy").style.display=st?"":"none",st&&(ac(ws("cost2"),st.price),ws("buy").classList.toggle("poor",_t.coins<st.price)),ac(ws("jar"),_t.coins),ws("heap2").style.transform=`translateY(${(100-96*bp(1,_t.coins/Wl)**.9).toFixed(1)}%)`}let Ke=()=>{I.look?S.wear(I.look):o(I.paint),I.pop=0,Qe()};function zt(Le,Ne){{let st=Object.keys(mT[Le]).filter(Me=>!X(Me)),Be=st.indexOf(I.look[Le]);I.look[Le]=st[(Be+Ne+st.length)%st.length]}I.air=Le==="hair"?4:0,da(),Ke()}let wt=["dog","flag","balloons","pinwheel","rockets","flowers"];function mt(Le){if(I.who===2&&I.box){let{id:Ne}=Tr[Le];if(!_t.won.includes(Ne)){fs();let Be=B[Le];Be.classList.remove("no"),Be.offsetWidth,Be.classList.add("no");return}let st=y().indexOf(Ne);for(let Be of new Set([_t.toys,y()])){let Me=Be.indexOf(Ne);st<0&&Me<0?Be.push(Ne):st>=0&&Me>=0&&Be.splice(Me,1)}g.show(y()),I.back=wt.includes(Ne),st<0?(g.pop(Ne),_s()):da(),Gl(),I.pop=0,Qe();return}if(I.who===2){let Ne=x()[Le];if(I.paint===Ne.id&&!ee(Ne))return qe();I.paint=Ne.id}else{let Ne=iu[Le];if(!ee(Ne)&&wp.every(st=>st==="hair"||I.look[st]===Ne.wear[st]))return qe();Object.assign(I.look,Ne.wear,{dye:Le?0:I.look.dye})}I.air=0,Xl(),Ke()}function Ct(Le){let Ne={skin:nu,tint:zl,dye:Hl}[Le].length;I.air=Le==="tint"?4:0,Le==="tint"&&I.look.hair==="bald"?I.look.hair="short":I.look[Le]=(I.look[Le]+1)%Ne,Xl(),Ke()}function qe(){let Le=oe();if(!Le)return;let Ne=st=>{st.classList.remove("no"),st.offsetWidth,st.classList.add("no")};if(_t.coins<Le.price){Lo(),Ne(ws("buy")),Ne(ws("jar").parentNode);return}_t.coins-=Le.price,_t.owned.push(Le.id),h(),Gh(bp(8,Le.price)),Po(),I.party=2.2,I.pop=0,ue(),Gl(),Qe()}return{S:I,scene:w,camera:A,redress(){I.look&&S.wear(I.look)},open(Le=0){I.on=!0,Le===2&&(I.box=!1),I.zoom=s().c.zoom||1,D(),I.t=0,I.air=I.up=0,I.home=i.parent,w.add(i),i.matrixAutoUpdate=!0,i.position.set(0,0,0),i.rotation.set(0,0,0),i.scale.set(1,1,1);for(let Ne of i.children)Ne.position.z=0,Ne.rotation.x=0;document.body.classList.add("build"),te(Le)},close(){I.on=!1,I.home.add(i),i.visible=!0,document.body.classList.remove("build")},step(Le){I.t+=Le,I.pop+=Le,I.party=T_(0,I.party-Le);let Ne=I.t,st=I.who===2,Be=innerHeight,Me=bp(Be/100,innerWidth/178),He=st?I.zoom:1,Q=st?8.4*He:3.3,H=st?28.7*He:11.3;Et.uTime.value=Ne;let Ye=I.pop<.55?Is(I.pop/.55*lc):0,ct=I.pop<.9?.1*Is(I.pop*16)*R_(-I.pop*4):0;if(st)i.position.y=.22*Ye+(I.party>0?.2*A_(Is(Ne*9)):0),i.scale.set(1-ct*.3,1+ct*.7,1-ct*.3),I.turn+=((I.back?1.75:0)-I.turn)*T1(3.5,Le),r(Le,Ne,I.party>0),g.step(Le,Ne,3,0,.6*Is(Ne*.8));else{let de=bp(1,I.pop/.75),ve=(1-(1-de)*(1-de))*lc*2,_e=I.party>0;S.root.rotation.y=lc+.35+.42*Is(Ne*.6)+(I.pop<.75?ve:0),S.root.position.y=.24*Ye+(_e?.18*A_(Is(Ne*9)):0),S.root.scale.set(1-ct*.5,1+ct,1-ct*.5),S.head.rotation.set(0,.1*Is(Ne*.9),.05*Is(Ne*1.7)),S.legs.rotation.y=0,S.sway(Ne,3+4*Ye),I.air=T_(0,I.air-Le),I.up+=((I.air>0?1:0)-I.up)*T1(I.air>0?9:12,Le),!I.air&&I.up<.02&&(I.up=0),S.air(I.up,Ne),S.arms.forEach((se,Pe)=>{let re=Pe?1:-1;_e||I.pop<.5?P.set(re*(.6+.2*Is(Ne*16)),1,.1):Pe&&Ne%9<1.6?P.set(.7+.3*Is(Ne*9),1,-.15):P.set(re*.62,-.8+.05*Is(Ne*2.2),-.05),O.setFromUnitVectors(R,P.normalize()),se.quaternion.slerp(O,T1(12,Le))})}let Je=st?3.75*He:.86;b.scale.set(Je,st?1.6:1,Je),E.scale.set(He,1,He),M.scale.set(1.35,1,1.35),M.position.y=.014,M.visible=!st,E.visible=st,E.position.set(-In[0]*i.position.y*.6,.03,-In[2]*i.position.y*.6);let ie=st?lc+.8+I.turn+(.55-.1*I.turn)*Is(Ne*.45):.35,be=43.5/100*Q,le=st?.3:.12,c=_p(ie),N=st?Is(ie):-Is(ie),C=st?-Is(ie):Is(ie),j=_p(ie),he=st?1.75*He:1.3;A.aspect=innerWidth/Be,A.fov=2*Math.atan(Q/2*(Be/(100*Me))/H)*180/lc,A.near=H*.7,A.far=H*1.5,A.updateProjectionMatrix(),d.material.uniforms.a.value=A.aspect,L.set(c*be,he,N*be),A.position.set(L.x+C*H*_p(le),he+Is(le)*H,L.z+j*H*_p(le)),A.lookAt(L)}}}var{min:eI,max:gT,sin:cf,cos:I_,random:Ea}=Math,xT=n=>n<0?0:n>1?1:n,Sp=n=>(n=xT(n),n*n*(3-2*n)),Gs=(...n)=>new fe(...n),P_={uSunC:Gs(.56,.52,.54),uSkyC:Gs(.46,.48,.58),uGndC:Gs(.36,.25,.22),uRimC:Gs(.34,.33,.42),uFogC:sa("#ad948f")},A1={uSunC:Gs(.5,.46,.45),uSkyC:Gs(.6,.59,.62),uGndC:Gs(.46,.39,.36),uRimC:Gs(.4,.38,.4),uFogC:sa("#dccdbb")},yT={uSunC:Gs(.88,.88,.92),uSkyC:Gs(.56,.62,.76),uGndC:Gs(.46,.5,.6),uRimC:Gs(.7,.76,.95),uFogC:sa("#e3e8ef")},L_=zs[0].light,vT=A1.uFogC,D_=40;function bu(n,e,t,i="vec3(0.055, 0.21, 0.44)",s="vec3(0.13, 0.36, 0.58)"){let r=Xt(n),o=new eh;o.index=r.index,o.setAttribute("position",r.attributes.position),o.setAttribute("nrm",r.attributes.nrm),o.instanceCount=e;let l=new Float32Array(e*4),a=11;for(let g=0;g<l.length;g++)a=a*16807%2147483647,l[g]=g%4===3?((g-3)/4+.5)/e:a/2147483647;o.setAttribute("seed",new vl(l,4));let u=new St(o,new $i({uniforms:{uTime:Et.uTime,uL:Et.uL,uSunC:Et.uSunC,uSkyC:Et.uSkyC,uGndC:Et.uGndC,uFogC:Et.uFogC,uDent:Et.uDent,uBend:Et.uBend,uHeave:Et.uHeave,uHills:Et.uHills,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${P0}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${D_}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(${i}, ${s}, shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return u.frustumCulled=!1,u.visible=!1,u}function N_({scene:n,M:e,world:t,camera:i}){let s=(X,x,oe,ue)=>`float big = fract(seed.x * 53.0); vec2 q = ${X===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${X}.0 - cameraPosition.x, ${X}.0) - ${X/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${x}.0 - uTime * (14.0 + 5.0 * big), ${x}.0);
    float k = smoothstep(${oe}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${ue}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y, q.y) + p * k;`,r=bu(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=bu(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),l=bu(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${D_}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),a=(X,x,oe)=>`float big = fract(seed.x * 53.0); vec2 q = ${X===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${X}.0 - cameraPosition.x, ${X}.0) - ${X/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float high = ${X===40?"15.0":"30.0"}, y = mod(seed.y * high - uTime * (1.7 + 1.1 * big), high), a = uTime * (0.7 + 0.5 * big) + seed.y * 40.0;
    float k = smoothstep(${x}, distance(q, cameraPosition.xz)) * (0.7 + 0.6 * big) * ${oe}; vec3 p = position * vec3(0.17, 0.15, 0.17); mat2 spin = turn(a * 0.8), tip = turn(seed.x * 30.0 + a * 0.5); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + 0.7 * sin(a), y, q.y + 0.6 * cos(a * 0.8)) + p * k;`,u=new Ju(.55).attributes.position,g={n:u.count,pos:u.array,nrm:Int8Array.from({length:u.count*4},(X,x)=>x%4===3?127:u.array[(x>>2)*3+x%4]*254),col:new Uint8Array(u.count*4).fill(255),idx:Uint16Array.from({length:u.count},(X,x)=>x)},m=["vec3(0.74, 0.80, 0.92)","vec3(0.94, 0.96, 1.0)"],h=[bu(e.crumbFar,200,a(40,"2.0, 5.0","1.0"),...m),bu(g,420,a(120,"28.0, 40.0","1.2"),...m)],y=bu(e.jungleLeafDot,34,"vec2 q = around(vec2(seed.x * 40.0 + uTime * (4.5 + 3.0 * seed.y), seed.z * 40.0 + uTime * 2.2)); float a = uTime * (2.4 + 2.0 * seed.y) + seed.x * 40.0, y = 0.5 + 3.6 * seed.y + 0.7 * sin(a * 0.6); vec3 p = position * (0.17 + 0.10 * fract(seed.x * 31.0)) * smoothstep(3.0, 7.0, distance(q, cameraPosition.xz)); mat2 spin = turn(a), tip = turn(a * 0.7 + seed.z * 9.0); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x, y, q.y) + p;","vec3(0.90, 0.28, 0.46)","vec3(1.0, 0.80, 0.36)"),w=new It,A=Mt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),f=[],d=7,v=()=>(d=d*16807%2147483647)/2147483647;for(let[X,x,oe,ue]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let ye=-1.75+v()*.1;ye<1.75;ye+=ue*(.85+.3*v())){let te=X+v()*14,Ge=x+(v()-.5)*5;f.push({m:e[v()<.5?"cloud1Far":"cloud2Far"],x:cf(ye)*te,y:Ge,z:-I_(ye)*te,s:oe*(.85+.4*v()),r:-ye+(v()-.5)*.5,tint:.8+v()*.2})}let S=new St(Xt(Ui(f)),A);S.frustumCulled=!1;let b={uDown:{value:0}},T=["bolt1","bolt2"].map(X=>new St(Xt(e[X]),new $i({uniforms:b,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),M=[r,o,l],p=new It;p.add(...T),p.visible=!1,w.add(S,p),w.visible=!1,n.add(...M,...h,y,w);for(let X of[...h,y])X.renderOrder=8;for(let X of T)X.frustumCulled=!1;T.forEach(X=>{X.renderOrder=-8.4}),S.renderOrder=-8.3,l.renderOrder=-2,r.renderOrder=o.renderOrder=8;let E=12,D=6,R=Mt({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),P=new Ki(Xt(e.cloud1Far),R,E);P.frustumCulled=!1,P.visible=!1,n.add(P);let O=new Dn,L=Gs(),I=Gs(),F=new ti,V=Gs(0,1,0),B=(X,x)=>{let oe=cf(X*127.1+x*311.7)*43758.5;return oe-Math.floor(oe)},K=X=>{let x=Math.floor(-i.position.z/D)-1;for(let oe=0;oe<E;oe++){let ue=x+oe,ye=(ue%80+80)%80,te=ue%2?1:-1,Ge=ue*D,Qe=te*(11+9*B(ye,1))+1.8*cf(X*.16+ye),Ke=.22+.13*B(ye,2);P.setMatrixAt(oe,O.compose(L.set(yn(Ge)+Qe,Ke*3.1+.2*cf(X*.3+ye*2)+mg(yn(Ge)+Qe,-Ge,i.position),-Ge),F.setFromAxisAngle(V,B(ye,3)*6.28),I.set(Ke*1.15,Ke*1.45,Ke*1.5)))}P.instanceMatrix.needsUpdate=!0},z=Gs(),k={kind:"sun",cloud:0,wet:0,mist:0,snow:0,wind:0,place:0,next:0,flash:9,boom:0},q=(X,x,oe,ue=0)=>{for(let Ge in P_)Et[Ge].value.lerpVectors(L_[Ge],P_[Ge],X),ue&&Et[Ge].value.lerp(A1[Ge],ue),k.snow&&Et[Ge].value.lerp(yT[Ge],k.snow);Et.uMist.value=ue,Et.uSkyC.value.addScalar(x*.3),Et.uSunC.value.addScalar(x*.16),Et.uStorm.value=X,Et.uFlash.value=x,Et.uShade.value=(1-.55*X)*(1-.45*ue),Et.uWet.value=oe,A.uniforms.uGlow.value=.03+.22*x;let ye=1-.3*oe;t.ground.uniforms.uTint.value.set(ye,ye*.99,1-.24*oe);let te=1-.5*X;t.clouds.uniforms.uTint.value.set(te,te,te*1.04)},ee=X=>{k.kind=X,k.mist=X==="fog"?1:0,k.wet=X==="rain"||X==="storm"?1:0,k.cloud=k.wet?X==="storm"?1:.78:0,k.snow=X==="snow"?1:0,k.wind=X==="wind"?1:0,Et.uSnow.value=k.snow,Et.uSky.value=k.snow&&zs[k.place].snow||zs[k.place].sky,t.snowy(k.snow>0),k.next=3,k.flash=9,k.boom=0,t.rainy(k.wet>0),t.foggy(k.mist>0)};return{S:k,plan(X){if(!X)return ee("sun");let x=te=>_t[te]>0?(_t[te]--,!1):!0,oe=x("dry"),ue=x("mist");k.place===3&&x("snow")?(_t.snow=Lv(),ee("snow")):ue?(_t.mist=kg(),ee("fog")):oe?(_t.dry=Ea()<.5?4:5,ee(Ea()<.55?"rain":"storm")):k.place===3&&Ea()<.22?ee("wind"):ee("sun"),Io()},go(X){k.place=X,L_=zs[X].light,A1.uFogC=zs[X].mist||vT,Et.uSky.value=zs[X].sky},force:ee,clear(){let X=k.snow;k.snow=0,q(0,0,0),k.snow=X,ou(0)},step(X){if(k.flash+=X,k.kind==="storm"&&(k.next-=X)<=0){k.next=8+Ea()*7,k.flash=0,k.boom=.9+Ea()*.9,i.getWorldDirection(z);let te=Math.atan2(z.x,-z.z)+(Ea()-.5)*.75,Ge=36,Qe=176,Ke=Ge*(1.15+Ea()*.3),zt=Ea()<.5;p.position.set(cf(te)*Qe,-.075*Qe,-I_(te)*Qe),p.rotation.y=-te,p.scale.set(Ea()<.5?-Ke:Ke,Ge+.075*Qe-1,Ke),T.forEach((wt,mt)=>{wt.visible=mt===0===zt})}k.boom>0&&(k.boom-=X)<=0&&zg(.9);let x=k.flash,oe=x<.12?Sp(x/.12):Math.exp(-(x-.12)*4.2);b.uDown.value=Sp(x/.13)*(x<.5?1.1:gT(0,1.1*(1-Sp((x-.5)/.3)))),q(Sp(k.cloud),x<2?oe:0,k.wet,k.mist),P.visible=k.mist>0,k.mist&&K(Et.uTime.value);let ue=k.wet>0,ye=k.kind==="storm"?1:ue?.7:0;for(let te of M)te.visible=ue,te.material.uniforms.uRain.value=ye;ou(ye);for(let te of h)te.visible=k.snow>0;y.visible=k.wind>0,w.visible=ue,ue&&w.position.set(i.position.x,0,i.position.z),p.visible=x<1.6},get wet(){return k.wet},get slip(){return k.wet||k.snow*.6},showAll(X){for(let x of[...M,...h,y,P,w,p,...T])x.visible=X}}}var U_=[.36,.15,.27],Jt=n=>document.getElementById(n),k_=n=>window.ASSETS&&window.ASSETS[n]||`${n}?v=${36}`,{min:Ei,max:Pn,abs:Yt,sin:en,cos:Ps,exp:hc,atan2:cc,floor:Gr,PI:Ri,hypot:uc,random:Si}=Math,kn=(n,e,t)=>n<e?e:n>t?t:n,Yn=(n,e,t)=>n+(e-n)*t,Ls=(n,e)=>1-hc(-n*e),pr=(n=0,e=0,t=0)=>new fe(n,e,t),R1=n=>{Jt("problem").textContent||(Jt("problem").textContent=`problem: ${n} \xB7 v${36}`)};window.addEventListener("error",n=>R1(n.message));window.addEventListener("unhandledrejection",n=>R1(n.reason&&n.reason.message||n.reason));async function _T(){let n=Jt("view"),e;try{e=new M0({canvas:n,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{Jt("loading").classList.add("no"),Jt("stats").textContent=`no 3D \xB7 v${36} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=xl,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new Qo,i=new as(46,16/9,.5,700);Et.uTex.value=Ky(),Et.uDent.value=jy(),Et.uBend.value=pg;let s=async _=>{if(window.ASSETS){if(!window.ASSETS[_])throw new Error(_);return Uint8Array.from(atob(window.ASSETS[_].split(",")[1]),G=>G.charCodeAt(0)).buffer}for(let G=1;;G++){let $=new AbortController,we=0,ge=()=>{clearTimeout(we),we=setTimeout(()=>$.abort(),3e4)};try{ge();let Te=await fetch(k_(_),{signal:$.signal});if(!Te.ok)throw new Error(Te.status);let at=Te.body.getReader(),Xe=[];for(;;){let{done:pt,value:Ot}=await at.read();if(pt)break;ge(),Xe.push(Ot)}return await new Blob(Xe).arrayBuffer()}catch(Te){if(G===3)throw new Error(`${_} didn't arrive (${Te.message})`)}finally{clearTimeout(we)}await new Promise(Te=>{setTimeout(Te,G*1e3)})}},r=async _=>wh(await s(_)),o=async _=>{let G=URL.createObjectURL(new Blob([await s(_)],{type:"image/png"}));try{return await new ju().loadAsync(G)}catch{throw new Error(`${_} can't be read`)}finally{URL.revokeObjectURL(G)}},[l,a,u,g,m,h,y,w,A]=await Promise.all([r("models.bin"),r("garden.bin"),r("jungle.bin"),r("farm.bin"),o("shadows.png"),o("shadows2.png"),o("shadows3.png"),o("shadows4.png"),o("shadows5.png")]),f={...l,...a,...u,...g},d={};for(let _ of["coin","coinFar","puff","loon"])d[_]=Xt(f[_]);let v=Ug(f);for(let _ of Vl)d[_]=v.get(_);let S=[cv(t,f,m),yv(t,f,y),bv(t,f,w),Av(t,f,A)],b=S[0];t.onBeforeRender=(_,G,$)=>{var we;return(we=b.focus)==null?void 0:we.call(b,$)},t.add(nv());let T=N_({scene:t,M:f,camera:i,world:{get ground(){return b.ground},get clouds(){return b.clouds},rainy:_=>b.rainy(_),foggy:_=>b.foggy(_),snowy:_=>{b.snowy&&b.snowy(_)}}}),M=Mt({lump:.45,freq:.36,round:!0}),p=Mt({lump:.4,freq:.7,round:!0}),E=new It;E.name="ute",t.add(E);let D=Cv(v,f),R=Iv();R.set(_t.ute);let P=[["panels","front"],["tray","back"]].map((_,G)=>{let $=new It,we=new It;return we.add(new St(D[_[0]],R.mats[G]),new St(D[_[1]],M)),$.add(we),E.add($),{g:$,shell:we}}),O=P[1].shell,L=A0.map(([_,G,$],we)=>{let ge=new It,Te=new St(v.get("wheel"),p);return ge.position.set(_,G,$),ge.add(Te),P[we<2?0:1].g.add(ge),{hub:ge,w:Te,x:_,y:G,z:$,up:0}}),I={y:0,pitch:0,roll:0},F=(_,G,$)=>{let we=0;for(let ge of[-.24,0,.24,$])for(let Te of[-.11,.11])we=Pn(we,b.under.at(ge-G,_+Te-yn(ge-G))-(Yt(ge)===.24?.05:0));return we},V=[[-.8,-1.3],[.8,-1.3],[-.8,1.3],[.8,1.3]].map(([_,G])=>({x:_,y:0,z:G,up:0})),B=new Dn,K=new Dn,z=new ti,k=new fe(0,1,0),q=_=>{if(E.matrixAutoUpdate=!_||!_.flat,E.matrixAutoUpdate)return;let{x:G,y:$,z:we}=E.position,ge=_.flat,Te=1.1,at=ge*(Os(G+Te,we)-Os(G-Te,we))/(2*Te),Xe=ge*(Os(G,we+Te)-Os(G,we-Te))/(2*Te);E.updateMatrix(),z.setFromUnitVectors(k,Go.copy(k).lerp(_.lean,ge).normalize()),B.makeRotationFromQuaternion(z),E.matrix.setPosition(0,0,0).premultiply(B).premultiply(K.set(1,0,0,0,-at,1,-Xe,0,0,0,1,0,0,0,0,1)).setPosition(G,$,we),E.matrixWorldNeedsUpdate=!0},ee=(_,G,$,we,ge)=>{let Te=He.wheels.length?He.wheels:V,at=Ps($),Xe=en($),pt=c.speed*.045*(Ps(c.spin)<0?-1:1);for(let yi of Te){let Au=we*F(_+yi.x*at+yi.z*Xe,G-yi.x*Xe+yi.z*at,pt);yi.up+=(Au-yi.up)*Ls(Au>yi.up?30:12,ge)}let Ot=0,ei=0,Bi=0,Pi=0,xs=0,un=0;for(let yi of Te)Ot+=yi.up/Te.length,ei+=yi.z/Te.length,Bi+=yi.x*yi.up,Pi+=yi.x*yi.x;for(let yi of Te)xs+=(yi.z-ei)*yi.up,un+=(yi.z-ei)**2;let hi=Pi?Bi/Pi:0,sr=xs/un,qo=Ot-ei*sr;if(I.y=qo,I.roll=.6*hi,I.pitch=-.6*sr,He.wheels.length)for(let yi of Te)yi.hub.position.y=yi.y+kn(yi.up-qo-.6*(hi*yi.x+sr*yi.z),-.14,.14)},X=null,x=!1,oe={get:(_,G)=>(x&&X?X:v).get(_,G)},ue=kh(oe,p),{root:ye,chest:te,head:Ge,arms:Qe}=ue;ye.position.set(...Eo),O.add(ye);let Ke=[.74,.7,.72],zt=Mt({lump:.4,freq:.7,round:!0,tint:Ke}),wt=kh(v,zt,{seated:!0}),mt=c_(v,f,[P[0].shell,O]),Ct=__(v);E.add(Ct.root);let qe=g_({kit:v,M:f,ute:E,scene:t,fetchFile:s}),Le={id:"ute",c:Za("ute"),halves:P,wheels:L,mate:Eo,driver:[.44,.85,-.5],mateIn:O,driverIn:P[0].shell,coat:R,small:.82,dim:!0,front:2.8,back:2.8,perch:[0,1.42,-1.75],fleece:null},Ne={id:"dino",c:Za("dino"),halves:[],wheels:[],mate:af.mate,driver:af.driver,mateIn:Ct.deck,driverIn:Ct.deck,coat:Ct.coat,small:1,dim:!1,front:3,back:3,perch:[0,3,1.6],fleece:null,head:Ct.head,seatFor:_=>_==="head"?Ct.head:Ct.deck,surface:_=>_==="head"?f.dinoHead:Ne.hide||=Ct.hide(f)};Ne.fleece=new St(fp(f,Ct.hide(f),{low:1.5,n:60,size:1.35,keep:[af.mate,af.driver,[0,2.7,.3,1]]}),p),Ne.fleece.frustumCulled=Ne.fleece.visible=!1,Ct.deck.add(Ne.fleece);let st=_=>_==="dino"?Promise.resolve(Ne):_==="ute"?Promise.resolve(Le):qe.load(_),Be=_=>_==="dino"?Ne:qe.made[_]||Le,Me,He=Le,Q=Eo,H=!1,Ye=()=>c.mode==="title"?_t.toys:c.toys,ct=()=>{},Je=_=>{let G=(Ks.find($=>$.id===_)||Ks[0]).c;Ct.colour([1,3,5].map($=>parseInt((_==="rainbow"?"#f07db0":G).slice($,$+2),16)))},ie=(_=su(He.id))=>{He.coat.set(_),_===ic&&(_=_t.ute),R.set(_),Je(_===Ct.coat.id?_==="yellow"?"red":"yellow":_)},be=_=>{let G=_.c;ct(),He.fleece&&(He.fleece.visible=!1),He=_,c.car=_.id,c.whole=_.c.cut===void 0,c.reach=[_.front+.6,_.back+.4],c.body=[_.front+(G.walks&&_!==Ne?1:G.nose||0),_.back,_.wide||1.25],c.perch=_.perch,mt.fit(_),H=_!==Le;let $=_.c,we=_.dim??$.dim;P.forEach(ge=>{ge.g.visible=!H}),Ct.root.visible=_===Ne;for(let ge in qe.made)qe.made[ge].root.visible=qe.made[ge]===_;_.shadow&&qe.dress(_),ie(),Q=_.mate,_.mateIn.add(ye),_.driverIn.add(wt.root),ye.position.set(...Q),wt.root.position.set(..._.driver),wt.root.scale.setScalar(_.small??$.small),zt.uniforms.uTint.value.set(...we?Ke:[1,1,1]),wt.open=!we,wt.astride($.legs?$.legs:null),wt.look&&wt.wear(wt.look)},le=()=>c.place===3?no:$s,c={stage:"go",run:20,hat:null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},toys:[],mode:"title",s:20,o:0,vo:0,skid:0,drift:0,place:0,nose:0,tilt:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,grab:0,party:0,view:0,time:0,camYaw:Bs(20),puffT:0,face:.5,fly:null,f:1,turn:0,spin:0,look:0,from0:0,swing:1,tapped:-9,whirl:0,quake:0,high:0,brace:!1,five:0,bump:0,asked:0,roam:0,slew:0,bang:0,bangWay:1,squeal:0,facing:0};be(Le);let N=_=>{if(_=_&&!!X,_!==x){x=_;for(let G of Vl)d[G]=oe.get(G);d.mine=V0(oe,_t.looks[0]),ue.wear(_t.looks[0]),Me=void 0}},C=()=>{d.mine=V0(oe,_t.looks[0]),ue.wear(_t.looks[0]),wt.wear(_t.looks[1]),wt.arms.forEach((_,G)=>{let $=G?1:-1;_.quaternion.setFromUnitVectors(pr(0,-1,0),pr(-$*.06,-.16,-1).normalize())}),ie(),mt.show(Ye()),Me=void 0};C();let j=(()=>{let _=new Ci(Ha.ute*2,Ha.ute*2,5,5);_.rotateX(-Ri/2);let G=_.attributes.uv;for(let we=0;we<G.count;we++)G.setXY(we,G.getX(we)/4,.75+G.getY(we)/4);let $=new St(_,ii(m,.66));return $.position.y=.055,$.renderOrder=-3,$.material.depthTest=!1,$.frustumCulled=!1,t.add($),$})(),[he,de,ve]=["ride","robot","baby"].map(_=>{let G=Va[_],$=new Ci(G*2,G*2,5,5),we=Object.keys(Va).indexOf(_),ge=$.attributes.uv;$.rotateX(-Ri/2);for(let at=0;at<ge.count;at++)ge.setXY(at,(we%4+ge.getX(at))/4,(1-Gr(we/4)+ge.getY(at))/2);let Te=new St($,ii(h,.66));return Te.position.y=.055,Te.renderOrder=-3,Te.material.depthTest=!1,Te.frustumCulled=!1,Te.visible=!1,t.add(Te),Te}),_e=new St(Xt(f.woolly),p);_e.visible=!1,_e.t=9,P[0].shell.add(_e),Le.fleece=_e;let se=new St(v.get("gift"),p);se.visible=!1,E.add(se);let Pe=Qv(v,f,R,M,p),re={k:0,to:0,left:0,wind:1,rate:1,show:-1,clicks:0,spin:0,dash:0,quake:0,five:0,fiveT:0,face:0,wiggle:0,up:!1};E.add(Pe.root),c.bot=re,Object.defineProperty(c,"tall",{get:()=>He===Ne||re.k>.5});let it=new St(v.get("key"),p);it.position.set(...lp),it.scale.setScalar(cp),it.visible=!1,O.add(it);let Z=new St(it.geometry,p);Z.visible=!1,Z.frustumCulled=!1,t.add(Z);let Oe=_=>{if(_!==re.up&&(re.up=_,Pe.root.visible=_,P.forEach(G=>{G.g.visible=!_}),(_?Pe.torso:O).add(ye),(_?Pe.torso:P[0].shell).add(wt.root),Q=_?Pe.seat:Eo,ye.position.set(...Q),wt.root.position.set(.44,_?.32:.85,_?-.2:-.5),!_)){mt.show(Ye());for(let G of Ye())mt.pop(G)}};ct=()=>{re.k=re.to=re.dash=re.face=0,re.show=-1,Z.visible=!1,Oe(!1)};for(let _ of[E])_.traverse(G=>{G.frustumCulled=!1});let rt=14,tt=48,yt=56,ft=40,Pt=56,nt=(_,G,$)=>{let we=new Ki(_,G,$);return we.frustumCulled=!1,we.instanceMatrix.setUsage(Ml),t.add(we),we},jt=nt(d.coin,Mt({lump:.5,freq:.62,glow:.07}),tt),je=nt(d.coinFar,jt.material,tt),gt=Mt({lump:.4,freq:.4,round:!0}),on=["loon","loonFar"].flatMap(_=>[null,[150,104,214],[84,156,226]].map(G=>nt(v.get(_,G?{pink:G}:void 0),gt,6))),Ln=nt(d.puff,Mt({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),yt),Qt=nt(Xt(f.crumb),Mt({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12}),ft),xe=(()=>{let G=new Uint8Array(4096);for(let we=0;we<1024;we++){let ge=uc(we%32-15.5,Gr(we/32)-15.5)/15.5;G[we*4]=255*kn(1-ge,0,1)**1.3*1,G[we*4+3]=255}let $=new vr(G,32,32);return $.magFilter=$.minFilter=Hi,$.needsUpdate=!0,$})(),et=new Ci(1,1);et.rotateX(-Ri/2);let Ue=nt(et,ii(xe,.7),tt);Ue.position.y=.07,Ue.renderOrder=-3,Ue.material.depthTest=!1;let ot=nt(Xt(f.crumb),Mt({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),Pt),bt=[],Dt=[],Vt=[],Ft=[];for(let _=0;_<Pt;_++)Ft.push({t:9,life:1});for(let _=0;_<yt;_++)Dt.push({t:9,life:1});for(let _=0;_<ft;_++)Vt.push({t:9,life:1});c.hat=d.mine?"mine":null;let Nt={x:0,y:0,seen:!1},Ut={l:0,r:0},_n=_=>Object.assign(_,{fly:-1,big:1,drop:1,pay:-1,dur:0,wait:0,by:0,gone:!!_.extra}),Ht=_=>c.s+_.run-c.run,fn=_=>(_.lane?Rl(_.run,_.lane):yn(Ht(_)))+_.o,En=_=>!_.lane||!xt.lane||_.lane===xt.lane,At=_=>(_.run-c.run)*c.f,ci=_=>!_.low&&(_.kind==="high"||_.kind==="loon");function Bn(){bt.length=0;for(let Te=0;Te<rt;Te++)bt.push(_n({extra:!0,i:Te,run:0,o:0,y:1.35}));if(c.mode==="title")return;let _=0,G=Q[1]+3.5,$=(Te,at,Xe,pt)=>bt.push(_n({i:bt.length,run:Te,o:at,y:Xe,kind:pt,lane:_})),we=(Te,at=Te)=>!cn.tight(Te,_)&&!cn.tight(at,_)&&!tc(c).some(Xe=>Te<Xe.at+13&&at>Xe.at-13)&&!(c.place===3?Kc.filter(Xe=>!Xe.lane||Xe.lane===_):rp).some(Xe=>Te<Xe.at+8&&at>Xe.at-8),ge=(Te,at)=>cn.coinAt(Te)||3.4*en(at*.95)+.9*en(at*2.3);for(let[Te,at,Xe]of c.place===3?[[0,34,208],[-1,214,1004],[1,214,1004],[0,1012,di-26]]:[[0,34,di-26]]){_=Te;for(let pt=at,Ot=0,ei=0;pt<Xe;Ot++){if(!we(pt)){pt+=3,Ot--;continue}if(c.mode!=="collect"){if(He.bucket&&Ot%4===2&&!cn.busy(pt,_)&&we(pt,pt+6)){let xs=.6*ge(pt,Ot);[-.15,.15,-.15].forEach((un,hi)=>$(pt+hi*2.2,xs,4.35+un,"high")),pt+=4.4+15;continue}$(pt,ge(pt,Ot),1.35,"road"),pt+=17;continue}let Bi="ccaccl"[ei%6],Pi=!cn.busy(pt,_)&&we(pt,pt+6);ei++,Bi==="a"&&Pi?([-.2,.15,-.2].forEach((xs,un)=>$(pt+un*2.7,.25*(un-1),G+xs,"high")),pt+=5.4+14):Bi==="l"&&Pi?($(pt,.3*en(Ot),G+1.15,"loon"),pt+=15):($(pt,(Ot%2?1:-1)*(3.3+2.9*Yt(en(Ot*1.7))),1.9+1.7*Yt(en(Ot*2.9+1)),"side"),pt+=13)}}Fe.on&&Wi(0)}function Wi(_){for(let[G,$,we]of c.place===3?[[0,30,200],[-1,262,940],[1,262,940],[0,1036,di-30]]:[[0,30,di-30]])for(let ge=$,Te=0;ge<we;ge+=15,Te++){if(ge<_||cn.tight(ge,G)||cn.coinAt(ge)||tc(c).some(Ot=>Yt(ge-Ot.at)<13)||(c.place===3?Kc.filter(Ot=>!Ot.lane||Ot.lane===G):rp).some(Ot=>Yt(ge-Ot.at)<10)||Yt(ge-le())<8||c.place===3&&Yt(ge-ca)<14)continue;let at=Te%2?1:-1,Xe=4.5+1.3*Yt(en(Te*1.9)),pt=(Ot,ei,Bi,Pi)=>bt.push(_n({i:bt.length,run:Ot,o:ei,y:Bi,kind:Pi,lane:G,baby:!0,low:Pi==="loon"}));Te%3===1?pt(ge,at*Xe,3,"loon"):Te%3===2?(pt(ge,at*(Xe-.4),1.15,"road"),pt(ge+2.4,at*Xe,1.15,"road")):pt(ge,at*Xe,1.15,"road")}}let Ti=Si()<.5?1:-1;function pi(_){let G=c.place===3;if(xt.on=G&&c.mode!=="title",xt.shift=c.run-c.s,Et.uHills.value.set(G?xt.on?2:1:0,xt.shift),!xt.on){xt.m=xt.lane=0;return}let $=Gn(c.run),we=xt.m*$+c.o,ge=c.mode!=="collect";if(c.run<C0-14)xt.lane=0;else if(c.run>=C0&&c.run<1020&&(!xt.lane||ge&&c.run<C0+10&&we*xt.lane<-.5)){let at=xt.lane;xt.lane=ge&&Yt(we)>.6?Math.sign(we):at||c.plan.lane,at||(Ti=-xt.lane)}let Te=xt.m+kn(xt.lane-xt.m,-_/.6,_/.6);c.o-=(Te-xt.m)*$,Fe.o-=(Te-xt.m)*Gn(Fe.run),xt.m=Te}function U(_){c.place=_,to(_),b=S[_],S.forEach($=>{$.root.visible=$===b}),T.go(_),Et.uDusk.value.set(...zs[_].dusk||U_),Ln.material.uniforms.uTint.value.set(...zs[_].dust);for(let $ of[j,he,de,ve,Ue])$.material.depthTest=_===3;let G=document.documentElement.classList;S.forEach(($,we)=>G.toggle("in"+we,we===_))}function ce(_,G=!1){let{hat:$,lost:we}=c,ge=G&&c.place<S.length-1;G&&(_t.place=ge?c.place+1:0,_t.found=Pn(_t.found,_t.place),Io()),U(_t.place),c.paused=!1,c.mode=_,c.stage="go",document.body.className=_;let Te=_!=="title",at=Be(_t.car);at!==He&&be(at),ct(),Object.assign(si,{t:0,k:0,cool:0,auto:0,due:0}),re.wind=1,re.dash=re.quake=re.think=0,c.gift&&(c.gift=null,se.visible=!1),Jt("prize").className="",Jt("counter").classList.remove("full"),Ds(),ge||(c.toys=[..._t.toys]),mt.show(Ye()),Object.assign(c,{s:Te?0:20,run:Te?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,nose:0,tilt:0,f:1,turn:0,spin:0,look:0,tapped:-9,whirl:0,quake:0,bump:0,asked:0,roam:0,slew:0,bang:0,squeal:0,brace:!1,chestT:0,target:null,hat:d.mine?"mine":null,lost:!1,view:Te?1:0,speed:Te?2:8,tally:{},plan:{hat:Si()<.6?0:1,cut:Si()<.4?0:1,bee:Gr(Si()*3),grub:Gr(Si()*3),lane:Ti},fly:null}),ge&&Object.assign(c,{hat:$,lost:we}),G&&(Object.assign(c,{y:10.5,vy:-1,party:1.6}),Xg()),xt.m=xt.lane=0,pi(0),c.camYaw=Bs(c.s),Te&&c.next?T.force(c.next):T.plan(Te),T.S.snow&&Ln.material.uniforms.uTint.value.set(.86,.9,.98),Te&&(c.next=null,ki());for(let Xe of[Dt,Vt,Ft])for(let pt of Xe)pt.t=9;cn&&cn.fresh(),$e.price(0),Ee.t=-1,Ee.long=Wt,Te||(Fe.player=!1,qr=!1),Fe.fresh(_==="both"||(Te?qr:Ve.on),G),Ce(ge?c.count:0,!0),Bn(),Wo.fresh(),Nt.x=0,Nt.seen=!1,Nt.steer=Tt!=="pad",vt=null,E.visible=!0}let Ie=(_,G,$)=>{_.style.transform=`translateY(${(100-96*Ei(1,G/$)**.9).toFixed(1)}%)`},Ae=_=>{_t.coins=kn(_t.coins+_,0,Wl),Io(),Ie(Jt("heap2"),_t.coins,Wl)},Ce=(_,G)=>{c.count=_,c.gift&&c.gift.t<1.3&&(_=Fh),ac(Jt("count"),_),Ie(Jt("heap"),_,Fh);let $=Jt("counter");$.classList.remove("bump"),$.offsetWidth,_&&!G&&$.classList.add("bump")},$e={under(_,G){let $=c.s+_-c.run;return b.under.at($,G-yn($))},travel(){xi(()=>ce(c.mode,!0),!0)},mateHead(_,G){Ge.updateWorldMatrix(!0,!1),_.set(0,G?0:.3,0).applyMatrix4(Ge.matrixWorld)},leap(_){Ee.t=0,Ee.got=!0,Ee.kind=0,Ee.long=kn(_+Wt/2,Wt,1.9),$l(),$e.count("jump")},hang(_){Ee.t>=0&&(Ee.long=Pn(Ee.long,Ee.t+_+Wt/2))},bump(){c.bump=14,c.speed=0,c.vy=3.4,c.y=Pn(c.y,.01),c.nose=.1,c.shock=.9,_s()},slow(_,G){c.slowV=_,c.slowT=G},shove(_,G){c.o+=_,c.vo=kn(c.vo+G,-11,11)},knock(_,G){let $=Pn(0,cn.edge(Math.sign(_))-Yt(c.o)*(c.o*_>0?1:-1));c.vo=kn(_,-$*3,$*3),c.speed*=G},spinOut(_){c.bang=1.25,c.bangWay=_,c.shock=.9,$e.slow(Pn(6.5,c.speed*.75),.4)},hop(_){c.vy=_,c.y=Pn(c.y,.01)},party(_){c.party=_},count(_){c.tally[_]=(c.tally[_]||0)+1},price(_){Jt("price").style.display=_?"":"none",ac(Jt("cost"),_)},spill(){let _=Ei(5,c.count);if(!_){Lo();return}let G=0;$e.mateHead(Go);for(let $ of Lt(_))Object.assign(_n($),{gone:!1,run:c.run+14+G*5,o:kn(c.o*.5+(G%2?1:-1)*(.6+Si()*2.4),-4,4),y:1.35,drop:0,wait:G*.05,from:Go.clone()}),G++;Ce(c.count-G),Ae(-G),Lo(),Bg(G)},pay(_,G){let $=0;$e.mateHead(Go);for(let we of Lt(_))Object.assign(_n(we),{gone:!1,pay:0,wait:$*.11,from:Go.clone(),to:G.clone()}),$++;Ce(Pn(0,c.count-_)),Ae(-_)},treat(_,G,$=0){let we=0;for(let ge of Lt(G))Object.assign(_n(ge),{by:$,gone:!1,run:c.run,fly:0,dur:.45+we*.16,from:pr(_.x+(we-(G-1)/2)*($?.8:.5),_.y+.3*(we%2),_.z)}),$&&Fe.bite(ge,ge.from,.6,Tp.set(0,-c.camYaw,0)),we++},puffs(_,G){for(let $ of Dt){if(!G)break;if($.t<$.life)continue;G--;let we=Si()*6.283;Object.assign($,{t:0,life:.7+Si()*.4,x:_.x+Ps(we)*.4,y:.25,z:_.z+en(we)*.4,vx:Ps(we)*3,vy:.8+Si(),vz:en(we)*3,size:.45+Si()*.4,r:Si()*6})}},drops(_,G,$,we){for(let ge of Ft){if(!G)break;if(ge.t<ge.life)continue;G--;let Te=Si()*6.283,at=.4+Si()*.6;Object.assign(ge,{t:0,life:we?.45:.8,x:_.x,y:_.y,z:_.z,vx:Ps(Te)*$*at,vz:en(Te)*$*at,vy:(we?1.6:3)+Si()*$,size:(we?.1:.16)+Si()*.14})}},wool(_){_e.t=_?0:9,He.fleece&&(He.fleece.visible=_)},woolly:()=>!!He.fleece&&He.fleece.visible,sky:()=>T.S,mills:_=>{b.windy&&b.windy(_)},reveal(){return re.show=0,_t.robot||(_t.robot=1,Io()),H?4.4:Y_},fold(){re.show=-1,re.face=0,Tu=0,c.party=0,Z.visible=!1,re.up&&pf(.45)},five(_){re.five=_,re.fiveT=1.1,$h()},burst:(..._)=>ht(..._),hand:_=>_.copy(Ta),ended(){let _=Jt("won");_.innerHTML="",c.toys.forEach(G=>{let $=Tr.findIndex(ge=>ge.id===G),we=document.createElement("i");we.style.backgroundPosition=`${$%7*100/6}% ${Gr($/7)*100}%`,_.appendChild(we)}),Jt("end").classList.toggle("loot",c.toys.length>0)}},Rt=.5,Fe=M_(v,{G:c,ute:E,scene:t,shade:ve,camera:i,coins:bt,coinX:fn,coinS:Ht,ours:En,ahead:At,roadX:yn,roadSlope:Bs,gap:Gn,fork:xt,act:$e,sound:ga,level:()=>cn,rivers:tc,FOLLOW:Rt,END:di});Fe.light(In);let Lt=_=>{let G=bt.filter($=>$.extra&&$.fly<0&&$.pay<0&&$.drop>=1);return[...G.filter($=>$.gone),...G.filter($=>!$.gone&&At($)<-14)].slice(0,_)};function W(_,G,$=0){if(_.gone||_.fly>=0||_.drop<1)return;let we=Ht(_);if(ci(_)&&$e.count("high"),_.kind==="loon"){_.gone=!0,gn.set(fn(_),_.y,-we),ht(gn,16,5,$?Fe.out:null),cu(),$e.treat(gn.setY(_.y-($?.4:1.2)),2,$),$e.count("pop"),$&&(Fe.happy=.8);return}if(_.fly=0,_.dur=$?.24:0,_.from=pr(fn(_),_.y,-we),_.by=$,$){$e.count("baby");return}c.grab=.45,c.target=_,G||da()}function pe(){let _=Tr.map(Te=>Te.id),G=_.filter(Te=>!c.toys.includes(Te)),$=G.filter(Te=>!_t.won.includes(Te)),we=$.length&&Si()<.6?$:G.length?G:_,ge=we[Gr(Si()*we.length)];_t.won.includes(ge)||_t.won.push(ge),c.toys.includes(ge)||c.toys.push(ge),c.gift={id:ge,t:0},Ce(Pn(0,c.count-Fh),!0),Io(),Gg(),Jt("counter").classList.add("full")}function De(_,G){let $=c.gift;if(!$)return;let we=$.t;$.t+=_;let ge=$.t,Te=Q[1]+2.65,at=Xe=>we<Xe&&ge>=Xe;if(at(1.3)&&(Jt("counter").classList.remove("full"),Ce(c.count,!0),$e.party(3.2)),se.visible=ge>1&&ge<2.5,se.visible){let Xe=Ei(1,(ge-1)/.45),pt=Pn(0,ge-1.45),Ot=.22*hc(-pt*6)*Ps(pt*24)*(ge>1.45?1:0),ei=ge>2.25?1+(ge-2.25)*1.6:1;se.position.set(0,Yn(Te+7,Te,Xe*Xe),.6),se.scale.set(ei*(1+Ot*.6),ei*(1-Ot),ei*(1+Ot*.6)),se.rotation.set(0,.5,ge>1.6?.13*en((ge-1.6)*34)*Ei(1,(ge-1.6)*2):0)}if(at(1.45)&&fs(),at(2.5)){se.getWorldPosition(Go),$e.burst(Go.clone(),40,8),qh(),Po(),mt.show(Ye()),mt.pop($.id);let Xe=Tr.findIndex(pt=>pt.id===$.id);Jt("prize").firstElementChild.style.backgroundPosition=`${Xe%7*100/6}% ${Gr(Xe/7)*100}%`,Jt("prize").className="on"}at(2.7)&&(_s(),$.id==="rockets"&&(si.due=9)),ge>5.4&&(Jt("prize").className="",c.gift=null)}function Re(_,G){Ce(c.count+1),Ae(1),ru(c.count-1),_.gone=!0;let $=_.by?Fe.out:null;ht(G,7,3,$),c.count>=Fh&&!c.gift?pe():c.count%10===0&&(c.party=2.2,Po(),ht(G,26,6,$))}function ht(_,G,$,we){for(let ge of Vt){if(!G)break;if(ge.t<ge.life)continue;G--;let Te=Si()*6.283,at=Si();if(ge.t=0,ge.life=.6+Si()*.5,ge.x=_.x,ge.y=_.y,ge.z=_.z,ge.vx=Ps(Te)*$*at,ge.vz=en(Te)*$*at,we){let Xe=ge.vx*we.x+ge.vz*we.z;Xe<.5&&(ge.vx+=we.x*(.5-2*Xe),ge.vz+=we.z*(.5-2*Xe))}ge.vz-=c.speed*c.f*(we?1:.8),ge.vy=2+Si()*$,ge.size=(.12+Si()*.14)*(we?.7:1)}}let lt=()=>{let _=null,G=1,$=pr(),we=i.aspect;for(let ge of bt){if(ge.gone||ge.fly>=0||ge.drop<1||!En(ge))continue;let Te=At(ge),at=Ht(ge),Xe=fn(ge);if(Te>(T.S.mist?40:62)||Te<-9||($.set(Xe,ge.y+Yc(Xe,-at,i.position),-at).project(i),$.z>1||Yt($.x)>1.1))continue;let pt=uc(i.position.x-Xe,i.position.z+at),Ot=.6/(pt*.4245),ei=uc(($.x-Nt.x)*we,$.y-Nt.y)/Pn(.17,Ot*1.7);ei<G&&(G=ei,_=ge)}return _},vt=null,Tt="remote",ze={t:0,sum:0},Se=(_,G)=>{if(Mp())return;let $=_.clientX/innerWidth*2-1,we=1-_.clientY/innerHeight*2;if(G!==!0&&Ve.on&&Nt.steer===!1&&(c.mode==="drive"||c.mode==="both")&&!gi.S.on){let ge=performance.now(),Te=Math.hypot($-Nt.x,we-Nt.y);if(ge-ze.t>500?ze.sum=0:ze.sum+=Te,ze.t=ge,Nt.x=$,Nt.y=we,$t()||c.stage!=="go"){Tt="remote",Nt.seen=!0;return}if(ze.sum<1.8||Ve.t-Ve.drove<2.5)return}Tt="remote",Nt.x=$,Nt.y=we,Nt.seen=Nt.steer=!0,Ut.l=Ut.r=0},Zt=window.PointerEvent?"pointer":"mouse";addEventListener(Zt+"move",Se,{passive:!0}),addEventListener(Zt+"down",_=>{Se(_,!0),Br(),!(gi.S.on||c.paused||Mp())&&(_.target.closest&&_.target.closest("button")||cn.press(!0)||ui("pointer"))});let Ee={t:-1,kind:3,land:9,got:!1},Wt=.9,an=1.55;function ui(_){if(!(c.mode==="title"||c.stage!=="go"||c.paused||gi.S.on||c.tapBy!==_&&c.time-c.tapped<.3)){if(c.tapped=c.time,c.tapBy=_,_t.robot&&!H&&(c.mode!=="collect"||_==="driver")){if(F1()||_==="driver")return}else if((c.mode!=="collect"||_==="driver")&&(Eu(),c.fun>0||(c.fun=1.6,np(He.c.voice)),_==="driver"))return;if(c.mode==="both"&&!Fe.player&&Fe.press++,cn.feed(Ta)){c.grab=.35,c.target=null;return}if(_==="pointer"&&c.mode==="collect"){let G=lt();if(G&&!ci(G)){W(G);return}}Ee.t<0&&(Ee.t=0,Ee.got=!1,Ee.long=Wt,Ee.kind=(Ee.kind+1)%4,$l(),$e.count("jump"))}}let Hn=1.5,Qn=()=>bt.some(_=>!_.gone&&En(_)&&_.fly<0&&At(_)<-5&&At(_)>-170),qt=()=>c.mode!=="title"&&c.stage==="go"&&!c.paused&&!(c.turn>0)&&c.y<.2&&c.run<di-58&&!cn.cutting&&!cn.tied&&(c.f<0||c.run>14),dn=()=>{c.turn>0||(c.asked=1.6,Fn())},Fn=()=>{if(qt()){let _=c.f>0;c.asked=0,sn(),c.roam=_&&!Qn()?7:0}};function sn(){qt()&&(c.turn=Hn,c.from0=c.spin,c.swing=c.o*c.f>0?1:-1,Nt.steer=!1,Nt.x=0,$g(),$e.count("turn"))}Jt("bot").onclick=()=>{ui("driver"),Jt("bot").blur()},Jt("turn").onclick=()=>{dn(),Jt("turn").blur()};let Cn="",ki=()=>{Jt("about").textContent=c.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",wind:"windy",snow:"snow"}[c.next]}`:Cn};Jt("corner").onclick=()=>{if(c.mode!=="title"||ps)return;let _=[null,"fog","rain","storm",...c.place===3?["wind","snow"]:[]];c.next=_[(_.indexOf(c.next||null)+1)%_.length],Br(),Hr(),ki()};let Ds=()=>{let _=c.mode!=="title"&&Ve.on;Jt("tip").className=_?"on":"",c.tip=_?8:0},ps=!1,xi=(_,G)=>{ps||(ps=!0,G||(Br(),Hr(),_!=="title"&&lo()),Jt("wipe").className="on",setTimeout(()=>{typeof _=="function"?_():ce(_),setTimeout(()=>{Jt("wipe").className="",ps=!1},90)},230))},lo=()=>{try{if(!document.fullscreenElement){let _=document.documentElement.requestFullscreen();_&&_.catch(()=>{})}}catch{}};Jt("drive").onclick=()=>xi("drive"),Jt("collect").onclick=()=>xi("collect"),Jt("both").onclick=()=>xi("both"),Jt("build").onclick=Jt("me").onclick=()=>xi(()=>gi.open(c.mode==="drive"?1:0)),Jt("home").onclick=()=>xi("title"),Jt("again").onclick=()=>{cn.choosing?xi(c.mode):cn.poke()},Jt("next").onclick=()=>{if(!cn.choosing||ps){cn.poke();return}Hr(),cn.dive(),Jt("next").blur()},S.forEach((_,G)=>{Jt("to"+G).onclick=()=>{G===c.place?(Br(),_s(),c.party=1.2):xi(()=>{_t.place=G,_t.found=Pn(_t.found,G),Io(),ce("title")})}}),Jt("pads").onclick=()=>{Br(),Hr(),setTimeout(()=>{location.href=`pads.html?v=${36}`},150)};let qi={on:!1},co=_=>`${_%6*20}% ${Gr(_/6)*100/3}%, center`,Y=io.map((_,G)=>{let $=document.createElement("button"),we=document.createElement("i");return $.className="tile",$.setAttribute("aria-label",_.name),we.style.backgroundPosition=co(G),$.appendChild(we),$.onclick=()=>We(_.id,$),Jt("garage").insertBefore($,Jt("shut")),$}),me=()=>{Y.forEach((_,G)=>_.classList.toggle("on",io[G].id===_t.car)),ut(Jt("cars").lastElementChild,_t.car)},J=E_(e),ke=new Map,ae=(_,G,$)=>{let we=_.coat.id,ge=[ye,wt.root,se,_e,_.fleece,Pe.root,...Object.values(mt.all).map(at=>at.seat)].filter(Boolean);if(_.move)_.move(.5,1,{speed:0,steer:0,lean:0,up:0,look:null,dive:0,fun:0});else if(_===Ne)for(let at=0;at<60;at++)Ct.step(.05,1,{speed:0,steer:0,up:0,look:null});let Te=J({things:_===Le?P.map(at=>at.g):_===Ne?[Ct.root]:[_.root],hide:ge,list:G,turn:$,set:at=>_.coat.set(at)});return _.coat.set(we),Te};function ut(_,G=_t.car,$=su(G)){let we=Pn(0,io.findIndex(Xe=>Xe.id===G)),ge=G+$,Te=Xe=>{let pt=_.firstChild;pt||(pt=document.createElement("canvas"),[pt.width,pt.height]=[Xe.width,Xe.height],_.appendChild(pt));let Ot=pt.getContext("2d");Ot.clearRect(0,0,Xe.width,Xe.height),Ot.drawImage(Xe,0,0),_.classList.add("snapped")};if(_.style.backgroundPosition=co(we),_.dataset.of=ge,_.classList.remove("snapped"),$===ic||G==="ute"&&$==="teal")return;let at=Be(G);if(ke.has(ge))return Te(ke.get(ge));at.id===G&&ae(at,[$],-.86).then(([Xe])=>{ke.set(ge,Xe),_.dataset.of===ge&&Te(Xe)},()=>{})}let dt=_=>{qi.on=_,document.body.classList.toggle("garage",_),document.activeElement&&document.activeElement.blur(),_&&(tn(),me(),qi.all?io.forEach((G,$)=>{Be(G.id).id===G.id&&ut(Y[$].firstChild,G.id)}):qi.all=io.reduce((G,$,we)=>G.then(()=>st($.id)).then(()=>{ut(Y[we].firstChild,$.id)}).catch(()=>{}),Promise.resolve()))};async function We(_,G){if(!(ps||qi.wait)){qi.wait=!0,Br(),Hr(),np(Za(_).voice),G.classList.remove("picked"),G.offsetWidth,G.classList.add("picked"),Y.forEach($=>$.classList.toggle("on",$===G));try{await Promise.all([st(_),new Promise($=>{setTimeout($,750)})]),_t.car=_,Io(),xi(()=>{dt(!1),ce("title"),qi.fresh=!0,gi.open(2)},!0)}catch{fs(),me()}qi.wait=!1}}Jt("cars").onclick=()=>{Br(),a1(),xi(()=>dt(!0),!0)},Jt("shut").onclick=()=>xi(()=>dt(!1)),me();let ln={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},$t=()=>gi.S.on||c.paused||c.mode==="title"||c.stage==="end",tn=()=>{Vh(0),G0(!1,0),ou(0),lu(0),uu(0)},bn=_=>{_===!!c.paused||_&&(ps||gi.S.on||c.mode==="title"||c.stage==="end")||(c.paused=_,document.body.classList.toggle("paused",_),_?(tn(),Ut.l=Ut.r=0):(Nt.seen=!1,Nt.steer=Tt!=="pad",document.activeElement&&document.activeElement.blur()),Hr())};Jt("onward").onclick=()=>bn(!1),Jt("home3").onclick=()=>xi("title"),Jt("halt").onclick=()=>bn(!0),Jt("me3").onclick=Jt("me").onclick,addEventListener("keydown",_=>{if(Mp()){_.preventDefault();return}let G=ln[_.key];if(_.key==="Enter"&&!$t()&&!(document.activeElement&&document.activeElement.closest("button"))&&!_.repeat){_.preventDefault(),cn.press(!1)||ui("key");return}if(G){if(G[1]>0&&!$t()&&!_.repeat&&!(Ve.on&&Yt(Ve.y)>.3)&&dn(),_.preventDefault(),$t()){Tt="pad",_.repeat||wn(...G);return}!G[0]||Ve.on&&performance.now()-Ve.at<1500||(Ut.t=performance.now(),G[0]<0?Ut.l=1:Ut.r=1,_.repeat||cn.pick(G[0]))}});function wn(_,G){let $=document.activeElement,we=[...document.querySelectorAll("button")].filter(Ot=>Ot.offsetWidth&&getComputedStyle(Ot).visibility!=="hidden"),ge=Ot=>{let ei=Ot.getBoundingClientRect();return[ei.left+ei.width/2,ei.top+ei.height/2]};if(!we.includes($)){(qi.on?Y.find(ei=>ei.classList.contains("on")):gi.S.on?Jt("shelf").querySelector(".on")||Jt("shelf").firstChild:c.paused?Jt("onward"):c.stage==="end"?Jt("next"):_>0?Jt("collect"):Jt("drive")).focus({focusVisible:!0});return}let[Te,at]=ge($),Xe=null,pt=1e9;for(let Ot of we){if(Ot===$)continue;let[ei,Bi]=ge(Ot),Pi=(ei-Te)*_+(Bi-at)*G,xs=Yt((ei-Te)*G)+Yt((Bi-at)*_);if(Pi<8||xs>Pi*2.2)continue;let un=Pi*(xs<(_?$.offsetHeight:$.offsetWidth)*.4?.4:1)+xs*1.8;un<pt&&(pt=un,Xe=Ot)}Xe&&(Xe.focus({focusVisible:!0}),da())}let Ve={x:0,y:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0,lead:null,gone:0,t:0,last:0,kid:0,used:-99,hold:0,told:!1,boss:null,lost:0,drove:-99,two:!1,at:-1e9,pull:0},xn=()=>{let _=document.activeElement&&document.activeElement.closest("button");return _&&_.offsetWidth&&getComputedStyle(_).visibility!=="hidden"?_:null},Nn=!1,Un=()=>{let _=Tt==="pad"&&$t();if(_!==Nn&&(Nn=_,document.documentElement.classList.toggle("steer",_)),_&&!ps&&!xn()){let G=qi.on?Y.find($=>$.classList.contains("on")):gi.S.on?Jt("shelf").querySelector(".on")||Jt("shelf").firstChild:c.paused?Jt("onward"):c.stage==="end"?Jt("next"):Jt("drive");G&&G.focus({focusVisible:!0})}},pn=new Map,Wn=(_,G)=>G==null?void 0:_.find($=>$.i===G);function Ji(_,G){let $=_.n.mid||(_.n.mid={v:[0,0],at:[0,0],t:[0,0]});["x","y"].forEach((we,ge)=>{let Te=_[we];Yt(Te)>.3||Yt(Te-$.at[ge])>.03?($.at[ge]=Te,$.t[ge]=0):($.t[ge]+=G)>1.6&&($.v[ge]+=($.at[ge]-$.v[ge])*Ls(3,G));let at=$.v[ge];Yt(Te)<1&&(_[we]=kn((Te-at)/(1-at*Math.sign(Te-at)),-1,1))})}function ms(_,G){let $=Ve.t;for(let Te of pn.keys())Wn(_,Te)||pn.delete(Te);let we=(Te,at)=>{let Xe=pn.get(at.i);Xe.ghost=!0,Xe.was=at.i===Ve.lead?"lead":at.i===Fe.pad?"pal":"",Xe.was==="lead"?(Ve.lead=Te.i,Ve.used=$,Fe.pad===Te.i&&(Fe.pad=null)):Xe.was&&(Fe.pad=Te.i),Ve.lost++};for(let Te of _){let at=0;for(let pt of Te.q.axes)at=at*1.37+pt;for(let pt of Te.q.buttons)at=at*1.37+pt.value+(pt.pressed?1:0);let Xe=pn.get(Te.i);Xe||pn.set(Te.i,Xe={born:$,at:$,sum:at,ghost:!1,was:"",push:Te.push}),Te.n=Xe,Te.held=Te.push||Te.back||Yt(Te.x)>.5||Yt(Te.y)>.5,Te.fresh=Te.push&&!Xe.push,Xe.push=Te.push,at!==Xe.sum&&(Xe.sum=at,Xe.at=$,Xe.ghost&&Te.held&&(Xe.ghost=!1,Xe.was==="lead"?(Fe.pad===null&&(Fe.pad=Ve.lead),Ve.lead=Te.i):Xe.was==="pal"&&(Fe.pad=Te.i)))}let ge=_.filter(Te=>!Te.n.ghost);Fe.pad===null||Wn(ge,Fe.pad)?Ve.kid=$:$-Ve.kid>10&&(Fe.pad=null),G&&!Wn(ge,Ve.lead)&&!Wn(ge,Fe.pad)&&Ve.lead!==null&&Ve.gone>1&&(Ve.lead=Fe.pad=null,Fe.player=!1);for(let Te of ge){if(!Te.held||Te.n.ghost)continue;for(let Ot of ge)Ot!==Te&&!Ot.n.ghost&&Ot.held&&Ot.n.at<Te.n.born&&we(Te,Ot);if(!G||Ve.lead===null||Te.i===Ve.lead||Te.i===Fe.pad)continue;let at=Wn(ge,Ve.lead),Xe=Wn(ge,Fe.pad),pt=Ot=>Ot&&!Ot.n.ghost&&Ot.n.at<Te.n.born&&Ot.n.at>Te.n.born-25;at?Fe.pad!==null&&!Xe?Fe.pad=Te.i:(pt(at)||pt(Xe))&&($-Te.n.born<1.2?Te.n.soon=!0:we(Te,pt(at)?at:Xe)):(Fe.pad!==null||!Te.n.born)&&(Ve.lead=Te.i,Ve.used=$)}for(let Te of ge)Te.n.soon&&($-Te.n.born>1.2||Te.i===Ve.lead||Te.i===Fe.pad)&&(Te.n.soon=!1);return ge.filter(Te=>!Te.n.ghost)}function uo(_){if(Ve.t+=_,Un(),(Ve.wait-=_)>0)return;let G=[],$=c.mode!=="title"&&!gi.S.on,we=Ve.t-Ve.last;Ve.last=Ve.t;let ge=0,Te=0,at=!1,Xe=!1;try{for(let un of navigator.getGamepads?navigator.getGamepads():[])if(un&&un.connected&&un.axes.length>1&&un.buttons.length){let hi=yi=>!!(un.buttons[yi]&&un.buttons[yi].pressed),sr=(hi(15)?1:0)-(hi(14)?1:0)||un.axes[0],qo=(hi(13)?1:0)-(hi(12)?1:0)||un.axes[1];G.push({q:un,i:un.index,x:sr,y:qo,push:hi(0)||hi(1)||hi(2)||hi(3),back:hi(8)||hi(9)||hi(16)||hi(17)||hi(4)&&hi(5),menu:hi(8)||hi(9)||hi(16)||hi(17)})}G=ms(G,$);for(let un of G)Ji(un,we)}catch{G=[]}!!G.length!==Ve.on&&(Ve.on=!!G.length,document.documentElement.classList.toggle("pad",Ve.on),Ds(),c.mode==="title"&&Fe.fresh(Ve.on)),G.length>1!==Ve.two&&(Ve.two=G.length>1,document.documentElement.classList.toggle("duo",Ve.two)),Ve.lead!==null&&!Wn(G,Ve.lead)?(c.paused||(Ve.gone+=we),Ve.gone>1&&$&&!Ve.told&&Ve.t-Ve.used<25&&(bn(!0),c.paused&&(Ve.told=!0,Ve.lost++,Tt="pad")),Ve.gone>15&&(Ve.lead=Fe.pad=null,Fe.player=!1)):(Ve.gone=0,Ve.told=!1);for(let un of G){let hi=un.push||Yt(un.x)>.5||Yt(un.y)>.5;hi&&(Ve.at=performance.now()),($?Ve.lead===null&&($t()?un.push:hi)&&un.i!==Fe.pad:un.fresh)&&(Ve.lead=un.i),hi&&un.i===Ve.lead&&(Ve.used=Ve.t)}$t()||(Ve.boss=null);let pt=null,Ot=Wn(G,Ve.lead);for(let un of G){if($&&Ve.lead!==null&&un.i!==Ve.lead&&!($t()&&(!Ot||un.i===Ve.boss))){if(un.n.soon){Xe=Xe||un.menu;continue}(!pt||un.i===Fe.pad)&&(pt=un);continue}Yt(un.x)>Yt(ge)&&(ge=un.x),Yt(un.y)>Yt(Te)&&(Te=un.y),at=at||un.push,Xe=Xe||un.back}Ve.rx=Ve.ry=0;for(let un of G)if(un!==pt&&un.q.mapping==="standard"){let[,,hi=0,sr=0]=un.q.axes;Yt(hi)>Yt(Ve.rx)&&(Ve.rx=hi),Yt(sr)>Yt(Ve.ry)&&(Ve.ry=sr)}if(pt&&pt.menu&&!$t()?(Ve.hold+=we)>.8&&(bn(!0),c.paused&&(Ve.boss=pt.i,Ve.back=Xe=!0,Tt="pad")):Ve.hold=0,F_(pt),!G.length){Ve.wait=.5,Ve.x=Ve.y=0;return}Ve.y=Te;let ei=Tt==="pad";(at||Xe||Yt(ge)>.5||Yt(Te)>.5)&&(Tt="pad"),Ve.x=Yt(ge)<.18?0:(ge-.18*Math.sign(ge))/.82,Ve.x&&(Ve.drove=Ve.t);let Bi=Yt(Te)>Yt(ge)&&Yt(Te)>.6?Math.sign(Te):0,Pi=Bi?0:ge>.6?1:ge<-.6?-1:0,xs=(Pi||Bi)&&(Pi!==Ve.side||Bi!==Ve.tilt);if(xs?Ve.again=.45:(Pi||Bi)&&$t()&&(Ve.again-=_)<=0&&(Ve.again=.17,xs=!0),xs&&($t()?ei&&xn()&&wn(Pi,Bi):Pi&&c.stage!=="go"&&cn.pick(Pi)),Ve.side=Pi,Ve.tilt=Bi,Te>.5&&Te>Yt(ge)*.85&&!$t()){let un=Ve.pull;Ve.pull+=_,un<.13&&Ve.pull>=.13&&dn()}else Te<.35&&(Ve.pull=0);if(at&&!Ve.down)if(Br(),$t()){let un=xn();un&&Nn&&un.click()}else cn.press(!1)||ui("pad");Ve.down=at,Xe&&!Ve.back&&(qi.on?Jt("shut").click():gi.S.on?Jt("done").click():c.stage==="end"?xi("title"):bn(!c.paused)),Ve.back=Xe,Un()}let Bo=5,Ho=4,qr=!1,Vo=0;function F_(_){if(!_){Fe.x=Fe.y=0,Fe.wing=Fe.spring=!1,Vo=0;return}let[G,$]=[0,1].map(at=>{let Xe=at?_.y:_.x,pt=_.q.axes[at+2]||0,Ot=Yt(pt)>Yt(Xe)?pt:Xe;return Yt(Ot)<.18?0:kn(Ot*1.15,-1,1)}),we=0,ge=0;if(_.q.buttons.forEach((at,Xe)=>{Xe>11&&Xe<16||at&&(at.pressed||at.value>.4)&&(we|=1<<Xe,!(Vo&1<<Xe)&&(Xe!==Bo&&Xe!==Ho||Fe.h<.05&&!Fe.hops||Fe.swim>.5)&&(ge=1))}),Vo=we,c.paused||ps){Fe.x=Fe.y=0,Fe.wing=Fe.spring=!1;return}if(Fe.wing=!!(we&1<<Bo),Fe.spring=!!(we&1<<Ho),Fe.x=G,Fe.y=$,!ge&&!Fe.wing&&!Fe.spring&&Yt(G)<.5&&Yt($)<.5)return;Br(),Fe.pad=_.i;let Te=Fe.on;!Te&&c.stage!=="go"||(Fe.player=!0,Te?Fe.press=Ei(2,Fe.press+ge):(qr=!0,Wi(c.run+45),Fe.join()))}let Mp=()=>Ve.two&&c.mode!=="title"&&!gi.S.on&&performance.now()-Ve.at<1500;Jt("swap").onclick=()=>{let _=[...navigator.getGamepads()].filter($=>$&&$.connected&&$.index!==Ve.lead&&!(pn.get($.index)||{}).ghost),G=_.find($=>$.index===Fe.pad)||_[0];G&&(Fe.pad=Ve.lead,Ve.lead=G.index,Fe.on&&(Fe.player=!0)),bn(!1)},addEventListener("keyup",_=>{_.key==="ArrowLeft"&&(Ut.l=0),_.key==="ArrowRight"&&(Ut.r=0)}),addEventListener("contextmenu",_=>_.preventDefault());let uf=[720,810,900,990,1080],O_=[24,25,30,48,50,60,72,75,90,100,120,144,165],C1=+new URLSearchParams(location.search).get("q")||0,hf=!1,Wo={size:uf.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],away:0,rest(){this.n=this.t0=this.work=0,this.gaps.length=0,this.skip=2},fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,fc())},to(_){this.size=_,this.slow=this.sum=this.good=0,this.skip=1,fc()},tick(_,G=0){if(!this.t0){this.t0=this.last=_;return}if(_-this.last>400){!document.hidden&&c.mode!=="title"&&c.run>2&&this.away++,this.rest(),this.t0=this.last=_;return}this.gaps.push(_-this.last),this.last=_,this.work+=G,this.n++;let $=_-this.t0;if($<1e3)return;I1(),this.fps=this.n*1e3/$;let we=this.work/this.n,ge=this.gaps.sort((Xe,pt)=>Xe-pt),Te=1e3/ge[Gr(ge.length*.25)],at=O_.find(Xe=>Yt(Xe-Te)<Xe*.03);this.hz=at||Math.round(Te),this.n=0,this.t0=_,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!C1&&!hf&&this.judge(this.fps)),Jt("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${n.height}p \xB7 screen ${this.hz} \xB7 work ${we.toFixed(1)} \xB7 v${36}${this.sound?` \xB7 sound restarted ${this.sound}`:""}${Ve.lost?` \xB7 controller lost ${Ve.lost}`:""}${this.away?` \xB7 interrupted ${this.away}`:""}`},judge(_){this.hold--;let G=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let $=this.trial;if($.sum+=_,++$.n<2)return;this.trial=null,$.sum/2>$.before+2.5?(this.need=Ei(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=Ei(600,this.wait*4),this.to($.from))}else _<G*.9?(this.good=0,this.sum+=_,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(Pn(0,this.size-(this.size===uf.length-1?2:1))))):(this.slow=this.sum=0,_>G*.95&&++this.good>=this.need&&this.size<uf.length-1&&this.to(this.size+1))}};function fc(){let _=innerWidth/innerHeight,G=Math.round(innerHeight*(devicePixelRatio||1)),$=C1||Ei(hf?1440:uf[Wo.size],G);e.setSize(Math.round($*_),$,!1),i.aspect=_,i.fov=_<1.4?62:46,i.updateProjectionMatrix()}addEventListener("resize",fc),fc();let Xr=null;function I1(){let _=c.mode!=="title"&&!document.hidden;try{_&&!Xr&&navigator.wakeLock?(Xr="asked",navigator.wakeLock.request("screen").then(G=>{Xr=G,G.addEventListener("release",()=>{Xr=null}),c.mode==="title"&&G.release()},()=>{Xr="no"})):!_&&Xr&&Xr.release&&Xr.release()}catch{Xr="no"}}document.addEventListener("visibilitychange",()=>{Og(document.hidden),document.hidden?(Wo.away++,Xr==="no"&&(Xr=null)):I1(),Wo.rest()});let gi=C_({kit:v,near:{get:(_,G,$)=>(X||v).get(_,G,$)},blob:xe,ute:E,toys:mt,worn:Ye,recolour:ie,portrait:ut,ride:()=>He,photos:_=>ae(He,_),onCoins:()=>Ae(0),shadow:()=>{let _=Object.keys(Va).indexOf("ride");return He===Le?{map:m,half:Ha.ute,cell:[0,1,.25,-.25]}:He===Ne?{map:h,half:Va.ride,cell:[_%4/4,1-Gr(_/4)/2,.25,-.5]}:{map:He.shadow,half:He.c.shade,cell:[0,0,1,1]}},pose:(_,G,$)=>{let we={speed:0,steer:0,lean:0,up:0,brace:!1,shock:!1,party:$,look:null,dive:0,low:!1,fun:0};if(He!==Le){if(He===Ne){Ct.root.rotation.z=Ct.root.position.y=0,Ct.step(_,G,we);return}He.root.rotation.z=0;for(let ge of He.halves)ge.shell.rotation.set(0,0,0),ge.shell.position.y=(He.c.float||0)*(1+.35*en(G*2.3));He.move(_,G,we)}},onDone:()=>xi(()=>{let _=gi.S.hatWas,G=_t.looks[0];gi.close(),hf=!1,mr&&(mr.dispose(),mr=null),Wo.fresh(),fc(),C();let $=G.hat+G.dye;((c.mode==="title"||!c.lost)&&(c.hat==="mine"||!c.hat)||$!==_)&&(c.hat=d.mine?"mine":null,c.lost=!1,cn.skipShop()),Ce(c.count,!0),He!==Be(_t.car)&&be(Be(_t.car)),c.paused&&(dc(1e-4),tn()),Nt.seen=!1,Ut.l=Ut.r=0,Ip=performance.now(),me(),qi.fresh&&(qi.fresh=!1,c.party=1.6,c.fun=1.6)})}),mr=null,Ep=new St(new Ci(2,2),new $i({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));Ep.frustumCulled=!1,gi.paint=()=>{let _=n.width,G=n.height;mr?(mr.width!==_||mr.height!==G)&&mr.setSize(_,G):(mr=new Es(_,G,{samples:4,minFilter:wi,magFilter:wi}),e.properties.get(mr).__useRenderToTexture=!1),e.setRenderTarget(mr),e.render(gi.scene,gi.camera),e.setRenderTarget(null),Ep.material.uniforms.map.value=mr.texture,e.render(Ep,gi.camera)};let P1=gi.open;gi.open=_=>{gi.S.hatWas=_t.looks[0].hat+_t.looks[0].dye,tn(),T.clear(),Et.uHeave.value.set(0,0,0,0),Et.uHills.value.set(0,0),Et.uDusk.value.set(...U_),Et.uSunDir.value.copy(Cl),ct(),He!==Be(_t.car)&&be(Be(_t.car)),he.visible=de.visible=qe.shade.visible=!1,P1(_),hf=!0,Wo.fresh(),fc()};let cn=Zv({scene:t,M:f,geo:d,bigShadow:h,greenShadow:y,wildShadow:w,farmShadow:A,blob:xe,G:c,ptr:Nt,camera:i,act:$e}),L1=new Dn,z_=new ti,ff=new ti,Tp=new ls,Go=pr(),D1=pr(),Ta=pr(),Ss=pr(),B_=pr(0,-1,0),ir=pr(),N1=pr(),U1=pr(),gn=pr(),ol=(_,G,$,we,ge,Te,at,Xe,pt=0,Ot=0,ei=0)=>{_.setMatrixAt(G,L1.compose(Go.set($,we,ge),z_.setFromEuler(Tp.set(pt,Ot,ei)),D1.set(Te,at,Xe)))},qs=_=>(_=kn(_,0,1),_*_*(3-2*_)),H_=_=>{let G=kn((_-.6)/.2,0,1),$=en(G*Ri);return{along:qs(_/.46),y:_<.3?5.7*en(_/.3*Ri/2):_<.6?Yn(5.7,2.3,((_-.3)/.3)**2):_<.8?2.3+.1*en(G*38)*$:Yn(2.3,-5.2,((_-.8)/.2)**2),pitch:_<.14?.5*qs(_/.14):Yn(.5,-Ri/2,qs((_-.14)/.38)),roll:.13*en(G*32)*$}},Su=_=>{let G=($,we,ge)=>_>$-we&&_<$+ge;return _>di-62||G(le(),24,4)||c.place===3&&(G(vs,28,14)||$a.some($=>$.lane===xt.lane&&G($.at,38,10)))||c.lost&&ec(c).some($=>G($.at,34,6))},Mu=()=>!!_t.robot&&!H&&!re.up&&re.wind>=1&&c.mode!=="title"&&c.stage==="go"&&!(c.turn>0)&&!cn.cutting&&!cn.tied&&!c.fly&&c.y<.3&&c.run>6&&[0,15,30,45].every(_=>!Su(c.run+_*c.f));function df(_=1.25){Oe(!0),Object.assign(re,{to:1,k:0,rate:_,wind:0,left:c.mode==="collect"?8:14,clicks:0}),c.stage==="go"&&(c.vy=2.8,c.y=Pn(c.y,.01)),Q0(!0),$e.count("robot"),_e.visible&&($e.wool(!1),$e.puffs(E.position,12)),E.getWorldPosition(gn),$e.burst(gn.setY(gn.y+1.4).clone(),22,6)}let pf=(_=.95)=>{re.to&&(re.to=0,re.rate=_,Q0(!1))},V_=()=>c.place===2?Tg.some(_=>{let G=Yt(_-c.s)%mn;return Ei(G,mn-G)<17}):c.place===3&&xt.lane===1&&Yt(Vi.at-c.run)<24,Ap=_=>{c.y>.02||(c.vy=V_()?Ei(_,4.6):_,c.y=.01,_s(),$e.count("bound"))};function W_(){Pe.land(1),re.quake=1,n1(),$e.puffs(gn.set(yn(c.s)+c.o,0,-c.s-.5),12);for(let _ of bt)!_.gone&&_.fly<0&&_.pay<0&&_.drop>=1&&En(_)&&!ci(_)&&At(_)>-7&&At(_)<13&&W(_,!0)}let si={t:0,k:0,cool:0,auto:0,due:0},k1=()=>mt.lit&&!re.up&&c.mode!=="title"&&c.stage==="go"&&!c.paused&&!(c.turn>0)&&!c.wet&&!(c.slowT>0)&&!(c.bump>0)&&!cn.cutting&&!cn.tied&&!(c.fly&&c.fly.on)&&c.run<di-80&&!(c.lost&&ec(c).some(_=>_.at-c.run>-4&&_.at-c.run<45));function Eu(_){return si.t>0||si.cool>0||!k1()?!1:(si.t=_?5:3,si.cool=si.t+2.5,si.auto=si.t+11,si.due=0,Vh(si.t),_&&($e.party(2),ma()),c.vy=Pn(c.vy,2.2),c.y=Pn(c.y,.01),$e.count("boost"),!0)}function G_(_){si.cool=Pn(0,si.cool-_),si.auto=Pn(0,si.auto-_),si.t>0&&(si.t-=_)>0&&!k1()&&(si.t=0,Vh(0)),si.due>0&&(si.due-=_)<3?Eu(!0):!si.t&&!si.due&&!si.auto&&!c.gift&&mt.lit&&[0,15,30,45].every(G=>!Su(c.run+G*c.f)&&!cn.busy(c.run+G*c.f,xt.lane))&&Eu(!1),si.k+=((si.t>0?1:0)-si.k)*Ls(si.t>0?5:2.2,_),si.k<.002&&(si.k=0),mt.boost=si.k}function F1(){return re.up?(re.to&&re.k>.85&&!(c.turn>0)&&Ap(9.4),!0):Mu()?(df(),_t.robot<2&&(_t.robot=2,Io()),!0):Eu()?!0:(re.wiggle=.5,!1)}function q_(_){if(re.show>=0)$_(_);else if(re.up){let G=tc(c).find($=>($.at-c.run)*c.f>-12&&($.at-c.run)*c.f<44);if(re.to&&re.k>=1&&(re.left-=_,re.left<=0&&c.y<=0&&!G&&!(c.turn>0)&&pf()),re.to&&(Su(c.run)||c.stage!=="go")&&pf(.8),re.to&&re.k>.9&&c.y<=0&&!(c.turn>0)){let $=G?(G.at-c.run)*c.f:99;if($<12.5&&$>-9.5){let we=($+12.5)/15.5;$<9&&(au(),$e.puffs(gn.set(yn(c.s)+c.o,0,-c.s),6)),Ap(Pn(5,8.5*we)),re.dash=we,c.speed=Pn(c.speed,15.5),$e.count("river")}else c.place===1&&oa.some(we=>(we.at-c.run)*c.f<6.5&&(we.at-c.run)*c.f>2)&&Ap(9.4)}}else if(_t.robot&&c.mode!=="title"&&!H&&c.stage==="go"){if(re.wind<1&&c.speed>1){let G=Gr(re.wind*12);re.wind=Ei(1,re.wind+_/(c.mode==="collect"?20:9)),Gr(re.wind*12)>G&&(re.turnTo=(re.turnTo||0)-Ri/3),re.wind>=1&&(ru(7),it.getWorldPosition(gn),$e.burst(gn.clone(),8,3))}if(c.mode==="collect"&&(re.think=(re.think||0)-_)<=0){re.think=.4;let G=tc(c)[1],$=G?G.at-c.run:0;c.f>0&&Mu()&&($>44&&$<58||!($>-10&&$<260)&&[0,12,24,36,48,60,72].every(we=>!Su(c.run+we)&&!cn.busy(c.run+we,xt.lane)))&&df()}}re.up&&(re.k=kn(re.k+(re.to?_:-_)/re.rate,0,1),!re.to&&re.k<=0&&Oe(!1)),re.fiveT=Pn(0,re.fiveT-_),re.wiggle=Pn(0,re.wiggle-_),it.visible=!!_t.robot&&!Z.visible&&!re.up,re.spin+=((re.turnTo||0)-re.spin)*Ls(14,_),re.up&&re.to&&re.show<0&&(re.turnTo=(re.turnTo||0)+_*2.4),it.rotation.z=re.spin+.4*re.wiggle*en(c.time*40)}function X_(_,G,$,we){if(!re.up)return;let ge=cn.friend,Te=0;ge&&(Te=kn(cc(-(ge.x-E.position.x),-(ge.z-E.position.z)),-1,1)),Pe.step(_,G,{k:re.k,speed:we>=0?0:c.speed,steer:c.steer,lean:c.lean,up:$,party:c.party>0&&(c.stage!=="go"||c.speed<1),five:re.fiveT>0?re.five:0,face:re.face,look:Te,spin:re.spin,roll:c.wheel,still:c.speed<.6})&&(re.foot=!re.foot,i1(re.foot))}let al=2.5,Rp=4.3,Cp=6.3,Y_=9.2;function $_(_){let G=re.show;re.show+=_;let $=re.show,we=pt=>G<pt&&$>=pt,ge=di-c.run,Te=yn(c.s+ge),at=-(c.s+ge),Xe=Os(Te,at);if(H){Z.visible=$>.4&&$<3.4;let pt=qs(($-.4)/.9),Ot=qs(($-1.7)/1);$e.mateHead(gn),Z.position.set(Yn(Te,gn.x,Ot),Yn(Xe+Yn(1.6,5.8,pt),gn.y+2.4,Ot),Yn(at,gn.z,Ot)),Z.rotation.set(0,$*5,0),Z.scale.setScalar(1.5*pt),we(.45)&&qh(),we(3.4)&&($e.burst(Z.position.clone(),40,8),Po(),$e.party(3),re.show=-1);return}if(Z.visible=$>.4&&$<al,Z.visible){let pt=qs(($-.4)/.8),Ot=qs(($-1.3)/(al-1.3)),ei=Ot*Ot;it.getWorldPosition(gn),Z.position.set(Yn(Te,gn.x,Ot)+2.6*en(Ot*Ri),Yn(Xe+Yn(1.6,5.4,pt),gn.y,ei)+1.8*en(Ot*Ri),Yn(at,gn.z+1.4*en(Ot*Ri),Ot)),Z.rotation.set(0,(1-Ot)*$*6,0),Z.scale.setScalar(Yn(2.1*pt+.01,cp,ei))}we(.45)&&qh(),we(al)&&(fs(),Hr(),re.turnTo=re.spin=0,c.vy=1.6,c.y=Pn(c.y,.01),it.getWorldPosition(gn),$e.burst(gn.clone(),14,4));for(let pt=0;pt<6;pt++)we(al+.25+pt*.27)&&(e1(pt),re.turnTo-=Ri*.72,re.quake=.3+pt*.08);if($>al&&$<Rp&&!re.up?Tu=.05*(($-al)/(Rp-al)):Tu=0,we(Rp)&&(df(1.9),re.turnTo=0),we(Cp-.4)){let pt=i.position.x-E.position.x,Ot=i.position.z-E.position.z;re.face=cc(-pt,-Ot)+c.yaw}we(Cp)&&(t1(),re.quake=.5),we(Cp+.55)&&($e.party(1e3),Po(),E.getWorldPosition(gn),$e.burst(gn.setY(gn.y+5).clone(),40,8))}let Tu=0,gs={up:0,wait:0,dug:-99,fun:0,at:new fe};function J_(_,G,$){let we=0,ge=0;if($)if(Nt.seen&&Nt.steer!==!1)we=kn((Yt(Nt.y)<.1?0:Nt.y-.1*Math.sign(Nt.y))/.42,-1,1);else{let Te=kn((-Ve.y-.25)/.6,0,1),at=Yt(Ve.ry||0)>.15?-Ve.ry:0;we=Yt(at)>Te?kn(at*1.1,-1,1):Te,ge=Yt(Ve.rx||0)>.15?Ve.rx:0,!we&&!ge&&c.run>4&&c.run<30&&(we=.9*en((c.run-4)/26*2*Ri))}else c.mode==="collect"&&(we=.35*en(G*.7));return we=Ei(we,cn.headroom()),gs.wait-=_,$&&Yt(we-gs.up)>.45&&gs.wait<0&&(Vg(we>gs.up),gs.up=we,gs.wait=.45),{lift:we,swing:ge}}function Z_(_){He.bucket.updateWorldMatrix(!0,!1),gs.at.set(0,-.36,0).applyMatrix4(He.bucket.matrixWorld),_&&(c.scoop=gs.at);let G=gs.fun>1.08&&c.fun<=1.08;gs.fun=c.fun,!(!G||c.stage!=="go"||c.wet)&&(Hg(),$e.puffs(gn.set(gs.at.x,0,gs.at.z),6),$e.count("scoop"),gs.dug>c.run&&(gs.dug=-99),c.run-gs.dug>45&&(c.tally.dig||0)<6&&(gs.dug=c.run,$e.count("dig"),$e.treat(gn.set(gs.at.x,.3,gs.at.z),1+(c.tally.dig%3===0)),pa()))}let O1=(_,G,$,we)=>{let ge=c.scoop;return!!ge&&uc(G-ge.x,($-ge.y)*.9,we-ge.z)<(ci(_)?1.8:1.3)};function dc(_){c.time+=_,Et.uTime.value=c.time,uo(_),q_(_);let G=c.mode!=="title",$=c.mode==="drive"||c.mode==="both",we=cn.leap(),ge=c.mode==="drive"?13:c.mode==="both"?10:c.mode==="collect"?8.5:8;c.slowT=Pn(0,c.slowT-_),c.shock=Pn(0,c.shock-_),G_(_),ge*=1+(c.mode==="collect"?.3:.5)*si.k,c.wet&&!re.up&&(ge=Ei(ge,8.5)),c.slowT>0&&(ge=Ei(ge,c.slowV));let Te=ge;G&&(ge=cn.speed(ge)),re.dash>0&&(re.dash-=_,ge=Pn(ge,15.5));let at=c.turn>0;at&&(ge=Ei(ge,4.2)),c.speed+=(ge-c.speed)*Ls(c.slowT>0||ge<Te?7:si.t>0?3:1.7,_),ge===0&&c.speed<.05&&(c.speed=0),c.bump>0&&(c.speed=0,c.bump=c.bump<.6?0:c.bump*hc(-4.6*_),c.bump||(c.nose=0)),we>=0&&(c.speed=0);let Xe=we>=0?H_(we):null;Xe?c.from||(c.from={o:c.o,run:c.run}):c.from=null,Xe&&(c.vo=0,c.o=Yn(c.from.o,0,Xe.along));let pt=1.2*en(c.time*.5),Ot=null;$&&((Ut.l||Ut.r)&&Ve.on&&performance.now()-(Ut.t||0)>1300&&(Ut.l=Ut.r=0),(Ut.l||Ut.r)&&c.stage==="go"&&(Nt.x=kn(Nt.x+(Ut.r-Ut.l)*_*1.4,-.75,.75),Nt.seen=Nt.steer=!0),Ve.x?(Ot=c.f*Math.sign(Ve.x)*Math.pow(Yt(Ve.x),1.4),pt=c.o+Ot*3,Nt.steer=!1):Nt.seen&&Nt.steer!==!1?pt=c.f*Nt.x*i.aspect*.4245*10.5/(1-Rt):(pt=Ve.on?c.o:0,Ve.on&&(Ot=0)),pt=kn(pt,-cn.edge(-1),cn.edge(1)));let ei=pt;G&&(pt=cn.drift(pt));let Bi=$&&c.stage==="go"&&pt===ei,Pi=G&&Bi&&He.c.loose||0,xs=Math.sign(c.vo),un=G&&Bi?Pn(T.slip,Pi):0,hi=xs&&c.o*xs>cn.edge(xs)-.6?1:(1-.62*un-.08*Pi)*(c.bang>.4?.35:1),sr;if(Bi&&Ot!==null){let ne=kn(Ot*6.5,(-cn.edge(-1)-c.o)*3,(cn.edge(1)-c.o)*3);sr=(ne-c.vo)*(Yt(ne)<Yt(c.vo)?8:5)*hi,c.skid=ne-c.vo}else{let ne=Bi?4.4:$&&c.stage==="go"?6.5:2.4,rn=(pt-c.o)*ne/2;sr=((Bi?kn(rn,-7.5,7.5):rn)-c.vo)*2*ne*hi,c.skid=kn(rn,-7.5,7.5)-c.vo}let qo=c.f;at&&(c.turn=Pn(0,c.turn-_),c.spin=c.from0+c.swing*Ri*qs(1-c.turn/Hn),qo=Ps(c.spin),c.f=qo<0?-1:1,sr=0,c.skid=0,c.vo=-en(c.spin)*c.speed,pt=c.o,!c.turn&&Yt(c.spin)>4&&(c.look-=c.spin,c.spin=0)),c.asked>0&&(c.asked-=_,Fn()),c.look+=(c.spin-c.look)*Ls(at?3.2:4.5,_),c.back=G&&Ps(c.look)<0,c.f<0&&!at&&(c.run<14||!bt.some(ne=>!ne.gone&&En(ne)&&At(ne)>-3&&At(ne)<170)&&!((c.roam-=_)>0))?(c.done1=(c.done1||0)+_)>.35&&(c.done1=0,sn()):c.done1=0,Pi?(c.slew+=(62*(kn(c.skid*c.f*.125,-.75,.75)-c.drift)-6.5*c.slew)*_,c.drift+=c.slew*_,c.squeal-=_,Yt(c.drift)>.34&&c.speed>5&&c.y<.05&&c.squeal<0&&(c.squeal=.09,gn.set(yn(c.s)+c.o+1.6*en(c.drift),.1,-c.s+1.7*c.f),$e.puffs(gn,1),c.time>(c.squeak||0)&&(c.squeak=c.time+1.7,Jg()))):(c.slew=0,c.drift+=(kn(c.skid*c.f*.055,-.26,.26)*un-c.drift)*Ls(6,_)),c.bang=Pn(0,c.bang-_),c.vo=kn(c.vo+sr*_,-11,11),c.stage==="go"||we>=0?c.o+=c.vo*_:c.vo=0;{let ne=(c.speed*qo-c.bump*c.f)*_;c.s+=ne,c.run+=ne}let yi=c.s>mn?1:c.s<0?-1:0;if(yi){let ne=yi*mn;c.s-=ne,G||(c.run-=ne);for(let rn of bt)rn.from&&(rn.from.z+=ne),rn.to&&(rn.to.z+=ne);for(let rn of[Dt,Vt,Ft])for(let Xn of rn)Xn.z+=ne;cn.shift(ne)}pi(_),(c.y>0||c.vy>0)&&(c.vy-=17*_,c.y+=c.vy*_,c.y<=0&&(c.y=0,re.up&&c.vy<-5?(c.vy=0,W_()):c.vy<-2.4?(c.vy*=-.38,c.y=.01,fs(),Yt(c.o)<Kn&&!c.wet&&$e.puffs(gn.set(yn(c.s)+c.o,0,-c.s+1),5)):c.vy=0));let Au=Bs(c.s),ho=yn(c.s)+c.o,fo=-c.s,j_=cc(Au*Pn(c.speed,1)+(at?0:c.f*c.vo),Pn(c.speed,1));c.yaw+=(j_-c.yaw)*Ls(16,_),c.steer+=((at?-.55*c.swing:kn(c.f*(pt-c.o)*.16+(Bs(c.s+6*c.f)-Au)*1.2,-.55,.55))-c.steer)*Ls(18,_),c.lean+=((at?.08*c.swing*en(Ri*c.turn/Hn):kn(-sr*c.f*.0016,-.09,.09))-c.lean)*Ls(9,_);let G1=Yt(c.o)<Kn-.6,Pp=G1?.012:.03,$n=c.time;cn.lead(_,$n);let rs=Xe?null:c.fly,Ru=Xe?Xe.y+c.high*Xe.along:c.y+(rs?rs.y+(rs.z?Os(ho,fo)-Os(ho,fo+rs.z):0):0),mf=Xe?fo-Xe.along*(di-1.5-c.from.run):fo+(rs?rs.z:0),gf=Xe?Yn(ho,yn(c.s+di-c.run),Xe.along):ho;E.visible=we<1,c.whirl=Pn(0,c.whirl-_);let ll=(c.spin-c.yaw-c.drift+4*Ri*(c.whirl>0?qs(1-c.whirl/1.5):0)+(c.bang>0?c.bangWay*2*Ri*(1-(c.bang/1.25)**2.2):0))*(Xe?1-Xe.along:1);c.facing=ll,ee(gf,mf,ll,Xe?1-Xe.along:rs&&rs.on?0:1,_),E.position.set(gf,Ru+I.y,mf),Xe?E.rotation.set(Xe.pitch,ll,Xe.roll,"YXZ"):(c.tilt+=((c.y>.02?c.nose:0)-c.tilt)*Ls(11,_),E.rotation.set(kn(c.vy*.02,-.12,.12)+c.tilt+(c.tall||He.c.walks?0:I.pitch),ll,c.tall||He.c.walks?0:I.roll,"YXZ")),q(rs),j.position.set(gf-In[0]*Ru*.6,.055,mf-In[2]*Ru*.6),j.rotation.y=he.rotation.y=qe.shade.rotation.y=ll-(Ps(c.spin)<0?Ri:0),he.position.copy(j.position),qe.shade.position.copy(j.position),qe.shade.visible=we<.36&&!!He.shadow&&!(rs&&rs.on),de.position.copy(j.position),de.rotation.y=he.rotation.y+re.face,de.visible=we<.36&&re.k>.4,de.scale.setScalar(kn(re.k*1.4-.4,.1,1)),j.visible=we<.36&&!H&&re.k<=.4&&!(rs&&rs.on),he.visible=we<.36&&He===Ne&&!(rs&&rs.on),_e.t<1.5&&He.fleece&&(_e.t+=_,He.fleece.scale.setScalar(Pn(.4,1-hc(-_e.t*5)*Ps(_e.t*16)*.5)));let Lp=Ei(1,c.speed/6),Q_=Pp*(en($n*21)+en($n*33.7))*Lp+.006*en($n*40)+.012,{c:cl}=He,e2=cl.walks||cl.float!==void 0;for(let ne of He.halves)e2?(ne.shell.rotation.set(0,0,cl.bank?0:-c.lean*1.2),ne.shell.position.y=(cl.float||0)*(1+.35*en($n*2.3))*(Xe?1-Xe.along:1)):(ne.shell.rotation.set(Pp*.35*en($n*17)*Lp,0,-c.lean*(cl.bank?0:1)+Pp*.4*en($n*13.3)*Lp),ne.shell.position.y=Q_+.9*Yt(ne.shell.rotation.z)+1.7*Yt(ne.shell.rotation.x));if(cl.bank&&(He.root.rotation.z=c.lean*cl.bank*(Xe?1-Xe.along:1)),Tu)for(let ne of P)ne.shell.rotation.z+=Tu*en($n*47);if(He.halves.length>1){let[ne,rn]=He.halves;ne.g.position.z=-c.gap,rn.g.position.z=c.gap*.85,ne.g.rotation.x=kn(c.gap,-.2,1.3)*.14,rn.g.rotation.x=-kn(c.gap,-.2,1.3)*.12,He.part&&He.part(c.gap>.01)}if(E.scale.z=c.gap<0?1+c.gap:1,c.wheel-=c.speed*_/.52,He.wheels.forEach((ne,rn)=>{ne.w.rotation.x=c.wheel*.52/(ne.r||.52),ne.hub.rotation.y=(H?ne.steers:rn<2)?-c.steer:0}),c.fun=Pn(0,(c.fun||0)-_),H){let ne=cn.friend,rn=null;if(ne){let Xi=cc(-(ne.x-gf),-(ne.z-mf));rn=kn(cc(en(Xi-ll),Ps(Xi-ll)),-1.25,1.25)}let Xn={speed:c.speed,steer:c.steer,lean:c.lean,up:Ru-(rs?rs.y:0),brace:!!(rs&&rs.on),shock:c.shock>0,party:c.party>0,look:rn,dive:Xe?Xe.along:0,low:!G,fun:c.fun,slide:Yt(c.drift)+(c.bang>0?1:0),...He.bucket?J_(_,$n,$&&c.stage==="go"&&!Xe):null};He===Ne&&(Ct.root.rotation.z=-c.lean*1.2,Ct.root.position.y=Xe?-.9*Xe.along:0),(He===Ne?Ct.step(_,$n,Xn):He.move(_,$n,Xn))&&G&&(He===Ne?Wg:o1)(c.foot=!c.foot),c.scoop=null,He.bucket&&G&&!Xe&&Z_($&&c.stage==="go")}re.up||mt.step(_,$n,c.speed,c.steer,kn(-c.face,-1.2,1.2)),X_(_,$n,Xe?0:Ru,we),De(_,$n),c.tip>0&&(c.tip-=_)<=0&&(Jt("tip").className="");let pc=c.grab>0&&c.target?c.target:null,q1=1e9;if(!pc&&G)for(let ne of bt){let rn=At(ne);!ne.gone&&!ne.low&&En(ne)&&ne.fly<0&&ne.pay<0&&ne.drop>=1&&rn>-2&&rn<26&&rn<q1&&(q1=rn,pc=ne)}c.grab=Pn(0,c.grab-_),c.party=Pn(0,c.party-_),E.updateMatrixWorld();let mc=.35*en($n*.6),xf=0,Cu=0,t2=0;if(pc){let ne=Ht(pc);Ss.set(fn(pc),pc.y,-ne),ye.worldToLocal(Ss),mc=kn(cc(Ss.x,-Ss.z+1.5)*1.15,-1.7,1.7),Cu=kn(1-(uc(Ss.x,Ss.z)-3)/14,.25,1),xf=kn((Ss.y-1)*.12,0,.5)}c.mode==="title"&&(mc=en($n*.7)*.5),cn.lookAtStall?(mc=1.25,xf=.15,Cu=0):(c.stage==="chest"||c.stage==="open"||c.stage==="end")&&(mc=0,Cu=0),c.party>0&&(mc=c.party>.5?Ri-.35:0),N(c.stage==="shop"),c.hat!==Me&&(Me=c.hat,ue.setHat(c.hat?d[c.hat]:null,c.hat==="mine"?(cr[_t.looks[0].hat]||{}).over:Rv(c.hat).over,c.hat==="mine"?(cr[_t.looks[0].hat]||{}).m:c.hat)),ue.sway($n,c.speed*.5),wt.head.rotation.y=kn(-c.steer*.7,-.4,.4),c.face+=(mc-c.face)*Ls(c.party?7:8,_),te.rotation.y=-c.face,Ge.rotation.set(-xf*.6,0,.05*en($n*3)),ue.legs.rotation.y=-c.face*.75;let X1=0,ul=0;Ee.t>=0&&(Ee.t+=_,ul=Ei(1,Ee.t/Ee.long),X1=(an+.9*(Ee.long-Wt))*(1-Math.pow(Yt(2*ul-1),2+2.4*(Ee.long-Wt))),ul>=1&&(Ee.t=-1,Ee.land=0,fs())),Ee.land+=_,(c.party>0||c.stage!=="go")&&(Ee.land=9);let Dp=Ee.t>=0&&Ee.kind===1?-2*Ri*qs((ul-.12)/.72):0,n2=Ee.t>=0&&Ee.kind===2?2*Ri*qs((ul-.08)/.8):0,Y1=Ee.t>=0&&Ee.kind===3?en(ul*Ri):0,Np=Ee.t>=0?-.1*en(Ei(1,ul*3)*Ri)-.2*Y1:Ee.land<.6?.2*hc(-Ee.land*7)*Ps(Ee.land*22):0;ye.rotation.set(Dp,n2,.35*Y1*en($n*20)),ye.scale.set(1+Np*.5,1-Np,1+Np*.5),ye.position.x=Q[0],ye.position.z=Q[2]-1*en(Dp),ye.position.y=Q[1]+X1+1*(1-Ps(Dp))+(c.party>0&&Ee.t<0?Yt(en($n*9))*.28:0)+(H||re.up?0:Pn(0,O.position.y));let yf=c.grab>0;Qe.forEach((ne,rn)=>{let Xn=rn?1:-1,Xi=rn===1;t2=Xi,c.shock>0?Ss.set(Xn*(.35+.1*en($n*30)),1,-.1):Ee.t>=0?Ss.set(Xn*(Ee.kind===0?1.1:Ee.kind===3?.25:.45),Ee.kind===3?.2:1,Ee.kind===3?-.9:-.1):c.brace?Ss.set(Xn*.16,1,.02):c.five===Xn?Ss.set(Xn*.95,.85+.12*en($n*9),-.35):c.hold&&Xi?Ss.set(.42+.22*en($n*9),1,-.25):c.party>0?Ss.set(Xn*(.55+.25*en($n*16)),1,.1):c.mode==="title"&&Xi?Ss.set(.75+.35*en($n*7),1,-.2):Xi&&(Cu>0||yf)?Ss.set(.25,Yn(-.1,.75,yf?1:Cu)+xf,yf?-1.1:-.75):Ss.set(Xn*.85,-.75+.08*en($n*5),.15),ff.setFromUnitVectors(B_,Ss.normalize()),ne.quaternion.slerp(ff,Ls(yf?26:9,_))}),Qe[1].updateWorldMatrix(!0,!1),Ta.set(0,-.55,0).applyMatrix4(Qe[1].matrixWorld),Fe.step(_,$n);let $1=(ne,rn,Xn,Xi,Aa,Fi)=>{ne.drop=1,W(ne,!0,1),!(ne.fly<0)&&(gn.set(rn,Xn,Xi),Fe.hatch>=-.9?(ne.fly=-1,ne.dur=0,Re(ne,gn)):Fe.bite(ne,gn,ne.big,Tp.set(0,Aa,Fi)))};vt=c.mode==="collect"&&Nt.seen&&c.stage==="go"?lt():null;let Iu=c.camYaw-c.look,i2=at||Yt(c.spin-c.look)>.3,Up=[0,0,0,0,0,0],Lr=0,kp=0,J1=0;if(bt.forEach(ne=>{if(ne.gone)return;let rn=At(ne);if(ne.fly<0&&ne.pay<0&&ne.drop>=1&&(rn>95||rn<(i2?-95:-12)))return;let Xn=Ht(ne),Xi=.22*en(ne.i*2.3),Aa=1+.045*en(ne.i*3.7),Fi=fn(ne),ys=ne.y+(ci(ne)?3.4*qs(re.k):0)+.12*en($n*2.6+ne.i),Ms=-Xn,Li=1,Ra=.55*en($n*2.1+ne.i*.8);if(ne.pay>=0){ne.wait-=_,ne.wait<0&&(ne.pay+=_/.55);let os=Ei(1,ne.pay);Fi=Yn(ne.from.x,ne.to.x,os),ys=Yn(ne.from.y,ne.to.y,os)+en(os*Ri)*1.6,Ms=Yn(ne.from.z,ne.to.z,os),Li=ne.pay>0?.75:0,Ra=os*10,ne.pay>=1&&(ne.pay=-1,ne.gone=!0,Li=0)}else if(ne.drop<1){ne.wait-=_,ne.wait<0&&(ne.drop=Ei(1,ne.drop+_/.75));let os=ne.drop;Fi=Yn(ne.from.x,Fi,os),Ms=Yn(ne.from.z,Ms,os),ys=Yn(ne.from.y,ne.y,os)+en(os*Ri)*3,Li=ne.wait<0?Ei(1,os*8):0,Ra=os*12,os>.12&&os<1&&Fe.takes(ne,Fi,-Ms,ys)&&$1(ne,Fi,ys,Ms,Ra-Iu,Xi)}else if(ne.fly<0){let os=Ee.t>=0&&c.stage==="go",Xo=Yt(Fi-ho);if(Fe.takes(ne,Fi,Xn,ys)?$1(ne,Fi,ys,Ms,Ra-Iu,Xi):ne.low||((ci(ne)?os&&Yt(rn)<3.2&&Xo<4.2||O1(ne,Fi,ys,Ms):$&&c.stage==="go"&&Yt(rn-.6)<2.3&&Xo<2.7+1.3*re.k||O1(ne,Fi,ys,Ms))?W(ne,!0):os&&c.mode==="collect"&&!ci(ne)&&En(ne)&&!Ee.got&&rn>-3&&rn<10&&(Ee.got=!0,W(ne))),ne.gone)return;ne.fly<0&&(ne.big+=((ne===vt?1.4:c.mode==="collect"?1.12:1)-ne.big)*Ls(14,_)),Li=c.mode==="title"?0:ne.big*kn((95-Yt(rn))/15,0,1)}if(ne.gone)return;if(ne.fly>=0&&ne.by){if(ne.fly+=_/ne.dur,Li=Fe.gulp(ne,Ei(1,ne.fly),gn,ff),Fi=gn.x,ys=gn.y,Ms=gn.z,ne.fly>=1){ne.fly=-1,ne.dur=0,Fe.ate(),Re(ne,Fe.lips(gn));return}}else if(ne.fly>=0){let os=ne.from.distanceTo(Ta);ne.dur=ne.dur&&ne.fly>0?ne.dur:kn(os*.018,.2,.5),ne.fly+=_/ne.dur;let Xo=Ei(1,ne.fly),Sf=Xo*Xo*(3-2*Xo);Fi=Yn(ne.from.x,Ta.x,Sf),ys=Yn(ne.from.y,Ta.y+.35,Sf)+en(Xo*Ri)*.8,Ms=Yn(ne.from.z,Ta.z,Sf),Li=Yn(ne.big,.55,Sf),Ra=Xo*9,ys=Fe.over(Fi,ys,Ms,Li,Xo),c.grab=Pn(c.grab,.1),c.target=ne,ne.fly>=1&&(ne.fly=-1,ne.dur=0,Re(ne,Ta),Li=0)}if(rn<0&&Li>0&&(Li*=kn((uc(i.position.x-Fi,i.position.y-ys,i.position.z-Ms)-1.6)/3,0,1)),Li<.01||ne.gone||Lr>=tt)return;let h2=Lr++,Vp=ne.i%3+(Yt(rn)>24?3:0);ne.kind==="loon"?Up[Vp]<6&&ol(on[Vp],Up[Vp]++,Fi,ys,Ms,Li,Li,Li,.05*en($n*1.7+ne.i),Ra*.6-Iu,.1*en($n*1.3+ne.i*2)):ne.fly>=0&&ne.by?jt.setMatrixAt(kp++,L1.compose(Go.set(Fi,ys,Ms),ff,D1.set(Li,Li*Aa,Li))):ne.fly<0&&Yt(rn)>24?ol(je,J1++,Fi,ys,Ms,Li,Li*Aa,Li,0,-Iu+Ra,Xi):ol(jt,kp++,Fi,ys,Ms,Li,Li*Aa,Li,0,-Iu+Ra,Xi);let tx=ys/In[1];ol(Ue,h2,Fi-In[0]*tx,0,Ms-In[2]*tx,1.5*Li,1,1.15*Li)}),on.forEach((ne,rn)=>{ne.count=Up[rn],ne.instanceMatrix.needsUpdate=!0}),Ue.count=Lr,jt.count=kp,je.count=J1,je.instanceMatrix.needsUpdate=jt.instanceMatrix.needsUpdate=Ue.instanceMatrix.needsUpdate=!0,c.puffT-=_,c.puffT<=0&&T.wet>.35&&!c.wet&&c.speed>3&&c.y<.1&&we<0){c.puffT=.11-.07*Ei(1,Yt(c.drift)*4),c.side=!c.side;let ne=c.side?1:-1;$e.drops(gn.set(ho+ne*1,.12,fo+1.7*c.f),1,.9,!0)}if(c.puffT<=0&&G1&&!c.wet&&c.speed>1&&c.y<.1&&we<0){c.puffT=(at?.14:.34)/c.speed,c.side=!c.side;let ne=Dt.find(rn=>rn.t>=rn.life);if(ne){let rn=c.side?1:-1,Xn=Ps(c.yaw-c.spin),Xi=en(c.yaw-c.spin),Aa=rn*.98,Fi=1.75+Si()*.3;Object.assign(ne,{t:0,life:.75+Si()*.5,x:ho+Aa*Xn-Fi*Xi,y:.16,z:fo+Fi*Xn+Aa*Xi,vx:rn*(.9+Si()*1.9)+c.vo*.4,vy:.5+Si()*1,vz:-c.speed*qo*.8,size:.3+Si()*.32,r:Si()*6})}}Lr=0,Dt.forEach(ne=>{if(ne.t+=_,ne.t>=ne.life)return;let rn=Lr++,Xn=ne.t/ne.life,Xi=ne.size*Ei(1,Xn*5)*(.45+Xn*1.5)*Ei(1,(1-Xn)*2.2);ne.vz*=hc(-1.5*_),ne.vx*=hc(-1.2*_),ne.x+=ne.vx*_,ne.y+=ne.vy*_,ne.z+=ne.vz*_,ol(Ln,rn,ne.x,ne.y,ne.z,Xi,Xi*.86,Xi,ne.r+Xn*1.5,ne.r,Xn)}),Ln.count=Lr,Ln.instanceMatrix.needsUpdate=!0,Lr=0,Vt.forEach(ne=>{if(ne.t+=_,ne.t>=ne.life)return;let rn=Lr++;ne.vy-=9*_,ne.x+=ne.vx*_,ne.y+=ne.vy*_,ne.z+=ne.vz*_;let Xn=ne.size*Ei(1,(1-ne.t/ne.life)*3);ol(Qt,rn,ne.x,ne.y,ne.z,Xn*1.25,Xn*(.75+rn%3*.15),Xn,ne.t*7,ne.t*5,rn)}),Qt.count=Lr,Qt.instanceMatrix.needsUpdate=!0,Lr=0,Ft.forEach(ne=>{if(ne.t+=_,ne.t>=ne.life||ne.y<0){ne.t=9;return}let rn=Lr++;ne.vy-=12*_,ne.x+=ne.vx*_,ne.y+=ne.vy*_,ne.z+=ne.vz*_;let Xn=ne.size*Ei(1,(1-ne.t/ne.life)*3);ol(ot,rn,ne.x,ne.y,ne.z,Xn,Xn*1.25,Xn,ne.t*4,0,0)}),ot.count=Lr,ot.instanceMatrix.needsUpdate=!0;let Fp=cn.step(_,$n);if(Fp&&!c.wet&&G&&au(),c.wet=Fp&&!(re.up&&c.y>.6),Fp&&c.speed>1&&(c.sprayT=(c.sprayT||0)-_)<0){c.sprayT=.045,c.side=!c.side;let ne=c.side?1:-1;$e.drops(gn.set(ho+ne*1.05,.15,fo+(Si()-.4)*3),1,1.8)}let s2=(c.place!==2?1:G?.55:0)*cc(c.f*(yn(c.s+16*c.f)-yn(c.s)),16);c.camYaw+=(s2-c.camYaw)*Ls(3,_),c.view+=((G?1:0)-c.view)*Ls(2.6,_),Yt(c.view-(G?1:0))<.002&&(c.view=G?1:0);let Dr=c.view,hl=Pn(He.c.tall||0,1.25*qs(re.k)),r2=Yn(Ri+.86+(c.place===2?0:.1*en($n*.25)),0,Dr),o2=Yn(10.4+2.6*hl,9.3+2.4*hl+1.1*Pn(0,He.back-2.95),Dr)+en(Dr*Ri)*2.5,a2=Yn(2.3+.5*hl,4.7+2.1*hl,Dr),l2=Yn(1,Rt,Dr),Z1=(c.run-Vi.at)*c.f,c2=G&&c.place===3&&xt.lane===1?qs((Z1+14)/10)*qs((32-Z1)/9):0,K1=yn(c.s)+l2*c.o,Op=c.camYaw-c.look,j1=Op+r2,Q1=o2+1.5*si.k*Dr;i.position.set(K1-en(j1)*Q1,a2+.8*en(c.look)**2-cn.low()*Yn(.7,2,He.c.tall||0)-c2*2.1*hl,fo+Ps(j1)*Q1);let ex=Yn(0,7,Dr);ir.set(K1+en(Op)*ex,Yn(.1+1.1*hl,1.15+.3*hl,Dr),fo-Ps(Op)*ex),i.lookAt(ir);let zp=G&&cn.camera(N1,U1);if(c.peek+=((zp?1:0)-c.peek)*Ls(cn.cutting?6:zp?2.6:3.2,_),!zp&&c.peek<.003&&(c.peek=0),c.peek>0){let ne=c.peek*c.peek*(3-2*c.peek);i.position.lerp(N1,ne),ir.lerp(U1,ne)}if(c.place===2&&(c.quake=Pn(0,c.quake-_*1.6),i.position.y+=bh(i.position.z)+.1*c.quake*en($n*38),ir.y+=bh(ir.z)+.55*Dr*(1-c.peek)),c.place===3){let ne=Os(ho,fo),rn=Os(i.position.x,i.position.z);i.position.y+=Yn(Pn(Yn(ne,rn,.45),rn-1.4),ne,c.peek),ir.y+=Yn(Yn(ne,Os(ir.x,ir.z),.5),ne,c.peek)+1.1*cn.gaze(_)*(1-c.peek)}if(re.up&&c.y>0&&!Xe&&(i.position.y+=.5*c.y*(1-c.peek),ir.y+=.62*c.y*(1-c.peek)),re.quake>0&&(re.quake=Pn(0,re.quake-_*2.6),i.position.y+=.16*re.quake*en($n*40)),Dr<1){let ne=ir.x-i.position.x,rn=ir.z-i.position.z,Xn=uc(ne,rn);ir.x+=rn/Xn*1.15*(1-Dr),ir.z-=ne/Xn*1.15*(1-Dr)}i.lookAt(ir),i.updateMatrixWorld();let vf=Jt("hint"),_f=G&&cn.hint(gn);_f&&(gn.y+=Yc(gn.x,gn.z,i.position),gn.project(i),vf.style.transform=`translate(${((gn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-gn.y)/2*innerHeight).toFixed(1)}px)`),_f!==vf.on&&(vf.on=_f,vf.style.display=_f?"block":"none");let u2=c.mode==="collect",bf=$&&_t.robot===1&&Mu()||G&&u2&&c.stage==="go"&&c.f>0&&!at&&Ee.t<0&&(cn.hungry||(c.tally.high||0)<5&&bt.some(ne=>!ne.gone&&ci(ne)&&ne.fly<0&&At(ne)>-1&&At(ne)<9&&En(ne)&&Yt(fn(ne)-ho)<4.2)),wf=Jt("tap");bf&&($e.mateHead(gn),gn.y+=Yc(gn.x,gn.z,i.position),gn.project(i),wf.style.transform=`translate(${((gn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-gn.y)/2*innerHeight).toFixed(1)}px)`),bf!==wf.on&&(wf.on=bf,wf.className=bf?"on":"");let Bp=$&&Mu();Bp!==re.shown&&(re.shown=Bp,document.body.classList.toggle("botready",Bp));let Hp=G&&c.stage==="go"&&c.run<di-58&&!cn.cutting&&!cn.tied&&(c.f<0||at||c.run>14&&Qn());Hp!==c.able&&(c.able=Hp,document.body.classList.toggle("turnable",Hp)),b.update(c.s,i.position,$n,!G,c.back),T.step(_),G0(G&&we<0&&!!He.c.engine&&!re.up,kn(Yt(c.vo)/8,0,1),He.c.engine)}let K_=function(){this.array=null};for(let _ of S)_.root.traverse(G=>{if(G.geometry&&G.geometry.boundingSphere)for(let $ of[...Object.values(G.geometry.attributes),G.geometry.index])$&&$.onUpload(K_)});n.addEventListener("webglcontextlost",()=>location.reload()),_t.car!=="ute"&&_t.car!=="dino"&&await qe.load(_t.car).catch(()=>{_t.car="ute"});for(let _ of S)_.showAll(!0);be(Ne),Ct.colour([24,154,148]),se.visible=!0,mt.show(Tr.map(_=>_.id)),dc(.016),P.forEach(_=>{_.g.visible=!0}),he.visible=qe.shade.visible=de.visible=Pe.root.visible=Z.visible=it.visible=se.visible=_e.visible=!0,Fe.showAll(!0),cn.showAll(!0),T.showAll(!0);for(let _ of[jt,je,Ue,...on,Ln,Qt,ot])_.count=1;e.compile(t,i),e.render(t,i),P1(0),gi.step(.016),E.visible=!0,e.compile(gi.scene,gi.camera),gi.paint(),gi.close(),mr.dispose(),mr=null,T.showAll(!1),qe.shade.visible=de.visible=Pe.root.visible=Z.visible=it.visible=!1,Fe.showAll(!1),be(Be(_t.car)),se.visible=_e.visible=!1,C(),Ae(0),Ce(0,!0),dc(.016);for(let _ of S)_.showAll(!1);cn.showAll(!1),U(_t.place),c.camYaw=Bs(c.s),cn.fresh(),T.force("sun"),dc(.016),me(),document.body.className="title",Jt("loading").remove();let Ip=performance.now(),z1=0;window.ASSETS||fetch(k_("people.bin")).then(_=>_.ok?_.arrayBuffer():Promise.reject(_.status)).then(_=>{X=Ug(wh(_)),gi.redress()}).catch(()=>{});function B1(_){requestAnimationFrame(B1);let G=kn((_-Ip)/1e3,.001,.05);Ip=_;let $=performance.now();Wo.sound=Fg(G),Wo.tick(_,z1),qi.on?uo(G):gi.S.on?(uo(G),gi.step(G),gi.paint()):(c.paused?uo(G):dc(G),e.render(t,i)),z1=performance.now()-$}requestAnimationFrame(B1);let H1=e.getContext(),V1=H1.getExtension("WEBGL_debug_renderer_info"),W1=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);Cn=`${W1?"Chromium "+W1[1]:"browser ?"} \xB7 ${V1?H1.getParameter(V1.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,ki(),window.__game={jets:si,fire:Eu,yard:qi,pad:uo,bot:Pe,B:re,canStand:Mu,noRoom:Su,standUp:df,foldUp:pf,robotPress:F1,tailKey:it,flyKey:Z,fork:xt,gap:Gn,mid:oi,laneX:Rl,hillAt:Os,split:pi,wool:_e,coinX:fn,layCoins:Bn,heave:bh,ute:E,roadX:yn,settle:U,lands:S,mount:be,ride:Ct,garage:qe,bring:st,quick:Be,get car(){return He},pal:Fe,treats:Wi,toys:mt,spring:Ee,tap:ui,turnRound:sn,grabCoin:W,coinS:Ht,ahead:At,full:pe,gift:se,about:ki,get riding(){return H},G:c,coins:bt,renderer:e,stats:Wo,ptr:Nt,camera:i,step:dc,scene:t,level:cn,go:ce,act:$e,choose:xi,stick:Ve,builder:gi,saved:_t,dress:C,buddy:ue,driver:wt,weather:T},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(_=>_.json()).then(({version:_})=>{_!==36&&new URLSearchParams(location.search).get("v")!==String(_)&&location.replace(`?v=${_}`)}).catch(()=>{})}_T().catch(n=>{R1(n&&n.message||n),Jt("loading")&&window.stuck()});})();
