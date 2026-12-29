/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var a2=Object.defineProperty;var l2=(n,e)=>{for(var t in e)a2(n,t,{get:e[t],enumerable:!0})};var wx=0,um=1,Sx=2;var Yu=1,Mx=2,Lc=3,ba=0,xs=1,oo=2,ll=0,Dc=1,hm=2,fm=3,dm=4,Sd=5;var cl=100,Ex=101,Tx=102,Ax=103,Rx=104,$u=200,Md=201,Ed=202,Cx=203,pm=204,mm=205,Ix=206,Px=207,Lx=208,Dx=209,Nx=210,Ux=211,Fx=212,Ox=213,kx=214,Gf=0,qf=1,Xf=2,Mc=3,Yf=4,$f=5,Jf=6,Zf=7,gm=0,zx=1,Bx=2,ao=0,xm=1,ym=2,vm=3,_m=4,bm=5,wm=6,Sm=7;var Mm=300,Bo=301,wa=302,Ju=303,Zu=304,ga=1e3,no=1001,Kf=1002,_i=1003,Td=1004;var Em=1005;var Ui=1006,Hx=1007;var Ir=1008;var mr=1009,Tm=1010,Am=1011,Nc=1012,Ad=1013,qr=1014,gr=1015,Xr=1016,Rd=1017,Cd=1018,ul=1020,Rm=35902,Cm=35899,Im=1021,Pm=1022,zs=1023,so=1026,lo=1027,Uc=1028,Id=1029,Sa=1030,Pd=1031;var Ld=1033,Ku=33776,ju=33777,Qu=33778,eh=33779,Dd=35840,Nd=35841,Ud=35842,Fd=35843,Od=36196,kd=37492,zd=37496,Bd=37488,Hd=37489,th=37490,Vd=37491,Wd=37808,Gd=37809,qd=37810,Xd=37811,Yd=37812,$d=37813,Jd=37814,Zd=37815,Kd=37816,jd=37817,Qd=37818,e0=37819,t0=37820,n0=37821,i0=36492,s0=36494,r0=36495,o0=36283,a0=36284,nh=36285,l0=36286;var Cu=2300,jf=2301,Hf=2302,sm=2303,rm=2400,om=2401,am=2402;var Vx=3200;var Lm=0,Wx=1,Ho="",fr="srgb",sl="srgb-linear",Iu="linear",yi="srgb";var Vf=7680;var Gx=519,qx=512,Xx=513,Yx=514,Dm=515,$x=516,Jx=517,Nm=518,Um=519,Zx=35044,hl=35048;var Fm="300 es",Ar=2e3,Pu=2001;function c2(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var u2={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(u2.Float16Array=Float16Array);function h2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ec(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kx(){let n=Ec("canvas");return n.style.display="block",n}var J1={},Tc=null;function Om(...n){let e="THREE."+n.shift();Tc?Tc("log",e,...n):console.log(e,...n)}function jx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function wn(...n){n=jx(n);let e="THREE."+n.shift();if(Tc)Tc("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function vn(...n){n=jx(n);let e="THREE."+n.shift();if(Tc)Tc("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function io(...n){let e=n.join(" ");e in J1||(J1[e]=!0,wn(...n))}function Qx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var ey={[Gf]:Gf,[Xf]:Jf,[Yf]:Yf,[Mc]:$f,[qf]:qf,[Jf]:Xf,[Zf]:Zf,[$f]:Mc},ro=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},As=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Up=Math.PI/180,Qf=180/Math.PI;function ih(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(As[n&255]+As[n>>8&255]+As[n>>16&255]+As[n>>24&255]+"-"+As[e&255]+As[e>>8&255]+"-"+As[e>>16&15|64]+As[e>>24&255]+"-"+As[t&63|128]+As[t>>8&255]+"-"+As[t>>16&255]+As[t>>24&255]+As[i&255]+As[i>>8&255]+As[i>>16&255]+As[i>>24&255]).toLowerCase()}function qn(n,e,t){return Math.max(e,Math.min(t,n))}function f2(n,e){return(n%e+e)%e}function Fp(n,e,t){return(1-t)*n+t*e}function c0(n){return Math.pow(2,Math.floor(Math.log2(n)))}function km(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function d2(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=km(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function p2(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=km(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Wm=class Wm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qn(this.x,e.x,t.x),this.y=qn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qn(this.x,e,t),this.y=qn(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Wm.prototype.isVector2=!0;var Pn=Wm,Kn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,l){let a=i[s+0],c=i[s+1],g=i[s+2],m=i[s+3],h=r[o+0],x=r[o+1],b=r[o+2],A=r[o+3];if(m!==A||a!==h||c!==x||g!==b){let f=a*h+c*x+g*b+m*A;f<0&&(h=-h,x=-x,b=-b,A=-A,f=-f);let d=1-l;if(f<.9995){let y=Math.acos(f),w=Math.sin(y);d=Math.sin(d*y)/w,l=Math.sin(l*y)/w,a=a*d+h*l,c=c*d+x*l,g=g*d+b*l,m=m*d+A*l}else{a=a*d+h*l,c=c*d+x*l,g=g*d+b*l,m=m*d+A*l;let y=1/Math.sqrt(a*a+c*c+g*g+m*m);a*=y,c*=y,g*=y,m*=y}}e[t]=a,e[t+1]=c,e[t+2]=g,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,r,o){let l=i[s],a=i[s+1],c=i[s+2],g=i[s+3],m=r[o],h=r[o+1],x=r[o+2],b=r[o+3];return e[t]=l*b+g*m+a*x-c*h,e[t+1]=a*b+g*h+c*m-l*x,e[t+2]=c*b+g*x+l*h-a*m,e[t+3]=g*b-l*m-a*h-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(i/2),g=l(s/2),m=l(r/2),h=a(i/2),x=a(s/2),b=a(r/2);switch(o){case"XYZ":this._x=h*g*m+c*x*b,this._y=c*x*m-h*g*b,this._z=c*g*b+h*x*m,this._w=c*g*m-h*x*b;break;case"YXZ":this._x=h*g*m+c*x*b,this._y=c*x*m-h*g*b,this._z=c*g*b-h*x*m,this._w=c*g*m+h*x*b;break;case"ZXY":this._x=h*g*m-c*x*b,this._y=c*x*m+h*g*b,this._z=c*g*b+h*x*m,this._w=c*g*m-h*x*b;break;case"ZYX":this._x=h*g*m-c*x*b,this._y=c*x*m+h*g*b,this._z=c*g*b-h*x*m,this._w=c*g*m+h*x*b;break;case"YZX":this._x=h*g*m+c*x*b,this._y=c*x*m+h*g*b,this._z=c*g*b-h*x*m,this._w=c*g*m-h*x*b;break;case"XZY":this._x=h*g*m-c*x*b,this._y=c*x*m-h*g*b,this._z=c*g*b+h*x*m,this._w=c*g*m+h*x*b;break;default:wn("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],c=t[2],g=t[6],m=t[10],h=i+l+m;if(h>0){let x=.5/Math.sqrt(h+1);this._w=.25/x,this._x=(g-a)*x,this._y=(r-c)*x,this._z=(o-s)*x}else if(i>l&&i>m){let x=2*Math.sqrt(1+i-l-m);this._w=(g-a)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+c)/x}else if(l>m){let x=2*Math.sqrt(1+l-i-m);this._w=(r-c)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(a+g)/x}else{let x=2*Math.sqrt(1+m-i-l);this._w=(o-s)/x,this._x=(r+c)/x,this._y=(a+g)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,c=t._z,g=t._w;return this._x=i*g+o*l+s*c-r*a,this._y=s*g+o*a+r*l-i*c,this._z=r*g+o*c+i*a-s*l,this._w=o*g-i*l-s*a-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let c=Math.acos(l),g=Math.sin(c);a=Math.sin(a*c)/g,t=Math.sin(t*c)/g,this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gm=class Gm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Z1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Z1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*s-l*i),g=2*(l*t-r*s),m=2*(r*i-o*t);return this.x=t+a*c+o*m-l*g,this.y=i+a*g+l*c-r*m,this.z=s+a*m+r*g-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qn(this.x,e.x,t.x),this.y=qn(this.y,e.y,t.y),this.z=qn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qn(this.x,e,t),this.y=qn(this.y,e,t),this.z=qn(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-i*a,this.z=i*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Op.copy(this).projectOnVector(e),this.sub(Op)}reflect(e){return this.sub(Op.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gm.prototype.isVector3=!0;var he=Gm,Op=new he,Z1=new Kn,qm=class qm{constructor(e,t,i,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,c)}set(e,t,i,s,r,o,l,a,c){let g=this.elements;return g[0]=e,g[1]=s,g[2]=l,g[3]=t,g[4]=r,g[5]=a,g[6]=i,g[7]=o,g[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[3],a=i[6],c=i[1],g=i[4],m=i[7],h=i[2],x=i[5],b=i[8],A=s[0],f=s[3],d=s[6],y=s[1],w=s[4],_=s[7],T=s[2],S=s[5],p=s[8];return r[0]=o*A+l*y+a*T,r[3]=o*f+l*w+a*S,r[6]=o*d+l*_+a*p,r[1]=c*A+g*y+m*T,r[4]=c*f+g*w+m*S,r[7]=c*d+g*_+m*p,r[2]=h*A+x*y+b*T,r[5]=h*f+x*w+b*S,r[8]=h*d+x*_+b*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],g=e[8];return t*o*g-t*l*c-i*r*g+i*l*a+s*r*c-s*o*a}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],g=e[8],m=g*o-l*c,h=l*a-g*r,x=c*r-o*a,b=t*m+i*h+s*x;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/b;return e[0]=m*A,e[1]=(s*c-g*i)*A,e[2]=(l*i-s*o)*A,e[3]=h*A,e[4]=(g*t-s*a)*A,e[5]=(s*r-l*t)*A,e[6]=x*A,e[7]=(i*a-c*t)*A,e[8]=(o*t-i*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(i*a,i*c,-i*(a*o+c*l)+o+e,-s*c,s*a,-s*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return io("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kp.makeScale(e,t)),this}rotate(e){return io("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kp.makeRotation(-e)),this}translate(e,t){return io("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};qm.prototype.isMatrix3=!0;var En=qm,kp=new En,K1=new En().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),j1=new En().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m2(){let n={enabled:!0,workingColorSpace:sl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===yi&&(s.r=Oo(s.r),s.g=Oo(s.g),s.b=Oo(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yi&&(s.r=Sc(s.r),s.g=Sc(s.g),s.b=Sc(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ho?Iu:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[sl]:{primaries:e,whitePoint:i,transfer:Iu,toXYZ:K1,fromXYZ:j1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fr},outputColorSpaceConfig:{drawingBufferColorSpace:fr}},[fr]:{primaries:e,whitePoint:i,transfer:yi,toXYZ:K1,fromXYZ:j1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fr}}}),n}var Gn=m2();function Oo(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var lc,ed=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{lc===void 0&&(lc=Ec("canvas")),lc.width=e.width,lc.height=e.height;let s=lc.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=lc}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ec("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oo(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Oo(t[i]/255)*255):t[i]=Oo(t[i]);return{data:t,width:e.width,height:e.height}}else return wn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},g2=0,Ac=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:g2++}),this.uuid=ih(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(zp(s[o].image)):r.push(zp(s[o]))}else r=zp(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function zp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ed.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(wn("Texture: Unable to serialize Texture."),{})}var x2=0,Bp=new he,ks=class n extends ro{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=no,s=no,r=Ui,o=Ir,l=zs,a=mr,c=n.DEFAULT_ANISOTROPY,g=Ho){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x2++}),this.uuid=ih(),this.name="",this.source=new Ac(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Pn(0,0),this.repeat=new Pn(1,1),this.center=new Pn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new En,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bp).x}get height(){return this.source.getSize(Bp).y}get depth(){return this.source.getSize(Bp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){wn(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){wn(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ga:e.x=e.x-Math.floor(e.x);break;case no:e.x=e.x<0?0:1;break;case Kf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ga:e.y=e.y-Math.floor(e.y);break;case no:e.y=e.y<0?0:1;break;case Kf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ks.DEFAULT_IMAGE=null;ks.DEFAULT_MAPPING=Mm;ks.DEFAULT_ANISOTROPY=1;var Xm=class Xm{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=qn(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,a=e.elements,c=a[0],g=a[4],m=a[8],h=a[1],x=a[5],b=a[9],A=a[2],f=a[6],d=a[10];if(Math.abs(g-h)<.01&&Math.abs(m-A)<.01&&Math.abs(b-f)<.01){if(Math.abs(g+h)<.1&&Math.abs(m+A)<.1&&Math.abs(b+f)<.1&&Math.abs(c+x+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,_=(x+1)/2,T=(d+1)/2,S=(g+h)/4,p=(m+A)/4,E=(b+f)/4;return w>_&&w>T?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=S/i,r=p/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=S/s,r=E/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=p/r,s=E/r),this.set(i,s,r,t),this}let y=Math.sqrt((f-b)*(f-b)+(m-A)*(m-A)+(h-g)*(h-g));return Math.abs(y)<.001&&(y=1),this.x=(f-b)/y,this.y=(m-A)/y,this.z=(h-g)/y,this.w=Math.acos((c+x+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qn(this.x,e.x,t.x),this.y=qn(this.y,e.y,t.y),this.z=qn(this.z,e.z,t.z),this.w=qn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qn(this.x,e,t),this.y=qn(this.y,e,t),this.z=qn(this.z,e,t),this.w=qn(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xm.prototype.isVector4=!0;var vi=Xm,td=class extends ro{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ui,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new vi(0,0,e,t),this.scissorTest=!1,this.viewport=new vi(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ks({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ui,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=e,a.height=t,a.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ac(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gs=class extends td{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Lu=class extends ks{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=no,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nd=class extends ks{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=no,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var wd=class wd{constructor(e,t,i,s,r,o,l,a,c,g,m,h,x,b,A,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,c,g,m,h,x,b,A,f)}set(e,t,i,s,r,o,l,a,c,g,m,h,x,b,A,f){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=l,d[13]=a,d[2]=c,d[6]=g,d[10]=m,d[14]=h,d[3]=x,d[7]=b,d[11]=A,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wd().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/cc.setFromMatrixColumn(e,0).length(),r=1/cc.setFromMatrixColumn(e,1).length(),o=1/cc.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),l=Math.sin(i),a=Math.cos(s),c=Math.sin(s),g=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let h=o*g,x=o*m,b=l*g,A=l*m;t[0]=a*g,t[4]=-a*m,t[8]=c,t[1]=x+b*c,t[5]=h-A*c,t[9]=-l*a,t[2]=A-h*c,t[6]=b+x*c,t[10]=o*a}else if(e.order==="YXZ"){let h=a*g,x=a*m,b=c*g,A=c*m;t[0]=h+A*l,t[4]=b*l-x,t[8]=o*c,t[1]=o*m,t[5]=o*g,t[9]=-l,t[2]=x*l-b,t[6]=A+h*l,t[10]=o*a}else if(e.order==="ZXY"){let h=a*g,x=a*m,b=c*g,A=c*m;t[0]=h-A*l,t[4]=-o*m,t[8]=b+x*l,t[1]=x+b*l,t[5]=o*g,t[9]=A-h*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let h=o*g,x=o*m,b=l*g,A=l*m;t[0]=a*g,t[4]=b*c-x,t[8]=h*c+A,t[1]=a*m,t[5]=A*c+h,t[9]=x*c-b,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let h=o*a,x=o*c,b=l*a,A=l*c;t[0]=a*g,t[4]=A-h*m,t[8]=b*m+x,t[1]=m,t[5]=o*g,t[9]=-l*g,t[2]=-c*g,t[6]=x*m+b,t[10]=h-A*m}else if(e.order==="XZY"){let h=o*a,x=o*c,b=l*a,A=l*c;t[0]=a*g,t[4]=-m,t[8]=c*g,t[1]=h*m+A,t[5]=o*g,t[9]=x*m-b,t[2]=b*m-x,t[6]=l*g,t[10]=A*m+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(y2,e,v2)}lookAt(e,t,i){let s=this.elements;return ur.subVectors(e,t),ur.lengthSq()===0&&(ur.z=1),ur.normalize(),fa.crossVectors(i,ur),fa.lengthSq()===0&&(Math.abs(i.z)===1?ur.x+=1e-4:ur.z+=1e-4,ur.normalize(),fa.crossVectors(i,ur)),fa.normalize(),mf.crossVectors(ur,fa),s[0]=fa.x,s[4]=mf.x,s[8]=ur.x,s[1]=fa.y,s[5]=mf.y,s[9]=ur.y,s[2]=fa.z,s[6]=mf.z,s[10]=ur.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[4],a=i[8],c=i[12],g=i[1],m=i[5],h=i[9],x=i[13],b=i[2],A=i[6],f=i[10],d=i[14],y=i[3],w=i[7],_=i[11],T=i[15],S=s[0],p=s[4],E=s[8],D=s[12],R=s[1],P=s[5],k=s[9],L=s[13],I=s[2],O=s[6],V=s[10],v=s[14],$=s[3],z=s[7],F=s[11],J=s[15];return r[0]=o*S+l*R+a*I+c*$,r[4]=o*p+l*P+a*O+c*z,r[8]=o*E+l*k+a*V+c*F,r[12]=o*D+l*L+a*v+c*J,r[1]=g*S+m*R+h*I+x*$,r[5]=g*p+m*P+h*O+x*z,r[9]=g*E+m*k+h*V+x*F,r[13]=g*D+m*L+h*v+x*J,r[2]=b*S+A*R+f*I+d*$,r[6]=b*p+A*P+f*O+d*z,r[10]=b*E+A*k+f*V+d*F,r[14]=b*D+A*L+f*v+d*J,r[3]=y*S+w*R+_*I+T*$,r[7]=y*p+w*P+_*O+T*z,r[11]=y*E+w*k+_*V+T*F,r[15]=y*D+w*L+_*v+T*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],c=e[13],g=e[2],m=e[6],h=e[10],x=e[14],b=e[3],A=e[7],f=e[11],d=e[15],y=a*x-c*h,w=l*x-c*m,_=l*h-a*m,T=o*x-c*g,S=o*h-a*g,p=o*m-l*g;return t*(A*y-f*w+d*_)-i*(b*y-f*T+d*S)+s*(b*w-A*T+d*p)-r*(b*_-A*S+f*p)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],c=e[6],g=e[10];return t*(o*g-l*c)-i*(r*g-l*a)+s*(r*c-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],g=e[8],m=e[9],h=e[10],x=e[11],b=e[12],A=e[13],f=e[14],d=e[15],y=t*l-i*o,w=t*a-s*o,_=t*c-r*o,T=i*a-s*l,S=i*c-r*l,p=s*c-r*a,E=g*A-m*b,D=g*f-h*b,R=g*d-x*b,P=m*f-h*A,k=m*d-x*A,L=h*d-x*f,I=y*L-w*k+_*P+T*R-S*D+p*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/I;return e[0]=(l*L-a*k+c*P)*O,e[1]=(s*k-i*L-r*P)*O,e[2]=(A*p-f*S+d*T)*O,e[3]=(h*S-m*p-x*T)*O,e[4]=(a*R-o*L-c*D)*O,e[5]=(t*L-s*R+r*D)*O,e[6]=(f*_-b*p-d*w)*O,e[7]=(g*p-h*_+x*w)*O,e[8]=(o*k-l*R+c*E)*O,e[9]=(i*R-t*k-r*E)*O,e[10]=(b*S-A*_+d*y)*O,e[11]=(m*_-g*S-x*y)*O,e[12]=(l*D-o*P-a*E)*O,e[13]=(t*P-i*D+s*E)*O,e[14]=(A*w-b*T-f*y)*O,e[15]=(g*T-m*w+h*y)*O,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,l=e.y,a=e.z,c=r*o,g=r*l;return this.set(c*o+i,c*l-s*a,c*a+s*l,0,c*l+s*a,g*l+i,g*a-s*o,0,c*a-s*l,g*a+s*o,r*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,c=r+r,g=o+o,m=l+l,h=r*c,x=r*g,b=r*m,A=o*g,f=o*m,d=l*m,y=a*c,w=a*g,_=a*m,T=i.x,S=i.y,p=i.z;return s[0]=(1-(A+d))*T,s[1]=(x+_)*T,s[2]=(b-w)*T,s[3]=0,s[4]=(x-_)*S,s[5]=(1-(h+d))*S,s[6]=(f+y)*S,s[7]=0,s[8]=(b+w)*p,s[9]=(f-y)*p,s[10]=(1-(h+A))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=cc.set(s[0],s[1],s[2]).length(),l=cc.set(s[4],s[5],s[6]).length(),a=cc.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Br.copy(this);let c=1/o,g=1/l,m=1/a;return Br.elements[0]*=c,Br.elements[1]*=c,Br.elements[2]*=c,Br.elements[4]*=g,Br.elements[5]*=g,Br.elements[6]*=g,Br.elements[8]*=m,Br.elements[9]*=m,Br.elements[10]*=m,t.setFromRotationMatrix(Br),i.x=o,i.y=l,i.z=a,this}makePerspective(e,t,i,s,r,o,l=Ar,a=!1){let c=this.elements,g=2*r/(t-e),m=2*r/(i-s),h=(t+e)/(t-e),x=(i+s)/(i-s),b,A;if(a)b=r/(o-r),A=o*r/(o-r);else if(l===Ar)b=-(o+r)/(o-r),A=-2*o*r/(o-r);else if(l===Pu)b=-o/(o-r),A=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=g,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=m,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=b,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,l=Ar,a=!1){let c=this.elements,g=2/(t-e),m=2/(i-s),h=-(t+e)/(t-e),x=-(i+s)/(i-s),b,A;if(a)b=1/(o-r),A=o/(o-r);else if(l===Ar)b=-2/(o-r),A=-(o+r)/(o-r);else if(l===Pu)b=-1/(o-r),A=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=g,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=m,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=b,c[14]=A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};wd.prototype.isMatrix4=!0;var Tn=wd,cc=new he,Br=new Tn,y2=new he(0,0,0),v2=new he(1,1,1),fa=new he,mf=new he,ur=new he,Q1=new Tn,ex=new Kn,ts=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],g=s[9],m=s[2],h=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(qn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-g,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(qn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,x),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-qn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,x),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-g,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-qn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-g,x),this._y=0);break;default:wn("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Q1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Q1,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ex.setFromEuler(this),this.setFromQuaternion(ex,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ts.DEFAULT_ORDER="XYZ";var Du=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_2=0,tx=new he,uc=new Kn,Lo=new Tn,gf=new he,Su=new he,b2=new he,w2=new Kn,nx=new he(1,0,0),ix=new he(0,1,0),sx=new he(0,0,1),rx={type:"added"},S2={type:"removed"},hc={type:"childadded",child:null},Hp={type:"childremoved",child:null},Vp=!0,Wp=!0,Rr=class n extends ro{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_2++}),this.uuid=ih(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new he,t=new ts,i=new Kn,s=new he(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tn},normalMatrix:{value:new En}}),this.matrix=new Tn,this.matrixWorld=new Tn,this.matrixAutoUpdate=Vp,this.matrixWorldAutoUpdate=Wp,this.matrixWorldNeedsUpdate=!1,this.layers=new Du,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return uc.setFromAxisAngle(e,t),this.quaternion.multiply(uc),this}rotateOnWorldAxis(e,t){return uc.setFromAxisAngle(e,t),this.quaternion.premultiply(uc),this}rotateX(e){return this.rotateOnAxis(nx,e)}rotateY(e){return this.rotateOnAxis(ix,e)}rotateZ(e){return this.rotateOnAxis(sx,e)}translateOnAxis(e,t){return tx.copy(e).applyQuaternion(this.quaternion),this.position.add(tx.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nx,e)}translateY(e){return this.translateOnAxis(ix,e)}translateZ(e){return this.translateOnAxis(sx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Lo.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?gf.copy(e):gf.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Su.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Lo.lookAt(Su,gf,this.up):Lo.lookAt(gf,Su,this.up),this.quaternion.setFromRotationMatrix(Lo),s&&(Lo.extractRotation(s.matrixWorld),uc.setFromRotationMatrix(Lo),this.quaternion.premultiply(uc.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(vn("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rx),hc.child=e,this.dispatchEvent(hc),hc.child=null):vn("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(S2),Hp.child=e,this.dispatchEvent(Hp),Hp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Lo.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Lo.multiply(e.parent.matrixWorld)),e.applyMatrix4(Lo),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rx),hc.child=e,this.dispatchEvent(hc),hc.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Su,e,b2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Su,w2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,g=a.length;c<g;c++){let m=a[c];r(e.shapes,m)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),c=o(e.textures),g=o(e.images),m=o(e.shapes),h=o(e.skeletons),x=o(e.animations),b=o(e.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),c.length>0&&(i.textures=c),g.length>0&&(i.images=g),m.length>0&&(i.shapes=m),h.length>0&&(i.skeletons=h),x.length>0&&(i.animations=x),b.length>0&&(i.nodes=b)}return i.object=s,i;function o(l){let a=[];for(let c in l){let g=l[c];delete g.metadata,a.push(g)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return io('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vp}static set DEFAULT_MATRIX_AUTO_UPDATE(e){io('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vp=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return io('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){io('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wp=e}};Rr.DEFAULT_UP=new he(0,1,0);var Rt=class extends Rr{constructor(){super(),this.isGroup=!0,this.type="Group"}},M2={type:"move"},Rc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new he,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new he),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new he,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new he,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let A of e.hand.values()){let f=t.getJointPose(A,i),d=this._getHandJoint(c,A);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let g=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],h=g.position.distanceTo(m.position),x=.02,b=.005;c.inputState.pinching&&h>x+b?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=x-b&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(M2)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ty={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hr={h:0,s:0,l:0},Qa={h:0,s:0,l:0};function Gp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var jn=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gn.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Gn.workingColorSpace){return this.r=e,this.g=t,this.b=i,Gn.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Gn.workingColorSpace){if(e=f2(e,1),t=qn(t,0,1),i=qn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Gp(o,r,e+1/3),this.g=Gp(o,r,e),this.b=Gp(o,r,e-1/3)}return Gn.colorSpaceToWorking(this,s),this}setStyle(e,t=fr){function i(r){r!==void 0&&parseFloat(r)<1&&wn("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:wn("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);wn("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fr){let i=ty[e.toLowerCase()];return i!==void 0?this.setHex(i,t):wn("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oo(e.r),this.g=Oo(e.g),this.b=Oo(e.b),this}copyLinearToSRGB(e){return this.r=Sc(e.r),this.g=Sc(e.g),this.b=Sc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fr){return Gn.workingToColorSpace(Rs.copy(this),e),Math.round(qn(Rs.r*255,0,255))*65536+Math.round(qn(Rs.g*255,0,255))*256+Math.round(qn(Rs.b*255,0,255))}getHexString(e=fr){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Gn.workingColorSpace){Gn.workingToColorSpace(Rs.copy(this),t);let i=Rs.r,s=Rs.g,r=Rs.b,o=Math.max(i,s,r),l=Math.min(i,s,r),a,c,g=(l+o)/2;if(l===o)a=0,c=0;else{let m=o-l;switch(c=g<=.5?m/(o+l):m/(2-o-l),o){case i:a=(s-r)/m+(s<r?6:0);break;case s:a=(r-i)/m+2;break;case r:a=(i-s)/m+4;break}a/=6}return e.h=a,e.s=c,e.l=g,e}getRGB(e,t=Gn.workingColorSpace){return Gn.workingToColorSpace(Rs.copy(this),t),e.r=Rs.r,e.g=Rs.g,e.b=Rs.b,e}getStyle(e=fr){Gn.workingToColorSpace(Rs.copy(this),e);let t=Rs.r,i=Rs.g,s=Rs.b;return e!==fr?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Hr),this.setHSL(Hr.h+e,Hr.s+t,Hr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Hr),e.getHSL(Qa),Hr.s===0&&(Hr.h=Qa.h),Qa.s===0&&(Qa.h=Hr.h);let i=Fp(Hr.h,Qa.h,t),s=Fp(Hr.s,Qa.s,t),r=Fp(Hr.l,Qa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rs=new jn;jn.NAMES=ty;var ko=class extends Rr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ts,this.environmentIntensity=1,this.environmentRotation=new ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vr=new he,Do=new he,qp=new he,No=new he,fc=new he,dc=new he,ox=new he,Xp=new he,Yp=new he,$p=new he,Jp=new vi,Zp=new vi,Kp=new vi,Nu=class n{constructor(e=new he,t=new he,i=new he){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Vr.subVectors(e,t),s.cross(Vr);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Vr.subVectors(s,t),Do.subVectors(i,t),qp.subVectors(e,t);let o=Vr.dot(Vr),l=Vr.dot(Do),a=Vr.dot(qp),c=Do.dot(Do),g=Do.dot(qp),m=o*c-l*l;if(m===0)return r.set(0,0,0),null;let h=1/m,x=(c*a-l*g)*h,b=(o*g-l*a)*h;return r.set(1-x-b,b,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,No)===null?!1:No.x>=0&&No.y>=0&&No.x+No.y<=1}static getInterpolation(e,t,i,s,r,o,l,a){return this.getBarycoord(e,t,i,s,No)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,No.x),a.addScaledVector(o,No.y),a.addScaledVector(l,No.z),a)}static getInterpolatedAttribute(e,t,i,s,r,o){return Jp.setScalar(0),Zp.setScalar(0),Kp.setScalar(0),Jp.fromBufferAttribute(e,t),Zp.fromBufferAttribute(e,i),Kp.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Jp,r.x),o.addScaledVector(Zp,r.y),o.addScaledVector(Kp,r.z),o}static isFrontFacing(e,t,i,s){return Vr.subVectors(i,t),Do.subVectors(e,t),Vr.cross(Do).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vr.subVectors(this.c,this.b),Do.subVectors(this.a,this.b),Vr.cross(Do).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,l;fc.subVectors(s,i),dc.subVectors(r,i),Xp.subVectors(e,i);let a=fc.dot(Xp),c=dc.dot(Xp);if(a<=0&&c<=0)return t.copy(i);Yp.subVectors(e,s);let g=fc.dot(Yp),m=dc.dot(Yp);if(g>=0&&m<=g)return t.copy(s);let h=a*m-g*c;if(h<=0&&a>=0&&g<=0&&a-g>0)return o=a/(a-g),t.copy(i).addScaledVector(fc,o);$p.subVectors(e,r);let x=fc.dot($p),b=dc.dot($p);if(b>=0&&x<=b)return t.copy(r);let A=x*c-a*b;if(A<=0&&c>=0&&b<=0)return l=c/(c-b),t.copy(i).addScaledVector(dc,l);let f=g*b-x*m;if(f<=0&&m-g>=0&&x-b>=0)return ox.subVectors(r,s),l=(m-g)/(m-g+(x-b)),t.copy(s).addScaledVector(ox,l);let d=1/(f+A+h);return o=A*d,l=h*d,t.copy(i).addScaledVector(fc,o).addScaledVector(dc,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cr=class{constructor(e=new he(1/0,1/0,1/0),t=new he(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Wr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Wr):Wr.fromBufferAttribute(r,o),Wr.applyMatrix4(e.matrixWorld),this.expandByPoint(Wr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xf.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xf.copy(i.boundingBox)),xf.applyMatrix4(e.matrixWorld),this.union(xf)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Wr),Wr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Mu),yf.subVectors(this.max,Mu),pc.subVectors(e.a,Mu),mc.subVectors(e.b,Mu),gc.subVectors(e.c,Mu),!jp(E2,pc,mc,gc,yf)))return!1;da.subVectors(mc,pc),pa.subVectors(gc,mc),el.subVectors(pc,gc);let t=[0,-da.z,da.y,0,-pa.z,pa.y,0,-el.z,el.y,da.z,0,-da.x,pa.z,0,-pa.x,el.z,0,-el.x,-da.y,da.x,0,-pa.y,pa.x,0,-el.y,el.x,0];return jp(t,pc,mc,gc,yf)?(vf.crossVectors(da,pa),t=[vf.x,vf.y,vf.z],jp(t,pc,mc,gc,yf)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Uo[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Uo[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Uo[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Uo[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Uo[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Uo[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Uo[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Uo[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Uo),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Uo=[new he,new he,new he,new he,new he,new he,new he,new he],Wr=new he,xf=new Cr,pc=new he,mc=new he,gc=new he,da=new he,pa=new he,el=new he,Mu=new he,yf=new he,vf=new he,tl=new he,E2=[1,0,0,0,1,0,0,0,1];function jp(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){tl.fromArray(n,r);let l=s.x*Math.abs(tl.x)+s.y*Math.abs(tl.y)+s.z*Math.abs(tl.z),a=e.dot(tl),c=t.dot(tl),g=i.dot(tl);if(Math.max(-Math.max(a,c,g),Math.min(a,c,g))>l)return!1}return!0}var qi=new he,_f=new Pn,T2=0,si=class extends ro{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zx,this.updateRanges=[],this.gpuType=gr,this.version=0,this._normalizationScale=e!==void 0?km(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_f.fromBufferAttribute(this,t),_f.applyMatrix3(e),this.setXY(t,_f.x,_f.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qi.fromBufferAttribute(this,t),qi.applyMatrix3(e),this.setXYZ(t,qi.x,qi.y,qi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qi.fromBufferAttribute(this,t),qi.applyMatrix4(e),this.setXYZ(t,qi.x,qi.y,qi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qi.fromBufferAttribute(this,t),qi.applyNormalMatrix(e),this.setXYZ(t,qi.x,qi.y,qi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qi.fromBufferAttribute(this,t),qi.transformDirection(e),this.setXYZ(t,qi.x,qi.y,qi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):d2(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):p2(e,this.array)}};var Uu=class extends si{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fu=class extends si{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Vi=class extends si{constructor(e,t,i){super(new Float32Array(e),t,i)}},A2=new Cr,Eu=new he,Qp=new he,xa=class{constructor(e=new he,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):A2.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Eu.subVectors(e,this.center);let t=Eu.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Eu,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Eu.copy(e.center).add(Qp)),this.expandByPoint(Eu.copy(e.center).sub(Qp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},R2=0,Tr=new Tn,em=new Rr,xc=new he,hr=new Cr,Tu=new Cr,eo=new he,bf=new he,wf=new he,Ii=class n extends ro{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R2++}),this.uuid=ih(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(c2(e)?Fu:Uu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new En().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tr.makeRotationFromQuaternion(e),this.applyMatrix4(Tr),this}rotateX(e){return Tr.makeRotationX(e),this.applyMatrix4(Tr),this}rotateY(e){return Tr.makeRotationY(e),this.applyMatrix4(Tr),this}rotateZ(e){return Tr.makeRotationZ(e),this.applyMatrix4(Tr),this}translate(e,t,i){return Tr.makeTranslation(e,t,i),this.applyMatrix4(Tr),this}scale(e,t,i){return Tr.makeScale(e,t,i),this.applyMatrix4(Tr),this}lookAt(e){return em.lookAt(e),em.updateMatrix(),this.applyMatrix4(em.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xc).negate(),this.translate(xc.x,xc.y,xc.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vi(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&wn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new he(-1/0,-1/0,-1/0),new he(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];hr.setFromBufferAttribute(r),this.morphTargetsRelative?(bf.addVectors(this.boundingBox.min,hr.min),wf.addVectors(this.boundingBox.max,hr.max),this.boundingBox.expandByPoint(bf),this.boundingBox.expandByPoint(wf)):(this.boundingBox.expandByPoint(hr.min),this.boundingBox.expandByPoint(hr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&vn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new he,1/0);return}if(e){let i=this.boundingSphere.center;if(hr.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];Tu.setFromBufferAttribute(l),this.morphTargetsRelative?(bf.addVectors(hr.min,Tu.min),wf.addVectors(hr.max,Tu.max),hr.expandByPoint(bf),hr.expandByPoint(wf)):(hr.expandByPoint(Tu.min),hr.expandByPoint(Tu.max))}hr.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)eo.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(eo));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let c=0,g=l.count;c<g;c++)eo.fromBufferAttribute(l,c),a&&(xc.fromBufferAttribute(e,c),eo.add(xc)),s=Math.max(s,i.distanceToSquared(eo))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&vn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){vn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new si(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)l[D]=new he,a[D]=new he;let g=new he,m=new he,h=new he,x=new Pn,b=new Pn,A=new Pn,f=new he,d=new he;function y(D,R,P){c[D]=c[R]=c[P]=1,g.fromBufferAttribute(i,D),m.fromBufferAttribute(i,R),h.fromBufferAttribute(i,P),x.fromBufferAttribute(r,D),b.fromBufferAttribute(r,R),A.fromBufferAttribute(r,P),m.sub(g),h.sub(g),b.sub(x),A.sub(x);let k=1/(b.x*A.y-A.x*b.y);isFinite(k)&&(f.copy(m).multiplyScalar(A.y).addScaledVector(h,-b.y).multiplyScalar(k),d.copy(h).multiplyScalar(b.x).addScaledVector(m,-A.x).multiplyScalar(k),l[D].add(f),l[R].add(f),l[P].add(f),a[D].add(d),a[R].add(d),a[P].add(d))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,R=w.length;D<R;++D){let P=w[D],k=P.start,L=P.count;for(let I=k,O=Math.min(e.count,k+L);I<O;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new he,T=new he,S=new he,p=new he;function E(D){S.fromBufferAttribute(s,D),p.copy(S);let R=l[D];_.copy(R),_.sub(S.multiplyScalar(S.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(p.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(p,_).normalize()),T.crossVectors(p,R);let k=T.dot(a[D])<0?-1:1;o.setXYZW(D,_.x,_.y,_.z,k)}for(let D=0,R=i.count;D<R;++D)c[D]&&E(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new si(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,x=i.count;h<x;h++)i.setXYZ(h,0,0,0);let s=new he,r=new he,o=new he,l=new he,a=new he,c=new he,g=new he,m=new he;if(e)for(let h=0,x=e.count;h<x;h+=3){let b=e.getX(h+0),A=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,A),o.fromBufferAttribute(t,f),g.subVectors(o,r),m.subVectors(s,r),g.cross(m),l.fromBufferAttribute(i,b),a.fromBufferAttribute(i,A),c.fromBufferAttribute(i,f),l.add(g),a.add(g),c.add(g),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(A,a.x,a.y,a.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,x=t.count;h<x;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),g.subVectors(o,r),m.subVectors(s,r),g.cross(m),i.setXYZ(h+0,g.x,g.y,g.z),i.setXYZ(h+1,g.x,g.y,g.z),i.setXYZ(h+2,g.x,g.y,g.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)eo.fromBufferAttribute(e,t),eo.normalize(),e.setXYZ(t,eo.x,eo.y,eo.z)}toNonIndexed(){function e(l,a){let c=l.array,g=l.itemSize,m=l.normalized,h=new c.constructor(a.length*g),x=0,b=0;for(let A=0,f=a.length;A<f;A++){l.isInterleavedBufferAttribute?x=a[A]*l.data.stride+l.offset:x=a[A]*g;for(let d=0;d<g;d++)h[b++]=c[x++]}return new si(h,g,m)}if(this.index===null)return wn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=e(a,i);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let g=0,m=c.length;g<m;g++){let h=c[g],x=e(h,i);a.push(x)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let a in i){let c=i[a];e.data.attributes[a]=c.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],g=[];for(let m=0,h=c.length;m<h;m++){let x=c[m];g.push(x.toJSON(e.data))}g.length>0&&(s[a]=g,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let g=s[c];this.setAttribute(c,g.clone(t))}let r=e.morphAttributes;for(let c in r){let g=[],m=r[c];for(let h=0,x=m.length;h<x;h++)g.push(m[h].clone(t));this.morphAttributes[c]=g}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,g=o.length;c<g;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var tm=new he,C2=new he,I2=new En,Gr=class{constructor(e=new he(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=tm.subVectors(i,t).cross(C2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(tm),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||I2.getNormalMatrix(e),s=this.coplanarPoint(tm).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},P2=0,rl=class extends ro{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P2++}),this.uuid=ih(),this.name="",this.type="Material",this.blending=Dc,this.side=ba,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pm,this.blendDst=mm,this.blendEquation=cl,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jn(0,0,0),this.blendAlpha=0,this.depthFunc=Mc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vf,this.stencilZFail=Vf,this.stencilZPass=Vf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){wn(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){wn(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new jn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Gr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pn().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pn().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Fo=new he,nm=new he,Sf=new he,Mf=new he,id=class{constructor(e=new he,t=new he(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fo.copy(this.origin).addScaledVector(this.direction,t),Fo.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){nm.copy(e).add(t).multiplyScalar(.5),Sf.copy(t).sub(e).normalize(),Mf.copy(this.origin).sub(nm);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Sf),l=Mf.dot(this.direction),a=-Mf.dot(Sf),c=Mf.lengthSq(),g=Math.abs(1-o*o),m,h,x,b;if(g>0)if(m=o*a-l,h=o*l-a,b=r*g,m>=0)if(h>=-b)if(h<=b){let A=1/g;m*=A,h*=A,x=m*(m+o*h+2*l)+h*(o*m+h+2*a)+c}else h=r,m=Math.max(0,-(o*h+l)),x=-m*m+h*(h+2*a)+c;else h=-r,m=Math.max(0,-(o*h+l)),x=-m*m+h*(h+2*a)+c;else h<=-b?(m=Math.max(0,-(-o*r+l)),h=m>0?-r:Math.min(Math.max(-r,-a),r),x=-m*m+h*(h+2*a)+c):h<=b?(m=0,h=Math.min(Math.max(-r,-a),r),x=h*(h+2*a)+c):(m=Math.max(0,-(o*r+l)),h=m>0?r:Math.min(Math.max(-r,-a),r),x=-m*m+h*(h+2*a)+c);else h=o>0?-r:r,m=Math.max(0,-(o*h+l)),x=-m*m+h*(h+2*a)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(nm).addScaledVector(Sf,h),x}intersectSphere(e,t){if(e.radius<0)return null;Fo.subVectors(e.center,this.origin);let i=Fo.dot(this.direction),s=Fo.dot(Fo)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=i-o,a=i+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,l,a,c=1/this.direction.x,g=1/this.direction.y,m=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),g>=0?(r=(e.min.y-h.y)*g,o=(e.max.y-h.y)*g):(r=(e.max.y-h.y)*g,o=(e.min.y-h.y)*g),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),m>=0?(l=(e.min.z-h.z)*m,a=(e.max.z-h.z)*m):(l=(e.max.z-h.z)*m,a=(e.min.z-h.z)*m),i>a||l>s)||((l>i||i!==i)&&(i=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Fo)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,g=l.z,m=e.x-o.x,h=e.y-o.y,x=e.z-o.z,b=t.x-o.x,A=t.y-o.y,f=t.z-o.z,d=i.x-o.x,y=i.y-o.y,w=i.z-o.z,_=Math.abs(a),T=Math.abs(c),S=Math.abs(g),p,E,D,R,P,k,L,I,O,V,v,$;if(_>=T&&_>=S?(D=a,k=m,O=b,$=d,a>=0?(p=c,E=g,R=h,P=x,L=A,I=f,V=y,v=w):(p=g,E=c,R=x,P=h,L=f,I=A,V=w,v=y)):T>=S?(D=c,k=h,O=A,$=y,c>=0?(p=g,E=a,R=x,P=m,L=f,I=b,V=w,v=d):(p=a,E=g,R=m,P=x,L=b,I=f,V=d,v=w)):(D=g,k=x,O=f,$=w,g>=0?(p=a,E=c,R=m,P=h,L=b,I=A,V=d,v=y):(p=c,E=a,R=h,P=m,L=A,I=b,V=y,v=d)),D===0)return null;let z=p/D,F=E/D,J=1/D,K=R-z*k,q=P-F*k,G=L-z*O,ne=I-F*O,se=V-z*$,Se=v-F*$,j=se*ne-Se*G,qe=K*Se-q*se,Ke=G*q-ne*K;if(s){if(j<0||qe<0||Ke<0)return null}else if((j<0||qe<0||Ke<0)&&(j>0||qe>0||Ke>0))return null;let et=j+qe+Ke;if(et===0)return null;let Ht=J*(j*k+qe*O+Ke*$);return(et>0?Ht<0:Ht>0)?null:this.at(Ht/et,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sd=class extends rl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.combine=gm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ax=new Tn,nl=new id,Ef=new xa,lx=new he,Tf=new he,Af=new he,Rf=new he,cx=new he,ux=new he,hx=new he,Cf=new Pn,If=new Pn,Pf=new Pn,im=new vi,Lf=new vi,fx=new he,Df=new he,_t=class extends Rr{constructor(e=new Ii,t=new sd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],l=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){Lf.setScalar(0);for(let c=0,g=o.length;c<g;c++){let m=a[c];m!==0&&(im.fromBufferAttribute(o[c],t),l?Lf.addScaledVector(im,m):Lf.addScaledVector(im.sub(i),m))}i.add(Lf)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ef.copy(i.boundingSphere),Ef.applyMatrix4(r),nl.copy(e.ray).recast(e.near),!(Ef.containsPoint(nl.origin)===!1&&(nl.intersectSphere(Ef,lx)===null||nl.origin.distanceToSquared(lx)>(e.far-e.near)**2))&&(ax.copy(r).invert(),nl.copy(e.ray).applyMatrix4(ax),!(i.boundingBox!==null&&nl.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,nl)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,g=r.attributes.uv1,m=r.attributes.normal,h=r.groups,x=r.drawRange;if(l!==null)if(Array.isArray(o))for(let b=0,A=h.length;b<A;b++){let f=h[b],d=o[f.materialIndex],y=Math.max(f.start,x.start),w=Math.min(l.count,Math.min(f.start+f.count,x.start+x.count));for(let _=y,T=w;_<T;_+=3){let S=l.getX(_),p=l.getX(_+1),E=l.getX(_+2);s=Nf(this,d,e,i,c,g,m,S,p,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let b=Math.max(0,x.start),A=Math.min(l.count,x.start+x.count);for(let f=b,d=A;f<d;f+=3){let y=l.getX(f),w=l.getX(f+1),_=l.getX(f+2);s=Nf(this,o,e,i,c,g,m,y,w,_),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let b=0,A=h.length;b<A;b++){let f=h[b],d=o[f.materialIndex],y=Math.max(f.start,x.start),w=Math.min(a.count,Math.min(f.start+f.count,x.start+x.count));for(let _=y,T=w;_<T;_+=3){let S=_,p=_+1,E=_+2;s=Nf(this,d,e,i,c,g,m,S,p,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let b=Math.max(0,x.start),A=Math.min(a.count,x.start+x.count);for(let f=b,d=A;f<d;f+=3){let y=f,w=f+1,_=f+2;s=Nf(this,o,e,i,c,g,m,y,w,_),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function L2(n,e,t,i,s,r,o,l){let a;if(e.side===xs?a=i.intersectTriangle(o,r,s,!0,l):a=i.intersectTriangle(s,r,o,e.side===ba,l),a===null)return null;Df.copy(l),Df.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Df);return c<t.near||c>t.far?null:{distance:c,point:Df.clone(),object:n}}function Nf(n,e,t,i,s,r,o,l,a,c){n.getVertexAttribute("position",l,Tf),n.getVertexAttribute("position",a,Af),n.getVertexAttribute("position",c,Rf);let g=L2(n,e,t,i,Tf,Af,Rf,fx);if(g){let m=new he;Nu.getBarycoord(fx,Tf,Af,Rf,m),s&&(n.getVertexAttribute("uv",l,Cf),n.getVertexAttribute("uv",a,If),n.getVertexAttribute("uv",c,Pf),g.uv=new Pn().addScaledVector(Cf,m.x).addScaledVector(If,m.y).addScaledVector(Pf,m.z)),r&&(n.getVertexAttribute("uv1",l,Cf),n.getVertexAttribute("uv1",a,If),n.getVertexAttribute("uv1",c,Pf),g.uv1=new Pn().addScaledVector(Cf,m.x).addScaledVector(If,m.y).addScaledVector(Pf,m.z)),o&&(n.getVertexAttribute("normal",l,cx),n.getVertexAttribute("normal",a,ux),n.getVertexAttribute("normal",c,hx),g.normal=new he().addScaledVector(cx,m.x).addScaledVector(ux,m.y).addScaledVector(hx,m.z),g.normal.dot(i.direction)>0&&g.normal.multiplyScalar(-1));let h={a:l,b:a,c,normal:new he,materialIndex:0};Nu.getNormal(Tf,Af,Rf,h.normal),g.face=h,g.barycoord=m}return g}var dr=class extends ks{constructor(e=null,t=1,i=1,s,r,o,l,a,c=_i,g=_i,m,h){super(null,o,l,a,c,g,s,r,m,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ol=class extends si{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yc=new Tn,dx=new Tn,Uf=[],px=new Cr,D2=new Tn,Au=new _t,Ru=new xa,Xi=class extends _t{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ol(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,D2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,yc),px.copy(e.boundingBox).applyMatrix4(yc),this.boundingBox.union(px)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,yc),Ru.copy(e.boundingSphere).applyMatrix4(yc),this.boundingSphere.union(Ru)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[o+l]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Au.geometry=this.geometry,Au.material=this.material,Au.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ru.copy(this.boundingSphere),Ru.applyMatrix4(i),e.ray.intersectsSphere(Ru)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yc),dx.multiplyMatrices(i,yc),Au.matrixWorld=dx,Au.raycast(e,Uf);for(let o=0,l=Uf.length;o<l;o++){let a=Uf[o];a.instanceId=r,a.object=this,t.push(a)}Uf.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ol(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new dr(new Float32Array(s*this.count),s,this.count,Uc,gr));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(i,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},il=new xa,N2=new Pn(.5,.5),Ff=new he,al=class{constructor(e=new Gr,t=new Gr,i=new Gr,s=new Gr,r=new Gr,o=new Gr){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ar,i=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],c=r[3],g=r[4],m=r[5],h=r[6],x=r[7],b=r[8],A=r[9],f=r[10],d=r[11],y=r[12],w=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-o,x-g,d-b,T-y).normalize(),s[1].setComponents(c+o,x+g,d+b,T+y).normalize(),s[2].setComponents(c+l,x+m,d+A,T+w).normalize(),s[3].setComponents(c-l,x-m,d-A,T-w).normalize(),i)s[4].setComponents(a,h,f,_).normalize(),s[5].setComponents(c-a,x-h,d-f,T-_).normalize();else if(s[4].setComponents(c-a,x-h,d-f,T-_).normalize(),t===Ar)s[5].setComponents(c+a,x+h,d+f,T+_).normalize();else if(t===Pu)s[5].setComponents(a,h,f,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),il.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),il.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(il)}intersectsSprite(e){il.center.set(0,0,0);let t=N2.distanceTo(e.center);return il.radius=.7071067811865476+t,il.applyMatrix4(e.matrixWorld),this.intersectsSphere(il)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ff.x=s.normal.x>0?e.max.x:e.min.x,Ff.y=s.normal.y>0?e.max.y:e.min.y,Ff.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ff)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mx=new Tn,rd=class n{constructor(){this.coordinateSystem=Ar,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];mx.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new al),i[s].setFromProjectionMatrix(mx,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new al),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ou=class extends ks{constructor(e=[],t=Bo,i,s,r,o,l,a,c,g){super(e,t,i,s,r,o,l,a,c,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var zo=class extends ks{constructor(e,t,i=qr,s,r,o,l=_i,a=_i,c,g=so,m=1){if(g!==so&&g!==lo)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:m};super(h,s,r,o,l,a,g,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ac(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ku=class extends zo{constructor(e,t=qr,i=Bo,s,r,o=_i,l=_i,a,c=so){let g={width:e,height:e,depth:1},m=[g,g,g,g,g,g];super(e,e,t,i,s,r,o,l,a,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zu=class extends ks{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cc=class n extends Ii{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],g=[],m=[],h=0,x=0;b("z","y","x",-1,-1,i,t,e,o,r,0),b("z","y","x",1,-1,i,t,-e,o,r,1),b("x","z","y",1,1,e,i,t,s,o,2),b("x","z","y",1,-1,e,i,-t,s,o,3),b("x","y","z",1,-1,e,t,i,s,r,4),b("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(a),this.setAttribute("position",new Vi(c,3)),this.setAttribute("normal",new Vi(g,3)),this.setAttribute("uv",new Vi(m,2));function b(A,f,d,y,w,_,T,S,p,E,D){let R=_/p,P=T/E,k=_/2,L=T/2,I=S/2,O=p+1,V=E+1,v=0,$=0,z=new he;for(let F=0;F<V;F++){let J=F*P-L;for(let K=0;K<O;K++){let q=K*R-k;z[A]=q*y,z[f]=J*w,z[d]=I,c.push(z.x,z.y,z.z),z[A]=0,z[f]=0,z[d]=S>0?1:-1,g.push(z.x,z.y,z.z),m.push(K/p),m.push(1-F/E),v+=1}}for(let F=0;F<E;F++)for(let J=0;J<p;J++){let K=h+J+O*F,q=h+J+O*(F+1),G=h+(J+1)+O*(F+1),ne=h+(J+1)+O*F;a.push(K,q,ne),a.push(q,G,ne),$+=6}l.addGroup(x,$,D),x+=$,h+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Bu=class n extends Ii{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],l=[],a=[],c=new he,g=new Pn;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let m=0,h=3;m<=t;m++,h+=3){let x=i+m/t*s;c.x=e*Math.cos(x),c.y=e*Math.sin(x),o.push(c.x,c.y,c.z),l.push(0,0,1),g.x=(o[h]/e+1)/2,g.y=(o[h+1]/e+1)/2,a.push(g.x,g.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Vi(o,3)),this.setAttribute("normal",new Vi(l,3)),this.setAttribute("uv",new Vi(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var od=class n extends Ii{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];l(s),c(i),g(),this.setAttribute("position",new Vi(r,3)),this.setAttribute("normal",new Vi(r.slice(),3)),this.setAttribute("uv",new Vi(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let w=new he,_=new he,T=new he;for(let S=0;S<t.length;S+=3)x(t[S+0],w),x(t[S+1],_),x(t[S+2],T),a(w,_,T,y)}function a(y,w,_,T){let S=T+1,p=[];for(let E=0;E<=S;E++){p[E]=[];let D=y.clone().lerp(_,E/S),R=w.clone().lerp(_,E/S),P=S-E;for(let k=0;k<=P;k++)k===0&&E===S?p[E][k]=D:p[E][k]=D.clone().lerp(R,k/P)}for(let E=0;E<S;E++)for(let D=0;D<2*(S-E)-1;D++){let R=Math.floor(D/2);D%2===0?(h(p[E][R+1]),h(p[E+1][R]),h(p[E][R])):(h(p[E][R+1]),h(p[E+1][R+1]),h(p[E+1][R]))}}function c(y){let w=new he;for(let _=0;_<r.length;_+=3)w.x=r[_+0],w.y=r[_+1],w.z=r[_+2],w.normalize().multiplyScalar(y),r[_+0]=w.x,r[_+1]=w.y,r[_+2]=w.z}function g(){let y=new he;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let _=f(y)/2/Math.PI+.5,T=d(y)/Math.PI+.5;o.push(_,1-T)}b(),m()}function m(){for(let y=0;y<o.length;y+=6){let w=o[y+0],_=o[y+2],T=o[y+4],S=Math.max(w,_,T),p=Math.min(w,_,T);S>.9&&p<.1&&(w<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function x(y,w){let _=y*3;w.x=e[_+0],w.y=e[_+1],w.z=e[_+2]}function b(){let y=new he,w=new he,_=new he,T=new he,S=new Pn,p=new Pn,E=new Pn;for(let D=0,R=0;D<r.length;D+=9,R+=6){y.set(r[D+0],r[D+1],r[D+2]),w.set(r[D+3],r[D+4],r[D+5]),_.set(r[D+6],r[D+7],r[D+8]),S.set(o[R+0],o[R+1]),p.set(o[R+2],o[R+3]),E.set(o[R+4],o[R+5]),T.copy(y).add(w).add(_).divideScalar(3);let P=f(T);A(S,R+0,y,P),A(p,R+2,w,P),A(E,R+4,_,P)}}function A(y,w,_,T){T<0&&y.x===1&&(o[w]=y.x-1),_.x===0&&_.z===0&&(o[w]=T/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Hu=class n extends od{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Mi=class n extends Ii{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(i),a=Math.floor(s),c=l+1,g=a+1,m=e/l,h=t/a,x=[],b=[],A=[],f=[];for(let d=0;d<g;d++){let y=d*h-o;for(let w=0;w<c;w++){let _=w*m-r;b.push(_,-y,0),A.push(0,0,1),f.push(w/l),f.push(1-d/a)}}for(let d=0;d<a;d++)for(let y=0;y<l;y++){let w=y+c*d,_=y+c*(d+1),T=y+1+c*(d+1),S=y+1+c*d;x.push(w,_,S),x.push(_,T,S)}this.setIndex(x),this.setAttribute("position",new Vi(b,3)),this.setAttribute("normal",new Vi(A,3)),this.setAttribute("uv",new Vi(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Vu=class n extends Ii{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let a=Math.min(o+l,Math.PI),c=0,g=[],m=new he,h=new he,x=[],b=[],A=[],f=[];for(let d=0;d<=i;d++){let y=[],w=d/i,_=o+w*l,T=e*Math.cos(_),S=Math.sqrt(e*e-T*T),p=0;d===0&&o===0?p=.5/t:d===i&&a===Math.PI&&(p=-.5/t);for(let E=0;E<=t;E++){let D=E/t,R=s+D*r;m.x=-S*Math.cos(R),m.y=T,m.z=S*Math.sin(R),b.push(m.x,m.y,m.z),h.copy(m).normalize(),A.push(h.x,h.y,h.z),f.push(D+p,1-w),y.push(c++)}g.push(y)}for(let d=0;d<i;d++)for(let y=0;y<t;y++){let w=g[d][y+1],_=g[d][y],T=g[d+1][y],S=g[d+1][y+1];(d!==0||o>0)&&x.push(w,_,S),(d!==i-1||a<Math.PI)&&x.push(_,T,S)}this.setIndex(x),this.setAttribute("position",new Vi(b,3)),this.setAttribute("normal",new Vi(A,3)),this.setAttribute("uv",new Vi(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function fl(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(gx(s))s.isRenderTargetTexture?(wn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(gx(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Cs(n){let e={};for(let t=0;t<n.length;t++){let i=fl(n[t]);for(let s in i)e[s]=i[s]}return e}function gx(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function U2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function zm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Gn.workingColorSpace}var ny={clone:fl,merge:Cs},F2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wi=class extends rl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F2,this.fragmentShader=O2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fl(e.uniforms),this.uniformsGroups=U2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new jn().setHex(s.value);break;case"v2":this.uniforms[i].value=new Pn().fromArray(s.value);break;case"v3":this.uniforms[i].value=new he().fromArray(s.value);break;case"v4":this.uniforms[i].value=new vi().fromArray(s.value);break;case"m3":this.uniforms[i].value=new En().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Tn().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ad=class extends Wi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ld=class extends rl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cd=class extends rl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Of(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ya=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let a=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let l=i+o>>>1;e<t[l]?o=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ud=class extends ya{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rm,endingEnd:rm}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case om:r=e,l=2*t-i;break;case am:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(a===void 0)switch(this.getSettings_().endingEnd){case om:o=e,a=2*i-t;break;case am:o=1,a=i+s[1]-s[0];break;default:o=e-1,a=t}let c=(i-t)*.5,g=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-i),this._offsetPrev=r*g,this._offsetNext=o*g}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,g=this._offsetPrev,m=this._offsetNext,h=this._weightPrev,x=this._weightNext,b=(i-t)/(s-t),A=b*b,f=A*b,d=-h*f+2*h*A-h*b,y=(1+h)*f+(-1.5-2*h)*A+(-.5+h)*b+1,w=(-1-x)*f+(1.5+x)*A+.5*b,_=x*f-x*A;for(let T=0;T!==l;++T)r[T]=d*o[g+T]+y*o[c+T]+w*o[a+T]+_*o[m+T];return r}},hd=class extends ya{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,g=(i-t)/(s-t),m=1-g;for(let h=0;h!==l;++h)r[h]=o[c+h]*m+o[a+h]*g;return r}},fd=class extends ya{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},dd=class extends ya{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,g=this.inTangents,m=this.outTangents;if(!g||!m){let b=(i-t)/(s-t),A=1-b;for(let f=0;f!==l;++f)r[f]=o[c+f]*A+o[a+f]*b;return r}let h=l*2,x=e-1;for(let b=0;b!==l;++b){let A=o[c+b],f=o[a+b],d=x*h+b*2,y=m[d],w=m[d+1],_=e*h+b*2,T=g[_],S=g[_+1],p=z2(i,t,y,T,s);r[b]=iy(p,A,w,S,f)}return r}};function iy(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function k2(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function z2(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let l=iy(r,e,t,i,s)-n;if(Math.abs(l)<1e-10)break;let a=k2(r,e,t,i,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var pr=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vc(t,this.TimeBufferType),this.values=vc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:vc(e.times,Array),values:vc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Of(e.settings)&&(i.settings={inTangents:vc(e.settings.inTangents,Array),outTangents:vc(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new fd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ud(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Cu:t=this.InterpolantFactoryMethodDiscrete;break;case jf:t=this.InterpolantFactoryMethodLinear;break;case Hf:t=this.InterpolantFactoryMethodSmooth;break;case sm:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return wn("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cu;case this.InterpolantFactoryMethodLinear:return jf;case this.InterpolantFactoryMethodSmooth:return Hf;case this.InterpolantFactoryMethodBezier:return sm}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Of(this.settings)&&(xx(this.settings.inTangents,e),xx(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Of(this.settings)&&(yx(this.settings.inTangents,e),yx(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(vn("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(vn("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=i[l];if(typeof a=="number"&&isNaN(a)){vn("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){vn("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&h2(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){vn("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Hf,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=e[l],g=e[l+1];if(c!==g&&(l!==1||c!==e[0]))if(s)a=!0;else{let m=l*i,h=m-i,x=m+i;for(let b=0;b!==i;++b){let A=t[m+b];if(A!==t[h+b]||A!==t[x+b]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let m=l*i,h=o*i;for(let x=0;x!==i;++x)t[h+x]=t[m+x]}++o}}if(r>0){e[o]=e[r];for(let l=r*i,a=o*i,c=0;c!==i;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Of(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function yx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}pr.prototype.ValueTypeName="";pr.prototype.TimeBufferType=Float32Array;pr.prototype.ValueBufferType=Float32Array;pr.prototype.DefaultInterpolation=jf;var va=class extends pr{constructor(e,t,i){super(e,t,i)}};va.prototype.ValueTypeName="bool";va.prototype.ValueBufferType=Array;va.prototype.DefaultInterpolation=Cu;va.prototype.InterpolantFactoryMethodLinear=void 0;va.prototype.InterpolantFactoryMethodSmooth=void 0;var pd=class extends pr{constructor(e,t,i,s){super(e,t,i,s)}};pd.prototype.ValueTypeName="color";var md=class extends pr{constructor(e,t,i,s){super(e,t,i,s)}};md.prototype.ValueTypeName="number";var gd=class extends ya{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(i-t)/(s-t),c=e*l;for(let g=c+l;c!==g;c+=4)Kn.slerpFlat(r,0,o,c-l,o,c,a);return r}},Wu=class extends pr{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new gd(this.times,this.values,this.getValueSize(),e)}};Wu.prototype.ValueTypeName="quaternion";Wu.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends pr{constructor(e,t,i){super(e,t,i)}};_a.prototype.ValueTypeName="string";_a.prototype.ValueBufferType=Array;_a.prototype.DefaultInterpolation=Cu;_a.prototype.InterpolantFactoryMethodLinear=void 0;_a.prototype.InterpolantFactoryMethodSmooth=void 0;var xd=class extends pr{constructor(e,t,i,s){super(e,t,i,s)}};xd.prototype.ValueTypeName="vector";var Wf={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(vx(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!vx(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function vx(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var yd=class{constructor(e,t,i){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(g){l++,r===!1&&s.onStart!==void 0&&s.onStart(g,o,l),r=!0},this.itemEnd=function(g){o++,s.onProgress!==void 0&&s.onProgress(g,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(g){s.onError!==void 0&&s.onError(g)},this.resolveURL=function(g){return g=g.normalize("NFC"),a?a(g):g},this.setURLModifier=function(g){return a=g,this},this.addHandler=function(g,m){return c.push(g,m),this},this.removeHandler=function(g){let m=c.indexOf(g);return m!==-1&&c.splice(m,2),this},this.getHandler=function(g){for(let m=0,h=c.length;m<h;m+=2){let x=c[m],b=c[m+1];if(x.global&&(x.lastIndex=0),x.test(g))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sy=new yd,Ic=class{constructor(e){this.manager=e!==void 0?e:sy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var _c=new WeakMap,vd=class extends Ic{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Wf.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let m=_c.get(o);m===void 0&&(m=[],_c.set(o,m)),m.push({onLoad:t,onError:s})}return o}let l=Ec("img");function a(){g(),t&&t(this);let m=_c.get(this)||[];for(let h=0;h<m.length;h++){let x=m[h];x.onLoad&&x.onLoad(this)}_c.delete(this),r.manager.itemEnd(e)}function c(m){g(),s&&s(m),Wf.remove(`image:${e}`);let h=_c.get(this)||[];for(let x=0;x<h.length;x++){let b=h[x];b.onError&&b.onError(m)}_c.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function g(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Wf.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var Gu=class extends Ic{constructor(e){super(e)}load(e,t,i,s){let r=new ks,o=new vd(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var kf=new he,zf=new Kn,to=new he,qu=class extends Rr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tn,this.projectionMatrix=new Tn,this.projectionMatrixInverse=new Tn,this.coordinateSystem=Ar,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kf,zf,to),to.x===1&&to.y===1&&to.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kf,zf,to.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(kf,zf,to),to.x===1&&to.y===1&&to.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kf,zf,to.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ma=new he,_x=new Pn,bx=new Pn,es=class extends qu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Up*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qf*2*Math.atan(Math.tan(Up*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ma.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ma.x,ma.y).multiplyScalar(-e/ma.z),ma.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ma.x,ma.y).multiplyScalar(-e/ma.z)}getViewSize(e,t){return this.getViewBounds(e,_x,bx),t.subVectors(bx,_x)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Up*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*i/c,s*=o.width/a,i*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var _d=class extends qu{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=g*this.view.offsetY,a=l-g*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Xu=class extends Ii{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var bc=-90,wc=1,Pc=class extends Rr{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new es(bc,wc,e,t);s.layers=this.layers,this.add(s);let r=new es(bc,wc,e,t);r.layers=this.layers,this.add(r);let o=new es(bc,wc,e,t);o.layers=this.layers,this.add(o);let l=new es(bc,wc,e,t);l.layers=this.layers,this.add(l);let a=new es(bc,wc,e,t);a.layers=this.layers,this.add(a);let c=new es(bc,wc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,l,a]=t;for(let c of t)this.remove(c);if(e===Ar)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Pu)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,g]=this.children,m=e.getRenderTarget(),h=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let A=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=A,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(m,h,x),e.xr.enabled=b,i.texture.needsPMREMUpdate=!0}},bd=class extends es{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Bm="\\[\\]\\.:\\/",B2=new RegExp("["+Bm+"]","g"),Hm="[^"+Bm+"]",H2="[^"+Bm.replace("\\.","")+"]",V2=/((?:WC+[\/:])*)/.source.replace("WC",Hm),W2=/(WCOD+)?/.source.replace("WCOD",H2),G2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hm),q2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hm),X2=new RegExp("^"+V2+W2+G2+q2+"$"),Y2=["material","materials","bones","map"],Bf=["__proto__","constructor","prototype"],lm=class{constructor(e,t,i){let s=i||Ci.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ci=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(B2,"")}static parseTrackName(e){let t=X2.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Y2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=i(l.children);if(a)return a}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){wn("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bf.includes(i)||Bf.includes(t.objectIndex)||Bf.includes(s)||Bf.includes(r)){vn("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){vn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){vn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){vn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let g=0;g<e.length;g++)if(e[g].name===c){c=g;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){vn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){vn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){vn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){vn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;vn("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){vn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){vn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){vn("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ci.Composite=lm;Ci.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ci.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ci.prototype.GetterByBindingType=[Ci.prototype._getValue_direct,Ci.prototype._getValue_array,Ci.prototype._getValue_arrayElement,Ci.prototype._getValue_toArray];Ci.prototype.SetterByBindingTypeAndVersioning=[[Ci.prototype._setValue_direct,Ci.prototype._setValue_direct_setNeedsUpdate,Ci.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ci.prototype._setValue_array,Ci.prototype._setValue_array_setNeedsUpdate,Ci.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ci.prototype._setValue_arrayElement,Ci.prototype._setValue_arrayElement_setNeedsUpdate,Ci.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ci.prototype._setValue_fromArray,Ci.prototype._setValue_fromArray_setNeedsUpdate,Ci.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xT=new Float32Array(1);var Ym=class Ym{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Ym.prototype.isMatrix2=!0;var cm=Ym;function Vm(n,e,t,i){let s=$2(i);switch(t){case Im:return n*e;case Uc:return n*e/s.components*s.byteLength;case Id:return n*e/s.components*s.byteLength;case Sa:return n*e*2/s.components*s.byteLength;case Pd:return n*e*2/s.components*s.byteLength;case Pm:return n*e*3/s.components*s.byteLength;case zs:return n*e*4/s.components*s.byteLength;case Ld:return n*e*4/s.components*s.byteLength;case Ku:case ju:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qu:case eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nd:case Fd:return Math.max(n,16)*Math.max(e,8)/4;case Dd:case Ud:return Math.max(n,8)*Math.max(e,8)/2;case Od:case kd:case Bd:case Hd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zd:case th:case Vd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $d:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Jd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Kd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Qd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case e0:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case t0:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case n0:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case i0:case s0:case r0:return Math.ceil(n/4)*Math.ceil(e/4)*16;case o0:case a0:return Math.ceil(n/4)*Math.ceil(e/4)*8;case nh:case l0:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $2(n){switch(n){case mr:case Tm:return{byteLength:1,components:1};case Nc:case Am:case Xr:return{byteLength:2,components:1};case Rd:case Cd:return{byteLength:2,components:4};case qr:case Ad:case gr:return{byteLength:4,components:1};case Rm:case Cm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?wn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ty(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Z2(n){let e=new WeakMap;function t(a,c){let g=a.array,m=a.usage,h=g.byteLength,x=n.createBuffer();n.bindBuffer(c,x),n.bufferData(c,g,m),a.onUploadCallback();let b;if(g instanceof Float32Array)b=n.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)b=n.HALF_FLOAT;else if(g instanceof Uint16Array)b=n.UNSIGNED_SHORT;else if(g instanceof Int16Array)b=n.SHORT;else if(g instanceof Uint32Array)b=n.UNSIGNED_INT;else if(g instanceof Int32Array)b=n.INT;else if(g instanceof Int8Array)b=n.BYTE;else if(g instanceof Uint8Array)b=n.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)b=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:b,bytesPerElement:g.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,g){let m=c.array,h=c.updateRanges;if(n.bindBuffer(g,a),h.length===0)n.bufferSubData(g,0,m);else{h.sort(s);let x=0;for(let b=1;b<h.length;b++){let A=h[x],f=h[b];f.start<=A.start+A.count+1?A.count=Math.max(A.count,f.start+f.count-A.start):(++x,h[x]=f)}h.length=x+1;for(let b=0,A=h.length;b<A;b++){let f=h[b];n.bufferSubData(g,f.start*m.BYTES_PER_ELEMENT,m,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let m=e.get(a);(!m||m.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let g=e.get(a);if(g===void 0)e.set(a,t(a,c));else if(g.version<a.version){if(g.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(g.buffer,a,c),g.version=a.version}}return{get:r,remove:o,update:l}}var K2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j2=`#ifdef USE_ALPHAHASH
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
#endif`,Q2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ib=`#ifdef USE_AOMAP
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
#endif`,sb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rb=`#ifdef USE_BATCHING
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
#endif`,ob=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ab=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ub=`#ifdef USE_IRIDESCENCE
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
#endif`,hb=`#ifdef USE_BUMPMAP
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
#endif`,fb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,db=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_b=`#define PI 3.141592653589793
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
} // validated`,bb=`vec3 transformedNormal = objectNormal;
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
#endif`,wb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ab=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rb=`#ifdef USE_ENVMAP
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
#endif`,Cb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ib=`#ifdef USE_ENVMAP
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
#endif`,Pb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lb=`#ifdef USE_ENVMAP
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
#endif`,Db=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ub=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ob=`#ifdef USE_GRADIENTMAP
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
}`,kb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vb=`#ifdef USE_ANISOTROPY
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
#endif`,Wb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yb=`PhysicalMaterial material;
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
#endif`,$b=`uniform sampler2D dfgLUT;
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
}`,Jb=`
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
#endif`,Zb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ew=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ow=`#if defined( USE_POINTS_UV )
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
#endif`,aw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uw=`#if defined( USE_MORPHCOLORS )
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
#endif`,hw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fw=`#ifdef USE_MORPHTARGETS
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
#endif`,dw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vw=`#ifdef USE_NORMALMAP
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
#endif`,_w=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ww=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ew=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Aw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Iw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uw=`float getShadowMask() {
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
}`,Fw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ow=`#ifdef USE_SKINNING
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
#endif`,kw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zw=`#ifdef USE_SKINNING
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
#endif`,Bw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ww=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gw=`#ifdef USE_TRANSMISSION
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
#endif`,qw=`#ifdef USE_TRANSMISSION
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
#endif`,Xw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$w=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kw=`uniform sampler2D t2D;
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
}`,jw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qw=`uniform float backgroundBlurriness;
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
}`,eS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nS=`#include <common>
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
}`,iS=`#if DEPTH_PACKING == 3200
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
}`,sS=`#define DISTANCE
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
}`,rS=`#define DISTANCE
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
}`,oS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lS=`uniform float scale;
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
}`,cS=`uniform vec3 diffuse;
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
}`,uS=`#include <common>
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
}`,hS=`uniform vec3 diffuse;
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
}`,fS=`#define LAMBERT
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
}`,dS=`#define LAMBERT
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
}`,pS=`#define MATCAP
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
}`,mS=`#define MATCAP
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
}`,gS=`#define NORMAL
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
}`,xS=`#define NORMAL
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
}`,yS=`#define PHONG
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
}`,vS=`#define PHONG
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
}`,_S=`#define STANDARD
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
}`,bS=`#define STANDARD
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
}`,wS=`#define TOON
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
}`,SS=`#define TOON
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
}`,MS=`uniform float size;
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
}`,ES=`uniform vec3 diffuse;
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
}`,TS=`#include <common>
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
}`,AS=`uniform vec3 color;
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
}`,RS=`uniform float rotation;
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
}`,CS=`uniform vec3 diffuse;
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
}`,Ln={alphahash_fragment:K2,alphahash_pars_fragment:j2,alphamap_fragment:Q2,alphamap_pars_fragment:eb,alphatest_fragment:tb,alphatest_pars_fragment:nb,aomap_fragment:ib,aomap_pars_fragment:sb,batching_pars_vertex:rb,batching_vertex:ob,begin_vertex:ab,beginnormal_vertex:lb,bsdfs:cb,iridescence_fragment:ub,bumpmap_pars_fragment:hb,clipping_planes_fragment:fb,clipping_planes_pars_fragment:db,clipping_planes_pars_vertex:pb,clipping_planes_vertex:mb,color_fragment:gb,color_pars_fragment:xb,color_pars_vertex:yb,color_vertex:vb,common:_b,defaultnormal_vertex:bb,displacementmap_pars_vertex:wb,displacementmap_vertex:Sb,emissivemap_fragment:Mb,emissivemap_pars_fragment:Eb,colorspace_fragment:Tb,colorspace_pars_fragment:Ab,envmap_fragment:Rb,envmap_common_pars_fragment:Cb,envmap_pars_fragment:Ib,envmap_pars_vertex:Pb,envmap_physical_pars_fragment:Vb,envmap_vertex:Lb,fog_vertex:Db,fog_pars_vertex:Nb,fog_fragment:Ub,fog_pars_fragment:Fb,gradientmap_pars_fragment:Ob,lightmap_pars_fragment:kb,lights_lambert_fragment:zb,lights_lambert_pars_fragment:Bb,lights_pars_begin:Hb,lights_toon_fragment:Wb,lights_toon_pars_fragment:Gb,lights_phong_fragment:qb,lights_phong_pars_fragment:Xb,lights_physical_fragment:Yb,lights_physical_pars_fragment:$b,lights_fragment_begin:Jb,lights_fragment_maps:Zb,lights_fragment_end:Kb,lightprobes_pars_fragment:jb,logdepthbuf_fragment:Qb,logdepthbuf_pars_fragment:ew,logdepthbuf_pars_vertex:tw,logdepthbuf_vertex:nw,map_fragment:iw,map_pars_fragment:sw,map_particle_fragment:rw,map_particle_pars_fragment:ow,metalnessmap_fragment:aw,metalnessmap_pars_fragment:lw,morphinstance_vertex:cw,morphcolor_vertex:uw,morphnormal_vertex:hw,morphtarget_pars_vertex:fw,morphtarget_vertex:dw,normal_fragment_begin:pw,normal_fragment_maps:mw,normal_pars_fragment:gw,normal_pars_vertex:xw,normal_vertex:yw,normalmap_pars_fragment:vw,clearcoat_normal_fragment_begin:_w,clearcoat_normal_fragment_maps:bw,clearcoat_pars_fragment:ww,iridescence_pars_fragment:Sw,opaque_fragment:Mw,packing:Ew,premultiplied_alpha_fragment:Tw,project_vertex:Aw,dithering_fragment:Rw,dithering_pars_fragment:Cw,roughnessmap_fragment:Iw,roughnessmap_pars_fragment:Pw,shadowmap_pars_fragment:Lw,shadowmap_pars_vertex:Dw,shadowmap_vertex:Nw,shadowmask_pars_fragment:Uw,skinbase_vertex:Fw,skinning_pars_vertex:Ow,skinning_vertex:kw,skinnormal_vertex:zw,specularmap_fragment:Bw,specularmap_pars_fragment:Hw,tonemapping_fragment:Vw,tonemapping_pars_fragment:Ww,transmission_fragment:Gw,transmission_pars_fragment:qw,uv_pars_fragment:Xw,uv_pars_vertex:Yw,uv_vertex:$w,worldpos_vertex:Jw,background_vert:Zw,background_frag:Kw,backgroundCube_vert:jw,backgroundCube_frag:Qw,cube_vert:eS,cube_frag:tS,depth_vert:nS,depth_frag:iS,distance_vert:sS,distance_frag:rS,equirect_vert:oS,equirect_frag:aS,linedashed_vert:lS,linedashed_frag:cS,meshbasic_vert:uS,meshbasic_frag:hS,meshlambert_vert:fS,meshlambert_frag:dS,meshmatcap_vert:pS,meshmatcap_frag:mS,meshnormal_vert:gS,meshnormal_frag:xS,meshphong_vert:yS,meshphong_frag:vS,meshphysical_vert:_S,meshphysical_frag:bS,meshtoon_vert:wS,meshtoon_frag:SS,points_vert:MS,points_frag:ES,shadow_vert:TS,shadow_frag:AS,sprite_vert:RS,sprite_frag:CS},oh=class extends gs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ou(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cc(5,5,5),r=new Wi({name:"CubemapFromEquirect",uniforms:fl(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xs,blending:ll});r.uniforms.tEquirect.value=t;let o=new _t(s,r),l=t.minFilter;return t.minFilter===Ir&&(t.minFilter=Ui),new Pc(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},f0=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Pc(1,10,null),this._boxMesh=new _t(new Cc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Bo||e.mapping===wa?(this._cubemapMaterial===null&&(this._cubemapMaterial=oy(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ry(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oy(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ry(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function d0(n,e,t){return new oh(n,{minFilter:Ir,generateMipmaps:e,type:Xr,colorSpace:sl,depthBuffer:t})}function Oc(n,e,t){return new Wi({name:n,uniforms:e,vertexShader:Ln.cube_vert,fragmentShader:t,side:xs,blending:ll,depthTest:!1,depthWrite:!1})}function ry(n){return Oc(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function oy(n){return Oc(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var IS=256,ay=256,PS=512,Zm=class{constructor(e){this._cubeMapGenerator=new f0(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(c0(6/r),16),IS),l=Math.min(2*o,ay),a=2/l,c=2/o,g=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=d0(o,!1,!1),i.texture.minFilter=Ui);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=LS());let h=this._blurMaterial.uniforms;return h.envMap.value=m.texture,h.falloff.value=-.5/(g*g),h.level.value=Math.log2(m.width/l),h.sourceSize.value=l,h.radius.value=o>16?Math.ceil(4*g/a):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Bo||e.mapping===wa?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(c0(s),ay),PS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=d0(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function LS(){return Oc("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Gt={common:{diffuse:{value:new jn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new En},alphaMap:{value:null},alphaMapTransform:{value:new En},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new En}},envmap:{envMap:{value:null},envMapRotation:{value:new En},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new En}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new En}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new En},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new En},normalScale:{value:new Pn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new En},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new En}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new En}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new En}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jn(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new jn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new En},alphaTest:{value:0},uvTransform:{value:new En}},sprite:{diffuse:{value:new jn(16777215)},opacity:{value:1},center:{value:new Pn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new En},alphaMap:{value:null},alphaMapTransform:{value:new En},alphaTest:{value:0}}},uo={basic:{uniforms:Cs([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:Ln.meshbasic_vert,fragmentShader:Ln.meshbasic_frag},lambert:{uniforms:Cs([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new jn(0)},envMapIntensity:{value:1}}]),vertexShader:Ln.meshlambert_vert,fragmentShader:Ln.meshlambert_frag},phong:{uniforms:Cs([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new jn(0)},specular:{value:new jn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ln.meshphong_vert,fragmentShader:Ln.meshphong_frag},standard:{uniforms:Cs([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new jn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ln.meshphysical_vert,fragmentShader:Ln.meshphysical_frag},toon:{uniforms:Cs([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new jn(0)}}]),vertexShader:Ln.meshtoon_vert,fragmentShader:Ln.meshtoon_frag},matcap:{uniforms:Cs([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:Ln.meshmatcap_vert,fragmentShader:Ln.meshmatcap_frag},points:{uniforms:Cs([Gt.points,Gt.fog]),vertexShader:Ln.points_vert,fragmentShader:Ln.points_frag},dashed:{uniforms:Cs([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ln.linedashed_vert,fragmentShader:Ln.linedashed_frag},depth:{uniforms:Cs([Gt.common,Gt.displacementmap]),vertexShader:Ln.depth_vert,fragmentShader:Ln.depth_frag},normal:{uniforms:Cs([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:Ln.meshnormal_vert,fragmentShader:Ln.meshnormal_frag},sprite:{uniforms:Cs([Gt.sprite,Gt.fog]),vertexShader:Ln.sprite_vert,fragmentShader:Ln.sprite_frag},background:{uniforms:{uvTransform:{value:new En},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ln.background_vert,fragmentShader:Ln.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new En}},vertexShader:Ln.backgroundCube_vert,fragmentShader:Ln.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ln.cube_vert,fragmentShader:Ln.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ln.equirect_vert,fragmentShader:Ln.equirect_frag},distance:{uniforms:Cs([Gt.common,Gt.displacementmap,{referencePosition:{value:new he},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ln.distance_vert,fragmentShader:Ln.distance_frag},shadow:{uniforms:Cs([Gt.lights,Gt.fog,{color:{value:new jn(0)},opacity:{value:1}}]),vertexShader:Ln.shadow_vert,fragmentShader:Ln.shadow_frag}};uo.physical={uniforms:Cs([uo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new En},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new En},clearcoatNormalScale:{value:new Pn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new En},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new En},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new En},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new En},sheen:{value:0},sheenColor:{value:new jn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new En},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new En},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new En},transmissionSamplerSize:{value:new Pn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new En},attenuationDistance:{value:0},attenuationColor:{value:new jn(0)},specularColor:{value:new jn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new En},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new En},anisotropyVector:{value:new Pn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new En}}]),vertexShader:Ln.meshphysical_vert,fragmentShader:Ln.meshphysical_frag};var u0={r:0,b:0,g:0},DS=new Tn,Ay=new En;Ay.set(-1,0,0,0,1,0,0,0,1);function NS(n,e,t,i,s,r){let o=new jn(0),l=s===!0?0:1,a,c,g=null,m=0,h=null,x=new WeakMap,b=null;function A(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let p=S.mapping;(p===Bo||p===wa||p===Ju||p===Zu)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=f(T):S=e.get(S)}return S}function f(T){let S=T.background,p=x.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},x.set(T,p));let E=T.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==E){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;b===null&&(b=new Zm(n)),p.renderTarget=b.fromTexture(S,E,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=E}return p.renderTarget.texture}function d(T){let S=!1,p=A(T);p===null?w(o,l):p&&p.isColor&&(w(p,1),S=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(T,S){let p=A(S);p&&p.isCubeTexture?(c===void 0&&(c=new _t(new Cc(1,1,1),new Wi({name:"BackgroundCubeMaterial",uniforms:fl(uo.backgroundCube.uniforms),vertexShader:uo.backgroundCube.vertexShader,fragmentShader:uo.backgroundCube.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(DS.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ay),c.material.toneMapped=Gn.getTransfer(p.colorSpace)!==yi,(g!==p||m!==p.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,g=p,m=p.version,h=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(a===void 0&&(a=new _t(new Mi(2,2),new Wi({name:"BackgroundMaterial",uniforms:fl(uo.background.uniforms),vertexShader:uo.background.vertexShader,fragmentShader:uo.background.fragmentShader,side:ba,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=p,a.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,a.material.toneMapped=Gn.getTransfer(p.colorSpace)!==yi,p.matrixAutoUpdate===!0&&p.updateMatrix(),a.material.uniforms.uvTransform.value.copy(p.matrix),(g!==p||m!==p.version||h!==n.toneMapping)&&(a.material.needsUpdate=!0,g=p,m=p.version,h=n.toneMapping),a.layers.enableAll(),T.unshift(a,a.geometry,a.material,0,0,null))}function w(T,S){T.getRGB(u0,zm(n)),t.buffers.color.setClear(u0.r,u0.g,u0.b,S,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),x=new WeakMap,b!==null&&(b.dispose(),b=null)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),l=S,w(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,w(o,l)},render:d,addToRenderList:y,dispose:_}}function US(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function l(P,k,L,I,O){let V=!1,v=m(P,I,L,k);r!==v&&(r=v,c(r.object)),V=x(P,I,L,O),V&&b(P,I,L,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(P,k,L,I),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function a(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function g(P){return n.deleteVertexArray(P)}function m(P,k,L,I){let O=I.wireframe===!0,V=i[k.id];V===void 0&&(V={},i[k.id]=V);let v=P.isInstancedMesh===!0?P.id:0,$=V[v];$===void 0&&($={},V[v]=$);let z=$[L.id];z===void 0&&(z={},$[L.id]=z);let F=z[O];return F===void 0&&(F=h(a()),z[O]=F),F}function h(P){let k=[],L=[],I=[];for(let O=0;O<t;O++)k[O]=0,L[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:L,attributeDivisors:I,object:P,attributes:{},index:null}}function x(P,k,L,I){let O=r.attributes,V=k.attributes,v=0,$=L.getAttributes();for(let z in $)if($[z].location>=0){let J=O[z],K=V[z];if(K===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),J===void 0||J.attribute!==K||K&&J.data!==K.data)return!0;v++}return r.attributesNum!==v||r.index!==I}function b(P,k,L,I){let O={},V=k.attributes,v=0,$=L.getAttributes();for(let z in $)if($[z].location>=0){let J=V[z];J===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));let K={};K.attribute=J,J&&J.data&&(K.data=J.data),O[z]=K,v++}r.attributes=O,r.attributesNum=v,r.index=I}function A(){let P=r.newAttributes;for(let k=0,L=P.length;k<L;k++)P[k]=0}function f(P){d(P,0)}function d(P,k){let L=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;L[P]=1,I[P]===0&&(n.enableVertexAttribArray(P),I[P]=1),O[P]!==k&&(n.vertexAttribDivisor(P,k),O[P]=k)}function y(){let P=r.newAttributes,k=r.enabledAttributes;for(let L=0,I=k.length;L<I;L++)k[L]!==P[L]&&(n.disableVertexAttribArray(L),k[L]=0)}function w(P,k,L,I,O,V,v){v===!0?n.vertexAttribIPointer(P,k,L,O,V):n.vertexAttribPointer(P,k,L,I,O,V)}function _(P,k,L,I){A();let O=I.attributes,V=L.getAttributes(),v=k.defaultAttributeValues;for(let $ in V){let z=V[$];if(z.location>=0){let F=O[$];if(F===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(F=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(F=P.instanceColor)),F!==void 0){let J=F.normalized,K=F.itemSize,q=e.get(F);if(q===void 0)continue;let G=q.buffer,ne=q.type,se=q.bytesPerElement,Se=ne===n.INT||ne===n.UNSIGNED_INT||F.gpuType===Ad;if(F.isInterleavedBufferAttribute){let j=F.data,qe=j.isInterleavedBuffer===!0?j.stride:j.itemSize,Ke=F.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let et=0;et<z.locationSize;et++)d(z.location+et,j.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let et=0;et<z.locationSize;et++)f(z.location+et);n.bindBuffer(n.ARRAY_BUFFER,G);for(let et=0;et<z.locationSize;et++)w(z.location+et,K/z.locationSize,ne,J,qe*se,(Ke+K/z.locationSize*et)*se,Se)}else{if(F.isInstancedBufferAttribute){for(let j=0;j<z.locationSize;j++)d(z.location+j,F.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let j=0;j<z.locationSize;j++)f(z.location+j);n.bindBuffer(n.ARRAY_BUFFER,G);for(let j=0;j<z.locationSize;j++)w(z.location+j,K/z.locationSize,ne,J,K*se,K/z.locationSize*j*se,Se)}}else if(v!==void 0){let J=v[$];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(z.location,J);break;case 3:n.vertexAttrib3fv(z.location,J);break;case 4:n.vertexAttrib4fv(z.location,J);break;default:n.vertexAttrib1fv(z.location,J)}}}}y()}function T(){D();for(let P in i){let k=i[P];for(let L in k){let I=k[L];for(let O in I){let V=I[O];for(let v in V)g(V[v].object),delete V[v];delete I[O]}}delete i[P]}}function S(P){if(i[P.id]===void 0)return;let k=i[P.id];for(let L in k){let I=k[L];for(let O in I){let V=I[O];for(let v in V)g(V[v].object),delete V[v];delete I[O]}}delete i[P.id]}function p(P){for(let k in i){let L=i[k];for(let I in L){let O=L[I];if(O[P.id]===void 0)continue;let V=O[P.id];for(let v in V)g(V[v].object),delete V[v];delete O[P.id]}}}function E(P){for(let k in i){let L=i[k],I=P.isInstancedMesh===!0?P.id:0,O=L[I];if(O!==void 0){for(let V in O){let v=O[V];for(let $ in v)g(v[$].object),delete v[$];delete O[V]}delete L[I],Object.keys(L).length===0&&delete i[k]}}}function D(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:p,initAttributes:A,enableAttribute:f,disableUnusedAttributes:y}}function FS(n,e,t){let i;function s(a){i=a}function r(a,c){n.drawArrays(i,a,c),t.update(c,i,1)}function o(a,c,g){g!==0&&(n.drawArraysInstanced(i,a,c,g),t.update(c,i,g))}function l(a,c,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,c,0,g);let h=0;for(let x=0;x<g;x++)h+=c[x];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function OS(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==zs&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(p){let E=p===Xr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==mr&&p!==gr&&!E&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function a(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",g=a(c);g!==c&&(wn("WebGLRenderer:",c,"not supported, using",g,"instead."),c=g);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&wn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&wn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:x,maxVertexTextures:b,maxTextureSize:A,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:_,maxSamples:T,samples:S}}function kS(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Gr,l=new En,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){let x=m.length!==0||h||i!==0||s;return s=h,i=m.length,x},this.beginShadows=function(){r=!0,g(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,h){t=g(m,h,0)},this.setState=function(m,h,x){let b=m.clippingPlanes,A=m.clipIntersection,f=m.clipShadows,d=n.get(m);if(!s||b===null||b.length===0||r&&!f)r?g(null):c();else{let y=r?0:i,w=y*4,_=d.clippingState||null;a.value=_,_=g(b,h,w,x);for(let T=0;T!==w;++T)_[T]=t[T];d.clippingState=_,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=y}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function g(m,h,x,b){let A=m!==null?m.length:0,f=null;if(A!==0){if(f=a.value,b!==!0||f===null){let d=x+A*4,y=h.matrixWorldInverse;l.getNormalMatrix(y),(f===null||f.length<d)&&(f=new Float32Array(d));for(let w=0,_=x;w!==A;++w,_+=4)o.copy(m[w]).applyMatrix4(y,l),o.normal.toArray(f,_),f[_+3]=o.constant}a.value=f,a.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,f}}var ly=256,zS=3,BS=20,Ry=256,Cy=16,HS=3,VS=new he,WS=new jn,p0=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new f0(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:l=VS}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);let m=a.autoClear,h=a.autoClearColor,x=a.autoClearDepth,b=a.autoClearStencil,A=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,A===null&&(e.background=a.getClearColor(WS));let f=new Pc(i,s,g);return f.position.copy(l),f.update(a,e),a.autoClear=m,a.autoClearColor=h,a.autoClearDepth=x,a.autoClearStencil=b,e.background=A,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ly,c0(e))}_fromTexture(e,t){e.mapping===Bo||e.mapping===wa?this._setSize(e.image.length===0?ly:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=d0(e,!1,!1),i=Math.log2(e)-zS;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=d0(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=GS(),this._integrationMaterial=qS());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Cy);for(let o=0;o<=i;o++){let l=n.lodToRoughness(o,i);if(o>i-HS)r.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=l>0?Math.log2(t)+.5*Math.log2(6/(Ry*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=XS());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function GS(){return Oc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ry}u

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
	`)}function qS(){return Oc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cy}},`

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
	`)}function XS(){return Oc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${BS}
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
	`)}function YS(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,x=!1){return h==null?null:x?o(h):r(h)}function r(h){if(h&&h.isTexture){let x=h.mapping;if(x===Ju||x===Zu)if(e.has(h)){let b=e.get(h).texture;return l(b,h.mapping)}else{let b=h.image;if(b&&b.height>0){let A=new oh(b.height);return A.fromEquirectangularTexture(n,h),e.set(h,A),h.addEventListener("dispose",c),l(A.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let x=h.mapping,b=x===Ju||x===Zu,A=x===Bo||x===wa;if(b||A){let f=t.get(h),d=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new p0(n)),f=b?i.fromEquirectangular(h,f):i.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{let y=h.image;return b&&y&&y.height>0||A&&y&&a(y)?(i===null&&(i=new p0(n)),f=b?i.fromEquirectangular(h):i.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",g),f.texture):null}}}return h}function l(h,x){return x===Ju?h.mapping=Bo:x===Zu&&(h.mapping=wa),h}function a(h){let x=0,b=6;for(let A=0;A<b;A++)h[A]!==void 0&&x++;return x===b}function c(h){let x=h.target;x.removeEventListener("dispose",c);let b=e.get(x);b!==void 0&&(e.delete(x),b.dispose())}function g(h){let x=h.target;x.removeEventListener("dispose",g);let b=t.get(x);b!==void 0&&(t.delete(x),b.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function $S(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&io("WebGLRenderer: "+i+" extension not supported."),s}}}function JS(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(b=>delete s[b]);function l(b){a(b.target)}function a(b){b.index!==null&&e.remove(b.index);for(let f in b.attributes)e.remove(b.attributes[f]);b.removeEventListener("dispose",l),delete s[b.id],o.unregister(b);let A=r.get(b);A&&(e.remove(A),r.delete(b)),i.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,t.memory.geometries--}function c(b,A){return s[A.id]!==void 0||(A.addEventListener("dispose",l),s[A.id]=new WeakRef(A),o.register(A,A.id,A),t.memory.geometries++),A}function g(b){let A=b.attributes;for(let f in A)e.update(A[f],n.ARRAY_BUFFER)}function m(b){let A=b.index,f=b.attributes.position,d=0;if(f===void 0)return;let y=A!==null?A.count:f.count-1,w=f.count>=65535?Fu:Uu,_=new w(Math.ceil(y/3)*6,1),T=_.array;if(A!==null){let p=A.array;d=A.version;for(let E=0,D=0;E<y;E+=3){let R=p[E+0],P=p[E+1],k=p[E+2];T[D++]=R,T[D++]=P,T[D++]=P,T[D++]=k,T[D++]=k,T[D++]=R}}else{d=f.version;for(let p=0,E=0;p<y;p+=3){let D=p+0,R=p+1,P=p+2;T[E++]=D,T[E++]=R,T[E++]=R,T[E++]=P,T[E++]=P,T[E++]=D}}_.version=d;let S=r.get(b);S&&e.remove(S),r.set(b,_)}function h(b){let A=r.get(b);if(A){let f=b.index;f!==null&&A.version<f.version&&m(b)}else m(b);return r.get(b)}function x(){for(let b in s){let A=s[b].deref();A!==void 0&&a(A)}}return{get:c,update:g,getWireframeAttribute:h,dispose:x}}function ZS(n,e,t){let i;function s(m){i=m}let r,o;function l(m){r=m.type,o=m.bytesPerElement}function a(m,h){n.drawElements(i,h,r,m*o),t.update(h,i,1)}function c(m,h,x){x!==0&&(n.drawElementsInstanced(i,h,r,m*o,x),t.update(h,i,x))}function g(m,h,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,m,0,x);let A=0;for(let f=0;f<x;f++)A+=h[f];t.update(A,i,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=g}function KS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:vn("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function jS(n,e,t){let i=new WeakMap,s=new vi;function r(o,l,a){let c=o.morphTargetInfluences,g=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=g!==void 0?g.length:0,h=i.get(l);if(h===void 0||h.count!==m){let D=function(){p.dispose(),i.delete(l),l.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let x=l.morphAttributes.position!==void 0,b=l.morphAttributes.normal!==void 0,A=l.morphAttributes.color!==void 0,f=l.morphAttributes.position||[],d=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],w=0;x===!0&&(w=1),b===!0&&(w=2),A===!0&&(w=3);let _=l.attributes.position.count*w,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*T*4*m),p=new Lu(S,_,T,m);p.type=gr,p.needsUpdate=!0;let E=w*4;for(let R=0;R<m;R++){let P=f[R],k=d[R],L=y[R],I=_*T*4*R;for(let O=0;O<P.count;O++){let V=O*E;x===!0&&(s.fromBufferAttribute(P,O),S[I+V+0]=s.x,S[I+V+1]=s.y,S[I+V+2]=s.z,S[I+V+3]=0),b===!0&&(s.fromBufferAttribute(k,O),S[I+V+4]=s.x,S[I+V+5]=s.y,S[I+V+6]=s.z,S[I+V+7]=0),A===!0&&(s.fromBufferAttribute(L,O),S[I+V+8]=s.x,S[I+V+9]=s.y,S[I+V+10]=s.z,S[I+V+11]=L.itemSize===4?s.w:1)}}h={count:m,texture:p,size:new Pn(_,T)},i.set(l,h),l.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let x=0;for(let A=0;A<c.length;A++)x+=c[A];let b=l.morphTargetsRelative?1:1-x;a.getUniforms().setValue(n,"morphTargetBaseInfluence",b),a.getUniforms().setValue(n,"morphTargetInfluences",c)}a.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function QS(n,e,t,i,s){let r=new WeakMap;function o(c){let g=s.render.frame,m=c.geometry,h=e.get(c,m);if(r.get(h)!==g&&(e.update(h),r.set(h,g)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==g&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,g))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==g&&(x.update(),r.set(x,g))}return h}function l(){r=new WeakMap}function a(c){let g=c.target;g.removeEventListener("dispose",a),i.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:o,dispose:l}}var eM={[xm]:"LINEAR_TONE_MAPPING",[ym]:"REINHARD_TONE_MAPPING",[vm]:"CINEON_TONE_MAPPING",[_m]:"ACES_FILMIC_TONE_MAPPING",[wm]:"AGX_TONE_MAPPING",[Sm]:"NEUTRAL_TONE_MAPPING",[bm]:"CUSTOM_TONE_MAPPING"};function tM(n,e,t,i,s,r){let o=new gs(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,g=new Ii;g.setAttribute("position",new Vi([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new Vi([0,2,0,0,2,0],2));let m=new ad({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new _t(g,m),x=new _d(-1,1,1,-1,0,1),b=null,A=null,f=!1,d,y=null,w=[],_=!1,T=performance.now();this.setSize=function(S,p){o.setSize(S,p),l!==null&&l.setSize(S,p),a!==null&&a.setSize(S,p);for(let E=0;E<w.length;E++){let D=w[E];D.setSize&&D.setSize(S,p)}},this.setEffects=function(S){w=S,_=w.length>0&&w[0].isRenderPass===!0;let p=o.width,E=o.height;w.length>0&&l===null&&(l=new gs(p,E,{type:Xr,depthBuffer:!1,stencilBuffer:!1}),a=new gs(p,E,{type:Xr,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&w.some(R=>R.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new zo(p,E),r===!0&&(c.format=lo,c.type=ul)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let R=0;R<w.length;R++){let P=w[R];P.setSize&&P.setSize(p,E),D&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,p){if(f||S.toneMapping===ao&&w.length===0)return!1;if(y=p,p!==null){let E=p.width,D=p.height;(o.width!==E||o.height!==D)&&this.setSize(E,D)}return _===!1&&S.setRenderTarget(o),d=S.toneMapping,S.toneMapping=ao,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=d,f=!0;let p=performance.now(),E=(p-T)/1e3;T=p;let D=o,R=l;for(let P=0;P<w.length;P++){let k=w[P];k.enabled!==!1&&(k.render(S,R,D,E),k.needsSwap!==!1&&(D=R,R=R===l?a:l))}if(b!==S.outputColorSpace||A!==S.toneMapping){b=S.outputColorSpace,A=S.toneMapping,m.defines={},Gn.getTransfer(b)===yi&&(m.defines.SRGB_TRANSFER="");let P=eM[A];P&&(m.defines[P]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(y),S.render(h,x),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),g.dispose(),m.dispose()}}var Iy=new ks,Py=new zo(1,1),Ly=new ku(1),Dy=new Lu,Ny=new nd,Uy=new Ou,cy=[],uy=[],hy=new Float32Array(16),fy=new Float32Array(9),dy=new Float32Array(4);function kc(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=cy[s];if(r===void 0&&(r=new Float32Array(s),cy[s]=r),e!==0){i.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,n[o].toArray(r,l)}return r}function ns(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function is(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function g0(n,e){let t=uy[e];t===void 0&&(t=new Int32Array(e),uy[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function nM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function iM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ns(t,e))return;n.uniform2fv(this.addr,e),is(t,e)}}function sM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ns(t,e))return;n.uniform3fv(this.addr,e),is(t,e)}}function rM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ns(t,e))return;n.uniform4fv(this.addr,e),is(t,e)}}function oM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ns(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),is(t,e)}else{if(ns(t,i))return;dy.set(i),n.uniformMatrix2fv(this.addr,!1,dy),is(t,i)}}function aM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ns(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),is(t,e)}else{if(ns(t,i))return;fy.set(i),n.uniformMatrix3fv(this.addr,!1,fy),is(t,i)}}function lM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ns(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),is(t,e)}else{if(ns(t,i))return;hy.set(i),n.uniformMatrix4fv(this.addr,!1,hy),is(t,i)}}function cM(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function uM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ns(t,e))return;n.uniform2iv(this.addr,e),is(t,e)}}function hM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ns(t,e))return;n.uniform3iv(this.addr,e),is(t,e)}}function fM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ns(t,e))return;n.uniform4iv(this.addr,e),is(t,e)}}function dM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function pM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ns(t,e))return;n.uniform2uiv(this.addr,e),is(t,e)}}function mM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ns(t,e))return;n.uniform3uiv(this.addr,e),is(t,e)}}function gM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ns(t,e))return;n.uniform4uiv(this.addr,e),is(t,e)}}function x0(n){return n.version===0&&(n.compareFunction=Um,n.needsUpdate=!0),n}function xM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=x0(Py):r=Iy,t.setTexture2D(e||r,s)}function yM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ny,s)}function vM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=x0(Ly):r=Uy,t.setTextureCube(e||r,s)}function _M(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Dy,s)}function bM(n){switch(n){case 5126:return nM;case 35664:return iM;case 35665:return sM;case 35666:return rM;case 35674:return oM;case 35675:return aM;case 35676:return lM;case 5124:case 35670:return cM;case 35667:case 35671:return uM;case 35668:case 35672:return hM;case 35669:case 35673:return fM;case 5125:return dM;case 36294:return pM;case 36295:return mM;case 36296:return gM;case 35678:case 36198:case 36298:case 36306:case 35682:return xM;case 35679:case 36299:case 36307:return yM;case 35680:case 36300:case 36308:case 36293:return vM;case 36289:case 36303:case 36311:case 36292:return _M}}function wM(n,e){n.uniform1fv(this.addr,e)}function SM(n,e){let t=kc(e,this.size,2);n.uniform2fv(this.addr,t)}function MM(n,e){let t=kc(e,this.size,3);n.uniform3fv(this.addr,t)}function EM(n,e){let t=kc(e,this.size,4);n.uniform4fv(this.addr,t)}function TM(n,e){let t=kc(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function AM(n,e){let t=kc(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function RM(n,e){let t=kc(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function CM(n,e){n.uniform1iv(this.addr,e)}function IM(n,e){n.uniform2iv(this.addr,e)}function PM(n,e){n.uniform3iv(this.addr,e)}function LM(n,e){n.uniform4iv(this.addr,e)}function DM(n,e){n.uniform1uiv(this.addr,e)}function NM(n,e){n.uniform2uiv(this.addr,e)}function UM(n,e){n.uniform3uiv(this.addr,e)}function FM(n,e){n.uniform4uiv(this.addr,e)}function OM(n,e,t){let i=this.cache,s=e.length,r=g0(t,s);ns(i,r)||(n.uniform1iv(this.addr,r),is(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=x0(Py):o=Iy;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function kM(n,e,t){let i=this.cache,s=e.length,r=g0(t,s);ns(i,r)||(n.uniform1iv(this.addr,r),is(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ny,r[o])}function zM(n,e,t){let i=this.cache,s=e.length,r=g0(t,s);ns(i,r)||(n.uniform1iv(this.addr,r),is(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=x0(Ly):o=Uy;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function BM(n,e,t){let i=this.cache,s=e.length,r=g0(t,s);ns(i,r)||(n.uniform1iv(this.addr,r),is(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Dy,r[o])}function HM(n){switch(n){case 5126:return wM;case 35664:return SM;case 35665:return MM;case 35666:return EM;case 35674:return TM;case 35675:return AM;case 35676:return RM;case 5124:case 35670:return CM;case 35667:case 35671:return IM;case 35668:case 35672:return PM;case 35669:case 35673:return LM;case 5125:return DM;case 36294:return NM;case 36295:return UM;case 36296:return FM;case 35678:case 36198:case 36298:case 36306:case 35682:return OM;case 35679:case 36299:case 36307:return kM;case 35680:case 36300:case 36308:case 36293:return zM;case 36289:case 36303:case 36311:case 36292:return BM}}var Km=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=bM(t.type)}},jm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=HM(t.type)}},Qm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},$m=/(\w+)(\])?(\[|\.)?/g;function py(n,e){n.seq.push(e),n.map[e.id]=e}function VM(n,e,t){let i=n.name,s=i.length;for($m.lastIndex=0;;){let r=$m.exec(i),o=$m.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){py(t,c===void 0?new Km(l,n,e):new jm(l,n,e));break}else{let m=t.map[l];m===void 0&&(m=new Qm(l),py(t,m)),t=m}}}var Fc=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);VM(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=i[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function my(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var WM=37297,GM=0;function qM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;i.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}var gy=new En;function XM(n){Gn._getMatrix(gy,Gn.workingColorSpace,n);let e=`mat3( ${gy.elements.map(t=>t.toFixed(4))} )`;switch(Gn.getTransfer(n)){case Iu:return[e,"LinearTransferOETF"];case yi:return[e,"sRGBTransferOETF"];default:return wn("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function xy(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+qM(n.getShaderSource(e),l)}else return r}function YM(n,e){let t=XM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $M={[xm]:"Linear",[ym]:"Reinhard",[vm]:"Cineon",[_m]:"ACESFilmic",[wm]:"AgX",[Sm]:"Neutral",[bm]:"Custom"};function JM(n,e){let t=$M[e];return t===void 0?(wn("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var h0=new he;function ZM(){Gn.getLuminanceCoefficients(h0);let n=h0.x.toFixed(4),e=h0.y.toFixed(4),t=h0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function KM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rh).join(`
`)}function jM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function QM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:l}}return t}function rh(n){return n!==""}function yy(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vy(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var eE=/^[ \t]*#include +<([\w\d./]+)>/gm;function eg(n){return n.replace(eE,tE)}function tE(n,e){let t=Ln[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return eg(t)}var nE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _y(n){return n.replace(nE,iE)}function iE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function by(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var sE={[Yu]:"SHADOWMAP_TYPE_PCF",[Lc]:"SHADOWMAP_TYPE_VSM"};function rE(n){return sE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var oE={[wa]:"ENVMAP_MODE_REFRACTION"};function aE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":oE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lE={[gm]:"ENVMAP_BLENDING_MULTIPLY",[zx]:"ENVMAP_BLENDING_MIX",[Bx]:"ENVMAP_BLENDING_ADD"};function cE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":lE[n.combine]||"ENVMAP_BLENDING_NONE"}function uE(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=rE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=aE(t),m=cE(t),h=KM(t),x=jM(r),b=s.createProgram(),A,f,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(rh).join(`
`),A.length>0&&(A+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(rh).join(`
`),f.length>0&&(f+=`
`)):(A=[by(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rh).join(`
`),f=[by(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+g:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ao?"#define TONE_MAPPING":"",t.toneMapping!==ao?Ln.tonemapping_pars_fragment:"",t.toneMapping!==ao?JM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ln.colorspace_pars_fragment,YM("linearToOutputTexel",t.outputColorSpace),ZM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rh).join(`
`)),o=eg(o),o=yy(o,t),o=vy(o,t),l=eg(l),l=yy(l,t),l=vy(l,t),o=_y(o),l=_y(l),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,A=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,f=["#define varying in",t.glslVersion===Fm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=d+A+o,w=d+f+l,_=my(s,s.VERTEX_SHADER,y),T=my(s,s.FRAGMENT_SHADER,w);s.attachShader(b,_),s.attachShader(b,T),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function S(R){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(b)||"",k=s.getShaderInfoLog(_)||"",L=s.getShaderInfoLog(T)||"",I=P.trim(),O=k.trim(),V=L.trim(),v=!0,$=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(v=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,_,T);else{let z=xy(s,_,"vertex"),F=xy(s,T,"fragment");vn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+z+`
`+F)}else I!==""?wn("WebGLProgram: Program Info Log:",I):(O===""||V==="")&&($=!1);$&&(R.diagnostics={runnable:v,programLog:I,vertexShader:{log:O,prefix:A},fragmentShader:{log:V,prefix:f}})}s.deleteShader(_),s.deleteShader(T),p=new Fc(s,b),E=QM(s,b)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(b,WM)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=GM++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=_,this.fragmentShader=T,this}var hE=0,tg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ng(e),t.set(e,i)),i}},ng=class{constructor(e){this.id=hE++,this.code=e,this.usedTimes=0}};function fE(n){return n===Sa||n===th||n===nh}function dE(n,e,t,i,s,r){let o=new Du,l=new tg,a=new Set,c=[],g=new Map,m=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(p){return a.add(p),p===0?"uv":`uv${p}`}function b(p,E,D,R,P,k){let L=R.fog,I=P.geometry,O=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,v=e.get(p.envMap||O,V),$=h[p.type],z=i.precision;p.precision!==null&&(z=i.getMaxPrecision(p.precision),z!==p.precision&&wn("WebGLProgram.getParameters:",p.precision,"not supported, using",z,"instead."));let F=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,J=F!==void 0?F.length:0,K=0;I.morphAttributes.position!==void 0&&(K=1),I.morphAttributes.normal!==void 0&&(K=2),I.morphAttributes.color!==void 0&&(K=3);let q,G,ne,se;if($){let Tt=uo[$];q=Tt.vertexShader,G=Tt.fragmentShader}else{q=p.vertexShader,G=p.fragmentShader;let Tt=l.getVertexShaderStage(p),dn=l.getFragmentShaderStage(p);l.update(p,Tt,dn),ne=Tt.id,se=dn.id}let Se=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),qe=P.isInstancedMesh===!0,Ke=P.isBatchedMesh===!0,et=!!p.map,Ht=!!p.matcap,ae=!!v,Le=ae&&v.isPMREMTexture===!0,$e=!!p.aoMap,Pe=!!p.lightMap,pe=!!p.bumpMap&&p.wireframe===!1,de=!!p.normalMap,Ve=!!p.displacementMap,ve=!!p.emissiveMap,ue=!!p.metalnessMap,De=!!p.roughnessMap,Je=p.anisotropy>0,B=p.clearcoat>0,ot=p.diffuseRoughness>0,yt=p.dispersion>0,vt=p.retroreflectivity>0,ye=p.iridescence>0,ze=p.sheen>0,Ee=p.transmission>0,u=Je&&!!p.anisotropyMap,U=B&&!!p.clearcoatMap,C=B&&!!p.clearcoatNormalMap,ee=B&&!!p.clearcoatRoughnessMap,Ie=ot&&!!p.diffuseRoughnessMap,ge=ye&&!!p.iridescenceMap,Ne=ye&&!!p.iridescenceThicknessMap,Ue=ze&&!!p.sheenColorMap,me=ze&&!!p.sheenRoughnessMap,Te=!!p.specularMap,ie=!!p.specularColorMap,ct=!!p.specularIntensityMap,Z=Ee&&!!p.transmissionMap,We=Ee&&!!p.thicknessMap,lt=!!p.gradientMap,ut=!!p.alphaMap,St=p.alphaTest>0,wt=!!p.alphaHash,en=!!p.extensions,nt=ao;p.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(nt=n.toneMapping);let tn=Le?v.isCompressedCubeTexture?v.image[0].mipmaps:v.mipmaps:null,Ut={shaderID:$,shaderType:p.type,shaderName:p.name,vertexShader:q,fragmentShader:G,defines:p.defines,customVertexShaderID:ne,customFragmentShaderID:se,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:z,batching:Ke,batchingColor:Ke&&P._colorsTexture!==null,instancing:qe,instancingColor:qe&&P.instanceColor!==null,instancingMorph:qe&&P.morphTexture!==null,outputColorSpace:Se===null?n.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:Gn.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:et,matcap:Ht,envMap:ae,envMapMode:ae&&v.mapping,envMapPMREM:Le,envMapMaxLod:Le?tn.length-1:null,envMapSize:Le?tn[0].width:null,aoMap:$e,lightMap:Pe,bumpMap:pe,normalMap:de,displacementMap:Ve,emissiveMap:ve,normalMapObjectSpace:de&&p.normalMapType===Wx,normalMapTangentSpace:de&&p.normalMapType===Lm,packedNormalMap:de&&p.normalMapType===Lm&&fE(p.normalMap.format),metalnessMap:ue,roughnessMap:De,anisotropy:Je,anisotropyMap:u,clearcoat:B,clearcoatMap:U,clearcoatNormalMap:C,clearcoatRoughnessMap:ee,diffuseRoughness:ot,diffuseRoughnessMap:Ie,dispersion:yt,retroreflection:vt,iridescence:ye,iridescenceMap:ge,iridescenceThicknessMap:Ne,sheen:ze,sheenColorMap:Ue,sheenRoughnessMap:me,specularMap:Te,specularColorMap:ie,specularIntensityMap:ct,transmission:Ee,transmissionMap:Z,thicknessMap:We,gradientMap:lt,opaque:p.transparent===!1&&p.blending===Dc&&p.alphaToCoverage===!1,alphaMap:ut,alphaTest:St,alphaHash:wt,combine:p.combine,mapUv:et&&x(p.map.channel),aoMapUv:$e&&x(p.aoMap.channel),lightMapUv:Pe&&x(p.lightMap.channel),bumpMapUv:pe&&x(p.bumpMap.channel),normalMapUv:de&&x(p.normalMap.channel),displacementMapUv:Ve&&x(p.displacementMap.channel),emissiveMapUv:ve&&x(p.emissiveMap.channel),metalnessMapUv:ue&&x(p.metalnessMap.channel),roughnessMapUv:De&&x(p.roughnessMap.channel),anisotropyMapUv:u&&x(p.anisotropyMap.channel),clearcoatMapUv:U&&x(p.clearcoatMap.channel),clearcoatNormalMapUv:C&&x(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&x(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ie&&x(p.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&x(p.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&x(p.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&x(p.sheenColorMap.channel),sheenRoughnessMapUv:me&&x(p.sheenRoughnessMap.channel),specularMapUv:Te&&x(p.specularMap.channel),specularColorMapUv:ie&&x(p.specularColorMap.channel),specularIntensityMapUv:ct&&x(p.specularIntensityMap.channel),transmissionMapUv:Z&&x(p.transmissionMap.channel),thicknessMapUv:We&&x(p.thicknessMap.channel),alphaMapUv:ut&&x(p.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(de||Je),vertexNormals:!!I.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(et||ut),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||I.attributes.normal===void 0&&de===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:j,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:K,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:nt,decodeVideoTexture:et&&p.map.isVideoTexture===!0&&Gn.getTransfer(p.map.colorSpace)===yi,decodeVideoTextureEmissive:ve&&p.emissiveMap.isVideoTexture===!0&&Gn.getTransfer(p.emissiveMap.colorSpace)===yi,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===oo,flipSided:p.side===xs,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:en&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(en&&p.extensions.multiDraw===!0||Ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ut.vertexUv1s=a.has(1),Ut.vertexUv2s=a.has(2),Ut.vertexUv3s=a.has(3),a.clear(),Ut}function A(p){let E=[];if(p.shaderID?E.push(p.shaderID):(E.push(p.customVertexShaderID),E.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)E.push(D),E.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(f(E,p),d(E,p)),E.push(p.customProgramCacheKey),E.join()}function f(p,E){p.push(E.precision),p.push(E.outputColorSpace),p.push(E.envMapMode),p.push(E.envMapPMREM),p.push(E.envMapMaxLod),p.push(E.envMapSize),p.push(E.mapUv),p.push(E.alphaMapUv),p.push(E.lightMapUv),p.push(E.aoMapUv),p.push(E.bumpMapUv),p.push(E.normalMapUv),p.push(E.displacementMapUv),p.push(E.emissiveMapUv),p.push(E.metalnessMapUv),p.push(E.roughnessMapUv),p.push(E.anisotropyMapUv),p.push(E.clearcoatMapUv),p.push(E.clearcoatNormalMapUv),p.push(E.clearcoatRoughnessMapUv),p.push(E.diffuseRoughnessMapUv),p.push(E.iridescenceMapUv),p.push(E.iridescenceThicknessMapUv),p.push(E.sheenColorMapUv),p.push(E.sheenRoughnessMapUv),p.push(E.specularMapUv),p.push(E.specularColorMapUv),p.push(E.specularIntensityMapUv),p.push(E.transmissionMapUv),p.push(E.thicknessMapUv),p.push(E.combine),p.push(E.fogExp2),p.push(E.sizeAttenuation),p.push(E.morphTargetsCount),p.push(E.numSunLights),p.push(E.numDirLights),p.push(E.numPointLights),p.push(E.numSpotLights),p.push(E.numSpotLightMaps),p.push(E.numHemiLights),p.push(E.numRectAreaLights),p.push(E.numSunLightShadows),p.push(E.numDirLightShadows),p.push(E.numPointLightShadows),p.push(E.numSpotLightShadows),p.push(E.numSpotLightShadowsWithMaps),p.push(E.numLightProbeGrids),p.push(E.shadowMapType),p.push(E.toneMapping),p.push(E.numClippingPlanes),p.push(E.numClipIntersection),p.push(E.depthPacking)}function d(p,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function y(p){let E=h[p.type],D;if(E){let R=uo[E];D=ny.clone(R.uniforms)}else D=p.uniforms;return D}function w(p,E){let D=g.get(E);return D!==void 0?++D.usedTimes:(D=new uE(n,E,p,s),c.push(D),g.set(E,D)),D}function _(p){if(--p.usedTimes===0){let E=c.indexOf(p);c[E]=c[c.length-1],c.pop(),g.delete(p.cacheKey),p.destroy()}}function T(p){l.remove(p)}function S(){l.dispose()}return{getParameters:b,getProgramCacheKey:A,getUniforms:y,acquireProgram:w,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:S}}function pE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function s(o,l,a){n.get(o)[l]=a}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function mE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function wy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Sy(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h){let x=0;return h.isInstancedMesh&&(x+=2),h.isSkinnedMesh&&(x+=1),x}function l(h,x,b,A,f,d){let y=n[e];return y===void 0?(y={id:h.id,object:h,geometry:x,material:b,materialVariant:o(h),groupOrder:A,renderOrder:h.renderOrder,z:f,group:d},n[e]=y):(y.id=h.id,y.object=h,y.geometry=x,y.material=b,y.materialVariant=o(h),y.groupOrder=A,y.renderOrder=h.renderOrder,y.z=f,y.group=d),e++,y}function a(h,x,b,A,f,d,y){y.reversedDepth===!0&&(f=-f);let w=l(h,x,b,A,f,d);b.transmission>0?i.push(w):b.transparent===!0?s.push(w):t.push(w)}function c(h,x,b,A,f,d){let y=l(h,x,b,A,f,d);b.transmission>0?i.unshift(y):b.transparent===!0?s.unshift(y):t.unshift(y)}function g(h,x){t.length>1&&t.sort(h||mE),i.length>1&&i.sort(x||wy),s.length>1&&s.sort(x||wy)}function m(){for(let h=e,x=n.length;h<x;h++){let b=n[h];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:m,sort:g}}function gE(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Sy,n.set(i,[o])):s>=r.length?(o=new Sy,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function xE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new he,color:new jn};break;case"SpotLight":t={position:new he,direction:new he,color:new jn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new he,color:new jn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new he,skyColor:new jn,groundColor:new jn};break;case"RectAreaLight":t={color:new jn,position:new he,halfWidth:new he,halfHeight:new he};break}return n[e.id]=t,t}}}function yE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pn};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pn};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pn,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var vE=0;function _E(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function bE(n){let e=new xE,t=yE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new he,r=new Tn,o=new Tn;function l(c){let g=0,m=0,h=0,x=0,b=0,A=0,f=0,d=0,y=0,w=0,_=0,T=0,S=0,p=0,E=0,D=0;c.sort(_E);for(let P=0,k=c.length;P<k;P++){let L=c[P],I=L.color,O=L.intensity,V=L.distance,v=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Sa?v=L.shadow.map.texture:v=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)g+=I.r*O,m+=I.g*O,h+=I.b*O;else if(L.isSunLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,F=t.get(L);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[b]=F,i.sunShadowMap[b]=v;let J=z.getViewportCount();for(let K=0;K<J;K++)i.sunShadowMatrix[A+K]=z.getMatrix(K),i.sunShadowCascade[A+K]=z._cascadeData[K];A+=J,b++}i.sun[x]=$,x++}else if(L.isDirectionalLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,F=t.get(L);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,i.directionalShadow[f]=F,i.directionalShadowMap[f]=v,i.directionalShadowMatrix[f]=L.shadow.matrix,T++}i.directional[f]=$,f++}else if(L.isSpotLight){let $=e.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(I).multiplyScalar(O),$.distance=V,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,i.spot[y]=$;let z=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,z.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[y]=z.matrix,L.castShadow){let F=t.get(L);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,i.spotShadow[y]=F,i.spotShadowMap[y]=v,p++}y++}else if(L.isRectAreaLight){let $=e.get(L);$.color.copy(I).multiplyScalar(O),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),i.rectArea[w]=$,w++}else if(L.isPointLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let z=L.shadow,F=t.get(L);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,F.shadowCameraNear=z.camera.near,F.shadowCameraFar=z.camera.far,i.pointShadow[d]=F,i.pointShadowMap[d]=v,i.pointShadowMatrix[d]=L.shadow.matrix,S++}i.point[d]=$,d++}else if(L.isHemisphereLight){let $=e.get(L);$.skyColor.copy(L.color).multiplyScalar(O),$.groundColor.copy(L.groundColor).multiplyScalar(O),i.hemi[_]=$,_++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Gt.LTC_FLOAT_1,i.rectAreaLTC2=Gt.LTC_FLOAT_2):(i.rectAreaLTC1=Gt.LTC_HALF_1,i.rectAreaLTC2=Gt.LTC_HALF_2)),i.ambient[0]=g,i.ambient[1]=m,i.ambient[2]=h;let R=i.hash;(R.sunLength!==x||R.directionalLength!==f||R.pointLength!==d||R.spotLength!==y||R.rectAreaLength!==w||R.hemiLength!==_||R.numSunShadows!==b||R.numDirectionalShadows!==T||R.numPointShadows!==S||R.numSpotShadows!==p||R.numSpotMaps!==E)&&(i.sun.length=x,i.directional.length=f,i.spot.length=y,i.rectArea.length=w,i.point.length=d,i.hemi.length=_,i.sunShadow.length=b,i.sunShadowMap.length=b,i.sunShadowMatrix.length=A,i.sunShadowCascade.length=A,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+E-D,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=D,R.sunLength=x,R.directionalLength=f,R.pointLength=d,R.spotLength=y,R.rectAreaLength=w,R.hemiLength=_,R.numSunShadows=b,R.numDirectionalShadows=T,R.numPointShadows=S,R.numSpotShadows=p,R.numSpotMaps=E,i.version=vE++)}function a(c,g){let m=0,h=0,x=0,b=0,A=0,f=0,d=g.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let _=c[y];if(_.isSunLight){let T=i.sun[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(d),m++}else if(_.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),h++}else if(_.isSpotLight){let T=i.spot[b];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),b++}else if(_.isRectAreaLight){let T=i.rectArea[A];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(d),o.identity(),r.copy(_.matrixWorld),r.premultiply(d),o.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),A++}else if(_.isPointLight){let T=i.point[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(d),x++}else if(_.isHemisphereLight){let T=i.hemi[f];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(d),f++}}}return{setup:l,setupView:a,state:i}}function My(n){let e=new bE(n),t=[],i=[],s=[];function r(m){g.camera=m,t.length=0,i.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):t.push(m)}function l(m){i.push(m)}function a(){e.setup(t),s.sort((m,h)=>m.priority-h.priority||m.id-h.id)}function c(m){e.setupView(t,m)}let g={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:g,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function wE(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new My(n),e.set(s,[l])):r>=o.length?(l=new My(n),o.push(l)):l=o[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var SE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ME=`uniform sampler2D shadow_pass;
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
}`,EE=[new he(1,0,0),new he(-1,0,0),new he(0,1,0),new he(0,-1,0),new he(0,0,1),new he(0,0,-1)],TE=[new he(0,-1,0),new he(0,-1,0),new he(0,0,1),new he(0,0,-1),new he(0,-1,0),new he(0,-1,0)],Ey=new Tn,sh=new he,Jm=new he;function AE(n,e,t){let i=new al,s=new Pn,r=new Pn,o=new vi,l=new ld,a=new cd,c={},g=t.maxTextureSize,m={[ba]:xs,[xs]:ba,[oo]:oo},h=new Wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pn},radius:{value:4}},vertexShader:SE,fragmentShader:ME}),x=h.clone();x.defines.HORIZONTAL_PASS=1;let b=new Ii;b.setAttribute("position",new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new _t(b,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yu;let d=this.type;this.render=function(S,p,E){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===Mx&&(wn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yu);let D=n.getRenderTarget(),R=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),k=n.state;k.setBlending(ll),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let L=d!==this.type;L&&p.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=S.length;I<O;I++){let V=S[I],v=V.shadow;if(v===void 0){wn("WebGLShadowMap:",V,"has no shadow.");continue}if(v.autoUpdate===!1&&v.needsUpdate===!1)continue;s.copy(v.mapSize);let $=v.getFrameExtents();s.multiply($),r.copy(v.mapSize),(s.x>g||s.y>g)&&(s.x>g&&(r.x=Math.floor(g/$.x),s.x=r.x*$.x,v.mapSize.x=r.x),s.y>g&&(r.y=Math.floor(g/$.y),s.y=r.y*$.y,v.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(v.camera._reversedDepth=z,v.map===null||L===!0){if(v.map!==null&&(v.map.depthTexture!==null&&(v.map.depthTexture.dispose(),v.map.depthTexture=null),v.map.dispose()),this.type===Lc){if(V.isPointLight){wn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}v.map=new gs(s.x,s.y,{format:Sa,type:Xr,minFilter:Ui,magFilter:Ui,generateMipmaps:!1}),v.map.texture.name=V.name+".shadowMap",v.map.depthTexture=new zo(s.x,s.y,gr),v.map.depthTexture.name=V.name+".shadowMapDepth",v.map.depthTexture.format=so,v.map.depthTexture.compareFunction=null,v.map.depthTexture.minFilter=_i,v.map.depthTexture.magFilter=_i}else V.isPointLight?(v.map=new oh(s.x),v.map.depthTexture=new ku(s.x,qr)):(v.map=new gs(s.x,s.y),v.map.depthTexture=new zo(s.x,s.y,qr)),v.map.depthTexture.name=V.name+".shadowMap",v.map.depthTexture.format=so,this.type===Yu?(v.map.depthTexture.compareFunction=z?Nm:Dm,v.map.depthTexture.minFilter=Ui,v.map.depthTexture.magFilter=Ui):(v.map.depthTexture.compareFunction=null,v.map.depthTexture.minFilter=_i,v.map.depthTexture.magFilter=_i);v.camera.updateProjectionMatrix()}v.map.isWebGLCubeRenderTarget!==!0&&(v.map.width!==s.x||v.map.height!==s.y)&&v.map.setSize(s.x,s.y);let F=v.map.isWebGLCubeRenderTarget?6:v.getViewportCount();V.isPointLight!==!0&&v.updateMatrices(V,E);let J=(v.camera.layers.mask&4294967294)!==0?v.camera.layers:E.layers;for(let K=0;K<F;K++){let q=v.getCamera(K);if(V.isPointLight){let G=v.camera,ne=v.matrix,se=V.distance||G.far;se!==G.far&&(G.far=se,G.updateProjectionMatrix()),sh.setFromMatrixPosition(V.matrixWorld),G.position.copy(sh),Jm.copy(G.position),Jm.add(EE[K]),G.up.copy(TE[K]),G.lookAt(Jm),G.updateMatrixWorld(),ne.makeTranslation(-sh.x,-sh.y,-sh.z),Ey.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),v._frustum.setFromProjectionMatrix(Ey,G.coordinateSystem,G.reversedDepth)}if(v.map.isWebGLCubeRenderTarget)n.setRenderTarget(v.map,K),n.clear();else{K===0&&(n.setRenderTarget(v.map),n.clear());let G=v.getViewport(K);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),k.viewport(o)}i=v.getFrustum(K),_(p,E,q,V,J,this.type)}v.isPointLightShadow!==!0&&this.type===Lc&&y(v,E),v.needsUpdate=!1}d=this.type,f.needsUpdate=!1,n.setRenderTarget(D,R,P)};function y(S,p){let E=e.update(A);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,x.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,x.needsUpdate=!0),S.mapPass===null?S.mapPass=new gs(s.x,s.y,{format:Sa,type:Xr}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(p,null,E,h,A,null),x.uniforms.shadow_pass.value=S.mapPass.texture,x.uniforms.resolution.value.set(S.map.width,S.map.height),x.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(p,null,E,x,A,null)}function w(S,p,E,D){let R=null,P=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)R=P;else if(R=E.isPointLight===!0?a:l,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let k=R.uuid,L=p.uuid,I=c[k];I===void 0&&(I={},c[k]=I);let O=I[L];O===void 0&&(O=R.clone(),I[L]=O,p.addEventListener("dispose",T)),R=O}if(R.visible=p.visible,R.wireframe=p.wireframe,D===Lc?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:m[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=n.properties.get(R);k.light=E}return R}function _(S,p,E,D,R,P){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===Lc)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let I=e.update(S),O=S.material;if(Array.isArray(O)){let V=I.groups;for(let v=0,$=V.length;v<$;v++){let z=V[v],F=O[z.materialIndex];if(F&&F.visible){let J=w(S,F,D,P);S.onBeforeShadow(n,S,p,E,I,J,z),n.renderBufferDirect(E,null,I,J,S,z),S.onAfterShadow(n,S,p,E,I,J,z)}}}else if(O.visible){let V=w(S,O,D,P);S.onBeforeShadow(n,S,p,E,I,V,null),n.renderBufferDirect(E,null,I,V,S,null),S.onAfterShadow(n,S,p,E,I,V,null)}}let L=S.children;for(let I=0,O=L.length;I<O;I++)_(L[I],p,E,D,R,P)}function T(S){S.target.removeEventListener("dispose",T);for(let E in c){let D=c[E],R=S.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function RE(n,e){function t(){let Z=!1,We=new vi,lt=null,ut=new vi(0,0,0,0);return{setMask:function(St){lt!==St&&!Z&&(n.colorMask(St,St,St,St),lt=St)},setLocked:function(St){Z=St},setClear:function(St,wt,en,nt,tn){tn===!0&&(St*=nt,wt*=nt,en*=nt),We.set(St,wt,en,nt),ut.equals(We)===!1&&(n.clearColor(St,wt,en,nt),ut.copy(We))},reset:function(){Z=!1,lt=null,ut.set(-1,0,0,0)}}}function i(){let Z=!1,We=!1,lt=null,ut=null,St=null;return{setReversed:function(wt){if(We!==wt){let en=e.get("EXT_clip_control");wt?en.clipControlEXT(en.LOWER_LEFT_EXT,en.ZERO_TO_ONE_EXT):en.clipControlEXT(en.LOWER_LEFT_EXT,en.NEGATIVE_ONE_TO_ONE_EXT),We=wt;let nt=St;St=null,this.setClear(nt)}},getReversed:function(){return We},setTest:function(wt){wt?j(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(wt){lt!==wt&&!Z&&(n.depthMask(wt),lt=wt)},setFunc:function(wt){if(We&&(wt=ey[wt]),ut!==wt){switch(wt){case Gf:n.depthFunc(n.NEVER);break;case qf:n.depthFunc(n.ALWAYS);break;case Xf:n.depthFunc(n.LESS);break;case Mc:n.depthFunc(n.LEQUAL);break;case Yf:n.depthFunc(n.EQUAL);break;case $f:n.depthFunc(n.GEQUAL);break;case Jf:n.depthFunc(n.GREATER);break;case Zf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=wt}},setLocked:function(wt){Z=wt},setClear:function(wt){St!==wt&&(St=wt,We&&(wt=1-wt),n.clearDepth(wt))},reset:function(){Z=!1,lt=null,ut=null,St=null,We=!1}}}function s(){let Z=!1,We=null,lt=null,ut=null,St=null,wt=null,en=null,nt=null,tn=null;return{setTest:function(Ut){Z||(Ut?j(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(Ut){We!==Ut&&!Z&&(n.stencilMask(Ut),We=Ut)},setFunc:function(Ut,Tt,dn){(lt!==Ut||ut!==Tt||St!==dn)&&(n.stencilFunc(Ut,Tt,dn),lt=Ut,ut=Tt,St=dn)},setOp:function(Ut,Tt,dn){(wt!==Ut||en!==Tt||nt!==dn)&&(n.stencilOp(Ut,Tt,dn),wt=Ut,en=Tt,nt=dn)},setLocked:function(Ut){Z=Ut},setClear:function(Ut){tn!==Ut&&(n.clearStencil(Ut),tn=Ut)},reset:function(){Z=!1,We=null,lt=null,ut=null,St=null,wt=null,en=null,nt=null,tn=null}}}let r=new t,o=new i,l=new s,a={},c=new WeakMap,g={},m={},h={},x=new WeakMap,b=[],A=null,f=!1,d=null,y=null,w=null,_=null,T=null,S=null,p=null,E=new jn(0,0,0),D=0,R=!1,P=null,k=null,L=null,I=null,O=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),v=!1,$=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(z)[1]),v=$>=1):z.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),v=$>=2);let F=null,J={},K=n.getParameter(n.SCISSOR_BOX),q=n.getParameter(n.VIEWPORT),G=new vi().fromArray(K),ne=new vi().fromArray(q);function se(Z,We,lt,ut){let St=new Uint8Array(4),wt=n.createTexture();n.bindTexture(Z,wt),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let en=0;en<lt;en++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(We,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(We+en,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return wt}let Se={};Se[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),Se[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Se[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),j(n.DEPTH_TEST),o.setFunc(Mc),de(!1),Ve(um),j(n.CULL_FACE),Pe(ll);function j(Z){g[Z]!==!0&&(n.enable(Z),g[Z]=!0)}function qe(Z){g[Z]!==!1&&(n.disable(Z),g[Z]=!1)}function Ke(Z,We){return Z===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===We&&h[n.READ_FRAMEBUFFER]===We?!1:(n.bindFramebuffer(n.FRAMEBUFFER,We),h[n.DRAW_FRAMEBUFFER]=We,h[n.READ_FRAMEBUFFER]=We,!0):h[Z]===We?!1:(n.bindFramebuffer(Z,We),h[Z]=We,!0)}function et(Z){return Z===n.FRAMEBUFFER&&(Z=n.DRAW_FRAMEBUFFER),h[Z]||null}function Ht(Z,We){let lt=b,ut=!1;if(Z){lt=x.get(We),lt===void 0&&(lt=[],x.set(We,lt));let St=Z.textures;if(lt.length!==St.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,en=St.length;wt<en;wt++)lt[wt]=n.COLOR_ATTACHMENT0+wt;lt.length=St.length,ut=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,ut=!0);ut&&n.drawBuffers(lt)}function ae(Z){return A!==Z?(n.useProgram(Z),A=Z,!0):!1}let Le={[cl]:n.FUNC_ADD,[Ex]:n.FUNC_SUBTRACT,[Tx]:n.FUNC_REVERSE_SUBTRACT};Le[Ax]=n.MIN,Le[Rx]=n.MAX;let $e={[$u]:n.ZERO,[Md]:n.ONE,[Ed]:n.SRC_COLOR,[pm]:n.SRC_ALPHA,[Nx]:n.SRC_ALPHA_SATURATE,[Lx]:n.DST_COLOR,[Ix]:n.DST_ALPHA,[Cx]:n.ONE_MINUS_SRC_COLOR,[mm]:n.ONE_MINUS_SRC_ALPHA,[Dx]:n.ONE_MINUS_DST_COLOR,[Px]:n.ONE_MINUS_DST_ALPHA,[Ux]:n.CONSTANT_COLOR,[Fx]:n.ONE_MINUS_CONSTANT_COLOR,[Ox]:n.CONSTANT_ALPHA,[kx]:n.ONE_MINUS_CONSTANT_ALPHA};function Pe(Z,We,lt,ut,St,wt,en,nt,tn,Ut){if(Z===ll){f===!0&&(qe(n.BLEND),f=!1);return}if(f===!1&&(j(n.BLEND),f=!0),Z!==Sd){if(Z!==d||Ut!==R){if((y!==cl||T!==cl)&&(n.blendEquation(n.FUNC_ADD),y=cl,T=cl),Ut)switch(Z){case Dc:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hm:n.blendFunc(n.ONE,n.ONE);break;case fm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:vn("WebGLState: Invalid blending: ",Z);break}else switch(Z){case Dc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hm:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fm:vn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dm:vn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:vn("WebGLState: Invalid blending: ",Z);break}w=null,_=null,S=null,p=null,E.set(0,0,0),D=0,d=Z,R=Ut}return}St=St||We,wt=wt||lt,en=en||ut,(We!==y||St!==T)&&(n.blendEquationSeparate(Le[We],Le[St]),y=We,T=St),(lt!==w||ut!==_||wt!==S||en!==p)&&(n.blendFuncSeparate($e[lt],$e[ut],$e[wt],$e[en]),w=lt,_=ut,S=wt,p=en),(nt.equals(E)===!1||tn!==D)&&(n.blendColor(nt.r,nt.g,nt.b,tn),E.copy(nt),D=tn),d=Z,R=!1}function pe(Z,We){Z.side===oo?qe(n.CULL_FACE):j(n.CULL_FACE);let lt=Z.side===xs;We&&(lt=!lt),de(lt),Z.blending===Dc&&Z.transparent===!1?Pe(ll):Pe(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let ut=Z.stencilWrite;l.setTest(ut),ut&&(l.setMask(Z.stencilWriteMask),l.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),l.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),ue(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function de(Z){P!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),P=Z)}function Ve(Z){Z!==wx?(j(n.CULL_FACE),Z!==k&&(Z===um?n.cullFace(n.BACK):Z===Sx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),k=Z}function ve(Z){Z!==L&&(v&&n.lineWidth(Z),L=Z)}function ue(Z,We,lt){Z?(j(n.POLYGON_OFFSET_FILL),(I!==We||O!==lt)&&(I=We,O=lt,o.getReversed()&&(We=-We,lt=-lt),n.polygonOffset(We,lt))):qe(n.POLYGON_OFFSET_FILL)}function De(Z){Z?j(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function Je(Z){Z===void 0&&(Z=n.TEXTURE0+V-1),F!==Z&&(n.activeTexture(Z),F=Z)}function B(Z,We,lt){lt===void 0&&(F===null?lt=n.TEXTURE0+V-1:lt=F);let ut=J[lt];ut===void 0&&(ut={type:void 0,texture:void 0},J[lt]=ut),(ut.type!==Z||ut.texture!==We)&&(F!==lt&&(n.activeTexture(lt),F=lt),n.bindTexture(Z,We||Se[Z]),ut.type=Z,ut.texture=We)}function ot(){let Z=J[F];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function yt(){try{n.compressedTexImage2D(...arguments)}catch(Z){vn("WebGLState:",Z)}}function vt(){try{n.compressedTexImage3D(...arguments)}catch(Z){vn("WebGLState:",Z)}}function ye(){try{n.texSubImage2D(...arguments)}catch(Z){vn("WebGLState:",Z)}}function ze(){try{n.texSubImage3D(...arguments)}catch(Z){vn("WebGLState:",Z)}}function Ee(){try{n.compressedTexSubImage2D(...arguments)}catch(Z){vn("WebGLState:",Z)}}function u(){try{n.compressedTexSubImage3D(...arguments)}catch(Z){vn("WebGLState:",Z)}}function U(){try{n.texStorage2D(...arguments)}catch(Z){vn("WebGLState:",Z)}}function C(){try{n.texStorage3D(...arguments)}catch(Z){vn("WebGLState:",Z)}}function ee(){try{n.texImage2D(...arguments)}catch(Z){vn("WebGLState:",Z)}}function Ie(){try{n.texImage3D(...arguments)}catch(Z){vn("WebGLState:",Z)}}function ge(Z){return m[Z]!==void 0?m[Z]:n.getParameter(Z)}function Ne(Z,We){m[Z]!==We&&(n.pixelStorei(Z,We),m[Z]=We)}function Ue(Z){G.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),G.copy(Z))}function me(Z){ne.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),ne.copy(Z))}function Te(Z,We){let lt=c.get(We);lt===void 0&&(lt=new WeakMap,c.set(We,lt));let ut=lt.get(Z);ut===void 0&&(ut=n.getUniformBlockIndex(We,Z.name),n.uniformBlockBinding(We,ut,ut),lt.set(Z,ut))}function ie(Z,We,lt){let St=c.get(We).get(Z);a[St]!==lt&&(n.bindBufferBase(n.UNIFORM_BUFFER,St,lt),a[St]=lt)}function ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),g={},m={},F=null,J={},h={},a={},x=new WeakMap,b=[],A=null,f=!1,d=null,y=null,w=null,_=null,T=null,S=null,p=null,E=new jn(0,0,0),D=0,R=!1,P=null,k=null,L=null,I=null,O=null,G.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:j,disable:qe,bindFramebuffer:Ke,getBoundFramebuffer:et,drawBuffers:Ht,useProgram:ae,setBlending:Pe,setMaterial:pe,setFlipSided:de,setCullFace:Ve,setLineWidth:ve,setPolygonOffset:ue,setScissorTest:De,activeTexture:Je,bindTexture:B,unbindTexture:ot,compressedTexImage2D:yt,compressedTexImage3D:vt,texImage2D:ee,texImage3D:Ie,pixelStorei:Ne,getParameter:ge,updateUBOMapping:Te,uniformBlockBinding:ie,texStorage2D:U,texStorage3D:C,texSubImage2D:ye,texSubImage3D:ze,compressedTexSubImage2D:Ee,compressedTexSubImage3D:u,scissor:Ue,viewport:me,reset:ct}}function CE(n,e,t,i,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pn,g=new WeakMap,m=new Set,h,x=new WeakMap,b=new Set,A=new FinalizationRegistry(U=>b.delete(U)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(U,C){return f?new OffscreenCanvas(U,C):Ec("canvas")}function y(U,C,ee){let Ie=1,ge=u(U);if((ge.width>ee||ge.height>ee)&&(Ie=ee/Math.max(ge.width,ge.height)),Ie<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Ne=Math.floor(Ie*ge.width),Ue=Math.floor(Ie*ge.height);h===void 0&&(h=d(Ne,Ue));let me=C?d(Ne,Ue):h;return me.width=Ne,me.height=Ue,me.getContext("2d").drawImage(U,0,0,Ne,Ue),wn("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Ne+"x"+Ue+")."),me}else return"data"in U&&wn("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),U;return U}function w(U){return U.type===gr&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function _(U){n.generateMipmap(U)}function T(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(U,C,ee,Ie,ge,Ne=!1){if(U!==null){if(n[U]!==void 0)return n[U];wn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ue;Ie&&(Ue=e.get("EXT_texture_norm16"),Ue||wn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=C;if(C===n.RED&&(ee===n.FLOAT&&(me=n.R32F),ee===n.HALF_FLOAT&&(me=n.R16F),ee===n.UNSIGNED_BYTE&&(me=n.R8),ee===n.UNSIGNED_SHORT&&Ue&&(me=Ue.R16_EXT),ee===n.SHORT&&Ue&&(me=Ue.R16_SNORM_EXT)),C===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(me=n.R8UI),ee===n.UNSIGNED_SHORT&&(me=n.R16UI),ee===n.UNSIGNED_INT&&(me=n.R32UI),ee===n.BYTE&&(me=n.R8I),ee===n.SHORT&&(me=n.R16I),ee===n.INT&&(me=n.R32I)),C===n.RG&&(ee===n.FLOAT&&(me=n.RG32F),ee===n.HALF_FLOAT&&(me=n.RG16F),ee===n.UNSIGNED_BYTE&&(me=n.RG8),ee===n.UNSIGNED_SHORT&&Ue&&(me=Ue.RG16_EXT),ee===n.SHORT&&Ue&&(me=Ue.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(ee===n.UNSIGNED_BYTE&&(me=n.RG8UI),ee===n.UNSIGNED_SHORT&&(me=n.RG16UI),ee===n.UNSIGNED_INT&&(me=n.RG32UI),ee===n.BYTE&&(me=n.RG8I),ee===n.SHORT&&(me=n.RG16I),ee===n.INT&&(me=n.RG32I)),C===n.RGB_INTEGER&&(ee===n.UNSIGNED_BYTE&&(me=n.RGB8UI),ee===n.UNSIGNED_SHORT&&(me=n.RGB16UI),ee===n.UNSIGNED_INT&&(me=n.RGB32UI),ee===n.BYTE&&(me=n.RGB8I),ee===n.SHORT&&(me=n.RGB16I),ee===n.INT&&(me=n.RGB32I)),C===n.RGBA_INTEGER&&(ee===n.UNSIGNED_BYTE&&(me=n.RGBA8UI),ee===n.UNSIGNED_SHORT&&(me=n.RGBA16UI),ee===n.UNSIGNED_INT&&(me=n.RGBA32UI),ee===n.BYTE&&(me=n.RGBA8I),ee===n.SHORT&&(me=n.RGBA16I),ee===n.INT&&(me=n.RGBA32I)),C===n.RGB&&(ee===n.UNSIGNED_SHORT&&Ue&&(me=Ue.RGB16_EXT),ee===n.SHORT&&Ue&&(me=Ue.RGB16_SNORM_EXT),ee===n.UNSIGNED_INT_5_9_9_9_REV&&(me=n.RGB9_E5),ee===n.UNSIGNED_INT_10F_11F_11F_REV&&(me=n.R11F_G11F_B10F)),C===n.RGBA){let Te=Ne?Iu:Gn.getTransfer(ge);ee===n.FLOAT&&(me=n.RGBA32F),ee===n.HALF_FLOAT&&(me=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(me=Te===yi?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT&&Ue&&(me=Ue.RGBA16_EXT),ee===n.SHORT&&Ue&&(me=Ue.RGBA16_SNORM_EXT),ee===n.UNSIGNED_SHORT_4_4_4_4&&(me=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(me=n.RGB5_A1)}return(me===n.R16F||me===n.R32F||me===n.RG16F||me===n.RG32F||me===n.RGBA16F||me===n.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function p(U,C){let ee;return U?C===null||C===qr||C===ul?ee=n.DEPTH24_STENCIL8:C===gr?ee=n.DEPTH32F_STENCIL8:C===Nc&&(ee=n.DEPTH24_STENCIL8,wn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===qr||C===ul?ee=n.DEPTH_COMPONENT24:C===gr?ee=n.DEPTH_COMPONENT32F:C===Nc&&(ee=n.DEPTH_COMPONENT16),ee}function E(U,C){return w(U)===!0||U.isFramebufferTexture&&U.minFilter!==_i&&U.minFilter!==Ui?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function D(U){let C=new WeakRef(U);i.get(U).__ref=C,b.add(C),A.register(U,C,C)}function R(U){let C=i.get(U).__ref;C!==void 0&&(b.delete(C),A.unregister(C))}function P(U){L(U.target)}function k(U){I(U.target)}function L(U){U.removeEventListener("dispose",P),R(U),V(U),U.isVideoTexture&&g.delete(U),U.isHTMLTexture&&m.delete(U)}function I(U){U.removeEventListener("dispose",k),R(U),$(U)}function O(){for(let U of b){let C=U.deref();C!==void 0&&(C.isRenderTarget===!0?I(C):L(C))}b.clear(),m.clear()}function V(U){let C=i.get(U);if(C.__webglInit===void 0)return;let ee=U.source,Ie=x.get(ee);if(Ie){let ge=Ie[C.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&v(U),Object.keys(Ie).length===0&&x.delete(ee)}i.remove(U)}function v(U){let C=i.get(U);n.deleteTexture(C.__webglTexture);let ee=U.source,Ie=x.get(ee);delete Ie[C.__cacheKey],o.memory.textures--}function $(U){let C=i.get(U);C.__depthDisposeCallback&&C.__depthDisposeCallback();let ee=U.depthTexture;if(ee&&ee.renderTarget===U&&L(ee),U.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(C.__webglFramebuffer[ge]))for(let Ne=0;Ne<C.__webglFramebuffer[ge].length;Ne++)n.deleteFramebuffer(C.__webglFramebuffer[ge][Ne]);else n.deleteFramebuffer(C.__webglFramebuffer[ge]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[ge])}else{if(Array.isArray(C.__webglFramebuffer))for(let ge=0;ge<C.__webglFramebuffer.length;ge++)n.deleteFramebuffer(C.__webglFramebuffer[ge]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ge=0;ge<C.__webglColorRenderbuffer.length;ge++)C.__webglColorRenderbuffer[ge]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[ge]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Ie=U.textures;for(let ge=0,Ne=Ie.length;ge<Ne;ge++){let Ue=i.get(Ie[ge]);Ue.__webglTexture&&(n.deleteTexture(Ue.__webglTexture),o.memory.textures--),i.remove(Ie[ge])}i.remove(U)}let z=0;function F(){z=0}function J(){return z}function K(U){z=U}function q(){let U=z;return U>=s.maxTextures&&wn("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,U}function G(U){let C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.mipmapsAutoUpdate),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function ne(U,C){let ee=i.get(U);if(U.isVideoTexture&&ze(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&ee.__version!==U.version){let Ie=U.image;if(Ie===null)wn("WebGLRenderer: Texture marked for update but no image data found.");else if(Ie.complete===!1)wn("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(ee,U,C);return}}else U.isExternalTexture&&(ee.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+C)}function se(U,C){let ee=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ee.__version!==U.version){Pe(ee,U,C);return}else U.isExternalTexture&&(ee.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+C)}function Se(U,C){let ee=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ee.__version!==U.version){Pe(ee,U,C);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+C)}function j(U,C){let ee=i.get(U);if(U.version>0&&ee.__version!==U.version){pe(ee,U,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+C)}let qe={[ga]:n.REPEAT,[no]:n.CLAMP_TO_EDGE,[Kf]:n.MIRRORED_REPEAT},Ke={[_i]:n.NEAREST,[Td]:n.NEAREST_MIPMAP_NEAREST,[Em]:n.NEAREST_MIPMAP_LINEAR,[Ui]:n.LINEAR,[Hx]:n.LINEAR_MIPMAP_NEAREST,[Ir]:n.LINEAR_MIPMAP_LINEAR},et={[qx]:n.NEVER,[Um]:n.ALWAYS,[Xx]:n.LESS,[Dm]:n.LEQUAL,[Yx]:n.EQUAL,[Nm]:n.GEQUAL,[$x]:n.GREATER,[Jx]:n.NOTEQUAL};function Ht(U,C){let ee=C.magFilter,Ie=C.minFilter;if(C.type===gr&&C.format!==so&&C.format!==lo&&e.has("OES_texture_float_linear")===!1&&((ee!==_i||Ie!==_i&&Ie!==Td)&&io("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ee=_i,Ie=Ie!==_i&&Ie!==Ui&&C.mipmaps.length>0?Td:_i),n.texParameteri(U,n.TEXTURE_WRAP_S,qe[C.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,qe[C.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,qe[C.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Ke[ee]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Ke[Ie]),C.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,et[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===_i||C.minFilter!==Em&&C.minFilter!==Ir||C.type===gr&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let ge=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function ae(U,C){let ee=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",P),D(C));let Ie=C.source,ge=x.get(Ie);ge===void 0&&(ge={},x.set(Ie,ge));let Ne=G(C);if(Ne!==U.__cacheKey){ge[Ne]===void 0&&(ge[Ne]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),ge[Ne].usedTimes++;let Ue=ge[U.__cacheKey];Ue!==void 0&&(ge[U.__cacheKey].usedTimes--,Ue.usedTimes===0&&v(C)),U.__cacheKey=Ne,U.__webglTexture=ge[Ne].texture}return ee}function Le(U,C,ee){return Math.floor(Math.floor(U/ee)/C)}function $e(U,C,ee,Ie){let Ne=U.updateRanges;if(Ne.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,ee,Ie,C.data);else{Ne.sort((ct,Z)=>ct.start-Z.start);let Ue=0;for(let ct=1;ct<Ne.length;ct++){let Z=Ne[Ue],We=Ne[ct],lt=Z.start+Z.count,ut=Le(We.start,C.width,4),St=Le(Z.start,C.width,4);We.start<=lt+1&&ut===St&&Le(We.start+We.count-1,C.width,4)===ut?Z.count=Math.max(Z.count,We.start+We.count-Z.start):(++Ue,Ne[Ue]=We)}Ne.length=Ue+1;let me=t.getParameter(n.UNPACK_ROW_LENGTH),Te=t.getParameter(n.UNPACK_SKIP_PIXELS),ie=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let ct=0,Z=Ne.length;ct<Z;ct++){let We=Ne[ct],lt=Math.floor(We.start/4),ut=Math.ceil(We.count/4),St=lt%C.width,wt=Math.floor(lt/C.width),en=ut,nt=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,St),t.pixelStorei(n.UNPACK_SKIP_ROWS,wt),t.texSubImage2D(n.TEXTURE_2D,0,St,wt,en,nt,ee,Ie,C.data)}U.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,me),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(n.UNPACK_SKIP_ROWS,ie)}}function Pe(U,C,ee){let Ie=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Ie=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Ie=n.TEXTURE_3D);let ge=ae(U,C),Ne=C.source;t.bindTexture(Ie,U.__webglTexture,n.TEXTURE0+ee);let Ue=i.get(Ne);if(Ne.version!==Ue.__version||ge===!0){if(t.activeTexture(n.TEXTURE0+ee),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let nt=Gn.getPrimaries(Gn.workingColorSpace),tn=C.colorSpace===Ho?null:Gn.getPrimaries(C.colorSpace),Ut=C.colorSpace===Ho||nt===tn?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let Te=y(C.image,!1,s.maxTextureSize);Te=Ee(C,Te);let ie=r.convert(C.format,C.colorSpace),ct=r.convert(C.type),Z=S(C.internalFormat,ie,ct,C.normalized,C.colorSpace,C.isVideoTexture);Ht(Ie,C);let We,lt=C.mipmaps,ut=C.isVideoTexture!==!0,St=Ue.__version===void 0||ge===!0,wt=Ne.dataReady,en=E(C,Te);if(C.isDepthTexture)Z=p(C.format===lo,C.type),St&&(ut?t.texStorage2D(n.TEXTURE_2D,1,Z,Te.width,Te.height):t.texImage2D(n.TEXTURE_2D,0,Z,Te.width,Te.height,0,ie,ct,null));else if(C.isDataTexture)if(lt.length>0){ut&&St&&t.texStorage2D(n.TEXTURE_2D,en,Z,lt[0].width,lt[0].height);for(let nt=0,tn=lt.length;nt<tn;nt++)We=lt[nt],ut?wt&&t.texSubImage2D(n.TEXTURE_2D,nt,0,0,We.width,We.height,ie,ct,We.data):t.texImage2D(n.TEXTURE_2D,nt,Z,We.width,We.height,0,ie,ct,We.data);C.generateMipmaps=!1}else ut?(St&&t.texStorage2D(n.TEXTURE_2D,en,Z,Te.width,Te.height),wt&&$e(C,Te,ie,ct)):t.texImage2D(n.TEXTURE_2D,0,Z,Te.width,Te.height,0,ie,ct,Te.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ut&&St&&t.texStorage3D(n.TEXTURE_2D_ARRAY,en,Z,lt[0].width,lt[0].height,Te.depth);for(let nt=0,tn=lt.length;nt<tn;nt++)if(We=lt[nt],C.format!==zs)if(ie!==null)if(ut){if(wt)if(C.layerUpdates.size>0){let Ut=Vm(We.width,We.height,C.format,C.type);for(let Tt of C.layerUpdates){let dn=We.data.subarray(Tt*Ut/We.data.BYTES_PER_ELEMENT,(Tt+1)*Ut/We.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,Tt,We.width,We.height,1,ie,dn)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,We.width,We.height,Te.depth,ie,We.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,Z,We.width,We.height,Te.depth,0,We.data,0,0);else wn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?wt&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,We.width,We.height,Te.depth,ie,ct,We.data):t.texImage3D(n.TEXTURE_2D_ARRAY,nt,Z,We.width,We.height,Te.depth,0,ie,ct,We.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ut&&St&&t.texStorage2D(n.TEXTURE_2D,en,Z,lt[0].width,lt[0].height);for(let nt=0,tn=lt.length;nt<tn;nt++)We=lt[nt],C.format!==zs?ie!==null?ut?wt&&t.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,We.width,We.height,ie,We.data):t.compressedTexImage2D(n.TEXTURE_2D,nt,Z,We.width,We.height,0,We.data):wn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?wt&&t.texSubImage2D(n.TEXTURE_2D,nt,0,0,We.width,We.height,ie,ct,We.data):t.texImage2D(n.TEXTURE_2D,nt,Z,We.width,We.height,0,ie,ct,We.data)}else if(C.isDataArrayTexture)if(ut){if(St&&t.texStorage3D(n.TEXTURE_2D_ARRAY,en,Z,Te.width,Te.height,Te.depth),wt)if(C.layerUpdates.size>0){let nt=Vm(Te.width,Te.height,C.format,C.type);for(let tn of C.layerUpdates){let Ut=Te.data.subarray(tn*nt/Te.data.BYTES_PER_ELEMENT,(tn+1)*nt/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tn,Te.width,Te.height,1,ie,ct,Ut)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,ie,ct,Te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Z,Te.width,Te.height,Te.depth,0,ie,ct,Te.data);else if(C.isData3DTexture)ut?(St&&t.texStorage3D(n.TEXTURE_3D,en,Z,Te.width,Te.height,Te.depth),wt&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,ie,ct,Te.data)):t.texImage3D(n.TEXTURE_3D,0,Z,Te.width,Te.height,Te.depth,0,ie,ct,Te.data);else if(C.isFramebufferTexture){if(St)if(ut)t.texStorage2D(n.TEXTURE_2D,en,Z,Te.width,Te.height);else{let nt=Te.width,tn=Te.height;for(let Ut=0;Ut<en;Ut++)t.texImage2D(n.TEXTURE_2D,Ut,Z,nt,tn,0,ie,ct,null),nt>>=1,tn>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let nt=n.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),Te.hasAttribute("drawable")||Te.setAttribute("drawable",""),Te.parentNode!==nt){nt.appendChild(Te),m.add(C),nt.onpaint=dn=>{let bn=dn.changedElements;for(let jt of m)bn.includes(jt.image)&&(jt.needsUpdate=!0)},nt.requestPaint();return}let tn;try{tn=nt.getElementImageDefaultSize(Te)}catch(dn){if(dn.name!=="InvalidStateError")throw dn;nt.requestPaint();return}let Ut=Math.ceil(tn.width),Tt=Math.ceil(tn.height);if(Ut===0||Tt===0)return;(St||U.__width!==Ut||U.__height!==Tt)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ut,Tt,0,n.RGBA,n.UNSIGNED_BYTE,null),U.__width=Ut,U.__height=Tt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Te,{width:Ut,height:Tt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(lt.length>0){if(ut&&St){let nt=u(lt[0]);t.texStorage2D(n.TEXTURE_2D,en,Z,nt.width,nt.height)}for(let nt=0,tn=lt.length;nt<tn;nt++)We=lt[nt],ut?wt&&t.texSubImage2D(n.TEXTURE_2D,nt,0,0,ie,ct,We):t.texImage2D(n.TEXTURE_2D,nt,Z,ie,ct,We);C.generateMipmaps=!1}else if(ut){if(St){let nt=u(Te);t.texStorage2D(n.TEXTURE_2D,en,Z,nt.width,nt.height)}wt&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie,ct,Te)}else t.texImage2D(n.TEXTURE_2D,0,Z,ie,ct,Te);w(C)&&C.mipmapsAutoUpdate===!0&&_(Ie),Ue.__version=Ne.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function pe(U,C,ee){if(C.image.length!==6)return;let Ie=ae(U,C),ge=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+ee);let Ne=i.get(ge);if(ge.version!==Ne.__version||Ie===!0){t.activeTexture(n.TEXTURE0+ee);let Ue=Gn.getPrimaries(Gn.workingColorSpace),me=C.colorSpace===Ho?null:Gn.getPrimaries(C.colorSpace),Te=C.colorSpace===Ho||Ue===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let ie=C.isCompressedTexture||C.image[0].isCompressedTexture,ct=C.image[0]&&C.image[0].isDataTexture,Z=[];for(let Tt=0;Tt<6;Tt++)!ie&&!ct?Z[Tt]=y(C.image[Tt],!0,s.maxCubemapSize):Z[Tt]=ct?C.image[Tt].image:C.image[Tt],Z[Tt]=Ee(C,Z[Tt]);let We=Z[0],lt=r.convert(C.format,C.colorSpace),ut=r.convert(C.type),St=S(C.internalFormat,lt,ut,C.normalized,C.colorSpace),wt=C.isVideoTexture!==!0,en=Ne.__version===void 0||Ie===!0,nt=ge.dataReady,tn=E(C,We);Ht(n.TEXTURE_CUBE_MAP,C);let Ut;if(C.isDepthTexture){if(St=p(C.format===lo,C.type),en)if(wt)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,St,We.width,We.height);else for(let Tt=0;Tt<6;Tt++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,We.width,We.height,0,lt,ut,null)}else if(ie){wt&&en&&t.texStorage2D(n.TEXTURE_CUBE_MAP,tn,St,We.width,We.height);for(let Tt=0;Tt<6;Tt++){Ut=Z[Tt].mipmaps;for(let dn=0;dn<Ut.length;dn++){let bn=Ut[dn];C.format!==zs?lt!==null?wt?nt&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,dn,0,0,bn.width,bn.height,lt,bn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,dn,St,bn.width,bn.height,0,bn.data):wn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?nt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,dn,0,0,bn.width,bn.height,lt,ut,bn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,dn,St,bn.width,bn.height,0,lt,ut,bn.data)}}}else{if(Ut=C.mipmaps,wt&&en){Ut.length>0&&tn++;let Tt=u(Z[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,tn,St,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(ct){wt?nt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,Z[Tt].width,Z[Tt].height,lt,ut,Z[Tt].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,Z[Tt].width,Z[Tt].height,0,lt,ut,Z[Tt].data);for(let dn=0;dn<Ut.length;dn++){let jt=Ut[dn].image[Tt].image;wt?nt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,dn+1,0,0,jt.width,jt.height,lt,ut,jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,dn+1,St,jt.width,jt.height,0,lt,ut,jt.data)}}else{wt?nt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,lt,ut,Z[Tt]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,lt,ut,Z[Tt]);for(let dn=0;dn<Ut.length;dn++){let bn=Ut[dn];wt?nt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,dn+1,0,0,lt,ut,bn.image[Tt]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,dn+1,St,lt,ut,bn.image[Tt])}}}w(C)&&C.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Ne.__version=ge.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function de(U,C,ee,Ie,ge,Ne){let Ue=r.convert(ee.format,ee.colorSpace),me=r.convert(ee.type),Te=S(ee.internalFormat,Ue,me,ee.normalized,ee.colorSpace),ie=i.get(C),ct=i.get(ee);if(ct.__renderTarget=C,!ie.__hasExternalTextures){let Z=Math.max(1,C.width>>Ne),We=Math.max(1,C.height>>Ne);ge===n.TEXTURE_3D||ge===n.TEXTURE_2D_ARRAY?t.texImage3D(ge,Ne,Te,Z,We,C.depth,0,Ue,me,null):t.texImage2D(ge,Ne,Te,Z,We,0,Ue,me,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),ye(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ie,ge,ct.__webglTexture,0,vt(C)):(ge===n.TEXTURE_2D||ge>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Ie,ge,ct.__webglTexture,Ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(U,C,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,U),C.depthBuffer){let Ie=C.depthTexture,ge=Ie&&Ie.isDepthTexture?Ie.type:null,Ne=p(C.stencilBuffer,ge),Ue=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(C),Ne,C.width,C.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(C),Ne,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,U)}else{let Ie=C.textures;for(let ge=0;ge<Ie.length;ge++){let Ne=Ie[ge],Ue=r.convert(Ne.format,Ne.colorSpace),me=r.convert(Ne.type),Te=S(Ne.internalFormat,Ue,me,Ne.normalized,Ne.colorSpace);ye(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(C),Te,C.width,C.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(C),Te,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Te,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ve(U,C,ee){let Ie=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ge=i.get(C.depthTexture);ge.__renderTarget=C;let Ne=Ie?C.depthTexture.image[0]:C.depthTexture.image;(!ge.__webglTexture||Ne.width!==C.width||Ne.height!==C.height)&&(Ne.width=C.width,Ne.height=C.height,C.depthTexture.needsUpdate=!0),Ie?j(C.depthTexture,0):ne(C.depthTexture,0);let Ue=ge.__webglTexture,me=vt(C),Te=Ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+ee:n.TEXTURE_2D,ie=C.depthTexture.format===lo?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===so)ye(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,Te,Ue,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,ie,Te,Ue,0);else if(C.depthTexture.format===lo)ye(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,Te,Ue,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,ie,Te,Ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(U){let C=i.get(U),ee=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){let Ie=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Ie){let ge=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Ie.removeEventListener("dispose",ge)};Ie.addEventListener("dispose",ge),C.__depthDisposeCallback=ge}C.__boundDepthTexture=Ie}if(U.depthTexture&&!C.__autoAllocateDepthBuffer)if(ee)for(let Ie=0;Ie<6;Ie++)ve(C.__webglFramebuffer[Ie],U,Ie);else U.texture.mipmaps.length>0?ve(C.__webglFramebuffer[0],U,0):ve(C.__webglFramebuffer,U,0);else if(ee){C.__webglDepthbuffer=[];for(let Ie=0;Ie<6;Ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[Ie]),C.__webglDepthbuffer[Ie]===void 0)C.__webglDepthbuffer[Ie]=n.createRenderbuffer(),Ve(C.__webglDepthbuffer[Ie],U,!1);else{let ge=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=C.__webglDepthbuffer[Ie];n.bindRenderbuffer(n.RENDERBUFFER,Ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,Ne)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Ve(C.__webglDepthbuffer,U,!1);else{let ge=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,Ne)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function De(U,C,ee){let Ie=i.get(U);C!==void 0&&de(Ie.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&ue(U)}function Je(U){let C=U.texture,ee=i.get(U),Ie=i.get(C);U.addEventListener("dispose",k),D(U);let ge=U.textures,Ne=U.isWebGLCubeRenderTarget===!0,Ue=ge.length>1;if(Ue||(Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture()),Ie.__version=C.version,o.memory.textures++),Ne){ee.__webglFramebuffer=[];for(let me=0;me<6;me++)if(C.mipmaps.length>0){ee.__webglFramebuffer[me]=[];for(let Te=0;Te<C.mipmaps.length;Te++)ee.__webglFramebuffer[me][Te]=n.createFramebuffer()}else ee.__webglFramebuffer[me]=n.createFramebuffer()}else{if(C.mipmaps.length>0){ee.__webglFramebuffer=[];for(let me=0;me<C.mipmaps.length;me++)ee.__webglFramebuffer[me]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let me=0,Te=ge.length;me<Te;me++){let ie=i.get(ge[me]);ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&ye(U)===!1){ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let me=0;me<ge.length;me++){let Te=ge[me];ee.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[me]);let ie=r.convert(Te.format,Te.colorSpace),ct=r.convert(Te.type),Z=S(Te.internalFormat,ie,ct,Te.normalized,Te.colorSpace,U.isXRRenderTarget===!0),We=vt(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,We,Z,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,ee.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),Ve(ee.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ne){t.bindTexture(n.TEXTURE_CUBE_MAP,Ie.__webglTexture),Ht(n.TEXTURE_CUBE_MAP,C);for(let me=0;me<6;me++)if(C.mipmaps.length>0)for(let Te=0;Te<C.mipmaps.length;Te++)de(ee.__webglFramebuffer[me][Te],U,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Te);else de(ee.__webglFramebuffer[me],U,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);w(C)?_(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Ue){for(let me=0,Te=ge.length;me<Te;me++){let ie=ge[me],ct=i.get(ie),Z=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Z=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,ct.__webglTexture),Ht(Z,ie),de(ee.__webglFramebuffer,U,ie,n.COLOR_ATTACHMENT0+me,Z,0),w(ie)&&_(Z)}t.unbindTexture()}else{let me=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(me=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,Ie.__webglTexture),Ht(me,C),C.mipmaps.length>0)for(let Te=0;Te<C.mipmaps.length;Te++)de(ee.__webglFramebuffer[Te],U,C,n.COLOR_ATTACHMENT0,me,Te);else de(ee.__webglFramebuffer,U,C,n.COLOR_ATTACHMENT0,me,0);w(C)?_(me):C.mipmaps.length>0&&n.texParameteri(me,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&ue(U)}function B(U){let C=U.textures;for(let ee=0,Ie=C.length;ee<Ie;ee++){let ge=C[ee];if(w(ge)&&ge.mipmapsAutoUpdate===!0){let Ne=T(U),Ue=i.get(ge).__webglTexture;t.bindTexture(Ne,Ue),_(Ne),t.unbindTexture()}}}let ot=[];function yt(U){if(U.samples>0){if(ye(U)===!1){let C=U.textures,ee=U.width,Ie=U.height,ge=n.COLOR_BUFFER_BIT,Ne=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(U),me=C.length>1;if(me)for(let ie=0;ie<C.length;ie++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let ie=0;ie<C.length;ie++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ge|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ge|=n.STENCIL_BUFFER_BIT)),me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[ie]);let ct=i.get(C[ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ct,0)}n.blitFramebuffer(0,0,ee,Ie,0,0,ee,Ie,ge,n.NEAREST),a===!0&&(ot.length=0,ot.push(n.COLOR_ATTACHMENT0+ie),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&ot.push(Ne),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ot))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let ie=0;ie<C.length;ie++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[ie]);let ct=i.get(C[ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.TEXTURE_2D,ct,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&a){let C=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function vt(U){return Math.min(s.maxSamples,U.samples)}function ye(U){let C=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ze(U){let C=o.render.frame;g.get(U)!==C&&(g.set(U,C),U.update())}function Ee(U,C){let ee=U.colorSpace,Ie=U.format,ge=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ee!==sl&&ee!==Ho&&(Gn.getTransfer(ee)===yi?(Ie!==zs||ge!==mr)&&wn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):vn("WebGLTextures: Unsupported texture color space:",ee)),C}function u(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=F,this.getTextureUnits=J,this.setTextureUnits=K,this.setTexture2D=ne,this.setTexture2DArray=se,this.setTexture3D=Se,this.setTextureCube=j,this.rebindTextures=De,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ye,this.dispose=O}function IE(n,e){function t(i,s=Ho){let r,o=Gn.getTransfer(s);if(i===mr)return n.UNSIGNED_BYTE;if(i===Rd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tm)return n.BYTE;if(i===Am)return n.SHORT;if(i===Nc)return n.UNSIGNED_SHORT;if(i===Ad)return n.INT;if(i===qr)return n.UNSIGNED_INT;if(i===gr)return n.FLOAT;if(i===Xr)return n.HALF_FLOAT;if(i===Im)return n.ALPHA;if(i===Pm)return n.RGB;if(i===zs)return n.RGBA;if(i===so)return n.DEPTH_COMPONENT;if(i===lo)return n.DEPTH_STENCIL;if(i===Uc)return n.RED;if(i===Id)return n.RED_INTEGER;if(i===Sa)return n.RG;if(i===Pd)return n.RG_INTEGER;if(i===Ld)return n.RGBA_INTEGER;if(i===Ku||i===ju||i===Qu||i===eh)if(o===yi)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ku)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ju)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===eh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ku)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ju)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===eh)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dd||i===Nd||i===Ud||i===Fd)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Dd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ud)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Od||i===kd||i===zd||i===Bd||i===Hd||i===th||i===Vd)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Od||i===kd)return o===yi?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zd)return o===yi?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bd)return r.COMPRESSED_R11_EAC;if(i===Hd)return r.COMPRESSED_SIGNED_R11_EAC;if(i===th)return r.COMPRESSED_RG11_EAC;if(i===Vd)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Wd||i===Gd||i===qd||i===Xd||i===Yd||i===$d||i===Jd||i===Zd||i===Kd||i===jd||i===Qd||i===e0||i===t0||i===n0)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wd)return o===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gd)return o===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qd)return o===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xd)return o===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yd)return o===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$d)return o===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jd)return o===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zd)return o===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kd)return o===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jd)return o===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qd)return o===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===e0)return o===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===t0)return o===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===n0)return o===yi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===i0||i===s0||i===r0)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===i0)return o===yi?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===s0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===r0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===o0||i===a0||i===nh||i===l0)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===o0)return r.COMPRESSED_RED_RGTC1_EXT;if(i===a0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===l0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ul?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var PE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LE=`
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

}`,ig=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new zu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Wi({vertexShader:PE,fragmentShader:LE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new Mi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sg=class extends ro{constructor(e,t){super();let i=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,g=null,m=null,h=null,x=null,b=null,A=typeof XRWebGLBinding<"u",f=new ig,d={},y=t.getContextAttributes(),w=null,_=null,T=[],S=[],p=new Pn,E=null,D=null,R=new es;R.viewport=new vi;let P=new es;P.viewport=new vi;let k=[R,P],L=new bd,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ne=T[G];return ne===void 0&&(ne=new Rc,T[G]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(G){let ne=T[G];return ne===void 0&&(ne=new Rc,T[G]=ne),ne.getGripSpace()},this.getHand=function(G){let ne=T[G];return ne===void 0&&(ne=new Rc,T[G]=ne),ne.getHandSpace()};function V(G){let ne=S.indexOf(G.inputSource);if(ne===-1)return;let se=T[ne];se!==void 0&&(se.update(G.inputSource,G.frame,c||o),se.dispatchEvent({type:G.type,data:G.inputSource}))}function v(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",v),s.removeEventListener("inputsourceschange",$);for(let G=0;G<T.length;G++){let ne=S[G];ne!==null&&(S[G]=null,T[G].disconnect(ne))}I=null,O=null,f.reset();for(let G in d)delete d[G];if(e.setRenderTarget(w),x=null,h=null,m=null,s=null,_=null,q.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(p.width,p.height,!1),D!==null){let G=D.camera;G.fov=D.fov,G.zoom=D.zoom,G.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&wn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){l=G,i.isPresenting===!0&&wn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return h!==null?h:x},this.getBinding=function(){return m===null&&A&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",v),s.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(p),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,Se=null,j=null;y.depth&&(j=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=y.stencil?lo:so,Se=y.stencil?ul:qr);let qe={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};m=this.getBinding(),h=m.createProjectionLayer(qe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new gs(h.textureWidth,h.textureHeight,{format:zs,type:mr,depthTexture:new zo(h.textureWidth,h.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let se={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),_=new gs(x.framebufferWidth,x.framebufferHeight,{format:zs,type:mr,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),q.setContext(s),q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function $(G){for(let ne=0;ne<G.removed.length;ne++){let se=G.removed[ne],Se=S.indexOf(se);Se>=0&&(S[Se]=null,T[Se].disconnect(se))}for(let ne=0;ne<G.added.length;ne++){let se=G.added[ne],Se=S.indexOf(se);if(Se===-1){for(let qe=0;qe<T.length;qe++)if(qe>=S.length){S.push(se),Se=qe;break}else if(S[qe]===null){S[qe]=se,Se=qe;break}if(Se===-1)break}let j=T[Se];j&&j.connect(se)}}function z(G,ne){ne===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ne.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let ne=G.near,se=G.far;f.texture!==null&&(f.depthNear>0&&(ne=f.depthNear),f.depthFar>0&&(se=f.depthFar)),L.near=P.near=R.near=ne,L.far=P.far=R.far=se,(I!==L.near||O!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,O=L.far),L.layers.mask=G.layers.mask|6,R.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let Se=G.parent,j=L.cameras;z(L,Se);for(let qe=0;qe<j.length;qe++)z(j[qe],Se);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&G.isPerspectiveCamera&&(D={camera:G,fov:G.fov,zoom:G.zoom}),F(G,L,Se)};function F(G,ne,se){se===null?G.matrix.copy(ne.matrixWorld):(G.matrix.copy(se.matrixWorld),G.matrix.invert(),G.matrix.multiply(ne.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ne.projectionMatrix),G.projectionMatrixInverse.copy(ne.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Qf*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&x===null))return a},this.setFoveation=function(G){a=G,h!==null&&(h.fixedFoveation=G),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=G)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(L)},this.getCameraTexture=function(G){return d[G]};let J=null;function K(G,ne){if(g=ne.getViewerPose(c||o),b=ne,g!==null){let se=g.views;x!==null&&(e.setRenderTargetFramebuffer(_,x.framebuffer),e.setRenderTarget(_));let Se=!1;se.length!==L.cameras.length&&(L.cameras.length=0,Se=!0);for(let et=0;et<se.length;et++){let Ht=se[et],ae=null;if(x!==null)ae=x.getViewport(Ht);else{let $e=m.getViewSubImage(h,Ht);ae=$e.viewport,et===0&&(e.setRenderTargetTextures(_,$e.colorTexture,$e.depthStencilTexture),e.setRenderTarget(_))}let Le=k[et];Le===void 0&&(Le=new es,Le.layers.enable(et),Le.viewport=new vi,k[et]=Le),Le.matrix.fromArray(Ht.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Ht.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(ae.x,ae.y,ae.width,ae.height),et===0&&(L.matrix.copy(Le.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Se===!0&&L.cameras.push(Le)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){m=i.getBinding();let et=m.getDepthInformation(se[0]);et&&et.isValid&&et.texture&&f.init(et,s.renderState)}if(j&&j.includes("camera-access")&&A){e.state.unbindTexture(),m=i.getBinding();for(let et=0;et<se.length;et++){let Ht=se[et].camera;if(Ht){let ae=d[Ht];ae||(ae=new zu,d[Ht]=ae);let Le=m.getCameraImage(Ht);ae.sourceTexture=Le}}}}for(let se=0;se<T.length;se++){let Se=S[se],j=T[se];Se!==null&&j!==void 0&&j.update(Se,ne,c||o)}J&&J(G,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),b=null}let q=new Ty;q.setAnimationLoop(K),this.setAnimationLoop=function(G){J=G},this.dispose=function(){}}},DE=new Tn,Fy=new En;Fy.set(-1,0,0,0,1,0,0,0,1);function NE(n,e){function t(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function i(f,d){d.color.getRGB(f.fogColor.value,zm(n)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function s(f,d,y,w,_){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(f,d):d.isMeshLambertMaterial?(r(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(f,d),m(f,d)):d.isMeshPhongMaterial?(r(f,d),g(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(f,d),h(f,d),d.isMeshPhysicalMaterial&&x(f,d,_)):d.isMeshMatcapMaterial?(r(f,d),b(f,d)):d.isMeshDepthMaterial?r(f,d):d.isMeshDistanceMaterial?(r(f,d),A(f,d)):d.isMeshNormalMaterial?r(f,d):d.isLineBasicMaterial?(o(f,d),d.isLineDashedMaterial&&l(f,d)):d.isPointsMaterial?a(f,d,y,w):d.isSpriteMaterial?c(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,t(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===xs&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,t(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===xs&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,t(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,t(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let y=e.get(d),w=y.envMap,_=y.envMapRotation;w&&(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(DE.makeRotationFromEuler(_)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Fy),f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,f.aoMapTransform))}function o(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform))}function l(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function a(f,d,y,w){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*y,f.scale.value=w*.5,d.map&&(f.map.value=d.map,t(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function g(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function m(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function h(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function x(f,d,y){f.ior.value=d.ior,d.diffuseRoughness>0&&(f.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===xs&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.retroreflectivity>0&&(f.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,f.specularIntensityMapTransform))}function b(f,d){d.matcap&&(f.matcap.value=d.matcap)}function A(f,d){let y=e.get(d).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function UE(n,e,t,i){let s={},r={};function o(y,w){let _=w.program;i.uniformBlockBinding(y,_,s[y.id])}function l(y,w){let _=s[y.id];_===void 0&&(b(y),_=a(y),s[y.id]=_,y.addEventListener("dispose",f));let T=w.program;i.updateUBOMapping(y,T);let S=e.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function a(y){let w=n.createBuffer(),_=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,_,T),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],_=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let S=0,p=_.length;S<p;S++){let E=_[S];if(Array.isArray(E))for(let D=0,R=E.length;D<R;D++)g(E[D],S,D,T);else g(E,S,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(y,w,_,T){if(h(y,w,_,T)===!0){let S=y.__offset,p=y.value;if(Array.isArray(p)){let E=0;for(let D=0;D<p.length;D++){let R=p[D],P=A(R,!0);m(R,y.__data,E),E+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else m(p,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function m(y,w,_){typeof y=="number"||typeof y=="boolean"?w[_]=y:y.isMatrix3?(w[_]=y.elements[0],w[_+1]=y.elements[1],w[_+2]=y.elements[2],w[_+3]=0,w[_+4]=y.elements[3],w[_+5]=y.elements[4],w[_+6]=y.elements[5],w[_+7]=0,w[_+8]=y.elements[6],w[_+9]=y.elements[7],w[_+10]=y.elements[8],w[_+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-_),_):y.toArray(w,_)}function h(y,w,_,T){let S=y.value,p=w+"_"+_;if(Array.isArray(S)){T[p]===void 0&&(T[p]=[]);let E=T[p],D=!1;for(let R=0;R<S.length;R++)x(S[R],E,R)===!0&&(D=!0);return D}return x(S,T,p)}function x(y,w,_){if(w[_]===void 0)return typeof y=="number"||typeof y=="boolean"?w[_]=y:ArrayBuffer.isView(y)?w[_]=y.slice():w[_]=y.clone(),!0;{let T=w[_];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return w[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function b(y){let w=y.uniforms,_=0,T=16;for(let p=0,E=w.length;p<E;p++){let D=Array.isArray(w[p])?w[p]:[w[p]];for(let R=0,P=D.length;R<P;R++){let k=D[R],L=Array.isArray(k.value)?k.value:[k.value],I=Array.isArray(w[p])||Array.isArray(k.value),O=_;for(let v=0,$=L.length;v<$;v++){let z=L[v],F=A(z,I),J=_%T,K=J%F.boundary,q=J+K;_+=K,q!==0&&T-q<F.storage&&(_+=T-q),v===0&&(O=_),_+=F.storage}let V=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new V((_-O)/Float32Array.BYTES_PER_ELEMENT),k.__offset=O}}let S=_%T;return S>0&&(_+=T-S),y.__size=_,y.__cache={},this}function A(y,w){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?wn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):wn("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function f(y){let w=y.target;w.removeEventListener("dispose",f),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function d(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:l,dispose:d}}var FE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),co=null;function OE(){return co===null&&(co=new dr(FE,16,16,Sa,Xr),co.name="DFG_LUT",co.minFilter=Ui,co.magFilter=Ui,co.wrapS=no,co.wrapT=no,co.generateMipmaps=!1,co.needsUpdate=!0),co}var m0=class{constructor(e={}){let{canvas:t=Kx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:x=mr}=e;this.isWebGLRenderer=!0;let b;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=i.getContextAttributes().alpha}else b=o;let A=x,f=new Set([Ld,Pd,Id]),d=new Set([mr,qr,Nc,ul,Rd,Cd]),y=new Uint32Array(4),w=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,p=[],E=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ao,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,k=null,L=null,I=null,O=null;this._outputColorSpace=fr;let V=0,v=0,$=null,z=-1,F=null,J=new vi,K=new vi,q=null,G=new jn(0),ne=0,se=t.width,Se=t.height,j=1,qe=null,Ke=null,et=new vi(0,0,se,Se),Ht=new vi(0,0,se,Se),ae=!1,Le=new al,$e=new rd,Pe=!1,pe=!1,de=new Tn,Ve=new he,ve=new vi,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Je(){return $===null?j:1}let B=i;function ot(N,re){return t.getContext(N,re)}let yt,vt,ye,ze,Ee,u,U,C,ee,Ie,ge,Ne,Ue,me,Te,ie,ct,Z,We,lt,ut,St,wt;try{let N={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:g,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",tn,!1),t.addEventListener("webglcontextrestored",Ut,!1),t.addEventListener("webglcontextcreationerror",Tt,!1),B===null){let re="webgl2";if(B=ot(re,N),B===null)throw ot(re)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}en()}catch(N){throw t.removeEventListener("webglcontextlost",tn,!1),t.removeEventListener("webglcontextrestored",Ut,!1),t.removeEventListener("webglcontextcreationerror",Tt,!1),vn("WebGLRenderer: "+N.message),N}function en(){yt=new $S(B),yt.init(),ut=new IE(B,yt),vt=new OS(B,yt,e,ut),ye=new RE(B,yt),vt.reversedDepthBuffer&&h&&ye.buffers.depth.setReversed(!0),L=B.createFramebuffer(),I=B.createFramebuffer(),O=B.createFramebuffer(),ze=new KS(B),Ee=new pE,u=new CE(B,yt,ye,Ee,vt,ut,ze),U=new YS(R),C=new Z2(B),St=new US(B,C),ee=new JS(B,C,ze,St),Ie=new QS(B,ee,C,St,ze),Z=new jS(B,vt,u),Te=new kS(Ee),ge=new dE(R,U,yt,vt,St,Te),Ne=new NE(R,Ee),Ue=new gE,me=new wE(yt),ct=new NS(R,U,ye,Ie,b,a),ie=new AE(R,Ie,vt),wt=new UE(B,ze,vt,ye),We=new FS(B,yt,ze),lt=new ZS(B,yt,ze),ze.programs=ge.programs,R.capabilities=vt,R.extensions=yt,R.properties=Ee,R.renderLists=Ue,R.shadowMap=ie,R.state=ye,R.info=ze}A!==mr&&(D=new tM(A,t.width,t.height,l,s,r));let nt=new sg(R,B);this.xr=nt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let N=yt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=yt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(N){N===void 0||N===j||(j=N,this.setSize(se,Se,!1))},this.getSize=function(N){return N.set(se,Se)},this.setSize=function(N,re,Fe=!0){if(nt.isPresenting){wn("WebGLRenderer: Can't change size while VR device is presenting.");return}se=N,Se=re,t.width=Math.floor(N*j),t.height=Math.floor(re*j),Fe===!0&&(t.style.width=N+"px",t.style.height=re+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,N,re)},this.getDrawingBufferSize=function(N){return N.set(se*j,Se*j).floor()},this.setDrawingBufferSize=function(N,re,Fe){se=N,Se=re,j=Fe,t.width=Math.floor(N*Fe),t.height=Math.floor(re*Fe),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,N,re)},this.setEffects=function(N){if(A===mr){vn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let re=0;re<N.length;re++)if(N[re].isOutputPass===!0){wn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(J)},this.getViewport=function(N){return N.copy(et)},this.setViewport=function(N,re,Fe,Ce){N.isVector4?et.set(N.x,N.y,N.z,N.w):et.set(N,re,Fe,Ce),ye.viewport(J.copy(et).multiplyScalar(Je()).round())},this.getScissor=function(N){return N.copy(Ht)},this.setScissor=function(N,re,Fe,Ce){N.isVector4?Ht.set(N.x,N.y,N.z,N.w):Ht.set(N,re,Fe,Ce),ye.scissor(K.copy(Ht).multiplyScalar(Je()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(N){ye.setScissorTest(ae=N)},this.setOpaqueSort=function(N){qe=N},this.setTransparentSort=function(N){Ke=N},this.getClearColor=function(N){return N.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(N=!0,re=!0,Fe=!0){let Ce=0;if(N){let Ae=!1;if($!==null){let Ye=$.texture.format;Ae=f.has(Ye)}if(Ae){let Ye=$.texture.type,Ot=d.has(Ye),Be=ct.getClearColor(),Pt=ct.getClearAlpha(),H=Be.r,fe=Be.g,ce=Be.b;Ot?(y[0]=H,y[1]=fe,y[2]=ce,y[3]=Pt,B.clearBufferuiv(B.COLOR,0,y)):(w[0]=H,w[1]=fe,w[2]=ce,w[3]=Pt,B.clearBufferiv(B.COLOR,0,w))}else Ce|=B.COLOR_BUFFER_BIT}re&&(Ce|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Fe&&(Ce|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Ce!==0&&B.clear(Ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),k=N},this.dispose=function(){t.removeEventListener("webglcontextlost",tn,!1),t.removeEventListener("webglcontextrestored",Ut,!1),t.removeEventListener("webglcontextcreationerror",Tt,!1),D!==null&&D.dispose(),ct.dispose(),Ue.dispose(),me.dispose(),u.dispose(),Ee.dispose(),U.dispose(),Ie.dispose(),ee.dispose(),St.dispose(),wt.dispose(),ge.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",tt),nt.removeEventListener("sessionend",gt),Ct.stop()};function tn(N){N.preventDefault(),Om("WebGLRenderer: Context Lost."),P=!0}function Ut(){Om("WebGLRenderer: Context Restored."),P=!1;let N=ze.autoReset,re=ie.enabled,Fe=ie.autoUpdate,Ce=ie.needsUpdate,Ae=ie.type;en(),ze.autoReset=N,ie.enabled=re,ie.autoUpdate=Fe,ie.needsUpdate=Ce,ie.type=Ae}function Tt(N){vn("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function dn(N){let re=N.target;re.removeEventListener("dispose",dn),bn(re)}function bn(N){jt(N),Ee.remove(N)}function jt(N){let re=Ee.get(N).programs;re!==void 0&&(re.forEach(function(Fe){ge.releaseProgram(Fe)}),(N.isShaderMaterial||N.isNodeMaterial)&&ge.releaseShaderCache(N))}this.renderBufferDirect=function(N,re,Fe,Ce,Ae,Ye){re===null&&(re=ue);let Ot=Ae.isMesh&&Ae.matrixWorld.determinantAffine()<0,Be=gi(N,re,Fe,Ce,Ae);ye.setMaterial(Ce,Ot);let Pt=Fe.index,H=1;if(Ce.wireframe===!0){if(Pt=ee.getWireframeAttribute(Fe),Pt===void 0)return;H=2}let fe=Fe.drawRange,ce=Fe.attributes.position,Re=fe.start*H,ht=(fe.start+fe.count)*H;Ye!==null&&(Re=Math.max(Re,Ye.start*H),ht=Math.min(ht,(Ye.start+Ye.count)*H)),Pt!==null?(Re=Math.max(Re,0),ht=Math.min(ht,Pt.count)):ce!=null&&(Re=Math.max(Re,0),ht=Math.min(ht,ce.count));let st=ht-Re;if(st<0||st===1/0)return;St.setup(Ae,Ce,Be,Fe,Pt);let pt,At=We;if(Pt!==null&&(pt=C.get(Pt),At=lt,At.setIndex(pt)),Ae.isMesh)Ce.wireframe===!0?(ye.setLineWidth(Ce.wireframeLinewidth*Je()),At.setMode(B.LINES)):At.setMode(B.TRIANGLES);else if(Ae.isLine){let Oe=Ce.linewidth;Oe===void 0&&(Oe=1),ye.setLineWidth(Oe*Je()),Ae.isLineSegments?At.setMode(B.LINES):Ae.isLineLoop?At.setMode(B.LINE_LOOP):At.setMode(B.LINE_STRIP)}else Ae.isPoints?At.setMode(B.POINTS):Ae.isSprite&&At.setMode(B.TRIANGLES);if(Ae.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))At.renderMultiDraw(Ae._multiDrawStarts,Ae._multiDrawCounts,Ae._multiDrawCount);else{let Oe=Ae._multiDrawStarts,be=Ae._multiDrawCounts,Yt=Ae._multiDrawCount,Ge=Pt?C.get(Pt).bytesPerElement:1,kt=Ee.get(Ce).currentProgram.getUniforms();for(let sn=0;sn<Yt;sn++)kt.setValue(B,"_gl_DrawID",sn),At.render(Oe[sn]/Ge,be[sn])}else if(Ae.isInstancedMesh)At.renderInstances(Re,st,Ae.count);else if(Fe.isInstancedBufferGeometry){let Oe=Fe._maxInstanceCount!==void 0?Fe._maxInstanceCount:1/0,be=Math.min(Fe.instanceCount,Oe);At.renderInstances(Re,st,be)}else At.render(Re,st)};function _e(N,re,Fe,Ce){k!==null&&N.isNodeMaterial&&k.setObject(Ce,N),Pe===!0&&Te.setState(N,Fe,!1),N.transparent===!0&&N.side===oo&&N.forceSinglePass===!1?(N.side=xs,N.needsUpdate=!0,pn(N,re,Ce),N.side=ba,N.needsUpdate=!0,pn(N,re,Ce),N.side=oo):pn(N,re,Ce)}this.compile=function(N,re,Fe=null){Fe===null&&(Fe=N),k!==null&&k.renderStart(N,re,Fe),S=me.get(Fe),S.init(re),E.push(S),Fe.traverseVisible(function(Ae){Ae.isLight&&Ae.layers.test(re.layers)&&(S.pushLight(Ae),Ae.castShadow&&S.pushShadow(Ae))}),N!==Fe&&N.traverseVisible(function(Ae){Ae.isLight&&Ae.layers.test(re.layers)&&(S.pushLight(Ae),Ae.castShadow&&S.pushShadow(Ae))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),pe=this.localClippingEnabled,Pe=Te.init(this.clippingPlanes,pe),Pe===!0&&Te.setGlobalState(this.clippingPlanes,re),k!==null&&ie.render(S.state.shadowsArray,Fe,re);let Ce=new Set;return N.traverse(function(Ae){if(!(Ae.isMesh||Ae.isPoints||Ae.isLine||Ae.isSprite))return;let Ye=Ae.material;if(Ye)if(Array.isArray(Ye))for(let Ot=0;Ot<Ye.length;Ot++){let Be=Ye[Ot];_e(Be,Fe,re,Ae),Ce.add(Be)}else _e(Ye,Fe,re,Ae),Ce.add(Ye)}),S=E.pop(),k!==null&&k.renderEnd(),Ce},this.compileAsync=function(N,re,Fe=null){let Ce=this.compile(N,re,Fe);return new Promise(Ae=>{function Ye(){if(Ce.forEach(function(Ot){let Pt=Ee.get(Ot).currentProgram;(Pt===void 0||Pt.isReady())&&Ce.delete(Ot)}),Ce.size===0){Ae(N);return}setTimeout(Ye,10)}yt.get("KHR_parallel_shader_compile")!==null?Ye():setTimeout(Ye,10)})};let Ze=null;function ke(N){Ze&&Ze(N)}function tt(){Ct.stop()}function gt(){Ct.start()}let Ct=new Ty;Ct.setAnimationLoop(ke),typeof self<"u"&&Ct.setContext(self),this.setAnimationLoop=function(N){Ze=N,nt.setAnimationLoop(N),N===null?Ct.stop():Ct.start()},nt.addEventListener("sessionstart",tt),nt.addEventListener("sessionend",gt),this.render=function(N,re){if(re!==void 0&&re.isCamera!==!0){vn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;k!==null&&k.renderStart(N,re);let Fe=nt.enabled===!0&&nt.isPresenting===!0,Ce=D!==null&&($===null||Fe)&&D.begin(R,$);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(re),re=nt.getCamera()),N.isScene===!0&&N.onBeforeRender(R,N,re,$),S=me.get(N,E.length),S.init(re),S.state.textureUnits=u.getTextureUnits(),E.push(S),de.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),re.isArrayCamera?$e.setFromArrayCamera(re):Le.setFromProjectionMatrix(de,Ar,re.reversedDepth),pe=this.localClippingEnabled,Pe=Te.init(this.clippingPlanes,pe),T=Ue.get(N,p.length),T.init(),p.push(T),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Ot=R.xr.getDepthSensingMesh();Ot!==null&&Wt(Ot,re,-1/0,R.sortObjects)}Wt(N,re,0,R.sortObjects),T.finish(),k!==null&&k.updateLights(S.state.lightsArray),R.sortObjects===!0&&T.sort(qe,Ke),De=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,De&&ct.addToRenderList(T,N),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&Te.beginShadows();let Ae=S.state.shadowsArray;if(ie.render(Ae,N,re),Pe===!0&&Te.endShadows(),(Ce&&D.hasRenderPass())===!1){let Ot=T.opaque,Be=T.transmissive;if(S.setupLights(),re.isArrayCamera){let Pt=re.cameras;if(Be.length>0)for(let H=0,fe=Pt.length;H<fe;H++){let ce=Pt[H];Lt(Ot,Be,N,ce)}De&&ct.render(N);for(let H=0,fe=Pt.length;H<fe;H++){let ce=Pt[H];Ft(T,N,ce,ce.viewport)}}else Be.length>0&&Lt(Ot,Be,N,re),De&&ct.render(N),Ft(T,N,re)}$!==null&&v===0&&(u.updateMultisampleRenderTarget($),u.updateRenderTargetMipmap($)),Ce&&D.end(R),N.isScene===!0&&N.onAfterRender(R,N,re),St.resetDefaultState(),z=-1,F=null,E.pop(),E.length>0?(S=E[E.length-1],u.setTextureUnits(S.state.textureUnits),Pe===!0&&Te.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,k!==null&&k.renderEnd()};function Wt(N,re,Fe,Ce){if(N.visible===!1)return;if(N.layers.test(re.layers)){if(N.isGroup)Fe=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(re);else if(N.isLight)S.pushLight(N),N.castShadow&&S.pushShadow(N);else if(N.isSprite){let Ot=re.isArrayCamera?$e:Le;if(!N.frustumCulled||N.intersectsFrustum(Ot)){Ce&&ve.setFromMatrixPosition(N.matrixWorld).applyMatrix4(de);let Be=Ie.update(N),Pt=N.material;Pt.visible&&T.push(N,Be,Pt,Fe,ve.z,null,re)}}else if(N.isMesh||N.isLine||N.isPoints){let Ot=re.isArrayCamera?$e:Le;if(!N.frustumCulled||N.intersectsFrustum(Ot)){let Be=Ie.update(N),Pt=N.material;if(Ce&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),ve.copy(N.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),ve.copy(Be.boundingSphere.center)),ve.applyMatrix4(N.matrixWorld).applyMatrix4(de)),Array.isArray(Pt)){let H=Be.groups;for(let fe=0,ce=H.length;fe<ce;fe++){let Re=H[fe],ht=Pt[Re.materialIndex];ht&&ht.visible&&T.push(N,Be,ht,Fe,ve.z,Re,re)}}else Pt.visible&&T.push(N,Be,Pt,Fe,ve.z,null,re)}}}let Ye=N.children;for(let Ot=0,Be=Ye.length;Ot<Be;Ot++)Wt(Ye[Ot],re,Fe,Ce)}function Ft(N,re,Fe,Ce){let{opaque:Ae,transmissive:Ye,transparent:Ot}=N;S.setupLightsView(Fe),Pe===!0&&Te.setGlobalState(R.clippingPlanes,Fe),Ce&&ye.viewport(J.copy(Ce)),Ae.length>0&&It(Ae,re,Fe),Ye.length>0&&It(Ye,re,Fe),Ot.length>0&&It(Ot,re,Fe),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Lt(N,re,Fe,Ce){if((Fe.isScene===!0?Fe.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Ce.id]===void 0){let Re=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Ce.id]=new gs(1,1,{generateMipmaps:!0,type:Re?Xr:mr,minFilter:Ir,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Gn.workingColorSpace})}let Ye=S.state.transmissionRenderTarget[Ce.id],Ot=Ce.viewport||J;Ye.setSize(Ot.z*R.transmissionResolutionScale,Ot.w*R.transmissionResolutionScale);let Be=R.getRenderTarget(),Pt=R.getActiveCubeFace(),H=R.getActiveMipmapLevel();R.setRenderTarget(Ye),R.getClearColor(G),ne=R.getClearAlpha(),ne<1&&R.setClearColor(16777215,.5),R.clear(),De&&ct.render(Fe);let fe=R.toneMapping;R.toneMapping=ao;let ce=Ce.viewport;if(Ce.viewport!==void 0&&(Ce.viewport=void 0),S.setupLightsView(Ce),Pe===!0&&Te.setGlobalState(R.clippingPlanes,Ce),It(N,Fe,Ce),u.updateMultisampleRenderTarget(Ye),u.updateRenderTargetMipmap(Ye),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let ht=0,st=re.length;ht<st;ht++){let pt=re[ht],{object:At,geometry:Oe,material:be,group:Yt}=pt;if(be.side===oo&&At.layers.test(Ce.layers)){let Ge=be.side;be.side=xs,be.needsUpdate=!0,Sn(At,Fe,Ce,Oe,be,Yt),be.side=Ge,be.needsUpdate=!0,Re=!0}}Re===!0&&(u.updateMultisampleRenderTarget(Ye),u.updateRenderTargetMipmap(Ye))}R.setRenderTarget(Be,Pt,H),R.setClearColor(G,ne),ce!==void 0&&(Ce.viewport=ce),R.toneMapping=fe}function It(N,re,Fe){let Ce=re.isScene===!0?re.overrideMaterial:null;for(let Ae=0,Ye=N.length;Ae<Ye;Ae++){let Ot=N[Ae],{object:Be,geometry:Pt,group:H}=Ot,fe=Ot.material;fe.allowOverride===!0&&Ce!==null&&(fe=Ce),Be.layers.test(Fe.layers)&&Sn(Be,re,Fe,Pt,fe,H)}}function Sn(N,re,Fe,Ce,Ae,Ye){k!==null&&Ae.isNodeMaterial&&k.setObject(N,Ae),N.onBeforeRender(R,re,Fe,Ce,Ae,Ye),N.modelViewMatrix.multiplyMatrices(Fe.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),Ae.onBeforeRender(R,re,Fe,Ce,N,Ye),Ae.transparent===!0&&Ae.side===oo&&Ae.forceSinglePass===!1?(Ae.side=xs,Ae.needsUpdate=!0,R.renderBufferDirect(Fe,re,Ce,Ae,N,Ye),Ae.side=ba,Ae.needsUpdate=!0,R.renderBufferDirect(Fe,re,Ce,Ae,N,Ye),Ae.side=oo):R.renderBufferDirect(Fe,re,Ce,Ae,N,Ye),N.onAfterRender(R,re,Fe,Ce,Ae,Ye)}function Nt(N){let re=0;for(let Fe of N)Fe.texture!==null&&re++;return re}function pn(N,re,Fe){re.isScene!==!0&&(re=ue);let Ce=Ee.get(N),Ae=S.state.lights,Ye=S.state.shadowsArray,Ot=Ae.state.version,Be=ge.getParameters(N,Ae.state,Ye,re,Fe,S.state.lightProbeGridArray),Pt=ge.getProgramCacheKey(Be),H=Ce.programs;Ce.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?re.environment:null,Ce.fog=re.fog;let fe=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;Ce.envMap=U.get(N.envMap||Ce.environment,fe),Ce.envMapRotation=Ce.environment!==null&&N.envMap===null?re.environmentRotation:N.envMapRotation,H===void 0&&(N.addEventListener("dispose",dn),H=new Map,Ce.programs=H,Ce.programVariants=new Map);let ce=H.get(Pt);if(ce!==void 0){if(Ce.currentProgram===ce&&Ce.lightsStateVersion===Ot)return ti(N,Be),ce}else Be.uniforms=ge.getUniforms(N),k!==null&&N.isNodeMaterial&&k.build(N,Fe,Be),N.onBeforeCompile(Be,R),ce=ge.acquireProgram(Be,Pt),H.set(Pt,ce),Ce.uniforms=Be.uniforms;let Re=Ce.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Re.clippingPlanes=Te.uniform),ti(N,Be),Ce.needsLights=Si(N),Ce.lightsStateVersion=Ot,Ce.needsLights&&(Re.ambientLightColor.value=Ae.state.ambient,Re.sunLights.value=Ae.state.sun,Re.sunLightShadows.value=Ae.state.sunShadow,Re.directionalLights.value=Ae.state.directional,Re.directionalLightShadows.value=Ae.state.directionalShadow,Re.spotLights.value=Ae.state.spot,Re.spotLightShadows.value=Ae.state.spotShadow,Re.rectAreaLights.value=Ae.state.rectArea,Re.ltc_1.value=Ae.state.rectAreaLTC1,Re.ltc_2.value=Ae.state.rectAreaLTC2,Re.pointLights.value=Ae.state.point,Re.pointLightShadows.value=Ae.state.pointShadow,Re.hemisphereLights.value=Ae.state.hemi,Re.sunShadowMatrix.value=Ae.state.sunShadowMatrix,Re.sunShadowCascade.value=Ae.state.sunShadowCascade,Re.directionalShadowMatrix.value=Ae.state.directionalShadowMatrix,Re.spotLightMatrix.value=Ae.state.spotLightMatrix,Re.spotLightMap.value=Ae.state.spotLightMap,Re.pointShadowMatrix.value=Ae.state.pointShadowMatrix),Ce.numLightProbeGrids=Nt(S.state.lightProbeGridArray),Ce.currentProgram=ce,Ce.uniformsList=null,ce}function ln(N,re,Fe,Ce,Ae){let Ye=Ee.get(N),Ot=Ye.currentProgram.id+","+Ce+","+Ae,Be=Ye.programVariants.get(Ot);return Be===void 0?(Be=pn(N,re,Fe),Ye.programVariants.set(Ot,Be)):(Ye.currentProgram=Be,Ye.uniformsList=null,Ye.outputColorSpace=Ce,Ye.toneMapping=Ae),Be}function Mt(N){if(N.uniformsList===null){let re=N.currentProgram.getUniforms();N.uniformsList=Fc.seqWithValue(re.seq,N.uniforms)}return N.uniformsList}function ti(N,re){let Fe=Ee.get(N);Fe.outputColorSpace=re.outputColorSpace,Fe.batching=re.batching,Fe.batchingColor=re.batchingColor,Fe.instancing=re.instancing,Fe.instancingColor=re.instancingColor,Fe.instancingMorph=re.instancingMorph,Fe.skinning=re.skinning,Fe.morphTargets=re.morphTargets,Fe.morphNormals=re.morphNormals,Fe.morphColors=re.morphColors,Fe.morphTargetsCount=re.morphTargetsCount,Fe.numClippingPlanes=re.numClippingPlanes,Fe.numIntersection=re.numClipIntersection,Fe.vertexAlphas=re.vertexAlphas,Fe.vertexTangents=re.vertexTangents,Fe.toneMapping=re.toneMapping}function gi(N,re,Fe,Ce,Ae){re.isScene!==!0&&(re=ue),u.resetTextureUnits();let Ye=re.fog,Ot=Ce.isMeshStandardMaterial||Ce.isMeshLambertMaterial||Ce.isMeshPhongMaterial?re.environment:null,Be=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Gn.workingColorSpace,Pt=Ce.isMeshStandardMaterial||Ce.isMeshLambertMaterial&&!Ce.envMap||Ce.isMeshPhongMaterial&&!Ce.envMap,H=U.get(Ce.envMap||Ot,Pt),fe=Ce.vertexColors===!0&&!!Fe.attributes.color&&Fe.attributes.color.itemSize===4,ce=!!Fe.attributes.tangent&&(!!Ce.normalMap||Ce.anisotropy>0),Re=!!Fe.morphAttributes.position,ht=!!Fe.morphAttributes.normal,st=!!Fe.morphAttributes.color,pt=ao;Ce.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(pt=R.toneMapping);let At=Fe.morphAttributes.position||Fe.morphAttributes.normal||Fe.morphAttributes.color,Oe=At!==void 0?At.length:0,be=Ee.get(Ce),Yt=S.state.lights;if(Pe===!0&&(pe===!0||N!==F)){let X=N===F&&Ce.id===z;Te.setState(Ce,N,X)}let Ge=!1,kt=!1;Ce.version===be.__version?be.needsLights&&be.lightsStateVersion!==Yt.state.version||Ae.isBatchedMesh&&be.batching===!1||!Ae.isBatchedMesh&&be.batching===!0||Ae.isBatchedMesh&&be.batchingColor===!0&&Ae._colorsTexture===null||Ae.isBatchedMesh&&be.batchingColor===!1&&Ae._colorsTexture!==null||Ae.isInstancedMesh&&be.instancing===!1||!Ae.isInstancedMesh&&be.instancing===!0||Ae.isSkinnedMesh&&be.skinning===!1||!Ae.isSkinnedMesh&&be.skinning===!0||Ae.isInstancedMesh&&be.instancingColor===!0&&Ae.instanceColor===null||Ae.isInstancedMesh&&be.instancingColor===!1&&Ae.instanceColor!==null||Ae.isInstancedMesh&&be.instancingMorph===!0&&Ae.morphTexture===null||Ae.isInstancedMesh&&be.instancingMorph===!1&&Ae.morphTexture!==null||be.envMap!==H||Ce.fog===!0&&be.fog!==Ye||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==Te.numPlanes||be.numIntersection!==Te.numIntersection)||be.vertexAlphas!==fe||be.vertexTangents!==ce||be.morphTargets!==Re||be.morphNormals!==ht||be.morphColors!==st||be.morphTargetsCount!==Oe||be.numLightProbeGrids!==Nt(S.state.lightProbeGridArray)?Ge=!0:(be.outputColorSpace!==Be||be.toneMapping!==pt)&&(kt=!0):(Ge=!0,be.__version=Ce.version);let sn=be.currentProgram;(Ge===!0||kt===!0)&&(sn=kt===!0?ln(Ce,re,Ae,Be,pt):pn(Ce,re,Ae),k&&Ce.isNodeMaterial&&k.onUpdateProgram(Ce,sn,be));let ui=!1,fi=!1,Hn=!1,Zt=sn.getUniforms(),yn=be.uniforms;if(ye.useProgram(sn.program)&&(ui=!0,fi=!0,Hn=!0),Ce.id!==z&&(z=Ce.id,fi=!0),ui||F!==N){ye.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Zt.setValue(B,"projectionMatrix",N.projectionMatrix),Zt.setValue(B,"viewMatrix",N.matrixWorldInverse);let le=Zt.map.cameraPosition;le!==void 0&&le.setValue(B,Ve.setFromMatrixPosition(N.matrixWorld)),vt.logarithmicDepthBuffer&&Zt.setValue(B,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(Ce.isMeshPhongMaterial||Ce.isMeshToonMaterial||Ce.isMeshLambertMaterial||Ce.isMeshBasicMaterial||Ce.isMeshStandardMaterial||Ce.isShaderMaterial)&&Zt.setValue(B,"isOrthographic",N.isOrthographicCamera===!0),F!==N&&(F=N,fi=!0,Hn=!0)}if(be.needsLights&&(Yt.state.sunShadowMap.length>0&&Zt.setValue(B,"sunShadowMap",Yt.state.sunShadowMap,u),Yt.state.directionalShadowMap.length>0&&Zt.setValue(B,"directionalShadowMap",Yt.state.directionalShadowMap,u),Yt.state.spotShadowMap.length>0&&Zt.setValue(B,"spotShadowMap",Yt.state.spotShadowMap,u),Yt.state.pointShadowMap.length>0&&Zt.setValue(B,"pointShadowMap",Yt.state.pointShadowMap,u)),Ae.isSkinnedMesh){Zt.setOptional(B,Ae,"bindMatrix"),Zt.setOptional(B,Ae,"bindMatrixInverse");let X=Ae.skeleton;X&&(X.boneTexture===null&&X.computeBoneTexture(),Zt.setValue(B,"boneTexture",X.boneTexture,u))}Ae.isBatchedMesh&&(Zt.setOptional(B,Ae,"batchingTexture"),Zt.setValue(B,"batchingTexture",Ae._matricesTexture,u),Zt.setOptional(B,Ae,"batchingIdTexture"),Zt.setValue(B,"batchingIdTexture",Ae._indirectTexture,u),Zt.setOptional(B,Ae,"batchingColorTexture"),Ae._colorsTexture!==null&&Zt.setValue(B,"batchingColorTexture",Ae._colorsTexture,u));let $n=Fe.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&Z.update(Ae,Fe,sn),(fi||be.receiveShadow!==Ae.receiveShadow)&&(be.receiveShadow=Ae.receiveShadow,Zt.setValue(B,"receiveShadow",Ae.receiveShadow)),(Ce.isMeshStandardMaterial||Ce.isMeshLambertMaterial||Ce.isMeshPhongMaterial)&&Ce.envMap===null&&re.environment!==null&&(yn.envMapIntensity.value=re.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=OE()),fi){if(Zt.setValue(B,"toneMappingExposure",R.toneMappingExposure),be.needsLights&&Yn(yn,Hn),Ye&&Ce.fog===!0&&Ne.refreshFogUniforms(yn,Ye),Ne.refreshMaterialUniforms(yn,Ce,j,Se,S.state.transmissionRenderTarget[N.id]),be.needsLights&&be.numLightProbeGrids>0){let X=_,le=0;for(let te of S.state.lightProbeGridArray)te.texture!==null&&(X.textures[le]=te.texture,X.min[le]=te.boundingBox.min,X.max[le]=te.boundingBox.max,X.resolution[le]=te.resolution,X.intensity[le]=te.intensity,le++);for(let te in X)X[te].length=le;yn.probesSH.value=X.textures,yn.probesMin.value=X.min,yn.probesMax.value=X.max,yn.probesResolution.value=X.resolution,yn.probesIntensity.value=X.intensity}Fc.upload(B,Mt(be),yn,u)}if(Ce.isShaderMaterial&&Ce.uniformsNeedUpdate===!0&&(Fc.upload(B,Mt(be),yn,u),Ce.uniformsNeedUpdate=!1),Ce.isSpriteMaterial&&Zt.setValue(B,"center",Ae.center),Zt.setValue(B,"modelViewMatrix",Ae.modelViewMatrix),Zt.setValue(B,"normalMatrix",Ae.normalMatrix),Zt.setValue(B,"modelMatrix",Ae.matrixWorld),Ce.uniformsGroups!==void 0){let X=Ce.uniformsGroups;for(let le=0,te=X.length;le<te;le++){let at=X[le];wt.update(at,sn),wt.bind(at,sn)}}return sn}function Yn(N,re){N.ambientLightColor.needsUpdate=re,N.sunLights.needsUpdate=re,N.sunLightShadows.needsUpdate=re,N.directionalLights.needsUpdate=re,N.directionalLightShadows.needsUpdate=re,N.pointLights.needsUpdate=re,N.pointLightShadows.needsUpdate=re,N.spotLights.needsUpdate=re,N.spotLightShadows.needsUpdate=re,N.rectAreaLights.needsUpdate=re,N.hemisphereLights.needsUpdate=re}function Si(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(N,re,Fe){let Ce=Ee.get(N);Ce.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,Ce.__autoAllocateDepthBuffer===!1&&(Ce.__useRenderToTexture=!1),Ee.get(N.texture).__webglTexture=re,Ee.get(N.depthTexture).__webglTexture=Ce.__autoAllocateDepthBuffer?void 0:Fe,Ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,re){let Fe=Ee.get(N);Fe.__webglFramebuffer=re,Fe.__useDefaultFramebuffer=re===void 0},this.setRenderTarget=function(N,re=0,Fe=0){$=N,V=re,v=Fe;let Ce=null,Ae=!1,Ye=!1;if(N){let Be=Ee.get(N);if(Be.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(B.FRAMEBUFFER,Be.__webglFramebuffer),J.copy(N.viewport),K.copy(N.scissor),q=N.scissorTest,ye.viewport(J),ye.scissor(K),ye.setScissorTest(q),z=-1;return}else if(Be.__webglFramebuffer===void 0)u.setupRenderTarget(N);else if(Be.__hasExternalTextures)u.rebindTextures(N,Ee.get(N.texture).__webglTexture,Ee.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let fe=N.depthTexture;if(Be.__boundDepthTexture!==fe){if(fe!==null&&Ee.has(fe)&&(N.width!==fe.image.width||N.height!==fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");u.setupDepthRenderbuffer(N)}}let Pt=N.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Ye=!0);let H=Ee.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(H[re])?Ce=H[re][Fe]:Ce=H[re],Ae=!0):N.samples>0&&u.useMultisampledRTT(N)===!1?Ce=Ee.get(N).__webglMultisampledFramebuffer:Array.isArray(H)?Ce=H[Fe]:Ce=H,J.copy(N.viewport),K.copy(N.scissor),q=N.scissorTest}else J.copy(et).multiplyScalar(j).round(),K.copy(Ht).multiplyScalar(j).round(),q=ae;if(Fe!==0&&(Ce=L),ye.bindFramebuffer(B.FRAMEBUFFER,Ce)&&ye.drawBuffers(N,Ce),ye.viewport(J),ye.scissor(K),ye.setScissorTest(q),Ae){let Be=Ee.get(N.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+re,Be.__webglTexture,Fe)}else if(Ye){let Be=re;for(let Pt=0;Pt<N.textures.length;Pt++){let H=Ee.get(N.textures[Pt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Pt,H.__webglTexture,Fe,Be)}}else if(N!==null&&Fe!==0){let Be=Ee.get(N.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Be.__webglTexture,Fe)}z=-1};function Fn(N){let re=Ee.get(N);return(re.__readFormat!==N.format||re.__readType!==N.type)&&(re.__readFormat=N.format,re.__readType=N.type,re.__formatReadable=vt.textureFormatReadable(N.format),re.__typeReadable=vt.textureTypeReadable(N.type)),re}this.readRenderTargetPixels=function(N,re,Fe,Ce,Ae,Ye,Ot,Be=0){if(!(N&&N.isWebGLRenderTarget)){vn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Ee.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ot!==void 0&&(Pt=Pt[Ot]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let H=ye.getBoundFramebuffer(B.READ_FRAMEBUFFER);ye.bindFramebuffer(B.READ_FRAMEBUFFER,Pt);try{let fe=N.textures[Be],ce=fe.format,Re=fe.type;N.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Be);let ht=Fn(fe);if(ht.__formatReadable===!1){vn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){vn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}re>=0&&re<=N.width-Ce&&Fe>=0&&Fe<=N.height-Ae&&B.readPixels(re,Fe,Ce,Ae,ut.convert(ce),ut.convert(Re),Ye)}finally{ye.bindFramebuffer(B.READ_FRAMEBUFFER,H)}}},this.readRenderTargetPixelsAsync=async function(N,re,Fe,Ce,Ae,Ye,Ot,Be=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Ee.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ot!==void 0&&(Pt=Pt[Ot]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(re>=0&&re<=N.width-Ce&&Fe>=0&&Fe<=N.height-Ae){let H=ye.getBoundFramebuffer(B.READ_FRAMEBUFFER);ye.bindFramebuffer(B.READ_FRAMEBUFFER,Pt);let fe=N.textures[Be],ce=fe.format,Re=fe.type;N.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Be);let ht=Fn(fe);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,st),B.bufferData(B.PIXEL_PACK_BUFFER,Ye.byteLength,B.STREAM_READ),B.readPixels(re,Fe,Ce,Ae,ut.convert(ce),ut.convert(Re),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(B.READ_FRAMEBUFFER,H);let pt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Qx(B,pt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,st),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ye),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(st),B.deleteSync(pt),Ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,re=null,Fe=0){let Ce=Math.pow(2,-Fe),Ae=Math.floor(N.image.width*Ce),Ye=Math.floor(N.image.height*Ce),Ot=re!==null?re.x:0,Be=re!==null?re.y:0;u.setTexture2D(N,0),ye.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Fe,0,0,Ot,Be,Ae,Ye),ye.unbindTexture()},this.copyTextureToTexture=function(N,re,Fe=null,Ce=null,Ae=0,Ye=0){let Ot,Be,Pt,H,fe,ce,Re,ht,st,pt=N.isCompressedTexture?N.mipmaps[Ye]:N.image;if(Fe!==null)Ot=Fe.max.x-Fe.min.x,Be=Fe.max.y-Fe.min.y,Pt=Fe.isBox3?Fe.max.z-Fe.min.z:1,H=Fe.min.x,fe=Fe.min.y,ce=Fe.isBox3?Fe.min.z:0;else{let Zt=Math.pow(2,-Ae);Ot=Math.floor(N.width*Zt),Be=Math.floor(N.height*Zt),N.isDataArrayTexture?Pt=pt.depth:N.isData3DTexture?Pt=Math.floor(pt.depth*Zt):Pt=1,H=0,fe=0,ce=0}Ce!==null?(Re=Ce.x,ht=Ce.y,st=Ce.z):(Re=0,ht=0,st=0);let At=ut.convert(re.format),Oe=ut.convert(re.type),be;re.isData3DTexture?(u.setTexture3D(re,0),be=B.TEXTURE_3D):re.isDataArrayTexture||re.isCompressedArrayTexture?(u.setTexture2DArray(re,0),be=B.TEXTURE_2D_ARRAY):(u.setTexture2D(re,0),be=B.TEXTURE_2D),ye.activeTexture(B.TEXTURE0),ye.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,re.flipY),ye.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),ye.pixelStorei(B.UNPACK_ALIGNMENT,re.unpackAlignment);let Yt=ye.getParameter(B.UNPACK_ROW_LENGTH),Ge=ye.getParameter(B.UNPACK_IMAGE_HEIGHT),kt=ye.getParameter(B.UNPACK_SKIP_PIXELS),sn=ye.getParameter(B.UNPACK_SKIP_ROWS),ui=ye.getParameter(B.UNPACK_SKIP_IMAGES);ye.pixelStorei(B.UNPACK_ROW_LENGTH,pt.width),ye.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pt.height),ye.pixelStorei(B.UNPACK_SKIP_PIXELS,H),ye.pixelStorei(B.UNPACK_SKIP_ROWS,fe),ye.pixelStorei(B.UNPACK_SKIP_IMAGES,ce);let fi=N.isDataArrayTexture||N.isData3DTexture,Hn=re.isDataArrayTexture||re.isData3DTexture;if(N.isDepthTexture){let Zt=Ee.get(N),yn=Ee.get(re),$n=Ee.get(Zt.__renderTarget),X=Ee.get(yn.__renderTarget);ye.bindFramebuffer(B.READ_FRAMEBUFFER,$n.__webglFramebuffer),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let le=0;le<Pt;le++)fi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ee.get(N).__webglTexture,Ae,ce+le),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ee.get(re).__webglTexture,Ye,st+le)),B.blitFramebuffer(H,fe,H+Ot,fe+Be,Re,ht,Re+Ot,ht+Be,B.DEPTH_BUFFER_BIT,B.NEAREST);ye.bindFramebuffer(B.READ_FRAMEBUFFER,null),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Ae!==0||N.isRenderTargetTexture||Ee.has(N)){let Zt=Ee.get(N),yn=Ee.get(re);ye.bindFramebuffer(B.READ_FRAMEBUFFER,I),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let $n=0;$n<Pt;$n++)fi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Zt.__webglTexture,Ae,ce+$n):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Zt.__webglTexture,Ae),Hn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,yn.__webglTexture,Ye,st+$n):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yn.__webglTexture,Ye),Ae!==0?B.blitFramebuffer(H,fe,H+Ot,fe+Be,Re,ht,Re+Ot,ht+Be,B.COLOR_BUFFER_BIT,B.NEAREST):Hn?B.copyTexSubImage3D(be,Ye,Re,ht,st+$n,H,fe,Ot,Be):B.copyTexSubImage2D(be,Ye,Re,ht,H,fe,Ot,Be);ye.bindFramebuffer(B.READ_FRAMEBUFFER,null),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Hn?N.isDataTexture||N.isData3DTexture?B.texSubImage3D(be,Ye,Re,ht,st,Ot,Be,Pt,At,Oe,pt.data):re.isCompressedArrayTexture?B.compressedTexSubImage3D(be,Ye,Re,ht,st,pt.width,pt.height,Pt,At,pt.data):B.texSubImage3D(be,Ye,Re,ht,st,Ot,Be,Pt,At,Oe,pt):N.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ye,Re,ht,Ot,Be,At,Oe,pt.data):N.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ye,Re,ht,pt.width,pt.height,At,pt.data):B.texSubImage2D(B.TEXTURE_2D,Ye,Re,ht,Ot,Be,At,Oe,pt);ye.pixelStorei(B.UNPACK_ROW_LENGTH,Yt),ye.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ge),ye.pixelStorei(B.UNPACK_SKIP_PIXELS,kt),ye.pixelStorei(B.UNPACK_SKIP_ROWS,sn),ye.pixelStorei(B.UNPACK_SKIP_IMAGES,ui),Ye===0&&re.generateMipmaps===!0&&re.mipmapsAutoUpdate===!0&&B.generateMipmap(be),ye.unbindTexture()},this.initRenderTarget=function(N){Ee.get(N).__webglFramebuffer===void 0&&u.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?u.setTextureCube(N,0):N.isData3DTexture?u.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?u.setTexture2DArray(N,0):u.setTexture2D(N,0),ye.unbindTexture()},this.resetState=function(){V=0,v=0,$=null,ye.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ar}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Gn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Gn._getUnpackColorSpace()}};var Rn=[.6101936608636911,.7086119932610606,.3543059966305303],y0=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],ho=[-.42,1.06,1.3],Ma={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},Ea={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2,robot:7.5,baby:2.6,signDino:17},ah={daisy:12.5,bloom:10.5,tulip:10,wattle:12,brush:12,toadstool:6,tuft:5,clover:3.2,ladybird:2,can:9,snapPot:8.5,signBee:17},dl={fig:14,fanpalm:12,treefern:8.5,bigleaf:5,fern:2.6,hibiscus:4,scute:2.8,walker:9,crocFace:24,thicket:8,banana:6.5,signCroc:17},pl={sheep:2.4,graze:2.4,doze:2,turbine:20,shed:15,fence:4.6,bale:2.8,pine:12,homestead:10,signpost:9,bigBody:26,swing:20,posy:1.7,spike:1.8,snowman:4.6,welcome:13,gum1:11,gum2:11,gum3:8,rock1:1.9,cow:3.8,cowGraze:3.8},lh={ute:[-.766,-.828,.453,.719],gum1:[-.938,-.68,.195,.195],gum2:[-.992,-.688,.203,.203],gum3:[-.961,-.664,.273,.273],spinifex:[-.992,-.984,.992,.977],rock1:[-.945,-.953,.992,.945],rock2:[-.984,-.93,1,.953],mound:[-.695,-.57,.656,.563],dune:[-.93,-.492,.945,.531],daisy:[-1,-.797,.195,.172],bloom:[-1,-.797,.328,.203],tulip:[-.977,-.906,.289,.367],wattle:[-.977,-.867,.211,.18],brush:[-1,-.836,.203,.18],toadstool:[-.914,-.703,.422,.359],tuft:[-.891,-.594,.43,.438],clover:[-.93,-.711,.93,.82],ladybird:[-.977,-.977,.977,.984],can:[-.852,-.57,.398,.398],snapPot:[-.938,-.75,.352,.344],signBee:[-1,-.906,.578,.148],fig:[-.938,-.68,.313,.336],fanpalm:[-.922,-.664,.227,.211],treefern:[-.93,-.672,.305,.297],bigleaf:[-1,-.852,.594,.633],fern:[-1,-.992,1,1],hibiscus:[-.992,-.82,.828,.766],scute:[-.867,-.961,.883,.953],walker:[-.992,-.742,.297,.289],crocFace:[-.75,-.75,.5,.813],thicket:[-1,-.727,.875,.578],banana:[-1,-1,.344,.406],signCroc:[-1,-.703,.625,.172],sheep:[-.875,-.914,.766,.859],graze:[-.859,-.977,.859,.859],doze:[-.938,-.992,.938,.977],turbine:[-.969,-.711,.188,.188],shed:[-.906,-.961,.531,.547],fence:[-1,-.352,.938,.344],bale:[-1,-.797,.781,.789],pine:[-.961,-.672,.195,.195],homestead:[-.813,-.586,.852,.477],signpost:[-1,-.602,.273,.25],bigBody:[-1,-.672,.375,.211],swing:[-.969,-.711,.188,.188],posy:[-.992,-.992,1,1],spike:[-1,-.969,.969,.961],snowman:[-1,-.797,.617,.594],welcome:[-1,-.719,.742,.188],cow:[-1,-1,.516,.68],cowGraze:[-.789,-.953,.594,.813]},Oy=[2.073639537722758,-2.073639537722758],ky={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},Js={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#c4875a",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#e58f8a",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#cfa56c",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc",bread:"#f6dfb2",crust:"#c9843f",snag:"#a4502b",sauce:"#d92b20",fish:"#ff8f3a",fishFin:"#f4682a",stem:"#5a9c3c",stemDark:"#4f8c34",leafy:"#86bf48",petalWhite:"#fbf3e8",petal:"#f37fb4",tulip:"#ea4a5e",wattle:"#fbd02a",wattleLeaf:"#7ea25a",brush:"#df2a3b",brushTip:"#ffb84a",toad:"#e2382d",stalk:"#f3e4cc",blade:"#6fb23f",bladeTip:"#b7dc66",tin:"#c9523a",tinRim:"#9ad4e8",terra:"#c9683c",terraRim:"#dc8150",soil:"#5b3b2b",snap:"#64b53d",snapDark:"#3f8e37",snapPink:"#f0638e",bee:"#ffc41f",beeDark:"#3b2a31",wing:"#e2f1f6",grub:"#9ad14d",grubFoot:"#f5a42d",jungle:"#46a04a",jungleVein:"#8fcf62",picket:"#f8efe1",flutter:"#f58cc2",croc:"#6fa552",crocDark:"#3f7d49",crocPale:"#b9d27e",bark2:"#94604f",bark2Pale:"#bd8465",canopy:"#2f9d62",canopyLight:"#6cc258",palm:"#3fb163",palmDark:"#1f8157",frond:"#7ccb52",frondDark:"#2f9455",vine:"#4c9b45",hib:"#ff7fbe",hibDeep:"#d8488f",moon:"#fbe7ae",moonDent:"#c9a570",moonPink:"#ff9db6",ink:"#3b2a4a",star:"#ffe27a",eyeGold:"#ffc936",iris:"#58c27a",wool:"#fbf4e6",woolDark:"#4a3a44",gust:"#e4eefb",zed:"#f2ecff",fleece:"#fbf3e2",fleeceShade:"#e9dcc4",face:"#e8bd9c",faceLight:"#f4d6bd",hoof:"#6b4a3c",horn2:"#a87a48",skyBoard:"#6fb7e6",grassBoard:"#69ab3c",white2:"#f7f5f0",steel2:"#cfd8e2",tinPale:"#dc6f50",timber:"#b98250",timberDark:"#8c5a35",rail:"#cfa878",railDark:"#a67c50",straw:"#eac25a",strawDark:"#cf9e3c",pine:"#2f7d4d",pinePale:"#4fa35f",down:"#7dbb45",downPale:"#a5d160",downGold:"#dccb5a",downDark:"#5da041",creamWall:"#f4e6c8",tray2:"#f2efe6",posy:"#f48fc0",snow:"#f4f7fc",snowBlue:"#dbe6f5",carrot:"#f2852e",scarf:"#e2453a",cowWhite:"#f8f1e4",cowBlack:"#3b3436",cowBrown:"#a4552f",cowBrown2:"#8a4426",muzzle:"#eda79c",roo2:"#a86d44",rooBelly:"#ecd0ab",rooDark:"#5f4232",joey:"#d69c6c",wombat:"#8f6b53",wombat2:"#6f513e",wombatPale:"#c9a88a",wombatNose:"#3d2c2b",wagonBody:"#dfc08c",wagonRoof:"#f6f1e6",swag:"#5f7f4a",jerry:"#d8402c",taxiBody:"#f8c51f",taxiSign:"#ff9d2e",limoBody:"#f7f3ee",limoRoof:"#ece5da",busTop:"#f7f4ec",busBlue:"#2f7fd0",busGold:"#f9c32b",signRed:"#dd3127",farmRed:"#d92f22",dumpYellow:"#f2a713",dumpDark:"#c47f0c",ore:"#b8482a",oreLight:"#cf6238",digOrange:"#f0781c",digDark:"#4a4453",postRed:"#dc2c22",crate:"#3b8fd8",crateDark:"#2c74b8",whip:"#ff8a1e",hoverRed:"#e23222",hoverYellow:"#fccb22",skirting:"#3a3548",hull:"#6fa8dc",hullPale:"#dfe9f2",shipRed:"#e8402e",starGold:"#ffd23c",hideWhite:"#f8f3e8",hideBlack:"#36303a",cowPink:"#f0a79a",horsey:"#fbf7f2",horseyShade:"#eadff0",maneBlue:"#7cc4ee",manePurple:"#b48be6",manePink:"#f79cc8",maneGold:"#ffd76a",hornGold:"#f8bf2c",camelTan:"#d49a5a",camelLight:"#e8bd84",camelTuft:"#a56a36",rugBlue:"#3a7fc4",rugRed:"#cf3b2c",rugCream:"#f4e2bf",lash:"#4a3226",dodgemPink:"#ef4a95",dodgemGold:"#ffc928",dodgemSeat:"#3f9fd8",raceGreen:"#1f8f4c",raceGold:"#ffc61a",quadBlue:"#2f80dc",monsterPurple:"#8a4fd0",monsterLime:"#a6dc2c",spring:"#ffcf2a",vanRed:"#e2281f",parcel:"#cf9d62",parcelBlue:"#6fb6e8",string:"#f3e6cf",engineRed:"#d9241c",checkYellow:"#fbd02a",checkWhite:"#fbf6ea",hose:"#ffd23c",amboWhite:"#fbf7f0",amboOrange:"#f2672a",heart:"#e8303a",plaster:"#eeb98d",plasterPad:"#f8dcc0",lampBlue:"#2f8df2",bullHide:"#9c4a28",bullDark:"#6d2f1c",bullNose:"#5a3430",bullHorn:"#f4e6c6",bullRope:"#f4d9a0"};var{sin:v0,cos:zy,abs:kE,PI:hh}=Math,Vo=(n,e,t)=>{let i=t<=n?0:t>=e?1:(t-n)/(e-n);return i*i*(3-2*i)},zE=480,Ta=2*hh/zE,Zs=[[8,1,.9],[2.6,3,2.2]],By=34,ch=[180,330],uh=[870,1020],_0=204;var Hy=5.6,Qn=n=>n<=ch[0]||n>=uh[1]?0:By*(Vo(ch[0],ch[1],n)-Vo(uh[0],uh[1],n)),hi=n=>Zs[0][0]*v0(Zs[0][1]*Ta*n+Zs[0][2])+Zs[1][0]*v0(Zs[1][1]*Ta*n+Zs[1][2]),ml=(n,e)=>hi(n)+e*Qn(n),xt={on:!1,shift:0,m:0,lane:0};function Pr(n,e){let t=xt.on&&n>330&&n<870,i=xt.on?Qn(n):0,s=kE(e)-i,r=0;if(t&&(r=Vo(0,.9,.5+.5*zy((n-375)/90*2*hh))*Hy*(1-Vo(-22,-3,e))*(1-Vo(34,106,s))+(.5-.5*zy((n-330)/60*2*hh))*.9*Vo(3,22,e)*(1-Vo(30,70,s))),s>15&&s<104){let o=e<0?0:2.1;r+=Vo(15,58,s)*(1-Vo(62,104,s))*(5.2+3.1*v0(n*Ta*3+o)+1.5*v0(n*Ta*7+o*2.3))}return r}var Ps=(n,e)=>{let t=xt.shift-e;return Pr(t,n-hi(t))},Is=n=>{let e=n.toFixed(9).replace(/0+$/,"");return e.endsWith(".")?e+"0":e},Vy=`
uniform vec2 uHills; /* 0: no hills here. 1: a farm road without the split. 2: with it. And how far run is ahead of the loop */
float hillMid(float s) { return ${Is(Zs[0][0])} * sin(${Is(Zs[0][1]*Ta)} * s + ${Is(Zs[0][2])}) + ${Is(Zs[1][0])} * sin(${Is(Zs[1][1]*Ta)} * s + ${Is(Zs[1][2])}); }
float hill(vec2 p) {
  float run = uHills.y - p.y, u = p.x - hillMid(run), on = uHills.x > 1.5 ? 1.0 : 0.0, g = on * ${Is(By)} * (smoothstep(${Is(ch[0])}, ${Is(ch[1])}, run) - smoothstep(${Is(uh[0])}, ${Is(uh[1])}, run)), inside = on * step(330.0, run) * step(run, 870.0), e = abs(u) - g, side = u < 0.0 ? 0.0 : 2.1;
  float big = smoothstep(0.0, 0.9, 0.5 + 0.5 * cos((run - 375.0) * ${Is(2*hh/90)})), low = 0.5 - 0.5 * cos((run - 330.0) * ${Is(2*hh/60)});
  return inside * (big * ${Is(Hy)} * (1.0 - smoothstep(-22.0, -3.0, u)) * (1.0 - smoothstep(34.0, 106.0, e)) + low * 0.9 * smoothstep(3.0, 22.0, u) * (1.0 - smoothstep(30.0, 70.0, e))) + smoothstep(15.0, 58.0, e) * (1.0 - smoothstep(62.0, 104.0, e)) * (5.2 + 3.1 * sin(run * ${Is(Ta*3)} + side) + 1.5 * sin(run * ${Is(Ta*7)} + side * 2.3));
}
`;var Wo=n=>{let e=[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255);return new he(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var gl=new he(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),BE="#f2b067",Mn=(...n)=>new he(...n),Ls=[{sky:[Mn(.957,.694,.396),Mn(.892,.7,.462),Mn(.725,.69,.625),Mn(.44,.655,.735),Mn(.285,.615,.755),Mn(1,.885,.63)],light:{uSunC:Mn(1.12,.9,.66),uSkyC:Mn(.4,.42,.56),uGndC:Mn(.46,.24,.16),uRimC:Mn(1,.55,.22),uFogC:Wo(BE)},dust:[.8,.29,.12]},{sky:[Mn(.985,.8,.765),Mn(.955,.795,.8),Mn(.825,.79,.86),Mn(.555,.745,.9),Mn(.36,.665,.88),Mn(1,.945,.84)],light:{uSunC:Mn(1.1,.97,.8),uSkyC:Mn(.44,.47,.6),uGndC:Mn(.3,.34,.17),uRimC:Mn(.95,.66,.46),uFogC:Wo("#f3cbbd")},dust:[.5,.25,.12]},{sky:[Mn(.975,.62,.66),Mn(.83,.525,.73),Mn(.56,.415,.76),Mn(.34,.335,.69),Mn(.185,.215,.53),Mn(.9,.7,.86)],light:{uSunC:Mn(1,.93,.98),uSkyC:Mn(.46,.46,.76),uGndC:Mn(.27,.27,.34),uRimC:Mn(.85,.66,1),uFogC:Wo("#c08fc4")},mist:Wo("#d3bfdb"),dust:[.42,.21,.17]},{sky:[Mn(.975,.93,.815),Mn(.9,.915,.87),Mn(.745,.865,.92),Mn(.455,.725,.925),Mn(.255,.59,.88),Mn(1,.965,.84)],light:{uSunC:Mn(1.13,1.02,.82),uSkyC:Mn(.43,.5,.62),uGndC:Mn(.31,.36,.18),uRimC:Mn(.95,.8,.54),uFogC:Wo("#dfe5d6")},dust:[.56,.33,.16],dusk:[.36,.26,.34],snow:[Mn(.93,.925,.945),Mn(.89,.905,.94),Mn(.825,.865,.93),Mn(.69,.775,.89),Mn(.56,.675,.84),Mn(.985,.96,.945)]}],Et={uL:{value:new he(...Rn)},uSunDir:{value:gl.clone()},uSunC:{value:Ls[0].light.uSunC.clone()},uSkyC:{value:Ls[0].light.uSkyC.clone()},uGndC:{value:Ls[0].light.uGndC.clone()},uRimC:{value:Ls[0].light.uRimC.clone()},uFogC:{value:Ls[0].light.uFogC.clone()},uTex:{value:null},uDent:{value:null},uBend:{value:0},uHeave:{value:new vi},uHills:{value:new Pn},uSnow:{value:0},uSoft:{value:null},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uDusk:{value:Mn(.36,.15,.27)},uMoon:{value:0},uWet:{value:0},uMist:{value:0},uSky:{value:Ls[0].sky}};function Gy(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],i=new Float32Array(4096),s=7;for(let a=0;a<4096;a++)s=s*16807%2147483647,i[a]=s/2147483647;let r=(a,c,g)=>i[a*57+c*911+g*1733+a*c%13*71&4095],o=new Float32Array(256*256*4);for(let[a,c]of t)for(let g=0;g<256;g++){let m=g/256*a,h=Math.floor(m),x=(h+1)%a,b=m-h;b=b*b*(3-2*b);for(let A=0;A<256;A++){let f=A/256*a,d=Math.floor(f),y=(d+1)%a,w=f-d;w=w*w*(3-2*w);for(let _=0;_<4;_++){let T=r(d,h,_+a),S=r(y,h,_+a),p=r(d,x,_+a),E=r(y,x,_+a),D=T+(S-T)*w;o[(g*256+A)*4+_]+=c*(D+(p+(E-p)*w-D)*b)}}}for(let a=0;a<o.length;a++)e[a]=Math.max(0,Math.min(255,o[a]*255));let l=new dr(e,256,256,zs);return l.wrapS=l.wrapT=ga,l.magFilter=Ui,l.minFilter=Ir,l.generateMipmaps=!0,l.anisotropy=2,l.needsUpdate=!0,l}var rg=n=>n<0?0:n>1?1:n*n*(3-2*n);function qy(){let t=new Float32Array(262144),i=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,l=(A,f,d)=>{let y=Float32Array.from({length:f*f},o);for(let w=0;w<512;w++){let _=w/512*f,T=_|0,S=(T+1)%f,p=_-T;p=p*p*(3-2*p);for(let E=0;E<512;E++){let D=E/512*f,R=D|0,P=(R+1)%f,k=D-R;k=k*k*(3-2*k);let L=y[T*f+R],I=y[T*f+P],O=y[S*f+R],V=y[S*f+P],v=L+(I-L)*k;A[w*512+E]+=d*(v+(O+(V-O)*k-v)*p-.5)}}};l(i,5,.75),l(i,13,.45),l(t,7,9),l(t,19,2.2);let a=Array.from({length:6},()=>o()*9);for(let A=0;A<120;A++){let f=o()*6.283,d=Math.cos(f),y=Math.sin(f),w=A%9===2,_=w?48+o()*30:24+o()*30,T=w?19+o()*9:_*(.6+o()*.3),S=Math.floor(o()*512),p=Math.floor(o()*512),E=2.3+o()*2.4,D=(o()-.5)*2.6,R=o()*9,P=A%11===3,k=Math.ceil(_*1.35),L=t[p*512+S];for(let I=-k;I<=k;I++)for(let O=-k;O<=k;O++){let V=(O*d+I*y)/_,v=(I*d-O*y)/T,$=1+.1*Math.sin(Math.atan2(v,V)*2+R)+.06*Math.sin(Math.atan2(v,V)*3+R*2),z=Math.sqrt(V*V+v*v)/$;if(z>1.34)continue;let F=(p+I&511)*512+(S+O&511),J=rg((1.12-z)/.62)*.82,K=Math.exp(-(z-1.06)*(z-1.06)*26);t[F]+=(L-E*(1-z*z*.8)+D*V-t[F])*J+.42*K,P&&z<.7&&(t[F]+=.17*rg((.7-z)/.4)*Math.sin(I*1.15+5*Math.exp(-O*O/160)+Math.sin(O*.2+a[A%6])*1.4)*rg(.5+.7*Math.sin(O*.31+R)+.6*Math.sin(I*.23+R*2)))}}for(let A=0;A<16;A++){let f=o()*512,d=o()*512,y=o()*6.283,w=(o()-.5)*.12,_=7+o()*16;for(let T=0;T<_;T++){y+=w,f+=Math.cos(y),d+=Math.sin(y);let S=Math.sin((T+.5)/_*Math.PI);for(let p=-4;p<=4;p++)for(let E=-4;E<=4;E++){let D=Math.round(f)+E-f,R=Math.round(d)+p-d,P=D*D+R*R;t[(Math.round(d)+p&511)*512+(Math.round(f)+E&511)]-=.16*S*Math.exp(-P/2.6)}}}l(t,59,.4),l(t,101,.16);let c=A=>A/(1+Math.abs(A)*1.7),g=A=>Math.max(0,Math.min(255,Math.round(A*255)));for(let A=0;A<512;A++)for(let f=0;f<512;f++){let d=A*512+f,y=t[A*512+(f+1&511)]-t[A*512+(f-1&511)],w=t[(A+1&511)*512+f]-t[(A-1&511)*512+f];s[d*4]=g(.5+c(y*.44)),s[d*4+1]=g(.5+c(w*.44)),s[d*4+2]=g(.55+t[d]*.045),s[d*4+3]=g(.5+i[d])}let m=new dr(s,512,512,zs);m.wrapS=m.wrapT=ga,m.magFilter=Ui,m.minFilter=Ir,m.generateMipmaps=!0,m.anisotropy=2,m.needsUpdate=!0;let h=512/4,x=new Uint8Array(h*h*4);for(let A=0;A<h;A++)for(let f=0;f<h;f++)for(let d=0;d<4;d++){let y=0;for(let w=-2;w<6;w++)for(let _=-2;_<6;_++)y+=s[((A*4+w&511)*512+(f*4+_&511))*4+d];x[(A*h+f)*4+d]=Math.round(y/64)}let b=new dr(x,h,h,zs);return b.wrapS=b.wrapT=ga,b.magFilter=b.minFilter=Ui,b.needsUpdate=!0,Et.uSoft.value=b,m}var Xy=25,og=36e-5,HE=(n,e,t)=>og*Math.max(0,Math.hypot(n-t.x,e-t.z)-Xy)**2,Aa=44,Yy=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${Aa}.0, d)); }`,$y=12*Math.PI/480,dh=n=>{let e=Et.uHeave.value;return e.x*(.5-.5*Math.cos(n*$y+e.y))},ag=(n,e,t)=>dh(e)+(Et.uHills.value.x?Ps(n,e):0)-Et.uHeave.value.z*Math.min(50,Math.max(0,Math.abs(n-t.x)-14))**2,zc=(n,e,t)=>ag(n,e,t)-HE(n,e,t),w0=`uniform float uBend; uniform vec4 uHeave; ${Vy}
#ifdef HIGH
attribute float high;
#endif
vec3 bend(vec3 w, float hang) {
  vec2 q = w.xz - cameraPosition.xz; float r = length(q), d = max(r - ${Xy}.0, 0.0), e = clamp(abs(q.x) - 14.0, 0.0, 50.0);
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
  w.y += uHeave.x * (0.5 - 0.5 * cos(w.z * ${$y.toFixed(8)} + uHeave.y)) * (1.0 - smoothstep(170.0, 235.0, r)) - uBend * d * d - uHeave.z * e * e; return w;
}
vec3 bend(vec3 w) { return bend(w, 0.0); }
`,VE=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${Yy}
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
${w0}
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
}`,WE=`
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
}`;function bt({tint:n=[1,1,1],lump:e=.5,freq:t=.62,glow:i=0,ground:s=!1,water:r=!1,neck:o=null,paint:l=!1,coat:a=!1,round:c=l,backdrop:g=!1,up:m=!1,haze:h=.3,tracks:x=!1,foam:b=!1,melt:A=!1,baked:f=!1,stiff:d=!1,snowy:y=!1,high:w=!1}={}){let _=new Wi({vertexShader:VE,fragmentShader:WE,defines:{},uniforms:{...Et,uTint:{value:new he(...n)},uLump:{value:e},uFreq:{value:t},uGlow:{value:i},uHaze:{value:h}}});return(s||r)&&(_.defines.GROUND=1),r&&(_.defines.WATER=1),o&&(_.defines.NECK=1,_.uniforms.uP={value:o}),(l||a)&&(_.defines.PAINT=1,_.uniforms.uKind={value:0}),a&&(_.defines.COAT=1),c&&(_.defines.ROUND=1),g&&(_.defines.BACKDROP=1),m&&(_.defines.UP=1),x&&(_.defines.TRACKS=1),b&&(_.defines.FOAM=1),f&&(_.defines.BAKED=1),d&&(_.defines.STIFF=1),y&&(_.defines.SNOWY=1),w&&(_.defines.HIGH=1),A&&(_.defines.MELT=1,_.uniforms.uMelt={value:new he(...A)}),_}function ei(n,e=.62,t=!1){return new Wi({defines:t?{BAKED:1,STIFF:1}:{},blending:Sd,blendSrc:$u,blendDst:Ed,blendSrcAlpha:$u,blendDstAlpha:Md,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:n},k:{value:e},uShade:Et.uShade,uDusk:Et.uDusk,uBend:Et.uBend,uHeave:Et.uHeave,uHills:Et.uHills,uMist:Et.uMist},vertexShader:`varying vec3 vT; ${w0} ${Yy}
    void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); if (uHills.x > 0.5) { vec3 c = cameraPosition - w.xyz; float l = length(c); w.xyz += c * min(0.5, (0.25 + 0.035 * l) / l); } /* among hills a shadow can be hidden behind one, so its depth counts, but it's held a little towards you, clear of the grass */ gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; uniform vec3 uDusk; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), uDusk, texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function Jy(){let n=new _t(new Vu(1,48,20,0,Math.PI*2,0,Math.PI*.6),new Wi({side:xs,depthWrite:!1,uniforms:{uSoft:Et.uSoft,uSunDir:Et.uSunDir,uFogC:Et.uFogC,uStorm:Et.uStorm,uFlash:Et.uFlash,uMist:Et.uMist,uSky:Et.uSky,uMoon:Et.uMoon},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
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
      }`}));return n.frustumCulled=!1,n.renderOrder=-10,n}function ph(n){let e=new Uint32Array(n,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e))),i=4+e,s={};for(let r in t){if(r==="_spots")continue;let o=t[r],l=new Int16Array(n,i+o.p,o.n*4),a=new Float32Array(o.n*3),c=o.s/32767;for(let g=0;g<o.n;g++)a[g*3]=l[g*4]*c,a[g*3+1]=l[g*4+1]*c,a[g*3+2]=l[g*4+2]*c;s[r]={n:o.n,pos:a,nrm:new Int8Array(n,i+o.r,o.n*4),col:new Uint8Array(n,i+o.c,o.n*4),idx:new Uint16Array(n,i+o.i,o.t)}}return s}function Xt(n){let e=new Ii;return e.setAttribute("position",new si(n.pos,3)),e.setAttribute("nrm",new si(n.nrm,4,!0)),e.setAttribute("col",new si(n.col,4,!0)),n.high&&e.setAttribute("high",new si(n.high,1,!0)),e.setIndex(new si(n.idx,1)),e.computeBoundingSphere(),e}function Pi(n){let e=0,t=0;for(let o of n)e+=o.m.n,t+=o.m.idx.length;let i={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)};n.some(o=>o.foot!==void 0)&&(i.high=new Uint16Array(e));let s=0,r=0;for(let{m:o,x:l=0,y:a=0,z:c=0,s:g=1,r:m=0,tint:h=1,foot:x=0}of n){let b=Math.cos(m)*g,A=Math.sin(m)*g,f=Math.cos(m),d=Math.sin(m);for(let y=0;y<o.n;y++){let w=s+y,_=o.pos[y*3],T=o.pos[y*3+2],S=o.nrm[y*4],p=o.nrm[y*4+2];i.pos[w*3]=_*b+T*A+l,i.pos[w*3+1]=o.pos[y*3+1]*g+a,i.pos[w*3+2]=T*b-_*A+c,i.high&&(i.high[w]=Math.max(0,Math.min(1,(i.pos[w*3+1]-x)/16))*65535),i.nrm[w*4]=S*f+p*d,i.nrm[w*4+1]=o.nrm[y*4+1],i.nrm[w*4+2]=p*f-S*d,i.nrm[w*4+3]=o.nrm[y*4+3];for(let E=0;E<3;E++)i.col[w*4+E]=Math.min(255,o.col[y*4+E]*h);i.col[w*4+3]=o.col[y*4+3]}for(let y=0;y<o.idx.length;y++)i.idx[r+y]=o.idx[y]+s;s+=o.n,r+=o.idx.length}return i}function S0(n){let e=n.slice().sort((a,c)=>(c.key??c.z??0)-(a.key??a.z??0)),t=Pi(e),i=e.length,s={z0:new Float32Array(i),z1:new Float32Array(i),x0:new Float32Array(i),x1:new Float32Array(i),at:new Uint32Array(i+1)},r=0,o=0;e.forEach(({m:a},c)=>{let g=1e9,m=-1e9,h=1e9,x=-1e9;for(let b=r;b<r+a.n;b++){let A=t.pos[b*3],f=t.pos[b*3+2];f<g&&(g=f),f>m&&(m=f),A<h&&(h=A),A>x&&(x=A)}s.x0[c]=h,s.x1[c]=x,s.z0[c]=g,s.z1[c]=m,r+=a.n,s.at[c+1]=o+=a.idx.length});let l=Xt(t);return l.marks=s,l}function M0(n,e=3){let t=n.idx.length/3,i=new Int16Array(t),s=new Float32Array(t),r=1e9,o=-1e9;for(let h=0;h<t;h++){let[x,b,A]=[0,1,2].map(f=>n.pos[n.idx[h*3+f]*3+2]);s[h]=Math.min(x,b,A),i[h]=Math.floor(-Math.max(x,b,A)/e),r=Math.min(r,i[h]),o=Math.max(o,i[h])}let l=o-r+1,a={z0:new Float32Array(l).fill(1e9),z1:new Float32Array(l),at:new Uint32Array(l+1)},c=new n.idx.constructor(n.idx.length);for(let h=0;h<t;h++)a.at[i[h]-r+1]+=3;for(let h=0;h<l;h++)a.at[h+1]+=a.at[h];let g=a.at.slice();for(let h=0;h<t;h++){let x=i[h]-r;c.set(n.idx.subarray(h*3,h*3+3),g[x]),g[x]+=3,a.z0[x]=Math.min(a.z0[x],s[h])}for(let h=0;h<l;h++)a.z1[h]=-(h+r)*e;let m=Xt({...n,idx:c});return m.marks=a,m}var Yr=[0,0],fh=({z0:n,z1:e},t,i,s=0,r=n.length)=>{for(;s<r&&(n[s]>i||e[s]<t);)s++;for(;r>s&&(n[r-1]>i||e[r-1]<t);)r--;return Yr[0]=s,Yr[1]=r,r>s},Wy=({x0:n,x1:e,z0:t,z1:i},s,r,o)=>{for(let[l,a,c]of o)if(l*(l>0?e[s]:n[s])+a*((a>0?i[s]:t[s])+r)+c<-2.5)return!1;return!0},GE=(n,e,{sides:t})=>{let[i,s]=Yr;for(;i<s&&!Wy(n,i,e,t);)i++;for(;s>i&&!Wy(n,s-1,e,t);)s--;return Yr[0]=i,Yr[1]=s,s>i},fo=new he,b0=new he;function Zy(n,e,t){let i=n.position.z,s=i,r=i;n.updateMatrixWorld(),n.getWorldDirection(b0);for(let a of[-1,1])for(let c of[-1,1]){fo.set(a,c,.5).unproject(n).sub(n.position);let g=i+fo.z*e/fo.dot(b0);s=Math.min(s,g),r=Math.max(r,g)}t.lo=s-3,t.hi=r+3,t.z=i;let{x:o,y:l}=n.position;for(let a of[0,1]){let c=0,g=0,m=-1e9;for(let x of[-1,1]){fo.set(a?1:-1,x,.5).unproject(n).sub(n.position);let b=Math.hypot(fo.x,fo.z),A=(a?fo.z:-fo.z)/b,f=(a?-fo.x:fo.x)/b,d=A*b0.x+f*b0.z;d>m&&(m=d,c=A,g=f)}let h=t.sides[a];h[0]=c,h[1]=g,h[2]=-(c*o+g*i)}return t}function Ky(n,e,{lo:t,hi:i}){if(fh(n.geometry.marks,t-e,i-e)){let{at:s}=n.geometry.marks;n.geometry.setDrawRange(s[Yr[0]],s[Yr[1]]-s[Yr[0]]),n.visible=!0}else n.visible=!1}function E0(n,e,t,i,s,r,o,l){let a=n.geometry,c=a.marks,g=t.z-e,m=Math.max(t.lo-e,s&&!i?g+s:g-r),h=Math.min(t.hi-e,s&&i?g-s:g+r);if(!fh(c,m,h)||!GE(c,e,t)){n.visible=!1;return}let[x,b]=Yr,A=b,f=b,d=b,y=b;o&&fh(c,i?g-o[1]:-1e9,i?1e9:g+o[1],x,b)&&([A,f]=Yr),l&&(i?fh(c,-1e9,g-l[0],x,b):fh(c,g+l[0],1e9,x,b))&&([d,y]=Yr);let w=n.pool||=Array.from({length:5},()=>({start:0,count:0,materialIndex:0})),_=a.groups,T=0,S=x;for(_.length=0;S<b&&T<5;){let p=S>=A&&S<f,E=!p&&S>=d&&S<y,D=p?1:E?n.material.length>2?2:1:0,R=b;for(let k of[A,f,d,y])k>S&&k<R&&(R=k);let P=w[T];T&&w[T-1].materialIndex===D?w[T-1].count+=c.at[R]-c.at[S]:(P.start=c.at[S],P.count=c.at[R]-c.at[S],P.materialIndex=D,_.push(P),T++),S=R}n.visible=!0}var fn=480,Vt=60,Xn=4.7,Ks=450,Qy=8,xl=205,Ia=275,xr=160,Bs=62,jy=(n,e)=>(n=(n%fn+fn)%fn,Math.abs(n-Ks)<17||Math.abs(n-Bs)<5&&Math.abs(e)<17||Math.abs(n-xl)<17&&Math.abs(e)<24||Math.abs(n-Ia)<14&&e>2&&e<15||Math.abs(n-xr)<14&&Math.abs(e)<9),Go=Math.PI*2/fn,ev=[[[15,1,0],[6,3,1]],[[9,2,.6],[4.5,3,2.4]],[[12,2,.5236],[4,5,.5236]],Zs],[Ra,Ca]=ev[0],$r=n=>{[Ra,Ca]=ev[n]},xn=n=>Ra[0]*Math.sin(Ra[1]*Go*n+Ra[2])+Ca[0]*Math.sin(Ca[1]*Go*n+Ca[2])+(xt.m?xt.m*Qn(n+xt.shift):0),Ds=n=>Ra[0]*Ra[1]*Go*Math.cos(Ra[1]*Go*n+Ra[2])+Ca[0]*Ca[1]*Go*Math.cos(Ca[1]*Go*n+Ca[2])+(xt.m?xt.m*(Qn(n+xt.shift+.5)-Qn(n+xt.shift-.5)):0),ss=n=>()=>(n=n*16807%2147483647,n/2147483647),Bc=(n,e)=>.22*Math.sin(Go*17*n+e)+.14*Math.sin(Go*41*n+e*2.3)+.075*Math.sin(Go*97*n+e*5.1),kn=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),hg=kn("#ff9d5c"),tv=kn("#c45f40"),qE=kn("#ad4f36"),XE=kn("#db7a50"),YE=[hg,tv,qE,XE],fg=([n,e,t,i])=>[[-Xn-.16,0,.15,n,1],[-Xn-.03,.02,1.1,n,1],[-Xn,.05,1.5,i,1],[-Xn+.14,.13,.55,i,1],[-Xn+.36,.15,-.1,e,1],[-Xn+.68,.07,-.32,e,1],[-Xn+1.15,0,-.04,e,1],[-1.62,.02,.1,e],[-1.42,.02,-.55,e,0,.3],[-1.28,0,-.2,t,0,1],[-.68,0,.2,t,0,1],[-.54,.02,.55,e,0,.3],[-.34,.02,-.1,e],[.34,.02,.1,e],[.54,.02,-.55,e,0,.3],[.68,0,-.2,t,0,1],[1.28,0,.2,t,0,1],[1.42,.02,.55,e,0,.3],[1.62,.02,-.1,e],[Xn-1.15,0,.04,e,2],[Xn-.68,.07,.32,e,2],[Xn-.36,.15,.1,e,2],[Xn-.14,.13,-.55,i,2],[Xn,.05,-1.5,i,2],[Xn+.03,.02,-1.1,n,2],[Xn+.16,0,-.15,n,2]];function mh(n,e,t=YE,i=!0,s=[75,52,32,14]){let r=t[0],o=[...s.map(x=>[-x,0,0,r]),...fg(t),...s.slice().reverse().map(x=>[x,0,0,r])],l=(e+1)*o.length,a=new Float32Array(l*3),c=new Int8Array(l*4),g=new Uint8Array(l*4),m=[],h=0;for(let x=0;x<=e;x++)for(let b=0;b<o.length;b++,h++){let A=n*Vt+x/e*Vt,[f,d,y,w,_,T=0]=o[b],S=i?Math.min(1,Math.max(0,(Math.abs((A%fn+fn)%fn-Ks)-9.6)/3)):1,p=d*S,E=y*S;a.set([xn(A)+f+(_?Bc(A,_):0),p,-x/e*Vt],h*3);let D=Math.hypot(E,1);if(c.set([-E/D*127,127/D,0,127-32*T],h*4),g.set([w[0],w[1],w[2],255],h*4),x<e&&b<o.length-1){let R=h,P=h+o.length;m.push(R,R+1,P,P,R+1,P+1)}}return{n:l,pos:a,nrm:c,col:g,idx:new Uint16Array(m)}}function gh(){let i=fn/.25,s=new Uint8Array(93*i),r=(o,l)=>l<-46||l>46?0:s[(o%i+i)%i*93+l+46];return{press(o,l){let a=o.attributes.position.array,c=o.index.array;for(let g=0;g<c.length;g+=3){let m=c[g]*3,h=c[g+1]*3,x=c[g+2]*3,b=a[m+1],A=a[h+1],f=a[x+1];if(Math.max(b,A,f)<.012)continue;let d=a[m],y=a[h],w=a[x],_=-a[m+2],T=-a[h+2],S=-a[x+2],p=(T-S)*(d-w)+(w-y)*(_-S);if(!(Math.abs(p)<1e-9))for(let E=Math.ceil(Math.min(_,T,S)/.25);E<=Math.max(_,T,S)/.25;E++){let D=E*.25,R=xn(l*Vt+D);for(let P=Math.max(-46,Math.ceil((Math.min(d,y,w)-R)/.25));P<=Math.min(46,(Math.max(d,y,w)-R)/.25);P++){let k=R+P*.25,L=((T-S)*(k-w)+(w-y)*(D-S))/p,I=((S-_)*(k-w)+(d-w)*(D-S))/p;if(L<-.001||I<-.001||L+I>1.001)continue;let O=Math.round((L*b+I*A+(1-L-I)*f)*500),V=((E+l*Vt/.25)%i+i)%i*93+P+46;O>s[V]&&(s[V]=Math.min(255,O))}}}},at(o,l){let a=o/.25,c=l/.25,g=Math.floor(a),m=Math.floor(c),h=a-g,x=c-m;return((r(g,m)*(1-x)+r(g,m+1)*x)*(1-h)+(r(g+1,m)*(1-x)+r(g+1,m+1)*x)*h)/500}}}var lg=n=>Ks+6*Math.sin(n*.03)*Math.min(1,Math.abs(n)/14),cg=n=>Qy+1.4*Math.sin(n*.06+1)*Math.min(1,Math.abs(n)/10);function $E(n){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,Xn+.01,Xn,3,1.5],t=[...e.map(f=>-f),0,...e.slice().reverse()],i=kn("#c98350"),s=kn("#9c4a30"),r=kn("#3f9fd8"),o=kn("#2f86c6"),l=lg,a=cg,c=[],g=[],m=[],h=[],x=(f,d,y,w,_)=>{let T=Math.abs(d)<Xn+.1&&Math.abs(d)>Xn-.1;c.push(xn(f)+d+(T?Bc(f,d<0?1:2):0),y,-(f-420));let S=Math.hypot(1,w);g.push(0,127/S,w/S*127,127),m.push(..._,255)},b=f=>{let d=c.length/3;f.forEach((y,w)=>t.forEach((_,T)=>{if(y(_),w&&T){let S=d+w*t.length+T,p=S-t.length,E=c[S*3+2]<c[p*3+2];h.push(...E?[p-1,p,S-1,p,S,S-1]:[p-1,S-1,p,p,S-1,S])}}))},A=f=>Math.abs(f)<=Xn;if(n)b([-1,-.6,0,.6,1].map(f=>d=>x(l(d)+f*(a(d)-.1),d,.075,0,Math.abs(f)===1?r:o)));else for(let f of[-1,1])b([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([d,y,w],_)=>T=>x(l(T)+f*(a(T)+d),T,y<0?y:y*(A(T)?.45:1),w*f*(A(T)?.5:1),A(T)?_>2?s:tv:_>2?i:hg)));return{n:c.length/3,pos:new Float32Array(c),nrm:new Int8Array(g),col:new Uint8Array(m),idx:new Uint16Array(h)}}function ug(n,e,t,i,s,r){let o=(t+1)*i,l={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(i-1)*6)},a=kn(s),c=kn(r),g=(m,h)=>{let x=Math.min(1,Math.max(0,m/t)),b=n(x),A=n(Math.min(1,x+.01)),f=n(Math.max(0,x-.01)),d=A[0]-f[0],y=A[1]-f[1],w=Math.hypot(d,y)||1,_=-.25+h/(i-1)*(Math.PI+.5),T=e(x,_);return[b[0]-y/w*Math.cos(_)*T,Math.sin(_)*T*.82,b[1]+d/w*Math.cos(_)*T]};for(let m=0,h=0,x=0;m<=t;m++)for(let b=0;b<i;b++,h++){let A=g(m,b),f=g(Math.max(0,m-.3),b),d=g(Math.min(t,m+.3),b),y=g(m,b-.3),w=g(m,b+.3),_=d.map((D,R)=>D-f[R]),T=w.map((D,R)=>D-y[R]),S=[_[1]*T[2]-_[2]*T[1],_[2]*T[0]-_[0]*T[2],_[0]*T[1]-_[1]*T[0]],p=Math.hypot(...S)||1;S=S.map(D=>D/p),S[1]<0&&b>0&&b<i-1&&(S=S.map(D=>-D));let E=Math.min(1,Math.max(0,1.15-A[1]/(e(.5,1.5)*.6)));l.pos.set(A,h*3),l.nrm.set([S[0]*127,S[1]*127,S[2]*127,127-E*45],h*4),l.col.set([...a.map((D,R)=>D+(c[R]-D)*E),255-E*105],h*4),m&&b&&(l.idx.set([h-i-1,h-1,h-i,h-i,h-1,h],x),x+=6)}return l}function JE(){let n=ss(77),e=[];for(let t=0;t<4;t++)for(let i=-64+n()*5;i<64;i+=6.4+n()*3.6){let s=lg(i)+((t-1.5)/1.9+(n()-.5)*.12)*(cg(i)-.6),r=1.5+n()*1.5,o=n()*9,l=(n()-.5)*.22,a=.2+n()*.1,c=Math.abs(i)<36,g=m=>.3*Math.sin((m*2-1)*2.4+o);for(let m of[0,1]){let h=r*(m?.78:1),x=m?-.3-a*.5:0;e.push({m:ug(b=>[-Math.cos(b*Math.PI)*h+x*.7,g(.5-.5*Math.cos(b*Math.PI))+x],(b,A)=>a*(m?1.05:1)*Math.sqrt(Math.sin(b*Math.PI))*(1-.25*Math.cos(b*Math.PI)**2)*(1+.13*Math.sin(b*9+o)+.08*Math.sin(b*17+A*2+o))+.004,c?11:7,c?6:5,m?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:xn(s)+i,y:.075,z:-(s-420),r:l})}}for(let t of[-1,1])e.push({m:ug(i=>{let s=-66+i*132,r=lg(s)+t*(cg(s)+.04+.07*Math.sin(s*1.7+t));return[xn(r)+s,-(r-420)]},(i,s)=>{let r=-66+i*132;return .25*(1+.16*Math.sin(r*2.1+t)+.12*Math.sin(r*3.3+t*2+s)+.06*Math.sin(r*.7))*Math.min(1,(66.3-Math.abs(r))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return Pi(e)}function ZE(){let n=[];for(let e of[-1,1])for(let t of[-1,1]){let i=Qy+.35,s=15,r=ug(o=>{let l=Ks+t*KE(i,s,o);return[xn(l)+e*(Xn-.3)+Bc(l,e<0?1:2),-(l-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;n.push({m:r,y:-.13})}return n}var KE=(n,e,t)=>n+(e-n)*t;function po(n,e,t,i=e,s=!1){let r=ss(n*7919+13),o=[2,3,5].map(A=>[A,r()*6.283,.13/Math.sqrt(A)*(.6+.8*r())]),l=s?9:18,a=s?[[1,.2,.5]]:[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],c=[],g=[],m=[],h=[];a.forEach(([A,f,d],y)=>{for(let w=0;w<=l;w++){let _=w/l*Math.PI*2,T=A*o.reduce((p,[E,D,R])=>p+R*Math.sin(E*_+D),1),S=Math.hypot(1,d);if(c.push(Math.cos(_)*T,f*t,Math.sin(_)*T*.8),g.push(Math.cos(_)*d/S*127,127/S,Math.sin(_)*d/S*127,127),m.push(...y<2?i:e,y?255:190),y&&w<l){let p=y*(l+1)+w,E=p-l-1;h.push(E,p,E+1,E+1,p,p+1)}}});let x=c.length/3,b=(a.length-1)*(l+1);c.push(0,t*.92,0),g.push(0,127,0,127),m.push(...e,255);for(let A=0;A<l;A++)h.push(b+A,x,b+A+1);return{n:x+1,pos:new Float32Array(c),nrm:new Int8Array(g),col:new Uint8Array(m),idx:new Uint16Array(h)}}function dg(n,e,t=Ma,i=1){if(i>1)return jE(n,e,t,i);let s=n.length,r=new Float32Array(s*12),o=new Float32Array(s*8),l=new Uint16Array(s*6);n.forEach(({name:c,x:g,z:m,s:h},x)=>{let b=t[c]*h,A=e.indexOf(c),f=A%4/4,d=1-(A>>2)/4,[y,w,_,T]=lh[c];[[y,w],[_,w],[_,T],[y,T]].forEach(([S,p],E)=>{r.set([g+S*b,.02,m+p*b],(x*4+E)*3),o.set([f+(S+1)/8,d-(p+1)/8],(x*4+E)*2)}),l.set([0,2,1,0,3,2].map(S=>S+x*4),x*6)});let a=new Ii;return a.setAttribute("position",new si(r,3)),a.setAttribute("uv",new si(o,2)),a.setIndex(new si(l,1)),a.computeBoundingSphere(),a}function jE(n,e,t,i){let s=[],r=[],o=[];for(let{name:a,x:c,z:g,s:m}of n){let h=t[a]*m,x=e.indexOf(a),b=s.length/3,[A,f,d,y]=lh[a],w=h*(d-A)>7?i:h>4?2:1;for(let _=0;_<=w;_++)for(let T=0;T<=w;T++){let S=A+T/w*(d-A),p=f+_/w*(y-f);if(s.push(c+S*h,.02,g+p*h),r.push(x%4/4+(S+1)/8,1-(x>>2)/4-(p+1)/8),T<w&&_<w){let E=b+_*(w+1)+T,D=E+w+1;o.push(E,D,E+1,E+1,D,D+1)}}}let l=new Ii;return l.setAttribute("position",new si(new Float32Array(s),3)),l.setAttribute("uv",new si(new Float32Array(r),2)),l.setIndex(s.length/3>65535?new si(new Uint32Array(o),1):new si(new Uint16Array(o),1)),l.computeBoundingSphere(),l}function yl(n,e){let i=[],s=[],r=[],o=[],l=[30,50,70,90,110,130,155,190,240,320];l.forEach((c,g)=>{for(let m=0;m<=40;m++){let h=m/40*Math.PI*2;if(i.push(Math.sin(h)*c,-.3,-Math.cos(h)*c),s.push(0,127,0,127),r.push(...n,255),g<l.length-1&&m<40){let x=g*41+m,b=x+40+1;o.push(x,x+1,b,b,x+1,b+1)}}});let a=new _t(Xt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),e);return a.frustumCulled=!1,a.renderOrder=-8,a}function nv(n,e,t){let i=gh(),s={ground:bt({ground:!0,lump:.5}),floor:bt({ground:!0,tracks:!0,lump:.5}),dunes:bt({round:!0,lump:.55,freq:.085}),stuff:bt({lump:.5,freq:.24}),back:bt({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:bt({foam:!0,round:!0,lump:.6,freq:.3}),shade:ei(t,.6)};s.shade.depthTest=!1,s.dunes.uniforms.uTint=s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=new Rt;n.add(r);let o=bt({water:!0,lump:.5}),l=bt({ground:!0,lump:.4}),a=Object.keys(Ma),c=[],g=[],m=null,h=kn("#3f97cc"),x=kn("#7cc3e6");for(let S=0;S<fn/Vt;S++){let p=ss(1e3+S*77),E=[],D=[],R=[],P=[],k=[],L=ss(500+S*131),I=(J,K,q,G,ne,se,Se=.25)=>{for(let j=0;j<12;j++){let qe=p()*Vt,Ke=S*Vt+qe,et=K*(q+(G-q)*Math.pow(p(),1.4)),Ht=ne+(se-ne)*p(),ae=xn(Ke)+et,Le=-qe,$e=(J.startsWith("gum")?5.5:1.6)*Ht;if(!(jy(Ke,et)||Math.abs(et)-Math.abs(Ds(Ke))*2<q-.5||E.some(Pe=>Math.hypot(Pe.x-ae,Pe.z-Le)<$e+Pe.room))){E.push({n:J,x:ae,z:Le,s:Ht,r:(p()-.5)*Se*2,tint:.94+p()*.1,room:$e*.6}),Ma[J]&&D.push({name:J,x:ae,z:Le,s:Ht});return}}},O=()=>p()<.5?-1:1,V=J=>J[Math.floor(p()*J.length)];for(let J of[-1,1])if(L()<.75){let K=L()*Vt,q=S*Vt+K,G=J*(34+L()*22),ne=.8+L()*.6;if(Math.abs((q%fn+fn)%fn-Ks)<32)continue;let se=xn(q)+G;E.push({x:se,z:-K,room:11*ne}),P.push({x:se,z:-K,s:ne,r:(L()-.5)*.9}),D.push({name:"dune",x:se,z:-K,s:ne})}for(let J=0;J<13;J++){let K=L()*Vt,q=S*Vt+K,G=1.6+L()*L()*5,ne=L()<.5?-1:1,se=ne*(Xn+3.6+G*1.3+L()*34);if(Math.abs((q%fn+fn)%fn-Ks)<14+G*1.3||Math.abs(se)-Math.abs(Ds(q))*G<Xn+G*1.3)continue;let Se=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(L()*4)];R.push({m:po(S*20+J,Se,.15/G),x:xn(q)+se,z:-K,s:G,r:L()*6})}for(let J=0;J<5;J++){let K=(J+.2+L()*.6)*Vt/5,q=S*Vt+K,G=.7+L()*.9,ne=(L()-.5)*2*(J%2?9:3.6);jy(q,ne)||(k.push({m:po(S*9+J+700,h,.06/G,x),x:xn(q)+ne,z:-K,s:G,r:L()*6,y:.012}),g.push({s:q,o:ne,r:G}))}for(let J=0;J<6;J++)I(V(["gum1","gum2","gum3"]),J%2?1:-1,12,52,.85,1.2);for(let J=0;J<13;J++)I("spinifex",O(),11,34,.8,1.45,3);for(let J=0;J<4;J++)I(V(["rock1","rock2"]),J%2?1:-1,12.8,28,.7,1.7);I("mound",O(),13,26,.9,1.3);for(let J=0;J<26;J++){let K=p()*Vt,q=S*Vt+K,G=O(),ne=G*(Xn+.5+p()*p()*6.5),se=.12+p()*.24,Se=p()<.5?[205,98,62]:[240,188,138];Math.abs(q-Ks)<13||E.push({n:"crumb",c:Se,x:xn(q)+ne,y:se*.25,z:-K,s:se,r:p()*6,room:0})}let v=new Rt,$=["","Far"].map(J=>{let K=new Rt,q=new _t(Xt(Pi([{m:mh(S,J?24:60)},...R,...S===Math.floor(Ks/Vt)?ZE():[]])),s.floor);if(q.renderOrder=-7,J||i.press(q.geometry,S),K.add(q,new _t(Xt(Pi(E.filter(G=>G.n).map(({n:G,c:ne,...se})=>{let Se=e[G+J];return{...se,m:ne?{...Se,col:Se.col.map((j,qe)=>(qe&3)===3?j:ne[qe&3])}:Se}}))),s.stuff)),P.length){let G=new _t(Xt(Pi(P.map(ne=>({...ne,m:e["dune"+J]})))),s.dunes);G.renderOrder=-1,K.add(G)}return v.add(K),K}),z=new _t(dg(D,a),s.shade);if(z.renderOrder=-4,v.add(z),S===Math.floor(Ks/Vt)&&(m=new _t(Xt(JE()),s.foam),m.frustumCulled=!1,v.add(m)),S===Math.floor(Ks/Vt))for(let J of[!1,!0]){let K=new _t(Xt($E(J)),J?o:s.ground);K.renderOrder=J?-5:-6,v.add(K)}let F=new _t(Xt(Pi(k)),l);F.renderOrder=-5,F.visible=!1,v.add(F),r.add(v),c.push({g:v,detail:$,pool:F})}let b=ss(5),A=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([S,p,E])=>A.push({m:e["hill"+p],x:Math.sin(S)*265,z:-Math.cos(S)*265,y:5,s:E,r:-S}));let f=new Rt;for(let S of A){let p=new _t(Xt(Pi([S])),s.back);p.renderOrder=-9,f.add(p)}let d=[];for(let S=0;S<11;S++){let p=S/11*6.283+b()*.3-.2,E=(S%3?30:48)+b()*20;d.push({m:e[S%2?"cloud1":"cloud2"],x:Math.sin(p)*270,y:E,z:-Math.cos(p)*270,s:1.5+b()*1,r:-p})}let y=new _t(Xt(Pi(d)),bt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));y.frustumCulled=!1;let w=yl(hg,s.ground),_=!1,T=!1;return y.renderOrder=-9,r.add(f,y,w),{root:r,ground:s.ground,clouds:y.material,pools:g,under:i,foggy(S){T=S,f.visible=y.visible=!S},rainy(S){for(let p of c)p.pool.visible=_||S},update(S,p,E,D=!1,R=!1){let P=D?380:130,k=D?-240:-Vt-40,L=D?-360:-Vt-18;for(let O=0;O<c.length;O++){let V=R?S-(O+1)*Vt:O*Vt-S;V-=Math.floor((V+P)/fn)*fn;let v=c[O],$=V>62||V<k;v.g.position.z=R?V+Vt-S:-(S+V),v.g.visible=_||(T?V<Aa+8&&V>L:V<300&&V>L),v.detail[0].visible=_||!$,v.detail[1].visible=_||$}let I=m.parent.position.z-p.z;m.visible=_||(D||R?I>-62&&I<220:I>-220&&I<62),f.position.set(p.x*.85,0,p.z),w.position.set(p.x,0,p.z),y.position.copy(f.position),y.rotation.y=E*.002},showAll(S){_=S,S&&(f.visible=y.visible=!0);for(let p of c)p.pool.visible=S;for(let p of c)p.g.traverse(E=>{E.frustumCulled=!S})}}}var iv=[250,244,250,246,244,234,250,245,251,247,249,235,252,243,247,245],sv=[293,289,243,278,291,311,258,272,267,298,284,258,271,293,261,271],rv=[999,999,339,307,295,308,282,370,321,372,299,370,312,274,341,999,195,225,255,285,243,293,339,265,290,263,339,291,300,284,340,302,290,238,340,313,328,259,320,371,297,306,258,371];var{sin:xh,cos:yh,abs:js,min:fC,max:dC,floor:T0,PI:pg,hypot:ov}=Math;var cv=kn("#8cc04c"),QE=[cv,kn("#a86d47"),kn("#93593a"),kn("#c18a5c")],uv=[[120,178,66],[160,207,92],[110,168,62],[172,214,104]],vl=[{at:120,side:1},{at:475,side:-1},{at:860,side:1}],qo=[{at:370,dir:1},{at:590,dir:-1},{at:950,dir:1}],Hc=(n,e)=>{let t=js(((n-e)%fn+fn)%fn);return Math.min(t,fn-t)},av=(n,e)=>Hc(n,Bs)<5&&js(e)<13||Hc(n,xl)<17&&js(e)<24||Hc(n,Ia)<14&&e>2&&e<15||Hc(n,xr)<14&&js(e)<9||qo.some(t=>Hc(n,t.at)<5&&js(e)<19)||vl.some(t=>Hc(n,t.at)<7&&js(e)<14),yr=(n,e,t)=>{let i=kn(Js[e]),s=kn(t),r=n.col.slice();for(let o=0;o<r.length;o+=4)js(r[o]-i[0])+js(r[o+1]-i[1])+js(r[o+2]-i[2])<24&&(r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2]);return{...n,col:r}},e3="#f37fb4",t3="#a67be2",n3="#5ea9ee",i3=24,s3={bloom:["petal",e3,t3,n3,"#ff9d4d"],tulip:["tulip","#ea4a5e","#ffca3c","#f58cc2","#8f6fe0"],toadstool:["toad","#e2382d","#9b62d2","#f08a3c"],daisy:["petalWhite","#fbf3e8","#ffd9ea"]},lv=(n,e)=>({...n,col:n.col.map((t,i)=>(i&3)===3?t:e[i&3])});function mg(n,{k:e,under:t,mats:i,models:s,kinds:r,shadows:o,blue:l,items:a,dark:c,pads:g,humps:m=[],wet:h,ground:x,cut:b}){let A=new Rt,f=["","Far","Dot"].map(_=>{let T=_&&"Far",S=new Rt,p=new _t(M0(Pi([{m:x(_?24:60)},...typeof g=="function"?g(_):g])),i.floor);if(p.renderOrder=-7,_||t.press(p.geometry,e),S.add(p),m.length){let E=new _t(Xt(Pi(m.map(D=>({...D,m:lv(s["dune"+T],uv[1])})))),i.dunes);E.renderOrder=-1,S.add(E)}return A.add(S),S}),d=[0,1].map(_=>["","Far","Dot"].map(T=>{let S=new _t(S0(a.filter(p=>p.n&&-p.z>=Vt/2==!!_).map(({n:p,c:E,v:D,away:R,...P})=>({...P,m:E?lv(s[p+(T&&"Far")],E):r[p+(T||(R?"Far":""))][D]}))),i.stuff);return A.add(S),S})),y=new _t(dg(c,Object.keys(o),o,b),i.shade);y.renderOrder=-4,A.add(y);let w=new _t(Xt(Pi(h)),l);return w.renderOrder=-5,w.visible=!1,A.add(w),n.add(A),{g:A,detail:f,halves:d,pool:w}}function hv(n,e,t){$r(1);let i=gh(),s=new Rt;n.add(s);let r={ground:bt({ground:!0,lump:.5}),floor:bt({ground:!0,tracks:!0,lump:.5}),dunes:bt({round:!0,lump:.55,freq:.085}),stuff:bt({lump:.5,freq:.24}),back:bt({backdrop:!0,lump:.6,freq:.02,haze:.1}),shade:ei(t,.6),melt:[0,1,2,3].map(()=>bt({lump:.5,freq:.24,melt:[0,1,1]}))};r.shade.depthTest=!1,r.dunes.uniforms.uTint=r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=bt({ground:!0,lump:.4}),l=[],a=[],c=kn("#3f97cc"),g=kn("#7cc3e6"),m={};for(let _ of["daisy","bloom","tulip","wattle","brush","toadstool","tuft","clover","ladybird","can"])for(let T of["","Far","Dot"]){let S=s3[_];m[_+T]=S?S.slice(1).map(p=>yr(e[_+T],S[0],p)):[e[_+T]]}for(let _=0;_<fn/Vt;_++){let T=ss(3100+_*91),S=ss(900+_*137),p=[],E=[],D=[],R=[],P=[],k=()=>T()<.5?-1:1,L=(O,V,v,$,z,F,J,K)=>{for(let q=0;q<14;q++){let G=T()*Vt,ne=_*Vt+G,se=V*(v+($-v)*Math.pow(T(),1.35)),Se=z+(F-z)*T(),j=xn(ne)+se,qe=-G,Ke=J*Se;if(!(av(ne,se)||js(se)-js(Ds(ne))*2<v-.5||p.some(et=>ov(et.x-j,et.z-qe)<Ke+et.room))){p.push({n:O,away:js(se)>i3,v:T0(T()*m[O].length),x:j,z:qe,s:Se,r:K===void 0?T()*6.28:(T()-.5)*K+(T()<.3?pg:0),tint:.95+T()*.08,room:Ke*.6}),E.push({name:O,x:j,z:qe,s:Se});return}}};if(_===5){let O=_*Vt+26,V=-23,v=xn(O)+V;p.push({n:"can",v:0,x:v,z:-26,s:1.5,r:.5,tint:1,room:8}),E.push({name:"can",x:v,z:-26,s:1.5})}for(let O of[-1,1])if(S()<.8){let V=S()*Vt,v=_*Vt+V,$=O*(36+S()*22),z=.8+S()*.6,F=xn(v)+$;if(p.some(J=>ov(J.x-F,J.z+V)<18))continue;R.push({x:F,z:-V,s:z,r:(S()-.5)*.9,tint:.97+S()*.06}),p.push({x:F,z:-V,room:10*z})}for(let O=0;O<13;O++){let V=S()*Vt,v=_*Vt+V,$=1.6+S()*S()*5,z=(S()<.5?-1:1)*(Xn+3.6+$*1.3+S()*34);js(z)-js(Ds(v))*$<Xn+$*1.3||D.push({m:po(_*20+O+400,uv[T0(S()*4)],.15/$),x:xn(v)+z,z:-V,s:$,r:S()*6})}for(let O=0;O<5;O++){let V=(O+.2+S()*.6)*Vt/5,v=_*Vt+V,$=.7+S()*.9,z=(S()-.5)*2*(O%2?9:3.6);av(v,z)||(P.push({m:po(_*9+O+900,c,.06/$,g),x:xn(v)+z,z:-V,s:$,r:S()*6,y:.012}),a.push({s:v,o:z,r:$}))}let I=["daisy","bloom","tulip","bloom","wattle","daisy","brush","tulip"];for(let O=0;O<14;O++)L(I[(O*3+_)%8],O%2?1:-1,O<9?12:24,O<9?24:56,.88,1.2,O<9?2.9:3.6,1);for(let O=0;O<2;O++)L("toadstool",O%2?1:-1,13.5,30,.6,1.25,3);for(let O=0;O<8;O++)L("tuft",k(),12.2,38,.8,1.4,1.5);for(let O=0;O<5;O++)L("clover",k(),11.5,24,.75,1.25,1.4,1.4);_%2&&L("ladybird",k(),12,15.5,1.1,1.5,1.4);for(let O=0;O<16;O++){let V=T()*Vt,v=_*Vt+V,$=k()*(Xn+.5+T()*T()*5.5),z=.14+T()*.26;p.push({n:"crumb",c:[[214,200,184],[186,170,160],[236,222,200]][T0(T()*3)],x:xn(v)+$,y:z*.25,z:-V,s:z,r:T()*6,room:0})}l.push(mg(s,{k:_,under:i,mats:r,models:e,kinds:m,shadows:ah,blue:o,items:p,dark:E,pads:D,humps:R,wet:P,ground:O=>mh(_,O,QE,!1)}))}$r(0);let h=ss(8),x=new Rt,b=18,A=2*pg,f=(_,T,S)=>{let p=[],E=[],D=[],R=[];for(let L=0;L<=4;L++){let I=_+(T-_)*L/4;[[S-2,.2],[S-1.4,0],[S+1.4,0],[S+2,-.6]].forEach(([O,V],v)=>{if(p.push(xh(I)*268,O,-yh(I)*268),E.push(-xh(I)*120,-V*127,yh(I)*120,90),D.push(248,239,225,v?235:190),L&&v){let $=L*4+v,z=$-4;R.push(z-1,$-1,z,z,$-1,$)}})}return{n:p.length/3,pos:new Float32Array(p),nrm:new Int8Array(E),col:new Uint8Array(D),idx:new Uint16Array(R)}};for(let _=0;_<b;_++){let T=A/b,S=-T/2,p=T/2,E=[{m:f(S,p,13)},{m:f(S,p,27)}];for(let R=0;R<6;R++){let P=S+(R+.5)/6*(p-S);E.push({m:e.picket,x:xh(P)*266,z:-yh(P)*266,y:-4+h()*1.2,s:1.95+h()*.1,r:-P+(h()-.5)*.06})}for(let R=0;R<2;R++){let P=S+(R+.5)/2*(p-S),k=238+R%2*11,L=1.85+h()*.45;E.push({m:e.hedge,x:xh(P)*k,z:-yh(P)*k,y:1+h()*2,s:L,r:-P+(h()<.5?pg:0)+(h()-.5)*.12,tint:.92+h()*.1})}let D=new _t(Xt(Pi(E)),r.back);D.renderOrder=-9,D.rotation.y=-(_+.5)*T,x.add(D)}let d=[];for(let _=0;_<11;_++){let T=_/11*6.283+h()*.3,S=(_%3?36:54)+h()*20;d.push({m:e[_%2?"cloud1":"cloud2"],x:xh(T)*275,y:S,z:-yh(T)*275,s:1.5+h()*1,r:-T})}let y=new _t(Xt(Pi(d)),bt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.12}));y.frustumCulled=!1,y.renderOrder=-8.9;let w=yl(cv,r.ground);return s.add(x,y,w),vh({root:s,under:i,mats:r,chunks:l,pools:a,back:x,clouds:y,plain:w,seen:iv})}function vh({root:n,under:e,mats:t,chunks:i,pools:s,back:r,clouds:o,plain:l,at:a=null,aside:c=null,sky:g=null,snug:m=!1,height:h=S=>S.y,bands:[x,b,A,f]=[30,32,78,81],lod:[d,y,w]=[330,-240,-370],seen:_=[],low:T=6}){let S=!1,p=!1,E=!1,D=!1,R={lo:0,hi:0,z:0,sides:[[0,0,0],[0,0,0]]},P=[x,b],k=[A,f],L=t.melt;L[0].uniforms.uMelt.value.set(x,b,1),L[1].uniforms.uMelt.value.set(x,b,0),L[2].uniforms.uMelt.value.set(A,f,1),L[3].uniforms.uMelt.value.set(A,f,0);for(let I of i)I.halves.forEach(O=>{O[0].material=[t.stuff,L[0]],O[1].material=[t.stuff,L[1],L[2]],O[2].material=[t.dots||t.stuff,L[3]]}),I.strips=I.detail.map(O=>O.children.filter(V=>V.geometry.marks));return{chunks:i,root:n,ground:t.ground,clouds:o.material,pools:s,under:e,foggy(I){p=I,r.visible=o.visible=!I,g&&I&&(g.visible=!1)},rainy(I){for(let O of i)O.pool.visible=S||I;g&&(g.visible=S||!I)},update(I,O,V,v=!1,$=!1){E=v||$||h(O)>T;let z=v?380:130,F=v?y:-Vt-40,J=v?w:-Vt-18;for(let K=0;K<i.length;K++){let q=i[K],G=$?I-(K+1)*Vt:K*Vt-I;G-=T0((G+z)/fn)*fn,a&&(G=a(q,I,$,G));let ne=G>140||G<F-60?2:G>50||G<F?1:0;q.g.position.z=$?G+Vt-I:-(I+G),q.g.visible=S||(p?G<Aa+8&&G>J:G<d&&G>J),q.detail.forEach((se,Se)=>{se.visible=S||Se===ne})}r.position.set(O.x*.85,0,O.z),l.visible=S||!m||O.y>12,l.position.x=O.x,l.position.z=O.z,o.position.copy(r.position),o.rotation.y=V*.002,g&&g.position.copy(r.position)},focus(I,O){if(S||!n.visible)return;if(Zy(I,d+40,R),O){R.lo=-1e6,R.hi=1e6;for(let v of R.sides)v.fill(0)}let V=p?Aa+20:1e9;for(let v=0;v<i.length;v++){let $=i[v];if(!$.g.visible)continue;let z=$.g.position.z;$.strips.forEach((F,J)=>{if($.detail[J].visible)for(let K of F)Ky(K,z,R)}),$.halves.forEach((F,J)=>{let K=z-Vt*((J&1)+.5)/2<R.z,q=!!c&&c($,J);q?F[0].visible=!1:E0(F[0],z,R,K,0,b,null,P),E0(F[1],z,R,K,q?0:x,f,q?null:P,k),K&&!E&&!D&&!O&&R.z-(z-(J&1)*Vt/2)>(_[v*2+(J&1)]??1e9)?F[2].visible=!1:E0(F[2],z,R,K,A,V,k,null)})}},beyond(I){D=I},showAll(I){if(S=I,I)for(let O of i){for(let V of O.halves)for(let v of V){let $=v.geometry;$.groups.length=0,(O===i[0]?v.material:[0]).forEach((z,F)=>$.addGroup(0,1e9,F)),v.visible=!0}for(let V of O.strips)for(let v of V)v.geometry.setDrawRange(0,1/0)}I&&(r.visible=o.visible=!0),g&&I&&(g.visible=!0);for(let O of i)O.pool.visible=I;for(let O of[...i.map(V=>V.g),r])O.traverse(V=>{V.frustumCulled=!I})}}}var{sin:Hs,cos:_l,abs:Xo,max:r3,floor:A0,PI:fv,hypot:dv}=Math,o3=kn("#4d8a5c"),a3=[o3,kn("#b0705f"),kn("#965a50"),kn("#c98b74")],l3=["#6cab61","#7cb863","#5c9d5d","#8ac26b","#66a874"].map(kn),c3=[75,62,52,44,37,31,25,20,15,10.5],bl=[{at:120,dir:1},{at:370,dir:-1},{at:590,dir:1},{at:880,dir:-1}],bh=[{at:205},{at:685}],wl=[{at:450,side:1},{at:812,side:-1},{at:985,side:1}],xg=13.8,yg=[84,104,146,228,318,408,432],_h=(n,e)=>{let t=Xo(((n-e)%fn+fn)%fn);return Math.min(t,fn-t)},u3=xr+xg+3,gg=(n,e)=>_h(n,Bs)<6&&Xo(e)<14||_h(n,Ia)<14&&e>2&&e<15||_h(n,u3)<25&&Xo(e)<14||bl.some(t=>_h(n,t.at)<6&&Xo(e)<20)||wl.some(t=>_h(n,t.at)<7&&e*t.side>0&&Xo(e)<26),h3={hibiscus:["hib","#ff7fbe","#a77bf2","#62aef8","#ff7fbe"]};function f3(n,e,t,i){let s=ss(n*6151+7),r=[2,3].map(b=>[b,s()*6.283,.05]),o=t>9?[[1,-.02,1.5],[.93,.8,.7]]:[[1,.1,.9]],l=[],a=[],c=[],g=[],m=e.map(b=>b*.86);o.forEach(([b,A,f],d)=>{for(let y=0;y<=t;y++){let w=y/t*fv*2,_=b*(1+.05*_l(6*w)+r.reduce((S,[p,E,D])=>S+D*Hs(p*w+E),0)),T=dv(1,f);if(l.push(_l(w)*_,A*i,Hs(w)*_*.87),a.push(_l(w)*f/T*127,127/T,Hs(w)*f/T*127,127),c.push(...d||t<10?e:m,d||t<10?255:170),d&&y<t){let S=d*(t+1)+y,p=S-t-1;g.push(p,S,p+1,p+1,S,S+1)}}});let h=l.length/3,x=(o.length-1)*(t+1);l.push(0,i*1.25,0),a.push(0,127,0,127),c.push(...e,255);for(let b=0;b<t;b++)g.push(x+b,h,x+b+1);return{n:h+1,pos:new Float32Array(l),nrm:new Int8Array(a),col:new Uint8Array(c),idx:new Uint16Array(g)}}function pv(n,e,t){$r(2);let i=gh(),s=new Rt;n.add(s);let r={ground:bt({ground:!0,lump:.5}),floor:bt({ground:!0,tracks:!0,lump:.5}),dunes:bt({round:!0,lump:.55,freq:.085}),stuff:bt({lump:.5,freq:.24}),shade:ei(t,.6),melt:[0,1,2,3].map(()=>bt({lump:.5,freq:.24,melt:[0,1,1]}))};r.shade.depthTest=!1,r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=bt({ground:!0,lump:.4}),l=[],a=[],c=kn("#3f7fcc"),g=kn("#86a8ea"),m={};for(let w of["fig","fanpalm","treefern","bigleaf","fern","hibiscus","scute","thicket","garland","banana"])for(let _ of["","Far","Dot"]){let T=h3[w];m[w+_]=T?T.slice(1).map(S=>yr(e[w+_],T[0],S)):[e[w+_]]}for(let w of["","Far","Dot"])m["garland"+w]=m["garland"+w].map(_=>{let T=_.nrm.slice();for(let S=3;S<T.length;S+=4)T[S]=-r3(1,T[S]);return{..._,nrm:T}});for(let w=0;w<fn/Vt;w++){let _=ss(5200+w*97),T=ss(1700+w*149),S=[],p=[],E=[],D=()=>_()<.5?-1:1,R=(O,V,v,$,z,F,J,K)=>{for(let q=0;q<14;q++){let G=_()*Vt,ne=w*Vt+G,se=V*(v+($-v)*Math.pow(_(),1.3)),Se=z+(F-z)*_(),j=xn(ne)+se,qe=-G,Ke=J*Se;if(!(gg(ne,se)||Xo(se)-Xo(Ds(ne))*2<v-.5||S.some(et=>dv(et.x-j,et.z-qe)<Ke+et.room))){S.push({n:O,away:Xo(se)>24,v:A0(_()*m[O].length),x:j,z:qe,s:Se,r:K===void 0?_()*6.28:(_()-.5)*K,tint:.95+_()*.08,room:Ke*.6}),Xo(se)<22&&p.push({name:O,x:j,z:qe,s:Se});return}}};for(let O of[-1,1])for(let V=0;V<12;V++){let v=(V+.5+(O>0?.25:-.1))*5,$=w*Vt+v,z=O*(11.6+.25*Hs(V*2.1+w)),F=.98+.26*Hs(V*1.9+w*2+O);gg($,z)||(S.push({n:"scute",v:0,x:xn($)+z,z:-v,s:F,r:-Math.atan(Ds($))+.1*Hs(V*3.3),tint:.96+.06*Hs(V*2.7),room:.7}),p.push({name:"scute",x:xn($)+z,z:-v,s:F}))}let P=O=>{let V=[],v=O==="Dot"?2:O?3:5,$=O==="Dot"?5:O?6:10;for(let z=0;z<18;z++)for(let F of[-1,1])for(let J=0;J<v;J++){let K=ss(w*5e3+z*40+J*2+(F>0?1:0)+3),q=(z+.25+J%2*.5)*Vt/18,G=w*Vt+q,ne=1.72+.2*K(),se=F*(7.5+J*3.15+.2*K());V.push({m:f3(z*31+J*7+w,l3[A0(K()*5)],$,.17/ne),x:xn(G)+se,z:-q,s:ne,r:(K()-.5)*.3})}return V};for(let O=0;O<5;O++){let V=(O+.2+T()*.6)*Vt/5,v=w*Vt+V,$=.7+T()*.9,z=(T()-.5)*2*3.6;gg(v,z)||(E.push({m:po(w*9+O+1100,c,.06/$,g),x:xn(v)+z,z:-V,s:$,r:T()*6,y:.012}),a.push({s:v,o:z,r:$}))}let k=(O,V,v,$,z,F=0,J=!0)=>{let K=xn(V)+v,q=-(V-w*Vt);S.push({n:O,away:!1,v:0,x:K,z:q,s:$,r:z-Math.atan(Ds(V)),tint:.95+_()*.08,room:F}),J&&p.push({name:O,x:K,z:q,s:$})},L=yg.filter(O=>A0(O/Vt)===w);for(let O of L){k("garland",O,0,1,0,0,!1);for(let V of[-1,1])k("fig",O,V*(15.4+.4*Hs(O)),1.12+.08*Hs(O*V),V+O,2.6)}for(let O of[-1,1])for(let V=0;V<7;V++){let v=w*Vt+(V+.5)*Vt/7;k("thicket",v,O*(21.8+.9*Hs(V*2.4+w+O)),1.04+.16*Hs(V*1.7+w*3+O),-O*fv/2+.12*Hs(V*3.1),0)}let I=["fig","fanpalm","treefern","banana","fanpalm","treefern","banana"];for(let O=0;O<12-L.length*2;O++)R(I[(O*2+w)%7],O%2?1:-1,13.9,18.2,.95,1.25,2.3,1.2);for(let O=0;O<4;O++)R(["fig","fanpalm","fig"][O%3],O%2?1:-1,25,33,1.1,1.4,2.6,1.2);for(let O=0;O<6;O++)R("bigleaf",O%2?1:-1,13.2,18.6,.9,1.35,1.5,1);for(let O=0;O<4;O++)R("hibiscus",O%2?1:-1,13.2,17,.8,1.15,1.5,.9);for(let O=0;O<8;O++)R("fern",D(),13,18.5,.8,1.35,1.1);for(let O=0;O<14;O++){let V=_()*Vt,v=w*Vt+V,$=D()*(Xn+.4+_()*_()*4.5),z=.14+_()*.22;S.push({n:"crumb",c:[[214,176,200],[170,140,180],[232,205,214]][A0(_()*3)],x:xn(v)+$,y:z*.25,z:-V,s:z,r:_()*6,room:0})}l.push(mg(s,{k:w,under:i,mats:r,models:e,kinds:m,shadows:dl,blue:o,items:S,dark:p,pads:P,wet:E,cut:4,ground:O=>mh(w,O,a3,!1,c3)}))}$r(0);let h=ss(15),x=new Rt,b=[],A=[];for(let w=0;w<9;w++){let _=w/9*6.283+h()*.3,T=(w%3?34:56)+h()*18;b.push({m:e[w%2?"cloud1":"cloud2"],x:Hs(_)*285,y:T,z:-_l(_)*285,s:1.2+h()*.8,r:-_,tint:1})}for(let w of b)w.m={...w.m,col:w.m.col.map((_,T)=>_*[.93,.7,.9,1][T&3])};for(let w=0;w<64;w++){let _=w*2.39996,T=.055+.62*Math.pow(h(),1.5),S=330;A.push({m:e.star,x:Hs(_)*_l(T)*S,y:Hs(T)*S,z:-_l(_)*_l(T)*S,s:1.5+h()*1.7,r:-_})}let f=new _t(Xt(Pi(b)),bt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));f.frustumCulled=!1,f.renderOrder=-8.9;let d=new _t(Xt(Pi(A)),bt({backdrop:!0,up:!0,round:!0,lump:.4,freq:.3,haze:0,glow:.42}));d.frustumCulled=!1,d.renderOrder=-9.6;let y=yl(kn("#3f7d63"),r.ground);return y.position.y=-2.4,s.add(x,f,d,y),vh({root:s,under:i,mats:r,chunks:l,pools:a,back:x,clouds:f,plain:y,sky:d,snug:!0,bands:[21,23,54,57],seen:sv,low:8.4,lod:[262,-70,-262]})}var{sin:mo,cos:Vc,abs:rs,min:I0,max:Eh,floor:Lr,ceil:_g,PI:d3,hypot:bg}=Math,Yo=2*d3,Sh=(n,e,t)=>n+(e-n)*t,Jr=44,us=122,Ml=232,Fi={at:570,lane:1},El=[{at:412,lane:1},{at:846,lane:1}],Pa=[{at:465,lane:-1},{at:825,lane:-1}],Mg=[{at:555,lane:-1},{at:655,lane:1}],Wc=[{at:76},{at:735,lane:-1},{at:748,lane:1}],gv=[{at:172},{at:512,lane:-1},{at:690,lane:-1},{at:482,lane:1},{at:800,lane:1},{at:1042}],xv=[{at:205},{at:345,lane:-1},{at:600,lane:-1},{at:775,lane:-1},{at:345,lane:1},{at:610,lane:1},{at:1076}],$o=300,Gc=698,La={from:886,to:1030,off:7.6},yv=[375,645],L0=kn("#83b84a"),p3=[L0,kn("#b3835a"),kn("#9a6c48"),kn("#c99c6e")],wg=["#83b84a","#9cc957","#74a944","#adcf62","#8fbf4e"].map(kn),mv=[112,96,80,66,54,44,35,27,20,14,8.5],Mh=Xn+.16,R0=7,Sl=fg(p3),Sg=n=>{if(n<=Sl[0][0]||n>=Sl[Sl.length-1][0])return[0,0,L0,0];let e=1;for(;Sl[e][0]<n;)e++;let t=Sl[e-1],i=Sl[e],s=(n-t[0])/(i[0]-t[0]);return[Sh(t[1],i[1],s),Sh(t[2],i[2],s),t[3].map((r,o)=>Sh(r,i[3][o],s)),Sh(t[5]||0,i[5]||0,s)]},m3=(n,e)=>{let t=.5+.3*mo(n*Yo/480*9+e*.055)+.26*mo(n*Yo/480*23-e*.09+1)+.14*mo(e*.21+n*Yo/480*5),i=Eh(0,I0(3.999,t*4)),s=Lr(i);return wg[s].map((r,o)=>Sh(r,wg[s+1][o],i-s))};function g3(n,e){let i=[],s=[],r=[],[o,l,a]=[1,2,4].map(m=>Array.from({length:40/m},()=>[]));for(let m of e?[-1,1]:[0]){let h=[...m<=0?mv.map(f=>({out:-f})):[],...m>0?Array.from({length:R0},(f,d)=>({f:1-d/R0})):[],...Sl.map(f=>({p:f})),...m<0?Array.from({length:R0},(f,d)=>({f:(d+1)/R0})):[],...m>=0?mv.slice().reverse().map(f=>({out:f})):[]],x=h.length,b=i.length/3;for(let f=0;f<=40;f++){let d=n+f/40*Vt,y=e?Qn(d):0,w=hi(d),_=hi(d+.5);for(let T of h){let S,p=0,E=0,D=null,R=0;if(T.out)S=m*y+T.out;else if(T.p){let[v,,,,$]=T.p,z=v+($?Bc(d,$):0);S=m*y+z,[,p,E,D,,R=0]=T.p,m&&S*m<0&&(S=0,[p,E,D,R]=Sg(-m*y))}else{let v=I0(Mh+T.f*Eh(0,y-Mh),y);S=m*(y-v),y<=Mh&&([p,E,D,R]=Sg(-m*y))}let P=Pr(d,S),k=w+S,L=(Pr(d,S+.5)-P)*2,I=(Pr(d+.5,k-_)-P)*2,O=E+L,V=bg(O,1,I);(!D||D===L0)&&(D=m3(d,S)),i.push(k,P+p,-(d-n)),s.push(-O/V*127,127/V,I/V*127,127-32*R),r.push(D[0],D[1],D[2],255)}}let A=(f,d)=>{for(let y=40-d;y>=0;y-=d)for(let w=0;w<x-1;w++){let _=b+y*x+w,T=_+d*x;f[40/d-1-y/d].push(_,_+1,T,T,_+1,T+1)}};A(o,1),A(l,2),A(a,4)}let c=Xt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o.flat())}),g=m=>{let h=new Ii;for(let x of["position","nrm","col"])h.setAttribute(x,c.attributes[x]);return h.setIndex(new si(new Uint16Array(m.flat()),1)),h.boundingSphere=c.boundingSphere,h};return[c,g(l),g(a)].map((m,h)=>{let x=[o,l,a][h],b=x.length,A=Vt/b,f=new Uint32Array(b+1);return x.forEach((d,y)=>{f[y+1]=f[y]+d.length}),m.marks={z0:Float32Array.from({length:b},(d,y)=>-(b-y)*A),z1:Float32Array.from({length:b},(d,y)=>-(b-y-1)*A),at:f},m})}var vg=({m:n,x:e,z:t,s:i=1,r:s=0,tint:r},o)=>{let l=Vc(s)*i,a=mo(s)*i,c=new Float32Array(n.n*3),g=n.nrm.slice(),m=Vc(s),h=mo(s);for(let x=0;x<n.n;x++){let b=n.pos[x*3],A=n.pos[x*3+2],f=b*l+A*a+e,d=A*l-b*a+t,y=o-d;c[x*3]=f,c[x*3+1]=n.pos[x*3+1]*i+Pr(y,f-hi(y)),c[x*3+2]=d;let w=n.nrm[x*4],_=n.nrm[x*4+2];g[x*4]=w*m+_*h,g[x*4+2]=_*m-w*h}return{m:{...n,pos:c,nrm:g},tint:r}},vv=Object.keys(pl),x3=_g(vv.length/4);function y3(n,e){let t=[],i=[],s=[];for(let{name:o,x:l,z:a,s:c}of n){let g=pl[o]*c,m=vv.indexOf(o),[h,x,b,A]=lh[o],f=Eh(1,_g(g*(b-h)/3.6)),d=Eh(1,_g(g*(A-x)/3.6)),y=t.length/3;for(let w=0;w<=d;w++)for(let _=0;_<=f;_++){let T=h+_/f*(b-h),S=x+w/d*(A-x),p=l+T*g,E=a+S*g,D=e-E;if(t.push(p,.04+Pr(D,p-hi(D)),E),i.push((m%4+(T+1)/2)/4,1-(Lr(m/4)+(S+1)/2)/x3),_<f&&w<d){let R=y+w*(f+1)+_,P=R+f+1;s.push(R,P,R+1,R+1,P,P+1)}}}let r=new Ii;return r.setAttribute("position",new si(new Float32Array(t),3)),r.setAttribute("uv",new si(new Float32Array(i),2)),r.setIndex(new si(t.length/3>65535?new Uint32Array(s):new Uint16Array(s),1)),r.computeBoundingSphere(),r}var C0=(n,e,t)=>t-(n.lane||0)*Qn(e),P0=(n,e)=>rs(n-Jr)<5&&rs(e)<10.5||Wc.some(t=>{let i=C0(t,n,e);return rs(n-t.at)<14&&i>2&&i<15.5})||rs(n-us)<13&&rs(e)<13||rs(n-Ml)<7&&rs(e)<9||El.some(t=>rs(n-t.at)<21&&rs(C0(t,n,e))<15)||rs(n-Fi.at)<15&&rs(C0(Fi,n,e))<18||Pa.some(t=>{let i=C0(t,n,e);return rs(n-t.at)<20&&i>-14&&i<7.5})||rs(n-(fn*2+xr))<15&&rs(e)<11,wh={posy:["posy","#ff7fb8","#ffd23f","#fff4ea","#a987ee","#ff8f5a","#6fb2f5"],spike:["posy","#8a6fe8","#e85fa6","#5a9df0","#f7f0ff"]};function _v(n,e,t){$r(3);let i=new Rt;n.add(i);let s={baked:!0,snowy:!0},r={...s,stiff:!0},o={lump:.5,freq:.24,...s},l={ground:bt({ground:!0,lump:.5,...r}),floor:bt({ground:!0,tracks:!0,lump:.5,...r}),stuff:bt({...o,high:!0}),stiff:bt({...o,stiff:!0}),back:bt({backdrop:!0,round:!0,lump:.6,freq:.03,haze:.14,...r}),shade:ei(t,.6,!0),melt:[0,1,2,3].map(z=>bt({...o,high:z<3,stiff:z>2,melt:[0,1,1]}))};l.dots=l.stiff,l.floor.uniforms.uTint=l.ground.uniforms.uTint;let a=bt({ground:!0,lump:.4,...r}),c=[],g=[],m=kn("#3f97cc"),h=kn("#7cc3e6"),x={},b=[],A=(z,F)=>e[z+F]||e[z+"Far"]||e[z];for(let z of["posy","spike","sheep","graze","doze","cow","cowGraze","fence","bale","pine","homestead","turbine","gum1","gum2","gum3","rock1","snowman"])for(let F of["","Far","Dot",...wh[z]?["Low"]:[]]){let J=wh[z],K=A(z,F);x[z+F]=J?J.slice(1).map(q=>yr(K,J[0],q)):[K]}let f=["turbine","homestead","rock1","bale","fence"],d=[...Array.from({length:fn/Vt},(z,F)=>({k:F,base:F*Vt,split:!1})),...Array.from({length:14},(z,F)=>({k:F%8,base:180+F*Vt,split:!0}))];for(let{k:z,base:F,split:J}of d){xt.on=J;let K=F+(J?7e3:0),q=ss(5100+K*13),G=ss(2300+K*7),ne=[],se=[],Se=[],j=[],qe=[],Ke=[],et=J?[-1,1]:[0],Ht=(ze,Ee)=>{let u=J?Qn(ze):0;return I0(rs(Ee+u),rs(Ee-u))},ae=(ze,Ee)=>P0(ze,Ee)||!J&&P0(ze+fn*2,Ee),Le=(ze,Ee,u,U,C,ee=0,Ie=0,ge={})=>{let Ne=hi(Ee)+u,Ue=-(Ee-F);return ne.push({n:ze,v:Ie,x:Ne,z:Ue,s:U,r:C,tint:.95+q()*.08,room:ee,away:Ht(Ee,u)>21,...ge}),pl[ze]&&se.push({name:ze,x:Ne,z:Ue,s:U}),ne[ne.length-1]},$e=(ze,Ee,u)=>{for(let U=0;U<12;U++){let C=F+q()*Vt,ee=et[Lr(q()*et.length)],Ie=J?Qn(C):0,ge=ze+(Ee-ze)*Math.pow(q(),1.25),Ne=ee?q()<.42?-ee:ee:q()<.5?-1:1,Ue=ee*Ie+Ne*ge;if(Ht(C,Ue)<ze-.1||ae(C,Ue))continue;let me=hi(C)+Ue,Te=-(C-F);if(!ne.some(ie=>bg(ie.x-me,ie.z-Te)<u+ie.room))return{run:C,u:Ue,e:Ht(C,Ue)}}return null};for(let ze of et)for(let Ee of[-1,1])for(let u=0;u<10;u++){let U=F+(u+.5)*6,C=Ie=>hi(Ie)+ze*(J?Qn(Ie):0)+Ee*12.3,ee=C(U)-hi(U);Ht(U,ee)<12||ae(U,ee)||ne.push({n:"fence",v:0,x:C(U),z:-(U-F),s:1,r:Math.atan2(1,(C(U+3)-C(U-3))/6),tint:.94+q()*.1,room:1.4,away:!1,drape:!0})}let Pe=J?[...F>=300&&F<840?[[-1,27+6*q(),1.15]]:[],[z%2?1:-1,56+6*q(),1.5]]:[[z%2?1:-1,55+7*q(),1.5],...z%3===1?[[z%2?-1:1,60,1.35]]:[]];for(let[ze,Ee,u]of Pe){let U=F+12+q()*36,C=ze*((J?Qn(U):0)+Ee);if(ae(U,C))continue;let ee=-ze*.25+(q()-.5)*.5,Ie=Le("turbine",U,C,u,ee,5*u);Ie.away=Ee>40,b.push({c:c.length,x:Ie.x,y:Pr(U,C)+15*u,z:Ie.z,s:u,yaw:ee,turn:q()*Yo,pace:.8+q()*.4})}if(F===600&&J){Le("homestead",622,2,1.5,.4,13);for(let[ze,Ee]of[[606,-6],[602,4],[640,9],[643,-2]])Le("pine",ze,Ee,1+.2*q(),q()*6,2.4)}!J&&z===5&&Le("homestead",F+30,-33,1.4,.5,13);for(let ze=0;ze<5;ze++){let Ee=$e(16,52,3.4);Ee&&Le("gum"+(1+Lr(q()*3)),Ee.run,Ee.u,.95+q()*.45,(q()-.5)*1.2,2.4)}if(G()<.7){let ze=$e(24,46,5);if(ze)for(let Ee=-2;Ee<=2;Ee++){let u=ze.run+Ee*4.4,U=ze.u+Ee*1.1;u>F&&u<F+Vt&&Ht(u,U)>17&&!ae(u,U)&&Le("pine",u,U,.85+q()*.3,q()*6,1.8)}}for(let ze=0;ze<4;ze++){let Ee=$e(15.5,40,3.2);if(!Ee)continue;let u=3+Lr(q()*4);for(let U=0;U<u;U++){let C=U*2.4+ze,ee=1.5+.9*U**.7,Ie=Ee.run+ee*Vc(C),ge=Ee.u+ee*mo(C);Ie<F+.5||Ie>F+Vt-.5||Ht(Ie,ge)<14||ae(Ie,ge)||Le(["graze","sheep","graze","doze"][Lr(q()*4)],Ie,ge,.95+q()*.25,q()*Yo,.6)}}if(J?z%2===0||z===5:z%3!==2){let ze=$e(18,34,5);if(ze)for(let Ee=0,u=2+Lr(G()*3);Ee<u;Ee++){let U=Ee*2.1+G(),C=Ee?3.4+G():0,ee=ze.run+C*Vc(U),Ie=ze.u+C*mo(U);ee<F+2||ee>F+Vt-2||Ht(ee,Ie)<15.5||ae(ee,Ie)||Le(Ee%2?"cowGraze":"cow",ee,Ie,1+G()*.15,G()*Yo,1.8,0,{away:!0})}}if(G()<.6){let ze=$e(15.5,30,3);if(ze)for(let Ee=0;Ee<3;Ee++)Le("bale",ze.run+Ee*2.3,ze.u+.5*mo(Ee*2),1,.3+Ee*.2,1.1)}let pe=(ze,Ee,u,U,C,ee,Ie,ge)=>{for(let Ne=0;Ne<C;Ne++){let Ue=u+(q()+q()-1)*Ie,me=U+(q()+q()-1)*ee,Te=Ht(Ue,me);Ue<F+.3||Ue>F+Vt-.3||Te<9.7||rs(Te-12.3)<.75||ae(Ue,me)||Le(ze,Ue,me,.62+q()*.5,q()*Yo,ge,Ee,{away:Te>21?2:Te>14?1:0})}};for(let ze of et)for(let Ee of[-1,1])for(let u=0;u<(J?3:4);u++){let U=F+(u+.2+.6*q())*Vt/(J?3:4),C=q()<.62?"posy":"spike";pe(C,Lr(q()*x[C].length),U,ze*(J?Qn(U):0)+Ee*10.6,5,1,5.5,0)}for(let ze=0;ze<(J?9:7);ze++){let Ee=$e(16,46,1.4),u=q()<.7?"posy":"spike";Ee&&pe(u,Lr(q()*x[u].length),Ee.run,Ee.u,8,3.6,3.6,0)}for(let ze=0;ze<2;ze++){let Ee=$e(14.5,34,2);Ee&&Le("rock1",Ee.run,Ee.u,1+q(),q()*6,1)}for(let ze of et)for(let Ee=0;Ee<12;Ee++){let u=F+q()*Vt,U=ze*(J?Qn(u):0)+(q()<.5?-1:1)*(Xn+.5+q()*q()*4),C=.13+q()*.2;Ht(u,U)<Xn+.4||ne.push({n:"crumb",c:[[222,204,176],[178,158,134],[240,228,206]][Lr(q()*3)],x:hi(u)+U,y:C*.25,z:-(u-F),s:C,r:q()*6,room:0})}if(J?z%3===1:z%4===1){let ze=$e(10.2,11,1.2)||$e(14,17,1.2);if(ze){let Ee=hi(ze.run)+ze.u,u=J?Math.sign(ze.u)||1:0,U=ze.u-u*(J?Qn(ze.run):0);Ke.push({m:e.snowman,x:Ee,y:Pr(ze.run,ze.u),z:-(ze.run-F),s:1.05,r:-Math.sign(U)*.5}),ne.push({x:Ee,z:-(ze.run-F),room:2})}}for(let ze=0;ze<16;ze++){let Ee=F+G()*Vt,u=1.8+G()*G()*5,U=et[Lr(G()*et.length)],C=U*(J?Qn(Ee):0)+(G()<.5?-1:1)*(11+u+G()*38);if(Ht(Ee,C)<10+u||Ee-F<u||F+Vt-Ee<u)continue;let ee=wg[Lr(G()*5)],Ie={x:hi(Ee)+C,z:-(Ee-F),s:u,r:G()*6};[j,qe].forEach((ge,Ne)=>ge.push(vg({...Ie,m:po(K+ze+40,ee,.14/u,ee,!!Ne)},F)))}for(let ze of et)for(let Ee=0;Ee<4;Ee++){let u=F+(Ee+.2+G()*.6)*Vt/4,U=.7+G()*.8,C=(G()-.5)*6.8,ee=ze*(J?Qn(u):0)+C;ae(u,ee)||J&&Qn(u)<9||Se.push(vg({m:po(K+Ee+900+ze*9,m,.06/U,h),x:hi(u)+ee,z:-(u-F),s:U,r:G()*6},F))}let de=new Rt,Ve=g3(F,J).map(ze=>{let Ee=new _t(ze,l.floor);return Ee.renderOrder=-7,Ee}),ve=j.length?[j,qe].map(ze=>M0(Pi(ze))):null,ue=({x:ze,z:Ee,y:u=0})=>u+Pr(F-Ee,ze-hi(F-Ee))-.03,De=({n:ze,c:Ee,v:u,away:U,room:C,drape:ee,...Ie},ge)=>{let Ne=Ee?{...A(ze,ge&&"Far"),col:A(ze,ge&&"Far").col.map((Ue,me)=>(me&3)===3?Ue:Ee[me&3])}:x[ze+(ge||(U?wh[ze]&&U<2?"Low":"Far":""))][u];return ee?{...vg({...Ie,m:Ne},F),key:Ie.z,foot:1e6}:{...Ie,m:Ne,y:ue(Ie),foot:f.includes(ze)?1e6:ue(Ie)-(Ie.y||0)+.03}},Je=["","Far","Dot"].map((ze,Ee)=>{let u=new Rt;if(u.add(Ve[Ee]),u.children[0].renderOrder=-7,ve){let U=new _t(ve[Ee?1:0],l.floor);U.renderOrder=-6.8,u.add(U)}return de.add(u),u}),B=ze=>ze.x<hi(F-ze.z),ot=(J?[0,1,2,3]:[0,1]).map(ze=>{let Ee=ne.filter(u=>u.n&&-u.z>=Vt/2==!!(ze&1)&&(!J||B(u)===ze<2));return["","Far","Dot"].map(u=>{let U=new _t(S0(Ee.filter((C,ee)=>u!=="Dot"||C.n!=="crumb"&&!(wh[C.n]&&ee%2)).map(C=>De(u==="Dot"&&wh[C.n]?{...C,s:C.s*1.3}:C,u))),l.stuff);return de.add(U),U})}),yt=new _t(y3(se,F),l.shade);yt.renderOrder=-4,de.add(yt);let vt=new _t(Xt(Pi(Se)),a);vt.renderOrder=-5,vt.visible=!1,de.add(vt);let ye=Ke.length?new _t(Xt(Pi(Ke)),l.stiff):null;ye&&(ye.visible=!1,de.add(ye)),i.add(de),c.push({g:de,detail:Je,halves:ot,pool:vt,snow:ye,run:J?F:void 0,base:F})}$r(0),xt.on=!1;let y=[["rotor",6],["rotorFar",14],["rotorDot",26]].map(([z,F])=>{let J=new Xi(Xt(e[z]),bt({lump:.5,freq:.24,baked:!0,stiff:!0}),F);return J.frustumCulled=!1,i.add(J),J}),w=new Tn,_=new Tn,T=new Tn,S=new he,p=ss(27),E=new Rt;for(let z=0;z<11;z++){let F=z/11*Yo+p()*.2-.2,J=1.55+p()*.5,K=new _t(Xt(e[z%2?"down1":"down2"]),l.back);K.position.set(mo(F)*268,-6,-Vc(F)*268),K.rotation.y=-F,K.scale.setScalar(J),K.renderOrder=-9,E.add(K)}let D=[];for(let z=0;z<12;z++){let F=z/12*Yo+p()*.3,J=(z%3?40:62)+p()*22;D.push({m:e[z%2?"cloud1":"cloud2"],x:mo(F)*285,y:J,z:-Vc(F)*285,s:1.4+p()*1.1,r:-F})}let R=new _t(Xt(Pi(D)),bt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.16,stiff:!0}));R.frustumCulled=!1,R.renderOrder=-8.9;let P=yl(L0,l.ground);i.add(E,R,P);let I=vh({root:i,under:{at(z,F){let J=0,K=0,q=z;if(xt.on){q=z+xt.shift,K=Qn(q);let ne=xt.m*K+F;J=ne<0?-1:1,F=ne-J*K,K<Mh&&F*J<-K&&(F=-J*K)}let G=rs(F);return G>Mh+.5?0:Sg(G>3.4?F-Bc(q,F<0?1:2):F)[0]}},mats:l,chunks:c,pools:g,back:E,clouds:R,plain:P,at:(z,F,J,K)=>{if(!xt.on)return z.run===void 0?K:999;let q=F+xt.shift,G=ne=>J?q-ne-Vt:ne-q;if(z.run!==void 0)return G(z.run);for(let ne of[-1,0,2,3]){let se=z.base+ne*fn;if(se>=180&&se<1020)continue;let Se=G(se);if(Se>-150&&Se<345)return Se}return 999},snug:!0,aside:(z,F)=>z.run!==void 0&&F<2!=xt.m<0&&Qn(z.run+(F&1?45:15))>9,bands:[21,23,54,57],height:z=>z.y-Ps(z.x,z.z),seen:rv,lod:[318,-70,-330]}),O=0,V=.7,v=!1,$=!1;return{...I,windy(z){V=.7+2.1*z},snowy(z){v=z;for(let F of c)F.snow&&(F.snow.visible=$||z)},update(z,F,J,K,q){I.update(z,F,J,K,q);let G=[0,0,0],ne=I0(.1,Eh(0,J-O));O=J;for(let se of c)if(se.g.visible){let Se=rs(se.g.position.z-Vt/2+z);for(let j of se.detail)j.children[0].renderOrder=-7-Se*4e-4,j.children[1]&&j.children[1].renderOrder<-6&&(j.children[1].renderOrder=-6.8-Se*4e-4)}for(let se of b){se.turn-=ne*V*se.pace;let Se=c[se.c];if(!Se.g.visible)continue;let j=se.z+Se.g.position.z,qe=bg(se.x-F.x,j-F.z),Ke=qe>130?2:qe>50?1:0,et=y[Ke];G[Ke]>=[6,14,26][Ke]||(w.makeTranslation(se.x,se.y,j).multiply(_.makeRotationY(se.yaw)).multiply(T.makeRotationZ(se.turn)).scale(S.setScalar(se.s)),w.multiply(T.makeTranslation(0,0,2.6)),et.setMatrixAt(G[Ke]++,w))}y.forEach((se,Se)=>{se.count=$?1:G[Se],se.instanceMatrix.needsUpdate=!0})},showAll(z){$=z,I.showAll(z);for(let F of y)F.count=1,F.visible=!0;for(let F of c)F.snow&&(F.snow.visible=z||v)}}}var{PI:go}=Math,Jo=(n,e,t,i,s=1,r="wheelRoad",o)=>[[-n,e,i,s,r,1,o],[n,e,i,s,r,1,o],[-n,t,i,s,r,0,o],[n,t,i,s,r,0,o]],Zr=[{id:"ute",name:"The ute",cut:0,engine:"ute",voice:"toot"},{id:"wagon",name:"A four-wheel drive",coat:["wagonBody"],like:"teal",mate:[-.34,2.36,.95],driver:[.44,.72,-.42],small:.8,dim:!0,wheels:Jo(.92,-1.62,1.42,.52,1,"wheel"),cut:.02,shade:5.4,tall:.55,engine:"ute",voice:"toot",perch:[0,null,-2.1],toys:{surf:[.46,2.73,.45],duck:[0,null,-1.95],teddy:[0,1.12,-2.94],horns:[0,1.52,-2.86],cat:[-.14,null,-.46,{turn:go/2,size:.85,level:!0,sink:.05}],sunnies:[0,1.74,-1.3,{tip:.12}],dog:[-.4,null,1.72],flag:[-.84,2.48,-.9],pinwheel:[.84,2.48,-.58],balloons:[-.84,2.48,2.08],rockets:[1.3,1.15,0],flowers:{y:1.3,side:[-.72,-.05,.62,1.3,1.98],back:[[.44,1.3],[.74,1.3],[-.74,1.3]],size:.85}}},{id:"taxi",name:"A taxi",coat:["taxiBody"],like:"yellow",mate:[-.4,1.3,.78],driver:[.42,.42,-.02],small:.8,dim:!0,wheels:Jo(.88,-1.62,1.52,.46),cut:.28,shade:5,tall:0,engine:"car",voice:"beep",perch:[0,null,-1.9],toys:{surf:[.6,2.16,.55,{tip:.2}],duck:[-.46,null,-1.78],teddy:[0,.98,-2.7],horns:[0,1.1,-2.44],cat:[.52,null,-1.62],sunnies:[0,1.55,-.98,{tip:.15}],dog:[.3,null,2.28],flag:[-.78,1.93,-.18],pinwheel:[.88,1.06,2.56],balloons:[-.88,1.06,2.36],rockets:[1.28,.74,-.04],flowers:{y:1,side:[-.74,-.08,.58],top:[[-.55,2.44],[-.1,2.62],[.62,2.62]],size:.8}}},{id:"limo",name:"A limousine",zoom:1.08,coat:["limoBody"],like:"white",mate:[-.36,1.3,1.45],driver:[.42,.42,-.92],small:.8,dim:!0,wheels:Jo(.88,-2.52,2.42,.46),cut:.3,shade:6.2,tall:.25,engine:"car",voice:"posh",perch:[0,null,-2.6],toys:{surf:[.44,.85,{}],duck:[0,null,-2.72],teddy:[0,.98,-3.58],horns:[0,1.12,-3.34],cat:[-.36,null,-.42],sunnies:[0,1.55,-1.88,{tip:.15}],dog:[.42,null,3.04],flag:[-.78,1.93,-1.08],pinwheel:[.78,1.93,-1.08],balloons:[-.88,1.06,3.22],rockets:[1.28,.74,-.05],flowers:{y:.98,side:[-1.5,-.75,0,.75,1.5],top:[[-.55,3.3],[-.1,3.32],[.35,3.3]],size:.8}}},{id:"bus",name:"A school bus",zoom:1.1,coat:["busBlue"],like:"blue",mate:[-.3,2.5,.55],driver:[.5,.98,-1.95],small:.8,dim:!0,wheels:Jo(.9,-1.85,1.85,.5),cut:.1,shade:6,tall:.75,engine:"bus",voice:"bus",perch:[0,null,-1.9],toys:{surf:[.46,.4,{}],duck:[.36,null,-2.18],teddy:[0,.78,-3.18],horns:[0,2.5,-2.9],cat:[-.46,null,-1.36],sunnies:[0,1.8,-3.12,{size:1.05}],dog:[.4,null,2.42],flag:[-.92,2.54,-.95],pinwheel:[.92,2.54,-.6],balloons:[-.92,2.54,1.9],rockets:[1.36,.92,0],flowers:{y:1.06,side:[-.9,-.3,.3,.9,2.76],back:[[.02,1.14],[.44,1.14]],size:.9}}},{id:"van",name:"A post van",coat:["vanRed"],like:"red",mate:[-.38,1.46,.92],driver:[.42,.62,-.42],small:.8,dim:!0,wheels:Jo(.84,-1.42,1.38,.44),cut:.24,shade:5,tall:.2,engine:"van",voice:"ding",perch:[0,null,-1.75],toys:{surf:[.52,1.62,2.32,{tip:go/2-.04,size:.82}],duck:[.34,null,-.44,{size:.8}],teddy:[0,.86,-2.3,{size:.85}],horns:[0,1.1,-2.1,{size:.8}],cat:[-.36,null,-.3,{size:.85}],sunnies:[0,1.74,-1.2,{size:.9}],dog:[-.4,null,1.76,{size:.8}],flag:[-.8,2.24,.24],pinwheel:[.8,2.24,.66],balloons:[-.84,2.2,1.7],rockets:[1.28,.86,-.1],flowers:{y:.92,side:[-.7,-.16,.38],back:[[-.4,1.1],[.36,1.1]],size:.8}}},{id:"fire",name:"A fire engine",zoom:1.12,coat:["engineRed"],like:"red",mate:[-.42,2.04,.62],driver:[.5,.98,-1.98],small:.8,dim:!0,wheels:Jo(.92,-1.9,1.75,.54,1.1),cut:-.92,shade:6,tall:.75,engine:"truck",voice:"siren",perch:[0,null,-1.5],toys:{surf:[0,-1.42,{turn:go/2,size:.9}],duck:[0,null,-2.4,{size:.8}],teddy:[0,.72,-3.12],horns:[0,2.44,-2.76],cat:[-.42,null,1.86],sunnies:[0,1.8,-3.06,{size:1}],dog:[-.42,null,2.4,{size:.9}],flag:[-.98,2.4,-.4],pinwheel:[.98,2.4,-.4],balloons:[-.98,2.4,2.6],rockets:[1.28,1.86,.9],flowers:{y:1.36,wave:0,side:[-1.16,.94,1.38,1.82],back:[[-.62,.86],[.02,.86]],size:.85}}},{id:"ambo",name:"An ambulance",zoom:1.06,coat:["amboWhite"],like:"white",mate:[-.38,1.64,1.05],driver:[.42,.74,-.72],small:.8,dim:!0,wheels:Jo(.9,-1.72,1.66,.48),cut:.16,shade:5.6,tall:.4,engine:"car",voice:"yelp",perch:[0,null,-2.1],toys:{surf:[.5,.9,{}],duck:[.36,null,-2.06,{size:.8}],teddy:[0,.8,-2.78],horns:[0,1.2,-2.48],cat:[-.36,null,.04,{size:.78}],sunnies:[0,1.88,-1.46,{size:.95}],dog:[-.42,null,2.02,{size:.85}],flag:[-.92,2.46,.26],pinwheel:[.92,2.46,-.3],balloons:[-.92,2.46,2.1],rockets:[1.36,.92,-.1],flowers:{y:1,side:[-.86,-.28,.3,.88],back:[[-.5,1.48],[0,1.48],[.5,1.48]],size:.8}}},{id:"racer",name:"A racing car",coat:["raceGreen"],like:"green",mate:[0,1.01,1.28],driver:[0,.4,-.16],small:.8,wheels:[[-1.02,-1.72,.46,1.6,"wheelRoad",1],[1.02,-1.72,.46,1.6,"wheelRoad",1],[-1.02,1.55,.54,2,"wheelRoad",0],[1.02,1.55,.54,2,"wheelRoad",0]],cut:.58,shade:5.2,tall:0,engine:"racer",voice:"vroom",perch:[0,null,-1.5],toys:{surf:[.6,.1,{size:.8}],duck:[0,null,-1.7,{size:.55}],teddy:[0,.62,-2.62,{size:.7}],horns:[0,.78,-1.98,{size:.55}],cat:[-.62,null,.16,{size:.6}],sunnies:[0,.98,-.92,{size:.5}],dog:[0,null,2.3,{size:.7}],flag:[-.83,1.52,2.2],pinwheel:[.83,1.52,2.2],balloons:[-.83,1.52,2.56],rockets:[1.1,.62,.3,{size:.8}],flowers:{y:.62,wave:0,side:[-.3,.2,.7],top:[[-.22,.78],[.22,.78],[-.6,-2.58],[.6,-2.58]],size:.7}}},{id:"monster",name:"A monster truck",zoom:1.12,coat:["monsterPurple"],like:"purple",mate:[-.36,1.7,1.46],driver:[.42,1.3,-.04],small:.8,dim:!0,wheels:Jo(1.02,-1.55,1.5,.92,1.2,"wheel","monsterLime"),rims:[166,220,44],cut:.74,shade:6,tall:.75,engine:"monster",voice:"roar",perch:[0,null,-1.6],toys:{surf:[.5,2.86,2,{tip:go/2-.1,size:.88}],duck:[0,null,-1.74,{size:.85}],teddy:[0,1.56,-2.56],horns:[0,2.86,-.42],cat:[-.26,null,.2,{size:.8}],sunnies:[0,2.4,-.9,{size:.95}],dog:[.4,1.68,1.36,{size:.85}],flag:[-.92,2.02,1],pinwheel:[.92,2.02,1],balloons:[-.9,2.02,2.1],rockets:[1.2,2.18,.1],flowers:{y:1.86,side:[-.5,.05,.6,1.15],back:[[-.4,1.8],[0,1.8],[.4,1.8]],size:.9}}},{id:"dodgem",name:"A dodgem car",coat:["dodgemPink"],like:"pink",mate:[-.42,1.18,1.1],driver:[.38,.52,.22],small:.9,legs:"sit",wheels:[],cut:.72,shade:4.6,tall:0,engine:"dodgem",voice:"boing",slip:.2,perch:[0,null,-1.1],toys:{surf:[.4,1.62,1.64,{tip:go/2-.1,size:.8}],duck:[.4,null,-1.1,{size:.7}],teddy:[0,.72,-1.92,{size:.85}],horns:[0,1.02,-1.52,{size:.75}],cat:[-.36,null,-1.02,{size:.7}],sunnies:[0,1.12,-1.28,{size:.7}],dog:[.44,null,1.12,{size:.75}],flag:[-.62,1.52,1.46],pinwheel:[.86,.88,.66,{size:.9}],balloons:[-.62,1.5,1.46],rockets:[1.4,.66,.5,{size:.85}],flowers:{y:.46,wave:0,side:[-1,-.4,.2,.8],back:[[-.5,.46],[0,.46],[.5,.46]],size:.8}}},{id:"quad",name:"A quad bike",coat:["quadBlue"],like:"blue",mate:[0,1.26,1.16],driver:[0,.98,.1],small:.92,legs:"ride",wheels:[[-.8,-1.02,.46,1.45,"wheel",1],[.8,-1.02,.46,1.45,"wheel",1],[-.8,1.02,.48,1.6,"wheel",0],[.8,1.02,.48,1.6,"wheel",0]],cut:.62,shade:4.4,tall:0,engine:"quad",voice:"rev",bank:1.2,perch:[0,null,-1.1],toys:{surf:[0,.1,{side:1,y:1.24,size:.8,flat:!0,out:.1}],duck:[0,1.3,-1.12,{size:.6}],teddy:[0,1.02,-1.66,{size:.7}],horns:[0,1.52,-.6,{size:.5}],cat:[-.3,1.3,-1.1,{size:.55}],sunnies:[0,1.1,-1.46,{size:.55}],dog:[.32,1.28,-1.1,{size:.5}],flag:[.56,1.6,1.6],pinwheel:[-.56,1.5,-.34,{size:.7}],balloons:[-.56,1.6,1.6],rockets:[.82,1.3,1.12,{size:.62}],flowers:{y:.98,wave:0,side:[-1.2,-.8,.8,1.2],back:[[-.2,1],[.2,1]],size:.75}}},{id:"bike",name:"A motorbike",coat:["postRed"],like:"red",mate:[0,1.12,.98],driver:[0,1,-.02],small:.92,legs:"ride",wheels:[[0,-1.42,.52,1,"wheelBike",1],[0,1.18,.52,1,"wheelBike",0]],cut:.52,shade:4.2,tall:0,engine:"bike",voice:"meep",bank:4.5,perch:[0,null,-1.5],toys:{surf:[0,.52,{side:1,y:1.2,size:.8,flat:!0,out:.12}],duck:[0,1.32,-.8,{size:.5}],teddy:[0,1.36,1.47,{turn:go,size:.7}],horns:[0,1.44,-1.16,{size:.5}],cat:[-.366,null,1,{size:.45,level:!0,sink:.08}],sunnies:[0,1.28,-1.32,{size:.42}],dog:[0,1.16,-1.62,{size:.6}],flag:[.42,1.55,1.42],pinwheel:[-.56,1.4,-.68,{size:.7}],balloons:[-.42,1.55,1.42],rockets:[.36,.66,1.18,{size:.65}],flowers:{y:1.34,wave:0,side:[.75,1.23],back:[[-.27,1.34],[.27,1.34]],size:.75}}},{id:"tractor",name:"A tractor",coat:["farmRed"],like:"red",mate:[-.36,.98,2.26],driver:[0,1.18,.52],small:.9,legs:"sit",wheels:[[-.72,-1.72,.52,.9,"wheel",1,"cream"],[.72,-1.72,.52,.9,"wheel",1,"cream"],[-.98,.62,.98,1.35,"wheel",0,"cream"],[.98,.62,.98,1.35,"wheel",0,"cream"]],cut:-.3,shade:5.2,tall:.2,engine:"tractor",voice:"putt",perch:[0,null,-1.5],toys:{surf:[.6,2.2,1.4,{tip:go/2-.36,size:.85}],duck:[0,null,-1.5,{size:.75}],teddy:[0,1.06,-2.44,{size:.8}],horns:[0,1.74,-2.12,{size:.8}],cat:[-.08,null,-.86,{size:.85}],sunnies:[0,1.44,-2.42,{size:.72}],dog:[.42,null,2.42],flag:[-.54,2.74,1.12],pinwheel:[-.96,1.22,1.96],balloons:[-.9,1.22,2.82],rockets:[.7,1.34,-.95,{size:.9}],flowers:{y:1.2,wave:0,side:[1.9,2.3,2.7],back:[[-.6,.92],[0,.92],[.6,.92]],size:.8}}},{id:"dumper",name:"A dump truck",coat:["dumpYellow"],like:"yellow",mate:[-.38,2.1,1.1],driver:[.62,1.52,-1.35],small:.82,dim:!0,wheels:Jo(.94,-1.45,1.35,.8,1.35,"wheel","dumpYellow"),cut:-.55,shade:5.6,tall:.6,rims:[242,167,19],engine:"truck",voice:"airhorn",perch:[-.44,null,-1.6],toys:{surf:[.62,.8,{}],duck:[.6,3.02,-1.1,{size:.8}],teddy:[0,1.1,-2.56],horns:[0,1.52,-2.36],cat:[-.46,null,-1.55],sunnies:[.6,2.42,-2.04,{size:.55}],dog:[-.36,null,2.02],flag:[1.16,2.68,-.7],pinwheel:[-1.16,2.68,-.7],balloons:[-1.16,2.66,2.4],rockets:[1.44,1.88,.7],flowers:{y:2.4,side:[-.22,.42,1.08,1.72],size:.95}}},{id:"digger",name:"An excavator",coat:["digOrange"],like:"teal",mate:[-.4,1.86,.88],driver:[-.5,1.02,-.42],small:.8,dim:!0,wheels:[],cut:.3,shade:5.6,tall:.45,engine:"truck",voice:"backing",perch:[-.5,null,-.6],toys:{surf:[0,1.46,{turn:go/2}],duck:[.44,null,-.12,{size:.65}],teddy:[-.5,1.24,-1.28,{size:.75}],horns:[-.5,2.5,-1,{size:.6}],cat:[-.52,null,-.46,{turn:-go/2,size:.72,level:!0}],sunnies:[-.5,1.92,-1.2,{size:.46}],dog:[.36,null,.66,{size:.85}],flag:[.92,2.04,.42],pinwheel:[.92,2.04,1.04],balloons:[-.9,2.4,-.8],rockets:[1.28,1.04,.9],flowers:{y:1.38,side:[.55,1,1.45],back:[[-.66,1.52],[-.16,1.62],[.8,1.56]],size:.95}}},{id:"hover",name:"A hovercraft",coat:["hoverRed"],like:"red",mate:[-.4,.82,.55],driver:[.42,.88,-.34],small:.9,legs:"sit",wheels:[],shade:5,tall:0,engine:"fan",voice:"whoosh",float:.1,slip:.35,bank:-.6,perch:[-.3,null,-1.5],toys:{surf:[-1.1,-.4,{}],duck:[-.32,null,-1.5,{size:.7}],teddy:[.86,.98,-2.3],horns:[0,1.06,-1.8],cat:[.48,null,.8],sunnies:[0,1.04,-2.46,{size:.8}],dog:[-.42,null,-.4],flag:[.98,.98,1.5],pinwheel:[.98,.98,-1.5],balloons:[-.98,.98,1.5],rockets:[1.44,.72,.5],flowers:{y:.86,wave:0,side:[-1.8,-.85,.2,1.3],back:[[-.5,.86],[0,.86],[.5,.86]],size:.9}}},{id:"ship",name:"A space ship",coat:["hull","hullPale"],like:"teal",mate:[0,1.48,1.1],driver:[0,.92,-.55],small:.9,wheels:[],shade:5.2,tall:.3,engine:"ship",voice:"zap",float:.42,bank:2.2,perch:[0,null,-1.5],toys:{surf:[0,2.06,{turn:go/2}],duck:[-.92,null,.95,{size:.7}],teddy:[0,.95,-2.4,{size:.75}],horns:[0,1.3,-1.72,{size:.6}],cat:[.09,null,-1.56,{size:.72,level:!0,lean:.3}],sunnies:[0,1.1,-2.14,{size:.42}],dog:[0,null,.3,{size:.7}],flag:[.56,1.84,1.7],pinwheel:[-.92,1.16,.2],balloons:[-.56,1.84,1.7],rockets:[1.52,.55,.9,{size:.8}],flowers:{y:.7,wave:0,side:[.55,1,1.45],back:[[0,1.24],[-.34,.95],[.34,.95],[0,.66]],size:.85}}},{id:"cow",name:"A cow",coat:["hideWhite"],like:"white",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"moo",walks:!0,perch:[0,null,1.1],toys:{surf:[0,.34,{side:1,y:1.64,size:.8}],duck:[0,null,-1.44,{on:"head",size:.36}],teddy:[0,1.18,-1.12,{size:.8}],horns:[0,null,-.66,{on:"head",size:.6}],cat:[.05,null,-1.06,{on:"head",size:.45,level:!0,sink:.08,lean:.35}],sunnies:[0,.76,-1.2,{on:"head",size:.44}],dog:[0,null,1.26,{size:.7}],flag:[.46,null,.98,{size:.9}],pinwheel:[.4,null,1.5,{size:.8}],balloons:[-.42,null,1.42],rockets:[.83,1.24,.34,{size:.8,board:!0}],flowers:{y:1.52,side:[-.62,.02,.46,.9],back:[[-.3,1.5],[.3,1.5]],size:.8}}},{id:"bull",name:"A bucking bull",coat:["bullHide"],like:"red",mate:[0,2.04,.88],driver:[0,1.82,.02],small:.9,legs:"ride",wheels:[],shade:4.6,tall:.35,voice:"snort",walks:!0,perch:[0,null,1.2],toys:{surf:[0,.6,{side:1,y:1.6,size:.8}],duck:[0,null,-1.5,{on:"head",size:.36}],teddy:[0,1.16,-1.2,{size:.8}],horns:[0,.98,-.72,{on:"head",size:.55}],cat:[.05,null,-.8,{on:"head",size:.45,level:!0,sink:.08,lean:.35}],sunnies:[0,.6,-1.24,{on:"head",size:.46}],dog:[0,null,1.32,{size:.65}],flag:[.46,null,.98,{size:.9}],pinwheel:[.4,null,1.46,{size:.8}],balloons:[-.42,null,1.42],rockets:[.84,1.24,.46,{size:.8,board:!0}],flowers:{y:1.52,side:[.42,.78,1.1],back:[[-.3,1.5],[.3,1.5]],size:.8}}},{id:"unicorn",name:"A unicorn",coat:["horsey"],like:"white",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"neigh",walks:!0,perch:[0,null,1],toys:{surf:[0,.3,{side:1,y:1.66,size:.8}],duck:[0,null,-1.02,{on:"head",size:.34}],teddy:[0,1.22,-1.06,{size:.75}],horns:[0,1.3,-.52,{on:"head",size:.5}],cat:[.045,null,-.32,{on:"head",size:.37,level:!0,sink:.12}],sunnies:[0,1.04,-.78,{on:"head",size:.44}],dog:[.04,null,1.16,{size:.62}],flag:[.38,null,.92,{size:.9}],pinwheel:[.32,null,1.38,{size:.8}],balloons:[-.4,null,1.3],rockets:[.74,1.32,.26,{size:.76,board:!0}],flowers:{y:1.56,side:[-.52,.08,.5,.9],back:[[-.25,1.5],[.25,1.5]],size:.8}}},{id:"camel",name:"A camel",coat:["camelTan","camelLight","camelTuft"],like:"teal",mate:[0,2.12,1.02],driver:[0,1.8,-.72],small:.9,legs:"ride",wheels:[],shade:5,tall:.45,voice:"grumble",walks:!0,perch:[0,null,.2],toys:{surf:[0,.26,{side:1,y:1.78,size:.8}],duck:[0,null,-1.56,{on:"head",size:.34}],teddy:[0,1.32,-1.14,{size:.7}],horns:[0,2.36,-1.04,{size:.55}],cat:[.06,null,-1.1,{on:"head",size:.46,level:!0,sink:.34,lean:.12}],sunnies:[0,1.17,-1.4,{on:"head",size:.38}],dog:[0,null,.16,{size:.8}],flag:[.42,2,1.36,{size:.9}],pinwheel:[.44,1.7,1.62,{size:.8}],balloons:[-.5,2,1.62],rockets:[.8,1.36,.28,{size:.8,board:!0}],flowers:{y:1.68,side:[.62,1,1.36],size:.85}}},{id:"dino",name:"A dinosaur",zoom:1.12,coat:["dino","dinoDark"],like:"green",voice:"rumble",tall:1,walks:!0,toys:{surf:[0,.5,{side:1,y:2.88}],duck:[0,null,-1.5,{on:"head",size:.7}],teddy:[0,2.35,-1.15],horns:[0,.8,-.2,{on:"head",size:.95}],cat:[0,null,-.5,{on:"head",size:.55}],sunnies:[0,.42,-.95,{on:"head",size:.95}],dog:[0,null,1.98],flag:[.62,null,1.5],pinwheel:[-.62,null,1.5],balloons:[-.3,null,2.5],rockets:[null,1.6,.7],flowers:{y:2.02,side:[-.4,.2,.8,1.4],back:[],size:1}}}],Da=n=>Zr.find(e=>e.id===n)||Zr[0];var $c=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],Tl=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],Rl=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],Qs={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},Cl=Object.values(Qs).filter(n=>n.m).map(n=>n.m),bv=n=>Object.values(Qs).find(e=>e.m===n)||{},qc={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},Al={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},Xc={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},Jc=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(n=>({...n,wear:n.wear||{hat:n.id,top:n.id,legs:n.id}})),Tg=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],Vs=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),Eg=n=>n[0]<<16|n[1]<<8|n[2],v3=(n,e)=>Vs(n).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function Ag(n){for(let h in n)if(h.startsWith("hat")){let x=n[h];if(!x.lit){x.lit=!0;for(let b=3;b<x.col.length;b+=4)x.col[b]=Math.max(x.col[b],118),x.nrm[b]=Math.sign(x.nrm[b]||1)*Math.max(Math.abs(x.nrm[b]),34)}}let e={},t=new Map,i=h=>e[h]||(e[h]=Xt(n[h])),s={},r=56,o=.76,l=h=>Math.floor((h/o+1)*r/2),a=h=>{if(s[h])return s[h];let{pos:x,idx:b}=n[h],A=s[h]=new Float32Array(r*r).fill(9);for(let f=0;f<b.length;f+=3){let[d,y,w]=[b[f]*3,b[f+1]*3,b[f+2]*3],_=(S,p)=>Math.hypot(x[S]-x[p],x[S+2]-x[p+2]),T=Math.min(24,Math.ceil(Math.max(_(d,y),_(y,w),_(w,d))/(o/r)));for(let S=0;S<=T;S++)for(let p=0;p<=T-S;p++){let E=S/T,D=p/T,R=1-E-D,P=l(x[d]*R+x[y]*E+x[w]*D),k=l(x[d+2]*R+x[y+2]*E+x[w+2]*D);P>=0&&k>=0&&P<r&&k<r&&(A[k*r+P]=Math.min(A[k*r+P],x[d+1]*R+x[y+1]*E+x[w+1]*D))}}return A},c={hatCap:[.455,.47,.34],hatPirate:[.44,.44,.28]},g=(h,x)=>{let b=`${h}<${x}`;if(e[b])return e[b];let A=n[h.slice(0,-3)],f=A.pos.slice(),[d,y,w]=c[x],_=h==="hairBunHat"?1:h==="hairMohawkHat"?.56:y;for(let T=0;T<f.length;T+=3){let S=f[T+1],p=Math.hypot(f[T],f[T+2]);if(!(S<=d))if(p<_){let E=Math.min(1,w/p);f[T]*=E,f[T+2]*=E,f[T+1]=Math.min(S,d+.05)}else f[T+1]=d+.09*Math.tanh((S-d)/.09)}return e[b]=Xt({...A,pos:f})},m=(h,x)=>{if(c[x])return g(h,x);let b=`${h}<${x}`;if(e[b])return e[b];let A=a(x),f=n[h].pos.slice();for(let d=0;d<f.length;d+=3){let y=l(f[d]*1.015),w=l(f[d+2]*1.015);if(y<0||w<0||y>=r||w>=r)continue;let _=9;for(let T=-1;T<2;T++)for(let S=-1;S<2;S++)y+T>=0&&w+S>=0&&y+T<r&&w+S<r&&(_=Math.min(_,A[(w+S)*r+y+T]));f[d+1]=Math.min(f[d+1],_-.012)}return e[b]=Xt({...n[h],pos:f})};return{get(h,x,b){let A=x?Object.keys(x):[];if(!A.length)return i(h);let f=h+JSON.stringify(x)+(b||""),d=t.get(f);if(d)return d;let y=b?m(h,b):i(h),w=new Map(A.map(T=>[Eg(Vs(Js[T])),x[T]])),_=new Uint8Array(n[c[b]?h.slice(0,-3):h].col);for(let T=0;T<_.length;T+=4){let S=w.get(_[T]<<16|_[T+1]<<8|_[T+2]);S&&(_[T]=S[0],_[T+1]=S[1],_[T+2]=S[2])}return d=new Ii,d.setAttribute("position",y.attributes.position),d.setAttribute("nrm",y.attributes.nrm),d.setAttribute("col",new si(_,4,!0)),d.setIndex(y.index),d.boundingSphere=y.boundingSphere,t.set(f,d),d}}}var Th=(n,e)=>{let t={};for(let i in n.paint||{})t[i]=Vs(Js[n.paint[i]]);if(e)for(let i in n.dye||{})t[i]=v3(e,n.dye[i]);return t},D0=(n,e)=>{let t=Qs[e.hat];return t&&t.m?n.get(t.m,Th(t,Rl[e.dye])):null},_3=(n,e,t)=>{let i=Th(n,e),s=(...o)=>{for(let l of o)if(i[l])return i[l]},r=s("navy","dino","skirt","robe")||Vs(Js[n.m==="legsPaws"?"dino":n.m==="legsSkirt"?"skirt":n.m==="legsRobe"?"robe":"navy"]);return{navy:r,cuff:n.bare?t:r,boot:s("boot")||(n.m==="legsPaws"?r:Vs(Js[n.m==="legsSkirt"?"shoe":"boot"]))}};function Ah(n,e,{seated:t=!1}={}){let i=new Rt,s=new Rt,r=new Rt,o=new Rt,l=d=>{let y=new _t(n.get("face"),e);return y.frustumCulled=!1,d.add(y),y},a=l(i);i.add(s);let c=l(s);s.add(r,o),r.position.y=.98;let g=l(r),m=l(r),h=l(r),x=l(o),b=[-1,1].map(d=>{let y=l(s);return y.position.set(d*.27,.9,0),y});a.visible=!t,m.scale.set(1.015,1,1.015);let A=null,f={astride(d){A=d,a.visible=!t||!!d},root:i,chest:s,head:r,legs:a,arms:b,back:o,hat:h,look:null,kind:null,wear(d,y){f.look=d;let w=Al[d.top]||Al.tee,_=Xc[d.legs]||Xc.pants,T=Rl[d.dye],S=Th(w,T),p=Vs($c[d.skin]);c.geometry=n.get(w.m,S),a.geometry=A?n.get(A==="sit"?"legsSit":"legsRide",_3(_,T,p)):n.get(_.m,_.bare?{...Th(_,T),skin:p}:Th(_,T));let[E,D]=w.arm,R=P=>S[P]||Vs(Js[P]);b.forEach(P=>{P.geometry=n.get("arm",{shirt:R(E),skin:D?R(D):p})}),g.geometry=n.get("face",{skin:p,cheek:p.map((P,k)=>Math.round(P*[.98,.76,.83][k]))}),f.kind=w.back||null,x.visible=!!w.back&&!t,x.visible&&(x.geometry=n.get("back"+w.back[0].toUpperCase()+w.back.slice(1),w.back==="cape"?{}:S),o.position.set(...ky[w.back])),f.setHat(y?null:D0(n,d),(Qs[d.hat]||{}).over,(Qs[d.hat]||{}).m)},air(d,y){if(!h.visible)return;let w=d>.02;if(h.position.y=.66*d+(w?.025*Math.sin(y*3)*d:0),h.rotation.set(.1*d,0,.1*d*Math.sin(y*2.1)),w===f.up)return;f.up=w;let _=qc[f.look.hair],T=w?null:(Qs[f.look.hat]||{}).over;m.visible=!!_&&T!=="all",m.visible&&(m.geometry=n.get(T==="top"?_+"Hat":_,{hair:Vs(Tl[f.look.tint])},T==="top"&&Qs[f.look.hat].m))},setHat(d,y,w){f.up=!1,h.visible=!!d,d&&(h.geometry=d);let _=qc[f.look.hair],T=d?y:null;if(m.visible=!!_&&T!=="all",m.visible&&(m.geometry=n.get(T==="top"?_+"Hat":_,{hair:Vs(Tl[f.look.tint])},T==="top"&&w)),t&&d&&f.open)h.scale.y=1,h.position.y=0;else if(t&&d){let S=d.boundingBox||(d.computeBoundingBox(),d.boundingBox),p=S.max.y>.76?.31/(S.max.y-.45):1;h.scale.y=p,h.position.y=.45*(1-p)}},sway(d,y){x.visible&&(f.kind==="cape"?o.rotation.set(-.02-y*.022-.05*Math.sin(d*9),0,.03*Math.sin(d*5)):f.kind!=="pack"?o.rotation.set(.05*Math.sin(d*7),.28*Math.sin(d*5),0):o.rotation.set(0,0,0))}};return f}var vr=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(n=>({id:n})),Il=100,Rh=20,Ws=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function Yc(n,e,t,i,s=n.get(t)){let r=Eg(Vs(Js[i])),o=e[t].col,l=[],a=[],c=s.index.array;for(let g=0;g<c.length;g+=3){let m=c[g]*4;(Eg([o[m],o[m+1],o[m+2]])===r?l:a).push(c[g],c[g+1],c[g+2])}return[l,a].map(g=>{let m=new Ii;for(let h of["position","nrm","col"])m.setAttribute(h,s.attributes[h]);return m.setIndex(g),m})}function wv(n,e){let[t,i]=Yc(n,e,"uteFront","teal"),[s,r]=Yc(n,e,"uteBack","tray");return{panels:t,front:i,tray:s,back:r}}function Sv(){let n=["teal","tray"].map(t=>{let i=bt({lump:.45,freq:.36,paint:!0});return i.userData.own=Vs(Js[t]).map(s=>s/255),i}),e=t=>{let i=Ws.find(r=>r.id===t)||Ws[0],s=Vs(i.c).map(r=>r/255);n.forEach((r,o)=>{let l=o===1&&!i.kind,a=l?r.userData.own:s;r.uniforms.uTint.value.set(...a.map((c,g)=>(c/r.userData.own[g])**2)),r.uniforms.uKind.value=l?0:i.kind||0})};return e("teal"),{mats:n,set:e}}var Mv="outback-treasure-hunt",Ev=()=>4+Math.floor(Math.random()*3),Rg=()=>11+Math.floor(Math.random()*2),mt={coins:0,owned:[],looks:Tg.map(n=>({...n})),ute:"teal",dry:4,mist:Rg(),snow:3,car:"ute",paints:{},won:[],toys:[],bare:1,found:0,place:0,robot:0},Zo=(n,e)=>Number.isInteger(n)&&n>=0&&n<e?n:0,b3=(n,e)=>{n=n&&typeof n=="object"?n:{};let t=(i,s)=>Object.prototype.hasOwnProperty.call(s,n[i])?n[i]:e[i];return{hat:t("hat",Qs),hair:t("hair",qc),top:t("top",Al),legs:t("legs",Xc),skin:Zo(n.skin,$c.length),tint:Zo(n.tint,Tl.length),dye:n.dye===void 0?e.dye:Zo(n.dye,Rl.length)}};try{let n=JSON.parse(localStorage.getItem(Mv));if(n&&typeof n=="object"){mt.coins=Number.isInteger(n.coins)&&n.coins>=0?Math.min(n.coins,Il):0;let e=[...Jc,...Ws].filter(i=>i.price).map(i=>i.id);mt.owned=Array.isArray(n.owned)?e.filter(i=>n.owned.includes(i)):[],mt.found=Zo(n.found,4),mt.place=Zo(n.place,mt.found+1),mt.robot=Zo(n.robot,3),n.dry!==void 0&&(mt.dry=Zo(n.dry,6)),Number.isInteger(n.mist)&&(mt.mist=Zo(n.mist,13)),Number.isInteger(n.snow)&&(mt.snow=Zo(n.snow,7)),Zr.some(i=>i.id===n.car)&&(mt.car=n.car);let t=i=>Array.isArray(i)?vr.map(s=>s.id).filter(s=>i.includes(s)):[];if(mt.won=t(n.won),mt.toys=n.bare===1?t(n.toys).filter(i=>mt.won.includes(i)):[],mt.looks=Tg.map((i,s)=>b3(Array.isArray(n.looks)?n.looks[s]:null,i)),Ws.some(i=>i.id===n.ute&&(!i.price||mt.owned.includes(i.id)))&&(mt.ute=n.ute),n.paints&&typeof n.paints=="object")for(let{id:i}of Zr)i!=="ute"&&Ws.some(s=>s.id===n.paints[i]&&(!s.price||mt.owned.includes(s.id)))&&(mt.paints[i]=n.paints[i])}}catch{}var Zc=n=>n==="ute"?mt.ute:mt.paints[n]||"own",Tv=(n,e)=>{n==="ute"?mt.ute=e:e==="own"?delete mt.paints[n]:mt.paints[n]=e},N0=0,Pl=()=>{clearTimeout(N0),N0=0;try{localStorage.setItem(Mv,JSON.stringify(mt))}catch{}},xo=()=>{N0||(N0=setTimeout(Pl,1500))};addEventListener("pagehide",Pl);document.addEventListener("visibilitychange",()=>{document.hidden&&Pl()});var ta={};l2(ta,{ah:()=>Hg,baa:()=>er,beep:()=>Xg,boing:()=>ys,buzz:()=>eu,chomp:()=>O0,choo:()=>Vg,chug:()=>zg,clap:()=>zh,click:()=>Nr,clop:()=>Kg,cow:()=>Ll,crack:()=>A3,creak:()=>Nl,dig:()=>Dg,ding:()=>Kc,drop:()=>kg,drum:()=>Fg,flap:()=>R3,giggle:()=>_r,gulp:()=>Oa,gust:()=>q0,hooray:()=>yo,hop:()=>Ul,horn:()=>Bh,jets:()=>Dh,moo:()=>Nh,motor:()=>U0,munch:()=>k0,nibble:()=>T3,oops:()=>vo,pat:()=>C3,patter:()=>Zg,pay:()=>Uh,pop:()=>tu,present:()=>Fh,rain:()=>jc,ratchet:()=>qg,saw:()=>z0,scatter:()=>Lg,servo:()=>Ng,shears:()=>Jg,shutter:()=>jg,skate:()=>$g,skid:()=>Bg,sleep:()=>Ig,snore:()=>H0,snuffle:()=>X0,sparkle:()=>Qo,splash:()=>Qc,squeak:()=>E3,squelch:()=>Dl,step:()=>Ug,stomp:()=>Yg,stretch:()=>Wg,swipe:()=>jo,swoosh:()=>V0,tend:()=>Cg,thud:()=>os,thunder:()=>Pg,toot:()=>B0,toss:()=>Oh,unfold:()=>G0,voice:()=>Y0,wake:()=>Dr,whee:()=>ea,whistle:()=>Gg,wind:()=>nu,wink:()=>W0,yum:()=>kh,zoom:()=>Og});var Dt,qs,Fa;function Dr(){if(Dt){Dt.state==="suspended"&&Dt.resume().catch(()=>{});return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{Dt=new n({latencyHint:.05})}catch{Dt=new n}qs=Dt.createGain(),qs.gain.value=.5,qs.connect(Dt.destination);let e=Dt.createOscillator(),t=Dt.createOscillator(),i=Dt.createBiquadFilter(),s=Dt.createGain(),r=Dt.createOscillator(),o=Dt.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,i.type="lowpass",i.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(i),t.connect(i),i.connect(s),s.connect(qs),e.start(),t.start(),r.start(),Fa={o1:e,o2:t,g:s,putt:r,pg:o,f:i}}var Av={ute:[50,16,260,12,.075,.025],car:[62,20,230,19,.06,.012],bus:[38,9,210,9,.09,.03],truck:[33,8,240,8,.095,.034],tractor:[44,7,330,6.2,.08,.052],bike:[74,40,420,21,.055,.026],fan:[118,26,520,33,.04,.016],ship:[146,60,620,5,.03,.012],van:[66,20,300,15,.055,.02],racer:[104,96,640,36,.042,.01],quad:[68,34,400,18,.055,.028],monster:[30,12,300,7,.1,.046],dodgem:[88,40,560,44,.036,.018]};function U0(n,e,t="ute"){if(!Dt)return;let i=Dt.currentTime,[s,r,o,l,a,c]=Av[t]||Av.ute;Fa.g.gain.setTargetAtTime(n?a:0,i,.2),Fa.pg.gain.setTargetAtTime(n?c:0,i,.2),Fa.f.frequency.setTargetAtTime(o,i,.2),Fa.o1.frequency.setTargetAtTime(s+e*r,i,.12),Fa.o2.frequency.setTargetAtTime((s+e*r)*2,i,.12),Fa.putt.frequency.setTargetAtTime(l*(1+e*.42),i,.12)}var Gs={t:0,was:-1,stuck:0,again:0};function Cg(n){if(!Dt||document.hidden||(Gs.t+=n)<.5)return Gs.again;let e=Dt.state==="running"&&Dt.currentTime>Gs.was;if(Gs.was=Dt.currentTime,Gs.stuck=e?0:Gs.stuck+Gs.t,Gs.t=0,Gs.stuck>.9&&Dt.state!=="running"&&Dt.resume().catch(()=>{}),Gs.stuck>2.4){let t=Dt;Dt=qs=Fa=Ih=Na=Ko=Ua=void 0,Ph=0,Gs.stuck=Gs.again<5?-2:-40,Gs.was=-1,Gs.again++,t.close().catch(()=>{}),Dr()}return Gs.again}var Ph=0,w3=26,Cv=n=>Ph<w3||n>.25,F0=n=>{Ph++,n.onended=()=>{Ph=Math.max(0,Ph-1)}};function je(n,e,t,i,s="sine",r=1){if(!Dt||!Cv(i))return;let o=Dt.currentTime+e,l=Dt.createOscillator(),a=Dt.createGain();l.type=s,l.frequency.setValueAtTime(n,o),r!==1&&l.frequency.exponentialRampToValueAtTime(n*r,o+t),a.gain.setValueAtTime(1e-4,o),a.gain.exponentialRampToValueAtTime(i,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+t),l.connect(a),a.connect(qs),l.start(o),l.stop(o+t+.02),F0(l)}var S3=[523,587,659,784,880,1047,1175,1319,1568,1760],Kc=n=>{let e=S3[n%10];je(e,0,.12,.3,"triangle"),je(e*1.5,.07,.35,.28,"triangle"),je(e*3,.07,.25,.06)},jo=()=>je(260,0,.12,.16,"sine",2.2),os=()=>je(150,0,.12,.2,"sine",.6),Nr=()=>{je(420,0,.09,.3,"triangle",1.5),je(840,.06,.16,.2,"triangle")},yo=()=>[523,659,784,1047,784,1047,1319].forEach((n,e)=>{je(n,.18+e*.1,e===6?.6:.16,.24,"triangle"),je(n/2,.18+e*.1,.16,.12,"square")}),Ig=n=>{Dt&&(n?Dt.suspend():Dt.resume()).catch(()=>{})},Ih,Na,Lh=()=>{if(!Ih){Ih=Dt.createBuffer(1,Dt.sampleRate,Dt.sampleRate);let e=Ih.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let n=Dt.createBufferSource();return n.buffer=Ih,n.loop=!0,n};function jc(n){if(!Dt||!Na&&n<.01)return;if(!Na){let i=Lh(),s=Dt.createBiquadFilter(),r=Dt.createBiquadFilter(),o=Dt.createGain();r.type="highpass",r.frequency.value=260,s.type="lowpass",s.frequency.value=1500,s.Q.value=.2,o.gain.value=0,i.connect(r),r.connect(s),s.connect(o),o.connect(qs),i.start(),Na={g:o,v:0}}if(Math.abs(n-Na.v)<.02&&(n>0||Na.v===0))return;Na.v=n;let e=Na.g.gain,t=Dt.currentTime;e.cancelScheduledValues(t),e.setTargetAtTime(n*.055,t,.4),n>0&&e.setTargetAtTime(n*.016,t+4,2.5)}function Pg(n=1){if(!Dt)return;let e=Dt.currentTime,t=Lh(),i=Dt.createBiquadFilter(),s=Dt.createGain();t.playbackRate.value=.5,i.type="lowpass",i.frequency.setValueAtTime(260,e),i.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*n),e+r)),t.connect(i),i.connect(s),s.connect(qs),t.start(e,Math.random()*.5),t.stop(e+3.4)}function _n(n,e,t,i,s,r=1){if(!Dt||!Cv(t))return;let o=Dt.currentTime+n,l=Lh(),a=Dt.createBiquadFilter(),c=Dt.createGain();a.type="bandpass",a.Q.value=r,a.frequency.setValueAtTime(i,o),a.frequency.exponentialRampToValueAtTime(s,o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(t,o+.015),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(a),a.connect(c),c.connect(qs),l.start(o,Math.random()*.5),l.stop(o+e+.02),F0(l)}var Ch=null;function Dh(n){if(!Dt)return;let e=Dt.currentTime;if(Ch&&(Ch.gain.cancelScheduledValues(e),Ch.gain.setTargetAtTime(1e-4,e,.12),Ch=null),!n)return;let t=Lh(),i=Dt.createBiquadFilter(),s=Dt.createGain();i.type="lowpass",i.Q.value=.8,i.frequency.setValueAtTime(300,e),i.frequency.exponentialRampToValueAtTime(1500,e+.5),i.frequency.exponentialRampToValueAtTime(420,e+n),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.3,e+.18),s.gain.setTargetAtTime(.17,e+.5,.4),s.gain.setTargetAtTime(1e-4,e+n-.3,.25),t.connect(i),i.connect(s),s.connect(qs),t.start(e,Math.random()*.5),t.stop(e+n+1.4),F0(t),Ch=s,je(130,0,.7,.14,"sawtooth",2.6),je(392,.05,.5,.1,"triangle",2)}var Qc=()=>{_n(0,.7,.5,1800,500,.7),_n(.08,.5,.25,3500,1200,.8)},Nh=()=>{je(150,0,.55,.3,"sawtooth",.7),je(226,.02,.5,.14,"triangle",.7)},O0=()=>{_n(0,.12,.7,900,300,2),je(120,0,.14,.4,"triangle",.5),_n(.14,.08,.4,700,300,2)},k0=()=>{for(let n=0;n<4;n++)_n(.45+n*.32,.12,.35,650,350,2)},z0=()=>{for(let n=0;n<6;n++)_n(n*.07,.07,.35,n%2?2600:1700,n%2?1800:2600,5)},Dl=()=>{_n(0,.25,.4,400,1500,3),je(180,.02,.2,.35,"sine",2.6),je(520,.2,.12,.25,"triangle",1.5)},vo=()=>{je(440,0,.16,.22,"triangle",.8),je(330,.15,.3,.22,"triangle",.7)},Lg=n=>{for(let e=0;e<n;e++)je(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},Uh=n=>{for(let e=0;e<n;e++)je(1100-e*60,e*.11,.12,.2,"triangle");je(1320,n*.11+.05,.4,.25,"triangle"),je(1980,n*.11+.05,.35,.12)},Dg=()=>{_n(0,.28,.42,260,900,1.2),je(92,0,.18,.28,"sine",.6),_n(.34,.34,.2,1300,500,1)},Ng=n=>{je(n?150:210,0,.42,.05,"sawtooth",n?1.5:.66),_n(0,.4,.05,500,700,4)},Nl=()=>{je(190,0,.6,.12,"sawtooth",1.7),_n(0,.5,.12,500,900,6)},Qo=()=>[1047,1319,1568,2093,2637,3136].forEach((n,e)=>je(n,.35+e*.07,.5,.13)),ea=()=>{je(300,0,1.1,.25,"triangle",4),je(303,0,1.1,.15,"sine",4)},Ug=n=>{je(n?74:86,0,.13,.42,"sine",.55),_n(0,.06,.1,420,200,1)},Fg=()=>{for(let n=0;n<11;n++)je(170+n*9,n*.085,.07,.1+n*.018,"triangle",.7)},Fh=()=>{_n(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((n,e)=>je(n,.04+e*.055,.5,.15,"triangle"))},Ko;function eu(n){if(!(!Dt||!Ko&&n<.02)){if(!Ko){let e=Dt.createOscillator(),t=Dt.createOscillator(),i=Dt.createGain(),s=Dt.createBiquadFilter(),r=Dt.createGain();e.type="sawtooth",e.frequency.value=128,t.frequency.value=7,i.gain.value=9,t.connect(i),i.connect(e.frequency),s.type="lowpass",s.frequency.value=620,r.gain.value=0,e.connect(s),s.connect(r),r.connect(qs),e.start(),t.start(),Ko={o:e,g:r,v:0}}Math.abs(n-Ko.v)<.015&&(n>0||Ko.v===0)||(Ko.v=n,Ko.g.gain.setTargetAtTime(n*.075,Dt.currentTime,.08),Ko.o.frequency.setTargetAtTime(118+n*52,Dt.currentTime,.1))}}var Og=()=>{je(190,0,.5,.16,"sawtooth",1.9),je(196,.02,.5,.12,"triangle",1.9)},_r=()=>[620,740,660,800,700,900].forEach((n,e)=>je(n,.18+e*.075,.09,.14,"triangle",1.25)),Oa=()=>{je(120,0,.4,.26,"sawtooth",1.8),je(300,.3,.22,.2,"triangle",.6),je(180,.46,.25,.22,"triangle",1.7)},kg=()=>je(900,0,.75,.2,"triangle",.3),zg=n=>{je(n%2?74:66,0,.09,.2,"square",.7),_n(0,.05,.1,500,260,1.5)},B0=()=>{je(440,0,.12,.2,"square"),je(554,0,.12,.14,"square"),je(440,.18,.28,.2,"square"),je(554,.18,.28,.14,"square")},Ul=()=>je(330,0,.22,.24,"triangle",2.1),tu=()=>{_n(0,.07,.6,1600,500,1),je(700,0,.09,.3,"triangle",.4)},Oh=()=>{je(380,0,.35,.2,"sine",1.9),_n(0,.2,.12,900,2200,1)},kh=()=>{k0(),je(294,.5,.28,.22,"triangle",1.25),je(392,.85,.5,.24,"triangle",.85)},Bg=()=>{_n(0,.9,.35,1500,420,1.6),je(250,0,.6,.12,"sawtooth",.6)},ys=()=>{je(210,0,.32,.3,"triangle",2.4),je(330,.16,.22,.2,"sine",1.7)};function M3(n){if(!Dt)return;let e=Dt.currentTime+.15,t=Dt.createOscillator(),i=Dt.createGain();t.type="sawtooth",i.gain.setValueAtTime(1e-4,Dt.currentTime);for(let s=0;s<12;s++){let r=e+s*.17,o=50+s*1.2;t.frequency.setValueAtTime(o,r),t.frequency.exponentialRampToValueAtTime(o*.85,r+.15),i.gain.setValueAtTime(1e-4,r),i.gain.exponentialRampToValueAtTime(.15*n,r+.008),i.gain.exponentialRampToValueAtTime(1e-4,r+.15)}t.connect(i),i.connect(qs),t.start(e),t.stop(e+2.1),F0(t)}var H0=(n,e)=>{n?(_n(0,2.5,.2*e,130,240,2.5),M3(e)):(_n(0,1.7,.14*e,640,230,1.2),je(420,.1,1.2,.025*e,"sine",.6))},Hg=n=>{_n(0,.5+.1*n,.1+.07*n,380+90*n,800+260*n,2.2),je(130+26*n,0,.45+.1*n,.07+.035*n,"sawtooth",1.45)},Vg=()=>{_n(0,.1,.45,2600,3800,1.5),_n(.1,1.5,.75,1500,210,.7),je(210,.1,.55,.3,"sawtooth",.4),je(105,.12,.7,.3,"triangle",.45)},V0=n=>_n(0,.45,.34*n,300,1500,1.1),zh=()=>{_n(0,.07,.7,1500,900,.9),je(520,.05,.12,.2,"triangle",1.6)},Wg=()=>{je(150,0,.7,.13,"sawtooth",1.9),je(230,.55,.3,.16,"triangle",1.5)},W0=()=>{je(880,0,.12,.2,"triangle",1.3),je(1320,.11,.4,.22,"triangle")};function er(n=1,e=1,t=0){if(!Dt)return;let i=Dt.currentTime+t,s=.5+.35/n*.5,r=Dt.createOscillator(),o=Dt.createBiquadFilter(),l=Dt.createGain(),a=Dt.createOscillator(),c=Dt.createGain(),g=Dt.createGain();r.type="sawtooth",r.frequency.setValueAtTime(330*n,i),r.frequency.linearRampToValueAtTime(385*n,i+.09),r.frequency.linearRampToValueAtTime(290*n,i+s),o.type="bandpass",o.Q.value=1.1,o.frequency.value=950*Math.sqrt(n),a.frequency.value=8.5*Math.sqrt(n),c.gain.value=.42,g.gain.value=.58,a.connect(c),c.connect(g.gain),l.gain.setValueAtTime(1e-4,i),l.gain.exponentialRampToValueAtTime(.42*e,i+.05),l.gain.setValueAtTime(.42*e,i+s*.6),l.gain.exponentialRampToValueAtTime(1e-4,i+s),r.connect(o),o.connect(g),g.connect(l),l.connect(qs),r.start(i),a.start(i),r.stop(i+s+.03),a.stop(i+s+.03)}var Gg=()=>{je(1500,0,.16,.2,"sine",1.5),je(2250,.17,.12,.16,"sine",.72),je(1500,.32,.34,.22,"sine",1.75)},qg=(n=0)=>{_n(0,.05,.5,2600,1300,3),je(300+n*34,0,.09,.26,"triangle",.8),je(620+n*60,.05,.08,.12,"square",.9)},G0=n=>{(n?[196,247,294,370,440,587]:[587,440,370,294,247,196]).forEach((t,i)=>{je(t,i*.13,.15,.16,"square",n?1.25:.8),je(t/2,i*.13,.16,.24,"triangle",n?1.3:.75),_n(i*.13,.08,.35,n?500+i*260:1800-i*220,n?1400+i*300:700,2)})},Xg=()=>[[880,0],[1175,.13],[988,.26],[1568,.42]].forEach(([n,e],t)=>je(n,e,t===3?.3:.1,.13,"square",t===3?1.2:1)),Yg=()=>{je(92,0,.32,.6,"sine",.45),_n(0,.16,.4,420,120,1)},$g=n=>_n(0,.34,.13,n?900:1050,n?1700:1500,1.2),Bh=()=>{for(let n of[0,.24])je(392,n,.17,.14,"square"),je(494,n,.17,.12,"square")},Jg=()=>{for(let n=0;n<9;n++)_n(n*.1,.05,.2,3200,5200,4),_n(n*.1+.05,.04,.16,5200,3e3,4)},q0=(n,e)=>{_n(0,e,.34*n,260,900,1.4),_n(e*.3,e,.26*n,700,240,1.2)},Ua;function nu(n){if(!(!Dt||!Ua&&n<.01)){if(!Ua){let e=Lh(),t=Dt.createBiquadFilter(),i=Dt.createGain(),s=Dt.createOscillator(),r=Dt.createGain();t.type="bandpass",t.frequency.value=420,t.Q.value=.9,s.frequency.value=.23,r.gain.value=170,s.connect(r),r.connect(t.frequency),i.gain.value=0,e.connect(t),t.connect(i),i.connect(qs),e.start(),s.start(),Ua={g:i,v:0}}Math.abs(n-Ua.v)<.03&&(n>0||Ua.v===0)||(Ua.v=n,Ua.g.gain.setTargetAtTime(n*.1,Dt.currentTime,.4))}}function Ll(n=1,e=1){if(!Dt)return;let t=Dt.currentTime,i=1.25,s=Dt.createOscillator(),r=Dt.createBiquadFilter(),o=Dt.createGain();s.type="sawtooth",s.frequency.setValueAtTime(128*n,t),s.frequency.linearRampToValueAtTime(172*n,t+.35),s.frequency.linearRampToValueAtTime(140*n,t+i),r.type="lowpass",r.Q.value=3,r.frequency.setValueAtTime(260,t),r.frequency.linearRampToValueAtTime(760,t+.4),r.frequency.linearRampToValueAtTime(420,t+i),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.22*e,t+.14),o.gain.setValueAtTime(.22*e,t+i*.6),o.gain.exponentialRampToValueAtTime(1e-4,t+i),s.connect(r),r.connect(o),o.connect(qs),s.start(t),s.stop(t+i+.05)}var E3=(n=0)=>{let e=[620,760,560,880][n%4];je(e,0,.11,.17,"triangle",1.7),je(e*1.55,.09,.16,.15,"triangle",n%4===2?1.35:.72),je(e*.5,0,.13,.08,"sawtooth",1.5)},T3=()=>{je(300,0,.09,.2,"sine",1.9),je(190,.08,.1,.2,"sine",.6)},A3=()=>{_n(0,.05,.6,2600,1500,3),_n(.07,.05,.5,3e3,1700,3),_n(.13,.16,.6,2200,700,1.4)},R3=()=>{_n(0,.16,.1,500,180,1)},C3=()=>{je(210,0,.09,.2,"sine",.6)},X0=(n=1)=>{for(let[e,t]of[[0,130],[.17,112],[.4,148]])je(t*n,e,.12,.2,"sawtooth",.72),_n(e,.1,.12,620,300,1.6)},Zg=n=>{je(n?250:285,0,.045,.05,"sine",.6)},Kg=n=>{je(n?330:392,0,.05,.16,"triangle",.6),_n(0,.035,.12,900,500,2)},Rv={toot(){for(let n of[0,.22])je(349,n,.16,.15,"square"),je(440,n,.16,.11,"square")},beep(){for(let n of[0,.13,.26])je(587,n,.08,.13,"square"),je(740,n,.08,.1,"square")},posh(){[784,988,1175,1568].forEach((n,e)=>{je(n,e*.15,.9,.16,"triangle"),je(n*2.76,e*.15,.5,.03),je(n/2,e*.15,.5,.08)})},bus(){_n(0,.55,.34,5200,2400,.8);for(let n of[233,294])je(n,.34,.42,.14,"square")},meep(){for(let n of[0,.15])je(880,n,.09,.12,"square"),je(1109,n,.09,.06,"square")},putt(){for(let n=0;n<7;n++)je(88,n*.1,.08,.34,"sawtooth",.6),_n(n*.1,.05,.22,700,200,1);je(262,.72,.3,.14,"square"),je(330,.72,.3,.1,"square")},airhorn(){for(let n of[139,175,208])je(n,0,.32,.15,"sawtooth"),je(n,.36,.7,.15,"sawtooth")},backing(){for(let n of[0,.42,.84])je(1245,n,.22,.09,"square");_n(0,1.1,.1,240,520,2)},whoosh(){_n(0,1.1,.42,300,2100,.9),je(120,0,.9,.12,"sawtooth",2.1)},zap(){je(220,0,.55,.13,"sawtooth",5.2),je(1760,.16,.5,.1,"triangle",.28),[1319,1568,2093,2637].forEach((n,e)=>je(n,.5+e*.07,.16,.09,"triangle"))},moo(){Ll(.95,1.1)},ding(){for(let n of[0,.16,.32,.48])je(2093,n,.24,.1,"triangle"),je(2637,n,.2,.05,"triangle");for(let n of[.8,1])je(392,n,.14,.12,"square"),je(494,n,.14,.08,"square")},siren(){for(let n=0;n<2;n++)je(440,n*.95,.52,.1,"triangle",2),je(880,n*.95+.48,.52,.1,"triangle",.5),je(442,n*.95,.52,.03,"sawtooth",2),je(884,n*.95+.48,.52,.03,"sawtooth",.5);je(175,1.95,.42,.14,"sawtooth"),je(220,1.95,.42,.1,"sawtooth")},yelp(){for(let n=0;n<6;n++)je(n%2?660:880,n*.24,.23,.11,"triangle"),je(n%2?660:880,n*.24,.23,.022,"square")},vroom(){let n=0;for(let[e,t]of[[130,.42],[165,.42],[196,.75]])je(e,n,t,.13,"sawtooth",1.9),je(e*2,n,t,.05,"square",1.9),_n(n,t,.08,700,2200,1),n+=t},rev(){for(let[n,e]of[[0,.32],[.36,.32],[.72,.62]])je(84,n,e,.24,"sawtooth",1.7),je(168,n,e,.07,"square",1.7)},roar(){for(let n=0;n<12;n++)je(58+22*Math.sin(n*.5),n*.085,.1,.28,"sawtooth",n%2?.8:1.2);_n(0,1,.24,240,800,.8),je(110,.95,.5,.16,"sawtooth",.6)},boing(){je(220,0,.3,.24,"triangle",2.4),je(520,.22,.34,.14,"triangle",.45);for(let n=0;n<5;n++)_n(.55+n*.07,.04,.16,5200,3600,3);[523,659,784].forEach((n,e)=>je(n,.6+e*.12,.16,.09,"square"))},snort(){_n(0,.24,.34,520,260,1.4),_n(.32,.3,.38,560,240,1.4),Ll(.7,1)},neigh(){for(let n=0;n<9;n++)je(980-n*62+n%2*90,n*.075,.1,.11,"sawtooth",.86);_n(.62,.35,.2,900,420,1.2),[1568,1976,2349,3136].forEach((n,e)=>je(n,.25+e*.09,.3,.06,"triangle"))},grumble(){for(let n=0;n<13;n++)je(96+26*Math.sin(n*.55),n*.075,.085,.24,"sawtooth",n%2?.8:1.15);je(210,.2,.7,.1,"triangle",.55)},rumble(){Nh()}},Y0=n=>(Rv[n]||Rv.toot)(),jg=()=>{for(let n=0;n<9;n++)_n(n*.055,.05,.2,1500+n*130,700,2.2),je(150+n*14,n*.055,.04,.09,"square");je(420,.52,.12,.14,"triangle",1.5)};var{min:Iv,max:tr,abs:br,sin:ri,cos:Qg,exp:t1,floor:Pv,atan2:I3,PI:hs}=Math,Ur=(n,e,t)=>n<e?e:n>t?t:n,iu=(n,e,t)=>n+(e-n)*t,e1=(n,e)=>1-t1(-n*e),_o=n=>(n=Ur(n,0,1),n*n*(3-2*n)),Fl=(n=0,e=0,t=0)=>new he(n,e,t);function Lv({scene:n,M:e,blob:t,G:i,act:s,X:r,Z:o,seen:l,camera:a,next:c,onward:g,met:m}){let h=new Rt;n.add(h);let x=bt({lump:.55,freq:.45,round:!0}),b=bt({lump:.4,freq:.6,round:!0}),A=(ve,ue,De)=>{let Je=new _t(ve,ue);return Je.frustumCulled=!1,De.add(Je),Je},f=new Mi(1,1);f.rotateX(-hs/2);let d=ve=>{let ue=A(f,ei(t,ve),h);return ue.renderOrder=-3,ue.position.y=.07,ue},y=1.3,w=4.5,_=new Rt;_.rotation.order="YXZ",_.scale.setScalar(y),h.add(_),A(Xt(e.beeBody),x,_).name="bee";let T=Xt(e.beeWing),S=[0,1].map(ve=>{let ue=A(T,b,_);return ue.position.set(ve?-.42:.42,.74,0),ue}),p=d(.95),E=Fl(),D=Fl(),R=Fl(),P=Fl(),k=Fl(),L=null;function I(ve){let ue=r(i.run)+i.o,De=o(i.run)+.3,Je=E.x-ue,B=E.z-De,ot=Math.hypot(Je,B)||1,yt=3.9,vt=i.y+8.4;ot>yt||E.y>vt||E.y<i.y-1||(E.x=ue+Je/ot*yt,E.z=De+B/ot*yt,L.how||(m.add(ve),Object.assign(L,{how:"bonk",t:0,lock:Je<0?-1:1,high:Ur(E.y,3.5,6.5)}),ys(),_r(.2),s.count("beebonk")))}function O(ve,ue){let De=i.mode==="title",Je=De?vl[0]:c(vl,30);if(_.visible=p.visible=!!Je&&(De||br(Je.at-i.run)<l()),!_.visible)return L=null,0;(!L||L.b!==Je)&&(L={b:Je,lock:null,how:null,t:0,said:!1},E.set(r(Je.at)+Je.side*7,5,o(Je.at+1))),R.copy(E);let B=Je.side,ot=Je.at-i.run,yt=(ot-w)/tr(i.speed,4),vt=3.5,ye=hs,ze=0,Ee=0;if(De)P.set(.64+.03*ri(ue*.7),.36+.05*ri(ue*1.9),.5).unproject(a).sub(a.position).normalize().multiplyScalar(17).add(a.position),P.distanceTo(E)>8&&E.copy(P),vt=7,ye=I3(E.x-a.position.x,E.z-a.position.z)+.35*ri(ue*.8),ze=.14*ri(ue*2.6);else if(L.how){let Ne=L.t+=ve;if(L.how==="bonk"&&Ne<1.7){let Ue=_o(Ne/.5);P.set(r(i.run+5*Ue)+i.o+L.lock*(4.2+2.6*Ue),L.high+1.6*ri(Iv(1,Ne/.7)*hs)-1*Ue,o(i.run+3+6*Ue)),vt=12,ye=hs+Ne*11*(1-.5*Ue),ze=.9*ri(Ne*15)*(1-Ne/1.7),Ee=.4*ri(Ne*12)}else if(L.how==="fed"&&Ne<2.6){let Ue=Ne-L.wait,me=tr(i.run+9,Je.at-14);P.set(r(me)+B*3.2+(Ue>0?1.7*ri(Ue*5.2):0),4.4+(Ue>0?1.4*(1-Qg(Ue*5.2)):0),o(me)),vt=Ue>0?9:6,ze=Ue>0?.4*ri(Ue*11):0}else if(L.how==="hit"&&Ne<1.9){let Ue=_o(Ne/.7),me=i.run+w+.2+8.3*Ue;P.set(r(me)+iu(L.lock,i.o*.4+3.4*ri(Ne*4.4),Ue),2+2.8*_o(Ne/.45)+.6*Ue*ri(Ne*8),o(me+1.5*Ue*Qg(Ne*4.4))),vt=60,ze=.55*ri(Ne*4.4+1.5)}else if(L.how==="miss"&&Ne<.8){let Ue=L.lock-i.o;P.set(r(Je.at)+L.lock+(Ue<0?-1:1)*tr(0,2.75-br(Ue)),1.15,o(Je.at)),vt=14,ye=hs+Ne*9,ze=.4*ri(Ne*20)}else P.set(r(tr(Je.at,i.run+16))+B*26,15,o(tr(Je.at,i.run+16))),vt=1.7,ye=B>0?-hs/2:hs/2}else if(i.tall||!g()||m.has(Je)){L.lock=null,L.said=!1;let Ne=_o((26-ot)/14);P.set(r(Je.at)+B*iu(6.6,4.6,Ne)+.6*ri(ue*3),5+.5*Ne+.4*ri(ue*2.3),o(Je.at+1)),ze=.3*Ne*ri(ue*7)}else if(yt>2.5)P.set(r(Je.at)+B*(6.4+.9*ri(ue*.9)),5+.45*ri(ue*2),o(Je.at+1));else if(yt>.95){L.said||(L.said=!0,Og());let Ne=_o((2.5-yt)/.9);P.set(r(Je.at)+iu(B*6.4,i.o*.7+B*1.6,Ne),5.2+1.7*Ne+.25*ri(ue*9),o(Je.at+1)),vt=5,ze=.28*Ne*ri(ue*13),Ee=-.25*Ne}else{L.lock===null&&(L.lock=Ur(i.o+i.vo*.12,-6.5,6.5),k.copy(E),k.z-=o(Je.at));let Ne=Ur((.95-yt)/.95,0,1),Ue=Ne*Ne*(2.2-1.2*Ne);if(P.set(iu(k.x,r(Je.at)+L.lock,_o(Ne*1.15)),iu(k.y,2,Ue),o(Je.at)+iu(k.z,0,Ne)),vt=60,Ee=-.75*ri(Iv(1,Ne*1.2)*hs),ot<w+.1){let me=br(i.o-L.lock)<2.3?"hit":"miss";m.add(Je),L.how=me,L.t=0,me==="hit"?(s.spill(),s.hop(3),i.shock=.9,s.slow(8,.4),s.count("bee")):(s.puffs(P.set(r(Je.at)+L.lock,.3,o(Je.at)),7),os(),s.count("beemiss")),P.copy(E)}}E.lerp(P,e1(vt,ve)),i.tall&&!De&&I(Je);let u=Ur((E.x-R.x)/tr(ve,.001)*.05,-.6,.6);_.position.copy(E);let U=(ye-_.rotation.y)%(2*hs);U>hs&&(U-=2*hs),U<-hs&&(U+=2*hs);let C=e1(8,ve);_.rotation.y+=U*C,_.rotation.z+=(ze+u-_.rotation.z)*C,_.rotation.x+=(Ee-_.rotation.x)*C;let ee=.3+.62*ri(ue*47);S[0].rotation.z=ee,S[1].rotation.z=hs-ee;let Ie=E.y/Rn[1],ge=Ur(4.4-E.y*.3,1.6,3.8);return p.position.x=E.x-Rn[0]*Ie*.5,p.position.z=E.z-Rn[2]*Ie*.5,p.scale.set(ge,1,ge),De?0:Ur(1.15-br(ot)/34,0,1)*(L.lock!==null&&!L.how?1.4:1)}let V=8,v=1.16,$=1.12,z=new Rt;h.add(z);let F=["#f58cc2","#a67be2","#5ea9ee"].map(ve=>Xt(yr(e.grubSeg,"grub",ve))),J=Object.assign(A(Xt(yr(e.grubHead,"grub","#f58cc2")),b,z),{name:"grubHead"}),K=(ve,ue,De)=>{let Je=new Xi(ve,ue,De);return Je.frustumCulled=!1,z.add(Je),Je};J.rotation.order="YXZ";let q=F.map(ve=>Object.assign(K(ve,b,3),{name:"grubSeg"})),G=K(f,ei(t,.8),V+1),ne=Array.from({length:V+1},(ve,ue)=>({row:ue?q[ue%3]:null,at:Pv((ue-1)/3),sq:0,v:0,x:0,y:0})),se=new Tn,Se=new Kn,j=Fl(),qe=Fl(0,1,0);G.renderOrder=-3,q.forEach((ve,ue)=>{ve.count=ne.filter(De=>De.row===ve).length});let Ke=null,et=.7,Ht=ve=>{ve.v+=11,Ke&&!Ke.t&&(Ke.t=.001)};function ae(ve,ue){let De=i.mode==="title",Je=De?null:c(qo,24);if(z.visible=!!Je&&br(Je.at-i.run)<l(),!z.visible){Ke=null;return}if(!Ke||Ke.g!==Je){Ke={g:Je,o:-8.5,over:null,t:0,shy:0,f:i.f};for(let ge of ne)ge.sq=ge.v=0}let B=Je.dir,ot=(i.run-Je.at)*i.f,yt=-ot/tr(i.speed,4);Ke.f!==i.f&&!(i.turn>0)&&(Ke.f=i.f,br(ot)>5&&(Ke.over=null,Ke.t=0));let vt=qo.indexOf(Je),ye=0;i.f<0?ye=ot>8||Ke.o>et+.4?1.6:0:ot<-9?ye=Ur((et-Ke.o)/tr(yt-.7,.15),0,2.4):ot>8&&(ye=1.6),Ke.o+=ye*ve,Ke.over===null&&ot>-4.6&&(Ke.over=!i.tall&&B*i.o<Ke.o+2&&B*i.o>Ke.o-11,Ke.over||s.count("dodge")),Ke.over&&Ke.t===0?ot<-2.2?(i.y=tr(i.y,.75*_o((ot+4.6)/2.4)),i.vy=0,i.nose=.42):(Ke.t=.001,i.y=tr(i.y,.75),i.vy=6.6,i.nose=0,s.party(1.1),ys(),_r(),s.count("bounce")):Ke.t>0&&(Ke.t+=ve);let ze=Ke.over===!1&&ot>-8&&ot<5?tr(0,Ke.o+2.1-B*i.o):0;Ke.shy+=(ze-Ke.shy)*e1(14,ve);let Ee=ue*5.2,u=Ur(ye,0,1),U=Ke.t>0?t1(-Ke.t*1.6):0,C=o(Je.at),ee=r(Je.at);ne.forEach((ge,Ne)=>{let Ue=Ke.o-Ke.shy*t1(-Ne*.5)-(Ne?1.36+(Ne-1)*v:0)-.1*ri(Ee-Ne*.8)*u,me=ee+B*Ue,Te=i.tall&&br(ot)<3.6&&br(B*Ue-i.o)<2.8?.36*_o((3.6-br(ot))/1.2):Ke.over&&ot>-3.4&&ot<2.8&&br(B*Ue-i.o)<1.7?.42*_o((ot+3.4)/1.6):0;ge.v+=((Te-ge.sq)*260-ge.v*11)*ve,ge.sq+=ge.v*ve;let ie=Ur(ge.sq,-.25,.5),ct=C+.45*ri(Ne*.75+.6)*(Ne?1:0),Z=.16*tr(0,ri(Ee-Ne*.8))*u+U*.3*br(ri(Ke.t*13-Ne*.7));ge.x=me,ge.y=Z,ge.z=ct,j.set($*(1+ie*.55),$*(1-ie),$*(1+ie*.55)),ge.row?ge.row.setMatrixAt(ge.at,se.compose(D.set(me,Z,ct),Se.setFromAxisAngle(qe,-B*hs/2),j)):(J.position.set(me,Z,ct),J.scale.copy(j)),G.setMatrixAt(Ne,se.compose(D.set(me-.35,.07,ct-.2),Se.identity(),j.set(Ne?2.5:2.9,1,Ne?2.4:2.8)))});for(let ge of[...q,G])ge.instanceMatrix.needsUpdate=!0;let Ie=_o((ot+24)/12)*(ot<6?1:0);J.rotation.y=-B*hs/2*(1-Ie)+-B*hs*.92*Ie,J.rotation.x=.1*ri(ue*2.3)*u,J.rotation.z=U*.25*ri(Ke.t*12),!(!i.tall||ot<-3||ot>3||Ke.t)&&(Ke.t=.001,_r())}let Le=58,$e=["#f58cc2","#5ea9ee","#ffb04a"].map(ve=>Xt(yr(e.flutter,"flutter",ve))),Pe=Xt(e.flutterBody),pe=[0,1,2].map(ve=>{let ue=new Rt,De=[0,1].map(()=>A($e[ve%3],b,ue));return A(Pe,b,ue),ue.rotation.order="YXZ",h.add(ue),De[0].position.x=.05,De[1].position.x=-.05,{g:ue,w:De,shade:d(.6)}}),de=(ve,ue)=>{let De=ri(ve*91.7+ue*47.3)*9301.7;return De-Pv(De)};function Ve(ve,ue){let De=i.mode==="title"||i.back?130:8,Je=Math.ceil((i.s-De)/Le),B=Et.uWet.value>0;pe.forEach((ot,yt)=>{let vt=Je+((yt-Je)%3+3)%3,ye=(vt%11+11)%11,ze=vt*Le;if(ot.g.visible=ot.shade.visible=!B&&br(ze-i.s)<l(),!ot.g.visible)return;let Ee=ue*.7+ye*2,u=vt%2?1:-1,U=xn(ze)+u*(8.6+1.2*de(ye,1))+1.7*ri(Ee),C=3.4+1.6*de(ye,2)+.7*ri(Ee*2.1)+.12*ri(ue*15+yt),ee=-ze+1.7*Qg(Ee*.8),Ie=.95*br(ri(ue*8.5+yt*1.3))+.12;ot.g.position.set(U,C,ee),ot.g.rotation.set(.5,Ee*.6+ye,.2*ri(Ee)),ot.g.scale.setScalar(1.15),ot.w[0].rotation.z=Ie,ot.w[1].rotation.z=hs-Ie,ot.shade.position.set(U-Rn[0]*C*.6,.07,ee-Rn[2]*C*.6),ot.shade.scale.set(1.5,1,1.5)})}return{root:h,step(ve,ue){let De=O(ve,ue);ae(ve,ue),Ve(ve,ue),eu(De)},fresh(){L=Ke=null,eu(0)},solids(ve){_.visible&&L&&i.mode!=="title"&&ve(E.x,E.z,1.6,E.y-1.1,E.y+1.1,()=>{E.y=tr(1.2,E.y-.7)},null),z.visible&&ne.forEach((ue,De)=>ve(ue.x,ue.z,De?.9:1.02,ue.y,ue.y+(De?1.66:2.32)*(1-Ur(ue.sq,-.2,.4)),Ht,ue))},hungry(ve){let ue=L&&!L.how&&!m.has(L.b)&&_.visible?L.b:null,De=ue?(ue.at-i.run-w)/tr(i.speed,4):9;return De<ve&&De>.12?ue:null},feed(ve){L.how="fed",L.t=0,L.wait=ve},mouth(ve){return ve.set(E.x,E.y-.5,E.z)},shift(ve){E.z+=ve},drift(ve){return qo.forEach((ue,De)=>{let Je=ue.at-i.run;Je<34&&Je>-5&&(ve=i.plan.grub===De?Ur(ve,-1,0)*ue.dir:ue.dir*5.6)}),vl.forEach(ue=>{let De=ue.at-i.run;De<24&&De>-3&&(ve=0)}),ve},showAll(ve){for(let ue of h.children)ue.visible=ve},test:{get fly(){return L},get walk(){return Ke},bee:_,parts:ne,p:E}}}var{min:Ol,max:Xs,abs:Ns,sin:ai,cos:bo,exp:i1,floor:n1,atan2:Dv,PI:ka,random:$i,hypot:Nv}=Math,kl=fn*2+xr,So=(n,e,t)=>n<e?e:n>t?t:n,wo=(n,e,t)=>n+(e-n)*t,Kr=(n,e)=>1-i1(-n*e),jr=n=>(n=So(n,0,1),n*n*(3-2*n)),za=(n=0,e=0,t=0)=>new he(n,e,t),s1=2.1;function Uv({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:l,Z:a,seen:c,camera:g,next:m,onward:h,met:x}){let b=new Rt;n.add(b);let A=bt({lump:.42,freq:.55,round:!0}),f=bt({lump:.5,freq:.13,round:!0}),d=(_e,Ze,ke)=>{let tt=new _t(typeof _e=="string"?Xt(e[_e]):_e,Ze);return typeof _e=="string"&&(tt.name=_e),tt.frustumCulled=!1,ke.add(tt),tt},y=new Mi(1,1);y.rotateX(-ka/2);let w=(_e,Ze,ke,tt=b)=>{let gt=new Xi(_e,Ze,ke);return gt.frustumCulled=!1,tt.add(gt),gt},_=_e=>{let Ze=dl[_e],ke=12,tt=new Mi(Ze*2,Ze*2,ke,ke),gt=Object.keys(dl).indexOf(_e),Ct=tt.attributes.uv;tt.rotateX(-ka/2);for(let Ft=0;Ft<Ct.count;Ft++)Ct.setXY(Ft,(gt%4+Ct.getX(Ft))/4,(3-n1(gt/4)+Ct.getY(Ft))/4);let Wt=d(tt,ei(i,.6),b);return Wt.position.y=.06,Wt.renderOrder=-4,Wt},T=new Tn,S=new Kn,p=new ts,E=za(),D=za(),R=za(),P=()=>r.mode==="collect",k=(_e,Ze)=>{let ke=ai(_e*91.7+Ze*47.3)*9301.7;return ke-n1(ke)},L=(_e,Ze,ke,tt,gt,Ct,Wt=0,Ft=0,Lt=0)=>_e.setMatrixAt(Ze,T.compose(D.set(ke,tt,gt),S.setFromEuler(p.set(Wt,Ft,Lt)),E.set(Ct,Ct,Ct))),I=44,O=["#46a04a","#7dc84c"].map(_e=>w(Xt(yr(e.jungleLeafFar,"jungle",_e)),A,I/2)),V=Array.from({length:I},()=>({t:9,life:1}));function v(_e,Ze,ke,tt,gt,Ct,Wt=0){for(let Ft of V){if(!_e)break;if(Ft.t<Ft.life)continue;_e--;let Lt=$i()*6.283;Object.assign(Ft,{t:0,life:1.1+$i()*.8,x:Ze+($i()-.5)*gt,y:ke+($i()-.5)*gt*.6,z:tt+($i()-.5)*2,vx:bo(Lt)*Ct,vy:Ct*(.3+$i()*.7),vz:ai(Lt)*Ct+Wt,r:$i()*6,w:($i()-.5)*12,k:.32+$i()*.3,fall:Wt?1.5:7})}}function $(_e){let Ze=[0,0];V.forEach((ke,tt)=>{if(ke.t+=_e,ke.t>=ke.life)return;ke.vy-=ke.fall*_e,ke.vx*=i1(-.8*_e),ke.x+=ke.vx*_e,ke.y=Xs(.1,ke.y+ke.vy*_e),ke.z+=ke.vz*_e,ke.r+=ke.w*_e;let gt=tt%2;L(O[gt],Ze[gt]++,ke.x,ke.y,ke.z,ke.k*Ol(1,ke.t*8,(ke.life-ke.t)*4),ke.r,ke.r*.7,ke.r*.4)}),O.forEach((ke,tt)=>{ke.count=Ze[tt],ke.visible=Ze[tt]>0,ke.instanceMatrix.needsUpdate=!0})}let z={p:0,swell:0,wind:0},F=null;function J(_e){let Ze=z.p%1;z.p+=_e/6.8;let ke=z.p%1,tt=ke<.42?jr(ke/.42):1-jr((ke-.5)/.42),gt=kl-r.run,Ct=r.mode==="title"?.35:jr((170-gt)/95),Wt=r.mode==="title"?.35:.35+.65*jr((190-gt)/150);!(F&&F.big>0)&&Ee.wake<.2&&(ke<Ze&&H0(!0,Wt),Ze<.5&&ke>=.5&&H0(!1,Wt));let Ft=F?F.big:0;z.swell+=(Ft-z.swell)*Kr(Ft>z.swell?3:9,_e),z.wind+=((F?F.wind:0)-z.wind)*Kr(F&&F.wind>0?14:3,_e),Et.uHeave.value.set((.75+1.75*tt)*(1-.8*Ct)+1.5*z.swell,0,.0028,z.wind*(1+.13*ai(Et.uTime.value*11)))}let K=1.12,q=-1.7,G=(_e,Ze)=>{let ke=new Rt,tt=new Rt;b.add(ke),ke.scale.setScalar(_e),ke.add(tt);let gt=(ln,Mt)=>d(Xt(Ze?Ze(e[ln]):e[ln]),A,Mt),Ct=[gt("walker",tt)],Wt=[gt("walkerFar",tt)],Ft=new Rt;Ft.position.set(0,2.9,.93),tt.add(Ft);let Lt=d("walkerEyes",A,Ft),It=d("walkerLids",A,Ft),Sn=d("walkerLidsFar",A,Ft),Nt=[-.5,.5].map(ln=>{let Mt=d("walkerLeg",A,ke);return Mt.position.x=ln,Mt}),pn=[-1,1].map(ln=>{let Mt=new Rt;return tt.add(Mt),Ct.push(gt("walkerArm",Mt)),Wt.push(gt("walkerArmFar",Mt)),Mt.position.set(ln*.82,2.95,.15),Mt.rotation.y=ln<0?ka:0,Mt});return{g:ke,body:tt,eyes:Lt,lids:It,lids2:Sn,legs:Nt,arms:pn,whole:Ct,rough:Wt,size:_e,shade:_("walker"),up:0,vu:0,eye:0,raise:[0,0]}},ne=_e=>{let Ze=_e.col.slice();for(let ke=0;ke<Ze.length;ke+=4){let[tt,gt,Ct]=[Ze[ke],Ze[ke+1],Ze[ke+2]];if(gt>tt*1.15&&gt>110){let Wt=So((tt-40)/75,0,1);Ze[ke]=wo(214,255,Wt),Ze[ke+1]=wo(96,146,Wt),Ze[ke+2]=wo(190,214,Wt)}}return{..._e,col:Ze}},se=G(K,null),Se=G(.52,ne),j=null,qe=new Rt,Ke=bt({lump:.5,freq:.62,glow:.1});b.add(qe),[[0,.52,0],[-.52,.12,.16],[.52,.12,.1]].forEach(([_e,Ze,ke],tt)=>{let gt=d(s.coin,Ke,qe);gt.position.set(_e,Ze,ke),gt.rotation.z=[0,.35,-.35][tt]});let et=0;function Ht(_e,Ze,ke,tt,gt,Ct,Wt,Ft,Lt,It,Sn){_e.vu+=(((Ft?1:0)-_e.up)*150-_e.vu*11)*Lt,_e.up+=_e.vu*Lt,_e.eye+=((Ft?1:0)-_e.eye)*Kr(11,Lt);let Nt=So(_e.vu*.035,-.12,.12),pn=ai(It*.9+_e.size*9)>.988;_e.g.position.set(Ze,tt,ke),_e.g.rotation.y=gt,_e.body.position.y=_e.up+.1*Ns(ai(Wt))*Ct,_e.body.rotation.z=.09*ai(Wt)*Ct+.02*ai(It*1.1),_e.body.scale.set(1-Nt*.5,1+Nt,1-Nt*.5),_e.eyes.visible=_e.eye>.15&&!pn,_e.eyes.scale.set(1,Xs(.12,_e.eye),1),_e.lids2.visible=!_e.eyes.visible&&_e.far,_e.lids.visible=!_e.eyes.visible&&!_e.far;for(let ln of _e.whole)ln.visible=!_e.far;for(let ln of _e.rough)ln.visible=_e.far;_e.legs.forEach((ln,Mt)=>{let ti=Wt+Mt*ka;ln.position.y=_e.up+Xs(0,bo(ti))*.22*Ct,ln.rotation.x=ai(ti)*.55*Ct,ln.visible=_e.up>.05}),_e.arms.forEach((ln,Mt)=>{let ti=Sn&&Sn[0]===(Mt?1:-1)?Sn[1]:0;_e.raise[Mt]+=(ti-_e.raise[Mt])*Kr(12,Lt),ln.rotation.z=-1.25+.25*ai(Wt+Mt*ka)*Ct+_e.raise[Mt]}),_e.shade.position.set(Ze,.06,ke),_e.shade.scale.setScalar(_e.size*(1-Ol(.5,tt*.08)))}function ae(_e,Ze){let ke=r.mode==="title"?null:m(bl,26),tt=!!ke&&Ns(ke.at-r.run)<c();for(let Fe of[se,Se])Fe.g.visible=Fe.shade.visible=tt;if(!tt){j=null,et=0,qe.visible=!1;return}if(!j||j.g!==ke){j={g:ke,o:-11,y:0,vy:0,how:null,five:!1,said:!1,stride:0,f:r.f,calm:0,aside:0};for(let Fe of[se,Se])Fe.up=Fe.vu=Fe.eye=0}let gt=ke.dir,Ct=(r.run-ke.at)*r.f,Wt=-Ct/Xs(r.speed,4),Ft=Ct>-54||j.said;Ft&&!j.said&&(j.said=!0,Wg()),j.f!==r.f&&!(r.turn>0)&&(j.f=r.f,Ns(Ct)>7&&(j.how=null,j.five=!1));let Lt=0;j.how==="bump"?Lt=So((j.aside-j.o)*9,-15,15):se.up>.8&&(Lt=r.f<0||Ct>6?j.o<12.5?2.4:0:Ct<-6.5?So((q-j.o)/Xs(Wt-.6,.15),0,3.6):0),j.o+=Lt*_e,j.stride+=(2+Ol(9,Ns(Lt))*2.2)*_e*(Ns(Lt)>.05?1:0);let It=gt*r.o,Sn=It>j.o+2.3||It<j.o-5.6,Nt=h()&&!r.tall&&(!x.has(ke)||j.five);j.calm=Xs(0,(j.calm||0)-_e),!j.how&&Ct>-5&&(j.how="pass",Sn&&Nt&&!j.five&&o.count("dodge")),!P()&&j.how==="pass"&&Sn&&Nt&&!j.five&&Ct<-1&&(j.five=!0,x.add(ke)),Ft&&[[0,0,r.tall?2.7:2.15],[-3.5,1.1,r.tall?2.3:1.7]].forEach(([Fe,Ce,Ae])=>{let Ye=It-(j.o+Fe),Ot=-3.6-Ce*r.f-(r.tall?.6:0),Be=Ye<0?-1:1;if(!(Ns(Ye)>=Ae||j.y>2||Ct<Ot||Ct>2.4)){if(Ct>-1.6){r.o+=gt*Be*(Ae-Ns(Ye))*Kr(16,_e),r.vo*gt*Be<0&&(r.vo=0);return}j.calm>0||(j.calm=.7,j.how="bump",j.five=!1,j.aside=r.f<0?Xs(j.o,It+8):Ol(j.o-2,It-4.6),j.vy=7.5,se.vu-=7,Se.vu-=7,o.bump(),v(16,l(ke.at)+gt*j.o,4.6,a(ke.at)+1.5*r.f,4,4),x.has(ke)||o.spill(),x.add(ke),_r(),o.count("bump"))}}),(j.vy||j.y>0)&&(j.vy-=25*_e,j.y+=j.vy*_e,j.y<=0&&(j.y=j.vy=0,se.vu-=5,Se.vu-=5,os())),j.five&&!j.done&&Ct>-.8&&(j.done=!0,o.hand(R),v(9,R.x,R.y,R.z,.8,3.4),zh(),o.treat(qe.position,3),o.party(1.1),o.count("five"),se.vu+=6,Se.vu+=7),se.far=Se.far=Ns(Ct)>58;let pn=So(Ns(Lt),0,1),ln=jr((Ct+26)/16)*(Ct<5?1:0),Mt=gt*wo(.95,.12,ln)*(pn||ln?1:.3),ti=Ft&&se.up>.6&&Ct<1.6&&!r.tall&&h()&&j.how!=="bump",gi=ti?[gt,j.five&&Ct>-3.4?.36:1.15+.12*ai(Ze*8)]:Ct>0&&Ct<14?[gt,1.7+.35*ai(Ze*9)]:null,Yn=l(ke.at)+gt*j.o,Si=a(ke.at);Ht(se,Yn,Si,j.y,Mt,pn,j.stride,Ft,_e,Ze,gi);let Fn=ti&&!j.done&&(j.five||!x.has(ke));if(et+=((Fn?1:0)-et)*Kr(Fn?9:30,_e),qe.visible=et>.03,qe.visible){let Fe=se.arms[gt>0?1:0];Fe.updateWorldMatrix(!0,!1),Fe.localToWorld(qe.position.set(2,1.25,0)),qe.position.y+=.35,qe.position.z+=.65,qe.rotation.set(0,.5*ai(Ze*2.2),.05*ai(Ze*3)),qe.scale.setScalar(1.5*et)}let N=j.o-3.5,re=j.o>-10.9?pn:0;Ht(Se,l(ke.at)+gt*N,Si+1.1,j.y*.8+.22*Ns(ai(j.stride*1.9))*re,Mt,re,j.stride*1.9,Ft&&Ct>-48,_e,Ze+1,Ct>-20&&Ct<14?[gt,1.6+.4*ai(Ze*11)]:null)}let Le=_e=>{_e.vu-=7,v(5,_e.g.position.x,4.6*_e.size,_e.g.position.z+1,3*_e.size,3)},$e=Array.from({length:9},()=>({x:0,y:0,z:0})),Pe=[za(),za(),za(),za()],pe=new Rt;b.add(pe),d("crocTail",bt({lump:.5,freq:.3,round:!0,neck:Pe}),pe);let de=9,Ve=w(y,ei(t,.62),de);Ve.renderOrder=-3;let ve=17.5,ue=null,De=za();function Je(_e,Ze){let ke=r.mode==="title"?null:m(wl,26),tt=!!ke&&Ns(ke.at-r.run)<c();if(pe.visible=Ve.visible=tt,!tt){ue=null;return}(!ue||ue.q!==ke)&&(ue={q:ke,how:null,phi:1.1,h:1.2,jump:!1,n:0});let gt=ke.side,Ct=(r.run-ke.at)*r.f,Wt=-Ct/Xs(r.speed,4),Ft=h()&&!ue.how&&!x.has(ke),Lt=.55,It=17.8;ue.jump&&Ft&&o.hang(Wt);let Sn=(ue.how?-1:1)*(1.1+.1*ai(Ze*1.3)),Nt=1.1+.45*ai(Ze*1.9),pn=4,ln=3.2,Mt=gt*r.o>-1.7;if(Ft&&Wt<3.6&&Wt>Lt){let Si=(3.6-Wt)*2.75;Sn=1-.42*(.5-.5*bo(Si)),Nt=5+.5*ai(Si),ln=6.4,pn=7;let Fn=n1(Si/ka);Fn>ue.n&&(ue.n=Fn,Fn%2&&V0(.5))}else if((Ft||ue.how)&&Wt<=Lt&&Wt>-Lt){ue.sung||(ue.sung=!0,V0(1));let Si=(Lt-Wt)/(2*Lt);Sn=wo(1,-1,jr(Si)),Nt=wo(4.4,r.tall?.9:P()&&(Mt||ue.jump)?2.75:1.35,jr(Si*2.6)),ln=4.6,pn=40}Ft&&r.tall&&Wt<.36&&(ue.leap||(ue.leap=!0,o.hop(6.6))),Ft&&Wt<.03&&(x.add(ke),r.tall?ue.how="over":ue.jump?(ue.how="over",o.mateHead(R),o.treat(R.setY(R.y-1),3),o.party(1.2),o.count("over")):Mt?(ue.how="swish",r.whirl=1.5,o.spill(),o.hop(4.6),o.slow(5,1),r.shock=1.3,ys(),ea(),o.count("swish")):(ue.how="miss",o.count("missed")));let ti=Kr(pn,_e);ue.phi+=(Sn-ue.phi)*ti,ue.h+=(Nt-ue.h)*ti,ue.arch=(ue.arch??ln)+(ln-(ue.arch??ln))*Kr(pn,_e);let gi=ue.phi,Yn=.1*ai(Ze*2.1);pe.position.set(l(ke.at)+gt*ve,0,a(ke.at)),pe.rotation.y=gt*ka/2,Pe[0].set(0,-.2,0),Pe[1].set(gt*ai(gi*.35)*It*.3,ue.arch,-bo(gi*.35)*It*.3),Pe[2].set(gt*ai(gi*.75+Yn)*It*.72,ue.arch*.75+ue.h*.4,-bo(gi*.75+Yn)*It*.72),Pe[3].set(gt*ai(gi)*It,ue.h,-bo(gi)*It);for(let Si=0;Si<de;Si++){let Fn=(Si+.5)/de,N=1-Fn,re=$e[Si];De.set(0,0,0).addScaledVector(Pe[0],N*N*N).addScaledVector(Pe[1],3*N*N*Fn).addScaledVector(Pe[2],3*N*Fn*Fn).addScaledVector(Pe[3],Fn*Fn*Fn);let Fe=pe.position.x+gt*De.z,Ce=pe.position.z-gt*De.x,Ae=De.y/Rn[1],Ye=wo(4.2,2,Fn)*(1+De.y*.05);re.x=Fe,re.y=De.y,re.z=Ce,Ve.setMatrixAt(Si,T.compose(D.set(Fe-Rn[0]*Ae*.6,.075,Ce-Rn[2]*Ae*.6),S.identity(),E.set(Ye,1,Ye)))}Ve.instanceMatrix.needsUpdate=!0}let B=new Rt;b.add(B);let ot=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([_e,Ze,ke])=>{let tt=d("curl",bt({lump:.4,freq:.6,round:!0,glow:.16}),B);return tt.position.set(_e,Ze,0),tt.scale.setScalar(ke),tt}),yt=d(y,ei(t,.7),b);yt.renderOrder=-3,yt.position.y=.07;let vt=d(s.hatBush,A,b),ye={t:9};function ze(_e,Ze){let ke=r.mode==="title"?null:m(bh,24);if(vt.visible=ye.t<2,vt.visible){let It=ye.t+=_e,Sn=Ol(1,It/1.7);vt.position.set(ye.x+ye.s*4.5*Sn,ye.y+5.5*It-2.2*It*It,ye.z+(4+9*It)*It),vt.rotation.set(It*5,It*7,It*3),vt.scale.setScalar(Ol(1,(2-It)*4))}if(!ke||Ns(ke.at-r.run)>110){F=null,B.visible=yt.visible=!1;return}(!F||F.q!==ke)&&(F={q:ke,n:0,big:0,wind:0,how:null,held:!1,lock:null,t:0});let tt=F,gt=(ke.at-r.run)/Xs(r.speed,4);if(h()&&!tt.how&&!x.has(ke)){for(let[It,Sn,Nt]of[[1,5,.35],[2,3.9,.65],[3,2.8,1]])gt<Sn&&tt.n<It&&(tt.n=It,tt.big=Nt,tt.wind=-.35*It,Hg(It));gt<1.55&&tt.n===3&&(tt.n=4,tt.big=0,tt.wind=1.5,tt.t=0,r.quake=1,Vg(),ct.wake=3,tt.lock=So(r.o+r.vo*.15,-6,6)),tt.n<4&&tt.n>1&&$i()<_e*9*tt.n&&v(1,l(r.run+8)+($i()-.5)*22,2+$i()*4,a(r.run+4+$i()*16),1,.6,-13),tt.n===4&&gt<.02&&(tt.how=r.tall?"pass":Ns(r.o-tt.lock)>2.7?"miss":tt.held?"held":"blown",x.add(ke),tt.how==="held"?(o.mateHead(R),o.treat(R.setY(R.y+.8),3),o.party(1.2),_r(),o.count("held")):tt.how==="blown"?(o.mateHead(R),r.shock=1.4,o.slow(5,.9),v(8,R.x,R.y,R.z,2,3),vo(),r.hat?(vt.geometry=s[r.hat],Object.assign(ye,{t:0,x:R.x,y:R.y,z:R.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat")):o.count("blown")):o.count("miss"))}else!tt.how&&tt.n<4&&(tt.n=0,tt.big=tt.wind=0);if(tt.n===4&&(tt.t+=_e,tt.wind=1.5*i1(-Xs(0,tt.t-.9)*2.4),tt.t<1.5)){for(let It=0;It<2;It++)if($i()<.55){let Sn=34+$i()*14;v(1,l(r.run+Sn)+($i()-.5)*26,1+$i()*5,a(r.run+Sn),1,1.2,30+$i()*10)}}let Wt=tt.n===4?tt.how?tt.t0=(tt.t0??0)-_e*34:gt*(Xs(r.speed,4)+24):99;if(B.visible=yt.visible=tt.n===4&&Wt>-22&&Wt<60&&tt.lock!==null,!B.visible)return;let Ft=r.run+Wt,Lt=Ol(1,tt.t*5);B.position.set(l(Ft)+tt.lock,1.75+.15*ai(Ze*17),a(Ft)),B.scale.setScalar(1.25*Lt),ot.forEach((It,Sn)=>{It.rotation.z=-Ze*(9+Sn*2)+Sn}),yt.position.x=B.position.x,yt.position.z=B.position.z,yt.scale.set(5*Lt,1,3.4*Lt),$i()<_e*26&&v(1,B.position.x,1.6,B.position.z,3,2,20)}let Ee={wake:0,look:[0,0],lids:[.42,.42]},u=new Rt;b.add(u);let U=d("crocFace",f,u),C=d("crocFaceFar",f,u),ee=_("crocFace"),Ie=.46,ge=bt({lump:.18,freq:.3,round:!0,glow:.06}),Ne=["crocEye","crocLid","crocEyeFar","crocLidFar"].map(_e=>Xt(e[_e])),Ue=[-5.1,5.1].map(_e=>{let Ze=new Rt;Ze.position.set(_e,6.7,-4.6),u.add(Ze);let ke=d("crocEye",ge,Ze),tt=d("crocLid",f,Ze);return ke.rotation.order="YXZ",{g:Ze,ball:ke,lid:tt,open:0,v:0}}),me=w(Xt(e.zed),bt({lump:.4,freq:.6,round:!0,glow:.22}),3);function Te(_e,Ze){let ke=kl-r.run,tt=r.mode!=="title"&&ke<c();if(u.visible=ee.visible=me.visible=tt,!tt){Ee.wake=0;return}let gt=l(kl),Ct=a(kl)-xg,Wt=r.chestT||0,Ft=r.stage;U.visible=ke<90,C.visible=!U.visible;for(let Nt of Ue)Nt.ball.geometry=Ne[U.visible?0:2],Nt.lid.geometry=Ne[U.visible?1:3];u.position.set(gt,0,Ct),ee.position.set(gt,.06,Ct),u.scale.set(1,1+.018*ai(z.p*2*ka-.6),1);let Lt=0,It=0;if(Ft==="go")Lt=ke<46&&ke>27?.34:0;else if(Ft==="chest")Lt=Wt>2&&Wt%4>2.9?.3:0;else if(Ft==="open")Lt=Wt<.8?0:1,Wt>2.05&&Wt<2.4&&(Lt=0),Wt>.8&&Wt<.8+_e*1.5&&Nl(),Wt>2.05&&Wt<2.05+_e*1.5&&W0();else if(Ft==="end"){let Nt=(Wt+.6)%5;Lt=Nt>4.4&&Nt<4.7?0:.85,Nt>4.4&&Nt-_e<=4.4&&W0()}else Ft==="leap"&&(Lt=Wt<2.7?1:0,It=Wt<2.6?1:0);let Sn=Ft==="open"?Wt>.7:Ft==="end"||Ft==="leap"&&Wt<2.7;Ee.wake+=((Sn?1:0)-Ee.wake)*Kr(5,_e),Ft==="open"&&Wt>.6&&!Ee.told&&(Ee.told=!0,ct.wake=6),Ft==="go"&&(Ee.told=!1),R.set(l(r.run)+r.o,1.6,a(r.run)),Ue.forEach((Nt,pn)=>{let ln=pn?Lt:It;Nt.v+=((ln-Nt.open)*190-Nt.v*22)*_e,Nt.open+=Nt.v*_e,Nt.lid.rotation.x=wo(Ie,-.72,So(Nt.open,0,1.1));let Mt=R.x-(gt+Nt.g.position.x),ti=R.y-6.7,gi=R.z-(Ct-4.6),Yn=So(Dv(Mt,gi),-.45,.45),Si=So(-Dv(ti,Nv(Mt,gi)),-.2,.26),Fn=Kr(6,_e);Nt.ball.rotation.y+=(Yn-Nt.ball.rotation.y)*Fn,Nt.ball.rotation.x+=(Si-Nt.ball.rotation.x)*Fn});for(let Nt=0;Nt<3;Nt++){let pn=(Ze/5.4+Nt/3)%1,ln=jr(pn*5)*jr((1-pn)*4)*(1-Ee.wake)*(.8+1.7*pn);L(me,Nt,gt+8.6+3.2*pn+.7*ai(pn*9+Nt),9.4+9*pn,Ct-3+2*pn,ln,0,.25*ai(Ze+Nt),.22*ai(Ze*1.4+Nt*2))}me.instanceMatrix.needsUpdate=!0}let ie=bt({backdrop:!0,up:!0,round:!0,lump:.07,freq:.3,haze:0,glow:.13}),ct={wake:0,next:9,flick:0},Z=new Rt;b.add(Z);let We=["moonCat","moonShut","moonOpen","moonTail"].map(_e=>{let Ze=d(_e,ie,Z);return Ze.renderOrder=-9.5,Ze}),[,lt,ut,St]=We;St.position.set(2.7,-4,-.6);let wt=[.05,.088,4.9],en=[-1.925,.034,3.3];Z.rotation.order="YXZ";function nt(_e,Ze){Z.visible=Et.uStorm.value<.3&&!Et.uMist.value,Et.uMoon.value=Z.visible?1:0;let[ke,tt,gt]=r.mode==="title"?en:wt;R.set(ai(ke)*bo(tt),ai(tt),-bo(ke)*bo(tt)),Et.uSunDir.value.copy(R),Z.position.copy(g.position).addScaledVector(R,300),Z.rotation.set(tt,-ke,0),Z.scale.setScalar(gt),ct.wake=Xs(0,ct.wake-_e),(ct.next-=_e)<0&&(ct.next=13+$i()*10,ct.wake=Xs(ct.wake,1.8));let Ct=ct.wake>0;ct.flick+=((Ct?1:0)-ct.flick)*Kr(4,_e),ut.visible=Ct,lt.visible=!Ct,St.rotation.z=.16*ct.flick*ai(Ze*2.6)}let tn=24,Ut=3.4,Tt=w(Xt(e.crumbFar),bt({lump:.4,freq:.6,round:!0,glow:.62,tint:[1,.8,.3]}),tn);function dn(_e){if(Tt.visible=Et.uWet.value===0,!Tt.visible)return;let Ze=Math.ceil((r.s-(r.mode==="title"||r.back?72:8))/Ut);for(let ke=0;ke<tn;ke++){let tt=Ze+((ke-Ze)%tn+tn)%tn,gt=(tt%141+141)%141,Ct=tt*Ut,Wt=_e*(.5+.3*k(gt,3))+gt,Ft=xn(Ct)+(gt%2?1:-1)*(6.4+5*k(gt,1))+1.3*ai(Wt),Lt=jr((Ns(Ct-r.s)<72?72-Ns(Ct-r.s):0)/14)*jr((Nv(Ft-g.position.x,-Ct-g.position.z)-4)/4);L(Tt,ke,Ft,1.2+2.6*k(gt,2)+.6*ai(Wt*1.7),-Ct+1.2*bo(Wt*.9),(.2+.09*ai(_e*2.2+gt*2))*Lt)}Tt.instanceMatrix.needsUpdate=!0}function bn(){if(!h()||r.stage!=="go"||!P()||r.tall)return null;let _e=Xs(r.speed,4);if(ue&&!ue.how&&!ue.jump&&!x.has(ue.q)&&pe.visible){let Ze=(ue.q.at-r.run)/_e;if(Ze<1.7&&Ze>.08&&ue.q.side*r.o>-2.4)return{kind:"jump",tb:Ze}}if(F&&!F.how&&!F.held&&!x.has(F.q)&&F.n>2)return{kind:"hold"};if(j&&!j.how&&!j.five&&!x.has(j.g)){let Ze=r.run-j.g.at,ke=-Ze/_e;if(ke<2.2&&ke>.1&&j.g.dir*r.o>j.o+2.3)return{kind:"five"}}return null}function jt(){let _e=bn();return _e?(o.count("fed"),_e.kind==="jump"?(ue.jump=!0,o.leap(Xs(0,_e.tb-.45)),"jump"):_e.kind==="hold"?(F.held=!0,Oa(),"hold"):(j.five=!0,x.add(j.g),Oh(),"five")):!1}return{root:b,step(_e,Ze){J(_e),ae(_e,Ze),Je(_e,Ze),ze(_e,Ze),Te(_e,Ze),nt(_e,Ze),dn(Ze),$(_e)},fresh(){j=ue=F=null,ye.t=9,vt.visible=!1;for(let _e of V)_e.t=9;for(let _e of Ue)_e.open=_e.v=0;Ee.wake=0,ct.wake=0,z.swell=z.wind=0,b.visible=r.place===2,r.place!==2&&(Et.uHeave.value.set(0,0,0,0),Et.uSunDir.value.copy(gl),Et.uMoon.value=0)},solids(_e){if(j)for(let Ze of[se,Se])Ze.up>.3&&_e(Ze.g.position.x,Ze.g.position.z,Ze===se?1.28:.72,Ze.g.position.y,Ze.g.position.y+5.6*Ze.size,Le,Ze,!0);if(u.visible&&kl-r.run<40)for(let Ze of[-5,-2.5,0,2.5,5])_e(l(kl-1.3)+Ze,a(kl-1.3),2.2,0,3.2,null,null,!0)},whip(_e){if(!ue||ue.how&&Ns(ue.phi)>.98)return null;for(let Ze=1;Ze<de;Ze++){let ke=$e[Ze-1],tt=$e[Ze];if((ke.x-_e)*(tt.x-_e)>0)continue;let gt=(_e-ke.x)/(tt.x-ke.x||1);return{z:wo(ke.z,tt.z,gt),y:wo(ke.y,tt.y,gt)}}return null},shift(_e){for(let Ze of V)Ze.z+=_e;ye.z+=_e},meal:bn,press:jt,get five(){let _e=bn();return _e&&_e.kind==="five"||j&&j.five&&r.run-j.g.at<.8?-j.g.dir:0},get holding(){return!!F&&F.held&&!F.how},drift(_e){return bl.forEach(Ze=>{let ke=Ze.at-r.run;ke<36&&ke>-5&&(_e=Ze.dir*1.5)}),wl.forEach(Ze=>{let ke=Ze.at-r.run;ke<32&&ke>-4&&(_e=Ze.side*1.2)}),bh.forEach(Ze=>{let ke=Ze.at-r.run;ke<30&&ke>-4&&(_e=0)}),_e},coinAt(_e){let Ze=bl.find(tt=>_e>tt.at-28&&_e<tt.at+10);if(Ze)return Ze.dir*3.6;let ke=wl.find(tt=>_e>tt.at-28&&_e<tt.at+9);return ke?-ke.side*3.6:0},showAll(_e){for(let Ze of b.children)Ze.visible=_e;_e&&(b.visible=ut.visible=lt.visible=!0)},test:{get walk(){return j},get lash(){return ue},get blow(){return F},face:Ee,moon:ct,mum:se,kid:Se,tail:pe,head:u,eyes:Ue,cat:Z,lungs:z,leaves:V,puff:B,hat:vt}}}var{min:vs,max:nr,abs:hn,sin:on,cos:Gi,exp:Wa,floor:su,atan2:Ba,PI:mi,random:pi,hypot:r1}=Math,Ha=2*mi,P3=fn*2+xr,wr=(n,e,t)=>n<e?e:n>t?t:n,o1=(n,e,t)=>n+(e-n)*t,Va=(n,e)=>1-Wa(-n*e),na=n=>(n=wr(n,0,1),n*n*(3-2*n)),ru=(n=0,e=0,t=0)=>new he(n,e,t),Fv=1.12;function Ov({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:l,Z:a,seen:c,camera:g,onward:m,met:h}){let x=new Rt;n.add(x),x.visible=!1;let b=bt({lump:.42,freq:.55,round:!0}),A=bt({lump:.45,freq:.3,round:!0,snowy:!0,stiff:!0}),f=bt({lump:.5,freq:.13,round:!0,snowy:!0,stiff:!0}),d=bt({lump:.5,freq:.24,round:!0,snowy:!0,stiff:!0,baked:!0}),y=bt({lump:.5,freq:.62,glow:.1,baked:!0,stiff:!0}),w=(X,le,te=x)=>{let at=new _t(typeof X=="string"?Xt(e[X]):X,le);return typeof X=="string"&&(at.name=X),at.frustumCulled=!1,te.add(at),at},_=[],T=X=>(X.geometry.boundingSphere.radius+=18,_.push(X),X),S=(X=x)=>{let le=new Rt;return X.add(le),le},p=new Mi(1,1);p.rotateX(-mi/2);let E=(X,le,te)=>{let at=new Xi(typeof X=="string"?Xt(e[X]):X,le,te);return at.frustumCulled=!1,at.instanceMatrix.setUsage(hl),x.add(at),at},D=Object.keys(pl),R=Math.max(4,Math.ceil(D.length/4)),P=(X,le=1)=>{let te=pl[X]*le,at=12,oe=new Mi(te*2,te*2,at,at),Qe=D.indexOf(X),dt=oe.attributes.uv;oe.rotateX(-mi/2);for(let cn=0;cn<dt.count;cn++)dt.setXY(cn,(Qe%4+dt.getX(cn))/4,(R-1-su(Qe/4)+dt.getY(cn))/R);let He=w(oe,ei(i,.6));return He.position.y=.06,He.renderOrder=-4,He},k=new Tn,L=new Kn,I=new ts(0,0,0,"YXZ"),O=ru(),V=ru(),v=ru(),$=()=>r.mode==="collect",z=(X,le)=>{let te=on(X*91.7+le*47.3)*9301.7;return te-su(te)},F=(X,le,te,at,oe,Qe,dt=Qe,He=Qe,cn=0,nn=0,mn=0)=>X.setMatrixAt(le,k.compose(V.set(te,at,oe),L.setFromEuler(I.set(cn,nn,mn)),O.set(Qe,dt,He))),J=X=>X.lane&&xt.on?ml(X.at,X.lane):l(X.at),K=X=>!X.lane||X.lane===xt.lane,q=()=>r.mode!=="title",G=()=>r.tall&&r.car!=="dino",ne=(X,le)=>{let te=X.filter(K);return r.back?te.findLast(at=>at.at<r.run+le):te.find(at=>r.run<at.at+le)},se=X=>X.reduce((le,te)=>!le||hn(te.at-r.run)<hn(le.at-r.run)?te:le,null),Se=()=>nr(r.speed,4),j=X=>q()&&hn(X-r.run)<c(),qe=60,Ke=E("woolTuft",b,qe),et=Array.from({length:qe},()=>({t:9,life:1}));function Ht(X,le,te,at,oe,Qe,dt=0){for(let He of et){if(!X)break;if(He.t<He.life)continue;X--;let cn=pi()*Ha;Object.assign(He,{t:0,life:1.3+pi()*1,x:le+(pi()-.5)*oe,y:te+(pi()-.5)*oe*.5,z:at+(pi()-.5)*oe,vx:Gi(cn)*Qe,vy:Qe*(.3+pi()*.7),vz:on(cn)*Qe+dt,r:pi()*6,w:(pi()-.5)*7,k:.5+pi()*.55})}}function ae(X){let le=0;for(let te of et)te.t+=X,!(te.t>=te.life)&&(te.vy-=5*X,te.vx*=Wa(-.9*X),te.x+=te.vx*X,te.y=nr(.15,te.y+te.vy*X),te.z+=te.vz*X,te.r+=te.w*X,F(Ke,le++,te.x,te.y,te.z,te.k*vs(1,te.t*8,(te.life-te.t)*4,nr(0,r1(te.x-g.position.x,te.z-g.position.z)-1.5)/4),void 0,void 0,te.r,te.r*.7,te.r*.4));Ke.count=le,Ke.visible=le>0,Ke.instanceMatrix.needsUpdate=!0}let Le=[["sheepFine",10],["sheep",22],["sheepFar",26],["sheepDot",26]].map(([X,le])=>Object.assign(E(X,b,le),{name:"sheep"})),$e=E(p,ei(t,.62),60),Pe=[0,0,0,0],pe=0;$e.renderOrder=-3;let de=(X,le,te,at,{pitch:oe=0,k:Qe=1,squash:dt=0,fine:He=!1,top:cn=0}={})=>{let nn=r1(X-g.position.x,te-g.position.z),mn=He?0:nn<36?1:nn<105?2:3,zt=Le[mn];if(Pe[mn]<zt.instanceMatrix.count&&F(zt,Pe[mn]++,X,le,te,Qe*(1+dt*.5),Qe*(1-dt),Qe*(1+dt*.5),oe,at),cn||pe>=60||nn>170)return;let qt=nr(0,le)/Rn[1]*.7,An=(2.5+le*.12)*Qe;F($e,pe++,X-Rn[0]*qt,.05,te-Rn[2]*qt,An,1,An)},Ve=19,ve={said:0,next:0,moo:8};function ue(X,le){ve.next-=X,ve.moo-=X,ve.moo<0&&q()&&(ve.moo=14+pi()*14,Ll(.9+pi()*.25,.35+pi()*.3));let te=q()?r.run:r.s,at=q()&&!r.back?24:150,oe=Math.ceil((te-(r.back?280:at))/Ve),Qe=su((te+(r.back?24:q()?285:60))/Ve);for(let dt=oe;dt<=Qe&&dt<oe+24;dt++){let He=dt*Ve+6*z(dt,1),cn=xt.on?Qn(He):0,nn=cn?dt%2?1:-1:0,mn=nn&&cn<26?nn:z(dt,2)<.5?-1:1,zt=nn*cn+mn*(10.3+.7*z(dt,3));if(z(dt,5)<.22||P0(He,zt)||q()&&He>P3-20)continue;let qt=hi(He)+zt,An=q()?a(He):-He,Nn=He-te,In=hn(Nn)<24&&(!nn||nn===xt.lane||!xt.lane),ni=In?na((24-hn(Nn))/8):0,On=le*8.5+dt*2,Jn=hn(on(On))*ni*.95,as=Ba(-(l(r.run)+r.o-qt),-(-r.s-An)),or=z(dt,4)*Ha;de(qt,Jn,An,or+Ba(on(as-or),Gi(as-or))*ni,{k:1.08,pitch:.16*Gi(On)*ni,squash:.1*ni*(hn(on(On))<.25?1:-.4)}),In&&ve.said!==dt&&ve.next<0&&Nn<16&&q()&&(ve.said=dt,ve.next=6+pi()*6,er(.9+.35*z(dt,6),.5))}}let De=T(w("welcome",A)),Je=P("welcome"),B=T(w("signpost",A)),ot=P("signpost",1.25);B.scale.setScalar(1.25);function yt(X){if(De.visible=Je.visible=j(Jr),De.visible){let le=hi(Jr),te=a(Jr),at=na((26-hn(Jr-r.run))/10);De.position.set(le,0,te),Je.position.set(le,.06,te),[[-4.6,.5],[5.2,-.4]].forEach(([oe,Qe],dt)=>{let He=X*8+dt*1.7;de(le+oe,11.46+hn(on(He))*.6*at,te,mi+Qe,{k:.95,pitch:.12*Gi(He)*at,top:1})})}B.visible=ot.visible=j(Ml),B.visible&&(B.position.set(hi(Ml),0,a(Ml)),ot.position.set(hi(Ml),.06,a(Ml)))}let vt=["shed","shedFar","shedDot"].map(X=>{let le=T(w(X,A));return le.scale.setScalar(Fv),le}),ye=P("shed",Fv),ze={cut:!1,done:!1};function Ee(X){let le=us-r.run,te=j(us),at=hn(le)<62?0:hn(le)<150?1:2;vt.forEach((oe,Qe)=>{oe.visible=te&&Qe===at,oe.position.set(hi(us),0,a(us))}),ye.visible=te,ye.position.set(hi(us),.06,a(us)),!(!te||!m())&&(!ze.cut&&le<11&&le>0&&(ze.cut=!0,Jg()),ze.cut&&!ze.done&&le>-8&&pi()<X*26&&Ht(1,l(r.run)+r.o+(pi()-.5)*3,1.2+pi()*2.4,a(r.run+2),1,2.4),!ze.done&&le<.5&&le>-20&&(ze.done=!0,G()||(o.wool(!0),o.party(1.5),o.count("woolly")),Ht(24,l(r.run)+r.o,2,a(r.run),2.6,4.4,-r.speed*.6),er(.75,1)))}let u=8,U=1.15,C=null,ee=0;function Ie(X,le){let te=q()?ne(El,26)||se(El):null;if(!te||!xt.on||hn(te.at-r.run)>c()){C=null;return}(!C||C.q!==te)&&(C={q:te,how:null,wait:0,said:!1,crew:Array.from({length:u},(He,cn)=>({i:cn,run:te.at-11+cn*3.1,o:-10.6-2.4*z(cn,1),y:0,t:-1,done:!1,yaw:0,paid:!1}))});let at=K(te)&&xt.lane&&m()&&!h.has(te),oe=te.at-r.run;at&&oe<74&&!C.said&&(C.said=!0,er(.8,.9),er(1.1,.7,.25)),at&&!C.how&&(!$()&&oe<30?Ne():r.speed<1.2&&oe<22&&(C.wait+=X,C.wait>3.2&&(C.how="shoo",h.add(te),Bh(),o.count("shoo")))),C.how==="leap"&&oe<-16&&h.add(te),at&&(o.mateHead(v),C.top=vs(C.top??9,v.y));let Qe=r.tall?7.6:wr(((C.top??3)+1.3)/.88,5,7.6),dt=vs(-6.3,r.o-5.2);for(let He of C.crew){let cn=J(te)-hi(te.at),nn=()=>hi(He.run)+te.lane*Qn(He.run)+He.o,mn=a(He.run),zt=He.o,qt=5.2,An=0,Nn=0,In=mi/2*.2*(He.i%3-1),ni=0;if(He.t>=0){He.t+=X/U;let On=vs(1,He.t);On<.62&&(He.mid+=wr(r.o-He.mid,-8*X,8*X),He.to=2*He.mid-He.from),He.o=o1(He.from,He.to,On),He.y=Qe*4*On*(1-On),An=.75*(.5-On),In=-mi/2,Nn=-.1,!He.paid&&On>.5&&(He.paid=!0,He.i%2&&o.treat(v.set(nn(),He.y,mn),1)),On>=1&&(He.t=-1,He.y=0,He.done=!0,He.land=0,os())}else{if(C.how==="leap"&&!He.done){zt=dt,qt=13;let Jn=at&&He.run-r.run<Se()*U*.5+3.6&&He.run>r.run-3;Jn&&r.o-He.o<4.4?He.done=He.stay=!0:Jn&&(He.t=0,He.from=He.o,He.mid=r.o,He.to=2*r.o-He.o,Ul(),er(.9+He.i*.07,.6),o.count("leaps"))}else C.how==="shoo"?(zt=9.2+2*z(He.i,2),qt=6):He.stay?(zt=vs(He.o,dt-.4),qt=13):He.done?(zt=nr(He.o,8.4+2*z(He.i,2)),qt=3):at&&oe<66&&(zt=(He.i%3-1)*2.7+.8*z(He.i,3));let On=wr((zt-He.o)*6,-qt,qt);He.o+=On*X,ni=vs(1,hn(On)/2),ni>.2?In=On>0?-mi/2:mi/2:He.done?In=-mi/2+1.2*z(He.i,4):In=mi+.5*on(He.i*2),He.y=hn(on(le*11+He.i))*.42*ni,An=.1*on(le*11+He.i)*ni,He.land=(He.land??9)+X,He.land<.5&&(Nn=.22*Wa(-He.land*8)*Gi(He.land*24))}{let On=He.run-r.run,Jn=He.o-r.o;if(te.lane===xt.lane&&On>-r.reach[1]-.6&&On<r.reach[0]+.8&&He.y<(C.top??3)+.5&&hn(Jn)<1.95){let as=(Jn<0?-1.95:1.95)-Jn;He.o+=as,He.t>=0&&(He.from+=as,He.to+=as,He.mid+=as)}}He.yaw+=Ba(on(In-He.yaw),Gi(In-He.yaw))*Va(12,X),de(nn(),He.y,mn,He.yaw,{pitch:An,squash:Nn,fine:He.t>=0||hn(He.run-r.run)<9&&C.how==="leap",k:1.12})}}let ge=X=>{X.t>=0||(X.land=0),er(1.2,.5)},Ne=()=>{C.how="leap",Gg(),o.party(.9),o.count("whistle")},Ue=[0,1,2].map(X=>{let le=S(),te=S(le),at=X>1,oe=w(p,ei(t,.66));if(le.rotation.order="YXZ",oe.renderOrder=-3,at){te.position.y=.86;let He=S(te);return He.position.y=-.86,w("wombat",b,He),{g:le,body:te,sh:oe,wom:at,q:null,step:0,feet:[[-.36,-.52],[.36,-.52],[-.4,.72],[.4,.72]].map(([cn,nn])=>{let mn=w("wombatLeg",b,He);return mn.position.set(cn,.5,nn),mn})}}let Qe=w("rooLegs",b,te),dt=w("rooTail",b,te);return w("rooBody",b,te),Qe.position.set(0,1.1,.18),dt.position.set(0,.95,.62),{g:le,body:te,legs:Qe,tail:dt,sh:oe,wom:at,q:null}}),me=.56,Te=[],ie=(X,le)=>{X.how==="over"||X.how==="away"||(X.how="over",X.hop=.02,X.dir=X.g.position.x<le?-1:1)},ct=()=>{Te=gv.filter(()=>pi()<.38).map(X=>({...X,side:pi()<.5?-1:1,early:1.75+pi()*.75,stops:pi()<.4})).concat(xv.filter(()=>pi()<.5).map(X=>({...X,wom:!0,side:pi()<.5?-1:1,early:2.5+pi()*.8,stops:pi()<.4})))};function Z(X,le){let te=(oe,Qe)=>q()?Te.filter(dt=>!!dt.wom===oe&&xt.on&&hn(dt.at-r.run)<c()&&(dt.at>r.run-40||r.back)).sort((dt,He)=>hn(dt.at-r.run)-hn(He.at-r.run)).slice(0,Qe):[],at=[...te(!1,2),...te(!0,1)];for(let oe of Ue)if(!at.includes(oe.q)){let Qe=at.find(dt=>!!dt.wom===oe.wom&&!Ue.some(He=>He.q===dt));oe.q=null,Qe&&Object.assign(oe,{q:Qe,dir:0,stopped:!1,o:Qe.side*11.4,y:0,k:0,how:null,wait:0,yaw:-Qe.side*.6,hop:0,land:9,calm:0})}for(let oe of Ue){if(oe.g.visible=oe.sh.visible=!!oe.q,!oe.q)continue;let Qe=oe.q,dt=Qe.at-r.run,He=dt/Se(),cn=K(Qe)&&m()&&!h.has(Qe)&&(Qe.lane?!!xt.lane:!0),nn=0,mn=.95,zt=-Qe.side*.6+.3*on(le*.7);cn&&!oe.how&&He<Qe.early&&dt>3&&(oe.how="go",oe.wom?X0():ys()),cn&&oe.how==="go"&&Qe.stops&&!oe.stopped&&hn(oe.o)<1.4&&oe.hop===0&&dt>2&&(oe.stopped=!0,oe.how="stare"),oe.how==="stare"&&(oe.wait+=X,(oe.wait>1.5||dt<-4)&&(oe.how="go")),oe.how&&(oe.calm-=X,dt<-10&&h.add(Qe)),oe.wom?oe.how==="go"?nn=4.3:oe.how==="away"?nn=6.2:oe.how==="over"&&(nn=7.4,mn=.8):oe.how==="go"?nn=6.4:oe.how==="away"?(nn=8.6,mn=1.7):oe.how==="over"&&(nn=9.5,mn=4.2);let qt=oe.dir||-Qe.side,An=oe.o*qt>13.5;if(oe.wom&&nn&&!An&&oe.how!=="over"){oe.o+=qt*nn*X,oe.y=0,zt=qt>0?-mi/2:mi/2;let kr=su(oe.step*2);oe.step+=X*nn*.62,su(oe.step*2)!==kr&&hn(dt)<40&&Zg(su(oe.step*2)%2)}else if(nn&&!An){let kr=oe.how==="over"?.95:oe.how==="away"?.72:me;oe.hop+=X/kr,oe.o+=qt*nn*X,oe.y=mn*4*oe.hop*(1-oe.hop),zt=qt>0?-mi/2:mi/2,oe.hop>=1&&(oe.hop=0,oe.y=0,oe.land=0,hn(dt)<40&&!oe.wom&&Ul(),oe.how!=="go"&&(oe.how="away"))}else oe.hop>0?(oe.hop=vs(1,oe.hop+X/me),oe.y=mn*4*oe.hop*(1-oe.hop),oe.hop>=1&&(oe.hop=0,oe.land=0)):(oe.y=0,oe.how==="stare"?zt=mi:An&&(zt=qt>0?-2.4:2.4));let Nn=oe.o-r.o;cn&&oe.how&&oe.how!=="away"&&oe.how!=="over"&&!r.tall&&oe.y<2&&dt>.5&&dt<4.4&&hn(Nn)<1.95?(h.add(Qe),oe.how="over",oe.hop=.02,oe.dir=Nn<0?-1:1,o.bump(),o.spill(),oe.wom&&X0(1.25),_r(.4),o.count(oe.wom?"wombat":"roo")):cn&&oe.how&&dt<.4&&(h.add(Qe),o.count(oe.wom?"wombatPast":"rooPast")),oe.land+=X,oe.yaw+=Ba(on(zt-oe.yaw),Gi(zt-oe.yaw))*Va(10,X);let In=oe.hop,ni=In>0?on(In*mi):0,On=.16*Wa(-oe.land*7)*Gi(oe.land*22),Jn=J(Qe)+oe.o,as=a(Qe.at);if(oe.g.position.set(Jn,oe.y,as),oe.g.rotation.y=oe.yaw,oe.g.scale.set(1+On*.5,1-On,1+On*.5),oe.wom){let kr=oe.how==="over"||!nn||An?0:1,rt=oe.how==="over";oe.body.rotation.set(rt?-2*mi*In*In*(3-2*In):0,0,kr*.085*on(oe.step*2*mi)),oe.body.position.y=.86+kr*.05*hn(on(oe.step*2*mi)),oe.feet.forEach((tc,nc)=>{let Ro=(oe.step+(nc===0||nc===3?0:.5))*2*mi;tc.rotation.x=rt?nc<2?1.1:-1.1:kr*.62*on(Ro),tc.position.y=.5+kr*.1*nr(0,Gi(Ro))});let ec=oe.y/Rn[1]*.7;oe.sh.position.set(Jn-Rn[0]*ec,.06,as-Rn[2]*ec),oe.sh.scale.set(2.3,1,2.3);continue}oe.body.rotation.x=-.42*ni+.03*on(le*1.7),oe.legs.rotation.x=In>0?(In<.6?-1*on(In/.6*mi*.5):o1(-1,.45,(In-.6)/.4))+.42*ni:0,oe.tail.rotation.x=In>0?-.45*ni+.42*ni:0;let or=oe.y/Rn[1]*.7;oe.sh.position.set(Jn-Rn[0]*or,.06,as-Rn[2]*or),oe.sh.scale.set(2.9+oe.y*.2,1,2.9+oe.y*.2)}}let We=()=>xt.lane||1,lt=[],ut=["bale","baleFar"].map(X=>{let le=Xt(e[X]);return le.computeBoundingBox(),lt.push(le.boundingBox.max.y),E(le,A,3)}),St=[0,1,2].map(X=>({k:X*.37,n:X,land:9})),wt=!1;function en(X,le){let te=j($o)&&xt.on,at=$o-r.run,oe=hn(at)>60?1:0;ut.forEach((Qe,dt)=>{Qe.visible=te&&dt===oe}),te&&(St.forEach((Qe,dt)=>{let He=$o+(dt-1)*3.9,cn=We()*(Qn(He)+8.5),nn=hi(He)+cn,mn=a(He),zt=2.6+.7*z(Qe.n,2);Qe.k+=X/(.92+.1*zt),Qe.land+=X,Qe.k>=1&&(Qe.k-=1,Qe.n++,Qe.land=0,hn(at)<26&&!dt&&ys());let qt=Wa(-Qe.land*7),An=lt[0]*(1-.26*qt*Gi(Qe.land*16))-.06+zt*4*Qe.k*(1-Qe.k),Nn=Qe.n%2?Ha*na((Qe.k-.12)/.76):0,In=We()*.9+.7*on(Qe.n*2.1+dt),ni=.95;F(ut[oe],dt,nn,0,mn,1.05*(1+.1*qt),1-.26*qt*Gi(Qe.land*16),1.05*(1+.1*qt),0,.5+dt*.4);let On=Nn+.1*on(Qe.k*Ha),Jn=ni*on(On);de(nn-Jn*on(In),An+ni-ni*Gi(On),mn-Jn*Gi(In),In,{pitch:On,squash:Qe.land<.4?.22*qt*Gi(Qe.land*22):0,k:1}),F($e,pe++,nn,.05,mn,3.1,1,3.1)}),ut[oe].instanceMatrix.needsUpdate=!0,!wt&&m()&&at<3&&(wt=!0,o.treat(v.set(J({at:$o,lane:xt.lane})+We()*8,4.5,a($o)),2),o.party(1.1),er(1.15,.8),_r(.3),o.count("bales")))}let nt=S(),tn=["cow","cowFar","cowDot"].map(X=>w(X,b,nt)),Ut=[[0,.1,0],[.12,1.3,2.4],[-.1,.8,4.4]].flatMap(([X,le,te],at)=>["balloons","bunchFar"].map(oe=>{let Qe=w(oe,b,nt);return Qe.position.set(X,2.2,le-.5),Qe.scale.setScalar(1.75),Qe.rotation.y=te,Qe.i=at,Qe.far=oe==="bunchFar",Qe})),Tt=0;nt.rotation.order="YXZ";function dn(X){let le=Gc-r.run;if(!(nt.visible=j(Gc)&&xt.on&&!!xt.lane))return;let at=hi(Gc)+xt.lane*Qn(Gc)-7.4-wr(le,-40,110)*.1+.9*on(X*.37),oe=5.6+.6*on(X*.8),Qe=a(Gc),dt=hn(le)<26?0:hn(le)<80?1:2;tn.forEach((He,cn)=>{He.visible=cn===dt}),nt.position.set(at,oe,Qe),nt.rotation.set(.1*on(X*.9),-1.15+.25*on(X*.31),.13*on(X*.7));for(let He of Ut)He.visible=He.far===hn(le)>34,He.rotation.z=.06*on(X*1.3+He.i*2)-.08*on(X*.7);F($e,pe++,at-Rn[0]*4,.05,Qe-Rn[2]*4,4.6,1,4.6),m()&&le<48&&Tt<1&&(Tt=1,Ll(.85,.8)),m()&&le<5&&Tt<2&&(Tt=2,Ll(1.2,.9),o.treat(v.set(at,oe+.6,Qe),3),o.party(1.1),o.count("daisy"))}let bn=S(),jt=["","Far"],_e=jt.map(X=>w("tractor"+X,b,bn)),Ze=S(bn),ke=jt.map(X=>w("cart"+X,b,Ze)),tt=S(bn),gt=jt.map(X=>w("farmer"+X,b,tt)),Ct=1.28;bn.rotation.order="YXZ",Ze.position.set(0,0,Ct);for(let X of ke)X.position.z=-Ct;tt.position.set(0,.98,.62);let Wt=[[-.8,.8,.52,1.54],[.8,.8,.52,1.54],[-.66,.42,-1.32,.8],[.66,.42,-1.32,.8]].map(([X,le,te,at])=>{let oe=w("wheel",b,bn);return oe.position.set(X,le,te),oe.scale.setScalar(at),oe.k=at,oe}).concat([-.9,.9].map(X=>{let le=w("wheel",b,Ze);return le.position.set(X,.46,2.45-Ct),le.scale.setScalar(.88),le.k=.88,le})),Ft={run:La.from,v:0,next:0,left:7,rear:9,beat:0,roll:0,met:!1,bye:!1};function Lt(X,le){let te=Ft,at=te.run-r.run;if(!(bn.visible=j(te.run)&&xt.on&&!!xt.lane))return;let Qe=m()&&r.stage==="go"&&at<34&&at>-6&&te.run<La.to-.3,dt=Qe?wr(r.speed+(9.5-at)*.9,at>14?3.5:0,19):0;dt=vs(dt,(La.to-te.run)*1.3),te.v+=(dt-te.v)*Va(dt>te.v?2.2:4,X),te.run+=nr(0,te.v)*X,te.rear+=X;let He=Nn=>hi(Nn)+xt.lane*(Qn(Nn)+La.off+.35*on(Nn*.16)),cn=He(te.run),nn=Ba(-(He(te.run+1.5)-He(te.run-1.5)),3),mn=vs(1,te.v/9),zt=te.rear<1.3?.42*on(vs(1,te.rear/1.3)*mi):0,qt=hn(at)<34?0:1,An=hn(on(le*13))*.05*mn+(te.v<1&&hn(at)<30?.12*hn(on(le*6)):0);bn.position.set(cn,.8*(1-Gi(zt))+.03*mn*on(le*29)-.02,a(te.run)),bn.rotation.set(zt,nn,.03*mn*on(le*11)),Ze.rotation.x=-zt+.02*mn*on(le*9),Ze.rotation.y=.5*(Ba(-(He(te.run-1.4)-He(te.run-4.4)),3)-nn),tt.position.y=.98+An,tt.rotation.y=te.v<1&&hn(at)<30?.3*on(le*1.4):0;for(let Nn of[_e,ke,gt])Nn.forEach((In,ni)=>{In.visible=ni===qt});te.roll-=te.v*X;for(let Nn of Wt)Nn.visible=!qt,Nn.rotation.x=te.roll/(.52*Nn.k);for(let[Nn,In]of[[0,4],[2.5,3.2]])F($e,pe++,cn-Rn[0]*.6+on(nn)*Nn,.05,a(te.run)-Rn[2]*.6+Gi(nn)*Nn,In,1,In*1.1);te.v>1&&hn(at)<45&&(te.beat+=X*(5+te.v*.35),te.beat>=1&&(te.beat-=1,te.n=(te.n||0)+1,zg(te.n),te.n%4===0&&o.puffs(v.set(cn,0,a(te.run)+1),1))),Qe&&(!te.met&&at<20&&(te.met=!0,B0(),er(1.1,.7,.5),o.count("tractor")),te.met&&!$()&&te.rear>9&&te.run>(La.from+La.to)/2&&!te.tooted&&It(),(te.next-=X)<0&&at<15&&te.left>0&&te.v>3&&(te.left--,te.next=.95,o.treat(v.set(cn+on(nn)*2.4,1.7,a(te.run)+2.4),1),tu(),o.count("spill2")))}let It=()=>{Ft.tooted=!0,Ft.rear=0,B0(),er(1.3,.8,.4),o.party(1.2),o.treat(v.set(l(Ft.run),2.6,a(Ft.run)),2),o.count("wheelie")},Sn=()=>Ue.find(X=>X.q&&K(X.q)&&m()&&!h.has(X.q)&&(X.how==="go"||X.how==="stare")&&X.q.at-r.run>3&&(X.q.at-r.run)/Se()<1.9&&hn(X.o)<6),Nt=S(),pn=["bigBody","bigBodyFar"].map(X=>w(X,f,Nt)),ln=S(Nt),Mt=[w("bigHead",f,ln),w("bigEyes",b,ln),w("bigLids",f,ln),w("bigHeadFar",f,ln)],ti=w("bigTail",f,Nt),gi=P("bigBody");ln.position.set(-10.8,14.6,1.6),ti.position.set(9,14,0),ln.rotation.order="YXZ";let Yn={shake:9,said:!1,tickle:!1};function Si(X,le){let te=Fi.at-r.run,at=xt.on&&j(Fi.at);if(Nt.visible=gi.visible=at,!at)return;let oe=J(Fi),Qe=a(Fi.at),dt=K(Fi)&&xt.lane&&m()&&!h.has(Fi),He=na((26-hn(te))/14)*(xt.lane===1?1:0);Yn.shake+=X;let cn=Wa(-Yn.shake*1.4)*on(Yn.shake*17);Nt.position.set(oe,0,Qe),Nt.rotation.z=.022*cn,Nt.scale.set(1,1+.008*on(le*1.2)+.02*cn,1),gi.position.set(oe,.06,Qe),pn.forEach((ni,On)=>{ni.visible=hn(te)>95==!!On}),Mt[0].visible=hn(te)<=95,Mt[3].visible=!Mt[0].visible,dt&&te<62&&!Yn.said&&(Yn.said=!0,er(.42,1)),o.mateHead(v);let nn=v.x-(oe-10.8),mn=v.y-14.6,zt=v.z-(Qe+1.6),qt=wr(Ba(nn,hn(zt)+6),-.85,1),An=wr(-Ba(mn,r1(nn,zt)),-.2,.62),Nn=Va(3.5,X);ln.rotation.y+=((te>-4?qt:.2)-ln.rotation.y)*Nn,ln.rotation.x+=((te>-4?An*o1(.5,1,He):0)-ln.rotation.x)*Nn,ln.rotation.z=.05*on(le*1.1)+.05*cn;let In=on(le*.8)>.985||Yn.shake<.9;if(Mt[1].visible=!In,Mt[2].visible=In,ti.rotation.z=(.1+.32*Wa(-Yn.shake*.6))*on(le*(Yn.shake<4?11:3)),dt&&te<.4){h.add(Fi);let ni=Yn.tickle||!$();Yn.shake=ni?0:2,ni?(o.treat(v.set(l(r.run)+r.o,6.6,a(r.run)-1),4),o.party(1.6),_r(),er(.5,1,.35),Ht(14,l(r.run)+r.o,6.6,a(r.run+1),4,1.6,-r.speed*.7),o.count("tickle")):(er(.42,.8),o.count("under"))}}let Fn=14.6,N=15,re=8.75,Fe=.42,Ce=6.4,Ae=w("swing",d),Ye=w("bigRotor",d),Ot=w("dish",d),Be=P("swing"),Pt=w(p,ei(t,.7));Ye.rotation.order="YXZ",Pt.renderOrder=-3;let H=[55,115,180,245,305],fe=E(s.coin,y,H.length),ce={q:null,a:0,t:-1,got:0},Re=ru();function ht(X,le){let te=q()?ne(Pa,60)||se(Pa):null,at=!!te&&xt.on&&hn(te.at-r.run)<c();for(let ni of[Ae,Ye,Ot,Be,Pt,fe])ni.visible=at;if(!at){ce.q=null,r.fly=null;return}ce.q!==te&&(ce={q:te,a:xt.lane?0:1,t:-1,got:0});let oe=J(te),Qe=a(te.at),dt=Pr(te.at,te.lane*Qn(te.at)),He=te.at-r.run,cn=st(te),nn=null;if(ce.t>=0){let ni=ce.a;ce.t+=X;let On=vs(1,ce.t/Ce);for(ce.a=Ha*(On-.85*on(Ha*On)/Ha),ni<.35&&ce.a>=.35&&ea(),ni<mi&&ce.a>=mi&&(Qo(),o.party(1.6));ce.got<H.length&&ce.a>H[ce.got]*mi/180;){let Jn=H[ce.got++]*mi/180;o.treat(v.set(oe,dt+N-(Fn-4.6)*Gi(Jn),Qe-(Fn-4.6)*on(Jn)),1)}On>=1&&(ce.t=-1,ce.a=0,ce.done=!0,h.add(te),os(),o.count("ride"))}else cn?(ce.a+=(.035*on(le*1.4)*na((hn(He)-9)/6)-ce.a)*Va(2.5,X),He<.14&&He>-2&&hn(ce.a)<.05&&(ce.t=0,Nl(),o.party(1.2))):xt.lane!==te.lane?ce.a=(ce.a+X*.45)%Ha:(He<-5.5||He>9||!ce.done)&&(ce.a+=(mi-ce.a)*Va(1.8,X));let mn=ce.a,zt=oe,qt=dt+N-Fn*Gi(mn),An=Qe-Fn*on(mn);Ae.position.set(oe-re,dt,Qe),Ae.rotation.y=mi/2,Ye.position.set(oe-re+6,dt+N,Qe),Ye.rotation.set(0,mi/2,mi+mn),Ot.position.set(zt,qt,An);let Nn=Math.min(1.16,(nr(...r.reach)-.1)/2.5);Ot.scale.set(Nn,1,Nn),Ot.rotation.set(.04*on(le*2.3),mn,.05*on(le*1.7)*(ce.t>=0?1:.3)),Be.position.set(oe-re,.06,Qe);let In=qt-dt-.4;Pt.position.set(zt-Rn[0]*In*.35,.07,An-Rn[2]*In*.35),Pt.scale.set(7.2+In*.05,1,7.2+In*.05),fe.visible=!h.has(te)&&xt.lane===te.lane&&!G(),H.forEach((ni,On)=>{let Jn=ni*mi/180,as=On<ce.got;F(fe,On,oe,dt+N-(Fn-4.6)*Gi(Jn),Qe-(Fn-4.6)*on(Jn),as?0:1.1,void 0,void 0,0,le*2+On)}),fe.instanceMatrix.needsUpdate=!0,K(te)&&xt.lane&&(ce.t>=0||ce.done||cn)&&hn(He)<6&&(nn={y:ce.t>=0?Fn*(1-Gi(mn))+Fe:Fe*na((4.9-hn(He))/1.3),z:ce.t>=0?-Fn*on(mn):0,on:ce.t>=0,flat:ce.t>=0?1:na((4.9-hn(He))/1.3),lean:Re.set(0,1,0).applyQuaternion(Ot.quaternion)}),r.fly=nn}let st=X=>K(X)&&!!xt.lane&&m()&&!G()&&!h.has(X)&&r.stage==="go",pt=S(),At=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([X,le,te])=>{let at=w("curl",bt({lump:.4,freq:.6,round:!0,glow:.16,stiff:!0}),pt);return at.position.set(X,le,0),at.scale.setScalar(te),at}),Oe=w(p,ei(t,.7));Oe.renderOrder=-3,Oe.position.y=.07;let be=w(s.hatBush,b),Yt={t:9},Ge=null,kt=0;function sn(X,le){if(be.visible=Yt.t<2,be.visible){let dt=Yt.t+=X,He=vs(1,dt/1.7);be.position.set(Yt.x+Yt.s*4.5*He,Yt.y+5.5*dt-2.2*dt*dt,Yt.z+(4+9*dt)*dt),be.rotation.set(dt*5,dt*7,dt*3),be.scale.setScalar(vs(1,(2-dt)*4))}let te=o.sky().wind||0,at=q()&&xt.on&&xt.lane?ne(Mg,24):null,oe=at&&hn(at.at-r.run)<100?Ge&&Ge.q===at?Ge:Ge={q:at,big:0,n:0,how:null,held:!1,lock:null,t:0}:Ge=null,Qe=te*(.42+.2*on(le*1.3)+.12*on(le*3.1))-.05*on(le*.9);if(pt.visible=Oe.visible=!1,oe){let dt=(at.at-r.run)/Se();if(m()&&!oe.how&&!h.has(at)){if(dt<3.6&&oe.n<1&&(oe.n=1,oe.big=.55,q0(.5,2.6)),dt<1.6&&oe.n===1&&(oe.n=2,oe.big=1.7,oe.t=0,oe.lock=wr(r.o+r.vo*.15,-6,6),q0(1,2)),oe.n===2&&dt<.02){h.add(at),o.mateHead(v);let cn=hn(r.o-oe.lock)<2.9;o.woolly()&&(o.wool(!1),Ht(46,l(r.run)+r.o,2,a(r.run),3.2,4.6,9),tu(),o.count("fleeced")),oe.how=G()?"pass":oe.held?"held":cn?"blown":"miss",oe.how==="held"?(o.treat(v.setY(v.y+.8),3),o.party(1.2),_r(),o.count("held")):oe.how==="blown"?(r.shock=1.3,o.slow(5.5,.9),vo(),r.hat&&(be.geometry=s[r.hat],Object.assign(Yt,{t:0,x:v.x,y:v.y,z:v.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat"))):o.count("miss")}}else oe.how||(oe.n=0,oe.big=0);if(oe.n===2){oe.t+=X,oe.big=1.7*Wa(-nr(0,oe.t-1.7)*2.2),oe.t<2.2&&pi()<X*14&&Ht(1,l(r.run+20+pi()*20)+(pi()-.5)*22,1+pi()*4,a(r.run+24+pi()*14),1,1.2,26+pi()*10);let cn=oe.how?oe.d0=(oe.d0??0)-X*34:dt*(Se()+22);pt.visible=Oe.visible=cn>-22&&cn<60;let nn=r.run+cn,mn=vs(1,oe.t*5);pt.position.set(l(nn)+oe.lock,1.75+.15*on(le*17),a(nn)),pt.scale.setScalar(1.3*mn),At.forEach((zt,qt)=>{zt.rotation.z=-le*(9+qt*2)+qt}),Oe.position.x=pt.position.x,Oe.position.z=pt.position.z,Oe.scale.set(5*mn,1,3.4*mn),pi()<X*20&&Ht(1,pt.position.x,1.6,pt.position.z,3,2,18)}Qe=nr(Qe,oe.big*(1+.12*on(le*11)))}kt+=(Qe-kt)*Va(Qe>kt?5:2.2,X),Et.uHeave.value.set(0,0,0,kt),o.mills(wr(nr(te*.7,kt*.8),0,1.4)),nu(q()?wr(te*.6+(oe?oe.big*.35:0),0,1):0)}let ui=null;function fi(){let X=yv.find(le=>r.run>le+2&&r.run<le+7);X&&X!==ui&&xt.lane===-1&&m()&&r.stage==="go"&&r.speed>6&&r.y<.05&&(ui=X,o.hop(4.4),ys(),o.party(.7),o.count("hop"))}function Hn(){if(!m()||r.stage!=="go"||!$())return null;if(C&&!C.how&&K(C.q)&&xt.lane&&!h.has(C.q)){let X=C.q.at-r.run;if(X<44&&X>8)return{kind:"whistle"}}if(Ft.met&&!Ft.tooted&&Ft.v>3&&hn(Ft.run-r.run)<16)return{kind:"toot"};if(Sn())return{kind:"horn"};if(!Yn.tickle&&K(Fi)&&xt.lane&&!h.has(Fi)){let X=(Fi.at-r.run)/Se();if(X<1.9&&X>.1)return{kind:"tickle",tb:X}}return Ge&&!Ge.how&&!Ge.held&&Ge.n>0&&!G()&&!h.has(Ge.q)?{kind:"hold"}:null}function Zt(){let X=Hn();if(!X)return!1;if(o.count("fed"),X.kind==="whistle")Ne();else if(X.kind==="toot")Bh(),It();else if(X.kind==="horn"){let le=Sn();h.add(le.q),le.how="over",le.hop=nr(le.hop,.02),le.dir=le.o-r.o<0?-1:1,Bh(),o.party(1),o.treat(v.set(J(le.q)+le.o,2.4,a(le.q.at)),2),o.count("toot")}else X.kind==="tickle"?(Yn.tickle=!0,o.leap(nr(.1,X.tb))):(Ge.held=!0,Oa());return X.kind}let yn=()=>ce.t>=0,$n={on:!1,p:ru(),l:ru()};return{root:x,meal:Hn,press:Zt,lead:ht,step(X,le){Pe.fill(0),pe=0,yt(le),Ee(X),Ie(X,le),Z(X,le),en(X,le),dn(le),Lt(X,le),Si(X,le),sn(X,le),fi(),ue(X,le),ae(X),Le.forEach((te,at)=>{te.count=Pe[at],te.visible=Pe[at]>0,te.instanceMatrix.needsUpdate=!0}),$e.count=pe,$e.visible=pe>0,$e.instanceMatrix.needsUpdate=!0},fresh(){x.visible=r.place===3,C=Ge=ui=null,ct();for(let X of Ue)X.q=null;wt=!1,Tt=0,Ft={run:La.from,v:0,next:0,left:7,rear:9.5,beat:0,roll:0,met:!1},Yn={shake:9,said:!1,tickle:!1},ce={q:null,a:0,t:-1,got:0},ze={cut:!1,done:!1},Yt.t=9,be.visible=!1,kt=0,r.fly=null,o.wool(!1);for(let X of et)X.t=9;r.place===3?Et.uHeave.value.set(0,0,0,0):nu(0)},solids(X){if(C)for(let le of C.crew)X(hi(le.run)+C.q.lane*Qn(le.run)+le.o,a(le.run),.8,le.y,le.y+1.62,ge,le);for(let le of Ue)le.q&&X(le.g.position.x,le.g.position.z,le.wom?.95:.72,le.y,le.y+(le.wom?1.5:3.3),ie,le,!0);if(bn.visible){let{x:le,z:te}=bn.position,at=bn.rotation.y;X(le,te,1.35,0,3.4,null,null,!0),X(le+on(at)*2.6,te+Gi(at)*2.6,1.15,0,2.6,null,null,!0)}},shift(X){for(let le of et)le.z+=X;Yt.z+=X},five:0,get holding(){return!!Ge&&Ge.held&&!Ge.how},get tied(){return yn()||!!ce.q&&st(ce.q)&&hn(ce.q.at-r.run)<9},speed(X){if(yn())return 0;let le=te=>{let at=te-r.run;at>-2&&(X=vs(X,nr(at*1.5,at<.12?0:.8)))};if(ce.q&&st(ce.q)&&le(hn(ce.a)<.12||ce.q.at-r.run<6?ce.q.at:ce.q.at-9),C&&K(C.q)&&xt.lane&&m()){let te=C.q.at-r.run;!C.how&&!h.has(C.q)&&te<60?le(C.q.at-17):C.how==="leap"&&te<20&&te>-14?X=vs(X,7.2):C.how==="shoo"&&te>4&&C.crew.some(at=>at.o<5)&&(X=vs(X,1.5))}return X},edge(X,le,te){if(te(Jr,4,r.tall?4:4.8),te(us,8,3.3),le===xt.lane&&(te($o,7,5.4),te(Ft.run,4,5)),xt.lane===1&&te(Fi.at,8,3.8),xt.lane===-1)for(let at of Pa)le<0&&te(at.at,5,4.4);return X},inner(X,le){let te=Qn(le);return xt.lane&&X===-xt.lane&&te>.8?wr(te-7,1.4,8.8):8.8},drift(X){return ce.q&&st(ce.q)&&ce.q.at-r.run<24?0:r.run>us-20&&r.run<us+10?wr(X,-2.6,2.6):X},wander(X){return X*.8},gaze(X){let le=C&&C.how==="leap"&&C.q.at+12>r.run||q()&&xt.lane===1&&!r.back&&r.run>Fi.at-75&&r.run<Fi.at-6;return ee+=((le?1:0)-ee)*Va(2,X),ee},headroom(){let X=(le,te,at)=>le-r.run<te&&le-r.run>-at;return X(us,24,10)||X(Jr,14,3)||xt.lane&&(X(Fi.at,20,12)&&Fi.lane===xt.lane||El.some(le=>le.lane===xt.lane&&X(le.at,44,14)))?0:1},low(){return na((r.run-us+12)/8)*na((us+24-r.run)/8)},busy(X,le){return hn(X-us)<16||[Fi,...El,...Mg].some(te=>te.lane===le&&X>te.at-46&&X<te.at+18)||Te.some(te=>(te.lane||0)===le&&X>te.at-24&&X<te.at+8)},tight(X,le){return hn(X-us)<11||hn(X-Jr)<3||[Fi,...Pa].some(te=>te.lane===le&&hn(X-te.at)<11)||El.some(te=>te.lane===le&&X>te.at-18&&X<te.at+17)},camera(X,le){if(!yn()&&!($n.on&&ce.done&&ce.q.at-r.run>-3))return $n.on=!1,!1;$n.on=!0;let te=r.fly||{y:0,z:0},at=J(ce.q),oe=a(ce.q.at);return X.set(at+18.5,5.4+.62*te.y,oe+15.5+.35*te.z),le.set(at-1.5,2.6+.8*te.y,oe-1+.7*te.z),!0},showAll(X){for(let le of x.children)le.visible=X;for(let le of _)le.frustumCulled=!X;if(X){x.visible=!0;for(let le of[...Le,$e,Ke,fe])le.count=1}},test:{roos:Ue,get leaps(){return Te},set leaps(X){Te=X},get mob(){return C},get huge(){return Yn},get wheel(){return ce},get blow(){return Ge},get shorn(){return ze},get air(){return kt}}}}var li=fn*2+xr,Bl=[{at:xl,side:-1},{at:xl+fn,side:1}],Ga=[{at:Ks,sharks:1},{at:Ks+fn,sharks:2}],J0=[{at:Ia},{at:Ia+fn}],Hl=n=>n.place===3?Wc.filter(e=>!e.lane||e.lane===xt.lane):J0,Vl=n=>n.place?[]:Ga,kv=li-8.5,$0=1.7,zv=1,L3=8.5,Hh=2.5,D3=5,{min:Mo,max:Di,abs:Ei,sin:an,cos:ia,exp:Vv,atan2:N3,asin:U3,floor:Vh,PI:Ji,random:ir,sign:F3}=Math,Zi=(n,e,t)=>n<e?e:n>t?t:n,sa=(n,e,t)=>n+(e-n)*t,Eo=(n,e)=>1-Vv(-n*e),Ys=n=>(n=Zi(n,0,1),n*n*(3-2*n)),Bi=(n=0,e=0,t=0)=>new he(n,e,t),Bv=[[Bl[0],{...Bl[0],at:xl-fn}],[Ga[0],{...Ga[0],at:Ks-fn}]],Hv=(n,e,t)=>n<e&&n>-t,zl=()=>Et.uMist.value?Aa+12:290;function Wv({scene:n,M:e,geo:t,bigShadow:i,greenShadow:s,wildShadow:r,farmShadow:o,blob:l,G:a,ptr:c,camera:g,act:m}){let h=(H,fe,ce)=>{let Re=new _t(t[H]||(t[H]=Xt(e[H])),fe);return Re.name=H,Re.frustumCulled=!1,ce.add(Re),Re},x=(H,fe=1,ce=Ea,Re=i,ht=2)=>{let st=ce[H]*fe,pt=new Mi(st*2,st*2,6,6),At=Object.keys(ce).indexOf(H),Oe=pt.attributes.uv;pt.rotateX(-Ji/2);for(let Yt=0;Yt<Oe.count;Yt++)Oe.setXY(Yt,(At%4+Oe.getX(Yt))/4,(ht-1-Vh(At/4)+Oe.getY(Yt))/ht);let be=new _t(pt,ei(Re,.66));return be.position.y=.06,be.renderOrder=-4,be.frustumCulled=!1,n.add(be),be},b=(H,fe)=>a.back?H.findLast(ce=>ce.at<a.run+fe):H.find(ce=>a.run<ce.at+fe),A=H=>Ei(H.at-a.run)<zl(),f=()=>a.f>0&&!(a.turn>0),d=new Set,y=H=>xn(a.s+H-a.run),w=H=>-(a.s+H-a.run),_=H=>H.lane&&xt.on?ml(H.at,H.lane):y(H.at),T=()=>a.place===3?Nt:Sn,S=bt({lump:.5,freq:.2,round:!0}),p=bt({lump:.4,freq:.6,round:!0}),E=(H,fe,ce,Re,ht,st,pt)=>{let At=new Rt,Oe=new Rt,be=[Bi(),Bi(),Bi(),Bi()];n.add(At),h(H,S,At),h(fe,bt({lump:.5,freq:.2,round:!0,neck:be}),At),Oe.rotation.order="YXZ",Oe.scale.setScalar(st),At.add(Oe),h(ce,p,Oe);let Yt=h(Re,p,Oe),Ge=h("hatBush",p,Oe);return Yt.position.set(...ht),Ge.visible=!1,{root:At,head:Oe,jaw:Yt,snack:Ge,bend:be,shades:pt}},D=x("snapPot",1,ah,s,4),R=[E("dinoBody","dinoNeck","dinoHead","dinoJaw",[0,-.08,0],1,[x("dinoLeft"),x("dinoRight")]),E("snapPot","snapStalk","snapHead","snapJaw",[0,-.04,-.1],1.18,[D,D])],P=new Mi(1,1);P.rotateX(-Ji/2);let k=new _t(P,ei(l,.85));k.renderOrder=-3,k.frustumCulled=!1,n.add(k);let L=Bi(),I=Bi(),O=Bi(),V=Bi(),v=Bi(),$=null,z=bt({lump:.45,freq:.3,round:!0,stiff:!0}),F=[["signDino",Ea,i,2],["signBee",ah,s,4],["signCroc",dl,r,4]].map(([H,fe,ce,Re])=>{let ht=h(H,z,n);return ht.geometry.boundingSphere.radius+=18,[ht,x(H,1,fe,ce,Re)]}),J=()=>F.forEach((H,fe)=>{let ce=fe===a.place&&Ei(Bs-a.run)<zl();for(let Re of H)Re.visible=ce,ce&&(Re.position.x=y(Bs),Re.position.z=w(Bs))});function K(H,fe){if(a.place>1){for(let zt of R){zt.root.visible=!1;for(let qt of zt.shades)qt.visible=!1}k.visible=!1,$=null;return}let ce=a.place===1,Re=R[a.place],ht=Re.root,st=Re.head,{jaw:pt,snack:At,bend:Oe}=Re,be=R[1-a.place];be.root.visible=!1;for(let zt of be.shades)zt.visible=!1;let Yt=a.mode==="title",Ge=Yt?Bv[0].find(zt=>Hv(zt.at-a.run,80,zl())):b(Bl,34);ht.visible=!!Ge&&A(Ge);let kt=!Yt&&!a.tall&&f()&&!(Ge&&d.has(Ge));if(Re.shades.forEach((zt,qt)=>{zt.visible=ht.visible&&(ce||(Ge.side<0?qt===0:qt===1))}),k.visible=ht.visible,!ht.visible){$=null;return}let sn=Ge.side,ui=y(Ge.at)+sn*10.6,fi=w(Ge.at+2.6),Hn=y(Ge.at);(!$||$.d!==Ge)&&($={d:Ge,t:99,how:null,lock:null},L.set(Hn+sn*6.5,7.2,w(Ge.at-1)),At.visible=!1),ht.position.set(ui,ce?0:.06*an(fe*1.7),fi),ht.rotation.y=Oy[sn>0?0:1],Re.shades.forEach(zt=>{zt.position.x=ui,zt.position.z=fi});let Zt=(Ge.at+1.3-a.run)/Di(a.speed,4);m.mateHead(v);let yn=3,$n=ce?.16+.14*Di(0,an(fe*2.2)):.08+.05*an(fe*2),X=ce?.1*an(fe*1.6):0;if(I.set(Hn+sn*(6.2+.7*an(fe*.9)),7.1+.35*an(fe*1.3),w(Ge.at-1)),O.copy(v),!Yt&&a.bot.up&&Zt<.45&&Zt>-.5&&!$.high&&($.high=!0,m.five(sn),m.treat(L,3),m.party(1.2),m.count("high5")),!Yt&&a.tall){let zt=Ys((26-(Ge.at-a.run))/14)*Ys((a.run-Ge.at+24)/6+1);Zt<2.6&&!$.said&&($.said=!0,(ce?Oa:Nh)()),O.set(y(a.run+3)+a.o,4,w(a.run+3));let qt=sn*(y(a.run)+a.o-Hn),An=Ys((qt-.4)/4);I.lerp(V.set(Hn+sn*Di(5.6,qt+5.6),4.9+.25*an(fe*5)+2.4*An,w(Ge.at-1)),zt),yn=4.5,$n+=.3*zt*Ei(an(fe*6)),X=.12*zt*an(fe*7)}else if(!kt&&!$.how)$.lock=null,$.said=!1,!Yt&&Ei(Ge.at-a.run)<30&&($n+=.12*Di(0,an(fe*5)),X+=.1*an(fe*3));else if(!$.how){let zt=qt=>sn*Zi(sn*qt,0,4.5);if(Zt<2.7&&Zt>.72)$.said||($.said=!0,(ce?Oa:Nh)()),I.set(Hn+zt(a.o)+sn*.5,5.3+.2*an(fe*6),w(Ge.at-.6)),yn=4.5,$n=.35+.15*an(fe*7);else if(Zt<=.72){$.lock===null&&($.lock=zt(a.o+a.vo*.12),$.rear=0),$.rear+=H,$n=.85;let qt=Ei(a.o-$.lock),An=ce&&a.hat?qt<2.9?"hat":"miss":qt<1.3?"hit":qt<2.9&&a.hat?"hat":"miss";Zt>.42?(I.set(Hn+$.lock+sn*.8,6.4,w(Ge.at-.2)),yn=9):(yn=13,Zt>.14||An==="miss"?I.set(Hn+$.lock,An==="miss"?1.9:4.6,w(Ge.at)-.5):(I.copy(v),I.x+=sn*.5,I.y+=An==="hat"?1.75:2,I.z-=.7),O.set(I.x,I.y-3,I.z+1.2)),An==="hat"&&Zt<.26&&L.lerp(V.copy(v).add(q[a.place]),Ys(1-Zt/.26)),Zt<.09&&An==="hat"&&($n=.1),Zt<=0&&G(Ge,An)}}if($.how){$.t+=H;let zt=$.t;if($.how==="hat"&&zt<2.3){I.set(Hn+sn*sa(1.5,3.2,Ys(zt)),sa(4.2,5.4,Ys(zt*1.4)),w(Mo(Ge.at+5.5,a.run+1.5+zt*1.6))),yn=6,O.copy(g.position),$n=zt<.35?.1:.25+.25*an(zt*20),X=.12*an(zt*10);let qt=zt<1.6?1-Vh(Di(0,zt-.4)/.32)*.16:Di(0,1-(zt-1.6)*5);At.visible=qt>.02,At.scale.setScalar(Di(qt,.01));let An=-1.15+.2*an(zt*20),Nn=.8*qt;At.position.set(0,-.2-Nn*ia(An),-1.75-.35*qt-Nn*an(An)),At.rotation.set(An,0,0)}else if($.how==="fed"&&zt<3.6){let qt=zt-$.wait;I.set(Hn+sn*4.2,5.1+(qt>0?.25*an(qt*9):0),w(Ge.at+.4)),yn=7,O.copy(qt<0&&Mt?Mt.p:v),$n=qt<0?.95:qt<.18?.06:qt<2?.22+.24*an(qt*20):.16,X=qt>2?.22*an(qt*10):.06*an(qt*10),qt>=0&&!$.ate&&($.ate=!0,m.treat(L,3),m.party(1.2));let An=qt<0?0:1-Vh(Di(0,qt-.25)/.36)*.24;At.visible=An>.05,At.scale.setScalar(Di(An,.01)*1.05),At.position.set(0,-.14,-1.42),At.rotation.set(.1,0,.1*an(qt*20))}else $.how==="miss"&&zt<1.2?(I.set(Hn+$.lock+sn*.4*Ys(zt*2),zt<.45?1.8:3.4,w(Ge.at)-.5),yn=8,O.set(I.x,zt<.45?-1.5:1.5,I.z+2),X=zt>.45?.5*an(zt*24):0,$n=.05+(zt>.45?.2:0)):$.how==="hit"&&zt<1.2?(I.set(Hn+sn*3,5.6,w(Ge.at+2)),yn=7,$n=.2+.2*Ei(an(zt*14))):At.visible=!1}if(L.lerp(I,Eo(yn,H)),L.y=Di(L.y,.7),!Yt&&a.tall&&Ei(L.z-w(a.run))<6.5){let zt=y(a.run)+a.o+sn*5.2;sn*(L.x-zt)<0&&(L.x=zt)}ht.updateMatrixWorld(),V.copy(L),ht.worldToLocal(V),st.position.copy(V);let le=V.x,te=V.y,at=V.z;V.copy(O),ht.worldToLocal(V),V.x-=le,V.y-=te,V.z-=at,V.normalize();let oe=Zi(N3(-V.x,-V.z),-1.5,1.5)*.8,Qe=Zi(U3(Zi(V.y,-1,1)),-1.2,.4),dt=Eo(10,H);st.rotation.y+=(oe+X-st.rotation.y)*dt,st.rotation.x+=(Qe-st.rotation.x)*dt,st.rotation.z=X*.6,pt.rotation.x+=(-$n-pt.rotation.x)*Eo(22,H),Oe[0].set(0,ce?2.7:3.55,ce?0:.1),Oe[3].set(le,te,at);let He=st.rotation.y,cn=st.rotation.x;Oe[2].set(le+an(He)*2.2*ia(cn),te+Di(.5,-an(cn)*2.4+.5),at+ia(He)*2.2*ia(cn)),ce?Oe[1].set(le*.05+.35*an(fe*1.3),7.2,at*.05):Oe[1].set(le*.12,Di(6.6,sa(6.6,te+.6,.35)),-2.9);let nn=L.y/Rn[1]*.6,mn=Zi(3.8-L.y*.2,1.8,3.6);k.position.set(L.x-Rn[0]*nn,.07,L.z-Rn[2]*nn),k.scale.set(mn,1,mn)}let q=[Bi(0,1.75,-.7),Bi(0,1.75,-.7)];function G(H,fe){d.add(H),$.how=fe,$.t=0,O0(),fe==="hat"?(R[a.place].snack.geometry=t[a.hat],a.hat=null,a.lost=!0,a.shock=2,m.slow(2.6,1.9),k0(),m.count("hat")):fe==="hit"?(m.hop(5),a.shock=1.2,m.slow(6,.7),m.spill(),m.count("hit")):(m.puffs(V.set(y(H.at)+$.lock,.3,w(H.at)),9),os(),m.count("miss"))}let ne=-3.4,se=bt({lump:.6,freq:.5,round:!0}),Se=bt({lump:.5,freq:.35,round:!0}),j=[0,1].map(()=>{let H=new Rt;h("shark",Se,H),n.add(H);let fe=h("foam",se,n);return H.rotation.order="YXZ",{g:H,f:fe,o:4,dir:1,y:ne,vy:0,v:0,turn:-Ji/2,pitch:0,froth:0,duck:null,duckT:0}}),qe=2.25,Ke=1.75,et=.02,Ht=-.16,ae=null,Le=new Set;function $e(H,fe){if(a.place){for(let Oe of j)Oe.g.visible&&(Oe.g.visible=Oe.f.visible=!1,Oe.y=ne,Oe.vy=Oe.froth=Oe.pitch=0,Oe.duck=null);return!1}let ce=a.mode==="title",Re=ce?Bv[1].find(Oe=>Hv(Oe.at-a.run,100,170)):b(Ga,26),ht=Ga.indexOf(Re),st=Re&&Ei(Re.at-a.run)<100,pt=Re&&d.has(Re)?Re.side||1:0,At=!1;if(j.forEach((Oe,be)=>{if(Oe.g.visible=!!st&&be<Re.sharks,Oe.f.visible=Oe.g.visible,!Oe.g.visible){Oe.y=ne,Oe.vy=Oe.froth=Oe.pitch=0,Oe.duck=null;return}let Yt=Re.sharks>1?be?1.7:-5.6:-5.2,Ge=Re.sharks>1?be?5.6:-1.7:5.2,kt=(Re.at-a.run)*a.f,sn=ae&&ae.k===Oe,ui=sa(Yt,Ge,.5+.5*an(fe*.8+be*2.2)),fi=3.4;kt<-3&&(ui=Zi(ui,Yt,Ge)),pt?(ui=pt*(Re.sharks>1&&pt>0==(be===0)?5.2:7.9),fi=7.5):!ce&&kt<40&&kt>-1&&(a.mode==="collect"?ui=a.plan.cut===ht&&be===0?Zi(a.o,Yt,Ge):Re.sharks>1?be?Ge:Yt:a.dodge>0?Yt+1:Ge-1:(ui=Zi(a.o,Yt,Ge),fi=Re.sharks>1?2:2.4));let Hn=Zi((ui-Oe.o)*3,-fi,fi);Oe.v+=(Hn-Oe.v)*Eo(5,H),sn||(Oe.o+=Oe.v*H),Ei(Oe.v)>.7&&(Oe.dir=F3(Oe.v)),!ce&&!Oe.duck&&!(pt&&Ei(Oe.o-a.o)>2.7)&&kt>-2&&(kt<9||(kt-2.6)/Di(a.speed,4)<1.15)?(Oe.duck=Re,Oe.duckT=0):Oe.duck&&(Oe.duck!==Re||kt<-12||pt&&Ei(Oe.o-a.o)>3.2)&&(Oe.duck=null);let Zt=Re.at,yn=0,$n=Oe.y;if(sn){let Qe=ae.t;yn=Ys((Qe-.12)/.6)*(1-Ys((Qe-1.6)/.55)),Oe.y=sa(ne,Ht+.05*an(Qe*21),yn),Oe.vy=0,Zt=a.run+et,Oe.dir=1,Oe.turn=-Ji/2,Oe.v=0,Oe.o=a.o-.2+.45*yn*an(Qe*10.5)}else{let Qe=Oe.duckT;Oe.duck&&(Oe.duckT+=H);let dt=Oe.duck?Qe<.18?-.6:ne:pt?-1+.8*Ei(an(fe*5+be*1.4)):-1.45+.65*an(fe*3.2+be*2.6);Oe.vy+=((dt-Oe.y)*42-13*Oe.vy)*H,Oe.y+=Oe.vy*H}let X=-2.75,le=y(Zt)+Oe.o;($n-X)*(Oe.y-X)<0&&m.drops(V.set(le,.2,w(Zt)),9,2.4),Oe.pitch+=(Zi((Oe.y-$n)/Di(H,.001)*.1,-.55,.4)+yn*(.07+.045*an(ae?ae.t*10.5+1.2:0))-Oe.pitch)*Eo(9,H);let te=Oe.dir>0?-Ji/2:Ji/2;Oe.turn+=Zi((te-Oe.turn)*6,-4.5,4.5)*H,Oe.g.position.set(le,Oe.y,w(Zt)),Oe.g.rotation.set(Oe.pitch,Oe.turn+(sn?0:.12*an(fe*7+be)),sn?0:.08*an(fe*3.1));let at=sn?yn>.1?1:0:Oe.duck?Oe.duckT<.3?1.15:kt>4.5?.55:0:1;Oe.froth+=(at-Oe.froth)*Eo(sn?7:9,H);let oe=Oe.froth;if(Oe.f.visible=oe>.02,Oe.f.position.set(le,.06,w(Zt)),Oe.f.rotation.y=Oe.turn,Oe.f.scale.set(oe*(1+.08*an(fe*9)),oe*(1+.25*an(fe*7+be)),oe*(1+.05*an(fe*8+1))),Oe.drip=(Oe.drip||0)-H,Oe.drip<0&&Oe.y>-2.2&&(Oe.drip=.07,m.drops(V.set(le+(ir()-.5)*1.4,.15,w(Zt)+(ir()-.5)*.5),1,1.6,!0)),!ce&&!ae&&!Le.has(ht)&&f()&&a.run>=Re.at-.25&&be===Re.sharks-1){Le.add(ht);let Qe=!pt&&a.run<Re.at+3&&j.slice(0,Re.sharks).find(dt=>Ei(dt.o-a.o)<1.65);Qe&&!a.tall&&!a.whole?(ae={k:Qe,t:0},z0(),m.slow(1.3,2.4),a.shock=2.6,m.count("cut")):m.count("swim")}}),Re&&Ei(Re.at-a.run)<10&&(At=!0),ae){let Oe=ae.t;ae.t+=H;let be=ae.t;for(let Yt of[.65,1.1,1.55])Oe<Yt&&be>=Yt&&z0();Oe<.7&&be>=.7&&m.spill(),Oe<qe&&be>=qe&&Dl(),a.gap=be<qe?Ke*Ys((be-.02)/.3)+.03*an(be*40):Ke*(1-Ys((be-qe)/.16))-.14*an(Zi((be-qe-.16)/.3,0,1)*Ji),Oe<qe+.16&&be>=qe+.16&&(m.hop(3.6),m.drops(V.set(y(a.run)+a.o,.3,w(a.run)),14,4)),be>qe+.6&&(ae=null,a.gap=0)}return At}let Pe=new Rt;n.add(Pe);let pe=bt({lump:.45,freq:.4,round:!0}),de=["stall","stallFar"].map(H=>{let fe=h(H,pe,Pe);return fe.scale.setScalar(zv),fe});for(let H of Cl)t[H+"Far"]=Xt(e[H+"Far"]);let Ve=x("stall",zv),ve=1.382,ue=-.16,De=new WeakMap,Je=["hatBush","hatCow"],B=(H,fe)=>{if(De.has(H))return De.get(H);let ce=H.attributes.position,Re=ia(ue),ht=an(ue),st=9,pt=-9,At=0;for(let be of new Set(H.index.array)){let Yt=ce.getX(be),Ge=ce.getY(be),kt=ce.getZ(be);if(pt=Di(pt,Ge),At=Di(At,Ei(Yt),Ei(kt)),!(fe&&Math.hypot(Yt,kt)<.62))for(let sn of[Ji-.2,Ji,Ji+.2])st=Mo(st,Ge*Re-(kt*ia(sn)-Yt*an(sn))*ht)}let Oe={low:st,wide:At,mid:(st+pt)/2,up:Zi(.98-(pt-st),.05,.3)};return De.set(H,Oe),Oe},ot=new WeakMap,yt=H=>{let fe=t[H];if(H!=="hatPirate")return fe;if(ot.has(fe))return ot.get(fe);let ce=fe.attributes.position,Re=fe.attributes.col,ht=fe.index.array,st=Oe=>ce.getY(Oe)<.53&&Re.getX(Oe)<.32&&Re.getY(Oe)<.32,pt=[];for(let Oe=0;Oe<ht.length;Oe+=3)st(ht[Oe])&&st(ht[Oe+1])&&st(ht[Oe+2])||pt.push(ht[Oe],ht[Oe+1],ht[Oe+2]);let At=fe.clone();return At.setIndex(pt),ot.set(fe,At),At},vt=Cl.slice(0,3).map((H,fe)=>{let ce=h(H,p,Pe);ce.renderOrder=2;let Re=new _t(P,ei(l,.62));return Re.renderOrder=1,Re.frustumCulled=!1,Pe.add(Re),{n:H,m:ce,dark:Re,up:0,x:(fe-1)*1.42}}),ye=null,ze=null,Ee=()=>{let H=vt.map(ce=>ce.n),fe=Cl.filter(ce=>!H.includes(ce)&&ce!==a.hat);vt.forEach(ce=>{ce.n=fe.splice(Vh(ir()*fe.length),1)[0]})},u=h("hatBush",p,n);u.visible=!1;function U(H,fe){let ce=b(Hl(a),30);if(ce!==ze&&(ze=ce,ce&&Ee()),Pe.visible=Ve.visible=a.mode!=="title"&&!!ce&&A(ce),!Pe.visible)return;Pe.position.set(_(ce)+L3,0,w(ce.at)),Ve.position.x=Pe.position.x,Ve.position.z=Pe.position.z;let Re=Ei(ce.at-a.run)>60;de.forEach((st,pt)=>{st.visible=Re===!!pt}),a.stage==="go"&&a.lost&&!ye&&f()&&ce.at+1-a.run<.4&&ce.at+1-a.run>-3&&(ye={q:ce,t:0,pick:1,done:-1,cost:Mo(D3,mt.coins)},a.stage="shop",document.body.classList.add("shop"),m.price(ye.cost));let ht=ye&&ye.done<0;if(ye&&(ye.t+=H),ht&&c.seen){let st=C();st>=0&&(ye.pick=st)}if(vt.forEach((st,pt)=>{let At=ht&&ye.pick===pt;st.up+=((At?1:0)-st.up)*Eo(12,H);let Oe=B(st.m.geometry=yt(st.n),Je.includes(st.n));st.low=ve-Oe.low,st.mid=Oe.mid;let be=Oe.wide*2.5*(1-.35*st.up);st.dark.position.set(st.x+.05,ve+.01,.1),st.dark.scale.set(be,1,be*.9),st.dark.visible=st.m.visible=!(ye&&ye.done>=0&&ye.pick===pt),Re&&(st.m.geometry=t[st.n+"Far"]),st.m.position.set(st.x,st.low+st.up*Oe.up*(1+.45*Ei(an(fe*5))),.12+st.up*.4),st.m.rotation.set(ue,Ji+sa(.2*an(fe+pt),.55*an(fe*3),st.up),0)}),ye&&ye.done>=0){let st=ye.done;ye.done+=H;let pt=Zi((ye.done-.35)/.7,0,1);m.mateHead(v,!0);let At=vt[ye.pick];pt<1?(u.visible=!0,V.set(Pe.position.x+At.x,1.3,Pe.position.z+.12).lerp(v,Ys(pt)),V.y+=an(pt*Ji)*2.6,u.position.copy(V),u.rotation.set(0,Ji+Ys(pt)*Ji*5,0)):(u.visible=!1,a.hat||(a.hat=At.n,a.lost=!1,m.party(1.4),Kc(6))),ye.done>1.9&&(ye=null,a.stage="go",document.body.classList.remove("shop"))}}let C=()=>{let H=-1,fe=.34;return vt.forEach((ce,Re)=>{ce.m.getWorldPosition(V),V.y+=(ce.mid||.6)+zc(V.x,V.z,g.position),V.project(g);let ht=Math.hypot((V.x-c.x)*g.aspect,V.y-c.y);ht<fe&&(fe=ht,H=Re)}),H},ee=new Rt,Ie=new Rt;n.add(ee),ee.scale.setScalar($0),ee.add(Ie),Ie.position.set(0,1.4,-1);let ge=h("chestBase",bt({lump:.45,freq:.5,round:!0}),ee);ge.geometry.computeBoundingBox();let Ne=ge.geometry.boundingBox.max.x*$0,Ue=ge.geometry.boundingBox.max.z*$0;h("chestLid",ge.material,Ie);let me=h("chestBaseFar",ge.material,ee),Te=h("chestLidFar",ge.material,Ie),ie=Ie.children[0],ct=x("chest",$0),Z=["#46a04a","#7dbb3c","#2f8a6b"],We=[["flowerPink","flowerPurple","flowerBlue"].map(H=>Xt(e[H])),Z.map(H=>Xt(yr(e.jungleLeaf,"jungle",H))),[0,1,2].map(()=>Xt(e.lamb)),[0,1,2].map(()=>Xt(e.cog))],lt=9,ut=9,St=We[0].map(H=>{let fe=new Xi(H,bt({lump:.4,freq:.8,glow:.05}),ut);return fe.frustumCulled=!1,n.add(fe),fe}),wt=new Xi(P,ei(l,.78),ut*3);wt.renderOrder=-3,wt.frustumCulled=!1,n.add(wt);let en=[-1.35,-1.35,0,-1.48],nt=[e.flowerPink,e.jungleLeaf,null,e.cog].map((H,fe)=>H&&Array.from({length:9},(ce,Re)=>{let ht=ia(en[fe]*Re/8),st=an(en[fe]*Re/8),pt=0;for(let At=0;At<H.n;At++)pt=Di(pt,Math.hypot(H.pos[At*3],H.pos[At*3+1])*ht+H.pos[At*3+2]*st);return pt})),tn=H=>{let fe=Zi(H,0,1)*8,ce=Mo(7,Vh(fe));return sa(nt[a.place][ce],nt[a.place][ce+1],fe-ce)},Ut=[],Tt=H=>{let fe=.7*H.k;return Di(...[[0,0],[fe,0],[-fe,0],[0,fe],[0,-fe]].map(([ce,Re])=>m.under(li-H.z-Re,y(li)+H.x+ce)))},dn=(H,fe)=>{if(a.place!==2)return 0;let ce=Di(Ei(H)/5.4,fe/2.9);return s1*(1-Ys((ce-.82)/.26))},bn=9,jt={t:0,lid:0,vl:0,hopT:9},_e=new Tn,Ze=new Kn,ke=new ts,tt=Bi();function gt(H,fe){for(let ce=0;ce<H;ce++)Ut.push({yaw:Ji+(ir()-.5)*2.4,x:(ir()-.5)*2.6,y:2.4+a.high,z:(ir()-.5)*1.2,vx:(ir()-.5)*8,vy:fe+ir()*4.5,vz:(ir()-.35)*6,r:ir()*6,w:(ir()-.5)*9,k:(.55+ir()*.45)*(a.place===2?1.5:1),t:0});for(;Ut.length>ut*3;)Ut.shift()}function Ct(H,fe){let ce=a.mode!=="title"&&li-a.run<zl();ee.visible=ct.visible=ce;for(let be of[...St,wt])be.visible=ce&&Ut.length>0;if(!ce)return;me.visible=Te.visible=li-a.run>70,ge.visible=ie.visible=!me.visible,a.stage==="gone"&&m.travel();let Re=y(li),ht=w(li);jt.t+=H,jt.hopT+=H,bn+=H,a.chestT=jt.t;let st=a.place===2;a.stage==="go"&&a.run>=kv-.4&&(a.stage="chest",jt.t=0,document.body.classList.add("chest"),Qo());let pt=0,At=0,Oe=0;if(a.stage==="chest"){let be=jt.t%1.5;At=be<.5?.45*an(be/.5*Ji):0,Oe=be<.5?.05*an(be*38):0,pt=be<.5?.12*an(be/.5*Ji):0}if(a.stage==="open"&&(pt=1.95,jt.t>(st?3.3:jt.show||1.5)&&(a.stage="end",jt.t=0,document.body.classList.remove("chest"),document.body.classList.add("end"),m.ended())),a.stage==="end"&&(pt=1.95),a.stage==="leap"&&(pt=jt.t>Hh+.05?0:1.95,jt.t>Hh*.6&&!jt.stuck&&(jt.stuck=!0,Dl(),m.party(.9)),jt.t>Hh+.05&&!jt.shut&&(jt.shut=!0,jt.hopT=0,os(),Qo(),gt(st?3:12,5)),jt.t>Hh+1.4)){a.stage="gone";return}jt.hopT<.45&&(At=.7*an(jt.hopT/.45*Ji),Oe=.07*an(jt.hopT*40)),jt.vl+=((pt-jt.lid)*160-jt.vl*13)*H,jt.lid=Di(0,jt.lid+jt.vl*H),Ie.rotation.x=-jt.lid,ee.position.set(Re,At+a.high,ht),ee.rotation.z=Oe,ct.position.set(Re,.06+a.high,ht),ct.scale.setScalar(st?.62:1),Ut.forEach(be=>{be.t+=H,be.bed=st?0:Tt(be);let Yt=be.low=st?dn(be.x,be.z):be.bed+tn(1)*be.k;be.y<Yt&&!be.vy&&(be.y=Yt),st&&be.y<=Yt+.01&&be.vy<=0&&ir()<H*.55&&(be.vy=3.4,be.turn=(ir()-.5)*2),be.turn&&(be.yaw+=be.turn*H*2,be.y<=Yt&&(be.turn=0)),(be.y>Yt||be.vy>0)&&(be.vy-=12*H,be.x+=be.vx*H,be.y+=be.vy*H,be.z+=be.vz*H,be.r+=be.w*H,be.y<Yt&&(be.y=Yt,be.vy=be.vy<-3?-be.vy*.35:0,be.vx*=.5,be.vz*=.5,be.vy||(be.vx=be.vz=0)))}),Ut.forEach((be,Yt)=>{if(be.vy>0)return;let Ge=.8*be.k,kt=Eo(7,H);for(let fi=0;fi<Yt;fi++){let Hn=Ut[fi];if(Hn.vy>0)continue;let Zt=be.x-Hn.x,yn=be.z-Hn.z,$n=Ge+.8*Hn.k,X=Math.hypot(Zt,yn)||.01;if(X>=$n)continue;let le=($n-X)/X*.5*kt;Zt=(Zt||.01)*le,yn*=le,be.x+=Zt,be.z+=yn,Hn.x-=Zt,Hn.z-=yn}let sn=Ne+Ge-Ei(be.x),ui=Ue+Ge-Ei(be.z);if(sn>0&&ui>0&&(sn<ui?be.x+=(be.x<0?-sn:sn)*kt*1.6:be.z+=(be.z<0?-ui:ui)*kt*1.6),st&&a.stage!=="leap"){let fi=be.x-a.o,Hn=be.z-(li-a.run),Zt=1.3+Ge-Ei(fi),yn=3+Ge-Ei(Hn);Zt>0&&yn>0&&(be.x+=(fi<0?-Zt:Zt)*kt*1.6)}}),St.forEach((be,Yt)=>{for(let Ge=0;Ge<ut;Ge++){let kt=Ut[Ge*3+Yt];if(!kt)_e.makeScale(0,0,0);else{let fi=st?kt.landed=kt.landed||kt.y<dn(kt.x,kt.z)+.02:kt.vy<=0&&kt.y<kt.low+.9*kt.k?1:0;kt.flat=(kt.flat||0)+(fi-(kt.flat||0))*Eo(8,H),_e.compose(V.set(Re+kt.x,st?kt.y:Di(kt.y,kt.bed+tn(kt.flat)*kt.k),ht+kt.z),st?Ze.setFromEuler(ke.set(an(kt.r)*.9*(1-kt.flat),kt.yaw,ia(kt.r)*.9*(1-kt.flat))):Ze.setFromEuler(ke.set(en[a.place]*kt.flat,0,kt.r)),tt.setScalar(kt.k*Mo(1,kt.t*6)))}be.setMatrixAt(Ge,_e);let sn=kt&&!st?Zi(1-(V.y-kt.bed-.3)/3,0,1):0,ui=sn*(kt?kt.k*(2.4+1.9*sn):0);_e.makeScale(ui,1,ui),sn&&_e.setPosition(Re+kt.x-.14*kt.k,kt.bed+.03,ht+kt.z+.06),wt.setMatrixAt(Ge*3+Yt,_e)}be.instanceMatrix.needsUpdate=!0}),wt.instanceMatrix.needsUpdate=!0}let Wt=[[Bi(4.4,8.4,24),Bi(0,3.5,-4)],[Bi(7.4,7,8.5),Bi(3.9,5.7,-18)],[Bi(7.6,8.4,30),Bi(-.6,4.3,-2)]],Ft={on:!1,p:Bi(),l:Bi()},Lt=0,It=Lv({scene:n,M:e,blob:l,G:a,act:m,X:y,Z:w,seen:zl,camera:g,next:b,onward:f,met:d}),Sn=Uv({scene:n,M:e,blob:l,sheet:r,geo:t,G:a,act:m,X:y,Z:w,seen:zl,camera:g,next:b,onward:f,met:d}),Nt=Ov({scene:n,M:e,blob:l,sheet:o,geo:t,G:a,act:m,X:y,Z:w,seen:zl,camera:g,onward:f,met:d}),pn={snag:h("snag",p,n),fish:h("fish",p,n),flower:h("flowerPink",p,n)},ln=3.2;for(let H in pn)pn[H].visible=!1;let Mt=null,ti=0,gi=null,Yn=Bi(),Si=Bi(),Fn=()=>{if(a.place>1||!f()||a.stage!=="go"||a.mode!=="collect"||a.tall||ae||Mt)return null;let H=Di(a.speed,4),fe=$&&!$.how&&!d.has($.d)&&R[a.place].root.visible?$.d:null,ce=fe?(fe.at+1.3-a.run)/H:9;if(ce<ln&&ce>.1)return{food:"snag",long:Mo(.55,Di(.12,ce*.7)),who:fe};if(a.place){let st=It.hungry(ln);return st?{food:"flower",long:.5,who:st}:null}let Re=Ga.find(st=>a.run<st.at),ht=Re?(Re.at-a.run)/H:9;return Re&&!d.has(Re)&&ht<ln+.4&&ht>.35?{food:"fish",long:.75,who:Re}:null};function N(){if(a.place>1)return T().press();let H=Fn();return H?(m.hand(Yn),Mt={...H,t:0,from:Yn.clone(),p:Yn.clone(),done:!1},d.add(H.who),Oh(),m.count("fed"),H.food==="snag"?($.how="fed",$.t=0,$.ate=!1,$.wait=H.long,R[a.place].snack.geometry=t.snag):H.food==="flower"?It.feed(H.long):H.who.side=a.o>0?-1:1,!0):!1}function re(H,fe){let ce=Fn();ti+=((ce?1:0)-ti)*Eo(14,H),a.hold=!!ce,a.five=a.place>1?T().five:0,a.brace=a.place>1&&T().holding,ce&&(gi=ce.food);for(let pt in pn)pn[pt].visible=!1;if(m.hand(Yn),gi&&ti>.03&&!Mt){let pt=pn[gi];pt.visible=!0,pt.scale.setScalar(.72*ti),pt.position.set(Yn.x,Yn.y+(gi==="flower"?.5:gi==="fish"?.42:.22)*ti+.06*an(fe*9),Yn.z),pt.rotation.set(gi==="fish"?1.2:0,gi==="fish"?0:.3,(gi==="fish"?.35:.16)*an(fe*(gi==="fish"?24:9)))}if(!Mt)return;let Re=pn[Mt.food],ht=R[a.place].head;Mt.t+=H;let st=Mo(1,Mt.t/Mt.long);Mt.food==="snag"?(I.set(0,-.14,-1.42),ht.updateWorldMatrix(!0,!1),ht.localToWorld(I)):Mt.food==="flower"?It.mouth(I):I.set(y(Mt.who.at)+Mt.who.side*7,.1,w(Mt.who.at)),Mt.done||(Si.copy(Mt.p),Mt.p.lerpVectors(Mt.from,I,st),Mt.p.y+=an(st*Ji)*(Mt.food==="fish"?3:1.5),Re.visible=!0,Re.scale.setScalar(sa(.72,1.05,st)),Re.position.copy(Mt.p),Re.rotation.set(Mt.t*9,Mt.food==="fish"?Ji/2*-Mt.who.side:0,0)),st>=1&&!Mt.done&&(Mt.done=!0,Mt.food==="snag"?(O0(),kh()):Mt.food==="fish"?(Qc(),kh(),m.drops(I,16,4),m.treat(V.copy(I).setY(1),3),m.party(1.2)):(kh(),m.treat(I,3),m.party(1.2))),Mt.done&&Mt.food==="flower"&&It.root.visible&&Mt.t<5?(Re.visible=!0,Re.scale.setScalar(1),Re.position.copy(I),Re.position.y-=.35,Re.rotation.set(.5,0,.3*an(fe*6))):Mt.done&&(Mt=null)}function Fe(H){if(a.stage==="shop"&&ye&&ye.done<0&&ye.t>.5){if(H){let ce=C();if(ce<0)return!0;ye.pick=ce}let fe=ye.cost;return ye.done=0,u.geometry=t[vt[ye.pick].n],m.pay(fe,V.set(Pe.position.x,2.4,Pe.position.z)),Uh(fe),m.price(0),!0}return a.stage==="chest"&&jt.t>.4?(a.stage="open",jt.t=0,jt.vl=6,Nl(),Qo(),a.place===3?jt.show=m.reveal():yo(),gt(a.place===2?lt:ut*3,6),m.burst(V.set(y(li),2.6+a.high,w(li)),26,6),a.place!==3&&m.party(2),!0):(a.stage==="open"&&(bn=0),a.stage!=="go")}let Ce=Array.from({length:40},()=>({})),Ae=[],Ye=0,Ot=(H,fe,ce,Re,ht,st=null,pt=null,At=!1)=>{Ye<Ce.length&&Ae.push(Object.assign(Ce[Ye++],{x:H,z:fe,r:ce,low:Re,top:ht,hit:st,who:pt,tall:At}))},Be=H=>{H.vy-=7,m.drops(V.copy(H.g.position).setY(.2),8,2.6)};function Pt(){if(Ae.length=Ye=0,a.place===1?It.solids(Ot):a.place>1&&T().solids(Ot),a.place<2&&R[a.place].root.visible){let H=R[a.place].head.getWorldDirection(I);for(let fe of a.place?[.5,1.6]:[.2,1.2])Ot(L.x-H.x*fe,L.z-H.z*fe,a.place?1.15:.75,L.y-H.y*fe-(a.place?1.1+.5*fe:.6+.4*fe),L.y+1,null,null,!0)}for(let H of j)H.g.visible&&H.y>-2.6&&Ot(H.g.position.x-an(H.turn)*-.5,H.g.position.z+ia(H.turn)*.5,.95,-1,H.y+2.5,Be,H);if(ee.visible&&a.place!==2)for(let H of[-1.45,0,1.45])Ot(y(li)+H,w(li),1.95,0,2.6,null,null,!0);return Ae}return{solid:Pt,whip:H=>a.place===2?Sn.whip(H):null,press:Fe,skipShop(){ye&&ye.done<0&&(ye=null,a.stage="go",document.body.classList.remove("shop"),m.price(0))},pick(H){ye&&ye.done<0&&(c.seen=!1,ye.pick=Zi(ye.pick+H,0,2),jo())},fresh(){St.forEach((H,fe)=>{H.geometry=We[a.place][fe]}),a.high=a.place===2?s1:0,It.root.visible=a.place===1,It.fresh(),Sn.fresh(),Nt.fresh(),d.clear(),Mt=null,ti=0,gi=null,a.hold=!1;for(let H in pn)pn[H].visible=!1;$=null,ae=null,Le.clear(),ye=ze=null,u.visible=R[0].snack.visible=R[1].snack.visible=!1,Ut.length=0,jt={t:0,lid:0,vl:0,hopT:9};for(let H of j)H.o=4,H.y=ne,H.v=H.vy=H.froth=H.pitch=0,H.duck=null;a.gap=0},speed(H){if(a.stage!=="go")return 0;if(a.f<0)return H;let fe=ce=>{let Re=ce-a.run;Re>-3&&(H=Mo(H,Di(Re*1.5,.8)))};if(a.place===3&&(H=Nt.speed(H)),a.lost)for(let ce of Hl(a))a.run<ce.at+1.5&&fe(ce.at+1.2);return a.run>li-60&&fe(kv+.2),H},edge(H,fe){let ce=fe??a.run,Re=a.tall&&fe===void 0?1:0,ht=8.8,st=(pt,At,Oe)=>{let be=Ei(pt-ce)-At;be<28&&(ht=Mo(ht,sa(Oe,8.8,Ys(Zi(be/28,0,1)))))};for(let pt of Hl(a))H>0&&st(pt.at,5+Re,5-1.7*Re);if(a.place<3&&st(Bs,4+Re,4.7-.7*Re),a.place===3)return Nt.edge(ht,H,st),Mo(ht,Nt.inner(H,ce));if(a.place<2)for(let pt of Bl)pt.side===H&&st(pt.at,9+3*Re,7.2-2.7*Re);for(let pt of Vl(a))st(pt.at,9,7.2);return ht},drift(H){if(a.f<0)return H;if(a.run>li-45)return 0;if(a.lost){for(let fe of Hl(a))if(Ei(fe.at-6-a.run)<16)return 3.3}return a.place===3?Nt.drift(a.mode==="collect"?Nt.wander(H):H):a.mode!=="collect"?H:a.place>1?Sn.drift(H):(Bl.forEach(fe=>{fe.at-a.run<36&&a.run<fe.at+3&&(H=-fe.side*2)}),a.place?It.drift(H):(Ga.forEach((fe,ce)=>{let Re=fe.at-a.run;Re<40&&Re>-4&&(Re>38&&(a.dodge=j[0].o>0?-1:1),H=a.plan.cut===ce?j[0].o:fe.sharks>1?0:3.3*a.dodge)}),H))},get lookAtStall(){return!!ye},get friend(){return a.f>0&&a.place<2&&R[a.place].root.visible&&L.z<w(a.run-6)?L:null},get cutting(){return!!ae},get tied(){return a.place===3&&Nt.tied},coinAt(H){if(a.place===3)return 0;if(a.place>1)return Sn.coinAt(H);let fe=Bl.find(Re=>H>Re.at-30&&H<Re.at+10);if(fe)return-fe.side*3.3;if(!a.place)return 0;let ce=qo.find(Re=>H>Re.at-26&&H<Re.at+9);return ce?ce.dir*4.4:0},get hungry(){return!!(a.place>1?T().meal():Fn())},feed:N,shift(H){L.z+=H,It.shift(H),Sn.shift(H),Nt.shift(H),Mt&&(Mt.from.z+=H,Mt.p.z+=H)},busy(H,fe){return a.place===3?Nt.busy(H,fe):(a.place>1?[...bl,...wl,...bh]:[...Bl,...a.place?vl:Ga]).some(ce=>H>ce.at-42&&H<ce.at+14)},lead(H,fe){a.place===3&&Nt.lead(H,fe)},step(H,fe){Lt=H,re(H,fe),J(),K(H,fe),a.place===1&&It.step(H,fe),a.place===2&&Sn.step(H,fe),a.place===3&&Nt.step(H,fe);let ce=$e(H,fe);return U(H,fe),Ct(H,fe),ce},leap(){return a.stage==="leap"?Zi(jt.t/Hh,0,1):a.stage==="gone"?1:-1},get choosing(){return a.stage==="end"&&jt.t>.4&&bn>.7},poke(){bn=0},dive(){this.choosing&&(a.stage="leap",jt.t=0,m.fold(),document.body.classList.remove("end"),document.body.classList.add("chest"),ea())},camera(H,fe){if(ye)return H.set(_(ye.q)+5.9,3.1,w(ye.q.at)+7.6),fe.set(_(ye.q)+6.5,1.95,w(ye.q.at)),!0;if(ae&&ae.t<qe+.15)return H.set(y(a.run)+a.o+8.2,4.2,w(a.run)+6.2),fe.set(y(a.run)+a.o-.3,1.2,w(a.run)+.2),!0;if(a.place===3&&Nt.camera(H,fe))return!0;if(a.stage!=="go"&&a.stage!=="shop"&&a.place===2){let ce=y(li),Re=w(li),ht=a.stage==="end"?Wt[2]:a.stage==="open"&&jt.t>.75&&jt.t<2.85?Wt[1]:Wt[0],st=Ft.on?1-Vv(-3.4*Lt):1;return Ft.on=!0,Ft.p.lerp(ht[0],st),Ft.l.lerp(ht[1],st),H.set(ce,0,Re).add(Ft.p),fe.set(ce,0,Re).add(Ft.l),!0}if(Ft.on=!1,a.stage!=="go"&&a.stage!=="shop"){let ce=y(li),Re=w(li);return a.stage==="end"?(H.set(ce+11.6,6,Re+20.6),fe.set(ce-1.3,1.5,Re+3.4)):(H.set(ce+9.6,5,Re+16.2),fe.set(ce-1.2,2.3,Re+3)),!0}return!1},hint(H){return a.stage==="chest"&&jt.t>1?(H.set(y(li)+.4,1.2+a.high,w(li)+1.6),!0):ye&&ye.done<0&&ye.t>2.5&&!c.seen?(vt[ye.pick].m.getWorldPosition(H),H.y+=.4,!0):!1},showAll(H){for(let[fe]of F)fe.frustumCulled=!H;It.showAll(H),Sn.showAll(H),Nt.showAll(H),H&&(It.root.visible=!0);for(let fe of[k,...R.flatMap(ce=>[ce.root,ce.snack,...ce.shades]),...j.flatMap(ce=>[ce.g,ce.f]),Pe,Ve,u,...Object.values(pn),ee,ct,...St,wt,...F.flat()])fe.visible=H;H&&Ut.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},gaze:H=>a.place===3?Nt.gaze(H):0,tight:(H,fe)=>a.place===3&&Nt.tight(H,fe)||a.place<3&&Ei(H-Bs)<3,headroom:()=>a.mode==="title"?1:a.place===3?Nt.headroom():Bs-a.run<15&&Bs-a.run>-3?0:1,low:()=>a.place===3&&a.mode!=="title"?Nt.low():0,test:{sharks:j,critters:It,wild:Sn,flock:Nt,met:d,FOOD:pn,hp:L,SIP:q,BEASTS:R,get toss(){return Mt},get bite(){return $},get shop(){return ye},get chest(){return jt},petals:Ut,hats:vt}}}var{sin:_s,cos:O3,max:Wl,min:Gv,abs:a1,exp:qv,PI:Wh}=Math,h1=(n,e,t)=>n<e?e:n>t?t:n,Ni=(n,e,t)=>n+(e-n)*t,Z0=(n,e)=>1-qv(-n*e),k3=n=>(n=h1(n,0,1),n*n*(3-2*n)),l1=n=>(n=h1(n,0,1)-1,1+2.4*n*n*n+1.4*n*n),ou=.53,K0=3.4,c1=.72,qa=-.3,u1=.88,j0=[0,1.36,2.66],Q0=.78;function Xv(n,e,t,i,s){let r=new Rt,o=new Rt,l=[...ho];r.visible=!1,r.add(o);let a=(p,E,D)=>{let R=new _t(p,E);return R.frustumCulled=!1,D.add(R),R},c=p=>{let E=new Rt;return p.add(E),E},g={},m=(p,E,D,R=i)=>{let[P,k]=g[p]||(g[p]=Yc(n,e,p,E));return a(P,t.mats[E==="teal"?0:1],D),a(k,R,D),D},h=m("botCab","teal",c(o)),x=m("botNose","teal",c(o)),b=a(n.get("botHips"),i,o),A=m("botHead","teal",c(o),s);A.rotation.order="YXZ";let f=[-1,1].map(p=>{let E=m("botArm","teal",c(o),s),D=c(E);a(g.botFore?g.botFore[0]:(g.botFore=Yc(n,e,"botFore","tray"))[0],t.mats[1],D);let R=g.botCuff||(g.botCuff=Yc(n,e,"botFore","teal",g.botFore[1]));return a(R[0],t.mats[0],D),a(R[1],s,D),D.position.y=-1.02,{g:E,fore:D,s:p,x:0,z:.2,b:.5}}),d=[-1,1].map((p,E)=>{let D=c(r),R=m(E?"botLegR":"botLegL","tray",c(D)),P=m("botBoot","teal",c(D)),k=[E,E+2].map(L=>({m:a(n.get("wheel"),s,D),from:y0[L],z:L<2?-.6:.6}));return{g:D,tray:R,boot:P,wheels:k,s:p,x:0,z:0}}),y=a(n.get("key"),s,o),w=0,_=0,T=0,S=0;return{root:r,torso:o,head:A,seat:l,key:y,land(p){_=Gv(1,p)},step(p,E,{k:D,speed:R,steer:P=0,lean:k=0,up:L=0,party:I=!1,five:O=0,face:V=0,look:v=0,spin:$=0,roll:z=0,still:F=!1}){let J=(Pe,pe)=>k3((D-Pe)/(pe-Pe)),K=l1(J(.08,.66)),q=J(.1,.6),G=J(.3,.66),ne=l1((D-.48)/.34),se=l1((D-.7)/.3),Se=Gv(1,R/9)*J(.8,1),j=Math.floor(w*2);w+=p*(R>.5?.55+.35*Se:0);let qe=_s(w*2*Wh)*Se,Ke=L>.5&&D>.8?1:0;_*=qv(-5*p),S+=(Ke-S)*Z0(12,p);let et=_*O3(_*9)*.16;r.scale.set(Ni(1,u1,K)*(1+et*.4),Ni(1,u1,K)*(1-et),Ni(1,u1,K)*(1+et*.4)),T+=(V-T)*Z0(5,p),r.rotation.set(0,T,0),r.position.x=.24*qe*J(.8,1);let Ht=F?.05*a1(_s(E*5.2))+(I?.22*a1(_s(E*7)):0):.1*a1(qe),ae=Ni(ou,K0,K);o.position.set(0,ae+(Ht-.16*J(0,.1)*(1-J(.1,.3)))*(D<1?D:1),qa),o.rotation.set((.1*Se-.16*S)*J(.7,1),-.16*qe,(-k*1.4-.1*qe+(F?(I?.1:.03)*_s(E*(I?7:2.1)):0))*J(.6,1),"YXZ"),h.position.set(0,-ou,-qa),x.position.set(0,-ou,-qa+.95*J(.34,.74)),b.scale.setScalar(Wl(.01,G)),A.position.set(0,Ni(.9,1.77,se),-.34),A.scale.setScalar(Wl(.01,se)),A.rotation.set(-.1*Se+.05*_s(E*2.3)+.12*S,h1(v-P*1.2,-1,1),.07*_s(E*1.7)+.1*qe),f.forEach(Pe=>{let pe=Pe.s*qe,de=.75*pe,Ve=.3+.12*Se,ve=.75+.35*pe;S>.5?(de=-.2,Ve=2.35+.18*_s(E*17+Pe.s),ve=.25):O===Pe.s?(de=.55,Ve=1.75+.1*_s(E*9),ve=.35):I?(de=.2,Ve=Pe.s>0?2.45+.35*_s(E*9):1.5+.35*_s(E*7),ve=Pe.s>0?.35+.3*_s(E*9):.9):F&&(de=.08*_s(E*2.1),Ve=.28+.05*_s(E*2.1+Pe.s),ve=.45);let ue=Z0(11,p);Pe.x+=(de-Pe.x)*ue,Pe.z+=(Ve-Pe.z)*ue,Pe.b+=(ve-Pe.b)*ue,Pe.g.position.set(Pe.s*Ni(.5,1.42,ne),Ni(.9,1.47,ne),Ni(0,-.25,ne)),Pe.g.scale.setScalar(Wl(.01,ne)),Pe.g.rotation.set(Pe.x,0,Pe.s*Pe.z*J(.5,.95)),Pe.fore.rotation.set(Pe.b,0,0)}),d.forEach(Pe=>{let pe=Wl(0,-Pe.s*qe),de=Wl(0,Pe.s*qe),Ve=S*Pe.s,ve=-.42*pe+.16*de,ue=.26*pe;S>.01&&(ve=Ni(ve,.75*Ve,S),ue=Ni(ue,.1,S)),F&&I&&(ve=0,ue=.1*Wl(0,Pe.s*_s(E*7)));let De=Z0(Ke?10:16,p),Je=J(.7,1);Pe.x+=(ve-Pe.x)*De,Pe.z+=(ue-Pe.z)*De,Pe.g.position.set(Pe.s*c1,ae,qa),Pe.g.rotation.set(Pe.x*Je,-Pe.s*.3*pe*Je,Pe.s*Pe.z*Je),Pe.tray.position.set(-Pe.s*Ni(c1,.6,q),Ni(-ou,.1,q),Ni(-qa,-1.05,q)),Pe.tray.rotation.x=Wh/2*q,Pe.tray.scale.z=Ni(1,.77,q),Pe.boot.position.set(0,-K0,-.05),Pe.boot.scale.setScalar(Wl(.01,G)),G<1&&(Pe.boot.position.y=Ni(-ae+.5,-K0,G)),Pe.wheels.forEach(B=>{let ot=J(.12,.6);B.m.position.set(Ni(B.from[0]-Pe.s*c1,0,ot),Ni(B.from[1]-ae,.52-K0,ot)+.5*_s(ot*Wh),Ni(B.from[2]-qa,B.z-.05,ot)),B.m.rotation.x=z})});let Le=J(.2,.62);y.position.set(0,Ni(j0[1]-ou,.7,Le)+.6*_s(Le*Wh),Ni(j0[2]-qa,.52,Le)),y.rotation.z=$,y.scale.setScalar(Ni(Q0,1.15,Le));let $e=J(.18,.78);return l[0]=Ni(ho[0],-1.42,$e),l[1]=Ni(ho[1]-ou,1.84,$e)+1.3*_s($e*Wh),l[2]=Ni(ho[2]-qa,-.25,$e),Se>.2&&!Ke&&Math.floor(w*2)!==j}}}var{sin:Us,cos:Gh,exp:z3,max:lu,min:au,abs:cu,hypot:jv,floor:B3,PI:Qv}=Math,tp={surf:[.62,2.29,-.55,0],duck:[0,1.52,-1.9,0],teddy:[0,1.29,-2.8,0],horns:[0,1.62,-2.9,0],cat:[-.3,2.32,-.55,0],sunnies:[0,1.86,-1.4,0],flowers:[0,0,0,1],dog:[.5,1.07,1.72,1],flag:[-1,2.44,.14,1],balloons:[-1.08,1.5,2.5,1],pinwheel:[.96,2.44,.14,1],rocketL:[-1.36,1.18,1.18,1],rocketR:[1.36,1.18,1.18,1]},ep=Object.keys(tp),e_=(n,e)=>{let t=new Map,i=[],s=[],r=[],o=[];for(let l=0;l<n.idx.length;l+=3){let a=[n.idx[l],n.idx[l+1],n.idx[l+2]];if(a.every(c=>e(n.pos[c*3],n.pos[c*3+1],n.pos[c*3+2])))for(let c of a){let g=t.get(c);g===void 0&&(g=i.length/3,t.set(c,g),i.push(...n.pos.slice(c*3,c*3+3)),s.push(...n.nrm.slice(c*4,c*4+4)),r.push(...n.col.slice(c*4,c*4+4))),o.push(g)}}return{pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}};function ra(n,e,t,i=1e9){let{pos:s,idx:r}=n,[o,l,a]=e,[c,g,m]=t,h=i,x=-1;for(let T=0;T<r.length;T+=3){let S=r[T]*3,p=r[T+1]*3,E=r[T+2]*3,D=s[p]-s[S],R=s[p+1]-s[S+1],P=s[p+2]-s[S+2],k=s[E]-s[S],L=s[E+1]-s[S+1],I=s[E+2]-s[S+2],O=g*I-m*L,V=m*k-c*I,v=c*L-g*k,$=D*O+R*V+P*v;if(cu($)<1e-12)continue;let z=o-s[S],F=l-s[S+1],J=a-s[S+2],K=(z*O+F*V+J*v)/$;if(K<0||K>1)continue;let q=F*P-J*R,G=J*D-z*P,ne=z*R-F*D,se=(c*q+g*G+m*ne)/$;if(se<0||K+se>1)continue;let Se=(k*q+L*G+I*ne)/$;Se>1e-4&&Se<h&&(h=Se,x=T)}if(x<0)return null;let[b,A,f]=[r[x]*3,r[x+1]*3,r[x+2]*3],d=[0,1,2].map(T=>s[A+T]-s[b+T]),y=[0,1,2].map(T=>s[f+T]-s[b+T]),w=[d[1]*y[2]-d[2]*y[1],d[2]*y[0]-d[0]*y[2],d[0]*y[1]-d[1]*y[0]],_=jv(...w)||1;return{p:[o+c*h,l+g*h,a+m*h],n:w.map(T=>T/_),d:h}}var t_=(n,e)=>{let t=0,i=0;for(let{m}of n)t+=m.pos.length/3,i+=m.idx.length;let s=new Float32Array(t*3),r=new Int8Array(t*4),o=new Uint8Array(t*4),l=new Uint16Array(i),a=new he,c=0,g=0;for(let{m,at:h,q:x,size:b}of n){let A=m.pos.length/3;for(let f=0;f<A;f++)a.fromArray(m.pos,f*3).multiplyScalar(b).applyQuaternion(x).add(h).toArray(s,(c+f)*3),a.set(m.nrm[f*4],m.nrm[f*4+1],m.nrm[f*4+2]).applyQuaternion(x),r[(c+f)*4]=a.x,r[(c+f)*4+1]=a.y,r[(c+f)*4+2]=a.z,r[(c+f)*4+3]=m.nrm[f*4+3];o.set(m.col,c*4);for(let f=0;f<m.idx.length;f++)l[g+f]=m.idx[f]+c;c+=A,g+=m.idx.length}return e({pos:s,nrm:r,col:o,idx:l})},Yv=null,$v=new he(0,0,1),Jv=new he(0,1,0);function H3(n,e,t){Yv||=[-.72,-.24,.24].map(r=>{let o=e_(n.toyGarland,(a,c,g)=>cu(a-r)<.235&&g>2.62),l=o.pos.slice();for(let a=0;a<l.length;a+=3)l[a]-=r,l[a+1]-=1.33+.05*Us((r+.72)/.48*2),l[a+2]-=2.745;return{...o,pos:l}});let i=[],s=(r,o)=>{let l=ra(e,r,o);if(!l)return;let a=i.length,c=new he(...l.n);c.dot(new he(...o))>0&&c.negate(),i.push({m:Yv[a%3],at:new he(...l.p),q:new Kn().setFromUnitVectors($v,c).multiply(new Kn().setFromAxisAngle($v,a*1.3)),size:t.size||1})};(t.side||[]).forEach((r,o)=>{for(let l of[-1,1])s([l*4,t.y+(t.wave??.05)*Us(o*2.2+l),r],[-l,0,0])});for(let[r,o]of t.back||[])s([r,o,6],[0,0,-1]);for(let[r,o]of t.top||[])s([r,6,o],[0,-1,0]);return t_(i,Xt)}function np(n,e,{low:t=.9,n:i=42,keep:s=[],size:r=1}){let{pos:o,idx:l}=e,a=[],c=0,g=7,m=()=>(g=g*16807%2147483647)/2147483647,h=[],x=new he,b=new he,A=new he,f=new he,d=new he,y=new he;for(let w=0;w<l.length;w+=3)f.fromArray(o,l[w]*3),d.fromArray(o,l[w+1]*3),y.fromArray(o,l[w+2]*3),c+=b.subVectors(d,f).cross(A.subVectors(y,f)).length(),a.push(c);for(let w=0;w<i*9&&h.length<i;w++){let _=m()*c,T=0,S=a.length-1;for(;T<S;){let P=T+S>>1;a[P]<_?T=P+1:S=P}let p=T*3;f.fromArray(o,l[p]*3),d.fromArray(o,l[p+1]*3),y.fromArray(o,l[p+2]*3);let E=m(),D=m();E+D>1&&(E=1-E,D=1-D),b.subVectors(d,f),A.subVectors(y,f);let R=b.clone().cross(A).normalize();x.copy(f).addScaledVector(b,E).addScaledVector(A,D),!(x.y<t||R.y<-.25||s.some(([P,k,L,I=.62])=>jv(x.x-P,(x.y-k)*.5,x.z-L)<I)||h.some(P=>P.at.distanceToSquared(x)<.2*r*r))&&(ra(e,[x.x+R.x*.02,x.y+R.y*.02,x.z+R.z*.02],[R.x,R.y,R.z],2.4)||h.push({m:n.woolTuft,at:x.clone(),q:new Kn().setFromUnitVectors(Jv,R).multiply(new Kn().setFromAxisAngle(Jv,m()*6)),size:r*(.62+m()*.42)}))}return t_(h,Xt)}var V3=[.62,2.39,-.455],Zv=[-.595,.595],f1=new ts(0,0,0,"YXZ"),Kv=new Kn;function W3(n,[e,t,i]){let s=i.size||1,r=i.turn||0,o=i.side||0,l=i.tip||0,a=[],c=[],g=new he,m=(p,E,D)=>Kv.setFromEuler(f1.set(p,E,D,"YXZ")),h=(p,E)=>{let D;if(o){let R=i.y-E*Gh(l)-p*Us(l),P=t+p*Gh(l)-E*Us(l),k=ra(n,[o*9,R,P],[-o,0,0]);D=k&&k.p[0]*o>0?[k.p[0],R,P]:null}else{let R=e+Us(r)*p+Gh(r)*E,P=t+Gh(r)*p-Us(r)*E,k=ra(n,[R,9,P],[0,-1,0]);D=k?[R,k.p[1],P]:null}return D&&{l:p,a:E,q:D,up:o?D[0]*o:D[1]}};for(let p of Zv)for(let E of[-.24,0,.24])for(let D of[-.1,0,.1]){let R=h((p+D)*s,E*s);R&&a.push(R)}for(let p=-1.44;p<1.46;p+=.12)for(let E of[-.18,0,.18]){let D=h(p*s,E*s*(cu(p)>1.1?.5:1)),R=(p+.095)/1.6;D&&c.push({q:D.q,u:(.155-(R<0?.17:.06)*R*R)*s})}let x=p=>lu(-9,...a.filter(p).map(E=>E.up)),b=x(p=>p.l<0),A=x(p=>p.l>0),f=Zv[1]*2*s,d=!i.flat&&b>-9&&A>-9?(b-A)/f:0,y=o&&!i.flat&&a.length?(x(p=>p.a<-.1*s)-x(p=>p.a>.1*s))/(.48*s):0;o?m(l,-Math.atan(d)*o,o*(-Qv/2+Y3(Math.atan(y),.6))):m(Math.atan(d),r,0);let w=f1.clone(),_=new he(0,1,0).applyQuaternion(Kv),T=new he(e,o?i.y:0,t),S=-1e9;for(let{q:p,u:E=0}of[...a,...c])S=lu(S,g.set(...p).sub(T).dot(_)-E);return T.addScaledVector(_,S-.025+(i.out||0)),{at:[T.x,T.y,T.z],tip:w.x,turn:w.y,roll:w.z,size:s}}var G3=null,q3=(n,[e,t,i])=>{let s=new Map;for(let r=0;r<n.pos.length;r+=3){let o=n.pos[r+1]-t;if(o>.13)continue;let l=n.pos[r]-e,a=n.pos[r+2]-i,c=`${Math.round(l/.09)},${Math.round(a/.09)}`,g=s.get(c);(!g||o<g[1])&&s.set(c,[l,o,a])}return[...s.values()]};function X3(n,e,[t,,i,s={}]){let r=s.size||1,o=.75*r,{pos:l,idx:a}=n,c=[],g=new ts(0,0,0,"YXZ"),m=new he,h=new Map;for(let f=0;f<a.length;f+=3){let[d,y,w]=[a[f]*3,a[f+1]*3,a[f+2]*3];au(l[d],l[y],l[w])<t+o&&lu(l[d],l[y],l[w])>t-o&&au(l[d+2],l[y+2],l[w+2])<i+o&&lu(l[d+2],l[y+2],l[w+2])>i-o&&c.push(a[f],a[f+1],a[f+2])}let x=(f,d)=>{let y=Math.round(f/.04),w=Math.round(d/.04),_=y*4096+w;if(!h.has(_)){let T=ra({pos:l,idx:c},[y*.04+.003,9,w*.04+.003],[0,-1,0]);h.set(_,T?T.p[1]:-9)}return h.get(_)},b=s.lean??.5,A=null;for(let f=-b;f<b+.01;f+=b/5||1)for(let d of s.level?[0]:[-.2,-.1,0,.1,.2]){g.set(f,s.turn||0,d);let y=e.map(T=>(m.set(...T).multiplyScalar(r).applyEuler(g),m.y-x(t+m.x,i+m.z))),w=au(...y),_=0;for(let T of y)_+=au(T-w,.3*r);_=_/y.length+.02*r*(cu(f)+cu(d)),(!A||_<A.air)&&(A={air:_,y:-w,tip:f,roll:d})}return{...s,at:[t,A.y-(s.sink??.03)*r,i],tip:A.tip,turn:s.turn||0,roll:A.roll,size:r}}var Y3=(n,e)=>lu(-e,au(e,n));function n_(n,e,t){let i=bt({lump:.4,freq:.7,round:!0}),s={},r=(R,P,k)=>{let L=new _t(R,i);return k&&L.position.set(...k),L.frustumCulled=!1,P.add(L),L},o=(R,P,k)=>r(n.get(R),P,k);for(let R of ep){let P=new Rt,k=new Rt;P.rotation.order="YXZ",P.add(k),k.visible=!1,s[R]={seat:P,g:k,t:9}}let l=(R,P,k)=>r(k||n.get(R),s[P].g,tp[P].slice(0,3).map(L=>-L)),a=[l("toySurf","surf"),r(n.get("toyBoard"),s.surf.g,V3.map(R=>-R))];l("toyDuck","duck"),l("toyTeddy","teddy"),l("toyHorns","horns"),l("toyPuss","cat"),l("toySunnies","sunnies");let c=l("toyGarland","flowers"),g=c.geometry,m=s.dog.g,h=o("pup",m),x=o("pupHead",m,[0,.78,-.06]),b=o("pupTail",m,[0,.2,.33]),A=s.flag.g,f=s.balloons.g;o("toyFlag",A),o("balloons",f);let d=s.pinwheel.g;o("pinStick",d);let y=o("pinWheel",d,[0,.9,.07]),w=["rocketL","rocketR"].map((R,P)=>(l("",R,Xt(e_(e.toyRockets,k=>P?k>0:k<0))),o("flame",s[R].g,[0,0,.92]))),_=R=>R==="rockets"?[s.rocketL,s.rocketR]:[s[R]],T=new Map,S=R=>{let P=R.c.toys,k={};for(let L of ep){if(L==="flowers"){k[L]=R.id==="ute"?{to:t[1],at:[0,0,0],geo:g}:P.flowers?{to:R.seatFor(P.flowers.on,1),at:[0,0,0],geo:H3(e,R.surface(P.flowers.on),P.flowers)}:null;continue}let I=R.id==="ute"?tp[L]:L==="rocketL"&&P.rockets?[P.rockets[0]&&-P.rockets[0],...P.rockets.slice(1)]:L==="rocketR"?P.rockets:P[L];if(!I){k[L]=null;continue}let[O,V,v,$={}]=I;if(R.id==="ute"){k[L]={to:t[$],at:[O,V,v],turn:L==="dog"?-.25:0};continue}if(L==="surf"&&typeof v=="object"){k[L]={to:R.seatFor(v.on,V),...W3(R.surface(v.on),I)};continue}if(O===null){let z=L==="rocketL"?-1:1,F=ra(R.surface($.on),[z*6,V,v],[-z,0,0]);O=F?F.p[0]-z*.02:z}if(V===null&&L==="cat"){k[L]={to:R.seatFor($.on,v),...X3(R.surface($.on),G3||=q3(e.toyPuss,tp.cat),I)};continue}if(V===null){let z=ra(R.surface($.on),[O,9,v],[0,-1,0]);V=z?z.p[1]:1}k[L]={to:R.seatFor($.on,v),at:[O,V,v],...$}}if(P&&k.surf&&((P.rockets||[])[3]||{}).board){let{at:L,tip:I,turn:O,roll:V,size:v}=k.surf,$=new he(0,1,0).applyEuler(f1.set(I,O,V,"YXZ")).multiplyScalar(.13*v+.2*P.rockets[3].size);k.rocketB=[L[0]+$.x,L[1]+$.y,P.rockets[2]+.1]}return T.set(R,k),k},p=null,E=[],D=()=>{let R=p&&T.get(p);R&&R.rocketB&&s.rocketR.seat.position.set(...E.includes("surf")?R.rocketB:R.rocketR.at)};return{all:s,fit(R){if(p===R)return;p=R;let P=T.get(R)||S(R);a.forEach((k,L)=>{k.visible=R.id==="ute"==!L});for(let k of ep){let{seat:L}=s[k],I=P[k];if(!I){L.removeFromParent();continue}I.to.add(L),L.position.set(...I.at),L.rotation.set(I.tip||0,I.turn||0,I.roll||0),L.scale.setScalar(I.size||1),I.geo&&(c.geometry=I.geo)}D()},show(R){E=R;for(let{id:P}of vr)for(let k of _(P))k.g.visible=R.includes(P);D()},pop(R){for(let P of _(R))P.g.visible=!0,P.t=0},boost:0,get flames(){return w},get lit(){return s.rocketL.g.visible},step(R,P,k,L,I){let O=au(1,k/9),V=.2+.8*O;for(let v of ep){let $=s[v];$.t>1.2||($.t+=R,$.g.scale.setScalar($.t>1.2?1:lu(.01,1-z3(-$.t*6)*Gh($.t*15))))}m.visible&&(x.rotation.set(.1*Us(P*2.3),I*.8,.1*Us(P*1.3)),b.rotation.z=.7*Us(P*13),h.rotation.z=-L*.25,m.position.y=.03*cu(Us(P*9))*O),A.visible&&A.rotation.set(.1*V+.05*Us(P*7),.35*Us(P*6)*V,.07*Us(P*5)-L*.4),f.visible&&f.rotation.set(.32*V+.08*Us(P*2.7),0,.12*Us(P*2.1)-L*.6+.12),d.visible&&(y.rotation.z-=R*(1.2+k*1.1)),s.rocketL.g.visible&&w.forEach((v,$)=>{let z=this.boost,F=1+.55*z;v.scale.set(F,F,.45+.75*O+1.5*z+(.18+.22*z)*Us(P*31+$*2)),v.rotation.z=B3(P*12+$)*1.3%(Qv*2)})}}}var Gl="own",s_=n=>n.map(e=>(e/255)**2),d1=n=>{let[e,t,i]=s_(n);return .3*e+.55*t+.15*i};function uu(n,e){let t=e.map(c=>typeof c=="string"?Vs(Js[c]):c),i=d1(t[0]),s=n.attributes.col.array,r=s.length/4,o=new Uint8Array(r*2),l=new Map(t.map(c=>[c.join(),[255,i_(d1(c)/i)]]));for(let c=0;c<r;c++){let g=[s[c*4],s[c*4+1],s[c*4+2]],m=g.join(),h=l.get(m);h||l.set(m,h=$3(g,t)?[255,i_(d1(g)/i)]:[0,128]),o[c*2]=h[0],o[c*2+1]=h[1]}let a=new Ii;for(let c in n.attributes)a.setAttribute(c,n.attributes[c]);return a.setAttribute("coat",new si(o,2,!0)),a.setIndex(n.index),a.boundingSphere=n.boundingSphere,a}var i_=n=>Math.round(Math.max(.35,Math.min(1.35,n))/2*255),$3=(n,e)=>e.some((t,i)=>e.some((s,r)=>{if(r<=i)return!1;let o=s.map((a,c)=>a-t[c]),l=Math.max(0,Math.min(1,o.reduce((a,c,g)=>a+c*(n[g]-t[g]),0)/o.reduce((a,c)=>a+c*c,0)));return t.every((a,c)=>Math.abs(a+o[c]*l-n[c])<5)}));function ip({front:n=2.8,back:e=2.8,low:t=.6,high:i=1.3}={}){let s={uCoat:{value:new he(1,1,1)},uKind:{value:0},uBare:{value:1},uShape:{value:new vi(-n,(n+e)*.8,t,i)}},r={id:Gl,mat(o,[l,a,c]=[0,0,0],g=1){let m=bt({round:!0,...o,coat:!0});return Object.assign(m.uniforms,s,{uAt:{value:new vi(l,a,c,g)}}),m},set(o){let l=Ws.find(a=>a.id===o);r.id=l?o:Gl,s.uBare.value=l?0:1,s.uKind.value=l&&l.kind||0,l&&s.uCoat.value.set(...s_(Vs(l.c)))}};return r}var{sin:oi,cos:ap,max:hu,min:op,abs:J3,exp:Z3,floor:qh,PI:Ki}=Math,oa=(n,e)=>1-Z3(-n*e),ql=(n,e,t)=>n+(e-n)*t,Xh=(n,e,t)=>n<e?e:n>t?t:n,sp=n=>(n=Xh(n,0,1),n*n*(3-2*n)),K3=n=>"car"+n[0].toUpperCase()+n.slice(1);function j3(n,e,t){let{pos:i,nrm:s,col:r,idx:o}=n,l=[],a=[],c=[],g=[],m=new Map,h=A=>(i[A*3+2]-e)*t,x=A=>{let f=m.get(A);if(f===void 0){f=l.length/3,m.set(A,f),l.push(i[A*3],i[A*3+1],i[A*3+2]);for(let d=0;d<4;d++)a.push(s[A*4+d]),c.push(r[A*4+d])}return f},b=(A,f)=>{let d=A<f?`${A},${f}`:`${f},${A}`,y=m.get(d);if(y===void 0){let w=h(A)/(h(A)-h(f));y=l.length/3,m.set(d,y);for(let _=0;_<3;_++)l.push(ql(i[A*3+_],i[f*3+_],w));for(let _=0;_<4;_++)a.push(Math.round(ql(s[A*4+_],s[f*4+_],w))),c.push(Math.round(ql(r[A*4+_],r[f*4+_],w)))}return y};for(let A=0;A<o.length;A+=3){let f=[o[A],o[A+1],o[A+2]],d=[];for(let y=0;y<3;y++){let w=f[y],_=f[(y+1)%3];h(w)>=0&&d.push(x(w)),h(w)>=0!=h(_)>=0&&d.push(b(w,_))}for(let y=2;y<d.length;y++)g.push(d[0],d[y-1],d[y])}return Xt({pos:new Float32Array(l),nrm:new Int8Array(a),col:new Uint8Array(c),idx:l.length/3>65535?new Uint32Array(g):new Uint16Array(g)})}function c_({kit:n,M:e,ute:t,scene:i,fetchFile:s}){let r={lump:.45,freq:.36},o={lump:.4,freq:.7},l=bt({lump:.4,freq:.7,round:!0}),a={},c={},g=(f,d,y=l,w)=>{let _=new _t(n.get(f,w),y);return _.frustumCulled=!1,d.add(_),_},m=(f,d)=>{let y=new Rt;return d&&y.position.set(...d),f.add(y),y},h=new Mi(2,2,5,5);h.rotateX(-Ki/2);{let f=h.attributes.uv;for(let d=0;d<f.count;d++)f.setY(d,1-f.getY(d))}let x=new _t(h,ei(null,.66));x.renderOrder=-3,x.material.depthTest=!1,x.frustumCulled=!1,x.visible=!1,x.position.y=.055,i.add(x);function b(f,d){let y=Da(f),w=K3(f),_=m(t);_.visible=!1;let T=(y.cut===void 0?[0]:[0,1]).map(()=>{let J=m(_);return{g:J,shell:m(J)}}),S=T[T.length-1],p=J=>y.cut===void 0||J<y.cut?T[0]:S,E=y.walks||y.float!==void 0?m(T[0].shell):T[0].shell,D=e[w].pos.reduce((J,K,q)=>q%3===2?hu(J,-K):J,0),R=e[w].pos.reduce((J,K,q)=>q%3===2?hu(J,K):J,0),P=ip({front:D,back:R,low:y.walks?1.1:.55,high:y.walks?1:1.3}),k=P.mat(r),L=(J,K,q,G,ne=y.coat)=>{let se=n.get(J,G),Se=new _t(uu(se,ne),P.mat(o,q));return Se.frustumCulled=!1,K.add(Se),Se},I=new _t(uu(n.get(w),y.coat),k),O=(y.wheels||[]).map(([J,K,q,G,ne,se,Se])=>{let j=p(K),qe=m(j.g,[J,q,K]),Ke=y.rims?L(ne,qe,[J,q,K],{hub:y.rims},[y.rims]):g(ne,qe,l),et=q/(ne==="wheel"?.52:.5);return Ke.scale.set(et*G,et,et),{hub:qe,w:Ke,x:J,y:q,z:K,r:q,up:0,steers:se}});I.frustumCulled=!1,E.add(I);let V=null,v={id:f,c:y,coat:P,root:_,halves:T,wheels:O,body:E,mate:y.mate,driver:y.driver,mateIn:y.walks||y.float!==void 0?E:p(y.mate[2]).shell,driverIn:y.walks||y.float!==void 0?E:p(y.driver[2]).shell,shadow:d,move:()=>!1,fleece:null,head:null,perch:null,front:0,back:0,seatFor:(J,K)=>J==="head"?v.head:y.walks||y.float!==void 0?E:p(K).shell,surface:J=>e[J==="head"?w+"Head":w],part(J){if(!(y.cut===void 0||J===!I.visible)&&(I.visible=!J,J&&!V&&(V=[-1,1].map((K,q)=>{let G=T[q].shell,ne=new _t(uu(j3(e[w],y.cut,K),y.coat),k),se=L(w+"Cut",G);return ne.frustumCulled=!1,G.add(ne),se.position.z=y.cut+K*.059,[ne,se]})),V))for(let K of V)for(let q of K)q.visible=J}};l_[f]&&(v.move=l_[f]({car:v,c:y,own:w,add:g,dab:L,group:m,fine:l,kit:n,body:E,root:_}));let[$,z,F]=y.perch;return v.front=D,v.back=R,v.perch=[$,z??(ra(e[w],[$,9,F],[0,-1,0])||{p:[0,1.4]}).p[1],F],v.fleece=new _t(np(e,e[w],{low:.95,keep:[y.mate,[y.driver[0],y.driver[1]+.6,y.driver[2]]]}),l),v.fleece.frustumCulled=!1,v.fleece.visible=!1,E.add(v.fleece),v}function A(f){return a[f]?Promise.resolve(a[f]):c[f]||=s(`rides/${f}.bin`).then(d=>{for(let[w,_]of Object.entries(ph(d)))e[w]||(e[w]=_);let y=new dr(new Uint8Array(d,d.byteLength-65536,65536),256,256,Uc);return y.magFilter=Ui,y.minFilter=Ir,y.generateMipmaps=!0,y.anisotropy=4,y.needsUpdate=!0,a[f]=b(f,y)}).catch(d=>{throw delete c[f],d})}return{load:A,made:a,shade:x,dress(f){x.material.uniforms.map.value=f.shadow,x.scale.set(f.c.shade,1,f.c.shade)}}}var rp=({hip:n,front:e,wide:t,back:i,neck:s,tail:r,beat:o,stride:l=.5,brisk:a=1,wild:c=0})=>({own:g,dab:m,group:h,body:x,car:b})=>{let A=[[-t,e],[t,e],[-t,i],[t,i]].map(([R,P])=>{let k=h(b.halves[0].shell,[R,n,P]);return m(g+"Leg",k,[R,n,P]),k}),f=h(x,s),d=h(x,r);m(g+"Head",f,s),m(g+"Tail",d,r),f.rotation.order="YXZ",b.head=f;let y=0,w=0,_=0,T=0,S=-1,p=1,E=2.2,D=0;return(R,P,k)=>{let L=k.brace?0:op(1,k.speed/9),I=k.speed>.4&&!k.brace?(1.1+L*1.9)*a:0,O=qh(y*2),V=k.up>.4&&!k.brace,v=k.fun>0&&!c?oi((1.6-k.fun)/1.6*Ki):0;y+=I*R;let $=0,z=0,F=0;if(c){let se=k.brace||V||k.dive>.05||k.shock;k.fun>D+.5&&!se&&(S=0,p=1.45),D=k.fun,S>=0?(S+=R/(.95*p),(S>1||se)&&(S=-1,E=2.4+2.2*Math.random())):I&&L>.4&&!se&&(E-=R)<0&&(S=0,p=.85+.25*Math.random()),S>=0&&($=oi(Ki*Xh(S/.4,0,1)),z=oi(Ki*Xh((S-.3)/.62,0,1)),F=oi(Ki*S)*p)}let J=(.24*$-.42*z)*p,K=ap(J),q=oi(J);A.forEach((se,Se)=>{let j=(y+o[Se])*2*Ki,qe=k.brace?(Se<2?.13:-.13)+.035*oi(P*2.3+Se%2*Ki):V?Se<2?ql(.8,1.4,k.dive):-.8:z>.02&&Se>1?ql(oi(j)*.4,-1.45,z):$>.02&&Se<2?1.15*$:v&&Se<2&&T?1.1*v+.25*oi(P*14+Se*3):I?oi(j)*(.14+l*L):0;if(se.rotation.x+=(qe-se.rotation.x)*oa(V?9:30,R),se.position.y=n+(V||!I?0:hu(0,ap(j))*.16*L),c){let Ke=Se<2?e:i,et=n*K-Ke*q+.32*F-n;se.position.z=n*q+Ke*K,se.position.y+=hu(Se<2?-.16:0,et)}});let G=I?J3(oi(y*2*Ki+.6)):0;T=a>1?1:0,x.position.y=G*.12*L+.02*oi(P*2.1)+.3*v*T+.32*F,x.rotation.set((I?.03*L*oi(y*4*Ki):0)+.2*v*T+J,0,k.brace?.035*oi(P*2.3):.022*L*oi(y*2*Ki));let ne=.5*oi(P*.7)*hu(0,oi(P*.23));return w+=((k.look!==null?Xh(k.look,-.8,.8):-k.steer*1.1+ne)*(1-k.dive)-w)*oa(4,R),_+=((k.shock?.35:.05*oi(P*1.5)+.07*oi(y*4*Ki+1)*L+.42*v*(1-T))-.5*k.dive+.3*$-.45*z-_)*oa(9,R),f.rotation.set(_,w,.04*oi(P*1.9)),d.rotation.set(-.35*L-.1*oi(P*2.3)-1.3*z,0,.42*oi(P*3.1)*(.5+.5*oi(P*.9))),!!I&&!V&&qh(y*2)!==O}},r_=({own:n,add:e,fine:t,car:i,group:s},[r,o,l])=>{let a=[-.44,.44].map((g,m)=>{let h=s(i.halves[l<i.c.cut?0:1].shell,[r+g,o,l]);return e(n+"Lamp",h,t,m?void 0:{lampBlue:[236,52,40]}),h}),c=0;return(g,m,h)=>(c+=g*(h.fun>0||h.party?2.6:1.3),a.forEach((x,b)=>{let A=hu(0,oi((c+b*.5)*2*Ki));x.scale.set(1+.22*A,.86+.42*A,1+.22*A)}),!1)},p1=[.46,1.46,-.72],o_=[0,1.78,-1.62],Q3=[0,-1.42,0],a_=[[.62,.02,.02],[-.1,.36,.3],[-.34,1.72,1.7]],eT=n=>{let e=Xh(n,-1,1),t=e<0?0:1,i=e<0?e+1:e;return a_[t].map((s,r)=>ql(s,a_[t+1][r],i))},l_={cow:rp({hip:1.16,front:-.66,wide:.38,back:.98,neck:[0,1.66,-.86],tail:[0,1.8,1.36],beat:[0,.5,.55,.05]}),unicorn:rp({hip:1.28,front:-.62,wide:.29,back:.84,neck:[0,1.72,-.72],tail:[0,1.82,1.22],beat:[0,.5,.55,.05],stride:.62,brisk:1.12}),camel:rp({hip:1.36,front:-.66,wide:.3,back:.88,neck:[0,1.74,-.92],tail:[0,1.8,1.18],beat:[0,.5,.08,.58],stride:.46,brisk:.86}),bull:rp({hip:1.16,front:-.68,wide:.4,back:.98,neck:[0,1.62,-.92],tail:[0,1.8,1.36],beat:[0,.5,.55,.05],stride:.56,brisk:1,wild:1}),dodgem({own:n,add:e,car:t,group:i}){let s=i(t.halves[1].shell,[0,3.66,1]),r=e(n+"Spark",s);return(o,l,a)=>{let c=qh(l*11),g=oi(c*12.9898)*43758.5453,m=g-qh(g),h=a.fun>0||a.speed>1&&m<.42;return s.visible=h,h&&(s.rotation.set(m*7,m*40,0),s.scale.setScalar(.55+.75*m+(a.fun>0?.5:0)),r.position.y=.03),!1}},fire(n){let e=r_(n,[0,2.5,-1.94]),t=n.group(n.car.halves[1].shell,[.52,2.44,2.62]);n.add(n.own+"Ladder",t);let i=0;return(s,r,o)=>(e(s,r,o),i+=((o.fun>0?1:o.party?.55+.35*oi(r*2.4):0)-i)*oa(4.5,s),t.rotation.x=(.95*i+.004*oi(r*17)*op(1,o.speed/9))*(1-o.dive),!1)},ambo:n=>r_(n,[0,2.59,-.62]),hover({own:n,add:e,group:t,body:i}){let s=[-.6,.6].map(o=>{let l=t(i,[o,1.52,2]);return e(n+"Fan",l),l}),r=0;return(o,l,a)=>(r+=o*(9+a.speed*1.6+(a.fun>0?14:0)),s.forEach((c,g)=>{c.rotation.z=g?r:-r}),!1)},ship({add:n,group:e,body:t}){let i=[-.92,.92].map(s=>{let r=e(t,[s,.7,1.9]);return n("flame",r).scale.setScalar(1.35),r});return(s,r,o)=>{let l=op(1,o.speed/9)+(o.fun>0?.8:0);return i.forEach((a,c)=>{a.scale.set(1,1,.45+.75*l+.18*oi(r*31+c*2)),a.rotation.z=qh(r*12+c)*1.3%(Ki*2)}),!1}},digger({c:n,own:e,add:t,dab:i,group:s,fine:r,root:o,car:l}){let a=s(l.halves[0].shell,p1),c=s(a,o_),g=s(c,Q3);i(e+"Boom",a,p1),i(e+"Dipper",c,p1.map((E,D)=>E+o_[D])),t(e+"Bucket",g);let m=0,h=0,x=0,b=0,A=0,f=0;l.arm=a,l.bucket=g;let d=26,y=1.32,w=.345,_=2*Ki*w+4*y,T=t(e+"Pad",o).geometry;o.children.pop();let S=[0,1].map(E=>{let D=new Xi(T,r,d*2);return D.frustumCulled=!1,D.instanceMatrix.setUsage(hl),l.halves[E].g.add(D),D}),p=new Rr;return(E,D,R)=>{f+=R.speed*E;let P=op(1,R.speed/9),k=R.dive,L=R.fun>0?1-R.fun/1.6:0,I=L?sp(L/.26)*(1-sp((L-.56)/.4)):0,O=L?sp((L-.28)/.3)*(1-sp((L-.86)/.14)):0,V=oa(9,E),v=R.party&&!L?.5+.5*oi(D*6):R.lift||0;m+=(v-m)*oa(5.5,E),h+=((R.swing||0)-h)*oa(5,E);let[$,z,F]=eT(ql(m,-1,I)*(1-k));x+=($+.03*oi(D*1.3)+.02*P*oi(D*9)+.3*k-x)*oa(14,E),b+=(z+.04*oi(D*1.3+1)+.5*k-b)*oa(14,E),A+=(F+.04*oi(D*1.7)+.95*O-A)*V,a.rotation.set(-x,-R.steer*.35-.42*h,0),c.rotation.x=b,g.rotation.x=-A;let J=[0,0];for(let K=0;K<d*2;K++){let q=(K%d/d*_-f)%_;q<0&&(q+=_);let G,ne,se;if(q<2*y)G=2*w,ne=y-q,se=0;else if(q<2*y+Ki*w){let j=(q-2*y)/w;G=w+w*ap(j),ne=-y-w*oi(j),se=j}else if(q<4*y+Ki*w)G=0,ne=-y+q-2*y-Ki*w,se=Ki;else{let j=(q-4*y-Ki*w)/w;G=w-w*ap(j),ne=y+w*oi(j),se=Ki+j}let Se=ne<n.cut?0:1;p.position.set(K<d?-.82:.82,G+.075,ne),p.rotation.set(se,0,0),p.updateMatrix(),S[Se].setMatrixAt(J[Se]++,p.matrix)}return S.forEach((K,q)=>{K.count=J[q],K.instanceMatrix.needsUpdate=!0}),!1}}};var{sin:bs,cos:u_,max:h_,min:tT,abs:f_,exp:nT,PI:Xl}=Math,Yh=(n=0,e=0,t=0)=>new he(n,e,t),$h=(n,e)=>1-nT(-n*e),Jh=(n,e,t)=>n+(e-n)*t,Zh=.55,Kh={mate:[0,2.76,.86],driver:[0,2.66,-.22]},iT=[[-1,-.9],[1,-.9],[-1,2],[1,2]],sT=[0,.5,.55,.05];function d_(n){let e=new Rt,t=new Rt,i=new Rt,s=new Rt,r=[Yh(),Yh(),Yh(),Yh()],{coat:o}=Da("dino"),l=ip({front:3.4,back:3.2,low:1.2,high:1.6}),a={lump:.5,freq:.2},c={lump:.4,freq:.6},g=(_,T,S,p=[0,0,0])=>{let E=new _t(uu(n.get(_),o),l.mat(T,p.map(D=>D*Zh),Zh));return E.frustumCulled=!1,S.add(E),E},m=(_,T,S)=>{let p=new _t(n.get(_),T);return p.frustumCulled=!1,S.add(p),p};e.add(t,s),t.scale.setScalar(Zh),t.add(i),g("rideBody",a,i),g("dinoNeck",{...a,neck:r},i,[0,2,-3]);let h=new Rt;h.rotation.order="YXZ",i.add(h),g("dinoHead",c,h,[0,8.3,-4.9]);let x=m("dinoJaw",bt({...c,round:!0}),h);x.position.y=-.08;let b=iT.map(([_,T])=>{let S=new Rt;return S.position.set(_,3,T),g("rideLeg",a,S,[_,3,T]),t.add(S),S}),A=m("saddle",bt({lump:.4,freq:.5,round:!0}),s),f=Yh(0,8.3,-4.9),d=0,y=0,w=0;return e.visible=!1,{root:e,deck:s,head:h,coat:l,hide(_){let T=_.rideBody,S=_.saddle,p=T.pos.length/3;return{pos:new Float32Array([...T.pos.map(E=>E*Zh),...S.pos]),idx:new Uint32Array([...T.idx,...[...S.idx].map(E=>E+p)])}},colour(_){A.geometry=n.get("saddle",{blanket:_})},step(_,T,{speed:S,steer:p,up:E,brace:D,shock:R,party:P,look:k,dive:L=0,low:I=!1}){let O=D?0:tT(1,S/9),V=S>.4&&!D?.9+O*1.75:0,v=Math.floor(d*2);d+=V*_;let $=.12+.46*O,z=E>.4&&!D;b.forEach((ne,se)=>{let Se=(d+sT[se])*2*Xl,j=D?(se<2?.1:-.1)+.03*bs(T*2.3+se%2*Xl):z?se<2?Jh(.75,1.5,L):-.75:V?bs(Se)*$:0;ne.rotation.x+=(j-ne.rotation.x)*$h(z?9:30,_),ne.position.y=3+(z||!V?0:h_(0,u_(Se))*.42*O)});let F=V?f_(bs(d*2*Xl+.6)):0,J=F*.34*O+.05*bs(T*2.1);i.position.y=J,i.rotation.set(V?.035*O*bs(d*4*Xl):0,0,.03*O*bs(d*2*Xl)),s.position.y=J*Zh,s.rotation.set(i.rotation.x*.8,0,i.rotation.z*.8);let K=.55*bs(T*.7)*h_(0,bs(T*.23)),q=k!==null?k:-p*1.5+K;w+=(q-w)*$h(4,_),f.x+=(-bs(w)*2.6-f.x)*$h(5,_),f.y+=((R?9:(I?6.6:8.3)+.35*bs(d*4*Xl)*O+.15*bs(T*1.4))-f.y)*$h(8,_),f.z=Jh(I?-5.3:-4.9,-4.2,f_(bs(w))),L&&(f.x*=1-L,f.y=Jh(f.y,3.7,L),f.z=Jh(f.z,-7.2,L),w*=1-L),h.position.copy(f);let G=R?.35:-.12+.1*bs(d*4*Xl+1)*O;return h.rotation.set(G,w*.9,.06*bs(T*1.9)),y+=((R||P?.55+.2*bs(T*14):.1+.05*bs(T*2.4))-y)*$h(14,_),x.rotation.x=-y,r[0].set(0,3.55,.1),r[3].copy(f),r[2].set(f.x+bs(w)*1.9,f.y+.7*(1-L),f.z+u_(w)*2.2),r[1].set(f.x*.12,Jh(I?5.9:6.6,3.7,L),-2.7),V&&!z&&Math.floor(d*2)!==v}}}var{sin:Cn,cos:sr,max:ci,min:To,abs:Oi,exp:m_,sign:Yl,hypot:fu,atan2:$l,asin:g_,random:g1,floor:lp,PI:Ss}=Math,Ao=(n=0,e=0,t=0)=>new he(n,e,t),ki=(n,e,t)=>n<e?e:n>t?t:n,ws=(n,e)=>1-m_(-n*e),Fr=(n,e,t)=>n+(e-n)*t,Sr=n=>(n=ki(n,0,1),n*n*(3-2*n)),Xa={hip:[.27,.6,.04],arm:[.36,1.02,-.2],tail:[0,.72,.3],neck:[0,1.22,-.06],jaw:[0,.2,-.14]},cp=1.12,m1=Ao(0,.5,-.05),x1=Ao(0,-.52,-.95),rT=Ao(0,-.47,-.57),p_=[g_(-.52/x1.length()),x1.length()],oT=new Kn().setFromAxisAngle(Ao(1,0,0),-Ss/2);function aT(n){let e=bt({lump:.4,freq:.6,round:!0}),t=new Rt,i=new Rt,s=(R,P)=>{let k=new Rt;return k.position.set(...R),P.add(k),k},r=(R,P,k)=>{let L=new _t(n.get(R),e);return L.frustumCulled=!1,k&&(L.scale.x=-1),P.add(L),L};t.scale.setScalar(cp),t.add(i),r("babyBody",i);let o=s(Xa.tail,i),l=s(Xa.neck,i),a=s(Xa.jaw,l);r("babyTail",o),r("babyHead",l),r("babyJaw",a);let c=r("babyLids",l);o.rotation.order=l.rotation.order="YXZ";let g=r("eggTop",l);g.scale.setScalar(.66),g.position.set(.04,.34,.1),g.rotation.set(-.12,.4,-.1);let m={babyPuffer:"babyBeanie",babyCoat:"babyHood"},h=(R,[P,k,L],I)=>[-1,1].map(O=>{let V=s([O*P,k,L],I);return r(R,V,O<0),V}),x=h("babyLeg",Xa.hip,t),b=h("babyArm",Xa.arm,i),A=h("babyWing",[.17,1.16,.2],i),f=Object.keys(m).map(R=>[r(R,i),r(m[R],l),...[0,1].map(P=>r(R+"Arm",b[P],!P))]),d=0,y=0,w=0,_=0,T=2,S=0,p=0,E=0,D=Ao();return{root:t,head:l,cap:g,mouth:D,skin:e,wear(R){f.forEach((P,k)=>P.forEach((L,I)=>{L.visible=k===R&&(I!==1||!g.visible)}))},land(R=1){_=R},step(R,P,{speed:k,up:L,rise:I=0,trick:O=0,kind:V=0,swim:v=0,want:$=0,look:z=[0,0],glad:F=!1,steer:J=0,eating:K=!1,fly:q=0}){let G=lp(d);d+=(2.7+.12*ci(0,I))*R*(q>.02?1:0),A.forEach((Le,$e)=>{let Pe=$e?1:-1,pe=Cn(d*2*Ss);if(Le.visible=q>.02,!Le.visible)return;let de=1.32*Sr(q)*(1+.25*Cn(To(1,q)*Ss));Le.scale.setScalar(ci(.01,de)),Le.rotation.set(.1+.22*sr(d*2*Ss),0,Pe*(.3+.78*pe)*q+Pe*1.2*(1-q))});let ne=To(1,k/7),se=L>.12&&!v,Se=v?2:k>.4?1.7+ne*2:0,j=lp(y*2);y+=Se*R;let qe=y*2*Ss,Ke=1-ne;_*=m_(-6*R);let et=_*sr(_*9)*.22+(se?-ki(I*.02,-.1,.12):0)-.02*Cn(P*2.6)*Ke,Ht=se||v?0:Oi(Cn(qe))*.13*ne+(F?Oi(Cn(P*8))*.2:0);t.scale.set(cp*(1+et*.55),cp*(1-et),cp*(1+et*.55)),i.position.y=Ht;let ae=se?-.1:-.2*ne;return i.rotation.set(Fr(ae,.5,v),0,.07*Cn(qe)*ne-J*.16+(F?.1*Cn(P*8):0)),x.forEach((Le,$e)=>{let Pe=qe+$e*Ss,pe=v?Cn(Pe)*.7+.5:se?Fr($e?.7:-.5,-.55+.28*Cn(P*7+$e*Ss),q):Se?Cn(Pe)*.95*ne:0;Le.rotation.x+=(pe-Le.rotation.x)*ws(se?12:40,R),Le.position.y=Xa.hip[1]+(se||v||!Se?Ht*.8:ci(0,sr(Pe))*.2*ne),Le.position.z=Xa.hip[2]+(se?0:.03)}),b.forEach((Le,$e)=>{let Pe=$e?1:-1,pe=K?0:F?2.5+.35*Cn(P*13+$e):se?Fr(1.9,1.5+.15*Cn(P*5+$e),q):0,de=pe||(v?1+.7*Cn(qe+$e*Ss):.35+.45*Cn(qe+$e*Ss)*ne+.08*Cn(P*2.2+$e));Le.rotation.x+=(de-Le.rotation.x)*ws(K?34:16,R),Le.rotation.z+=((pe?Pe*.55:Pe*.22)-Le.rotation.z)*ws(12,R)}),E+=(F?9:2.6+5*ne)*R,o.rotation.set(-.1+(se?Fr(-.35,.34,q):0)+.1*Cn(qe*2)*ne,(.22+.16*ne+(F?.3:0))*Cn(E)+J*.35,0),S+=(ki(z[0],-1.1,1.1)-S)*ws(7,R),p+=(ki(z[1],-.5,.6)-p)*ws(7,R),l.position.y=Xa.neck[1]+Ht*.12,l.rotation.set(-i.rotation.x*.85+p+.06*Cn(qe*2+.8)*ne+(F?.16:0),S-J*.2,.09*Cn(P*1.7)*Ke-i.rotation.z*.7),w+=(ci($,F?.55:.07+.05*Cn(P*2.4))-w)*ws(22,R),a.rotation.x=-w,(T-=R)<0&&(T=1.6+g1()*3.2),c.visible=T<.12,i.updateWorldMatrix(!0,!0),D.set(0,.22,-.62).applyMatrix4(l.matrixWorld),q>.5&&lp(d)!==G?"flap":!se&&!v&&!!Se&&lp(y*2)!==j}}}function x_(n,{G:e,ute:t,scene:i,shade:s,camera:r,coins:o,coinX:l,coinS:a,ours:c,ahead:g,roadX:m,roadSlope:h,gap:x,fork:b,act:A,sound:f,level:d,rivers:y,FOLLOW:w,END:_}){let T=aT(n),{root:S}=T,p=(ae,Le=i)=>{let $e=new _t(n.get(ae),T.skin);return $e.frustumCulled=!1,$e.visible=!1,Le.add($e),$e},E=new Rt,D=new Rt;i.add(E),E.add(D),D.add(S),E.visible=!1;let R=p("eggWhole"),P=[p("eggTop"),p("eggBottom")].map(ae=>({m:ae,t:9,v:Ao(),r:Ao()})),k=Ao(),L=Ao(),I=12,O=1.5,V=12,v={on:!1,player:!1,idle:99,x:0,y:0,press:0,wing:!1,fly:0,up:!1,run:6,o:-3,vs:0,vo:0,h:0,vh:0,yaw:0,kind:0,air:0,long:.85,twist:0,eat:0,chew:0,hatch:-1,capT:0,swim:0,wet:!1,happy:0,side:-1,target:null,leapt:null,squeak:0,ride:0,bump:0,held:0,whip:null,mouth:T.mouth,root:E,tot:T,egg:R,fresh(ae,Le){Object.assign(v,{on:ae,idle:v.player?0:99,vs:0,vo:0,h:Le?13:0,vh:Le?-1:0,yaw:0,twist:0,eat:0,chew:0,swim:0,wet:!1,happy:Le?1.6:0,side:-1,run:e.run+5.5,o:e.mode==="title"?0:-3.2,target:null,leapt:null,ride:0,bump:0,held:0,whip:null,fly:0,up:!1,hatch:ae&&!Le&&e.mode!=="title"?0:-1,press:0,air:Le?.01:0,long:1.2,kind:0}),T.cap.visible=v.hatch>=0,v.capT=0;for(let $e of P)$e.t=9;R.visible=!1,E.visible=ae&&v.hatch<0,s.visible=!1},join(){v.on||e.stage!=="go"||(v.fresh(!0,!1),v.side=e.o>0?-1:1,v.run=e.run+7*e.f,v.o=ki(e.o+v.side*3.4,-6,6),v.hatch=-.55,f.whee())},takes(ae,Le,$e,Pe){if(!v.on||v.leapt||e.stage!=="go"&&e.stage!=="shop")return!1;let pe=v.hatch>-.9,de=pe?R.position:E.position,Ve=Oi(Le-de.x),ve=Oi($e+de.z),ue=de.y;return pe?v.hatch>-.15&&ae.kind!=="loon"&&Ve<1.4&&ve<1.4&&Pe<2.7:ae.kind==="loon"?ae.low&&Ve<1.9&&ve<1.9&&v.h>.35||Ve<1&&ve<1.3&&ue+2.8>Pe-1.9&&ue<Pe+.8:ae.kind==="high"||v.ride>.3?Ve<1.4&&ve<1.4&&ue+2.8>Pe-.85&&ue<Pe+1.1:Ve<1.5&&ve<1.5&&ue<Pe+(v.up?2.6:1.1)},bite(ae,Le,$e,Pe){T.head.worldToLocal(L.copy(Le)).sub(m1);let pe=ci(.01,L.length());ae.big=$e,ae.way=[$l(L.x,-L.z),g_(ki(L.y/pe,-1,1)),pe],ae.turned=(ae.turned||new Kn).setFromEuler(Pe)},gulp(ae,Le,$e,Pe){let pe=Sr(Le/.72),de=ki((Le-.72)/.28,0,1),Ve=Fr(Fr(ae.big,.45,pe),.16,de),ve=.54*Ve,[ue,De,Je]=ae.way,B=ue*(1-pe),ot=Fr(De,p_[0],pe);Le<.92&&(v.eat=.05);let yt=ci(Fr(Je,p_[1],pe),.64+ve+.21*ci(0,sr(B)*sr(ot+.22))**3+.4*ci(0,Cn(ot))**4),vt=yt*Cn(ot),ye=ci(yt*sr(ot),(.54+ve)*Sr((vt+2.25)/.35)*Sr((-.35-vt)/.3));return T.head.localToWorld($e.set(ye*Cn(B),vt,-ye*sr(B)).lerp(rT,de).add(m1)),T.head.getWorldQuaternion(Pe).multiply(oT),Pe.slerp(ae.turned,1-pe),Ve},over:(ae,Le,$e,Pe,pe)=>v.on&&E.visible?ci(Le,Fr(Le,E.position.y+2.95+.62*Pe,Sr((2.5-fu(ae-E.position.x,$e-E.position.z))/1.2)*Sr(pe*5))):Le,lips:ae=>T.head.localToWorld(ae.copy(x1).add(m1)),out:Ao(0,0,-1),ate(){v.eat=0,v.chew=.42,v.happy=ci(v.happy,0),f.nibble()},hop(ae=1){if(v.on){if(v.hatch>=0){v.hatch=ci(v.hatch,.9);return}v.squeak<=0&&(f.squeak(v.kind),v.squeak=.16),v.h<.05||v.swim>.5?(v.vh=7.4*ae,v.h=ci(v.h,.01),v.air=.001,v.long=2*v.vh/17,v.kind=(v.kind+1)%4,v.swim>.5&&A.drops(k.copy(E.position).setY(.2),9,2.6),v.capT>1.5&&T.cap.visible&&qe()):v.twist<=0&&(v.twist=.5),v.eat=ci(v.eat,.2)}},step(ae,Le){if(!v.on)return;let $e=e.mode!=="title",Pe=e.back?-1:1,pe=(v.run-e.run)*e.f,de=v.o-e.o;for(v.squeak-=ae,v.idle+=ae,(Oi(v.x)>.25||Oi(v.y)>.25||v.press||v.wing)&&(v.idle=0);v.press>0;)v.press--,v.hop();for(let Te of P)Ke(Te,ae);if(v.hatch>-.9&&(et(ae,Le,pe),v.hatch>=0||R.visible))return;let Ve=v.player&&v.idle<V,ve=e.stage==="chest"||e.stage==="open"||e.stage==="end",ue=d().cutting,De=e.stage==="shop",Je=0,B=0,ot=e.stage!=="go"||ue;Ve&&$e&&!ve&&!ue?(Je=v.x*Pe,B=-v.y*Pe*e.f):$e&&!ot&&([Je,B]=q(pe));{let Te=v.up;v.up=Ve&&$e&&!ve&&!ue&&!De&&v.wing&&v.ride<=0&&!v.leapt&&e.stage==="go"&&(v.h>.02||v.vh>0),v.up&&!Te&&(f.whee(),A.count("fly"),v.capT>.8&&T.cap.visible&&qe())}if(!$e){G(ae,Le,0,e.speed);return}if(v.leapt||e.stage==="leap"||e.stage==="gone"){Ht(ae,Le);return}if(ve||ue||De){let Te=ve?[e.place===2?4.2:j[0],j[1]]:De?[9.5,5.4]:[8.4,-2.6],ie=Te[1]+(Ve&&ve?v.x*.8:0),ct=ie-v.o,Z=Te[0]-pe,We=fu(ct,Z),lt=To(7,We*4);v.vs+=((We>.05?Z/We*lt*e.f:0)-v.vs)*ws(10,ae),v.vo+=((We>.05?ct/We*lt:0)-v.vo)*ws(10,ae),v.run+=v.vs*ae,v.o+=v.vo*ae,K(ae,-8,8),G(ae,Le,v.vo,v.vs);return}let yt=e.f*e.speed*(e.turn>0?sr(e.spin)*e.f:1),vt=To(I,(_-3.4-e.run)*e.f>0&&e.f>0?ci(O,_-(e.place===2?4.4:3.6)-e.run):I),ye=e.tall,ze=ye?13:7.6,Ee=yt+B*7*e.f,u=Je*8.4,U=pe,C=ki(U,O,vt)-U;C&&(Ee=yt+e.f*ki(C*5,-14,16)+(Yl(C)===Yl(B)?B*3*e.f:0));let ee=ci(3.4,r.aspect*.4245*(ci(U,0)+8.6)-1.5),Ie=w*e.o,ge=ci(-To(7,d().edge(-1,v.run)+.4),e.peek>.3?-9:Ie-ee),Ne=To(To(7,d().edge(1,v.run)+.4),e.peek>.3?9:Ie+ee),Ue=ye?2.5:2.1,me=U<ze&&U>-e.reach[1]-.8;if(me&&Oi(de)<Ue){let Te=Oi(Je)>.3?Yl(Je):de?Yl(de):v.side;(Te>0?Ne-e.o<Ue+.1:e.o-ge<Ue+.1)&&(Te=-Te),Te*de<0&&U<e.reach[0]+.8?(Ee=yt+e.f*9,u=-Te*ci(0,1.9-Oi(de))*6):u=Te*ci(Oi(u),6.5+(e.vo*Te>0?Oi(e.vo):0))}v.o<ge?u=ci(u,To(9,(ge-v.o)*5)):v.o>Ne?u=To(u,ci(-9,(Ne-v.o)*5)):u=ki(u,(ge-v.o)*6,(Ne-v.o)*6),me&&Oi(de)<Ue&&(v.o<=ge+.2||v.o>=Ne-.2)&&(Ee=yt+e.f*9),v.vs+=(Ee-v.vs)*ws(9,ae),v.vo+=(u-v.vo)*ws(11,ae),v.run+=v.vs*ae,v.o+=v.vo*ae,Oi(de)>1&&(v.side=Yl(de));{let Te=(v.run-e.run)*e.f,ie=v.o-e.o;if(Te>-e.reach[1]&&Te<e.reach[0]&&Oi(ie)<1.65)if(v.o>Ne-.3&&ie>0||v.o<ge+.3&&ie<0)v.run+=e.f*(e.reach[0]-Te)*ws(12,ae);else{let ct=Yl(ie||v.side)*1.65-ie;v.o+=Oi(ct)<.5?ct:ct*ws(16,ae)}}v.ride>0||K(ae,ge,Ne),G(ae,Le,v.vo,v.vs)},showAll(ae){E.visible=R.visible=s.visible=T.cap.visible=ae;for(let Le of P)Le.m.visible=ae}},$=2.3,z=.72,F=ae=>{v.swim>.5&&A.drops(k.copy(E.position).setY(.2),9,2.6),v.vh=ae,v.h=ci(v.h,.01),v.air=.001,v.long=2*ae/17,v.kind=(v.kind+1)%4},J=(ae,Le)=>ki((ae+8.5*Le*Le)/Le,5,10.8);function K(ae,Le,$e){let Pe=e.s+v.run-e.run,pe=m(Pe)+v.o,de=-Pe,Ve=!1,ve=()=>v.h<.05&&v.vh<=0,ue=(B,ot)=>{pe+=B,de+=ot,v.o+=B,v.run-=ot};v.bump=ci(0,v.bump-ae);for(let B of d().solid()){let ot=pe-B.x,yt=de-B.z,vt=fu(ot,yt),ye=B.r+.5;if(vt>14)continue;if(!B.tall&&B.low<1&&B.top>.3){if(vt<B.r+.25&&v.vh<0&&v.h>B.top-1.1&&v.h<B.top+.1){v.h=B.top,F(7.2),v.happy=ci(v.happy,.3),B.hit&&B.hit(B.who),f.boing(),v.bump<=0&&(f.giggle(),v.bump=1.2),A.count("tot");continue}if(ve()){let ee=-v.vs,Ie=v.vo*v.vo+ee*ee,ge=Ie>1?-(ot*v.vo+yt*ee)/Ie:9;if(ge>.1&&ge<z&&fu(ot+v.vo*ge,yt+ee*ge)<B.r){F(J(B.top+.12,ge));continue}vt<ye&&F(9.6)}}if(vt>=ye||v.h>B.top-(B.tall?.15:.5)||v.h+1.7<B.low)continue;vt<.02&&(ot=.02,yt=0,vt=.02);let ze=ot/vt,Ee=yt/vt,u=v.vo*ze-v.vs*Ee,U=ye-vt<.4?1:ws(30,ae);Ve=!0,ue(ze*(ye-vt)*U,Ee*(ye-vt)*U),u<0&&(v.vo-=u*ze,v.vs+=u*Ee);let C=v.o>$e-.7?-1:v.o<Le+.7?1:Oi(ze)>.12?Yl(ze):v.o>e.o?1:-1;ue(C*8*ae*(1-Oi(ze)),0),B.tall&&u<-3&&v.bump<=0&&(v.bump=.6,ve()&&F(4.4),v.vo+=ze*5,f.boing(),f.squeak(1),B.hit&&B.hit(B.who,pe),A.count("totBump"))}v.held=Ve?v.held+ae:ci(0,v.held-ae*2),v.held>.75&&v.h<1&&e.stage==="go"&&(v.held=0,F(15.5),f.whee());let De=d().whip(pe),Je=v.whip;if(v.duck=De&&v.up&&Oi(De.z-de)<7?ci(0,De.y+1.1-$):0,v.whip=De?De.z-de:null,De&&Je!==null&&ve()){let B=(v.whip-Je)/ci(ae,.001),ot=B?-v.whip/B:9;ot>.08&&ot<.6&&De.y<3.4&&(F(ki((De.y+.9+8.5*ot*ot)/ot,7,12.5)),f.giggle(),A.count("totOver"))}}let q=ae=>{let Le=null,$e=1e9;for(let de of o){if(de.gone||de.fly>=0||de.pay>=0||de.drop<1||!c(de)||de.kind==="high"||de.kind==="loon"&&!de.low)continue;let Ve=g(de)-ae;if(Ve<-.5||Ve>26)continue;let ve=Ve+(de.baby?0:9)+Oi(de.o-v.o)*.7;ve<$e&&($e=ve,Le=de)}Le&&Le.kind==="loon"&&g(Le)-ae<2.6&&v.h<.05&&Oi(Le.o-v.o)<1.6?v.hop():v.h<.05&&e.time>(v.again||0)&&(v.again&&v.hop(.85),v.again=e.time+5+g1()*6);let Pe=Le?Le.o:e.o+v.side*3.4;for(let de of d().solid()){let Ve=e.s+v.run-e.run,ve=(-Ve-de.z)*e.f,ue=de.x-m(Ve);de.tall&&ve>0&&ve<8&&de.low<1.6&&Oi(Pe-ue)<de.r+1&&(Pe=ue+(v.o>ue?1:-1)*(de.r+1.2))}let pe=5.2+1.6*Cn(e.time*.6);return[ki((Pe-v.o)*.7,-.85,.85),ki((pe-ae)*.4,-.8,.8)*1]};function G(ae,Le,$e,Pe){let pe=A.sky();T.wear(pe.snow?0:pe.wet?1:-1);let de=e.s+v.run-e.run,Ve=e.mode!=="title",ve=Ve&&y(e).some(me=>Oi(v.run-me.at)<4.6),ue=e.stage!=="go"&&Ve;Ve||(v.run=e.run+Se[0],v.o=Se[1]),ve!==v.wet&&(v.wet=ve,f.splash(),A.drops(k.copy(E.position).setY(.2),12,3));let De=ve&&v.h<.3?1:0;if(v.swim+=(De-v.swim)*ws(10,ae),ve&&(v.drip=(v.drip||0)-ae)<0&&(v.drip=.06,A.drops(k.set(E.position.x+(g1()-.5)*.9,.12,E.position.z+.4),1,1.4,!0)),v.fly+=((v.up?1:0)-v.fly)*ws(v.up?8:6,ae),v.fly<.02&&!v.up&&(v.fly=0),v.up)v.vh+=(ki(($+(v.duck||0)+.18*Cn(Le*3.1)-v.h)*4.5,-5,7.5)-v.vh)*ws(7,ae),v.h=ci(.03,v.h+v.vh*ae),v.air+=ae;else if((v.h>0||v.vh>0)&&(v.vh-=17*(1-.45*v.fly)*ae,v.h+=v.vh*ae,v.air+=ae,v.h<=0)){let me=-v.vh;v.h=v.vh=0,v.air=0,T.land(To(1,me/7)),ve?(A.drops(k.copy(E.position).setY(.2),10,2.8),f.splash()):(f.pat(),A.puffs(k.copy(E.position),3))}let Je=m(de)+v.o,B=h(de),ot=fu(Pe,$e),yt=Ve&&(e.party>0||v.happy>0||v.ride>.9)&&v.h<.05;v.happy-=ae,v.eat-=ae,v.chew-=ae,v.twist=ci(0,v.twist-ae),T.cap.visible&&(v.capT+=ae);let vt=Ve?ot>1.2?$l(-(B*Pe+$e),Pe):ue||e.speed<.5?$l(-(r.position.x-Je),-(r.position.z+de)):v.yaw:.12*Cn(Le*.8);v.yaw+=$l(Cn(vt-v.yaw),sr(vt-v.yaw))*ws(ot>1.2?12:6,ae);let ye=v.air>0?ki(v.air/v.long,0,1):0,ze=v.kind===1&&ye?-2*Ss*Sr((ye-.1)/.8):0,Ee=(v.kind===2&&ye?2*Ss*Sr((ye-.05)/.85):0)+(v.twist>0?2*Ss*Sr(1-v.twist/.5):0);E.position.set(Je,v.h-.72*v.swim+.07*v.swim*Cn(Le*5),-de),E.rotation.set(0,v.yaw+Ee,0),v.out.set(-Cn(v.yaw),0,-sr(v.yaw));let u=ze-.42*v.fly*(v.up?1:v.fly)+.05*v.fly*Cn(Le*3.1);D.position.y=.95*(1-sr(u)),D.position.z=-.95*Cn(u),D.rotation.x=u,D.rotation.z=-.28*v.fly*ki($e/8,-1,1)*e.f,E.visible=!0;let U=e.fly&&e.fly.on?1:0;if(v.ride+=ki(U-v.ride,-ae/.5,ae/.35),v.ride>0){L.set(...e.perch).applyMatrix4(t.matrixWorld);let me=Sr(v.ride);E.position.lerp(L,me),E.position.y+=1.6*Cn(me*Ss),v.h=0}let C=null,ee=9;if(Ve&&!ue)for(let me of o){if(me.gone||me.fly>=0||!c(me)||me.kind==="high")continue;let Te=fu(a(me)-de,me.o-v.o);Te<ee&&(a(me)-de)*e.f>-.5&&(ee=Te,C=me)}let Ie=.5*Cn(Le*.9)*ci(0,Cn(Le*.31)),ge=0;if(C){L.set(l(C)-Je,0,de-a(C));let me=$l(-L.x,-L.z)-v.yaw;Ie=$l(Cn(me),sr(me)),ge=C.kind==="loon"?.35:0}Ve||(Ie=-.75+.2*Cn(Le*.7),ge=.05);let Ne=T.step(ae,Le,{fly:v.fly,speed:ot,up:v.h,rise:v.vh,swim:v.swim,want:v.eat>0?.72:C&&ee<(v.chew>0?2.4:4)?.5:v.chew>0?.3*Oi(Cn(v.chew*15)):0,look:[Ie,ge],glad:yt,steer:ki($e/9,-1,1)*e.f,eating:v.eat>0||!!C&&ee<2.3});Ne&&Ve&&(Ne==="flap"?f.flap():f.patter(v.foot=!v.foot));let Ue=ci(0,v.h);s.visible=v.swim<.4&&v.ride<.3,s.position.set(Je+ne*Ue,.056,-de+se*Ue),s.rotation.y=v.yaw,s.scale.setScalar(ki(1-Ue*.1,.6,1))}let ne=0,se=0;v.light=ae=>{ne=-ae[0]*.6,se=-ae[2]*.6};let Se=[5.3,-.5],j=[4.6,3.9];function qe(){T.cap.visible=!1;let ae=P[0];T.cap.getWorldPosition(ae.m.position),Object.assign(ae,{t:0,k:.74}),ae.v.set(v.side*2.4,5.5,-e.speed*e.f*.9),ae.r.set(5,2,-4),ae.m.rotation.set(0,0,0),ae.m.visible=!0}function Ke(ae,Le){if(ae.t>2.4){ae.m.visible=!1;return}ae.t+=Le,ae.v.y-=15*Le,ae.m.position.addScaledVector(ae.v,Le),ae.m.position.y<.1&&ae.v.y<0&&(ae.m.position.y=.1,ae.v.set(ae.v.x*.6,-ae.v.y*.4,ae.v.z*.55),ae.r.multiplyScalar(.5)),ae.m.rotation.x+=ae.r.x*Le,ae.m.rotation.y+=ae.r.y*Le,ae.m.rotation.z+=ae.r.z*Le,ae.m.scale.setScalar(ae.k*ki((2.4-ae.t)*2.5,.001,1))}function et(ae,Le,$e){let Pe=v.hatch;v.hatch+=ae;let pe=v.hatch,de=1.12,Ve=e.speed*e.f;v.run+=(Ve+ki(5.5-$e,-3,3)*e.f)*ae;let ve=e.s+v.run-e.run,ue=m(ve)+v.o,De=pe<0?40*pe*pe:0,Je=pe>0&&pe<.3?.7*Cn(pe/.3*Ss):0;Pe<0&&pe>=0&&(f.thud(),A.puffs(k.set(ue,0,-ve),5)),v.roll=(v.roll||0)-Ve*ae/.9;let B=pe>.35?.22*Cn(pe*38):0;R.visible=!0,R.scale.setScalar(de),R.rotation.set(0,h(ve)*-1,B);let ot=.8*de;if(R.rotation.x=pe<1?v.roll%(2*Ss):0,R.position.set(ue,De+Je+ot-ot*sr(R.rotation.x),-ve-ot*Cn(R.rotation.x)),E.visible=!1,s.visible=pe>-.1,s.position.set(ue,.056,-ve),s.scale.setScalar(.72),s.rotation.y=0,pe>1.25){R.visible=!1,v.hatch=-1,v.idle=v.player?0:99,v.vs=Ve,v.happy=1.2,v.vh=7.4,v.h=.1,v.air=.001,v.long=.87,v.kind=0,v.yaw=h(ve)*-1;let yt=P[1];yt.m.position.set(ue,.2,-ve),Object.assign(yt,{t:0,k:de}),yt.v.set(-v.side*1.6,3.2,-Ve*.7),yt.r.set(-3,1,3),yt.m.rotation.set(0,0,0),yt.m.visible=!0,T.cap.visible=!0,v.capT=0,f.crack(),f.squeak(0),A.burst(k.set(ue,1.2,-ve),12,5),A.count("hatch")}}function Ht(ae,Le){v.leapt||(v.leapt={t:0,o:v.o,run:v.run});let $e=v.leapt,Pe=$e.t;$e.t+=ae;let pe=ki(($e.t-.05)/.85,0,1);if(Pe||f.squeak(2),pe>=1){E.visible=s.visible=!1;return}let de=Fr($e.run,_-.1,Sr(pe)),Ve=Fr($e.o,0,Sr(pe));v.run=de,v.o=Ve;let ve=e.s+de-e.run;v.h=0;let ue=pe<.55?(e.high+4.6)*Cn(pe/.55*Ss/2):Fr(e.high+4.6,e.high+.4,((pe-.55)/.45)**2);E.position.set(m(ve)+Ve,ue,-ve),E.rotation.set(0,$l(-(0-$e.o),ci(.5,_-$e.run)),0),D.rotation.x=-2*Ss*Sr((pe-.15)/.7),D.position.set(0,.95*(1-sr(D.rotation.x)),-.95*Cn(D.rotation.x)),s.visible=!1,T.step(ae,Le,{speed:0,up:2,rise:2,want:.6})}return v}var jh=[287,252];function y_(n){let[e,t]=jh,i=new ko,s=new es(17,e/t,10,80),r={uHeave:[0,0,0,0],uHills:[0,0]};return function({things:l,hide:a=[],list:c,set:g,turn:m=.86}){let h=Math.min(4,c.length),x=Math.ceil(c.length/h),b=new gs(e*h,t*x,{samples:4,minFilter:_i,magFilter:_i});n.properties.get(b).__useRenderToTexture=!1;let A=l.map(K=>[K,K.parent,K.position.clone(),K.quaternion.clone(),K.visible]),f=a.map(K=>[K,K.visible]),d={};for(let K in r)d[K]=Et[K].value.clone(),Et[K].value.set(...r[K]);let y=Et.uSunDir.value.clone(),w=Et.uMist.value,_=Et.uStorm.value,T=Et.uSnow.value;Et.uSunDir.value.copy(gl),Et.uMist.value=Et.uStorm.value=Et.uSnow.value=0;for(let K of l)i.add(K),K.position.set(0,0,0),K.rotation.set(0,0,0),K.visible=!0;for(let K of a)K.visible=!1;let S=Math.PI+m,p=.26,E=new he(-Math.sin(S)*Math.cos(p),Math.sin(p),Math.cos(S)*Math.cos(p)),D=new he(0,1,0).cross(E).normalize(),R=E.clone().cross(D),P=[9,-9,9,-9],k=new Cr,L=new he;i.updateMatrixWorld(!0),i.traverseVisible(K=>{if(!(!K.isMesh||K.material.uniforms.uP)){K.geometry.boundingBox||K.geometry.computeBoundingBox(),k.copy(K.geometry.boundingBox);for(let q=0;q<8;q++){L.set(q&1?k.max.x:k.min.x,q&2?k.max.y:k.min.y,q&4?k.max.z:k.min.z).applyMatrix4(K.matrixWorld);let G=L.dot(D),ne=L.dot(R);P[0]=Math.min(P[0],G),P[1]=Math.max(P[1],G),P[2]=Math.min(P[2],ne),P[3]=Math.max(P[3],ne)}}});let I=Math.max((P[1]-P[0])*t/e,P[3]-P[2])*1.06,O=I/2/Math.tan(8.5*Math.PI/180),V=D.clone().multiplyScalar((P[0]+P[1])/2).addScaledVector(R,(P[2]+P[3])/2);s.position.copy(V).addScaledVector(E,O),s.lookAt(V),s.near=O*.6,s.far=O*1.5,s.updateProjectionMatrix();let v=n.getClearColor(new jn),$=n.getClearAlpha(),z=n.autoClear,F=n.getRenderTarget();n.setClearColor(0,0),n.autoClear=!1,b.scissorTest=!0,c.forEach((K,q)=>{g(K);let G=q%h*e,ne=Math.floor(q/h)*t;b.viewport.set(G,ne,e,t),b.scissor.set(G,ne,e,t),n.setRenderTarget(b),n.clear(),n.render(i,s)}),n.setRenderTarget(F),n.setClearColor(v,$),n.autoClear=z;for(let[K,q,G,ne,se]of A)q.add(K),K.position.copy(G),K.quaternion.copy(ne),K.visible=se;for(let[K,q]of f)K.visible=q;for(let K in d)Et[K].value.copy(d[K]);Et.uSunDir.value.copy(y),Et.uMist.value=w,Et.uStorm.value=_,Et.uSnow.value=T;let J=new Uint8Array(e*h*t*x*4);return n.readRenderTargetPixelsAsync(b,0,0,e*h,t*x,J).then(()=>(b.dispose(),c.map((K,q)=>{let G=document.createElement("canvas");G.width=e,G.height=t;let ne=G.getContext("2d"),se=ne.createImageData(e,t),Se=q%h*e,j=Math.floor(q/h)*t,qe=se.data;for(let Ke=0;Ke<t;Ke++)for(let et=0;et<e;et++){let Ht=((j+t-1-Ke)*e*h+Se+et)*4,ae=(Ke*e+et)*4,Le=J[Ht+3];if(!Le)continue;let $e=255/Le;qe[ae]=J[Ht]*$e,qe[ae+1]=J[Ht+1]*$e,qe[ae+2]=J[Ht+2]*$e,qe[ae+3]=Le}return ne.putImageData(se,0,0),G})))}}var lT=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],Jl=(n,e)=>{let t=String(e);n.dataset.n!==t&&(n.dataset.n=t,n.setAttribute("aria-label",t),n.setAttribute("role","img"),n.replaceChildren(...[...t].map(i=>{let s=document.createElement("i"),r=lT[i];return s.className="digit",s.style.backgroundPosition=`${i*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var fs=n=>document.getElementById(n),{sin:Ms,cos:up,PI:Zl,min:hp,max:v_,exp:b_,abs:__}=Math,y1=(n,e)=>1-b_(-n*e),fp=["hat","hair","top","legs"],cT={hat:Qs,hair:qc,top:Al,legs:Xc};function w_({kit:n,near:e,blob:t,ute:i,ride:s,pose:r,recolour:o,photos:l,portrait:a,shadow:c,toys:g,onDone:m,onCoins:h,worn:x}){let b=new ko,A=new es(17,16/9,1,200),f=fs("builder"),d=new _t(new Mi(2,2),new Wi({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:Et.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));d.renderOrder=-10,d.frustumCulled=!1,b.add(d);let y=bt({lump:.4,freq:.7,round:!0}),w=Ah(e,y),_=new _t(n.get("stand"),bt({lump:.4,freq:.4,round:!0}));b.add(w.root,_);let T=new Mi(1,1);T.rotateX(-Zl/2);let S=new _t(T,ei(t,.8));S.position.y=.012,S.renderOrder=-4,_.renderOrder=-8,b.add(S);let p=new Bu(3.7,40);p.rotateX(-Zl/2);let E=new _t(p,ei(null,.8));E.renderOrder=-4,b.add(E);let D=()=>{let{map:pe,half:de,cell:[Ve,ve,ue,De]}=c(),Je=p.attributes.position,B=I.zoom;E.material.uniforms.map.value=pe;for(let ot=0;ot<Je.count;ot++)p.attributes.uv.setXY(ot,Ve+ue*(Je.getX(ot)*B/de+1)/2,ve+De*(Je.getZ(ot)*B/de+1)/2);p.attributes.uv.needsUpdate=!0},R=new he(0,-1,0),P=new he,k=new Kn,L=new he,I={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,paint:"teal",turn:0,box:!1,back:!1,zoom:1,shot:""},O=(pe,de)=>{let Ve=document.createElement("div");Ve.innerHTML=pe;let ve=Ve.firstElementChild;return de.appendChild(ve),ve},V=fp.flatMap((pe,de)=>[-1,1].map(Ve=>{let ve=O(`<button class="arr r${de} ${Ve<0?"l":""}" aria-label="${Ve<0?"previous":"next"} ${pe}"><img src="${f.dataset.arrow}" alt=""></button>`,f);return ve.onclick=()=>Ht(pe,Ve),ve}));fp.forEach((pe,de)=>{let Ve=O(`<img class="what r${de}" src="${f.dataset[pe]}" alt="">`,f);Ve.onclick=()=>Ht(pe,1)});let v=Array.from({length:12},(pe,de)=>{let Ve=O(`<button class="tile"><i></i><canvas width="${jh[0]}" height="${jh[1]}"></canvas><span></span></button>`,fs("shelf"));return Ve.onclick=()=>Le(de),Ve}),z=["skin","tint","dye"].map(pe=>{let de=fs("pot-"+pe);return de.onclick=()=>$e(pe),de}).map(pe=>{let de=pe.querySelector("canvas"),Ve=de.getContext("2d"),ve=new Image,ue="#fff",De=()=>{if(!ve.naturalWidth)return;let[Je,B]=[de.width,de.height];Ve.globalCompositeOperation="source-over",Ve.clearRect(0,0,Je,B),Ve.drawImage(ve,0,0,Je,B),Ve.globalCompositeOperation="multiply",Ve.fillStyle=ue,Ve.fillRect(0,0,Je,B),Ve.globalCompositeOperation="destination-in",Ve.drawImage(ve,0,0,Je,B)};return ve.onload=De,ve.src=de.dataset.pot,Je=>{Je!==ue&&(ue=Je,De())}}),F=[0,1,2].map(pe=>{let de=fs("who"+pe);return de.onclick=()=>{I.who!==pe&&(se(),j(pe),Nr())},de});fs("done").onclick=()=>{se(),Se(),m()},fs("buy").onclick=Pe,fs("tabpaint").onclick=()=>J(!1),fs("tabtoys").onclick=()=>J(!0);let J=pe=>{I.box!==pe&&(se(),I.box=pe,I.back=!1,Nr(),Ke())},K=pe=>!pe.price||mt.owned.includes(pe.id),q=pe=>Jc.find(de=>de.id===pe&&!K(de)),G=()=>{let{id:pe,like:de}=s().c;return pe==="ute"?Ws:[{id:Gl},...Ws.filter(Ve=>Ve.id!==de)]},ne=()=>I.who===2?Ws.find(pe=>pe.id===I.paint&&!K(pe)):I.look&&["hat","top","legs"].map(pe=>q(I.look[pe])).find(Boolean);function se(){if(I.who===2){let{id:pe}=s();ne()&&(I.paint=Zc(pe)),Tv(pe,I.paint),o(I.paint)}else if(I.look){for(let pe of["hat","top","legs"])q(I.look[pe])&&(I.look[pe]=I.before[pe]);mt.looks[I.who]=I.look}}let Se=()=>Pl();function j(pe){I.who=pe,I.paint=Zc(s().id),I.back=!1,pe<2?(I.look={...mt.looks[pe]},I.before={...I.look},w.wear(I.look)):(I.look=null,o(I.paint)),w.root.visible=pe<2,i.visible=pe===2,I.pop=0,f.classList.toggle("car",pe===2),F.forEach((de,Ve)=>de.classList.toggle("on",Ve===pe)),Ke()}let qe=()=>{let{id:pe}=s();if(pe==="ute"||I.shot===pe)return;I.shot=pe;let de=G().map(Ve=>Ve.id);v.forEach(Ve=>Ve.children[1].getContext("2d").clearRect(0,0,...jh)),l(de).then(Ve=>{I.shot===pe&&Ve.forEach((ve,ue)=>v[ue].children[1].getContext("2d").drawImage(ve,0,0))},()=>{I.shot=""})};function Ke(){let pe=I.who===2&&!I.box&&s().id!=="ute",de=I.who===2?G():Jc,Ve=ne(),ve=I.who===2&&I.box;if(fs("tabpaint").classList.toggle("on",!I.box),fs("tabtoys").classList.toggle("on",I.box),a(fs("who2").lastChild,s().id,I.who===2?I.paint:void 0),pe&&qe(),v.forEach((ue,De)=>{if(ue.classList.toggle("snap",pe),ue.classList.toggle("toy",ve),ue.classList.toggle("shut",ve&&!mt.won.includes(vr[De].id)),ve){let{id:yt}=vr[De],vt=mt.won.includes(yt),ye=vt?De:12;ue.firstChild.style.backgroundPosition=`${ye%7*100/6}% ${Math.floor(ye/7)*100}%, center`,ue.classList.toggle("on",vt&&x().includes(yt)),ue.lastChild.textContent="",delete ue.lastChild.dataset.n,ue.setAttribute("aria-label",vt?yt:"a present still to win");return}let Je=de[De],B=De+(I.who===2?12:0),ot=I.who===2?I.paint===Je.id:fp.every(yt=>yt==="hair"||I.look[yt]===Je.wear[yt]);ue.firstChild.style.backgroundPosition=pe?"":`${B%6*20}% ${Math.floor(B/6)*100/3}%`,ue.classList.toggle("on",ot),K(Je)?(ue.lastChild.textContent="",delete ue.lastChild.dataset.n):Jl(ue.lastChild,Je.price),ue.setAttribute("aria-label",Je.id)}),I.look){let ue=Al[I.look.top],De=Js[Object.keys(ue.dye)[0]];[$c[I.look.skin],Tl[I.look.tint],Rl[I.look.dye]||De].forEach((Je,B)=>z[B](Je))}fs("buy").style.display=Ve?"":"none",Ve&&(Jl(fs("cost2"),Ve.price),fs("buy").classList.toggle("poor",mt.coins<Ve.price)),Jl(fs("jar"),mt.coins),fs("heap2").style.transform=`translateY(${(100-96*hp(1,mt.coins/Il)**.9).toFixed(1)}%)`}let et=()=>{I.look?w.wear(I.look):o(I.paint),I.pop=0,Ke()};function Ht(pe,de){{let Ve=Object.keys(cT[pe]).filter(ue=>!q(ue)),ve=Ve.indexOf(I.look[pe]);I.look[pe]=Ve[(ve+de+Ve.length)%Ve.length]}I.air=pe==="hair"?4:0,jo(),et()}let ae=["dog","flag","balloons","pinwheel","rockets","flowers"];function Le(pe){if(I.who===2&&I.box){let{id:de}=vr[pe];if(!mt.won.includes(de)){os();let ve=v[pe];ve.classList.remove("no"),ve.offsetWidth,ve.classList.add("no");return}let Ve=x().indexOf(de);for(let ve of new Set([mt.toys,x()])){let ue=ve.indexOf(de);Ve<0&&ue<0?ve.push(de):Ve>=0&&ue>=0&&ve.splice(ue,1)}g.show(x()),I.back=ae.includes(de),Ve<0?(g.pop(de),ys()):jo(),Pl(),I.pop=0,Ke();return}if(I.who===2){let de=G()[pe];if(I.paint===de.id&&!K(de))return Pe();I.paint=de.id}else{let de=Jc[pe];if(!K(de)&&fp.every(Ve=>Ve==="hair"||I.look[Ve]===de.wear[Ve]))return Pe();Object.assign(I.look,de.wear,{dye:pe?0:I.look.dye})}I.air=0,Dl(),et()}function $e(pe){let de={skin:$c,tint:Tl,dye:Rl}[pe].length;I.air=pe==="tint"?4:0,pe==="tint"&&I.look.hair==="bald"?I.look.hair="short":I.look[pe]=(I.look[pe]+1)%de,Dl(),et()}function Pe(){let pe=ne();if(!pe)return;let de=Ve=>{Ve.classList.remove("no"),Ve.offsetWidth,Ve.classList.add("no")};if(mt.coins<pe.price){vo(),de(fs("buy")),de(fs("jar").parentNode);return}mt.coins-=pe.price,mt.owned.push(pe.id),h(),Uh(hp(8,pe.price)),yo(),I.party=2.2,I.pop=0,se(),Pl(),Ke()}return{S:I,scene:b,camera:A,redress(){I.look&&w.wear(I.look)},open(pe=0){I.on=!0,pe===2&&(I.box=!1),I.zoom=s().c.zoom||1,D(),I.t=0,I.air=I.up=0,I.home=i.parent,b.add(i),i.matrixAutoUpdate=!0,i.position.set(0,0,0),i.rotation.set(0,0,0),i.scale.set(1,1,1);for(let de of i.children)de.position.z=0,de.rotation.x=0;document.body.classList.add("build"),j(pe)},close(){I.on=!1,I.home.add(i),i.visible=!0,document.body.classList.remove("build")},step(pe){I.t+=pe,I.pop+=pe,I.party=v_(0,I.party-pe);let de=I.t,Ve=I.who===2,ve=innerHeight,ue=hp(ve/100,innerWidth/178),De=Ve?I.zoom:1,Je=Ve?8.4*De:3.3,B=Ve?28.7*De:11.3;Et.uTime.value=de;let ot=I.pop<.55?Ms(I.pop/.55*Zl):0,yt=I.pop<.9?.1*Ms(I.pop*16)*b_(-I.pop*4):0;if(Ve)i.position.y=.22*ot+(I.party>0?.2*__(Ms(de*9)):0),i.scale.set(1-yt*.3,1+yt*.7,1-yt*.3),I.turn+=((I.back?1.75:0)-I.turn)*y1(3.5,pe),r(pe,de,I.party>0),g.step(pe,de,3,0,.6*Ms(de*.8));else{let ge=hp(1,I.pop/.75),Ne=(1-(1-ge)*(1-ge))*Zl*2,Ue=I.party>0;w.root.rotation.y=Zl+.35+.42*Ms(de*.6)+(I.pop<.75?Ne:0),w.root.position.y=.24*ot+(Ue?.18*__(Ms(de*9)):0),w.root.scale.set(1-yt*.5,1+yt,1-yt*.5),w.head.rotation.set(0,.1*Ms(de*.9),.05*Ms(de*1.7)),w.legs.rotation.y=0,w.sway(de,3+4*ot),I.air=v_(0,I.air-pe),I.up+=((I.air>0?1:0)-I.up)*y1(I.air>0?9:12,pe),!I.air&&I.up<.02&&(I.up=0),w.air(I.up,de),w.arms.forEach((me,Te)=>{let ie=Te?1:-1;Ue||I.pop<.5?P.set(ie*(.6+.2*Ms(de*16)),1,.1):Te&&de%9<1.6?P.set(.7+.3*Ms(de*9),1,-.15):P.set(ie*.62,-.8+.05*Ms(de*2.2),-.05),k.setFromUnitVectors(R,P.normalize()),me.quaternion.slerp(k,y1(12,pe))})}let vt=Ve?3.75*De:.86;_.scale.set(vt,Ve?1.6:1,vt),E.scale.set(De,1,De),S.scale.set(1.35,1,1.35),S.position.y=.014,S.visible=!Ve,E.visible=Ve,E.position.set(-Rn[0]*i.position.y*.6,.03,-Rn[2]*i.position.y*.6);let ye=Ve?Zl+.8+I.turn+(.55-.1*I.turn)*Ms(de*.45):.35,ze=43.5/100*Je,Ee=Ve?.3:.12,u=up(ye),U=Ve?Ms(ye):-Ms(ye),C=Ve?-Ms(ye):Ms(ye),ee=up(ye),Ie=Ve?1.75*De:1.3;A.aspect=innerWidth/ve,A.fov=2*Math.atan(Je/2*(ve/(100*ue))/B)*180/Zl,A.near=B*.7,A.far=B*1.5,A.updateProjectionMatrix(),d.material.uniforms.a.value=A.aspect,L.set(u*ze,Ie,U*ze),A.position.set(L.x+C*B*up(Ee),Ie+Ms(Ee)*B,L.z+ee*B*up(Ee)),A.lookAt(L)}}}var{min:$4,max:uT,sin:Qh,cos:S_,random:aa}=Math,hT=n=>n<0?0:n>1?1:n,dp=n=>(n=hT(n),n*n*(3-2*n)),Fs=(...n)=>new he(...n),M_={uSunC:Fs(.56,.52,.54),uSkyC:Fs(.46,.48,.58),uGndC:Fs(.36,.25,.22),uRimC:Fs(.34,.33,.42),uFogC:Wo("#ad948f")},v1={uSunC:Fs(.5,.46,.45),uSkyC:Fs(.6,.59,.62),uGndC:Fs(.46,.39,.36),uRimC:Fs(.4,.38,.4),uFogC:Wo("#dccdbb")},fT={uSunC:Fs(.88,.88,.92),uSkyC:Fs(.56,.62,.76),uGndC:Fs(.46,.5,.6),uRimC:Fs(.7,.76,.95),uFogC:Wo("#e3e8ef")},E_=Ls[0].light,dT=v1.uFogC,T_=40;function du(n,e,t,i="vec3(0.055, 0.21, 0.44)",s="vec3(0.13, 0.36, 0.58)"){let r=Xt(n),o=new Xu;o.index=r.index,o.setAttribute("position",r.attributes.position),o.setAttribute("nrm",r.attributes.nrm),o.instanceCount=e;let l=new Float32Array(e*4),a=11;for(let g=0;g<l.length;g++)a=a*16807%2147483647,l[g]=g%4===3?((g-3)/4+.5)/e:a/2147483647;o.setAttribute("seed",new ol(l,4));let c=new _t(o,new Wi({uniforms:{uTime:Et.uTime,uL:Et.uL,uSunC:Et.uSunC,uSkyC:Et.uSkyC,uGndC:Et.uGndC,uFogC:Et.uFogC,uDent:Et.uDent,uBend:Et.uBend,uHeave:Et.uHeave,uHills:Et.uHills,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${w0}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${T_}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(${i}, ${s}, shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return c.frustumCulled=!1,c.visible=!1,c}function A_({scene:n,M:e,world:t,camera:i}){let s=(q,G,ne,se)=>`float big = fract(seed.x * 53.0); vec2 q = ${q===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${q}.0 - cameraPosition.x, ${q}.0) - ${q/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${G}.0 - uTime * (14.0 + 5.0 * big), ${G}.0);
    float k = smoothstep(${ne}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${se}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y, q.y) + p * k;`,r=du(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=du(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),l=du(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${T_}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),a=(q,G,ne)=>`float big = fract(seed.x * 53.0); vec2 q = ${q===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${q}.0 - cameraPosition.x, ${q}.0) - ${q/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float high = ${q===40?"15.0":"30.0"}, y = mod(seed.y * high - uTime * (1.7 + 1.1 * big), high), a = uTime * (0.7 + 0.5 * big) + seed.y * 40.0;
    float k = smoothstep(${G}, distance(q, cameraPosition.xz)) * (0.7 + 0.6 * big) * ${ne}; vec3 p = position * vec3(0.17, 0.15, 0.17); mat2 spin = turn(a * 0.8), tip = turn(seed.x * 30.0 + a * 0.5); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + 0.7 * sin(a), y, q.y + 0.6 * cos(a * 0.8)) + p * k;`,c=new Hu(.55).attributes.position,g={n:c.count,pos:c.array,nrm:Int8Array.from({length:c.count*4},(q,G)=>G%4===3?127:c.array[(G>>2)*3+G%4]*254),col:new Uint8Array(c.count*4).fill(255),idx:Uint16Array.from({length:c.count},(q,G)=>G)},m=["vec3(0.74, 0.80, 0.92)","vec3(0.94, 0.96, 1.0)"],h=[du(e.crumbFar,200,a(40,"2.0, 5.0","1.0"),...m),du(g,420,a(120,"28.0, 40.0","1.2"),...m)],x=du(e.jungleLeafDot,34,"vec2 q = around(vec2(seed.x * 40.0 + uTime * (4.5 + 3.0 * seed.y), seed.z * 40.0 + uTime * 2.2)); float a = uTime * (2.4 + 2.0 * seed.y) + seed.x * 40.0, y = 0.5 + 3.6 * seed.y + 0.7 * sin(a * 0.6); vec3 p = position * (0.17 + 0.10 * fract(seed.x * 31.0)) * smoothstep(3.0, 7.0, distance(q, cameraPosition.xz)); mat2 spin = turn(a), tip = turn(a * 0.7 + seed.z * 9.0); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x, y, q.y) + p;","vec3(0.90, 0.28, 0.46)","vec3(1.0, 0.80, 0.36)"),b=new Rt,A=bt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),f=[],d=7,y=()=>(d=d*16807%2147483647)/2147483647;for(let[q,G,ne,se]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let Se=-1.75+y()*.1;Se<1.75;Se+=se*(.85+.3*y())){let j=q+y()*14,qe=G+(y()-.5)*5;f.push({m:e[y()<.5?"cloud1Far":"cloud2Far"],x:Qh(Se)*j,y:qe,z:-S_(Se)*j,s:ne*(.85+.4*y()),r:-Se+(y()-.5)*.5,tint:.8+y()*.2})}let w=new _t(Xt(Pi(f)),A);w.frustumCulled=!1;let _={uDown:{value:0}},T=["bolt1","bolt2"].map(q=>new _t(Xt(e[q]),new Wi({uniforms:_,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),S=[r,o,l],p=new Rt;p.add(...T),p.visible=!1,b.add(w,p),b.visible=!1,n.add(...S,...h,x,b);for(let q of[...h,x])q.renderOrder=8;for(let q of T)q.frustumCulled=!1;T.forEach(q=>{q.renderOrder=-8.4}),w.renderOrder=-8.3,l.renderOrder=-2,r.renderOrder=o.renderOrder=8;let E=12,D=6,R=bt({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),P=new Xi(Xt(e.cloud1Far),R,E);P.frustumCulled=!1,P.visible=!1,n.add(P);let k=new Tn,L=Fs(),I=Fs(),O=new Kn,V=Fs(0,1,0),v=(q,G)=>{let ne=Qh(q*127.1+G*311.7)*43758.5;return ne-Math.floor(ne)},$=q=>{let G=Math.floor(-i.position.z/D)-1;for(let ne=0;ne<E;ne++){let se=G+ne,Se=(se%80+80)%80,j=se%2?1:-1,qe=se*D,Ke=j*(11+9*v(Se,1))+1.8*Qh(q*.16+Se),et=.22+.13*v(Se,2);P.setMatrixAt(ne,k.compose(L.set(xn(qe)+Ke,et*3.1+.2*Qh(q*.3+Se*2)+ag(xn(qe)+Ke,-qe,i.position),-qe),O.setFromAxisAngle(V,v(Se,3)*6.28),I.set(et*1.15,et*1.45,et*1.5)))}P.instanceMatrix.needsUpdate=!0},z=Fs(),F={kind:"sun",cloud:0,wet:0,mist:0,snow:0,wind:0,place:0,next:0,flash:9,boom:0},J=(q,G,ne,se=0)=>{for(let qe in M_)Et[qe].value.lerpVectors(E_[qe],M_[qe],q),se&&Et[qe].value.lerp(v1[qe],se),F.snow&&Et[qe].value.lerp(fT[qe],F.snow);Et.uMist.value=se,Et.uSkyC.value.addScalar(G*.3),Et.uSunC.value.addScalar(G*.16),Et.uStorm.value=q,Et.uFlash.value=G,Et.uShade.value=(1-.55*q)*(1-.45*se),Et.uWet.value=ne,A.uniforms.uGlow.value=.03+.22*G;let Se=1-.3*ne;t.ground.uniforms.uTint.value.set(Se,Se*.99,1-.24*ne);let j=1-.5*q;t.clouds.uniforms.uTint.value.set(j,j,j*1.04)},K=q=>{F.kind=q,F.mist=q==="fog"?1:0,F.wet=q==="rain"||q==="storm"?1:0,F.cloud=F.wet?q==="storm"?1:.78:0,F.snow=q==="snow"?1:0,F.wind=q==="wind"?1:0,Et.uSnow.value=F.snow,Et.uSky.value=F.snow&&Ls[F.place].snow||Ls[F.place].sky,t.snowy(F.snow>0),F.next=3,F.flash=9,F.boom=0,t.rainy(F.wet>0),t.foggy(F.mist>0)};return{S:F,plan(q){if(!q)return K("sun");let G=j=>mt[j]>0?(mt[j]--,!1):!0,ne=G("dry"),se=G("mist");F.place===3&&G("snow")?(mt.snow=Ev(),K("snow")):se?(mt.mist=Rg(),K("fog")):ne?(mt.dry=aa()<.5?4:5,K(aa()<.55?"rain":"storm")):F.place===3&&aa()<.22?K("wind"):K("sun"),xo()},go(q){F.place=q,E_=Ls[q].light,v1.uFogC=Ls[q].mist||dT,Et.uSky.value=Ls[q].sky},force:K,clear(){let q=F.snow;F.snow=0,J(0,0,0),F.snow=q,jc(0)},step(q){if(F.flash+=q,F.kind==="storm"&&(F.next-=q)<=0){F.next=8+aa()*7,F.flash=0,F.boom=.9+aa()*.9,i.getWorldDirection(z);let j=Math.atan2(z.x,-z.z)+(aa()-.5)*.75,qe=36,Ke=176,et=qe*(1.15+aa()*.3),Ht=aa()<.5;p.position.set(Qh(j)*Ke,-.075*Ke,-S_(j)*Ke),p.rotation.y=-j,p.scale.set(aa()<.5?-et:et,qe+.075*Ke-1,et),T.forEach((ae,Le)=>{ae.visible=Le===0===Ht})}F.boom>0&&(F.boom-=q)<=0&&Pg(.9);let G=F.flash,ne=G<.12?dp(G/.12):Math.exp(-(G-.12)*4.2);_.uDown.value=dp(G/.13)*(G<.5?1.1:uT(0,1.1*(1-dp((G-.5)/.3)))),J(dp(F.cloud),G<2?ne:0,F.wet,F.mist),P.visible=F.mist>0,F.mist&&$(Et.uTime.value);let se=F.wet>0,Se=F.kind==="storm"?1:se?.7:0;for(let j of S)j.visible=se,j.material.uniforms.uRain.value=Se;jc(Se);for(let j of h)j.visible=F.snow>0;x.visible=F.wind>0,b.visible=se,se&&b.position.set(i.position.x,0,i.position.z),p.visible=G<1.6},get wet(){return F.wet},get slip(){return F.wet||F.snow*.6},showAll(q){for(let G of[...S,...h,x,P,b,p,...T])G.visible=q}}}var R_=[.36,.15,.27],$t=n=>document.getElementById(n),C_=n=>window.ASSETS&&window.ASSETS[n]||`${n}?v=${35}`,{min:wi,max:Dn,abs:Jt,sin:Kt,cos:Es,exp:Ql,atan2:Kl,floor:Or,PI:Ti,hypot:jl,random:bi}=Math,Un=(n,e,t)=>n<e?e:n>t?t:n,Bn=(n,e,t)=>n+(e-n)*t,Ts=(n,e)=>1-Ql(-n*e),rr=(n=0,e=0,t=0)=>new he(n,e,t),_1=n=>{$t("problem").textContent||($t("problem").textContent=`problem: ${n} \xB7 v${35}`)};window.addEventListener("error",n=>_1(n.message));window.addEventListener("unhandledrejection",n=>_1(n.reason&&n.reason.message||n.reason));async function pT(){let n=$t("view"),e;try{e=new m0({canvas:n,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{$t("loading").classList.add("no"),$t("stats").textContent=`no 3D \xB7 v${35} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=sl,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new ko,i=new es(46,16/9,.5,700);Et.uTex.value=Gy(),Et.uDent.value=qy(),Et.uBend.value=og;let s=async M=>{if(window.ASSETS){if(!window.ASSETS[M])throw new Error(M);return Uint8Array.from(atob(window.ASSETS[M].split(",")[1]),W=>W.charCodeAt(0)).buffer}for(let W=1;;W++){let Y=new AbortController,we=0,xe=()=>{clearTimeout(we),we=setTimeout(()=>Y.abort(),3e4)};try{xe();let Me=await fetch(C_(M),{signal:Y.signal});if(!Me.ok)throw new Error(Me.status);let it=Me.body.getReader(),Xe=[];for(;;){let{done:ft,value:Bt}=await it.read();if(ft)break;xe(),Xe.push(Bt)}return await new Blob(Xe).arrayBuffer()}catch(Me){if(W===3)throw new Error(`${M} didn't arrive (${Me.message})`)}finally{clearTimeout(we)}await new Promise(Me=>{setTimeout(Me,W*1e3)})}},r=async M=>ph(await s(M)),o=async M=>{let W=URL.createObjectURL(new Blob([await s(M)],{type:"image/png"}));try{return await new Gu().loadAsync(W)}catch{throw new Error(`${M} can't be read`)}finally{URL.revokeObjectURL(W)}},[l,a,c,g,m,h,x,b,A]=await Promise.all([r("models.bin"),r("garden.bin"),r("jungle.bin"),r("farm.bin"),o("shadows.png"),o("shadows2.png"),o("shadows3.png"),o("shadows4.png"),o("shadows5.png")]),f={...l,...a,...c,...g},d={};for(let M of["coin","coinFar","puff","loon"])d[M]=Xt(f[M]);let y=Ag(f);for(let M of Cl)d[M]=y.get(M);let w=[nv(t,f,m),hv(t,f,x),pv(t,f,b),_v(t,f,A)],_=w[0];t.onBeforeRender=(M,W,Y)=>{var we;return(we=_.focus)==null?void 0:we.call(_,Y)},t.add(Jy());let T=A_({scene:t,M:f,camera:i,world:{get ground(){return _.ground},get clouds(){return _.clouds},rainy:M=>_.rainy(M),foggy:M=>_.foggy(M),snowy:M=>{_.snowy&&_.snowy(M)}}}),S=bt({lump:.45,freq:.36,round:!0}),p=bt({lump:.4,freq:.7,round:!0}),E=new Rt;E.name="ute",t.add(E);let D=wv(y,f),R=Sv();R.set(mt.ute);let P=[["panels","front"],["tray","back"]].map((M,W)=>{let Y=new Rt,we=new Rt;return we.add(new _t(D[M[0]],R.mats[W]),new _t(D[M[1]],S)),Y.add(we),E.add(Y),{g:Y,shell:we}}),k=P[1].shell,L=y0.map(([M,W,Y],we)=>{let xe=new Rt,Me=new _t(y.get("wheel"),p);return xe.position.set(M,W,Y),xe.add(Me),P[we<2?0:1].g.add(xe),{hub:xe,w:Me,x:M,y:W,z:Y,up:0}}),I={y:0,pitch:0,roll:0},O=(M,W,Y)=>{let we=0;for(let xe of[-.24,0,.24,Y])for(let Me of[-.11,.11])we=Dn(we,_.under.at(xe-W,M+Me-xn(xe-W))-(Jt(xe)===.24?.05:0));return we},V=[[-.8,-1.3],[.8,-1.3],[-.8,1.3],[.8,1.3]].map(([M,W])=>({x:M,y:0,z:W,up:0})),v=new Tn,$=new Tn,z=new Kn,F=new he(0,1,0),J=M=>{if(E.matrixAutoUpdate=!M||!M.flat,E.matrixAutoUpdate)return;let{x:W,y:Y,z:we}=E.position,xe=M.flat,Me=1.1,it=xe*(Ps(W+Me,we)-Ps(W-Me,we))/(2*Me),Xe=xe*(Ps(W,we+Me)-Ps(W,we-Me))/(2*Me);E.updateMatrix(),z.setFromUnitVectors(F,Io.copy(F).lerp(M.lean,xe).normalize()),v.makeRotationFromQuaternion(z),E.matrix.setPosition(0,0,0).premultiply(v).premultiply($.set(1,0,0,0,-it,1,-Xe,0,0,0,1,0,0,0,0,1)).setPosition(W,Y,we),E.matrixWorldNeedsUpdate=!0},K=(M,W,Y,we,xe)=>{let Me=De.wheels.length?De.wheels:V,it=Es(Y),Xe=Kt(Y),ft=u.speed*.045*(Es(u.spin)<0?-1:1);for(let xi of Me){let cr=we*O(M+xi.x*it+xi.z*Xe,W-xi.x*Xe+xi.z*it,ft);xi.up+=(cr-xi.up)*Ts(cr>xi.up?30:12,xe)}let Bt=0,Zn=0,zi=0,Ai=0,ps=0,rn=0;for(let xi of Me)Bt+=xi.up/Me.length,Zn+=xi.z/Me.length,zi+=xi.x*xi.up,Ai+=xi.x*xi.x;for(let xi of Me)ps+=(xi.z-Zn)*xi.up,rn+=(xi.z-Zn)**2;let Vn=Ai?zi/Ai:0,lr=ps/rn,Ja=Bt-Zn*lr;if(I.y=Ja,I.roll=.6*Vn,I.pitch=-.6*lr,De.wheels.length)for(let xi of Me)xi.hub.position.y=xi.y+Un(xi.up-Ja-.6*(Vn*xi.x+lr*xi.z),-.14,.14)},q=null,G=!1,ne={get:(M,W)=>(G&&q?q:y).get(M,W)},se=Ah(ne,p),{root:Se,chest:j,head:qe,arms:Ke}=se;Se.position.set(...ho),k.add(Se);let et=[.74,.7,.72],Ht=bt({lump:.4,freq:.7,round:!0,tint:et}),ae=Ah(y,Ht,{seated:!0}),Le=n_(y,f,[P[0].shell,k]),$e=d_(y);E.add($e.root);let Pe=c_({kit:y,M:f,ute:E,scene:t,fetchFile:s}),pe={id:"ute",c:Da("ute"),halves:P,wheels:L,mate:ho,driver:[.44,.85,-.5],mateIn:k,driverIn:P[0].shell,coat:R,small:.82,dim:!0,front:2.8,back:2.8,perch:[0,1.42,-1.75],fleece:null},de={id:"dino",c:Da("dino"),halves:[],wheels:[],mate:Kh.mate,driver:Kh.driver,mateIn:$e.deck,driverIn:$e.deck,coat:$e.coat,small:1,dim:!1,front:3,back:3,perch:[0,3,1.6],fleece:null,head:$e.head,seatFor:M=>M==="head"?$e.head:$e.deck,surface:M=>M==="head"?f.dinoHead:de.hide||=$e.hide(f)};de.fleece=new _t(np(f,$e.hide(f),{low:1.5,n:60,size:1.35,keep:[Kh.mate,Kh.driver,[0,2.7,.3,1]]}),p),de.fleece.frustumCulled=de.fleece.visible=!1,$e.deck.add(de.fleece);let Ve=M=>M==="dino"?Promise.resolve(de):M==="ute"?Promise.resolve(pe):Pe.load(M),ve=M=>M==="dino"?de:Pe.made[M]||pe,ue,De=pe,Je=ho,B=!1,ot=()=>u.mode==="title"?mt.toys:u.toys,yt=()=>{},vt=M=>{let W=(Ws.find(Y=>Y.id===M)||Ws[0]).c;$e.colour([1,3,5].map(Y=>parseInt((M==="rainbow"?"#f07db0":W).slice(Y,Y+2),16)))},ye=(M=Zc(De.id))=>{De.coat.set(M),M===Gl&&(M=mt.ute),R.set(M),vt(M===$e.coat.id?M==="yellow"?"red":"yellow":M)},ze=M=>{yt(),De.fleece&&(De.fleece.visible=!1),De=M,u.car=M.id,u.whole=M.c.cut===void 0,u.reach=[M.front+.6,M.back+.4],u.perch=M.perch,Le.fit(M),B=M!==pe;let W=M.c,Y=M.dim??W.dim;P.forEach(we=>{we.g.visible=!B}),$e.root.visible=M===de;for(let we in Pe.made)Pe.made[we].root.visible=Pe.made[we]===M;M.shadow&&Pe.dress(M),ye(),Je=M.mate,M.mateIn.add(Se),M.driverIn.add(ae.root),Se.position.set(...Je),ae.root.position.set(...M.driver),ae.root.scale.setScalar(M.small??W.small),Ht.uniforms.uTint.value.set(...Y?et:[1,1,1]),ae.open=!Y,ae.astride(W.legs?W.legs:null),ae.look&&ae.wear(ae.look)},Ee=()=>u.place===3?Jr:Bs,u={stage:"go",run:20,hat:null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},toys:[],mode:"title",s:20,o:0,vo:0,skid:0,drift:0,place:0,nose:0,tilt:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,grab:0,party:0,view:0,time:0,camYaw:Ds(20),puffT:0,face:.5,fly:null,f:1,turn:0,spin:0,look:0,from0:0,swing:1,tapped:-9,whirl:0,quake:0,high:0,brace:!1,five:0,bump:0,asked:0,roam:0};ze(pe);let U=M=>{if(M=M&&!!q,M!==G){G=M;for(let W of Cl)d[W]=ne.get(W);d.mine=D0(ne,mt.looks[0]),se.wear(mt.looks[0]),ue=void 0}},C=()=>{d.mine=D0(ne,mt.looks[0]),se.wear(mt.looks[0]),ae.wear(mt.looks[1]),ae.arms.forEach((M,W)=>{let Y=W?1:-1;M.quaternion.setFromUnitVectors(rr(0,-1,0),rr(-Y*.06,-.16,-1).normalize())}),ye(),Le.show(ot()),ue=void 0};C();let ee=(()=>{let M=new Mi(Ma.ute*2,Ma.ute*2,5,5);M.rotateX(-Ti/2);let W=M.attributes.uv;for(let we=0;we<W.count;we++)W.setXY(we,W.getX(we)/4,.75+W.getY(we)/4);let Y=new _t(M,ei(m,.66));return Y.position.y=.055,Y.renderOrder=-3,Y.material.depthTest=!1,Y.frustumCulled=!1,t.add(Y),Y})(),[Ie,ge,Ne]=["ride","robot","baby"].map(M=>{let W=Ea[M],Y=new Mi(W*2,W*2,5,5),we=Object.keys(Ea).indexOf(M),xe=Y.attributes.uv;Y.rotateX(-Ti/2);for(let it=0;it<xe.count;it++)xe.setXY(it,(we%4+xe.getX(it))/4,(1-Or(we/4)+xe.getY(it))/2);let Me=new _t(Y,ei(h,.66));return Me.position.y=.055,Me.renderOrder=-3,Me.material.depthTest=!1,Me.frustumCulled=!1,Me.visible=!1,t.add(Me),Me}),Ue=new _t(Xt(f.woolly),p);Ue.visible=!1,Ue.t=9,P[0].shell.add(Ue),pe.fleece=Ue;let me=new _t(y.get("gift"),p);me.visible=!1,E.add(me);let Te=Xv(y,f,R,S,p),ie={k:0,to:0,left:0,wind:1,rate:1,show:-1,clicks:0,spin:0,dash:0,quake:0,five:0,fiveT:0,face:0,wiggle:0,up:!1};E.add(Te.root),u.bot=ie,Object.defineProperty(u,"tall",{get:()=>De===de||ie.k>.5});let ct=new _t(y.get("key"),p);ct.position.set(...j0),ct.scale.setScalar(Q0),ct.visible=!1,k.add(ct);let Z=new _t(ct.geometry,p);Z.visible=!1,Z.frustumCulled=!1,t.add(Z);let We=M=>{if(M!==ie.up&&(ie.up=M,Te.root.visible=M,P.forEach(W=>{W.g.visible=!M}),(M?Te.torso:k).add(Se),(M?Te.torso:P[0].shell).add(ae.root),Je=M?Te.seat:ho,Se.position.set(...Je),ae.root.position.set(.44,M?.32:.85,M?-.2:-.5),!M)){Le.show(ot());for(let W of ot())Le.pop(W)}};yt=()=>{ie.k=ie.to=ie.dash=ie.face=0,ie.show=-1,Z.visible=!1,We(!1)};for(let M of[E])M.traverse(W=>{W.frustumCulled=!1});let lt=14,ut=48,St=56,wt=40,en=56,nt=(M,W,Y)=>{let we=new Xi(M,W,Y);return we.frustumCulled=!1,we.instanceMatrix.setUsage(hl),t.add(we),we},tn=nt(d.coin,bt({lump:.5,freq:.62,glow:.07}),ut),Ut=nt(d.coinFar,tn.material,ut),Tt=bt({lump:.4,freq:.4,round:!0}),dn=["loon","loonFar"].flatMap(M=>[null,[150,104,214],[84,156,226]].map(W=>nt(y.get(M,W?{pink:W}:void 0),Tt,6))),bn=nt(d.puff,bt({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),St),jt=nt(Xt(f.crumb),bt({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12}),wt),_e=(()=>{let W=new Uint8Array(4096);for(let we=0;we<1024;we++){let xe=jl(we%32-15.5,Or(we/32)-15.5)/15.5;W[we*4]=255*Un(1-xe,0,1)**1.3*1,W[we*4+3]=255}let Y=new dr(W,32,32);return Y.magFilter=Y.minFilter=Ui,Y.needsUpdate=!0,Y})(),Ze=new Mi(1,1);Ze.rotateX(-Ti/2);let ke=nt(Ze,ei(_e,.7),ut);ke.position.y=.07,ke.renderOrder=-3,ke.material.depthTest=!1;let tt=nt(Xt(f.crumb),bt({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),en),gt=[],Ct=[],Wt=[],Ft=[];for(let M=0;M<en;M++)Ft.push({t:9,life:1});for(let M=0;M<St;M++)Ct.push({t:9,life:1});for(let M=0;M<wt;M++)Wt.push({t:9,life:1});u.hat=d.mine?"mine":null;let Lt={x:0,y:0,seen:!1},It={l:0,r:0},Sn=M=>Object.assign(M,{fly:-1,big:1,drop:1,pay:-1,dur:0,wait:0,by:0,gone:!!M.extra}),Nt=M=>u.s+M.run-u.run,pn=M=>(M.lane?ml(M.run,M.lane):xn(Nt(M)))+M.o,ln=M=>!M.lane||!xt.lane||M.lane===xt.lane,Mt=M=>(M.run-u.run)*u.f,ti=M=>!M.low&&(M.kind==="high"||M.kind==="loon");function gi(){gt.length=0;for(let Me=0;Me<lt;Me++)gt.push(Sn({extra:!0,i:Me,run:0,o:0,y:1.35}));if(u.mode==="title")return;let M=0,W=Je[1]+3.5,Y=(Me,it,Xe,ft)=>gt.push(Sn({i:gt.length,run:Me,o:it,y:Xe,kind:ft,lane:M})),we=(Me,it=Me)=>!un.tight(Me,M)&&!un.tight(it,M)&&!Vl(u).some(Xe=>Me<Xe.at+13&&it>Xe.at-13)&&!(u.place===3?Wc.filter(Xe=>!Xe.lane||Xe.lane===M):J0).some(Xe=>Me<Xe.at+8&&it>Xe.at-8),xe=(Me,it)=>un.coinAt(Me)||3.4*Kt(it*.95)+.9*Kt(it*2.3);for(let[Me,it,Xe]of u.place===3?[[0,34,208],[-1,214,1004],[1,214,1004],[0,1012,li-26]]:[[0,34,li-26]]){M=Me;for(let ft=it,Bt=0,Zn=0;ft<Xe;Bt++){if(!we(ft)){ft+=3,Bt--;continue}if(u.mode!=="collect"){if(De.bucket&&Bt%4===2&&!un.busy(ft,M)&&we(ft,ft+6)){let ps=.6*xe(ft,Bt);[-.15,.15,-.15].forEach((rn,Vn)=>Y(ft+Vn*2.2,ps,4.35+rn,"high")),ft+=4.4+15;continue}Y(ft,xe(ft,Bt),1.35,"road"),ft+=17;continue}let zi="ccaccl"[Zn%6],Ai=!un.busy(ft,M)&&we(ft,ft+6);Zn++,zi==="a"&&Ai?([-.2,.15,-.2].forEach((ps,rn)=>Y(ft+rn*2.7,.25*(rn-1),W+ps,"high")),ft+=5.4+14):zi==="l"&&Ai?(Y(ft,.3*Kt(Bt),W+1.15,"loon"),ft+=15):(Y(ft,(Bt%2?1:-1)*(3.3+2.9*Jt(Kt(Bt*1.7))),1.9+1.7*Jt(Kt(Bt*2.9+1)),"side"),ft+=13)}}Be.on&&Yn(0)}function Yn(M){for(let[W,Y,we]of u.place===3?[[0,30,200],[-1,262,940],[1,262,940],[0,1036,li-30]]:[[0,30,li-30]])for(let xe=Y,Me=0;xe<we;xe+=15,Me++){if(xe<M||un.tight(xe,W)||un.coinAt(xe)||Vl(u).some(Bt=>Jt(xe-Bt.at)<13)||(u.place===3?Wc.filter(Bt=>!Bt.lane||Bt.lane===W):J0).some(Bt=>Jt(xe-Bt.at)<10)||Jt(xe-Ee())<8||u.place===3&&Jt(xe-$o)<14)continue;let it=Me%2?1:-1,Xe=4.5+1.3*Jt(Kt(Me*1.9)),ft=(Bt,Zn,zi,Ai)=>gt.push(Sn({i:gt.length,run:Bt,o:Zn,y:zi,kind:Ai,lane:W,baby:!0,low:Ai==="loon"}));Me%3===1?ft(xe,it*Xe,3,"loon"):Me%3===2?(ft(xe,it*(Xe-.4),1.15,"road"),ft(xe+2.4,it*Xe,1.15,"road")):ft(xe,it*Xe,1.15,"road")}}let Si=bi()<.5?1:-1;function Fn(M){let W=u.place===3;if(xt.on=W&&u.mode!=="title",xt.shift=u.run-u.s,Et.uHills.value.set(W?xt.on?2:1:0,xt.shift),!xt.on){xt.m=xt.lane=0;return}let Y=Qn(u.run),we=xt.m*Y+u.o,xe=u.mode!=="collect";if(u.run<_0-14)xt.lane=0;else if(u.run>=_0&&u.run<1020&&(!xt.lane||xe&&u.run<_0+10&&we*xt.lane<-.5)){let it=xt.lane;xt.lane=xe&&Jt(we)>.6?Math.sign(we):it||u.plan.lane,it||(Si=-xt.lane)}let Me=xt.m+Un(xt.lane-xt.m,-M/.6,M/.6);u.o-=(Me-xt.m)*Y,Be.o-=(Me-xt.m)*Qn(Be.run),xt.m=Me}function N(M){u.place=M,$r(M),_=w[M],w.forEach(Y=>{Y.root.visible=Y===_}),T.go(M),Et.uDusk.value.set(...Ls[M].dusk||R_),bn.material.uniforms.uTint.value.set(...Ls[M].dust);for(let Y of[ee,Ie,ge,Ne,ke])Y.material.depthTest=M===3;let W=document.documentElement.classList;w.forEach((Y,we)=>W.toggle("in"+we,we===M))}function re(M,W=!1){let{hat:Y,lost:we}=u,xe=W&&u.place<w.length-1;W&&(mt.place=xe?u.place+1:0,mt.found=Dn(mt.found,mt.place),xo()),N(mt.place),u.paused=!1,u.mode=M,u.stage="go",document.body.className=M;let Me=M!=="title",it=ve(mt.car);it!==De&&ze(it),yt(),Object.assign(ii,{t:0,k:0,cool:0,auto:0,due:0}),ie.wind=1,ie.dash=ie.quake=ie.think=0,u.gift&&(u.gift=null,me.visible=!1),$t("prize").className="",$t("counter").classList.remove("full"),at(),xe||(u.toys=[...mt.toys]),Le.show(ot()),Object.assign(u,{s:Me?0:20,run:Me?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,nose:0,tilt:0,f:1,turn:0,spin:0,look:0,tapped:-9,whirl:0,quake:0,bump:0,asked:0,roam:0,brace:!1,chestT:0,target:null,hat:d.mine?"mine":null,lost:!1,view:Me?1:0,speed:Me?2:8,tally:{},plan:{hat:bi()<.6?0:1,cut:bi()<.4?0:1,bee:Or(bi()*3),grub:Or(bi()*3),lane:Si},fly:null}),xe&&Object.assign(u,{hat:Y,lost:we}),W&&(Object.assign(u,{y:10.5,vy:-1,party:1.6}),kg()),xt.m=xt.lane=0,Fn(0),u.camYaw=Ds(u.s),Me&&u.next?T.force(u.next):T.plan(Me),T.S.snow&&bn.material.uniforms.uTint.value.set(.86,.9,.98),Me&&(u.next=null,te());for(let Xe of[Ct,Wt,Ft])for(let ft of Xe)ft.t=9;un&&un.fresh(),Ye.price(0),Ge.t=-1,Ge.long=kt,Me||(Be.player=!1,pp=!1),Be.fresh(M==="both"||(Me?pp:rt.on),W),Ae(xe?u.count:0,!0),gi(),Co.fresh(),Lt.x=0,Lt.seen=!1,Lt.steer=At!=="pad",pt=null,E.visible=!0}let Fe=(M,W,Y)=>{M.style.transform=`translateY(${(100-96*wi(1,W/Y)**.9).toFixed(1)}%)`},Ce=M=>{mt.coins=Un(mt.coins+M,0,Il),xo(),Fe($t("heap2"),mt.coins,Il)},Ae=(M,W)=>{u.count=M,u.gift&&u.gift.t<1.3&&(M=Rh),Jl($t("count"),M),Fe($t("heap"),M,Rh);let Y=$t("counter");Y.classList.remove("bump"),Y.offsetWidth,M&&!W&&Y.classList.add("bump")},Ye={under(M,W){let Y=u.s+M-u.run;return _.under.at(Y,W-xn(Y))},travel(){Qe(()=>re(u.mode,!0),!0)},mateHead(M,W){qe.updateWorldMatrix(!0,!1),M.set(0,W?0:.3,0).applyMatrix4(qe.matrixWorld)},leap(M){Ge.t=0,Ge.got=!0,Ge.kind=0,Ge.long=Un(M+kt/2,kt,1.9),Ul(),Ye.count("jump")},hang(M){Ge.t>=0&&(Ge.long=Dn(Ge.long,Ge.t+M+kt/2))},bump(){u.bump=14,u.speed=0,u.vy=3.4,u.y=Dn(u.y,.01),u.nose=.1,u.shock=.9,ys()},slow(M,W){u.slowV=M,u.slowT=W},hop(M){u.vy=M,u.y=Dn(u.y,.01)},party(M){u.party=M},count(M){u.tally[M]=(u.tally[M]||0)+1},price(M){$t("price").style.display=M?"":"none",Jl($t("cost"),M)},spill(){let M=wi(5,u.count);if(!M){vo();return}let W=0;Ye.mateHead(Io);for(let Y of Pt(M))Object.assign(Sn(Y),{gone:!1,run:u.run+14+W*5,o:Un(u.o*.5+(W%2?1:-1)*(.6+bi()*2.4),-4,4),y:1.35,drop:0,wait:W*.05,from:Io.clone()}),W++;Ae(u.count-W),Ce(-W),vo(),Lg(W)},pay(M,W){let Y=0;Ye.mateHead(Io);for(let we of Pt(M))Object.assign(Sn(we),{gone:!1,pay:0,wait:Y*.11,from:Io.clone(),to:W.clone()}),Y++;Ae(Dn(0,u.count-M)),Ce(-M)},treat(M,W,Y=0){let we=0;for(let xe of Pt(W))Object.assign(Sn(xe),{by:Y,gone:!1,run:u.run,fly:0,dur:.45+we*.16,from:rr(M.x+(we-(W-1)/2)*(Y?.8:.5),M.y+.3*(we%2),M.z)}),Y&&Be.bite(xe,xe.from,.6,yp.set(0,-u.camYaw,0)),we++},puffs(M,W){for(let Y of Ct){if(!W)break;if(Y.t<Y.life)continue;W--;let we=bi()*6.283;Object.assign(Y,{t:0,life:.7+bi()*.4,x:M.x+Es(we)*.4,y:.25,z:M.z+Kt(we)*.4,vx:Es(we)*3,vy:.8+bi(),vz:Kt(we)*3,size:.45+bi()*.4,r:bi()*6})}},drops(M,W,Y,we){for(let xe of Ft){if(!W)break;if(xe.t<xe.life)continue;W--;let Me=bi()*6.283,it=.4+bi()*.6;Object.assign(xe,{t:0,life:we?.45:.8,x:M.x,y:M.y,z:M.z,vx:Es(Me)*Y*it,vz:Kt(Me)*Y*it,vy:(we?1.6:3)+bi()*Y,size:(we?.1:.16)+bi()*.14})}},wool(M){Ue.t=M?0:9,De.fleece&&(De.fleece.visible=M)},woolly:()=>!!De.fleece&&De.fleece.visible,sky:()=>T.S,mills:M=>{_.windy&&_.windy(M)},reveal(){return ie.show=0,mt.robot||(mt.robot=1,xo()),B?4.4:V_},fold(){ie.show=-1,ie.face=0,vu=0,u.party=0,Z.visible=!1,ie.up&&rf(.45)},five(M){ie.five=M,ie.fiveT=1.1,zh()},burst:(...M)=>ht(...M),hand:M=>M.copy(ca),ended(){let M=$t("won");M.innerHTML="",u.toys.forEach(W=>{let Y=vr.findIndex(xe=>xe.id===W),we=document.createElement("i");we.style.backgroundPosition=`${Y%7*100/6}% ${Or(Y/7)*100}%`,M.appendChild(we)}),$t("end").classList.toggle("loot",u.toys.length>0)}},Ot=.5,Be=x_(y,{G:u,ute:E,scene:t,shade:Ne,camera:i,coins:gt,coinX:pn,coinS:Nt,ours:ln,ahead:Mt,roadX:xn,roadSlope:Ds,gap:Qn,fork:xt,act:Ye,sound:ta,level:()=>un,rivers:Vl,FOLLOW:Ot,END:li});Be.light(Rn);let Pt=M=>{let W=gt.filter(Y=>Y.extra&&Y.fly<0&&Y.pay<0&&Y.drop>=1);return[...W.filter(Y=>Y.gone),...W.filter(Y=>!Y.gone&&Mt(Y)<-14)].slice(0,M)};function H(M,W,Y=0){if(M.gone||M.fly>=0||M.drop<1)return;let we=Nt(M);if(ti(M)&&Ye.count("high"),M.kind==="loon"){M.gone=!0,gn.set(pn(M),M.y,-we),ht(gn,16,5,Y?Be.out:null),tu(),Ye.treat(gn.setY(M.y-(Y?.4:1.2)),2,Y),Ye.count("pop"),Y&&(Be.happy=.8);return}if(M.fly=0,M.dur=Y?.24:0,M.from=rr(pn(M),M.y,-we),M.by=Y,Y){Ye.count("baby");return}u.grab=.45,u.target=M,W||jo()}function fe(){let M=vr.map(Me=>Me.id),W=M.filter(Me=>!u.toys.includes(Me)),Y=W.filter(Me=>!mt.won.includes(Me)),we=Y.length&&bi()<.6?Y:W.length?W:M,xe=we[Or(bi()*we.length)];mt.won.includes(xe)||mt.won.push(xe),u.toys.includes(xe)||u.toys.push(xe),u.gift={id:xe,t:0},Ae(Dn(0,u.count-Rh),!0),xo(),Fg(),$t("counter").classList.add("full")}function ce(M,W){let Y=u.gift;if(!Y)return;let we=Y.t;Y.t+=M;let xe=Y.t,Me=Je[1]+2.65,it=Xe=>we<Xe&&xe>=Xe;if(it(1.3)&&($t("counter").classList.remove("full"),Ae(u.count,!0),Ye.party(3.2)),me.visible=xe>1&&xe<2.5,me.visible){let Xe=wi(1,(xe-1)/.45),ft=Dn(0,xe-1.45),Bt=.22*Ql(-ft*6)*Es(ft*24)*(xe>1.45?1:0),Zn=xe>2.25?1+(xe-2.25)*1.6:1;me.position.set(0,Bn(Me+7,Me,Xe*Xe),.6),me.scale.set(Zn*(1+Bt*.6),Zn*(1-Bt),Zn*(1+Bt*.6)),me.rotation.set(0,.5,xe>1.6?.13*Kt((xe-1.6)*34)*wi(1,(xe-1.6)*2):0)}if(it(1.45)&&os(),it(2.5)){me.getWorldPosition(Io),Ye.burst(Io.clone(),40,8),Fh(),yo(),Le.show(ot()),Le.pop(Y.id);let Xe=vr.findIndex(ft=>ft.id===Y.id);$t("prize").firstElementChild.style.backgroundPosition=`${Xe%7*100/6}% ${Or(Xe/7)*100}%`,$t("prize").className="on"}it(2.7)&&(ys(),Y.id==="rockets"&&(ii.due=9)),xe>5.4&&($t("prize").className="",u.gift=null)}function Re(M,W){Ae(u.count+1),Ce(1),Kc(u.count-1),M.gone=!0;let Y=M.by?Be.out:null;ht(W,7,3,Y),u.count>=Rh&&!u.gift?fe():u.count%10===0&&(u.party=2.2,yo(),ht(W,26,6,Y))}function ht(M,W,Y,we){for(let xe of Wt){if(!W)break;if(xe.t<xe.life)continue;W--;let Me=bi()*6.283,it=bi();if(xe.t=0,xe.life=.6+bi()*.5,xe.x=M.x,xe.y=M.y,xe.z=M.z,xe.vx=Es(Me)*Y*it,xe.vz=Kt(Me)*Y*it,we){let Xe=xe.vx*we.x+xe.vz*we.z;Xe<.5&&(xe.vx+=we.x*(.5-2*Xe),xe.vz+=we.z*(.5-2*Xe))}xe.vz-=u.speed*u.f*(we?1:.8),xe.vy=2+bi()*Y,xe.size=(.12+bi()*.14)*(we?.7:1)}}let st=()=>{let M=null,W=1,Y=rr(),we=i.aspect;for(let xe of gt){if(xe.gone||xe.fly>=0||xe.drop<1||!ln(xe))continue;let Me=Mt(xe),it=Nt(xe),Xe=pn(xe);if(Me>(T.S.mist?40:62)||Me<-9||(Y.set(Xe,xe.y+zc(Xe,-it,i.position),-it).project(i),Y.z>1||Jt(Y.x)>1.1))continue;let ft=jl(i.position.x-Xe,i.position.z+it),Bt=.6/(ft*.4245),Zn=jl((Y.x-Lt.x)*we,Y.y-Lt.y)/Dn(.17,Bt*1.7);Zn<W&&(W=Zn,M=xe)}return M},pt=null,At="remote",Oe={t:0,sum:0},be=(M,W)=>{if(gp())return;let Y=M.clientX/innerWidth*2-1,we=1-M.clientY/innerHeight*2;if(W!==!0&&rt.on&&Lt.steer===!1&&(u.mode==="drive"||u.mode==="both")&&!di.S.on){let xe=performance.now(),Me=Math.hypot(Y-Lt.x,we-Lt.y);if(xe-Oe.t>500?Oe.sum=0:Oe.sum+=Me,Oe.t=xe,Lt.x=Y,Lt.y=we,Jn()||u.stage!=="go"){At="remote",Lt.seen=!0;return}if(Oe.sum<1.8||rt.t-rt.drove<2.5)return}At="remote",Lt.x=Y,Lt.y=we,Lt.seen=Lt.steer=!0,It.l=It.r=0},Yt=window.PointerEvent?"pointer":"mouse";addEventListener(Yt+"move",be,{passive:!0}),addEventListener(Yt+"down",M=>{be(M,!0),Dr(),!(di.S.on||u.paused||gp())&&(M.target.closest&&M.target.closest("button")||un.press(!0)||ui("pointer"))});let Ge={t:-1,kind:3,land:9,got:!1},kt=.9,sn=1.55;function ui(M){if(!(u.mode==="title"||u.stage!=="go"||u.paused||di.S.on||u.tapBy!==M&&u.time-u.tapped<.3)){if(u.tapped=u.time,u.tapBy=M,mt.robot&&!B&&(u.mode!=="collect"||M==="driver")){if(I1()||M==="driver")return}else if((u.mode!=="collect"||M==="driver")&&(yu(),u.fun>0||(u.fun=1.6,Y0(De.c.voice)),M==="driver"))return;if(u.mode==="both"&&!Be.player&&Be.press++,un.feed(ca)){u.grab=.35,u.target=null;return}if(M==="pointer"&&u.mode==="collect"){let W=st();if(W&&!ti(W)){H(W);return}}Ge.t<0&&(Ge.t=0,Ge.got=!1,Ge.long=kt,Ge.kind=(Ge.kind+1)%4,Ul(),Ye.count("jump"))}}let fi=1.5,Hn=()=>gt.some(M=>!M.gone&&ln(M)&&M.fly<0&&Mt(M)<-5&&Mt(M)>-170),Zt=()=>u.mode!=="title"&&u.stage==="go"&&!u.paused&&!(u.turn>0)&&u.y<.2&&u.run<li-58&&!un.cutting&&!un.tied&&(u.f<0||u.run>14),yn=()=>{u.turn>0||(u.asked=1.6,$n())},$n=()=>{if(Zt()){let M=u.f>0;u.asked=0,X(),u.roam=M&&!Hn()?7:0}};function X(){Zt()&&(u.turn=fi,u.from0=u.spin,u.swing=u.o*u.f>0?1:-1,Lt.steer=!1,Lt.x=0,Bg(),Ye.count("turn"))}$t("bot").onclick=()=>{ui("driver"),$t("bot").blur()},$t("turn").onclick=()=>{yn(),$t("turn").blur()};let le="",te=()=>{$t("about").textContent=u.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",wind:"windy",snow:"snow"}[u.next]}`:le};$t("corner").onclick=()=>{if(u.mode!=="title"||oe)return;let M=[null,"fog","rain","storm",...u.place===3?["wind","snow"]:[]];u.next=M[(M.indexOf(u.next||null)+1)%M.length],Dr(),Nr(),te()};let at=()=>{let M=u.mode!=="title"&&rt.on;$t("tip").className=M?"on":"",u.tip=M?8:0},oe=!1,Qe=(M,W)=>{oe||(oe=!0,W||(Dr(),Nr(),M!=="title"&&dt()),$t("wipe").className="on",setTimeout(()=>{typeof M=="function"?M():re(M),setTimeout(()=>{$t("wipe").className="",oe=!1},90)},230))},dt=()=>{try{if(!document.fullscreenElement){let M=document.documentElement.requestFullscreen();M&&M.catch(()=>{})}}catch{}};$t("drive").onclick=()=>Qe("drive"),$t("collect").onclick=()=>Qe("collect"),$t("both").onclick=()=>Qe("both"),$t("build").onclick=$t("me").onclick=()=>Qe(()=>di.open(u.mode==="drive"?1:0)),$t("home").onclick=()=>Qe("title"),$t("again").onclick=()=>{un.choosing?Qe(u.mode):un.poke()},$t("next").onclick=()=>{if(!un.choosing||oe){un.poke();return}Nr(),un.dive(),$t("next").blur()},w.forEach((M,W)=>{$t("to"+W).onclick=()=>{W===u.place?(Dr(),ys(),u.party=1.2):Qe(()=>{mt.place=W,mt.found=Dn(mt.found,W),xo(),re("title")})}}),$t("pads").onclick=()=>{Dr(),Nr(),setTimeout(()=>{location.href=`pads.html?v=${35}`},150)};let He={on:!1},cn=M=>`${M%6*20}% ${Or(M/6)*100/3}%, center`,nn=Zr.map((M,W)=>{let Y=document.createElement("button"),we=document.createElement("i");return Y.className="tile",Y.setAttribute("aria-label",M.name),we.style.backgroundPosition=cn(W),Y.appendChild(we),Y.onclick=()=>ni(M.id,Y),$t("garage").insertBefore(Y,$t("shut")),Y}),mn=()=>{nn.forEach((M,W)=>M.classList.toggle("on",Zr[W].id===mt.car)),Nn($t("cars").lastElementChild,mt.car)},zt=y_(e),qt=new Map,An=(M,W,Y)=>{let we=M.coat.id,xe=[Se,ae.root,me,Ue,M.fleece,Te.root,...Object.values(Le.all).map(it=>it.seat)].filter(Boolean);if(M.move)M.move(.5,1,{speed:0,steer:0,lean:0,up:0,look:null,dive:0,fun:0});else if(M===de)for(let it=0;it<60;it++)$e.step(.05,1,{speed:0,steer:0,up:0,look:null});let Me=zt({things:M===pe?P.map(it=>it.g):M===de?[$e.root]:[M.root],hide:xe,list:W,turn:Y,set:it=>M.coat.set(it)});return M.coat.set(we),Me};function Nn(M,W=mt.car,Y=Zc(W)){let we=Dn(0,Zr.findIndex(Xe=>Xe.id===W)),xe=W+Y,Me=Xe=>{let ft=M.firstChild;ft||(ft=document.createElement("canvas"),[ft.width,ft.height]=[Xe.width,Xe.height],M.appendChild(ft));let Bt=ft.getContext("2d");Bt.clearRect(0,0,Xe.width,Xe.height),Bt.drawImage(Xe,0,0),M.classList.add("snapped")};if(M.style.backgroundPosition=cn(we),M.dataset.of=xe,M.classList.remove("snapped"),Y===Gl||W==="ute"&&Y==="teal")return;let it=ve(W);if(qt.has(xe))return Me(qt.get(xe));it.id===W&&An(it,[Y],-.86).then(([Xe])=>{qt.set(xe,Xe),M.dataset.of===xe&&Me(Xe)},()=>{})}let In=M=>{He.on=M,document.body.classList.toggle("garage",M),document.activeElement&&document.activeElement.blur(),M&&(as(),mn(),He.all?Zr.forEach((W,Y)=>{ve(W.id).id===W.id&&Nn(nn[Y].firstChild,W.id)}):He.all=Zr.reduce((W,Y,we)=>W.then(()=>Ve(Y.id)).then(()=>{Nn(nn[we].firstChild,Y.id)}).catch(()=>{}),Promise.resolve()))};async function ni(M,W){if(!(oe||He.wait)){He.wait=!0,Dr(),Nr(),Y0(Da(M).voice),W.classList.remove("picked"),W.offsetWidth,W.classList.add("picked"),nn.forEach(Y=>Y.classList.toggle("on",Y===W));try{await Promise.all([Ve(M),new Promise(Y=>{setTimeout(Y,750)})]),mt.car=M,xo(),Qe(()=>{In(!1),re("title"),He.fresh=!0,di.open(2)},!0)}catch{os(),mn()}He.wait=!1}}$t("cars").onclick=()=>{Dr(),jg(),Qe(()=>In(!0),!0)},$t("shut").onclick=()=>Qe(()=>In(!1)),mn();let On={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Jn=()=>di.S.on||u.paused||u.mode==="title"||u.stage==="end",as=()=>{Dh(0),U0(!1,0),jc(0),eu(0),nu(0)},or=M=>{M===!!u.paused||M&&(oe||di.S.on||u.mode==="title"||u.stage==="end")||(u.paused=M,document.body.classList.toggle("paused",M),M?(as(),It.l=It.r=0):(Lt.seen=!1,Lt.steer=At!=="pad",document.activeElement&&document.activeElement.blur()),Nr())};$t("onward").onclick=()=>or(!1),$t("home3").onclick=()=>Qe("title"),$t("halt").onclick=()=>or(!0),$t("me3").onclick=$t("me").onclick,addEventListener("keydown",M=>{if(gp()){M.preventDefault();return}let W=On[M.key];if(M.key==="Enter"&&!Jn()&&!(document.activeElement&&document.activeElement.closest("button"))&&!M.repeat){M.preventDefault(),un.press(!1)||ui("key");return}if(W){if(W[1]>0&&!Jn()&&!M.repeat&&!(rt.on&&Jt(rt.y)>.3)&&yn(),M.preventDefault(),Jn()){At="pad",M.repeat||kr(...W);return}!W[0]||rt.on&&performance.now()-rt.at<1500||(It.t=performance.now(),W[0]<0?It.l=1:It.r=1,M.repeat||un.pick(W[0]))}});function kr(M,W){let Y=document.activeElement,we=[...document.querySelectorAll("button")].filter(Bt=>Bt.offsetWidth&&getComputedStyle(Bt).visibility!=="hidden"),xe=Bt=>{let Zn=Bt.getBoundingClientRect();return[Zn.left+Zn.width/2,Zn.top+Zn.height/2]};if(!we.includes(Y)){(He.on?nn.find(Zn=>Zn.classList.contains("on")):di.S.on?$t("shelf").querySelector(".on")||$t("shelf").firstChild:u.paused?$t("onward"):u.stage==="end"?$t("next"):M>0?$t("collect"):$t("drive")).focus({focusVisible:!0});return}let[Me,it]=xe(Y),Xe=null,ft=1e9;for(let Bt of we){if(Bt===Y)continue;let[Zn,zi]=xe(Bt),Ai=(Zn-Me)*M+(zi-it)*W,ps=Jt((Zn-Me)*W)+Jt((zi-it)*M);if(Ai<8||ps>Ai*2.2)continue;let rn=Ai*(ps<(M?Y.offsetHeight:Y.offsetWidth)*.4?.4:1)+ps*1.8;rn<ft&&(ft=rn,Xe=Bt)}Xe&&(Xe.focus({focusVisible:!0}),jo())}let rt={x:0,y:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0,lead:null,gone:0,t:0,last:0,kid:0,used:-99,hold:0,told:!1,boss:null,lost:0,drove:-99,two:!1,at:-1e9,pull:0},ec=()=>{let M=document.activeElement&&document.activeElement.closest("button");return M&&M.offsetWidth&&getComputedStyle(M).visibility!=="hidden"?M:null},tc=!1,nc=()=>{let M=At==="pad"&&Jn();if(M!==tc&&(tc=M,document.documentElement.classList.toggle("steer",M)),M&&!oe&&!ec()){let W=He.on?nn.find(Y=>Y.classList.contains("on")):di.S.on?$t("shelf").querySelector(".on")||$t("shelf").firstChild:u.paused?$t("onward"):u.stage==="end"?$t("next"):$t("drive");W&&W.focus({focusVisible:!0})}},Ro=new Map,la=(M,W)=>W==null?void 0:M.find(Y=>Y.i===W);function I_(M,W){let Y=M.n.mid||(M.n.mid={v:[0,0],at:[0,0],t:[0,0]});["x","y"].forEach((we,xe)=>{let Me=M[we];Jt(Me)>.3||Jt(Me-Y.at[xe])>.03?(Y.at[xe]=Me,Y.t[xe]=0):(Y.t[xe]+=W)>1.6&&(Y.v[xe]+=(Y.at[xe]-Y.v[xe])*Ts(3,W));let it=Y.v[xe];Jt(Me)<1&&(M[we]=Un((Me-it)/(1-it*Math.sign(Me-it)),-1,1))})}function P_(M,W){let Y=rt.t;for(let Me of Ro.keys())la(M,Me)||Ro.delete(Me);let we=(Me,it)=>{let Xe=Ro.get(it.i);Xe.ghost=!0,Xe.was=it.i===rt.lead?"lead":it.i===Be.pad?"pal":"",Xe.was==="lead"?(rt.lead=Me.i,rt.used=Y,Be.pad===Me.i&&(Be.pad=null)):Xe.was&&(Be.pad=Me.i),rt.lost++};for(let Me of M){let it=0;for(let ft of Me.q.axes)it=it*1.37+ft;for(let ft of Me.q.buttons)it=it*1.37+ft.value+(ft.pressed?1:0);let Xe=Ro.get(Me.i);Xe||Ro.set(Me.i,Xe={born:Y,at:Y,sum:it,ghost:!1,was:"",push:Me.push}),Me.n=Xe,Me.held=Me.push||Me.back||Jt(Me.x)>.5||Jt(Me.y)>.5,Me.fresh=Me.push&&!Xe.push,Xe.push=Me.push,it!==Xe.sum&&(Xe.sum=it,Xe.at=Y,Xe.ghost&&Me.held&&(Xe.ghost=!1,Xe.was==="lead"?(Be.pad===null&&(Be.pad=rt.lead),rt.lead=Me.i):Xe.was==="pal"&&(Be.pad=Me.i)))}let xe=M.filter(Me=>!Me.n.ghost);Be.pad===null||la(xe,Be.pad)?rt.kid=Y:Y-rt.kid>10&&(Be.pad=null),W&&!la(xe,rt.lead)&&!la(xe,Be.pad)&&rt.lead!==null&&rt.gone>1&&(rt.lead=Be.pad=null,Be.player=!1);for(let Me of xe){if(!Me.held||Me.n.ghost)continue;for(let Bt of xe)Bt!==Me&&!Bt.n.ghost&&Bt.held&&Bt.n.at<Me.n.born&&we(Me,Bt);if(!W||rt.lead===null||Me.i===rt.lead||Me.i===Be.pad)continue;let it=la(xe,rt.lead),Xe=la(xe,Be.pad),ft=Bt=>Bt&&!Bt.n.ghost&&Bt.n.at<Me.n.born&&Bt.n.at>Me.n.born-25;it?Be.pad!==null&&!Xe?Be.pad=Me.i:(ft(it)||ft(Xe))&&(Y-Me.n.born<1.2?Me.n.soon=!0:we(Me,ft(it)?it:Xe)):(Be.pad!==null||!Me.n.born)&&(rt.lead=Me.i,rt.used=Y)}for(let Me of xe)Me.n.soon&&(Y-Me.n.born>1.2||Me.i===rt.lead||Me.i===Be.pad)&&(Me.n.soon=!1);return xe.filter(Me=>!Me.n.ghost)}function mu(M){if(rt.t+=M,nc(),(rt.wait-=M)>0)return;let W=[],Y=u.mode!=="title"&&!di.S.on,we=rt.t-rt.last;rt.last=rt.t;let xe=0,Me=0,it=!1,Xe=!1;try{for(let rn of navigator.getGamepads?navigator.getGamepads():[])if(rn&&rn.connected&&rn.axes.length>1&&rn.buttons.length){let Vn=xi=>!!(rn.buttons[xi]&&rn.buttons[xi].pressed),lr=(Vn(15)?1:0)-(Vn(14)?1:0)||rn.axes[0],Ja=(Vn(13)?1:0)-(Vn(12)?1:0)||rn.axes[1];W.push({q:rn,i:rn.index,x:lr,y:Ja,push:Vn(0)||Vn(1)||Vn(2)||Vn(3),back:Vn(8)||Vn(9)||Vn(16)||Vn(17)||Vn(4)&&Vn(5),menu:Vn(8)||Vn(9)||Vn(16)||Vn(17)})}W=P_(W,Y);for(let rn of W)I_(rn,we)}catch{W=[]}!!W.length!==rt.on&&(rt.on=!!W.length,document.documentElement.classList.toggle("pad",rt.on),at(),u.mode==="title"&&Be.fresh(rt.on)),W.length>1!==rt.two&&(rt.two=W.length>1,document.documentElement.classList.toggle("duo",rt.two)),rt.lead!==null&&!la(W,rt.lead)?(u.paused||(rt.gone+=we),rt.gone>1&&Y&&!rt.told&&rt.t-rt.used<25&&(or(!0),u.paused&&(rt.told=!0,rt.lost++,At="pad")),rt.gone>15&&(rt.lead=Be.pad=null,Be.player=!1)):(rt.gone=0,rt.told=!1);for(let rn of W){let Vn=rn.push||Jt(rn.x)>.5||Jt(rn.y)>.5;Vn&&(rt.at=performance.now()),(Y?rt.lead===null&&(Jn()?rn.push:Vn)&&rn.i!==Be.pad:rn.fresh)&&(rt.lead=rn.i),Vn&&rn.i===rt.lead&&(rt.used=rt.t)}Jn()||(rt.boss=null);let ft=null,Bt=la(W,rt.lead);for(let rn of W){if(Y&&rt.lead!==null&&rn.i!==rt.lead&&!(Jn()&&(!Bt||rn.i===rt.boss))){if(rn.n.soon){Xe=Xe||rn.menu;continue}(!ft||rn.i===Be.pad)&&(ft=rn);continue}Jt(rn.x)>Jt(xe)&&(xe=rn.x),Jt(rn.y)>Jt(Me)&&(Me=rn.y),it=it||rn.push,Xe=Xe||rn.back}rt.rx=rt.ry=0;for(let rn of W)if(rn!==ft&&rn.q.mapping==="standard"){let[,,Vn=0,lr=0]=rn.q.axes;Jt(Vn)>Jt(rt.rx)&&(rt.rx=Vn),Jt(lr)>Jt(rt.ry)&&(rt.ry=lr)}if(ft&&ft.menu&&!Jn()?(rt.hold+=we)>.8&&(or(!0),u.paused&&(rt.boss=ft.i,rt.back=Xe=!0,At="pad")):rt.hold=0,L_(ft),!W.length){rt.wait=.5,rt.x=rt.y=0;return}rt.y=Me;let Zn=At==="pad";(it||Xe||Jt(xe)>.5||Jt(Me)>.5)&&(At="pad"),rt.x=Jt(xe)<.18?0:(xe-.18*Math.sign(xe))/.82,rt.x&&(rt.drove=rt.t);let zi=Jt(Me)>Jt(xe)&&Jt(Me)>.6?Math.sign(Me):0,Ai=zi?0:xe>.6?1:xe<-.6?-1:0,ps=(Ai||zi)&&(Ai!==rt.side||zi!==rt.tilt);if(ps?rt.again=.45:(Ai||zi)&&Jn()&&(rt.again-=M)<=0&&(rt.again=.17,ps=!0),ps&&(Jn()?Zn&&ec()&&kr(Ai,zi):Ai&&u.stage!=="go"&&un.pick(Ai)),rt.side=Ai,rt.tilt=zi,Me>.5&&Me>Jt(xe)*.85&&!Jn()){let rn=rt.pull;rt.pull+=M,rn<.13&&rt.pull>=.13&&yn()}else Me<.35&&(rt.pull=0);if(it&&!rt.down)if(Dr(),Jn()){let rn=ec();rn&&tc&&rn.click()}else un.press(!1)||ui("pad");rt.down=it,Xe&&!rt.back&&(He.on?$t("shut").click():di.S.on?$t("done").click():u.stage==="end"?Qe("title"):or(!u.paused)),rt.back=Xe,nc()}let b1=5,pp=!1,mp=0;function L_(M){if(!M){Be.x=Be.y=0,Be.wing=!1,mp=0;return}let[W,Y]=[0,1].map(it=>{let Xe=it?M.y:M.x,ft=M.q.axes[it+2]||0,Bt=Jt(ft)>Jt(Xe)?ft:Xe;return Jt(Bt)<.18?0:Un(Bt*1.15,-1,1)}),we=0,xe=0;if(M.q.buttons.forEach((it,Xe)=>{Xe>11&&Xe<16||it&&(it.pressed||it.value>.4)&&(we|=1<<Xe,!(mp&1<<Xe)&&(Xe!==b1||Be.h<.05||Be.swim>.5)&&(xe=1))}),mp=we,u.paused||oe){Be.x=Be.y=0,Be.wing=!1;return}if(Be.wing=!!(we&1<<b1),Be.x=W,Be.y=Y,!xe&&!Be.wing&&Jt(W)<.5&&Jt(Y)<.5)return;Dr(),Be.pad=M.i;let Me=Be.on;!Me&&u.stage!=="go"||(Be.player=!0,Me?Be.press=wi(2,Be.press+xe):(pp=!0,Yn(u.run+45),Be.join()))}let gp=()=>rt.two&&u.mode!=="title"&&!di.S.on&&performance.now()-rt.at<1500;$t("swap").onclick=()=>{let M=[...navigator.getGamepads()].filter(Y=>Y&&Y.connected&&Y.index!==rt.lead&&!(Ro.get(Y.index)||{}).ghost),W=M.find(Y=>Y.index===Be.pad)||M[0];W&&(Be.pad=rt.lead,rt.lead=W.index,Be.on&&(Be.player=!0)),or(!1)},addEventListener("keyup",M=>{M.key==="ArrowLeft"&&(It.l=0),M.key==="ArrowRight"&&(It.r=0)}),addEventListener("contextmenu",M=>M.preventDefault());let ef=[720,810,900,990,1080],D_=[24,25,30,48,50,60,72,75,90,100,120,144,165],w1=+new URLSearchParams(location.search).get("q")||0,tf=!1,Co={size:ef.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],away:0,rest(){this.n=this.t0=this.work=0,this.gaps.length=0,this.skip=2},fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,ic())},to(M){this.size=M,this.slow=this.sum=this.good=0,this.skip=1,ic()},tick(M,W=0){if(!this.t0){this.t0=this.last=M;return}if(M-this.last>400){!document.hidden&&u.mode!=="title"&&u.run>2&&this.away++,this.rest(),this.t0=this.last=M;return}this.gaps.push(M-this.last),this.last=M,this.work+=W,this.n++;let Y=M-this.t0;if(Y<1e3)return;S1(),this.fps=this.n*1e3/Y;let we=this.work/this.n,xe=this.gaps.sort((Xe,ft)=>Xe-ft),Me=1e3/xe[Or(xe.length*.25)],it=D_.find(Xe=>Jt(Xe-Me)<Xe*.03);this.hz=it||Math.round(Me),this.n=0,this.t0=M,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!w1&&!tf&&this.judge(this.fps)),$t("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${n.height}p \xB7 screen ${this.hz} \xB7 work ${we.toFixed(1)} \xB7 v${35}${this.sound?` \xB7 sound restarted ${this.sound}`:""}${rt.lost?` \xB7 controller lost ${rt.lost}`:""}${this.away?` \xB7 interrupted ${this.away}`:""}`},judge(M){this.hold--;let W=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let Y=this.trial;if(Y.sum+=M,++Y.n<2)return;this.trial=null,Y.sum/2>Y.before+2.5?(this.need=wi(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=wi(600,this.wait*4),this.to(Y.from))}else M<W*.9?(this.good=0,this.sum+=M,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(Dn(0,this.size-(this.size===ef.length-1?2:1))))):(this.slow=this.sum=0,M>W*.95&&++this.good>=this.need&&this.size<ef.length-1&&this.to(this.size+1))}};function ic(){let M=innerWidth/innerHeight,W=Math.round(innerHeight*(devicePixelRatio||1)),Y=w1||wi(tf?1440:ef[Co.size],W);e.setSize(Math.round(Y*M),Y,!1),i.aspect=M,i.fov=M<1.4?62:46,i.updateProjectionMatrix()}addEventListener("resize",ic),ic();let zr=null;function S1(){let M=u.mode!=="title"&&!document.hidden;try{M&&!zr&&navigator.wakeLock?(zr="asked",navigator.wakeLock.request("screen").then(W=>{zr=W,W.addEventListener("release",()=>{zr=null}),u.mode==="title"&&W.release()},()=>{zr="no"})):!M&&zr&&zr.release&&zr.release()}catch{zr="no"}}document.addEventListener("visibilitychange",()=>{Ig(document.hidden),document.hidden?(Co.away++,zr==="no"&&(zr=null)):S1(),Co.rest()});let di=w_({kit:y,near:{get:(M,W,Y)=>(q||y).get(M,W,Y)},blob:_e,ute:E,toys:Le,worn:ot,recolour:ye,portrait:Nn,ride:()=>De,photos:M=>An(De,M),onCoins:()=>Ce(0),shadow:()=>{let M=Object.keys(Ea).indexOf("ride");return De===pe?{map:m,half:Ma.ute,cell:[0,1,.25,-.25]}:De===de?{map:h,half:Ea.ride,cell:[M%4/4,1-Or(M/4)/2,.25,-.5]}:{map:De.shadow,half:De.c.shade,cell:[0,0,1,1]}},pose:(M,W,Y)=>{let we={speed:0,steer:0,lean:0,up:0,brace:!1,shock:!1,party:Y,look:null,dive:0,low:!1,fun:0};if(De!==pe){if(De===de){$e.root.rotation.z=$e.root.position.y=0,$e.step(M,W,we);return}De.root.rotation.z=0;for(let xe of De.halves)xe.shell.rotation.set(0,0,0),xe.shell.position.y=(De.c.float||0)*(1+.35*Kt(W*2.3));De.move(M,W,we)}},onDone:()=>Qe(()=>{let M=di.S.hatWas,W=mt.looks[0];di.close(),tf=!1,ar&&(ar.dispose(),ar=null),Co.fresh(),ic(),C();let Y=W.hat+W.dye;((u.mode==="title"||!u.lost)&&(u.hat==="mine"||!u.hat)||Y!==M)&&(u.hat=d.mine?"mine":null,u.lost=!1,un.skipShop()),Ae(u.count,!0),De!==ve(mt.car)&&ze(ve(mt.car)),u.paused&&(sc(1e-4),as()),Lt.seen=!1,It.l=It.r=0,wp=performance.now(),mn(),He.fresh&&(He.fresh=!1,u.party=1.6,u.fun=1.6)})}),ar=null,xp=new _t(new Mi(2,2),new Wi({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));xp.frustumCulled=!1,di.paint=()=>{let M=n.width,W=n.height;ar?(ar.width!==M||ar.height!==W)&&ar.setSize(M,W):(ar=new gs(M,W,{samples:4,minFilter:_i,magFilter:_i}),e.properties.get(ar).__useRenderToTexture=!1),e.setRenderTarget(ar),e.render(di.scene,di.camera),e.setRenderTarget(null),xp.material.uniforms.map.value=ar.texture,e.render(xp,di.camera)};let M1=di.open;di.open=M=>{di.S.hatWas=mt.looks[0].hat+mt.looks[0].dye,as(),T.clear(),Et.uHeave.value.set(0,0,0,0),Et.uHills.value.set(0,0),Et.uDusk.value.set(...R_),Et.uSunDir.value.copy(gl),yt(),De!==ve(mt.car)&&ze(ve(mt.car)),Ie.visible=ge.visible=Pe.shade.visible=!1,M1(M),tf=!0,Co.fresh(),ic()};let un=Wv({scene:t,M:f,geo:d,bigShadow:h,greenShadow:x,wildShadow:b,farmShadow:A,blob:_e,G:u,ptr:Lt,camera:i,act:Ye}),E1=new Tn,N_=new Kn,nf=new Kn,yp=new ts,Io=rr(),T1=rr(),ca=rr(),ds=rr(),U_=rr(0,-1,0),$s=rr(),A1=rr(),R1=rr(),gn=rr(),Ya=(M,W,Y,we,xe,Me,it,Xe,ft=0,Bt=0,Zn=0)=>{M.setMatrixAt(W,E1.compose(Io.set(Y,we,xe),N_.setFromEuler(yp.set(ft,Bt,Zn)),T1.set(Me,it,Xe)))},Os=M=>(M=Un(M,0,1),M*M*(3-2*M)),F_=M=>{let W=Un((M-.6)/.2,0,1),Y=Kt(W*Ti);return{along:Os(M/.46),y:M<.3?5.7*Kt(M/.3*Ti/2):M<.6?Bn(5.7,2.3,((M-.3)/.3)**2):M<.8?2.3+.1*Kt(W*38)*Y:Bn(2.3,-5.2,((M-.8)/.2)**2),pitch:M<.14?.5*Os(M/.14):Bn(.5,-Ti/2,Os((M-.14)/.38)),roll:.13*Kt(W*32)*Y}},gu=M=>{let W=(Y,we,xe)=>M>Y-we&&M<Y+xe;return M>li-62||W(Ee(),24,4)||u.place===3&&(W(us,28,14)||Pa.some(Y=>Y.lane===xt.lane&&W(Y.at,38,10)))||u.lost&&Hl(u).some(Y=>W(Y.at,34,6))},xu=()=>!!mt.robot&&!B&&!ie.up&&ie.wind>=1&&u.mode!=="title"&&u.stage==="go"&&!(u.turn>0)&&!un.cutting&&!un.tied&&!u.fly&&u.y<.3&&u.run>6&&[0,15,30,45].every(M=>!gu(u.run+M*u.f));function sf(M=1.25){We(!0),Object.assign(ie,{to:1,k:0,rate:M,wind:0,left:u.mode==="collect"?8:14,clicks:0}),u.stage==="go"&&(u.vy=2.8,u.y=Dn(u.y,.01)),G0(!0),Ye.count("robot"),Ue.visible&&(Ye.wool(!1),Ye.puffs(E.position,12)),E.getWorldPosition(gn),Ye.burst(gn.setY(gn.y+1.4).clone(),22,6)}let rf=(M=.95)=>{ie.to&&(ie.to=0,ie.rate=M,G0(!1))},O_=()=>u.place===2?yg.some(M=>{let W=Jt(M-u.s)%fn;return wi(W,fn-W)<17}):u.place===3&&xt.lane===1&&Jt(Fi.at-u.run)<24,vp=M=>{u.y>.02||(u.vy=O_()?wi(M,4.6):M,u.y=.01,ys(),Ye.count("bound"))};function k_(){Te.land(1),ie.quake=1,Yg(),Ye.puffs(gn.set(xn(u.s)+u.o,0,-u.s-.5),12);for(let M of gt)!M.gone&&M.fly<0&&M.pay<0&&M.drop>=1&&ln(M)&&!ti(M)&&Mt(M)>-7&&Mt(M)<13&&H(M,!0)}let ii={t:0,k:0,cool:0,auto:0,due:0},C1=()=>Le.lit&&!ie.up&&u.mode!=="title"&&u.stage==="go"&&!u.paused&&!(u.turn>0)&&!u.wet&&!(u.slowT>0)&&!(u.bump>0)&&!un.cutting&&!un.tied&&!(u.fly&&u.fly.on)&&u.run<li-80&&!(u.lost&&Hl(u).some(M=>M.at-u.run>-4&&M.at-u.run<45));function yu(M){return ii.t>0||ii.cool>0||!C1()?!1:(ii.t=M?5:3,ii.cool=ii.t+2.5,ii.auto=ii.t+11,ii.due=0,Dh(ii.t),M&&(Ye.party(2),ea()),u.vy=Dn(u.vy,2.2),u.y=Dn(u.y,.01),Ye.count("boost"),!0)}function z_(M){ii.cool=Dn(0,ii.cool-M),ii.auto=Dn(0,ii.auto-M),ii.t>0&&(ii.t-=M)>0&&!C1()&&(ii.t=0,Dh(0)),ii.due>0&&(ii.due-=M)<3?yu(!0):!ii.t&&!ii.due&&!ii.auto&&!u.gift&&Le.lit&&[0,15,30,45].every(W=>!gu(u.run+W*u.f)&&!un.busy(u.run+W*u.f,xt.lane))&&yu(!1),ii.k+=((ii.t>0?1:0)-ii.k)*Ts(ii.t>0?5:2.2,M),ii.k<.002&&(ii.k=0),Le.boost=ii.k}function I1(){return ie.up?(ie.to&&ie.k>.85&&!(u.turn>0)&&vp(9.4),!0):xu()?(sf(),mt.robot<2&&(mt.robot=2,xo()),!0):yu()?!0:(ie.wiggle=.5,!1)}function B_(M){if(ie.show>=0)W_(M);else if(ie.up){let W=Vl(u).find(Y=>(Y.at-u.run)*u.f>-12&&(Y.at-u.run)*u.f<44);if(ie.to&&ie.k>=1&&(ie.left-=M,ie.left<=0&&u.y<=0&&!W&&!(u.turn>0)&&rf()),ie.to&&(gu(u.run)||u.stage!=="go")&&rf(.8),ie.to&&ie.k>.9&&u.y<=0&&!(u.turn>0)){let Y=W?(W.at-u.run)*u.f:99;if(Y<12.5&&Y>-9.5){let we=(Y+12.5)/15.5;Y<9&&(Qc(),Ye.puffs(gn.set(xn(u.s)+u.o,0,-u.s),6)),vp(Dn(5,8.5*we)),ie.dash=we,u.speed=Dn(u.speed,15.5),Ye.count("river")}else u.place===1&&qo.some(we=>(we.at-u.run)*u.f<6.5&&(we.at-u.run)*u.f>2)&&vp(9.4)}}else if(mt.robot&&u.mode!=="title"&&!B&&u.stage==="go"){if(ie.wind<1&&u.speed>1){let W=Or(ie.wind*12);ie.wind=wi(1,ie.wind+M/(u.mode==="collect"?20:9)),Or(ie.wind*12)>W&&(ie.turnTo=(ie.turnTo||0)-Ti/3),ie.wind>=1&&(Kc(7),ct.getWorldPosition(gn),Ye.burst(gn.clone(),8,3))}if(u.mode==="collect"&&(ie.think=(ie.think||0)-M)<=0){ie.think=.4;let W=Vl(u)[1],Y=W?W.at-u.run:0;u.f>0&&xu()&&(Y>44&&Y<58||!(Y>-10&&Y<260)&&[0,12,24,36,48,60,72].every(we=>!gu(u.run+we)&&!un.busy(u.run+we,xt.lane)))&&sf()}}ie.up&&(ie.k=Un(ie.k+(ie.to?M:-M)/ie.rate,0,1),!ie.to&&ie.k<=0&&We(!1)),ie.fiveT=Dn(0,ie.fiveT-M),ie.wiggle=Dn(0,ie.wiggle-M),ct.visible=!!mt.robot&&!Z.visible&&!ie.up,ie.spin+=((ie.turnTo||0)-ie.spin)*Ts(14,M),ie.up&&ie.to&&ie.show<0&&(ie.turnTo=(ie.turnTo||0)+M*2.4),ct.rotation.z=ie.spin+.4*ie.wiggle*Kt(u.time*40)}function H_(M,W,Y,we){if(!ie.up)return;let xe=un.friend,Me=0;xe&&(Me=Un(Kl(-(xe.x-E.position.x),-(xe.z-E.position.z)),-1,1)),Te.step(M,W,{k:ie.k,speed:we>=0?0:u.speed,steer:u.steer,lean:u.lean,up:Y,party:u.party>0&&(u.stage!=="go"||u.speed<1),five:ie.fiveT>0?ie.five:0,face:ie.face,look:Me,spin:ie.spin,roll:u.wheel,still:u.speed<.6})&&(ie.foot=!ie.foot,$g(ie.foot))}let $a=2.5,_p=4.3,bp=6.3,V_=9.2;function W_(M){let W=ie.show;ie.show+=M;let Y=ie.show,we=ft=>W<ft&&Y>=ft,xe=li-u.run,Me=xn(u.s+xe),it=-(u.s+xe),Xe=Ps(Me,it);if(B){Z.visible=Y>.4&&Y<3.4;let ft=Os((Y-.4)/.9),Bt=Os((Y-1.7)/1);Ye.mateHead(gn),Z.position.set(Bn(Me,gn.x,Bt),Bn(Xe+Bn(1.6,5.8,ft),gn.y+2.4,Bt),Bn(it,gn.z,Bt)),Z.rotation.set(0,Y*5,0),Z.scale.setScalar(1.5*ft),we(.45)&&Fh(),we(3.4)&&(Ye.burst(Z.position.clone(),40,8),yo(),Ye.party(3),ie.show=-1);return}if(Z.visible=Y>.4&&Y<$a,Z.visible){let ft=Os((Y-.4)/.8),Bt=Os((Y-1.3)/($a-1.3)),Zn=Bt*Bt;ct.getWorldPosition(gn),Z.position.set(Bn(Me,gn.x,Bt)+2.6*Kt(Bt*Ti),Bn(Xe+Bn(1.6,5.4,ft),gn.y,Zn)+1.8*Kt(Bt*Ti),Bn(it,gn.z+1.4*Kt(Bt*Ti),Bt)),Z.rotation.set(0,(1-Bt)*Y*6,0),Z.scale.setScalar(Bn(2.1*ft+.01,Q0,Zn))}we(.45)&&Fh(),we($a)&&(os(),Nr(),ie.turnTo=ie.spin=0,u.vy=1.6,u.y=Dn(u.y,.01),ct.getWorldPosition(gn),Ye.burst(gn.clone(),14,4));for(let ft=0;ft<6;ft++)we($a+.25+ft*.27)&&(qg(ft),ie.turnTo-=Ti*.72,ie.quake=.3+ft*.08);if(Y>$a&&Y<_p&&!ie.up?vu=.05*((Y-$a)/(_p-$a)):vu=0,we(_p)&&(sf(1.9),ie.turnTo=0),we(bp-.4)){let ft=i.position.x-E.position.x,Bt=i.position.z-E.position.z;ie.face=Kl(-ft,-Bt)+u.yaw}we(bp)&&(Xg(),ie.quake=.5),we(bp+.55)&&(Ye.party(1e3),yo(),E.getWorldPosition(gn),Ye.burst(gn.setY(gn.y+5).clone(),40,8))}let vu=0,ls={up:0,wait:0,dug:-99,fun:0,at:new he};function G_(M,W,Y){let we=0,xe=0;if(Y)if(Lt.seen&&Lt.steer!==!1)we=Un((Jt(Lt.y)<.1?0:Lt.y-.1*Math.sign(Lt.y))/.42,-1,1);else{let Me=Un((-rt.y-.25)/.6,0,1),it=Jt(rt.ry||0)>.15?-rt.ry:0;we=Jt(it)>Me?Un(it*1.1,-1,1):Me,xe=Jt(rt.rx||0)>.15?rt.rx:0,!we&&!xe&&u.run>4&&u.run<30&&(we=.9*Kt((u.run-4)/26*2*Ti))}else u.mode==="collect"&&(we=.35*Kt(W*.7));return we=wi(we,un.headroom()),ls.wait-=M,Y&&Jt(we-ls.up)>.45&&ls.wait<0&&(Ng(we>ls.up),ls.up=we,ls.wait=.45),{lift:we,swing:xe}}function q_(M){De.bucket.updateWorldMatrix(!0,!1),ls.at.set(0,-.36,0).applyMatrix4(De.bucket.matrixWorld),M&&(u.scoop=ls.at);let W=ls.fun>1.08&&u.fun<=1.08;ls.fun=u.fun,!(!W||u.stage!=="go"||u.wet)&&(Dg(),Ye.puffs(gn.set(ls.at.x,0,ls.at.z),6),Ye.count("scoop"),ls.dug>u.run&&(ls.dug=-99),u.run-ls.dug>45&&(u.tally.dig||0)<6&&(ls.dug=u.run,Ye.count("dig"),Ye.treat(gn.set(ls.at.x,.3,ls.at.z),1+(u.tally.dig%3===0)),Qo()))}let P1=(M,W,Y,we)=>{let xe=u.scoop;return!!xe&&jl(W-xe.x,(Y-xe.y)*.9,we-xe.z)<(ti(M)?1.8:1.3)};function sc(M){u.time+=M,Et.uTime.value=u.time,mu(M),B_(M);let W=u.mode!=="title",Y=u.mode==="drive"||u.mode==="both",we=un.leap(),xe=u.mode==="drive"?13:u.mode==="both"?10:u.mode==="collect"?8.5:8;u.slowT=Dn(0,u.slowT-M),u.shock=Dn(0,u.shock-M),z_(M),xe*=1+(u.mode==="collect"?.3:.5)*ii.k,u.wet&&!ie.up&&(xe=wi(xe,8.5)),u.slowT>0&&(xe=wi(xe,u.slowV));let Me=xe;W&&(xe=un.speed(xe)),ie.dash>0&&(ie.dash-=M,xe=Dn(xe,15.5));let it=u.turn>0;it&&(xe=wi(xe,4.2)),u.speed+=(xe-u.speed)*Ts(u.slowT>0||xe<Me?7:ii.t>0?3:1.7,M),xe===0&&u.speed<.05&&(u.speed=0),u.bump>0&&(u.speed=0,u.bump=u.bump<.6?0:u.bump*Ql(-4.6*M),u.bump||(u.nose=0)),we>=0&&(u.speed=0);let Xe=we>=0?F_(we):null;Xe?u.from||(u.from={o:u.o,run:u.run}):u.from=null,Xe&&(u.vo=0,u.o=Bn(u.from.o,0,Xe.along));let ft=1.2*Kt(u.time*.5),Bt=null;Y&&((It.l||It.r)&&rt.on&&performance.now()-(It.t||0)>1300&&(It.l=It.r=0),(It.l||It.r)&&u.stage==="go"&&(Lt.x=Un(Lt.x+(It.r-It.l)*M*1.4,-.75,.75),Lt.seen=Lt.steer=!0),rt.x?(Bt=u.f*Math.sign(rt.x)*Math.pow(Jt(rt.x),1.4),ft=u.o+Bt*3,Lt.steer=!1):Lt.seen&&Lt.steer!==!1?ft=u.f*Lt.x*i.aspect*.4245*10.5/(1-Ot):(ft=rt.on?u.o:0,rt.on&&(Bt=0)),ft=Un(ft,-un.edge(-1),un.edge(1)));let Zn=ft;W&&(ft=un.drift(ft));let zi=Y&&u.stage==="go"&&ft===Zn,Ai=Math.sign(u.vo),ps=W&&zi?T.slip:0,rn=Ai&&u.o*Ai>un.edge(Ai)-.6?1:1-.62*ps,Vn;if(zi&&Bt!==null){let Q=Un(Bt*6.5,(-un.edge(-1)-u.o)*3,(un.edge(1)-u.o)*3);Vn=(Q-u.vo)*(Jt(Q)<Jt(u.vo)?8:5)*rn,u.skid=Q-u.vo}else{let Q=zi?4.4:Y&&u.stage==="go"?6.5:2.4,Qt=(ft-u.o)*Q/2;Vn=((zi?Un(Qt,-7.5,7.5):Qt)-u.vo)*2*Q*rn,u.skid=Un(Qt,-7.5,7.5)-u.vo}let lr=u.f;it&&(u.turn=Dn(0,u.turn-M),u.spin=u.from0+u.swing*Ti*Os(1-u.turn/fi),lr=Es(u.spin),u.f=lr<0?-1:1,Vn=0,u.skid=0,u.vo=-Kt(u.spin)*u.speed,ft=u.o,!u.turn&&Jt(u.spin)>4&&(u.look-=u.spin,u.spin=0)),u.asked>0&&(u.asked-=M,$n()),u.look+=(u.spin-u.look)*Ts(it?3.2:4.5,M),u.back=W&&Es(u.look)<0,u.f<0&&!it&&(u.run<14||!gt.some(Q=>!Q.gone&&ln(Q)&&Mt(Q)>-3&&Mt(Q)<170)&&!((u.roam-=M)>0))?(u.done1=(u.done1||0)+M)>.35&&(u.done1=0,X()):u.done1=0,u.drift+=(Un(u.skid*u.f*.055,-.26,.26)*ps-u.drift)*Ts(6,M),u.vo=Un(u.vo+Vn*M,-11,11),u.stage==="go"||we>=0?u.o+=u.vo*M:u.vo=0;{let Q=(u.speed*lr-u.bump*u.f)*M;u.s+=Q,u.run+=Q}let Ja=u.s>fn?1:u.s<0?-1:0;if(Ja){let Q=Ja*fn;u.s-=Q,W||(u.run-=Q);for(let Qt of gt)Qt.from&&(Qt.from.z+=Q),Qt.to&&(Qt.to.z+=Q);for(let Qt of[Ct,Wt,Ft])for(let zn of Qt)zn.z+=Q;un.shift(Q)}Fn(M),(u.y>0||u.vy>0)&&(u.vy-=17*M,u.y+=u.vy*M,u.y<=0&&(u.y=0,ie.up&&u.vy<-5?(u.vy=0,k_()):u.vy<-2.4?(u.vy*=-.38,u.y=.01,os(),Jt(u.o)<Xn&&!u.wet&&Ye.puffs(gn.set(xn(u.s)+u.o,0,-u.s+1),5)):u.vy=0));let xi=Ds(u.s),cr=xn(u.s)+u.o,Qr=-u.s,Y_=Kl(xi*Dn(u.speed,1)+(it?0:u.f*u.vo),Dn(u.speed,1));u.yaw+=(Y_-u.yaw)*Ts(16,M),u.steer+=((it?-.55*u.swing:Un(u.f*(ft-u.o)*.16+(Ds(u.s+6*u.f)-xi)*1.2,-.55,.55))-u.steer)*Ts(18,M),u.lean+=((it?.08*u.swing*Kt(Ti*u.turn/fi):Un(-Vn*u.f*.0016,-.09,.09))-u.lean)*Ts(9,M);let O1=Jt(u.o)<Xn-.6,Sp=O1?.012:.03,Wn=u.time;un.lead(M,Wn);let ji=Xe?null:u.fly,_u=Xe?Xe.y+u.high*Xe.along:u.y+(ji?ji.y+(ji.z?Ps(cr,Qr)-Ps(cr,Qr+ji.z):0):0),of=Xe?Qr-Xe.along*(li-1.5-u.from.run):Qr+(ji?ji.z:0),af=Xe?Bn(cr,xn(u.s+li-u.run),Xe.along):cr;E.visible=we<1,u.whirl=Dn(0,u.whirl-M);let rc=(u.spin-u.yaw-u.drift+4*Ti*(u.whirl>0?Os(1-u.whirl/1.5):0))*(Xe?1-Xe.along:1);K(af,of,rc,Xe?1-Xe.along:ji&&ji.on?0:1,M),E.position.set(af,_u+I.y,of),Xe?E.rotation.set(Xe.pitch,rc,Xe.roll,"YXZ"):(u.tilt+=((u.y>.02?u.nose:0)-u.tilt)*Ts(11,M),E.rotation.set(Un(u.vy*.02,-.12,.12)+u.tilt+(u.tall||De.c.walks?0:I.pitch),rc,u.tall||De.c.walks?0:I.roll,"YXZ")),J(ji),ee.position.set(af-Rn[0]*_u*.6,.055,of-Rn[2]*_u*.6),ee.rotation.y=Ie.rotation.y=Pe.shade.rotation.y=rc-(Es(u.spin)<0?Ti:0),Ie.position.copy(ee.position),Pe.shade.position.copy(ee.position),Pe.shade.visible=we<.36&&!!De.shadow&&!(ji&&ji.on),ge.position.copy(ee.position),ge.rotation.y=Ie.rotation.y+ie.face,ge.visible=we<.36&&ie.k>.4,ge.scale.setScalar(Un(ie.k*1.4-.4,.1,1)),ee.visible=we<.36&&!B&&ie.k<=.4&&!(ji&&ji.on),Ie.visible=we<.36&&De===de&&!(ji&&ji.on),Ue.t<1.5&&De.fleece&&(Ue.t+=M,De.fleece.scale.setScalar(Dn(.4,1-Ql(-Ue.t*5)*Es(Ue.t*16)*.5)));let Mp=wi(1,u.speed/6),$_=Sp*(Kt(Wn*21)+Kt(Wn*33.7))*Mp+.006*Kt(Wn*40)+.012,{c:Za}=De,J_=Za.walks||Za.float!==void 0;for(let Q of De.halves)J_?(Q.shell.rotation.set(0,0,Za.bank?0:-u.lean*1.2),Q.shell.position.y=(Za.float||0)*(1+.35*Kt(Wn*2.3))*(Xe?1-Xe.along:1)):(Q.shell.rotation.set(Sp*.35*Kt(Wn*17)*Mp,0,-u.lean*(Za.bank?0:1)+Sp*.4*Kt(Wn*13.3)*Mp),Q.shell.position.y=$_+.9*Jt(Q.shell.rotation.z)+1.7*Jt(Q.shell.rotation.x));if(Za.bank&&(De.root.rotation.z=u.lean*Za.bank*(Xe?1-Xe.along:1)),vu)for(let Q of P)Q.shell.rotation.z+=vu*Kt(Wn*47);if(De.halves.length>1){let[Q,Qt]=De.halves;Q.g.position.z=-u.gap,Qt.g.position.z=u.gap*.85,Q.g.rotation.x=Un(u.gap,-.2,1.3)*.14,Qt.g.rotation.x=-Un(u.gap,-.2,1.3)*.12,De.part&&De.part(u.gap>.01)}if(E.scale.z=u.gap<0?1+u.gap:1,u.wheel-=u.speed*M/.52,De.wheels.forEach((Q,Qt)=>{Q.w.rotation.x=u.wheel*.52/(Q.r||.52),Q.hub.rotation.y=(B?Q.steers:Qt<2)?-u.steer:0}),u.fun=Dn(0,(u.fun||0)-M),B){let Q=un.friend,Qt=null;if(Q){let Hi=Kl(-(Q.x-af),-(Q.z-of));Qt=Un(Kl(Kt(Hi-rc),Es(Hi-rc)),-1.25,1.25)}let zn={speed:u.speed,steer:u.steer,lean:u.lean,up:_u-(ji?ji.y:0),brace:!!(ji&&ji.on),shock:u.shock>0,party:u.party>0,look:Qt,dive:Xe?Xe.along:0,low:!W,fun:u.fun,...De.bucket?G_(M,Wn,Y&&u.stage==="go"&&!Xe):null};De===de&&($e.root.rotation.z=-u.lean*1.2,$e.root.position.y=Xe?-.9*Xe.along:0),(De===de?$e.step(M,Wn,zn):De.move(M,Wn,zn))&&W&&(De===de?Ug:Kg)(u.foot=!u.foot),u.scoop=null,De.bucket&&W&&!Xe&&q_(Y&&u.stage==="go")}ie.up||Le.step(M,Wn,u.speed,u.steer,Un(-u.face,-1.2,1.2)),H_(M,Wn,Xe?0:_u,we),ce(M,Wn),u.tip>0&&(u.tip-=M)<=0&&($t("tip").className="");let oc=u.grab>0&&u.target?u.target:null,k1=1e9;if(!oc&&W)for(let Q of gt){let Qt=Mt(Q);!Q.gone&&!Q.low&&ln(Q)&&Q.fly<0&&Q.pay<0&&Q.drop>=1&&Qt>-2&&Qt<26&&Qt<k1&&(k1=Qt,oc=Q)}u.grab=Dn(0,u.grab-M),u.party=Dn(0,u.party-M),E.updateMatrixWorld();let ac=.35*Kt(Wn*.6),lf=0,bu=0,Z_=0;if(oc){let Q=Nt(oc);ds.set(pn(oc),oc.y,-Q),Se.worldToLocal(ds),ac=Un(Kl(ds.x,-ds.z+1.5)*1.15,-1.7,1.7),bu=Un(1-(jl(ds.x,ds.z)-3)/14,.25,1),lf=Un((ds.y-1)*.12,0,.5)}u.mode==="title"&&(ac=Kt(Wn*.7)*.5),un.lookAtStall?(ac=1.25,lf=.15,bu=0):(u.stage==="chest"||u.stage==="open"||u.stage==="end")&&(ac=0,bu=0),u.party>0&&(ac=u.party>.5?Ti-.35:0),U(u.stage==="shop"),u.hat!==ue&&(ue=u.hat,se.setHat(u.hat?d[u.hat]:null,u.hat==="mine"?(Qs[mt.looks[0].hat]||{}).over:bv(u.hat).over,u.hat==="mine"?(Qs[mt.looks[0].hat]||{}).m:u.hat)),se.sway(Wn,u.speed*.5),ae.head.rotation.y=Un(-u.steer*.7,-.4,.4),u.face+=(ac-u.face)*Ts(u.party?7:8,M),j.rotation.y=-u.face,qe.rotation.set(-lf*.6,0,.05*Kt(Wn*3)),se.legs.rotation.y=-u.face*.75;let z1=0,Ka=0;Ge.t>=0&&(Ge.t+=M,Ka=wi(1,Ge.t/Ge.long),z1=(sn+.9*(Ge.long-kt))*(1-Math.pow(Jt(2*Ka-1),2+2.4*(Ge.long-kt))),Ka>=1&&(Ge.t=-1,Ge.land=0,os())),Ge.land+=M,(u.party>0||u.stage!=="go")&&(Ge.land=9);let Ep=Ge.t>=0&&Ge.kind===1?-2*Ti*Os((Ka-.12)/.72):0,K_=Ge.t>=0&&Ge.kind===2?2*Ti*Os((Ka-.08)/.8):0,B1=Ge.t>=0&&Ge.kind===3?Kt(Ka*Ti):0,Tp=Ge.t>=0?-.1*Kt(wi(1,Ka*3)*Ti)-.2*B1:Ge.land<.6?.2*Ql(-Ge.land*7)*Es(Ge.land*22):0;Se.rotation.set(Ep,K_,.35*B1*Kt(Wn*20)),Se.scale.set(1+Tp*.5,1-Tp,1+Tp*.5),Se.position.x=Je[0],Se.position.z=Je[2]-1*Kt(Ep),Se.position.y=Je[1]+z1+1*(1-Es(Ep))+(u.party>0&&Ge.t<0?Jt(Kt(Wn*9))*.28:0)+(B||ie.up?0:Dn(0,k.position.y));let cf=u.grab>0;Ke.forEach((Q,Qt)=>{let zn=Qt?1:-1,Hi=Qt===1;Z_=Hi,u.shock>0?ds.set(zn*(.35+.1*Kt(Wn*30)),1,-.1):Ge.t>=0?ds.set(zn*(Ge.kind===0?1.1:Ge.kind===3?.25:.45),Ge.kind===3?.2:1,Ge.kind===3?-.9:-.1):u.brace?ds.set(zn*.16,1,.02):u.five===zn?ds.set(zn*.95,.85+.12*Kt(Wn*9),-.35):u.hold&&Hi?ds.set(.42+.22*Kt(Wn*9),1,-.25):u.party>0?ds.set(zn*(.55+.25*Kt(Wn*16)),1,.1):u.mode==="title"&&Hi?ds.set(.75+.35*Kt(Wn*7),1,-.2):Hi&&(bu>0||cf)?ds.set(.25,Bn(-.1,.75,cf?1:bu)+lf,cf?-1.1:-.75):ds.set(zn*.85,-.75+.08*Kt(Wn*5),.15),nf.setFromUnitVectors(U_,ds.normalize()),Q.quaternion.slerp(nf,Ts(cf?26:9,M))}),Ke[1].updateWorldMatrix(!0,!1),ca.set(0,-.55,0).applyMatrix4(Ke[1].matrixWorld),Be.step(M,Wn);let H1=(Q,Qt,zn,Hi,ua,Li)=>{Q.drop=1,H(Q,!0,1),!(Q.fly<0)&&(gn.set(Qt,zn,Hi),Be.hatch>=-.9?(Q.fly=-1,Q.dur=0,Re(Q,gn)):Be.bite(Q,gn,Q.big,yp.set(0,ua,Li)))};pt=u.mode==="collect"&&Lt.seen&&u.stage==="go"?st():null;let wu=u.camYaw-u.look,j_=it||Jt(u.spin-u.look)>.3,Ap=[0,0,0,0,0,0],Mr=0,Rp=0,V1=0;if(gt.forEach(Q=>{if(Q.gone)return;let Qt=Mt(Q);if(Q.fly<0&&Q.pay<0&&Q.drop>=1&&(Qt>95||Qt<(j_?-95:-12)))return;let zn=Nt(Q),Hi=.22*Kt(Q.i*2.3),ua=1+.045*Kt(Q.i*3.7),Li=pn(Q),cs=Q.y+(ti(Q)?3.4*Os(ie.k):0)+.12*Kt(Wn*2.6+Q.i),ms=-zn,Ri=1,ha=.55*Kt(Wn*2.1+Q.i*.8);if(Q.pay>=0){Q.wait-=M,Q.wait<0&&(Q.pay+=M/.55);let Qi=wi(1,Q.pay);Li=Bn(Q.from.x,Q.to.x,Qi),cs=Bn(Q.from.y,Q.to.y,Qi)+Kt(Qi*Ti)*1.6,ms=Bn(Q.from.z,Q.to.z,Qi),Ri=Q.pay>0?.75:0,ha=Qi*10,Q.pay>=1&&(Q.pay=-1,Q.gone=!0,Ri=0)}else if(Q.drop<1){Q.wait-=M,Q.wait<0&&(Q.drop=wi(1,Q.drop+M/.75));let Qi=Q.drop;Li=Bn(Q.from.x,Li,Qi),ms=Bn(Q.from.z,ms,Qi),cs=Bn(Q.from.y,Q.y,Qi)+Kt(Qi*Ti)*3,Ri=Q.wait<0?wi(1,Qi*8):0,ha=Qi*12,Qi>.12&&Qi<1&&Be.takes(Q,Li,-ms,cs)&&H1(Q,Li,cs,ms,ha-wu,Hi)}else if(Q.fly<0){let Qi=Ge.t>=0&&u.stage==="go",Po=Jt(Li-cr);if(Be.takes(Q,Li,zn,cs)?H1(Q,Li,cs,ms,ha-wu,Hi):Q.low||((ti(Q)?Qi&&Jt(Qt)<3.2&&Po<4.2||P1(Q,Li,cs,ms):Y&&u.stage==="go"&&Jt(Qt-.6)<2.3&&Po<2.7+1.3*ie.k||P1(Q,Li,cs,ms))?H(Q,!0):Qi&&u.mode==="collect"&&!ti(Q)&&ln(Q)&&!Ge.got&&Qt>-3&&Qt<10&&(Ge.got=!0,H(Q))),Q.gone)return;Q.fly<0&&(Q.big+=((Q===pt?1.4:u.mode==="collect"?1.12:1)-Q.big)*Ts(14,M)),Ri=u.mode==="title"?0:Q.big*Un((95-Jt(Qt))/15,0,1)}if(Q.gone)return;if(Q.fly>=0&&Q.by){if(Q.fly+=M/Q.dur,Ri=Be.gulp(Q,wi(1,Q.fly),gn,nf),Li=gn.x,cs=gn.y,ms=gn.z,Q.fly>=1){Q.fly=-1,Q.dur=0,Be.ate(),Re(Q,Be.lips(gn));return}}else if(Q.fly>=0){let Qi=Q.from.distanceTo(ca);Q.dur=Q.dur&&Q.fly>0?Q.dur:Un(Qi*.018,.2,.5),Q.fly+=M/Q.dur;let Po=wi(1,Q.fly),pf=Po*Po*(3-2*Po);Li=Bn(Q.from.x,ca.x,pf),cs=Bn(Q.from.y,ca.y+.35,pf)+Kt(Po*Ti)*.8,ms=Bn(Q.from.z,ca.z,pf),Ri=Bn(Q.big,.55,pf),ha=Po*9,cs=Be.over(Li,cs,ms,Ri,Po),u.grab=Dn(u.grab,.1),u.target=Q,Q.fly>=1&&(Q.fly=-1,Q.dur=0,Re(Q,ca),Ri=0)}if(Qt<0&&Ri>0&&(Ri*=Un((jl(i.position.x-Li,i.position.y-cs,i.position.z-ms)-1.6)/3,0,1)),Ri<.01||Q.gone||Mr>=ut)return;let o2=Mr++,Np=Q.i%3+(Jt(Qt)>24?3:0);Q.kind==="loon"?Ap[Np]<6&&Ya(dn[Np],Ap[Np]++,Li,cs,ms,Ri,Ri,Ri,.05*Kt(Wn*1.7+Q.i),ha*.6-wu,.1*Kt(Wn*1.3+Q.i*2)):Q.fly>=0&&Q.by?tn.setMatrixAt(Rp++,E1.compose(Io.set(Li,cs,ms),nf,T1.set(Ri,Ri*ua,Ri))):Q.fly<0&&Jt(Qt)>24?Ya(Ut,V1++,Li,cs,ms,Ri,Ri*ua,Ri,0,-wu+ha,Hi):Ya(tn,Rp++,Li,cs,ms,Ri,Ri*ua,Ri,0,-wu+ha,Hi);let $1=cs/Rn[1];Ya(ke,o2,Li-Rn[0]*$1,0,ms-Rn[2]*$1,1.5*Ri,1,1.15*Ri)}),dn.forEach((Q,Qt)=>{Q.count=Ap[Qt],Q.instanceMatrix.needsUpdate=!0}),ke.count=Mr,tn.count=Rp,Ut.count=V1,Ut.instanceMatrix.needsUpdate=tn.instanceMatrix.needsUpdate=ke.instanceMatrix.needsUpdate=!0,u.puffT-=M,u.puffT<=0&&T.wet>.35&&!u.wet&&u.speed>3&&u.y<.1&&we<0){u.puffT=.11-.07*wi(1,Jt(u.drift)*4),u.side=!u.side;let Q=u.side?1:-1;Ye.drops(gn.set(cr+Q*1,.12,Qr+1.7*u.f),1,.9,!0)}if(u.puffT<=0&&O1&&!u.wet&&u.speed>1&&u.y<.1&&we<0){u.puffT=(it?.14:.34)/u.speed,u.side=!u.side;let Q=Ct.find(Qt=>Qt.t>=Qt.life);if(Q){let Qt=u.side?1:-1,zn=Es(u.yaw-u.spin),Hi=Kt(u.yaw-u.spin),ua=Qt*.98,Li=1.75+bi()*.3;Object.assign(Q,{t:0,life:.75+bi()*.5,x:cr+ua*zn-Li*Hi,y:.16,z:Qr+Li*zn+ua*Hi,vx:Qt*(.9+bi()*1.9)+u.vo*.4,vy:.5+bi()*1,vz:-u.speed*lr*.8,size:.3+bi()*.32,r:bi()*6})}}Mr=0,Ct.forEach(Q=>{if(Q.t+=M,Q.t>=Q.life)return;let Qt=Mr++,zn=Q.t/Q.life,Hi=Q.size*wi(1,zn*5)*(.45+zn*1.5)*wi(1,(1-zn)*2.2);Q.vz*=Ql(-1.5*M),Q.vx*=Ql(-1.2*M),Q.x+=Q.vx*M,Q.y+=Q.vy*M,Q.z+=Q.vz*M,Ya(bn,Qt,Q.x,Q.y,Q.z,Hi,Hi*.86,Hi,Q.r+zn*1.5,Q.r,zn)}),bn.count=Mr,bn.instanceMatrix.needsUpdate=!0,Mr=0,Wt.forEach(Q=>{if(Q.t+=M,Q.t>=Q.life)return;let Qt=Mr++;Q.vy-=9*M,Q.x+=Q.vx*M,Q.y+=Q.vy*M,Q.z+=Q.vz*M;let zn=Q.size*wi(1,(1-Q.t/Q.life)*3);Ya(jt,Qt,Q.x,Q.y,Q.z,zn*1.25,zn*(.75+Qt%3*.15),zn,Q.t*7,Q.t*5,Qt)}),jt.count=Mr,jt.instanceMatrix.needsUpdate=!0,Mr=0,Ft.forEach(Q=>{if(Q.t+=M,Q.t>=Q.life||Q.y<0){Q.t=9;return}let Qt=Mr++;Q.vy-=12*M,Q.x+=Q.vx*M,Q.y+=Q.vy*M,Q.z+=Q.vz*M;let zn=Q.size*wi(1,(1-Q.t/Q.life)*3);Ya(tt,Qt,Q.x,Q.y,Q.z,zn,zn*1.25,zn,Q.t*4,0,0)}),tt.count=Mr,tt.instanceMatrix.needsUpdate=!0;let Cp=un.step(M,Wn);if(Cp&&!u.wet&&W&&Qc(),u.wet=Cp&&!(ie.up&&u.y>.6),Cp&&u.speed>1&&(u.sprayT=(u.sprayT||0)-M)<0){u.sprayT=.045,u.side=!u.side;let Q=u.side?1:-1;Ye.drops(gn.set(cr+Q*1.05,.15,Qr+(bi()-.4)*3),1,1.8)}let Q_=(u.place!==2?1:W?.55:0)*Kl(u.f*(xn(u.s+16*u.f)-xn(u.s)),16);u.camYaw+=(Q_-u.camYaw)*Ts(3,M),u.view+=((W?1:0)-u.view)*Ts(2.6,M),Jt(u.view-(W?1:0))<.002&&(u.view=W?1:0);let Er=u.view,ja=Dn(De.c.tall||0,1.25*Os(ie.k)),e2=Bn(Ti+.86+(u.place===2?0:.1*Kt(Wn*.25)),0,Er),t2=Bn(10.4+2.6*ja,9.3+2.4*ja+1.1*Dn(0,De.back-2.95),Er)+Kt(Er*Ti)*2.5,n2=Bn(2.3+.5*ja,4.7+2.1*ja,Er),i2=Bn(1,Ot,Er),W1=(u.run-Fi.at)*u.f,s2=W&&u.place===3&&xt.lane===1?Os((W1+14)/10)*Os((32-W1)/9):0,G1=xn(u.s)+i2*u.o,Ip=u.camYaw-u.look,q1=Ip+e2,X1=t2+1.5*ii.k*Er;i.position.set(G1-Kt(q1)*X1,n2+.8*Kt(u.look)**2-un.low()*Bn(.7,2,De.c.tall||0)-s2*2.1*ja,Qr+Es(q1)*X1);let Y1=Bn(0,7,Er);$s.set(G1+Kt(Ip)*Y1,Bn(.1+1.1*ja,1.15+.3*ja,Er),Qr-Es(Ip)*Y1),i.lookAt($s);let Pp=W&&un.camera(A1,R1);if(u.peek+=((Pp?1:0)-u.peek)*Ts(un.cutting?6:Pp?2.6:3.2,M),!Pp&&u.peek<.003&&(u.peek=0),u.peek>0){let Q=u.peek*u.peek*(3-2*u.peek);i.position.lerp(A1,Q),$s.lerp(R1,Q)}if(u.place===2&&(u.quake=Dn(0,u.quake-M*1.6),i.position.y+=dh(i.position.z)+.1*u.quake*Kt(Wn*38),$s.y+=dh($s.z)+.55*Er*(1-u.peek)),u.place===3){let Q=Ps(cr,Qr),Qt=Ps(i.position.x,i.position.z);i.position.y+=Bn(Dn(Bn(Q,Qt,.45),Qt-1.4),Q,u.peek),$s.y+=Bn(Bn(Q,Ps($s.x,$s.z),.5),Q,u.peek)+1.1*un.gaze(M)*(1-u.peek)}if(ie.up&&u.y>0&&!Xe&&(i.position.y+=.5*u.y*(1-u.peek),$s.y+=.62*u.y*(1-u.peek)),ie.quake>0&&(ie.quake=Dn(0,ie.quake-M*2.6),i.position.y+=.16*ie.quake*Kt(Wn*40)),Er<1){let Q=$s.x-i.position.x,Qt=$s.z-i.position.z,zn=jl(Q,Qt);$s.x+=Qt/zn*1.15*(1-Er),$s.z-=Q/zn*1.15*(1-Er)}i.lookAt($s),i.updateMatrixWorld();let uf=$t("hint"),hf=W&&un.hint(gn);hf&&(gn.y+=zc(gn.x,gn.z,i.position),gn.project(i),uf.style.transform=`translate(${((gn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-gn.y)/2*innerHeight).toFixed(1)}px)`),hf!==uf.on&&(uf.on=hf,uf.style.display=hf?"block":"none");let r2=u.mode==="collect",ff=Y&&mt.robot===1&&xu()||W&&r2&&u.stage==="go"&&u.f>0&&!it&&Ge.t<0&&(un.hungry||(u.tally.high||0)<5&&gt.some(Q=>!Q.gone&&ti(Q)&&Q.fly<0&&Mt(Q)>-1&&Mt(Q)<9&&ln(Q)&&Jt(pn(Q)-cr)<4.2)),df=$t("tap");ff&&(Ye.mateHead(gn),gn.y+=zc(gn.x,gn.z,i.position),gn.project(i),df.style.transform=`translate(${((gn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-gn.y)/2*innerHeight).toFixed(1)}px)`),ff!==df.on&&(df.on=ff,df.className=ff?"on":"");let Lp=Y&&xu();Lp!==ie.shown&&(ie.shown=Lp,document.body.classList.toggle("botready",Lp));let Dp=W&&u.stage==="go"&&u.run<li-58&&!un.cutting&&!un.tied&&(u.f<0||it||u.run>14&&Hn());Dp!==u.able&&(u.able=Dp,document.body.classList.toggle("turnable",Dp)),_.update(u.s,i.position,Wn,!W,u.back),T.step(M),U0(W&&we<0&&!!De.c.engine&&!ie.up,Un(Jt(u.vo)/8,0,1),De.c.engine)}let X_=function(){this.array=null};for(let M of w)M.root.traverse(W=>{if(W.geometry&&W.geometry.boundingSphere)for(let Y of[...Object.values(W.geometry.attributes),W.geometry.index])Y&&Y.onUpload(X_)});n.addEventListener("webglcontextlost",()=>location.reload()),mt.car!=="ute"&&mt.car!=="dino"&&await Pe.load(mt.car).catch(()=>{mt.car="ute"});for(let M of w)M.showAll(!0);ze(de),$e.colour([24,154,148]),me.visible=!0,Le.show(vr.map(M=>M.id)),sc(.016),P.forEach(M=>{M.g.visible=!0}),Ie.visible=Pe.shade.visible=ge.visible=Te.root.visible=Z.visible=ct.visible=me.visible=Ue.visible=!0,Be.showAll(!0),un.showAll(!0),T.showAll(!0);for(let M of[tn,Ut,ke,...dn,bn,jt,tt])M.count=1;e.compile(t,i),e.render(t,i),M1(0),di.step(.016),E.visible=!0,e.compile(di.scene,di.camera),di.paint(),di.close(),ar.dispose(),ar=null,T.showAll(!1),Pe.shade.visible=ge.visible=Te.root.visible=Z.visible=ct.visible=!1,Be.showAll(!1),ze(ve(mt.car)),me.visible=Ue.visible=!1,C(),Ce(0),Ae(0,!0),sc(.016);for(let M of w)M.showAll(!1);un.showAll(!1),N(mt.place),u.camYaw=Ds(u.s),un.fresh(),T.force("sun"),sc(.016),mn(),document.body.className="title",$t("loading").remove();let wp=performance.now(),L1=0;window.ASSETS||fetch(C_("people.bin")).then(M=>M.ok?M.arrayBuffer():Promise.reject(M.status)).then(M=>{q=Ag(ph(M)),di.redress()}).catch(()=>{});function D1(M){requestAnimationFrame(D1);let W=Un((M-wp)/1e3,.001,.05);wp=M;let Y=performance.now();Co.sound=Cg(W),Co.tick(M,L1),He.on?mu(W):di.S.on?(mu(W),di.step(W),di.paint()):(u.paused?mu(W):sc(W),e.render(t,i)),L1=performance.now()-Y}requestAnimationFrame(D1);let N1=e.getContext(),U1=N1.getExtension("WEBGL_debug_renderer_info"),F1=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);le=`${F1?"Chromium "+F1[1]:"browser ?"} \xB7 ${U1?N1.getParameter(U1.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,te(),window.__game={jets:ii,fire:yu,yard:He,pad:mu,bot:Te,B:ie,canStand:xu,noRoom:gu,standUp:sf,foldUp:rf,robotPress:I1,tailKey:ct,flyKey:Z,fork:xt,gap:Qn,mid:hi,laneX:ml,hillAt:Ps,split:Fn,wool:Ue,coinX:pn,layCoins:gi,heave:dh,ute:E,roadX:xn,settle:N,lands:w,mount:ze,ride:$e,garage:Pe,bring:Ve,quick:ve,get car(){return De},pal:Be,treats:Yn,toys:Le,spring:Ge,tap:ui,turnRound:X,grabCoin:H,coinS:Nt,ahead:Mt,full:fe,gift:me,about:te,get riding(){return B},G:u,coins:gt,renderer:e,stats:Co,ptr:Lt,camera:i,step:sc,scene:t,level:un,go:re,act:Ye,choose:Qe,stick:rt,builder:di,saved:mt,dress:C,buddy:se,driver:ae,weather:T},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(M=>M.json()).then(({version:M})=>{M!==35&&new URLSearchParams(location.search).get("v")!==String(M)&&location.replace(`?v=${M}`)}).catch(()=>{})}pT().catch(n=>{_1(n&&n.message||n),$t("loading")&&window.stuck()});})();
