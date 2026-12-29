/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var nb=Object.defineProperty;var ib=(n,e)=>{for(var t in e)nb(n,t,{get:e[t],enumerable:!0})};var vx=0,tm=1,_x=2;var Bu=1,bx=2,Mc=3,ga=0,gs=1,so=2,sl=0,Ec=1,nm=2,im=3,sm=4,md=5;var rl=100,wx=101,Sx=102,Mx=103,Ex=104,Hu=200,gd=201,xd=202,Tx=203,rm=204,om=205,Ax=206,Rx=207,Cx=208,Ix=209,Px=210,Lx=211,Dx=212,Nx=213,Ux=214,Ff=0,Of=1,kf=2,gc=3,zf=4,Bf=5,Hf=6,Vf=7,am=0,Fx=1,Ox=2,ro=0,lm=1,cm=2,um=3,hm=4,fm=5,dm=6,pm=7;var mm=300,Fo=301,xa=302,Vu=303,Wu=304,ha=1e3,eo=1001,Wf=1002,gi=1003,yd=1004;var gm=1005;var Ui=1006,kx=1007;var Ir=1008;var dr=1009,xm=1010,ym=1011,Tc=1012,vd=1013,Wr=1014,pr=1015,Gr=1016,_d=1017,bd=1018,ol=1020,vm=35902,_m=35899,bm=1021,wm=1022,zs=1023,no=1026,oo=1027,Ac=1028,wd=1029,ya=1030,Sd=1031;var Md=1033,Gu=33776,qu=33777,Xu=33778,Yu=33779,Ed=35840,Td=35841,Ad=35842,Rd=35843,Cd=36196,Id=37492,Pd=37496,Ld=37488,Dd=37489,$u=37490,Nd=37491,Ud=37808,Fd=37809,Od=37810,kd=37811,zd=37812,Bd=37813,Hd=37814,Vd=37815,Wd=37816,Gd=37817,qd=37818,Xd=37819,Yd=37820,$d=37821,Jd=36492,Zd=36494,Kd=36495,jd=36283,Qd=36284,Ju=36285,e0=36286;var wu=2300,Gf=2301,Df=2302,Jp=2303,Zp=2400,Kp=2401,jp=2402;var zx=3200;var Sm=0,Bx=1,Oo="",ur="srgb",el="srgb-linear",Su="linear",pi="srgb";var Nf=7680;var Hx=519,Vx=512,Wx=513,Gx=514,Mm=515,qx=516,Xx=517,Em=518,Tm=519,Yx=35044,al=35048;var Am="300 es",Ar=2e3,Mu=2001;function sb(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var rb={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(rb.Float16Array=Float16Array);function ob(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function xc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $x(){let n=xc("canvas");return n.style.display="block",n}var X1={},yc=null;function Rm(...n){let e="THREE."+n.shift();yc?yc("log",e,...n):console.log(e,...n)}function Jx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function bn(...n){n=Jx(n);let e="THREE."+n.shift();if(yc)yc("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function yn(...n){n=Jx(n);let e="THREE."+n.shift();if(yc)yc("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function to(...n){let e=n.join(" ");e in X1||(X1[e]=!0,bn(...n))}function Zx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Kx={[Ff]:Ff,[kf]:Hf,[zf]:zf,[gc]:Bf,[Of]:Of,[Hf]:kf,[Vf]:Vf,[Bf]:gc},io=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ts=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tp=Math.PI/180,qf=180/Math.PI;function Zu(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ts[n&255]+Ts[n>>8&255]+Ts[n>>16&255]+Ts[n>>24&255]+"-"+Ts[e&255]+Ts[e>>8&255]+"-"+Ts[e>>16&15|64]+Ts[e>>24&255]+"-"+Ts[t&63|128]+Ts[t>>8&255]+"-"+Ts[t>>16&255]+Ts[t>>24&255]+Ts[i&255]+Ts[i>>8&255]+Ts[i>>16&255]+Ts[i>>24&255]).toLowerCase()}function Gn(n,e,t){return Math.max(e,Math.min(t,n))}function ab(n,e){return(n%e+e)%e}function Ap(n,e,t){return(1-t)*n+t*e}function t0(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Cm(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lb(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Cm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function cb(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Cm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Nm=class Nm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Gn(this.x,e.x,t.x),this.y=Gn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Gn(this.x,e,t),this.y=Gn(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Gn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Gn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nm.prototype.isVector2=!0;var Pn=Nm,Jn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,l){let a=i[s+0],c=i[s+1],g=i[s+2],m=i[s+3],h=r[o+0],x=r[o+1],w=r[o+2],A=r[o+3];if(m!==A||a!==h||c!==x||g!==w){let f=a*h+c*x+g*w+m*A;f<0&&(h=-h,x=-x,w=-w,A=-A,f=-f);let d=1-l;if(f<.9995){let y=Math.acos(f),b=Math.sin(y);d=Math.sin(d*y)/b,l=Math.sin(l*y)/b,a=a*d+h*l,c=c*d+x*l,g=g*d+w*l,m=m*d+A*l}else{a=a*d+h*l,c=c*d+x*l,g=g*d+w*l,m=m*d+A*l;let y=1/Math.sqrt(a*a+c*c+g*g+m*m);a*=y,c*=y,g*=y,m*=y}}e[t]=a,e[t+1]=c,e[t+2]=g,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,r,o){let l=i[s],a=i[s+1],c=i[s+2],g=i[s+3],m=r[o],h=r[o+1],x=r[o+2],w=r[o+3];return e[t]=l*w+g*m+a*x-c*h,e[t+1]=a*w+g*h+c*m-l*x,e[t+2]=c*w+g*x+l*h-a*m,e[t+3]=g*w-l*m-a*h-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(i/2),g=l(s/2),m=l(r/2),h=a(i/2),x=a(s/2),w=a(r/2);switch(o){case"XYZ":this._x=h*g*m+c*x*w,this._y=c*x*m-h*g*w,this._z=c*g*w+h*x*m,this._w=c*g*m-h*x*w;break;case"YXZ":this._x=h*g*m+c*x*w,this._y=c*x*m-h*g*w,this._z=c*g*w-h*x*m,this._w=c*g*m+h*x*w;break;case"ZXY":this._x=h*g*m-c*x*w,this._y=c*x*m+h*g*w,this._z=c*g*w+h*x*m,this._w=c*g*m-h*x*w;break;case"ZYX":this._x=h*g*m-c*x*w,this._y=c*x*m+h*g*w,this._z=c*g*w-h*x*m,this._w=c*g*m+h*x*w;break;case"YZX":this._x=h*g*m+c*x*w,this._y=c*x*m+h*g*w,this._z=c*g*w-h*x*m,this._w=c*g*m-h*x*w;break;case"XZY":this._x=h*g*m-c*x*w,this._y=c*x*m-h*g*w,this._z=c*g*w+h*x*m,this._w=c*g*m+h*x*w;break;default:bn("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],c=t[2],g=t[6],m=t[10],h=i+l+m;if(h>0){let x=.5/Math.sqrt(h+1);this._w=.25/x,this._x=(g-a)*x,this._y=(r-c)*x,this._z=(o-s)*x}else if(i>l&&i>m){let x=2*Math.sqrt(1+i-l-m);this._w=(g-a)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+c)/x}else if(l>m){let x=2*Math.sqrt(1+l-i-m);this._w=(r-c)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(a+g)/x}else{let x=2*Math.sqrt(1+m-i-l);this._w=(o-s)/x,this._x=(r+c)/x,this._y=(a+g)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,c=t._z,g=t._w;return this._x=i*g+o*l+s*c-r*a,this._y=s*g+o*a+r*l-i*c,this._z=r*g+o*c+i*a-s*l,this._w=o*g-i*l-s*a-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let c=Math.acos(l),g=Math.sin(c);a=Math.sin(a*c)/g,t=Math.sin(t*c)/g,this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Um=class Um{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Y1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Y1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*s-l*i),g=2*(l*t-r*s),m=2*(r*i-o*t);return this.x=t+a*c+o*m-l*g,this.y=i+a*g+l*c-r*m,this.z=s+a*m+r*g-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Gn(this.x,e.x,t.x),this.y=Gn(this.y,e.y,t.y),this.z=Gn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Gn(this.x,e,t),this.y=Gn(this.y,e,t),this.z=Gn(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Gn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-i*a,this.z=i*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Rp.copy(this).projectOnVector(e),this.sub(Rp)}reflect(e){return this.sub(Rp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Gn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Um.prototype.isVector3=!0;var ue=Um,Rp=new ue,Y1=new Jn,Fm=class Fm{constructor(e,t,i,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,c)}set(e,t,i,s,r,o,l,a,c){let g=this.elements;return g[0]=e,g[1]=s,g[2]=l,g[3]=t,g[4]=r,g[5]=a,g[6]=i,g[7]=o,g[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[3],a=i[6],c=i[1],g=i[4],m=i[7],h=i[2],x=i[5],w=i[8],A=s[0],f=s[3],d=s[6],y=s[1],b=s[4],v=s[7],T=s[2],S=s[5],p=s[8];return r[0]=o*A+l*y+a*T,r[3]=o*f+l*b+a*S,r[6]=o*d+l*v+a*p,r[1]=c*A+g*y+m*T,r[4]=c*f+g*b+m*S,r[7]=c*d+g*v+m*p,r[2]=h*A+x*y+w*T,r[5]=h*f+x*b+w*S,r[8]=h*d+x*v+w*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],g=e[8];return t*o*g-t*l*c-i*r*g+i*l*a+s*r*c-s*o*a}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],g=e[8],m=g*o-l*c,h=l*a-g*r,x=c*r-o*a,w=t*m+i*h+s*x;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=m*A,e[1]=(s*c-g*i)*A,e[2]=(l*i-s*o)*A,e[3]=h*A,e[4]=(g*t-s*a)*A,e[5]=(s*r-l*t)*A,e[6]=x*A,e[7]=(i*a-c*t)*A,e[8]=(o*t-i*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(i*a,i*c,-i*(a*o+c*l)+o+e,-s*c,s*a,-s*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return to("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cp.makeScale(e,t)),this}rotate(e){return to("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cp.makeRotation(-e)),this}translate(e,t){return to("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fm.prototype.isMatrix3=!0;var Mn=Fm,Cp=new Mn,$1=new Mn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),J1=new Mn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ub(){let n={enabled:!0,workingColorSpace:el,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pi&&(s.r=Do(s.r),s.g=Do(s.g),s.b=Do(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pi&&(s.r=mc(s.r),s.g=mc(s.g),s.b=mc(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oo?Su:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[el]:{primaries:e,whitePoint:i,transfer:Su,toXYZ:$1,fromXYZ:J1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ur},outputColorSpaceConfig:{drawingBufferColorSpace:ur}},[ur]:{primaries:e,whitePoint:i,transfer:pi,toXYZ:$1,fromXYZ:J1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ur}}}),n}var Wn=ub();function Do(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function mc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ec,Xf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ec===void 0&&(ec=xc("canvas")),ec.width=e.width,ec.height=e.height;let s=ec.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ec}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xc("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Do(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Do(t[i]/255)*255):t[i]=Do(t[i]);return{data:t,width:e.width,height:e.height}}else return bn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hb=0,vc=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hb++}),this.uuid=Zu(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Ip(s[o].image)):r.push(Ip(s[o]))}else r=Ip(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ip(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(bn("Texture: Unable to serialize Texture."),{})}var fb=0,Pp=new ue,ks=class n extends io{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=eo,s=eo,r=Ui,o=Ir,l=zs,a=dr,c=n.DEFAULT_ANISOTROPY,g=Oo){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fb++}),this.uuid=Zu(),this.name="",this.source=new vc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Pn(0,0),this.repeat=new Pn(1,1),this.center=new Pn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pp).x}get height(){return this.source.getSize(Pp).y}get depth(){return this.source.getSize(Pp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){bn(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){bn(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ha:e.x=e.x-Math.floor(e.x);break;case eo:e.x=e.x<0?0:1;break;case Wf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ha:e.y=e.y-Math.floor(e.y);break;case eo:e.y=e.y<0?0:1;break;case Wf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ks.DEFAULT_IMAGE=null;ks.DEFAULT_MAPPING=mm;ks.DEFAULT_ANISOTROPY=1;var Om=class Om{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Gn(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,a=e.elements,c=a[0],g=a[4],m=a[8],h=a[1],x=a[5],w=a[9],A=a[2],f=a[6],d=a[10];if(Math.abs(g-h)<.01&&Math.abs(m-A)<.01&&Math.abs(w-f)<.01){if(Math.abs(g+h)<.1&&Math.abs(m+A)<.1&&Math.abs(w+f)<.1&&Math.abs(c+x+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(x+1)/2,T=(d+1)/2,S=(g+h)/4,p=(m+A)/4,M=(w+f)/4;return b>v&&b>T?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=S/i,r=p/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=M/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=p/r,s=M/r),this.set(i,s,r,t),this}let y=Math.sqrt((f-w)*(f-w)+(m-A)*(m-A)+(h-g)*(h-g));return Math.abs(y)<.001&&(y=1),this.x=(f-w)/y,this.y=(m-A)/y,this.z=(h-g)/y,this.w=Math.acos((c+x+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Gn(this.x,e.x,t.x),this.y=Gn(this.y,e.y,t.y),this.z=Gn(this.z,e.z,t.z),this.w=Gn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Gn(this.x,e,t),this.y=Gn(this.y,e,t),this.z=Gn(this.z,e,t),this.w=Gn(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Gn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Om.prototype.isVector4=!0;var mi=Om,Yf=class extends io{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ui,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new mi(0,0,e,t),this.scissorTest=!1,this.viewport=new mi(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ks({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ui,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=e,a.height=t,a.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new vc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ms=class extends Yf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Eu=class extends ks{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gi,this.minFilter=gi,this.wrapR=eo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $f=class extends ks{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gi,this.minFilter=gi,this.wrapR=eo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pd=class pd{constructor(e,t,i,s,r,o,l,a,c,g,m,h,x,w,A,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,c,g,m,h,x,w,A,f)}set(e,t,i,s,r,o,l,a,c,g,m,h,x,w,A,f){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=l,d[13]=a,d[2]=c,d[6]=g,d[10]=m,d[14]=h,d[3]=x,d[7]=w,d[11]=A,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pd().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/tc.setFromMatrixColumn(e,0).length(),r=1/tc.setFromMatrixColumn(e,1).length(),o=1/tc.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),l=Math.sin(i),a=Math.cos(s),c=Math.sin(s),g=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let h=o*g,x=o*m,w=l*g,A=l*m;t[0]=a*g,t[4]=-a*m,t[8]=c,t[1]=x+w*c,t[5]=h-A*c,t[9]=-l*a,t[2]=A-h*c,t[6]=w+x*c,t[10]=o*a}else if(e.order==="YXZ"){let h=a*g,x=a*m,w=c*g,A=c*m;t[0]=h+A*l,t[4]=w*l-x,t[8]=o*c,t[1]=o*m,t[5]=o*g,t[9]=-l,t[2]=x*l-w,t[6]=A+h*l,t[10]=o*a}else if(e.order==="ZXY"){let h=a*g,x=a*m,w=c*g,A=c*m;t[0]=h-A*l,t[4]=-o*m,t[8]=w+x*l,t[1]=x+w*l,t[5]=o*g,t[9]=A-h*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let h=o*g,x=o*m,w=l*g,A=l*m;t[0]=a*g,t[4]=w*c-x,t[8]=h*c+A,t[1]=a*m,t[5]=A*c+h,t[9]=x*c-w,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let h=o*a,x=o*c,w=l*a,A=l*c;t[0]=a*g,t[4]=A-h*m,t[8]=w*m+x,t[1]=m,t[5]=o*g,t[9]=-l*g,t[2]=-c*g,t[6]=x*m+w,t[10]=h-A*m}else if(e.order==="XZY"){let h=o*a,x=o*c,w=l*a,A=l*c;t[0]=a*g,t[4]=-m,t[8]=c*g,t[1]=h*m+A,t[5]=o*g,t[9]=x*m-w,t[2]=w*m-x,t[6]=l*g,t[10]=A*m+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(db,e,pb)}lookAt(e,t,i){let s=this.elements;return lr.subVectors(e,t),lr.lengthSq()===0&&(lr.z=1),lr.normalize(),aa.crossVectors(i,lr),aa.lengthSq()===0&&(Math.abs(i.z)===1?lr.x+=1e-4:lr.z+=1e-4,lr.normalize(),aa.crossVectors(i,lr)),aa.normalize(),af.crossVectors(lr,aa),s[0]=aa.x,s[4]=af.x,s[8]=lr.x,s[1]=aa.y,s[5]=af.y,s[9]=lr.y,s[2]=aa.z,s[6]=af.z,s[10]=lr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[4],a=i[8],c=i[12],g=i[1],m=i[5],h=i[9],x=i[13],w=i[2],A=i[6],f=i[10],d=i[14],y=i[3],b=i[7],v=i[11],T=i[15],S=s[0],p=s[4],M=s[8],D=s[12],R=s[1],P=s[5],z=s[9],L=s[13],I=s[2],O=s[6],H=s[10],_=s[14],$=s[3],k=s[7],F=s[11],J=s[15];return r[0]=o*S+l*R+a*I+c*$,r[4]=o*p+l*P+a*O+c*k,r[8]=o*M+l*z+a*H+c*F,r[12]=o*D+l*L+a*_+c*J,r[1]=g*S+m*R+h*I+x*$,r[5]=g*p+m*P+h*O+x*k,r[9]=g*M+m*z+h*H+x*F,r[13]=g*D+m*L+h*_+x*J,r[2]=w*S+A*R+f*I+d*$,r[6]=w*p+A*P+f*O+d*k,r[10]=w*M+A*z+f*H+d*F,r[14]=w*D+A*L+f*_+d*J,r[3]=y*S+b*R+v*I+T*$,r[7]=y*p+b*P+v*O+T*k,r[11]=y*M+b*z+v*H+T*F,r[15]=y*D+b*L+v*_+T*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],c=e[13],g=e[2],m=e[6],h=e[10],x=e[14],w=e[3],A=e[7],f=e[11],d=e[15],y=a*x-c*h,b=l*x-c*m,v=l*h-a*m,T=o*x-c*g,S=o*h-a*g,p=o*m-l*g;return t*(A*y-f*b+d*v)-i*(w*y-f*T+d*S)+s*(w*b-A*T+d*p)-r*(w*v-A*S+f*p)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],c=e[6],g=e[10];return t*(o*g-l*c)-i*(r*g-l*a)+s*(r*c-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],g=e[8],m=e[9],h=e[10],x=e[11],w=e[12],A=e[13],f=e[14],d=e[15],y=t*l-i*o,b=t*a-s*o,v=t*c-r*o,T=i*a-s*l,S=i*c-r*l,p=s*c-r*a,M=g*A-m*w,D=g*f-h*w,R=g*d-x*w,P=m*f-h*A,z=m*d-x*A,L=h*d-x*f,I=y*L-b*z+v*P+T*R-S*D+p*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/I;return e[0]=(l*L-a*z+c*P)*O,e[1]=(s*z-i*L-r*P)*O,e[2]=(A*p-f*S+d*T)*O,e[3]=(h*S-m*p-x*T)*O,e[4]=(a*R-o*L-c*D)*O,e[5]=(t*L-s*R+r*D)*O,e[6]=(f*v-w*p-d*b)*O,e[7]=(g*p-h*v+x*b)*O,e[8]=(o*z-l*R+c*M)*O,e[9]=(i*R-t*z-r*M)*O,e[10]=(w*S-A*v+d*y)*O,e[11]=(m*v-g*S-x*y)*O,e[12]=(l*D-o*P-a*M)*O,e[13]=(t*P-i*D+s*M)*O,e[14]=(A*b-w*T-f*y)*O,e[15]=(g*T-m*b+h*y)*O,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,l=e.y,a=e.z,c=r*o,g=r*l;return this.set(c*o+i,c*l-s*a,c*a+s*l,0,c*l+s*a,g*l+i,g*a-s*o,0,c*a-s*l,g*a+s*o,r*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,c=r+r,g=o+o,m=l+l,h=r*c,x=r*g,w=r*m,A=o*g,f=o*m,d=l*m,y=a*c,b=a*g,v=a*m,T=i.x,S=i.y,p=i.z;return s[0]=(1-(A+d))*T,s[1]=(x+v)*T,s[2]=(w-b)*T,s[3]=0,s[4]=(x-v)*S,s[5]=(1-(h+d))*S,s[6]=(f+y)*S,s[7]=0,s[8]=(w+b)*p,s[9]=(f-y)*p,s[10]=(1-(h+A))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=tc.set(s[0],s[1],s[2]).length(),l=tc.set(s[4],s[5],s[6]).length(),a=tc.set(s[8],s[9],s[10]).length();r<0&&(o=-o),kr.copy(this);let c=1/o,g=1/l,m=1/a;return kr.elements[0]*=c,kr.elements[1]*=c,kr.elements[2]*=c,kr.elements[4]*=g,kr.elements[5]*=g,kr.elements[6]*=g,kr.elements[8]*=m,kr.elements[9]*=m,kr.elements[10]*=m,t.setFromRotationMatrix(kr),i.x=o,i.y=l,i.z=a,this}makePerspective(e,t,i,s,r,o,l=Ar,a=!1){let c=this.elements,g=2*r/(t-e),m=2*r/(i-s),h=(t+e)/(t-e),x=(i+s)/(i-s),w,A;if(a)w=r/(o-r),A=o*r/(o-r);else if(l===Ar)w=-(o+r)/(o-r),A=-2*o*r/(o-r);else if(l===Mu)w=-o/(o-r),A=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=g,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=m,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=w,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,l=Ar,a=!1){let c=this.elements,g=2/(t-e),m=2/(i-s),h=-(t+e)/(t-e),x=-(i+s)/(i-s),w,A;if(a)w=1/(o-r),A=o/(o-r);else if(l===Ar)w=-2/(o-r),A=-(o+r)/(o-r);else if(l===Mu)w=-1/(o-r),A=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=g,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=m,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=w,c[14]=A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};pd.prototype.isMatrix4=!0;var An=pd,tc=new ue,kr=new An,db=new ue(0,0,0),pb=new ue(1,1,1),aa=new ue,af=new ue,lr=new ue,Z1=new An,K1=new Jn,ts=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],g=s[9],m=s[2],h=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(Gn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-g,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,x),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Gn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,x),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Gn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-g,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-Gn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-g,x),this._y=0);break;default:bn("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Z1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Z1,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return K1.setFromEuler(this),this.setFromQuaternion(K1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ts.DEFAULT_ORDER="XYZ";var Tu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mb=0,j1=new ue,nc=new Jn,Ro=new An,lf=new ue,gu=new ue,gb=new ue,xb=new Jn,Q1=new ue(1,0,0),ex=new ue(0,1,0),tx=new ue(0,0,1),nx={type:"added"},yb={type:"removed"},ic={type:"childadded",child:null},Lp={type:"childremoved",child:null},Dp=!0,Np=!0,Rr=class n extends io{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mb++}),this.uuid=Zu(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new ue,t=new ts,i=new Jn,s=new ue(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new An},normalMatrix:{value:new Mn}}),this.matrix=new An,this.matrixWorld=new An,this.matrixAutoUpdate=Dp,this.matrixWorldAutoUpdate=Np,this.matrixWorldNeedsUpdate=!1,this.layers=new Tu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nc.setFromAxisAngle(e,t),this.quaternion.multiply(nc),this}rotateOnWorldAxis(e,t){return nc.setFromAxisAngle(e,t),this.quaternion.premultiply(nc),this}rotateX(e){return this.rotateOnAxis(Q1,e)}rotateY(e){return this.rotateOnAxis(ex,e)}rotateZ(e){return this.rotateOnAxis(tx,e)}translateOnAxis(e,t){return j1.copy(e).applyQuaternion(this.quaternion),this.position.add(j1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Q1,e)}translateY(e){return this.translateOnAxis(ex,e)}translateZ(e){return this.translateOnAxis(tx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ro.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?lf.copy(e):lf.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),gu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ro.lookAt(gu,lf,this.up):Ro.lookAt(lf,gu,this.up),this.quaternion.setFromRotationMatrix(Ro),s&&(Ro.extractRotation(s.matrixWorld),nc.setFromRotationMatrix(Ro),this.quaternion.premultiply(nc.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(yn("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nx),ic.child=e,this.dispatchEvent(ic),ic.child=null):yn("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yb),Lp.child=e,this.dispatchEvent(Lp),Lp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ro.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ro.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ro),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nx),ic.child=e,this.dispatchEvent(ic),ic.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gu,e,gb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gu,xb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,g=a.length;c<g;c++){let m=a[c];r(e.shapes,m)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),c=o(e.textures),g=o(e.images),m=o(e.shapes),h=o(e.skeletons),x=o(e.animations),w=o(e.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),c.length>0&&(i.textures=c),g.length>0&&(i.images=g),m.length>0&&(i.shapes=m),h.length>0&&(i.skeletons=h),x.length>0&&(i.animations=x),w.length>0&&(i.nodes=w)}return i.object=s,i;function o(l){let a=[];for(let c in l){let g=l[c];delete g.metadata,a.push(g)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return to('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dp}static set DEFAULT_MATRIX_AUTO_UPDATE(e){to('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dp=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return to('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Np}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){to('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Np=e}};Rr.DEFAULT_UP=new ue(0,1,0);var At=class extends Rr{constructor(){super(),this.isGroup=!0,this.type="Group"}},vb={type:"move"},_c=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ue,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ue),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ue,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ue,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let A of e.hand.values()){let f=t.getJointPose(A,i),d=this._getHandJoint(c,A);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let g=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],h=g.position.distanceTo(m.position),x=.02,w=.005;c.inputState.pinching&&h>x+w?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=x-w&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(vb)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new At;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},jx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zr={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function Up(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Zn=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ur){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wn.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Wn.workingColorSpace){return this.r=e,this.g=t,this.b=i,Wn.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Wn.workingColorSpace){if(e=ab(e,1),t=Gn(t,0,1),i=Gn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Up(o,r,e+1/3),this.g=Up(o,r,e),this.b=Up(o,r,e-1/3)}return Wn.colorSpaceToWorking(this,s),this}setStyle(e,t=ur){function i(r){r!==void 0&&parseFloat(r)<1&&bn("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:bn("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);bn("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ur){let i=jx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):bn("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Do(e.r),this.g=Do(e.g),this.b=Do(e.b),this}copyLinearToSRGB(e){return this.r=mc(e.r),this.g=mc(e.g),this.b=mc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ur){return Wn.workingToColorSpace(As.copy(this),e),Math.round(Gn(As.r*255,0,255))*65536+Math.round(Gn(As.g*255,0,255))*256+Math.round(Gn(As.b*255,0,255))}getHexString(e=ur){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wn.workingColorSpace){Wn.workingToColorSpace(As.copy(this),t);let i=As.r,s=As.g,r=As.b,o=Math.max(i,s,r),l=Math.min(i,s,r),a,c,g=(l+o)/2;if(l===o)a=0,c=0;else{let m=o-l;switch(c=g<=.5?m/(o+l):m/(2-o-l),o){case i:a=(s-r)/m+(s<r?6:0);break;case s:a=(r-i)/m+2;break;case r:a=(i-s)/m+4;break}a/=6}return e.h=a,e.s=c,e.l=g,e}getRGB(e,t=Wn.workingColorSpace){return Wn.workingToColorSpace(As.copy(this),t),e.r=As.r,e.g=As.g,e.b=As.b,e}getStyle(e=ur){Wn.workingToColorSpace(As.copy(this),e);let t=As.r,i=As.g,s=As.b;return e!==ur?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(zr),this.setHSL(zr.h+e,zr.s+t,zr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zr),e.getHSL(Ja),zr.s===0&&(zr.h=Ja.h),Ja.s===0&&(Ja.h=zr.h);let i=Ap(zr.h,Ja.h,t),s=Ap(zr.s,Ja.s,t),r=Ap(zr.l,Ja.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},As=new Zn;Zn.NAMES=jx;var No=class extends Rr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ts,this.environmentIntensity=1,this.environmentRotation=new ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Br=new ue,Co=new ue,Fp=new ue,Io=new ue,sc=new ue,rc=new ue,ix=new ue,Op=new ue,kp=new ue,zp=new ue,Bp=new mi,Hp=new mi,Vp=new mi,Au=class n{constructor(e=new ue,t=new ue,i=new ue){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Br.subVectors(e,t),s.cross(Br);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Br.subVectors(s,t),Co.subVectors(i,t),Fp.subVectors(e,t);let o=Br.dot(Br),l=Br.dot(Co),a=Br.dot(Fp),c=Co.dot(Co),g=Co.dot(Fp),m=o*c-l*l;if(m===0)return r.set(0,0,0),null;let h=1/m,x=(c*a-l*g)*h,w=(o*g-l*a)*h;return r.set(1-x-w,w,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Io)===null?!1:Io.x>=0&&Io.y>=0&&Io.x+Io.y<=1}static getInterpolation(e,t,i,s,r,o,l,a){return this.getBarycoord(e,t,i,s,Io)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,Io.x),a.addScaledVector(o,Io.y),a.addScaledVector(l,Io.z),a)}static getInterpolatedAttribute(e,t,i,s,r,o){return Bp.setScalar(0),Hp.setScalar(0),Vp.setScalar(0),Bp.fromBufferAttribute(e,t),Hp.fromBufferAttribute(e,i),Vp.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Bp,r.x),o.addScaledVector(Hp,r.y),o.addScaledVector(Vp,r.z),o}static isFrontFacing(e,t,i,s){return Br.subVectors(i,t),Co.subVectors(e,t),Br.cross(Co).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Br.subVectors(this.c,this.b),Co.subVectors(this.a,this.b),Br.cross(Co).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,l;sc.subVectors(s,i),rc.subVectors(r,i),Op.subVectors(e,i);let a=sc.dot(Op),c=rc.dot(Op);if(a<=0&&c<=0)return t.copy(i);kp.subVectors(e,s);let g=sc.dot(kp),m=rc.dot(kp);if(g>=0&&m<=g)return t.copy(s);let h=a*m-g*c;if(h<=0&&a>=0&&g<=0&&a-g>0)return o=a/(a-g),t.copy(i).addScaledVector(sc,o);zp.subVectors(e,r);let x=sc.dot(zp),w=rc.dot(zp);if(w>=0&&x<=w)return t.copy(r);let A=x*c-a*w;if(A<=0&&c>=0&&w<=0)return l=c/(c-w),t.copy(i).addScaledVector(rc,l);let f=g*w-x*m;if(f<=0&&m-g>=0&&x-w>=0)return ix.subVectors(r,s),l=(m-g)/(m-g+(x-w)),t.copy(s).addScaledVector(ix,l);let d=1/(f+A+h);return o=A*d,l=h*d,t.copy(i).addScaledVector(sc,o).addScaledVector(rc,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cr=class{constructor(e=new ue(1/0,1/0,1/0),t=new ue(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Hr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Hr):Hr.fromBufferAttribute(r,o),Hr.applyMatrix4(e.matrixWorld),this.expandByPoint(Hr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cf.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cf.copy(i.boundingBox)),cf.applyMatrix4(e.matrixWorld),this.union(cf)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Hr),Hr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xu),uf.subVectors(this.max,xu),oc.subVectors(e.a,xu),ac.subVectors(e.b,xu),lc.subVectors(e.c,xu),!Wp(_b,oc,ac,lc,uf)))return!1;la.subVectors(ac,oc),ca.subVectors(lc,ac),Za.subVectors(oc,lc);let t=[0,-la.z,la.y,0,-ca.z,ca.y,0,-Za.z,Za.y,la.z,0,-la.x,ca.z,0,-ca.x,Za.z,0,-Za.x,-la.y,la.x,0,-ca.y,ca.x,0,-Za.y,Za.x,0];return Wp(t,oc,ac,lc,uf)?(hf.crossVectors(la,ca),t=[hf.x,hf.y,hf.z],Wp(t,oc,ac,lc,uf)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Po[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Po[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Po[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Po[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Po[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Po[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Po[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Po[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Po),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Po=[new ue,new ue,new ue,new ue,new ue,new ue,new ue,new ue],Hr=new ue,cf=new Cr,oc=new ue,ac=new ue,lc=new ue,la=new ue,ca=new ue,Za=new ue,xu=new ue,uf=new ue,hf=new ue,Ka=new ue,_b=[1,0,0,0,1,0,0,0,1];function Wp(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ka.fromArray(n,r);let l=s.x*Math.abs(Ka.x)+s.y*Math.abs(Ka.y)+s.z*Math.abs(Ka.z),a=e.dot(Ka),c=t.dot(Ka),g=i.dot(Ka);if(Math.max(-Math.max(a,c,g),Math.min(a,c,g))>l)return!1}return!0}var Gi=new ue,ff=new Pn,bb=0,ti=class extends io{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Yx,this.updateRanges=[],this.gpuType=pr,this.version=0,this._normalizationScale=e!==void 0?Cm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ff.fromBufferAttribute(this,t),ff.applyMatrix3(e),this.setXY(t,ff.x,ff.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gi.fromBufferAttribute(this,t),Gi.applyMatrix3(e),this.setXYZ(t,Gi.x,Gi.y,Gi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gi.fromBufferAttribute(this,t),Gi.applyMatrix4(e),this.setXYZ(t,Gi.x,Gi.y,Gi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gi.fromBufferAttribute(this,t),Gi.applyNormalMatrix(e),this.setXYZ(t,Gi.x,Gi.y,Gi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gi.fromBufferAttribute(this,t),Gi.transformDirection(e),this.setXYZ(t,Gi.x,Gi.y,Gi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lb(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cb(e,this.array)}};var Ru=class extends ti{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Cu=class extends ti{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Vi=class extends ti{constructor(e,t,i){super(new Float32Array(e),t,i)}},wb=new Cr,yu=new ue,Gp=new ue,fa=class{constructor(e=new ue,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):wb.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yu.subVectors(e,this.center);let t=yu.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(yu,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yu.copy(e.center).add(Gp)),this.expandByPoint(yu.copy(e.center).sub(Gp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sb=0,Tr=new An,qp=new Rr,cc=new ue,cr=new Cr,vu=new Cr,jr=new ue,df=new ue,pf=new ue,Ri=class n extends io{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sb++}),this.uuid=Zu(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sb(e)?Cu:Ru)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Mn().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tr.makeRotationFromQuaternion(e),this.applyMatrix4(Tr),this}rotateX(e){return Tr.makeRotationX(e),this.applyMatrix4(Tr),this}rotateY(e){return Tr.makeRotationY(e),this.applyMatrix4(Tr),this}rotateZ(e){return Tr.makeRotationZ(e),this.applyMatrix4(Tr),this}translate(e,t,i){return Tr.makeTranslation(e,t,i),this.applyMatrix4(Tr),this}scale(e,t,i){return Tr.makeScale(e,t,i),this.applyMatrix4(Tr),this}lookAt(e){return qp.lookAt(e),qp.updateMatrix(),this.applyMatrix4(qp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cc).negate(),this.translate(cc.x,cc.y,cc.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vi(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&bn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ue(-1/0,-1/0,-1/0),new ue(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];cr.setFromBufferAttribute(r),this.morphTargetsRelative?(df.addVectors(this.boundingBox.min,cr.min),pf.addVectors(this.boundingBox.max,cr.max),this.boundingBox.expandByPoint(df),this.boundingBox.expandByPoint(pf)):(this.boundingBox.expandByPoint(cr.min),this.boundingBox.expandByPoint(cr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ue,1/0);return}if(e){let i=this.boundingSphere.center;if(cr.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];vu.setFromBufferAttribute(l),this.morphTargetsRelative?(df.addVectors(cr.min,vu.min),pf.addVectors(cr.max,vu.max),cr.expandByPoint(df),cr.expandByPoint(pf)):(cr.expandByPoint(vu.min),cr.expandByPoint(vu.max))}cr.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)jr.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(jr));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let c=0,g=l.count;c<g;c++)jr.fromBufferAttribute(l,c),a&&(cc.fromBufferAttribute(e,c),jr.add(cc)),s=Math.max(s,i.distanceToSquared(jr))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&yn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){yn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ti(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)l[D]=new ue,a[D]=new ue;let g=new ue,m=new ue,h=new ue,x=new Pn,w=new Pn,A=new Pn,f=new ue,d=new ue;function y(D,R,P){c[D]=c[R]=c[P]=1,g.fromBufferAttribute(i,D),m.fromBufferAttribute(i,R),h.fromBufferAttribute(i,P),x.fromBufferAttribute(r,D),w.fromBufferAttribute(r,R),A.fromBufferAttribute(r,P),m.sub(g),h.sub(g),w.sub(x),A.sub(x);let z=1/(w.x*A.y-A.x*w.y);isFinite(z)&&(f.copy(m).multiplyScalar(A.y).addScaledVector(h,-w.y).multiplyScalar(z),d.copy(h).multiplyScalar(w.x).addScaledVector(m,-A.x).multiplyScalar(z),l[D].add(f),l[R].add(f),l[P].add(f),a[D].add(d),a[R].add(d),a[P].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let D=0,R=b.length;D<R;++D){let P=b[D],z=P.start,L=P.count;for(let I=z,O=Math.min(e.count,z+L);I<O;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let v=new ue,T=new ue,S=new ue,p=new ue;function M(D){S.fromBufferAttribute(s,D),p.copy(S);let R=l[D];v.copy(R),v.sub(S.multiplyScalar(S.dot(R))).normalize(),v.lengthSq()===0&&(Math.abs(p.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(p,v).normalize()),T.crossVectors(p,R);let z=T.dot(a[D])<0?-1:1;o.setXYZW(D,v.x,v.y,v.z,z)}for(let D=0,R=i.count;D<R;++D)c[D]&&M(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ti(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,x=i.count;h<x;h++)i.setXYZ(h,0,0,0);let s=new ue,r=new ue,o=new ue,l=new ue,a=new ue,c=new ue,g=new ue,m=new ue;if(e)for(let h=0,x=e.count;h<x;h+=3){let w=e.getX(h+0),A=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,w),r.fromBufferAttribute(t,A),o.fromBufferAttribute(t,f),g.subVectors(o,r),m.subVectors(s,r),g.cross(m),l.fromBufferAttribute(i,w),a.fromBufferAttribute(i,A),c.fromBufferAttribute(i,f),l.add(g),a.add(g),c.add(g),i.setXYZ(w,l.x,l.y,l.z),i.setXYZ(A,a.x,a.y,a.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,x=t.count;h<x;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),g.subVectors(o,r),m.subVectors(s,r),g.cross(m),i.setXYZ(h+0,g.x,g.y,g.z),i.setXYZ(h+1,g.x,g.y,g.z),i.setXYZ(h+2,g.x,g.y,g.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jr.fromBufferAttribute(e,t),jr.normalize(),e.setXYZ(t,jr.x,jr.y,jr.z)}toNonIndexed(){function e(l,a){let c=l.array,g=l.itemSize,m=l.normalized,h=new c.constructor(a.length*g),x=0,w=0;for(let A=0,f=a.length;A<f;A++){l.isInterleavedBufferAttribute?x=a[A]*l.data.stride+l.offset:x=a[A]*g;for(let d=0;d<g;d++)h[w++]=c[x++]}return new ti(h,g,m)}if(this.index===null)return bn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=e(a,i);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let g=0,m=c.length;g<m;g++){let h=c[g],x=e(h,i);a.push(x)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let a in i){let c=i[a];e.data.attributes[a]=c.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],g=[];for(let m=0,h=c.length;m<h;m++){let x=c[m];g.push(x.toJSON(e.data))}g.length>0&&(s[a]=g,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let g=s[c];this.setAttribute(c,g.clone(t))}let r=e.morphAttributes;for(let c in r){let g=[],m=r[c];for(let h=0,x=m.length;h<x;h++)g.push(m[h].clone(t));this.morphAttributes[c]=g}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,g=o.length;c<g;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xp=new ue,Mb=new ue,Eb=new Mn,Vr=class{constructor(e=new ue(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Xp.subVectors(i,t).cross(Mb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Xp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Eb.getNormalMatrix(e),s=this.coplanarPoint(Xp).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tb=0,tl=class extends io{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tb++}),this.uuid=Zu(),this.name="",this.type="Material",this.blending=Ec,this.side=ga,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rm,this.blendDst=om,this.blendEquation=rl,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zn(0,0,0),this.blendAlpha=0,this.depthFunc=gc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nf,this.stencilZFail=Nf,this.stencilZPass=Nf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){bn(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){bn(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Zn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Vr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pn().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pn().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Lo=new ue,Yp=new ue,mf=new ue,gf=new ue,Jf=class{constructor(e=new ue,t=new ue(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Lo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Lo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Lo.copy(this.origin).addScaledVector(this.direction,t),Lo.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Yp.copy(e).add(t).multiplyScalar(.5),mf.copy(t).sub(e).normalize(),gf.copy(this.origin).sub(Yp);let r=e.distanceTo(t)*.5,o=-this.direction.dot(mf),l=gf.dot(this.direction),a=-gf.dot(mf),c=gf.lengthSq(),g=Math.abs(1-o*o),m,h,x,w;if(g>0)if(m=o*a-l,h=o*l-a,w=r*g,m>=0)if(h>=-w)if(h<=w){let A=1/g;m*=A,h*=A,x=m*(m+o*h+2*l)+h*(o*m+h+2*a)+c}else h=r,m=Math.max(0,-(o*h+l)),x=-m*m+h*(h+2*a)+c;else h=-r,m=Math.max(0,-(o*h+l)),x=-m*m+h*(h+2*a)+c;else h<=-w?(m=Math.max(0,-(-o*r+l)),h=m>0?-r:Math.min(Math.max(-r,-a),r),x=-m*m+h*(h+2*a)+c):h<=w?(m=0,h=Math.min(Math.max(-r,-a),r),x=h*(h+2*a)+c):(m=Math.max(0,-(o*r+l)),h=m>0?r:Math.min(Math.max(-r,-a),r),x=-m*m+h*(h+2*a)+c);else h=o>0?-r:r,m=Math.max(0,-(o*h+l)),x=-m*m+h*(h+2*a)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Yp).addScaledVector(mf,h),x}intersectSphere(e,t){if(e.radius<0)return null;Lo.subVectors(e.center,this.origin);let i=Lo.dot(this.direction),s=Lo.dot(Lo)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=i-o,a=i+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,l,a,c=1/this.direction.x,g=1/this.direction.y,m=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),g>=0?(r=(e.min.y-h.y)*g,o=(e.max.y-h.y)*g):(r=(e.max.y-h.y)*g,o=(e.min.y-h.y)*g),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),m>=0?(l=(e.min.z-h.z)*m,a=(e.max.z-h.z)*m):(l=(e.max.z-h.z)*m,a=(e.min.z-h.z)*m),i>a||l>s)||((l>i||i!==i)&&(i=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Lo)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,g=l.z,m=e.x-o.x,h=e.y-o.y,x=e.z-o.z,w=t.x-o.x,A=t.y-o.y,f=t.z-o.z,d=i.x-o.x,y=i.y-o.y,b=i.z-o.z,v=Math.abs(a),T=Math.abs(c),S=Math.abs(g),p,M,D,R,P,z,L,I,O,H,_,$;if(v>=T&&v>=S?(D=a,z=m,O=w,$=d,a>=0?(p=c,M=g,R=h,P=x,L=A,I=f,H=y,_=b):(p=g,M=c,R=x,P=h,L=f,I=A,H=b,_=y)):T>=S?(D=c,z=h,O=A,$=y,c>=0?(p=g,M=a,R=x,P=m,L=f,I=w,H=b,_=d):(p=a,M=g,R=m,P=x,L=w,I=f,H=d,_=b)):(D=g,z=x,O=f,$=b,g>=0?(p=a,M=c,R=m,P=h,L=w,I=A,H=d,_=y):(p=c,M=a,R=h,P=m,L=A,I=w,H=y,_=d)),D===0)return null;let k=p/D,F=M/D,J=1/D,K=R-k*z,q=P-F*z,G=L-k*O,ne=I-F*O,le=H-k*$,Ce=_-F*$,j=le*ne-Ce*G,qe=K*Ce-q*le,je=G*q-ne*K;if(s){if(j<0||qe<0||je<0)return null}else if((j<0||qe<0||je<0)&&(j>0||qe>0||je>0))return null;let et=j+qe+je;if(et===0)return null;let Ht=J*(j*z+qe*O+je*$);return(et>0?Ht<0:Ht>0)?null:this.at(Ht/et,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zf=class extends tl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.combine=am,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sx=new An,ja=new Jf,xf=new fa,rx=new ue,yf=new ue,vf=new ue,_f=new ue,ox=new ue,ax=new ue,lx=new ue,bf=new Pn,wf=new Pn,Sf=new Pn,$p=new mi,Mf=new mi,cx=new ue,Ef=new ue,vt=class extends Rr{constructor(e=new Ri,t=new Zf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],l=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){Mf.setScalar(0);for(let c=0,g=o.length;c<g;c++){let m=a[c];m!==0&&($p.fromBufferAttribute(o[c],t),l?Mf.addScaledVector($p,m):Mf.addScaledVector($p.sub(i),m))}i.add(Mf)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xf.copy(i.boundingSphere),xf.applyMatrix4(r),ja.copy(e.ray).recast(e.near),!(xf.containsPoint(ja.origin)===!1&&(ja.intersectSphere(xf,rx)===null||ja.origin.distanceToSquared(rx)>(e.far-e.near)**2))&&(sx.copy(r).invert(),ja.copy(e.ray).applyMatrix4(sx),!(i.boundingBox!==null&&ja.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ja)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,g=r.attributes.uv1,m=r.attributes.normal,h=r.groups,x=r.drawRange;if(l!==null)if(Array.isArray(o))for(let w=0,A=h.length;w<A;w++){let f=h[w],d=o[f.materialIndex],y=Math.max(f.start,x.start),b=Math.min(l.count,Math.min(f.start+f.count,x.start+x.count));for(let v=y,T=b;v<T;v+=3){let S=l.getX(v),p=l.getX(v+1),M=l.getX(v+2);s=Tf(this,d,e,i,c,g,m,S,p,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let w=Math.max(0,x.start),A=Math.min(l.count,x.start+x.count);for(let f=w,d=A;f<d;f+=3){let y=l.getX(f),b=l.getX(f+1),v=l.getX(f+2);s=Tf(this,o,e,i,c,g,m,y,b,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let w=0,A=h.length;w<A;w++){let f=h[w],d=o[f.materialIndex],y=Math.max(f.start,x.start),b=Math.min(a.count,Math.min(f.start+f.count,x.start+x.count));for(let v=y,T=b;v<T;v+=3){let S=v,p=v+1,M=v+2;s=Tf(this,d,e,i,c,g,m,S,p,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let w=Math.max(0,x.start),A=Math.min(a.count,x.start+x.count);for(let f=w,d=A;f<d;f+=3){let y=f,b=f+1,v=f+2;s=Tf(this,o,e,i,c,g,m,y,b,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Ab(n,e,t,i,s,r,o,l){let a;if(e.side===gs?a=i.intersectTriangle(o,r,s,!0,l):a=i.intersectTriangle(s,r,o,e.side===ga,l),a===null)return null;Ef.copy(l),Ef.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ef);return c<t.near||c>t.far?null:{distance:c,point:Ef.clone(),object:n}}function Tf(n,e,t,i,s,r,o,l,a,c){n.getVertexAttribute("position",l,yf),n.getVertexAttribute("position",a,vf),n.getVertexAttribute("position",c,_f);let g=Ab(n,e,t,i,yf,vf,_f,cx);if(g){let m=new ue;Au.getBarycoord(cx,yf,vf,_f,m),s&&(n.getVertexAttribute("uv",l,bf),n.getVertexAttribute("uv",a,wf),n.getVertexAttribute("uv",c,Sf),g.uv=new Pn().addScaledVector(bf,m.x).addScaledVector(wf,m.y).addScaledVector(Sf,m.z)),r&&(n.getVertexAttribute("uv1",l,bf),n.getVertexAttribute("uv1",a,wf),n.getVertexAttribute("uv1",c,Sf),g.uv1=new Pn().addScaledVector(bf,m.x).addScaledVector(wf,m.y).addScaledVector(Sf,m.z)),o&&(n.getVertexAttribute("normal",l,ox),n.getVertexAttribute("normal",a,ax),n.getVertexAttribute("normal",c,lx),g.normal=new ue().addScaledVector(ox,m.x).addScaledVector(ax,m.y).addScaledVector(lx,m.z),g.normal.dot(i.direction)>0&&g.normal.multiplyScalar(-1));let h={a:l,b:a,c,normal:new ue,materialIndex:0};Au.getNormal(yf,vf,_f,h.normal),g.face=h,g.barycoord=m}return g}var hr=class extends ks{constructor(e=null,t=1,i=1,s,r,o,l,a,c=gi,g=gi,m,h){super(null,o,l,a,c,g,s,r,m,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nl=class extends ti{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},uc=new An,ux=new An,Af=[],hx=new Cr,Rb=new An,_u=new vt,bu=new fa,qi=class extends vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Rb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,uc),hx.copy(e.boundingBox).applyMatrix4(uc),this.boundingBox.union(hx)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,uc),bu.copy(e.boundingSphere).applyMatrix4(uc),this.boundingSphere.union(bu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[o+l]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(_u.geometry=this.geometry,_u.material=this.material,_u.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bu.copy(this.boundingSphere),bu.applyMatrix4(i),e.ray.intersectsSphere(bu)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,uc),ux.multiplyMatrices(i,uc),_u.matrixWorld=ux,_u.raycast(e,Af);for(let o=0,l=Af.length;o<l;o++){let a=Af[o];a.instanceId=r,a.object=this,t.push(a)}Af.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new nl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new hr(new Float32Array(s*this.count),s,this.count,Ac,pr));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(i,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Qa=new fa,Cb=new Pn(.5,.5),Rf=new ue,il=class{constructor(e=new Vr,t=new Vr,i=new Vr,s=new Vr,r=new Vr,o=new Vr){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ar,i=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],c=r[3],g=r[4],m=r[5],h=r[6],x=r[7],w=r[8],A=r[9],f=r[10],d=r[11],y=r[12],b=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,x-g,d-w,T-y).normalize(),s[1].setComponents(c+o,x+g,d+w,T+y).normalize(),s[2].setComponents(c+l,x+m,d+A,T+b).normalize(),s[3].setComponents(c-l,x-m,d-A,T-b).normalize(),i)s[4].setComponents(a,h,f,v).normalize(),s[5].setComponents(c-a,x-h,d-f,T-v).normalize();else if(s[4].setComponents(c-a,x-h,d-f,T-v).normalize(),t===Ar)s[5].setComponents(c+a,x+h,d+f,T+v).normalize();else if(t===Mu)s[5].setComponents(a,h,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qa)}intersectsSprite(e){Qa.center.set(0,0,0);let t=Cb.distanceTo(e.center);return Qa.radius=.7071067811865476+t,Qa.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qa)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Rf.x=s.normal.x>0?e.max.x:e.min.x,Rf.y=s.normal.y>0?e.max.y:e.min.y,Rf.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Rf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fx=new An,Kf=class n{constructor(){this.coordinateSystem=Ar,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];fx.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new il),i[s].setFromProjectionMatrix(fx,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new il),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Iu=class extends ks{constructor(e=[],t=Fo,i,s,r,o,l,a,c,g){super(e,t,i,s,r,o,l,a,c,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Uo=class extends ks{constructor(e,t,i=Wr,s,r,o,l=gi,a=gi,c,g=no,m=1){if(g!==no&&g!==oo)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:m};super(h,s,r,o,l,a,g,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pu=class extends Uo{constructor(e,t=Wr,i=Fo,s,r,o=gi,l=gi,a,c=no){let g={width:e,height:e,depth:1},m=[g,g,g,g,g,g];super(e,e,t,i,s,r,o,l,a,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Lu=class extends ks{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bc=class n extends Ri{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],g=[],m=[],h=0,x=0;w("z","y","x",-1,-1,i,t,e,o,r,0),w("z","y","x",1,-1,i,t,-e,o,r,1),w("x","z","y",1,1,e,i,t,s,o,2),w("x","z","y",1,-1,e,i,-t,s,o,3),w("x","y","z",1,-1,e,t,i,s,r,4),w("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(a),this.setAttribute("position",new Vi(c,3)),this.setAttribute("normal",new Vi(g,3)),this.setAttribute("uv",new Vi(m,2));function w(A,f,d,y,b,v,T,S,p,M,D){let R=v/p,P=T/M,z=v/2,L=T/2,I=S/2,O=p+1,H=M+1,_=0,$=0,k=new ue;for(let F=0;F<H;F++){let J=F*P-L;for(let K=0;K<O;K++){let q=K*R-z;k[A]=q*y,k[f]=J*b,k[d]=I,c.push(k.x,k.y,k.z),k[A]=0,k[f]=0,k[d]=S>0?1:-1,g.push(k.x,k.y,k.z),m.push(K/p),m.push(1-F/M),_+=1}}for(let F=0;F<M;F++)for(let J=0;J<p;J++){let K=h+J+O*F,q=h+J+O*(F+1),G=h+(J+1)+O*(F+1),ne=h+(J+1)+O*F;a.push(K,q,ne),a.push(q,G,ne),$+=6}l.addGroup(x,$,D),x+=$,h+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Du=class n extends Ri{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],l=[],a=[],c=new ue,g=new Pn;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let m=0,h=3;m<=t;m++,h+=3){let x=i+m/t*s;c.x=e*Math.cos(x),c.y=e*Math.sin(x),o.push(c.x,c.y,c.z),l.push(0,0,1),g.x=(o[h]/e+1)/2,g.y=(o[h+1]/e+1)/2,a.push(g.x,g.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Vi(o,3)),this.setAttribute("normal",new Vi(l,3)),this.setAttribute("uv",new Vi(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var jf=class n extends Ri{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];l(s),c(i),g(),this.setAttribute("position",new Vi(r,3)),this.setAttribute("normal",new Vi(r.slice(),3)),this.setAttribute("uv",new Vi(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let b=new ue,v=new ue,T=new ue;for(let S=0;S<t.length;S+=3)x(t[S+0],b),x(t[S+1],v),x(t[S+2],T),a(b,v,T,y)}function a(y,b,v,T){let S=T+1,p=[];for(let M=0;M<=S;M++){p[M]=[];let D=y.clone().lerp(v,M/S),R=b.clone().lerp(v,M/S),P=S-M;for(let z=0;z<=P;z++)z===0&&M===S?p[M][z]=D:p[M][z]=D.clone().lerp(R,z/P)}for(let M=0;M<S;M++)for(let D=0;D<2*(S-M)-1;D++){let R=Math.floor(D/2);D%2===0?(h(p[M][R+1]),h(p[M+1][R]),h(p[M][R])):(h(p[M][R+1]),h(p[M+1][R+1]),h(p[M+1][R]))}}function c(y){let b=new ue;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(y),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function g(){let y=new ue;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let v=f(y)/2/Math.PI+.5,T=d(y)/Math.PI+.5;o.push(v,1-T)}w(),m()}function m(){for(let y=0;y<o.length;y+=6){let b=o[y+0],v=o[y+2],T=o[y+4],S=Math.max(b,v,T),p=Math.min(b,v,T);S>.9&&p<.1&&(b<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function x(y,b){let v=y*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function w(){let y=new ue,b=new ue,v=new ue,T=new ue,S=new Pn,p=new Pn,M=new Pn;for(let D=0,R=0;D<r.length;D+=9,R+=6){y.set(r[D+0],r[D+1],r[D+2]),b.set(r[D+3],r[D+4],r[D+5]),v.set(r[D+6],r[D+7],r[D+8]),S.set(o[R+0],o[R+1]),p.set(o[R+2],o[R+3]),M.set(o[R+4],o[R+5]),T.copy(y).add(b).add(v).divideScalar(3);let P=f(T);A(S,R+0,y,P),A(p,R+2,b,P),A(M,R+4,v,P)}}function A(y,b,v,T){T<0&&y.x===1&&(o[b]=y.x-1),v.x===0&&v.z===0&&(o[b]=T/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Nu=class n extends jf{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},bi=class n extends Ri{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(i),a=Math.floor(s),c=l+1,g=a+1,m=e/l,h=t/a,x=[],w=[],A=[],f=[];for(let d=0;d<g;d++){let y=d*h-o;for(let b=0;b<c;b++){let v=b*m-r;w.push(v,-y,0),A.push(0,0,1),f.push(b/l),f.push(1-d/a)}}for(let d=0;d<a;d++)for(let y=0;y<l;y++){let b=y+c*d,v=y+c*(d+1),T=y+1+c*(d+1),S=y+1+c*d;x.push(b,v,S),x.push(v,T,S)}this.setIndex(x),this.setAttribute("position",new Vi(w,3)),this.setAttribute("normal",new Vi(A,3)),this.setAttribute("uv",new Vi(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Uu=class n extends Ri{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let a=Math.min(o+l,Math.PI),c=0,g=[],m=new ue,h=new ue,x=[],w=[],A=[],f=[];for(let d=0;d<=i;d++){let y=[],b=d/i,v=o+b*l,T=e*Math.cos(v),S=Math.sqrt(e*e-T*T),p=0;d===0&&o===0?p=.5/t:d===i&&a===Math.PI&&(p=-.5/t);for(let M=0;M<=t;M++){let D=M/t,R=s+D*r;m.x=-S*Math.cos(R),m.y=T,m.z=S*Math.sin(R),w.push(m.x,m.y,m.z),h.copy(m).normalize(),A.push(h.x,h.y,h.z),f.push(D+p,1-b),y.push(c++)}g.push(y)}for(let d=0;d<i;d++)for(let y=0;y<t;y++){let b=g[d][y+1],v=g[d][y],T=g[d+1][y],S=g[d+1][y+1];(d!==0||o>0)&&x.push(b,v,S),(d!==i-1||a<Math.PI)&&x.push(v,T,S)}this.setIndex(x),this.setAttribute("position",new Vi(w,3)),this.setAttribute("normal",new Vi(A,3)),this.setAttribute("uv",new Vi(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ll(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(dx(s))s.isRenderTargetTexture?(bn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(dx(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Rs(n){let e={};for(let t=0;t<n.length;t++){let i=ll(n[t]);for(let s in i)e[s]=i[s]}return e}function dx(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ib(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Im(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wn.workingColorSpace}var Qx={clone:ll,merge:Rs},Pb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wi=class extends tl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pb,this.fragmentShader=Lb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ll(e.uniforms),this.uniformsGroups=Ib(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Zn().setHex(s.value);break;case"v2":this.uniforms[i].value=new Pn().fromArray(s.value);break;case"v3":this.uniforms[i].value=new ue().fromArray(s.value);break;case"v4":this.uniforms[i].value=new mi().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Mn().fromArray(s.value);break;case"m4":this.uniforms[i].value=new An().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qf=class extends Wi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ed=class extends tl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},td=class extends tl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Cf(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var da=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let a=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let l=i+o>>>1;e<t[l]?o=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nd=class extends da{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zp,endingEnd:Zp}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Kp:r=e,l=2*t-i;break;case jp:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(a===void 0)switch(this.getSettings_().endingEnd){case Kp:o=e,a=2*i-t;break;case jp:o=1,a=i+s[1]-s[0];break;default:o=e-1,a=t}let c=(i-t)*.5,g=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-i),this._offsetPrev=r*g,this._offsetNext=o*g}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,g=this._offsetPrev,m=this._offsetNext,h=this._weightPrev,x=this._weightNext,w=(i-t)/(s-t),A=w*w,f=A*w,d=-h*f+2*h*A-h*w,y=(1+h)*f+(-1.5-2*h)*A+(-.5+h)*w+1,b=(-1-x)*f+(1.5+x)*A+.5*w,v=x*f-x*A;for(let T=0;T!==l;++T)r[T]=d*o[g+T]+y*o[c+T]+b*o[a+T]+v*o[m+T];return r}},id=class extends da{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,g=(i-t)/(s-t),m=1-g;for(let h=0;h!==l;++h)r[h]=o[c+h]*m+o[a+h]*g;return r}},sd=class extends da{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},rd=class extends da{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,g=this.inTangents,m=this.outTangents;if(!g||!m){let w=(i-t)/(s-t),A=1-w;for(let f=0;f!==l;++f)r[f]=o[c+f]*A+o[a+f]*w;return r}let h=l*2,x=e-1;for(let w=0;w!==l;++w){let A=o[c+w],f=o[a+w],d=x*h+w*2,y=m[d],b=m[d+1],v=e*h+w*2,T=g[v],S=g[v+1],p=Nb(i,t,y,T,s);r[w]=ey(p,A,b,S,f)}return r}};function ey(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Db(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Nb(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let l=ey(r,e,t,i,s)-n;if(Math.abs(l)<1e-10)break;let a=Db(r,e,t,i,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var fr=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hc(t,this.TimeBufferType),this.values=hc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:hc(e.times,Array),values:hc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Cf(e.settings)&&(i.settings={inTangents:hc(e.settings.inTangents,Array),outTangents:hc(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new id(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case wu:t=this.InterpolantFactoryMethodDiscrete;break;case Gf:t=this.InterpolantFactoryMethodLinear;break;case Df:t=this.InterpolantFactoryMethodSmooth;break;case Jp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return bn("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wu;case this.InterpolantFactoryMethodLinear:return Gf;case this.InterpolantFactoryMethodSmooth:return Df;case this.InterpolantFactoryMethodBezier:return Jp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Cf(this.settings)&&(px(this.settings.inTangents,e),px(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Cf(this.settings)&&(mx(this.settings.inTangents,e),mx(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(yn("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(yn("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=i[l];if(typeof a=="number"&&isNaN(a)){yn("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){yn("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&ob(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){yn("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Df,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=e[l],g=e[l+1];if(c!==g&&(l!==1||c!==e[0]))if(s)a=!0;else{let m=l*i,h=m-i,x=m+i;for(let w=0;w!==i;++w){let A=t[m+w];if(A!==t[h+w]||A!==t[x+w]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let m=l*i,h=o*i;for(let x=0;x!==i;++x)t[h+x]=t[m+x]}++o}}if(r>0){e[o]=e[r];for(let l=r*i,a=o*i,c=0;c!==i;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Cf(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function px(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function mx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}fr.prototype.ValueTypeName="";fr.prototype.TimeBufferType=Float32Array;fr.prototype.ValueBufferType=Float32Array;fr.prototype.DefaultInterpolation=Gf;var pa=class extends fr{constructor(e,t,i){super(e,t,i)}};pa.prototype.ValueTypeName="bool";pa.prototype.ValueBufferType=Array;pa.prototype.DefaultInterpolation=wu;pa.prototype.InterpolantFactoryMethodLinear=void 0;pa.prototype.InterpolantFactoryMethodSmooth=void 0;var od=class extends fr{constructor(e,t,i,s){super(e,t,i,s)}};od.prototype.ValueTypeName="color";var ad=class extends fr{constructor(e,t,i,s){super(e,t,i,s)}};ad.prototype.ValueTypeName="number";var ld=class extends da{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(i-t)/(s-t),c=e*l;for(let g=c+l;c!==g;c+=4)Jn.slerpFlat(r,0,o,c-l,o,c,a);return r}},Fu=class extends fr{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ld(this.times,this.values,this.getValueSize(),e)}};Fu.prototype.ValueTypeName="quaternion";Fu.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends fr{constructor(e,t,i){super(e,t,i)}};ma.prototype.ValueTypeName="string";ma.prototype.ValueBufferType=Array;ma.prototype.DefaultInterpolation=wu;ma.prototype.InterpolantFactoryMethodLinear=void 0;ma.prototype.InterpolantFactoryMethodSmooth=void 0;var cd=class extends fr{constructor(e,t,i,s){super(e,t,i,s)}};cd.prototype.ValueTypeName="vector";var Uf={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(gx(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!gx(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function gx(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ud=class{constructor(e,t,i){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(g){l++,r===!1&&s.onStart!==void 0&&s.onStart(g,o,l),r=!0},this.itemEnd=function(g){o++,s.onProgress!==void 0&&s.onProgress(g,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(g){s.onError!==void 0&&s.onError(g)},this.resolveURL=function(g){return g=g.normalize("NFC"),a?a(g):g},this.setURLModifier=function(g){return a=g,this},this.addHandler=function(g,m){return c.push(g,m),this},this.removeHandler=function(g){let m=c.indexOf(g);return m!==-1&&c.splice(m,2),this},this.getHandler=function(g){for(let m=0,h=c.length;m<h;m+=2){let x=c[m],w=c[m+1];if(x.global&&(x.lastIndex=0),x.test(g))return w}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ty=new ud,wc=class{constructor(e){this.manager=e!==void 0?e:ty,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};wc.DEFAULT_MATERIAL_NAME="__DEFAULT";var fc=new WeakMap,hd=class extends wc{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Uf.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let m=fc.get(o);m===void 0&&(m=[],fc.set(o,m)),m.push({onLoad:t,onError:s})}return o}let l=xc("img");function a(){g(),t&&t(this);let m=fc.get(this)||[];for(let h=0;h<m.length;h++){let x=m[h];x.onLoad&&x.onLoad(this)}fc.delete(this),r.manager.itemEnd(e)}function c(m){g(),s&&s(m),Uf.remove(`image:${e}`);let h=fc.get(this)||[];for(let x=0;x<h.length;x++){let w=h[x];w.onError&&w.onError(m)}fc.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function g(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Uf.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var Ou=class extends wc{constructor(e){super(e)}load(e,t,i,s){let r=new ks,o=new hd(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var If=new ue,Pf=new Jn,Qr=new ue,ku=class extends Rr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new An,this.projectionMatrix=new An,this.projectionMatrixInverse=new An,this.coordinateSystem=Ar,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(If,Pf,Qr),Qr.x===1&&Qr.y===1&&Qr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(If,Pf,Qr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(If,Pf,Qr),Qr.x===1&&Qr.y===1&&Qr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(If,Pf,Qr.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ua=new ue,xx=new Pn,yx=new Pn,es=class extends ku{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qf*2*Math.atan(Math.tan(Tp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ua.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ua.x,ua.y).multiplyScalar(-e/ua.z),ua.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ua.x,ua.y).multiplyScalar(-e/ua.z)}getViewSize(e,t){return this.getViewBounds(e,xx,yx),t.subVectors(yx,xx)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tp*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*i/c,s*=o.width/a,i*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var fd=class extends ku{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=g*this.view.offsetY,a=l-g*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var zu=class extends Ri{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var dc=-90,pc=1,Sc=class extends Rr{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new es(dc,pc,e,t);s.layers=this.layers,this.add(s);let r=new es(dc,pc,e,t);r.layers=this.layers,this.add(r);let o=new es(dc,pc,e,t);o.layers=this.layers,this.add(o);let l=new es(dc,pc,e,t);l.layers=this.layers,this.add(l);let a=new es(dc,pc,e,t);a.layers=this.layers,this.add(a);let c=new es(dc,pc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,l,a]=t;for(let c of t)this.remove(c);if(e===Ar)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Mu)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,g]=this.children,m=e.getRenderTarget(),h=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;let A=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=A,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(m,h,x),e.xr.enabled=w,i.texture.needsPMREMUpdate=!0}},dd=class extends es{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Pm="\\[\\]\\.:\\/",Ub=new RegExp("["+Pm+"]","g"),Lm="[^"+Pm+"]",Fb="[^"+Pm.replace("\\.","")+"]",Ob=/((?:WC+[\/:])*)/.source.replace("WC",Lm),kb=/(WCOD+)?/.source.replace("WCOD",Fb),zb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lm),Bb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lm),Hb=new RegExp("^"+Ob+kb+zb+Bb+"$"),Vb=["material","materials","bones","map"],Lf=["__proto__","constructor","prototype"],Qp=class{constructor(e,t,i){let s=i||Ai.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ai=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ub,"")}static parseTrackName(e){let t=Hb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Vb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=i(l.children);if(a)return a}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){bn("PropertyBinding: No target node found for track: "+this.path+".");return}if(Lf.includes(i)||Lf.includes(t.objectIndex)||Lf.includes(s)||Lf.includes(r)){yn("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){yn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){yn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){yn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let g=0;g<e.length;g++)if(e[g].name===c){c=g;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){yn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){yn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){yn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){yn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;yn("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){yn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){yn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){yn("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ai.Composite=Qp;Ai.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ai.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ai.prototype.GetterByBindingType=[Ai.prototype._getValue_direct,Ai.prototype._getValue_array,Ai.prototype._getValue_arrayElement,Ai.prototype._getValue_toArray];Ai.prototype.SetterByBindingTypeAndVersioning=[[Ai.prototype._setValue_direct,Ai.prototype._setValue_direct_setNeedsUpdate,Ai.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ai.prototype._setValue_array,Ai.prototype._setValue_array_setNeedsUpdate,Ai.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ai.prototype._setValue_arrayElement,Ai.prototype._setValue_arrayElement_setNeedsUpdate,Ai.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ai.prototype._setValue_fromArray,Ai.prototype._setValue_fromArray_setNeedsUpdate,Ai.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dT=new Float32Array(1);var km=class km{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};km.prototype.isMatrix2=!0;var em=km;function Dm(n,e,t,i){let s=Wb(i);switch(t){case bm:return n*e;case Ac:return n*e/s.components*s.byteLength;case wd:return n*e/s.components*s.byteLength;case ya:return n*e*2/s.components*s.byteLength;case Sd:return n*e*2/s.components*s.byteLength;case wm:return n*e*3/s.components*s.byteLength;case zs:return n*e*4/s.components*s.byteLength;case Md:return n*e*4/s.components*s.byteLength;case Gu:case qu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xu:case Yu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Td:case Rd:return Math.max(n,16)*Math.max(e,8)/4;case Ed:case Ad:return Math.max(n,8)*Math.max(e,8)/2;case Cd:case Id:case Ld:case Dd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pd:case $u:case Nd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ud:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Od:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case kd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case zd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Bd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Hd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Wd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case qd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Xd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Yd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case $d:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Jd:case Zd:case Kd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jd:case Qd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ju:case e0:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wb(n){switch(n){case dr:case xm:return{byteLength:1,components:1};case Tc:case ym:case Gr:return{byteLength:2,components:1};case _d:case bd:return{byteLength:2,components:4};case Wr:case vd:case pr:return{byteLength:4,components:1};case vm:case _m:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?bn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Sy(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function qb(n){let e=new WeakMap;function t(a,c){let g=a.array,m=a.usage,h=g.byteLength,x=n.createBuffer();n.bindBuffer(c,x),n.bufferData(c,g,m),a.onUploadCallback();let w;if(g instanceof Float32Array)w=n.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)w=n.HALF_FLOAT;else if(g instanceof Uint16Array)w=n.UNSIGNED_SHORT;else if(g instanceof Int16Array)w=n.SHORT;else if(g instanceof Uint32Array)w=n.UNSIGNED_INT;else if(g instanceof Int32Array)w=n.INT;else if(g instanceof Int8Array)w=n.BYTE;else if(g instanceof Uint8Array)w=n.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)w=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:w,bytesPerElement:g.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,g){let m=c.array,h=c.updateRanges;if(n.bindBuffer(g,a),h.length===0)n.bufferSubData(g,0,m);else{h.sort(s);let x=0;for(let w=1;w<h.length;w++){let A=h[x],f=h[w];f.start<=A.start+A.count+1?A.count=Math.max(A.count,f.start+f.count-A.start):(++x,h[x]=f)}h.length=x+1;for(let w=0,A=h.length;w<A;w++){let f=h[w];n.bufferSubData(g,f.start*m.BYTES_PER_ELEMENT,m,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let m=e.get(a);(!m||m.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let g=e.get(a);if(g===void 0)e.set(a,t(a,c));else if(g.version<a.version){if(g.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(g.buffer,a,c),g.version=a.version}}return{get:r,remove:o,update:l}}var Xb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yb=`#ifdef USE_ALPHAHASH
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
#endif`,$b=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jb=`#ifdef USE_AOMAP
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
#endif`,Qb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e2=`#ifdef USE_BATCHING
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
#endif`,t2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r2=`#ifdef USE_IRIDESCENCE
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
#endif`,o2=`#ifdef USE_BUMPMAP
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
#endif`,a2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,f2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,d2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,p2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,m2=`#define PI 3.141592653589793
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
} // validated`,g2=`vec3 transformedNormal = objectNormal;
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
#endif`,x2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b2="gl_FragColor = linearToOutputTexel( gl_FragColor );",w2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S2=`#ifdef USE_ENVMAP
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
#endif`,M2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,E2=`#ifdef USE_ENVMAP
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
#endif`,T2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A2=`#ifdef USE_ENVMAP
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
#endif`,R2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L2=`#ifdef USE_GRADIENTMAP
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
}`,D2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,O2=`#ifdef USE_ANISOTROPY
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
#endif`,k2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V2=`PhysicalMaterial material;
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
#endif`,W2=`uniform sampler2D dfgLUT;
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
}`,G2=`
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
#endif`,q2=`#if defined( RE_IndirectDiffuse )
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
#endif`,X2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,j2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ew=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tw=`#if defined( USE_POINTS_UV )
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
#endif`,nw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rw=`#if defined( USE_MORPHCOLORS )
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
#endif`,ow=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aw=`#ifdef USE_MORPHTARGETS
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
#endif`,lw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pw=`#ifdef USE_NORMALMAP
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
#endif`,mw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_w=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ww=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ew=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Aw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Iw=`float getShadowMask() {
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
}`,Pw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lw=`#ifdef USE_SKINNING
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
#endif`,Dw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nw=`#ifdef USE_SKINNING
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
#endif`,Uw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ow=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zw=`#ifdef USE_TRANSMISSION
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
#endif`,Bw=`#ifdef USE_TRANSMISSION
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
#endif`,Hw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ww=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xw=`uniform sampler2D t2D;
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
}`,Yw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$w=`uniform float backgroundBlurriness;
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
}`,Jw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kw=`#include <common>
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
}`,jw=`#if DEPTH_PACKING == 3200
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
}`,Qw=`#define DISTANCE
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
}`,eS=`#define DISTANCE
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
}`,tS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iS=`uniform float scale;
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
}`,sS=`uniform vec3 diffuse;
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
}`,rS=`#include <common>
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
}`,oS=`uniform vec3 diffuse;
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
}`,aS=`#define LAMBERT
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
}`,lS=`#define LAMBERT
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
}`,cS=`#define MATCAP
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
}`,uS=`#define MATCAP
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
}`,hS=`#define NORMAL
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
}`,fS=`#define NORMAL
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
}`,dS=`#define PHONG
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
}`,pS=`#define PHONG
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
}`,mS=`#define STANDARD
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
}`,gS=`#define STANDARD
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
}`,xS=`#define TOON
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
}`,yS=`#define TOON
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
}`,vS=`uniform float size;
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
}`,_S=`uniform vec3 diffuse;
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
}`,bS=`#include <common>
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
}`,wS=`uniform vec3 color;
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
}`,SS=`uniform float rotation;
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
}`,MS=`uniform vec3 diffuse;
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
}`,Ln={alphahash_fragment:Xb,alphahash_pars_fragment:Yb,alphamap_fragment:$b,alphamap_pars_fragment:Jb,alphatest_fragment:Zb,alphatest_pars_fragment:Kb,aomap_fragment:jb,aomap_pars_fragment:Qb,batching_pars_vertex:e2,batching_vertex:t2,begin_vertex:n2,beginnormal_vertex:i2,bsdfs:s2,iridescence_fragment:r2,bumpmap_pars_fragment:o2,clipping_planes_fragment:a2,clipping_planes_pars_fragment:l2,clipping_planes_pars_vertex:c2,clipping_planes_vertex:u2,color_fragment:h2,color_pars_fragment:f2,color_pars_vertex:d2,color_vertex:p2,common:m2,defaultnormal_vertex:g2,displacementmap_pars_vertex:x2,displacementmap_vertex:y2,emissivemap_fragment:v2,emissivemap_pars_fragment:_2,colorspace_fragment:b2,colorspace_pars_fragment:w2,envmap_fragment:S2,envmap_common_pars_fragment:M2,envmap_pars_fragment:E2,envmap_pars_vertex:T2,envmap_physical_pars_fragment:O2,envmap_vertex:A2,fog_vertex:R2,fog_pars_vertex:C2,fog_fragment:I2,fog_pars_fragment:P2,gradientmap_pars_fragment:L2,lightmap_pars_fragment:D2,lights_lambert_fragment:N2,lights_lambert_pars_fragment:U2,lights_pars_begin:F2,lights_toon_fragment:k2,lights_toon_pars_fragment:z2,lights_phong_fragment:B2,lights_phong_pars_fragment:H2,lights_physical_fragment:V2,lights_physical_pars_fragment:W2,lights_fragment_begin:G2,lights_fragment_maps:q2,lights_fragment_end:X2,lightprobes_pars_fragment:Y2,logdepthbuf_fragment:$2,logdepthbuf_pars_fragment:J2,logdepthbuf_pars_vertex:Z2,logdepthbuf_vertex:K2,map_fragment:j2,map_pars_fragment:Q2,map_particle_fragment:ew,map_particle_pars_fragment:tw,metalnessmap_fragment:nw,metalnessmap_pars_fragment:iw,morphinstance_vertex:sw,morphcolor_vertex:rw,morphnormal_vertex:ow,morphtarget_pars_vertex:aw,morphtarget_vertex:lw,normal_fragment_begin:cw,normal_fragment_maps:uw,normal_pars_fragment:hw,normal_pars_vertex:fw,normal_vertex:dw,normalmap_pars_fragment:pw,clearcoat_normal_fragment_begin:mw,clearcoat_normal_fragment_maps:gw,clearcoat_pars_fragment:xw,iridescence_pars_fragment:yw,opaque_fragment:vw,packing:_w,premultiplied_alpha_fragment:bw,project_vertex:ww,dithering_fragment:Sw,dithering_pars_fragment:Mw,roughnessmap_fragment:Ew,roughnessmap_pars_fragment:Tw,shadowmap_pars_fragment:Aw,shadowmap_pars_vertex:Rw,shadowmap_vertex:Cw,shadowmask_pars_fragment:Iw,skinbase_vertex:Pw,skinning_pars_vertex:Lw,skinning_vertex:Dw,skinnormal_vertex:Nw,specularmap_fragment:Uw,specularmap_pars_fragment:Fw,tonemapping_fragment:Ow,tonemapping_pars_fragment:kw,transmission_fragment:zw,transmission_pars_fragment:Bw,uv_pars_fragment:Hw,uv_pars_vertex:Vw,uv_vertex:Ww,worldpos_vertex:Gw,background_vert:qw,background_frag:Xw,backgroundCube_vert:Yw,backgroundCube_frag:$w,cube_vert:Jw,cube_frag:Zw,depth_vert:Kw,depth_frag:jw,distance_vert:Qw,distance_frag:eS,equirect_vert:tS,equirect_frag:nS,linedashed_vert:iS,linedashed_frag:sS,meshbasic_vert:rS,meshbasic_frag:oS,meshlambert_vert:aS,meshlambert_frag:lS,meshmatcap_vert:cS,meshmatcap_frag:uS,meshnormal_vert:hS,meshnormal_frag:fS,meshphong_vert:dS,meshphong_frag:pS,meshphysical_vert:mS,meshphysical_frag:gS,meshtoon_vert:xS,meshtoon_frag:yS,points_vert:vS,points_frag:_S,shadow_vert:bS,shadow_frag:wS,sprite_vert:SS,sprite_frag:MS},Qu=class extends ms{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Iu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bc(5,5,5),r=new Wi({name:"CubemapFromEquirect",uniforms:ll(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gs,blending:sl});r.uniforms.tEquirect.value=t;let o=new vt(s,r),l=t.minFilter;return t.minFilter===Ir&&(t.minFilter=Ui),new Sc(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},s0=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Sc(1,10,null),this._boxMesh=new vt(new bc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Fo||e.mapping===xa?(this._cubemapMaterial===null&&(this._cubemapMaterial=iy(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ny(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iy(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ny(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function r0(n,e,t){return new Qu(n,{minFilter:Ir,generateMipmaps:e,type:Gr,colorSpace:el,depthBuffer:t})}function Cc(n,e,t){return new Wi({name:n,uniforms:e,vertexShader:Ln.cube_vert,fragmentShader:t,side:gs,blending:sl,depthTest:!1,depthWrite:!1})}function ny(n){return Cc(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function iy(n){return Cc(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ES=256,sy=256,TS=512,Hm=class{constructor(e){this._cubeMapGenerator=new s0(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(t0(6/r),16),ES),l=Math.min(2*o,sy),a=2/l,c=2/o,g=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=r0(o,!1,!1),i.texture.minFilter=Ui);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=AS());let h=this._blurMaterial.uniforms;return h.envMap.value=m.texture,h.falloff.value=-.5/(g*g),h.level.value=Math.log2(m.width/l),h.sourceSize.value=l,h.radius.value=o>16?Math.ceil(4*g/a):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Fo||e.mapping===xa?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(t0(s),sy),TS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=r0(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function AS(){return Cc("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Gt={common:{diffuse:{value:new Zn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mn},alphaMap:{value:null},alphaMapTransform:{value:new Mn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mn}},envmap:{envMap:{value:null},envMapRotation:{value:new Mn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mn},normalScale:{value:new Pn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zn(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Zn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mn},alphaTest:{value:0},uvTransform:{value:new Mn}},sprite:{diffuse:{value:new Zn(16777215)},opacity:{value:1},center:{value:new Pn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mn},alphaMap:{value:null},alphaMapTransform:{value:new Mn},alphaTest:{value:0}}},lo={basic:{uniforms:Rs([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:Ln.meshbasic_vert,fragmentShader:Ln.meshbasic_frag},lambert:{uniforms:Rs([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Zn(0)},envMapIntensity:{value:1}}]),vertexShader:Ln.meshlambert_vert,fragmentShader:Ln.meshlambert_frag},phong:{uniforms:Rs([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Zn(0)},specular:{value:new Zn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ln.meshphong_vert,fragmentShader:Ln.meshphong_frag},standard:{uniforms:Rs([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Zn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ln.meshphysical_vert,fragmentShader:Ln.meshphysical_frag},toon:{uniforms:Rs([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Zn(0)}}]),vertexShader:Ln.meshtoon_vert,fragmentShader:Ln.meshtoon_frag},matcap:{uniforms:Rs([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:Ln.meshmatcap_vert,fragmentShader:Ln.meshmatcap_frag},points:{uniforms:Rs([Gt.points,Gt.fog]),vertexShader:Ln.points_vert,fragmentShader:Ln.points_frag},dashed:{uniforms:Rs([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ln.linedashed_vert,fragmentShader:Ln.linedashed_frag},depth:{uniforms:Rs([Gt.common,Gt.displacementmap]),vertexShader:Ln.depth_vert,fragmentShader:Ln.depth_frag},normal:{uniforms:Rs([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:Ln.meshnormal_vert,fragmentShader:Ln.meshnormal_frag},sprite:{uniforms:Rs([Gt.sprite,Gt.fog]),vertexShader:Ln.sprite_vert,fragmentShader:Ln.sprite_frag},background:{uniforms:{uvTransform:{value:new Mn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ln.background_vert,fragmentShader:Ln.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mn}},vertexShader:Ln.backgroundCube_vert,fragmentShader:Ln.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ln.cube_vert,fragmentShader:Ln.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ln.equirect_vert,fragmentShader:Ln.equirect_frag},distance:{uniforms:Rs([Gt.common,Gt.displacementmap,{referencePosition:{value:new ue},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ln.distance_vert,fragmentShader:Ln.distance_frag},shadow:{uniforms:Rs([Gt.lights,Gt.fog,{color:{value:new Zn(0)},opacity:{value:1}}]),vertexShader:Ln.shadow_vert,fragmentShader:Ln.shadow_frag}};lo.physical={uniforms:Rs([lo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mn},clearcoatNormalScale:{value:new Pn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Mn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mn},sheen:{value:0},sheenColor:{value:new Zn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mn},transmissionSamplerSize:{value:new Pn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mn},attenuationDistance:{value:0},attenuationColor:{value:new Zn(0)},specularColor:{value:new Zn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mn},anisotropyVector:{value:new Pn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mn}}]),vertexShader:Ln.meshphysical_vert,fragmentShader:Ln.meshphysical_frag};var n0={r:0,b:0,g:0},RS=new An,My=new Mn;My.set(-1,0,0,0,1,0,0,0,1);function CS(n,e,t,i,s,r){let o=new Zn(0),l=s===!0?0:1,a,c,g=null,m=0,h=null,x=new WeakMap,w=null;function A(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let p=S.mapping;(p===Fo||p===xa||p===Vu||p===Wu)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=f(T):S=e.get(S)}return S}function f(T){let S=T.background,p=x.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},x.set(T,p));let M=T.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==M){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;w===null&&(w=new Hm(n)),p.renderTarget=w.fromTexture(S,M,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=M}return p.renderTarget.texture}function d(T){let S=!1,p=A(T);p===null?b(o,l):p&&p.isColor&&(b(p,1),S=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(T,S){let p=A(S);p&&p.isCubeTexture?(c===void 0&&(c=new vt(new bc(1,1,1),new Wi({name:"BackgroundCubeMaterial",uniforms:ll(lo.backgroundCube.uniforms),vertexShader:lo.backgroundCube.vertexShader,fragmentShader:lo.backgroundCube.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(RS.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(My),c.material.toneMapped=Wn.getTransfer(p.colorSpace)!==pi,(g!==p||m!==p.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,g=p,m=p.version,h=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(a===void 0&&(a=new vt(new bi(2,2),new Wi({name:"BackgroundMaterial",uniforms:ll(lo.background.uniforms),vertexShader:lo.background.vertexShader,fragmentShader:lo.background.fragmentShader,side:ga,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=p,a.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,a.material.toneMapped=Wn.getTransfer(p.colorSpace)!==pi,p.matrixAutoUpdate===!0&&p.updateMatrix(),a.material.uniforms.uvTransform.value.copy(p.matrix),(g!==p||m!==p.version||h!==n.toneMapping)&&(a.material.needsUpdate=!0,g=p,m=p.version,h=n.toneMapping),a.layers.enableAll(),T.unshift(a,a.geometry,a.material,0,0,null))}function b(T,S){T.getRGB(n0,Im(n)),t.buffers.color.setClear(n0.r,n0.g,n0.b,S,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),x=new WeakMap,w!==null&&(w.dispose(),w=null)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),l=S,b(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,b(o,l)},render:d,addToRenderList:y,dispose:v}}function IS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function l(P,z,L,I,O){let H=!1,_=m(P,I,L,z);r!==_&&(r=_,c(r.object)),H=x(P,I,L,O),H&&w(P,I,L,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,v(P,z,L,I),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function a(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function g(P){return n.deleteVertexArray(P)}function m(P,z,L,I){let O=I.wireframe===!0,H=i[z.id];H===void 0&&(H={},i[z.id]=H);let _=P.isInstancedMesh===!0?P.id:0,$=H[_];$===void 0&&($={},H[_]=$);let k=$[L.id];k===void 0&&(k={},$[L.id]=k);let F=k[O];return F===void 0&&(F=h(a()),k[O]=F),F}function h(P){let z=[],L=[],I=[];for(let O=0;O<t;O++)z[O]=0,L[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:L,attributeDivisors:I,object:P,attributes:{},index:null}}function x(P,z,L,I){let O=r.attributes,H=z.attributes,_=0,$=L.getAttributes();for(let k in $)if($[k].location>=0){let J=O[k],K=H[k];if(K===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),J===void 0||J.attribute!==K||K&&J.data!==K.data)return!0;_++}return r.attributesNum!==_||r.index!==I}function w(P,z,L,I){let O={},H=z.attributes,_=0,$=L.getAttributes();for(let k in $)if($[k].location>=0){let J=H[k];J===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));let K={};K.attribute=J,J&&J.data&&(K.data=J.data),O[k]=K,_++}r.attributes=O,r.attributesNum=_,r.index=I}function A(){let P=r.newAttributes;for(let z=0,L=P.length;z<L;z++)P[z]=0}function f(P){d(P,0)}function d(P,z){let L=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;L[P]=1,I[P]===0&&(n.enableVertexAttribArray(P),I[P]=1),O[P]!==z&&(n.vertexAttribDivisor(P,z),O[P]=z)}function y(){let P=r.newAttributes,z=r.enabledAttributes;for(let L=0,I=z.length;L<I;L++)z[L]!==P[L]&&(n.disableVertexAttribArray(L),z[L]=0)}function b(P,z,L,I,O,H,_){_===!0?n.vertexAttribIPointer(P,z,L,O,H):n.vertexAttribPointer(P,z,L,I,O,H)}function v(P,z,L,I){A();let O=I.attributes,H=L.getAttributes(),_=z.defaultAttributeValues;for(let $ in H){let k=H[$];if(k.location>=0){let F=O[$];if(F===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(F=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(F=P.instanceColor)),F!==void 0){let J=F.normalized,K=F.itemSize,q=e.get(F);if(q===void 0)continue;let G=q.buffer,ne=q.type,le=q.bytesPerElement,Ce=ne===n.INT||ne===n.UNSIGNED_INT||F.gpuType===vd;if(F.isInterleavedBufferAttribute){let j=F.data,qe=j.isInterleavedBuffer===!0?j.stride:j.itemSize,je=F.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let et=0;et<k.locationSize;et++)d(k.location+et,j.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let et=0;et<k.locationSize;et++)f(k.location+et);n.bindBuffer(n.ARRAY_BUFFER,G);for(let et=0;et<k.locationSize;et++)b(k.location+et,K/k.locationSize,ne,J,qe*le,(je+K/k.locationSize*et)*le,Ce)}else{if(F.isInstancedBufferAttribute){for(let j=0;j<k.locationSize;j++)d(k.location+j,F.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let j=0;j<k.locationSize;j++)f(k.location+j);n.bindBuffer(n.ARRAY_BUFFER,G);for(let j=0;j<k.locationSize;j++)b(k.location+j,K/k.locationSize,ne,J,K*le,K/k.locationSize*j*le,Ce)}}else if(_!==void 0){let J=_[$];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(k.location,J);break;case 3:n.vertexAttrib3fv(k.location,J);break;case 4:n.vertexAttrib4fv(k.location,J);break;default:n.vertexAttrib1fv(k.location,J)}}}}y()}function T(){D();for(let P in i){let z=i[P];for(let L in z){let I=z[L];for(let O in I){let H=I[O];for(let _ in H)g(H[_].object),delete H[_];delete I[O]}}delete i[P]}}function S(P){if(i[P.id]===void 0)return;let z=i[P.id];for(let L in z){let I=z[L];for(let O in I){let H=I[O];for(let _ in H)g(H[_].object),delete H[_];delete I[O]}}delete i[P.id]}function p(P){for(let z in i){let L=i[z];for(let I in L){let O=L[I];if(O[P.id]===void 0)continue;let H=O[P.id];for(let _ in H)g(H[_].object),delete H[_];delete O[P.id]}}}function M(P){for(let z in i){let L=i[z],I=P.isInstancedMesh===!0?P.id:0,O=L[I];if(O!==void 0){for(let H in O){let _=O[H];for(let $ in _)g(_[$].object),delete _[$];delete O[H]}delete L[I],Object.keys(L).length===0&&delete i[z]}}}function D(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:p,initAttributes:A,enableAttribute:f,disableUnusedAttributes:y}}function PS(n,e,t){let i;function s(a){i=a}function r(a,c){n.drawArrays(i,a,c),t.update(c,i,1)}function o(a,c,g){g!==0&&(n.drawArraysInstanced(i,a,c,g),t.update(c,i,g))}function l(a,c,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,c,0,g);let h=0;for(let x=0;x<g;x++)h+=c[x];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function LS(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==zs&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(p){let M=p===Gr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==dr&&p!==pr&&!M&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function a(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",g=a(c);g!==c&&(bn("WebGLRenderer:",c,"not supported, using",g,"instead."),c=g);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&bn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&bn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:x,maxVertexTextures:w,maxTextureSize:A,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,maxSamples:T,samples:S}}function DS(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Vr,l=new Mn,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){let x=m.length!==0||h||i!==0||s;return s=h,i=m.length,x},this.beginShadows=function(){r=!0,g(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,h){t=g(m,h,0)},this.setState=function(m,h,x){let w=m.clippingPlanes,A=m.clipIntersection,f=m.clipShadows,d=n.get(m);if(!s||w===null||w.length===0||r&&!f)r?g(null):c();else{let y=r?0:i,b=y*4,v=d.clippingState||null;a.value=v,v=g(w,h,b,x);for(let T=0;T!==b;++T)v[T]=t[T];d.clippingState=v,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=y}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function g(m,h,x,w){let A=m!==null?m.length:0,f=null;if(A!==0){if(f=a.value,w!==!0||f===null){let d=x+A*4,y=h.matrixWorldInverse;l.getNormalMatrix(y),(f===null||f.length<d)&&(f=new Float32Array(d));for(let b=0,v=x;b!==A;++b,v+=4)o.copy(m[b]).applyMatrix4(y,l),o.normal.toArray(f,v),f[v+3]=o.constant}a.value=f,a.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,f}}var ry=256,NS=3,US=20,Ey=256,Ty=16,FS=3,OS=new ue,kS=new Zn,o0=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new s0(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:l=OS}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);let m=a.autoClear,h=a.autoClearColor,x=a.autoClearDepth,w=a.autoClearStencil,A=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,A===null&&(e.background=a.getClearColor(kS));let f=new Sc(i,s,g);return f.position.copy(l),f.update(a,e),a.autoClear=m,a.autoClearColor=h,a.autoClearDepth=x,a.autoClearStencil=w,e.background=A,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ry,t0(e))}_fromTexture(e,t){e.mapping===Fo||e.mapping===xa?this._setSize(e.image.length===0?ry:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=r0(e,!1,!1),i=Math.log2(e)-NS;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=r0(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zS(),this._integrationMaterial=BS());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ty);for(let o=0;o<=i;o++){let l=n.lodToRoughness(o,i);if(o>i-FS)r.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=l>0?Math.log2(t)+.5*Math.log2(6/(Ey*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=HS());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function zS(){return Cc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ey}u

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
	`)}function BS(){return Cc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ty}},`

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
	`)}function HS(){return Cc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${US}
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
	`)}function VS(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,x=!1){return h==null?null:x?o(h):r(h)}function r(h){if(h&&h.isTexture){let x=h.mapping;if(x===Vu||x===Wu)if(e.has(h)){let w=e.get(h).texture;return l(w,h.mapping)}else{let w=h.image;if(w&&w.height>0){let A=new Qu(w.height);return A.fromEquirectangularTexture(n,h),e.set(h,A),h.addEventListener("dispose",c),l(A.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let x=h.mapping,w=x===Vu||x===Wu,A=x===Fo||x===xa;if(w||A){let f=t.get(h),d=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new o0(n)),f=w?i.fromEquirectangular(h,f):i.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{let y=h.image;return w&&y&&y.height>0||A&&y&&a(y)?(i===null&&(i=new o0(n)),f=w?i.fromEquirectangular(h):i.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",g),f.texture):null}}}return h}function l(h,x){return x===Vu?h.mapping=Fo:x===Wu&&(h.mapping=xa),h}function a(h){let x=0,w=6;for(let A=0;A<w;A++)h[A]!==void 0&&x++;return x===w}function c(h){let x=h.target;x.removeEventListener("dispose",c);let w=e.get(x);w!==void 0&&(e.delete(x),w.dispose())}function g(h){let x=h.target;x.removeEventListener("dispose",g);let w=t.get(x);w!==void 0&&(t.delete(x),w.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function WS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&to("WebGLRenderer: "+i+" extension not supported."),s}}}function GS(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(w=>delete s[w]);function l(w){a(w.target)}function a(w){w.index!==null&&e.remove(w.index);for(let f in w.attributes)e.remove(w.attributes[f]);w.removeEventListener("dispose",l),delete s[w.id],o.unregister(w);let A=r.get(w);A&&(e.remove(A),r.delete(w)),i.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0&&delete w._maxInstanceCount,t.memory.geometries--}function c(w,A){return s[A.id]!==void 0||(A.addEventListener("dispose",l),s[A.id]=new WeakRef(A),o.register(A,A.id,A),t.memory.geometries++),A}function g(w){let A=w.attributes;for(let f in A)e.update(A[f],n.ARRAY_BUFFER)}function m(w){let A=w.index,f=w.attributes.position,d=0;if(f===void 0)return;let y=A!==null?A.count:f.count-1,b=f.count>=65535?Cu:Ru,v=new b(Math.ceil(y/3)*6,1),T=v.array;if(A!==null){let p=A.array;d=A.version;for(let M=0,D=0;M<y;M+=3){let R=p[M+0],P=p[M+1],z=p[M+2];T[D++]=R,T[D++]=P,T[D++]=P,T[D++]=z,T[D++]=z,T[D++]=R}}else{d=f.version;for(let p=0,M=0;p<y;p+=3){let D=p+0,R=p+1,P=p+2;T[M++]=D,T[M++]=R,T[M++]=R,T[M++]=P,T[M++]=P,T[M++]=D}}v.version=d;let S=r.get(w);S&&e.remove(S),r.set(w,v)}function h(w){let A=r.get(w);if(A){let f=w.index;f!==null&&A.version<f.version&&m(w)}else m(w);return r.get(w)}function x(){for(let w in s){let A=s[w].deref();A!==void 0&&a(A)}}return{get:c,update:g,getWireframeAttribute:h,dispose:x}}function qS(n,e,t){let i;function s(m){i=m}let r,o;function l(m){r=m.type,o=m.bytesPerElement}function a(m,h){n.drawElements(i,h,r,m*o),t.update(h,i,1)}function c(m,h,x){x!==0&&(n.drawElementsInstanced(i,h,r,m*o,x),t.update(h,i,x))}function g(m,h,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,m,0,x);let A=0;for(let f=0;f<x;f++)A+=h[f];t.update(A,i,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=g}function XS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:yn("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function YS(n,e,t){let i=new WeakMap,s=new mi;function r(o,l,a){let c=o.morphTargetInfluences,g=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=g!==void 0?g.length:0,h=i.get(l);if(h===void 0||h.count!==m){let D=function(){p.dispose(),i.delete(l),l.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let x=l.morphAttributes.position!==void 0,w=l.morphAttributes.normal!==void 0,A=l.morphAttributes.color!==void 0,f=l.morphAttributes.position||[],d=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],b=0;x===!0&&(b=1),w===!0&&(b=2),A===!0&&(b=3);let v=l.attributes.position.count*b,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*T*4*m),p=new Eu(S,v,T,m);p.type=pr,p.needsUpdate=!0;let M=b*4;for(let R=0;R<m;R++){let P=f[R],z=d[R],L=y[R],I=v*T*4*R;for(let O=0;O<P.count;O++){let H=O*M;x===!0&&(s.fromBufferAttribute(P,O),S[I+H+0]=s.x,S[I+H+1]=s.y,S[I+H+2]=s.z,S[I+H+3]=0),w===!0&&(s.fromBufferAttribute(z,O),S[I+H+4]=s.x,S[I+H+5]=s.y,S[I+H+6]=s.z,S[I+H+7]=0),A===!0&&(s.fromBufferAttribute(L,O),S[I+H+8]=s.x,S[I+H+9]=s.y,S[I+H+10]=s.z,S[I+H+11]=L.itemSize===4?s.w:1)}}h={count:m,texture:p,size:new Pn(v,T)},i.set(l,h),l.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let x=0;for(let A=0;A<c.length;A++)x+=c[A];let w=l.morphTargetsRelative?1:1-x;a.getUniforms().setValue(n,"morphTargetBaseInfluence",w),a.getUniforms().setValue(n,"morphTargetInfluences",c)}a.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function $S(n,e,t,i,s){let r=new WeakMap;function o(c){let g=s.render.frame,m=c.geometry,h=e.get(c,m);if(r.get(h)!==g&&(e.update(h),r.set(h,g)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==g&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,g))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==g&&(x.update(),r.set(x,g))}return h}function l(){r=new WeakMap}function a(c){let g=c.target;g.removeEventListener("dispose",a),i.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:o,dispose:l}}var JS={[lm]:"LINEAR_TONE_MAPPING",[cm]:"REINHARD_TONE_MAPPING",[um]:"CINEON_TONE_MAPPING",[hm]:"ACES_FILMIC_TONE_MAPPING",[dm]:"AGX_TONE_MAPPING",[pm]:"NEUTRAL_TONE_MAPPING",[fm]:"CUSTOM_TONE_MAPPING"};function ZS(n,e,t,i,s,r){let o=new ms(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,g=new Ri;g.setAttribute("position",new Vi([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new Vi([0,2,0,0,2,0],2));let m=new Qf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new vt(g,m),x=new fd(-1,1,1,-1,0,1),w=null,A=null,f=!1,d,y=null,b=[],v=!1,T=performance.now();this.setSize=function(S,p){o.setSize(S,p),l!==null&&l.setSize(S,p),a!==null&&a.setSize(S,p);for(let M=0;M<b.length;M++){let D=b[M];D.setSize&&D.setSize(S,p)}},this.setEffects=function(S){b=S,v=b.length>0&&b[0].isRenderPass===!0;let p=o.width,M=o.height;b.length>0&&l===null&&(l=new ms(p,M,{type:Gr,depthBuffer:!1,stencilBuffer:!1}),a=new ms(p,M,{type:Gr,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&b.some(R=>R.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new Uo(p,M),r===!0&&(c.format=oo,c.type=ol)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let R=0;R<b.length;R++){let P=b[R];P.setSize&&P.setSize(p,M),D&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,p){if(f||S.toneMapping===ro&&b.length===0)return!1;if(y=p,p!==null){let M=p.width,D=p.height;(o.width!==M||o.height!==D)&&this.setSize(M,D)}return v===!1&&S.setRenderTarget(o),d=S.toneMapping,S.toneMapping=ro,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=d,f=!0;let p=performance.now(),M=(p-T)/1e3;T=p;let D=o,R=l;for(let P=0;P<b.length;P++){let z=b[P];z.enabled!==!1&&(z.render(S,R,D,M),z.needsSwap!==!1&&(D=R,R=R===l?a:l))}if(w!==S.outputColorSpace||A!==S.toneMapping){w=S.outputColorSpace,A=S.toneMapping,m.defines={},Wn.getTransfer(w)===pi&&(m.defines.SRGB_TRANSFER="");let P=JS[A];P&&(m.defines[P]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(y),S.render(h,x),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),g.dispose(),m.dispose()}}var Ay=new ks,Ry=new Uo(1,1),Cy=new Pu(1),Iy=new Eu,Py=new $f,Ly=new Iu,oy=[],ay=[],ly=new Float32Array(16),cy=new Float32Array(9),uy=new Float32Array(4);function Ic(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=oy[s];if(r===void 0&&(r=new Float32Array(s),oy[s]=r),e!==0){i.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,n[o].toArray(r,l)}return r}function ns(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function is(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function l0(n,e){let t=ay[e];t===void 0&&(t=new Int32Array(e),ay[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function KS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function jS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ns(t,e))return;n.uniform2fv(this.addr,e),is(t,e)}}function QS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ns(t,e))return;n.uniform3fv(this.addr,e),is(t,e)}}function eM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ns(t,e))return;n.uniform4fv(this.addr,e),is(t,e)}}function tM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ns(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),is(t,e)}else{if(ns(t,i))return;uy.set(i),n.uniformMatrix2fv(this.addr,!1,uy),is(t,i)}}function nM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ns(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),is(t,e)}else{if(ns(t,i))return;cy.set(i),n.uniformMatrix3fv(this.addr,!1,cy),is(t,i)}}function iM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ns(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),is(t,e)}else{if(ns(t,i))return;ly.set(i),n.uniformMatrix4fv(this.addr,!1,ly),is(t,i)}}function sM(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function rM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ns(t,e))return;n.uniform2iv(this.addr,e),is(t,e)}}function oM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ns(t,e))return;n.uniform3iv(this.addr,e),is(t,e)}}function aM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ns(t,e))return;n.uniform4iv(this.addr,e),is(t,e)}}function lM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ns(t,e))return;n.uniform2uiv(this.addr,e),is(t,e)}}function uM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ns(t,e))return;n.uniform3uiv(this.addr,e),is(t,e)}}function hM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ns(t,e))return;n.uniform4uiv(this.addr,e),is(t,e)}}function c0(n){return n.version===0&&(n.compareFunction=Tm,n.needsUpdate=!0),n}function fM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=c0(Ry):r=Ay,t.setTexture2D(e||r,s)}function dM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Py,s)}function pM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=c0(Cy):r=Ly,t.setTextureCube(e||r,s)}function mM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Iy,s)}function gM(n){switch(n){case 5126:return KS;case 35664:return jS;case 35665:return QS;case 35666:return eM;case 35674:return tM;case 35675:return nM;case 35676:return iM;case 5124:case 35670:return sM;case 35667:case 35671:return rM;case 35668:case 35672:return oM;case 35669:case 35673:return aM;case 5125:return lM;case 36294:return cM;case 36295:return uM;case 36296:return hM;case 35678:case 36198:case 36298:case 36306:case 35682:return fM;case 35679:case 36299:case 36307:return dM;case 35680:case 36300:case 36308:case 36293:return pM;case 36289:case 36303:case 36311:case 36292:return mM}}function xM(n,e){n.uniform1fv(this.addr,e)}function yM(n,e){let t=Ic(e,this.size,2);n.uniform2fv(this.addr,t)}function vM(n,e){let t=Ic(e,this.size,3);n.uniform3fv(this.addr,t)}function _M(n,e){let t=Ic(e,this.size,4);n.uniform4fv(this.addr,t)}function bM(n,e){let t=Ic(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function wM(n,e){let t=Ic(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function SM(n,e){let t=Ic(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function MM(n,e){n.uniform1iv(this.addr,e)}function EM(n,e){n.uniform2iv(this.addr,e)}function TM(n,e){n.uniform3iv(this.addr,e)}function AM(n,e){n.uniform4iv(this.addr,e)}function RM(n,e){n.uniform1uiv(this.addr,e)}function CM(n,e){n.uniform2uiv(this.addr,e)}function IM(n,e){n.uniform3uiv(this.addr,e)}function PM(n,e){n.uniform4uiv(this.addr,e)}function LM(n,e,t){let i=this.cache,s=e.length,r=l0(t,s);ns(i,r)||(n.uniform1iv(this.addr,r),is(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=c0(Ry):o=Ay;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function DM(n,e,t){let i=this.cache,s=e.length,r=l0(t,s);ns(i,r)||(n.uniform1iv(this.addr,r),is(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Py,r[o])}function NM(n,e,t){let i=this.cache,s=e.length,r=l0(t,s);ns(i,r)||(n.uniform1iv(this.addr,r),is(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=c0(Cy):o=Ly;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function UM(n,e,t){let i=this.cache,s=e.length,r=l0(t,s);ns(i,r)||(n.uniform1iv(this.addr,r),is(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Iy,r[o])}function FM(n){switch(n){case 5126:return xM;case 35664:return yM;case 35665:return vM;case 35666:return _M;case 35674:return bM;case 35675:return wM;case 35676:return SM;case 5124:case 35670:return MM;case 35667:case 35671:return EM;case 35668:case 35672:return TM;case 35669:case 35673:return AM;case 5125:return RM;case 36294:return CM;case 36295:return IM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return LM;case 35679:case 36299:case 36307:return DM;case 35680:case 36300:case 36308:case 36293:return NM;case 36289:case 36303:case 36311:case 36292:return UM}}var Vm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=gM(t.type)}},Wm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=FM(t.type)}},Gm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},zm=/(\w+)(\])?(\[|\.)?/g;function hy(n,e){n.seq.push(e),n.map[e.id]=e}function OM(n,e,t){let i=n.name,s=i.length;for(zm.lastIndex=0;;){let r=zm.exec(i),o=zm.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){hy(t,c===void 0?new Vm(l,n,e):new Wm(l,n,e));break}else{let m=t.map[l];m===void 0&&(m=new Gm(l),hy(t,m)),t=m}}}var Rc=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);OM(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=i[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function fy(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var kM=37297,zM=0;function BM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;i.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}var dy=new Mn;function HM(n){Wn._getMatrix(dy,Wn.workingColorSpace,n);let e=`mat3( ${dy.elements.map(t=>t.toFixed(4))} )`;switch(Wn.getTransfer(n)){case Su:return[e,"LinearTransferOETF"];case pi:return[e,"sRGBTransferOETF"];default:return bn("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function py(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+BM(n.getShaderSource(e),l)}else return r}function VM(n,e){let t=HM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var WM={[lm]:"Linear",[cm]:"Reinhard",[um]:"Cineon",[hm]:"ACESFilmic",[dm]:"AgX",[pm]:"Neutral",[fm]:"Custom"};function GM(n,e){let t=WM[e];return t===void 0?(bn("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var i0=new ue;function qM(){Wn.getLuminanceCoefficients(i0);let n=i0.x.toFixed(4),e=i0.y.toFixed(4),t=i0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ju).join(`
`)}function YM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $M(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:l}}return t}function ju(n){return n!==""}function my(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gy(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var JM=/^[ \t]*#include +<([\w\d./]+)>/gm;function qm(n){return n.replace(JM,ZM)}function ZM(n,e){let t=Ln[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qm(t)}var KM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xy(n){return n.replace(KM,jM)}function jM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yy(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var QM={[Bu]:"SHADOWMAP_TYPE_PCF",[Mc]:"SHADOWMAP_TYPE_VSM"};function eE(n){return QM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tE={[xa]:"ENVMAP_MODE_REFRACTION"};function nE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":tE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iE={[am]:"ENVMAP_BLENDING_MULTIPLY",[Fx]:"ENVMAP_BLENDING_MIX",[Ox]:"ENVMAP_BLENDING_ADD"};function sE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":iE[n.combine]||"ENVMAP_BLENDING_NONE"}function rE(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=eE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=nE(t),m=sE(t),h=XM(t),x=YM(r),w=s.createProgram(),A,f,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ju).join(`
`),A.length>0&&(A+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ju).join(`
`),f.length>0&&(f+=`
`)):(A=[yy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ju).join(`
`),f=[yy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+g:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ro?"#define TONE_MAPPING":"",t.toneMapping!==ro?Ln.tonemapping_pars_fragment:"",t.toneMapping!==ro?GM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ln.colorspace_pars_fragment,VM("linearToOutputTexel",t.outputColorSpace),qM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ju).join(`
`)),o=qm(o),o=my(o,t),o=gy(o,t),l=qm(l),l=my(l,t),l=gy(l,t),o=xy(o),l=xy(l),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,A=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,f=["#define varying in",t.glslVersion===Am?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Am?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=d+A+o,b=d+f+l,v=fy(s,s.VERTEX_SHADER,y),T=fy(s,s.FRAGMENT_SHADER,b);s.attachShader(w,v),s.attachShader(w,T),t.index0AttributeName!==void 0?s.bindAttribLocation(w,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function S(R){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(w)||"",z=s.getShaderInfoLog(v)||"",L=s.getShaderInfoLog(T)||"",I=P.trim(),O=z.trim(),H=L.trim(),_=!0,$=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(_=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,w,v,T);else{let k=py(s,v,"vertex"),F=py(s,T,"fragment");yn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+k+`
`+F)}else I!==""?bn("WebGLProgram: Program Info Log:",I):(O===""||H==="")&&($=!1);$&&(R.diagnostics={runnable:_,programLog:I,vertexShader:{log:O,prefix:A},fragmentShader:{log:H,prefix:f}})}s.deleteShader(v),s.deleteShader(T),p=new Rc(s,w),M=$M(s,w)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(w,kM)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zM++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=v,this.fragmentShader=T,this}var oE=0,Xm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ym(e),t.set(e,i)),i}},Ym=class{constructor(e){this.id=oE++,this.code=e,this.usedTimes=0}};function aE(n){return n===ya||n===$u||n===Ju}function lE(n,e,t,i,s,r){let o=new Tu,l=new Xm,a=new Set,c=[],g=new Map,m=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(p){return a.add(p),p===0?"uv":`uv${p}`}function w(p,M,D,R,P,z){let L=R.fog,I=P.geometry,O=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,_=e.get(p.envMap||O,H),$=h[p.type],k=i.precision;p.precision!==null&&(k=i.getMaxPrecision(p.precision),k!==p.precision&&bn("WebGLProgram.getParameters:",p.precision,"not supported, using",k,"instead."));let F=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,J=F!==void 0?F.length:0,K=0;I.morphAttributes.position!==void 0&&(K=1),I.morphAttributes.normal!==void 0&&(K=2),I.morphAttributes.color!==void 0&&(K=3);let q,G,ne,le;if($){let Et=lo[$];q=Et.vertexShader,G=Et.fragmentShader}else{q=p.vertexShader,G=p.fragmentShader;let Et=l.getVertexShaderStage(p),fn=l.getFragmentShaderStage(p);l.update(p,Et,fn),ne=Et.id,le=fn.id}let Ce=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),qe=P.isInstancedMesh===!0,je=P.isBatchedMesh===!0,et=!!p.map,Ht=!!p.matcap,re=!!_,Le=re&&_.isPMREMTexture===!0,$e=!!p.aoMap,Pe=!!p.lightMap,de=!!p.bumpMap&&p.wireframe===!1,fe=!!p.normalMap,Ve=!!p.displacementMap,_e=!!p.emissiveMap,ce=!!p.metalnessMap,De=!!p.roughnessMap,Je=p.anisotropy>0,B=p.clearcoat>0,it=p.diffuseRoughness>0,xt=p.dispersion>0,yt=p.retroreflectivity>0,ye=p.iridescence>0,ze=p.sheen>0,Me=p.transmission>0,u=Je&&!!p.anisotropyMap,U=B&&!!p.clearcoatMap,C=B&&!!p.clearcoatNormalMap,ee=B&&!!p.clearcoatRoughnessMap,Ie=it&&!!p.diffuseRoughnessMap,ge=ye&&!!p.iridescenceMap,Ne=ye&&!!p.iridescenceThicknessMap,Ue=ze&&!!p.sheenColorMap,me=ze&&!!p.sheenRoughnessMap,Ee=!!p.specularMap,ie=!!p.specularColorMap,at=!!p.specularIntensityMap,Z=Me&&!!p.transmissionMap,We=Me&&!!p.thicknessMap,rt=!!p.gradientMap,ct=!!p.alphaMap,wt=p.alphaTest>0,bt=!!p.alphaHash,en=!!p.extensions,tt=ro;p.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(tt=n.toneMapping);let nn=Le?_.isCompressedCubeTexture?_.image[0].mipmaps:_.mipmaps:null,Ut={shaderID:$,shaderType:p.type,shaderName:p.name,vertexShader:q,fragmentShader:G,defines:p.defines,customVertexShaderID:ne,customFragmentShaderID:le,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:k,batching:je,batchingColor:je&&P._colorsTexture!==null,instancing:qe,instancingColor:qe&&P.instanceColor!==null,instancingMorph:qe&&P.morphTexture!==null,outputColorSpace:Ce===null?n.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Wn.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:et,matcap:Ht,envMap:re,envMapMode:re&&_.mapping,envMapPMREM:Le,envMapMaxLod:Le?nn.length-1:null,envMapSize:Le?nn[0].width:null,aoMap:$e,lightMap:Pe,bumpMap:de,normalMap:fe,displacementMap:Ve,emissiveMap:_e,normalMapObjectSpace:fe&&p.normalMapType===Bx,normalMapTangentSpace:fe&&p.normalMapType===Sm,packedNormalMap:fe&&p.normalMapType===Sm&&aE(p.normalMap.format),metalnessMap:ce,roughnessMap:De,anisotropy:Je,anisotropyMap:u,clearcoat:B,clearcoatMap:U,clearcoatNormalMap:C,clearcoatRoughnessMap:ee,diffuseRoughness:it,diffuseRoughnessMap:Ie,dispersion:xt,retroreflection:yt,iridescence:ye,iridescenceMap:ge,iridescenceThicknessMap:Ne,sheen:ze,sheenColorMap:Ue,sheenRoughnessMap:me,specularMap:Ee,specularColorMap:ie,specularIntensityMap:at,transmission:Me,transmissionMap:Z,thicknessMap:We,gradientMap:rt,opaque:p.transparent===!1&&p.blending===Ec&&p.alphaToCoverage===!1,alphaMap:ct,alphaTest:wt,alphaHash:bt,combine:p.combine,mapUv:et&&x(p.map.channel),aoMapUv:$e&&x(p.aoMap.channel),lightMapUv:Pe&&x(p.lightMap.channel),bumpMapUv:de&&x(p.bumpMap.channel),normalMapUv:fe&&x(p.normalMap.channel),displacementMapUv:Ve&&x(p.displacementMap.channel),emissiveMapUv:_e&&x(p.emissiveMap.channel),metalnessMapUv:ce&&x(p.metalnessMap.channel),roughnessMapUv:De&&x(p.roughnessMap.channel),anisotropyMapUv:u&&x(p.anisotropyMap.channel),clearcoatMapUv:U&&x(p.clearcoatMap.channel),clearcoatNormalMapUv:C&&x(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&x(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ie&&x(p.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&x(p.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&x(p.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&x(p.sheenColorMap.channel),sheenRoughnessMapUv:me&&x(p.sheenRoughnessMap.channel),specularMapUv:Ee&&x(p.specularMap.channel),specularColorMapUv:ie&&x(p.specularColorMap.channel),specularIntensityMapUv:at&&x(p.specularIntensityMap.channel),transmissionMapUv:Z&&x(p.transmissionMap.channel),thicknessMapUv:We&&x(p.thicknessMap.channel),alphaMapUv:ct&&x(p.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(fe||Je),vertexNormals:!!I.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(et||ct),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||I.attributes.normal===void 0&&fe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:j,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:K,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:tt,decodeVideoTexture:et&&p.map.isVideoTexture===!0&&Wn.getTransfer(p.map.colorSpace)===pi,decodeVideoTextureEmissive:_e&&p.emissiveMap.isVideoTexture===!0&&Wn.getTransfer(p.emissiveMap.colorSpace)===pi,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===so,flipSided:p.side===gs,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:en&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(en&&p.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ut.vertexUv1s=a.has(1),Ut.vertexUv2s=a.has(2),Ut.vertexUv3s=a.has(3),a.clear(),Ut}function A(p){let M=[];if(p.shaderID?M.push(p.shaderID):(M.push(p.customVertexShaderID),M.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)M.push(D),M.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(f(M,p),d(M,p)),M.push(p.customProgramCacheKey),M.join()}function f(p,M){p.push(M.precision),p.push(M.outputColorSpace),p.push(M.envMapMode),p.push(M.envMapPMREM),p.push(M.envMapMaxLod),p.push(M.envMapSize),p.push(M.mapUv),p.push(M.alphaMapUv),p.push(M.lightMapUv),p.push(M.aoMapUv),p.push(M.bumpMapUv),p.push(M.normalMapUv),p.push(M.displacementMapUv),p.push(M.emissiveMapUv),p.push(M.metalnessMapUv),p.push(M.roughnessMapUv),p.push(M.anisotropyMapUv),p.push(M.clearcoatMapUv),p.push(M.clearcoatNormalMapUv),p.push(M.clearcoatRoughnessMapUv),p.push(M.diffuseRoughnessMapUv),p.push(M.iridescenceMapUv),p.push(M.iridescenceThicknessMapUv),p.push(M.sheenColorMapUv),p.push(M.sheenRoughnessMapUv),p.push(M.specularMapUv),p.push(M.specularColorMapUv),p.push(M.specularIntensityMapUv),p.push(M.transmissionMapUv),p.push(M.thicknessMapUv),p.push(M.combine),p.push(M.fogExp2),p.push(M.sizeAttenuation),p.push(M.morphTargetsCount),p.push(M.numSunLights),p.push(M.numDirLights),p.push(M.numPointLights),p.push(M.numSpotLights),p.push(M.numSpotLightMaps),p.push(M.numHemiLights),p.push(M.numRectAreaLights),p.push(M.numSunLightShadows),p.push(M.numDirLightShadows),p.push(M.numPointLightShadows),p.push(M.numSpotLightShadows),p.push(M.numSpotLightShadowsWithMaps),p.push(M.numLightProbeGrids),p.push(M.shadowMapType),p.push(M.toneMapping),p.push(M.numClippingPlanes),p.push(M.numClipIntersection),p.push(M.depthPacking)}function d(p,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function y(p){let M=h[p.type],D;if(M){let R=lo[M];D=Qx.clone(R.uniforms)}else D=p.uniforms;return D}function b(p,M){let D=g.get(M);return D!==void 0?++D.usedTimes:(D=new rE(n,M,p,s),c.push(D),g.set(M,D)),D}function v(p){if(--p.usedTimes===0){let M=c.indexOf(p);c[M]=c[c.length-1],c.pop(),g.delete(p.cacheKey),p.destroy()}}function T(p){l.remove(p)}function S(){l.dispose()}return{getParameters:w,getProgramCacheKey:A,getUniforms:y,acquireProgram:b,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:S}}function cE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function s(o,l,a){n.get(o)[l]=a}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function uE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function vy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function _y(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h){let x=0;return h.isInstancedMesh&&(x+=2),h.isSkinnedMesh&&(x+=1),x}function l(h,x,w,A,f,d){let y=n[e];return y===void 0?(y={id:h.id,object:h,geometry:x,material:w,materialVariant:o(h),groupOrder:A,renderOrder:h.renderOrder,z:f,group:d},n[e]=y):(y.id=h.id,y.object=h,y.geometry=x,y.material=w,y.materialVariant=o(h),y.groupOrder=A,y.renderOrder=h.renderOrder,y.z=f,y.group=d),e++,y}function a(h,x,w,A,f,d,y){y.reversedDepth===!0&&(f=-f);let b=l(h,x,w,A,f,d);w.transmission>0?i.push(b):w.transparent===!0?s.push(b):t.push(b)}function c(h,x,w,A,f,d){let y=l(h,x,w,A,f,d);w.transmission>0?i.unshift(y):w.transparent===!0?s.unshift(y):t.unshift(y)}function g(h,x){t.length>1&&t.sort(h||uE),i.length>1&&i.sort(x||vy),s.length>1&&s.sort(x||vy)}function m(){for(let h=e,x=n.length;h<x;h++){let w=n[h];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:m,sort:g}}function hE(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new _y,n.set(i,[o])):s>=r.length?(o=new _y,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function fE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ue,color:new Zn};break;case"SpotLight":t={position:new ue,direction:new ue,color:new Zn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ue,color:new Zn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ue,skyColor:new Zn,groundColor:new Zn};break;case"RectAreaLight":t={color:new Zn,position:new ue,halfWidth:new ue,halfHeight:new ue};break}return n[e.id]=t,t}}}function dE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pn};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pn};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pn,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var pE=0;function mE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function gE(n){let e=new fE,t=dE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ue,r=new An,o=new An;function l(c){let g=0,m=0,h=0,x=0,w=0,A=0,f=0,d=0,y=0,b=0,v=0,T=0,S=0,p=0,M=0,D=0;c.sort(mE);for(let P=0,z=c.length;P<z;P++){let L=c[P],I=L.color,O=L.intensity,H=L.distance,_=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ya?_=L.shadow.map.texture:_=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)g+=I.r*O,m+=I.g*O,h+=I.b*O;else if(L.isSunLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let k=L.shadow,F=t.get(L);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[w]=F,i.sunShadowMap[w]=_;let J=k.getViewportCount();for(let K=0;K<J;K++)i.sunShadowMatrix[A+K]=k.getMatrix(K),i.sunShadowCascade[A+K]=k._cascadeData[K];A+=J,w++}i.sun[x]=$,x++}else if(L.isDirectionalLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let k=L.shadow,F=t.get(L);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,i.directionalShadow[f]=F,i.directionalShadowMap[f]=_,i.directionalShadowMatrix[f]=L.shadow.matrix,T++}i.directional[f]=$,f++}else if(L.isSpotLight){let $=e.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(I).multiplyScalar(O),$.distance=H,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,i.spot[y]=$;let k=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,k.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[y]=k.matrix,L.castShadow){let F=t.get(L);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,i.spotShadow[y]=F,i.spotShadowMap[y]=_,p++}y++}else if(L.isRectAreaLight){let $=e.get(L);$.color.copy(I).multiplyScalar(O),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),i.rectArea[b]=$,b++}else if(L.isPointLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let k=L.shadow,F=t.get(L);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,F.shadowCameraNear=k.camera.near,F.shadowCameraFar=k.camera.far,i.pointShadow[d]=F,i.pointShadowMap[d]=_,i.pointShadowMatrix[d]=L.shadow.matrix,S++}i.point[d]=$,d++}else if(L.isHemisphereLight){let $=e.get(L);$.skyColor.copy(L.color).multiplyScalar(O),$.groundColor.copy(L.groundColor).multiplyScalar(O),i.hemi[v]=$,v++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Gt.LTC_FLOAT_1,i.rectAreaLTC2=Gt.LTC_FLOAT_2):(i.rectAreaLTC1=Gt.LTC_HALF_1,i.rectAreaLTC2=Gt.LTC_HALF_2)),i.ambient[0]=g,i.ambient[1]=m,i.ambient[2]=h;let R=i.hash;(R.sunLength!==x||R.directionalLength!==f||R.pointLength!==d||R.spotLength!==y||R.rectAreaLength!==b||R.hemiLength!==v||R.numSunShadows!==w||R.numDirectionalShadows!==T||R.numPointShadows!==S||R.numSpotShadows!==p||R.numSpotMaps!==M)&&(i.sun.length=x,i.directional.length=f,i.spot.length=y,i.rectArea.length=b,i.point.length=d,i.hemi.length=v,i.sunShadow.length=w,i.sunShadowMap.length=w,i.sunShadowMatrix.length=A,i.sunShadowCascade.length=A,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+M-D,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=D,R.sunLength=x,R.directionalLength=f,R.pointLength=d,R.spotLength=y,R.rectAreaLength=b,R.hemiLength=v,R.numSunShadows=w,R.numDirectionalShadows=T,R.numPointShadows=S,R.numSpotShadows=p,R.numSpotMaps=M,i.version=pE++)}function a(c,g){let m=0,h=0,x=0,w=0,A=0,f=0,d=g.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let v=c[y];if(v.isSunLight){let T=i.sun[m];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(d),m++}else if(v.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),h++}else if(v.isSpotLight){let T=i.spot[w];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),w++}else if(v.isRectAreaLight){let T=i.rectArea[A];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(d),o.identity(),r.copy(v.matrixWorld),r.premultiply(d),o.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),A++}else if(v.isPointLight){let T=i.point[x];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(d),x++}else if(v.isHemisphereLight){let T=i.hemi[f];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(d),f++}}}return{setup:l,setupView:a,state:i}}function by(n){let e=new gE(n),t=[],i=[],s=[];function r(m){g.camera=m,t.length=0,i.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):t.push(m)}function l(m){i.push(m)}function a(){e.setup(t),s.sort((m,h)=>m.priority-h.priority||m.id-h.id)}function c(m){e.setupView(t,m)}let g={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:g,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function xE(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new by(n),e.set(s,[l])):r>=o.length?(l=new by(n),o.push(l)):l=o[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var yE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vE=`uniform sampler2D shadow_pass;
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
}`,_E=[new ue(1,0,0),new ue(-1,0,0),new ue(0,1,0),new ue(0,-1,0),new ue(0,0,1),new ue(0,0,-1)],bE=[new ue(0,-1,0),new ue(0,-1,0),new ue(0,0,1),new ue(0,0,-1),new ue(0,-1,0),new ue(0,-1,0)],wy=new An,Ku=new ue,Bm=new ue;function wE(n,e,t){let i=new il,s=new Pn,r=new Pn,o=new mi,l=new ed,a=new td,c={},g=t.maxTextureSize,m={[ga]:gs,[gs]:ga,[so]:so},h=new Wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pn},radius:{value:4}},vertexShader:yE,fragmentShader:vE}),x=h.clone();x.defines.HORIZONTAL_PASS=1;let w=new Ri;w.setAttribute("position",new ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new vt(w,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bu;let d=this.type;this.render=function(S,p,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===bx&&(bn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bu);let D=n.getRenderTarget(),R=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),z=n.state;z.setBlending(sl),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let L=d!==this.type;L&&p.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=S.length;I<O;I++){let H=S[I],_=H.shadow;if(_===void 0){bn("WebGLShadowMap:",H,"has no shadow.");continue}if(_.autoUpdate===!1&&_.needsUpdate===!1)continue;s.copy(_.mapSize);let $=_.getFrameExtents();s.multiply($),r.copy(_.mapSize),(s.x>g||s.y>g)&&(s.x>g&&(r.x=Math.floor(g/$.x),s.x=r.x*$.x,_.mapSize.x=r.x),s.y>g&&(r.y=Math.floor(g/$.y),s.y=r.y*$.y,_.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(_.camera._reversedDepth=k,_.map===null||L===!0){if(_.map!==null&&(_.map.depthTexture!==null&&(_.map.depthTexture.dispose(),_.map.depthTexture=null),_.map.dispose()),this.type===Mc){if(H.isPointLight){bn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}_.map=new ms(s.x,s.y,{format:ya,type:Gr,minFilter:Ui,magFilter:Ui,generateMipmaps:!1}),_.map.texture.name=H.name+".shadowMap",_.map.depthTexture=new Uo(s.x,s.y,pr),_.map.depthTexture.name=H.name+".shadowMapDepth",_.map.depthTexture.format=no,_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=gi,_.map.depthTexture.magFilter=gi}else H.isPointLight?(_.map=new Qu(s.x),_.map.depthTexture=new Pu(s.x,Wr)):(_.map=new ms(s.x,s.y),_.map.depthTexture=new Uo(s.x,s.y,Wr)),_.map.depthTexture.name=H.name+".shadowMap",_.map.depthTexture.format=no,this.type===Bu?(_.map.depthTexture.compareFunction=k?Em:Mm,_.map.depthTexture.minFilter=Ui,_.map.depthTexture.magFilter=Ui):(_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=gi,_.map.depthTexture.magFilter=gi);_.camera.updateProjectionMatrix()}_.map.isWebGLCubeRenderTarget!==!0&&(_.map.width!==s.x||_.map.height!==s.y)&&_.map.setSize(s.x,s.y);let F=_.map.isWebGLCubeRenderTarget?6:_.getViewportCount();H.isPointLight!==!0&&_.updateMatrices(H,M);let J=(_.camera.layers.mask&4294967294)!==0?_.camera.layers:M.layers;for(let K=0;K<F;K++){let q=_.getCamera(K);if(H.isPointLight){let G=_.camera,ne=_.matrix,le=H.distance||G.far;le!==G.far&&(G.far=le,G.updateProjectionMatrix()),Ku.setFromMatrixPosition(H.matrixWorld),G.position.copy(Ku),Bm.copy(G.position),Bm.add(_E[K]),G.up.copy(bE[K]),G.lookAt(Bm),G.updateMatrixWorld(),ne.makeTranslation(-Ku.x,-Ku.y,-Ku.z),wy.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),_._frustum.setFromProjectionMatrix(wy,G.coordinateSystem,G.reversedDepth)}if(_.map.isWebGLCubeRenderTarget)n.setRenderTarget(_.map,K),n.clear();else{K===0&&(n.setRenderTarget(_.map),n.clear());let G=_.getViewport(K);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),z.viewport(o)}i=_.getFrustum(K),v(p,M,q,H,J,this.type)}_.isPointLightShadow!==!0&&this.type===Mc&&y(_,M),_.needsUpdate=!1}d=this.type,f.needsUpdate=!1,n.setRenderTarget(D,R,P)};function y(S,p){let M=e.update(A);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,x.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,x.needsUpdate=!0),S.mapPass===null?S.mapPass=new ms(s.x,s.y,{format:ya,type:Gr}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(p,null,M,h,A,null),x.uniforms.shadow_pass.value=S.mapPass.texture,x.uniforms.resolution.value.set(S.map.width,S.map.height),x.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(p,null,M,x,A,null)}function b(S,p,M,D){let R=null,P=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)R=P;else if(R=M.isPointLight===!0?a:l,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let z=R.uuid,L=p.uuid,I=c[z];I===void 0&&(I={},c[z]=I);let O=I[L];O===void 0&&(O=R.clone(),I[L]=O,p.addEventListener("dispose",T)),R=O}if(R.visible=p.visible,R.wireframe=p.wireframe,D===Mc?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:m[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=n.properties.get(R);z.light=M}return R}function v(S,p,M,D,R,P){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===Mc)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let I=e.update(S),O=S.material;if(Array.isArray(O)){let H=I.groups;for(let _=0,$=H.length;_<$;_++){let k=H[_],F=O[k.materialIndex];if(F&&F.visible){let J=b(S,F,D,P);S.onBeforeShadow(n,S,p,M,I,J,k),n.renderBufferDirect(M,null,I,J,S,k),S.onAfterShadow(n,S,p,M,I,J,k)}}}else if(O.visible){let H=b(S,O,D,P);S.onBeforeShadow(n,S,p,M,I,H,null),n.renderBufferDirect(M,null,I,H,S,null),S.onAfterShadow(n,S,p,M,I,H,null)}}let L=S.children;for(let I=0,O=L.length;I<O;I++)v(L[I],p,M,D,R,P)}function T(S){S.target.removeEventListener("dispose",T);for(let M in c){let D=c[M],R=S.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function SE(n,e){function t(){let Z=!1,We=new mi,rt=null,ct=new mi(0,0,0,0);return{setMask:function(wt){rt!==wt&&!Z&&(n.colorMask(wt,wt,wt,wt),rt=wt)},setLocked:function(wt){Z=wt},setClear:function(wt,bt,en,tt,nn){nn===!0&&(wt*=tt,bt*=tt,en*=tt),We.set(wt,bt,en,tt),ct.equals(We)===!1&&(n.clearColor(wt,bt,en,tt),ct.copy(We))},reset:function(){Z=!1,rt=null,ct.set(-1,0,0,0)}}}function i(){let Z=!1,We=!1,rt=null,ct=null,wt=null;return{setReversed:function(bt){if(We!==bt){let en=e.get("EXT_clip_control");bt?en.clipControlEXT(en.LOWER_LEFT_EXT,en.ZERO_TO_ONE_EXT):en.clipControlEXT(en.LOWER_LEFT_EXT,en.NEGATIVE_ONE_TO_ONE_EXT),We=bt;let tt=wt;wt=null,this.setClear(tt)}},getReversed:function(){return We},setTest:function(bt){bt?j(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(bt){rt!==bt&&!Z&&(n.depthMask(bt),rt=bt)},setFunc:function(bt){if(We&&(bt=Kx[bt]),ct!==bt){switch(bt){case Ff:n.depthFunc(n.NEVER);break;case Of:n.depthFunc(n.ALWAYS);break;case kf:n.depthFunc(n.LESS);break;case gc:n.depthFunc(n.LEQUAL);break;case zf:n.depthFunc(n.EQUAL);break;case Bf:n.depthFunc(n.GEQUAL);break;case Hf:n.depthFunc(n.GREATER);break;case Vf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=bt}},setLocked:function(bt){Z=bt},setClear:function(bt){wt!==bt&&(wt=bt,We&&(bt=1-bt),n.clearDepth(bt))},reset:function(){Z=!1,rt=null,ct=null,wt=null,We=!1}}}function s(){let Z=!1,We=null,rt=null,ct=null,wt=null,bt=null,en=null,tt=null,nn=null;return{setTest:function(Ut){Z||(Ut?j(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(Ut){We!==Ut&&!Z&&(n.stencilMask(Ut),We=Ut)},setFunc:function(Ut,Et,fn){(rt!==Ut||ct!==Et||wt!==fn)&&(n.stencilFunc(Ut,Et,fn),rt=Ut,ct=Et,wt=fn)},setOp:function(Ut,Et,fn){(bt!==Ut||en!==Et||tt!==fn)&&(n.stencilOp(Ut,Et,fn),bt=Ut,en=Et,tt=fn)},setLocked:function(Ut){Z=Ut},setClear:function(Ut){nn!==Ut&&(n.clearStencil(Ut),nn=Ut)},reset:function(){Z=!1,We=null,rt=null,ct=null,wt=null,bt=null,en=null,tt=null,nn=null}}}let r=new t,o=new i,l=new s,a={},c=new WeakMap,g={},m={},h={},x=new WeakMap,w=[],A=null,f=!1,d=null,y=null,b=null,v=null,T=null,S=null,p=null,M=new Zn(0,0,0),D=0,R=!1,P=null,z=null,L=null,I=null,O=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),_=!1,$=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(k)[1]),_=$>=1):k.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),_=$>=2);let F=null,J={},K=n.getParameter(n.SCISSOR_BOX),q=n.getParameter(n.VIEWPORT),G=new mi().fromArray(K),ne=new mi().fromArray(q);function le(Z,We,rt,ct){let wt=new Uint8Array(4),bt=n.createTexture();n.bindTexture(Z,bt),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let en=0;en<rt;en++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(We,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,wt):n.texImage2D(We+en,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,wt);return bt}let Ce={};Ce[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),Ce[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ce[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),j(n.DEPTH_TEST),o.setFunc(gc),fe(!1),Ve(tm),j(n.CULL_FACE),Pe(sl);function j(Z){g[Z]!==!0&&(n.enable(Z),g[Z]=!0)}function qe(Z){g[Z]!==!1&&(n.disable(Z),g[Z]=!1)}function je(Z,We){return Z===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===We&&h[n.READ_FRAMEBUFFER]===We?!1:(n.bindFramebuffer(n.FRAMEBUFFER,We),h[n.DRAW_FRAMEBUFFER]=We,h[n.READ_FRAMEBUFFER]=We,!0):h[Z]===We?!1:(n.bindFramebuffer(Z,We),h[Z]=We,!0)}function et(Z){return Z===n.FRAMEBUFFER&&(Z=n.DRAW_FRAMEBUFFER),h[Z]||null}function Ht(Z,We){let rt=w,ct=!1;if(Z){rt=x.get(We),rt===void 0&&(rt=[],x.set(We,rt));let wt=Z.textures;if(rt.length!==wt.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,en=wt.length;bt<en;bt++)rt[bt]=n.COLOR_ATTACHMENT0+bt;rt.length=wt.length,ct=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,ct=!0);ct&&n.drawBuffers(rt)}function re(Z){return A!==Z?(n.useProgram(Z),A=Z,!0):!1}let Le={[rl]:n.FUNC_ADD,[wx]:n.FUNC_SUBTRACT,[Sx]:n.FUNC_REVERSE_SUBTRACT};Le[Mx]=n.MIN,Le[Ex]=n.MAX;let $e={[Hu]:n.ZERO,[gd]:n.ONE,[xd]:n.SRC_COLOR,[rm]:n.SRC_ALPHA,[Px]:n.SRC_ALPHA_SATURATE,[Cx]:n.DST_COLOR,[Ax]:n.DST_ALPHA,[Tx]:n.ONE_MINUS_SRC_COLOR,[om]:n.ONE_MINUS_SRC_ALPHA,[Ix]:n.ONE_MINUS_DST_COLOR,[Rx]:n.ONE_MINUS_DST_ALPHA,[Lx]:n.CONSTANT_COLOR,[Dx]:n.ONE_MINUS_CONSTANT_COLOR,[Nx]:n.CONSTANT_ALPHA,[Ux]:n.ONE_MINUS_CONSTANT_ALPHA};function Pe(Z,We,rt,ct,wt,bt,en,tt,nn,Ut){if(Z===sl){f===!0&&(qe(n.BLEND),f=!1);return}if(f===!1&&(j(n.BLEND),f=!0),Z!==md){if(Z!==d||Ut!==R){if((y!==rl||T!==rl)&&(n.blendEquation(n.FUNC_ADD),y=rl,T=rl),Ut)switch(Z){case Ec:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nm:n.blendFunc(n.ONE,n.ONE);break;case im:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:yn("WebGLState: Invalid blending: ",Z);break}else switch(Z){case Ec:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nm:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case im:yn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sm:yn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yn("WebGLState: Invalid blending: ",Z);break}b=null,v=null,S=null,p=null,M.set(0,0,0),D=0,d=Z,R=Ut}return}wt=wt||We,bt=bt||rt,en=en||ct,(We!==y||wt!==T)&&(n.blendEquationSeparate(Le[We],Le[wt]),y=We,T=wt),(rt!==b||ct!==v||bt!==S||en!==p)&&(n.blendFuncSeparate($e[rt],$e[ct],$e[bt],$e[en]),b=rt,v=ct,S=bt,p=en),(tt.equals(M)===!1||nn!==D)&&(n.blendColor(tt.r,tt.g,tt.b,nn),M.copy(tt),D=nn),d=Z,R=!1}function de(Z,We){Z.side===so?qe(n.CULL_FACE):j(n.CULL_FACE);let rt=Z.side===gs;We&&(rt=!rt),fe(rt),Z.blending===Ec&&Z.transparent===!1?Pe(sl):Pe(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let ct=Z.stencilWrite;l.setTest(ct),ct&&(l.setMask(Z.stencilWriteMask),l.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),l.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),ce(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function fe(Z){P!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),P=Z)}function Ve(Z){Z!==vx?(j(n.CULL_FACE),Z!==z&&(Z===tm?n.cullFace(n.BACK):Z===_x?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),z=Z}function _e(Z){Z!==L&&(_&&n.lineWidth(Z),L=Z)}function ce(Z,We,rt){Z?(j(n.POLYGON_OFFSET_FILL),(I!==We||O!==rt)&&(I=We,O=rt,o.getReversed()&&(We=-We,rt=-rt),n.polygonOffset(We,rt))):qe(n.POLYGON_OFFSET_FILL)}function De(Z){Z?j(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function Je(Z){Z===void 0&&(Z=n.TEXTURE0+H-1),F!==Z&&(n.activeTexture(Z),F=Z)}function B(Z,We,rt){rt===void 0&&(F===null?rt=n.TEXTURE0+H-1:rt=F);let ct=J[rt];ct===void 0&&(ct={type:void 0,texture:void 0},J[rt]=ct),(ct.type!==Z||ct.texture!==We)&&(F!==rt&&(n.activeTexture(rt),F=rt),n.bindTexture(Z,We||Ce[Z]),ct.type=Z,ct.texture=We)}function it(){let Z=J[F];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function xt(){try{n.compressedTexImage2D(...arguments)}catch(Z){yn("WebGLState:",Z)}}function yt(){try{n.compressedTexImage3D(...arguments)}catch(Z){yn("WebGLState:",Z)}}function ye(){try{n.texSubImage2D(...arguments)}catch(Z){yn("WebGLState:",Z)}}function ze(){try{n.texSubImage3D(...arguments)}catch(Z){yn("WebGLState:",Z)}}function Me(){try{n.compressedTexSubImage2D(...arguments)}catch(Z){yn("WebGLState:",Z)}}function u(){try{n.compressedTexSubImage3D(...arguments)}catch(Z){yn("WebGLState:",Z)}}function U(){try{n.texStorage2D(...arguments)}catch(Z){yn("WebGLState:",Z)}}function C(){try{n.texStorage3D(...arguments)}catch(Z){yn("WebGLState:",Z)}}function ee(){try{n.texImage2D(...arguments)}catch(Z){yn("WebGLState:",Z)}}function Ie(){try{n.texImage3D(...arguments)}catch(Z){yn("WebGLState:",Z)}}function ge(Z){return m[Z]!==void 0?m[Z]:n.getParameter(Z)}function Ne(Z,We){m[Z]!==We&&(n.pixelStorei(Z,We),m[Z]=We)}function Ue(Z){G.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),G.copy(Z))}function me(Z){ne.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),ne.copy(Z))}function Ee(Z,We){let rt=c.get(We);rt===void 0&&(rt=new WeakMap,c.set(We,rt));let ct=rt.get(Z);ct===void 0&&(ct=n.getUniformBlockIndex(We,Z.name),n.uniformBlockBinding(We,ct,ct),rt.set(Z,ct))}function ie(Z,We,rt){let wt=c.get(We).get(Z);a[wt]!==rt&&(n.bindBufferBase(n.UNIFORM_BUFFER,wt,rt),a[wt]=rt)}function at(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),g={},m={},F=null,J={},h={},a={},x=new WeakMap,w=[],A=null,f=!1,d=null,y=null,b=null,v=null,T=null,S=null,p=null,M=new Zn(0,0,0),D=0,R=!1,P=null,z=null,L=null,I=null,O=null,G.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:j,disable:qe,bindFramebuffer:je,getBoundFramebuffer:et,drawBuffers:Ht,useProgram:re,setBlending:Pe,setMaterial:de,setFlipSided:fe,setCullFace:Ve,setLineWidth:_e,setPolygonOffset:ce,setScissorTest:De,activeTexture:Je,bindTexture:B,unbindTexture:it,compressedTexImage2D:xt,compressedTexImage3D:yt,texImage2D:ee,texImage3D:Ie,pixelStorei:Ne,getParameter:ge,updateUBOMapping:Ee,uniformBlockBinding:ie,texStorage2D:U,texStorage3D:C,texSubImage2D:ye,texSubImage3D:ze,compressedTexSubImage2D:Me,compressedTexSubImage3D:u,scissor:Ue,viewport:me,reset:at}}function ME(n,e,t,i,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pn,g=new WeakMap,m=new Set,h,x=new WeakMap,w=new Set,A=new FinalizationRegistry(U=>w.delete(U)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(U,C){return f?new OffscreenCanvas(U,C):xc("canvas")}function y(U,C,ee){let Ie=1,ge=u(U);if((ge.width>ee||ge.height>ee)&&(Ie=ee/Math.max(ge.width,ge.height)),Ie<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Ne=Math.floor(Ie*ge.width),Ue=Math.floor(Ie*ge.height);h===void 0&&(h=d(Ne,Ue));let me=C?d(Ne,Ue):h;return me.width=Ne,me.height=Ue,me.getContext("2d").drawImage(U,0,0,Ne,Ue),bn("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Ne+"x"+Ue+")."),me}else return"data"in U&&bn("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),U;return U}function b(U){return U.type===pr&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function v(U){n.generateMipmap(U)}function T(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(U,C,ee,Ie,ge,Ne=!1){if(U!==null){if(n[U]!==void 0)return n[U];bn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ue;Ie&&(Ue=e.get("EXT_texture_norm16"),Ue||bn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=C;if(C===n.RED&&(ee===n.FLOAT&&(me=n.R32F),ee===n.HALF_FLOAT&&(me=n.R16F),ee===n.UNSIGNED_BYTE&&(me=n.R8),ee===n.UNSIGNED_SHORT&&Ue&&(me=Ue.R16_EXT),ee===n.SHORT&&Ue&&(me=Ue.R16_SNORM_EXT)),C===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(me=n.R8UI),ee===n.UNSIGNED_SHORT&&(me=n.R16UI),ee===n.UNSIGNED_INT&&(me=n.R32UI),ee===n.BYTE&&(me=n.R8I),ee===n.SHORT&&(me=n.R16I),ee===n.INT&&(me=n.R32I)),C===n.RG&&(ee===n.FLOAT&&(me=n.RG32F),ee===n.HALF_FLOAT&&(me=n.RG16F),ee===n.UNSIGNED_BYTE&&(me=n.RG8),ee===n.UNSIGNED_SHORT&&Ue&&(me=Ue.RG16_EXT),ee===n.SHORT&&Ue&&(me=Ue.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(ee===n.UNSIGNED_BYTE&&(me=n.RG8UI),ee===n.UNSIGNED_SHORT&&(me=n.RG16UI),ee===n.UNSIGNED_INT&&(me=n.RG32UI),ee===n.BYTE&&(me=n.RG8I),ee===n.SHORT&&(me=n.RG16I),ee===n.INT&&(me=n.RG32I)),C===n.RGB_INTEGER&&(ee===n.UNSIGNED_BYTE&&(me=n.RGB8UI),ee===n.UNSIGNED_SHORT&&(me=n.RGB16UI),ee===n.UNSIGNED_INT&&(me=n.RGB32UI),ee===n.BYTE&&(me=n.RGB8I),ee===n.SHORT&&(me=n.RGB16I),ee===n.INT&&(me=n.RGB32I)),C===n.RGBA_INTEGER&&(ee===n.UNSIGNED_BYTE&&(me=n.RGBA8UI),ee===n.UNSIGNED_SHORT&&(me=n.RGBA16UI),ee===n.UNSIGNED_INT&&(me=n.RGBA32UI),ee===n.BYTE&&(me=n.RGBA8I),ee===n.SHORT&&(me=n.RGBA16I),ee===n.INT&&(me=n.RGBA32I)),C===n.RGB&&(ee===n.UNSIGNED_SHORT&&Ue&&(me=Ue.RGB16_EXT),ee===n.SHORT&&Ue&&(me=Ue.RGB16_SNORM_EXT),ee===n.UNSIGNED_INT_5_9_9_9_REV&&(me=n.RGB9_E5),ee===n.UNSIGNED_INT_10F_11F_11F_REV&&(me=n.R11F_G11F_B10F)),C===n.RGBA){let Ee=Ne?Su:Wn.getTransfer(ge);ee===n.FLOAT&&(me=n.RGBA32F),ee===n.HALF_FLOAT&&(me=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(me=Ee===pi?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT&&Ue&&(me=Ue.RGBA16_EXT),ee===n.SHORT&&Ue&&(me=Ue.RGBA16_SNORM_EXT),ee===n.UNSIGNED_SHORT_4_4_4_4&&(me=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(me=n.RGB5_A1)}return(me===n.R16F||me===n.R32F||me===n.RG16F||me===n.RG32F||me===n.RGBA16F||me===n.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function p(U,C){let ee;return U?C===null||C===Wr||C===ol?ee=n.DEPTH24_STENCIL8:C===pr?ee=n.DEPTH32F_STENCIL8:C===Tc&&(ee=n.DEPTH24_STENCIL8,bn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Wr||C===ol?ee=n.DEPTH_COMPONENT24:C===pr?ee=n.DEPTH_COMPONENT32F:C===Tc&&(ee=n.DEPTH_COMPONENT16),ee}function M(U,C){return b(U)===!0||U.isFramebufferTexture&&U.minFilter!==gi&&U.minFilter!==Ui?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function D(U){let C=new WeakRef(U);i.get(U).__ref=C,w.add(C),A.register(U,C,C)}function R(U){let C=i.get(U).__ref;C!==void 0&&(w.delete(C),A.unregister(C))}function P(U){L(U.target)}function z(U){I(U.target)}function L(U){U.removeEventListener("dispose",P),R(U),H(U),U.isVideoTexture&&g.delete(U),U.isHTMLTexture&&m.delete(U)}function I(U){U.removeEventListener("dispose",z),R(U),$(U)}function O(){for(let U of w){let C=U.deref();C!==void 0&&(C.isRenderTarget===!0?I(C):L(C))}w.clear(),m.clear()}function H(U){let C=i.get(U);if(C.__webglInit===void 0)return;let ee=U.source,Ie=x.get(ee);if(Ie){let ge=Ie[C.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&_(U),Object.keys(Ie).length===0&&x.delete(ee)}i.remove(U)}function _(U){let C=i.get(U);n.deleteTexture(C.__webglTexture);let ee=U.source,Ie=x.get(ee);delete Ie[C.__cacheKey],o.memory.textures--}function $(U){let C=i.get(U);C.__depthDisposeCallback&&C.__depthDisposeCallback();let ee=U.depthTexture;if(ee&&ee.renderTarget===U&&L(ee),U.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(C.__webglFramebuffer[ge]))for(let Ne=0;Ne<C.__webglFramebuffer[ge].length;Ne++)n.deleteFramebuffer(C.__webglFramebuffer[ge][Ne]);else n.deleteFramebuffer(C.__webglFramebuffer[ge]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[ge])}else{if(Array.isArray(C.__webglFramebuffer))for(let ge=0;ge<C.__webglFramebuffer.length;ge++)n.deleteFramebuffer(C.__webglFramebuffer[ge]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ge=0;ge<C.__webglColorRenderbuffer.length;ge++)C.__webglColorRenderbuffer[ge]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[ge]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Ie=U.textures;for(let ge=0,Ne=Ie.length;ge<Ne;ge++){let Ue=i.get(Ie[ge]);Ue.__webglTexture&&(n.deleteTexture(Ue.__webglTexture),o.memory.textures--),i.remove(Ie[ge])}i.remove(U)}let k=0;function F(){k=0}function J(){return k}function K(U){k=U}function q(){let U=k;return U>=s.maxTextures&&bn("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,U}function G(U){let C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.mipmapsAutoUpdate),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function ne(U,C){let ee=i.get(U);if(U.isVideoTexture&&ze(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&ee.__version!==U.version){let Ie=U.image;if(Ie===null)bn("WebGLRenderer: Texture marked for update but no image data found.");else if(Ie.complete===!1)bn("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(ee,U,C);return}}else U.isExternalTexture&&(ee.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+C)}function le(U,C){let ee=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ee.__version!==U.version){Pe(ee,U,C);return}else U.isExternalTexture&&(ee.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+C)}function Ce(U,C){let ee=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ee.__version!==U.version){Pe(ee,U,C);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+C)}function j(U,C){let ee=i.get(U);if(U.version>0&&ee.__version!==U.version){de(ee,U,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+C)}let qe={[ha]:n.REPEAT,[eo]:n.CLAMP_TO_EDGE,[Wf]:n.MIRRORED_REPEAT},je={[gi]:n.NEAREST,[yd]:n.NEAREST_MIPMAP_NEAREST,[gm]:n.NEAREST_MIPMAP_LINEAR,[Ui]:n.LINEAR,[kx]:n.LINEAR_MIPMAP_NEAREST,[Ir]:n.LINEAR_MIPMAP_LINEAR},et={[Vx]:n.NEVER,[Tm]:n.ALWAYS,[Wx]:n.LESS,[Mm]:n.LEQUAL,[Gx]:n.EQUAL,[Em]:n.GEQUAL,[qx]:n.GREATER,[Xx]:n.NOTEQUAL};function Ht(U,C){let ee=C.magFilter,Ie=C.minFilter;if(C.type===pr&&C.format!==no&&C.format!==oo&&e.has("OES_texture_float_linear")===!1&&((ee!==gi||Ie!==gi&&Ie!==yd)&&to("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ee=gi,Ie=Ie!==gi&&Ie!==Ui&&C.mipmaps.length>0?yd:gi),n.texParameteri(U,n.TEXTURE_WRAP_S,qe[C.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,qe[C.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,qe[C.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,je[ee]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,je[Ie]),C.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,et[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===gi||C.minFilter!==gm&&C.minFilter!==Ir||C.type===pr&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let ge=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function re(U,C){let ee=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",P),D(C));let Ie=C.source,ge=x.get(Ie);ge===void 0&&(ge={},x.set(Ie,ge));let Ne=G(C);if(Ne!==U.__cacheKey){ge[Ne]===void 0&&(ge[Ne]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),ge[Ne].usedTimes++;let Ue=ge[U.__cacheKey];Ue!==void 0&&(ge[U.__cacheKey].usedTimes--,Ue.usedTimes===0&&_(C)),U.__cacheKey=Ne,U.__webglTexture=ge[Ne].texture}return ee}function Le(U,C,ee){return Math.floor(Math.floor(U/ee)/C)}function $e(U,C,ee,Ie){let Ne=U.updateRanges;if(Ne.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,ee,Ie,C.data);else{Ne.sort((at,Z)=>at.start-Z.start);let Ue=0;for(let at=1;at<Ne.length;at++){let Z=Ne[Ue],We=Ne[at],rt=Z.start+Z.count,ct=Le(We.start,C.width,4),wt=Le(Z.start,C.width,4);We.start<=rt+1&&ct===wt&&Le(We.start+We.count-1,C.width,4)===ct?Z.count=Math.max(Z.count,We.start+We.count-Z.start):(++Ue,Ne[Ue]=We)}Ne.length=Ue+1;let me=t.getParameter(n.UNPACK_ROW_LENGTH),Ee=t.getParameter(n.UNPACK_SKIP_PIXELS),ie=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let at=0,Z=Ne.length;at<Z;at++){let We=Ne[at],rt=Math.floor(We.start/4),ct=Math.ceil(We.count/4),wt=rt%C.width,bt=Math.floor(rt/C.width),en=ct,tt=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),t.pixelStorei(n.UNPACK_SKIP_ROWS,bt),t.texSubImage2D(n.TEXTURE_2D,0,wt,bt,en,tt,ee,Ie,C.data)}U.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,me),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,ie)}}function Pe(U,C,ee){let Ie=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Ie=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Ie=n.TEXTURE_3D);let ge=re(U,C),Ne=C.source;t.bindTexture(Ie,U.__webglTexture,n.TEXTURE0+ee);let Ue=i.get(Ne);if(Ne.version!==Ue.__version||ge===!0){if(t.activeTexture(n.TEXTURE0+ee),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let tt=Wn.getPrimaries(Wn.workingColorSpace),nn=C.colorSpace===Oo?null:Wn.getPrimaries(C.colorSpace),Ut=C.colorSpace===Oo||tt===nn?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let Ee=y(C.image,!1,s.maxTextureSize);Ee=Me(C,Ee);let ie=r.convert(C.format,C.colorSpace),at=r.convert(C.type),Z=S(C.internalFormat,ie,at,C.normalized,C.colorSpace,C.isVideoTexture);Ht(Ie,C);let We,rt=C.mipmaps,ct=C.isVideoTexture!==!0,wt=Ue.__version===void 0||ge===!0,bt=Ne.dataReady,en=M(C,Ee);if(C.isDepthTexture)Z=p(C.format===oo,C.type),wt&&(ct?t.texStorage2D(n.TEXTURE_2D,1,Z,Ee.width,Ee.height):t.texImage2D(n.TEXTURE_2D,0,Z,Ee.width,Ee.height,0,ie,at,null));else if(C.isDataTexture)if(rt.length>0){ct&&wt&&t.texStorage2D(n.TEXTURE_2D,en,Z,rt[0].width,rt[0].height);for(let tt=0,nn=rt.length;tt<nn;tt++)We=rt[tt],ct?bt&&t.texSubImage2D(n.TEXTURE_2D,tt,0,0,We.width,We.height,ie,at,We.data):t.texImage2D(n.TEXTURE_2D,tt,Z,We.width,We.height,0,ie,at,We.data);C.generateMipmaps=!1}else ct?(wt&&t.texStorage2D(n.TEXTURE_2D,en,Z,Ee.width,Ee.height),bt&&$e(C,Ee,ie,at)):t.texImage2D(n.TEXTURE_2D,0,Z,Ee.width,Ee.height,0,ie,at,Ee.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ct&&wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,en,Z,rt[0].width,rt[0].height,Ee.depth);for(let tt=0,nn=rt.length;tt<nn;tt++)if(We=rt[tt],C.format!==zs)if(ie!==null)if(ct){if(bt)if(C.layerUpdates.size>0){let Ut=Dm(We.width,We.height,C.format,C.type);for(let Et of C.layerUpdates){let fn=We.data.subarray(Et*Ut/We.data.BYTES_PER_ELEMENT,(Et+1)*Ut/We.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,Et,We.width,We.height,1,ie,fn)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,We.width,We.height,Ee.depth,ie,We.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,tt,Z,We.width,We.height,Ee.depth,0,We.data,0,0);else bn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?bt&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,We.width,We.height,Ee.depth,ie,at,We.data):t.texImage3D(n.TEXTURE_2D_ARRAY,tt,Z,We.width,We.height,Ee.depth,0,ie,at,We.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ct&&wt&&t.texStorage2D(n.TEXTURE_2D,en,Z,rt[0].width,rt[0].height);for(let tt=0,nn=rt.length;tt<nn;tt++)We=rt[tt],C.format!==zs?ie!==null?ct?bt&&t.compressedTexSubImage2D(n.TEXTURE_2D,tt,0,0,We.width,We.height,ie,We.data):t.compressedTexImage2D(n.TEXTURE_2D,tt,Z,We.width,We.height,0,We.data):bn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?bt&&t.texSubImage2D(n.TEXTURE_2D,tt,0,0,We.width,We.height,ie,at,We.data):t.texImage2D(n.TEXTURE_2D,tt,Z,We.width,We.height,0,ie,at,We.data)}else if(C.isDataArrayTexture)if(ct){if(wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,en,Z,Ee.width,Ee.height,Ee.depth),bt)if(C.layerUpdates.size>0){let tt=Dm(Ee.width,Ee.height,C.format,C.type);for(let nn of C.layerUpdates){let Ut=Ee.data.subarray(nn*tt/Ee.data.BYTES_PER_ELEMENT,(nn+1)*tt/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nn,Ee.width,Ee.height,1,ie,at,Ut)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,ie,at,Ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Z,Ee.width,Ee.height,Ee.depth,0,ie,at,Ee.data);else if(C.isData3DTexture)ct?(wt&&t.texStorage3D(n.TEXTURE_3D,en,Z,Ee.width,Ee.height,Ee.depth),bt&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,ie,at,Ee.data)):t.texImage3D(n.TEXTURE_3D,0,Z,Ee.width,Ee.height,Ee.depth,0,ie,at,Ee.data);else if(C.isFramebufferTexture){if(wt)if(ct)t.texStorage2D(n.TEXTURE_2D,en,Z,Ee.width,Ee.height);else{let tt=Ee.width,nn=Ee.height;for(let Ut=0;Ut<en;Ut++)t.texImage2D(n.TEXTURE_2D,Ut,Z,tt,nn,0,ie,at,null),tt>>=1,nn>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let tt=n.canvas;if(tt.getAttribute("content")!=="drawable"&&tt.setAttribute("content","drawable"),Ee.hasAttribute("drawable")||Ee.setAttribute("drawable",""),Ee.parentNode!==tt){tt.appendChild(Ee),m.add(C),tt.onpaint=fn=>{let vn=fn.changedElements;for(let jt of m)vn.includes(jt.image)&&(jt.needsUpdate=!0)},tt.requestPaint();return}let nn;try{nn=tt.getElementImageDefaultSize(Ee)}catch(fn){if(fn.name!=="InvalidStateError")throw fn;tt.requestPaint();return}let Ut=Math.ceil(nn.width),Et=Math.ceil(nn.height);if(Ut===0||Et===0)return;(wt||U.__width!==Ut||U.__height!==Et)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ut,Et,0,n.RGBA,n.UNSIGNED_BYTE,null),U.__width=Ut,U.__height=Et),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Ee,{width:Ut,height:Et}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ct&&wt){let tt=u(rt[0]);t.texStorage2D(n.TEXTURE_2D,en,Z,tt.width,tt.height)}for(let tt=0,nn=rt.length;tt<nn;tt++)We=rt[tt],ct?bt&&t.texSubImage2D(n.TEXTURE_2D,tt,0,0,ie,at,We):t.texImage2D(n.TEXTURE_2D,tt,Z,ie,at,We);C.generateMipmaps=!1}else if(ct){if(wt){let tt=u(Ee);t.texStorage2D(n.TEXTURE_2D,en,Z,tt.width,tt.height)}bt&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie,at,Ee)}else t.texImage2D(n.TEXTURE_2D,0,Z,ie,at,Ee);b(C)&&C.mipmapsAutoUpdate===!0&&v(Ie),Ue.__version=Ne.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function de(U,C,ee){if(C.image.length!==6)return;let Ie=re(U,C),ge=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+ee);let Ne=i.get(ge);if(ge.version!==Ne.__version||Ie===!0){t.activeTexture(n.TEXTURE0+ee);let Ue=Wn.getPrimaries(Wn.workingColorSpace),me=C.colorSpace===Oo?null:Wn.getPrimaries(C.colorSpace),Ee=C.colorSpace===Oo||Ue===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let ie=C.isCompressedTexture||C.image[0].isCompressedTexture,at=C.image[0]&&C.image[0].isDataTexture,Z=[];for(let Et=0;Et<6;Et++)!ie&&!at?Z[Et]=y(C.image[Et],!0,s.maxCubemapSize):Z[Et]=at?C.image[Et].image:C.image[Et],Z[Et]=Me(C,Z[Et]);let We=Z[0],rt=r.convert(C.format,C.colorSpace),ct=r.convert(C.type),wt=S(C.internalFormat,rt,ct,C.normalized,C.colorSpace),bt=C.isVideoTexture!==!0,en=Ne.__version===void 0||Ie===!0,tt=ge.dataReady,nn=M(C,We);Ht(n.TEXTURE_CUBE_MAP,C);let Ut;if(C.isDepthTexture){if(wt=p(C.format===oo,C.type),en)if(bt)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,wt,We.width,We.height);else for(let Et=0;Et<6;Et++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,We.width,We.height,0,rt,ct,null)}else if(ie){bt&&en&&t.texStorage2D(n.TEXTURE_CUBE_MAP,nn,wt,We.width,We.height);for(let Et=0;Et<6;Et++){Ut=Z[Et].mipmaps;for(let fn=0;fn<Ut.length;fn++){let vn=Ut[fn];C.format!==zs?rt!==null?bt?tt&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,fn,0,0,vn.width,vn.height,rt,vn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,fn,wt,vn.width,vn.height,0,vn.data):bn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?tt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,fn,0,0,vn.width,vn.height,rt,ct,vn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,fn,wt,vn.width,vn.height,0,rt,ct,vn.data)}}}else{if(Ut=C.mipmaps,bt&&en){Ut.length>0&&nn++;let Et=u(Z[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,nn,wt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(at){bt?tt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,Z[Et].width,Z[Et].height,rt,ct,Z[Et].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,Z[Et].width,Z[Et].height,0,rt,ct,Z[Et].data);for(let fn=0;fn<Ut.length;fn++){let jt=Ut[fn].image[Et].image;bt?tt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,fn+1,0,0,jt.width,jt.height,rt,ct,jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,fn+1,wt,jt.width,jt.height,0,rt,ct,jt.data)}}else{bt?tt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,rt,ct,Z[Et]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,rt,ct,Z[Et]);for(let fn=0;fn<Ut.length;fn++){let vn=Ut[fn];bt?tt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,fn+1,0,0,rt,ct,vn.image[Et]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,fn+1,wt,rt,ct,vn.image[Et])}}}b(C)&&C.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),Ne.__version=ge.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function fe(U,C,ee,Ie,ge,Ne){let Ue=r.convert(ee.format,ee.colorSpace),me=r.convert(ee.type),Ee=S(ee.internalFormat,Ue,me,ee.normalized,ee.colorSpace),ie=i.get(C),at=i.get(ee);if(at.__renderTarget=C,!ie.__hasExternalTextures){let Z=Math.max(1,C.width>>Ne),We=Math.max(1,C.height>>Ne);ge===n.TEXTURE_3D||ge===n.TEXTURE_2D_ARRAY?t.texImage3D(ge,Ne,Ee,Z,We,C.depth,0,Ue,me,null):t.texImage2D(ge,Ne,Ee,Z,We,0,Ue,me,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),ye(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ie,ge,at.__webglTexture,0,yt(C)):(ge===n.TEXTURE_2D||ge>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Ie,ge,at.__webglTexture,Ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(U,C,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,U),C.depthBuffer){let Ie=C.depthTexture,ge=Ie&&Ie.isDepthTexture?Ie.type:null,Ne=p(C.stencilBuffer,ge),Ue=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(C),Ne,C.width,C.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(C),Ne,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,U)}else{let Ie=C.textures;for(let ge=0;ge<Ie.length;ge++){let Ne=Ie[ge],Ue=r.convert(Ne.format,Ne.colorSpace),me=r.convert(Ne.type),Ee=S(Ne.internalFormat,Ue,me,Ne.normalized,Ne.colorSpace);ye(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(C),Ee,C.width,C.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(C),Ee,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _e(U,C,ee){let Ie=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ge=i.get(C.depthTexture);ge.__renderTarget=C;let Ne=Ie?C.depthTexture.image[0]:C.depthTexture.image;(!ge.__webglTexture||Ne.width!==C.width||Ne.height!==C.height)&&(Ne.width=C.width,Ne.height=C.height,C.depthTexture.needsUpdate=!0),Ie?j(C.depthTexture,0):ne(C.depthTexture,0);let Ue=ge.__webglTexture,me=yt(C),Ee=Ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+ee:n.TEXTURE_2D,ie=C.depthTexture.format===oo?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===no)ye(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,Ee,Ue,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,ie,Ee,Ue,0);else if(C.depthTexture.format===oo)ye(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,Ee,Ue,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,ie,Ee,Ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(U){let C=i.get(U),ee=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){let Ie=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Ie){let ge=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Ie.removeEventListener("dispose",ge)};Ie.addEventListener("dispose",ge),C.__depthDisposeCallback=ge}C.__boundDepthTexture=Ie}if(U.depthTexture&&!C.__autoAllocateDepthBuffer)if(ee)for(let Ie=0;Ie<6;Ie++)_e(C.__webglFramebuffer[Ie],U,Ie);else U.texture.mipmaps.length>0?_e(C.__webglFramebuffer[0],U,0):_e(C.__webglFramebuffer,U,0);else if(ee){C.__webglDepthbuffer=[];for(let Ie=0;Ie<6;Ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[Ie]),C.__webglDepthbuffer[Ie]===void 0)C.__webglDepthbuffer[Ie]=n.createRenderbuffer(),Ve(C.__webglDepthbuffer[Ie],U,!1);else{let ge=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=C.__webglDepthbuffer[Ie];n.bindRenderbuffer(n.RENDERBUFFER,Ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,Ne)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Ve(C.__webglDepthbuffer,U,!1);else{let ge=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,Ne)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function De(U,C,ee){let Ie=i.get(U);C!==void 0&&fe(Ie.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&ce(U)}function Je(U){let C=U.texture,ee=i.get(U),Ie=i.get(C);U.addEventListener("dispose",z),D(U);let ge=U.textures,Ne=U.isWebGLCubeRenderTarget===!0,Ue=ge.length>1;if(Ue||(Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture()),Ie.__version=C.version,o.memory.textures++),Ne){ee.__webglFramebuffer=[];for(let me=0;me<6;me++)if(C.mipmaps.length>0){ee.__webglFramebuffer[me]=[];for(let Ee=0;Ee<C.mipmaps.length;Ee++)ee.__webglFramebuffer[me][Ee]=n.createFramebuffer()}else ee.__webglFramebuffer[me]=n.createFramebuffer()}else{if(C.mipmaps.length>0){ee.__webglFramebuffer=[];for(let me=0;me<C.mipmaps.length;me++)ee.__webglFramebuffer[me]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let me=0,Ee=ge.length;me<Ee;me++){let ie=i.get(ge[me]);ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&ye(U)===!1){ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let me=0;me<ge.length;me++){let Ee=ge[me];ee.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[me]);let ie=r.convert(Ee.format,Ee.colorSpace),at=r.convert(Ee.type),Z=S(Ee.internalFormat,ie,at,Ee.normalized,Ee.colorSpace,U.isXRRenderTarget===!0),We=yt(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,We,Z,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,ee.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),Ve(ee.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ne){t.bindTexture(n.TEXTURE_CUBE_MAP,Ie.__webglTexture),Ht(n.TEXTURE_CUBE_MAP,C);for(let me=0;me<6;me++)if(C.mipmaps.length>0)for(let Ee=0;Ee<C.mipmaps.length;Ee++)fe(ee.__webglFramebuffer[me][Ee],U,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ee);else fe(ee.__webglFramebuffer[me],U,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);b(C)?v(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Ue){for(let me=0,Ee=ge.length;me<Ee;me++){let ie=ge[me],at=i.get(ie),Z=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Z=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,at.__webglTexture),Ht(Z,ie),fe(ee.__webglFramebuffer,U,ie,n.COLOR_ATTACHMENT0+me,Z,0),b(ie)&&v(Z)}t.unbindTexture()}else{let me=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(me=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,Ie.__webglTexture),Ht(me,C),C.mipmaps.length>0)for(let Ee=0;Ee<C.mipmaps.length;Ee++)fe(ee.__webglFramebuffer[Ee],U,C,n.COLOR_ATTACHMENT0,me,Ee);else fe(ee.__webglFramebuffer,U,C,n.COLOR_ATTACHMENT0,me,0);b(C)?v(me):C.mipmaps.length>0&&n.texParameteri(me,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&ce(U)}function B(U){let C=U.textures;for(let ee=0,Ie=C.length;ee<Ie;ee++){let ge=C[ee];if(b(ge)&&ge.mipmapsAutoUpdate===!0){let Ne=T(U),Ue=i.get(ge).__webglTexture;t.bindTexture(Ne,Ue),v(Ne),t.unbindTexture()}}}let it=[];function xt(U){if(U.samples>0){if(ye(U)===!1){let C=U.textures,ee=U.width,Ie=U.height,ge=n.COLOR_BUFFER_BIT,Ne=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(U),me=C.length>1;if(me)for(let ie=0;ie<C.length;ie++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let ie=0;ie<C.length;ie++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ge|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ge|=n.STENCIL_BUFFER_BIT)),me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[ie]);let at=i.get(C[ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,ee,Ie,0,0,ee,Ie,ge,n.NEAREST),a===!0&&(it.length=0,it.push(n.COLOR_ATTACHMENT0+ie),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&it.push(Ne),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let ie=0;ie<C.length;ie++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[ie]);let at=i.get(C[ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.TEXTURE_2D,at,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&a){let C=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function yt(U){return Math.min(s.maxSamples,U.samples)}function ye(U){let C=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ze(U){let C=o.render.frame;g.get(U)!==C&&(g.set(U,C),U.update())}function Me(U,C){let ee=U.colorSpace,Ie=U.format,ge=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ee!==el&&ee!==Oo&&(Wn.getTransfer(ee)===pi?(Ie!==zs||ge!==dr)&&bn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yn("WebGLTextures: Unsupported texture color space:",ee)),C}function u(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=F,this.getTextureUnits=J,this.setTextureUnits=K,this.setTexture2D=ne,this.setTexture2DArray=le,this.setTexture3D=Ce,this.setTextureCube=j,this.rebindTextures=De,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ye,this.dispose=O}function EE(n,e){function t(i,s=Oo){let r,o=Wn.getTransfer(s);if(i===dr)return n.UNSIGNED_BYTE;if(i===_d)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_m)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===xm)return n.BYTE;if(i===ym)return n.SHORT;if(i===Tc)return n.UNSIGNED_SHORT;if(i===vd)return n.INT;if(i===Wr)return n.UNSIGNED_INT;if(i===pr)return n.FLOAT;if(i===Gr)return n.HALF_FLOAT;if(i===bm)return n.ALPHA;if(i===wm)return n.RGB;if(i===zs)return n.RGBA;if(i===no)return n.DEPTH_COMPONENT;if(i===oo)return n.DEPTH_STENCIL;if(i===Ac)return n.RED;if(i===wd)return n.RED_INTEGER;if(i===ya)return n.RG;if(i===Sd)return n.RG_INTEGER;if(i===Md)return n.RGBA_INTEGER;if(i===Gu||i===qu||i===Xu||i===Yu)if(o===pi)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Gu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Gu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ed||i===Td||i===Ad||i===Rd)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ed)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Td)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ad)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cd||i===Id||i===Pd||i===Ld||i===Dd||i===$u||i===Nd)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Cd||i===Id)return o===pi?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Pd)return o===pi?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ld)return r.COMPRESSED_R11_EAC;if(i===Dd)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$u)return r.COMPRESSED_RG11_EAC;if(i===Nd)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ud||i===Fd||i===Od||i===kd||i===zd||i===Bd||i===Hd||i===Vd||i===Wd||i===Gd||i===qd||i===Xd||i===Yd||i===$d)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ud)return o===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fd)return o===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Od)return o===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kd)return o===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zd)return o===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bd)return o===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hd)return o===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vd)return o===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wd)return o===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gd)return o===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qd)return o===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xd)return o===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yd)return o===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$d)return o===pi?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jd||i===Zd||i===Kd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Jd)return o===pi?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jd||i===Qd||i===Ju||i===e0)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===jd)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Qd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ju)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===e0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ol?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var TE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AE=`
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

}`,$m=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Lu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Wi({vertexShader:TE,fragmentShader:AE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jm=class extends io{constructor(e,t){super();let i=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,g=null,m=null,h=null,x=null,w=null,A=typeof XRWebGLBinding<"u",f=new $m,d={},y=t.getContextAttributes(),b=null,v=null,T=[],S=[],p=new Pn,M=null,D=null,R=new es;R.viewport=new mi;let P=new es;P.viewport=new mi;let z=[R,P],L=new dd,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ne=T[G];return ne===void 0&&(ne=new _c,T[G]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(G){let ne=T[G];return ne===void 0&&(ne=new _c,T[G]=ne),ne.getGripSpace()},this.getHand=function(G){let ne=T[G];return ne===void 0&&(ne=new _c,T[G]=ne),ne.getHandSpace()};function H(G){let ne=S.indexOf(G.inputSource);if(ne===-1)return;let le=T[ne];le!==void 0&&(le.update(G.inputSource,G.frame,c||o),le.dispatchEvent({type:G.type,data:G.inputSource}))}function _(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",_),s.removeEventListener("inputsourceschange",$);for(let G=0;G<T.length;G++){let ne=S[G];ne!==null&&(S[G]=null,T[G].disconnect(ne))}I=null,O=null,f.reset();for(let G in d)delete d[G];if(e.setRenderTarget(b),x=null,h=null,m=null,s=null,v=null,q.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(p.width,p.height,!1),D!==null){let G=D.camera;G.fov=D.fov,G.zoom=D.zoom,G.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&bn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){l=G,i.isPresenting===!0&&bn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return h!==null?h:x},this.getBinding=function(){return m===null&&A&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return w},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",_),s.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(p),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Ce=null,j=null;y.depth&&(j=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=y.stencil?oo:no,Ce=y.stencil?ol:Wr);let qe={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};m=this.getBinding(),h=m.createProjectionLayer(qe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new ms(h.textureWidth,h.textureHeight,{format:zs,type:dr,depthTexture:new Uo(h.textureWidth,h.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let le={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),v=new ms(x.framebufferWidth,x.framebufferHeight,{format:zs,type:dr,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),q.setContext(s),q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function $(G){for(let ne=0;ne<G.removed.length;ne++){let le=G.removed[ne],Ce=S.indexOf(le);Ce>=0&&(S[Ce]=null,T[Ce].disconnect(le))}for(let ne=0;ne<G.added.length;ne++){let le=G.added[ne],Ce=S.indexOf(le);if(Ce===-1){for(let qe=0;qe<T.length;qe++)if(qe>=S.length){S.push(le),Ce=qe;break}else if(S[qe]===null){S[qe]=le,Ce=qe;break}if(Ce===-1)break}let j=T[Ce];j&&j.connect(le)}}function k(G,ne){ne===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ne.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let ne=G.near,le=G.far;f.texture!==null&&(f.depthNear>0&&(ne=f.depthNear),f.depthFar>0&&(le=f.depthFar)),L.near=P.near=R.near=ne,L.far=P.far=R.far=le,(I!==L.near||O!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,O=L.far),L.layers.mask=G.layers.mask|6,R.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let Ce=G.parent,j=L.cameras;k(L,Ce);for(let qe=0;qe<j.length;qe++)k(j[qe],Ce);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&G.isPerspectiveCamera&&(D={camera:G,fov:G.fov,zoom:G.zoom}),F(G,L,Ce)};function F(G,ne,le){le===null?G.matrix.copy(ne.matrixWorld):(G.matrix.copy(le.matrixWorld),G.matrix.invert(),G.matrix.multiply(ne.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ne.projectionMatrix),G.projectionMatrixInverse.copy(ne.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=qf*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&x===null))return a},this.setFoveation=function(G){a=G,h!==null&&(h.fixedFoveation=G),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=G)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(L)},this.getCameraTexture=function(G){return d[G]};let J=null;function K(G,ne){if(g=ne.getViewerPose(c||o),w=ne,g!==null){let le=g.views;x!==null&&(e.setRenderTargetFramebuffer(v,x.framebuffer),e.setRenderTarget(v));let Ce=!1;le.length!==L.cameras.length&&(L.cameras.length=0,Ce=!0);for(let et=0;et<le.length;et++){let Ht=le[et],re=null;if(x!==null)re=x.getViewport(Ht);else{let $e=m.getViewSubImage(h,Ht);re=$e.viewport,et===0&&(e.setRenderTargetTextures(v,$e.colorTexture,$e.depthStencilTexture),e.setRenderTarget(v))}let Le=z[et];Le===void 0&&(Le=new es,Le.layers.enable(et),Le.viewport=new mi,z[et]=Le),Le.matrix.fromArray(Ht.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Ht.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(re.x,re.y,re.width,re.height),et===0&&(L.matrix.copy(Le.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ce===!0&&L.cameras.push(Le)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){m=i.getBinding();let et=m.getDepthInformation(le[0]);et&&et.isValid&&et.texture&&f.init(et,s.renderState)}if(j&&j.includes("camera-access")&&A){e.state.unbindTexture(),m=i.getBinding();for(let et=0;et<le.length;et++){let Ht=le[et].camera;if(Ht){let re=d[Ht];re||(re=new Lu,d[Ht]=re);let Le=m.getCameraImage(Ht);re.sourceTexture=Le}}}}for(let le=0;le<T.length;le++){let Ce=S[le],j=T[le];Ce!==null&&j!==void 0&&j.update(Ce,ne,c||o)}J&&J(G,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),w=null}let q=new Sy;q.setAnimationLoop(K),this.setAnimationLoop=function(G){J=G},this.dispose=function(){}}},RE=new An,Dy=new Mn;Dy.set(-1,0,0,0,1,0,0,0,1);function CE(n,e){function t(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function i(f,d){d.color.getRGB(f.fogColor.value,Im(n)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function s(f,d,y,b,v){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(f,d):d.isMeshLambertMaterial?(r(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(f,d),m(f,d)):d.isMeshPhongMaterial?(r(f,d),g(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(f,d),h(f,d),d.isMeshPhysicalMaterial&&x(f,d,v)):d.isMeshMatcapMaterial?(r(f,d),w(f,d)):d.isMeshDepthMaterial?r(f,d):d.isMeshDistanceMaterial?(r(f,d),A(f,d)):d.isMeshNormalMaterial?r(f,d):d.isLineBasicMaterial?(o(f,d),d.isLineDashedMaterial&&l(f,d)):d.isPointsMaterial?a(f,d,y,b):d.isSpriteMaterial?c(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,t(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===gs&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,t(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===gs&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,t(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,t(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let y=e.get(d),b=y.envMap,v=y.envMapRotation;b&&(f.envMap.value=b,f.envMapRotation.value.setFromMatrix4(RE.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Dy),f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,f.aoMapTransform))}function o(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform))}function l(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function a(f,d,y,b){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*y,f.scale.value=b*.5,d.map&&(f.map.value=d.map,t(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function g(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function m(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function h(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function x(f,d,y){f.ior.value=d.ior,d.diffuseRoughness>0&&(f.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===gs&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.retroreflectivity>0&&(f.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,f.specularIntensityMapTransform))}function w(f,d){d.matcap&&(f.matcap.value=d.matcap)}function A(f,d){let y=e.get(d).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function IE(n,e,t,i){let s={},r={};function o(y,b){let v=b.program;i.uniformBlockBinding(y,v,s[y.id])}function l(y,b){let v=s[y.id];v===void 0&&(w(y),v=a(y),s[y.id]=v,y.addEventListener("dispose",f));let T=b.program;i.updateUBOMapping(y,T);let S=e.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function a(y){let b=n.createBuffer(),v=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,v,T),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],v=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,p=v.length;S<p;S++){let M=v[S];if(Array.isArray(M))for(let D=0,R=M.length;D<R;D++)g(M[D],S,D,T);else g(M,S,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(y,b,v,T){if(h(y,b,v,T)===!0){let S=y.__offset,p=y.value;if(Array.isArray(p)){let M=0;for(let D=0;D<p.length;D++){let R=p[D],P=A(R,!0);m(R,y.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else m(p,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function m(y,b,v){typeof y=="number"||typeof y=="boolean"?b[v]=y:y.isMatrix3?(b[v]=y.elements[0],b[v+1]=y.elements[1],b[v+2]=y.elements[2],b[v+3]=0,b[v+4]=y.elements[3],b[v+5]=y.elements[4],b[v+6]=y.elements[5],b[v+7]=0,b[v+8]=y.elements[6],b[v+9]=y.elements[7],b[v+10]=y.elements[8],b[v+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-v),v):y.toArray(b,v)}function h(y,b,v,T){let S=y.value,p=b+"_"+v;if(Array.isArray(S)){T[p]===void 0&&(T[p]=[]);let M=T[p],D=!1;for(let R=0;R<S.length;R++)x(S[R],M,R)===!0&&(D=!0);return D}return x(S,T,p)}function x(y,b,v){if(b[v]===void 0)return typeof y=="number"||typeof y=="boolean"?b[v]=y:ArrayBuffer.isView(y)?b[v]=y.slice():b[v]=y.clone(),!0;{let T=b[v];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return b[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function w(y){let b=y.uniforms,v=0,T=16;for(let p=0,M=b.length;p<M;p++){let D=Array.isArray(b[p])?b[p]:[b[p]];for(let R=0,P=D.length;R<P;R++){let z=D[R],L=Array.isArray(z.value)?z.value:[z.value],I=Array.isArray(b[p])||Array.isArray(z.value),O=v;for(let _=0,$=L.length;_<$;_++){let k=L[_],F=A(k,I),J=v%T,K=J%F.boundary,q=J+K;v+=K,q!==0&&T-q<F.storage&&(v+=T-q),_===0&&(O=v),v+=F.storage}let H=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new H((v-O)/Float32Array.BYTES_PER_ELEMENT),z.__offset=O}}let S=v%T;return S>0&&(v+=T-S),y.__size=v,y.__cache={},this}function A(y,b){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?bn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):bn("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(y){let b=y.target;b.removeEventListener("dispose",f),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:l,dispose:d}}var PE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ao=null;function LE(){return ao===null&&(ao=new hr(PE,16,16,ya,Gr),ao.name="DFG_LUT",ao.minFilter=Ui,ao.magFilter=Ui,ao.wrapS=eo,ao.wrapT=eo,ao.generateMipmaps=!1,ao.needsUpdate=!0),ao}var a0=class{constructor(e={}){let{canvas:t=$x(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:x=dr}=e;this.isWebGLRenderer=!0;let w;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=i.getContextAttributes().alpha}else w=o;let A=x,f=new Set([Md,Sd,wd]),d=new Set([dr,Wr,Tc,ol,_d,bd]),y=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,p=[],M=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ro,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,z=null,L=null,I=null,O=null;this._outputColorSpace=ur;let H=0,_=0,$=null,k=-1,F=null,J=new mi,K=new mi,q=null,G=new Zn(0),ne=0,le=t.width,Ce=t.height,j=1,qe=null,je=null,et=new mi(0,0,le,Ce),Ht=new mi(0,0,le,Ce),re=!1,Le=new il,$e=new Kf,Pe=!1,de=!1,fe=new An,Ve=new ue,_e=new mi,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Je(){return $===null?j:1}let B=i;function it(N,se){return t.getContext(N,se)}let xt,yt,ye,ze,Me,u,U,C,ee,Ie,ge,Ne,Ue,me,Ee,ie,at,Z,We,rt,ct,wt,bt;try{let N={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:g,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nn,!1),t.addEventListener("webglcontextrestored",Ut,!1),t.addEventListener("webglcontextcreationerror",Et,!1),B===null){let se="webgl2";if(B=it(se,N),B===null)throw it(se)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}en()}catch(N){throw t.removeEventListener("webglcontextlost",nn,!1),t.removeEventListener("webglcontextrestored",Ut,!1),t.removeEventListener("webglcontextcreationerror",Et,!1),yn("WebGLRenderer: "+N.message),N}function en(){xt=new WS(B),xt.init(),ct=new EE(B,xt),yt=new LS(B,xt,e,ct),ye=new SE(B,xt),yt.reversedDepthBuffer&&h&&ye.buffers.depth.setReversed(!0),L=B.createFramebuffer(),I=B.createFramebuffer(),O=B.createFramebuffer(),ze=new XS(B),Me=new cE,u=new ME(B,xt,ye,Me,yt,ct,ze),U=new VS(R),C=new qb(B),wt=new IS(B,C),ee=new GS(B,C,ze,wt),Ie=new $S(B,ee,C,wt,ze),Z=new YS(B,yt,u),Ee=new DS(Me),ge=new lE(R,U,xt,yt,wt,Ee),Ne=new CE(R,Me),Ue=new hE,me=new xE(xt),at=new CS(R,U,ye,Ie,w,a),ie=new wE(R,Ie,yt),bt=new IE(B,ze,yt,ye),We=new PS(B,xt,ze),rt=new qS(B,xt,ze),ze.programs=ge.programs,R.capabilities=yt,R.extensions=xt,R.properties=Me,R.renderLists=Ue,R.shadowMap=ie,R.state=ye,R.info=ze}A!==dr&&(D=new ZS(A,t.width,t.height,l,s,r));let tt=new Jm(R,B);this.xr=tt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let N=xt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=xt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(N){N===void 0||N===j||(j=N,this.setSize(le,Ce,!1))},this.getSize=function(N){return N.set(le,Ce)},this.setSize=function(N,se,Fe=!0){if(tt.isPresenting){bn("WebGLRenderer: Can't change size while VR device is presenting.");return}le=N,Ce=se,t.width=Math.floor(N*j),t.height=Math.floor(se*j),Fe===!0&&(t.style.width=N+"px",t.style.height=se+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,N,se)},this.getDrawingBufferSize=function(N){return N.set(le*j,Ce*j).floor()},this.setDrawingBufferSize=function(N,se,Fe){le=N,Ce=se,j=Fe,t.width=Math.floor(N*Fe),t.height=Math.floor(se*Fe),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,N,se)},this.setEffects=function(N){if(A===dr){yn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let se=0;se<N.length;se++)if(N[se].isOutputPass===!0){bn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(J)},this.getViewport=function(N){return N.copy(et)},this.setViewport=function(N,se,Fe,Re){N.isVector4?et.set(N.x,N.y,N.z,N.w):et.set(N,se,Fe,Re),ye.viewport(J.copy(et).multiplyScalar(Je()).round())},this.getScissor=function(N){return N.copy(Ht)},this.setScissor=function(N,se,Fe,Re){N.isVector4?Ht.set(N.x,N.y,N.z,N.w):Ht.set(N,se,Fe,Re),ye.scissor(K.copy(Ht).multiplyScalar(Je()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(N){ye.setScissorTest(re=N)},this.setOpaqueSort=function(N){qe=N},this.setTransparentSort=function(N){je=N},this.getClearColor=function(N){return N.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(N=!0,se=!0,Fe=!0){let Re=0;if(N){let Te=!1;if($!==null){let Ye=$.texture.format;Te=f.has(Ye)}if(Te){let Ye=$.texture.type,Ot=d.has(Ye),Be=at.getClearColor(),Pt=at.getClearAlpha(),V=Be.r,he=Be.g,oe=Be.b;Ot?(y[0]=V,y[1]=he,y[2]=oe,y[3]=Pt,B.clearBufferuiv(B.COLOR,0,y)):(b[0]=V,b[1]=he,b[2]=oe,b[3]=Pt,B.clearBufferiv(B.COLOR,0,b))}else Re|=B.COLOR_BUFFER_BIT}se&&(Re|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Fe&&(Re|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Re!==0&&B.clear(Re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),z=N},this.dispose=function(){t.removeEventListener("webglcontextlost",nn,!1),t.removeEventListener("webglcontextrestored",Ut,!1),t.removeEventListener("webglcontextcreationerror",Et,!1),D!==null&&D.dispose(),at.dispose(),Ue.dispose(),me.dispose(),u.dispose(),Me.dispose(),U.dispose(),Ie.dispose(),ee.dispose(),wt.dispose(),bt.dispose(),ge.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",Qe),tt.removeEventListener("sessionend",mt),Ct.stop()};function nn(N){N.preventDefault(),Rm("WebGLRenderer: Context Lost."),P=!0}function Ut(){Rm("WebGLRenderer: Context Restored."),P=!1;let N=ze.autoReset,se=ie.enabled,Fe=ie.autoUpdate,Re=ie.needsUpdate,Te=ie.type;en(),ze.autoReset=N,ie.enabled=se,ie.autoUpdate=Fe,ie.needsUpdate=Re,ie.type=Te}function Et(N){yn("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function fn(N){let se=N.target;se.removeEventListener("dispose",fn),vn(se)}function vn(N){jt(N),Me.remove(N)}function jt(N){let se=Me.get(N).programs;se!==void 0&&(se.forEach(function(Fe){ge.releaseProgram(Fe)}),(N.isShaderMaterial||N.isNodeMaterial)&&ge.releaseShaderCache(N))}this.renderBufferDirect=function(N,se,Fe,Re,Te,Ye){se===null&&(se=ce);let Ot=Te.isMesh&&Te.matrixWorld.determinantAffine()<0,Be=fi(N,se,Fe,Re,Te);ye.setMaterial(Re,Ot);let Pt=Fe.index,V=1;if(Re.wireframe===!0){if(Pt=ee.getWireframeAttribute(Fe),Pt===void 0)return;V=2}let he=Fe.drawRange,oe=Fe.attributes.position,Ae=he.start*V,ut=(he.start+he.count)*V;Ye!==null&&(Ae=Math.max(Ae,Ye.start*V),ut=Math.min(ut,(Ye.start+Ye.count)*V)),Pt!==null?(Ae=Math.max(Ae,0),ut=Math.min(ut,Pt.count)):oe!=null&&(Ae=Math.max(Ae,0),ut=Math.min(ut,oe.count));let nt=ut-Ae;if(nt<0||nt===1/0)return;wt.setup(Te,Re,Be,Fe,Pt);let dt,Tt=We;if(Pt!==null&&(dt=C.get(Pt),Tt=rt,Tt.setIndex(dt)),Te.isMesh)Re.wireframe===!0?(ye.setLineWidth(Re.wireframeLinewidth*Je()),Tt.setMode(B.LINES)):Tt.setMode(B.TRIANGLES);else if(Te.isLine){let Oe=Re.linewidth;Oe===void 0&&(Oe=1),ye.setLineWidth(Oe*Je()),Te.isLineSegments?Tt.setMode(B.LINES):Te.isLineLoop?Tt.setMode(B.LINE_LOOP):Tt.setMode(B.LINE_STRIP)}else Te.isPoints?Tt.setMode(B.POINTS):Te.isSprite&&Tt.setMode(B.TRIANGLES);if(Te.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(Te._multiDrawStarts,Te._multiDrawCounts,Te._multiDrawCount);else{let Oe=Te._multiDrawStarts,Se=Te._multiDrawCounts,Xt=Te._multiDrawCount,Ge=Pt?C.get(Pt).bytesPerElement:1,kt=Me.get(Re).currentProgram.getUniforms();for(let sn=0;sn<Xt;sn++)kt.setValue(B,"_gl_DrawID",sn),Tt.render(Oe[sn]/Ge,Se[sn])}else if(Te.isInstancedMesh)Tt.renderInstances(Ae,nt,Te.count);else if(Fe.isInstancedBufferGeometry){let Oe=Fe._maxInstanceCount!==void 0?Fe._maxInstanceCount:1/0,Se=Math.min(Fe.instanceCount,Oe);Tt.renderInstances(Ae,nt,Se)}else Tt.render(Ae,nt)};function we(N,se,Fe,Re){z!==null&&N.isNodeMaterial&&z.setObject(Re,N),Pe===!0&&Ee.setState(N,Fe,!1),N.transparent===!0&&N.side===so&&N.forceSinglePass===!1?(N.side=gs,N.needsUpdate=!0,dn(N,se,Re),N.side=ga,N.needsUpdate=!0,dn(N,se,Re),N.side=so):dn(N,se,Re)}this.compile=function(N,se,Fe=null){Fe===null&&(Fe=N),z!==null&&z.renderStart(N,se,Fe),S=me.get(Fe),S.init(se),M.push(S),Fe.traverseVisible(function(Te){Te.isLight&&Te.layers.test(se.layers)&&(S.pushLight(Te),Te.castShadow&&S.pushShadow(Te))}),N!==Fe&&N.traverseVisible(function(Te){Te.isLight&&Te.layers.test(se.layers)&&(S.pushLight(Te),Te.castShadow&&S.pushShadow(Te))}),S.setupLights(),z!==null&&z.updateLights(S.state.lightsArray),de=this.localClippingEnabled,Pe=Ee.init(this.clippingPlanes,de),Pe===!0&&Ee.setGlobalState(this.clippingPlanes,se),z!==null&&ie.render(S.state.shadowsArray,Fe,se);let Re=new Set;return N.traverse(function(Te){if(!(Te.isMesh||Te.isPoints||Te.isLine||Te.isSprite))return;let Ye=Te.material;if(Ye)if(Array.isArray(Ye))for(let Ot=0;Ot<Ye.length;Ot++){let Be=Ye[Ot];we(Be,Fe,se,Te),Re.add(Be)}else we(Ye,Fe,se,Te),Re.add(Ye)}),S=M.pop(),z!==null&&z.renderEnd(),Re},this.compileAsync=function(N,se,Fe=null){let Re=this.compile(N,se,Fe);return new Promise(Te=>{function Ye(){if(Re.forEach(function(Ot){let Pt=Me.get(Ot).currentProgram;(Pt===void 0||Pt.isReady())&&Re.delete(Ot)}),Re.size===0){Te(N);return}setTimeout(Ye,10)}xt.get("KHR_parallel_shader_compile")!==null?Ye():setTimeout(Ye,10)})};let Ze=null;function ke(N){Ze&&Ze(N)}function Qe(){Ct.stop()}function mt(){Ct.start()}let Ct=new Sy;Ct.setAnimationLoop(ke),typeof self<"u"&&Ct.setContext(self),this.setAnimationLoop=function(N){Ze=N,tt.setAnimationLoop(N),N===null?Ct.stop():Ct.start()},tt.addEventListener("sessionstart",Qe),tt.addEventListener("sessionend",mt),this.render=function(N,se){if(se!==void 0&&se.isCamera!==!0){yn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;z!==null&&z.renderStart(N,se);let Fe=tt.enabled===!0&&tt.isPresenting===!0,Re=D!==null&&($===null||Fe)&&D.begin(R,$);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(se),se=tt.getCamera()),N.isScene===!0&&N.onBeforeRender(R,N,se,$),S=me.get(N,M.length),S.init(se),S.state.textureUnits=u.getTextureUnits(),M.push(S),fe.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),se.isArrayCamera?$e.setFromArrayCamera(se):Le.setFromProjectionMatrix(fe,Ar,se.reversedDepth),de=this.localClippingEnabled,Pe=Ee.init(this.clippingPlanes,de),T=Ue.get(N,p.length),T.init(),p.push(T),this.info.render.frame++,tt.enabled===!0&&tt.isPresenting===!0){let Ot=R.xr.getDepthSensingMesh();Ot!==null&&Wt(Ot,se,-1/0,R.sortObjects)}Wt(N,se,0,R.sortObjects),T.finish(),z!==null&&z.updateLights(S.state.lightsArray),R.sortObjects===!0&&T.sort(qe,je),De=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,De&&at.addToRenderList(T,N),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&Ee.beginShadows();let Te=S.state.shadowsArray;if(ie.render(Te,N,se),Pe===!0&&Ee.endShadows(),(Re&&D.hasRenderPass())===!1){let Ot=T.opaque,Be=T.transmissive;if(S.setupLights(),se.isArrayCamera){let Pt=se.cameras;if(Be.length>0)for(let V=0,he=Pt.length;V<he;V++){let oe=Pt[V];Lt(Ot,Be,N,oe)}De&&at.render(N);for(let V=0,he=Pt.length;V<he;V++){let oe=Pt[V];Ft(T,N,oe,oe.viewport)}}else Be.length>0&&Lt(Ot,Be,N,se),De&&at.render(N),Ft(T,N,se)}$!==null&&_===0&&(u.updateMultisampleRenderTarget($),u.updateRenderTargetMipmap($)),Re&&D.end(R),N.isScene===!0&&N.onAfterRender(R,N,se),wt.resetDefaultState(),k=-1,F=null,M.pop(),M.length>0?(S=M[M.length-1],u.setTextureUnits(S.state.textureUnits),Pe===!0&&Ee.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,z!==null&&z.renderEnd()};function Wt(N,se,Fe,Re){if(N.visible===!1)return;if(N.layers.test(se.layers)){if(N.isGroup)Fe=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(se);else if(N.isLight)S.pushLight(N),N.castShadow&&S.pushShadow(N);else if(N.isSprite){let Ot=se.isArrayCamera?$e:Le;if(!N.frustumCulled||N.intersectsFrustum(Ot)){Re&&_e.setFromMatrixPosition(N.matrixWorld).applyMatrix4(fe);let Be=Ie.update(N),Pt=N.material;Pt.visible&&T.push(N,Be,Pt,Fe,_e.z,null,se)}}else if(N.isMesh||N.isLine||N.isPoints){let Ot=se.isArrayCamera?$e:Le;if(!N.frustumCulled||N.intersectsFrustum(Ot)){let Be=Ie.update(N),Pt=N.material;if(Re&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),_e.copy(N.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),_e.copy(Be.boundingSphere.center)),_e.applyMatrix4(N.matrixWorld).applyMatrix4(fe)),Array.isArray(Pt)){let V=Be.groups;for(let he=0,oe=V.length;he<oe;he++){let Ae=V[he],ut=Pt[Ae.materialIndex];ut&&ut.visible&&T.push(N,Be,ut,Fe,_e.z,Ae,se)}}else Pt.visible&&T.push(N,Be,Pt,Fe,_e.z,null,se)}}}let Ye=N.children;for(let Ot=0,Be=Ye.length;Ot<Be;Ot++)Wt(Ye[Ot],se,Fe,Re)}function Ft(N,se,Fe,Re){let{opaque:Te,transmissive:Ye,transparent:Ot}=N;S.setupLightsView(Fe),Pe===!0&&Ee.setGlobalState(R.clippingPlanes,Fe),Re&&ye.viewport(J.copy(Re)),Te.length>0&&It(Te,se,Fe),Ye.length>0&&It(Ye,se,Fe),Ot.length>0&&It(Ot,se,Fe),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Lt(N,se,Fe,Re){if((Fe.isScene===!0?Fe.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Re.id]===void 0){let Ae=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Re.id]=new ms(1,1,{generateMipmaps:!0,type:Ae?Gr:dr,minFilter:Ir,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wn.workingColorSpace})}let Ye=S.state.transmissionRenderTarget[Re.id],Ot=Re.viewport||J;Ye.setSize(Ot.z*R.transmissionResolutionScale,Ot.w*R.transmissionResolutionScale);let Be=R.getRenderTarget(),Pt=R.getActiveCubeFace(),V=R.getActiveMipmapLevel();R.setRenderTarget(Ye),R.getClearColor(G),ne=R.getClearAlpha(),ne<1&&R.setClearColor(16777215,.5),R.clear(),De&&at.render(Fe);let he=R.toneMapping;R.toneMapping=ro;let oe=Re.viewport;if(Re.viewport!==void 0&&(Re.viewport=void 0),S.setupLightsView(Re),Pe===!0&&Ee.setGlobalState(R.clippingPlanes,Re),It(N,Fe,Re),u.updateMultisampleRenderTarget(Ye),u.updateRenderTargetMipmap(Ye),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let ut=0,nt=se.length;ut<nt;ut++){let dt=se[ut],{object:Tt,geometry:Oe,material:Se,group:Xt}=dt;if(Se.side===so&&Tt.layers.test(Re.layers)){let Ge=Se.side;Se.side=gs,Se.needsUpdate=!0,wn(Tt,Fe,Re,Oe,Se,Xt),Se.side=Ge,Se.needsUpdate=!0,Ae=!0}}Ae===!0&&(u.updateMultisampleRenderTarget(Ye),u.updateRenderTargetMipmap(Ye))}R.setRenderTarget(Be,Pt,V),R.setClearColor(G,ne),oe!==void 0&&(Re.viewport=oe),R.toneMapping=he}function It(N,se,Fe){let Re=se.isScene===!0?se.overrideMaterial:null;for(let Te=0,Ye=N.length;Te<Ye;Te++){let Ot=N[Te],{object:Be,geometry:Pt,group:V}=Ot,he=Ot.material;he.allowOverride===!0&&Re!==null&&(he=Re),Be.layers.test(Fe.layers)&&wn(Be,se,Fe,Pt,he,V)}}function wn(N,se,Fe,Re,Te,Ye){z!==null&&Te.isNodeMaterial&&z.setObject(N,Te),N.onBeforeRender(R,se,Fe,Re,Te,Ye),N.modelViewMatrix.multiplyMatrices(Fe.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),Te.onBeforeRender(R,se,Fe,Re,N,Ye),Te.transparent===!0&&Te.side===so&&Te.forceSinglePass===!1?(Te.side=gs,Te.needsUpdate=!0,R.renderBufferDirect(Fe,se,Re,Te,N,Ye),Te.side=ga,Te.needsUpdate=!0,R.renderBufferDirect(Fe,se,Re,Te,N,Ye),Te.side=so):R.renderBufferDirect(Fe,se,Re,Te,N,Ye),N.onAfterRender(R,se,Fe,Re,Te,Ye)}function Nt(N){let se=0;for(let Fe of N)Fe.texture!==null&&se++;return se}function dn(N,se,Fe){se.isScene!==!0&&(se=ce);let Re=Me.get(N),Te=S.state.lights,Ye=S.state.shadowsArray,Ot=Te.state.version,Be=ge.getParameters(N,Te.state,Ye,se,Fe,S.state.lightProbeGridArray),Pt=ge.getProgramCacheKey(Be),V=Re.programs;Re.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?se.environment:null,Re.fog=se.fog;let he=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;Re.envMap=U.get(N.envMap||Re.environment,he),Re.envMapRotation=Re.environment!==null&&N.envMap===null?se.environmentRotation:N.envMapRotation,V===void 0&&(N.addEventListener("dispose",fn),V=new Map,Re.programs=V,Re.programVariants=new Map);let oe=V.get(Pt);if(oe!==void 0){if(Re.currentProgram===oe&&Re.lightsStateVersion===Ot)return Qn(N,Be),oe}else Be.uniforms=ge.getUniforms(N),z!==null&&N.isNodeMaterial&&z.build(N,Fe,Be),N.onBeforeCompile(Be,R),oe=ge.acquireProgram(Be,Pt),V.set(Pt,oe),Re.uniforms=Be.uniforms;let Ae=Re.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ae.clippingPlanes=Ee.uniform),Qn(N,Be),Re.needsLights=_i(N),Re.lightsStateVersion=Ot,Re.needsLights&&(Ae.ambientLightColor.value=Te.state.ambient,Ae.sunLights.value=Te.state.sun,Ae.sunLightShadows.value=Te.state.sunShadow,Ae.directionalLights.value=Te.state.directional,Ae.directionalLightShadows.value=Te.state.directionalShadow,Ae.spotLights.value=Te.state.spot,Ae.spotLightShadows.value=Te.state.spotShadow,Ae.rectAreaLights.value=Te.state.rectArea,Ae.ltc_1.value=Te.state.rectAreaLTC1,Ae.ltc_2.value=Te.state.rectAreaLTC2,Ae.pointLights.value=Te.state.point,Ae.pointLightShadows.value=Te.state.pointShadow,Ae.hemisphereLights.value=Te.state.hemi,Ae.sunShadowMatrix.value=Te.state.sunShadowMatrix,Ae.sunShadowCascade.value=Te.state.sunShadowCascade,Ae.directionalShadowMatrix.value=Te.state.directionalShadowMatrix,Ae.spotLightMatrix.value=Te.state.spotLightMatrix,Ae.spotLightMap.value=Te.state.spotLightMap,Ae.pointShadowMatrix.value=Te.state.pointShadowMatrix),Re.numLightProbeGrids=Nt(S.state.lightProbeGridArray),Re.currentProgram=oe,Re.uniformsList=null,oe}function an(N,se,Fe,Re,Te){let Ye=Me.get(N),Ot=Ye.currentProgram.id+","+Re+","+Te,Be=Ye.programVariants.get(Ot);return Be===void 0?(Be=dn(N,se,Fe),Ye.programVariants.set(Ot,Be)):(Ye.currentProgram=Be,Ye.uniformsList=null,Ye.outputColorSpace=Re,Ye.toneMapping=Te),Be}function St(N){if(N.uniformsList===null){let se=N.currentProgram.getUniforms();N.uniformsList=Rc.seqWithValue(se.seq,N.uniforms)}return N.uniformsList}function Qn(N,se){let Fe=Me.get(N);Fe.outputColorSpace=se.outputColorSpace,Fe.batching=se.batching,Fe.batchingColor=se.batchingColor,Fe.instancing=se.instancing,Fe.instancingColor=se.instancingColor,Fe.instancingMorph=se.instancingMorph,Fe.skinning=se.skinning,Fe.morphTargets=se.morphTargets,Fe.morphNormals=se.morphNormals,Fe.morphColors=se.morphColors,Fe.morphTargetsCount=se.morphTargetsCount,Fe.numClippingPlanes=se.numClippingPlanes,Fe.numIntersection=se.numClipIntersection,Fe.vertexAlphas=se.vertexAlphas,Fe.vertexTangents=se.vertexTangents,Fe.toneMapping=se.toneMapping}function fi(N,se,Fe,Re,Te){se.isScene!==!0&&(se=ce),u.resetTextureUnits();let Ye=se.fog,Ot=Re.isMeshStandardMaterial||Re.isMeshLambertMaterial||Re.isMeshPhongMaterial?se.environment:null,Be=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Wn.workingColorSpace,Pt=Re.isMeshStandardMaterial||Re.isMeshLambertMaterial&&!Re.envMap||Re.isMeshPhongMaterial&&!Re.envMap,V=U.get(Re.envMap||Ot,Pt),he=Re.vertexColors===!0&&!!Fe.attributes.color&&Fe.attributes.color.itemSize===4,oe=!!Fe.attributes.tangent&&(!!Re.normalMap||Re.anisotropy>0),Ae=!!Fe.morphAttributes.position,ut=!!Fe.morphAttributes.normal,nt=!!Fe.morphAttributes.color,dt=ro;Re.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(dt=R.toneMapping);let Tt=Fe.morphAttributes.position||Fe.morphAttributes.normal||Fe.morphAttributes.color,Oe=Tt!==void 0?Tt.length:0,Se=Me.get(Re),Xt=S.state.lights;if(Pe===!0&&(de===!0||N!==F)){let X=N===F&&Re.id===k;Ee.setState(Re,N,X)}let Ge=!1,kt=!1;Re.version===Se.__version?Se.needsLights&&Se.lightsStateVersion!==Xt.state.version||Te.isBatchedMesh&&Se.batching===!1||!Te.isBatchedMesh&&Se.batching===!0||Te.isBatchedMesh&&Se.batchingColor===!0&&Te._colorsTexture===null||Te.isBatchedMesh&&Se.batchingColor===!1&&Te._colorsTexture!==null||Te.isInstancedMesh&&Se.instancing===!1||!Te.isInstancedMesh&&Se.instancing===!0||Te.isSkinnedMesh&&Se.skinning===!1||!Te.isSkinnedMesh&&Se.skinning===!0||Te.isInstancedMesh&&Se.instancingColor===!0&&Te.instanceColor===null||Te.isInstancedMesh&&Se.instancingColor===!1&&Te.instanceColor!==null||Te.isInstancedMesh&&Se.instancingMorph===!0&&Te.morphTexture===null||Te.isInstancedMesh&&Se.instancingMorph===!1&&Te.morphTexture!==null||Se.envMap!==V||Re.fog===!0&&Se.fog!==Ye||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==Ee.numPlanes||Se.numIntersection!==Ee.numIntersection)||Se.vertexAlphas!==he||Se.vertexTangents!==oe||Se.morphTargets!==Ae||Se.morphNormals!==ut||Se.morphColors!==nt||Se.morphTargetsCount!==Oe||Se.numLightProbeGrids!==Nt(S.state.lightProbeGridArray)?Ge=!0:(Se.outputColorSpace!==Be||Se.toneMapping!==dt)&&(kt=!0):(Ge=!0,Se.__version=Re.version);let sn=Se.currentProgram;(Ge===!0||kt===!0)&&(sn=kt===!0?an(Re,se,Te,Be,dt):dn(Re,se,Te),z&&Re.isNodeMaterial&&z.onUpdateProgram(Re,sn,Se));let li=!1,ui=!1,Bn=!1,Zt=sn.getUniforms(),gn=Se.uniforms;if(ye.useProgram(sn.program)&&(li=!0,ui=!0,Bn=!0),Re.id!==k&&(k=Re.id,ui=!0),li||F!==N){ye.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Zt.setValue(B,"projectionMatrix",N.projectionMatrix),Zt.setValue(B,"viewMatrix",N.matrixWorldInverse);let ae=Zt.map.cameraPosition;ae!==void 0&&ae.setValue(B,Ve.setFromMatrixPosition(N.matrixWorld)),yt.logarithmicDepthBuffer&&Zt.setValue(B,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(Re.isMeshPhongMaterial||Re.isMeshToonMaterial||Re.isMeshLambertMaterial||Re.isMeshBasicMaterial||Re.isMeshStandardMaterial||Re.isShaderMaterial)&&Zt.setValue(B,"isOrthographic",N.isOrthographicCamera===!0),F!==N&&(F=N,ui=!0,Bn=!0)}if(Se.needsLights&&(Xt.state.sunShadowMap.length>0&&Zt.setValue(B,"sunShadowMap",Xt.state.sunShadowMap,u),Xt.state.directionalShadowMap.length>0&&Zt.setValue(B,"directionalShadowMap",Xt.state.directionalShadowMap,u),Xt.state.spotShadowMap.length>0&&Zt.setValue(B,"spotShadowMap",Xt.state.spotShadowMap,u),Xt.state.pointShadowMap.length>0&&Zt.setValue(B,"pointShadowMap",Xt.state.pointShadowMap,u)),Te.isSkinnedMesh){Zt.setOptional(B,Te,"bindMatrix"),Zt.setOptional(B,Te,"bindMatrixInverse");let X=Te.skeleton;X&&(X.boneTexture===null&&X.computeBoneTexture(),Zt.setValue(B,"boneTexture",X.boneTexture,u))}Te.isBatchedMesh&&(Zt.setOptional(B,Te,"batchingTexture"),Zt.setValue(B,"batchingTexture",Te._matricesTexture,u),Zt.setOptional(B,Te,"batchingIdTexture"),Zt.setValue(B,"batchingIdTexture",Te._indirectTexture,u),Zt.setOptional(B,Te,"batchingColorTexture"),Te._colorsTexture!==null&&Zt.setValue(B,"batchingColorTexture",Te._colorsTexture,u));let Yn=Fe.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&Z.update(Te,Fe,sn),(ui||Se.receiveShadow!==Te.receiveShadow)&&(Se.receiveShadow=Te.receiveShadow,Zt.setValue(B,"receiveShadow",Te.receiveShadow)),(Re.isMeshStandardMaterial||Re.isMeshLambertMaterial||Re.isMeshPhongMaterial)&&Re.envMap===null&&se.environment!==null&&(gn.envMapIntensity.value=se.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=LE()),ui){if(Zt.setValue(B,"toneMappingExposure",R.toneMappingExposure),Se.needsLights&&Xn(gn,Bn),Ye&&Re.fog===!0&&Ne.refreshFogUniforms(gn,Ye),Ne.refreshMaterialUniforms(gn,Re,j,Ce,S.state.transmissionRenderTarget[N.id]),Se.needsLights&&Se.numLightProbeGrids>0){let X=v,ae=0;for(let te of S.state.lightProbeGridArray)te.texture!==null&&(X.textures[ae]=te.texture,X.min[ae]=te.boundingBox.min,X.max[ae]=te.boundingBox.max,X.resolution[ae]=te.resolution,X.intensity[ae]=te.intensity,ae++);for(let te in X)X[te].length=ae;gn.probesSH.value=X.textures,gn.probesMin.value=X.min,gn.probesMax.value=X.max,gn.probesResolution.value=X.resolution,gn.probesIntensity.value=X.intensity}Rc.upload(B,St(Se),gn,u)}if(Re.isShaderMaterial&&Re.uniformsNeedUpdate===!0&&(Rc.upload(B,St(Se),gn,u),Re.uniformsNeedUpdate=!1),Re.isSpriteMaterial&&Zt.setValue(B,"center",Te.center),Zt.setValue(B,"modelViewMatrix",Te.modelViewMatrix),Zt.setValue(B,"normalMatrix",Te.normalMatrix),Zt.setValue(B,"modelMatrix",Te.matrixWorld),Re.uniformsGroups!==void 0){let X=Re.uniformsGroups;for(let ae=0,te=X.length;ae<te;ae++){let pe=X[ae];bt.update(pe,sn),bt.bind(pe,sn)}}return sn}function Xn(N,se){N.ambientLightColor.needsUpdate=se,N.sunLights.needsUpdate=se,N.sunLightShadows.needsUpdate=se,N.directionalLights.needsUpdate=se,N.directionalLightShadows.needsUpdate=se,N.pointLights.needsUpdate=se,N.pointLightShadows.needsUpdate=se,N.spotLights.needsUpdate=se,N.spotLightShadows.needsUpdate=se,N.rectAreaLights.needsUpdate=se,N.hemisphereLights.needsUpdate=se}function _i(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(N,se,Fe){let Re=Me.get(N);Re.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,Re.__autoAllocateDepthBuffer===!1&&(Re.__useRenderToTexture=!1),Me.get(N.texture).__webglTexture=se,Me.get(N.depthTexture).__webglTexture=Re.__autoAllocateDepthBuffer?void 0:Fe,Re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,se){let Fe=Me.get(N);Fe.__webglFramebuffer=se,Fe.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(N,se=0,Fe=0){$=N,H=se,_=Fe;let Re=null,Te=!1,Ye=!1;if(N){let Be=Me.get(N);if(Be.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(B.FRAMEBUFFER,Be.__webglFramebuffer),J.copy(N.viewport),K.copy(N.scissor),q=N.scissorTest,ye.viewport(J),ye.scissor(K),ye.setScissorTest(q),k=-1;return}else if(Be.__webglFramebuffer===void 0)u.setupRenderTarget(N);else if(Be.__hasExternalTextures)u.rebindTextures(N,Me.get(N.texture).__webglTexture,Me.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let he=N.depthTexture;if(Be.__boundDepthTexture!==he){if(he!==null&&Me.has(he)&&(N.width!==he.image.width||N.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");u.setupDepthRenderbuffer(N)}}let Pt=N.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Ye=!0);let V=Me.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(V[se])?Re=V[se][Fe]:Re=V[se],Te=!0):N.samples>0&&u.useMultisampledRTT(N)===!1?Re=Me.get(N).__webglMultisampledFramebuffer:Array.isArray(V)?Re=V[Fe]:Re=V,J.copy(N.viewport),K.copy(N.scissor),q=N.scissorTest}else J.copy(et).multiplyScalar(j).round(),K.copy(Ht).multiplyScalar(j).round(),q=re;if(Fe!==0&&(Re=L),ye.bindFramebuffer(B.FRAMEBUFFER,Re)&&ye.drawBuffers(N,Re),ye.viewport(J),ye.scissor(K),ye.setScissorTest(q),Te){let Be=Me.get(N.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+se,Be.__webglTexture,Fe)}else if(Ye){let Be=se;for(let Pt=0;Pt<N.textures.length;Pt++){let V=Me.get(N.textures[Pt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Pt,V.__webglTexture,Fe,Be)}}else if(N!==null&&Fe!==0){let Be=Me.get(N.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Be.__webglTexture,Fe)}k=-1};function Fn(N){let se=Me.get(N);return(se.__readFormat!==N.format||se.__readType!==N.type)&&(se.__readFormat=N.format,se.__readType=N.type,se.__formatReadable=yt.textureFormatReadable(N.format),se.__typeReadable=yt.textureTypeReadable(N.type)),se}this.readRenderTargetPixels=function(N,se,Fe,Re,Te,Ye,Ot,Be=0){if(!(N&&N.isWebGLRenderTarget)){yn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Me.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ot!==void 0&&(Pt=Pt[Ot]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let V=ye.getBoundFramebuffer(B.READ_FRAMEBUFFER);ye.bindFramebuffer(B.READ_FRAMEBUFFER,Pt);try{let he=N.textures[Be],oe=he.format,Ae=he.type;N.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Be);let ut=Fn(he);if(ut.__formatReadable===!1){yn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ut.__typeReadable===!1){yn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=N.width-Re&&Fe>=0&&Fe<=N.height-Te&&B.readPixels(se,Fe,Re,Te,ct.convert(oe),ct.convert(Ae),Ye)}finally{ye.bindFramebuffer(B.READ_FRAMEBUFFER,V)}}},this.readRenderTargetPixelsAsync=async function(N,se,Fe,Re,Te,Ye,Ot,Be=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Me.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ot!==void 0&&(Pt=Pt[Ot]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(se>=0&&se<=N.width-Re&&Fe>=0&&Fe<=N.height-Te){let V=ye.getBoundFramebuffer(B.READ_FRAMEBUFFER);ye.bindFramebuffer(B.READ_FRAMEBUFFER,Pt);let he=N.textures[Be],oe=he.format,Ae=he.type;N.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Be);let ut=Fn(he);if(ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,nt),B.bufferData(B.PIXEL_PACK_BUFFER,Ye.byteLength,B.STREAM_READ),B.readPixels(se,Fe,Re,Te,ct.convert(oe),ct.convert(Ae),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(B.READ_FRAMEBUFFER,V);let dt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Zx(B,dt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,nt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ye),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(nt),B.deleteSync(dt),Ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,se=null,Fe=0){let Re=Math.pow(2,-Fe),Te=Math.floor(N.image.width*Re),Ye=Math.floor(N.image.height*Re),Ot=se!==null?se.x:0,Be=se!==null?se.y:0;u.setTexture2D(N,0),ye.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Fe,0,0,Ot,Be,Te,Ye),ye.unbindTexture()},this.copyTextureToTexture=function(N,se,Fe=null,Re=null,Te=0,Ye=0){let Ot,Be,Pt,V,he,oe,Ae,ut,nt,dt=N.isCompressedTexture?N.mipmaps[Ye]:N.image;if(Fe!==null)Ot=Fe.max.x-Fe.min.x,Be=Fe.max.y-Fe.min.y,Pt=Fe.isBox3?Fe.max.z-Fe.min.z:1,V=Fe.min.x,he=Fe.min.y,oe=Fe.isBox3?Fe.min.z:0;else{let Zt=Math.pow(2,-Te);Ot=Math.floor(N.width*Zt),Be=Math.floor(N.height*Zt),N.isDataArrayTexture?Pt=dt.depth:N.isData3DTexture?Pt=Math.floor(dt.depth*Zt):Pt=1,V=0,he=0,oe=0}Re!==null?(Ae=Re.x,ut=Re.y,nt=Re.z):(Ae=0,ut=0,nt=0);let Tt=ct.convert(se.format),Oe=ct.convert(se.type),Se;se.isData3DTexture?(u.setTexture3D(se,0),Se=B.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(u.setTexture2DArray(se,0),Se=B.TEXTURE_2D_ARRAY):(u.setTexture2D(se,0),Se=B.TEXTURE_2D),ye.activeTexture(B.TEXTURE0),ye.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,se.flipY),ye.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),ye.pixelStorei(B.UNPACK_ALIGNMENT,se.unpackAlignment);let Xt=ye.getParameter(B.UNPACK_ROW_LENGTH),Ge=ye.getParameter(B.UNPACK_IMAGE_HEIGHT),kt=ye.getParameter(B.UNPACK_SKIP_PIXELS),sn=ye.getParameter(B.UNPACK_SKIP_ROWS),li=ye.getParameter(B.UNPACK_SKIP_IMAGES);ye.pixelStorei(B.UNPACK_ROW_LENGTH,dt.width),ye.pixelStorei(B.UNPACK_IMAGE_HEIGHT,dt.height),ye.pixelStorei(B.UNPACK_SKIP_PIXELS,V),ye.pixelStorei(B.UNPACK_SKIP_ROWS,he),ye.pixelStorei(B.UNPACK_SKIP_IMAGES,oe);let ui=N.isDataArrayTexture||N.isData3DTexture,Bn=se.isDataArrayTexture||se.isData3DTexture;if(N.isDepthTexture){let Zt=Me.get(N),gn=Me.get(se),Yn=Me.get(Zt.__renderTarget),X=Me.get(gn.__renderTarget);ye.bindFramebuffer(B.READ_FRAMEBUFFER,Yn.__webglFramebuffer),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let ae=0;ae<Pt;ae++)ui&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Me.get(N).__webglTexture,Te,oe+ae),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Me.get(se).__webglTexture,Ye,nt+ae)),B.blitFramebuffer(V,he,V+Ot,he+Be,Ae,ut,Ae+Ot,ut+Be,B.DEPTH_BUFFER_BIT,B.NEAREST);ye.bindFramebuffer(B.READ_FRAMEBUFFER,null),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Te!==0||N.isRenderTargetTexture||Me.has(N)){let Zt=Me.get(N),gn=Me.get(se);ye.bindFramebuffer(B.READ_FRAMEBUFFER,I),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let Yn=0;Yn<Pt;Yn++)ui?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Zt.__webglTexture,Te,oe+Yn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Zt.__webglTexture,Te),Bn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,gn.__webglTexture,Ye,nt+Yn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gn.__webglTexture,Ye),Te!==0?B.blitFramebuffer(V,he,V+Ot,he+Be,Ae,ut,Ae+Ot,ut+Be,B.COLOR_BUFFER_BIT,B.NEAREST):Bn?B.copyTexSubImage3D(Se,Ye,Ae,ut,nt+Yn,V,he,Ot,Be):B.copyTexSubImage2D(Se,Ye,Ae,ut,V,he,Ot,Be);ye.bindFramebuffer(B.READ_FRAMEBUFFER,null),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Bn?N.isDataTexture||N.isData3DTexture?B.texSubImage3D(Se,Ye,Ae,ut,nt,Ot,Be,Pt,Tt,Oe,dt.data):se.isCompressedArrayTexture?B.compressedTexSubImage3D(Se,Ye,Ae,ut,nt,dt.width,dt.height,Pt,Tt,dt.data):B.texSubImage3D(Se,Ye,Ae,ut,nt,Ot,Be,Pt,Tt,Oe,dt):N.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ye,Ae,ut,Ot,Be,Tt,Oe,dt.data):N.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ye,Ae,ut,dt.width,dt.height,Tt,dt.data):B.texSubImage2D(B.TEXTURE_2D,Ye,Ae,ut,Ot,Be,Tt,Oe,dt);ye.pixelStorei(B.UNPACK_ROW_LENGTH,Xt),ye.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ge),ye.pixelStorei(B.UNPACK_SKIP_PIXELS,kt),ye.pixelStorei(B.UNPACK_SKIP_ROWS,sn),ye.pixelStorei(B.UNPACK_SKIP_IMAGES,li),Ye===0&&se.generateMipmaps===!0&&se.mipmapsAutoUpdate===!0&&B.generateMipmap(Se),ye.unbindTexture()},this.initRenderTarget=function(N){Me.get(N).__webglFramebuffer===void 0&&u.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?u.setTextureCube(N,0):N.isData3DTexture?u.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?u.setTexture2DArray(N,0):u.setTexture2D(N,0),ye.unbindTexture()},this.resetState=function(){H=0,_=0,$=null,ye.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ar}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Wn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wn._getUnpackColorSpace()}};var Nn=[.6101936608636911,.7086119932610606,.3543059966305303],u0=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],co=[-.42,1.06,1.3],va={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},_a={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2,robot:7.5,baby:2.6,signDino:17},eh={daisy:12.5,bloom:10.5,tulip:10,wattle:12,brush:12,toadstool:6,tuft:5,clover:3.2,ladybird:2,can:9,snapPot:8.5,signBee:17},cl={fig:14,fanpalm:12,treefern:8.5,bigleaf:5,fern:2.6,hibiscus:4,scute:2.8,walker:9,crocFace:24,thicket:8,banana:6.5,signCroc:17},ul={sheep:2.4,graze:2.4,doze:2,turbine:20,shed:15,fence:4.6,bale:2.8,pine:12,homestead:10,signpost:9,bigBody:26,swing:20,posy:1.7,spike:1.8,snowman:4.6,welcome:13,gum1:11,gum2:11,gum3:8,rock1:1.9,cow:3.8,cowGraze:3.8},th={ute:[-.766,-.828,.453,.719],gum1:[-.938,-.68,.195,.195],gum2:[-.992,-.688,.203,.203],gum3:[-.961,-.664,.273,.273],spinifex:[-.992,-.984,.992,.977],rock1:[-.945,-.953,.992,.945],rock2:[-.984,-.93,1,.953],mound:[-.695,-.57,.656,.563],dune:[-.93,-.492,.945,.531],daisy:[-1,-.797,.195,.172],bloom:[-1,-.797,.328,.203],tulip:[-.977,-.906,.289,.367],wattle:[-.977,-.867,.211,.18],brush:[-1,-.836,.203,.18],toadstool:[-.914,-.703,.422,.359],tuft:[-.891,-.594,.43,.438],clover:[-.93,-.711,.93,.82],ladybird:[-.977,-.977,.977,.984],can:[-.852,-.57,.398,.398],snapPot:[-.938,-.75,.352,.344],signBee:[-1,-.906,.578,.148],fig:[-.938,-.68,.313,.336],fanpalm:[-.922,-.664,.227,.211],treefern:[-.93,-.672,.305,.297],bigleaf:[-1,-.852,.594,.633],fern:[-1,-.992,1,1],hibiscus:[-.992,-.82,.828,.766],scute:[-.867,-.961,.883,.953],walker:[-.992,-.742,.297,.289],crocFace:[-.75,-.75,.5,.813],thicket:[-1,-.727,.875,.578],banana:[-1,-1,.344,.406],signCroc:[-1,-.703,.625,.172],sheep:[-.875,-.914,.766,.859],graze:[-.859,-.977,.859,.859],doze:[-.938,-.992,.938,.977],turbine:[-.969,-.711,.188,.188],shed:[-.906,-.961,.531,.547],fence:[-1,-.352,.938,.344],bale:[-1,-.797,.781,.789],pine:[-.961,-.672,.195,.195],homestead:[-.813,-.586,.852,.477],signpost:[-1,-.602,.273,.25],bigBody:[-1,-.672,.375,.211],swing:[-.969,-.711,.188,.188],posy:[-.992,-.992,1,1],spike:[-1,-.969,.969,.961],snowman:[-1,-.797,.617,.594],welcome:[-1,-.719,.742,.188],cow:[-1,-1,.516,.68],cowGraze:[-.789,-.953,.594,.813]},Ny=[2.073639537722758,-2.073639537722758],Uy={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},Js={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#c4875a",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#e58f8a",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#cfa56c",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc",bread:"#f6dfb2",crust:"#c9843f",snag:"#a4502b",sauce:"#d92b20",fish:"#ff8f3a",fishFin:"#f4682a",stem:"#5a9c3c",stemDark:"#4f8c34",leafy:"#86bf48",petalWhite:"#fbf3e8",petal:"#f37fb4",tulip:"#ea4a5e",wattle:"#fbd02a",wattleLeaf:"#7ea25a",brush:"#df2a3b",brushTip:"#ffb84a",toad:"#e2382d",stalk:"#f3e4cc",blade:"#6fb23f",bladeTip:"#b7dc66",tin:"#c9523a",tinRim:"#9ad4e8",terra:"#c9683c",terraRim:"#dc8150",soil:"#5b3b2b",snap:"#64b53d",snapDark:"#3f8e37",snapPink:"#f0638e",bee:"#ffc41f",beeDark:"#3b2a31",wing:"#e2f1f6",grub:"#9ad14d",grubFoot:"#f5a42d",jungle:"#46a04a",jungleVein:"#8fcf62",picket:"#f8efe1",flutter:"#f58cc2",croc:"#6fa552",crocDark:"#3f7d49",crocPale:"#b9d27e",bark2:"#94604f",bark2Pale:"#bd8465",canopy:"#2f9d62",canopyLight:"#6cc258",palm:"#3fb163",palmDark:"#1f8157",frond:"#7ccb52",frondDark:"#2f9455",vine:"#4c9b45",hib:"#ff7fbe",hibDeep:"#d8488f",moon:"#fbe7ae",moonDent:"#c9a570",moonPink:"#ff9db6",ink:"#3b2a4a",star:"#ffe27a",eyeGold:"#ffc936",iris:"#58c27a",wool:"#fbf4e6",woolDark:"#4a3a44",gust:"#e4eefb",zed:"#f2ecff",fleece:"#fbf3e2",fleeceShade:"#e9dcc4",face:"#e8bd9c",faceLight:"#f4d6bd",hoof:"#6b4a3c",horn2:"#a87a48",skyBoard:"#6fb7e6",grassBoard:"#69ab3c",white2:"#f7f5f0",steel2:"#cfd8e2",tinPale:"#dc6f50",timber:"#b98250",timberDark:"#8c5a35",rail:"#cfa878",railDark:"#a67c50",straw:"#eac25a",strawDark:"#cf9e3c",pine:"#2f7d4d",pinePale:"#4fa35f",down:"#7dbb45",downPale:"#a5d160",downGold:"#dccb5a",downDark:"#5da041",creamWall:"#f4e6c8",tray2:"#f2efe6",posy:"#f48fc0",snow:"#f4f7fc",snowBlue:"#dbe6f5",carrot:"#f2852e",scarf:"#e2453a",cowWhite:"#f8f1e4",cowBlack:"#3b3436",cowBrown:"#a4552f",cowBrown2:"#8a4426",muzzle:"#eda79c",roo2:"#a86d44",rooBelly:"#ecd0ab",rooDark:"#5f4232",joey:"#d69c6c",wagonBody:"#dfc08c",wagonRoof:"#f6f1e6",swag:"#5f7f4a",jerry:"#d8402c",taxiBody:"#f8c51f",taxiSign:"#ff9d2e",limoBody:"#f7f3ee",limoRoof:"#ece5da",busTop:"#f7f4ec",busBlue:"#2f7fd0",busGold:"#f9c32b",signRed:"#dd3127",farmRed:"#d92f22",dumpYellow:"#f2a713",dumpDark:"#c47f0c",ore:"#b8482a",oreLight:"#cf6238",digOrange:"#f0781c",digDark:"#4a4453",postRed:"#dc2c22",crate:"#3b8fd8",crateDark:"#2c74b8",whip:"#ff8a1e",hoverRed:"#e23222",hoverYellow:"#fccb22",skirting:"#3a3548",hull:"#6fa8dc",hullPale:"#dfe9f2",shipRed:"#e8402e",starGold:"#ffd23c",hideWhite:"#f8f3e8",hideBlack:"#36303a",cowPink:"#f0a79a",horsey:"#fbf7f2",horseyShade:"#eadff0",maneBlue:"#7cc4ee",manePurple:"#b48be6",manePink:"#f79cc8",maneGold:"#ffd76a",hornGold:"#f8bf2c",camelTan:"#d49a5a",camelLight:"#e8bd84",camelTuft:"#a56a36",rugBlue:"#3a7fc4",rugRed:"#cf3b2c",rugCream:"#f4e2bf",lash:"#4a3226"};var{sin:h0,cos:Fy,abs:DE,PI:sh}=Math,ko=(n,e,t)=>{let i=t<=n?0:t>=e?1:(t-n)/(e-n);return i*i*(3-2*i)},NE=480,ba=2*sh/NE,Zs=[[8,1,.9],[2.6,3,2.2]],Oy=34,nh=[180,330],ih=[870,1020],f0=204;var ky=5.6,Kn=n=>n<=nh[0]||n>=ih[1]?0:Oy*(ko(nh[0],nh[1],n)-ko(ih[0],ih[1],n)),ci=n=>Zs[0][0]*h0(Zs[0][1]*ba*n+Zs[0][2])+Zs[1][0]*h0(Zs[1][1]*ba*n+Zs[1][2]),hl=(n,e)=>ci(n)+e*Kn(n),gt={on:!1,shift:0,m:0,lane:0};function Pr(n,e){let t=gt.on&&n>330&&n<870,i=gt.on?Kn(n):0,s=DE(e)-i,r=0;if(t&&(r=ko(0,.9,.5+.5*Fy((n-375)/90*2*sh))*ky*(1-ko(-22,-3,e))*(1-ko(34,106,s))+(.5-.5*Fy((n-330)/60*2*sh))*.9*ko(3,22,e)*(1-ko(30,70,s))),s>15&&s<104){let o=e<0?0:2.1;r+=ko(15,58,s)*(1-ko(62,104,s))*(5.2+3.1*h0(n*ba*3+o)+1.5*h0(n*ba*7+o*2.3))}return r}var Is=(n,e)=>{let t=gt.shift-e;return Pr(t,n-ci(t))},Cs=n=>{let e=n.toFixed(9).replace(/0+$/,"");return e.endsWith(".")?e+"0":e},zy=`
uniform vec2 uHills; /* 0: no hills here. 1: a farm road without the split. 2: with it. And how far run is ahead of the loop */
float hillMid(float s) { return ${Cs(Zs[0][0])} * sin(${Cs(Zs[0][1]*ba)} * s + ${Cs(Zs[0][2])}) + ${Cs(Zs[1][0])} * sin(${Cs(Zs[1][1]*ba)} * s + ${Cs(Zs[1][2])}); }
float hill(vec2 p) {
  float run = uHills.y - p.y, u = p.x - hillMid(run), on = uHills.x > 1.5 ? 1.0 : 0.0, g = on * ${Cs(Oy)} * (smoothstep(${Cs(nh[0])}, ${Cs(nh[1])}, run) - smoothstep(${Cs(ih[0])}, ${Cs(ih[1])}, run)), inside = on * step(330.0, run) * step(run, 870.0), e = abs(u) - g, side = u < 0.0 ? 0.0 : 2.1;
  float big = smoothstep(0.0, 0.9, 0.5 + 0.5 * cos((run - 375.0) * ${Cs(2*sh/90)})), low = 0.5 - 0.5 * cos((run - 330.0) * ${Cs(2*sh/60)});
  return inside * (big * ${Cs(ky)} * (1.0 - smoothstep(-22.0, -3.0, u)) * (1.0 - smoothstep(34.0, 106.0, e)) + low * 0.9 * smoothstep(3.0, 22.0, u) * (1.0 - smoothstep(30.0, 70.0, e))) + smoothstep(15.0, 58.0, e) * (1.0 - smoothstep(62.0, 104.0, e)) * (5.2 + 3.1 * sin(run * ${Cs(ba*3)} + side) + 1.5 * sin(run * ${Cs(ba*7)} + side * 2.3));
}
`;var zo=n=>{let e=[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255);return new ue(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var fl=new ue(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),UE="#f2b067",Sn=(...n)=>new ue(...n),Ps=[{sky:[Sn(.957,.694,.396),Sn(.892,.7,.462),Sn(.725,.69,.625),Sn(.44,.655,.735),Sn(.285,.615,.755),Sn(1,.885,.63)],light:{uSunC:Sn(1.12,.9,.66),uSkyC:Sn(.4,.42,.56),uGndC:Sn(.46,.24,.16),uRimC:Sn(1,.55,.22),uFogC:zo(UE)},dust:[.8,.29,.12]},{sky:[Sn(.985,.8,.765),Sn(.955,.795,.8),Sn(.825,.79,.86),Sn(.555,.745,.9),Sn(.36,.665,.88),Sn(1,.945,.84)],light:{uSunC:Sn(1.1,.97,.8),uSkyC:Sn(.44,.47,.6),uGndC:Sn(.3,.34,.17),uRimC:Sn(.95,.66,.46),uFogC:zo("#f3cbbd")},dust:[.5,.25,.12]},{sky:[Sn(.975,.62,.66),Sn(.83,.525,.73),Sn(.56,.415,.76),Sn(.34,.335,.69),Sn(.185,.215,.53),Sn(.9,.7,.86)],light:{uSunC:Sn(1,.93,.98),uSkyC:Sn(.46,.46,.76),uGndC:Sn(.27,.27,.34),uRimC:Sn(.85,.66,1),uFogC:zo("#c08fc4")},mist:zo("#d3bfdb"),dust:[.42,.21,.17]},{sky:[Sn(.975,.93,.815),Sn(.9,.915,.87),Sn(.745,.865,.92),Sn(.455,.725,.925),Sn(.255,.59,.88),Sn(1,.965,.84)],light:{uSunC:Sn(1.13,1.02,.82),uSkyC:Sn(.43,.5,.62),uGndC:Sn(.31,.36,.18),uRimC:Sn(.95,.8,.54),uFogC:zo("#dfe5d6")},dust:[.56,.33,.16],dusk:[.36,.26,.34],snow:[Sn(.93,.925,.945),Sn(.89,.905,.94),Sn(.825,.865,.93),Sn(.69,.775,.89),Sn(.56,.675,.84),Sn(.985,.96,.945)]}],Mt={uL:{value:new ue(...Nn)},uSunDir:{value:fl.clone()},uSunC:{value:Ps[0].light.uSunC.clone()},uSkyC:{value:Ps[0].light.uSkyC.clone()},uGndC:{value:Ps[0].light.uGndC.clone()},uRimC:{value:Ps[0].light.uRimC.clone()},uFogC:{value:Ps[0].light.uFogC.clone()},uTex:{value:null},uDent:{value:null},uBend:{value:0},uHeave:{value:new mi},uHills:{value:new Pn},uSnow:{value:0},uSoft:{value:null},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uDusk:{value:Sn(.36,.15,.27)},uMoon:{value:0},uWet:{value:0},uMist:{value:0},uSky:{value:Ps[0].sky}};function Hy(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],i=new Float32Array(4096),s=7;for(let a=0;a<4096;a++)s=s*16807%2147483647,i[a]=s/2147483647;let r=(a,c,g)=>i[a*57+c*911+g*1733+a*c%13*71&4095],o=new Float32Array(256*256*4);for(let[a,c]of t)for(let g=0;g<256;g++){let m=g/256*a,h=Math.floor(m),x=(h+1)%a,w=m-h;w=w*w*(3-2*w);for(let A=0;A<256;A++){let f=A/256*a,d=Math.floor(f),y=(d+1)%a,b=f-d;b=b*b*(3-2*b);for(let v=0;v<4;v++){let T=r(d,h,v+a),S=r(y,h,v+a),p=r(d,x,v+a),M=r(y,x,v+a),D=T+(S-T)*b;o[(g*256+A)*4+v]+=c*(D+(p+(M-p)*b-D)*w)}}}for(let a=0;a<o.length;a++)e[a]=Math.max(0,Math.min(255,o[a]*255));let l=new hr(e,256,256,zs);return l.wrapS=l.wrapT=ha,l.magFilter=Ui,l.minFilter=Ir,l.generateMipmaps=!0,l.anisotropy=2,l.needsUpdate=!0,l}var Zm=n=>n<0?0:n>1?1:n*n*(3-2*n);function Vy(){let t=new Float32Array(262144),i=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,l=(A,f,d)=>{let y=Float32Array.from({length:f*f},o);for(let b=0;b<512;b++){let v=b/512*f,T=v|0,S=(T+1)%f,p=v-T;p=p*p*(3-2*p);for(let M=0;M<512;M++){let D=M/512*f,R=D|0,P=(R+1)%f,z=D-R;z=z*z*(3-2*z);let L=y[T*f+R],I=y[T*f+P],O=y[S*f+R],H=y[S*f+P],_=L+(I-L)*z;A[b*512+M]+=d*(_+(O+(H-O)*z-_)*p-.5)}}};l(i,5,.75),l(i,13,.45),l(t,7,9),l(t,19,2.2);let a=Array.from({length:6},()=>o()*9);for(let A=0;A<120;A++){let f=o()*6.283,d=Math.cos(f),y=Math.sin(f),b=A%9===2,v=b?48+o()*30:24+o()*30,T=b?19+o()*9:v*(.6+o()*.3),S=Math.floor(o()*512),p=Math.floor(o()*512),M=2.3+o()*2.4,D=(o()-.5)*2.6,R=o()*9,P=A%11===3,z=Math.ceil(v*1.35),L=t[p*512+S];for(let I=-z;I<=z;I++)for(let O=-z;O<=z;O++){let H=(O*d+I*y)/v,_=(I*d-O*y)/T,$=1+.1*Math.sin(Math.atan2(_,H)*2+R)+.06*Math.sin(Math.atan2(_,H)*3+R*2),k=Math.sqrt(H*H+_*_)/$;if(k>1.34)continue;let F=(p+I&511)*512+(S+O&511),J=Zm((1.12-k)/.62)*.82,K=Math.exp(-(k-1.06)*(k-1.06)*26);t[F]+=(L-M*(1-k*k*.8)+D*H-t[F])*J+.42*K,P&&k<.7&&(t[F]+=.17*Zm((.7-k)/.4)*Math.sin(I*1.15+5*Math.exp(-O*O/160)+Math.sin(O*.2+a[A%6])*1.4)*Zm(.5+.7*Math.sin(O*.31+R)+.6*Math.sin(I*.23+R*2)))}}for(let A=0;A<16;A++){let f=o()*512,d=o()*512,y=o()*6.283,b=(o()-.5)*.12,v=7+o()*16;for(let T=0;T<v;T++){y+=b,f+=Math.cos(y),d+=Math.sin(y);let S=Math.sin((T+.5)/v*Math.PI);for(let p=-4;p<=4;p++)for(let M=-4;M<=4;M++){let D=Math.round(f)+M-f,R=Math.round(d)+p-d,P=D*D+R*R;t[(Math.round(d)+p&511)*512+(Math.round(f)+M&511)]-=.16*S*Math.exp(-P/2.6)}}}l(t,59,.4),l(t,101,.16);let c=A=>A/(1+Math.abs(A)*1.7),g=A=>Math.max(0,Math.min(255,Math.round(A*255)));for(let A=0;A<512;A++)for(let f=0;f<512;f++){let d=A*512+f,y=t[A*512+(f+1&511)]-t[A*512+(f-1&511)],b=t[(A+1&511)*512+f]-t[(A-1&511)*512+f];s[d*4]=g(.5+c(y*.44)),s[d*4+1]=g(.5+c(b*.44)),s[d*4+2]=g(.55+t[d]*.045),s[d*4+3]=g(.5+i[d])}let m=new hr(s,512,512,zs);m.wrapS=m.wrapT=ha,m.magFilter=Ui,m.minFilter=Ir,m.generateMipmaps=!0,m.anisotropy=2,m.needsUpdate=!0;let h=512/4,x=new Uint8Array(h*h*4);for(let A=0;A<h;A++)for(let f=0;f<h;f++)for(let d=0;d<4;d++){let y=0;for(let b=-2;b<6;b++)for(let v=-2;v<6;v++)y+=s[((A*4+b&511)*512+(f*4+v&511))*4+d];x[(A*h+f)*4+d]=Math.round(y/64)}let w=new hr(x,h,h,zs);return w.wrapS=w.wrapT=ha,w.magFilter=w.minFilter=Ui,w.needsUpdate=!0,Mt.uSoft.value=w,m}var Wy=25,Km=36e-5,FE=(n,e,t)=>Km*Math.max(0,Math.hypot(n-t.x,e-t.z)-Wy)**2,wa=44,Gy=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${wa}.0, d)); }`,qy=12*Math.PI/480,oh=n=>{let e=Mt.uHeave.value;return e.x*(.5-.5*Math.cos(n*qy+e.y))},jm=(n,e,t)=>oh(e)+(Mt.uHills.value.x?Is(n,e):0)-Mt.uHeave.value.z*Math.min(50,Math.max(0,Math.abs(n-t.x)-14))**2,Pc=(n,e,t)=>jm(n,e,t)-FE(n,e,t),p0=`uniform float uBend; uniform vec4 uHeave; ${zy}
#ifdef HIGH
attribute float high;
#endif
vec3 bend(vec3 w, float hang) {
  vec2 q = w.xz - cameraPosition.xz; float r = length(q), d = max(r - ${Wy}.0, 0.0), e = clamp(abs(q.x) - 14.0, 0.0, 50.0);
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
  w.y += uHeave.x * (0.5 - 0.5 * cos(w.z * ${qy.toFixed(8)} + uHeave.y)) * (1.0 - smoothstep(170.0, 235.0, r)) - uBend * d * d - uHeave.z * e * e; return w;
}
vec3 bend(vec3 w) { return bend(w, 0.0); }
`,OE=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${Gy}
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
${p0}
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
}`,kE=`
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
}`;function _t({tint:n=[1,1,1],lump:e=.5,freq:t=.62,glow:i=0,ground:s=!1,water:r=!1,neck:o=null,paint:l=!1,coat:a=!1,round:c=l,backdrop:g=!1,up:m=!1,haze:h=.3,tracks:x=!1,foam:w=!1,melt:A=!1,baked:f=!1,stiff:d=!1,snowy:y=!1,high:b=!1}={}){let v=new Wi({vertexShader:OE,fragmentShader:kE,defines:{},uniforms:{...Mt,uTint:{value:new ue(...n)},uLump:{value:e},uFreq:{value:t},uGlow:{value:i},uHaze:{value:h}}});return(s||r)&&(v.defines.GROUND=1),r&&(v.defines.WATER=1),o&&(v.defines.NECK=1,v.uniforms.uP={value:o}),(l||a)&&(v.defines.PAINT=1,v.uniforms.uKind={value:0}),a&&(v.defines.COAT=1),c&&(v.defines.ROUND=1),g&&(v.defines.BACKDROP=1),m&&(v.defines.UP=1),x&&(v.defines.TRACKS=1),w&&(v.defines.FOAM=1),f&&(v.defines.BAKED=1),d&&(v.defines.STIFF=1),y&&(v.defines.SNOWY=1),b&&(v.defines.HIGH=1),A&&(v.defines.MELT=1,v.uniforms.uMelt={value:new ue(...A)}),v}function jn(n,e=.62,t=!1){return new Wi({defines:t?{BAKED:1,STIFF:1}:{},blending:md,blendSrc:Hu,blendDst:xd,blendSrcAlpha:Hu,blendDstAlpha:gd,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:n},k:{value:e},uShade:Mt.uShade,uDusk:Mt.uDusk,uBend:Mt.uBend,uHeave:Mt.uHeave,uHills:Mt.uHills,uMist:Mt.uMist},vertexShader:`varying vec3 vT; ${p0} ${Gy}
    void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); if (uHills.x > 0.5) { vec3 c = cameraPosition - w.xyz; float l = length(c); w.xyz += c * min(0.5, (0.25 + 0.035 * l) / l); } /* among hills a shadow can be hidden behind one, so its depth counts, but it's held a little towards you, clear of the grass */ gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; uniform vec3 uDusk; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), uDusk, texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function Xy(){let n=new vt(new Uu(1,48,20,0,Math.PI*2,0,Math.PI*.6),new Wi({side:gs,depthWrite:!1,uniforms:{uSoft:Mt.uSoft,uSunDir:Mt.uSunDir,uFogC:Mt.uFogC,uStorm:Mt.uStorm,uFlash:Mt.uFlash,uMist:Mt.uMist,uSky:Mt.uSky,uMoon:Mt.uMoon},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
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
      }`}));return n.frustumCulled=!1,n.renderOrder=-10,n}function ah(n){let e=new Uint32Array(n,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e))),i=4+e,s={};for(let r in t){if(r==="_spots")continue;let o=t[r],l=new Int16Array(n,i+o.p,o.n*4),a=new Float32Array(o.n*3),c=o.s/32767;for(let g=0;g<o.n;g++)a[g*3]=l[g*4]*c,a[g*3+1]=l[g*4+1]*c,a[g*3+2]=l[g*4+2]*c;s[r]={n:o.n,pos:a,nrm:new Int8Array(n,i+o.r,o.n*4),col:new Uint8Array(n,i+o.c,o.n*4),idx:new Uint16Array(n,i+o.i,o.t)}}return s}function qt(n){let e=new Ri;return e.setAttribute("position",new ti(n.pos,3)),e.setAttribute("nrm",new ti(n.nrm,4,!0)),e.setAttribute("col",new ti(n.col,4,!0)),n.high&&e.setAttribute("high",new ti(n.high,1,!0)),e.setIndex(new ti(n.idx,1)),e.computeBoundingSphere(),e}function Ci(n){let e=0,t=0;for(let o of n)e+=o.m.n,t+=o.m.idx.length;let i={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)};n.some(o=>o.foot!==void 0)&&(i.high=new Uint16Array(e));let s=0,r=0;for(let{m:o,x:l=0,y:a=0,z:c=0,s:g=1,r:m=0,tint:h=1,foot:x=0}of n){let w=Math.cos(m)*g,A=Math.sin(m)*g,f=Math.cos(m),d=Math.sin(m);for(let y=0;y<o.n;y++){let b=s+y,v=o.pos[y*3],T=o.pos[y*3+2],S=o.nrm[y*4],p=o.nrm[y*4+2];i.pos[b*3]=v*w+T*A+l,i.pos[b*3+1]=o.pos[y*3+1]*g+a,i.pos[b*3+2]=T*w-v*A+c,i.high&&(i.high[b]=Math.max(0,Math.min(1,(i.pos[b*3+1]-x)/16))*65535),i.nrm[b*4]=S*f+p*d,i.nrm[b*4+1]=o.nrm[y*4+1],i.nrm[b*4+2]=p*f-S*d,i.nrm[b*4+3]=o.nrm[y*4+3];for(let M=0;M<3;M++)i.col[b*4+M]=Math.min(255,o.col[y*4+M]*h);i.col[b*4+3]=o.col[y*4+3]}for(let y=0;y<o.idx.length;y++)i.idx[r+y]=o.idx[y]+s;s+=o.n,r+=o.idx.length}return i}function m0(n){let e=n.slice().sort((a,c)=>(c.key??c.z??0)-(a.key??a.z??0)),t=Ci(e),i=e.length,s={z0:new Float32Array(i),z1:new Float32Array(i),x0:new Float32Array(i),x1:new Float32Array(i),at:new Uint32Array(i+1)},r=0,o=0;e.forEach(({m:a},c)=>{let g=1e9,m=-1e9,h=1e9,x=-1e9;for(let w=r;w<r+a.n;w++){let A=t.pos[w*3],f=t.pos[w*3+2];f<g&&(g=f),f>m&&(m=f),A<h&&(h=A),A>x&&(x=A)}s.x0[c]=h,s.x1[c]=x,s.z0[c]=g,s.z1[c]=m,r+=a.n,s.at[c+1]=o+=a.idx.length});let l=qt(t);return l.marks=s,l}function g0(n,e=3){let t=n.idx.length/3,i=new Int16Array(t),s=new Float32Array(t),r=1e9,o=-1e9;for(let h=0;h<t;h++){let[x,w,A]=[0,1,2].map(f=>n.pos[n.idx[h*3+f]*3+2]);s[h]=Math.min(x,w,A),i[h]=Math.floor(-Math.max(x,w,A)/e),r=Math.min(r,i[h]),o=Math.max(o,i[h])}let l=o-r+1,a={z0:new Float32Array(l).fill(1e9),z1:new Float32Array(l),at:new Uint32Array(l+1)},c=new n.idx.constructor(n.idx.length);for(let h=0;h<t;h++)a.at[i[h]-r+1]+=3;for(let h=0;h<l;h++)a.at[h+1]+=a.at[h];let g=a.at.slice();for(let h=0;h<t;h++){let x=i[h]-r;c.set(n.idx.subarray(h*3,h*3+3),g[x]),g[x]+=3,a.z0[x]=Math.min(a.z0[x],s[h])}for(let h=0;h<l;h++)a.z1[h]=-(h+r)*e;let m=qt({...n,idx:c});return m.marks=a,m}var qr=[0,0],rh=({z0:n,z1:e},t,i,s=0,r=n.length)=>{for(;s<r&&(n[s]>i||e[s]<t);)s++;for(;r>s&&(n[r-1]>i||e[r-1]<t);)r--;return qr[0]=s,qr[1]=r,r>s},By=({x0:n,x1:e,z0:t,z1:i},s,r,o)=>{for(let[l,a,c]of o)if(l*(l>0?e[s]:n[s])+a*((a>0?i[s]:t[s])+r)+c<-2.5)return!1;return!0},zE=(n,e,{sides:t})=>{let[i,s]=qr;for(;i<s&&!By(n,i,e,t);)i++;for(;s>i&&!By(n,s-1,e,t);)s--;return qr[0]=i,qr[1]=s,s>i},uo=new ue,d0=new ue;function Yy(n,e,t){let i=n.position.z,s=i,r=i;n.updateMatrixWorld(),n.getWorldDirection(d0);for(let a of[-1,1])for(let c of[-1,1]){uo.set(a,c,.5).unproject(n).sub(n.position);let g=i+uo.z*e/uo.dot(d0);s=Math.min(s,g),r=Math.max(r,g)}t.lo=s-3,t.hi=r+3,t.z=i;let{x:o,y:l}=n.position;for(let a of[0,1]){let c=0,g=0,m=-1e9;for(let x of[-1,1]){uo.set(a?1:-1,x,.5).unproject(n).sub(n.position);let w=Math.hypot(uo.x,uo.z),A=(a?uo.z:-uo.z)/w,f=(a?-uo.x:uo.x)/w,d=A*d0.x+f*d0.z;d>m&&(m=d,c=A,g=f)}let h=t.sides[a];h[0]=c,h[1]=g,h[2]=-(c*o+g*i)}return t}function $y(n,e,{lo:t,hi:i}){if(rh(n.geometry.marks,t-e,i-e)){let{at:s}=n.geometry.marks;n.geometry.setDrawRange(s[qr[0]],s[qr[1]]-s[qr[0]]),n.visible=!0}else n.visible=!1}function x0(n,e,t,i,s,r,o,l){let a=n.geometry,c=a.marks,g=t.z-e,m=Math.max(t.lo-e,s&&!i?g+s:g-r),h=Math.min(t.hi-e,s&&i?g-s:g+r);if(!rh(c,m,h)||!zE(c,e,t)){n.visible=!1;return}let[x,w]=qr,A=w,f=w,d=w,y=w;o&&rh(c,i?g-o[1]:-1e9,i?1e9:g+o[1],x,w)&&([A,f]=qr),l&&(i?rh(c,-1e9,g-l[0],x,w):rh(c,g+l[0],1e9,x,w))&&([d,y]=qr);let b=n.pool||=Array.from({length:5},()=>({start:0,count:0,materialIndex:0})),v=a.groups,T=0,S=x;for(v.length=0;S<w&&T<5;){let p=S>=A&&S<f,M=!p&&S>=d&&S<y,D=p?1:M?n.material.length>2?2:1:0,R=w;for(let z of[A,f,d,y])z>S&&z<R&&(R=z);let P=b[T];T&&b[T-1].materialIndex===D?b[T-1].count+=c.at[R]-c.at[S]:(P.start=c.at[S],P.count=c.at[R]-c.at[S],P.materialIndex=D,v.push(P),T++),S=R}n.visible=!0}var hn=480,Vt=60,qn=4.7,Ks=450,Zy=8,dl=205,Ea=275,mr=160,Bs=62,Jy=(n,e)=>(n=(n%hn+hn)%hn,Math.abs(n-Ks)<17||Math.abs(n-Bs)<5&&Math.abs(e)<17||Math.abs(n-dl)<17&&Math.abs(e)<24||Math.abs(n-Ea)<14&&e>2&&e<15||Math.abs(n-mr)<14&&Math.abs(e)<9),Bo=Math.PI*2/hn,Ky=[[[15,1,0],[6,3,1]],[[9,2,.6],[4.5,3,2.4]],[[12,2,.5236],[4,5,.5236]],Zs],[Sa,Ma]=Ky[0],Xr=n=>{[Sa,Ma]=Ky[n]},mn=n=>Sa[0]*Math.sin(Sa[1]*Bo*n+Sa[2])+Ma[0]*Math.sin(Ma[1]*Bo*n+Ma[2])+(gt.m?gt.m*Kn(n+gt.shift):0),Ls=n=>Sa[0]*Sa[1]*Bo*Math.cos(Sa[1]*Bo*n+Sa[2])+Ma[0]*Ma[1]*Bo*Math.cos(Ma[1]*Bo*n+Ma[2])+(gt.m?gt.m*(Kn(n+gt.shift+.5)-Kn(n+gt.shift-.5)):0),ss=n=>()=>(n=n*16807%2147483647,n/2147483647),Lc=(n,e)=>.22*Math.sin(Bo*17*n+e)+.14*Math.sin(Bo*41*n+e*2.3)+.075*Math.sin(Bo*97*n+e*5.1),On=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),ng=On("#ff9d5c"),jy=On("#c45f40"),BE=On("#ad4f36"),HE=On("#db7a50"),VE=[ng,jy,BE,HE],ig=([n,e,t,i])=>[[-qn-.16,0,.15,n,1],[-qn-.03,.02,1.1,n,1],[-qn,.05,1.5,i,1],[-qn+.14,.13,.55,i,1],[-qn+.36,.15,-.1,e,1],[-qn+.68,.07,-.32,e,1],[-qn+1.15,0,-.04,e,1],[-1.62,.02,.1,e],[-1.42,.02,-.55,e,0,.3],[-1.28,0,-.2,t,0,1],[-.68,0,.2,t,0,1],[-.54,.02,.55,e,0,.3],[-.34,.02,-.1,e],[.34,.02,.1,e],[.54,.02,-.55,e,0,.3],[.68,0,-.2,t,0,1],[1.28,0,.2,t,0,1],[1.42,.02,.55,e,0,.3],[1.62,.02,-.1,e],[qn-1.15,0,.04,e,2],[qn-.68,.07,.32,e,2],[qn-.36,.15,.1,e,2],[qn-.14,.13,-.55,i,2],[qn,.05,-1.5,i,2],[qn+.03,.02,-1.1,n,2],[qn+.16,0,-.15,n,2]];function lh(n,e,t=VE,i=!0,s=[75,52,32,14]){let r=t[0],o=[...s.map(x=>[-x,0,0,r]),...ig(t),...s.slice().reverse().map(x=>[x,0,0,r])],l=(e+1)*o.length,a=new Float32Array(l*3),c=new Int8Array(l*4),g=new Uint8Array(l*4),m=[],h=0;for(let x=0;x<=e;x++)for(let w=0;w<o.length;w++,h++){let A=n*Vt+x/e*Vt,[f,d,y,b,v,T=0]=o[w],S=i?Math.min(1,Math.max(0,(Math.abs((A%hn+hn)%hn-Ks)-9.6)/3)):1,p=d*S,M=y*S;a.set([mn(A)+f+(v?Lc(A,v):0),p,-x/e*Vt],h*3);let D=Math.hypot(M,1);if(c.set([-M/D*127,127/D,0,127-32*T],h*4),g.set([b[0],b[1],b[2],255],h*4),x<e&&w<o.length-1){let R=h,P=h+o.length;m.push(R,R+1,P,P,R+1,P+1)}}return{n:l,pos:a,nrm:c,col:g,idx:new Uint16Array(m)}}function ch(){let i=hn/.25,s=new Uint8Array(93*i),r=(o,l)=>l<-46||l>46?0:s[(o%i+i)%i*93+l+46];return{press(o,l){let a=o.attributes.position.array,c=o.index.array;for(let g=0;g<c.length;g+=3){let m=c[g]*3,h=c[g+1]*3,x=c[g+2]*3,w=a[m+1],A=a[h+1],f=a[x+1];if(Math.max(w,A,f)<.012)continue;let d=a[m],y=a[h],b=a[x],v=-a[m+2],T=-a[h+2],S=-a[x+2],p=(T-S)*(d-b)+(b-y)*(v-S);if(!(Math.abs(p)<1e-9))for(let M=Math.ceil(Math.min(v,T,S)/.25);M<=Math.max(v,T,S)/.25;M++){let D=M*.25,R=mn(l*Vt+D);for(let P=Math.max(-46,Math.ceil((Math.min(d,y,b)-R)/.25));P<=Math.min(46,(Math.max(d,y,b)-R)/.25);P++){let z=R+P*.25,L=((T-S)*(z-b)+(b-y)*(D-S))/p,I=((S-v)*(z-b)+(d-b)*(D-S))/p;if(L<-.001||I<-.001||L+I>1.001)continue;let O=Math.round((L*w+I*A+(1-L-I)*f)*500),H=((M+l*Vt/.25)%i+i)%i*93+P+46;O>s[H]&&(s[H]=Math.min(255,O))}}}},at(o,l){let a=o/.25,c=l/.25,g=Math.floor(a),m=Math.floor(c),h=a-g,x=c-m;return((r(g,m)*(1-x)+r(g,m+1)*x)*(1-h)+(r(g+1,m)*(1-x)+r(g+1,m+1)*x)*h)/500}}}var Qm=n=>Ks+6*Math.sin(n*.03)*Math.min(1,Math.abs(n)/14),eg=n=>Zy+1.4*Math.sin(n*.06+1)*Math.min(1,Math.abs(n)/10);function WE(n){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,qn+.01,qn,3,1.5],t=[...e.map(f=>-f),0,...e.slice().reverse()],i=On("#c98350"),s=On("#9c4a30"),r=On("#3f9fd8"),o=On("#2f86c6"),l=Qm,a=eg,c=[],g=[],m=[],h=[],x=(f,d,y,b,v)=>{let T=Math.abs(d)<qn+.1&&Math.abs(d)>qn-.1;c.push(mn(f)+d+(T?Lc(f,d<0?1:2):0),y,-(f-420));let S=Math.hypot(1,b);g.push(0,127/S,b/S*127,127),m.push(...v,255)},w=f=>{let d=c.length/3;f.forEach((y,b)=>t.forEach((v,T)=>{if(y(v),b&&T){let S=d+b*t.length+T,p=S-t.length,M=c[S*3+2]<c[p*3+2];h.push(...M?[p-1,p,S-1,p,S,S-1]:[p-1,S-1,p,p,S-1,S])}}))},A=f=>Math.abs(f)<=qn;if(n)w([-1,-.6,0,.6,1].map(f=>d=>x(l(d)+f*(a(d)-.1),d,.075,0,Math.abs(f)===1?r:o)));else for(let f of[-1,1])w([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([d,y,b],v)=>T=>x(l(T)+f*(a(T)+d),T,y<0?y:y*(A(T)?.45:1),b*f*(A(T)?.5:1),A(T)?v>2?s:jy:v>2?i:ng)));return{n:c.length/3,pos:new Float32Array(c),nrm:new Int8Array(g),col:new Uint8Array(m),idx:new Uint16Array(h)}}function tg(n,e,t,i,s,r){let o=(t+1)*i,l={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(i-1)*6)},a=On(s),c=On(r),g=(m,h)=>{let x=Math.min(1,Math.max(0,m/t)),w=n(x),A=n(Math.min(1,x+.01)),f=n(Math.max(0,x-.01)),d=A[0]-f[0],y=A[1]-f[1],b=Math.hypot(d,y)||1,v=-.25+h/(i-1)*(Math.PI+.5),T=e(x,v);return[w[0]-y/b*Math.cos(v)*T,Math.sin(v)*T*.82,w[1]+d/b*Math.cos(v)*T]};for(let m=0,h=0,x=0;m<=t;m++)for(let w=0;w<i;w++,h++){let A=g(m,w),f=g(Math.max(0,m-.3),w),d=g(Math.min(t,m+.3),w),y=g(m,w-.3),b=g(m,w+.3),v=d.map((D,R)=>D-f[R]),T=b.map((D,R)=>D-y[R]),S=[v[1]*T[2]-v[2]*T[1],v[2]*T[0]-v[0]*T[2],v[0]*T[1]-v[1]*T[0]],p=Math.hypot(...S)||1;S=S.map(D=>D/p),S[1]<0&&w>0&&w<i-1&&(S=S.map(D=>-D));let M=Math.min(1,Math.max(0,1.15-A[1]/(e(.5,1.5)*.6)));l.pos.set(A,h*3),l.nrm.set([S[0]*127,S[1]*127,S[2]*127,127-M*45],h*4),l.col.set([...a.map((D,R)=>D+(c[R]-D)*M),255-M*105],h*4),m&&w&&(l.idx.set([h-i-1,h-1,h-i,h-i,h-1,h],x),x+=6)}return l}function GE(){let n=ss(77),e=[];for(let t=0;t<4;t++)for(let i=-64+n()*5;i<64;i+=6.4+n()*3.6){let s=Qm(i)+((t-1.5)/1.9+(n()-.5)*.12)*(eg(i)-.6),r=1.5+n()*1.5,o=n()*9,l=(n()-.5)*.22,a=.2+n()*.1,c=Math.abs(i)<36,g=m=>.3*Math.sin((m*2-1)*2.4+o);for(let m of[0,1]){let h=r*(m?.78:1),x=m?-.3-a*.5:0;e.push({m:tg(w=>[-Math.cos(w*Math.PI)*h+x*.7,g(.5-.5*Math.cos(w*Math.PI))+x],(w,A)=>a*(m?1.05:1)*Math.sqrt(Math.sin(w*Math.PI))*(1-.25*Math.cos(w*Math.PI)**2)*(1+.13*Math.sin(w*9+o)+.08*Math.sin(w*17+A*2+o))+.004,c?11:7,c?6:5,m?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:mn(s)+i,y:.075,z:-(s-420),r:l})}}for(let t of[-1,1])e.push({m:tg(i=>{let s=-66+i*132,r=Qm(s)+t*(eg(s)+.04+.07*Math.sin(s*1.7+t));return[mn(r)+s,-(r-420)]},(i,s)=>{let r=-66+i*132;return .25*(1+.16*Math.sin(r*2.1+t)+.12*Math.sin(r*3.3+t*2+s)+.06*Math.sin(r*.7))*Math.min(1,(66.3-Math.abs(r))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return Ci(e)}function qE(){let n=[];for(let e of[-1,1])for(let t of[-1,1]){let i=Zy+.35,s=15,r=tg(o=>{let l=Ks+t*XE(i,s,o);return[mn(l)+e*(qn-.3)+Lc(l,e<0?1:2),-(l-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;n.push({m:r,y:-.13})}return n}var XE=(n,e,t)=>n+(e-n)*t;function ho(n,e,t,i=e,s=!1){let r=ss(n*7919+13),o=[2,3,5].map(A=>[A,r()*6.283,.13/Math.sqrt(A)*(.6+.8*r())]),l=s?9:18,a=s?[[1,.2,.5]]:[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],c=[],g=[],m=[],h=[];a.forEach(([A,f,d],y)=>{for(let b=0;b<=l;b++){let v=b/l*Math.PI*2,T=A*o.reduce((p,[M,D,R])=>p+R*Math.sin(M*v+D),1),S=Math.hypot(1,d);if(c.push(Math.cos(v)*T,f*t,Math.sin(v)*T*.8),g.push(Math.cos(v)*d/S*127,127/S,Math.sin(v)*d/S*127,127),m.push(...y<2?i:e,y?255:190),y&&b<l){let p=y*(l+1)+b,M=p-l-1;h.push(M,p,M+1,M+1,p,p+1)}}});let x=c.length/3,w=(a.length-1)*(l+1);c.push(0,t*.92,0),g.push(0,127,0,127),m.push(...e,255);for(let A=0;A<l;A++)h.push(w+A,x,w+A+1);return{n:x+1,pos:new Float32Array(c),nrm:new Int8Array(g),col:new Uint8Array(m),idx:new Uint16Array(h)}}function sg(n,e,t=va,i=1){if(i>1)return YE(n,e,t,i);let s=n.length,r=new Float32Array(s*12),o=new Float32Array(s*8),l=new Uint16Array(s*6);n.forEach(({name:c,x:g,z:m,s:h},x)=>{let w=t[c]*h,A=e.indexOf(c),f=A%4/4,d=1-(A>>2)/4,[y,b,v,T]=th[c];[[y,b],[v,b],[v,T],[y,T]].forEach(([S,p],M)=>{r.set([g+S*w,.02,m+p*w],(x*4+M)*3),o.set([f+(S+1)/8,d-(p+1)/8],(x*4+M)*2)}),l.set([0,2,1,0,3,2].map(S=>S+x*4),x*6)});let a=new Ri;return a.setAttribute("position",new ti(r,3)),a.setAttribute("uv",new ti(o,2)),a.setIndex(new ti(l,1)),a.computeBoundingSphere(),a}function YE(n,e,t,i){let s=[],r=[],o=[];for(let{name:a,x:c,z:g,s:m}of n){let h=t[a]*m,x=e.indexOf(a),w=s.length/3,[A,f,d,y]=th[a],b=h*(d-A)>7?i:h>4?2:1;for(let v=0;v<=b;v++)for(let T=0;T<=b;T++){let S=A+T/b*(d-A),p=f+v/b*(y-f);if(s.push(c+S*h,.02,g+p*h),r.push(x%4/4+(S+1)/8,1-(x>>2)/4-(p+1)/8),T<b&&v<b){let M=w+v*(b+1)+T,D=M+b+1;o.push(M,D,M+1,M+1,D,D+1)}}}let l=new Ri;return l.setAttribute("position",new ti(new Float32Array(s),3)),l.setAttribute("uv",new ti(new Float32Array(r),2)),l.setIndex(s.length/3>65535?new ti(new Uint32Array(o),1):new ti(new Uint16Array(o),1)),l.computeBoundingSphere(),l}function pl(n,e){let i=[],s=[],r=[],o=[],l=[30,50,70,90,110,130,155,190,240,320];l.forEach((c,g)=>{for(let m=0;m<=40;m++){let h=m/40*Math.PI*2;if(i.push(Math.sin(h)*c,-.3,-Math.cos(h)*c),s.push(0,127,0,127),r.push(...n,255),g<l.length-1&&m<40){let x=g*41+m,w=x+40+1;o.push(x,x+1,w,w,x+1,w+1)}}});let a=new vt(qt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),e);return a.frustumCulled=!1,a.renderOrder=-8,a}function Qy(n,e,t){let i=ch(),s={ground:_t({ground:!0,lump:.5}),floor:_t({ground:!0,tracks:!0,lump:.5}),dunes:_t({round:!0,lump:.55,freq:.085}),stuff:_t({lump:.5,freq:.24}),back:_t({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:_t({foam:!0,round:!0,lump:.6,freq:.3}),shade:jn(t,.6)};s.shade.depthTest=!1,s.dunes.uniforms.uTint=s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=new At;n.add(r);let o=_t({water:!0,lump:.5}),l=_t({ground:!0,lump:.4}),a=Object.keys(va),c=[],g=[],m=null,h=On("#3f97cc"),x=On("#7cc3e6");for(let S=0;S<hn/Vt;S++){let p=ss(1e3+S*77),M=[],D=[],R=[],P=[],z=[],L=ss(500+S*131),I=(J,K,q,G,ne,le,Ce=.25)=>{for(let j=0;j<12;j++){let qe=p()*Vt,je=S*Vt+qe,et=K*(q+(G-q)*Math.pow(p(),1.4)),Ht=ne+(le-ne)*p(),re=mn(je)+et,Le=-qe,$e=(J.startsWith("gum")?5.5:1.6)*Ht;if(!(Jy(je,et)||Math.abs(et)-Math.abs(Ls(je))*2<q-.5||M.some(Pe=>Math.hypot(Pe.x-re,Pe.z-Le)<$e+Pe.room))){M.push({n:J,x:re,z:Le,s:Ht,r:(p()-.5)*Ce*2,tint:.94+p()*.1,room:$e*.6}),va[J]&&D.push({name:J,x:re,z:Le,s:Ht});return}}},O=()=>p()<.5?-1:1,H=J=>J[Math.floor(p()*J.length)];for(let J of[-1,1])if(L()<.75){let K=L()*Vt,q=S*Vt+K,G=J*(34+L()*22),ne=.8+L()*.6;if(Math.abs((q%hn+hn)%hn-Ks)<32)continue;let le=mn(q)+G;M.push({x:le,z:-K,room:11*ne}),P.push({x:le,z:-K,s:ne,r:(L()-.5)*.9}),D.push({name:"dune",x:le,z:-K,s:ne})}for(let J=0;J<13;J++){let K=L()*Vt,q=S*Vt+K,G=1.6+L()*L()*5,ne=L()<.5?-1:1,le=ne*(qn+3.6+G*1.3+L()*34);if(Math.abs((q%hn+hn)%hn-Ks)<14+G*1.3||Math.abs(le)-Math.abs(Ls(q))*G<qn+G*1.3)continue;let Ce=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(L()*4)];R.push({m:ho(S*20+J,Ce,.15/G),x:mn(q)+le,z:-K,s:G,r:L()*6})}for(let J=0;J<5;J++){let K=(J+.2+L()*.6)*Vt/5,q=S*Vt+K,G=.7+L()*.9,ne=(L()-.5)*2*(J%2?9:3.6);Jy(q,ne)||(z.push({m:ho(S*9+J+700,h,.06/G,x),x:mn(q)+ne,z:-K,s:G,r:L()*6,y:.012}),g.push({s:q,o:ne,r:G}))}for(let J=0;J<6;J++)I(H(["gum1","gum2","gum3"]),J%2?1:-1,12,52,.85,1.2);for(let J=0;J<13;J++)I("spinifex",O(),11,34,.8,1.45,3);for(let J=0;J<4;J++)I(H(["rock1","rock2"]),J%2?1:-1,12.8,28,.7,1.7);I("mound",O(),13,26,.9,1.3);for(let J=0;J<26;J++){let K=p()*Vt,q=S*Vt+K,G=O(),ne=G*(qn+.5+p()*p()*6.5),le=.12+p()*.24,Ce=p()<.5?[205,98,62]:[240,188,138];Math.abs(q-Ks)<13||M.push({n:"crumb",c:Ce,x:mn(q)+ne,y:le*.25,z:-K,s:le,r:p()*6,room:0})}let _=new At,$=["","Far"].map(J=>{let K=new At,q=new vt(qt(Ci([{m:lh(S,J?24:60)},...R,...S===Math.floor(Ks/Vt)?qE():[]])),s.floor);if(q.renderOrder=-7,J||i.press(q.geometry,S),K.add(q,new vt(qt(Ci(M.filter(G=>G.n).map(({n:G,c:ne,...le})=>{let Ce=e[G+J];return{...le,m:ne?{...Ce,col:Ce.col.map((j,qe)=>(qe&3)===3?j:ne[qe&3])}:Ce}}))),s.stuff)),P.length){let G=new vt(qt(Ci(P.map(ne=>({...ne,m:e["dune"+J]})))),s.dunes);G.renderOrder=-1,K.add(G)}return _.add(K),K}),k=new vt(sg(D,a),s.shade);if(k.renderOrder=-4,_.add(k),S===Math.floor(Ks/Vt)&&(m=new vt(qt(GE()),s.foam),m.frustumCulled=!1,_.add(m)),S===Math.floor(Ks/Vt))for(let J of[!1,!0]){let K=new vt(qt(WE(J)),J?o:s.ground);K.renderOrder=J?-5:-6,_.add(K)}let F=new vt(qt(Ci(z)),l);F.renderOrder=-5,F.visible=!1,_.add(F),r.add(_),c.push({g:_,detail:$,pool:F})}let w=ss(5),A=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([S,p,M])=>A.push({m:e["hill"+p],x:Math.sin(S)*265,z:-Math.cos(S)*265,y:5,s:M,r:-S}));let f=new At;for(let S of A){let p=new vt(qt(Ci([S])),s.back);p.renderOrder=-9,f.add(p)}let d=[];for(let S=0;S<11;S++){let p=S/11*6.283+w()*.3-.2,M=(S%3?30:48)+w()*20;d.push({m:e[S%2?"cloud1":"cloud2"],x:Math.sin(p)*270,y:M,z:-Math.cos(p)*270,s:1.5+w()*1,r:-p})}let y=new vt(qt(Ci(d)),_t({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));y.frustumCulled=!1;let b=pl(ng,s.ground),v=!1,T=!1;return y.renderOrder=-9,r.add(f,y,b),{root:r,ground:s.ground,clouds:y.material,pools:g,under:i,foggy(S){T=S,f.visible=y.visible=!S},rainy(S){for(let p of c)p.pool.visible=v||S},update(S,p,M,D=!1,R=!1){let P=D?380:130,z=D?-240:-Vt-40,L=D?-360:-Vt-18;for(let O=0;O<c.length;O++){let H=R?S-(O+1)*Vt:O*Vt-S;H-=Math.floor((H+P)/hn)*hn;let _=c[O],$=H>62||H<z;_.g.position.z=R?H+Vt-S:-(S+H),_.g.visible=v||(T?H<wa+8&&H>L:H<300&&H>L),_.detail[0].visible=v||!$,_.detail[1].visible=v||$}let I=m.parent.position.z-p.z;m.visible=v||(D||R?I>-62&&I<220:I>-220&&I<62),f.position.set(p.x*.85,0,p.z),b.position.set(p.x,0,p.z),y.position.copy(f.position),y.rotation.y=M*.002},showAll(S){v=S,S&&(f.visible=y.visible=!0);for(let p of c)p.pool.visible=S;for(let p of c)p.g.traverse(M=>{M.frustumCulled=!S})}}}var ev=[250,244,250,246,244,234,250,245,251,247,249,235,252,243,247,245],tv=[293,289,243,278,291,311,258,272,267,298,284,258,271,293,261,271],nv=[999,999,339,307,295,308,282,370,321,372,299,370,312,274,341,999,195,225,255,285,243,293,339,265,290,263,339,291,300,284,340,302,290,238,340,313,328,259,320,371,297,306,258,371];var{sin:uh,cos:hh,abs:js,min:lC,max:cC,floor:y0,PI:rg,hypot:iv}=Math;var ov=On("#8cc04c"),$E=[ov,On("#a86d47"),On("#93593a"),On("#c18a5c")],av=[[120,178,66],[160,207,92],[110,168,62],[172,214,104]],ml=[{at:120,side:1},{at:475,side:-1},{at:860,side:1}],Ho=[{at:370,dir:1},{at:590,dir:-1},{at:950,dir:1}],Dc=(n,e)=>{let t=js(((n-e)%hn+hn)%hn);return Math.min(t,hn-t)},sv=(n,e)=>Dc(n,Bs)<5&&js(e)<13||Dc(n,dl)<17&&js(e)<24||Dc(n,Ea)<14&&e>2&&e<15||Dc(n,mr)<14&&js(e)<9||Ho.some(t=>Dc(n,t.at)<5&&js(e)<19)||ml.some(t=>Dc(n,t.at)<7&&js(e)<14),gr=(n,e,t)=>{let i=On(Js[e]),s=On(t),r=n.col.slice();for(let o=0;o<r.length;o+=4)js(r[o]-i[0])+js(r[o+1]-i[1])+js(r[o+2]-i[2])<24&&(r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2]);return{...n,col:r}},JE="#f37fb4",ZE="#a67be2",KE="#5ea9ee",jE=24,QE={bloom:["petal",JE,ZE,KE,"#ff9d4d"],tulip:["tulip","#ea4a5e","#ffca3c","#f58cc2","#8f6fe0"],toadstool:["toad","#e2382d","#9b62d2","#f08a3c"],daisy:["petalWhite","#fbf3e8","#ffd9ea"]},rv=(n,e)=>({...n,col:n.col.map((t,i)=>(i&3)===3?t:e[i&3])});function og(n,{k:e,under:t,mats:i,models:s,kinds:r,shadows:o,blue:l,items:a,dark:c,pads:g,humps:m=[],wet:h,ground:x,cut:w}){let A=new At,f=["","Far","Dot"].map(v=>{let T=v&&"Far",S=new At,p=new vt(g0(Ci([{m:x(v?24:60)},...typeof g=="function"?g(v):g])),i.floor);if(p.renderOrder=-7,v||t.press(p.geometry,e),S.add(p),m.length){let M=new vt(qt(Ci(m.map(D=>({...D,m:rv(s["dune"+T],av[1])})))),i.dunes);M.renderOrder=-1,S.add(M)}return A.add(S),S}),d=[0,1].map(v=>["","Far","Dot"].map(T=>{let S=new vt(m0(a.filter(p=>p.n&&-p.z>=Vt/2==!!v).map(({n:p,c:M,v:D,away:R,...P})=>({...P,m:M?rv(s[p+(T&&"Far")],M):r[p+(T||(R?"Far":""))][D]}))),i.stuff);return A.add(S),S})),y=new vt(sg(c,Object.keys(o),o,w),i.shade);y.renderOrder=-4,A.add(y);let b=new vt(qt(Ci(h)),l);return b.renderOrder=-5,b.visible=!1,A.add(b),n.add(A),{g:A,detail:f,halves:d,pool:b}}function lv(n,e,t){Xr(1);let i=ch(),s=new At;n.add(s);let r={ground:_t({ground:!0,lump:.5}),floor:_t({ground:!0,tracks:!0,lump:.5}),dunes:_t({round:!0,lump:.55,freq:.085}),stuff:_t({lump:.5,freq:.24}),back:_t({backdrop:!0,lump:.6,freq:.02,haze:.1}),shade:jn(t,.6),melt:[0,1,2,3].map(()=>_t({lump:.5,freq:.24,melt:[0,1,1]}))};r.shade.depthTest=!1,r.dunes.uniforms.uTint=r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=_t({ground:!0,lump:.4}),l=[],a=[],c=On("#3f97cc"),g=On("#7cc3e6"),m={};for(let v of["daisy","bloom","tulip","wattle","brush","toadstool","tuft","clover","ladybird","can"])for(let T of["","Far","Dot"]){let S=QE[v];m[v+T]=S?S.slice(1).map(p=>gr(e[v+T],S[0],p)):[e[v+T]]}for(let v=0;v<hn/Vt;v++){let T=ss(3100+v*91),S=ss(900+v*137),p=[],M=[],D=[],R=[],P=[],z=()=>T()<.5?-1:1,L=(O,H,_,$,k,F,J,K)=>{for(let q=0;q<14;q++){let G=T()*Vt,ne=v*Vt+G,le=H*(_+($-_)*Math.pow(T(),1.35)),Ce=k+(F-k)*T(),j=mn(ne)+le,qe=-G,je=J*Ce;if(!(sv(ne,le)||js(le)-js(Ls(ne))*2<_-.5||p.some(et=>iv(et.x-j,et.z-qe)<je+et.room))){p.push({n:O,away:js(le)>jE,v:y0(T()*m[O].length),x:j,z:qe,s:Ce,r:K===void 0?T()*6.28:(T()-.5)*K+(T()<.3?rg:0),tint:.95+T()*.08,room:je*.6}),M.push({name:O,x:j,z:qe,s:Ce});return}}};if(v===5){let O=v*Vt+26,H=-23,_=mn(O)+H;p.push({n:"can",v:0,x:_,z:-26,s:1.5,r:.5,tint:1,room:8}),M.push({name:"can",x:_,z:-26,s:1.5})}for(let O of[-1,1])if(S()<.8){let H=S()*Vt,_=v*Vt+H,$=O*(36+S()*22),k=.8+S()*.6,F=mn(_)+$;if(p.some(J=>iv(J.x-F,J.z+H)<18))continue;R.push({x:F,z:-H,s:k,r:(S()-.5)*.9,tint:.97+S()*.06}),p.push({x:F,z:-H,room:10*k})}for(let O=0;O<13;O++){let H=S()*Vt,_=v*Vt+H,$=1.6+S()*S()*5,k=(S()<.5?-1:1)*(qn+3.6+$*1.3+S()*34);js(k)-js(Ls(_))*$<qn+$*1.3||D.push({m:ho(v*20+O+400,av[y0(S()*4)],.15/$),x:mn(_)+k,z:-H,s:$,r:S()*6})}for(let O=0;O<5;O++){let H=(O+.2+S()*.6)*Vt/5,_=v*Vt+H,$=.7+S()*.9,k=(S()-.5)*2*(O%2?9:3.6);sv(_,k)||(P.push({m:ho(v*9+O+900,c,.06/$,g),x:mn(_)+k,z:-H,s:$,r:S()*6,y:.012}),a.push({s:_,o:k,r:$}))}let I=["daisy","bloom","tulip","bloom","wattle","daisy","brush","tulip"];for(let O=0;O<14;O++)L(I[(O*3+v)%8],O%2?1:-1,O<9?12:24,O<9?24:56,.88,1.2,O<9?2.9:3.6,1);for(let O=0;O<2;O++)L("toadstool",O%2?1:-1,13.5,30,.6,1.25,3);for(let O=0;O<8;O++)L("tuft",z(),12.2,38,.8,1.4,1.5);for(let O=0;O<5;O++)L("clover",z(),11.5,24,.75,1.25,1.4,1.4);v%2&&L("ladybird",z(),12,15.5,1.1,1.5,1.4);for(let O=0;O<16;O++){let H=T()*Vt,_=v*Vt+H,$=z()*(qn+.5+T()*T()*5.5),k=.14+T()*.26;p.push({n:"crumb",c:[[214,200,184],[186,170,160],[236,222,200]][y0(T()*3)],x:mn(_)+$,y:k*.25,z:-H,s:k,r:T()*6,room:0})}l.push(og(s,{k:v,under:i,mats:r,models:e,kinds:m,shadows:eh,blue:o,items:p,dark:M,pads:D,humps:R,wet:P,ground:O=>lh(v,O,$E,!1)}))}Xr(0);let h=ss(8),x=new At,w=18,A=2*rg,f=(v,T,S)=>{let p=[],M=[],D=[],R=[];for(let L=0;L<=4;L++){let I=v+(T-v)*L/4;[[S-2,.2],[S-1.4,0],[S+1.4,0],[S+2,-.6]].forEach(([O,H],_)=>{if(p.push(uh(I)*268,O,-hh(I)*268),M.push(-uh(I)*120,-H*127,hh(I)*120,90),D.push(248,239,225,_?235:190),L&&_){let $=L*4+_,k=$-4;R.push(k-1,$-1,k,k,$-1,$)}})}return{n:p.length/3,pos:new Float32Array(p),nrm:new Int8Array(M),col:new Uint8Array(D),idx:new Uint16Array(R)}};for(let v=0;v<w;v++){let T=A/w,S=-T/2,p=T/2,M=[{m:f(S,p,13)},{m:f(S,p,27)}];for(let R=0;R<6;R++){let P=S+(R+.5)/6*(p-S);M.push({m:e.picket,x:uh(P)*266,z:-hh(P)*266,y:-4+h()*1.2,s:1.95+h()*.1,r:-P+(h()-.5)*.06})}for(let R=0;R<2;R++){let P=S+(R+.5)/2*(p-S),z=238+R%2*11,L=1.85+h()*.45;M.push({m:e.hedge,x:uh(P)*z,z:-hh(P)*z,y:1+h()*2,s:L,r:-P+(h()<.5?rg:0)+(h()-.5)*.12,tint:.92+h()*.1})}let D=new vt(qt(Ci(M)),r.back);D.renderOrder=-9,D.rotation.y=-(v+.5)*T,x.add(D)}let d=[];for(let v=0;v<11;v++){let T=v/11*6.283+h()*.3,S=(v%3?36:54)+h()*20;d.push({m:e[v%2?"cloud1":"cloud2"],x:uh(T)*275,y:S,z:-hh(T)*275,s:1.5+h()*1,r:-T})}let y=new vt(qt(Ci(d)),_t({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.12}));y.frustumCulled=!1,y.renderOrder=-8.9;let b=pl(ov,r.ground);return s.add(x,y,b),fh({root:s,under:i,mats:r,chunks:l,pools:a,back:x,clouds:y,plain:b,seen:ev})}function fh({root:n,under:e,mats:t,chunks:i,pools:s,back:r,clouds:o,plain:l,at:a=null,aside:c=null,sky:g=null,snug:m=!1,height:h=S=>S.y,bands:[x,w,A,f]=[30,32,78,81],lod:[d,y,b]=[330,-240,-370],seen:v=[],low:T=6}){let S=!1,p=!1,M=!1,D=!1,R={lo:0,hi:0,z:0,sides:[[0,0,0],[0,0,0]]},P=[x,w],z=[A,f],L=t.melt;L[0].uniforms.uMelt.value.set(x,w,1),L[1].uniforms.uMelt.value.set(x,w,0),L[2].uniforms.uMelt.value.set(A,f,1),L[3].uniforms.uMelt.value.set(A,f,0);for(let I of i)I.halves.forEach(O=>{O[0].material=[t.stuff,L[0]],O[1].material=[t.stuff,L[1],L[2]],O[2].material=[t.dots||t.stuff,L[3]]}),I.strips=I.detail.map(O=>O.children.filter(H=>H.geometry.marks));return{chunks:i,root:n,ground:t.ground,clouds:o.material,pools:s,under:e,foggy(I){p=I,r.visible=o.visible=!I,g&&I&&(g.visible=!1)},rainy(I){for(let O of i)O.pool.visible=S||I;g&&(g.visible=S||!I)},update(I,O,H,_=!1,$=!1){M=_||$||h(O)>T;let k=_?380:130,F=_?y:-Vt-40,J=_?b:-Vt-18;for(let K=0;K<i.length;K++){let q=i[K],G=$?I-(K+1)*Vt:K*Vt-I;G-=y0((G+k)/hn)*hn,a&&(G=a(q,I,$,G));let ne=G>140||G<F-60?2:G>50||G<F?1:0;q.g.position.z=$?G+Vt-I:-(I+G),q.g.visible=S||(p?G<wa+8&&G>J:G<d&&G>J),q.detail.forEach((le,Ce)=>{le.visible=S||Ce===ne})}r.position.set(O.x*.85,0,O.z),l.visible=S||!m||O.y>12,l.position.x=O.x,l.position.z=O.z,o.position.copy(r.position),o.rotation.y=H*.002,g&&g.position.copy(r.position)},focus(I,O){if(S||!n.visible)return;if(Yy(I,d+40,R),O){R.lo=-1e6,R.hi=1e6;for(let _ of R.sides)_.fill(0)}let H=p?wa+20:1e9;for(let _=0;_<i.length;_++){let $=i[_];if(!$.g.visible)continue;let k=$.g.position.z;$.strips.forEach((F,J)=>{if($.detail[J].visible)for(let K of F)$y(K,k,R)}),$.halves.forEach((F,J)=>{let K=k-Vt*((J&1)+.5)/2<R.z,q=!!c&&c($,J);q?F[0].visible=!1:x0(F[0],k,R,K,0,w,null,P),x0(F[1],k,R,K,q?0:x,f,q?null:P,z),K&&!M&&!D&&!O&&R.z-(k-(J&1)*Vt/2)>(v[_*2+(J&1)]??1e9)?F[2].visible=!1:x0(F[2],k,R,K,A,H,z,null)})}},beyond(I){D=I},showAll(I){if(S=I,I)for(let O of i){for(let H of O.halves)for(let _ of H){let $=_.geometry;$.groups.length=0,(O===i[0]?_.material:[0]).forEach((k,F)=>$.addGroup(0,1e9,F)),_.visible=!0}for(let H of O.strips)for(let _ of H)_.geometry.setDrawRange(0,1/0)}I&&(r.visible=o.visible=!0),g&&I&&(g.visible=!0);for(let O of i)O.pool.visible=I;for(let O of[...i.map(H=>H.g),r])O.traverse(H=>{H.frustumCulled=!I})}}}var{sin:Hs,cos:gl,abs:Vo,max:e3,floor:v0,PI:cv,hypot:uv}=Math,t3=On("#4d8a5c"),n3=[t3,On("#b0705f"),On("#965a50"),On("#c98b74")],i3=["#6cab61","#7cb863","#5c9d5d","#8ac26b","#66a874"].map(On),s3=[75,62,52,44,37,31,25,20,15,10.5],xl=[{at:120,dir:1},{at:370,dir:-1},{at:590,dir:1},{at:880,dir:-1}],ph=[{at:205},{at:685}],yl=[{at:450,side:1},{at:812,side:-1},{at:985,side:1}],lg=13.8,cg=[84,104,146,228,318,408,432],dh=(n,e)=>{let t=Vo(((n-e)%hn+hn)%hn);return Math.min(t,hn-t)},r3=mr+lg+3,ag=(n,e)=>dh(n,Bs)<6&&Vo(e)<14||dh(n,Ea)<14&&e>2&&e<15||dh(n,r3)<25&&Vo(e)<14||xl.some(t=>dh(n,t.at)<6&&Vo(e)<20)||yl.some(t=>dh(n,t.at)<7&&e*t.side>0&&Vo(e)<26),o3={hibiscus:["hib","#ff7fbe","#a77bf2","#62aef8","#ff7fbe"]};function a3(n,e,t,i){let s=ss(n*6151+7),r=[2,3].map(w=>[w,s()*6.283,.05]),o=t>9?[[1,-.02,1.5],[.93,.8,.7]]:[[1,.1,.9]],l=[],a=[],c=[],g=[],m=e.map(w=>w*.86);o.forEach(([w,A,f],d)=>{for(let y=0;y<=t;y++){let b=y/t*cv*2,v=w*(1+.05*gl(6*b)+r.reduce((S,[p,M,D])=>S+D*Hs(p*b+M),0)),T=uv(1,f);if(l.push(gl(b)*v,A*i,Hs(b)*v*.87),a.push(gl(b)*f/T*127,127/T,Hs(b)*f/T*127,127),c.push(...d||t<10?e:m,d||t<10?255:170),d&&y<t){let S=d*(t+1)+y,p=S-t-1;g.push(p,S,p+1,p+1,S,S+1)}}});let h=l.length/3,x=(o.length-1)*(t+1);l.push(0,i*1.25,0),a.push(0,127,0,127),c.push(...e,255);for(let w=0;w<t;w++)g.push(x+w,h,x+w+1);return{n:h+1,pos:new Float32Array(l),nrm:new Int8Array(a),col:new Uint8Array(c),idx:new Uint16Array(g)}}function hv(n,e,t){Xr(2);let i=ch(),s=new At;n.add(s);let r={ground:_t({ground:!0,lump:.5}),floor:_t({ground:!0,tracks:!0,lump:.5}),dunes:_t({round:!0,lump:.55,freq:.085}),stuff:_t({lump:.5,freq:.24}),shade:jn(t,.6),melt:[0,1,2,3].map(()=>_t({lump:.5,freq:.24,melt:[0,1,1]}))};r.shade.depthTest=!1,r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=_t({ground:!0,lump:.4}),l=[],a=[],c=On("#3f7fcc"),g=On("#86a8ea"),m={};for(let b of["fig","fanpalm","treefern","bigleaf","fern","hibiscus","scute","thicket","garland","banana"])for(let v of["","Far","Dot"]){let T=o3[b];m[b+v]=T?T.slice(1).map(S=>gr(e[b+v],T[0],S)):[e[b+v]]}for(let b of["","Far","Dot"])m["garland"+b]=m["garland"+b].map(v=>{let T=v.nrm.slice();for(let S=3;S<T.length;S+=4)T[S]=-e3(1,T[S]);return{...v,nrm:T}});for(let b=0;b<hn/Vt;b++){let v=ss(5200+b*97),T=ss(1700+b*149),S=[],p=[],M=[],D=()=>v()<.5?-1:1,R=(O,H,_,$,k,F,J,K)=>{for(let q=0;q<14;q++){let G=v()*Vt,ne=b*Vt+G,le=H*(_+($-_)*Math.pow(v(),1.3)),Ce=k+(F-k)*v(),j=mn(ne)+le,qe=-G,je=J*Ce;if(!(ag(ne,le)||Vo(le)-Vo(Ls(ne))*2<_-.5||S.some(et=>uv(et.x-j,et.z-qe)<je+et.room))){S.push({n:O,away:Vo(le)>24,v:v0(v()*m[O].length),x:j,z:qe,s:Ce,r:K===void 0?v()*6.28:(v()-.5)*K,tint:.95+v()*.08,room:je*.6}),Vo(le)<22&&p.push({name:O,x:j,z:qe,s:Ce});return}}};for(let O of[-1,1])for(let H=0;H<12;H++){let _=(H+.5+(O>0?.25:-.1))*5,$=b*Vt+_,k=O*(11.6+.25*Hs(H*2.1+b)),F=.98+.26*Hs(H*1.9+b*2+O);ag($,k)||(S.push({n:"scute",v:0,x:mn($)+k,z:-_,s:F,r:-Math.atan(Ls($))+.1*Hs(H*3.3),tint:.96+.06*Hs(H*2.7),room:.7}),p.push({name:"scute",x:mn($)+k,z:-_,s:F}))}let P=O=>{let H=[],_=O==="Dot"?2:O?3:5,$=O==="Dot"?5:O?6:10;for(let k=0;k<18;k++)for(let F of[-1,1])for(let J=0;J<_;J++){let K=ss(b*5e3+k*40+J*2+(F>0?1:0)+3),q=(k+.25+J%2*.5)*Vt/18,G=b*Vt+q,ne=1.72+.2*K(),le=F*(7.5+J*3.15+.2*K());H.push({m:a3(k*31+J*7+b,i3[v0(K()*5)],$,.17/ne),x:mn(G)+le,z:-q,s:ne,r:(K()-.5)*.3})}return H};for(let O=0;O<5;O++){let H=(O+.2+T()*.6)*Vt/5,_=b*Vt+H,$=.7+T()*.9,k=(T()-.5)*2*3.6;ag(_,k)||(M.push({m:ho(b*9+O+1100,c,.06/$,g),x:mn(_)+k,z:-H,s:$,r:T()*6,y:.012}),a.push({s:_,o:k,r:$}))}let z=(O,H,_,$,k,F=0,J=!0)=>{let K=mn(H)+_,q=-(H-b*Vt);S.push({n:O,away:!1,v:0,x:K,z:q,s:$,r:k-Math.atan(Ls(H)),tint:.95+v()*.08,room:F}),J&&p.push({name:O,x:K,z:q,s:$})},L=cg.filter(O=>v0(O/Vt)===b);for(let O of L){z("garland",O,0,1,0,0,!1);for(let H of[-1,1])z("fig",O,H*(15.4+.4*Hs(O)),1.12+.08*Hs(O*H),H+O,2.6)}for(let O of[-1,1])for(let H=0;H<7;H++){let _=b*Vt+(H+.5)*Vt/7;z("thicket",_,O*(21.8+.9*Hs(H*2.4+b+O)),1.04+.16*Hs(H*1.7+b*3+O),-O*cv/2+.12*Hs(H*3.1),0)}let I=["fig","fanpalm","treefern","banana","fanpalm","treefern","banana"];for(let O=0;O<12-L.length*2;O++)R(I[(O*2+b)%7],O%2?1:-1,13.9,18.2,.95,1.25,2.3,1.2);for(let O=0;O<4;O++)R(["fig","fanpalm","fig"][O%3],O%2?1:-1,25,33,1.1,1.4,2.6,1.2);for(let O=0;O<6;O++)R("bigleaf",O%2?1:-1,13.2,18.6,.9,1.35,1.5,1);for(let O=0;O<4;O++)R("hibiscus",O%2?1:-1,13.2,17,.8,1.15,1.5,.9);for(let O=0;O<8;O++)R("fern",D(),13,18.5,.8,1.35,1.1);for(let O=0;O<14;O++){let H=v()*Vt,_=b*Vt+H,$=D()*(qn+.4+v()*v()*4.5),k=.14+v()*.22;S.push({n:"crumb",c:[[214,176,200],[170,140,180],[232,205,214]][v0(v()*3)],x:mn(_)+$,y:k*.25,z:-H,s:k,r:v()*6,room:0})}l.push(og(s,{k:b,under:i,mats:r,models:e,kinds:m,shadows:cl,blue:o,items:S,dark:p,pads:P,wet:M,cut:4,ground:O=>lh(b,O,n3,!1,s3)}))}Xr(0);let h=ss(15),x=new At,w=[],A=[];for(let b=0;b<9;b++){let v=b/9*6.283+h()*.3,T=(b%3?34:56)+h()*18;w.push({m:e[b%2?"cloud1":"cloud2"],x:Hs(v)*285,y:T,z:-gl(v)*285,s:1.2+h()*.8,r:-v,tint:1})}for(let b of w)b.m={...b.m,col:b.m.col.map((v,T)=>v*[.93,.7,.9,1][T&3])};for(let b=0;b<64;b++){let v=b*2.39996,T=.055+.62*Math.pow(h(),1.5),S=330;A.push({m:e.star,x:Hs(v)*gl(T)*S,y:Hs(T)*S,z:-gl(v)*gl(T)*S,s:1.5+h()*1.7,r:-v})}let f=new vt(qt(Ci(w)),_t({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));f.frustumCulled=!1,f.renderOrder=-8.9;let d=new vt(qt(Ci(A)),_t({backdrop:!0,up:!0,round:!0,lump:.4,freq:.3,haze:0,glow:.42}));d.frustumCulled=!1,d.renderOrder=-9.6;let y=pl(On("#3f7d63"),r.ground);return y.position.y=-2.4,s.add(x,f,d,y),fh({root:s,under:i,mats:r,chunks:l,pools:a,back:x,clouds:f,plain:y,sky:d,snug:!0,bands:[21,23,54,57],seen:tv,low:8.4,lod:[262,-70,-262]})}var{sin:fo,cos:Nc,abs:rs,min:w0,max:yh,floor:Lr,ceil:hg,PI:l3,hypot:fg}=Math,Wo=2*l3,gh=(n,e,t)=>n+(e-n)*t,Yr=44,cs=122,_l=232,Fi={at:570,lane:1},bl=[{at:412,lane:1},{at:846,lane:1}],Ta=[{at:465,lane:-1},{at:825,lane:-1}],mg=[{at:555,lane:-1},{at:655,lane:1}],Uc=[{at:76},{at:735,lane:-1},{at:748,lane:1}],dv=[{at:172},{at:512,lane:-1},{at:690,lane:-1},{at:482,lane:1},{at:800,lane:1},{at:1042}],Go=300,Fc=698,Aa={from:886,to:1030,off:7.6},pv=[375,645],M0=On("#83b84a"),c3=[M0,On("#b3835a"),On("#9a6c48"),On("#c99c6e")],dg=["#83b84a","#9cc957","#74a944","#adcf62","#8fbf4e"].map(On),fv=[112,96,80,66,54,44,35,27,20,14,8.5],xh=qn+.16,_0=7,vl=ig(c3),pg=n=>{if(n<=vl[0][0]||n>=vl[vl.length-1][0])return[0,0,M0,0];let e=1;for(;vl[e][0]<n;)e++;let t=vl[e-1],i=vl[e],s=(n-t[0])/(i[0]-t[0]);return[gh(t[1],i[1],s),gh(t[2],i[2],s),t[3].map((r,o)=>gh(r,i[3][o],s)),gh(t[5]||0,i[5]||0,s)]},u3=(n,e)=>{let t=.5+.3*fo(n*Wo/480*9+e*.055)+.26*fo(n*Wo/480*23-e*.09+1)+.14*fo(e*.21+n*Wo/480*5),i=yh(0,w0(3.999,t*4)),s=Lr(i);return dg[s].map((r,o)=>gh(r,dg[s+1][o],i-s))};function h3(n,e){let i=[],s=[],r=[],[o,l,a]=[1,2,4].map(m=>Array.from({length:40/m},()=>[]));for(let m of e?[-1,1]:[0]){let h=[...m<=0?fv.map(f=>({out:-f})):[],...m>0?Array.from({length:_0},(f,d)=>({f:1-d/_0})):[],...vl.map(f=>({p:f})),...m<0?Array.from({length:_0},(f,d)=>({f:(d+1)/_0})):[],...m>=0?fv.slice().reverse().map(f=>({out:f})):[]],x=h.length,w=i.length/3;for(let f=0;f<=40;f++){let d=n+f/40*Vt,y=e?Kn(d):0,b=ci(d),v=ci(d+.5);for(let T of h){let S,p=0,M=0,D=null,R=0;if(T.out)S=m*y+T.out;else if(T.p){let[_,,,,$]=T.p,k=_+($?Lc(d,$):0);S=m*y+k,[,p,M,D,,R=0]=T.p,m&&S*m<0&&(S=0,[p,M,D,R]=pg(-m*y))}else{let _=w0(xh+T.f*yh(0,y-xh),y);S=m*(y-_),y<=xh&&([p,M,D,R]=pg(-m*y))}let P=Pr(d,S),z=b+S,L=(Pr(d,S+.5)-P)*2,I=(Pr(d+.5,z-v)-P)*2,O=M+L,H=fg(O,1,I);(!D||D===M0)&&(D=u3(d,S)),i.push(z,P+p,-(d-n)),s.push(-O/H*127,127/H,I/H*127,127-32*R),r.push(D[0],D[1],D[2],255)}}let A=(f,d)=>{for(let y=40-d;y>=0;y-=d)for(let b=0;b<x-1;b++){let v=w+y*x+b,T=v+d*x;f[40/d-1-y/d].push(v,v+1,T,T,v+1,T+1)}};A(o,1),A(l,2),A(a,4)}let c=qt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o.flat())}),g=m=>{let h=new Ri;for(let x of["position","nrm","col"])h.setAttribute(x,c.attributes[x]);return h.setIndex(new ti(new Uint16Array(m.flat()),1)),h.boundingSphere=c.boundingSphere,h};return[c,g(l),g(a)].map((m,h)=>{let x=[o,l,a][h],w=x.length,A=Vt/w,f=new Uint32Array(w+1);return x.forEach((d,y)=>{f[y+1]=f[y]+d.length}),m.marks={z0:Float32Array.from({length:w},(d,y)=>-(w-y)*A),z1:Float32Array.from({length:w},(d,y)=>-(w-y-1)*A),at:f},m})}var ug=({m:n,x:e,z:t,s:i=1,r:s=0,tint:r},o)=>{let l=Nc(s)*i,a=fo(s)*i,c=new Float32Array(n.n*3),g=n.nrm.slice(),m=Nc(s),h=fo(s);for(let x=0;x<n.n;x++){let w=n.pos[x*3],A=n.pos[x*3+2],f=w*l+A*a+e,d=A*l-w*a+t,y=o-d;c[x*3]=f,c[x*3+1]=n.pos[x*3+1]*i+Pr(y,f-ci(y)),c[x*3+2]=d;let b=n.nrm[x*4],v=n.nrm[x*4+2];g[x*4]=b*m+v*h,g[x*4+2]=v*m-b*h}return{m:{...n,pos:c,nrm:g},tint:r}},mv=Object.keys(ul),f3=hg(mv.length/4);function d3(n,e){let t=[],i=[],s=[];for(let{name:o,x:l,z:a,s:c}of n){let g=ul[o]*c,m=mv.indexOf(o),[h,x,w,A]=th[o],f=yh(1,hg(g*(w-h)/3.6)),d=yh(1,hg(g*(A-x)/3.6)),y=t.length/3;for(let b=0;b<=d;b++)for(let v=0;v<=f;v++){let T=h+v/f*(w-h),S=x+b/d*(A-x),p=l+T*g,M=a+S*g,D=e-M;if(t.push(p,.04+Pr(D,p-ci(D)),M),i.push((m%4+(T+1)/2)/4,1-(Lr(m/4)+(S+1)/2)/f3),v<f&&b<d){let R=y+b*(f+1)+v,P=R+f+1;s.push(R,P,R+1,R+1,P,P+1)}}}let r=new Ri;return r.setAttribute("position",new ti(new Float32Array(t),3)),r.setAttribute("uv",new ti(new Float32Array(i),2)),r.setIndex(new ti(t.length/3>65535?new Uint32Array(s):new Uint16Array(s),1)),r.computeBoundingSphere(),r}var b0=(n,e,t)=>t-(n.lane||0)*Kn(e),S0=(n,e)=>rs(n-Yr)<5&&rs(e)<10.5||Uc.some(t=>{let i=b0(t,n,e);return rs(n-t.at)<14&&i>2&&i<15.5})||rs(n-cs)<13&&rs(e)<13||rs(n-_l)<7&&rs(e)<9||bl.some(t=>rs(n-t.at)<21&&rs(b0(t,n,e))<15)||rs(n-Fi.at)<15&&rs(b0(Fi,n,e))<18||Ta.some(t=>{let i=b0(t,n,e);return rs(n-t.at)<20&&i>-14&&i<7.5})||rs(n-(hn*2+mr))<15&&rs(e)<11,mh={posy:["posy","#ff7fb8","#ffd23f","#fff4ea","#a987ee","#ff8f5a","#6fb2f5"],spike:["posy","#8a6fe8","#e85fa6","#5a9df0","#f7f0ff"]};function gv(n,e,t){Xr(3);let i=new At;n.add(i);let s={baked:!0,snowy:!0},r={...s,stiff:!0},o={lump:.5,freq:.24,...s},l={ground:_t({ground:!0,lump:.5,...r}),floor:_t({ground:!0,tracks:!0,lump:.5,...r}),stuff:_t({...o,high:!0}),stiff:_t({...o,stiff:!0}),back:_t({backdrop:!0,round:!0,lump:.6,freq:.03,haze:.14,...r}),shade:jn(t,.6,!0),melt:[0,1,2,3].map(k=>_t({...o,high:k<3,stiff:k>2,melt:[0,1,1]}))};l.dots=l.stiff,l.floor.uniforms.uTint=l.ground.uniforms.uTint;let a=_t({ground:!0,lump:.4,...r}),c=[],g=[],m=On("#3f97cc"),h=On("#7cc3e6"),x={},w=[],A=(k,F)=>e[k+F]||e[k+"Far"]||e[k];for(let k of["posy","spike","sheep","graze","doze","cow","cowGraze","fence","bale","pine","homestead","turbine","gum1","gum2","gum3","rock1","snowman"])for(let F of["","Far","Dot",...mh[k]?["Low"]:[]]){let J=mh[k],K=A(k,F);x[k+F]=J?J.slice(1).map(q=>gr(K,J[0],q)):[K]}let f=["turbine","homestead","rock1","bale","fence"],d=[...Array.from({length:hn/Vt},(k,F)=>({k:F,base:F*Vt,split:!1})),...Array.from({length:14},(k,F)=>({k:F%8,base:180+F*Vt,split:!0}))];for(let{k,base:F,split:J}of d){gt.on=J;let K=F+(J?7e3:0),q=ss(5100+K*13),G=ss(2300+K*7),ne=[],le=[],Ce=[],j=[],qe=[],je=[],et=J?[-1,1]:[0],Ht=(ze,Me)=>{let u=J?Kn(ze):0;return w0(rs(Me+u),rs(Me-u))},re=(ze,Me)=>S0(ze,Me)||!J&&S0(ze+hn*2,Me),Le=(ze,Me,u,U,C,ee=0,Ie=0,ge={})=>{let Ne=ci(Me)+u,Ue=-(Me-F);return ne.push({n:ze,v:Ie,x:Ne,z:Ue,s:U,r:C,tint:.95+q()*.08,room:ee,away:Ht(Me,u)>21,...ge}),ul[ze]&&le.push({name:ze,x:Ne,z:Ue,s:U}),ne[ne.length-1]},$e=(ze,Me,u)=>{for(let U=0;U<12;U++){let C=F+q()*Vt,ee=et[Lr(q()*et.length)],Ie=J?Kn(C):0,ge=ze+(Me-ze)*Math.pow(q(),1.25),Ne=ee?q()<.42?-ee:ee:q()<.5?-1:1,Ue=ee*Ie+Ne*ge;if(Ht(C,Ue)<ze-.1||re(C,Ue))continue;let me=ci(C)+Ue,Ee=-(C-F);if(!ne.some(ie=>fg(ie.x-me,ie.z-Ee)<u+ie.room))return{run:C,u:Ue,e:Ht(C,Ue)}}return null};for(let ze of et)for(let Me of[-1,1])for(let u=0;u<10;u++){let U=F+(u+.5)*6,C=Ie=>ci(Ie)+ze*(J?Kn(Ie):0)+Me*12.3,ee=C(U)-ci(U);Ht(U,ee)<12||re(U,ee)||ne.push({n:"fence",v:0,x:C(U),z:-(U-F),s:1,r:Math.atan2(1,(C(U+3)-C(U-3))/6),tint:.94+q()*.1,room:1.4,away:!1,drape:!0})}let Pe=J?[...F>=300&&F<840?[[-1,27+6*q(),1.15]]:[],[k%2?1:-1,56+6*q(),1.5]]:[[k%2?1:-1,55+7*q(),1.5],...k%3===1?[[k%2?-1:1,60,1.35]]:[]];for(let[ze,Me,u]of Pe){let U=F+12+q()*36,C=ze*((J?Kn(U):0)+Me);if(re(U,C))continue;let ee=-ze*.25+(q()-.5)*.5,Ie=Le("turbine",U,C,u,ee,5*u);Ie.away=Me>40,w.push({c:c.length,x:Ie.x,y:Pr(U,C)+15*u,z:Ie.z,s:u,yaw:ee,turn:q()*Wo,pace:.8+q()*.4})}if(F===600&&J){Le("homestead",622,2,1.5,.4,13);for(let[ze,Me]of[[606,-6],[602,4],[640,9],[643,-2]])Le("pine",ze,Me,1+.2*q(),q()*6,2.4)}!J&&k===5&&Le("homestead",F+30,-33,1.4,.5,13);for(let ze=0;ze<5;ze++){let Me=$e(16,52,3.4);Me&&Le("gum"+(1+Lr(q()*3)),Me.run,Me.u,.95+q()*.45,(q()-.5)*1.2,2.4)}if(G()<.7){let ze=$e(24,46,5);if(ze)for(let Me=-2;Me<=2;Me++){let u=ze.run+Me*4.4,U=ze.u+Me*1.1;u>F&&u<F+Vt&&Ht(u,U)>17&&!re(u,U)&&Le("pine",u,U,.85+q()*.3,q()*6,1.8)}}for(let ze=0;ze<4;ze++){let Me=$e(15.5,40,3.2);if(!Me)continue;let u=3+Lr(q()*4);for(let U=0;U<u;U++){let C=U*2.4+ze,ee=1.5+.9*U**.7,Ie=Me.run+ee*Nc(C),ge=Me.u+ee*fo(C);Ie<F+.5||Ie>F+Vt-.5||Ht(Ie,ge)<14||re(Ie,ge)||Le(["graze","sheep","graze","doze"][Lr(q()*4)],Ie,ge,.95+q()*.25,q()*Wo,.6)}}if(J?k%2===0||k===5:k%3!==2){let ze=$e(18,34,5);if(ze)for(let Me=0,u=2+Lr(G()*3);Me<u;Me++){let U=Me*2.1+G(),C=Me?3.4+G():0,ee=ze.run+C*Nc(U),Ie=ze.u+C*fo(U);ee<F+2||ee>F+Vt-2||Ht(ee,Ie)<15.5||re(ee,Ie)||Le(Me%2?"cowGraze":"cow",ee,Ie,1+G()*.15,G()*Wo,1.8,0,{away:!0})}}if(G()<.6){let ze=$e(15.5,30,3);if(ze)for(let Me=0;Me<3;Me++)Le("bale",ze.run+Me*2.3,ze.u+.5*fo(Me*2),1,.3+Me*.2,1.1)}let de=(ze,Me,u,U,C,ee,Ie,ge)=>{for(let Ne=0;Ne<C;Ne++){let Ue=u+(q()+q()-1)*Ie,me=U+(q()+q()-1)*ee,Ee=Ht(Ue,me);Ue<F+.3||Ue>F+Vt-.3||Ee<9.7||rs(Ee-12.3)<.75||re(Ue,me)||Le(ze,Ue,me,.62+q()*.5,q()*Wo,ge,Me,{away:Ee>21?2:Ee>14?1:0})}};for(let ze of et)for(let Me of[-1,1])for(let u=0;u<(J?3:4);u++){let U=F+(u+.2+.6*q())*Vt/(J?3:4),C=q()<.62?"posy":"spike";de(C,Lr(q()*x[C].length),U,ze*(J?Kn(U):0)+Me*10.6,5,1,5.5,0)}for(let ze=0;ze<(J?9:7);ze++){let Me=$e(16,46,1.4),u=q()<.7?"posy":"spike";Me&&de(u,Lr(q()*x[u].length),Me.run,Me.u,8,3.6,3.6,0)}for(let ze=0;ze<2;ze++){let Me=$e(14.5,34,2);Me&&Le("rock1",Me.run,Me.u,1+q(),q()*6,1)}for(let ze of et)for(let Me=0;Me<12;Me++){let u=F+q()*Vt,U=ze*(J?Kn(u):0)+(q()<.5?-1:1)*(qn+.5+q()*q()*4),C=.13+q()*.2;Ht(u,U)<qn+.4||ne.push({n:"crumb",c:[[222,204,176],[178,158,134],[240,228,206]][Lr(q()*3)],x:ci(u)+U,y:C*.25,z:-(u-F),s:C,r:q()*6,room:0})}if(J?k%3===1:k%4===1){let ze=$e(10.2,11,1.2)||$e(14,17,1.2);if(ze){let Me=ci(ze.run)+ze.u,u=J?Math.sign(ze.u)||1:0,U=ze.u-u*(J?Kn(ze.run):0);je.push({m:e.snowman,x:Me,y:Pr(ze.run,ze.u),z:-(ze.run-F),s:1.05,r:-Math.sign(U)*.5}),ne.push({x:Me,z:-(ze.run-F),room:2})}}for(let ze=0;ze<16;ze++){let Me=F+G()*Vt,u=1.8+G()*G()*5,U=et[Lr(G()*et.length)],C=U*(J?Kn(Me):0)+(G()<.5?-1:1)*(11+u+G()*38);if(Ht(Me,C)<10+u||Me-F<u||F+Vt-Me<u)continue;let ee=dg[Lr(G()*5)],Ie={x:ci(Me)+C,z:-(Me-F),s:u,r:G()*6};[j,qe].forEach((ge,Ne)=>ge.push(ug({...Ie,m:ho(K+ze+40,ee,.14/u,ee,!!Ne)},F)))}for(let ze of et)for(let Me=0;Me<4;Me++){let u=F+(Me+.2+G()*.6)*Vt/4,U=.7+G()*.8,C=(G()-.5)*6.8,ee=ze*(J?Kn(u):0)+C;re(u,ee)||J&&Kn(u)<9||Ce.push(ug({m:ho(K+Me+900+ze*9,m,.06/U,h),x:ci(u)+ee,z:-(u-F),s:U,r:G()*6},F))}let fe=new At,Ve=h3(F,J).map(ze=>{let Me=new vt(ze,l.floor);return Me.renderOrder=-7,Me}),_e=j.length?[j,qe].map(ze=>g0(Ci(ze))):null,ce=({x:ze,z:Me,y:u=0})=>u+Pr(F-Me,ze-ci(F-Me))-.03,De=({n:ze,c:Me,v:u,away:U,room:C,drape:ee,...Ie},ge)=>{let Ne=Me?{...A(ze,ge&&"Far"),col:A(ze,ge&&"Far").col.map((Ue,me)=>(me&3)===3?Ue:Me[me&3])}:x[ze+(ge||(U?mh[ze]&&U<2?"Low":"Far":""))][u];return ee?{...ug({...Ie,m:Ne},F),key:Ie.z,foot:1e6}:{...Ie,m:Ne,y:ce(Ie),foot:f.includes(ze)?1e6:ce(Ie)-(Ie.y||0)+.03}},Je=["","Far","Dot"].map((ze,Me)=>{let u=new At;if(u.add(Ve[Me]),u.children[0].renderOrder=-7,_e){let U=new vt(_e[Me?1:0],l.floor);U.renderOrder=-6.8,u.add(U)}return fe.add(u),u}),B=ze=>ze.x<ci(F-ze.z),it=(J?[0,1,2,3]:[0,1]).map(ze=>{let Me=ne.filter(u=>u.n&&-u.z>=Vt/2==!!(ze&1)&&(!J||B(u)===ze<2));return["","Far","Dot"].map(u=>{let U=new vt(m0(Me.filter((C,ee)=>u!=="Dot"||C.n!=="crumb"&&!(mh[C.n]&&ee%2)).map(C=>De(u==="Dot"&&mh[C.n]?{...C,s:C.s*1.3}:C,u))),l.stuff);return fe.add(U),U})}),xt=new vt(d3(le,F),l.shade);xt.renderOrder=-4,fe.add(xt);let yt=new vt(qt(Ci(Ce)),a);yt.renderOrder=-5,yt.visible=!1,fe.add(yt);let ye=je.length?new vt(qt(Ci(je)),l.stiff):null;ye&&(ye.visible=!1,fe.add(ye)),i.add(fe),c.push({g:fe,detail:Je,halves:it,pool:yt,snow:ye,run:J?F:void 0,base:F})}Xr(0),gt.on=!1;let y=[["rotor",6],["rotorFar",14],["rotorDot",26]].map(([k,F])=>{let J=new qi(qt(e[k]),_t({lump:.5,freq:.24,baked:!0,stiff:!0}),F);return J.frustumCulled=!1,i.add(J),J}),b=new An,v=new An,T=new An,S=new ue,p=ss(27),M=new At;for(let k=0;k<11;k++){let F=k/11*Wo+p()*.2-.2,J=1.55+p()*.5,K=new vt(qt(e[k%2?"down1":"down2"]),l.back);K.position.set(fo(F)*268,-6,-Nc(F)*268),K.rotation.y=-F,K.scale.setScalar(J),K.renderOrder=-9,M.add(K)}let D=[];for(let k=0;k<12;k++){let F=k/12*Wo+p()*.3,J=(k%3?40:62)+p()*22;D.push({m:e[k%2?"cloud1":"cloud2"],x:fo(F)*285,y:J,z:-Nc(F)*285,s:1.4+p()*1.1,r:-F})}let R=new vt(qt(Ci(D)),_t({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.16,stiff:!0}));R.frustumCulled=!1,R.renderOrder=-8.9;let P=pl(M0,l.ground);i.add(M,R,P);let I=fh({root:i,under:{at(k,F){let J=0,K=0,q=k;if(gt.on){q=k+gt.shift,K=Kn(q);let ne=gt.m*K+F;J=ne<0?-1:1,F=ne-J*K,K<xh&&F*J<-K&&(F=-J*K)}let G=rs(F);return G>xh+.5?0:pg(G>3.4?F-Lc(q,F<0?1:2):F)[0]}},mats:l,chunks:c,pools:g,back:M,clouds:R,plain:P,at:(k,F,J,K)=>{if(!gt.on)return k.run===void 0?K:999;let q=F+gt.shift,G=ne=>J?q-ne-Vt:ne-q;if(k.run!==void 0)return G(k.run);for(let ne of[-1,0,2,3]){let le=k.base+ne*hn;if(le>=180&&le<1020)continue;let Ce=G(le);if(Ce>-150&&Ce<345)return Ce}return 999},snug:!0,aside:(k,F)=>k.run!==void 0&&F<2!=gt.m<0&&Kn(k.run+(F&1?45:15))>9,bands:[21,23,54,57],height:k=>k.y-Is(k.x,k.z),seen:nv,lod:[318,-70,-330]}),O=0,H=.7,_=!1,$=!1;return{...I,windy(k){H=.7+2.1*k},snowy(k){_=k;for(let F of c)F.snow&&(F.snow.visible=$||k)},update(k,F,J,K,q){I.update(k,F,J,K,q);let G=[0,0,0],ne=w0(.1,yh(0,J-O));O=J;for(let le of c)if(le.g.visible){let Ce=rs(le.g.position.z-Vt/2+k);for(let j of le.detail)j.children[0].renderOrder=-7-Ce*4e-4,j.children[1]&&j.children[1].renderOrder<-6&&(j.children[1].renderOrder=-6.8-Ce*4e-4)}for(let le of w){le.turn-=ne*H*le.pace;let Ce=c[le.c];if(!Ce.g.visible)continue;let j=le.z+Ce.g.position.z,qe=fg(le.x-F.x,j-F.z),je=qe>130?2:qe>50?1:0,et=y[je];G[je]>=[6,14,26][je]||(b.makeTranslation(le.x,le.y,j).multiply(v.makeRotationY(le.yaw)).multiply(T.makeRotationZ(le.turn)).scale(S.setScalar(le.s)),b.multiply(T.makeTranslation(0,0,2.6)),et.setMatrixAt(G[je]++,b))}y.forEach((le,Ce)=>{le.count=$?1:G[Ce],le.instanceMatrix.needsUpdate=!0})},showAll(k){$=k,I.showAll(k);for(let F of y)F.count=1,F.visible=!0;for(let F of c)F.snow&&(F.snow.visible=k||_)}}}var{PI:Oc}=Math,vh=(n,e,t,i,s=1,r="wheelRoad",o)=>[[-n,e,i,s,r,1,o],[n,e,i,s,r,1,o],[-n,t,i,s,r,0,o],[n,t,i,s,r,0,o]],$r=[{id:"ute",name:"The ute",cut:0,engine:"ute",voice:"toot"},{id:"wagon",name:"A four-wheel drive",coat:["wagonBody"],like:"teal",mate:[-.34,2.36,.95],driver:[.44,.72,-.42],small:.8,dim:!0,wheels:vh(.92,-1.62,1.42,.52,1,"wheel"),cut:.02,shade:5.4,tall:.55,engine:"ute",voice:"toot",perch:[0,null,-2.1],toys:{surf:[.46,2.73,.45],duck:[0,null,-1.95],teddy:[0,1.12,-2.94],horns:[0,1.52,-2.86],cat:[-.14,null,-.46,{turn:Oc/2,size:.85,level:!0,sink:.05}],sunnies:[0,1.74,-1.3,{tip:.12}],dog:[-.4,null,1.72],flag:[-.84,2.48,-.9],pinwheel:[.84,2.48,-.58],balloons:[-.84,2.48,2.08],rockets:[1.3,1.15,0],flowers:{y:1.3,side:[-.72,-.05,.62,1.3,1.98],back:[[.44,1.3],[.74,1.3],[-.74,1.3]],size:.85}}},{id:"taxi",name:"A taxi",coat:["taxiBody"],like:"yellow",mate:[-.4,1.3,.78],driver:[.42,.42,-.02],small:.8,dim:!0,wheels:vh(.88,-1.62,1.52,.46),cut:.28,shade:5,tall:0,engine:"car",voice:"beep",perch:[0,null,-1.9],toys:{surf:[.6,2.16,.55,{tip:.2}],duck:[-.46,null,-1.78],teddy:[0,.98,-2.7],horns:[0,1.1,-2.44],cat:[.52,null,-1.62],sunnies:[0,1.55,-.98,{tip:.15}],dog:[.3,null,2.28],flag:[-.78,1.93,-.18],pinwheel:[.88,1.06,2.56],balloons:[-.88,1.06,2.36],rockets:[1.28,.74,-.04],flowers:{y:1,side:[-.74,-.08,.58],top:[[-.55,2.44],[-.1,2.62],[.62,2.62]],size:.8}}},{id:"limo",name:"A limousine",zoom:1.08,coat:["limoBody"],like:"white",mate:[-.36,1.3,1.45],driver:[.42,.42,-.92],small:.8,dim:!0,wheels:vh(.88,-2.52,2.42,.46),cut:.3,shade:6.2,tall:.25,engine:"car",voice:"posh",perch:[0,null,-2.6],toys:{surf:[.44,.85,{}],duck:[0,null,-2.72],teddy:[0,.98,-3.58],horns:[0,1.12,-3.34],cat:[-.36,null,-.42],sunnies:[0,1.55,-1.88,{tip:.15}],dog:[.42,null,3.04],flag:[-.78,1.93,-1.08],pinwheel:[.78,1.93,-1.08],balloons:[-.88,1.06,3.22],rockets:[1.28,.74,-.05],flowers:{y:.98,side:[-1.5,-.75,0,.75,1.5],top:[[-.55,3.3],[-.1,3.32],[.35,3.3]],size:.8}}},{id:"bus",name:"A school bus",zoom:1.1,coat:["busBlue"],like:"blue",mate:[-.3,2.5,.55],driver:[.5,.98,-1.95],small:.8,dim:!0,wheels:vh(.9,-1.85,1.85,.5),cut:.1,shade:6,tall:.75,engine:"bus",voice:"bus",perch:[0,null,-1.9],toys:{surf:[.46,.4,{}],duck:[.36,null,-2.18],teddy:[0,.78,-3.18],horns:[0,2.5,-2.9],cat:[-.46,null,-1.36],sunnies:[0,1.8,-3.12,{size:1.05}],dog:[.4,null,2.42],flag:[-.92,2.54,-.95],pinwheel:[.92,2.54,-.6],balloons:[-.92,2.54,1.9],rockets:[1.36,.92,0],flowers:{y:1.06,side:[-.9,-.3,.3,.9,2.76],back:[[.02,1.14],[.44,1.14]],size:.9}}},{id:"bike",name:"A motorbike",coat:["postRed"],like:"red",mate:[0,1.12,.98],driver:[0,1,-.02],small:.92,legs:"ride",wheels:[[0,-1.42,.52,1,"wheelBike",1],[0,1.18,.52,1,"wheelBike",0]],cut:.52,shade:4.2,tall:0,engine:"bike",voice:"meep",bank:4.5,perch:[0,null,-1.5],toys:{surf:[0,.52,{side:1,y:1.2,size:.8,flat:!0,out:.12}],duck:[0,1.32,-.8,{size:.5}],teddy:[0,1.36,1.47,{turn:Oc,size:.7}],horns:[0,1.44,-1.16,{size:.5}],cat:[-.366,null,1,{size:.45,level:!0,sink:.08}],sunnies:[0,1.28,-1.32,{size:.42}],dog:[0,1.16,-1.62,{size:.6}],flag:[.42,1.55,1.42],pinwheel:[-.56,1.4,-.68,{size:.7}],balloons:[-.42,1.55,1.42],rockets:[.36,.66,1.18,{size:.65}],flowers:{y:1.34,wave:0,side:[.75,1.23],back:[[-.27,1.34],[.27,1.34]],size:.75}}},{id:"tractor",name:"A tractor",coat:["farmRed"],like:"red",mate:[-.36,.98,2.26],driver:[0,1.18,.52],small:.9,legs:"sit",wheels:[[-.72,-1.72,.52,.9,"wheel",1,"cream"],[.72,-1.72,.52,.9,"wheel",1,"cream"],[-.98,.62,.98,1.35,"wheel",0,"cream"],[.98,.62,.98,1.35,"wheel",0,"cream"]],cut:-.3,shade:5.2,tall:.2,engine:"tractor",voice:"putt",perch:[0,null,-1.5],toys:{surf:[.6,2.2,1.4,{tip:Oc/2-.36,size:.85}],duck:[0,null,-1.5,{size:.75}],teddy:[0,1.06,-2.44,{size:.8}],horns:[0,1.74,-2.12,{size:.8}],cat:[-.08,null,-.86,{size:.85}],sunnies:[0,1.44,-2.42,{size:.72}],dog:[.42,null,2.42],flag:[-.54,2.74,1.12],pinwheel:[-.96,1.22,1.96],balloons:[-.9,1.22,2.82],rockets:[.7,1.34,-.95,{size:.9}],flowers:{y:1.2,wave:0,side:[1.9,2.3,2.7],back:[[-.6,.92],[0,.92],[.6,.92]],size:.8}}},{id:"dumper",name:"A dump truck",coat:["dumpYellow"],like:"yellow",mate:[-.38,2.1,1.1],driver:[.62,1.52,-1.35],small:.82,dim:!0,wheels:vh(.94,-1.45,1.35,.8,1.35,"wheel","dumpYellow"),cut:-.55,shade:5.6,tall:.6,rims:[242,167,19],engine:"truck",voice:"airhorn",perch:[-.44,null,-1.6],toys:{surf:[.62,.8,{}],duck:[.6,3.02,-1.1,{size:.8}],teddy:[0,1.1,-2.56],horns:[0,1.52,-2.36],cat:[-.46,null,-1.55],sunnies:[.6,2.42,-2.04,{size:.55}],dog:[-.36,null,2.02],flag:[1.16,2.68,-.7],pinwheel:[-1.16,2.68,-.7],balloons:[-1.16,2.66,2.4],rockets:[1.44,1.88,.7],flowers:{y:2.4,side:[-.22,.42,1.08,1.72],size:.95}}},{id:"digger",name:"An excavator",coat:["digOrange"],like:"teal",mate:[-.4,1.86,.88],driver:[-.5,1.02,-.42],small:.8,dim:!0,wheels:[],cut:.3,shade:5.6,tall:.45,engine:"truck",voice:"backing",perch:[-.5,null,-.6],toys:{surf:[0,1.46,{turn:Oc/2}],duck:[.44,null,-.12,{size:.65}],teddy:[-.5,1.24,-1.28,{size:.75}],horns:[-.5,2.5,-1,{size:.6}],cat:[-.52,null,-.46,{turn:-Oc/2,size:.72,level:!0}],sunnies:[-.5,1.92,-1.2,{size:.46}],dog:[.36,null,.66,{size:.85}],flag:[.92,2.04,.42],pinwheel:[.92,2.04,1.04],balloons:[-.9,2.4,-.8],rockets:[1.28,1.04,.9],flowers:{y:1.38,side:[.55,1,1.45],back:[[-.66,1.52],[-.16,1.62],[.8,1.56]],size:.95}}},{id:"hover",name:"A hovercraft",coat:["hoverRed"],like:"red",mate:[-.4,.82,.55],driver:[.42,.88,-.34],small:.9,legs:"sit",wheels:[],shade:5,tall:0,engine:"fan",voice:"whoosh",float:.1,slip:.35,bank:-.6,perch:[-.3,null,-1.5],toys:{surf:[-1.1,-.4,{}],duck:[-.32,null,-1.5,{size:.7}],teddy:[.86,.98,-2.3],horns:[0,1.06,-1.8],cat:[.48,null,.8],sunnies:[0,1.04,-2.46,{size:.8}],dog:[-.42,null,-.4],flag:[.98,.98,1.5],pinwheel:[.98,.98,-1.5],balloons:[-.98,.98,1.5],rockets:[1.44,.72,.5],flowers:{y:.86,wave:0,side:[-1.8,-.85,.2,1.3],back:[[-.5,.86],[0,.86],[.5,.86]],size:.9}}},{id:"ship",name:"A space ship",coat:["hull","hullPale"],like:"teal",mate:[0,1.48,1.1],driver:[0,.92,-.55],small:.9,wheels:[],shade:5.2,tall:.3,engine:"ship",voice:"zap",float:.42,bank:2.2,perch:[0,null,-1.5],toys:{surf:[0,2.06,{turn:Oc/2}],duck:[-.92,null,.95,{size:.7}],teddy:[0,.95,-2.4,{size:.75}],horns:[0,1.3,-1.72,{size:.6}],cat:[.09,null,-1.56,{size:.72,level:!0,lean:.3}],sunnies:[0,1.1,-2.14,{size:.42}],dog:[0,null,.3,{size:.7}],flag:[.56,1.84,1.7],pinwheel:[-.92,1.16,.2],balloons:[-.56,1.84,1.7],rockets:[1.52,.55,.9,{size:.8}],flowers:{y:.7,wave:0,side:[.55,1,1.45],back:[[0,1.24],[-.34,.95],[.34,.95],[0,.66]],size:.85}}},{id:"cow",name:"A cow",coat:["hideWhite"],like:"white",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"moo",walks:!0,perch:[0,null,1.1],toys:{surf:[0,.34,{side:1,y:1.64,size:.8}],duck:[0,null,-1.44,{on:"head",size:.36}],teddy:[0,1.18,-1.12,{size:.8}],horns:[0,null,-.66,{on:"head",size:.6}],cat:[.05,null,-1.06,{on:"head",size:.45,level:!0,sink:.08,lean:.35}],sunnies:[0,.76,-1.2,{on:"head",size:.44}],dog:[0,null,1.26,{size:.7}],flag:[.46,null,.98,{size:.9}],pinwheel:[.4,null,1.5,{size:.8}],balloons:[-.42,null,1.42],rockets:[.83,1.24,.34,{size:.8,board:!0}],flowers:{y:1.52,side:[-.62,.02,.46,.9],back:[[-.3,1.5],[.3,1.5]],size:.8}}},{id:"unicorn",name:"A unicorn",coat:["horsey"],like:"white",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"neigh",walks:!0,perch:[0,null,1],toys:{surf:[0,.3,{side:1,y:1.66,size:.8}],duck:[0,null,-1.02,{on:"head",size:.34}],teddy:[0,1.22,-1.06,{size:.75}],horns:[0,1.3,-.52,{on:"head",size:.5}],cat:[.045,null,-.32,{on:"head",size:.37,level:!0,sink:.12}],sunnies:[0,1.04,-.78,{on:"head",size:.44}],dog:[.04,null,1.16,{size:.62}],flag:[.38,null,.92,{size:.9}],pinwheel:[.32,null,1.38,{size:.8}],balloons:[-.4,null,1.3],rockets:[.74,1.32,.26,{size:.76,board:!0}],flowers:{y:1.56,side:[-.52,.08,.5,.9],back:[[-.25,1.5],[.25,1.5]],size:.8}}},{id:"camel",name:"A camel",coat:["camelTan","camelLight","camelTuft"],like:"teal",mate:[0,2.12,1.02],driver:[0,1.8,-.72],small:.9,legs:"ride",wheels:[],shade:5,tall:.45,voice:"grumble",walks:!0,perch:[0,null,.2],toys:{surf:[0,.26,{side:1,y:1.78,size:.8}],duck:[0,null,-1.56,{on:"head",size:.34}],teddy:[0,1.32,-1.14,{size:.7}],horns:[0,2.36,-1.04,{size:.55}],cat:[.06,null,-1.1,{on:"head",size:.46,level:!0,sink:.34,lean:.12}],sunnies:[0,1.17,-1.4,{on:"head",size:.38}],dog:[0,null,.16,{size:.8}],flag:[.42,2,1.36,{size:.9}],pinwheel:[.44,1.7,1.62,{size:.8}],balloons:[-.5,2,1.62],rockets:[.8,1.36,.28,{size:.8,board:!0}],flowers:{y:1.68,side:[.62,1,1.36],size:.85}}},{id:"dino",name:"A dinosaur",zoom:1.12,coat:["dino","dinoDark"],like:"green",voice:"rumble",tall:1,walks:!0,toys:{surf:[0,.5,{side:1,y:2.88}],duck:[0,null,-1.5,{on:"head",size:.7}],teddy:[0,2.35,-1.15],horns:[0,.8,-.2,{on:"head",size:.95}],cat:[0,null,-.5,{on:"head",size:.55}],sunnies:[0,.42,-.95,{on:"head",size:.95}],dog:[0,null,1.98],flag:[.62,null,1.5],pinwheel:[-.62,null,1.5],balloons:[-.3,null,2.5],rockets:[null,1.6,.7],flowers:{y:2.02,side:[-.4,.2,.8,1.4],back:[],size:1}}}],Ra=n=>$r.find(e=>e.id===n)||$r[0];var Hc=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],wl=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],Ml=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],Qs={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},El=Object.values(Qs).filter(n=>n.m).map(n=>n.m),xv=n=>Object.values(Qs).find(e=>e.m===n)||{},kc={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},Sl={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},zc={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},Vc=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(n=>({...n,wear:n.wear||{hat:n.id,top:n.id,legs:n.id}})),xg=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],Vs=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),gg=n=>n[0]<<16|n[1]<<8|n[2],p3=(n,e)=>Vs(n).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function yg(n){for(let h in n)if(h.startsWith("hat")){let x=n[h];if(!x.lit){x.lit=!0;for(let w=3;w<x.col.length;w+=4)x.col[w]=Math.max(x.col[w],118),x.nrm[w]=Math.sign(x.nrm[w]||1)*Math.max(Math.abs(x.nrm[w]),34)}}let e={},t=new Map,i=h=>e[h]||(e[h]=qt(n[h])),s={},r=56,o=.76,l=h=>Math.floor((h/o+1)*r/2),a=h=>{if(s[h])return s[h];let{pos:x,idx:w}=n[h],A=s[h]=new Float32Array(r*r).fill(9);for(let f=0;f<w.length;f+=3){let[d,y,b]=[w[f]*3,w[f+1]*3,w[f+2]*3],v=(S,p)=>Math.hypot(x[S]-x[p],x[S+2]-x[p+2]),T=Math.min(24,Math.ceil(Math.max(v(d,y),v(y,b),v(b,d))/(o/r)));for(let S=0;S<=T;S++)for(let p=0;p<=T-S;p++){let M=S/T,D=p/T,R=1-M-D,P=l(x[d]*R+x[y]*M+x[b]*D),z=l(x[d+2]*R+x[y+2]*M+x[b+2]*D);P>=0&&z>=0&&P<r&&z<r&&(A[z*r+P]=Math.min(A[z*r+P],x[d+1]*R+x[y+1]*M+x[b+1]*D))}}return A},c={hatCap:[.455,.47,.34],hatPirate:[.44,.44,.28]},g=(h,x)=>{let w=`${h}<${x}`;if(e[w])return e[w];let A=n[h.slice(0,-3)],f=A.pos.slice(),[d,y,b]=c[x],v=h==="hairBunHat"?1:h==="hairMohawkHat"?.56:y;for(let T=0;T<f.length;T+=3){let S=f[T+1],p=Math.hypot(f[T],f[T+2]);if(!(S<=d))if(p<v){let M=Math.min(1,b/p);f[T]*=M,f[T+2]*=M,f[T+1]=Math.min(S,d+.05)}else f[T+1]=d+.09*Math.tanh((S-d)/.09)}return e[w]=qt({...A,pos:f})},m=(h,x)=>{if(c[x])return g(h,x);let w=`${h}<${x}`;if(e[w])return e[w];let A=a(x),f=n[h].pos.slice();for(let d=0;d<f.length;d+=3){let y=l(f[d]*1.015),b=l(f[d+2]*1.015);if(y<0||b<0||y>=r||b>=r)continue;let v=9;for(let T=-1;T<2;T++)for(let S=-1;S<2;S++)y+T>=0&&b+S>=0&&y+T<r&&b+S<r&&(v=Math.min(v,A[(b+S)*r+y+T]));f[d+1]=Math.min(f[d+1],v-.012)}return e[w]=qt({...n[h],pos:f})};return{get(h,x,w){let A=x?Object.keys(x):[];if(!A.length)return i(h);let f=h+JSON.stringify(x)+(w||""),d=t.get(f);if(d)return d;let y=w?m(h,w):i(h),b=new Map(A.map(T=>[gg(Vs(Js[T])),x[T]])),v=new Uint8Array(n[c[w]?h.slice(0,-3):h].col);for(let T=0;T<v.length;T+=4){let S=b.get(v[T]<<16|v[T+1]<<8|v[T+2]);S&&(v[T]=S[0],v[T+1]=S[1],v[T+2]=S[2])}return d=new Ri,d.setAttribute("position",y.attributes.position),d.setAttribute("nrm",y.attributes.nrm),d.setAttribute("col",new ti(v,4,!0)),d.setIndex(y.index),d.boundingSphere=y.boundingSphere,t.set(f,d),d}}}var _h=(n,e)=>{let t={};for(let i in n.paint||{})t[i]=Vs(Js[n.paint[i]]);if(e)for(let i in n.dye||{})t[i]=p3(e,n.dye[i]);return t},E0=(n,e)=>{let t=Qs[e.hat];return t&&t.m?n.get(t.m,_h(t,Ml[e.dye])):null},m3=(n,e,t)=>{let i=_h(n,e),s=(...o)=>{for(let l of o)if(i[l])return i[l]},r=s("navy","dino","skirt","robe")||Vs(Js[n.m==="legsPaws"?"dino":n.m==="legsSkirt"?"skirt":n.m==="legsRobe"?"robe":"navy"]);return{navy:r,cuff:n.bare?t:r,boot:s("boot")||(n.m==="legsPaws"?r:Vs(Js[n.m==="legsSkirt"?"shoe":"boot"]))}};function bh(n,e,{seated:t=!1}={}){let i=new At,s=new At,r=new At,o=new At,l=d=>{let y=new vt(n.get("face"),e);return y.frustumCulled=!1,d.add(y),y},a=l(i);i.add(s);let c=l(s);s.add(r,o),r.position.y=.98;let g=l(r),m=l(r),h=l(r),x=l(o),w=[-1,1].map(d=>{let y=l(s);return y.position.set(d*.27,.9,0),y});a.visible=!t,m.scale.set(1.015,1,1.015);let A=null,f={astride(d){A=d,a.visible=!t||!!d},root:i,chest:s,head:r,legs:a,arms:w,back:o,hat:h,look:null,kind:null,wear(d,y){f.look=d;let b=Sl[d.top]||Sl.tee,v=zc[d.legs]||zc.pants,T=Ml[d.dye],S=_h(b,T),p=Vs(Hc[d.skin]);c.geometry=n.get(b.m,S),a.geometry=A?n.get(A==="sit"?"legsSit":"legsRide",m3(v,T,p)):n.get(v.m,v.bare?{..._h(v,T),skin:p}:_h(v,T));let[M,D]=b.arm,R=P=>S[P]||Vs(Js[P]);w.forEach(P=>{P.geometry=n.get("arm",{shirt:R(M),skin:D?R(D):p})}),g.geometry=n.get("face",{skin:p,cheek:p.map((P,z)=>Math.round(P*[.98,.76,.83][z]))}),f.kind=b.back||null,x.visible=!!b.back&&!t,x.visible&&(x.geometry=n.get("back"+b.back[0].toUpperCase()+b.back.slice(1),b.back==="cape"?{}:S),o.position.set(...Uy[b.back])),f.setHat(y?null:E0(n,d),(Qs[d.hat]||{}).over,(Qs[d.hat]||{}).m)},air(d,y){if(!h.visible)return;let b=d>.02;if(h.position.y=.66*d+(b?.025*Math.sin(y*3)*d:0),h.rotation.set(.1*d,0,.1*d*Math.sin(y*2.1)),b===f.up)return;f.up=b;let v=kc[f.look.hair],T=b?null:(Qs[f.look.hat]||{}).over;m.visible=!!v&&T!=="all",m.visible&&(m.geometry=n.get(T==="top"?v+"Hat":v,{hair:Vs(wl[f.look.tint])},T==="top"&&Qs[f.look.hat].m))},setHat(d,y,b){f.up=!1,h.visible=!!d,d&&(h.geometry=d);let v=kc[f.look.hair],T=d?y:null;if(m.visible=!!v&&T!=="all",m.visible&&(m.geometry=n.get(T==="top"?v+"Hat":v,{hair:Vs(wl[f.look.tint])},T==="top"&&b)),t&&d&&f.open)h.scale.y=1,h.position.y=0;else if(t&&d){let S=d.boundingBox||(d.computeBoundingBox(),d.boundingBox),p=S.max.y>.76?.31/(S.max.y-.45):1;h.scale.y=p,h.position.y=.45*(1-p)}},sway(d,y){x.visible&&(f.kind==="cape"?o.rotation.set(-.02-y*.022-.05*Math.sin(d*9),0,.03*Math.sin(d*5)):f.kind!=="pack"?o.rotation.set(.05*Math.sin(d*7),.28*Math.sin(d*5),0):o.rotation.set(0,0,0))}};return f}var xr=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(n=>({id:n})),Tl=100,wh=20,Ws=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function Bc(n,e,t,i,s=n.get(t)){let r=gg(Vs(Js[i])),o=e[t].col,l=[],a=[],c=s.index.array;for(let g=0;g<c.length;g+=3){let m=c[g]*4;(gg([o[m],o[m+1],o[m+2]])===r?l:a).push(c[g],c[g+1],c[g+2])}return[l,a].map(g=>{let m=new Ri;for(let h of["position","nrm","col"])m.setAttribute(h,s.attributes[h]);return m.setIndex(g),m})}function yv(n,e){let[t,i]=Bc(n,e,"uteFront","teal"),[s,r]=Bc(n,e,"uteBack","tray");return{panels:t,front:i,tray:s,back:r}}function vv(){let n=["teal","tray"].map(t=>{let i=_t({lump:.45,freq:.36,paint:!0});return i.userData.own=Vs(Js[t]).map(s=>s/255),i}),e=t=>{let i=Ws.find(r=>r.id===t)||Ws[0],s=Vs(i.c).map(r=>r/255);n.forEach((r,o)=>{let l=o===1&&!i.kind,a=l?r.userData.own:s;r.uniforms.uTint.value.set(...a.map((c,g)=>(c/r.userData.own[g])**2)),r.uniforms.uKind.value=l?0:i.kind||0})};return e("teal"),{mats:n,set:e}}var _v="outback-treasure-hunt",bv=()=>4+Math.floor(Math.random()*3),vg=()=>11+Math.floor(Math.random()*2),pt={coins:0,owned:[],looks:xg.map(n=>({...n})),ute:"teal",dry:4,mist:vg(),snow:3,car:"ute",paints:{},won:[],toys:[],bare:1,found:0,place:0,robot:0},qo=(n,e)=>Number.isInteger(n)&&n>=0&&n<e?n:0,g3=(n,e)=>{n=n&&typeof n=="object"?n:{};let t=(i,s)=>Object.prototype.hasOwnProperty.call(s,n[i])?n[i]:e[i];return{hat:t("hat",Qs),hair:t("hair",kc),top:t("top",Sl),legs:t("legs",zc),skin:qo(n.skin,Hc.length),tint:qo(n.tint,wl.length),dye:n.dye===void 0?e.dye:qo(n.dye,Ml.length)}};try{let n=JSON.parse(localStorage.getItem(_v));if(n&&typeof n=="object"){pt.coins=Number.isInteger(n.coins)&&n.coins>=0?Math.min(n.coins,Tl):0;let e=[...Vc,...Ws].filter(i=>i.price).map(i=>i.id);pt.owned=Array.isArray(n.owned)?e.filter(i=>n.owned.includes(i)):[],pt.found=qo(n.found,4),pt.place=qo(n.place,pt.found+1),pt.robot=qo(n.robot,3),n.dry!==void 0&&(pt.dry=qo(n.dry,6)),Number.isInteger(n.mist)&&(pt.mist=qo(n.mist,13)),Number.isInteger(n.snow)&&(pt.snow=qo(n.snow,7)),$r.some(i=>i.id===n.car)&&(pt.car=n.car);let t=i=>Array.isArray(i)?xr.map(s=>s.id).filter(s=>i.includes(s)):[];if(pt.won=t(n.won),pt.toys=n.bare===1?t(n.toys).filter(i=>pt.won.includes(i)):[],pt.looks=xg.map((i,s)=>g3(Array.isArray(n.looks)?n.looks[s]:null,i)),Ws.some(i=>i.id===n.ute&&(!i.price||pt.owned.includes(i.id)))&&(pt.ute=n.ute),n.paints&&typeof n.paints=="object")for(let{id:i}of $r)i!=="ute"&&Ws.some(s=>s.id===n.paints[i]&&(!s.price||pt.owned.includes(s.id)))&&(pt.paints[i]=n.paints[i])}}catch{}var Wc=n=>n==="ute"?pt.ute:pt.paints[n]||"own",wv=(n,e)=>{n==="ute"?pt.ute=e:e==="own"?delete pt.paints[n]:pt.paints[n]=e},T0=0,Al=()=>{clearTimeout(T0),T0=0;try{localStorage.setItem(_v,JSON.stringify(pt))}catch{}},po=()=>{T0||(T0=setTimeout(Al,1500))};addEventListener("pagehide",Al);document.addEventListener("visibilitychange",()=>{document.hidden&&Al()});var Zo={};ib(Zo,{ah:()=>Lg,baa:()=>er,beep:()=>Og,boing:()=>xs,buzz:()=>Yc,chomp:()=>C0,choo:()=>Dg,chug:()=>Ig,clap:()=>Dh,click:()=>Nr,clop:()=>Hg,cow:()=>Zc,crack:()=>w3,creak:()=>Cl,dig:()=>Mg,ding:()=>Gc,drop:()=>Cg,drum:()=>Ag,flap:()=>S3,giggle:()=>yr,gulp:()=>La,gust:()=>O0,hooray:()=>mo,hop:()=>Il,horn:()=>Nh,jets:()=>Ah,moo:()=>Rh,motor:()=>A0,munch:()=>I0,nibble:()=>b3,oops:()=>go,pat:()=>M3,patter:()=>E3,pay:()=>Ch,pop:()=>$c,present:()=>Ih,rain:()=>qc,ratchet:()=>Fg,saw:()=>P0,scatter:()=>Sg,servo:()=>Eg,shears:()=>Bg,shutter:()=>Vg,skate:()=>zg,skid:()=>Pg,sleep:()=>bg,snore:()=>D0,sparkle:()=>$o,splash:()=>Xc,squeak:()=>_3,squelch:()=>Rl,step:()=>Tg,stomp:()=>kg,stretch:()=>Ng,swipe:()=>Yo,swoosh:()=>N0,tend:()=>_g,thud:()=>os,thunder:()=>wg,toot:()=>L0,toss:()=>Ph,unfold:()=>F0,voice:()=>k0,wake:()=>Dr,whee:()=>Jo,whistle:()=>Ug,wind:()=>Jc,wink:()=>U0,yum:()=>Lh,zoom:()=>Rg});var Dt,qs,Pa;function Dr(){if(Dt){Dt.state==="suspended"&&Dt.resume().catch(()=>{});return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{Dt=new n({latencyHint:.05})}catch{Dt=new n}qs=Dt.createGain(),qs.gain.value=.5,qs.connect(Dt.destination);let e=Dt.createOscillator(),t=Dt.createOscillator(),i=Dt.createBiquadFilter(),s=Dt.createGain(),r=Dt.createOscillator(),o=Dt.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,i.type="lowpass",i.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(i),t.connect(i),i.connect(s),s.connect(qs),e.start(),t.start(),r.start(),Pa={o1:e,o2:t,g:s,putt:r,pg:o,f:i}}var Sv={ute:[50,16,260,12,.075,.025],car:[62,20,230,19,.06,.012],bus:[38,9,210,9,.09,.03],truck:[33,8,240,8,.095,.034],tractor:[44,7,330,6.2,.08,.052],bike:[74,40,420,21,.055,.026],fan:[118,26,520,33,.04,.016],ship:[146,60,620,5,.03,.012]};function A0(n,e,t="ute"){if(!Dt)return;let i=Dt.currentTime,[s,r,o,l,a,c]=Sv[t]||Sv.ute;Pa.g.gain.setTargetAtTime(n?a:0,i,.2),Pa.pg.gain.setTargetAtTime(n?c:0,i,.2),Pa.f.frequency.setTargetAtTime(o,i,.2),Pa.o1.frequency.setTargetAtTime(s+e*r,i,.12),Pa.o2.frequency.setTargetAtTime((s+e*r)*2,i,.12),Pa.putt.frequency.setTargetAtTime(l*(1+e*.42),i,.12)}var Gs={t:0,was:-1,stuck:0,again:0};function _g(n){if(!Dt||document.hidden||(Gs.t+=n)<.5)return Gs.again;let e=Dt.state==="running"&&Dt.currentTime>Gs.was;if(Gs.was=Dt.currentTime,Gs.stuck=e?0:Gs.stuck+Gs.t,Gs.t=0,Gs.stuck>.9&&Dt.state!=="running"&&Dt.resume().catch(()=>{}),Gs.stuck>2.4){let t=Dt;Dt=qs=Pa=Mh=Ca=Xo=Ia=void 0,Eh=0,Gs.stuck=Gs.again<5?-2:-40,Gs.was=-1,Gs.again++,t.close().catch(()=>{}),Dr()}return Gs.again}var Eh=0,x3=26,Ev=n=>Eh<x3||n>.25,R0=n=>{Eh++,n.onended=()=>{Eh=Math.max(0,Eh-1)}};function ft(n,e,t,i,s="sine",r=1){if(!Dt||!Ev(i))return;let o=Dt.currentTime+e,l=Dt.createOscillator(),a=Dt.createGain();l.type=s,l.frequency.setValueAtTime(n,o),r!==1&&l.frequency.exponentialRampToValueAtTime(n*r,o+t),a.gain.setValueAtTime(1e-4,o),a.gain.exponentialRampToValueAtTime(i,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+t),l.connect(a),a.connect(qs),l.start(o),l.stop(o+t+.02),R0(l)}var y3=[523,587,659,784,880,1047,1175,1319,1568,1760],Gc=n=>{let e=y3[n%10];ft(e,0,.12,.3,"triangle"),ft(e*1.5,.07,.35,.28,"triangle"),ft(e*3,.07,.25,.06)},Yo=()=>ft(260,0,.12,.16,"sine",2.2),os=()=>ft(150,0,.12,.2,"sine",.6),Nr=()=>{ft(420,0,.09,.3,"triangle",1.5),ft(840,.06,.16,.2,"triangle")},mo=()=>[523,659,784,1047,784,1047,1319].forEach((n,e)=>{ft(n,.18+e*.1,e===6?.6:.16,.24,"triangle"),ft(n/2,.18+e*.1,.16,.12,"square")}),bg=n=>{Dt&&(n?Dt.suspend():Dt.resume()).catch(()=>{})},Mh,Ca,Th=()=>{if(!Mh){Mh=Dt.createBuffer(1,Dt.sampleRate,Dt.sampleRate);let e=Mh.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let n=Dt.createBufferSource();return n.buffer=Mh,n.loop=!0,n};function qc(n){if(!Dt||!Ca&&n<.01)return;if(!Ca){let i=Th(),s=Dt.createBiquadFilter(),r=Dt.createBiquadFilter(),o=Dt.createGain();r.type="highpass",r.frequency.value=260,s.type="lowpass",s.frequency.value=1500,s.Q.value=.2,o.gain.value=0,i.connect(r),r.connect(s),s.connect(o),o.connect(qs),i.start(),Ca={g:o,v:0}}if(Math.abs(n-Ca.v)<.02&&(n>0||Ca.v===0))return;Ca.v=n;let e=Ca.g.gain,t=Dt.currentTime;e.cancelScheduledValues(t),e.setTargetAtTime(n*.055,t,.4),n>0&&e.setTargetAtTime(n*.016,t+4,2.5)}function wg(n=1){if(!Dt)return;let e=Dt.currentTime,t=Th(),i=Dt.createBiquadFilter(),s=Dt.createGain();t.playbackRate.value=.5,i.type="lowpass",i.frequency.setValueAtTime(260,e),i.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*n),e+r)),t.connect(i),i.connect(s),s.connect(qs),t.start(e,Math.random()*.5),t.stop(e+3.4)}function Rn(n,e,t,i,s,r=1){if(!Dt||!Ev(t))return;let o=Dt.currentTime+n,l=Th(),a=Dt.createBiquadFilter(),c=Dt.createGain();a.type="bandpass",a.Q.value=r,a.frequency.setValueAtTime(i,o),a.frequency.exponentialRampToValueAtTime(s,o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(t,o+.015),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(a),a.connect(c),c.connect(qs),l.start(o,Math.random()*.5),l.stop(o+e+.02),R0(l)}var Sh=null;function Ah(n){if(!Dt)return;let e=Dt.currentTime;if(Sh&&(Sh.gain.cancelScheduledValues(e),Sh.gain.setTargetAtTime(1e-4,e,.12),Sh=null),!n)return;let t=Th(),i=Dt.createBiquadFilter(),s=Dt.createGain();i.type="lowpass",i.Q.value=.8,i.frequency.setValueAtTime(300,e),i.frequency.exponentialRampToValueAtTime(1500,e+.5),i.frequency.exponentialRampToValueAtTime(420,e+n),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.3,e+.18),s.gain.setTargetAtTime(.17,e+.5,.4),s.gain.setTargetAtTime(1e-4,e+n-.3,.25),t.connect(i),i.connect(s),s.connect(qs),t.start(e,Math.random()*.5),t.stop(e+n+1.4),R0(t),Sh=s,ft(130,0,.7,.14,"sawtooth",2.6),ft(392,.05,.5,.1,"triangle",2)}var Xc=()=>{Rn(0,.7,.5,1800,500,.7),Rn(.08,.5,.25,3500,1200,.8)},Rh=()=>{ft(150,0,.55,.3,"sawtooth",.7),ft(226,.02,.5,.14,"triangle",.7)},C0=()=>{Rn(0,.12,.7,900,300,2),ft(120,0,.14,.4,"triangle",.5),Rn(.14,.08,.4,700,300,2)},I0=()=>{for(let n=0;n<4;n++)Rn(.45+n*.32,.12,.35,650,350,2)},P0=()=>{for(let n=0;n<6;n++)Rn(n*.07,.07,.35,n%2?2600:1700,n%2?1800:2600,5)},Rl=()=>{Rn(0,.25,.4,400,1500,3),ft(180,.02,.2,.35,"sine",2.6),ft(520,.2,.12,.25,"triangle",1.5)},go=()=>{ft(440,0,.16,.22,"triangle",.8),ft(330,.15,.3,.22,"triangle",.7)},Sg=n=>{for(let e=0;e<n;e++)ft(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},Ch=n=>{for(let e=0;e<n;e++)ft(1100-e*60,e*.11,.12,.2,"triangle");ft(1320,n*.11+.05,.4,.25,"triangle"),ft(1980,n*.11+.05,.35,.12)},Mg=()=>{Rn(0,.28,.42,260,900,1.2),ft(92,0,.18,.28,"sine",.6),Rn(.34,.34,.2,1300,500,1)},Eg=n=>{ft(n?150:210,0,.42,.05,"sawtooth",n?1.5:.66),Rn(0,.4,.05,500,700,4)},Cl=()=>{ft(190,0,.6,.12,"sawtooth",1.7),Rn(0,.5,.12,500,900,6)},$o=()=>[1047,1319,1568,2093,2637,3136].forEach((n,e)=>ft(n,.35+e*.07,.5,.13)),Jo=()=>{ft(300,0,1.1,.25,"triangle",4),ft(303,0,1.1,.15,"sine",4)},Tg=n=>{ft(n?74:86,0,.13,.42,"sine",.55),Rn(0,.06,.1,420,200,1)},Ag=()=>{for(let n=0;n<11;n++)ft(170+n*9,n*.085,.07,.1+n*.018,"triangle",.7)},Ih=()=>{Rn(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((n,e)=>ft(n,.04+e*.055,.5,.15,"triangle"))},Xo;function Yc(n){if(!(!Dt||!Xo&&n<.02)){if(!Xo){let e=Dt.createOscillator(),t=Dt.createOscillator(),i=Dt.createGain(),s=Dt.createBiquadFilter(),r=Dt.createGain();e.type="sawtooth",e.frequency.value=128,t.frequency.value=7,i.gain.value=9,t.connect(i),i.connect(e.frequency),s.type="lowpass",s.frequency.value=620,r.gain.value=0,e.connect(s),s.connect(r),r.connect(qs),e.start(),t.start(),Xo={o:e,g:r,v:0}}Math.abs(n-Xo.v)<.015&&(n>0||Xo.v===0)||(Xo.v=n,Xo.g.gain.setTargetAtTime(n*.075,Dt.currentTime,.08),Xo.o.frequency.setTargetAtTime(118+n*52,Dt.currentTime,.1))}}var Rg=()=>{ft(190,0,.5,.16,"sawtooth",1.9),ft(196,.02,.5,.12,"triangle",1.9)},yr=()=>[620,740,660,800,700,900].forEach((n,e)=>ft(n,.18+e*.075,.09,.14,"triangle",1.25)),La=()=>{ft(120,0,.4,.26,"sawtooth",1.8),ft(300,.3,.22,.2,"triangle",.6),ft(180,.46,.25,.22,"triangle",1.7)},Cg=()=>ft(900,0,.75,.2,"triangle",.3),Ig=n=>{ft(n%2?74:66,0,.09,.2,"square",.7),Rn(0,.05,.1,500,260,1.5)},L0=()=>{ft(440,0,.12,.2,"square"),ft(554,0,.12,.14,"square"),ft(440,.18,.28,.2,"square"),ft(554,.18,.28,.14,"square")},Il=()=>ft(330,0,.22,.24,"triangle",2.1),$c=()=>{Rn(0,.07,.6,1600,500,1),ft(700,0,.09,.3,"triangle",.4)},Ph=()=>{ft(380,0,.35,.2,"sine",1.9),Rn(0,.2,.12,900,2200,1)},Lh=()=>{I0(),ft(294,.5,.28,.22,"triangle",1.25),ft(392,.85,.5,.24,"triangle",.85)},Pg=()=>{Rn(0,.9,.35,1500,420,1.6),ft(250,0,.6,.12,"sawtooth",.6)},xs=()=>{ft(210,0,.32,.3,"triangle",2.4),ft(330,.16,.22,.2,"sine",1.7)};function v3(n){if(!Dt)return;let e=Dt.currentTime+.15,t=Dt.createOscillator(),i=Dt.createGain();t.type="sawtooth",i.gain.setValueAtTime(1e-4,Dt.currentTime);for(let s=0;s<12;s++){let r=e+s*.17,o=50+s*1.2;t.frequency.setValueAtTime(o,r),t.frequency.exponentialRampToValueAtTime(o*.85,r+.15),i.gain.setValueAtTime(1e-4,r),i.gain.exponentialRampToValueAtTime(.15*n,r+.008),i.gain.exponentialRampToValueAtTime(1e-4,r+.15)}t.connect(i),i.connect(qs),t.start(e),t.stop(e+2.1),R0(t)}var D0=(n,e)=>{n?(Rn(0,2.5,.2*e,130,240,2.5),v3(e)):(Rn(0,1.7,.14*e,640,230,1.2),ft(420,.1,1.2,.025*e,"sine",.6))},Lg=n=>{Rn(0,.5+.1*n,.1+.07*n,380+90*n,800+260*n,2.2),ft(130+26*n,0,.45+.1*n,.07+.035*n,"sawtooth",1.45)},Dg=()=>{Rn(0,.1,.45,2600,3800,1.5),Rn(.1,1.5,.75,1500,210,.7),ft(210,.1,.55,.3,"sawtooth",.4),ft(105,.12,.7,.3,"triangle",.45)},N0=n=>Rn(0,.45,.34*n,300,1500,1.1),Dh=()=>{Rn(0,.07,.7,1500,900,.9),ft(520,.05,.12,.2,"triangle",1.6)},Ng=()=>{ft(150,0,.7,.13,"sawtooth",1.9),ft(230,.55,.3,.16,"triangle",1.5)},U0=()=>{ft(880,0,.12,.2,"triangle",1.3),ft(1320,.11,.4,.22,"triangle")};function er(n=1,e=1,t=0){if(!Dt)return;let i=Dt.currentTime+t,s=.5+.35/n*.5,r=Dt.createOscillator(),o=Dt.createBiquadFilter(),l=Dt.createGain(),a=Dt.createOscillator(),c=Dt.createGain(),g=Dt.createGain();r.type="sawtooth",r.frequency.setValueAtTime(330*n,i),r.frequency.linearRampToValueAtTime(385*n,i+.09),r.frequency.linearRampToValueAtTime(290*n,i+s),o.type="bandpass",o.Q.value=1.1,o.frequency.value=950*Math.sqrt(n),a.frequency.value=8.5*Math.sqrt(n),c.gain.value=.42,g.gain.value=.58,a.connect(c),c.connect(g.gain),l.gain.setValueAtTime(1e-4,i),l.gain.exponentialRampToValueAtTime(.42*e,i+.05),l.gain.setValueAtTime(.42*e,i+s*.6),l.gain.exponentialRampToValueAtTime(1e-4,i+s),r.connect(o),o.connect(g),g.connect(l),l.connect(qs),r.start(i),a.start(i),r.stop(i+s+.03),a.stop(i+s+.03)}var Ug=()=>{ft(1500,0,.16,.2,"sine",1.5),ft(2250,.17,.12,.16,"sine",.72),ft(1500,.32,.34,.22,"sine",1.75)},Fg=(n=0)=>{Rn(0,.05,.5,2600,1300,3),ft(300+n*34,0,.09,.26,"triangle",.8),ft(620+n*60,.05,.08,.12,"square",.9)},F0=n=>{(n?[196,247,294,370,440,587]:[587,440,370,294,247,196]).forEach((t,i)=>{ft(t,i*.13,.15,.16,"square",n?1.25:.8),ft(t/2,i*.13,.16,.24,"triangle",n?1.3:.75),Rn(i*.13,.08,.35,n?500+i*260:1800-i*220,n?1400+i*300:700,2)})},Og=()=>[[880,0],[1175,.13],[988,.26],[1568,.42]].forEach(([n,e],t)=>ft(n,e,t===3?.3:.1,.13,"square",t===3?1.2:1)),kg=()=>{ft(92,0,.32,.6,"sine",.45),Rn(0,.16,.4,420,120,1)},zg=n=>Rn(0,.34,.13,n?900:1050,n?1700:1500,1.2),Nh=()=>{for(let n of[0,.24])ft(392,n,.17,.14,"square"),ft(494,n,.17,.12,"square")},Bg=()=>{for(let n=0;n<9;n++)Rn(n*.1,.05,.2,3200,5200,4),Rn(n*.1+.05,.04,.16,5200,3e3,4)},O0=(n,e)=>{Rn(0,e,.34*n,260,900,1.4),Rn(e*.3,e,.26*n,700,240,1.2)},Ia;function Jc(n){if(!(!Dt||!Ia&&n<.01)){if(!Ia){let e=Th(),t=Dt.createBiquadFilter(),i=Dt.createGain(),s=Dt.createOscillator(),r=Dt.createGain();t.type="bandpass",t.frequency.value=420,t.Q.value=.9,s.frequency.value=.23,r.gain.value=170,s.connect(r),r.connect(t.frequency),i.gain.value=0,e.connect(t),t.connect(i),i.connect(qs),e.start(),s.start(),Ia={g:i,v:0}}Math.abs(n-Ia.v)<.03&&(n>0||Ia.v===0)||(Ia.v=n,Ia.g.gain.setTargetAtTime(n*.1,Dt.currentTime,.4))}}function Zc(n=1,e=1){if(!Dt)return;let t=Dt.currentTime,i=1.25,s=Dt.createOscillator(),r=Dt.createBiquadFilter(),o=Dt.createGain();s.type="sawtooth",s.frequency.setValueAtTime(128*n,t),s.frequency.linearRampToValueAtTime(172*n,t+.35),s.frequency.linearRampToValueAtTime(140*n,t+i),r.type="lowpass",r.Q.value=3,r.frequency.setValueAtTime(260,t),r.frequency.linearRampToValueAtTime(760,t+.4),r.frequency.linearRampToValueAtTime(420,t+i),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.22*e,t+.14),o.gain.setValueAtTime(.22*e,t+i*.6),o.gain.exponentialRampToValueAtTime(1e-4,t+i),s.connect(r),r.connect(o),o.connect(qs),s.start(t),s.stop(t+i+.05)}var _3=(n=0)=>{let e=[620,760,560,880][n%4];ft(e,0,.11,.17,"triangle",1.7),ft(e*1.55,.09,.16,.15,"triangle",n%4===2?1.35:.72),ft(e*.5,0,.13,.08,"sawtooth",1.5)},b3=()=>{ft(300,0,.09,.2,"sine",1.9),ft(190,.08,.1,.2,"sine",.6)},w3=()=>{Rn(0,.05,.6,2600,1500,3),Rn(.07,.05,.5,3e3,1700,3),Rn(.13,.16,.6,2200,700,1.4)},S3=()=>{Rn(0,.16,.1,500,180,1)},M3=()=>{ft(210,0,.09,.2,"sine",.6)},E3=n=>{ft(n?250:285,0,.045,.05,"sine",.6)},Hg=n=>{ft(n?330:392,0,.05,.16,"triangle",.6),Rn(0,.035,.12,900,500,2)},Mv={toot(){for(let n of[0,.22])ft(349,n,.16,.15,"square"),ft(440,n,.16,.11,"square")},beep(){for(let n of[0,.13,.26])ft(587,n,.08,.13,"square"),ft(740,n,.08,.1,"square")},posh(){[784,988,1175,1568].forEach((n,e)=>{ft(n,e*.15,.9,.16,"triangle"),ft(n*2.76,e*.15,.5,.03),ft(n/2,e*.15,.5,.08)})},bus(){Rn(0,.55,.34,5200,2400,.8);for(let n of[233,294])ft(n,.34,.42,.14,"square")},meep(){for(let n of[0,.15])ft(880,n,.09,.12,"square"),ft(1109,n,.09,.06,"square")},putt(){for(let n=0;n<7;n++)ft(88,n*.1,.08,.34,"sawtooth",.6),Rn(n*.1,.05,.22,700,200,1);ft(262,.72,.3,.14,"square"),ft(330,.72,.3,.1,"square")},airhorn(){for(let n of[139,175,208])ft(n,0,.32,.15,"sawtooth"),ft(n,.36,.7,.15,"sawtooth")},backing(){for(let n of[0,.42,.84])ft(1245,n,.22,.09,"square");Rn(0,1.1,.1,240,520,2)},whoosh(){Rn(0,1.1,.42,300,2100,.9),ft(120,0,.9,.12,"sawtooth",2.1)},zap(){ft(220,0,.55,.13,"sawtooth",5.2),ft(1760,.16,.5,.1,"triangle",.28),[1319,1568,2093,2637].forEach((n,e)=>ft(n,.5+e*.07,.16,.09,"triangle"))},moo(){Zc(.95,1.1)},neigh(){for(let n=0;n<9;n++)ft(980-n*62+n%2*90,n*.075,.1,.11,"sawtooth",.86);Rn(.62,.35,.2,900,420,1.2),[1568,1976,2349,3136].forEach((n,e)=>ft(n,.25+e*.09,.3,.06,"triangle"))},grumble(){for(let n=0;n<13;n++)ft(96+26*Math.sin(n*.55),n*.075,.085,.24,"sawtooth",n%2?.8:1.15);ft(210,.2,.7,.1,"triangle",.55)},rumble(){Rh()}},k0=n=>(Mv[n]||Mv.toot)(),Vg=()=>{for(let n=0;n<9;n++)Rn(n*.055,.05,.2,1500+n*130,700,2.2),ft(150+n*14,n*.055,.04,.09,"square");ft(420,.52,.12,.14,"triangle",1.5)};var{min:Tv,max:tr,abs:vr,sin:ni,cos:Wg,exp:qg,floor:Av,atan2:T3,PI:us}=Math,Ur=(n,e,t)=>n<e?e:n>t?t:n,Kc=(n,e,t)=>n+(e-n)*t,Gg=(n,e)=>1-qg(-n*e),xo=n=>(n=Ur(n,0,1),n*n*(3-2*n)),Pl=(n=0,e=0,t=0)=>new ue(n,e,t);function Rv({scene:n,M:e,blob:t,G:i,act:s,X:r,Z:o,seen:l,camera:a,next:c,onward:g,met:m}){let h=new At;n.add(h);let x=_t({lump:.55,freq:.45,round:!0}),w=_t({lump:.4,freq:.6,round:!0}),A=(_e,ce,De)=>{let Je=new vt(_e,ce);return Je.frustumCulled=!1,De.add(Je),Je},f=new bi(1,1);f.rotateX(-us/2);let d=_e=>{let ce=A(f,jn(t,_e),h);return ce.renderOrder=-3,ce.position.y=.07,ce},y=1.3,b=4.5,v=new At;v.rotation.order="YXZ",v.scale.setScalar(y),h.add(v),A(qt(e.beeBody),x,v).name="bee";let T=qt(e.beeWing),S=[0,1].map(_e=>{let ce=A(T,w,v);return ce.position.set(_e?-.42:.42,.74,0),ce}),p=d(.95),M=Pl(),D=Pl(),R=Pl(),P=Pl(),z=Pl(),L=null;function I(_e){let ce=r(i.run)+i.o,De=o(i.run)+.3,Je=M.x-ce,B=M.z-De,it=Math.hypot(Je,B)||1,xt=3.9,yt=i.y+8.4;it>xt||M.y>yt||M.y<i.y-1||(M.x=ce+Je/it*xt,M.z=De+B/it*xt,L.how||(m.add(_e),Object.assign(L,{how:"bonk",t:0,lock:Je<0?-1:1,high:Ur(M.y,3.5,6.5)}),xs(),yr(.2),s.count("beebonk")))}function O(_e,ce){let De=i.mode==="title",Je=De?ml[0]:c(ml,30);if(v.visible=p.visible=!!Je&&(De||vr(Je.at-i.run)<l()),!v.visible)return L=null,0;(!L||L.b!==Je)&&(L={b:Je,lock:null,how:null,t:0,said:!1},M.set(r(Je.at)+Je.side*7,5,o(Je.at+1))),R.copy(M);let B=Je.side,it=Je.at-i.run,xt=(it-b)/tr(i.speed,4),yt=3.5,ye=us,ze=0,Me=0;if(De)P.set(.64+.03*ni(ce*.7),.36+.05*ni(ce*1.9),.5).unproject(a).sub(a.position).normalize().multiplyScalar(17).add(a.position),P.distanceTo(M)>8&&M.copy(P),yt=7,ye=T3(M.x-a.position.x,M.z-a.position.z)+.35*ni(ce*.8),ze=.14*ni(ce*2.6);else if(L.how){let Ne=L.t+=_e;if(L.how==="bonk"&&Ne<1.7){let Ue=xo(Ne/.5);P.set(r(i.run+5*Ue)+i.o+L.lock*(4.2+2.6*Ue),L.high+1.6*ni(Tv(1,Ne/.7)*us)-1*Ue,o(i.run+3+6*Ue)),yt=12,ye=us+Ne*11*(1-.5*Ue),ze=.9*ni(Ne*15)*(1-Ne/1.7),Me=.4*ni(Ne*12)}else if(L.how==="fed"&&Ne<2.6){let Ue=Ne-L.wait,me=tr(i.run+9,Je.at-14);P.set(r(me)+B*3.2+(Ue>0?1.7*ni(Ue*5.2):0),4.4+(Ue>0?1.4*(1-Wg(Ue*5.2)):0),o(me)),yt=Ue>0?9:6,ze=Ue>0?.4*ni(Ue*11):0}else if(L.how==="hit"&&Ne<1.9){let Ue=xo(Ne/.7),me=i.run+b+.2+8.3*Ue;P.set(r(me)+Kc(L.lock,i.o*.4+3.4*ni(Ne*4.4),Ue),2+2.8*xo(Ne/.45)+.6*Ue*ni(Ne*8),o(me+1.5*Ue*Wg(Ne*4.4))),yt=60,ze=.55*ni(Ne*4.4+1.5)}else if(L.how==="miss"&&Ne<.8){let Ue=L.lock-i.o;P.set(r(Je.at)+L.lock+(Ue<0?-1:1)*tr(0,2.75-vr(Ue)),1.15,o(Je.at)),yt=14,ye=us+Ne*9,ze=.4*ni(Ne*20)}else P.set(r(tr(Je.at,i.run+16))+B*26,15,o(tr(Je.at,i.run+16))),yt=1.7,ye=B>0?-us/2:us/2}else if(i.tall||!g()||m.has(Je)){L.lock=null,L.said=!1;let Ne=xo((26-it)/14);P.set(r(Je.at)+B*Kc(6.6,4.6,Ne)+.6*ni(ce*3),5+.5*Ne+.4*ni(ce*2.3),o(Je.at+1)),ze=.3*Ne*ni(ce*7)}else if(xt>2.5)P.set(r(Je.at)+B*(6.4+.9*ni(ce*.9)),5+.45*ni(ce*2),o(Je.at+1));else if(xt>.95){L.said||(L.said=!0,Rg());let Ne=xo((2.5-xt)/.9);P.set(r(Je.at)+Kc(B*6.4,i.o*.7+B*1.6,Ne),5.2+1.7*Ne+.25*ni(ce*9),o(Je.at+1)),yt=5,ze=.28*Ne*ni(ce*13),Me=-.25*Ne}else{L.lock===null&&(L.lock=Ur(i.o+i.vo*.12,-6.5,6.5),z.copy(M),z.z-=o(Je.at));let Ne=Ur((.95-xt)/.95,0,1),Ue=Ne*Ne*(2.2-1.2*Ne);if(P.set(Kc(z.x,r(Je.at)+L.lock,xo(Ne*1.15)),Kc(z.y,2,Ue),o(Je.at)+Kc(z.z,0,Ne)),yt=60,Me=-.75*ni(Tv(1,Ne*1.2)*us),it<b+.1){let me=vr(i.o-L.lock)<2.3?"hit":"miss";m.add(Je),L.how=me,L.t=0,me==="hit"?(s.spill(),s.hop(3),i.shock=.9,s.slow(8,.4),s.count("bee")):(s.puffs(P.set(r(Je.at)+L.lock,.3,o(Je.at)),7),os(),s.count("beemiss")),P.copy(M)}}M.lerp(P,Gg(yt,_e)),i.tall&&!De&&I(Je);let u=Ur((M.x-R.x)/tr(_e,.001)*.05,-.6,.6);v.position.copy(M);let U=(ye-v.rotation.y)%(2*us);U>us&&(U-=2*us),U<-us&&(U+=2*us);let C=Gg(8,_e);v.rotation.y+=U*C,v.rotation.z+=(ze+u-v.rotation.z)*C,v.rotation.x+=(Me-v.rotation.x)*C;let ee=.3+.62*ni(ce*47);S[0].rotation.z=ee,S[1].rotation.z=us-ee;let Ie=M.y/Nn[1],ge=Ur(4.4-M.y*.3,1.6,3.8);return p.position.x=M.x-Nn[0]*Ie*.5,p.position.z=M.z-Nn[2]*Ie*.5,p.scale.set(ge,1,ge),De?0:Ur(1.15-vr(it)/34,0,1)*(L.lock!==null&&!L.how?1.4:1)}let H=8,_=1.16,$=1.12,k=new At;h.add(k);let F=["#f58cc2","#a67be2","#5ea9ee"].map(_e=>qt(gr(e.grubSeg,"grub",_e))),J=Object.assign(A(qt(gr(e.grubHead,"grub","#f58cc2")),w,k),{name:"grubHead"}),K=(_e,ce,De)=>{let Je=new qi(_e,ce,De);return Je.frustumCulled=!1,k.add(Je),Je};J.rotation.order="YXZ";let q=F.map(_e=>Object.assign(K(_e,w,3),{name:"grubSeg"})),G=K(f,jn(t,.8),H+1),ne=Array.from({length:H+1},(_e,ce)=>({row:ce?q[ce%3]:null,at:Av((ce-1)/3),sq:0,v:0,x:0,y:0})),le=new An,Ce=new Jn,j=Pl(),qe=Pl(0,1,0);G.renderOrder=-3,q.forEach((_e,ce)=>{_e.count=ne.filter(De=>De.row===_e).length});let je=null,et=.7,Ht=_e=>{_e.v+=11,je&&!je.t&&(je.t=.001)};function re(_e,ce){let De=i.mode==="title",Je=De?null:c(Ho,24);if(k.visible=!!Je&&vr(Je.at-i.run)<l(),!k.visible){je=null;return}if(!je||je.g!==Je){je={g:Je,o:-8.5,over:null,t:0,shy:0,f:i.f};for(let ge of ne)ge.sq=ge.v=0}let B=Je.dir,it=(i.run-Je.at)*i.f,xt=-it/tr(i.speed,4);je.f!==i.f&&!(i.turn>0)&&(je.f=i.f,vr(it)>5&&(je.over=null,je.t=0));let yt=Ho.indexOf(Je),ye=0;i.f<0?ye=it>8||je.o>et+.4?1.6:0:it<-9?ye=Ur((et-je.o)/tr(xt-.7,.15),0,2.4):it>8&&(ye=1.6),je.o+=ye*_e,je.over===null&&it>-4.6&&(je.over=!i.tall&&B*i.o<je.o+2&&B*i.o>je.o-11,je.over||s.count("dodge")),je.over&&je.t===0?it<-2.2?(i.y=tr(i.y,.75*xo((it+4.6)/2.4)),i.vy=0,i.nose=.42):(je.t=.001,i.y=tr(i.y,.75),i.vy=6.6,i.nose=0,s.party(1.1),xs(),yr(),s.count("bounce")):je.t>0&&(je.t+=_e);let ze=je.over===!1&&it>-8&&it<5?tr(0,je.o+2.1-B*i.o):0;je.shy+=(ze-je.shy)*Gg(14,_e);let Me=ce*5.2,u=Ur(ye,0,1),U=je.t>0?qg(-je.t*1.6):0,C=o(Je.at),ee=r(Je.at);ne.forEach((ge,Ne)=>{let Ue=je.o-je.shy*qg(-Ne*.5)-(Ne?1.36+(Ne-1)*_:0)-.1*ni(Me-Ne*.8)*u,me=ee+B*Ue,Ee=i.tall&&vr(it)<3.6&&vr(B*Ue-i.o)<2.8?.36*xo((3.6-vr(it))/1.2):je.over&&it>-3.4&&it<2.8&&vr(B*Ue-i.o)<1.7?.42*xo((it+3.4)/1.6):0;ge.v+=((Ee-ge.sq)*260-ge.v*11)*_e,ge.sq+=ge.v*_e;let ie=Ur(ge.sq,-.25,.5),at=C+.45*ni(Ne*.75+.6)*(Ne?1:0),Z=.16*tr(0,ni(Me-Ne*.8))*u+U*.3*vr(ni(je.t*13-Ne*.7));ge.x=me,ge.y=Z,ge.z=at,j.set($*(1+ie*.55),$*(1-ie),$*(1+ie*.55)),ge.row?ge.row.setMatrixAt(ge.at,le.compose(D.set(me,Z,at),Ce.setFromAxisAngle(qe,-B*us/2),j)):(J.position.set(me,Z,at),J.scale.copy(j)),G.setMatrixAt(Ne,le.compose(D.set(me-.35,.07,at-.2),Ce.identity(),j.set(Ne?2.5:2.9,1,Ne?2.4:2.8)))});for(let ge of[...q,G])ge.instanceMatrix.needsUpdate=!0;let Ie=xo((it+24)/12)*(it<6?1:0);J.rotation.y=-B*us/2*(1-Ie)+-B*us*.92*Ie,J.rotation.x=.1*ni(ce*2.3)*u,J.rotation.z=U*.25*ni(je.t*12),!(!i.tall||it<-3||it>3||je.t)&&(je.t=.001,yr())}let Le=58,$e=["#f58cc2","#5ea9ee","#ffb04a"].map(_e=>qt(gr(e.flutter,"flutter",_e))),Pe=qt(e.flutterBody),de=[0,1,2].map(_e=>{let ce=new At,De=[0,1].map(()=>A($e[_e%3],w,ce));return A(Pe,w,ce),ce.rotation.order="YXZ",h.add(ce),De[0].position.x=.05,De[1].position.x=-.05,{g:ce,w:De,shade:d(.6)}}),fe=(_e,ce)=>{let De=ni(_e*91.7+ce*47.3)*9301.7;return De-Av(De)};function Ve(_e,ce){let De=i.mode==="title"||i.back?130:8,Je=Math.ceil((i.s-De)/Le),B=Mt.uWet.value>0;de.forEach((it,xt)=>{let yt=Je+((xt-Je)%3+3)%3,ye=(yt%11+11)%11,ze=yt*Le;if(it.g.visible=it.shade.visible=!B&&vr(ze-i.s)<l(),!it.g.visible)return;let Me=ce*.7+ye*2,u=yt%2?1:-1,U=mn(ze)+u*(8.6+1.2*fe(ye,1))+1.7*ni(Me),C=3.4+1.6*fe(ye,2)+.7*ni(Me*2.1)+.12*ni(ce*15+xt),ee=-ze+1.7*Wg(Me*.8),Ie=.95*vr(ni(ce*8.5+xt*1.3))+.12;it.g.position.set(U,C,ee),it.g.rotation.set(.5,Me*.6+ye,.2*ni(Me)),it.g.scale.setScalar(1.15),it.w[0].rotation.z=Ie,it.w[1].rotation.z=us-Ie,it.shade.position.set(U-Nn[0]*C*.6,.07,ee-Nn[2]*C*.6),it.shade.scale.set(1.5,1,1.5)})}return{root:h,step(_e,ce){let De=O(_e,ce);re(_e,ce),Ve(_e,ce),Yc(De)},fresh(){L=je=null,Yc(0)},solids(_e){v.visible&&L&&i.mode!=="title"&&_e(M.x,M.z,1.6,M.y-1.1,M.y+1.1,()=>{M.y=tr(1.2,M.y-.7)},null),k.visible&&ne.forEach((ce,De)=>_e(ce.x,ce.z,De?.9:1.02,ce.y,ce.y+(De?1.66:2.32)*(1-Ur(ce.sq,-.2,.4)),Ht,ce))},hungry(_e){let ce=L&&!L.how&&!m.has(L.b)&&v.visible?L.b:null,De=ce?(ce.at-i.run-b)/tr(i.speed,4):9;return De<_e&&De>.12?ce:null},feed(_e){L.how="fed",L.t=0,L.wait=_e},mouth(_e){return _e.set(M.x,M.y-.5,M.z)},shift(_e){M.z+=_e},drift(_e){return Ho.forEach((ce,De)=>{let Je=ce.at-i.run;Je<34&&Je>-5&&(_e=i.plan.grub===De?Ur(_e,-1,0)*ce.dir:ce.dir*5.6)}),ml.forEach(ce=>{let De=ce.at-i.run;De<24&&De>-3&&(_e=0)}),_e},showAll(_e){for(let ce of h.children)ce.visible=_e},test:{get fly(){return L},get walk(){return je},bee:v,parts:ne,p:M}}}var{min:Ll,max:Xs,abs:Ds,sin:ri,cos:yo,exp:Yg,floor:Xg,atan2:Cv,PI:Da,random:Yi,hypot:Iv}=Math,Dl=hn*2+mr,_o=(n,e,t)=>n<e?e:n>t?t:n,vo=(n,e,t)=>n+(e-n)*t,Jr=(n,e)=>1-Yg(-n*e),Zr=n=>(n=_o(n,0,1),n*n*(3-2*n)),Na=(n=0,e=0,t=0)=>new ue(n,e,t),$g=2.1;function Pv({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:l,Z:a,seen:c,camera:g,next:m,onward:h,met:x}){let w=new At;n.add(w);let A=_t({lump:.42,freq:.55,round:!0}),f=_t({lump:.5,freq:.13,round:!0}),d=(we,Ze,ke)=>{let Qe=new vt(typeof we=="string"?qt(e[we]):we,Ze);return typeof we=="string"&&(Qe.name=we),Qe.frustumCulled=!1,ke.add(Qe),Qe},y=new bi(1,1);y.rotateX(-Da/2);let b=(we,Ze,ke,Qe=w)=>{let mt=new qi(we,Ze,ke);return mt.frustumCulled=!1,Qe.add(mt),mt},v=we=>{let Ze=cl[we],ke=12,Qe=new bi(Ze*2,Ze*2,ke,ke),mt=Object.keys(cl).indexOf(we),Ct=Qe.attributes.uv;Qe.rotateX(-Da/2);for(let Ft=0;Ft<Ct.count;Ft++)Ct.setXY(Ft,(mt%4+Ct.getX(Ft))/4,(3-Xg(mt/4)+Ct.getY(Ft))/4);let Wt=d(Qe,jn(i,.6),w);return Wt.position.y=.06,Wt.renderOrder=-4,Wt},T=new An,S=new Jn,p=new ts,M=Na(),D=Na(),R=Na(),P=()=>r.mode==="collect",z=(we,Ze)=>{let ke=ri(we*91.7+Ze*47.3)*9301.7;return ke-Xg(ke)},L=(we,Ze,ke,Qe,mt,Ct,Wt=0,Ft=0,Lt=0)=>we.setMatrixAt(Ze,T.compose(D.set(ke,Qe,mt),S.setFromEuler(p.set(Wt,Ft,Lt)),M.set(Ct,Ct,Ct))),I=44,O=["#46a04a","#7dc84c"].map(we=>b(qt(gr(e.jungleLeafFar,"jungle",we)),A,I/2)),H=Array.from({length:I},()=>({t:9,life:1}));function _(we,Ze,ke,Qe,mt,Ct,Wt=0){for(let Ft of H){if(!we)break;if(Ft.t<Ft.life)continue;we--;let Lt=Yi()*6.283;Object.assign(Ft,{t:0,life:1.1+Yi()*.8,x:Ze+(Yi()-.5)*mt,y:ke+(Yi()-.5)*mt*.6,z:Qe+(Yi()-.5)*2,vx:yo(Lt)*Ct,vy:Ct*(.3+Yi()*.7),vz:ri(Lt)*Ct+Wt,r:Yi()*6,w:(Yi()-.5)*12,k:.32+Yi()*.3,fall:Wt?1.5:7})}}function $(we){let Ze=[0,0];H.forEach((ke,Qe)=>{if(ke.t+=we,ke.t>=ke.life)return;ke.vy-=ke.fall*we,ke.vx*=Yg(-.8*we),ke.x+=ke.vx*we,ke.y=Xs(.1,ke.y+ke.vy*we),ke.z+=ke.vz*we,ke.r+=ke.w*we;let mt=Qe%2;L(O[mt],Ze[mt]++,ke.x,ke.y,ke.z,ke.k*Ll(1,ke.t*8,(ke.life-ke.t)*4),ke.r,ke.r*.7,ke.r*.4)}),O.forEach((ke,Qe)=>{ke.count=Ze[Qe],ke.visible=Ze[Qe]>0,ke.instanceMatrix.needsUpdate=!0})}let k={p:0,swell:0,wind:0},F=null;function J(we){let Ze=k.p%1;k.p+=we/6.8;let ke=k.p%1,Qe=ke<.42?Zr(ke/.42):1-Zr((ke-.5)/.42),mt=Dl-r.run,Ct=r.mode==="title"?.35:Zr((170-mt)/95),Wt=r.mode==="title"?.35:.35+.65*Zr((190-mt)/150);!(F&&F.big>0)&&Me.wake<.2&&(ke<Ze&&D0(!0,Wt),Ze<.5&&ke>=.5&&D0(!1,Wt));let Ft=F?F.big:0;k.swell+=(Ft-k.swell)*Jr(Ft>k.swell?3:9,we),k.wind+=((F?F.wind:0)-k.wind)*Jr(F&&F.wind>0?14:3,we),Mt.uHeave.value.set((.75+1.75*Qe)*(1-.8*Ct)+1.5*k.swell,0,.0028,k.wind*(1+.13*ri(Mt.uTime.value*11)))}let K=1.12,q=-1.7,G=(we,Ze)=>{let ke=new At,Qe=new At;w.add(ke),ke.scale.setScalar(we),ke.add(Qe);let mt=(an,St)=>d(qt(Ze?Ze(e[an]):e[an]),A,St),Ct=[mt("walker",Qe)],Wt=[mt("walkerFar",Qe)],Ft=new At;Ft.position.set(0,2.9,.93),Qe.add(Ft);let Lt=d("walkerEyes",A,Ft),It=d("walkerLids",A,Ft),wn=d("walkerLidsFar",A,Ft),Nt=[-.5,.5].map(an=>{let St=d("walkerLeg",A,ke);return St.position.x=an,St}),dn=[-1,1].map(an=>{let St=new At;return Qe.add(St),Ct.push(mt("walkerArm",St)),Wt.push(mt("walkerArmFar",St)),St.position.set(an*.82,2.95,.15),St.rotation.y=an<0?Da:0,St});return{g:ke,body:Qe,eyes:Lt,lids:It,lids2:wn,legs:Nt,arms:dn,whole:Ct,rough:Wt,size:we,shade:v("walker"),up:0,vu:0,eye:0,raise:[0,0]}},ne=we=>{let Ze=we.col.slice();for(let ke=0;ke<Ze.length;ke+=4){let[Qe,mt,Ct]=[Ze[ke],Ze[ke+1],Ze[ke+2]];if(mt>Qe*1.15&&mt>110){let Wt=_o((Qe-40)/75,0,1);Ze[ke]=vo(214,255,Wt),Ze[ke+1]=vo(96,146,Wt),Ze[ke+2]=vo(190,214,Wt)}}return{...we,col:Ze}},le=G(K,null),Ce=G(.52,ne),j=null,qe=new At,je=_t({lump:.5,freq:.62,glow:.1});w.add(qe),[[0,.52,0],[-.52,.12,.16],[.52,.12,.1]].forEach(([we,Ze,ke],Qe)=>{let mt=d(s.coin,je,qe);mt.position.set(we,Ze,ke),mt.rotation.z=[0,.35,-.35][Qe]});let et=0;function Ht(we,Ze,ke,Qe,mt,Ct,Wt,Ft,Lt,It,wn){we.vu+=(((Ft?1:0)-we.up)*150-we.vu*11)*Lt,we.up+=we.vu*Lt,we.eye+=((Ft?1:0)-we.eye)*Jr(11,Lt);let Nt=_o(we.vu*.035,-.12,.12),dn=ri(It*.9+we.size*9)>.988;we.g.position.set(Ze,Qe,ke),we.g.rotation.y=mt,we.body.position.y=we.up+.1*Ds(ri(Wt))*Ct,we.body.rotation.z=.09*ri(Wt)*Ct+.02*ri(It*1.1),we.body.scale.set(1-Nt*.5,1+Nt,1-Nt*.5),we.eyes.visible=we.eye>.15&&!dn,we.eyes.scale.set(1,Xs(.12,we.eye),1),we.lids2.visible=!we.eyes.visible&&we.far,we.lids.visible=!we.eyes.visible&&!we.far;for(let an of we.whole)an.visible=!we.far;for(let an of we.rough)an.visible=we.far;we.legs.forEach((an,St)=>{let Qn=Wt+St*Da;an.position.y=we.up+Xs(0,yo(Qn))*.22*Ct,an.rotation.x=ri(Qn)*.55*Ct,an.visible=we.up>.05}),we.arms.forEach((an,St)=>{let Qn=wn&&wn[0]===(St?1:-1)?wn[1]:0;we.raise[St]+=(Qn-we.raise[St])*Jr(12,Lt),an.rotation.z=-1.25+.25*ri(Wt+St*Da)*Ct+we.raise[St]}),we.shade.position.set(Ze,.06,ke),we.shade.scale.setScalar(we.size*(1-Ll(.5,Qe*.08)))}function re(we,Ze){let ke=r.mode==="title"?null:m(xl,26),Qe=!!ke&&Ds(ke.at-r.run)<c();for(let Fe of[le,Ce])Fe.g.visible=Fe.shade.visible=Qe;if(!Qe){j=null,et=0,qe.visible=!1;return}if(!j||j.g!==ke){j={g:ke,o:-11,y:0,vy:0,how:null,five:!1,said:!1,stride:0,f:r.f,calm:0,aside:0};for(let Fe of[le,Ce])Fe.up=Fe.vu=Fe.eye=0}let mt=ke.dir,Ct=(r.run-ke.at)*r.f,Wt=-Ct/Xs(r.speed,4),Ft=Ct>-54||j.said;Ft&&!j.said&&(j.said=!0,Ng()),j.f!==r.f&&!(r.turn>0)&&(j.f=r.f,Ds(Ct)>7&&(j.how=null,j.five=!1));let Lt=0;j.how==="bump"?Lt=_o((j.aside-j.o)*9,-15,15):le.up>.8&&(Lt=r.f<0||Ct>6?j.o<12.5?2.4:0:Ct<-6.5?_o((q-j.o)/Xs(Wt-.6,.15),0,3.6):0),j.o+=Lt*we,j.stride+=(2+Ll(9,Ds(Lt))*2.2)*we*(Ds(Lt)>.05?1:0);let It=mt*r.o,wn=It>j.o+2.3||It<j.o-5.6,Nt=h()&&!r.tall&&(!x.has(ke)||j.five);j.calm=Xs(0,(j.calm||0)-we),!j.how&&Ct>-5&&(j.how="pass",wn&&Nt&&!j.five&&o.count("dodge")),!P()&&j.how==="pass"&&wn&&Nt&&!j.five&&Ct<-1&&(j.five=!0,x.add(ke)),Ft&&[[0,0,r.tall?2.7:2.15],[-3.5,1.1,r.tall?2.3:1.7]].forEach(([Fe,Re,Te])=>{let Ye=It-(j.o+Fe),Ot=-3.6-Re*r.f-(r.tall?.6:0),Be=Ye<0?-1:1;if(!(Ds(Ye)>=Te||j.y>2||Ct<Ot||Ct>2.4)){if(Ct>-1.6){r.o+=mt*Be*(Te-Ds(Ye))*Jr(16,we),r.vo*mt*Be<0&&(r.vo=0);return}j.calm>0||(j.calm=.7,j.how="bump",j.five=!1,j.aside=r.f<0?Xs(j.o,It+8):Ll(j.o-2,It-4.6),j.vy=7.5,le.vu-=7,Ce.vu-=7,o.bump(),_(16,l(ke.at)+mt*j.o,4.6,a(ke.at)+1.5*r.f,4,4),x.has(ke)||o.spill(),x.add(ke),yr(),o.count("bump"))}}),(j.vy||j.y>0)&&(j.vy-=25*we,j.y+=j.vy*we,j.y<=0&&(j.y=j.vy=0,le.vu-=5,Ce.vu-=5,os())),j.five&&!j.done&&Ct>-.8&&(j.done=!0,o.hand(R),_(9,R.x,R.y,R.z,.8,3.4),Dh(),o.treat(qe.position,3),o.party(1.1),o.count("five"),le.vu+=6,Ce.vu+=7),le.far=Ce.far=Ds(Ct)>58;let dn=_o(Ds(Lt),0,1),an=Zr((Ct+26)/16)*(Ct<5?1:0),St=mt*vo(.95,.12,an)*(dn||an?1:.3),Qn=Ft&&le.up>.6&&Ct<1.6&&!r.tall&&h()&&j.how!=="bump",fi=Qn?[mt,j.five&&Ct>-3.4?.36:1.15+.12*ri(Ze*8)]:Ct>0&&Ct<14?[mt,1.7+.35*ri(Ze*9)]:null,Xn=l(ke.at)+mt*j.o,_i=a(ke.at);Ht(le,Xn,_i,j.y,St,dn,j.stride,Ft,we,Ze,fi);let Fn=Qn&&!j.done&&(j.five||!x.has(ke));if(et+=((Fn?1:0)-et)*Jr(Fn?9:30,we),qe.visible=et>.03,qe.visible){let Fe=le.arms[mt>0?1:0];Fe.updateWorldMatrix(!0,!1),Fe.localToWorld(qe.position.set(2,1.25,0)),qe.position.y+=.35,qe.position.z+=.65,qe.rotation.set(0,.5*ri(Ze*2.2),.05*ri(Ze*3)),qe.scale.setScalar(1.5*et)}let N=j.o-3.5,se=j.o>-10.9?dn:0;Ht(Ce,l(ke.at)+mt*N,_i+1.1,j.y*.8+.22*Ds(ri(j.stride*1.9))*se,St,se,j.stride*1.9,Ft&&Ct>-48,we,Ze+1,Ct>-20&&Ct<14?[mt,1.6+.4*ri(Ze*11)]:null)}let Le=we=>{we.vu-=7,_(5,we.g.position.x,4.6*we.size,we.g.position.z+1,3*we.size,3)},$e=Array.from({length:9},()=>({x:0,y:0,z:0})),Pe=[Na(),Na(),Na(),Na()],de=new At;w.add(de),d("crocTail",_t({lump:.5,freq:.3,round:!0,neck:Pe}),de);let fe=9,Ve=b(y,jn(t,.62),fe);Ve.renderOrder=-3;let _e=17.5,ce=null,De=Na();function Je(we,Ze){let ke=r.mode==="title"?null:m(yl,26),Qe=!!ke&&Ds(ke.at-r.run)<c();if(de.visible=Ve.visible=Qe,!Qe){ce=null;return}(!ce||ce.q!==ke)&&(ce={q:ke,how:null,phi:1.1,h:1.2,jump:!1,n:0});let mt=ke.side,Ct=(r.run-ke.at)*r.f,Wt=-Ct/Xs(r.speed,4),Ft=h()&&!ce.how&&!x.has(ke),Lt=.55,It=17.8;ce.jump&&Ft&&o.hang(Wt);let wn=(ce.how?-1:1)*(1.1+.1*ri(Ze*1.3)),Nt=1.1+.45*ri(Ze*1.9),dn=4,an=3.2,St=mt*r.o>-1.7;if(Ft&&Wt<3.6&&Wt>Lt){let _i=(3.6-Wt)*2.75;wn=1-.42*(.5-.5*yo(_i)),Nt=5+.5*ri(_i),an=6.4,dn=7;let Fn=Xg(_i/Da);Fn>ce.n&&(ce.n=Fn,Fn%2&&N0(.5))}else if((Ft||ce.how)&&Wt<=Lt&&Wt>-Lt){ce.sung||(ce.sung=!0,N0(1));let _i=(Lt-Wt)/(2*Lt);wn=vo(1,-1,Zr(_i)),Nt=vo(4.4,r.tall?.9:P()&&(St||ce.jump)?2.75:1.35,Zr(_i*2.6)),an=4.6,dn=40}Ft&&r.tall&&Wt<.36&&(ce.leap||(ce.leap=!0,o.hop(6.6))),Ft&&Wt<.03&&(x.add(ke),r.tall?ce.how="over":ce.jump?(ce.how="over",o.mateHead(R),o.treat(R.setY(R.y-1),3),o.party(1.2),o.count("over")):St?(ce.how="swish",r.whirl=1.5,o.spill(),o.hop(4.6),o.slow(5,1),r.shock=1.3,xs(),Jo(),o.count("swish")):(ce.how="miss",o.count("missed")));let Qn=Jr(dn,we);ce.phi+=(wn-ce.phi)*Qn,ce.h+=(Nt-ce.h)*Qn,ce.arch=(ce.arch??an)+(an-(ce.arch??an))*Jr(dn,we);let fi=ce.phi,Xn=.1*ri(Ze*2.1);de.position.set(l(ke.at)+mt*_e,0,a(ke.at)),de.rotation.y=mt*Da/2,Pe[0].set(0,-.2,0),Pe[1].set(mt*ri(fi*.35)*It*.3,ce.arch,-yo(fi*.35)*It*.3),Pe[2].set(mt*ri(fi*.75+Xn)*It*.72,ce.arch*.75+ce.h*.4,-yo(fi*.75+Xn)*It*.72),Pe[3].set(mt*ri(fi)*It,ce.h,-yo(fi)*It);for(let _i=0;_i<fe;_i++){let Fn=(_i+.5)/fe,N=1-Fn,se=$e[_i];De.set(0,0,0).addScaledVector(Pe[0],N*N*N).addScaledVector(Pe[1],3*N*N*Fn).addScaledVector(Pe[2],3*N*Fn*Fn).addScaledVector(Pe[3],Fn*Fn*Fn);let Fe=de.position.x+mt*De.z,Re=de.position.z-mt*De.x,Te=De.y/Nn[1],Ye=vo(4.2,2,Fn)*(1+De.y*.05);se.x=Fe,se.y=De.y,se.z=Re,Ve.setMatrixAt(_i,T.compose(D.set(Fe-Nn[0]*Te*.6,.075,Re-Nn[2]*Te*.6),S.identity(),M.set(Ye,1,Ye)))}Ve.instanceMatrix.needsUpdate=!0}let B=new At;w.add(B);let it=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([we,Ze,ke])=>{let Qe=d("curl",_t({lump:.4,freq:.6,round:!0,glow:.16}),B);return Qe.position.set(we,Ze,0),Qe.scale.setScalar(ke),Qe}),xt=d(y,jn(t,.7),w);xt.renderOrder=-3,xt.position.y=.07;let yt=d(s.hatBush,A,w),ye={t:9};function ze(we,Ze){let ke=r.mode==="title"?null:m(ph,24);if(yt.visible=ye.t<2,yt.visible){let It=ye.t+=we,wn=Ll(1,It/1.7);yt.position.set(ye.x+ye.s*4.5*wn,ye.y+5.5*It-2.2*It*It,ye.z+(4+9*It)*It),yt.rotation.set(It*5,It*7,It*3),yt.scale.setScalar(Ll(1,(2-It)*4))}if(!ke||Ds(ke.at-r.run)>110){F=null,B.visible=xt.visible=!1;return}(!F||F.q!==ke)&&(F={q:ke,n:0,big:0,wind:0,how:null,held:!1,lock:null,t:0});let Qe=F,mt=(ke.at-r.run)/Xs(r.speed,4);if(h()&&!Qe.how&&!x.has(ke)){for(let[It,wn,Nt]of[[1,5,.35],[2,3.9,.65],[3,2.8,1]])mt<wn&&Qe.n<It&&(Qe.n=It,Qe.big=Nt,Qe.wind=-.35*It,Lg(It));mt<1.55&&Qe.n===3&&(Qe.n=4,Qe.big=0,Qe.wind=1.5,Qe.t=0,r.quake=1,Dg(),at.wake=3,Qe.lock=_o(r.o+r.vo*.15,-6,6)),Qe.n<4&&Qe.n>1&&Yi()<we*9*Qe.n&&_(1,l(r.run+8)+(Yi()-.5)*22,2+Yi()*4,a(r.run+4+Yi()*16),1,.6,-13),Qe.n===4&&mt<.02&&(Qe.how=r.tall?"pass":Ds(r.o-Qe.lock)>2.7?"miss":Qe.held?"held":"blown",x.add(ke),Qe.how==="held"?(o.mateHead(R),o.treat(R.setY(R.y+.8),3),o.party(1.2),yr(),o.count("held")):Qe.how==="blown"?(o.mateHead(R),r.shock=1.4,o.slow(5,.9),_(8,R.x,R.y,R.z,2,3),go(),r.hat?(yt.geometry=s[r.hat],Object.assign(ye,{t:0,x:R.x,y:R.y,z:R.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat")):o.count("blown")):o.count("miss"))}else!Qe.how&&Qe.n<4&&(Qe.n=0,Qe.big=Qe.wind=0);if(Qe.n===4&&(Qe.t+=we,Qe.wind=1.5*Yg(-Xs(0,Qe.t-.9)*2.4),Qe.t<1.5)){for(let It=0;It<2;It++)if(Yi()<.55){let wn=34+Yi()*14;_(1,l(r.run+wn)+(Yi()-.5)*26,1+Yi()*5,a(r.run+wn),1,1.2,30+Yi()*10)}}let Wt=Qe.n===4?Qe.how?Qe.t0=(Qe.t0??0)-we*34:mt*(Xs(r.speed,4)+24):99;if(B.visible=xt.visible=Qe.n===4&&Wt>-22&&Wt<60&&Qe.lock!==null,!B.visible)return;let Ft=r.run+Wt,Lt=Ll(1,Qe.t*5);B.position.set(l(Ft)+Qe.lock,1.75+.15*ri(Ze*17),a(Ft)),B.scale.setScalar(1.25*Lt),it.forEach((It,wn)=>{It.rotation.z=-Ze*(9+wn*2)+wn}),xt.position.x=B.position.x,xt.position.z=B.position.z,xt.scale.set(5*Lt,1,3.4*Lt),Yi()<we*26&&_(1,B.position.x,1.6,B.position.z,3,2,20)}let Me={wake:0,look:[0,0],lids:[.42,.42]},u=new At;w.add(u);let U=d("crocFace",f,u),C=d("crocFaceFar",f,u),ee=v("crocFace"),Ie=.46,ge=_t({lump:.18,freq:.3,round:!0,glow:.06}),Ne=["crocEye","crocLid","crocEyeFar","crocLidFar"].map(we=>qt(e[we])),Ue=[-5.1,5.1].map(we=>{let Ze=new At;Ze.position.set(we,6.7,-4.6),u.add(Ze);let ke=d("crocEye",ge,Ze),Qe=d("crocLid",f,Ze);return ke.rotation.order="YXZ",{g:Ze,ball:ke,lid:Qe,open:0,v:0}}),me=b(qt(e.zed),_t({lump:.4,freq:.6,round:!0,glow:.22}),3);function Ee(we,Ze){let ke=Dl-r.run,Qe=r.mode!=="title"&&ke<c();if(u.visible=ee.visible=me.visible=Qe,!Qe){Me.wake=0;return}let mt=l(Dl),Ct=a(Dl)-lg,Wt=r.chestT||0,Ft=r.stage;U.visible=ke<90,C.visible=!U.visible;for(let Nt of Ue)Nt.ball.geometry=Ne[U.visible?0:2],Nt.lid.geometry=Ne[U.visible?1:3];u.position.set(mt,0,Ct),ee.position.set(mt,.06,Ct),u.scale.set(1,1+.018*ri(k.p*2*Da-.6),1);let Lt=0,It=0;if(Ft==="go")Lt=ke<46&&ke>27?.34:0;else if(Ft==="chest")Lt=Wt>2&&Wt%4>2.9?.3:0;else if(Ft==="open")Lt=Wt<.8?0:1,Wt>2.05&&Wt<2.4&&(Lt=0),Wt>.8&&Wt<.8+we*1.5&&Cl(),Wt>2.05&&Wt<2.05+we*1.5&&U0();else if(Ft==="end"){let Nt=(Wt+.6)%5;Lt=Nt>4.4&&Nt<4.7?0:.85,Nt>4.4&&Nt-we<=4.4&&U0()}else Ft==="leap"&&(Lt=Wt<2.7?1:0,It=Wt<2.6?1:0);let wn=Ft==="open"?Wt>.7:Ft==="end"||Ft==="leap"&&Wt<2.7;Me.wake+=((wn?1:0)-Me.wake)*Jr(5,we),Ft==="open"&&Wt>.6&&!Me.told&&(Me.told=!0,at.wake=6),Ft==="go"&&(Me.told=!1),R.set(l(r.run)+r.o,1.6,a(r.run)),Ue.forEach((Nt,dn)=>{let an=dn?Lt:It;Nt.v+=((an-Nt.open)*190-Nt.v*22)*we,Nt.open+=Nt.v*we,Nt.lid.rotation.x=vo(Ie,-.72,_o(Nt.open,0,1.1));let St=R.x-(mt+Nt.g.position.x),Qn=R.y-6.7,fi=R.z-(Ct-4.6),Xn=_o(Cv(St,fi),-.45,.45),_i=_o(-Cv(Qn,Iv(St,fi)),-.2,.26),Fn=Jr(6,we);Nt.ball.rotation.y+=(Xn-Nt.ball.rotation.y)*Fn,Nt.ball.rotation.x+=(_i-Nt.ball.rotation.x)*Fn});for(let Nt=0;Nt<3;Nt++){let dn=(Ze/5.4+Nt/3)%1,an=Zr(dn*5)*Zr((1-dn)*4)*(1-Me.wake)*(.8+1.7*dn);L(me,Nt,mt+8.6+3.2*dn+.7*ri(dn*9+Nt),9.4+9*dn,Ct-3+2*dn,an,0,.25*ri(Ze+Nt),.22*ri(Ze*1.4+Nt*2))}me.instanceMatrix.needsUpdate=!0}let ie=_t({backdrop:!0,up:!0,round:!0,lump:.07,freq:.3,haze:0,glow:.13}),at={wake:0,next:9,flick:0},Z=new At;w.add(Z);let We=["moonCat","moonShut","moonOpen","moonTail"].map(we=>{let Ze=d(we,ie,Z);return Ze.renderOrder=-9.5,Ze}),[,rt,ct,wt]=We;wt.position.set(2.7,-4,-.6);let bt=[.05,.088,4.9],en=[-1.925,.034,3.3];Z.rotation.order="YXZ";function tt(we,Ze){Z.visible=Mt.uStorm.value<.3&&!Mt.uMist.value,Mt.uMoon.value=Z.visible?1:0;let[ke,Qe,mt]=r.mode==="title"?en:bt;R.set(ri(ke)*yo(Qe),ri(Qe),-yo(ke)*yo(Qe)),Mt.uSunDir.value.copy(R),Z.position.copy(g.position).addScaledVector(R,300),Z.rotation.set(Qe,-ke,0),Z.scale.setScalar(mt),at.wake=Xs(0,at.wake-we),(at.next-=we)<0&&(at.next=13+Yi()*10,at.wake=Xs(at.wake,1.8));let Ct=at.wake>0;at.flick+=((Ct?1:0)-at.flick)*Jr(4,we),ct.visible=Ct,rt.visible=!Ct,wt.rotation.z=.16*at.flick*ri(Ze*2.6)}let nn=24,Ut=3.4,Et=b(qt(e.crumbFar),_t({lump:.4,freq:.6,round:!0,glow:.62,tint:[1,.8,.3]}),nn);function fn(we){if(Et.visible=Mt.uWet.value===0,!Et.visible)return;let Ze=Math.ceil((r.s-(r.mode==="title"||r.back?72:8))/Ut);for(let ke=0;ke<nn;ke++){let Qe=Ze+((ke-Ze)%nn+nn)%nn,mt=(Qe%141+141)%141,Ct=Qe*Ut,Wt=we*(.5+.3*z(mt,3))+mt,Ft=mn(Ct)+(mt%2?1:-1)*(6.4+5*z(mt,1))+1.3*ri(Wt),Lt=Zr((Ds(Ct-r.s)<72?72-Ds(Ct-r.s):0)/14)*Zr((Iv(Ft-g.position.x,-Ct-g.position.z)-4)/4);L(Et,ke,Ft,1.2+2.6*z(mt,2)+.6*ri(Wt*1.7),-Ct+1.2*yo(Wt*.9),(.2+.09*ri(we*2.2+mt*2))*Lt)}Et.instanceMatrix.needsUpdate=!0}function vn(){if(!h()||r.stage!=="go"||!P()||r.tall)return null;let we=Xs(r.speed,4);if(ce&&!ce.how&&!ce.jump&&!x.has(ce.q)&&de.visible){let Ze=(ce.q.at-r.run)/we;if(Ze<1.7&&Ze>.08&&ce.q.side*r.o>-2.4)return{kind:"jump",tb:Ze}}if(F&&!F.how&&!F.held&&!x.has(F.q)&&F.n>2)return{kind:"hold"};if(j&&!j.how&&!j.five&&!x.has(j.g)){let Ze=r.run-j.g.at,ke=-Ze/we;if(ke<2.2&&ke>.1&&j.g.dir*r.o>j.o+2.3)return{kind:"five"}}return null}function jt(){let we=vn();return we?(o.count("fed"),we.kind==="jump"?(ce.jump=!0,o.leap(Xs(0,we.tb-.45)),"jump"):we.kind==="hold"?(F.held=!0,La(),"hold"):(j.five=!0,x.add(j.g),Ph(),"five")):!1}return{root:w,step(we,Ze){J(we),re(we,Ze),Je(we,Ze),ze(we,Ze),Ee(we,Ze),tt(we,Ze),fn(Ze),$(we)},fresh(){j=ce=F=null,ye.t=9,yt.visible=!1;for(let we of H)we.t=9;for(let we of Ue)we.open=we.v=0;Me.wake=0,at.wake=0,k.swell=k.wind=0,w.visible=r.place===2,r.place!==2&&(Mt.uHeave.value.set(0,0,0,0),Mt.uSunDir.value.copy(fl),Mt.uMoon.value=0)},solids(we){if(j)for(let Ze of[le,Ce])Ze.up>.3&&we(Ze.g.position.x,Ze.g.position.z,Ze===le?1.28:.72,Ze.g.position.y,Ze.g.position.y+5.6*Ze.size,Le,Ze,!0);if(u.visible&&Dl-r.run<40)for(let Ze of[-5,-2.5,0,2.5,5])we(l(Dl-1.3)+Ze,a(Dl-1.3),2.2,0,3.2,null,null,!0)},whip(we){if(!ce||ce.how&&Ds(ce.phi)>.98)return null;for(let Ze=1;Ze<fe;Ze++){let ke=$e[Ze-1],Qe=$e[Ze];if((ke.x-we)*(Qe.x-we)>0)continue;let mt=(we-ke.x)/(Qe.x-ke.x||1);return{z:vo(ke.z,Qe.z,mt),y:vo(ke.y,Qe.y,mt)}}return null},shift(we){for(let Ze of H)Ze.z+=we;ye.z+=we},meal:vn,press:jt,get five(){let we=vn();return we&&we.kind==="five"||j&&j.five&&r.run-j.g.at<.8?-j.g.dir:0},get holding(){return!!F&&F.held&&!F.how},drift(we){return xl.forEach(Ze=>{let ke=Ze.at-r.run;ke<36&&ke>-5&&(we=Ze.dir*1.5)}),yl.forEach(Ze=>{let ke=Ze.at-r.run;ke<32&&ke>-4&&(we=Ze.side*1.2)}),ph.forEach(Ze=>{let ke=Ze.at-r.run;ke<30&&ke>-4&&(we=0)}),we},coinAt(we){let Ze=xl.find(Qe=>we>Qe.at-28&&we<Qe.at+10);if(Ze)return Ze.dir*3.6;let ke=yl.find(Qe=>we>Qe.at-28&&we<Qe.at+9);return ke?-ke.side*3.6:0},showAll(we){for(let Ze of w.children)Ze.visible=we;we&&(w.visible=ct.visible=rt.visible=!0)},test:{get walk(){return j},get lash(){return ce},get blow(){return F},face:Me,moon:at,mum:le,kid:Ce,tail:de,head:u,eyes:Ue,cat:Z,lungs:k,leaves:H,puff:B,hat:yt}}}var{min:ys,max:_r,abs:un,sin:cn,cos:$i,exp:ka,floor:Jg,atan2:Ua,PI:Ii,random:vi,hypot:Zg}=Math,Fa=2*Ii,A3=hn*2+mr,br=(n,e,t)=>n<e?e:n>t?t:n,Kg=(n,e,t)=>n+(e-n)*t,Oa=(n,e)=>1-ka(-n*e),Ko=n=>(n=br(n,0,1),n*n*(3-2*n)),jc=(n=0,e=0,t=0)=>new ue(n,e,t),Lv=1.12;function Dv({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:l,Z:a,seen:c,camera:g,onward:m,met:h}){let x=new At;n.add(x),x.visible=!1;let w=_t({lump:.42,freq:.55,round:!0}),A=_t({lump:.45,freq:.3,round:!0,snowy:!0,stiff:!0}),f=_t({lump:.5,freq:.13,round:!0,snowy:!0,stiff:!0}),d=_t({lump:.5,freq:.24,round:!0,snowy:!0,stiff:!0,baked:!0}),y=_t({lump:.5,freq:.62,glow:.1,baked:!0,stiff:!0}),b=(X,ae,te=x)=>{let pe=new vt(typeof X=="string"?qt(e[X]):X,ae);return typeof X=="string"&&(pe.name=X),pe.frustumCulled=!1,te.add(pe),pe},v=[],T=X=>(X.geometry.boundingSphere.radius+=18,v.push(X),X),S=(X=x)=>{let ae=new At;return X.add(ae),ae},p=new bi(1,1);p.rotateX(-Ii/2);let M=(X,ae,te)=>{let pe=new qi(typeof X=="string"?qt(e[X]):X,ae,te);return pe.frustumCulled=!1,pe.instanceMatrix.setUsage(al),x.add(pe),pe},D=Object.keys(ul),R=Math.max(4,Math.ceil(D.length/4)),P=(X,ae=1)=>{let te=ul[X]*ae,pe=12,Ke=new bi(te*2,te*2,pe,pe),ot=D.indexOf(X),Rt=Ke.attributes.uv;Ke.rotateX(-Ii/2);for(let tn=0;tn<Rt.count;tn++)Rt.setXY(tn,(ot%4+Rt.getX(tn))/4,(R-1-Jg(ot/4)+Rt.getY(tn))/R);let He=b(Ke,jn(i,.6));return He.position.y=.06,He.renderOrder=-4,He},z=new An,L=new Jn,I=new ts(0,0,0,"YXZ"),O=jc(),H=jc(),_=jc(),$=()=>r.mode==="collect",k=(X,ae)=>{let te=cn(X*91.7+ae*47.3)*9301.7;return te-Jg(te)},F=(X,ae,te,pe,Ke,ot,Rt=ot,He=ot,tn=0,_n=0,En=0)=>X.setMatrixAt(ae,z.compose(H.set(te,pe,Ke),L.setFromEuler(I.set(tn,_n,En)),O.set(ot,Rt,He))),J=X=>X.lane&&gt.on?hl(X.at,X.lane):l(X.at),K=X=>!X.lane||X.lane===gt.lane,q=()=>r.mode!=="title",G=()=>r.tall&&r.car!=="dino",ne=(X,ae)=>{let te=X.filter(K);return r.back?te.findLast(pe=>pe.at<r.run+ae):te.find(pe=>r.run<pe.at+ae)},le=X=>X.reduce((ae,te)=>!ae||un(te.at-r.run)<un(ae.at-r.run)?te:ae,null),Ce=()=>_r(r.speed,4),j=X=>q()&&un(X-r.run)<c(),qe=60,je=M("woolTuft",w,qe),et=Array.from({length:qe},()=>({t:9,life:1}));function Ht(X,ae,te,pe,Ke,ot,Rt=0){for(let He of et){if(!X)break;if(He.t<He.life)continue;X--;let tn=vi()*Fa;Object.assign(He,{t:0,life:1.3+vi()*1,x:ae+(vi()-.5)*Ke,y:te+(vi()-.5)*Ke*.5,z:pe+(vi()-.5)*Ke,vx:$i(tn)*ot,vy:ot*(.3+vi()*.7),vz:cn(tn)*ot+Rt,r:vi()*6,w:(vi()-.5)*7,k:.5+vi()*.55})}}function re(X){let ae=0;for(let te of et)te.t+=X,!(te.t>=te.life)&&(te.vy-=5*X,te.vx*=ka(-.9*X),te.x+=te.vx*X,te.y=_r(.15,te.y+te.vy*X),te.z+=te.vz*X,te.r+=te.w*X,F(je,ae++,te.x,te.y,te.z,te.k*ys(1,te.t*8,(te.life-te.t)*4,_r(0,Zg(te.x-g.position.x,te.z-g.position.z)-1.5)/4),void 0,void 0,te.r,te.r*.7,te.r*.4));je.count=ae,je.visible=ae>0,je.instanceMatrix.needsUpdate=!0}let Le=[["sheepFine",10],["sheep",22],["sheepFar",26],["sheepDot",26]].map(([X,ae])=>Object.assign(M(X,w,ae),{name:"sheep"})),$e=M(p,jn(t,.62),60),Pe=[0,0,0,0],de=0;$e.renderOrder=-3;let fe=(X,ae,te,pe,{pitch:Ke=0,k:ot=1,squash:Rt=0,fine:He=!1,top:tn=0}={})=>{let _n=Zg(X-g.position.x,te-g.position.z),En=He?0:_n<36?1:_n<105?2:3,zt=Le[En];if(Pe[En]<zt.instanceMatrix.count&&F(zt,Pe[En]++,X,ae,te,ot*(1+Rt*.5),ot*(1-Rt),ot*(1+Rt*.5),Ke,pe),tn||de>=60||_n>170)return;let $t=_r(0,ae)/Nn[1]*.7,Cn=(2.5+ae*.12)*ot;F($e,de++,X-Nn[0]*$t,.05,te-Nn[2]*$t,Cn,1,Cn)},Ve=19,_e={said:0,next:0,moo:8};function ce(X,ae){_e.next-=X,_e.moo-=X,_e.moo<0&&q()&&(_e.moo=14+vi()*14,Zc(.9+vi()*.25,.35+vi()*.3));let te=q()?r.run:r.s,pe=q()&&!r.back?24:150,Ke=Math.ceil((te-(r.back?280:pe))/Ve),ot=Jg((te+(r.back?24:q()?285:60))/Ve);for(let Rt=Ke;Rt<=ot&&Rt<Ke+24;Rt++){let He=Rt*Ve+6*k(Rt,1),tn=gt.on?Kn(He):0,_n=tn?Rt%2?1:-1:0,En=_n&&tn<26?_n:k(Rt,2)<.5?-1:1,zt=_n*tn+En*(10.3+.7*k(Rt,3));if(k(Rt,5)<.22||S0(He,zt)||q()&&He>A3-20)continue;let $t=ci(He)+zt,Cn=q()?a(He):-He,Tn=He-te,ii=un(Tn)<24&&(!_n||_n===gt.lane||!gt.lane),si=ii?Ko((24-un(Tn))/8):0,xn=ae*8.5+Rt*2,Mi=un(cn(xn))*si*.95,Ki=Ua(-(l(r.run)+r.o-$t),-(-r.s-Cn)),na=k(Rt,4)*Fa;fe($t,Mi,Cn,na+Ua(cn(Ki-na),$i(Ki-na))*si,{k:1.08,pitch:.16*$i(xn)*si,squash:.1*si*(un(cn(xn))<.25?1:-.4)}),ii&&_e.said!==Rt&&_e.next<0&&Tn<16&&q()&&(_e.said=Rt,_e.next=6+vi()*6,er(.9+.35*k(Rt,6),.5))}}let De=T(b("welcome",A)),Je=P("welcome"),B=T(b("signpost",A)),it=P("signpost",1.25);B.scale.setScalar(1.25);function xt(X){if(De.visible=Je.visible=j(Yr),De.visible){let ae=ci(Yr),te=a(Yr),pe=Ko((26-un(Yr-r.run))/10);De.position.set(ae,0,te),Je.position.set(ae,.06,te),[[-4.6,.5],[5.2,-.4]].forEach(([Ke,ot],Rt)=>{let He=X*8+Rt*1.7;fe(ae+Ke,11.46+un(cn(He))*.6*pe,te,Ii+ot,{k:.95,pitch:.12*$i(He)*pe,top:1})})}B.visible=it.visible=j(_l),B.visible&&(B.position.set(ci(_l),0,a(_l)),it.position.set(ci(_l),.06,a(_l)))}let yt=["shed","shedFar","shedDot"].map(X=>{let ae=T(b(X,A));return ae.scale.setScalar(Lv),ae}),ye=P("shed",Lv),ze={cut:!1,done:!1};function Me(X){let ae=cs-r.run,te=j(cs),pe=un(ae)<62?0:un(ae)<150?1:2;yt.forEach((Ke,ot)=>{Ke.visible=te&&ot===pe,Ke.position.set(ci(cs),0,a(cs))}),ye.visible=te,ye.position.set(ci(cs),.06,a(cs)),!(!te||!m())&&(!ze.cut&&ae<11&&ae>0&&(ze.cut=!0,Bg()),ze.cut&&!ze.done&&ae>-8&&vi()<X*26&&Ht(1,l(r.run)+r.o+(vi()-.5)*3,1.2+vi()*2.4,a(r.run+2),1,2.4),!ze.done&&ae<.5&&ae>-20&&(ze.done=!0,G()||(o.wool(!0),o.party(1.5),o.count("woolly")),Ht(24,l(r.run)+r.o,2,a(r.run),2.6,4.4,-r.speed*.6),er(.75,1)))}let u=8,U=1.15,C=null,ee=0;function Ie(X,ae){let te=q()?ne(bl,26)||le(bl):null;if(!te||!gt.on||un(te.at-r.run)>c()){C=null;return}(!C||C.q!==te)&&(C={q:te,how:null,wait:0,said:!1,crew:Array.from({length:u},(He,tn)=>({i:tn,run:te.at-11+tn*3.1,o:-10.6-2.4*k(tn,1),y:0,t:-1,done:!1,yaw:0,paid:!1}))});let pe=K(te)&&gt.lane&&m()&&!h.has(te),Ke=te.at-r.run;pe&&Ke<74&&!C.said&&(C.said=!0,er(.8,.9),er(1.1,.7,.25)),pe&&!C.how&&(!$()&&Ke<30?Ne():r.speed<1.2&&Ke<22&&(C.wait+=X,C.wait>3.2&&(C.how="shoo",h.add(te),Nh(),o.count("shoo")))),C.how==="leap"&&Ke<-16&&h.add(te),pe&&(o.mateHead(_),C.top=ys(C.top??9,_.y));let ot=r.tall?7.6:br(((C.top??3)+1.3)/.88,5,7.6),Rt=ys(-6.3,r.o-5.2);for(let He of C.crew){let tn=J(te)-ci(te.at),_n=()=>ci(He.run)+te.lane*Kn(He.run)+He.o,En=a(He.run),zt=He.o,$t=5.2,Cn=0,Tn=0,ii=Ii/2*.2*(He.i%3-1),si=0;if(He.t>=0){He.t+=X/U;let xn=ys(1,He.t);xn<.62&&(He.mid+=br(r.o-He.mid,-8*X,8*X),He.to=2*He.mid-He.from),He.o=Kg(He.from,He.to,xn),He.y=ot*4*xn*(1-xn),Cn=.75*(.5-xn),ii=-Ii/2,Tn=-.1,!He.paid&&xn>.5&&(He.paid=!0,He.i%2&&o.treat(_.set(_n(),He.y,En),1)),xn>=1&&(He.t=-1,He.y=0,He.done=!0,He.land=0,os())}else{if(C.how==="leap"&&!He.done){zt=Rt,$t=13;let Mi=pe&&He.run-r.run<Ce()*U*.5+3.6&&He.run>r.run-3;Mi&&r.o-He.o<4.4?He.done=He.stay=!0:Mi&&(He.t=0,He.from=He.o,He.mid=r.o,He.to=2*r.o-He.o,Il(),er(.9+He.i*.07,.6),o.count("leaps"))}else C.how==="shoo"?(zt=9.2+2*k(He.i,2),$t=6):He.stay?(zt=ys(He.o,Rt-.4),$t=13):He.done?(zt=_r(He.o,8.4+2*k(He.i,2)),$t=3):pe&&Ke<66&&(zt=(He.i%3-1)*2.7+.8*k(He.i,3));let xn=br((zt-He.o)*6,-$t,$t);He.o+=xn*X,si=ys(1,un(xn)/2),si>.2?ii=xn>0?-Ii/2:Ii/2:He.done?ii=-Ii/2+1.2*k(He.i,4):ii=Ii+.5*cn(He.i*2),He.y=un(cn(ae*11+He.i))*.42*si,Cn=.1*cn(ae*11+He.i)*si,He.land=(He.land??9)+X,He.land<.5&&(Tn=.22*ka(-He.land*8)*$i(He.land*24))}{let xn=He.run-r.run,Mi=He.o-r.o;if(te.lane===gt.lane&&xn>-r.reach[1]-.6&&xn<r.reach[0]+.8&&He.y<(C.top??3)+.5&&un(Mi)<1.95){let Ki=(Mi<0?-1.95:1.95)-Mi;He.o+=Ki,He.t>=0&&(He.from+=Ki,He.to+=Ki,He.mid+=Ki)}}He.yaw+=Ua(cn(ii-He.yaw),$i(ii-He.yaw))*Oa(12,X),fe(_n(),He.y,En,He.yaw,{pitch:Cn,squash:Tn,fine:He.t>=0||un(He.run-r.run)<9&&C.how==="leap",k:1.12})}}let ge=X=>{X.t>=0||(X.land=0),er(1.2,.5)},Ne=()=>{C.how="leap",Ug(),o.party(.9),o.count("whistle")},Ue=[0,1].map(()=>{let X=S(),ae=S(X),te=b("rooLegs",w,ae),pe=b("rooTail",w,ae);b("rooBody",w,ae),te.position.set(0,1.1,.18),pe.position.set(0,.95,.62),X.rotation.order="YXZ";let Ke=b(p,jn(t,.66));return Ke.renderOrder=-3,{g:X,body:ae,legs:te,tail:pe,sh:Ke,q:null}}),me=.56,Ee=[],ie=(X,ae)=>{X.how==="over"||X.how==="away"||(X.how="over",X.hop=.02,X.dir=X.g.position.x<ae?-1:1)},at=()=>{Ee=dv.filter(()=>vi()<.38).map(X=>({...X,side:vi()<.5?-1:1,early:1.75+vi()*.75,stops:vi()<.4}))};function Z(X,ae){let te=q()?Ee.filter(pe=>gt.on&&un(pe.at-r.run)<c()&&(pe.at>r.run-40||r.back)).sort((pe,Ke)=>un(pe.at-r.run)-un(Ke.at-r.run)).slice(0,2):[];for(let pe of Ue)if(!te.includes(pe.q)){let Ke=te.find(ot=>!Ue.some(Rt=>Rt.q===ot));pe.q=null,Ke&&Object.assign(pe,{q:Ke,o:Ke.side*11.4,y:0,k:0,how:null,wait:0,yaw:-Ke.side*.6,hop:0,land:9,calm:0})}for(let pe of Ue){if(pe.g.visible=pe.sh.visible=!!pe.q,!pe.q)continue;let Ke=pe.q,ot=Ke.at-r.run,Rt=ot/Ce(),He=K(Ke)&&m()&&!h.has(Ke)&&(Ke.lane?!!gt.lane:!0),tn=0,_n=.95,En=-Ke.side*.6+.3*cn(ae*.7);He&&!pe.how&&Rt<Ke.early&&ot>3&&(pe.how="go",xs()),He&&pe.how==="go"&&Ke.stops&&!pe.stopped&&un(pe.o)<1.4&&pe.hop===0&&ot>2&&(pe.stopped=!0,pe.how="stare"),pe.how==="stare"&&(pe.wait+=X,(pe.wait>1.5||ot<-4)&&(pe.how="go")),pe.how&&(pe.calm-=X,ot<-10&&h.add(Ke)),pe.how==="go"?tn=6.4:pe.how==="away"?(tn=8.6,_n=1.7):pe.how==="over"&&(tn=9.5,_n=4.2);let zt=pe.dir||-Ke.side,$t=pe.o*zt>13.5;if(tn&&!$t){let na=pe.how==="over"?.95:pe.how==="away"?.72:me;pe.hop+=X/na,pe.o+=zt*tn*X,pe.y=_n*4*pe.hop*(1-pe.hop),En=zt>0?-Ii/2:Ii/2,pe.hop>=1&&(pe.hop=0,pe.y=0,pe.land=0,un(ot)<40&&Il(),pe.how!=="go"&&(pe.how="away"))}else pe.hop>0?(pe.hop=ys(1,pe.hop+X/me),pe.y=_n*4*pe.hop*(1-pe.hop),pe.hop>=1&&(pe.hop=0,pe.land=0)):(pe.y=0,pe.how==="stare"?En=Ii:$t&&(En=zt>0?-2.4:2.4));let Cn=pe.o-r.o;He&&pe.how&&pe.how!=="away"&&pe.how!=="over"&&!r.tall&&pe.y<2&&ot>.5&&ot<4.4&&un(Cn)<1.95?(h.add(Ke),pe.how="over",pe.hop=.02,pe.dir=Cn<0?-1:1,o.bump(),o.spill(),yr(.4),o.count("roo")):He&&pe.how&&ot<.4&&(h.add(Ke),o.count("rooPast")),pe.land+=X,pe.yaw+=Ua(cn(En-pe.yaw),$i(En-pe.yaw))*Oa(10,X);let Tn=pe.hop,ii=Tn>0?cn(Tn*Ii):0,si=.16*ka(-pe.land*7)*$i(pe.land*22),xn=J(Ke)+pe.o,Mi=a(Ke.at);pe.g.position.set(xn,pe.y,Mi),pe.g.rotation.y=pe.yaw,pe.g.scale.set(1+si*.5,1-si,1+si*.5),pe.body.rotation.x=-.42*ii+.03*cn(ae*1.7),pe.legs.rotation.x=Tn>0?(Tn<.6?-1*cn(Tn/.6*Ii*.5):Kg(-1,.45,(Tn-.6)/.4))+.42*ii:0,pe.tail.rotation.x=Tn>0?-.45*ii+.42*ii:0;let Ki=pe.y/Nn[1]*.7;pe.sh.position.set(xn-Nn[0]*Ki,.06,Mi-Nn[2]*Ki),pe.sh.scale.set(2.9+pe.y*.2,1,2.9+pe.y*.2)}}let We=()=>gt.lane||1,rt=[],ct=["bale","baleFar"].map(X=>{let ae=qt(e[X]);return ae.computeBoundingBox(),rt.push(ae.boundingBox.max.y),M(ae,A,3)}),wt=[0,1,2].map(X=>({k:X*.37,n:X,land:9})),bt=!1;function en(X,ae){let te=j(Go)&&gt.on,pe=Go-r.run,Ke=un(pe)>60?1:0;ct.forEach((ot,Rt)=>{ot.visible=te&&Rt===Ke}),te&&(wt.forEach((ot,Rt)=>{let He=Go+(Rt-1)*3.9,tn=We()*(Kn(He)+8.5),_n=ci(He)+tn,En=a(He),zt=2.6+.7*k(ot.n,2);ot.k+=X/(.92+.1*zt),ot.land+=X,ot.k>=1&&(ot.k-=1,ot.n++,ot.land=0,un(pe)<26&&!Rt&&xs());let $t=ka(-ot.land*7),Cn=rt[0]*(1-.26*$t*$i(ot.land*16))-.06+zt*4*ot.k*(1-ot.k),Tn=ot.n%2?Fa*Ko((ot.k-.12)/.76):0,ii=We()*.9+.7*cn(ot.n*2.1+Rt),si=.95;F(ct[Ke],Rt,_n,0,En,1.05*(1+.1*$t),1-.26*$t*$i(ot.land*16),1.05*(1+.1*$t),0,.5+Rt*.4);let xn=Tn+.1*cn(ot.k*Fa),Mi=si*cn(xn);fe(_n-Mi*cn(ii),Cn+si-si*$i(xn),En-Mi*$i(ii),ii,{pitch:xn,squash:ot.land<.4?.22*$t*$i(ot.land*22):0,k:1}),F($e,de++,_n,.05,En,3.1,1,3.1)}),ct[Ke].instanceMatrix.needsUpdate=!0,!bt&&m()&&pe<3&&(bt=!0,o.treat(_.set(J({at:Go,lane:gt.lane})+We()*8,4.5,a(Go)),2),o.party(1.1),er(1.15,.8),yr(.3),o.count("bales")))}let tt=S(),nn=["cow","cowFar","cowDot"].map(X=>b(X,w,tt)),Ut=[[0,.1,0],[.12,1.3,2.4],[-.1,.8,4.4]].flatMap(([X,ae,te],pe)=>["balloons","bunchFar"].map(Ke=>{let ot=b(Ke,w,tt);return ot.position.set(X,2.2,ae-.5),ot.scale.setScalar(1.75),ot.rotation.y=te,ot.i=pe,ot.far=Ke==="bunchFar",ot})),Et=0;tt.rotation.order="YXZ";function fn(X){let ae=Fc-r.run;if(!(tt.visible=j(Fc)&&gt.on&&!!gt.lane))return;let pe=ci(Fc)+gt.lane*Kn(Fc)-7.4-br(ae,-40,110)*.1+.9*cn(X*.37),Ke=5.6+.6*cn(X*.8),ot=a(Fc),Rt=un(ae)<26?0:un(ae)<80?1:2;nn.forEach((He,tn)=>{He.visible=tn===Rt}),tt.position.set(pe,Ke,ot),tt.rotation.set(.1*cn(X*.9),-1.15+.25*cn(X*.31),.13*cn(X*.7));for(let He of Ut)He.visible=He.far===un(ae)>34,He.rotation.z=.06*cn(X*1.3+He.i*2)-.08*cn(X*.7);F($e,de++,pe-Nn[0]*4,.05,ot-Nn[2]*4,4.6,1,4.6),m()&&ae<48&&Et<1&&(Et=1,Zc(.85,.8)),m()&&ae<5&&Et<2&&(Et=2,Zc(1.2,.9),o.treat(_.set(pe,Ke+.6,ot),3),o.party(1.1),o.count("daisy"))}let vn=S(),jt=["","Far"],we=jt.map(X=>b("tractor"+X,w,vn)),Ze=S(vn),ke=jt.map(X=>b("cart"+X,w,Ze)),Qe=S(vn),mt=jt.map(X=>b("farmer"+X,w,Qe)),Ct=1.28;vn.rotation.order="YXZ",Ze.position.set(0,0,Ct);for(let X of ke)X.position.z=-Ct;Qe.position.set(0,.98,.62);let Wt=[[-.8,.8,.52,1.54],[.8,.8,.52,1.54],[-.66,.42,-1.32,.8],[.66,.42,-1.32,.8]].map(([X,ae,te,pe])=>{let Ke=b("wheel",w,vn);return Ke.position.set(X,ae,te),Ke.scale.setScalar(pe),Ke.k=pe,Ke}).concat([-.9,.9].map(X=>{let ae=b("wheel",w,Ze);return ae.position.set(X,.46,2.45-Ct),ae.scale.setScalar(.88),ae.k=.88,ae})),Ft={run:Aa.from,v:0,next:0,left:7,rear:9,beat:0,roll:0,met:!1,bye:!1};function Lt(X,ae){let te=Ft,pe=te.run-r.run;if(!(vn.visible=j(te.run)&&gt.on&&!!gt.lane))return;let ot=m()&&r.stage==="go"&&pe<34&&pe>-6&&te.run<Aa.to-.3,Rt=ot?br(r.speed+(9.5-pe)*.9,pe>14?3.5:0,19):0;Rt=ys(Rt,(Aa.to-te.run)*1.3),te.v+=(Rt-te.v)*Oa(Rt>te.v?2.2:4,X),te.run+=_r(0,te.v)*X,te.rear+=X;let He=Tn=>ci(Tn)+gt.lane*(Kn(Tn)+Aa.off+.35*cn(Tn*.16)),tn=He(te.run),_n=Ua(-(He(te.run+1.5)-He(te.run-1.5)),3),En=ys(1,te.v/9),zt=te.rear<1.3?.42*cn(ys(1,te.rear/1.3)*Ii):0,$t=un(pe)<34?0:1,Cn=un(cn(ae*13))*.05*En+(te.v<1&&un(pe)<30?.12*un(cn(ae*6)):0);vn.position.set(tn,.8*(1-$i(zt))+.03*En*cn(ae*29)-.02,a(te.run)),vn.rotation.set(zt,_n,.03*En*cn(ae*11)),Ze.rotation.x=-zt+.02*En*cn(ae*9),Ze.rotation.y=.5*(Ua(-(He(te.run-1.4)-He(te.run-4.4)),3)-_n),Qe.position.y=.98+Cn,Qe.rotation.y=te.v<1&&un(pe)<30?.3*cn(ae*1.4):0;for(let Tn of[we,ke,mt])Tn.forEach((ii,si)=>{ii.visible=si===$t});te.roll-=te.v*X;for(let Tn of Wt)Tn.visible=!$t,Tn.rotation.x=te.roll/(.52*Tn.k);for(let[Tn,ii]of[[0,4],[2.5,3.2]])F($e,de++,tn-Nn[0]*.6+cn(_n)*Tn,.05,a(te.run)-Nn[2]*.6+$i(_n)*Tn,ii,1,ii*1.1);te.v>1&&un(pe)<45&&(te.beat+=X*(5+te.v*.35),te.beat>=1&&(te.beat-=1,te.n=(te.n||0)+1,Ig(te.n),te.n%4===0&&o.puffs(_.set(tn,0,a(te.run)+1),1))),ot&&(!te.met&&pe<20&&(te.met=!0,L0(),er(1.1,.7,.5),o.count("tractor")),te.met&&!$()&&te.rear>9&&te.run>(Aa.from+Aa.to)/2&&!te.tooted&&It(),(te.next-=X)<0&&pe<15&&te.left>0&&te.v>3&&(te.left--,te.next=.95,o.treat(_.set(tn+cn(_n)*2.4,1.7,a(te.run)+2.4),1),$c(),o.count("spill2")))}let It=()=>{Ft.tooted=!0,Ft.rear=0,L0(),er(1.3,.8,.4),o.party(1.2),o.treat(_.set(l(Ft.run),2.6,a(Ft.run)),2),o.count("wheelie")},wn=()=>Ue.find(X=>X.q&&K(X.q)&&m()&&!h.has(X.q)&&(X.how==="go"||X.how==="stare")&&X.q.at-r.run>3&&(X.q.at-r.run)/Ce()<1.9&&un(X.o)<6),Nt=S(),dn=["bigBody","bigBodyFar"].map(X=>b(X,f,Nt)),an=S(Nt),St=[b("bigHead",f,an),b("bigEyes",w,an),b("bigLids",f,an),b("bigHeadFar",f,an)],Qn=b("bigTail",f,Nt),fi=P("bigBody");an.position.set(-10.8,14.6,1.6),Qn.position.set(9,14,0),an.rotation.order="YXZ";let Xn={shake:9,said:!1,tickle:!1};function _i(X,ae){let te=Fi.at-r.run,pe=gt.on&&j(Fi.at);if(Nt.visible=fi.visible=pe,!pe)return;let Ke=J(Fi),ot=a(Fi.at),Rt=K(Fi)&&gt.lane&&m()&&!h.has(Fi),He=Ko((26-un(te))/14)*(gt.lane===1?1:0);Xn.shake+=X;let tn=ka(-Xn.shake*1.4)*cn(Xn.shake*17);Nt.position.set(Ke,0,ot),Nt.rotation.z=.022*tn,Nt.scale.set(1,1+.008*cn(ae*1.2)+.02*tn,1),fi.position.set(Ke,.06,ot),dn.forEach((si,xn)=>{si.visible=un(te)>95==!!xn}),St[0].visible=un(te)<=95,St[3].visible=!St[0].visible,Rt&&te<62&&!Xn.said&&(Xn.said=!0,er(.42,1)),o.mateHead(_);let _n=_.x-(Ke-10.8),En=_.y-14.6,zt=_.z-(ot+1.6),$t=br(Ua(_n,un(zt)+6),-.85,1),Cn=br(-Ua(En,Zg(_n,zt)),-.2,.62),Tn=Oa(3.5,X);an.rotation.y+=((te>-4?$t:.2)-an.rotation.y)*Tn,an.rotation.x+=((te>-4?Cn*Kg(.5,1,He):0)-an.rotation.x)*Tn,an.rotation.z=.05*cn(ae*1.1)+.05*tn;let ii=cn(ae*.8)>.985||Xn.shake<.9;if(St[1].visible=!ii,St[2].visible=ii,Qn.rotation.z=(.1+.32*ka(-Xn.shake*.6))*cn(ae*(Xn.shake<4?11:3)),Rt&&te<.4){h.add(Fi);let si=Xn.tickle||!$();Xn.shake=si?0:2,si?(o.treat(_.set(l(r.run)+r.o,6.6,a(r.run)-1),4),o.party(1.6),yr(),er(.5,1,.35),Ht(14,l(r.run)+r.o,6.6,a(r.run+1),4,1.6,-r.speed*.7),o.count("tickle")):(er(.42,.8),o.count("under"))}}let Fn=14.6,N=15,se=8.75,Fe=.42,Re=6.4,Te=b("swing",d),Ye=b("bigRotor",d),Ot=b("dish",d),Be=P("swing"),Pt=b(p,jn(t,.7));Ye.rotation.order="YXZ",Pt.renderOrder=-3;let V=[55,115,180,245,305],he=M(s.coin,y,V.length),oe={q:null,a:0,t:-1,got:0},Ae=jc();function ut(X,ae){let te=q()?ne(Ta,60)||le(Ta):null,pe=!!te&&gt.on&&un(te.at-r.run)<c();for(let si of[Te,Ye,Ot,Be,Pt,he])si.visible=pe;if(!pe){oe.q=null,r.fly=null;return}oe.q!==te&&(oe={q:te,a:gt.lane?0:1,t:-1,got:0});let Ke=J(te),ot=a(te.at),Rt=Pr(te.at,te.lane*Kn(te.at)),He=te.at-r.run,tn=nt(te),_n=null;if(oe.t>=0){let si=oe.a;oe.t+=X;let xn=ys(1,oe.t/Re);for(oe.a=Fa*(xn-.85*cn(Fa*xn)/Fa),si<.35&&oe.a>=.35&&Jo(),si<Ii&&oe.a>=Ii&&($o(),o.party(1.6));oe.got<V.length&&oe.a>V[oe.got]*Ii/180;){let Mi=V[oe.got++]*Ii/180;o.treat(_.set(Ke,Rt+N-(Fn-4.6)*$i(Mi),ot-(Fn-4.6)*cn(Mi)),1)}xn>=1&&(oe.t=-1,oe.a=0,oe.done=!0,h.add(te),os(),o.count("ride"))}else tn?(oe.a+=(.035*cn(ae*1.4)*Ko((un(He)-9)/6)-oe.a)*Oa(2.5,X),He<.14&&He>-2&&un(oe.a)<.05&&(oe.t=0,Cl(),o.party(1.2))):gt.lane!==te.lane?oe.a=(oe.a+X*.45)%Fa:(He<-5.5||He>9||!oe.done)&&(oe.a+=(Ii-oe.a)*Oa(1.8,X));let En=oe.a,zt=Ke,$t=Rt+N-Fn*$i(En),Cn=ot-Fn*cn(En);Te.position.set(Ke-se,Rt,ot),Te.rotation.y=Ii/2,Ye.position.set(Ke-se+6,Rt+N,ot),Ye.rotation.set(0,Ii/2,Ii+En),Ot.position.set(zt,$t,Cn);let Tn=Math.min(1.16,(_r(...r.reach)-.1)/2.5);Ot.scale.set(Tn,1,Tn),Ot.rotation.set(.04*cn(ae*2.3),En,.05*cn(ae*1.7)*(oe.t>=0?1:.3)),Be.position.set(Ke-se,.06,ot);let ii=$t-Rt-.4;Pt.position.set(zt-Nn[0]*ii*.35,.07,Cn-Nn[2]*ii*.35),Pt.scale.set(7.2+ii*.05,1,7.2+ii*.05),he.visible=!h.has(te)&&gt.lane===te.lane&&!G(),V.forEach((si,xn)=>{let Mi=si*Ii/180,Ki=xn<oe.got;F(he,xn,Ke,Rt+N-(Fn-4.6)*$i(Mi),ot-(Fn-4.6)*cn(Mi),Ki?0:1.1,void 0,void 0,0,ae*2+xn)}),he.instanceMatrix.needsUpdate=!0,K(te)&&gt.lane&&(oe.t>=0||oe.done||tn)&&un(He)<6&&(_n={y:oe.t>=0?Fn*(1-$i(En))+Fe:Fe*Ko((4.9-un(He))/1.3),z:oe.t>=0?-Fn*cn(En):0,on:oe.t>=0,flat:oe.t>=0?1:Ko((4.9-un(He))/1.3),lean:Ae.set(0,1,0).applyQuaternion(Ot.quaternion)}),r.fly=_n}let nt=X=>K(X)&&!!gt.lane&&m()&&!G()&&!h.has(X)&&r.stage==="go",dt=S(),Tt=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([X,ae,te])=>{let pe=b("curl",_t({lump:.4,freq:.6,round:!0,glow:.16,stiff:!0}),dt);return pe.position.set(X,ae,0),pe.scale.setScalar(te),pe}),Oe=b(p,jn(t,.7));Oe.renderOrder=-3,Oe.position.y=.07;let Se=b(s.hatBush,w),Xt={t:9},Ge=null,kt=0;function sn(X,ae){if(Se.visible=Xt.t<2,Se.visible){let Rt=Xt.t+=X,He=ys(1,Rt/1.7);Se.position.set(Xt.x+Xt.s*4.5*He,Xt.y+5.5*Rt-2.2*Rt*Rt,Xt.z+(4+9*Rt)*Rt),Se.rotation.set(Rt*5,Rt*7,Rt*3),Se.scale.setScalar(ys(1,(2-Rt)*4))}let te=o.sky().wind||0,pe=q()&&gt.on&&gt.lane?ne(mg,24):null,Ke=pe&&un(pe.at-r.run)<100?Ge&&Ge.q===pe?Ge:Ge={q:pe,big:0,n:0,how:null,held:!1,lock:null,t:0}:Ge=null,ot=te*(.42+.2*cn(ae*1.3)+.12*cn(ae*3.1))-.05*cn(ae*.9);if(dt.visible=Oe.visible=!1,Ke){let Rt=(pe.at-r.run)/Ce();if(m()&&!Ke.how&&!h.has(pe)){if(Rt<3.6&&Ke.n<1&&(Ke.n=1,Ke.big=.55,O0(.5,2.6)),Rt<1.6&&Ke.n===1&&(Ke.n=2,Ke.big=1.7,Ke.t=0,Ke.lock=br(r.o+r.vo*.15,-6,6),O0(1,2)),Ke.n===2&&Rt<.02){h.add(pe),o.mateHead(_);let tn=un(r.o-Ke.lock)<2.9;o.woolly()&&(o.wool(!1),Ht(46,l(r.run)+r.o,2,a(r.run),3.2,4.6,9),$c(),o.count("fleeced")),Ke.how=G()?"pass":Ke.held?"held":tn?"blown":"miss",Ke.how==="held"?(o.treat(_.setY(_.y+.8),3),o.party(1.2),yr(),o.count("held")):Ke.how==="blown"?(r.shock=1.3,o.slow(5.5,.9),go(),r.hat&&(Se.geometry=s[r.hat],Object.assign(Xt,{t:0,x:_.x,y:_.y,z:_.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat"))):o.count("miss")}}else Ke.how||(Ke.n=0,Ke.big=0);if(Ke.n===2){Ke.t+=X,Ke.big=1.7*ka(-_r(0,Ke.t-1.7)*2.2),Ke.t<2.2&&vi()<X*14&&Ht(1,l(r.run+20+vi()*20)+(vi()-.5)*22,1+vi()*4,a(r.run+24+vi()*14),1,1.2,26+vi()*10);let tn=Ke.how?Ke.d0=(Ke.d0??0)-X*34:Rt*(Ce()+22);dt.visible=Oe.visible=tn>-22&&tn<60;let _n=r.run+tn,En=ys(1,Ke.t*5);dt.position.set(l(_n)+Ke.lock,1.75+.15*cn(ae*17),a(_n)),dt.scale.setScalar(1.3*En),Tt.forEach((zt,$t)=>{zt.rotation.z=-ae*(9+$t*2)+$t}),Oe.position.x=dt.position.x,Oe.position.z=dt.position.z,Oe.scale.set(5*En,1,3.4*En),vi()<X*20&&Ht(1,dt.position.x,1.6,dt.position.z,3,2,18)}ot=_r(ot,Ke.big*(1+.12*cn(ae*11)))}kt+=(ot-kt)*Oa(ot>kt?5:2.2,X),Mt.uHeave.value.set(0,0,0,kt),o.mills(br(_r(te*.7,kt*.8),0,1.4)),Jc(q()?br(te*.6+(Ke?Ke.big*.35:0),0,1):0)}let li=null;function ui(){let X=pv.find(ae=>r.run>ae+2&&r.run<ae+7);X&&X!==li&&gt.lane===-1&&m()&&r.stage==="go"&&r.speed>6&&r.y<.05&&(li=X,o.hop(4.4),xs(),o.party(.7),o.count("hop"))}function Bn(){if(!m()||r.stage!=="go"||!$())return null;if(C&&!C.how&&K(C.q)&&gt.lane&&!h.has(C.q)){let X=C.q.at-r.run;if(X<44&&X>8)return{kind:"whistle"}}if(Ft.met&&!Ft.tooted&&Ft.v>3&&un(Ft.run-r.run)<16)return{kind:"toot"};if(wn())return{kind:"horn"};if(!Xn.tickle&&K(Fi)&&gt.lane&&!h.has(Fi)){let X=(Fi.at-r.run)/Ce();if(X<1.9&&X>.1)return{kind:"tickle",tb:X}}return Ge&&!Ge.how&&!Ge.held&&Ge.n>0&&!G()&&!h.has(Ge.q)?{kind:"hold"}:null}function Zt(){let X=Bn();if(!X)return!1;if(o.count("fed"),X.kind==="whistle")Ne();else if(X.kind==="toot")Nh(),It();else if(X.kind==="horn"){let ae=wn();h.add(ae.q),ae.how="over",ae.hop=_r(ae.hop,.02),ae.dir=ae.o-r.o<0?-1:1,Nh(),o.party(1),o.treat(_.set(J(ae.q)+ae.o,2.4,a(ae.q.at)),2),o.count("toot")}else X.kind==="tickle"?(Xn.tickle=!0,o.leap(_r(.1,X.tb))):(Ge.held=!0,La());return X.kind}let gn=()=>oe.t>=0,Yn={on:!1,p:jc(),l:jc()};return{root:x,meal:Bn,press:Zt,lead:ut,step(X,ae){Pe.fill(0),de=0,xt(ae),Me(X),Ie(X,ae),Z(X,ae),en(X,ae),fn(ae),Lt(X,ae),_i(X,ae),sn(X,ae),ui(),ce(X,ae),re(X),Le.forEach((te,pe)=>{te.count=Pe[pe],te.visible=Pe[pe]>0,te.instanceMatrix.needsUpdate=!0}),$e.count=de,$e.visible=de>0,$e.instanceMatrix.needsUpdate=!0},fresh(){x.visible=r.place===3,C=Ge=li=null,at();for(let X of Ue)X.q=null;bt=!1,Et=0,Ft={run:Aa.from,v:0,next:0,left:7,rear:9.5,beat:0,roll:0,met:!1},Xn={shake:9,said:!1,tickle:!1},oe={q:null,a:0,t:-1,got:0},ze={cut:!1,done:!1},Xt.t=9,Se.visible=!1,kt=0,r.fly=null,o.wool(!1);for(let X of et)X.t=9;r.place===3?Mt.uHeave.value.set(0,0,0,0):Jc(0)},solids(X){if(C)for(let ae of C.crew)X(ci(ae.run)+C.q.lane*Kn(ae.run)+ae.o,a(ae.run),.8,ae.y,ae.y+1.62,ge,ae);for(let ae of Ue)ae.q&&X(ae.g.position.x,ae.g.position.z,.72,ae.y,ae.y+3.3,ie,ae,!0);if(vn.visible){let{x:ae,z:te}=vn.position,pe=vn.rotation.y;X(ae,te,1.35,0,3.4,null,null,!0),X(ae+cn(pe)*2.6,te+$i(pe)*2.6,1.15,0,2.6,null,null,!0)}},shift(X){for(let ae of et)ae.z+=X;Xt.z+=X},five:0,get holding(){return!!Ge&&Ge.held&&!Ge.how},get tied(){return gn()||!!oe.q&&nt(oe.q)&&un(oe.q.at-r.run)<9},speed(X){if(gn())return 0;let ae=te=>{let pe=te-r.run;pe>-2&&(X=ys(X,_r(pe*1.5,pe<.12?0:.8)))};if(oe.q&&nt(oe.q)&&ae(un(oe.a)<.12||oe.q.at-r.run<6?oe.q.at:oe.q.at-9),C&&K(C.q)&&gt.lane&&m()){let te=C.q.at-r.run;!C.how&&!h.has(C.q)&&te<60?ae(C.q.at-17):C.how==="leap"&&te<20&&te>-14?X=ys(X,7.2):C.how==="shoo"&&te>4&&C.crew.some(pe=>pe.o<5)&&(X=ys(X,1.5))}return X},edge(X,ae,te){if(te(Yr,4,r.tall?4:4.8),te(cs,8,3.3),ae===gt.lane&&(te(Go,7,5.4),te(Ft.run,4,5)),gt.lane===1&&te(Fi.at,8,3.8),gt.lane===-1)for(let pe of Ta)ae<0&&te(pe.at,5,4.4);return X},inner(X,ae){let te=Kn(ae);return gt.lane&&X===-gt.lane&&te>.8?br(te-7,1.4,8.8):8.8},drift(X){return oe.q&&nt(oe.q)&&oe.q.at-r.run<24?0:r.run>cs-20&&r.run<cs+10?br(X,-2.6,2.6):X},wander(X){return X*.8},gaze(X){let ae=C&&C.how==="leap"&&C.q.at+12>r.run||q()&&gt.lane===1&&!r.back&&r.run>Fi.at-75&&r.run<Fi.at-6;return ee+=((ae?1:0)-ee)*Oa(2,X),ee},headroom(){let X=(ae,te,pe)=>ae-r.run<te&&ae-r.run>-pe;return X(cs,24,10)||X(Yr,14,3)||gt.lane&&(X(Fi.at,20,12)&&Fi.lane===gt.lane||bl.some(ae=>ae.lane===gt.lane&&X(ae.at,44,14)))?0:1},low(){return Ko((r.run-cs+12)/8)*Ko((cs+24-r.run)/8)},busy(X,ae){return un(X-cs)<16||[Fi,...bl,...mg].some(te=>te.lane===ae&&X>te.at-46&&X<te.at+18)||Ee.some(te=>(te.lane||0)===ae&&X>te.at-24&&X<te.at+8)},tight(X,ae){return un(X-cs)<11||un(X-Yr)<3||[Fi,...Ta].some(te=>te.lane===ae&&un(X-te.at)<11)||bl.some(te=>te.lane===ae&&X>te.at-18&&X<te.at+17)},camera(X,ae){if(!gn()&&!(Yn.on&&oe.done&&oe.q.at-r.run>-3))return Yn.on=!1,!1;Yn.on=!0;let te=r.fly||{y:0,z:0},pe=J(oe.q),Ke=a(oe.q.at);return X.set(pe+18.5,5.4+.62*te.y,Ke+15.5+.35*te.z),ae.set(pe-1.5,2.6+.8*te.y,Ke-1+.7*te.z),!0},showAll(X){for(let ae of x.children)ae.visible=X;for(let ae of v)ae.frustumCulled=!X;if(X){x.visible=!0;for(let ae of[...Le,$e,je,he])ae.count=1}},test:{roos:Ue,get leaps(){return Ee},set leaps(X){Ee=X},get mob(){return C},get huge(){return Xn},get wheel(){return oe},get blow(){return Ge},get shorn(){return ze},get air(){return kt}}}}var oi=hn*2+mr,Ul=[{at:dl,side:-1},{at:dl+hn,side:1}],za=[{at:Ks,sharks:1},{at:Ks+hn,sharks:2}],B0=[{at:Ea},{at:Ea+hn}],Fl=n=>n.place===3?Uc.filter(e=>!e.lane||e.lane===gt.lane):B0,Ol=n=>n.place?[]:za,Nv=oi-8.5,z0=1.7,Uv=1,R3=8.5,Uh=2.5,C3=5,{min:bo,max:Di,abs:wi,sin:on,cos:jo,exp:kv,atan2:I3,asin:P3,floor:Fh,PI:Ji,random:nr,sign:L3}=Math,Zi=(n,e,t)=>n<e?e:n>t?t:n,Qo=(n,e,t)=>n+(e-n)*t,wo=(n,e)=>1-kv(-n*e),Ys=n=>(n=Zi(n,0,1),n*n*(3-2*n)),Bi=(n=0,e=0,t=0)=>new ue(n,e,t),Fv=[[Ul[0],{...Ul[0],at:dl-hn}],[za[0],{...za[0],at:Ks-hn}]],Ov=(n,e,t)=>n<e&&n>-t,Nl=()=>Mt.uMist.value?wa+12:290;function zv({scene:n,M:e,geo:t,bigShadow:i,greenShadow:s,wildShadow:r,farmShadow:o,blob:l,G:a,ptr:c,camera:g,act:m}){let h=(V,he,oe)=>{let Ae=new vt(t[V]||(t[V]=qt(e[V])),he);return Ae.name=V,Ae.frustumCulled=!1,oe.add(Ae),Ae},x=(V,he=1,oe=_a,Ae=i,ut=2)=>{let nt=oe[V]*he,dt=new bi(nt*2,nt*2,6,6),Tt=Object.keys(oe).indexOf(V),Oe=dt.attributes.uv;dt.rotateX(-Ji/2);for(let Xt=0;Xt<Oe.count;Xt++)Oe.setXY(Xt,(Tt%4+Oe.getX(Xt))/4,(ut-1-Fh(Tt/4)+Oe.getY(Xt))/ut);let Se=new vt(dt,jn(Ae,.66));return Se.position.y=.06,Se.renderOrder=-4,Se.frustumCulled=!1,n.add(Se),Se},w=(V,he)=>a.back?V.findLast(oe=>oe.at<a.run+he):V.find(oe=>a.run<oe.at+he),A=V=>wi(V.at-a.run)<Nl(),f=()=>a.f>0&&!(a.turn>0),d=new Set,y=V=>mn(a.s+V-a.run),b=V=>-(a.s+V-a.run),v=V=>V.lane&&gt.on?hl(V.at,V.lane):y(V.at),T=()=>a.place===3?Nt:wn,S=_t({lump:.5,freq:.2,round:!0}),p=_t({lump:.4,freq:.6,round:!0}),M=(V,he,oe,Ae,ut,nt,dt)=>{let Tt=new At,Oe=new At,Se=[Bi(),Bi(),Bi(),Bi()];n.add(Tt),h(V,S,Tt),h(he,_t({lump:.5,freq:.2,round:!0,neck:Se}),Tt),Oe.rotation.order="YXZ",Oe.scale.setScalar(nt),Tt.add(Oe),h(oe,p,Oe);let Xt=h(Ae,p,Oe),Ge=h("hatBush",p,Oe);return Xt.position.set(...ut),Ge.visible=!1,{root:Tt,head:Oe,jaw:Xt,snack:Ge,bend:Se,shades:dt}},D=x("snapPot",1,eh,s,4),R=[M("dinoBody","dinoNeck","dinoHead","dinoJaw",[0,-.08,0],1,[x("dinoLeft"),x("dinoRight")]),M("snapPot","snapStalk","snapHead","snapJaw",[0,-.04,-.1],1.18,[D,D])],P=new bi(1,1);P.rotateX(-Ji/2);let z=new vt(P,jn(l,.85));z.renderOrder=-3,z.frustumCulled=!1,n.add(z);let L=Bi(),I=Bi(),O=Bi(),H=Bi(),_=Bi(),$=null,k=_t({lump:.45,freq:.3,round:!0,stiff:!0}),F=[["signDino",_a,i,2],["signBee",eh,s,4],["signCroc",cl,r,4]].map(([V,he,oe,Ae])=>{let ut=h(V,k,n);return ut.geometry.boundingSphere.radius+=18,[ut,x(V,1,he,oe,Ae)]}),J=()=>F.forEach((V,he)=>{let oe=he===a.place&&wi(Bs-a.run)<Nl();for(let Ae of V)Ae.visible=oe,oe&&(Ae.position.x=y(Bs),Ae.position.z=b(Bs))});function K(V,he){if(a.place>1){for(let zt of R){zt.root.visible=!1;for(let $t of zt.shades)$t.visible=!1}z.visible=!1,$=null;return}let oe=a.place===1,Ae=R[a.place],ut=Ae.root,nt=Ae.head,{jaw:dt,snack:Tt,bend:Oe}=Ae,Se=R[1-a.place];Se.root.visible=!1;for(let zt of Se.shades)zt.visible=!1;let Xt=a.mode==="title",Ge=Xt?Fv[0].find(zt=>Ov(zt.at-a.run,80,Nl())):w(Ul,34);ut.visible=!!Ge&&A(Ge);let kt=!Xt&&!a.tall&&f()&&!(Ge&&d.has(Ge));if(Ae.shades.forEach((zt,$t)=>{zt.visible=ut.visible&&(oe||(Ge.side<0?$t===0:$t===1))}),z.visible=ut.visible,!ut.visible){$=null;return}let sn=Ge.side,li=y(Ge.at)+sn*10.6,ui=b(Ge.at+2.6),Bn=y(Ge.at);(!$||$.d!==Ge)&&($={d:Ge,t:99,how:null,lock:null},L.set(Bn+sn*6.5,7.2,b(Ge.at-1)),Tt.visible=!1),ut.position.set(li,oe?0:.06*on(he*1.7),ui),ut.rotation.y=Ny[sn>0?0:1],Ae.shades.forEach(zt=>{zt.position.x=li,zt.position.z=ui});let Zt=(Ge.at+1.3-a.run)/Di(a.speed,4);m.mateHead(_);let gn=3,Yn=oe?.16+.14*Di(0,on(he*2.2)):.08+.05*on(he*2),X=oe?.1*on(he*1.6):0;if(I.set(Bn+sn*(6.2+.7*on(he*.9)),7.1+.35*on(he*1.3),b(Ge.at-1)),O.copy(_),!Xt&&a.bot.up&&Zt<.45&&Zt>-.5&&!$.high&&($.high=!0,m.five(sn),m.treat(L,3),m.party(1.2),m.count("high5")),!Xt&&a.tall){let zt=Ys((26-(Ge.at-a.run))/14)*Ys((a.run-Ge.at+24)/6+1);Zt<2.6&&!$.said&&($.said=!0,(oe?La:Rh)()),O.set(y(a.run+3)+a.o,4,b(a.run+3));let $t=sn*(y(a.run)+a.o-Bn),Cn=Ys(($t-.4)/4);I.lerp(H.set(Bn+sn*Di(5.6,$t+5.6),4.9+.25*on(he*5)+2.4*Cn,b(Ge.at-1)),zt),gn=4.5,Yn+=.3*zt*wi(on(he*6)),X=.12*zt*on(he*7)}else if(!kt&&!$.how)$.lock=null,$.said=!1,!Xt&&wi(Ge.at-a.run)<30&&(Yn+=.12*Di(0,on(he*5)),X+=.1*on(he*3));else if(!$.how){let zt=$t=>sn*Zi(sn*$t,0,4.5);if(Zt<2.7&&Zt>.72)$.said||($.said=!0,(oe?La:Rh)()),I.set(Bn+zt(a.o)+sn*.5,5.3+.2*on(he*6),b(Ge.at-.6)),gn=4.5,Yn=.35+.15*on(he*7);else if(Zt<=.72){$.lock===null&&($.lock=zt(a.o+a.vo*.12),$.rear=0),$.rear+=V,Yn=.85;let $t=wi(a.o-$.lock),Cn=oe&&a.hat?$t<2.9?"hat":"miss":$t<1.3?"hit":$t<2.9&&a.hat?"hat":"miss";Zt>.42?(I.set(Bn+$.lock+sn*.8,6.4,b(Ge.at-.2)),gn=9):(gn=13,Zt>.14||Cn==="miss"?I.set(Bn+$.lock,Cn==="miss"?1.9:4.6,b(Ge.at)-.5):(I.copy(_),I.x+=sn*.5,I.y+=Cn==="hat"?1.75:2,I.z-=.7),O.set(I.x,I.y-3,I.z+1.2)),Cn==="hat"&&Zt<.26&&L.lerp(H.copy(_).add(q[a.place]),Ys(1-Zt/.26)),Zt<.09&&Cn==="hat"&&(Yn=.1),Zt<=0&&G(Ge,Cn)}}if($.how){$.t+=V;let zt=$.t;if($.how==="hat"&&zt<2.3){I.set(Bn+sn*Qo(1.5,3.2,Ys(zt)),Qo(4.2,5.4,Ys(zt*1.4)),b(bo(Ge.at+5.5,a.run+1.5+zt*1.6))),gn=6,O.copy(g.position),Yn=zt<.35?.1:.25+.25*on(zt*20),X=.12*on(zt*10);let $t=zt<1.6?1-Fh(Di(0,zt-.4)/.32)*.16:Di(0,1-(zt-1.6)*5);Tt.visible=$t>.02,Tt.scale.setScalar(Di($t,.01));let Cn=-1.15+.2*on(zt*20),Tn=.8*$t;Tt.position.set(0,-.2-Tn*jo(Cn),-1.75-.35*$t-Tn*on(Cn)),Tt.rotation.set(Cn,0,0)}else if($.how==="fed"&&zt<3.6){let $t=zt-$.wait;I.set(Bn+sn*4.2,5.1+($t>0?.25*on($t*9):0),b(Ge.at+.4)),gn=7,O.copy($t<0&&St?St.p:_),Yn=$t<0?.95:$t<.18?.06:$t<2?.22+.24*on($t*20):.16,X=$t>2?.22*on($t*10):.06*on($t*10),$t>=0&&!$.ate&&($.ate=!0,m.treat(L,3),m.party(1.2));let Cn=$t<0?0:1-Fh(Di(0,$t-.25)/.36)*.24;Tt.visible=Cn>.05,Tt.scale.setScalar(Di(Cn,.01)*1.05),Tt.position.set(0,-.14,-1.42),Tt.rotation.set(.1,0,.1*on($t*20))}else $.how==="miss"&&zt<1.2?(I.set(Bn+$.lock+sn*.4*Ys(zt*2),zt<.45?1.8:3.4,b(Ge.at)-.5),gn=8,O.set(I.x,zt<.45?-1.5:1.5,I.z+2),X=zt>.45?.5*on(zt*24):0,Yn=.05+(zt>.45?.2:0)):$.how==="hit"&&zt<1.2?(I.set(Bn+sn*3,5.6,b(Ge.at+2)),gn=7,Yn=.2+.2*wi(on(zt*14))):Tt.visible=!1}if(L.lerp(I,wo(gn,V)),L.y=Di(L.y,.7),!Xt&&a.tall&&wi(L.z-b(a.run))<6.5){let zt=y(a.run)+a.o+sn*5.2;sn*(L.x-zt)<0&&(L.x=zt)}ut.updateMatrixWorld(),H.copy(L),ut.worldToLocal(H),nt.position.copy(H);let ae=H.x,te=H.y,pe=H.z;H.copy(O),ut.worldToLocal(H),H.x-=ae,H.y-=te,H.z-=pe,H.normalize();let Ke=Zi(I3(-H.x,-H.z),-1.5,1.5)*.8,ot=Zi(P3(Zi(H.y,-1,1)),-1.2,.4),Rt=wo(10,V);nt.rotation.y+=(Ke+X-nt.rotation.y)*Rt,nt.rotation.x+=(ot-nt.rotation.x)*Rt,nt.rotation.z=X*.6,dt.rotation.x+=(-Yn-dt.rotation.x)*wo(22,V),Oe[0].set(0,oe?2.7:3.55,oe?0:.1),Oe[3].set(ae,te,pe);let He=nt.rotation.y,tn=nt.rotation.x;Oe[2].set(ae+on(He)*2.2*jo(tn),te+Di(.5,-on(tn)*2.4+.5),pe+jo(He)*2.2*jo(tn)),oe?Oe[1].set(ae*.05+.35*on(he*1.3),7.2,pe*.05):Oe[1].set(ae*.12,Di(6.6,Qo(6.6,te+.6,.35)),-2.9);let _n=L.y/Nn[1]*.6,En=Zi(3.8-L.y*.2,1.8,3.6);z.position.set(L.x-Nn[0]*_n,.07,L.z-Nn[2]*_n),z.scale.set(En,1,En)}let q=[Bi(0,1.75,-.7),Bi(0,1.75,-.7)];function G(V,he){d.add(V),$.how=he,$.t=0,C0(),he==="hat"?(R[a.place].snack.geometry=t[a.hat],a.hat=null,a.lost=!0,a.shock=2,m.slow(2.6,1.9),I0(),m.count("hat")):he==="hit"?(m.hop(5),a.shock=1.2,m.slow(6,.7),m.spill(),m.count("hit")):(m.puffs(H.set(y(V.at)+$.lock,.3,b(V.at)),9),os(),m.count("miss"))}let ne=-3.4,le=_t({lump:.6,freq:.5,round:!0}),Ce=_t({lump:.5,freq:.35,round:!0}),j=[0,1].map(()=>{let V=new At;h("shark",Ce,V),n.add(V);let he=h("foam",le,n);return V.rotation.order="YXZ",{g:V,f:he,o:4,dir:1,y:ne,vy:0,v:0,turn:-Ji/2,pitch:0,froth:0,duck:null,duckT:0}}),qe=2.25,je=1.75,et=.02,Ht=-.16,re=null,Le=new Set;function $e(V,he){if(a.place){for(let Oe of j)Oe.g.visible&&(Oe.g.visible=Oe.f.visible=!1,Oe.y=ne,Oe.vy=Oe.froth=Oe.pitch=0,Oe.duck=null);return!1}let oe=a.mode==="title",Ae=oe?Fv[1].find(Oe=>Ov(Oe.at-a.run,100,170)):w(za,26),ut=za.indexOf(Ae),nt=Ae&&wi(Ae.at-a.run)<100,dt=Ae&&d.has(Ae)?Ae.side||1:0,Tt=!1;if(j.forEach((Oe,Se)=>{if(Oe.g.visible=!!nt&&Se<Ae.sharks,Oe.f.visible=Oe.g.visible,!Oe.g.visible){Oe.y=ne,Oe.vy=Oe.froth=Oe.pitch=0,Oe.duck=null;return}let Xt=Ae.sharks>1?Se?1.7:-5.6:-5.2,Ge=Ae.sharks>1?Se?5.6:-1.7:5.2,kt=(Ae.at-a.run)*a.f,sn=re&&re.k===Oe,li=Qo(Xt,Ge,.5+.5*on(he*.8+Se*2.2)),ui=3.4;kt<-3&&(li=Zi(li,Xt,Ge)),dt?(li=dt*(Ae.sharks>1&&dt>0==(Se===0)?5.2:7.9),ui=7.5):!oe&&kt<40&&kt>-1&&(a.mode==="collect"?li=a.plan.cut===ut&&Se===0?Zi(a.o,Xt,Ge):Ae.sharks>1?Se?Ge:Xt:a.dodge>0?Xt+1:Ge-1:(li=Zi(a.o,Xt,Ge),ui=Ae.sharks>1?2:2.4));let Bn=Zi((li-Oe.o)*3,-ui,ui);Oe.v+=(Bn-Oe.v)*wo(5,V),sn||(Oe.o+=Oe.v*V),wi(Oe.v)>.7&&(Oe.dir=L3(Oe.v)),!oe&&!Oe.duck&&!(dt&&wi(Oe.o-a.o)>2.7)&&kt>-2&&(kt<9||(kt-2.6)/Di(a.speed,4)<1.15)?(Oe.duck=Ae,Oe.duckT=0):Oe.duck&&(Oe.duck!==Ae||kt<-12||dt&&wi(Oe.o-a.o)>3.2)&&(Oe.duck=null);let Zt=Ae.at,gn=0,Yn=Oe.y;if(sn){let ot=re.t;gn=Ys((ot-.12)/.6)*(1-Ys((ot-1.6)/.55)),Oe.y=Qo(ne,Ht+.05*on(ot*21),gn),Oe.vy=0,Zt=a.run+et,Oe.dir=1,Oe.turn=-Ji/2,Oe.v=0,Oe.o=a.o-.2+.45*gn*on(ot*10.5)}else{let ot=Oe.duckT;Oe.duck&&(Oe.duckT+=V);let Rt=Oe.duck?ot<.18?-.6:ne:dt?-1+.8*wi(on(he*5+Se*1.4)):-1.45+.65*on(he*3.2+Se*2.6);Oe.vy+=((Rt-Oe.y)*42-13*Oe.vy)*V,Oe.y+=Oe.vy*V}let X=-2.75,ae=y(Zt)+Oe.o;(Yn-X)*(Oe.y-X)<0&&m.drops(H.set(ae,.2,b(Zt)),9,2.4),Oe.pitch+=(Zi((Oe.y-Yn)/Di(V,.001)*.1,-.55,.4)+gn*(.07+.045*on(re?re.t*10.5+1.2:0))-Oe.pitch)*wo(9,V);let te=Oe.dir>0?-Ji/2:Ji/2;Oe.turn+=Zi((te-Oe.turn)*6,-4.5,4.5)*V,Oe.g.position.set(ae,Oe.y,b(Zt)),Oe.g.rotation.set(Oe.pitch,Oe.turn+(sn?0:.12*on(he*7+Se)),sn?0:.08*on(he*3.1));let pe=sn?gn>.1?1:0:Oe.duck?Oe.duckT<.3?1.15:kt>4.5?.55:0:1;Oe.froth+=(pe-Oe.froth)*wo(sn?7:9,V);let Ke=Oe.froth;if(Oe.f.visible=Ke>.02,Oe.f.position.set(ae,.06,b(Zt)),Oe.f.rotation.y=Oe.turn,Oe.f.scale.set(Ke*(1+.08*on(he*9)),Ke*(1+.25*on(he*7+Se)),Ke*(1+.05*on(he*8+1))),Oe.drip=(Oe.drip||0)-V,Oe.drip<0&&Oe.y>-2.2&&(Oe.drip=.07,m.drops(H.set(ae+(nr()-.5)*1.4,.15,b(Zt)+(nr()-.5)*.5),1,1.6,!0)),!oe&&!re&&!Le.has(ut)&&f()&&a.run>=Ae.at-.25&&Se===Ae.sharks-1){Le.add(ut);let ot=!dt&&a.run<Ae.at+3&&j.slice(0,Ae.sharks).find(Rt=>wi(Rt.o-a.o)<1.65);ot&&!a.tall&&!a.whole?(re={k:ot,t:0},P0(),m.slow(1.3,2.4),a.shock=2.6,m.count("cut")):m.count("swim")}}),Ae&&wi(Ae.at-a.run)<10&&(Tt=!0),re){let Oe=re.t;re.t+=V;let Se=re.t;for(let Xt of[.65,1.1,1.55])Oe<Xt&&Se>=Xt&&P0();Oe<.7&&Se>=.7&&m.spill(),Oe<qe&&Se>=qe&&Rl(),a.gap=Se<qe?je*Ys((Se-.02)/.3)+.03*on(Se*40):je*(1-Ys((Se-qe)/.16))-.14*on(Zi((Se-qe-.16)/.3,0,1)*Ji),Oe<qe+.16&&Se>=qe+.16&&(m.hop(3.6),m.drops(H.set(y(a.run)+a.o,.3,b(a.run)),14,4)),Se>qe+.6&&(re=null,a.gap=0)}return Tt}let Pe=new At;n.add(Pe);let de=_t({lump:.45,freq:.4,round:!0}),fe=["stall","stallFar"].map(V=>{let he=h(V,de,Pe);return he.scale.setScalar(Uv),he});for(let V of El)t[V+"Far"]=qt(e[V+"Far"]);let Ve=x("stall",Uv),_e=1.382,ce=-.16,De=new WeakMap,Je=["hatBush","hatCow"],B=(V,he)=>{if(De.has(V))return De.get(V);let oe=V.attributes.position,Ae=jo(ce),ut=on(ce),nt=9,dt=-9,Tt=0;for(let Se of new Set(V.index.array)){let Xt=oe.getX(Se),Ge=oe.getY(Se),kt=oe.getZ(Se);if(dt=Di(dt,Ge),Tt=Di(Tt,wi(Xt),wi(kt)),!(he&&Math.hypot(Xt,kt)<.62))for(let sn of[Ji-.2,Ji,Ji+.2])nt=bo(nt,Ge*Ae-(kt*jo(sn)-Xt*on(sn))*ut)}let Oe={low:nt,wide:Tt,mid:(nt+dt)/2,up:Zi(.98-(dt-nt),.05,.3)};return De.set(V,Oe),Oe},it=new WeakMap,xt=V=>{let he=t[V];if(V!=="hatPirate")return he;if(it.has(he))return it.get(he);let oe=he.attributes.position,Ae=he.attributes.col,ut=he.index.array,nt=Oe=>oe.getY(Oe)<.53&&Ae.getX(Oe)<.32&&Ae.getY(Oe)<.32,dt=[];for(let Oe=0;Oe<ut.length;Oe+=3)nt(ut[Oe])&&nt(ut[Oe+1])&&nt(ut[Oe+2])||dt.push(ut[Oe],ut[Oe+1],ut[Oe+2]);let Tt=he.clone();return Tt.setIndex(dt),it.set(he,Tt),Tt},yt=El.slice(0,3).map((V,he)=>{let oe=h(V,p,Pe);oe.renderOrder=2;let Ae=new vt(P,jn(l,.62));return Ae.renderOrder=1,Ae.frustumCulled=!1,Pe.add(Ae),{n:V,m:oe,dark:Ae,up:0,x:(he-1)*1.42}}),ye=null,ze=null,Me=()=>{let V=yt.map(oe=>oe.n),he=El.filter(oe=>!V.includes(oe)&&oe!==a.hat);yt.forEach(oe=>{oe.n=he.splice(Fh(nr()*he.length),1)[0]})},u=h("hatBush",p,n);u.visible=!1;function U(V,he){let oe=w(Fl(a),30);if(oe!==ze&&(ze=oe,oe&&Me()),Pe.visible=Ve.visible=a.mode!=="title"&&!!oe&&A(oe),!Pe.visible)return;Pe.position.set(v(oe)+R3,0,b(oe.at)),Ve.position.x=Pe.position.x,Ve.position.z=Pe.position.z;let Ae=wi(oe.at-a.run)>60;fe.forEach((nt,dt)=>{nt.visible=Ae===!!dt}),a.stage==="go"&&a.lost&&!ye&&f()&&oe.at+1-a.run<.4&&oe.at+1-a.run>-3&&(ye={q:oe,t:0,pick:1,done:-1,cost:bo(C3,pt.coins)},a.stage="shop",document.body.classList.add("shop"),m.price(ye.cost));let ut=ye&&ye.done<0;if(ye&&(ye.t+=V),ut&&c.seen){let nt=C();nt>=0&&(ye.pick=nt)}if(yt.forEach((nt,dt)=>{let Tt=ut&&ye.pick===dt;nt.up+=((Tt?1:0)-nt.up)*wo(12,V);let Oe=B(nt.m.geometry=xt(nt.n),Je.includes(nt.n));nt.low=_e-Oe.low,nt.mid=Oe.mid;let Se=Oe.wide*2.5*(1-.35*nt.up);nt.dark.position.set(nt.x+.05,_e+.01,.1),nt.dark.scale.set(Se,1,Se*.9),nt.dark.visible=nt.m.visible=!(ye&&ye.done>=0&&ye.pick===dt),Ae&&(nt.m.geometry=t[nt.n+"Far"]),nt.m.position.set(nt.x,nt.low+nt.up*Oe.up*(1+.45*wi(on(he*5))),.12+nt.up*.4),nt.m.rotation.set(ce,Ji+Qo(.2*on(he+dt),.55*on(he*3),nt.up),0)}),ye&&ye.done>=0){let nt=ye.done;ye.done+=V;let dt=Zi((ye.done-.35)/.7,0,1);m.mateHead(_,!0);let Tt=yt[ye.pick];dt<1?(u.visible=!0,H.set(Pe.position.x+Tt.x,1.3,Pe.position.z+.12).lerp(_,Ys(dt)),H.y+=on(dt*Ji)*2.6,u.position.copy(H),u.rotation.set(0,Ji+Ys(dt)*Ji*5,0)):(u.visible=!1,a.hat||(a.hat=Tt.n,a.lost=!1,m.party(1.4),Gc(6))),ye.done>1.9&&(ye=null,a.stage="go",document.body.classList.remove("shop"))}}let C=()=>{let V=-1,he=.34;return yt.forEach((oe,Ae)=>{oe.m.getWorldPosition(H),H.y+=(oe.mid||.6)+Pc(H.x,H.z,g.position),H.project(g);let ut=Math.hypot((H.x-c.x)*g.aspect,H.y-c.y);ut<he&&(he=ut,V=Ae)}),V},ee=new At,Ie=new At;n.add(ee),ee.scale.setScalar(z0),ee.add(Ie),Ie.position.set(0,1.4,-1);let ge=h("chestBase",_t({lump:.45,freq:.5,round:!0}),ee);ge.geometry.computeBoundingBox();let Ne=ge.geometry.boundingBox.max.x*z0,Ue=ge.geometry.boundingBox.max.z*z0;h("chestLid",ge.material,Ie);let me=h("chestBaseFar",ge.material,ee),Ee=h("chestLidFar",ge.material,Ie),ie=Ie.children[0],at=x("chest",z0),Z=["#46a04a","#7dbb3c","#2f8a6b"],We=[["flowerPink","flowerPurple","flowerBlue"].map(V=>qt(e[V])),Z.map(V=>qt(gr(e.jungleLeaf,"jungle",V))),[0,1,2].map(()=>qt(e.lamb)),[0,1,2].map(()=>qt(e.cog))],rt=9,ct=9,wt=We[0].map(V=>{let he=new qi(V,_t({lump:.4,freq:.8,glow:.05}),ct);return he.frustumCulled=!1,n.add(he),he}),bt=new qi(P,jn(l,.78),ct*3);bt.renderOrder=-3,bt.frustumCulled=!1,n.add(bt);let en=[-1.35,-1.35,0,-1.48],tt=[e.flowerPink,e.jungleLeaf,null,e.cog].map((V,he)=>V&&Array.from({length:9},(oe,Ae)=>{let ut=jo(en[he]*Ae/8),nt=on(en[he]*Ae/8),dt=0;for(let Tt=0;Tt<V.n;Tt++)dt=Di(dt,Math.hypot(V.pos[Tt*3],V.pos[Tt*3+1])*ut+V.pos[Tt*3+2]*nt);return dt})),nn=V=>{let he=Zi(V,0,1)*8,oe=bo(7,Fh(he));return Qo(tt[a.place][oe],tt[a.place][oe+1],he-oe)},Ut=[],Et=V=>{let he=.7*V.k;return Di(...[[0,0],[he,0],[-he,0],[0,he],[0,-he]].map(([oe,Ae])=>m.under(oi-V.z-Ae,y(oi)+V.x+oe)))},fn=(V,he)=>{if(a.place!==2)return 0;let oe=Di(wi(V)/5.4,he/2.9);return $g*(1-Ys((oe-.82)/.26))},vn=9,jt={t:0,lid:0,vl:0,hopT:9},we=new An,Ze=new Jn,ke=new ts,Qe=Bi();function mt(V,he){for(let oe=0;oe<V;oe++)Ut.push({yaw:Ji+(nr()-.5)*2.4,x:(nr()-.5)*2.6,y:2.4+a.high,z:(nr()-.5)*1.2,vx:(nr()-.5)*8,vy:he+nr()*4.5,vz:(nr()-.35)*6,r:nr()*6,w:(nr()-.5)*9,k:(.55+nr()*.45)*(a.place===2?1.5:1),t:0});for(;Ut.length>ct*3;)Ut.shift()}function Ct(V,he){let oe=a.mode!=="title"&&oi-a.run<Nl();ee.visible=at.visible=oe;for(let Se of[...wt,bt])Se.visible=oe&&Ut.length>0;if(!oe)return;me.visible=Ee.visible=oi-a.run>70,ge.visible=ie.visible=!me.visible,a.stage==="gone"&&m.travel();let Ae=y(oi),ut=b(oi);jt.t+=V,jt.hopT+=V,vn+=V,a.chestT=jt.t;let nt=a.place===2;a.stage==="go"&&a.run>=Nv-.4&&(a.stage="chest",jt.t=0,document.body.classList.add("chest"),$o());let dt=0,Tt=0,Oe=0;if(a.stage==="chest"){let Se=jt.t%1.5;Tt=Se<.5?.45*on(Se/.5*Ji):0,Oe=Se<.5?.05*on(Se*38):0,dt=Se<.5?.12*on(Se/.5*Ji):0}if(a.stage==="open"&&(dt=1.95,jt.t>(nt?3.3:jt.show||1.5)&&(a.stage="end",jt.t=0,document.body.classList.remove("chest"),document.body.classList.add("end"),m.ended())),a.stage==="end"&&(dt=1.95),a.stage==="leap"&&(dt=jt.t>Uh+.05?0:1.95,jt.t>Uh*.6&&!jt.stuck&&(jt.stuck=!0,Rl(),m.party(.9)),jt.t>Uh+.05&&!jt.shut&&(jt.shut=!0,jt.hopT=0,os(),$o(),mt(nt?3:12,5)),jt.t>Uh+1.4)){a.stage="gone";return}jt.hopT<.45&&(Tt=.7*on(jt.hopT/.45*Ji),Oe=.07*on(jt.hopT*40)),jt.vl+=((dt-jt.lid)*160-jt.vl*13)*V,jt.lid=Di(0,jt.lid+jt.vl*V),Ie.rotation.x=-jt.lid,ee.position.set(Ae,Tt+a.high,ut),ee.rotation.z=Oe,at.position.set(Ae,.06+a.high,ut),at.scale.setScalar(nt?.62:1),Ut.forEach(Se=>{Se.t+=V,Se.bed=nt?0:Et(Se);let Xt=Se.low=nt?fn(Se.x,Se.z):Se.bed+nn(1)*Se.k;Se.y<Xt&&!Se.vy&&(Se.y=Xt),nt&&Se.y<=Xt+.01&&Se.vy<=0&&nr()<V*.55&&(Se.vy=3.4,Se.turn=(nr()-.5)*2),Se.turn&&(Se.yaw+=Se.turn*V*2,Se.y<=Xt&&(Se.turn=0)),(Se.y>Xt||Se.vy>0)&&(Se.vy-=12*V,Se.x+=Se.vx*V,Se.y+=Se.vy*V,Se.z+=Se.vz*V,Se.r+=Se.w*V,Se.y<Xt&&(Se.y=Xt,Se.vy=Se.vy<-3?-Se.vy*.35:0,Se.vx*=.5,Se.vz*=.5,Se.vy||(Se.vx=Se.vz=0)))}),Ut.forEach((Se,Xt)=>{if(Se.vy>0)return;let Ge=.8*Se.k,kt=wo(7,V);for(let ui=0;ui<Xt;ui++){let Bn=Ut[ui];if(Bn.vy>0)continue;let Zt=Se.x-Bn.x,gn=Se.z-Bn.z,Yn=Ge+.8*Bn.k,X=Math.hypot(Zt,gn)||.01;if(X>=Yn)continue;let ae=(Yn-X)/X*.5*kt;Zt=(Zt||.01)*ae,gn*=ae,Se.x+=Zt,Se.z+=gn,Bn.x-=Zt,Bn.z-=gn}let sn=Ne+Ge-wi(Se.x),li=Ue+Ge-wi(Se.z);if(sn>0&&li>0&&(sn<li?Se.x+=(Se.x<0?-sn:sn)*kt*1.6:Se.z+=(Se.z<0?-li:li)*kt*1.6),nt&&a.stage!=="leap"){let ui=Se.x-a.o,Bn=Se.z-(oi-a.run),Zt=1.3+Ge-wi(ui),gn=3+Ge-wi(Bn);Zt>0&&gn>0&&(Se.x+=(ui<0?-Zt:Zt)*kt*1.6)}}),wt.forEach((Se,Xt)=>{for(let Ge=0;Ge<ct;Ge++){let kt=Ut[Ge*3+Xt];if(!kt)we.makeScale(0,0,0);else{let ui=nt?kt.landed=kt.landed||kt.y<fn(kt.x,kt.z)+.02:kt.vy<=0&&kt.y<kt.low+.9*kt.k?1:0;kt.flat=(kt.flat||0)+(ui-(kt.flat||0))*wo(8,V),we.compose(H.set(Ae+kt.x,nt?kt.y:Di(kt.y,kt.bed+nn(kt.flat)*kt.k),ut+kt.z),nt?Ze.setFromEuler(ke.set(on(kt.r)*.9*(1-kt.flat),kt.yaw,jo(kt.r)*.9*(1-kt.flat))):Ze.setFromEuler(ke.set(en[a.place]*kt.flat,0,kt.r)),Qe.setScalar(kt.k*bo(1,kt.t*6)))}Se.setMatrixAt(Ge,we);let sn=kt&&!nt?Zi(1-(H.y-kt.bed-.3)/3,0,1):0,li=sn*(kt?kt.k*(2.4+1.9*sn):0);we.makeScale(li,1,li),sn&&we.setPosition(Ae+kt.x-.14*kt.k,kt.bed+.03,ut+kt.z+.06),bt.setMatrixAt(Ge*3+Xt,we)}Se.instanceMatrix.needsUpdate=!0}),bt.instanceMatrix.needsUpdate=!0}let Wt=[[Bi(4.4,8.4,24),Bi(0,3.5,-4)],[Bi(7.4,7,8.5),Bi(3.9,5.7,-18)],[Bi(7.6,8.4,30),Bi(-.6,4.3,-2)]],Ft={on:!1,p:Bi(),l:Bi()},Lt=0,It=Rv({scene:n,M:e,blob:l,G:a,act:m,X:y,Z:b,seen:Nl,camera:g,next:w,onward:f,met:d}),wn=Pv({scene:n,M:e,blob:l,sheet:r,geo:t,G:a,act:m,X:y,Z:b,seen:Nl,camera:g,next:w,onward:f,met:d}),Nt=Dv({scene:n,M:e,blob:l,sheet:o,geo:t,G:a,act:m,X:y,Z:b,seen:Nl,camera:g,onward:f,met:d}),dn={snag:h("snag",p,n),fish:h("fish",p,n),flower:h("flowerPink",p,n)},an=3.2;for(let V in dn)dn[V].visible=!1;let St=null,Qn=0,fi=null,Xn=Bi(),_i=Bi(),Fn=()=>{if(a.place>1||!f()||a.stage!=="go"||a.mode!=="collect"||a.tall||re||St)return null;let V=Di(a.speed,4),he=$&&!$.how&&!d.has($.d)&&R[a.place].root.visible?$.d:null,oe=he?(he.at+1.3-a.run)/V:9;if(oe<an&&oe>.1)return{food:"snag",long:bo(.55,Di(.12,oe*.7)),who:he};if(a.place){let nt=It.hungry(an);return nt?{food:"flower",long:.5,who:nt}:null}let Ae=za.find(nt=>a.run<nt.at),ut=Ae?(Ae.at-a.run)/V:9;return Ae&&!d.has(Ae)&&ut<an+.4&&ut>.35?{food:"fish",long:.75,who:Ae}:null};function N(){if(a.place>1)return T().press();let V=Fn();return V?(m.hand(Xn),St={...V,t:0,from:Xn.clone(),p:Xn.clone(),done:!1},d.add(V.who),Ph(),m.count("fed"),V.food==="snag"?($.how="fed",$.t=0,$.ate=!1,$.wait=V.long,R[a.place].snack.geometry=t.snag):V.food==="flower"?It.feed(V.long):V.who.side=a.o>0?-1:1,!0):!1}function se(V,he){let oe=Fn();Qn+=((oe?1:0)-Qn)*wo(14,V),a.hold=!!oe,a.five=a.place>1?T().five:0,a.brace=a.place>1&&T().holding,oe&&(fi=oe.food);for(let dt in dn)dn[dt].visible=!1;if(m.hand(Xn),fi&&Qn>.03&&!St){let dt=dn[fi];dt.visible=!0,dt.scale.setScalar(.72*Qn),dt.position.set(Xn.x,Xn.y+(fi==="flower"?.5:fi==="fish"?.42:.22)*Qn+.06*on(he*9),Xn.z),dt.rotation.set(fi==="fish"?1.2:0,fi==="fish"?0:.3,(fi==="fish"?.35:.16)*on(he*(fi==="fish"?24:9)))}if(!St)return;let Ae=dn[St.food],ut=R[a.place].head;St.t+=V;let nt=bo(1,St.t/St.long);St.food==="snag"?(I.set(0,-.14,-1.42),ut.updateWorldMatrix(!0,!1),ut.localToWorld(I)):St.food==="flower"?It.mouth(I):I.set(y(St.who.at)+St.who.side*7,.1,b(St.who.at)),St.done||(_i.copy(St.p),St.p.lerpVectors(St.from,I,nt),St.p.y+=on(nt*Ji)*(St.food==="fish"?3:1.5),Ae.visible=!0,Ae.scale.setScalar(Qo(.72,1.05,nt)),Ae.position.copy(St.p),Ae.rotation.set(St.t*9,St.food==="fish"?Ji/2*-St.who.side:0,0)),nt>=1&&!St.done&&(St.done=!0,St.food==="snag"?(C0(),Lh()):St.food==="fish"?(Xc(),Lh(),m.drops(I,16,4),m.treat(H.copy(I).setY(1),3),m.party(1.2)):(Lh(),m.treat(I,3),m.party(1.2))),St.done&&St.food==="flower"&&It.root.visible&&St.t<5?(Ae.visible=!0,Ae.scale.setScalar(1),Ae.position.copy(I),Ae.position.y-=.35,Ae.rotation.set(.5,0,.3*on(he*6))):St.done&&(St=null)}function Fe(V){if(a.stage==="shop"&&ye&&ye.done<0&&ye.t>.5){if(V){let oe=C();if(oe<0)return!0;ye.pick=oe}let he=ye.cost;return ye.done=0,u.geometry=t[yt[ye.pick].n],m.pay(he,H.set(Pe.position.x,2.4,Pe.position.z)),Ch(he),m.price(0),!0}return a.stage==="chest"&&jt.t>.4?(a.stage="open",jt.t=0,jt.vl=6,Cl(),$o(),a.place===3?jt.show=m.reveal():mo(),mt(a.place===2?rt:ct*3,6),m.burst(H.set(y(oi),2.6+a.high,b(oi)),26,6),a.place!==3&&m.party(2),!0):(a.stage==="open"&&(vn=0),a.stage!=="go")}let Re=Array.from({length:40},()=>({})),Te=[],Ye=0,Ot=(V,he,oe,Ae,ut,nt=null,dt=null,Tt=!1)=>{Ye<Re.length&&Te.push(Object.assign(Re[Ye++],{x:V,z:he,r:oe,low:Ae,top:ut,hit:nt,who:dt,tall:Tt}))},Be=V=>{V.vy-=7,m.drops(H.copy(V.g.position).setY(.2),8,2.6)};function Pt(){if(Te.length=Ye=0,a.place===1?It.solids(Ot):a.place>1&&T().solids(Ot),a.place<2&&R[a.place].root.visible){let V=R[a.place].head.getWorldDirection(I);for(let he of a.place?[.5,1.6]:[.2,1.2])Ot(L.x-V.x*he,L.z-V.z*he,a.place?1.15:.75,L.y-V.y*he-(a.place?1.1+.5*he:.6+.4*he),L.y+1,null,null,!0)}for(let V of j)V.g.visible&&V.y>-2.6&&Ot(V.g.position.x-on(V.turn)*-.5,V.g.position.z+jo(V.turn)*.5,.95,-1,V.y+2.5,Be,V);if(ee.visible&&a.place!==2)for(let V of[-1.45,0,1.45])Ot(y(oi)+V,b(oi),1.95,0,2.6,null,null,!0);return Te}return{solid:Pt,whip:V=>a.place===2?wn.whip(V):null,press:Fe,skipShop(){ye&&ye.done<0&&(ye=null,a.stage="go",document.body.classList.remove("shop"),m.price(0))},pick(V){ye&&ye.done<0&&(c.seen=!1,ye.pick=Zi(ye.pick+V,0,2),Yo())},fresh(){wt.forEach((V,he)=>{V.geometry=We[a.place][he]}),a.high=a.place===2?$g:0,It.root.visible=a.place===1,It.fresh(),wn.fresh(),Nt.fresh(),d.clear(),St=null,Qn=0,fi=null,a.hold=!1;for(let V in dn)dn[V].visible=!1;$=null,re=null,Le.clear(),ye=ze=null,u.visible=R[0].snack.visible=R[1].snack.visible=!1,Ut.length=0,jt={t:0,lid:0,vl:0,hopT:9};for(let V of j)V.o=4,V.y=ne,V.v=V.vy=V.froth=V.pitch=0,V.duck=null;a.gap=0},speed(V){if(a.stage!=="go")return 0;if(a.f<0)return V;let he=oe=>{let Ae=oe-a.run;Ae>-3&&(V=bo(V,Di(Ae*1.5,.8)))};if(a.place===3&&(V=Nt.speed(V)),a.lost)for(let oe of Fl(a))a.run<oe.at+1.5&&he(oe.at+1.2);return a.run>oi-60&&he(Nv+.2),V},edge(V,he){let oe=he??a.run,Ae=a.tall&&he===void 0?1:0,ut=8.8,nt=(dt,Tt,Oe)=>{let Se=wi(dt-oe)-Tt;Se<28&&(ut=bo(ut,Qo(Oe,8.8,Ys(Zi(Se/28,0,1)))))};for(let dt of Fl(a))V>0&&nt(dt.at,5+Ae,5-1.7*Ae);if(a.place<3&&nt(Bs,4+Ae,4.7-.7*Ae),a.place===3)return Nt.edge(ut,V,nt),bo(ut,Nt.inner(V,oe));if(a.place<2)for(let dt of Ul)dt.side===V&&nt(dt.at,9+3*Ae,7.2-2.7*Ae);for(let dt of Ol(a))nt(dt.at,9,7.2);return ut},drift(V){if(a.f<0)return V;if(a.run>oi-45)return 0;if(a.lost){for(let he of Fl(a))if(wi(he.at-6-a.run)<16)return 3.3}return a.place===3?Nt.drift(a.mode==="collect"?Nt.wander(V):V):a.mode!=="collect"?V:a.place>1?wn.drift(V):(Ul.forEach(he=>{he.at-a.run<36&&a.run<he.at+3&&(V=-he.side*2)}),a.place?It.drift(V):(za.forEach((he,oe)=>{let Ae=he.at-a.run;Ae<40&&Ae>-4&&(Ae>38&&(a.dodge=j[0].o>0?-1:1),V=a.plan.cut===oe?j[0].o:he.sharks>1?0:3.3*a.dodge)}),V))},get lookAtStall(){return!!ye},get friend(){return a.f>0&&a.place<2&&R[a.place].root.visible&&L.z<b(a.run-6)?L:null},get cutting(){return!!re},get tied(){return a.place===3&&Nt.tied},coinAt(V){if(a.place===3)return 0;if(a.place>1)return wn.coinAt(V);let he=Ul.find(Ae=>V>Ae.at-30&&V<Ae.at+10);if(he)return-he.side*3.3;if(!a.place)return 0;let oe=Ho.find(Ae=>V>Ae.at-26&&V<Ae.at+9);return oe?oe.dir*4.4:0},get hungry(){return!!(a.place>1?T().meal():Fn())},feed:N,shift(V){L.z+=V,It.shift(V),wn.shift(V),Nt.shift(V),St&&(St.from.z+=V,St.p.z+=V)},busy(V,he){return a.place===3?Nt.busy(V,he):(a.place>1?[...xl,...yl,...ph]:[...Ul,...a.place?ml:za]).some(oe=>V>oe.at-42&&V<oe.at+14)},lead(V,he){a.place===3&&Nt.lead(V,he)},step(V,he){Lt=V,se(V,he),J(),K(V,he),a.place===1&&It.step(V,he),a.place===2&&wn.step(V,he),a.place===3&&Nt.step(V,he);let oe=$e(V,he);return U(V,he),Ct(V,he),oe},leap(){return a.stage==="leap"?Zi(jt.t/Uh,0,1):a.stage==="gone"?1:-1},get choosing(){return a.stage==="end"&&jt.t>.4&&vn>.7},poke(){vn=0},dive(){this.choosing&&(a.stage="leap",jt.t=0,m.fold(),document.body.classList.remove("end"),document.body.classList.add("chest"),Jo())},camera(V,he){if(ye)return V.set(v(ye.q)+5.9,3.1,b(ye.q.at)+7.6),he.set(v(ye.q)+6.5,1.95,b(ye.q.at)),!0;if(re&&re.t<qe+.15)return V.set(y(a.run)+a.o+8.2,4.2,b(a.run)+6.2),he.set(y(a.run)+a.o-.3,1.2,b(a.run)+.2),!0;if(a.place===3&&Nt.camera(V,he))return!0;if(a.stage!=="go"&&a.stage!=="shop"&&a.place===2){let oe=y(oi),Ae=b(oi),ut=a.stage==="end"?Wt[2]:a.stage==="open"&&jt.t>.75&&jt.t<2.85?Wt[1]:Wt[0],nt=Ft.on?1-kv(-3.4*Lt):1;return Ft.on=!0,Ft.p.lerp(ut[0],nt),Ft.l.lerp(ut[1],nt),V.set(oe,0,Ae).add(Ft.p),he.set(oe,0,Ae).add(Ft.l),!0}if(Ft.on=!1,a.stage!=="go"&&a.stage!=="shop"){let oe=y(oi),Ae=b(oi);return a.stage==="end"?(V.set(oe+11.6,6,Ae+20.6),he.set(oe-1.3,1.5,Ae+3.4)):(V.set(oe+9.6,5,Ae+16.2),he.set(oe-1.2,2.3,Ae+3)),!0}return!1},hint(V){return a.stage==="chest"&&jt.t>1?(V.set(y(oi)+.4,1.2+a.high,b(oi)+1.6),!0):ye&&ye.done<0&&ye.t>2.5&&!c.seen?(yt[ye.pick].m.getWorldPosition(V),V.y+=.4,!0):!1},showAll(V){for(let[he]of F)he.frustumCulled=!V;It.showAll(V),wn.showAll(V),Nt.showAll(V),V&&(It.root.visible=!0);for(let he of[z,...R.flatMap(oe=>[oe.root,oe.snack,...oe.shades]),...j.flatMap(oe=>[oe.g,oe.f]),Pe,Ve,u,...Object.values(dn),ee,at,...wt,bt,...F.flat()])he.visible=V;V&&Ut.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},gaze:V=>a.place===3?Nt.gaze(V):0,tight:(V,he)=>a.place===3&&Nt.tight(V,he)||a.place<3&&wi(V-Bs)<3,headroom:()=>a.mode==="title"?1:a.place===3?Nt.headroom():Bs-a.run<15&&Bs-a.run>-3?0:1,low:()=>a.place===3&&a.mode!=="title"?Nt.low():0,test:{sharks:j,critters:It,wild:wn,flock:Nt,met:d,FOOD:dn,hp:L,SIP:q,BEASTS:R,get toss(){return St},get bite(){return $},get shop(){return ye},get chest(){return jt},petals:Ut,hats:yt}}}var{sin:vs,cos:D3,max:kl,min:Bv,abs:jg,exp:Hv,PI:Oh}=Math,n1=(n,e,t)=>n<e?e:n>t?t:n,Ni=(n,e,t)=>n+(e-n)*t,H0=(n,e)=>1-Hv(-n*e),N3=n=>(n=n1(n,0,1),n*n*(3-2*n)),Qg=n=>(n=n1(n,0,1)-1,1+2.4*n*n*n+1.4*n*n),Qc=.53,V0=3.4,e1=.72,Ba=-.3,t1=.88,W0=[0,1.36,2.66],G0=.78;function Vv(n,e,t,i,s){let r=new At,o=new At,l=[...co];r.visible=!1,r.add(o);let a=(p,M,D)=>{let R=new vt(p,M);return R.frustumCulled=!1,D.add(R),R},c=p=>{let M=new At;return p.add(M),M},g={},m=(p,M,D,R=i)=>{let[P,z]=g[p]||(g[p]=Bc(n,e,p,M));return a(P,t.mats[M==="teal"?0:1],D),a(z,R,D),D},h=m("botCab","teal",c(o)),x=m("botNose","teal",c(o)),w=a(n.get("botHips"),i,o),A=m("botHead","teal",c(o),s);A.rotation.order="YXZ";let f=[-1,1].map(p=>{let M=m("botArm","teal",c(o),s),D=c(M);a(g.botFore?g.botFore[0]:(g.botFore=Bc(n,e,"botFore","tray"))[0],t.mats[1],D);let R=g.botCuff||(g.botCuff=Bc(n,e,"botFore","teal",g.botFore[1]));return a(R[0],t.mats[0],D),a(R[1],s,D),D.position.y=-1.02,{g:M,fore:D,s:p,x:0,z:.2,b:.5}}),d=[-1,1].map((p,M)=>{let D=c(r),R=m(M?"botLegR":"botLegL","tray",c(D)),P=m("botBoot","teal",c(D)),z=[M,M+2].map(L=>({m:a(n.get("wheel"),s,D),from:u0[L],z:L<2?-.6:.6}));return{g:D,tray:R,boot:P,wheels:z,s:p,x:0,z:0}}),y=a(n.get("key"),s,o),b=0,v=0,T=0,S=0;return{root:r,torso:o,head:A,seat:l,key:y,land(p){v=Bv(1,p)},step(p,M,{k:D,speed:R,steer:P=0,lean:z=0,up:L=0,party:I=!1,five:O=0,face:H=0,look:_=0,spin:$=0,roll:k=0,still:F=!1}){let J=(Pe,de)=>N3((D-Pe)/(de-Pe)),K=Qg(J(.08,.66)),q=J(.1,.6),G=J(.3,.66),ne=Qg((D-.48)/.34),le=Qg((D-.7)/.3),Ce=Bv(1,R/9)*J(.8,1),j=Math.floor(b*2);b+=p*(R>.5?.55+.35*Ce:0);let qe=vs(b*2*Oh)*Ce,je=L>.5&&D>.8?1:0;v*=Hv(-5*p),S+=(je-S)*H0(12,p);let et=v*D3(v*9)*.16;r.scale.set(Ni(1,t1,K)*(1+et*.4),Ni(1,t1,K)*(1-et),Ni(1,t1,K)*(1+et*.4)),T+=(H-T)*H0(5,p),r.rotation.set(0,T,0),r.position.x=.24*qe*J(.8,1);let Ht=F?.05*jg(vs(M*5.2))+(I?.22*jg(vs(M*7)):0):.1*jg(qe),re=Ni(Qc,V0,K);o.position.set(0,re+(Ht-.16*J(0,.1)*(1-J(.1,.3)))*(D<1?D:1),Ba),o.rotation.set((.1*Ce-.16*S)*J(.7,1),-.16*qe,(-z*1.4-.1*qe+(F?(I?.1:.03)*vs(M*(I?7:2.1)):0))*J(.6,1),"YXZ"),h.position.set(0,-Qc,-Ba),x.position.set(0,-Qc,-Ba+.95*J(.34,.74)),w.scale.setScalar(kl(.01,G)),A.position.set(0,Ni(.9,1.77,le),-.34),A.scale.setScalar(kl(.01,le)),A.rotation.set(-.1*Ce+.05*vs(M*2.3)+.12*S,n1(_-P*1.2,-1,1),.07*vs(M*1.7)+.1*qe),f.forEach(Pe=>{let de=Pe.s*qe,fe=.75*de,Ve=.3+.12*Ce,_e=.75+.35*de;S>.5?(fe=-.2,Ve=2.35+.18*vs(M*17+Pe.s),_e=.25):O===Pe.s?(fe=.55,Ve=1.75+.1*vs(M*9),_e=.35):I?(fe=.2,Ve=Pe.s>0?2.45+.35*vs(M*9):1.5+.35*vs(M*7),_e=Pe.s>0?.35+.3*vs(M*9):.9):F&&(fe=.08*vs(M*2.1),Ve=.28+.05*vs(M*2.1+Pe.s),_e=.45);let ce=H0(11,p);Pe.x+=(fe-Pe.x)*ce,Pe.z+=(Ve-Pe.z)*ce,Pe.b+=(_e-Pe.b)*ce,Pe.g.position.set(Pe.s*Ni(.5,1.42,ne),Ni(.9,1.47,ne),Ni(0,-.25,ne)),Pe.g.scale.setScalar(kl(.01,ne)),Pe.g.rotation.set(Pe.x,0,Pe.s*Pe.z*J(.5,.95)),Pe.fore.rotation.set(Pe.b,0,0)}),d.forEach(Pe=>{let de=kl(0,-Pe.s*qe),fe=kl(0,Pe.s*qe),Ve=S*Pe.s,_e=-.42*de+.16*fe,ce=.26*de;S>.01&&(_e=Ni(_e,.75*Ve,S),ce=Ni(ce,.1,S)),F&&I&&(_e=0,ce=.1*kl(0,Pe.s*vs(M*7)));let De=H0(je?10:16,p),Je=J(.7,1);Pe.x+=(_e-Pe.x)*De,Pe.z+=(ce-Pe.z)*De,Pe.g.position.set(Pe.s*e1,re,Ba),Pe.g.rotation.set(Pe.x*Je,-Pe.s*.3*de*Je,Pe.s*Pe.z*Je),Pe.tray.position.set(-Pe.s*Ni(e1,.6,q),Ni(-Qc,.1,q),Ni(-Ba,-1.05,q)),Pe.tray.rotation.x=Oh/2*q,Pe.tray.scale.z=Ni(1,.77,q),Pe.boot.position.set(0,-V0,-.05),Pe.boot.scale.setScalar(kl(.01,G)),G<1&&(Pe.boot.position.y=Ni(-re+.5,-V0,G)),Pe.wheels.forEach(B=>{let it=J(.12,.6);B.m.position.set(Ni(B.from[0]-Pe.s*e1,0,it),Ni(B.from[1]-re,.52-V0,it)+.5*vs(it*Oh),Ni(B.from[2]-Ba,B.z-.05,it)),B.m.rotation.x=k})});let Le=J(.2,.62);y.position.set(0,Ni(W0[1]-Qc,.7,Le)+.6*vs(Le*Oh),Ni(W0[2]-Ba,.52,Le)),y.rotation.z=$,y.scale.setScalar(Ni(G0,1.15,Le));let $e=J(.18,.78);return l[0]=Ni(co[0],-1.42,$e),l[1]=Ni(co[1]-Qc,1.84,$e)+1.3*vs($e*Oh),l[2]=Ni(co[2]-Ba,-.25,$e),Ce>.2&&!je&&Math.floor(b*2)!==j}}}var{sin:Ns,cos:kh,exp:U3,max:tu,min:eu,abs:nu,hypot:$v,floor:F3,PI:Jv}=Math,X0={surf:[.62,2.29,-.55,0],duck:[0,1.52,-1.9,0],teddy:[0,1.29,-2.8,0],horns:[0,1.62,-2.9,0],cat:[-.3,2.32,-.55,0],sunnies:[0,1.86,-1.4,0],flowers:[0,0,0,1],dog:[.5,1.07,1.72,1],flag:[-1,2.44,.14,1],balloons:[-1.08,1.5,2.5,1],pinwheel:[.96,2.44,.14,1],rocketL:[-1.36,1.18,1.18,1],rocketR:[1.36,1.18,1.18,1]},q0=Object.keys(X0),Zv=(n,e)=>{let t=new Map,i=[],s=[],r=[],o=[];for(let l=0;l<n.idx.length;l+=3){let a=[n.idx[l],n.idx[l+1],n.idx[l+2]];if(a.every(c=>e(n.pos[c*3],n.pos[c*3+1],n.pos[c*3+2])))for(let c of a){let g=t.get(c);g===void 0&&(g=i.length/3,t.set(c,g),i.push(...n.pos.slice(c*3,c*3+3)),s.push(...n.nrm.slice(c*4,c*4+4)),r.push(...n.col.slice(c*4,c*4+4))),o.push(g)}}return{pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}};function ea(n,e,t,i=1e9){let{pos:s,idx:r}=n,[o,l,a]=e,[c,g,m]=t,h=i,x=-1;for(let T=0;T<r.length;T+=3){let S=r[T]*3,p=r[T+1]*3,M=r[T+2]*3,D=s[p]-s[S],R=s[p+1]-s[S+1],P=s[p+2]-s[S+2],z=s[M]-s[S],L=s[M+1]-s[S+1],I=s[M+2]-s[S+2],O=g*I-m*L,H=m*z-c*I,_=c*L-g*z,$=D*O+R*H+P*_;if(nu($)<1e-12)continue;let k=o-s[S],F=l-s[S+1],J=a-s[S+2],K=(k*O+F*H+J*_)/$;if(K<0||K>1)continue;let q=F*P-J*R,G=J*D-k*P,ne=k*R-F*D,le=(c*q+g*G+m*ne)/$;if(le<0||K+le>1)continue;let Ce=(z*q+L*G+I*ne)/$;Ce>1e-4&&Ce<h&&(h=Ce,x=T)}if(x<0)return null;let[w,A,f]=[r[x]*3,r[x+1]*3,r[x+2]*3],d=[0,1,2].map(T=>s[A+T]-s[w+T]),y=[0,1,2].map(T=>s[f+T]-s[w+T]),b=[d[1]*y[2]-d[2]*y[1],d[2]*y[0]-d[0]*y[2],d[0]*y[1]-d[1]*y[0]],v=$v(...b)||1;return{p:[o+c*h,l+g*h,a+m*h],n:b.map(T=>T/v),d:h}}var Kv=(n,e)=>{let t=0,i=0;for(let{m}of n)t+=m.pos.length/3,i+=m.idx.length;let s=new Float32Array(t*3),r=new Int8Array(t*4),o=new Uint8Array(t*4),l=new Uint16Array(i),a=new ue,c=0,g=0;for(let{m,at:h,q:x,size:w}of n){let A=m.pos.length/3;for(let f=0;f<A;f++)a.fromArray(m.pos,f*3).multiplyScalar(w).applyQuaternion(x).add(h).toArray(s,(c+f)*3),a.set(m.nrm[f*4],m.nrm[f*4+1],m.nrm[f*4+2]).applyQuaternion(x),r[(c+f)*4]=a.x,r[(c+f)*4+1]=a.y,r[(c+f)*4+2]=a.z,r[(c+f)*4+3]=m.nrm[f*4+3];o.set(m.col,c*4);for(let f=0;f<m.idx.length;f++)l[g+f]=m.idx[f]+c;c+=A,g+=m.idx.length}return e({pos:s,nrm:r,col:o,idx:l})},Wv=null,Gv=new ue(0,0,1),qv=new ue(0,1,0);function O3(n,e,t){Wv||=[-.72,-.24,.24].map(r=>{let o=Zv(n.toyGarland,(a,c,g)=>nu(a-r)<.235&&g>2.62),l=o.pos.slice();for(let a=0;a<l.length;a+=3)l[a]-=r,l[a+1]-=1.33+.05*Ns((r+.72)/.48*2),l[a+2]-=2.745;return{...o,pos:l}});let i=[],s=(r,o)=>{let l=ea(e,r,o);if(!l)return;let a=i.length,c=new ue(...l.n);c.dot(new ue(...o))>0&&c.negate(),i.push({m:Wv[a%3],at:new ue(...l.p),q:new Jn().setFromUnitVectors(Gv,c).multiply(new Jn().setFromAxisAngle(Gv,a*1.3)),size:t.size||1})};(t.side||[]).forEach((r,o)=>{for(let l of[-1,1])s([l*4,t.y+(t.wave??.05)*Ns(o*2.2+l),r],[-l,0,0])});for(let[r,o]of t.back||[])s([r,o,6],[0,0,-1]);for(let[r,o]of t.top||[])s([r,6,o],[0,-1,0]);return Kv(i,qt)}function Y0(n,e,{low:t=.9,n:i=42,keep:s=[],size:r=1}){let{pos:o,idx:l}=e,a=[],c=0,g=7,m=()=>(g=g*16807%2147483647)/2147483647,h=[],x=new ue,w=new ue,A=new ue,f=new ue,d=new ue,y=new ue;for(let b=0;b<l.length;b+=3)f.fromArray(o,l[b]*3),d.fromArray(o,l[b+1]*3),y.fromArray(o,l[b+2]*3),c+=w.subVectors(d,f).cross(A.subVectors(y,f)).length(),a.push(c);for(let b=0;b<i*9&&h.length<i;b++){let v=m()*c,T=0,S=a.length-1;for(;T<S;){let P=T+S>>1;a[P]<v?T=P+1:S=P}let p=T*3;f.fromArray(o,l[p]*3),d.fromArray(o,l[p+1]*3),y.fromArray(o,l[p+2]*3);let M=m(),D=m();M+D>1&&(M=1-M,D=1-D),w.subVectors(d,f),A.subVectors(y,f);let R=w.clone().cross(A).normalize();x.copy(f).addScaledVector(w,M).addScaledVector(A,D),!(x.y<t||R.y<-.25||s.some(([P,z,L,I=.62])=>$v(x.x-P,(x.y-z)*.5,x.z-L)<I)||h.some(P=>P.at.distanceToSquared(x)<.2*r*r))&&(ea(e,[x.x+R.x*.02,x.y+R.y*.02,x.z+R.z*.02],[R.x,R.y,R.z],2.4)||h.push({m:n.woolTuft,at:x.clone(),q:new Jn().setFromUnitVectors(qv,R).multiply(new Jn().setFromAxisAngle(qv,m()*6)),size:r*(.62+m()*.42)}))}return Kv(h,qt)}var k3=[.62,2.39,-.455],Xv=[-.595,.595],i1=new ts(0,0,0,"YXZ"),Yv=new Jn;function z3(n,[e,t,i]){let s=i.size||1,r=i.turn||0,o=i.side||0,l=i.tip||0,a=[],c=[],g=new ue,m=(p,M,D)=>Yv.setFromEuler(i1.set(p,M,D,"YXZ")),h=(p,M)=>{let D;if(o){let R=i.y-M*kh(l)-p*Ns(l),P=t+p*kh(l)-M*Ns(l),z=ea(n,[o*9,R,P],[-o,0,0]);D=z&&z.p[0]*o>0?[z.p[0],R,P]:null}else{let R=e+Ns(r)*p+kh(r)*M,P=t+kh(r)*p-Ns(r)*M,z=ea(n,[R,9,P],[0,-1,0]);D=z?[R,z.p[1],P]:null}return D&&{l:p,a:M,q:D,up:o?D[0]*o:D[1]}};for(let p of Xv)for(let M of[-.24,0,.24])for(let D of[-.1,0,.1]){let R=h((p+D)*s,M*s);R&&a.push(R)}for(let p=-1.44;p<1.46;p+=.12)for(let M of[-.18,0,.18]){let D=h(p*s,M*s*(nu(p)>1.1?.5:1)),R=(p+.095)/1.6;D&&c.push({q:D.q,u:(.155-(R<0?.17:.06)*R*R)*s})}let x=p=>tu(-9,...a.filter(p).map(M=>M.up)),w=x(p=>p.l<0),A=x(p=>p.l>0),f=Xv[1]*2*s,d=!i.flat&&w>-9&&A>-9?(w-A)/f:0,y=o&&!i.flat&&a.length?(x(p=>p.a<-.1*s)-x(p=>p.a>.1*s))/(.48*s):0;o?m(l,-Math.atan(d)*o,o*(-Jv/2+W3(Math.atan(y),.6))):m(Math.atan(d),r,0);let b=i1.clone(),v=new ue(0,1,0).applyQuaternion(Yv),T=new ue(e,o?i.y:0,t),S=-1e9;for(let{q:p,u:M=0}of[...a,...c])S=tu(S,g.set(...p).sub(T).dot(v)-M);return T.addScaledVector(v,S-.025+(i.out||0)),{at:[T.x,T.y,T.z],tip:b.x,turn:b.y,roll:b.z,size:s}}var B3=null,H3=(n,[e,t,i])=>{let s=new Map;for(let r=0;r<n.pos.length;r+=3){let o=n.pos[r+1]-t;if(o>.13)continue;let l=n.pos[r]-e,a=n.pos[r+2]-i,c=`${Math.round(l/.09)},${Math.round(a/.09)}`,g=s.get(c);(!g||o<g[1])&&s.set(c,[l,o,a])}return[...s.values()]};function V3(n,e,[t,,i,s={}]){let r=s.size||1,o=.75*r,{pos:l,idx:a}=n,c=[],g=new ts(0,0,0,"YXZ"),m=new ue,h=new Map;for(let f=0;f<a.length;f+=3){let[d,y,b]=[a[f]*3,a[f+1]*3,a[f+2]*3];eu(l[d],l[y],l[b])<t+o&&tu(l[d],l[y],l[b])>t-o&&eu(l[d+2],l[y+2],l[b+2])<i+o&&tu(l[d+2],l[y+2],l[b+2])>i-o&&c.push(a[f],a[f+1],a[f+2])}let x=(f,d)=>{let y=Math.round(f/.04),b=Math.round(d/.04),v=y*4096+b;if(!h.has(v)){let T=ea({pos:l,idx:c},[y*.04+.003,9,b*.04+.003],[0,-1,0]);h.set(v,T?T.p[1]:-9)}return h.get(v)},w=s.lean??.5,A=null;for(let f=-w;f<w+.01;f+=w/5||1)for(let d of s.level?[0]:[-.2,-.1,0,.1,.2]){g.set(f,s.turn||0,d);let y=e.map(T=>(m.set(...T).multiplyScalar(r).applyEuler(g),m.y-x(t+m.x,i+m.z))),b=eu(...y),v=0;for(let T of y)v+=eu(T-b,.3*r);v=v/y.length+.02*r*(nu(f)+nu(d)),(!A||v<A.air)&&(A={air:v,y:-b,tip:f,roll:d})}return{...s,at:[t,A.y-(s.sink??.03)*r,i],tip:A.tip,turn:s.turn||0,roll:A.roll,size:r}}var W3=(n,e)=>tu(-e,eu(e,n));function jv(n,e,t){let i=_t({lump:.4,freq:.7,round:!0}),s={},r=(R,P,z)=>{let L=new vt(R,i);return z&&L.position.set(...z),L.frustumCulled=!1,P.add(L),L},o=(R,P,z)=>r(n.get(R),P,z);for(let R of q0){let P=new At,z=new At;P.rotation.order="YXZ",P.add(z),z.visible=!1,s[R]={seat:P,g:z,t:9}}let l=(R,P,z)=>r(z||n.get(R),s[P].g,X0[P].slice(0,3).map(L=>-L)),a=[l("toySurf","surf"),r(n.get("toyBoard"),s.surf.g,k3.map(R=>-R))];l("toyDuck","duck"),l("toyTeddy","teddy"),l("toyHorns","horns"),l("toyPuss","cat"),l("toySunnies","sunnies");let c=l("toyGarland","flowers"),g=c.geometry,m=s.dog.g,h=o("pup",m),x=o("pupHead",m,[0,.78,-.06]),w=o("pupTail",m,[0,.2,.33]),A=s.flag.g,f=s.balloons.g;o("toyFlag",A),o("balloons",f);let d=s.pinwheel.g;o("pinStick",d);let y=o("pinWheel",d,[0,.9,.07]),b=["rocketL","rocketR"].map((R,P)=>(l("",R,qt(Zv(e.toyRockets,z=>P?z>0:z<0))),o("flame",s[R].g,[0,0,.92]))),v=R=>R==="rockets"?[s.rocketL,s.rocketR]:[s[R]],T=new Map,S=R=>{let P=R.c.toys,z={};for(let L of q0){if(L==="flowers"){z[L]=R.id==="ute"?{to:t[1],at:[0,0,0],geo:g}:P.flowers?{to:R.seatFor(P.flowers.on,1),at:[0,0,0],geo:O3(e,R.surface(P.flowers.on),P.flowers)}:null;continue}let I=R.id==="ute"?X0[L]:L==="rocketL"&&P.rockets?[P.rockets[0]&&-P.rockets[0],...P.rockets.slice(1)]:L==="rocketR"?P.rockets:P[L];if(!I){z[L]=null;continue}let[O,H,_,$={}]=I;if(R.id==="ute"){z[L]={to:t[$],at:[O,H,_],turn:L==="dog"?-.25:0};continue}if(L==="surf"&&typeof _=="object"){z[L]={to:R.seatFor(_.on,H),...z3(R.surface(_.on),I)};continue}if(O===null){let k=L==="rocketL"?-1:1,F=ea(R.surface($.on),[k*6,H,_],[-k,0,0]);O=F?F.p[0]-k*.02:k}if(H===null&&L==="cat"){z[L]={to:R.seatFor($.on,_),...V3(R.surface($.on),B3||=H3(e.toyPuss,X0.cat),I)};continue}if(H===null){let k=ea(R.surface($.on),[O,9,_],[0,-1,0]);H=k?k.p[1]:1}z[L]={to:R.seatFor($.on,_),at:[O,H,_],...$}}if(P&&z.surf&&((P.rockets||[])[3]||{}).board){let{at:L,tip:I,turn:O,roll:H,size:_}=z.surf,$=new ue(0,1,0).applyEuler(i1.set(I,O,H,"YXZ")).multiplyScalar(.13*_+.2*P.rockets[3].size);z.rocketB=[L[0]+$.x,L[1]+$.y,P.rockets[2]+.1]}return T.set(R,z),z},p=null,M=[],D=()=>{let R=p&&T.get(p);R&&R.rocketB&&s.rocketR.seat.position.set(...M.includes("surf")?R.rocketB:R.rocketR.at)};return{all:s,fit(R){if(p===R)return;p=R;let P=T.get(R)||S(R);a.forEach((z,L)=>{z.visible=R.id==="ute"==!L});for(let z of q0){let{seat:L}=s[z],I=P[z];if(!I){L.removeFromParent();continue}I.to.add(L),L.position.set(...I.at),L.rotation.set(I.tip||0,I.turn||0,I.roll||0),L.scale.setScalar(I.size||1),I.geo&&(c.geometry=I.geo)}D()},show(R){M=R;for(let{id:P}of xr)for(let z of v(P))z.g.visible=R.includes(P);D()},pop(R){for(let P of v(R))P.g.visible=!0,P.t=0},boost:0,get flames(){return b},get lit(){return s.rocketL.g.visible},step(R,P,z,L,I){let O=eu(1,z/9),H=.2+.8*O;for(let _ of q0){let $=s[_];$.t>1.2||($.t+=R,$.g.scale.setScalar($.t>1.2?1:tu(.01,1-U3(-$.t*6)*kh($.t*15))))}m.visible&&(x.rotation.set(.1*Ns(P*2.3),I*.8,.1*Ns(P*1.3)),w.rotation.z=.7*Ns(P*13),h.rotation.z=-L*.25,m.position.y=.03*nu(Ns(P*9))*O),A.visible&&A.rotation.set(.1*H+.05*Ns(P*7),.35*Ns(P*6)*H,.07*Ns(P*5)-L*.4),f.visible&&f.rotation.set(.32*H+.08*Ns(P*2.7),0,.12*Ns(P*2.1)-L*.6+.12),d.visible&&(y.rotation.z-=R*(1.2+z*1.1)),s.rocketL.g.visible&&b.forEach((_,$)=>{let k=this.boost,F=1+.55*k;_.scale.set(F,F,.45+.75*O+1.5*k+(.18+.22*k)*Ns(P*31+$*2)),_.rotation.z=F3(P*12+$)*1.3%(Jv*2)})}}}var zl="own",e_=n=>n.map(e=>(e/255)**2),s1=n=>{let[e,t,i]=e_(n);return .3*e+.55*t+.15*i};function iu(n,e){let t=e.map(c=>typeof c=="string"?Vs(Js[c]):c),i=s1(t[0]),s=n.attributes.col.array,r=s.length/4,o=new Uint8Array(r*2),l=new Map(t.map(c=>[c.join(),[255,Qv(s1(c)/i)]]));for(let c=0;c<r;c++){let g=[s[c*4],s[c*4+1],s[c*4+2]],m=g.join(),h=l.get(m);h||l.set(m,h=G3(g,t)?[255,Qv(s1(g)/i)]:[0,128]),o[c*2]=h[0],o[c*2+1]=h[1]}let a=new Ri;for(let c in n.attributes)a.setAttribute(c,n.attributes[c]);return a.setAttribute("coat",new ti(o,2,!0)),a.setIndex(n.index),a.boundingSphere=n.boundingSphere,a}var Qv=n=>Math.round(Math.max(.35,Math.min(1.35,n))/2*255),G3=(n,e)=>e.some((t,i)=>e.some((s,r)=>{if(r<=i)return!1;let o=s.map((a,c)=>a-t[c]),l=Math.max(0,Math.min(1,o.reduce((a,c,g)=>a+c*(n[g]-t[g]),0)/o.reduce((a,c)=>a+c*c,0)));return t.every((a,c)=>Math.abs(a+o[c]*l-n[c])<5)}));function $0({front:n=2.8,back:e=2.8,low:t=.6,high:i=1.3}={}){let s={uCoat:{value:new ue(1,1,1)},uKind:{value:0},uBare:{value:1},uShape:{value:new mi(-n,(n+e)*.8,t,i)}},r={id:zl,mat(o,[l,a,c]=[0,0,0],g=1){let m=_t({round:!0,...o,coat:!0});return Object.assign(m.uniforms,s,{uAt:{value:new mi(l,a,c,g)}}),m},set(o){let l=Ws.find(a=>a.id===o);r.id=l?o:zl,s.uBare.value=l?0:1,s.uKind.value=l&&l.kind||0,l&&s.uCoat.value.set(...e_(Vs(l.c)))}};return r}var{sin:Pi,cos:a1,max:Z0,min:l1,abs:q3,exp:X3,floor:c1,PI:Us}=Math,Ha=(n,e)=>1-X3(-n*e),su=(n,e,t)=>n+(e-n)*t,u1=(n,e,t)=>n<e?e:n>t?t:n,J0=n=>(n=u1(n,0,1),n*n*(3-2*n)),Y3=n=>"car"+n[0].toUpperCase()+n.slice(1);function $3(n,e,t){let{pos:i,nrm:s,col:r,idx:o}=n,l=[],a=[],c=[],g=[],m=new Map,h=A=>(i[A*3+2]-e)*t,x=A=>{let f=m.get(A);if(f===void 0){f=l.length/3,m.set(A,f),l.push(i[A*3],i[A*3+1],i[A*3+2]);for(let d=0;d<4;d++)a.push(s[A*4+d]),c.push(r[A*4+d])}return f},w=(A,f)=>{let d=A<f?`${A},${f}`:`${f},${A}`,y=m.get(d);if(y===void 0){let b=h(A)/(h(A)-h(f));y=l.length/3,m.set(d,y);for(let v=0;v<3;v++)l.push(su(i[A*3+v],i[f*3+v],b));for(let v=0;v<4;v++)a.push(Math.round(su(s[A*4+v],s[f*4+v],b))),c.push(Math.round(su(r[A*4+v],r[f*4+v],b)))}return y};for(let A=0;A<o.length;A+=3){let f=[o[A],o[A+1],o[A+2]],d=[];for(let y=0;y<3;y++){let b=f[y],v=f[(y+1)%3];h(b)>=0&&d.push(x(b)),h(b)>=0!=h(v)>=0&&d.push(w(b,v))}for(let y=2;y<d.length;y++)g.push(d[0],d[y-1],d[y])}return qt({pos:new Float32Array(l),nrm:new Int8Array(a),col:new Uint8Array(c),idx:l.length/3>65535?new Uint32Array(g):new Uint16Array(g)})}function s_({kit:n,M:e,ute:t,scene:i,fetchFile:s}){let r={lump:.45,freq:.36},o={lump:.4,freq:.7},l=_t({lump:.4,freq:.7,round:!0}),a={},c={},g=(f,d,y=l,b)=>{let v=new vt(n.get(f,b),y);return v.frustumCulled=!1,d.add(v),v},m=(f,d)=>{let y=new At;return d&&y.position.set(...d),f.add(y),y},h=new bi(2,2,5,5);h.rotateX(-Us/2);{let f=h.attributes.uv;for(let d=0;d<f.count;d++)f.setY(d,1-f.getY(d))}let x=new vt(h,jn(null,.66));x.renderOrder=-3,x.material.depthTest=!1,x.frustumCulled=!1,x.visible=!1,x.position.y=.055,i.add(x);function w(f,d){let y=Ra(f),b=Y3(f),v=m(t);v.visible=!1;let T=(y.cut===void 0?[0]:[0,1]).map(()=>{let J=m(v);return{g:J,shell:m(J)}}),S=T[T.length-1],p=J=>y.cut===void 0||J<y.cut?T[0]:S,M=y.walks||y.float!==void 0?m(T[0].shell):T[0].shell,D=e[b].pos.reduce((J,K,q)=>q%3===2?Z0(J,-K):J,0),R=e[b].pos.reduce((J,K,q)=>q%3===2?Z0(J,K):J,0),P=$0({front:D,back:R,low:y.walks?1.1:.55,high:y.walks?1:1.3}),z=P.mat(r),L=(J,K,q,G,ne=y.coat)=>{let le=n.get(J,G),Ce=new vt(iu(le,ne),P.mat(o,q));return Ce.frustumCulled=!1,K.add(Ce),Ce},I=new vt(iu(n.get(b),y.coat),z),O=(y.wheels||[]).map(([J,K,q,G,ne,le,Ce])=>{let j=p(K),qe=m(j.g,[J,q,K]),je=y.rims?L(ne,qe,[J,q,K],{hub:y.rims},[y.rims]):g(ne,qe,l),et=q/(ne==="wheel"?.52:.5);return je.scale.set(et*G,et,et),{hub:qe,w:je,x:J,y:q,z:K,r:q,up:0,steers:le}});I.frustumCulled=!1,M.add(I);let H=null,_={id:f,c:y,coat:P,root:v,halves:T,wheels:O,body:M,mate:y.mate,driver:y.driver,mateIn:y.walks||y.float!==void 0?M:p(y.mate[2]).shell,driverIn:y.walks||y.float!==void 0?M:p(y.driver[2]).shell,shadow:d,move:()=>!1,fleece:null,head:null,perch:null,front:0,back:0,seatFor:(J,K)=>J==="head"?_.head:y.walks||y.float!==void 0?M:p(K).shell,surface:J=>e[J==="head"?b+"Head":b],part(J){if(!(y.cut===void 0||J===!I.visible)&&(I.visible=!J,J&&!H&&(H=[-1,1].map((K,q)=>{let G=T[q].shell,ne=new vt(iu($3(e[b],y.cut,K),y.coat),z),le=L(b+"Cut",G);return ne.frustumCulled=!1,G.add(ne),le.position.z=y.cut+K*.059,[ne,le]})),H))for(let K of H)for(let q of K)q.visible=J}};i_[f]&&(_.move=i_[f]({car:_,c:y,own:b,add:g,dab:L,group:m,fine:l,kit:n,body:M,root:v}));let[$,k,F]=y.perch;return _.front=D,_.back=R,_.perch=[$,k??(ea(e[b],[$,9,F],[0,-1,0])||{p:[0,1.4]}).p[1],F],_.fleece=new vt(Y0(e,e[b],{low:.95,keep:[y.mate,[y.driver[0],y.driver[1]+.6,y.driver[2]]]}),l),_.fleece.frustumCulled=!1,_.fleece.visible=!1,M.add(_.fleece),_}function A(f){return a[f]?Promise.resolve(a[f]):c[f]||=s(`rides/${f}.bin`).then(d=>{for(let[b,v]of Object.entries(ah(d)))e[b]||(e[b]=v);let y=new hr(new Uint8Array(d,d.byteLength-65536,65536),256,256,Ac);return y.magFilter=Ui,y.minFilter=Ir,y.generateMipmaps=!0,y.anisotropy=4,y.needsUpdate=!0,a[f]=w(f,y)}).catch(d=>{throw delete c[f],d})}return{load:A,made:a,shade:x,dress(f){x.material.uniforms.map.value=f.shadow,x.scale.set(f.c.shade,1,f.c.shade)}}}var r1=({hip:n,front:e,wide:t,back:i,neck:s,tail:r,beat:o,stride:l=.5,brisk:a=1})=>({own:c,dab:g,group:m,body:h,car:x})=>{let w=[[-t,e],[t,e],[-t,i],[t,i]].map(([T,S])=>{let p=m(x.halves[0].shell,[T,n,S]);return g(c+"Leg",p,[T,n,S]),p}),A=m(h,s),f=m(h,r);g(c+"Head",A,s),g(c+"Tail",f,r),A.rotation.order="YXZ",x.head=A;let d=0,y=0,b=0,v=0;return(T,S,p)=>{let M=p.brace?0:l1(1,p.speed/9),D=p.speed>.4&&!p.brace?(1.1+M*1.9)*a:0,R=c1(d*2),P=p.up>.4&&!p.brace,z=p.fun>0?Pi((1.6-p.fun)/1.6*Us):0;d+=D*T,w.forEach((O,H)=>{let _=(d+o[H])*2*Us,$=p.brace?(H<2?.13:-.13)+.035*Pi(S*2.3+H%2*Us):P?H<2?su(.8,1.4,p.dive):-.8:z&&H<2&&v?1.1*z+.25*Pi(S*14+H*3):D?Pi(_)*(.14+l*M):0;O.rotation.x+=($-O.rotation.x)*Ha(P?9:30,T),O.position.y=n+(P||!D?0:Z0(0,a1(_))*.16*M)});let L=D?q3(Pi(d*2*Us+.6)):0;v=a>1?1:0,h.position.y=L*.12*M+.02*Pi(S*2.1)+.3*z*v,h.rotation.set((D?.03*M*Pi(d*4*Us):0)+.2*z*v,0,p.brace?.035*Pi(S*2.3):.022*M*Pi(d*2*Us));let I=.5*Pi(S*.7)*Z0(0,Pi(S*.23));return y+=((p.look!==null?u1(p.look,-.8,.8):-p.steer*1.1+I)*(1-p.dive)-y)*Ha(4,T),b+=((p.shock?.35:.05*Pi(S*1.5)+.07*Pi(d*4*Us+1)*M+.42*z*(1-v))-.5*p.dive-b)*Ha(9,T),A.rotation.set(b,y,.04*Pi(S*1.9)),f.rotation.set(-.35*M-.1*Pi(S*2.3),0,.42*Pi(S*3.1)*(.5+.5*Pi(S*.9))),!!D&&!P&&c1(d*2)!==R}},o1=[.46,1.46,-.72],t_=[0,1.78,-1.62],J3=[0,-1.42,0],n_=[[.62,.02,.02],[-.1,.36,.3],[-.34,1.72,1.7]],Z3=n=>{let e=u1(n,-1,1),t=e<0?0:1,i=e<0?e+1:e;return n_[t].map((s,r)=>su(s,n_[t+1][r],i))},i_={cow:r1({hip:1.16,front:-.66,wide:.38,back:.98,neck:[0,1.66,-.86],tail:[0,1.8,1.36],beat:[0,.5,.55,.05]}),unicorn:r1({hip:1.28,front:-.62,wide:.29,back:.84,neck:[0,1.72,-.72],tail:[0,1.82,1.22],beat:[0,.5,.55,.05],stride:.62,brisk:1.12}),camel:r1({hip:1.36,front:-.66,wide:.3,back:.88,neck:[0,1.74,-.92],tail:[0,1.8,1.18],beat:[0,.5,.08,.58],stride:.46,brisk:.86}),hover({own:n,add:e,group:t,body:i}){let s=[-.6,.6].map(o=>{let l=t(i,[o,1.52,2]);return e(n+"Fan",l),l}),r=0;return(o,l,a)=>(r+=o*(9+a.speed*1.6+(a.fun>0?14:0)),s.forEach((c,g)=>{c.rotation.z=g?r:-r}),!1)},ship({add:n,group:e,body:t}){let i=[-.92,.92].map(s=>{let r=e(t,[s,.7,1.9]);return n("flame",r).scale.setScalar(1.35),r});return(s,r,o)=>{let l=l1(1,o.speed/9)+(o.fun>0?.8:0);return i.forEach((a,c)=>{a.scale.set(1,1,.45+.75*l+.18*Pi(r*31+c*2)),a.rotation.z=c1(r*12+c)*1.3%(Us*2)}),!1}},digger({c:n,own:e,add:t,dab:i,group:s,fine:r,root:o,car:l}){let a=s(l.halves[0].shell,o1),c=s(a,t_),g=s(c,J3);i(e+"Boom",a,o1),i(e+"Dipper",c,o1.map((M,D)=>M+t_[D])),t(e+"Bucket",g);let m=0,h=0,x=0,w=0,A=0,f=0;l.arm=a,l.bucket=g;let d=26,y=1.32,b=.345,v=2*Us*b+4*y,T=t(e+"Pad",o).geometry;o.children.pop();let S=[0,1].map(M=>{let D=new qi(T,r,d*2);return D.frustumCulled=!1,D.instanceMatrix.setUsage(al),l.halves[M].g.add(D),D}),p=new Rr;return(M,D,R)=>{f+=R.speed*M;let P=l1(1,R.speed/9),z=R.dive,L=R.fun>0?1-R.fun/1.6:0,I=L?J0(L/.26)*(1-J0((L-.56)/.4)):0,O=L?J0((L-.28)/.3)*(1-J0((L-.86)/.14)):0,H=Ha(9,M),_=R.party&&!L?.5+.5*Pi(D*6):R.lift||0;m+=(_-m)*Ha(5.5,M),h+=((R.swing||0)-h)*Ha(5,M);let[$,k,F]=Z3(su(m,-1,I)*(1-z));x+=($+.03*Pi(D*1.3)+.02*P*Pi(D*9)+.3*z-x)*Ha(14,M),w+=(k+.04*Pi(D*1.3+1)+.5*z-w)*Ha(14,M),A+=(F+.04*Pi(D*1.7)+.95*O-A)*H,a.rotation.set(-x,-R.steer*.35-.42*h,0),c.rotation.x=w,g.rotation.x=-A;let J=[0,0];for(let K=0;K<d*2;K++){let q=(K%d/d*v-f)%v;q<0&&(q+=v);let G,ne,le;if(q<2*y)G=2*b,ne=y-q,le=0;else if(q<2*y+Us*b){let j=(q-2*y)/b;G=b+b*a1(j),ne=-y-b*Pi(j),le=j}else if(q<4*y+Us*b)G=0,ne=-y+q-2*y-Us*b,le=Us;else{let j=(q-4*y-Us*b)/b;G=b-b*a1(j),ne=y+b*Pi(j),le=Us+j}let Ce=ne<n.cut?0:1;p.position.set(K<d?-.82:.82,G+.075,ne),p.rotation.set(le,0,0),p.updateMatrix(),S[Ce].setMatrixAt(J[Ce]++,p.matrix)}return S.forEach((K,q)=>{K.count=J[q],K.instanceMatrix.needsUpdate=!0}),!1}}};var{sin:_s,cos:r_,max:o_,min:K3,abs:a_,exp:j3,PI:Bl}=Math,zh=(n=0,e=0,t=0)=>new ue(n,e,t),Bh=(n,e)=>1-j3(-n*e),Hh=(n,e,t)=>n+(e-n)*t,Vh=.55,Wh={mate:[0,2.76,.86],driver:[0,2.66,-.22]},Q3=[[-1,-.9],[1,-.9],[-1,2],[1,2]],eT=[0,.5,.55,.05];function l_(n){let e=new At,t=new At,i=new At,s=new At,r=[zh(),zh(),zh(),zh()],{coat:o}=Ra("dino"),l=$0({front:3.4,back:3.2,low:1.2,high:1.6}),a={lump:.5,freq:.2},c={lump:.4,freq:.6},g=(v,T,S,p=[0,0,0])=>{let M=new vt(iu(n.get(v),o),l.mat(T,p.map(D=>D*Vh),Vh));return M.frustumCulled=!1,S.add(M),M},m=(v,T,S)=>{let p=new vt(n.get(v),T);return p.frustumCulled=!1,S.add(p),p};e.add(t,s),t.scale.setScalar(Vh),t.add(i),g("rideBody",a,i),g("dinoNeck",{...a,neck:r},i,[0,2,-3]);let h=new At;h.rotation.order="YXZ",i.add(h),g("dinoHead",c,h,[0,8.3,-4.9]);let x=m("dinoJaw",_t({...c,round:!0}),h);x.position.y=-.08;let w=Q3.map(([v,T])=>{let S=new At;return S.position.set(v,3,T),g("rideLeg",a,S,[v,3,T]),t.add(S),S}),A=m("saddle",_t({lump:.4,freq:.5,round:!0}),s),f=zh(0,8.3,-4.9),d=0,y=0,b=0;return e.visible=!1,{root:e,deck:s,head:h,coat:l,hide(v){let T=v.rideBody,S=v.saddle,p=T.pos.length/3;return{pos:new Float32Array([...T.pos.map(M=>M*Vh),...S.pos]),idx:new Uint32Array([...T.idx,...[...S.idx].map(M=>M+p)])}},colour(v){A.geometry=n.get("saddle",{blanket:v})},step(v,T,{speed:S,steer:p,up:M,brace:D,shock:R,party:P,look:z,dive:L=0,low:I=!1}){let O=D?0:K3(1,S/9),H=S>.4&&!D?.9+O*1.75:0,_=Math.floor(d*2);d+=H*v;let $=.12+.46*O,k=M>.4&&!D;w.forEach((ne,le)=>{let Ce=(d+eT[le])*2*Bl,j=D?(le<2?.1:-.1)+.03*_s(T*2.3+le%2*Bl):k?le<2?Hh(.75,1.5,L):-.75:H?_s(Ce)*$:0;ne.rotation.x+=(j-ne.rotation.x)*Bh(k?9:30,v),ne.position.y=3+(k||!H?0:o_(0,r_(Ce))*.42*O)});let F=H?a_(_s(d*2*Bl+.6)):0,J=F*.34*O+.05*_s(T*2.1);i.position.y=J,i.rotation.set(H?.035*O*_s(d*4*Bl):0,0,.03*O*_s(d*2*Bl)),s.position.y=J*Vh,s.rotation.set(i.rotation.x*.8,0,i.rotation.z*.8);let K=.55*_s(T*.7)*o_(0,_s(T*.23)),q=z!==null?z:-p*1.5+K;b+=(q-b)*Bh(4,v),f.x+=(-_s(b)*2.6-f.x)*Bh(5,v),f.y+=((R?9:(I?6.6:8.3)+.35*_s(d*4*Bl)*O+.15*_s(T*1.4))-f.y)*Bh(8,v),f.z=Hh(I?-5.3:-4.9,-4.2,a_(_s(b))),L&&(f.x*=1-L,f.y=Hh(f.y,3.7,L),f.z=Hh(f.z,-7.2,L),b*=1-L),h.position.copy(f);let G=R?.35:-.12+.1*_s(d*4*Bl+1)*O;return h.rotation.set(G,b*.9,.06*_s(T*1.9)),y+=((R||P?.55+.2*_s(T*14):.1+.05*_s(T*2.4))-y)*Bh(14,v),x.rotation.x=-y,r[0].set(0,3.55,.1),r[3].copy(f),r[2].set(f.x+_s(b)*1.9,f.y+.7*(1-L),f.z+r_(b)*2.2),r[1].set(f.x*.12,Hh(I?5.9:6.6,3.7,L),-2.7),H&&!k&&Math.floor(d*2)!==_}}}var{sin:In,cos:ir,max:ai,min:So,abs:Oi,exp:u_,sign:Hl,hypot:ru,atan2:Vl,asin:h_,random:f1,floor:K0,PI:ws}=Math,Mo=(n=0,e=0,t=0)=>new ue(n,e,t),ki=(n,e,t)=>n<e?e:n>t?t:n,bs=(n,e)=>1-u_(-n*e),Fr=(n,e,t)=>n+(e-n)*t,wr=n=>(n=ki(n,0,1),n*n*(3-2*n)),Va={hip:[.27,.6,.04],arm:[.36,1.02,-.2],tail:[0,.72,.3],neck:[0,1.22,-.06],jaw:[0,.2,-.14]},j0=1.12,h1=Mo(0,.5,-.05),d1=Mo(0,-.52,-.95),tT=Mo(0,-.47,-.57),c_=[h_(-.52/d1.length()),d1.length()],nT=new Jn().setFromAxisAngle(Mo(1,0,0),-ws/2);function iT(n){let e=_t({lump:.4,freq:.6,round:!0}),t=new At,i=new At,s=(R,P)=>{let z=new At;return z.position.set(...R),P.add(z),z},r=(R,P,z)=>{let L=new vt(n.get(R),e);return L.frustumCulled=!1,z&&(L.scale.x=-1),P.add(L),L};t.scale.setScalar(j0),t.add(i),r("babyBody",i);let o=s(Va.tail,i),l=s(Va.neck,i),a=s(Va.jaw,l);r("babyTail",o),r("babyHead",l),r("babyJaw",a);let c=r("babyLids",l);o.rotation.order=l.rotation.order="YXZ";let g=r("eggTop",l);g.scale.setScalar(.66),g.position.set(.04,.34,.1),g.rotation.set(-.12,.4,-.1);let m={babyPuffer:"babyBeanie",babyCoat:"babyHood"},h=(R,[P,z,L],I)=>[-1,1].map(O=>{let H=s([O*P,z,L],I);return r(R,H,O<0),H}),x=h("babyLeg",Va.hip,t),w=h("babyArm",Va.arm,i),A=h("babyWing",[.17,1.16,.2],i),f=Object.keys(m).map(R=>[r(R,i),r(m[R],l),...[0,1].map(P=>r(R+"Arm",w[P],!P))]),d=0,y=0,b=0,v=0,T=2,S=0,p=0,M=0,D=Mo();return{root:t,head:l,cap:g,mouth:D,skin:e,wear(R){f.forEach((P,z)=>P.forEach((L,I)=>{L.visible=z===R&&(I!==1||!g.visible)}))},land(R=1){v=R},step(R,P,{speed:z,up:L,rise:I=0,trick:O=0,kind:H=0,swim:_=0,want:$=0,look:k=[0,0],glad:F=!1,steer:J=0,eating:K=!1,fly:q=0}){let G=K0(d);d+=(2.7+.12*ai(0,I))*R*(q>.02?1:0),A.forEach((Le,$e)=>{let Pe=$e?1:-1,de=In(d*2*ws);if(Le.visible=q>.02,!Le.visible)return;let fe=1.32*wr(q)*(1+.25*In(So(1,q)*ws));Le.scale.setScalar(ai(.01,fe)),Le.rotation.set(.1+.22*ir(d*2*ws),0,Pe*(.3+.78*de)*q+Pe*1.2*(1-q))});let ne=So(1,z/7),le=L>.12&&!_,Ce=_?2:z>.4?1.7+ne*2:0,j=K0(y*2);y+=Ce*R;let qe=y*2*ws,je=1-ne;v*=u_(-6*R);let et=v*ir(v*9)*.22+(le?-ki(I*.02,-.1,.12):0)-.02*In(P*2.6)*je,Ht=le||_?0:Oi(In(qe))*.13*ne+(F?Oi(In(P*8))*.2:0);t.scale.set(j0*(1+et*.55),j0*(1-et),j0*(1+et*.55)),i.position.y=Ht;let re=le?-.1:-.2*ne;return i.rotation.set(Fr(re,.5,_),0,.07*In(qe)*ne-J*.16+(F?.1*In(P*8):0)),x.forEach((Le,$e)=>{let Pe=qe+$e*ws,de=_?In(Pe)*.7+.5:le?Fr($e?.7:-.5,-.55+.28*In(P*7+$e*ws),q):Ce?In(Pe)*.95*ne:0;Le.rotation.x+=(de-Le.rotation.x)*bs(le?12:40,R),Le.position.y=Va.hip[1]+(le||_||!Ce?Ht*.8:ai(0,ir(Pe))*.2*ne),Le.position.z=Va.hip[2]+(le?0:.03)}),w.forEach((Le,$e)=>{let Pe=$e?1:-1,de=K?0:F?2.5+.35*In(P*13+$e):le?Fr(1.9,1.5+.15*In(P*5+$e),q):0,fe=de||(_?1+.7*In(qe+$e*ws):.35+.45*In(qe+$e*ws)*ne+.08*In(P*2.2+$e));Le.rotation.x+=(fe-Le.rotation.x)*bs(K?34:16,R),Le.rotation.z+=((de?Pe*.55:Pe*.22)-Le.rotation.z)*bs(12,R)}),M+=(F?9:2.6+5*ne)*R,o.rotation.set(-.1+(le?Fr(-.35,.34,q):0)+.1*In(qe*2)*ne,(.22+.16*ne+(F?.3:0))*In(M)+J*.35,0),S+=(ki(k[0],-1.1,1.1)-S)*bs(7,R),p+=(ki(k[1],-.5,.6)-p)*bs(7,R),l.position.y=Va.neck[1]+Ht*.12,l.rotation.set(-i.rotation.x*.85+p+.06*In(qe*2+.8)*ne+(F?.16:0),S-J*.2,.09*In(P*1.7)*je-i.rotation.z*.7),b+=(ai($,F?.55:.07+.05*In(P*2.4))-b)*bs(22,R),a.rotation.x=-b,(T-=R)<0&&(T=1.6+f1()*3.2),c.visible=T<.12,i.updateWorldMatrix(!0,!0),D.set(0,.22,-.62).applyMatrix4(l.matrixWorld),q>.5&&K0(d)!==G?"flap":!le&&!_&&!!Ce&&K0(y*2)!==j}}}function f_(n,{G:e,ute:t,scene:i,shade:s,camera:r,coins:o,coinX:l,coinS:a,ours:c,ahead:g,roadX:m,roadSlope:h,gap:x,fork:w,act:A,sound:f,level:d,rivers:y,FOLLOW:b,END:v}){let T=iT(n),{root:S}=T,p=(re,Le=i)=>{let $e=new vt(n.get(re),T.skin);return $e.frustumCulled=!1,$e.visible=!1,Le.add($e),$e},M=new At,D=new At;i.add(M),M.add(D),D.add(S),M.visible=!1;let R=p("eggWhole"),P=[p("eggTop"),p("eggBottom")].map(re=>({m:re,t:9,v:Mo(),r:Mo()})),z=Mo(),L=Mo(),I=12,O=1.5,H=12,_={on:!1,player:!1,idle:99,x:0,y:0,press:0,wing:!1,fly:0,up:!1,run:6,o:-3,vs:0,vo:0,h:0,vh:0,yaw:0,kind:0,air:0,long:.85,twist:0,eat:0,chew:0,hatch:-1,capT:0,swim:0,wet:!1,happy:0,side:-1,target:null,leapt:null,squeak:0,ride:0,bump:0,held:0,whip:null,mouth:T.mouth,root:M,tot:T,egg:R,fresh(re,Le){Object.assign(_,{on:re,idle:_.player?0:99,vs:0,vo:0,h:Le?13:0,vh:Le?-1:0,yaw:0,twist:0,eat:0,chew:0,swim:0,wet:!1,happy:Le?1.6:0,side:-1,run:e.run+5.5,o:e.mode==="title"?0:-3.2,target:null,leapt:null,ride:0,bump:0,held:0,whip:null,fly:0,up:!1,hatch:re&&!Le&&e.mode!=="title"?0:-1,press:0,air:Le?.01:0,long:1.2,kind:0}),T.cap.visible=_.hatch>=0,_.capT=0;for(let $e of P)$e.t=9;R.visible=!1,M.visible=re&&_.hatch<0,s.visible=!1},join(){_.on||e.stage!=="go"||(_.fresh(!0,!1),_.side=e.o>0?-1:1,_.run=e.run+7*e.f,_.o=ki(e.o+_.side*3.4,-6,6),_.hatch=-.55,f.whee())},takes(re,Le,$e,Pe){if(!_.on||_.leapt||e.stage!=="go"&&e.stage!=="shop")return!1;let de=_.hatch>-.9,fe=de?R.position:M.position,Ve=Oi(Le-fe.x),_e=Oi($e+fe.z),ce=fe.y;return de?_.hatch>-.15&&re.kind!=="loon"&&Ve<1.4&&_e<1.4&&Pe<2.7:re.kind==="loon"?re.low&&Ve<1.9&&_e<1.9&&_.h>.35||Ve<1&&_e<1.3&&ce+2.8>Pe-1.9&&ce<Pe+.8:re.kind==="high"||_.ride>.3?Ve<1.4&&_e<1.4&&ce+2.8>Pe-.85&&ce<Pe+1.1:Ve<1.5&&_e<1.5&&ce<Pe+(_.up?2.6:1.1)},bite(re,Le,$e,Pe){T.head.worldToLocal(L.copy(Le)).sub(h1);let de=ai(.01,L.length());re.big=$e,re.way=[Vl(L.x,-L.z),h_(ki(L.y/de,-1,1)),de],re.turned=(re.turned||new Jn).setFromEuler(Pe)},gulp(re,Le,$e,Pe){let de=wr(Le/.72),fe=ki((Le-.72)/.28,0,1),Ve=Fr(Fr(re.big,.45,de),.16,fe),_e=.54*Ve,[ce,De,Je]=re.way,B=ce*(1-de),it=Fr(De,c_[0],de);Le<.92&&(_.eat=.05);let xt=ai(Fr(Je,c_[1],de),.64+_e+.21*ai(0,ir(B)*ir(it+.22))**3+.4*ai(0,In(it))**4),yt=xt*In(it),ye=ai(xt*ir(it),(.54+_e)*wr((yt+2.25)/.35)*wr((-.35-yt)/.3));return T.head.localToWorld($e.set(ye*In(B),yt,-ye*ir(B)).lerp(tT,fe).add(h1)),T.head.getWorldQuaternion(Pe).multiply(nT),Pe.slerp(re.turned,1-de),Ve},over:(re,Le,$e,Pe,de)=>_.on&&M.visible?ai(Le,Fr(Le,M.position.y+2.95+.62*Pe,wr((2.5-ru(re-M.position.x,$e-M.position.z))/1.2)*wr(de*5))):Le,lips:re=>T.head.localToWorld(re.copy(d1).add(h1)),out:Mo(0,0,-1),ate(){_.eat=0,_.chew=.42,_.happy=ai(_.happy,0),f.nibble()},hop(re=1){if(_.on){if(_.hatch>=0){_.hatch=ai(_.hatch,.9);return}_.squeak<=0&&(f.squeak(_.kind),_.squeak=.16),_.h<.05||_.swim>.5?(_.vh=7.4*re,_.h=ai(_.h,.01),_.air=.001,_.long=2*_.vh/17,_.kind=(_.kind+1)%4,_.swim>.5&&A.drops(z.copy(M.position).setY(.2),9,2.6),_.capT>1.5&&T.cap.visible&&qe()):_.twist<=0&&(_.twist=.5),_.eat=ai(_.eat,.2)}},step(re,Le){if(!_.on)return;let $e=e.mode!=="title",Pe=e.back?-1:1,de=(_.run-e.run)*e.f,fe=_.o-e.o;for(_.squeak-=re,_.idle+=re,(Oi(_.x)>.25||Oi(_.y)>.25||_.press||_.wing)&&(_.idle=0);_.press>0;)_.press--,_.hop();for(let Ee of P)je(Ee,re);if(_.hatch>-.9&&(et(re,Le,de),_.hatch>=0||R.visible))return;let Ve=_.player&&_.idle<H,_e=e.stage==="chest"||e.stage==="open"||e.stage==="end",ce=d().cutting,De=e.stage==="shop",Je=0,B=0,it=e.stage!=="go"||ce;Ve&&$e&&!_e&&!ce?(Je=_.x*Pe,B=-_.y*Pe*e.f):$e&&!it&&([Je,B]=q(de));{let Ee=_.up;_.up=Ve&&$e&&!_e&&!ce&&!De&&_.wing&&_.ride<=0&&!_.leapt&&e.stage==="go"&&(_.h>.02||_.vh>0),_.up&&!Ee&&(f.whee(),A.count("fly"),_.capT>.8&&T.cap.visible&&qe())}if(!$e){G(re,Le,0,e.speed);return}if(_.leapt||e.stage==="leap"||e.stage==="gone"){Ht(re,Le);return}if(_e||ce||De){let Ee=_e?[e.place===2?4.2:j[0],j[1]]:De?[9.5,5.4]:[8.4,-2.6],ie=Ee[1]+(Ve&&_e?_.x*.8:0),at=ie-_.o,Z=Ee[0]-de,We=ru(at,Z),rt=So(7,We*4);_.vs+=((We>.05?Z/We*rt*e.f:0)-_.vs)*bs(10,re),_.vo+=((We>.05?at/We*rt:0)-_.vo)*bs(10,re),_.run+=_.vs*re,_.o+=_.vo*re,K(re,-8,8),G(re,Le,_.vo,_.vs);return}let xt=e.f*e.speed*(e.turn>0?ir(e.spin)*e.f:1),yt=So(I,(v-3.4-e.run)*e.f>0&&e.f>0?ai(O,v-(e.place===2?4.4:3.6)-e.run):I),ye=e.tall,ze=ye?13:7.6,Me=xt+B*7*e.f,u=Je*8.4,U=de,C=ki(U,O,yt)-U;C&&(Me=xt+e.f*ki(C*5,-14,16)+(Hl(C)===Hl(B)?B*3*e.f:0));let ee=ai(3.4,r.aspect*.4245*(ai(U,0)+8.6)-1.5),Ie=b*e.o,ge=ai(-So(7,d().edge(-1,_.run)+.4),e.peek>.3?-9:Ie-ee),Ne=So(So(7,d().edge(1,_.run)+.4),e.peek>.3?9:Ie+ee),Ue=ye?2.5:2.1,me=U<ze&&U>-e.reach[1]-.8;if(me&&Oi(fe)<Ue){let Ee=Oi(Je)>.3?Hl(Je):fe?Hl(fe):_.side;(Ee>0?Ne-e.o<Ue+.1:e.o-ge<Ue+.1)&&(Ee=-Ee),Ee*fe<0&&U<e.reach[0]+.8?(Me=xt+e.f*9,u=-Ee*ai(0,1.9-Oi(fe))*6):u=Ee*ai(Oi(u),6.5+(e.vo*Ee>0?Oi(e.vo):0))}_.o<ge?u=ai(u,So(9,(ge-_.o)*5)):_.o>Ne?u=So(u,ai(-9,(Ne-_.o)*5)):u=ki(u,(ge-_.o)*6,(Ne-_.o)*6),me&&Oi(fe)<Ue&&(_.o<=ge+.2||_.o>=Ne-.2)&&(Me=xt+e.f*9),_.vs+=(Me-_.vs)*bs(9,re),_.vo+=(u-_.vo)*bs(11,re),_.run+=_.vs*re,_.o+=_.vo*re,Oi(fe)>1&&(_.side=Hl(fe));{let Ee=(_.run-e.run)*e.f,ie=_.o-e.o;if(Ee>-e.reach[1]&&Ee<e.reach[0]&&Oi(ie)<1.65)if(_.o>Ne-.3&&ie>0||_.o<ge+.3&&ie<0)_.run+=e.f*(e.reach[0]-Ee)*bs(12,re);else{let at=Hl(ie||_.side)*1.65-ie;_.o+=Oi(at)<.5?at:at*bs(16,re)}}_.ride>0||K(re,ge,Ne),G(re,Le,_.vo,_.vs)},showAll(re){M.visible=R.visible=s.visible=T.cap.visible=re;for(let Le of P)Le.m.visible=re}},$=2.3,k=.72,F=re=>{_.swim>.5&&A.drops(z.copy(M.position).setY(.2),9,2.6),_.vh=re,_.h=ai(_.h,.01),_.air=.001,_.long=2*re/17,_.kind=(_.kind+1)%4},J=(re,Le)=>ki((re+8.5*Le*Le)/Le,5,10.8);function K(re,Le,$e){let Pe=e.s+_.run-e.run,de=m(Pe)+_.o,fe=-Pe,Ve=!1,_e=()=>_.h<.05&&_.vh<=0,ce=(B,it)=>{de+=B,fe+=it,_.o+=B,_.run-=it};_.bump=ai(0,_.bump-re);for(let B of d().solid()){let it=de-B.x,xt=fe-B.z,yt=ru(it,xt),ye=B.r+.5;if(yt>14)continue;if(!B.tall&&B.low<1&&B.top>.3){if(yt<B.r+.25&&_.vh<0&&_.h>B.top-1.1&&_.h<B.top+.1){_.h=B.top,F(7.2),_.happy=ai(_.happy,.3),B.hit&&B.hit(B.who),f.boing(),_.bump<=0&&(f.giggle(),_.bump=1.2),A.count("tot");continue}if(_e()){let ee=-_.vs,Ie=_.vo*_.vo+ee*ee,ge=Ie>1?-(it*_.vo+xt*ee)/Ie:9;if(ge>.1&&ge<k&&ru(it+_.vo*ge,xt+ee*ge)<B.r){F(J(B.top+.12,ge));continue}yt<ye&&F(9.6)}}if(yt>=ye||_.h>B.top-(B.tall?.15:.5)||_.h+1.7<B.low)continue;yt<.02&&(it=.02,xt=0,yt=.02);let ze=it/yt,Me=xt/yt,u=_.vo*ze-_.vs*Me,U=ye-yt<.4?1:bs(30,re);Ve=!0,ce(ze*(ye-yt)*U,Me*(ye-yt)*U),u<0&&(_.vo-=u*ze,_.vs+=u*Me);let C=_.o>$e-.7?-1:_.o<Le+.7?1:Oi(ze)>.12?Hl(ze):_.o>e.o?1:-1;ce(C*8*re*(1-Oi(ze)),0),B.tall&&u<-3&&_.bump<=0&&(_.bump=.6,_e()&&F(4.4),_.vo+=ze*5,f.boing(),f.squeak(1),B.hit&&B.hit(B.who,de),A.count("totBump"))}_.held=Ve?_.held+re:ai(0,_.held-re*2),_.held>.75&&_.h<1&&e.stage==="go"&&(_.held=0,F(15.5),f.whee());let De=d().whip(de),Je=_.whip;if(_.duck=De&&_.up&&Oi(De.z-fe)<7?ai(0,De.y+1.1-$):0,_.whip=De?De.z-fe:null,De&&Je!==null&&_e()){let B=(_.whip-Je)/ai(re,.001),it=B?-_.whip/B:9;it>.08&&it<.6&&De.y<3.4&&(F(ki((De.y+.9+8.5*it*it)/it,7,12.5)),f.giggle(),A.count("totOver"))}}let q=re=>{let Le=null,$e=1e9;for(let fe of o){if(fe.gone||fe.fly>=0||fe.pay>=0||fe.drop<1||!c(fe)||fe.kind==="high"||fe.kind==="loon"&&!fe.low)continue;let Ve=g(fe)-re;if(Ve<-.5||Ve>26)continue;let _e=Ve+(fe.baby?0:9)+Oi(fe.o-_.o)*.7;_e<$e&&($e=_e,Le=fe)}Le&&Le.kind==="loon"&&g(Le)-re<2.6&&_.h<.05&&Oi(Le.o-_.o)<1.6?_.hop():_.h<.05&&e.time>(_.again||0)&&(_.again&&_.hop(.85),_.again=e.time+5+f1()*6);let Pe=Le?Le.o:e.o+_.side*3.4;for(let fe of d().solid()){let Ve=e.s+_.run-e.run,_e=(-Ve-fe.z)*e.f,ce=fe.x-m(Ve);fe.tall&&_e>0&&_e<8&&fe.low<1.6&&Oi(Pe-ce)<fe.r+1&&(Pe=ce+(_.o>ce?1:-1)*(fe.r+1.2))}let de=5.2+1.6*In(e.time*.6);return[ki((Pe-_.o)*.7,-.85,.85),ki((de-re)*.4,-.8,.8)*1]};function G(re,Le,$e,Pe){let de=A.sky();T.wear(de.snow?0:de.wet?1:-1);let fe=e.s+_.run-e.run,Ve=e.mode!=="title",_e=Ve&&y(e).some(me=>Oi(_.run-me.at)<4.6),ce=e.stage!=="go"&&Ve;Ve||(_.run=e.run+Ce[0],_.o=Ce[1]),_e!==_.wet&&(_.wet=_e,f.splash(),A.drops(z.copy(M.position).setY(.2),12,3));let De=_e&&_.h<.3?1:0;if(_.swim+=(De-_.swim)*bs(10,re),_e&&(_.drip=(_.drip||0)-re)<0&&(_.drip=.06,A.drops(z.set(M.position.x+(f1()-.5)*.9,.12,M.position.z+.4),1,1.4,!0)),_.fly+=((_.up?1:0)-_.fly)*bs(_.up?8:6,re),_.fly<.02&&!_.up&&(_.fly=0),_.up)_.vh+=(ki(($+(_.duck||0)+.18*In(Le*3.1)-_.h)*4.5,-5,7.5)-_.vh)*bs(7,re),_.h=ai(.03,_.h+_.vh*re),_.air+=re;else if((_.h>0||_.vh>0)&&(_.vh-=17*(1-.45*_.fly)*re,_.h+=_.vh*re,_.air+=re,_.h<=0)){let me=-_.vh;_.h=_.vh=0,_.air=0,T.land(So(1,me/7)),_e?(A.drops(z.copy(M.position).setY(.2),10,2.8),f.splash()):(f.pat(),A.puffs(z.copy(M.position),3))}let Je=m(fe)+_.o,B=h(fe),it=ru(Pe,$e),xt=Ve&&(e.party>0||_.happy>0||_.ride>.9)&&_.h<.05;_.happy-=re,_.eat-=re,_.chew-=re,_.twist=ai(0,_.twist-re),T.cap.visible&&(_.capT+=re);let yt=Ve?it>1.2?Vl(-(B*Pe+$e),Pe):ce||e.speed<.5?Vl(-(r.position.x-Je),-(r.position.z+fe)):_.yaw:.12*In(Le*.8);_.yaw+=Vl(In(yt-_.yaw),ir(yt-_.yaw))*bs(it>1.2?12:6,re);let ye=_.air>0?ki(_.air/_.long,0,1):0,ze=_.kind===1&&ye?-2*ws*wr((ye-.1)/.8):0,Me=(_.kind===2&&ye?2*ws*wr((ye-.05)/.85):0)+(_.twist>0?2*ws*wr(1-_.twist/.5):0);M.position.set(Je,_.h-.72*_.swim+.07*_.swim*In(Le*5),-fe),M.rotation.set(0,_.yaw+Me,0),_.out.set(-In(_.yaw),0,-ir(_.yaw));let u=ze-.42*_.fly*(_.up?1:_.fly)+.05*_.fly*In(Le*3.1);D.position.y=.95*(1-ir(u)),D.position.z=-.95*In(u),D.rotation.x=u,D.rotation.z=-.28*_.fly*ki($e/8,-1,1)*e.f,M.visible=!0;let U=e.fly&&e.fly.on?1:0;if(_.ride+=ki(U-_.ride,-re/.5,re/.35),_.ride>0){L.set(...e.perch).applyMatrix4(t.matrixWorld);let me=wr(_.ride);M.position.lerp(L,me),M.position.y+=1.6*In(me*ws),_.h=0}let C=null,ee=9;if(Ve&&!ce)for(let me of o){if(me.gone||me.fly>=0||!c(me)||me.kind==="high")continue;let Ee=ru(a(me)-fe,me.o-_.o);Ee<ee&&(a(me)-fe)*e.f>-.5&&(ee=Ee,C=me)}let Ie=.5*In(Le*.9)*ai(0,In(Le*.31)),ge=0;if(C){L.set(l(C)-Je,0,fe-a(C));let me=Vl(-L.x,-L.z)-_.yaw;Ie=Vl(In(me),ir(me)),ge=C.kind==="loon"?.35:0}Ve||(Ie=-.75+.2*In(Le*.7),ge=.05);let Ne=T.step(re,Le,{fly:_.fly,speed:it,up:_.h,rise:_.vh,swim:_.swim,want:_.eat>0?.72:C&&ee<(_.chew>0?2.4:4)?.5:_.chew>0?.3*Oi(In(_.chew*15)):0,look:[Ie,ge],glad:xt,steer:ki($e/9,-1,1)*e.f,eating:_.eat>0||!!C&&ee<2.3});Ne&&Ve&&(Ne==="flap"?f.flap():f.patter(_.foot=!_.foot));let Ue=ai(0,_.h);s.visible=_.swim<.4&&_.ride<.3,s.position.set(Je+ne*Ue,.056,-fe+le*Ue),s.rotation.y=_.yaw,s.scale.setScalar(ki(1-Ue*.1,.6,1))}let ne=0,le=0;_.light=re=>{ne=-re[0]*.6,le=-re[2]*.6};let Ce=[5.3,-.5],j=[4.6,3.9];function qe(){T.cap.visible=!1;let re=P[0];T.cap.getWorldPosition(re.m.position),Object.assign(re,{t:0,k:.74}),re.v.set(_.side*2.4,5.5,-e.speed*e.f*.9),re.r.set(5,2,-4),re.m.rotation.set(0,0,0),re.m.visible=!0}function je(re,Le){if(re.t>2.4){re.m.visible=!1;return}re.t+=Le,re.v.y-=15*Le,re.m.position.addScaledVector(re.v,Le),re.m.position.y<.1&&re.v.y<0&&(re.m.position.y=.1,re.v.set(re.v.x*.6,-re.v.y*.4,re.v.z*.55),re.r.multiplyScalar(.5)),re.m.rotation.x+=re.r.x*Le,re.m.rotation.y+=re.r.y*Le,re.m.rotation.z+=re.r.z*Le,re.m.scale.setScalar(re.k*ki((2.4-re.t)*2.5,.001,1))}function et(re,Le,$e){let Pe=_.hatch;_.hatch+=re;let de=_.hatch,fe=1.12,Ve=e.speed*e.f;_.run+=(Ve+ki(5.5-$e,-3,3)*e.f)*re;let _e=e.s+_.run-e.run,ce=m(_e)+_.o,De=de<0?40*de*de:0,Je=de>0&&de<.3?.7*In(de/.3*ws):0;Pe<0&&de>=0&&(f.thud(),A.puffs(z.set(ce,0,-_e),5)),_.roll=(_.roll||0)-Ve*re/.9;let B=de>.35?.22*In(de*38):0;R.visible=!0,R.scale.setScalar(fe),R.rotation.set(0,h(_e)*-1,B);let it=.8*fe;if(R.rotation.x=de<1?_.roll%(2*ws):0,R.position.set(ce,De+Je+it-it*ir(R.rotation.x),-_e-it*In(R.rotation.x)),M.visible=!1,s.visible=de>-.1,s.position.set(ce,.056,-_e),s.scale.setScalar(.72),s.rotation.y=0,de>1.25){R.visible=!1,_.hatch=-1,_.idle=_.player?0:99,_.vs=Ve,_.happy=1.2,_.vh=7.4,_.h=.1,_.air=.001,_.long=.87,_.kind=0,_.yaw=h(_e)*-1;let xt=P[1];xt.m.position.set(ce,.2,-_e),Object.assign(xt,{t:0,k:fe}),xt.v.set(-_.side*1.6,3.2,-Ve*.7),xt.r.set(-3,1,3),xt.m.rotation.set(0,0,0),xt.m.visible=!0,T.cap.visible=!0,_.capT=0,f.crack(),f.squeak(0),A.burst(z.set(ce,1.2,-_e),12,5),A.count("hatch")}}function Ht(re,Le){_.leapt||(_.leapt={t:0,o:_.o,run:_.run});let $e=_.leapt,Pe=$e.t;$e.t+=re;let de=ki(($e.t-.05)/.85,0,1);if(Pe||f.squeak(2),de>=1){M.visible=s.visible=!1;return}let fe=Fr($e.run,v-.1,wr(de)),Ve=Fr($e.o,0,wr(de));_.run=fe,_.o=Ve;let _e=e.s+fe-e.run;_.h=0;let ce=de<.55?(e.high+4.6)*In(de/.55*ws/2):Fr(e.high+4.6,e.high+.4,((de-.55)/.45)**2);M.position.set(m(_e)+Ve,ce,-_e),M.rotation.set(0,Vl(-(0-$e.o),ai(.5,v-$e.run)),0),D.rotation.x=-2*ws*wr((de-.15)/.7),D.position.set(0,.95*(1-ir(D.rotation.x)),-.95*In(D.rotation.x)),s.visible=!1,T.step(re,Le,{speed:0,up:2,rise:2,want:.6})}return _}var Gh=[287,252];function d_(n){let[e,t]=Gh,i=new No,s=new es(17,e/t,10,80),r={uHeave:[0,0,0,0],uHills:[0,0]};return function({things:l,hide:a=[],list:c,set:g,turn:m=.86}){let h=Math.min(4,c.length),x=Math.ceil(c.length/h),w=new ms(e*h,t*x,{samples:4,minFilter:gi,magFilter:gi});n.properties.get(w).__useRenderToTexture=!1;let A=l.map(K=>[K,K.parent,K.position.clone(),K.quaternion.clone(),K.visible]),f=a.map(K=>[K,K.visible]),d={};for(let K in r)d[K]=Mt[K].value.clone(),Mt[K].value.set(...r[K]);let y=Mt.uSunDir.value.clone(),b=Mt.uMist.value,v=Mt.uStorm.value,T=Mt.uSnow.value;Mt.uSunDir.value.copy(fl),Mt.uMist.value=Mt.uStorm.value=Mt.uSnow.value=0;for(let K of l)i.add(K),K.position.set(0,0,0),K.rotation.set(0,0,0),K.visible=!0;for(let K of a)K.visible=!1;let S=Math.PI+m,p=.26,M=new ue(-Math.sin(S)*Math.cos(p),Math.sin(p),Math.cos(S)*Math.cos(p)),D=new ue(0,1,0).cross(M).normalize(),R=M.clone().cross(D),P=[9,-9,9,-9],z=new Cr,L=new ue;i.updateMatrixWorld(!0),i.traverseVisible(K=>{if(!(!K.isMesh||K.material.uniforms.uP)){K.geometry.boundingBox||K.geometry.computeBoundingBox(),z.copy(K.geometry.boundingBox);for(let q=0;q<8;q++){L.set(q&1?z.max.x:z.min.x,q&2?z.max.y:z.min.y,q&4?z.max.z:z.min.z).applyMatrix4(K.matrixWorld);let G=L.dot(D),ne=L.dot(R);P[0]=Math.min(P[0],G),P[1]=Math.max(P[1],G),P[2]=Math.min(P[2],ne),P[3]=Math.max(P[3],ne)}}});let I=Math.max((P[1]-P[0])*t/e,P[3]-P[2])*1.06,O=I/2/Math.tan(8.5*Math.PI/180),H=D.clone().multiplyScalar((P[0]+P[1])/2).addScaledVector(R,(P[2]+P[3])/2);s.position.copy(H).addScaledVector(M,O),s.lookAt(H),s.near=O*.6,s.far=O*1.5,s.updateProjectionMatrix();let _=n.getClearColor(new Zn),$=n.getClearAlpha(),k=n.autoClear,F=n.getRenderTarget();n.setClearColor(0,0),n.autoClear=!1,w.scissorTest=!0,c.forEach((K,q)=>{g(K);let G=q%h*e,ne=Math.floor(q/h)*t;w.viewport.set(G,ne,e,t),w.scissor.set(G,ne,e,t),n.setRenderTarget(w),n.clear(),n.render(i,s)}),n.setRenderTarget(F),n.setClearColor(_,$),n.autoClear=k;for(let[K,q,G,ne,le]of A)q.add(K),K.position.copy(G),K.quaternion.copy(ne),K.visible=le;for(let[K,q]of f)K.visible=q;for(let K in d)Mt[K].value.copy(d[K]);Mt.uSunDir.value.copy(y),Mt.uMist.value=b,Mt.uStorm.value=v,Mt.uSnow.value=T;let J=new Uint8Array(e*h*t*x*4);return n.readRenderTargetPixelsAsync(w,0,0,e*h,t*x,J).then(()=>(w.dispose(),c.map((K,q)=>{let G=document.createElement("canvas");G.width=e,G.height=t;let ne=G.getContext("2d"),le=ne.createImageData(e,t),Ce=q%h*e,j=Math.floor(q/h)*t,qe=le.data;for(let je=0;je<t;je++)for(let et=0;et<e;et++){let Ht=((j+t-1-je)*e*h+Ce+et)*4,re=(je*e+et)*4,Le=J[Ht+3];if(!Le)continue;let $e=255/Le;qe[re]=J[Ht]*$e,qe[re+1]=J[Ht+1]*$e,qe[re+2]=J[Ht+2]*$e,qe[re+3]=Le}return ne.putImageData(le,0,0),G})))}}var sT=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],Wl=(n,e)=>{let t=String(e);n.dataset.n!==t&&(n.dataset.n=t,n.setAttribute("aria-label",t),n.setAttribute("role","img"),n.replaceChildren(...[...t].map(i=>{let s=document.createElement("i"),r=sT[i];return s.className="digit",s.style.backgroundPosition=`${i*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var hs=n=>document.getElementById(n),{sin:Ss,cos:Q0,PI:Gl,min:ep,max:p_,exp:g_,abs:m_}=Math,p1=(n,e)=>1-g_(-n*e),tp=["hat","hair","top","legs"],rT={hat:Qs,hair:kc,top:Sl,legs:zc};function x_({kit:n,near:e,blob:t,ute:i,ride:s,pose:r,recolour:o,photos:l,portrait:a,shadow:c,toys:g,onDone:m,onCoins:h,worn:x}){let w=new No,A=new es(17,16/9,1,200),f=hs("builder"),d=new vt(new bi(2,2),new Wi({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:Mt.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));d.renderOrder=-10,d.frustumCulled=!1,w.add(d);let y=_t({lump:.4,freq:.7,round:!0}),b=bh(e,y),v=new vt(n.get("stand"),_t({lump:.4,freq:.4,round:!0}));w.add(b.root,v);let T=new bi(1,1);T.rotateX(-Gl/2);let S=new vt(T,jn(t,.8));S.position.y=.012,S.renderOrder=-4,v.renderOrder=-8,w.add(S);let p=new Du(3.7,40);p.rotateX(-Gl/2);let M=new vt(p,jn(null,.8));M.renderOrder=-4,w.add(M);let D=()=>{let{map:de,half:fe,cell:[Ve,_e,ce,De]}=c(),Je=p.attributes.position,B=I.zoom;M.material.uniforms.map.value=de;for(let it=0;it<Je.count;it++)p.attributes.uv.setXY(it,Ve+ce*(Je.getX(it)*B/fe+1)/2,_e+De*(Je.getZ(it)*B/fe+1)/2);p.attributes.uv.needsUpdate=!0},R=new ue(0,-1,0),P=new ue,z=new Jn,L=new ue,I={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,paint:"teal",turn:0,box:!1,back:!1,zoom:1,shot:""},O=(de,fe)=>{let Ve=document.createElement("div");Ve.innerHTML=de;let _e=Ve.firstElementChild;return fe.appendChild(_e),_e},H=tp.flatMap((de,fe)=>[-1,1].map(Ve=>{let _e=O(`<button class="arr r${fe} ${Ve<0?"l":""}" aria-label="${Ve<0?"previous":"next"} ${de}"><img src="${f.dataset.arrow}" alt=""></button>`,f);return _e.onclick=()=>Ht(de,Ve),_e}));tp.forEach((de,fe)=>{let Ve=O(`<img class="what r${fe}" src="${f.dataset[de]}" alt="">`,f);Ve.onclick=()=>Ht(de,1)});let _=Array.from({length:12},(de,fe)=>{let Ve=O(`<button class="tile"><i></i><canvas width="${Gh[0]}" height="${Gh[1]}"></canvas><span></span></button>`,hs("shelf"));return Ve.onclick=()=>Le(fe),Ve}),k=["skin","tint","dye"].map(de=>{let fe=hs("pot-"+de);return fe.onclick=()=>$e(de),fe}).map(de=>{let fe=de.querySelector("canvas"),Ve=fe.getContext("2d"),_e=new Image,ce="#fff",De=()=>{if(!_e.naturalWidth)return;let[Je,B]=[fe.width,fe.height];Ve.globalCompositeOperation="source-over",Ve.clearRect(0,0,Je,B),Ve.drawImage(_e,0,0,Je,B),Ve.globalCompositeOperation="multiply",Ve.fillStyle=ce,Ve.fillRect(0,0,Je,B),Ve.globalCompositeOperation="destination-in",Ve.drawImage(_e,0,0,Je,B)};return _e.onload=De,_e.src=fe.dataset.pot,Je=>{Je!==ce&&(ce=Je,De())}}),F=[0,1,2].map(de=>{let fe=hs("who"+de);return fe.onclick=()=>{I.who!==de&&(le(),j(de),Nr())},fe});hs("done").onclick=()=>{le(),Ce(),m()},hs("buy").onclick=Pe,hs("tabpaint").onclick=()=>J(!1),hs("tabtoys").onclick=()=>J(!0);let J=de=>{I.box!==de&&(le(),I.box=de,I.back=!1,Nr(),je())},K=de=>!de.price||pt.owned.includes(de.id),q=de=>Vc.find(fe=>fe.id===de&&!K(fe)),G=()=>{let{id:de,like:fe}=s().c;return de==="ute"?Ws:[{id:zl},...Ws.filter(Ve=>Ve.id!==fe)]},ne=()=>I.who===2?Ws.find(de=>de.id===I.paint&&!K(de)):I.look&&["hat","top","legs"].map(de=>q(I.look[de])).find(Boolean);function le(){if(I.who===2){let{id:de}=s();ne()&&(I.paint=Wc(de)),wv(de,I.paint),o(I.paint)}else if(I.look){for(let de of["hat","top","legs"])q(I.look[de])&&(I.look[de]=I.before[de]);pt.looks[I.who]=I.look}}let Ce=()=>Al();function j(de){I.who=de,I.paint=Wc(s().id),I.back=!1,de<2?(I.look={...pt.looks[de]},I.before={...I.look},b.wear(I.look)):(I.look=null,o(I.paint)),b.root.visible=de<2,i.visible=de===2,I.pop=0,f.classList.toggle("car",de===2),F.forEach((fe,Ve)=>fe.classList.toggle("on",Ve===de)),je()}let qe=()=>{let{id:de}=s();if(de==="ute"||I.shot===de)return;I.shot=de;let fe=G().map(Ve=>Ve.id);_.forEach(Ve=>Ve.children[1].getContext("2d").clearRect(0,0,...Gh)),l(fe).then(Ve=>{I.shot===de&&Ve.forEach((_e,ce)=>_[ce].children[1].getContext("2d").drawImage(_e,0,0))},()=>{I.shot=""})};function je(){let de=I.who===2&&!I.box&&s().id!=="ute",fe=I.who===2?G():Vc,Ve=ne(),_e=I.who===2&&I.box;if(hs("tabpaint").classList.toggle("on",!I.box),hs("tabtoys").classList.toggle("on",I.box),a(hs("who2").lastChild,s().id,I.who===2?I.paint:void 0),de&&qe(),_.forEach((ce,De)=>{if(ce.classList.toggle("snap",de),ce.classList.toggle("toy",_e),ce.classList.toggle("shut",_e&&!pt.won.includes(xr[De].id)),_e){let{id:xt}=xr[De],yt=pt.won.includes(xt),ye=yt?De:12;ce.firstChild.style.backgroundPosition=`${ye%7*100/6}% ${Math.floor(ye/7)*100}%, center`,ce.classList.toggle("on",yt&&x().includes(xt)),ce.lastChild.textContent="",delete ce.lastChild.dataset.n,ce.setAttribute("aria-label",yt?xt:"a present still to win");return}let Je=fe[De],B=De+(I.who===2?12:0),it=I.who===2?I.paint===Je.id:tp.every(xt=>xt==="hair"||I.look[xt]===Je.wear[xt]);ce.firstChild.style.backgroundPosition=de?"":`${B%6*20}% ${Math.floor(B/6)*100/3}%`,ce.classList.toggle("on",it),K(Je)?(ce.lastChild.textContent="",delete ce.lastChild.dataset.n):Wl(ce.lastChild,Je.price),ce.setAttribute("aria-label",Je.id)}),I.look){let ce=Sl[I.look.top],De=Js[Object.keys(ce.dye)[0]];[Hc[I.look.skin],wl[I.look.tint],Ml[I.look.dye]||De].forEach((Je,B)=>k[B](Je))}hs("buy").style.display=Ve?"":"none",Ve&&(Wl(hs("cost2"),Ve.price),hs("buy").classList.toggle("poor",pt.coins<Ve.price)),Wl(hs("jar"),pt.coins),hs("heap2").style.transform=`translateY(${(100-96*ep(1,pt.coins/Tl)**.9).toFixed(1)}%)`}let et=()=>{I.look?b.wear(I.look):o(I.paint),I.pop=0,je()};function Ht(de,fe){{let Ve=Object.keys(rT[de]).filter(ce=>!q(ce)),_e=Ve.indexOf(I.look[de]);I.look[de]=Ve[(_e+fe+Ve.length)%Ve.length]}I.air=de==="hair"?4:0,Yo(),et()}let re=["dog","flag","balloons","pinwheel","rockets","flowers"];function Le(de){if(I.who===2&&I.box){let{id:fe}=xr[de];if(!pt.won.includes(fe)){os();let _e=_[de];_e.classList.remove("no"),_e.offsetWidth,_e.classList.add("no");return}let Ve=x().indexOf(fe);for(let _e of new Set([pt.toys,x()])){let ce=_e.indexOf(fe);Ve<0&&ce<0?_e.push(fe):Ve>=0&&ce>=0&&_e.splice(ce,1)}g.show(x()),I.back=re.includes(fe),Ve<0?(g.pop(fe),xs()):Yo(),Al(),I.pop=0,je();return}if(I.who===2){let fe=G()[de];if(I.paint===fe.id&&!K(fe))return Pe();I.paint=fe.id}else{let fe=Vc[de];if(!K(fe)&&tp.every(Ve=>Ve==="hair"||I.look[Ve]===fe.wear[Ve]))return Pe();Object.assign(I.look,fe.wear,{dye:de?0:I.look.dye})}I.air=0,Rl(),et()}function $e(de){let fe={skin:Hc,tint:wl,dye:Ml}[de].length;I.air=de==="tint"?4:0,de==="tint"&&I.look.hair==="bald"?I.look.hair="short":I.look[de]=(I.look[de]+1)%fe,Rl(),et()}function Pe(){let de=ne();if(!de)return;let fe=Ve=>{Ve.classList.remove("no"),Ve.offsetWidth,Ve.classList.add("no")};if(pt.coins<de.price){go(),fe(hs("buy")),fe(hs("jar").parentNode);return}pt.coins-=de.price,pt.owned.push(de.id),h(),Ch(ep(8,de.price)),mo(),I.party=2.2,I.pop=0,le(),Al(),je()}return{S:I,scene:w,camera:A,redress(){I.look&&b.wear(I.look)},open(de=0){I.on=!0,de===2&&(I.box=!1),I.zoom=s().c.zoom||1,D(),I.t=0,I.air=I.up=0,I.home=i.parent,w.add(i),i.matrixAutoUpdate=!0,i.position.set(0,0,0),i.rotation.set(0,0,0),i.scale.set(1,1,1);for(let fe of i.children)fe.position.z=0,fe.rotation.x=0;document.body.classList.add("build"),j(de)},close(){I.on=!1,I.home.add(i),i.visible=!0,document.body.classList.remove("build")},step(de){I.t+=de,I.pop+=de,I.party=p_(0,I.party-de);let fe=I.t,Ve=I.who===2,_e=innerHeight,ce=ep(_e/100,innerWidth/178),De=Ve?I.zoom:1,Je=Ve?8.4*De:3.3,B=Ve?28.7*De:11.3;Mt.uTime.value=fe;let it=I.pop<.55?Ss(I.pop/.55*Gl):0,xt=I.pop<.9?.1*Ss(I.pop*16)*g_(-I.pop*4):0;if(Ve)i.position.y=.22*it+(I.party>0?.2*m_(Ss(fe*9)):0),i.scale.set(1-xt*.3,1+xt*.7,1-xt*.3),I.turn+=((I.back?1.75:0)-I.turn)*p1(3.5,de),r(de,fe,I.party>0),g.step(de,fe,3,0,.6*Ss(fe*.8));else{let ge=ep(1,I.pop/.75),Ne=(1-(1-ge)*(1-ge))*Gl*2,Ue=I.party>0;b.root.rotation.y=Gl+.35+.42*Ss(fe*.6)+(I.pop<.75?Ne:0),b.root.position.y=.24*it+(Ue?.18*m_(Ss(fe*9)):0),b.root.scale.set(1-xt*.5,1+xt,1-xt*.5),b.head.rotation.set(0,.1*Ss(fe*.9),.05*Ss(fe*1.7)),b.legs.rotation.y=0,b.sway(fe,3+4*it),I.air=p_(0,I.air-de),I.up+=((I.air>0?1:0)-I.up)*p1(I.air>0?9:12,de),!I.air&&I.up<.02&&(I.up=0),b.air(I.up,fe),b.arms.forEach((me,Ee)=>{let ie=Ee?1:-1;Ue||I.pop<.5?P.set(ie*(.6+.2*Ss(fe*16)),1,.1):Ee&&fe%9<1.6?P.set(.7+.3*Ss(fe*9),1,-.15):P.set(ie*.62,-.8+.05*Ss(fe*2.2),-.05),z.setFromUnitVectors(R,P.normalize()),me.quaternion.slerp(z,p1(12,de))})}let yt=Ve?3.75*De:.86;v.scale.set(yt,Ve?1.6:1,yt),M.scale.set(De,1,De),S.scale.set(1.35,1,1.35),S.position.y=.014,S.visible=!Ve,M.visible=Ve,M.position.set(-Nn[0]*i.position.y*.6,.03,-Nn[2]*i.position.y*.6);let ye=Ve?Gl+.8+I.turn+(.55-.1*I.turn)*Ss(fe*.45):.35,ze=43.5/100*Je,Me=Ve?.3:.12,u=Q0(ye),U=Ve?Ss(ye):-Ss(ye),C=Ve?-Ss(ye):Ss(ye),ee=Q0(ye),Ie=Ve?1.75*De:1.3;A.aspect=innerWidth/_e,A.fov=2*Math.atan(Je/2*(_e/(100*ce))/B)*180/Gl,A.near=B*.7,A.far=B*1.5,A.updateProjectionMatrix(),d.material.uniforms.a.value=A.aspect,L.set(u*ze,Ie,U*ze),A.position.set(L.x+C*B*Q0(Me),Ie+Ss(Me)*B,L.z+ee*B*Q0(Me)),A.lookAt(L)}}}var{min:G4,max:oT,sin:qh,cos:y_,random:ta}=Math,aT=n=>n<0?0:n>1?1:n,np=n=>(n=aT(n),n*n*(3-2*n)),Fs=(...n)=>new ue(...n),v_={uSunC:Fs(.56,.52,.54),uSkyC:Fs(.46,.48,.58),uGndC:Fs(.36,.25,.22),uRimC:Fs(.34,.33,.42),uFogC:zo("#ad948f")},m1={uSunC:Fs(.5,.46,.45),uSkyC:Fs(.6,.59,.62),uGndC:Fs(.46,.39,.36),uRimC:Fs(.4,.38,.4),uFogC:zo("#dccdbb")},lT={uSunC:Fs(.88,.88,.92),uSkyC:Fs(.56,.62,.76),uGndC:Fs(.46,.5,.6),uRimC:Fs(.7,.76,.95),uFogC:zo("#e3e8ef")},__=Ps[0].light,cT=m1.uFogC,b_=40;function ou(n,e,t,i="vec3(0.055, 0.21, 0.44)",s="vec3(0.13, 0.36, 0.58)"){let r=qt(n),o=new zu;o.index=r.index,o.setAttribute("position",r.attributes.position),o.setAttribute("nrm",r.attributes.nrm),o.instanceCount=e;let l=new Float32Array(e*4),a=11;for(let g=0;g<l.length;g++)a=a*16807%2147483647,l[g]=g%4===3?((g-3)/4+.5)/e:a/2147483647;o.setAttribute("seed",new nl(l,4));let c=new vt(o,new Wi({uniforms:{uTime:Mt.uTime,uL:Mt.uL,uSunC:Mt.uSunC,uSkyC:Mt.uSkyC,uGndC:Mt.uGndC,uFogC:Mt.uFogC,uDent:Mt.uDent,uBend:Mt.uBend,uHeave:Mt.uHeave,uHills:Mt.uHills,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${p0}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${b_}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(${i}, ${s}, shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return c.frustumCulled=!1,c.visible=!1,c}function w_({scene:n,M:e,world:t,camera:i}){let s=(q,G,ne,le)=>`float big = fract(seed.x * 53.0); vec2 q = ${q===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${q}.0 - cameraPosition.x, ${q}.0) - ${q/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${G}.0 - uTime * (14.0 + 5.0 * big), ${G}.0);
    float k = smoothstep(${ne}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${le}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y, q.y) + p * k;`,r=ou(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=ou(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),l=ou(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${b_}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),a=(q,G,ne)=>`float big = fract(seed.x * 53.0); vec2 q = ${q===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${q}.0 - cameraPosition.x, ${q}.0) - ${q/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float high = ${q===40?"15.0":"30.0"}, y = mod(seed.y * high - uTime * (1.7 + 1.1 * big), high), a = uTime * (0.7 + 0.5 * big) + seed.y * 40.0;
    float k = smoothstep(${G}, distance(q, cameraPosition.xz)) * (0.7 + 0.6 * big) * ${ne}; vec3 p = position * vec3(0.17, 0.15, 0.17); mat2 spin = turn(a * 0.8), tip = turn(seed.x * 30.0 + a * 0.5); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + 0.7 * sin(a), y, q.y + 0.6 * cos(a * 0.8)) + p * k;`,c=new Nu(.55).attributes.position,g={n:c.count,pos:c.array,nrm:Int8Array.from({length:c.count*4},(q,G)=>G%4===3?127:c.array[(G>>2)*3+G%4]*254),col:new Uint8Array(c.count*4).fill(255),idx:Uint16Array.from({length:c.count},(q,G)=>G)},m=["vec3(0.74, 0.80, 0.92)","vec3(0.94, 0.96, 1.0)"],h=[ou(e.crumbFar,200,a(40,"2.0, 5.0","1.0"),...m),ou(g,420,a(120,"28.0, 40.0","1.2"),...m)],x=ou(e.jungleLeafDot,34,"vec2 q = around(vec2(seed.x * 40.0 + uTime * (4.5 + 3.0 * seed.y), seed.z * 40.0 + uTime * 2.2)); float a = uTime * (2.4 + 2.0 * seed.y) + seed.x * 40.0, y = 0.5 + 3.6 * seed.y + 0.7 * sin(a * 0.6); vec3 p = position * (0.17 + 0.10 * fract(seed.x * 31.0)) * smoothstep(3.0, 7.0, distance(q, cameraPosition.xz)); mat2 spin = turn(a), tip = turn(a * 0.7 + seed.z * 9.0); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x, y, q.y) + p;","vec3(0.90, 0.28, 0.46)","vec3(1.0, 0.80, 0.36)"),w=new At,A=_t({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),f=[],d=7,y=()=>(d=d*16807%2147483647)/2147483647;for(let[q,G,ne,le]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let Ce=-1.75+y()*.1;Ce<1.75;Ce+=le*(.85+.3*y())){let j=q+y()*14,qe=G+(y()-.5)*5;f.push({m:e[y()<.5?"cloud1Far":"cloud2Far"],x:qh(Ce)*j,y:qe,z:-y_(Ce)*j,s:ne*(.85+.4*y()),r:-Ce+(y()-.5)*.5,tint:.8+y()*.2})}let b=new vt(qt(Ci(f)),A);b.frustumCulled=!1;let v={uDown:{value:0}},T=["bolt1","bolt2"].map(q=>new vt(qt(e[q]),new Wi({uniforms:v,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),S=[r,o,l],p=new At;p.add(...T),p.visible=!1,w.add(b,p),w.visible=!1,n.add(...S,...h,x,w);for(let q of[...h,x])q.renderOrder=8;for(let q of T)q.frustumCulled=!1;T.forEach(q=>{q.renderOrder=-8.4}),b.renderOrder=-8.3,l.renderOrder=-2,r.renderOrder=o.renderOrder=8;let M=12,D=6,R=_t({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),P=new qi(qt(e.cloud1Far),R,M);P.frustumCulled=!1,P.visible=!1,n.add(P);let z=new An,L=Fs(),I=Fs(),O=new Jn,H=Fs(0,1,0),_=(q,G)=>{let ne=qh(q*127.1+G*311.7)*43758.5;return ne-Math.floor(ne)},$=q=>{let G=Math.floor(-i.position.z/D)-1;for(let ne=0;ne<M;ne++){let le=G+ne,Ce=(le%80+80)%80,j=le%2?1:-1,qe=le*D,je=j*(11+9*_(Ce,1))+1.8*qh(q*.16+Ce),et=.22+.13*_(Ce,2);P.setMatrixAt(ne,z.compose(L.set(mn(qe)+je,et*3.1+.2*qh(q*.3+Ce*2)+jm(mn(qe)+je,-qe,i.position),-qe),O.setFromAxisAngle(H,_(Ce,3)*6.28),I.set(et*1.15,et*1.45,et*1.5)))}P.instanceMatrix.needsUpdate=!0},k=Fs(),F={kind:"sun",cloud:0,wet:0,mist:0,snow:0,wind:0,place:0,next:0,flash:9,boom:0},J=(q,G,ne,le=0)=>{for(let qe in v_)Mt[qe].value.lerpVectors(__[qe],v_[qe],q),le&&Mt[qe].value.lerp(m1[qe],le),F.snow&&Mt[qe].value.lerp(lT[qe],F.snow);Mt.uMist.value=le,Mt.uSkyC.value.addScalar(G*.3),Mt.uSunC.value.addScalar(G*.16),Mt.uStorm.value=q,Mt.uFlash.value=G,Mt.uShade.value=(1-.55*q)*(1-.45*le),Mt.uWet.value=ne,A.uniforms.uGlow.value=.03+.22*G;let Ce=1-.3*ne;t.ground.uniforms.uTint.value.set(Ce,Ce*.99,1-.24*ne);let j=1-.5*q;t.clouds.uniforms.uTint.value.set(j,j,j*1.04)},K=q=>{F.kind=q,F.mist=q==="fog"?1:0,F.wet=q==="rain"||q==="storm"?1:0,F.cloud=F.wet?q==="storm"?1:.78:0,F.snow=q==="snow"?1:0,F.wind=q==="wind"?1:0,Mt.uSnow.value=F.snow,Mt.uSky.value=F.snow&&Ps[F.place].snow||Ps[F.place].sky,t.snowy(F.snow>0),F.next=3,F.flash=9,F.boom=0,t.rainy(F.wet>0),t.foggy(F.mist>0)};return{S:F,plan(q){if(!q)return K("sun");let G=j=>pt[j]>0?(pt[j]--,!1):!0,ne=G("dry"),le=G("mist");F.place===3&&G("snow")?(pt.snow=bv(),K("snow")):le?(pt.mist=vg(),K("fog")):ne?(pt.dry=ta()<.5?4:5,K(ta()<.55?"rain":"storm")):F.place===3&&ta()<.22?K("wind"):K("sun"),po()},go(q){F.place=q,__=Ps[q].light,m1.uFogC=Ps[q].mist||cT,Mt.uSky.value=Ps[q].sky},force:K,clear(){let q=F.snow;F.snow=0,J(0,0,0),F.snow=q,qc(0)},step(q){if(F.flash+=q,F.kind==="storm"&&(F.next-=q)<=0){F.next=8+ta()*7,F.flash=0,F.boom=.9+ta()*.9,i.getWorldDirection(k);let j=Math.atan2(k.x,-k.z)+(ta()-.5)*.75,qe=36,je=176,et=qe*(1.15+ta()*.3),Ht=ta()<.5;p.position.set(qh(j)*je,-.075*je,-y_(j)*je),p.rotation.y=-j,p.scale.set(ta()<.5?-et:et,qe+.075*je-1,et),T.forEach((re,Le)=>{re.visible=Le===0===Ht})}F.boom>0&&(F.boom-=q)<=0&&wg(.9);let G=F.flash,ne=G<.12?np(G/.12):Math.exp(-(G-.12)*4.2);v.uDown.value=np(G/.13)*(G<.5?1.1:oT(0,1.1*(1-np((G-.5)/.3)))),J(np(F.cloud),G<2?ne:0,F.wet,F.mist),P.visible=F.mist>0,F.mist&&$(Mt.uTime.value);let le=F.wet>0,Ce=F.kind==="storm"?1:le?.7:0;for(let j of S)j.visible=le,j.material.uniforms.uRain.value=Ce;qc(Ce);for(let j of h)j.visible=F.snow>0;x.visible=F.wind>0,w.visible=le,le&&w.position.set(i.position.x,0,i.position.z),p.visible=G<1.6},get wet(){return F.wet},get slip(){return F.wet||F.snow*.6},showAll(q){for(let G of[...S,...h,x,P,w,p,...T])G.visible=q}}}var S_=[.36,.15,.27],Yt=n=>document.getElementById(n),M_=n=>window.ASSETS&&window.ASSETS[n]||`${n}?v=${34}`,{min:yi,max:Dn,abs:Jt,sin:Kt,cos:Ms,exp:Yl,atan2:ql,floor:Sr,PI:Si,hypot:Xl,random:xi}=Math,Un=(n,e,t)=>n<e?e:n>t?t:n,zn=(n,e,t)=>n+(e-n)*t,Es=(n,e)=>1-Yl(-n*e),sr=(n=0,e=0,t=0)=>new ue(n,e,t),g1=n=>{Yt("problem").textContent||(Yt("problem").textContent=`problem: ${n} \xB7 v${34}`)};window.addEventListener("error",n=>g1(n.message));window.addEventListener("unhandledrejection",n=>g1(n.reason&&n.reason.message||n.reason));async function uT(){let n=Yt("view"),e;try{e=new a0({canvas:n,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{Yt("loading").classList.add("no"),Yt("stats").textContent=`no 3D \xB7 v${34} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=el,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new No,i=new es(46,16/9,.5,700);Mt.uTex.value=Hy(),Mt.uDent.value=Vy(),Mt.uBend.value=Km;let s=async E=>{if(window.ASSETS){if(!window.ASSETS[E])throw new Error(E);return Uint8Array.from(atob(window.ASSETS[E].split(",")[1]),W=>W.charCodeAt(0)).buffer}for(let W=1;;W++){let Y=new AbortController,be=0,xe=()=>{clearTimeout(be),be=setTimeout(()=>Y.abort(),3e4)};try{xe();let ve=await fetch(M_(E),{signal:Y.signal});if(!ve.ok)throw new Error(ve.status);let lt=ve.body.getReader(),Xe=[];for(;;){let{done:ht,value:Bt}=await lt.read();if(ht)break;xe(),Xe.push(Bt)}return await new Blob(Xe).arrayBuffer()}catch(ve){if(W===3)throw new Error(`${E} didn't arrive (${ve.message})`)}finally{clearTimeout(be)}await new Promise(ve=>{setTimeout(ve,W*1e3)})}},r=async E=>ah(await s(E)),o=async E=>{let W=URL.createObjectURL(new Blob([await s(E)],{type:"image/png"}));try{return await new Ou().loadAsync(W)}catch{throw new Error(`${E} can't be read`)}finally{URL.revokeObjectURL(W)}},[l,a,c,g,m,h,x,w,A]=await Promise.all([r("models.bin"),r("garden.bin"),r("jungle.bin"),r("farm.bin"),o("shadows.png"),o("shadows2.png"),o("shadows3.png"),o("shadows4.png"),o("shadows5.png")]),f={...l,...a,...c,...g},d={};for(let E of["coin","coinFar","puff","loon"])d[E]=qt(f[E]);let y=yg(f);for(let E of El)d[E]=y.get(E);let b=[Qy(t,f,m),lv(t,f,x),hv(t,f,w),gv(t,f,A)],v=b[0];t.onBeforeRender=(E,W,Y)=>{var be;return(be=v.focus)==null?void 0:be.call(v,Y)},t.add(Xy());let T=w_({scene:t,M:f,camera:i,world:{get ground(){return v.ground},get clouds(){return v.clouds},rainy:E=>v.rainy(E),foggy:E=>v.foggy(E),snowy:E=>{v.snowy&&v.snowy(E)}}}),S=_t({lump:.45,freq:.36,round:!0}),p=_t({lump:.4,freq:.7,round:!0}),M=new At;M.name="ute",t.add(M);let D=yv(y,f),R=vv();R.set(pt.ute);let P=[["panels","front"],["tray","back"]].map((E,W)=>{let Y=new At,be=new At;return be.add(new vt(D[E[0]],R.mats[W]),new vt(D[E[1]],S)),Y.add(be),M.add(Y),{g:Y,shell:be}}),z=P[1].shell,L=u0.map(([E,W,Y],be)=>{let xe=new At,ve=new vt(y.get("wheel"),p);return xe.position.set(E,W,Y),xe.add(ve),P[be<2?0:1].g.add(xe),{hub:xe,w:ve,x:E,y:W,z:Y,up:0}}),I={y:0,pitch:0,roll:0},O=(E,W,Y)=>{let be=0;for(let xe of[-.24,0,.24,Y])for(let ve of[-.11,.11])be=Dn(be,v.under.at(xe-W,E+ve-mn(xe-W))-(Jt(xe)===.24?.05:0));return be},H=[[-.8,-1.3],[.8,-1.3],[-.8,1.3],[.8,1.3]].map(([E,W])=>({x:E,y:0,z:W,up:0})),_=new An,$=new An,k=new Jn,F=new ue(0,1,0),J=E=>{if(M.matrixAutoUpdate=!E||!E.flat,M.matrixAutoUpdate)return;let{x:W,y:Y,z:be}=M.position,xe=E.flat,ve=1.1,lt=xe*(Is(W+ve,be)-Is(W-ve,be))/(2*ve),Xe=xe*(Is(W,be+ve)-Is(W,be-ve))/(2*ve);M.updateMatrix(),k.setFromUnitVectors(F,To.copy(F).lerp(E.lean,xe).normalize()),_.makeRotationFromQuaternion(k),M.matrix.setPosition(0,0,0).premultiply(_).premultiply($.set(1,0,0,0,-lt,1,-Xe,0,0,0,1,0,0,0,0,1)).setPosition(W,Y,be),M.matrixWorldNeedsUpdate=!0},K=(E,W,Y,be,xe)=>{let ve=De.wheels.length?De.wheels:H,lt=Ms(Y),Xe=Kt(Y),ht=u.speed*.045*(Ms(u.spin)<0?-1:1);for(let di of ve){let ar=be*O(E+di.x*lt+di.z*Xe,W-di.x*Xe+di.z*lt,ht);di.up+=(ar-di.up)*Es(ar>di.up?30:12,xe)}let Bt=0,$n=0,zi=0,Ei=0,ds=0,rn=0;for(let di of ve)Bt+=di.up/ve.length,$n+=di.z/ve.length,zi+=di.x*di.up,Ei+=di.x*di.x;for(let di of ve)ds+=(di.z-$n)*di.up,rn+=(di.z-$n)**2;let Hn=Ei?zi/Ei:0,or=ds/rn,qa=Bt-$n*or;if(I.y=qa,I.roll=.6*Hn,I.pitch=-.6*or,De.wheels.length)for(let di of ve)di.hub.position.y=di.y+Un(di.up-qa-.6*(Hn*di.x+or*di.z),-.14,.14)},q=null,G=!1,ne={get:(E,W)=>(G&&q?q:y).get(E,W)},le=bh(ne,p),{root:Ce,chest:j,head:qe,arms:je}=le;Ce.position.set(...co),z.add(Ce);let et=[.74,.7,.72],Ht=_t({lump:.4,freq:.7,round:!0,tint:et}),re=bh(y,Ht,{seated:!0}),Le=jv(y,f,[P[0].shell,z]),$e=l_(y);M.add($e.root);let Pe=s_({kit:y,M:f,ute:M,scene:t,fetchFile:s}),de={id:"ute",c:Ra("ute"),halves:P,wheels:L,mate:co,driver:[.44,.85,-.5],mateIn:z,driverIn:P[0].shell,coat:R,small:.82,dim:!0,front:2.8,back:2.8,perch:[0,1.42,-1.75],fleece:null},fe={id:"dino",c:Ra("dino"),halves:[],wheels:[],mate:Wh.mate,driver:Wh.driver,mateIn:$e.deck,driverIn:$e.deck,coat:$e.coat,small:1,dim:!1,front:3,back:3,perch:[0,3,1.6],fleece:null,head:$e.head,seatFor:E=>E==="head"?$e.head:$e.deck,surface:E=>E==="head"?f.dinoHead:fe.hide||=$e.hide(f)};fe.fleece=new vt(Y0(f,$e.hide(f),{low:1.5,n:60,size:1.35,keep:[Wh.mate,Wh.driver,[0,2.7,.3,1]]}),p),fe.fleece.frustumCulled=fe.fleece.visible=!1,$e.deck.add(fe.fleece);let Ve=E=>E==="dino"?Promise.resolve(fe):E==="ute"?Promise.resolve(de):Pe.load(E),_e=E=>E==="dino"?fe:Pe.made[E]||de,ce,De=de,Je=co,B=!1,it=()=>u.mode==="title"?pt.toys:u.toys,xt=()=>{},yt=E=>{let W=(Ws.find(Y=>Y.id===E)||Ws[0]).c;$e.colour([1,3,5].map(Y=>parseInt((E==="rainbow"?"#f07db0":W).slice(Y,Y+2),16)))},ye=(E=Wc(De.id))=>{De.coat.set(E),E===zl&&(E=pt.ute),R.set(E),yt(E===$e.coat.id?E==="yellow"?"red":"yellow":E)},ze=E=>{xt(),De.fleece&&(De.fleece.visible=!1),De=E,u.car=E.id,u.whole=E.c.cut===void 0,u.reach=[E.front+.6,E.back+.4],u.perch=E.perch,Le.fit(E),B=E!==de;let W=E.c,Y=E.dim??W.dim;P.forEach(be=>{be.g.visible=!B}),$e.root.visible=E===fe;for(let be in Pe.made)Pe.made[be].root.visible=Pe.made[be]===E;E.shadow&&Pe.dress(E),ye(),Je=E.mate,E.mateIn.add(Ce),E.driverIn.add(re.root),Ce.position.set(...Je),re.root.position.set(...E.driver),re.root.scale.setScalar(E.small??W.small),Ht.uniforms.uTint.value.set(...Y?et:[1,1,1]),re.open=!Y,re.astride(W.legs?W.legs:null),re.look&&re.wear(re.look)},Me=()=>u.place===3?Yr:Bs,u={stage:"go",run:20,hat:null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},toys:[],mode:"title",s:20,o:0,vo:0,skid:0,drift:0,place:0,nose:0,tilt:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,grab:0,party:0,view:0,time:0,camYaw:Ls(20),puffT:0,face:.5,fly:null,f:1,turn:0,spin:0,look:0,from0:0,swing:1,tapped:-9,whirl:0,quake:0,high:0,brace:!1,five:0,bump:0,asked:0,roam:0};ze(de);let U=E=>{if(E=E&&!!q,E!==G){G=E;for(let W of El)d[W]=ne.get(W);d.mine=E0(ne,pt.looks[0]),le.wear(pt.looks[0]),ce=void 0}},C=()=>{d.mine=E0(ne,pt.looks[0]),le.wear(pt.looks[0]),re.wear(pt.looks[1]),re.arms.forEach((E,W)=>{let Y=W?1:-1;E.quaternion.setFromUnitVectors(sr(0,-1,0),sr(-Y*.06,-.16,-1).normalize())}),ye(),Le.show(it()),ce=void 0};C();let ee=(()=>{let E=new bi(va.ute*2,va.ute*2,5,5);E.rotateX(-Si/2);let W=E.attributes.uv;for(let be=0;be<W.count;be++)W.setXY(be,W.getX(be)/4,.75+W.getY(be)/4);let Y=new vt(E,jn(m,.66));return Y.position.y=.055,Y.renderOrder=-3,Y.material.depthTest=!1,Y.frustumCulled=!1,t.add(Y),Y})(),[Ie,ge,Ne]=["ride","robot","baby"].map(E=>{let W=_a[E],Y=new bi(W*2,W*2,5,5),be=Object.keys(_a).indexOf(E),xe=Y.attributes.uv;Y.rotateX(-Si/2);for(let lt=0;lt<xe.count;lt++)xe.setXY(lt,(be%4+xe.getX(lt))/4,(1-Sr(be/4)+xe.getY(lt))/2);let ve=new vt(Y,jn(h,.66));return ve.position.y=.055,ve.renderOrder=-3,ve.material.depthTest=!1,ve.frustumCulled=!1,ve.visible=!1,t.add(ve),ve}),Ue=new vt(qt(f.woolly),p);Ue.visible=!1,Ue.t=9,P[0].shell.add(Ue),de.fleece=Ue;let me=new vt(y.get("gift"),p);me.visible=!1,M.add(me);let Ee=Vv(y,f,R,S,p),ie={k:0,to:0,left:0,wind:1,rate:1,show:-1,clicks:0,spin:0,dash:0,quake:0,five:0,fiveT:0,face:0,wiggle:0,up:!1};M.add(Ee.root),u.bot=ie,Object.defineProperty(u,"tall",{get:()=>De===fe||ie.k>.5});let at=new vt(y.get("key"),p);at.position.set(...W0),at.scale.setScalar(G0),at.visible=!1,z.add(at);let Z=new vt(at.geometry,p);Z.visible=!1,Z.frustumCulled=!1,t.add(Z);let We=E=>{if(E!==ie.up&&(ie.up=E,Ee.root.visible=E,P.forEach(W=>{W.g.visible=!E}),(E?Ee.torso:z).add(Ce),(E?Ee.torso:P[0].shell).add(re.root),Je=E?Ee.seat:co,Ce.position.set(...Je),re.root.position.set(.44,E?.32:.85,E?-.2:-.5),!E)){Le.show(it());for(let W of it())Le.pop(W)}};xt=()=>{ie.k=ie.to=ie.dash=ie.face=0,ie.show=-1,Z.visible=!1,We(!1)};for(let E of[M])E.traverse(W=>{W.frustumCulled=!1});let rt=14,ct=48,wt=56,bt=40,en=56,tt=(E,W,Y)=>{let be=new qi(E,W,Y);return be.frustumCulled=!1,be.instanceMatrix.setUsage(al),t.add(be),be},nn=tt(d.coin,_t({lump:.5,freq:.62,glow:.07}),ct),Ut=tt(d.coinFar,nn.material,ct),Et=_t({lump:.4,freq:.4,round:!0}),fn=["loon","loonFar"].flatMap(E=>[null,[150,104,214],[84,156,226]].map(W=>tt(y.get(E,W?{pink:W}:void 0),Et,6))),vn=tt(d.puff,_t({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),wt),jt=tt(qt(f.crumb),_t({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12}),bt),we=(()=>{let W=new Uint8Array(4096);for(let be=0;be<1024;be++){let xe=Xl(be%32-15.5,Sr(be/32)-15.5)/15.5;W[be*4]=255*Un(1-xe,0,1)**1.3*1,W[be*4+3]=255}let Y=new hr(W,32,32);return Y.magFilter=Y.minFilter=Ui,Y.needsUpdate=!0,Y})(),Ze=new bi(1,1);Ze.rotateX(-Si/2);let ke=tt(Ze,jn(we,.7),ct);ke.position.y=.07,ke.renderOrder=-3,ke.material.depthTest=!1;let Qe=tt(qt(f.crumb),_t({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),en),mt=[],Ct=[],Wt=[],Ft=[];for(let E=0;E<en;E++)Ft.push({t:9,life:1});for(let E=0;E<wt;E++)Ct.push({t:9,life:1});for(let E=0;E<bt;E++)Wt.push({t:9,life:1});u.hat=d.mine?"mine":null;let Lt={x:0,y:0,seen:!1},It={l:0,r:0},wn=E=>Object.assign(E,{fly:-1,big:1,drop:1,pay:-1,dur:0,wait:0,by:0,gone:!!E.extra}),Nt=E=>u.s+E.run-u.run,dn=E=>(E.lane?hl(E.run,E.lane):mn(Nt(E)))+E.o,an=E=>!E.lane||!gt.lane||E.lane===gt.lane,St=E=>(E.run-u.run)*u.f,Qn=E=>!E.low&&(E.kind==="high"||E.kind==="loon");function fi(){mt.length=0;for(let ve=0;ve<rt;ve++)mt.push(wn({extra:!0,i:ve,run:0,o:0,y:1.35}));if(u.mode==="title")return;let E=0,W=Je[1]+3.5,Y=(ve,lt,Xe,ht)=>mt.push(wn({i:mt.length,run:ve,o:lt,y:Xe,kind:ht,lane:E})),be=(ve,lt=ve)=>!ln.tight(ve,E)&&!ln.tight(lt,E)&&!Ol(u).some(Xe=>ve<Xe.at+13&&lt>Xe.at-13)&&!(u.place===3?Uc.filter(Xe=>!Xe.lane||Xe.lane===E):B0).some(Xe=>ve<Xe.at+8&&lt>Xe.at-8),xe=(ve,lt)=>ln.coinAt(ve)||3.4*Kt(lt*.95)+.9*Kt(lt*2.3);for(let[ve,lt,Xe]of u.place===3?[[0,34,208],[-1,214,1004],[1,214,1004],[0,1012,oi-26]]:[[0,34,oi-26]]){E=ve;for(let ht=lt,Bt=0,$n=0;ht<Xe;Bt++){if(!be(ht)){ht+=3,Bt--;continue}if(u.mode!=="collect"){if(De.bucket&&Bt%4===2&&!ln.busy(ht,E)&&be(ht,ht+6)){let ds=.6*xe(ht,Bt);[-.15,.15,-.15].forEach((rn,Hn)=>Y(ht+Hn*2.2,ds,4.35+rn,"high")),ht+=4.4+15;continue}Y(ht,xe(ht,Bt),1.35,"road"),ht+=17;continue}let zi="ccaccl"[$n%6],Ei=!ln.busy(ht,E)&&be(ht,ht+6);$n++,zi==="a"&&Ei?([-.2,.15,-.2].forEach((ds,rn)=>Y(ht+rn*2.7,.25*(rn-1),W+ds,"high")),ht+=5.4+14):zi==="l"&&Ei?(Y(ht,.3*Kt(Bt),W+1.15,"loon"),ht+=15):(Y(ht,(Bt%2?1:-1)*(3.3+2.9*Jt(Kt(Bt*1.7))),1.9+1.7*Jt(Kt(Bt*2.9+1)),"side"),ht+=13)}}Be.on&&Xn(0)}function Xn(E){for(let[W,Y,be]of u.place===3?[[0,30,200],[-1,262,940],[1,262,940],[0,1036,oi-30]]:[[0,30,oi-30]])for(let xe=Y,ve=0;xe<be;xe+=15,ve++){if(xe<E||ln.tight(xe,W)||ln.coinAt(xe)||Ol(u).some(Bt=>Jt(xe-Bt.at)<13)||(u.place===3?Uc.filter(Bt=>!Bt.lane||Bt.lane===W):B0).some(Bt=>Jt(xe-Bt.at)<10)||Jt(xe-Me())<8||u.place===3&&Jt(xe-Go)<14)continue;let lt=ve%2?1:-1,Xe=4.5+1.3*Jt(Kt(ve*1.9)),ht=(Bt,$n,zi,Ei)=>mt.push(wn({i:mt.length,run:Bt,o:$n,y:zi,kind:Ei,lane:W,baby:!0,low:Ei==="loon"}));ve%3===1?ht(xe,lt*Xe,3,"loon"):ve%3===2?(ht(xe,lt*(Xe-.4),1.15,"road"),ht(xe+2.4,lt*Xe,1.15,"road")):ht(xe,lt*Xe,1.15,"road")}}let _i=xi()<.5?1:-1;function Fn(E){let W=u.place===3;if(gt.on=W&&u.mode!=="title",gt.shift=u.run-u.s,Mt.uHills.value.set(W?gt.on?2:1:0,gt.shift),!gt.on){gt.m=gt.lane=0;return}let Y=Kn(u.run),be=gt.m*Y+u.o,xe=u.mode!=="collect";if(u.run<f0-14)gt.lane=0;else if(u.run>=f0&&u.run<1020&&(!gt.lane||xe&&u.run<f0+10&&be*gt.lane<-.5)){let lt=gt.lane;gt.lane=xe&&Jt(be)>.6?Math.sign(be):lt||u.plan.lane,lt||(_i=-gt.lane)}let ve=gt.m+Un(gt.lane-gt.m,-E/.6,E/.6);u.o-=(ve-gt.m)*Y,Be.o-=(ve-gt.m)*Kn(Be.run),gt.m=ve}function N(E){u.place=E,Xr(E),v=b[E],b.forEach(Y=>{Y.root.visible=Y===v}),T.go(E),Mt.uDusk.value.set(...Ps[E].dusk||S_),vn.material.uniforms.uTint.value.set(...Ps[E].dust);for(let Y of[ee,Ie,ge,Ne,ke])Y.material.depthTest=E===3;let W=document.documentElement.classList;b.forEach((Y,be)=>W.toggle("in"+be,be===E))}function se(E,W=!1){let{hat:Y,lost:be}=u,xe=W&&u.place<b.length-1;W&&(pt.place=xe?u.place+1:0,pt.found=Dn(pt.found,pt.place),po()),N(pt.place),u.paused=!1,u.mode=E,u.stage="go",document.body.className=E;let ve=E!=="title",lt=_e(pt.car);lt!==De&&ze(lt),xt(),Object.assign(ei,{t:0,k:0,cool:0,auto:0,due:0}),ie.wind=1,ie.dash=ie.quake=ie.think=0,u.gift&&(u.gift=null,me.visible=!1),Yt("prize").className="",Yt("counter").classList.remove("full"),pe(),xe||(u.toys=[...pt.toys]),Le.show(it()),Object.assign(u,{s:ve?0:20,run:ve?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,nose:0,tilt:0,f:1,turn:0,spin:0,look:0,tapped:-9,whirl:0,quake:0,bump:0,asked:0,roam:0,brace:!1,chestT:0,target:null,hat:d.mine?"mine":null,lost:!1,view:ve?1:0,speed:ve?2:8,tally:{},plan:{hat:xi()<.6?0:1,cut:xi()<.4?0:1,bee:Sr(xi()*3),grub:Sr(xi()*3),lane:_i},fly:null}),xe&&Object.assign(u,{hat:Y,lost:be}),W&&(Object.assign(u,{y:10.5,vy:-1,party:1.6}),Cg()),gt.m=gt.lane=0,Fn(0),u.camYaw=Ls(u.s),ve&&u.next?T.force(u.next):T.plan(ve),T.S.snow&&vn.material.uniforms.uTint.value.set(.86,.9,.98),ve&&(u.next=null,te());for(let Xe of[Ct,Wt,Ft])for(let ht of Xe)ht.t=9;ln&&ln.fresh(),Ye.price(0),Ge.t=-1,Ge.long=kt,ve||(Be.player=!1,rp=!1),Be.fresh(E==="both"||(ve?rp:st.on),W),Te(xe?u.count:0,!0),fi(),Eo.fresh(),Lt.x=0,Lt.seen=!1,Lt.steer=Tt!=="pad",dt=null,M.visible=!0}let Fe=(E,W,Y)=>{E.style.transform=`translateY(${(100-96*yi(1,W/Y)**.9).toFixed(1)}%)`},Re=E=>{pt.coins=Un(pt.coins+E,0,Tl),po(),Fe(Yt("heap2"),pt.coins,Tl)},Te=(E,W)=>{u.count=E,u.gift&&u.gift.t<1.3&&(E=wh),Wl(Yt("count"),E),Fe(Yt("heap"),E,wh);let Y=Yt("counter");Y.classList.remove("bump"),Y.offsetWidth,E&&!W&&Y.classList.add("bump")},Ye={under(E,W){let Y=u.s+E-u.run;return v.under.at(Y,W-mn(Y))},travel(){ot(()=>se(u.mode,!0),!0)},mateHead(E,W){qe.updateWorldMatrix(!0,!1),E.set(0,W?0:.3,0).applyMatrix4(qe.matrixWorld)},leap(E){Ge.t=0,Ge.got=!0,Ge.kind=0,Ge.long=Un(E+kt/2,kt,1.9),Il(),Ye.count("jump")},hang(E){Ge.t>=0&&(Ge.long=Dn(Ge.long,Ge.t+E+kt/2))},bump(){u.bump=14,u.speed=0,u.vy=3.4,u.y=Dn(u.y,.01),u.nose=.1,u.shock=.9,xs()},slow(E,W){u.slowV=E,u.slowT=W},hop(E){u.vy=E,u.y=Dn(u.y,.01)},party(E){u.party=E},count(E){u.tally[E]=(u.tally[E]||0)+1},price(E){Yt("price").style.display=E?"":"none",Wl(Yt("cost"),E)},spill(){let E=yi(5,u.count);if(!E){go();return}let W=0;Ye.mateHead(To);for(let Y of Pt(E))Object.assign(wn(Y),{gone:!1,run:u.run+14+W*5,o:Un(u.o*.5+(W%2?1:-1)*(.6+xi()*2.4),-4,4),y:1.35,drop:0,wait:W*.05,from:To.clone()}),W++;Te(u.count-W),Re(-W),go(),Sg(W)},pay(E,W){let Y=0;Ye.mateHead(To);for(let be of Pt(E))Object.assign(wn(be),{gone:!1,pay:0,wait:Y*.11,from:To.clone(),to:W.clone()}),Y++;Te(Dn(0,u.count-E)),Re(-E)},treat(E,W,Y=0){let be=0;for(let xe of Pt(W))Object.assign(wn(xe),{by:Y,gone:!1,run:u.run,fly:0,dur:.45+be*.16,from:sr(E.x+(be-(W-1)/2)*(Y?.8:.5),E.y+.3*(be%2),E.z)}),Y&&Be.bite(xe,xe.from,.6,cp.set(0,-u.camYaw,0)),be++},puffs(E,W){for(let Y of Ct){if(!W)break;if(Y.t<Y.life)continue;W--;let be=xi()*6.283;Object.assign(Y,{t:0,life:.7+xi()*.4,x:E.x+Ms(be)*.4,y:.25,z:E.z+Kt(be)*.4,vx:Ms(be)*3,vy:.8+xi(),vz:Kt(be)*3,size:.45+xi()*.4,r:xi()*6})}},drops(E,W,Y,be){for(let xe of Ft){if(!W)break;if(xe.t<xe.life)continue;W--;let ve=xi()*6.283,lt=.4+xi()*.6;Object.assign(xe,{t:0,life:be?.45:.8,x:E.x,y:E.y,z:E.z,vx:Ms(ve)*Y*lt,vz:Kt(ve)*Y*lt,vy:(be?1.6:3)+xi()*Y,size:(be?.1:.16)+xi()*.14})}},wool(E){Ue.t=E?0:9,De.fleece&&(De.fleece.visible=E)},woolly:()=>!!De.fleece&&De.fleece.visible,sky:()=>T.S,mills:E=>{v.windy&&v.windy(E)},reveal(){return ie.show=0,pt.robot||(pt.robot=1,po()),B?4.4:O_},fold(){ie.show=-1,ie.face=0,fu=0,u.party=0,Z.visible=!1,ie.up&&Zh(.45)},five(E){ie.five=E,ie.fiveT=1.1,Dh()},burst:(...E)=>ut(...E),hand:E=>E.copy(sa),ended(){let E=Yt("won");E.innerHTML="",u.toys.forEach(W=>{let Y=xr.findIndex(xe=>xe.id===W),be=document.createElement("i");be.style.backgroundPosition=`${Y%7*100/6}% ${Sr(Y/7)*100}%`,E.appendChild(be)}),Yt("end").classList.toggle("loot",u.toys.length>0)}},Ot=.5,Be=f_(y,{G:u,ute:M,scene:t,shade:Ne,camera:i,coins:mt,coinX:dn,coinS:Nt,ours:an,ahead:St,roadX:mn,roadSlope:Ls,gap:Kn,fork:gt,act:Ye,sound:Zo,level:()=>ln,rivers:Ol,FOLLOW:Ot,END:oi});Be.light(Nn);let Pt=E=>{let W=mt.filter(Y=>Y.extra&&Y.fly<0&&Y.pay<0&&Y.drop>=1);return[...W.filter(Y=>Y.gone),...W.filter(Y=>!Y.gone&&St(Y)<-14)].slice(0,E)};function V(E,W,Y=0){if(E.gone||E.fly>=0||E.drop<1)return;let be=Nt(E);if(Qn(E)&&Ye.count("high"),E.kind==="loon"){E.gone=!0,pn.set(dn(E),E.y,-be),ut(pn,16,5,Y?Be.out:null),$c(),Ye.treat(pn.setY(E.y-(Y?.4:1.2)),2,Y),Ye.count("pop"),Y&&(Be.happy=.8);return}if(E.fly=0,E.dur=Y?.24:0,E.from=sr(dn(E),E.y,-be),E.by=Y,Y){Ye.count("baby");return}u.grab=.45,u.target=E,W||Yo()}function he(){let E=xr.map(ve=>ve.id),W=E.filter(ve=>!u.toys.includes(ve)),Y=W.filter(ve=>!pt.won.includes(ve)),be=Y.length&&xi()<.6?Y:W.length?W:E,xe=be[Sr(xi()*be.length)];pt.won.includes(xe)||pt.won.push(xe),u.toys.includes(xe)||u.toys.push(xe),u.gift={id:xe,t:0},Te(Dn(0,u.count-wh),!0),po(),Ag(),Yt("counter").classList.add("full")}function oe(E,W){let Y=u.gift;if(!Y)return;let be=Y.t;Y.t+=E;let xe=Y.t,ve=Je[1]+2.65,lt=Xe=>be<Xe&&xe>=Xe;if(lt(1.3)&&(Yt("counter").classList.remove("full"),Te(u.count,!0),Ye.party(3.2)),me.visible=xe>1&&xe<2.5,me.visible){let Xe=yi(1,(xe-1)/.45),ht=Dn(0,xe-1.45),Bt=.22*Yl(-ht*6)*Ms(ht*24)*(xe>1.45?1:0),$n=xe>2.25?1+(xe-2.25)*1.6:1;me.position.set(0,zn(ve+7,ve,Xe*Xe),.6),me.scale.set($n*(1+Bt*.6),$n*(1-Bt),$n*(1+Bt*.6)),me.rotation.set(0,.5,xe>1.6?.13*Kt((xe-1.6)*34)*yi(1,(xe-1.6)*2):0)}if(lt(1.45)&&os(),lt(2.5)){me.getWorldPosition(To),Ye.burst(To.clone(),40,8),Ih(),mo(),Le.show(it()),Le.pop(Y.id);let Xe=xr.findIndex(ht=>ht.id===Y.id);Yt("prize").firstElementChild.style.backgroundPosition=`${Xe%7*100/6}% ${Sr(Xe/7)*100}%`,Yt("prize").className="on"}lt(2.7)&&(xs(),Y.id==="rockets"&&(ei.due=9)),xe>5.4&&(Yt("prize").className="",u.gift=null)}function Ae(E,W){Te(u.count+1),Re(1),Gc(u.count-1),E.gone=!0;let Y=E.by?Be.out:null;ut(W,7,3,Y),u.count>=wh&&!u.gift?he():u.count%10===0&&(u.party=2.2,mo(),ut(W,26,6,Y))}function ut(E,W,Y,be){for(let xe of Wt){if(!W)break;if(xe.t<xe.life)continue;W--;let ve=xi()*6.283,lt=xi();if(xe.t=0,xe.life=.6+xi()*.5,xe.x=E.x,xe.y=E.y,xe.z=E.z,xe.vx=Ms(ve)*Y*lt,xe.vz=Kt(ve)*Y*lt,be){let Xe=xe.vx*be.x+xe.vz*be.z;Xe<.5&&(xe.vx+=be.x*(.5-2*Xe),xe.vz+=be.z*(.5-2*Xe))}xe.vz-=u.speed*u.f*(be?1:.8),xe.vy=2+xi()*Y,xe.size=(.12+xi()*.14)*(be?.7:1)}}let nt=()=>{let E=null,W=1,Y=sr(),be=i.aspect;for(let xe of mt){if(xe.gone||xe.fly>=0||xe.drop<1||!an(xe))continue;let ve=St(xe),lt=Nt(xe),Xe=dn(xe);if(ve>(T.S.mist?40:62)||ve<-9||(Y.set(Xe,xe.y+Pc(Xe,-lt,i.position),-lt).project(i),Y.z>1||Jt(Y.x)>1.1))continue;let ht=Xl(i.position.x-Xe,i.position.z+lt),Bt=.6/(ht*.4245),$n=Xl((Y.x-Lt.x)*be,Y.y-Lt.y)/Dn(.17,Bt*1.7);$n<W&&(W=$n,E=xe)}return E},dt=null,Tt="remote",Oe={t:0,sum:0},Se=(E,W)=>{if(ap())return;let Y=E.clientX/innerWidth*2-1,be=1-E.clientY/innerHeight*2;if(W!==!0&&st.on&&Lt.steer===!1&&(u.mode==="drive"||u.mode==="both")&&!hi.S.on){let xe=performance.now(),ve=Math.hypot(Y-Lt.x,be-Lt.y);if(xe-Oe.t>500?Oe.sum=0:Oe.sum+=ve,Oe.t=xe,Lt.x=Y,Lt.y=be,xn()||u.stage!=="go"){Tt="remote",Lt.seen=!0;return}if(Oe.sum<1.8||st.t-st.drove<2.5)return}Tt="remote",Lt.x=Y,Lt.y=be,Lt.seen=Lt.steer=!0,It.l=It.r=0},Xt=window.PointerEvent?"pointer":"mouse";addEventListener(Xt+"move",Se,{passive:!0}),addEventListener(Xt+"down",E=>{Se(E,!0),Dr(),!(hi.S.on||u.paused||ap())&&(E.target.closest&&E.target.closest("button")||ln.press(!0)||li("pointer"))});let Ge={t:-1,kind:3,land:9,got:!1},kt=.9,sn=1.55;function li(E){if(!(u.mode==="title"||u.stage!=="go"||u.paused||hi.S.on||u.tapBy!==E&&u.time-u.tapped<.3)){if(u.tapped=u.time,u.tapBy=E,pt.robot&&!B&&(u.mode!=="collect"||E==="driver")){if(A1()||E==="driver")return}else if((u.mode!=="collect"||E==="driver")&&(hu(),u.fun>0||(u.fun=1.6,k0(De.c.voice)),E==="driver"))return;if(u.mode==="both"&&!Be.player&&Be.press++,ln.feed(sa)){u.grab=.35,u.target=null;return}if(E==="pointer"&&u.mode==="collect"){let W=nt();if(W&&!Qn(W)){V(W);return}}Ge.t<0&&(Ge.t=0,Ge.got=!1,Ge.long=kt,Ge.kind=(Ge.kind+1)%4,Il(),Ye.count("jump"))}}let ui=1.5,Bn=()=>mt.some(E=>!E.gone&&an(E)&&E.fly<0&&St(E)<-5&&St(E)>-170),Zt=()=>u.mode!=="title"&&u.stage==="go"&&!u.paused&&!(u.turn>0)&&u.y<.2&&u.run<oi-58&&!ln.cutting&&!ln.tied&&(u.f<0||u.run>14),gn=()=>{u.turn>0||(u.asked=1.6,Yn())},Yn=()=>{if(Zt()){let E=u.f>0;u.asked=0,X(),u.roam=E&&!Bn()?7:0}};function X(){Zt()&&(u.turn=ui,u.from0=u.spin,u.swing=u.o*u.f>0?1:-1,Lt.steer=!1,Lt.x=0,Pg(),Ye.count("turn"))}Yt("bot").onclick=()=>{li("driver"),Yt("bot").blur()},Yt("turn").onclick=()=>{gn(),Yt("turn").blur()};let ae="",te=()=>{Yt("about").textContent=u.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",wind:"windy",snow:"snow"}[u.next]}`:ae};Yt("corner").onclick=()=>{if(u.mode!=="title"||Ke)return;let E=[null,"fog","rain","storm",...u.place===3?["wind","snow"]:[]];u.next=E[(E.indexOf(u.next||null)+1)%E.length],Dr(),Nr(),te()};let pe=()=>{let E=u.mode!=="title"&&st.on;Yt("tip").className=E?"on":"",u.tip=E?8:0},Ke=!1,ot=(E,W)=>{Ke||(Ke=!0,W||(Dr(),Nr(),E!=="title"&&Rt()),Yt("wipe").className="on",setTimeout(()=>{typeof E=="function"?E():se(E),setTimeout(()=>{Yt("wipe").className="",Ke=!1},90)},230))},Rt=()=>{try{if(!document.fullscreenElement){let E=document.documentElement.requestFullscreen();E&&E.catch(()=>{})}}catch{}};Yt("drive").onclick=()=>ot("drive"),Yt("collect").onclick=()=>ot("collect"),Yt("both").onclick=()=>ot("both"),Yt("build").onclick=Yt("me").onclick=()=>ot(()=>hi.open(u.mode==="drive"?1:0)),Yt("home").onclick=()=>ot("title"),Yt("again").onclick=()=>{ln.choosing?ot(u.mode):ln.poke()},Yt("next").onclick=()=>{if(!ln.choosing||Ke){ln.poke();return}Nr(),ln.dive(),Yt("next").blur()},b.forEach((E,W)=>{Yt("to"+W).onclick=()=>{W===u.place?(Dr(),xs(),u.party=1.2):ot(()=>{pt.place=W,pt.found=Dn(pt.found,W),po(),se("title")})}}),Yt("pads").onclick=()=>{Dr(),Nr(),setTimeout(()=>{location.href=`pads.html?v=${34}`},150)};let He={on:!1},tn=$r.map((E,W)=>{let Y=document.createElement("button"),be=document.createElement("i");return Y.className="tile",Y.setAttribute("aria-label",E.name),be.style.backgroundPosition=`${W%5*25}% ${Sr(W/5)*50}%, center`,Y.appendChild(be),Y.onclick=()=>ii(E.id,Y),Yt("garage").insertBefore(Y,Yt("shut")),Y}),_n=()=>{tn.forEach((E,W)=>E.classList.toggle("on",$r[W].id===pt.car)),Cn(Yt("cars").lastElementChild,pt.car)},En=d_(e),zt=new Map,$t=(E,W)=>{let Y=E.coat.id,be=[Ce,re.root,me,Ue,E.fleece,Ee.root,...Object.values(Le.all).map(ve=>ve.seat)].filter(Boolean);if(E.move)E.move(.5,1,{speed:0,steer:0,lean:0,up:0,look:null,dive:0,fun:0});else if(E===fe)for(let ve=0;ve<60;ve++)$e.step(.05,1,{speed:0,steer:0,up:0,look:null});let xe=En({things:E===de?P.map(ve=>ve.g):E===fe?[$e.root]:[E.root],hide:be,list:W,set:ve=>E.coat.set(ve)});return E.coat.set(Y),xe};function Cn(E,W=pt.car,Y=Wc(W)){let be=Dn(0,$r.findIndex(Xe=>Xe.id===W)),xe=W+Y,ve=Xe=>{let ht=E.firstChild;ht||(ht=document.createElement("canvas"),[ht.width,ht.height]=[Xe.width,Xe.height],E.appendChild(ht));let Bt=ht.getContext("2d");Bt.clearRect(0,0,Xe.width,Xe.height),Bt.drawImage(Xe,0,0),E.classList.add("snapped")};if(E.style.backgroundPosition=`${be%5*25}% ${Sr(be/5)*50}%, center`,E.dataset.of=xe,E.classList.remove("snapped"),Y===zl||W==="ute"&&Y==="teal")return;let lt=_e(W);if(zt.has(xe))return ve(zt.get(xe));lt.id===W&&$t(lt,[Y]).then(([Xe])=>{zt.set(xe,Xe),E.dataset.of===xe&&ve(Xe)},()=>{})}let Tn=E=>{He.on=E,document.body.classList.toggle("garage",E),document.activeElement&&document.activeElement.blur(),E&&(Mi(),_n(),He.all?$r.forEach((W,Y)=>{_e(W.id).id===W.id&&Cn(tn[Y].firstChild,W.id)}):He.all=$r.reduce((W,Y,be)=>W.then(()=>Ve(Y.id)).then(()=>{Cn(tn[be].firstChild,Y.id)}).catch(()=>{}),Promise.resolve()))};async function ii(E,W){if(!(Ke||He.wait)){He.wait=!0,Dr(),Nr(),k0(Ra(E).voice),W.classList.remove("picked"),W.offsetWidth,W.classList.add("picked"),tn.forEach(Y=>Y.classList.toggle("on",Y===W));try{await Promise.all([Ve(E),new Promise(Y=>{setTimeout(Y,750)})]),pt.car=E,po(),ot(()=>{Tn(!1),se("title"),He.fresh=!0,hi.open(2)},!0)}catch{os(),_n()}He.wait=!1}}Yt("cars").onclick=()=>{Dr(),Vg(),ot(()=>Tn(!0),!0)},Yt("shut").onclick=()=>ot(()=>Tn(!1)),_n();let si={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},xn=()=>hi.S.on||u.paused||u.mode==="title"||u.stage==="end",Mi=()=>{Ah(0),A0(!1,0),qc(0),Yc(0),Jc(0)},Ki=E=>{E===!!u.paused||E&&(Ke||hi.S.on||u.mode==="title"||u.stage==="end")||(u.paused=E,document.body.classList.toggle("paused",E),E?(Mi(),It.l=It.r=0):(Lt.seen=!1,Lt.steer=Tt!=="pad",document.activeElement&&document.activeElement.blur()),Nr())};Yt("onward").onclick=()=>Ki(!1),Yt("home3").onclick=()=>ot("title"),Yt("halt").onclick=()=>Ki(!0),Yt("me3").onclick=Yt("me").onclick,addEventListener("keydown",E=>{if(ap()){E.preventDefault();return}let W=si[E.key];if(E.key==="Enter"&&!xn()&&!(document.activeElement&&document.activeElement.closest("button"))&&!E.repeat){E.preventDefault(),ln.press(!1)||li("key");return}if(W){if(W[1]>0&&!xn()&&!E.repeat&&!(st.on&&Jt(st.y)>.3)&&gn(),E.preventDefault(),xn()){Tt="pad",E.repeat||na(...W);return}!W[0]||st.on&&performance.now()-st.at<1500||(It.t=performance.now(),W[0]<0?It.l=1:It.r=1,E.repeat||ln.pick(W[0]))}});function na(E,W){let Y=document.activeElement,be=[...document.querySelectorAll("button")].filter(Bt=>Bt.offsetWidth&&getComputedStyle(Bt).visibility!=="hidden"),xe=Bt=>{let $n=Bt.getBoundingClientRect();return[$n.left+$n.width/2,$n.top+$n.height/2]};if(!be.includes(Y)){(He.on?tn.find($n=>$n.classList.contains("on")):hi.S.on?Yt("shelf").querySelector(".on")||Yt("shelf").firstChild:u.paused?Yt("onward"):u.stage==="end"?Yt("next"):E>0?Yt("collect"):Yt("drive")).focus({focusVisible:!0});return}let[ve,lt]=xe(Y),Xe=null,ht=1e9;for(let Bt of be){if(Bt===Y)continue;let[$n,zi]=xe(Bt),Ei=($n-ve)*E+(zi-lt)*W,ds=Jt(($n-ve)*W)+Jt((zi-lt)*E);if(Ei<8||ds>Ei*2.2)continue;let rn=Ei*(ds<(E?Y.offsetHeight:Y.offsetWidth)*.4?.4:1)+ds*1.8;rn<ht&&(ht=rn,Xe=Bt)}Xe&&(Xe.focus({focusVisible:!0}),Yo())}let st={x:0,y:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0,lead:null,gone:0,t:0,last:0,kid:0,used:-99,hold:0,told:!1,boss:null,lost:0,drove:-99,two:!1,at:-1e9,pull:0},ip=()=>{let E=document.activeElement&&document.activeElement.closest("button");return E&&E.offsetWidth&&getComputedStyle(E).visibility!=="hidden"?E:null},sp=!1,x1=()=>{let E=Tt==="pad"&&xn();if(E!==sp&&(sp=E,document.documentElement.classList.toggle("steer",E)),E&&!Ke&&!ip()){let W=He.on?tn.find(Y=>Y.classList.contains("on")):hi.S.on?Yt("shelf").querySelector(".on")||Yt("shelf").firstChild:u.paused?Yt("onward"):u.stage==="end"?Yt("next"):Yt("drive");W&&W.focus({focusVisible:!0})}},$l=new Map,ia=(E,W)=>W==null?void 0:E.find(Y=>Y.i===W);function E_(E,W){let Y=E.n.mid||(E.n.mid={v:[0,0],at:[0,0],t:[0,0]});["x","y"].forEach((be,xe)=>{let ve=E[be];Jt(ve)>.3||Jt(ve-Y.at[xe])>.03?(Y.at[xe]=ve,Y.t[xe]=0):(Y.t[xe]+=W)>1.6&&(Y.v[xe]+=(Y.at[xe]-Y.v[xe])*Es(3,W));let lt=Y.v[xe];Jt(ve)<1&&(E[be]=Un((ve-lt)/(1-lt*Math.sign(ve-lt)),-1,1))})}function T_(E,W){let Y=st.t;for(let ve of $l.keys())ia(E,ve)||$l.delete(ve);let be=(ve,lt)=>{let Xe=$l.get(lt.i);Xe.ghost=!0,Xe.was=lt.i===st.lead?"lead":lt.i===Be.pad?"pal":"",Xe.was==="lead"?(st.lead=ve.i,st.used=Y,Be.pad===ve.i&&(Be.pad=null)):Xe.was&&(Be.pad=ve.i),st.lost++};for(let ve of E){let lt=0;for(let ht of ve.q.axes)lt=lt*1.37+ht;for(let ht of ve.q.buttons)lt=lt*1.37+ht.value+(ht.pressed?1:0);let Xe=$l.get(ve.i);Xe||$l.set(ve.i,Xe={born:Y,at:Y,sum:lt,ghost:!1,was:"",push:ve.push}),ve.n=Xe,ve.held=ve.push||ve.back||Jt(ve.x)>.5||Jt(ve.y)>.5,ve.fresh=ve.push&&!Xe.push,Xe.push=ve.push,lt!==Xe.sum&&(Xe.sum=lt,Xe.at=Y,Xe.ghost&&ve.held&&(Xe.ghost=!1,Xe.was==="lead"?(Be.pad===null&&(Be.pad=st.lead),st.lead=ve.i):Xe.was==="pal"&&(Be.pad=ve.i)))}let xe=E.filter(ve=>!ve.n.ghost);Be.pad===null||ia(xe,Be.pad)?st.kid=Y:Y-st.kid>10&&(Be.pad=null),W&&!ia(xe,st.lead)&&!ia(xe,Be.pad)&&st.lead!==null&&st.gone>1&&(st.lead=Be.pad=null,Be.player=!1);for(let ve of xe){if(!ve.held||ve.n.ghost)continue;for(let Bt of xe)Bt!==ve&&!Bt.n.ghost&&Bt.held&&Bt.n.at<ve.n.born&&be(ve,Bt);if(!W||st.lead===null||ve.i===st.lead||ve.i===Be.pad)continue;let lt=ia(xe,st.lead),Xe=ia(xe,Be.pad),ht=Bt=>Bt&&!Bt.n.ghost&&Bt.n.at<ve.n.born&&Bt.n.at>ve.n.born-25;lt?Be.pad!==null&&!Xe?Be.pad=ve.i:(ht(lt)||ht(Xe))&&(Y-ve.n.born<1.2?ve.n.soon=!0:be(ve,ht(lt)?lt:Xe)):(Be.pad!==null||!ve.n.born)&&(st.lead=ve.i,st.used=Y)}for(let ve of xe)ve.n.soon&&(Y-ve.n.born>1.2||ve.i===st.lead||ve.i===Be.pad)&&(ve.n.soon=!1);return xe.filter(ve=>!ve.n.ghost)}function lu(E){if(st.t+=E,x1(),(st.wait-=E)>0)return;let W=[],Y=u.mode!=="title"&&!hi.S.on,be=st.t-st.last;st.last=st.t;let xe=0,ve=0,lt=!1,Xe=!1;try{for(let rn of navigator.getGamepads?navigator.getGamepads():[])if(rn&&rn.connected&&rn.axes.length>1&&rn.buttons.length){let Hn=di=>!!(rn.buttons[di]&&rn.buttons[di].pressed),or=(Hn(15)?1:0)-(Hn(14)?1:0)||rn.axes[0],qa=(Hn(13)?1:0)-(Hn(12)?1:0)||rn.axes[1];W.push({q:rn,i:rn.index,x:or,y:qa,push:Hn(0)||Hn(1)||Hn(2)||Hn(3),back:Hn(8)||Hn(9)||Hn(16)||Hn(17)||Hn(4)&&Hn(5),menu:Hn(8)||Hn(9)||Hn(16)||Hn(17)})}W=T_(W,Y);for(let rn of W)E_(rn,be)}catch{W=[]}!!W.length!==st.on&&(st.on=!!W.length,document.documentElement.classList.toggle("pad",st.on),pe(),u.mode==="title"&&Be.fresh(st.on)),W.length>1!==st.two&&(st.two=W.length>1,document.documentElement.classList.toggle("duo",st.two)),st.lead!==null&&!ia(W,st.lead)?(u.paused||(st.gone+=be),st.gone>1&&Y&&!st.told&&st.t-st.used<25&&(Ki(!0),u.paused&&(st.told=!0,st.lost++,Tt="pad")),st.gone>15&&(st.lead=Be.pad=null,Be.player=!1)):(st.gone=0,st.told=!1);for(let rn of W){let Hn=rn.push||Jt(rn.x)>.5||Jt(rn.y)>.5;Hn&&(st.at=performance.now()),(Y?st.lead===null&&(xn()?rn.push:Hn)&&rn.i!==Be.pad:rn.fresh)&&(st.lead=rn.i),Hn&&rn.i===st.lead&&(st.used=st.t)}xn()||(st.boss=null);let ht=null,Bt=ia(W,st.lead);for(let rn of W){if(Y&&st.lead!==null&&rn.i!==st.lead&&!(xn()&&(!Bt||rn.i===st.boss))){if(rn.n.soon){Xe=Xe||rn.menu;continue}(!ht||rn.i===Be.pad)&&(ht=rn);continue}Jt(rn.x)>Jt(xe)&&(xe=rn.x),Jt(rn.y)>Jt(ve)&&(ve=rn.y),lt=lt||rn.push,Xe=Xe||rn.back}st.rx=st.ry=0;for(let rn of W)if(rn!==ht&&rn.q.mapping==="standard"){let[,,Hn=0,or=0]=rn.q.axes;Jt(Hn)>Jt(st.rx)&&(st.rx=Hn),Jt(or)>Jt(st.ry)&&(st.ry=or)}if(ht&&ht.menu&&!xn()?(st.hold+=be)>.8&&(Ki(!0),u.paused&&(st.boss=ht.i,st.back=Xe=!0,Tt="pad")):st.hold=0,A_(ht),!W.length){st.wait=.5,st.x=st.y=0;return}st.y=ve;let $n=Tt==="pad";(lt||Xe||Jt(xe)>.5||Jt(ve)>.5)&&(Tt="pad"),st.x=Jt(xe)<.18?0:(xe-.18*Math.sign(xe))/.82,st.x&&(st.drove=st.t);let zi=Jt(ve)>Jt(xe)&&Jt(ve)>.6?Math.sign(ve):0,Ei=zi?0:xe>.6?1:xe<-.6?-1:0,ds=(Ei||zi)&&(Ei!==st.side||zi!==st.tilt);if(ds?st.again=.45:(Ei||zi)&&xn()&&(st.again-=E)<=0&&(st.again=.17,ds=!0),ds&&(xn()?$n&&ip()&&na(Ei,zi):Ei&&u.stage!=="go"&&ln.pick(Ei)),st.side=Ei,st.tilt=zi,ve>.5&&ve>Jt(xe)*.85&&!xn()){let rn=st.pull;st.pull+=E,rn<.13&&st.pull>=.13&&gn()}else ve<.35&&(st.pull=0);if(lt&&!st.down)if(Dr(),xn()){let rn=ip();rn&&sp&&rn.click()}else ln.press(!1)||li("pad");st.down=lt,Xe&&!st.back&&(He.on?Yt("shut").click():hi.S.on?Yt("done").click():u.stage==="end"?ot("title"):Ki(!u.paused)),st.back=Xe,x1()}let y1=5,rp=!1,op=0;function A_(E){if(!E){Be.x=Be.y=0,Be.wing=!1,op=0;return}let[W,Y]=[0,1].map(lt=>{let Xe=lt?E.y:E.x,ht=E.q.axes[lt+2]||0,Bt=Jt(ht)>Jt(Xe)?ht:Xe;return Jt(Bt)<.18?0:Un(Bt*1.15,-1,1)}),be=0,xe=0;if(E.q.buttons.forEach((lt,Xe)=>{Xe>11&&Xe<16||lt&&(lt.pressed||lt.value>.4)&&(be|=1<<Xe,!(op&1<<Xe)&&(Xe!==y1||Be.h<.05||Be.swim>.5)&&(xe=1))}),op=be,u.paused||Ke){Be.x=Be.y=0,Be.wing=!1;return}if(Be.wing=!!(be&1<<y1),Be.x=W,Be.y=Y,!xe&&!Be.wing&&Jt(W)<.5&&Jt(Y)<.5)return;Dr(),Be.pad=E.i;let ve=Be.on;!ve&&u.stage!=="go"||(Be.player=!0,ve?Be.press=yi(2,Be.press+xe):(rp=!0,Xn(u.run+45),Be.join()))}let ap=()=>st.two&&u.mode!=="title"&&!hi.S.on&&performance.now()-st.at<1500;Yt("swap").onclick=()=>{let E=[...navigator.getGamepads()].filter(Y=>Y&&Y.connected&&Y.index!==st.lead&&!($l.get(Y.index)||{}).ghost),W=E.find(Y=>Y.index===Be.pad)||E[0];W&&(Be.pad=st.lead,st.lead=W.index,Be.on&&(Be.player=!0)),Ki(!1)},addEventListener("keyup",E=>{E.key==="ArrowLeft"&&(It.l=0),E.key==="ArrowRight"&&(It.r=0)}),addEventListener("contextmenu",E=>E.preventDefault());let Xh=[720,810,900,990,1080],R_=[24,25,30,48,50,60,72,75,90,100,120,144,165],v1=+new URLSearchParams(location.search).get("q")||0,Yh=!1,Eo={size:Xh.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],away:0,rest(){this.n=this.t0=this.work=0,this.gaps.length=0,this.skip=2},fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,Jl())},to(E){this.size=E,this.slow=this.sum=this.good=0,this.skip=1,Jl()},tick(E,W=0){if(!this.t0){this.t0=this.last=E;return}if(E-this.last>400){!document.hidden&&u.mode!=="title"&&u.run>2&&this.away++,this.rest(),this.t0=this.last=E;return}this.gaps.push(E-this.last),this.last=E,this.work+=W,this.n++;let Y=E-this.t0;if(Y<1e3)return;_1(),this.fps=this.n*1e3/Y;let be=this.work/this.n,xe=this.gaps.sort((Xe,ht)=>Xe-ht),ve=1e3/xe[Sr(xe.length*.25)],lt=R_.find(Xe=>Jt(Xe-ve)<Xe*.03);this.hz=lt||Math.round(ve),this.n=0,this.t0=E,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!v1&&!Yh&&this.judge(this.fps)),Yt("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${n.height}p \xB7 screen ${this.hz} \xB7 work ${be.toFixed(1)} \xB7 v${34}${this.sound?` \xB7 sound restarted ${this.sound}`:""}${st.lost?` \xB7 controller lost ${st.lost}`:""}${this.away?` \xB7 interrupted ${this.away}`:""}`},judge(E){this.hold--;let W=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let Y=this.trial;if(Y.sum+=E,++Y.n<2)return;this.trial=null,Y.sum/2>Y.before+2.5?(this.need=yi(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=yi(600,this.wait*4),this.to(Y.from))}else E<W*.9?(this.good=0,this.sum+=E,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(Dn(0,this.size-(this.size===Xh.length-1?2:1))))):(this.slow=this.sum=0,E>W*.95&&++this.good>=this.need&&this.size<Xh.length-1&&this.to(this.size+1))}};function Jl(){let E=innerWidth/innerHeight,W=Math.round(innerHeight*(devicePixelRatio||1)),Y=v1||yi(Yh?1440:Xh[Eo.size],W);e.setSize(Math.round(Y*E),Y,!1),i.aspect=E,i.fov=E<1.4?62:46,i.updateProjectionMatrix()}addEventListener("resize",Jl),Jl();let Or=null;function _1(){let E=u.mode!=="title"&&!document.hidden;try{E&&!Or&&navigator.wakeLock?(Or="asked",navigator.wakeLock.request("screen").then(W=>{Or=W,W.addEventListener("release",()=>{Or=null}),u.mode==="title"&&W.release()},()=>{Or="no"})):!E&&Or&&Or.release&&Or.release()}catch{Or="no"}}document.addEventListener("visibilitychange",()=>{bg(document.hidden),document.hidden?(Eo.away++,Or==="no"&&(Or=null)):_1(),Eo.rest()});let hi=x_({kit:y,near:{get:(E,W,Y)=>(q||y).get(E,W,Y)},blob:we,ute:M,toys:Le,worn:it,recolour:ye,portrait:Cn,ride:()=>De,photos:E=>$t(De,E),onCoins:()=>Re(0),shadow:()=>{let E=Object.keys(_a).indexOf("ride");return De===de?{map:m,half:va.ute,cell:[0,1,.25,-.25]}:De===fe?{map:h,half:_a.ride,cell:[E%4/4,1-Sr(E/4)/2,.25,-.5]}:{map:De.shadow,half:De.c.shade,cell:[0,0,1,1]}},pose:(E,W,Y)=>{let be={speed:0,steer:0,lean:0,up:0,brace:!1,shock:!1,party:Y,look:null,dive:0,low:!1,fun:0};if(De!==de){if(De===fe){$e.root.rotation.z=$e.root.position.y=0,$e.step(E,W,be);return}De.root.rotation.z=0;for(let xe of De.halves)xe.shell.rotation.set(0,0,0),xe.shell.position.y=(De.c.float||0)*(1+.35*Kt(W*2.3));De.move(E,W,be)}},onDone:()=>ot(()=>{let E=hi.S.hatWas,W=pt.looks[0];hi.close(),Yh=!1,rr&&(rr.dispose(),rr=null),Eo.fresh(),Jl(),C();let Y=W.hat+W.dye;((u.mode==="title"||!u.lost)&&(u.hat==="mine"||!u.hat)||Y!==E)&&(u.hat=d.mine?"mine":null,u.lost=!1,ln.skipShop()),Te(u.count,!0),De!==_e(pt.car)&&ze(_e(pt.car)),u.paused&&(Zl(1e-4),Mi()),Lt.seen=!1,It.l=It.r=0,dp=performance.now(),_n(),He.fresh&&(He.fresh=!1,u.party=1.6,u.fun=1.6)})}),rr=null,lp=new vt(new bi(2,2),new Wi({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));lp.frustumCulled=!1,hi.paint=()=>{let E=n.width,W=n.height;rr?(rr.width!==E||rr.height!==W)&&rr.setSize(E,W):(rr=new ms(E,W,{samples:4,minFilter:gi,magFilter:gi}),e.properties.get(rr).__useRenderToTexture=!1),e.setRenderTarget(rr),e.render(hi.scene,hi.camera),e.setRenderTarget(null),lp.material.uniforms.map.value=rr.texture,e.render(lp,hi.camera)};let b1=hi.open;hi.open=E=>{hi.S.hatWas=pt.looks[0].hat+pt.looks[0].dye,Mi(),T.clear(),Mt.uHeave.value.set(0,0,0,0),Mt.uHills.value.set(0,0),Mt.uDusk.value.set(...S_),Mt.uSunDir.value.copy(fl),xt(),De!==_e(pt.car)&&ze(_e(pt.car)),Ie.visible=ge.visible=Pe.shade.visible=!1,b1(E),Yh=!0,Eo.fresh(),Jl()};let ln=zv({scene:t,M:f,geo:d,bigShadow:h,greenShadow:x,wildShadow:w,farmShadow:A,blob:we,G:u,ptr:Lt,camera:i,act:Ye}),w1=new An,C_=new Jn,$h=new Jn,cp=new ts,To=sr(),S1=sr(),sa=sr(),fs=sr(),I_=sr(0,-1,0),$s=sr(),M1=sr(),E1=sr(),pn=sr(),Wa=(E,W,Y,be,xe,ve,lt,Xe,ht=0,Bt=0,$n=0)=>{E.setMatrixAt(W,w1.compose(To.set(Y,be,xe),C_.setFromEuler(cp.set(ht,Bt,$n)),S1.set(ve,lt,Xe)))},Os=E=>(E=Un(E,0,1),E*E*(3-2*E)),P_=E=>{let W=Un((E-.6)/.2,0,1),Y=Kt(W*Si);return{along:Os(E/.46),y:E<.3?5.7*Kt(E/.3*Si/2):E<.6?zn(5.7,2.3,((E-.3)/.3)**2):E<.8?2.3+.1*Kt(W*38)*Y:zn(2.3,-5.2,((E-.8)/.2)**2),pitch:E<.14?.5*Os(E/.14):zn(.5,-Si/2,Os((E-.14)/.38)),roll:.13*Kt(W*32)*Y}},cu=E=>{let W=(Y,be,xe)=>E>Y-be&&E<Y+xe;return E>oi-62||W(Me(),24,4)||u.place===3&&(W(cs,28,14)||Ta.some(Y=>Y.lane===gt.lane&&W(Y.at,38,10)))||u.lost&&Fl(u).some(Y=>W(Y.at,34,6))},uu=()=>!!pt.robot&&!B&&!ie.up&&ie.wind>=1&&u.mode!=="title"&&u.stage==="go"&&!(u.turn>0)&&!ln.cutting&&!ln.tied&&!u.fly&&u.y<.3&&u.run>6&&[0,15,30,45].every(E=>!cu(u.run+E*u.f));function Jh(E=1.25){We(!0),Object.assign(ie,{to:1,k:0,rate:E,wind:0,left:u.mode==="collect"?8:14,clicks:0}),u.stage==="go"&&(u.vy=2.8,u.y=Dn(u.y,.01)),F0(!0),Ye.count("robot"),Ue.visible&&(Ye.wool(!1),Ye.puffs(M.position,12)),M.getWorldPosition(pn),Ye.burst(pn.setY(pn.y+1.4).clone(),22,6)}let Zh=(E=.95)=>{ie.to&&(ie.to=0,ie.rate=E,F0(!1))},L_=()=>u.place===2?cg.some(E=>{let W=Jt(E-u.s)%hn;return yi(W,hn-W)<17}):u.place===3&&gt.lane===1&&Jt(Fi.at-u.run)<24,up=E=>{u.y>.02||(u.vy=L_()?yi(E,4.6):E,u.y=.01,xs(),Ye.count("bound"))};function D_(){Ee.land(1),ie.quake=1,kg(),Ye.puffs(pn.set(mn(u.s)+u.o,0,-u.s-.5),12);for(let E of mt)!E.gone&&E.fly<0&&E.pay<0&&E.drop>=1&&an(E)&&!Qn(E)&&St(E)>-7&&St(E)<13&&V(E,!0)}let ei={t:0,k:0,cool:0,auto:0,due:0},T1=()=>Le.lit&&!ie.up&&u.mode!=="title"&&u.stage==="go"&&!u.paused&&!(u.turn>0)&&!u.wet&&!(u.slowT>0)&&!(u.bump>0)&&!ln.cutting&&!ln.tied&&!(u.fly&&u.fly.on)&&u.run<oi-80&&!(u.lost&&Fl(u).some(E=>E.at-u.run>-4&&E.at-u.run<45));function hu(E){return ei.t>0||ei.cool>0||!T1()?!1:(ei.t=E?5:3,ei.cool=ei.t+2.5,ei.auto=ei.t+11,ei.due=0,Ah(ei.t),E&&(Ye.party(2),Jo()),u.vy=Dn(u.vy,2.2),u.y=Dn(u.y,.01),Ye.count("boost"),!0)}function N_(E){ei.cool=Dn(0,ei.cool-E),ei.auto=Dn(0,ei.auto-E),ei.t>0&&(ei.t-=E)>0&&!T1()&&(ei.t=0,Ah(0)),ei.due>0&&(ei.due-=E)<3?hu(!0):!ei.t&&!ei.due&&!ei.auto&&!u.gift&&Le.lit&&[0,15,30,45].every(W=>!cu(u.run+W*u.f)&&!ln.busy(u.run+W*u.f,gt.lane))&&hu(!1),ei.k+=((ei.t>0?1:0)-ei.k)*Es(ei.t>0?5:2.2,E),ei.k<.002&&(ei.k=0),Le.boost=ei.k}function A1(){return ie.up?(ie.to&&ie.k>.85&&!(u.turn>0)&&up(9.4),!0):uu()?(Jh(),pt.robot<2&&(pt.robot=2,po()),!0):hu()?!0:(ie.wiggle=.5,!1)}function U_(E){if(ie.show>=0)k_(E);else if(ie.up){let W=Ol(u).find(Y=>(Y.at-u.run)*u.f>-12&&(Y.at-u.run)*u.f<44);if(ie.to&&ie.k>=1&&(ie.left-=E,ie.left<=0&&u.y<=0&&!W&&!(u.turn>0)&&Zh()),ie.to&&(cu(u.run)||u.stage!=="go")&&Zh(.8),ie.to&&ie.k>.9&&u.y<=0&&!(u.turn>0)){let Y=W?(W.at-u.run)*u.f:99;if(Y<12.5&&Y>-9.5){let be=(Y+12.5)/15.5;Y<9&&(Xc(),Ye.puffs(pn.set(mn(u.s)+u.o,0,-u.s),6)),up(Dn(5,8.5*be)),ie.dash=be,u.speed=Dn(u.speed,15.5),Ye.count("river")}else u.place===1&&Ho.some(be=>(be.at-u.run)*u.f<6.5&&(be.at-u.run)*u.f>2)&&up(9.4)}}else if(pt.robot&&u.mode!=="title"&&!B&&u.stage==="go"){if(ie.wind<1&&u.speed>1){let W=Sr(ie.wind*12);ie.wind=yi(1,ie.wind+E/(u.mode==="collect"?20:9)),Sr(ie.wind*12)>W&&(ie.turnTo=(ie.turnTo||0)-Si/3),ie.wind>=1&&(Gc(7),at.getWorldPosition(pn),Ye.burst(pn.clone(),8,3))}if(u.mode==="collect"&&(ie.think=(ie.think||0)-E)<=0){ie.think=.4;let W=Ol(u)[1],Y=W?W.at-u.run:0;u.f>0&&uu()&&(Y>44&&Y<58||!(Y>-10&&Y<260)&&[0,12,24,36,48,60,72].every(be=>!cu(u.run+be)&&!ln.busy(u.run+be,gt.lane)))&&Jh()}}ie.up&&(ie.k=Un(ie.k+(ie.to?E:-E)/ie.rate,0,1),!ie.to&&ie.k<=0&&We(!1)),ie.fiveT=Dn(0,ie.fiveT-E),ie.wiggle=Dn(0,ie.wiggle-E),at.visible=!!pt.robot&&!Z.visible&&!ie.up,ie.spin+=((ie.turnTo||0)-ie.spin)*Es(14,E),ie.up&&ie.to&&ie.show<0&&(ie.turnTo=(ie.turnTo||0)+E*2.4),at.rotation.z=ie.spin+.4*ie.wiggle*Kt(u.time*40)}function F_(E,W,Y,be){if(!ie.up)return;let xe=ln.friend,ve=0;xe&&(ve=Un(ql(-(xe.x-M.position.x),-(xe.z-M.position.z)),-1,1)),Ee.step(E,W,{k:ie.k,speed:be>=0?0:u.speed,steer:u.steer,lean:u.lean,up:Y,party:u.party>0&&(u.stage!=="go"||u.speed<1),five:ie.fiveT>0?ie.five:0,face:ie.face,look:ve,spin:ie.spin,roll:u.wheel,still:u.speed<.6})&&(ie.foot=!ie.foot,zg(ie.foot))}let Ga=2.5,hp=4.3,fp=6.3,O_=9.2;function k_(E){let W=ie.show;ie.show+=E;let Y=ie.show,be=ht=>W<ht&&Y>=ht,xe=oi-u.run,ve=mn(u.s+xe),lt=-(u.s+xe),Xe=Is(ve,lt);if(B){Z.visible=Y>.4&&Y<3.4;let ht=Os((Y-.4)/.9),Bt=Os((Y-1.7)/1);Ye.mateHead(pn),Z.position.set(zn(ve,pn.x,Bt),zn(Xe+zn(1.6,5.8,ht),pn.y+2.4,Bt),zn(lt,pn.z,Bt)),Z.rotation.set(0,Y*5,0),Z.scale.setScalar(1.5*ht),be(.45)&&Ih(),be(3.4)&&(Ye.burst(Z.position.clone(),40,8),mo(),Ye.party(3),ie.show=-1);return}if(Z.visible=Y>.4&&Y<Ga,Z.visible){let ht=Os((Y-.4)/.8),Bt=Os((Y-1.3)/(Ga-1.3)),$n=Bt*Bt;at.getWorldPosition(pn),Z.position.set(zn(ve,pn.x,Bt)+2.6*Kt(Bt*Si),zn(Xe+zn(1.6,5.4,ht),pn.y,$n)+1.8*Kt(Bt*Si),zn(lt,pn.z+1.4*Kt(Bt*Si),Bt)),Z.rotation.set(0,(1-Bt)*Y*6,0),Z.scale.setScalar(zn(2.1*ht+.01,G0,$n))}be(.45)&&Ih(),be(Ga)&&(os(),Nr(),ie.turnTo=ie.spin=0,u.vy=1.6,u.y=Dn(u.y,.01),at.getWorldPosition(pn),Ye.burst(pn.clone(),14,4));for(let ht=0;ht<6;ht++)be(Ga+.25+ht*.27)&&(Fg(ht),ie.turnTo-=Si*.72,ie.quake=.3+ht*.08);if(Y>Ga&&Y<hp&&!ie.up?fu=.05*((Y-Ga)/(hp-Ga)):fu=0,be(hp)&&(Jh(1.9),ie.turnTo=0),be(fp-.4)){let ht=i.position.x-M.position.x,Bt=i.position.z-M.position.z;ie.face=ql(-ht,-Bt)+u.yaw}be(fp)&&(Og(),ie.quake=.5),be(fp+.55)&&(Ye.party(1e3),mo(),M.getWorldPosition(pn),Ye.burst(pn.setY(pn.y+5).clone(),40,8))}let fu=0,as={up:0,wait:0,dug:-99,fun:0,at:new ue};function z_(E,W,Y){let be=0,xe=0;if(Y)if(Lt.seen&&Lt.steer!==!1)be=Un((Jt(Lt.y)<.1?0:Lt.y-.1*Math.sign(Lt.y))/.42,-1,1);else{let ve=Un((-st.y-.25)/.6,0,1),lt=Jt(st.ry||0)>.15?-st.ry:0;be=Jt(lt)>ve?Un(lt*1.1,-1,1):ve,xe=Jt(st.rx||0)>.15?st.rx:0,!be&&!xe&&u.run>4&&u.run<30&&(be=.9*Kt((u.run-4)/26*2*Si))}else u.mode==="collect"&&(be=.35*Kt(W*.7));return be=yi(be,ln.headroom()),as.wait-=E,Y&&Jt(be-as.up)>.45&&as.wait<0&&(Eg(be>as.up),as.up=be,as.wait=.45),{lift:be,swing:xe}}function B_(E){De.bucket.updateWorldMatrix(!0,!1),as.at.set(0,-.36,0).applyMatrix4(De.bucket.matrixWorld),E&&(u.scoop=as.at);let W=as.fun>1.08&&u.fun<=1.08;as.fun=u.fun,!(!W||u.stage!=="go"||u.wet)&&(Mg(),Ye.puffs(pn.set(as.at.x,0,as.at.z),6),Ye.count("scoop"),as.dug>u.run&&(as.dug=-99),u.run-as.dug>45&&(u.tally.dig||0)<6&&(as.dug=u.run,Ye.count("dig"),Ye.treat(pn.set(as.at.x,.3,as.at.z),1+(u.tally.dig%3===0)),$o()))}let R1=(E,W,Y,be)=>{let xe=u.scoop;return!!xe&&Xl(W-xe.x,(Y-xe.y)*.9,be-xe.z)<(Qn(E)?1.8:1.3)};function Zl(E){u.time+=E,Mt.uTime.value=u.time,lu(E),U_(E);let W=u.mode!=="title",Y=u.mode==="drive"||u.mode==="both",be=ln.leap(),xe=u.mode==="drive"?13:u.mode==="both"?10:u.mode==="collect"?8.5:8;u.slowT=Dn(0,u.slowT-E),u.shock=Dn(0,u.shock-E),N_(E),xe*=1+(u.mode==="collect"?.3:.5)*ei.k,u.wet&&!ie.up&&(xe=yi(xe,8.5)),u.slowT>0&&(xe=yi(xe,u.slowV));let ve=xe;W&&(xe=ln.speed(xe)),ie.dash>0&&(ie.dash-=E,xe=Dn(xe,15.5));let lt=u.turn>0;lt&&(xe=yi(xe,4.2)),u.speed+=(xe-u.speed)*Es(u.slowT>0||xe<ve?7:ei.t>0?3:1.7,E),xe===0&&u.speed<.05&&(u.speed=0),u.bump>0&&(u.speed=0,u.bump=u.bump<.6?0:u.bump*Yl(-4.6*E),u.bump||(u.nose=0)),be>=0&&(u.speed=0);let Xe=be>=0?P_(be):null;Xe?u.from||(u.from={o:u.o,run:u.run}):u.from=null,Xe&&(u.vo=0,u.o=zn(u.from.o,0,Xe.along));let ht=1.2*Kt(u.time*.5),Bt=null;Y&&((It.l||It.r)&&st.on&&performance.now()-(It.t||0)>1300&&(It.l=It.r=0),(It.l||It.r)&&u.stage==="go"&&(Lt.x=Un(Lt.x+(It.r-It.l)*E*1.4,-.75,.75),Lt.seen=Lt.steer=!0),st.x?(Bt=u.f*Math.sign(st.x)*Math.pow(Jt(st.x),1.4),ht=u.o+Bt*3,Lt.steer=!1):Lt.seen&&Lt.steer!==!1?ht=u.f*Lt.x*i.aspect*.4245*10.5/(1-Ot):(ht=st.on?u.o:0,st.on&&(Bt=0)),ht=Un(ht,-ln.edge(-1),ln.edge(1)));let $n=ht;W&&(ht=ln.drift(ht));let zi=Y&&u.stage==="go"&&ht===$n,Ei=Math.sign(u.vo),ds=W&&zi?T.slip:0,rn=Ei&&u.o*Ei>ln.edge(Ei)-.6?1:1-.62*ds,Hn;if(zi&&Bt!==null){let Q=Un(Bt*6.5,(-ln.edge(-1)-u.o)*3,(ln.edge(1)-u.o)*3);Hn=(Q-u.vo)*(Jt(Q)<Jt(u.vo)?8:5)*rn,u.skid=Q-u.vo}else{let Q=zi?4.4:Y&&u.stage==="go"?6.5:2.4,Qt=(ht-u.o)*Q/2;Hn=((zi?Un(Qt,-7.5,7.5):Qt)-u.vo)*2*Q*rn,u.skid=Un(Qt,-7.5,7.5)-u.vo}let or=u.f;lt&&(u.turn=Dn(0,u.turn-E),u.spin=u.from0+u.swing*Si*Os(1-u.turn/ui),or=Ms(u.spin),u.f=or<0?-1:1,Hn=0,u.skid=0,u.vo=-Kt(u.spin)*u.speed,ht=u.o,!u.turn&&Jt(u.spin)>4&&(u.look-=u.spin,u.spin=0)),u.asked>0&&(u.asked-=E,Yn()),u.look+=(u.spin-u.look)*Es(lt?3.2:4.5,E),u.back=W&&Ms(u.look)<0,u.f<0&&!lt&&(u.run<14||!mt.some(Q=>!Q.gone&&an(Q)&&St(Q)>-3&&St(Q)<170)&&!((u.roam-=E)>0))?(u.done1=(u.done1||0)+E)>.35&&(u.done1=0,X()):u.done1=0,u.drift+=(Un(u.skid*u.f*.055,-.26,.26)*ds-u.drift)*Es(6,E),u.vo=Un(u.vo+Hn*E,-11,11),u.stage==="go"||be>=0?u.o+=u.vo*E:u.vo=0;{let Q=(u.speed*or-u.bump*u.f)*E;u.s+=Q,u.run+=Q}let qa=u.s>hn?1:u.s<0?-1:0;if(qa){let Q=qa*hn;u.s-=Q,W||(u.run-=Q);for(let Qt of mt)Qt.from&&(Qt.from.z+=Q),Qt.to&&(Qt.to.z+=Q);for(let Qt of[Ct,Wt,Ft])for(let kn of Qt)kn.z+=Q;ln.shift(Q)}Fn(E),(u.y>0||u.vy>0)&&(u.vy-=17*E,u.y+=u.vy*E,u.y<=0&&(u.y=0,ie.up&&u.vy<-5?(u.vy=0,D_()):u.vy<-2.4?(u.vy*=-.38,u.y=.01,os(),Jt(u.o)<qn&&!u.wet&&Ye.puffs(pn.set(mn(u.s)+u.o,0,-u.s+1),5)):u.vy=0));let di=Ls(u.s),ar=mn(u.s)+u.o,Kr=-u.s,V_=ql(di*Dn(u.speed,1)+(lt?0:u.f*u.vo),Dn(u.speed,1));u.yaw+=(V_-u.yaw)*Es(16,E),u.steer+=((lt?-.55*u.swing:Un(u.f*(ht-u.o)*.16+(Ls(u.s+6*u.f)-di)*1.2,-.55,.55))-u.steer)*Es(18,E),u.lean+=((lt?.08*u.swing*Kt(Si*u.turn/ui):Un(-Hn*u.f*.0016,-.09,.09))-u.lean)*Es(9,E);let N1=Jt(u.o)<qn-.6,pp=N1?.012:.03,Vn=u.time;ln.lead(E,Vn);let ji=Xe?null:u.fly,du=Xe?Xe.y+u.high*Xe.along:u.y+(ji?ji.y+(ji.z?Is(ar,Kr)-Is(ar,Kr+ji.z):0):0),Kh=Xe?Kr-Xe.along*(oi-1.5-u.from.run):Kr+(ji?ji.z:0),jh=Xe?zn(ar,mn(u.s+oi-u.run),Xe.along):ar;M.visible=be<1,u.whirl=Dn(0,u.whirl-E);let Kl=(u.spin-u.yaw-u.drift+4*Si*(u.whirl>0?Os(1-u.whirl/1.5):0))*(Xe?1-Xe.along:1);K(jh,Kh,Kl,Xe?1-Xe.along:ji&&ji.on?0:1,E),M.position.set(jh,du+I.y,Kh),Xe?M.rotation.set(Xe.pitch,Kl,Xe.roll,"YXZ"):(u.tilt+=((u.y>.02?u.nose:0)-u.tilt)*Es(11,E),M.rotation.set(Un(u.vy*.02,-.12,.12)+u.tilt+(u.tall||De.c.walks?0:I.pitch),Kl,u.tall||De.c.walks?0:I.roll,"YXZ")),J(ji),ee.position.set(jh-Nn[0]*du*.6,.055,Kh-Nn[2]*du*.6),ee.rotation.y=Ie.rotation.y=Pe.shade.rotation.y=Kl-(Ms(u.spin)<0?Si:0),Ie.position.copy(ee.position),Pe.shade.position.copy(ee.position),Pe.shade.visible=be<.36&&!!De.shadow&&!(ji&&ji.on),ge.position.copy(ee.position),ge.rotation.y=Ie.rotation.y+ie.face,ge.visible=be<.36&&ie.k>.4,ge.scale.setScalar(Un(ie.k*1.4-.4,.1,1)),ee.visible=be<.36&&!B&&ie.k<=.4&&!(ji&&ji.on),Ie.visible=be<.36&&De===fe&&!(ji&&ji.on),Ue.t<1.5&&De.fleece&&(Ue.t+=E,De.fleece.scale.setScalar(Dn(.4,1-Yl(-Ue.t*5)*Ms(Ue.t*16)*.5)));let mp=yi(1,u.speed/6),W_=pp*(Kt(Vn*21)+Kt(Vn*33.7))*mp+.006*Kt(Vn*40)+.012,{c:Xa}=De,G_=Xa.walks||Xa.float!==void 0;for(let Q of De.halves)G_?(Q.shell.rotation.set(0,0,Xa.bank?0:-u.lean*1.2),Q.shell.position.y=(Xa.float||0)*(1+.35*Kt(Vn*2.3))*(Xe?1-Xe.along:1)):(Q.shell.rotation.set(pp*.35*Kt(Vn*17)*mp,0,-u.lean*(Xa.bank?0:1)+pp*.4*Kt(Vn*13.3)*mp),Q.shell.position.y=W_+.9*Jt(Q.shell.rotation.z)+1.7*Jt(Q.shell.rotation.x));if(Xa.bank&&(De.root.rotation.z=u.lean*Xa.bank*(Xe?1-Xe.along:1)),fu)for(let Q of P)Q.shell.rotation.z+=fu*Kt(Vn*47);if(De.halves.length>1){let[Q,Qt]=De.halves;Q.g.position.z=-u.gap,Qt.g.position.z=u.gap*.85,Q.g.rotation.x=Un(u.gap,-.2,1.3)*.14,Qt.g.rotation.x=-Un(u.gap,-.2,1.3)*.12,De.part&&De.part(u.gap>.01)}if(M.scale.z=u.gap<0?1+u.gap:1,u.wheel-=u.speed*E/.52,De.wheels.forEach((Q,Qt)=>{Q.w.rotation.x=u.wheel*.52/(Q.r||.52),Q.hub.rotation.y=(B?Q.steers:Qt<2)?-u.steer:0}),u.fun=Dn(0,(u.fun||0)-E),B){let Q=ln.friend,Qt=null;if(Q){let Hi=ql(-(Q.x-jh),-(Q.z-Kh));Qt=Un(ql(Kt(Hi-Kl),Ms(Hi-Kl)),-1.25,1.25)}let kn={speed:u.speed,steer:u.steer,lean:u.lean,up:du-(ji?ji.y:0),brace:!!(ji&&ji.on),shock:u.shock>0,party:u.party>0,look:Qt,dive:Xe?Xe.along:0,low:!W,fun:u.fun,...De.bucket?z_(E,Vn,Y&&u.stage==="go"&&!Xe):null};De===fe&&($e.root.rotation.z=-u.lean*1.2,$e.root.position.y=Xe?-.9*Xe.along:0),(De===fe?$e.step(E,Vn,kn):De.move(E,Vn,kn))&&W&&(De===fe?Tg:Hg)(u.foot=!u.foot),u.scoop=null,De.bucket&&W&&!Xe&&B_(Y&&u.stage==="go")}ie.up||Le.step(E,Vn,u.speed,u.steer,Un(-u.face,-1.2,1.2)),F_(E,Vn,Xe?0:du,be),oe(E,Vn),u.tip>0&&(u.tip-=E)<=0&&(Yt("tip").className="");let jl=u.grab>0&&u.target?u.target:null,U1=1e9;if(!jl&&W)for(let Q of mt){let Qt=St(Q);!Q.gone&&!Q.low&&an(Q)&&Q.fly<0&&Q.pay<0&&Q.drop>=1&&Qt>-2&&Qt<26&&Qt<U1&&(U1=Qt,jl=Q)}u.grab=Dn(0,u.grab-E),u.party=Dn(0,u.party-E),M.updateMatrixWorld();let Ql=.35*Kt(Vn*.6),Qh=0,pu=0,q_=0;if(jl){let Q=Nt(jl);fs.set(dn(jl),jl.y,-Q),Ce.worldToLocal(fs),Ql=Un(ql(fs.x,-fs.z+1.5)*1.15,-1.7,1.7),pu=Un(1-(Xl(fs.x,fs.z)-3)/14,.25,1),Qh=Un((fs.y-1)*.12,0,.5)}u.mode==="title"&&(Ql=Kt(Vn*.7)*.5),ln.lookAtStall?(Ql=1.25,Qh=.15,pu=0):(u.stage==="chest"||u.stage==="open"||u.stage==="end")&&(Ql=0,pu=0),u.party>0&&(Ql=u.party>.5?Si-.35:0),U(u.stage==="shop"),u.hat!==ce&&(ce=u.hat,le.setHat(u.hat?d[u.hat]:null,u.hat==="mine"?(Qs[pt.looks[0].hat]||{}).over:xv(u.hat).over,u.hat==="mine"?(Qs[pt.looks[0].hat]||{}).m:u.hat)),le.sway(Vn,u.speed*.5),re.head.rotation.y=Un(-u.steer*.7,-.4,.4),u.face+=(Ql-u.face)*Es(u.party?7:8,E),j.rotation.y=-u.face,qe.rotation.set(-Qh*.6,0,.05*Kt(Vn*3)),le.legs.rotation.y=-u.face*.75;let F1=0,Ya=0;Ge.t>=0&&(Ge.t+=E,Ya=yi(1,Ge.t/Ge.long),F1=(sn+.9*(Ge.long-kt))*(1-Math.pow(Jt(2*Ya-1),2+2.4*(Ge.long-kt))),Ya>=1&&(Ge.t=-1,Ge.land=0,os())),Ge.land+=E,(u.party>0||u.stage!=="go")&&(Ge.land=9);let gp=Ge.t>=0&&Ge.kind===1?-2*Si*Os((Ya-.12)/.72):0,X_=Ge.t>=0&&Ge.kind===2?2*Si*Os((Ya-.08)/.8):0,O1=Ge.t>=0&&Ge.kind===3?Kt(Ya*Si):0,xp=Ge.t>=0?-.1*Kt(yi(1,Ya*3)*Si)-.2*O1:Ge.land<.6?.2*Yl(-Ge.land*7)*Ms(Ge.land*22):0;Ce.rotation.set(gp,X_,.35*O1*Kt(Vn*20)),Ce.scale.set(1+xp*.5,1-xp,1+xp*.5),Ce.position.x=Je[0],Ce.position.z=Je[2]-1*Kt(gp),Ce.position.y=Je[1]+F1+1*(1-Ms(gp))+(u.party>0&&Ge.t<0?Jt(Kt(Vn*9))*.28:0)+(B||ie.up?0:Dn(0,z.position.y));let ef=u.grab>0;je.forEach((Q,Qt)=>{let kn=Qt?1:-1,Hi=Qt===1;q_=Hi,u.shock>0?fs.set(kn*(.35+.1*Kt(Vn*30)),1,-.1):Ge.t>=0?fs.set(kn*(Ge.kind===0?1.1:Ge.kind===3?.25:.45),Ge.kind===3?.2:1,Ge.kind===3?-.9:-.1):u.brace?fs.set(kn*.16,1,.02):u.five===kn?fs.set(kn*.95,.85+.12*Kt(Vn*9),-.35):u.hold&&Hi?fs.set(.42+.22*Kt(Vn*9),1,-.25):u.party>0?fs.set(kn*(.55+.25*Kt(Vn*16)),1,.1):u.mode==="title"&&Hi?fs.set(.75+.35*Kt(Vn*7),1,-.2):Hi&&(pu>0||ef)?fs.set(.25,zn(-.1,.75,ef?1:pu)+Qh,ef?-1.1:-.75):fs.set(kn*.85,-.75+.08*Kt(Vn*5),.15),$h.setFromUnitVectors(I_,fs.normalize()),Q.quaternion.slerp($h,Es(ef?26:9,E))}),je[1].updateWorldMatrix(!0,!1),sa.set(0,-.55,0).applyMatrix4(je[1].matrixWorld),Be.step(E,Vn);let k1=(Q,Qt,kn,Hi,ra,Li)=>{Q.drop=1,V(Q,!0,1),!(Q.fly<0)&&(pn.set(Qt,kn,Hi),Be.hatch>=-.9?(Q.fly=-1,Q.dur=0,Ae(Q,pn)):Be.bite(Q,pn,Q.big,cp.set(0,ra,Li)))};dt=u.mode==="collect"&&Lt.seen&&u.stage==="go"?nt():null;let mu=u.camYaw-u.look,Y_=lt||Jt(u.spin-u.look)>.3,yp=[0,0,0,0,0,0],Mr=0,vp=0,z1=0;if(mt.forEach(Q=>{if(Q.gone)return;let Qt=St(Q);if(Q.fly<0&&Q.pay<0&&Q.drop>=1&&(Qt>95||Qt<(Y_?-95:-12)))return;let kn=Nt(Q),Hi=.22*Kt(Q.i*2.3),ra=1+.045*Kt(Q.i*3.7),Li=dn(Q),ls=Q.y+(Qn(Q)?3.4*Os(ie.k):0)+.12*Kt(Vn*2.6+Q.i),ps=-kn,Ti=1,oa=.55*Kt(Vn*2.1+Q.i*.8);if(Q.pay>=0){Q.wait-=E,Q.wait<0&&(Q.pay+=E/.55);let Qi=yi(1,Q.pay);Li=zn(Q.from.x,Q.to.x,Qi),ls=zn(Q.from.y,Q.to.y,Qi)+Kt(Qi*Si)*1.6,ps=zn(Q.from.z,Q.to.z,Qi),Ti=Q.pay>0?.75:0,oa=Qi*10,Q.pay>=1&&(Q.pay=-1,Q.gone=!0,Ti=0)}else if(Q.drop<1){Q.wait-=E,Q.wait<0&&(Q.drop=yi(1,Q.drop+E/.75));let Qi=Q.drop;Li=zn(Q.from.x,Li,Qi),ps=zn(Q.from.z,ps,Qi),ls=zn(Q.from.y,Q.y,Qi)+Kt(Qi*Si)*3,Ti=Q.wait<0?yi(1,Qi*8):0,oa=Qi*12,Qi>.12&&Qi<1&&Be.takes(Q,Li,-ps,ls)&&k1(Q,Li,ls,ps,oa-mu,Hi)}else if(Q.fly<0){let Qi=Ge.t>=0&&u.stage==="go",Ao=Jt(Li-ar);if(Be.takes(Q,Li,kn,ls)?k1(Q,Li,ls,ps,oa-mu,Hi):Q.low||((Qn(Q)?Qi&&Jt(Qt)<3.2&&Ao<4.2||R1(Q,Li,ls,ps):Y&&u.stage==="go"&&Jt(Qt-.6)<2.3&&Ao<2.7+1.3*ie.k||R1(Q,Li,ls,ps))?V(Q,!0):Qi&&u.mode==="collect"&&!Qn(Q)&&an(Q)&&!Ge.got&&Qt>-3&&Qt<10&&(Ge.got=!0,V(Q))),Q.gone)return;Q.fly<0&&(Q.big+=((Q===dt?1.4:u.mode==="collect"?1.12:1)-Q.big)*Es(14,E)),Ti=u.mode==="title"?0:Q.big*Un((95-Jt(Qt))/15,0,1)}if(Q.gone)return;if(Q.fly>=0&&Q.by){if(Q.fly+=E/Q.dur,Ti=Be.gulp(Q,yi(1,Q.fly),pn,$h),Li=pn.x,ls=pn.y,ps=pn.z,Q.fly>=1){Q.fly=-1,Q.dur=0,Be.ate(),Ae(Q,Be.lips(pn));return}}else if(Q.fly>=0){let Qi=Q.from.distanceTo(sa);Q.dur=Q.dur&&Q.fly>0?Q.dur:Un(Qi*.018,.2,.5),Q.fly+=E/Q.dur;let Ao=yi(1,Q.fly),of=Ao*Ao*(3-2*Ao);Li=zn(Q.from.x,sa.x,of),ls=zn(Q.from.y,sa.y+.35,of)+Kt(Ao*Si)*.8,ps=zn(Q.from.z,sa.z,of),Ti=zn(Q.big,.55,of),oa=Ao*9,ls=Be.over(Li,ls,ps,Ti,Ao),u.grab=Dn(u.grab,.1),u.target=Q,Q.fly>=1&&(Q.fly=-1,Q.dur=0,Ae(Q,sa),Ti=0)}if(Qt<0&&Ti>0&&(Ti*=Un((Xl(i.position.x-Li,i.position.y-ls,i.position.z-ps)-1.6)/3,0,1)),Ti<.01||Q.gone||Mr>=ct)return;let tb=Mr++,Ep=Q.i%3+(Jt(Qt)>24?3:0);Q.kind==="loon"?yp[Ep]<6&&Wa(fn[Ep],yp[Ep]++,Li,ls,ps,Ti,Ti,Ti,.05*Kt(Vn*1.7+Q.i),oa*.6-mu,.1*Kt(Vn*1.3+Q.i*2)):Q.fly>=0&&Q.by?nn.setMatrixAt(vp++,w1.compose(To.set(Li,ls,ps),$h,S1.set(Ti,Ti*ra,Ti))):Q.fly<0&&Jt(Qt)>24?Wa(Ut,z1++,Li,ls,ps,Ti,Ti*ra,Ti,0,-mu+oa,Hi):Wa(nn,vp++,Li,ls,ps,Ti,Ti*ra,Ti,0,-mu+oa,Hi);let q1=ls/Nn[1];Wa(ke,tb,Li-Nn[0]*q1,0,ps-Nn[2]*q1,1.5*Ti,1,1.15*Ti)}),fn.forEach((Q,Qt)=>{Q.count=yp[Qt],Q.instanceMatrix.needsUpdate=!0}),ke.count=Mr,nn.count=vp,Ut.count=z1,Ut.instanceMatrix.needsUpdate=nn.instanceMatrix.needsUpdate=ke.instanceMatrix.needsUpdate=!0,u.puffT-=E,u.puffT<=0&&T.wet>.35&&!u.wet&&u.speed>3&&u.y<.1&&be<0){u.puffT=.11-.07*yi(1,Jt(u.drift)*4),u.side=!u.side;let Q=u.side?1:-1;Ye.drops(pn.set(ar+Q*1,.12,Kr+1.7*u.f),1,.9,!0)}if(u.puffT<=0&&N1&&!u.wet&&u.speed>1&&u.y<.1&&be<0){u.puffT=(lt?.14:.34)/u.speed,u.side=!u.side;let Q=Ct.find(Qt=>Qt.t>=Qt.life);if(Q){let Qt=u.side?1:-1,kn=Ms(u.yaw-u.spin),Hi=Kt(u.yaw-u.spin),ra=Qt*.98,Li=1.75+xi()*.3;Object.assign(Q,{t:0,life:.75+xi()*.5,x:ar+ra*kn-Li*Hi,y:.16,z:Kr+Li*kn+ra*Hi,vx:Qt*(.9+xi()*1.9)+u.vo*.4,vy:.5+xi()*1,vz:-u.speed*or*.8,size:.3+xi()*.32,r:xi()*6})}}Mr=0,Ct.forEach(Q=>{if(Q.t+=E,Q.t>=Q.life)return;let Qt=Mr++,kn=Q.t/Q.life,Hi=Q.size*yi(1,kn*5)*(.45+kn*1.5)*yi(1,(1-kn)*2.2);Q.vz*=Yl(-1.5*E),Q.vx*=Yl(-1.2*E),Q.x+=Q.vx*E,Q.y+=Q.vy*E,Q.z+=Q.vz*E,Wa(vn,Qt,Q.x,Q.y,Q.z,Hi,Hi*.86,Hi,Q.r+kn*1.5,Q.r,kn)}),vn.count=Mr,vn.instanceMatrix.needsUpdate=!0,Mr=0,Wt.forEach(Q=>{if(Q.t+=E,Q.t>=Q.life)return;let Qt=Mr++;Q.vy-=9*E,Q.x+=Q.vx*E,Q.y+=Q.vy*E,Q.z+=Q.vz*E;let kn=Q.size*yi(1,(1-Q.t/Q.life)*3);Wa(jt,Qt,Q.x,Q.y,Q.z,kn*1.25,kn*(.75+Qt%3*.15),kn,Q.t*7,Q.t*5,Qt)}),jt.count=Mr,jt.instanceMatrix.needsUpdate=!0,Mr=0,Ft.forEach(Q=>{if(Q.t+=E,Q.t>=Q.life||Q.y<0){Q.t=9;return}let Qt=Mr++;Q.vy-=12*E,Q.x+=Q.vx*E,Q.y+=Q.vy*E,Q.z+=Q.vz*E;let kn=Q.size*yi(1,(1-Q.t/Q.life)*3);Wa(Qe,Qt,Q.x,Q.y,Q.z,kn,kn*1.25,kn,Q.t*4,0,0)}),Qe.count=Mr,Qe.instanceMatrix.needsUpdate=!0;let _p=ln.step(E,Vn);if(_p&&!u.wet&&W&&Xc(),u.wet=_p&&!(ie.up&&u.y>.6),_p&&u.speed>1&&(u.sprayT=(u.sprayT||0)-E)<0){u.sprayT=.045,u.side=!u.side;let Q=u.side?1:-1;Ye.drops(pn.set(ar+Q*1.05,.15,Kr+(xi()-.4)*3),1,1.8)}let $_=(u.place!==2?1:W?.55:0)*ql(u.f*(mn(u.s+16*u.f)-mn(u.s)),16);u.camYaw+=($_-u.camYaw)*Es(3,E),u.view+=((W?1:0)-u.view)*Es(2.6,E),Jt(u.view-(W?1:0))<.002&&(u.view=W?1:0);let Er=u.view,$a=Dn(De.c.tall||0,1.25*Os(ie.k)),J_=zn(Si+.86+(u.place===2?0:.1*Kt(Vn*.25)),0,Er),Z_=zn(10.4+2.6*$a,9.3+2.4*$a+1.1*Dn(0,De.back-2.95),Er)+Kt(Er*Si)*2.5,K_=zn(2.3+.5*$a,4.7+2.1*$a,Er),j_=zn(1,Ot,Er),B1=(u.run-Fi.at)*u.f,Q_=W&&u.place===3&&gt.lane===1?Os((B1+14)/10)*Os((32-B1)/9):0,H1=mn(u.s)+j_*u.o,bp=u.camYaw-u.look,V1=bp+J_,W1=Z_+1.5*ei.k*Er;i.position.set(H1-Kt(V1)*W1,K_+.8*Kt(u.look)**2-ln.low()*zn(.7,2,De.c.tall||0)-Q_*2.1*$a,Kr+Ms(V1)*W1);let G1=zn(0,7,Er);$s.set(H1+Kt(bp)*G1,zn(.1+1.1*$a,1.15+.3*$a,Er),Kr-Ms(bp)*G1),i.lookAt($s);let wp=W&&ln.camera(M1,E1);if(u.peek+=((wp?1:0)-u.peek)*Es(ln.cutting?6:wp?2.6:3.2,E),!wp&&u.peek<.003&&(u.peek=0),u.peek>0){let Q=u.peek*u.peek*(3-2*u.peek);i.position.lerp(M1,Q),$s.lerp(E1,Q)}if(u.place===2&&(u.quake=Dn(0,u.quake-E*1.6),i.position.y+=oh(i.position.z)+.1*u.quake*Kt(Vn*38),$s.y+=oh($s.z)+.55*Er*(1-u.peek)),u.place===3){let Q=Is(ar,Kr),Qt=Is(i.position.x,i.position.z);i.position.y+=zn(Dn(zn(Q,Qt,.45),Qt-1.4),Q,u.peek),$s.y+=zn(zn(Q,Is($s.x,$s.z),.5),Q,u.peek)+1.1*ln.gaze(E)*(1-u.peek)}if(ie.up&&u.y>0&&!Xe&&(i.position.y+=.5*u.y*(1-u.peek),$s.y+=.62*u.y*(1-u.peek)),ie.quake>0&&(ie.quake=Dn(0,ie.quake-E*2.6),i.position.y+=.16*ie.quake*Kt(Vn*40)),Er<1){let Q=$s.x-i.position.x,Qt=$s.z-i.position.z,kn=Xl(Q,Qt);$s.x+=Qt/kn*1.15*(1-Er),$s.z-=Q/kn*1.15*(1-Er)}i.lookAt($s),i.updateMatrixWorld();let tf=Yt("hint"),nf=W&&ln.hint(pn);nf&&(pn.y+=Pc(pn.x,pn.z,i.position),pn.project(i),tf.style.transform=`translate(${((pn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-pn.y)/2*innerHeight).toFixed(1)}px)`),nf!==tf.on&&(tf.on=nf,tf.style.display=nf?"block":"none");let eb=u.mode==="collect",sf=Y&&pt.robot===1&&uu()||W&&eb&&u.stage==="go"&&u.f>0&&!lt&&Ge.t<0&&(ln.hungry||(u.tally.high||0)<5&&mt.some(Q=>!Q.gone&&Qn(Q)&&Q.fly<0&&St(Q)>-1&&St(Q)<9&&an(Q)&&Jt(dn(Q)-ar)<4.2)),rf=Yt("tap");sf&&(Ye.mateHead(pn),pn.y+=Pc(pn.x,pn.z,i.position),pn.project(i),rf.style.transform=`translate(${((pn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-pn.y)/2*innerHeight).toFixed(1)}px)`),sf!==rf.on&&(rf.on=sf,rf.className=sf?"on":"");let Sp=Y&&uu();Sp!==ie.shown&&(ie.shown=Sp,document.body.classList.toggle("botready",Sp));let Mp=W&&u.stage==="go"&&u.run<oi-58&&!ln.cutting&&!ln.tied&&(u.f<0||lt||u.run>14&&Bn());Mp!==u.able&&(u.able=Mp,document.body.classList.toggle("turnable",Mp)),v.update(u.s,i.position,Vn,!W,u.back),T.step(E),A0(W&&be<0&&!!De.c.engine&&!ie.up,Un(Jt(u.vo)/8,0,1),De.c.engine)}let H_=function(){this.array=null};for(let E of b)E.root.traverse(W=>{if(W.geometry&&W.geometry.boundingSphere)for(let Y of[...Object.values(W.geometry.attributes),W.geometry.index])Y&&Y.onUpload(H_)});n.addEventListener("webglcontextlost",()=>location.reload()),pt.car!=="ute"&&pt.car!=="dino"&&await Pe.load(pt.car).catch(()=>{pt.car="ute"});for(let E of b)E.showAll(!0);ze(fe),$e.colour([24,154,148]),me.visible=!0,Le.show(xr.map(E=>E.id)),Zl(.016),P.forEach(E=>{E.g.visible=!0}),Ie.visible=Pe.shade.visible=ge.visible=Ee.root.visible=Z.visible=at.visible=me.visible=Ue.visible=!0,Be.showAll(!0),ln.showAll(!0),T.showAll(!0);for(let E of[nn,Ut,ke,...fn,vn,jt,Qe])E.count=1;e.compile(t,i),e.render(t,i),b1(0),hi.step(.016),M.visible=!0,e.compile(hi.scene,hi.camera),hi.paint(),hi.close(),rr.dispose(),rr=null,T.showAll(!1),Pe.shade.visible=ge.visible=Ee.root.visible=Z.visible=at.visible=!1,Be.showAll(!1),ze(_e(pt.car)),me.visible=Ue.visible=!1,C(),Re(0),Te(0,!0),Zl(.016);for(let E of b)E.showAll(!1);ln.showAll(!1),N(pt.place),u.camYaw=Ls(u.s),ln.fresh(),T.force("sun"),Zl(.016),_n(),document.body.className="title",Yt("loading").remove();let dp=performance.now(),C1=0;window.ASSETS||fetch(M_("people.bin")).then(E=>E.ok?E.arrayBuffer():Promise.reject(E.status)).then(E=>{q=yg(ah(E)),hi.redress()}).catch(()=>{});function I1(E){requestAnimationFrame(I1);let W=Un((E-dp)/1e3,.001,.05);dp=E;let Y=performance.now();Eo.sound=_g(W),Eo.tick(E,C1),He.on?lu(W):hi.S.on?(lu(W),hi.step(W),hi.paint()):(u.paused?lu(W):Zl(W),e.render(t,i)),C1=performance.now()-Y}requestAnimationFrame(I1);let P1=e.getContext(),L1=P1.getExtension("WEBGL_debug_renderer_info"),D1=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);ae=`${D1?"Chromium "+D1[1]:"browser ?"} \xB7 ${L1?P1.getParameter(L1.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,te(),window.__game={jets:ei,fire:hu,yard:He,pad:lu,bot:Ee,B:ie,canStand:uu,noRoom:cu,standUp:Jh,foldUp:Zh,robotPress:A1,tailKey:at,flyKey:Z,fork:gt,gap:Kn,mid:ci,laneX:hl,hillAt:Is,split:Fn,wool:Ue,coinX:dn,layCoins:fi,heave:oh,ute:M,roadX:mn,settle:N,lands:b,mount:ze,ride:$e,garage:Pe,bring:Ve,quick:_e,get car(){return De},pal:Be,treats:Xn,toys:Le,spring:Ge,tap:li,turnRound:X,grabCoin:V,coinS:Nt,ahead:St,full:he,gift:me,about:te,get riding(){return B},G:u,coins:mt,renderer:e,stats:Eo,ptr:Lt,camera:i,step:Zl,scene:t,level:ln,go:se,act:Ye,choose:ot,stick:st,builder:hi,saved:pt,dress:C,buddy:le,driver:re,weather:T},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(E=>E.json()).then(({version:E})=>{E!==34&&new URLSearchParams(location.search).get("v")!==String(E)&&location.replace(`?v=${E}`)}).catch(()=>{})}uT().catch(n=>{g1(n&&n.message||n),Yt("loading")&&window.stuck()});})();
