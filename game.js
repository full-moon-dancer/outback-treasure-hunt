/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var w2=Object.defineProperty;var S2=(n,e)=>{for(var t in e)w2(n,t,{get:e[t],enumerable:!0})};var kx=0,bm=1,Fx=2;var sh=1,Ox=2,Wc=3,Ha=0,Ts=1,Ro=2,El=0,Gc=1,wm=2,Sm=3,Mm=4,Ud=5;var Tl=100,zx=101,Bx=102,Hx=103,Vx=104,rh=200,kd=201,Fd=202,Wx=203,Em=204,Tm=205,Gx=206,qx=207,Xx=208,Yx=209,$x=210,Jx=211,Zx=212,Kx=213,jx=214,nd=0,id=1,sd=2,Uc=3,rd=4,od=5,ad=6,ld=7,Am=0,Qx=1,ey=2,Co=0,Rm=1,Cm=2,Im=3,Pm=4,Lm=5,Dm=6,Nm=7;var Um=300,aa=301,Va=302,oh=303,ah=304,ka=1e3,Mo=1001,cd=1002,wi=1003,Od=1004;var km=1005;var Bi=1006,ty=1007;var Hr=1008;var br=1009,Fm=1010,Om=1011,qc=1012,zd=1013,io=1014,wr=1015,so=1016,Bd=1017,Hd=1018,Al=1020,zm=35902,Bm=35899,Hm=1021,Vm=1022,Js=1023,To=1026,Io=1027,Xc=1028,Vd=1029,Wa=1030,Wd=1031;var Gd=1033,lh=33776,ch=33777,uh=33778,hh=33779,qd=35840,Xd=35841,Yd=35842,$d=35843,Jd=36196,Zd=37492,Kd=37496,jd=37488,Qd=37489,fh=37490,e0=37491,t0=37808,n0=37809,i0=37810,s0=37811,r0=37812,o0=37813,a0=37814,l0=37815,c0=37816,u0=37817,h0=37818,f0=37819,d0=37820,p0=37821,m0=36492,g0=36494,x0=36495,y0=36283,v0=36284,dh=36285,_0=36286;var Bu=2300,ud=2301,Qf=2302,mm=2303,gm=2400,xm=2401,ym=2402;var ny=3200;var Wm=0,iy=1,la="",yr="srgb",bl="srgb-linear",Hu="linear",_i="srgb";var ed=7680;var sy=519,ry=512,oy=513,ay=514,Gm=515,ly=516,cy=517,qm=518,Xm=519,uy=35044,Rl=35048;var Ym="300 es",Or=2e3,Vu=2001;function M2(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var E2={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(E2.Float16Array=Float16Array);function T2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function kc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hy(){let n=kc("canvas");return n.style.display="block",n}var cx={},Fc=null;function $m(...n){let e="THREE."+n.shift();Fc?Fc("log",e,...n):console.log(e,...n)}function fy(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Mn(...n){n=fy(n);let e="THREE."+n.shift();if(Fc)Fc("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Sn(...n){n=fy(n);let e="THREE."+n.shift();if(Fc)Fc("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Eo(...n){let e=n.join(" ");e in cx||(cx[e]=!0,Mn(...n))}function dy(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var py={[nd]:nd,[sd]:ad,[rd]:rd,[Uc]:od,[id]:id,[ad]:sd,[ld]:ld,[od]:Uc},Ao=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Us=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xp=Math.PI/180,hd=180/Math.PI;function ph(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Us[n&255]+Us[n>>8&255]+Us[n>>16&255]+Us[n>>24&255]+"-"+Us[e&255]+Us[e>>8&255]+"-"+Us[e>>16&15|64]+Us[e>>24&255]+"-"+Us[t&63|128]+Us[t>>8&255]+"-"+Us[t>>16&255]+Us[t>>24&255]+Us[i&255]+Us[i>>8&255]+Us[i>>16&255]+Us[i>>24&255]).toLowerCase()}function jn(n,e,t){return Math.max(e,Math.min(t,n))}function A2(n,e){return(n%e+e)%e}function Yp(n,e,t){return(1-t)*n+t*e}function b0(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Jm(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function R2(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Jm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function C2(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Jm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var eg=class eg{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=jn(this.x,e.x,t.x),this.y=jn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=jn(this.x,e,t),this.y=jn(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(jn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};eg.prototype.isVector2=!0;var On=eg,ni=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,l){let a=i[s+0],u=i[s+1],g=i[s+2],m=i[s+3],d=r[o+0],y=r[o+1],_=r[o+2],T=r[o+3];if(m!==T||a!==d||u!==y||g!==_){let h=a*d+u*y+g*_+m*T;h<0&&(d=-d,y=-y,_=-_,T=-T,h=-h);let f=1-l;if(h<.9995){let v=Math.acos(h),b=Math.sin(v);f=Math.sin(f*v)/b,l=Math.sin(l*v)/b,a=a*f+d*l,u=u*f+y*l,g=g*f+_*l,m=m*f+T*l}else{a=a*f+d*l,u=u*f+y*l,g=g*f+_*l,m=m*f+T*l;let v=1/Math.sqrt(a*a+u*u+g*g+m*m);a*=v,u*=v,g*=v,m*=v}}e[t]=a,e[t+1]=u,e[t+2]=g,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,r,o){let l=i[s],a=i[s+1],u=i[s+2],g=i[s+3],m=r[o],d=r[o+1],y=r[o+2],_=r[o+3];return e[t]=l*_+g*m+a*y-u*d,e[t+1]=a*_+g*d+u*m-l*y,e[t+2]=u*_+g*y+l*d-a*m,e[t+3]=g*_-l*m-a*d-u*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,u=l(i/2),g=l(s/2),m=l(r/2),d=a(i/2),y=a(s/2),_=a(r/2);switch(o){case"XYZ":this._x=d*g*m+u*y*_,this._y=u*y*m-d*g*_,this._z=u*g*_+d*y*m,this._w=u*g*m-d*y*_;break;case"YXZ":this._x=d*g*m+u*y*_,this._y=u*y*m-d*g*_,this._z=u*g*_-d*y*m,this._w=u*g*m+d*y*_;break;case"ZXY":this._x=d*g*m-u*y*_,this._y=u*y*m+d*g*_,this._z=u*g*_+d*y*m,this._w=u*g*m-d*y*_;break;case"ZYX":this._x=d*g*m-u*y*_,this._y=u*y*m+d*g*_,this._z=u*g*_-d*y*m,this._w=u*g*m+d*y*_;break;case"YZX":this._x=d*g*m+u*y*_,this._y=u*y*m+d*g*_,this._z=u*g*_-d*y*m,this._w=u*g*m-d*y*_;break;case"XZY":this._x=d*g*m-u*y*_,this._y=u*y*m-d*g*_,this._z=u*g*_+d*y*m,this._w=u*g*m+d*y*_;break;default:Mn("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],u=t[2],g=t[6],m=t[10],d=i+l+m;if(d>0){let y=.5/Math.sqrt(d+1);this._w=.25/y,this._x=(g-a)*y,this._y=(r-u)*y,this._z=(o-s)*y}else if(i>l&&i>m){let y=2*Math.sqrt(1+i-l-m);this._w=(g-a)/y,this._x=.25*y,this._y=(s+o)/y,this._z=(r+u)/y}else if(l>m){let y=2*Math.sqrt(1+l-i-m);this._w=(r-u)/y,this._x=(s+o)/y,this._y=.25*y,this._z=(a+g)/y}else{let y=2*Math.sqrt(1+m-i-l);this._w=(o-s)/y,this._x=(r+u)/y,this._y=(a+g)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(jn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,u=t._z,g=t._w;return this._x=i*g+o*l+s*u-r*a,this._y=s*g+o*a+r*l-i*u,this._z=r*g+o*u+i*a-s*l,this._w=o*g-i*l-s*a-r*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let u=Math.acos(l),g=Math.sin(u);a=Math.sin(a*u)/g,t=Math.sin(t*u)/g,this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tg=class tg{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ux.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ux.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,u=2*(o*s-l*i),g=2*(l*t-r*s),m=2*(r*i-o*t);return this.x=t+a*u+o*m-l*g,this.y=i+a*g+l*u-r*m,this.z=s+a*m+r*g-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=jn(this.x,e.x,t.x),this.y=jn(this.y,e.y,t.y),this.z=jn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=jn(this.x,e,t),this.y=jn(this.y,e,t),this.z=jn(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-i*a,this.z=i*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $p.copy(this).projectOnVector(e),this.sub($p)}reflect(e){return this.sub($p.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(jn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tg.prototype.isVector3=!0;var he=tg,$p=new he,ux=new ni,ng=class ng{constructor(e,t,i,s,r,o,l,a,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,u)}set(e,t,i,s,r,o,l,a,u){let g=this.elements;return g[0]=e,g[1]=s,g[2]=l,g[3]=t,g[4]=r,g[5]=a,g[6]=i,g[7]=o,g[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[3],a=i[6],u=i[1],g=i[4],m=i[7],d=i[2],y=i[5],_=i[8],T=s[0],h=s[3],f=s[6],v=s[1],b=s[4],w=s[7],A=s[2],M=s[5],p=s[8];return r[0]=o*T+l*v+a*A,r[3]=o*h+l*b+a*M,r[6]=o*f+l*w+a*p,r[1]=u*T+g*v+m*A,r[4]=u*h+g*b+m*M,r[7]=u*f+g*w+m*p,r[2]=d*T+y*v+_*A,r[5]=d*h+y*b+_*M,r[8]=d*f+y*w+_*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],u=e[7],g=e[8];return t*o*g-t*l*u-i*r*g+i*l*a+s*r*u-s*o*a}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],u=e[7],g=e[8],m=g*o-l*u,d=l*a-g*r,y=u*r-o*a,_=t*m+i*d+s*y;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/_;return e[0]=m*T,e[1]=(s*u-g*i)*T,e[2]=(l*i-s*o)*T,e[3]=d*T,e[4]=(g*t-s*a)*T,e[5]=(s*r-l*t)*T,e[6]=y*T,e[7]=(i*a-u*t)*T,e[8]=(o*t-i*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,l){let a=Math.cos(r),u=Math.sin(r);return this.set(i*a,i*u,-i*(a*o+u*l)+o+e,-s*u,s*a,-s*(-u*o+a*l)+l+t,0,0,1),this}scale(e,t){return Eo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jp.makeScale(e,t)),this}rotate(e){return Eo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jp.makeRotation(-e)),this}translate(e,t){return Eo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ng.prototype.isMatrix3=!0;var Rn=ng,Jp=new Rn,hx=new Rn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fx=new Rn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function I2(){let n={enabled:!0,workingColorSpace:bl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_i&&(s.r=sa(s.r),s.g=sa(s.g),s.b=sa(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_i&&(s.r=Nc(s.r),s.g=Nc(s.g),s.b=Nc(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===la?Hu:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[bl]:{primaries:e,whitePoint:i,transfer:Hu,toXYZ:hx,fromXYZ:fx,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yr},outputColorSpaceConfig:{drawingBufferColorSpace:yr}},[yr]:{primaries:e,whitePoint:i,transfer:_i,toXYZ:hx,fromXYZ:fx,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yr}}}),n}var Kn=I2();function sa(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var vc,fd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{vc===void 0&&(vc=kc("canvas")),vc.width=e.width,vc.height=e.height;let s=vc.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=vc}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kc("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=sa(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(sa(t[i]/255)*255):t[i]=sa(t[i]);return{data:t,width:e.width,height:e.height}}else return Mn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},P2=0,Oc=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:P2++}),this.uuid=ph(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Zp(s[o].image)):r.push(Zp(s[o]))}else r=Zp(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Zp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Mn("Texture: Unable to serialize Texture."),{})}var L2=0,Kp=new he,$s=class n extends Ao{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Mo,s=Mo,r=Bi,o=Hr,l=Js,a=br,u=n.DEFAULT_ANISOTROPY,g=la){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:L2++}),this.uuid=ph(),this.name="",this.source=new Oc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=a,this.offset=new On(0,0),this.repeat=new On(1,1),this.center=new On(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kp).x}get height(){return this.source.getSize(Kp).y}get depth(){return this.source.getSize(Kp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Mn(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Mn(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Um)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ka:e.x=e.x-Math.floor(e.x);break;case Mo:e.x=e.x<0?0:1;break;case cd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ka:e.y=e.y-Math.floor(e.y);break;case Mo:e.y=e.y<0?0:1;break;case cd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$s.DEFAULT_IMAGE=null;$s.DEFAULT_MAPPING=Um;$s.DEFAULT_ANISOTROPY=1;var ig=class ig{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=jn(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,a=e.elements,u=a[0],g=a[4],m=a[8],d=a[1],y=a[5],_=a[9],T=a[2],h=a[6],f=a[10];if(Math.abs(g-d)<.01&&Math.abs(m-T)<.01&&Math.abs(_-h)<.01){if(Math.abs(g+d)<.1&&Math.abs(m+T)<.1&&Math.abs(_+h)<.1&&Math.abs(u+y+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(u+1)/2,w=(y+1)/2,A=(f+1)/2,M=(g+d)/4,p=(m+T)/4,E=(_+h)/4;return b>w&&b>A?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=M/i,r=p/i):w>A?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=M/s,r=E/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=p/r,s=E/r),this.set(i,s,r,t),this}let v=Math.sqrt((h-_)*(h-_)+(m-T)*(m-T)+(d-g)*(d-g));return Math.abs(v)<.001&&(v=1),this.x=(h-_)/v,this.y=(m-T)/v,this.z=(d-g)/v,this.w=Math.acos((u+y+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=jn(this.x,e.x,t.x),this.y=jn(this.y,e.y,t.y),this.z=jn(this.z,e.z,t.z),this.w=jn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=jn(this.x,e,t),this.y=jn(this.y,e,t),this.z=jn(this.z,e,t),this.w=jn(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ig.prototype.isVector4=!0;var yi=ig,dd=class extends Ao{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yi(0,0,e,t),this.scissorTest=!1,this.viewport=new yi(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new $s({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Bi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=e,a.height=t,a.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Oc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Es=class extends dd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Wu=class extends $s{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wi,this.minFilter=wi,this.wrapR=Mo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pd=class extends $s{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wi,this.minFilter=wi,this.wrapR=Mo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Nd=class Nd{constructor(e,t,i,s,r,o,l,a,u,g,m,d,y,_,T,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,u,g,m,d,y,_,T,h)}set(e,t,i,s,r,o,l,a,u,g,m,d,y,_,T,h){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=l,f[13]=a,f[2]=u,f[6]=g,f[10]=m,f[14]=d,f[3]=y,f[7]=_,f[11]=T,f[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nd().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/_c.setFromMatrixColumn(e,0).length(),r=1/_c.setFromMatrixColumn(e,1).length(),o=1/_c.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),l=Math.sin(i),a=Math.cos(s),u=Math.sin(s),g=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let d=o*g,y=o*m,_=l*g,T=l*m;t[0]=a*g,t[4]=-a*m,t[8]=u,t[1]=y+_*u,t[5]=d-T*u,t[9]=-l*a,t[2]=T-d*u,t[6]=_+y*u,t[10]=o*a}else if(e.order==="YXZ"){let d=a*g,y=a*m,_=u*g,T=u*m;t[0]=d+T*l,t[4]=_*l-y,t[8]=o*u,t[1]=o*m,t[5]=o*g,t[9]=-l,t[2]=y*l-_,t[6]=T+d*l,t[10]=o*a}else if(e.order==="ZXY"){let d=a*g,y=a*m,_=u*g,T=u*m;t[0]=d-T*l,t[4]=-o*m,t[8]=_+y*l,t[1]=y+_*l,t[5]=o*g,t[9]=T-d*l,t[2]=-o*u,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let d=o*g,y=o*m,_=l*g,T=l*m;t[0]=a*g,t[4]=_*u-y,t[8]=d*u+T,t[1]=a*m,t[5]=T*u+d,t[9]=y*u-_,t[2]=-u,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let d=o*a,y=o*u,_=l*a,T=l*u;t[0]=a*g,t[4]=T-d*m,t[8]=_*m+y,t[1]=m,t[5]=o*g,t[9]=-l*g,t[2]=-u*g,t[6]=y*m+_,t[10]=d-T*m}else if(e.order==="XZY"){let d=o*a,y=o*u,_=l*a,T=l*u;t[0]=a*g,t[4]=-m,t[8]=u*g,t[1]=d*m+T,t[5]=o*g,t[9]=y*m-_,t[2]=_*m-y,t[6]=l*g,t[10]=T*m+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(D2,e,N2)}lookAt(e,t,i){let s=this.elements;return gr.subVectors(e,t),gr.lengthSq()===0&&(gr.z=1),gr.normalize(),La.crossVectors(i,gr),La.lengthSq()===0&&(Math.abs(i.z)===1?gr.x+=1e-4:gr.z+=1e-4,gr.normalize(),La.crossVectors(i,gr)),La.normalize(),Af.crossVectors(gr,La),s[0]=La.x,s[4]=Af.x,s[8]=gr.x,s[1]=La.y,s[5]=Af.y,s[9]=gr.y,s[2]=La.z,s[6]=Af.z,s[10]=gr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[4],a=i[8],u=i[12],g=i[1],m=i[5],d=i[9],y=i[13],_=i[2],T=i[6],h=i[10],f=i[14],v=i[3],b=i[7],w=i[11],A=i[15],M=s[0],p=s[4],E=s[8],D=s[12],R=s[1],P=s[5],F=s[9],L=s[13],I=s[2],O=s[6],V=s[10],B=s[14],K=s[3],z=s[7],k=s[11],q=s[15];return r[0]=o*M+l*R+a*I+u*K,r[4]=o*p+l*P+a*O+u*z,r[8]=o*E+l*F+a*V+u*k,r[12]=o*D+l*L+a*B+u*q,r[1]=g*M+m*R+d*I+y*K,r[5]=g*p+m*P+d*O+y*z,r[9]=g*E+m*F+d*V+y*k,r[13]=g*D+m*L+d*B+y*q,r[2]=_*M+T*R+h*I+f*K,r[6]=_*p+T*P+h*O+f*z,r[10]=_*E+T*F+h*V+f*k,r[14]=_*D+T*L+h*B+f*q,r[3]=v*M+b*R+w*I+A*K,r[7]=v*p+b*P+w*O+A*z,r[11]=v*E+b*F+w*V+A*k,r[15]=v*D+b*L+w*B+A*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],u=e[13],g=e[2],m=e[6],d=e[10],y=e[14],_=e[3],T=e[7],h=e[11],f=e[15],v=a*y-u*d,b=l*y-u*m,w=l*d-a*m,A=o*y-u*g,M=o*d-a*g,p=o*m-l*g;return t*(T*v-h*b+f*w)-i*(_*v-h*A+f*M)+s*(_*b-T*A+f*p)-r*(_*w-T*M+h*p)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],u=e[6],g=e[10];return t*(o*g-l*u)-i*(r*g-l*a)+s*(r*u-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],u=e[7],g=e[8],m=e[9],d=e[10],y=e[11],_=e[12],T=e[13],h=e[14],f=e[15],v=t*l-i*o,b=t*a-s*o,w=t*u-r*o,A=i*a-s*l,M=i*u-r*l,p=s*u-r*a,E=g*T-m*_,D=g*h-d*_,R=g*f-y*_,P=m*h-d*T,F=m*f-y*T,L=d*f-y*h,I=v*L-b*F+w*P+A*R-M*D+p*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/I;return e[0]=(l*L-a*F+u*P)*O,e[1]=(s*F-i*L-r*P)*O,e[2]=(T*p-h*M+f*A)*O,e[3]=(d*M-m*p-y*A)*O,e[4]=(a*R-o*L-u*D)*O,e[5]=(t*L-s*R+r*D)*O,e[6]=(h*w-_*p-f*b)*O,e[7]=(g*p-d*w+y*b)*O,e[8]=(o*F-l*R+u*E)*O,e[9]=(i*R-t*F-r*E)*O,e[10]=(_*M-T*w+f*v)*O,e[11]=(m*w-g*M-y*v)*O,e[12]=(l*D-o*P-a*E)*O,e[13]=(t*P-i*D+s*E)*O,e[14]=(T*b-_*A-h*v)*O,e[15]=(g*A-m*b+d*v)*O,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,l=e.y,a=e.z,u=r*o,g=r*l;return this.set(u*o+i,u*l-s*a,u*a+s*l,0,u*l+s*a,g*l+i,g*a-s*o,0,u*a-s*l,g*a+s*o,r*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,u=r+r,g=o+o,m=l+l,d=r*u,y=r*g,_=r*m,T=o*g,h=o*m,f=l*m,v=a*u,b=a*g,w=a*m,A=i.x,M=i.y,p=i.z;return s[0]=(1-(T+f))*A,s[1]=(y+w)*A,s[2]=(_-b)*A,s[3]=0,s[4]=(y-w)*M,s[5]=(1-(d+f))*M,s[6]=(h+v)*M,s[7]=0,s[8]=(_+b)*p,s[9]=(h-v)*p,s[10]=(1-(d+T))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=_c.set(s[0],s[1],s[2]).length(),l=_c.set(s[4],s[5],s[6]).length(),a=_c.set(s[8],s[9],s[10]).length();r<0&&(o=-o),jr.copy(this);let u=1/o,g=1/l,m=1/a;return jr.elements[0]*=u,jr.elements[1]*=u,jr.elements[2]*=u,jr.elements[4]*=g,jr.elements[5]*=g,jr.elements[6]*=g,jr.elements[8]*=m,jr.elements[9]*=m,jr.elements[10]*=m,t.setFromRotationMatrix(jr),i.x=o,i.y=l,i.z=a,this}makePerspective(e,t,i,s,r,o,l=Or,a=!1){let u=this.elements,g=2*r/(t-e),m=2*r/(i-s),d=(t+e)/(t-e),y=(i+s)/(i-s),_,T;if(a)_=r/(o-r),T=o*r/(o-r);else if(l===Or)_=-(o+r)/(o-r),T=-2*o*r/(o-r);else if(l===Vu)_=-o/(o-r),T=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=g,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=m,u[9]=y,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=T,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,r,o,l=Or,a=!1){let u=this.elements,g=2/(t-e),m=2/(i-s),d=-(t+e)/(t-e),y=-(i+s)/(i-s),_,T;if(a)_=1/(o-r),T=o/(o-r);else if(l===Or)_=-2/(o-r),T=-(o+r)/(o-r);else if(l===Vu)_=-1/(o-r),T=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=g,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=m,u[9]=0,u[13]=y,u[2]=0,u[6]=0,u[10]=_,u[14]=T,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Nd.prototype.isMatrix4=!0;var Dn=Nd,_c=new he,jr=new Dn,D2=new he(0,0,0),N2=new he(1,1,1),La=new he,Af=new he,gr=new he,dx=new Dn,px=new ni,ls=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],u=s[5],g=s[9],m=s[2],d=s[6],y=s[10];switch(t){case"XYZ":this._y=Math.asin(jn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-g,y),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-jn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(l,y),this._z=Math.atan2(a,u)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(jn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,y),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-jn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,y),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(jn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-g,u),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(l,y));break;case"XZY":this._z=Math.asin(-jn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-g,y),this._y=0);break;default:Mn("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return dx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dx,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return px.setFromEuler(this),this.setFromQuaternion(px,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ls.DEFAULT_ORDER="XYZ";var Gu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},U2=0,mx=new he,bc=new ni,Qo=new Dn,Rf=new he,Nu=new he,k2=new he,F2=new ni,gx=new he(1,0,0),xx=new he(0,1,0),yx=new he(0,0,1),vx={type:"added"},O2={type:"removed"},wc={type:"childadded",child:null},jp={type:"childremoved",child:null},Qp=!0,em=!0,zr=class n extends Ao{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U2++}),this.uuid=ph(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new he,t=new ls,i=new ni,s=new he(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dn},normalMatrix:{value:new Rn}}),this.matrix=new Dn,this.matrixWorld=new Dn,this.matrixAutoUpdate=Qp,this.matrixWorldAutoUpdate=em,this.matrixWorldNeedsUpdate=!1,this.layers=new Gu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bc.setFromAxisAngle(e,t),this.quaternion.multiply(bc),this}rotateOnWorldAxis(e,t){return bc.setFromAxisAngle(e,t),this.quaternion.premultiply(bc),this}rotateX(e){return this.rotateOnAxis(gx,e)}rotateY(e){return this.rotateOnAxis(xx,e)}rotateZ(e){return this.rotateOnAxis(yx,e)}translateOnAxis(e,t){return mx.copy(e).applyQuaternion(this.quaternion),this.position.add(mx.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gx,e)}translateY(e){return this.translateOnAxis(xx,e)}translateZ(e){return this.translateOnAxis(yx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qo.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Rf.copy(e):Rf.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Nu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qo.lookAt(Nu,Rf,this.up):Qo.lookAt(Rf,Nu,this.up),this.quaternion.setFromRotationMatrix(Qo),s&&(Qo.extractRotation(s.matrixWorld),bc.setFromRotationMatrix(Qo),this.quaternion.premultiply(bc.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Sn("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vx),wc.child=e,this.dispatchEvent(wc),wc.child=null):Sn("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(O2),jp.child=e,this.dispatchEvent(jp),jp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qo.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qo.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qo),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vx),wc.child=e,this.dispatchEvent(wc),wc.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nu,e,k2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nu,F2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let u=0,g=a.length;u<g;u++){let m=a[u];r(e.shapes,m)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,u=this.material.length;a<u;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),u=o(e.textures),g=o(e.images),m=o(e.shapes),d=o(e.skeletons),y=o(e.animations),_=o(e.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),u.length>0&&(i.textures=u),g.length>0&&(i.images=g),m.length>0&&(i.shapes=m),d.length>0&&(i.skeletons=d),y.length>0&&(i.animations=y),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(l){let a=[];for(let u in l){let g=l[u];delete g.metadata,a.push(g)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Eo('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qp}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Eo('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qp=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Eo('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),em}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Eo('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),em=e}};zr.DEFAULT_UP=new he(0,1,0);var Pt=class extends zr{constructor(){super(),this.isGroup=!0,this.type="Group"}},z2={type:"move"},zc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new he,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new he),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new he,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new he,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(let T of e.hand.values()){let h=t.getJointPose(T,i),f=this._getHandJoint(u,T);h!==null&&(f.matrix.fromArray(h.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=h.radius),f.visible=h!==null}let g=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],d=g.position.distanceTo(m.position),y=.02,_=.005;u.inputState.pinching&&d>y+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=y-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(z2)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},my={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qr={h:0,s:0,l:0},gl={h:0,s:0,l:0};function tm(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ii=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Kn.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Kn.workingColorSpace){return this.r=e,this.g=t,this.b=i,Kn.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Kn.workingColorSpace){if(e=A2(e,1),t=jn(t,0,1),i=jn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=tm(o,r,e+1/3),this.g=tm(o,r,e),this.b=tm(o,r,e-1/3)}return Kn.colorSpaceToWorking(this,s),this}setStyle(e,t=yr){function i(r){r!==void 0&&parseFloat(r)<1&&Mn("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Mn("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Mn("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yr){let i=my[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Mn("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sa(e.r),this.g=sa(e.g),this.b=sa(e.b),this}copyLinearToSRGB(e){return this.r=Nc(e.r),this.g=Nc(e.g),this.b=Nc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yr){return Kn.workingToColorSpace(ks.copy(this),e),Math.round(jn(ks.r*255,0,255))*65536+Math.round(jn(ks.g*255,0,255))*256+Math.round(jn(ks.b*255,0,255))}getHexString(e=yr){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Kn.workingColorSpace){Kn.workingToColorSpace(ks.copy(this),t);let i=ks.r,s=ks.g,r=ks.b,o=Math.max(i,s,r),l=Math.min(i,s,r),a,u,g=(l+o)/2;if(l===o)a=0,u=0;else{let m=o-l;switch(u=g<=.5?m/(o+l):m/(2-o-l),o){case i:a=(s-r)/m+(s<r?6:0);break;case s:a=(r-i)/m+2;break;case r:a=(i-s)/m+4;break}a/=6}return e.h=a,e.s=u,e.l=g,e}getRGB(e,t=Kn.workingColorSpace){return Kn.workingToColorSpace(ks.copy(this),t),e.r=ks.r,e.g=ks.g,e.b=ks.b,e}getStyle(e=yr){Kn.workingToColorSpace(ks.copy(this),e);let t=ks.r,i=ks.g,s=ks.b;return e!==yr?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Qr),this.setHSL(Qr.h+e,Qr.s+t,Qr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qr),e.getHSL(gl),Qr.s===0&&(Qr.h=gl.h),gl.s===0&&(gl.h=Qr.h);let i=Yp(Qr.h,gl.h,t),s=Yp(Qr.s,gl.s,t),r=Yp(Qr.l,gl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ks=new ii;ii.NAMES=my;var ra=class extends zr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ls,this.environmentIntensity=1,this.environmentRotation=new ls,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},eo=new he,ea=new he,nm=new he,ta=new he,Sc=new he,Mc=new he,_x=new he,im=new he,sm=new he,rm=new he,om=new yi,am=new yi,lm=new yi,qu=class n{constructor(e=new he,t=new he,i=new he){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),eo.subVectors(e,t),s.cross(eo);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){eo.subVectors(s,t),ea.subVectors(i,t),nm.subVectors(e,t);let o=eo.dot(eo),l=eo.dot(ea),a=eo.dot(nm),u=ea.dot(ea),g=ea.dot(nm),m=o*u-l*l;if(m===0)return r.set(0,0,0),null;let d=1/m,y=(u*a-l*g)*d,_=(o*g-l*a)*d;return r.set(1-y-_,_,y)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ta)===null?!1:ta.x>=0&&ta.y>=0&&ta.x+ta.y<=1}static getInterpolation(e,t,i,s,r,o,l,a){return this.getBarycoord(e,t,i,s,ta)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,ta.x),a.addScaledVector(o,ta.y),a.addScaledVector(l,ta.z),a)}static getInterpolatedAttribute(e,t,i,s,r,o){return om.setScalar(0),am.setScalar(0),lm.setScalar(0),om.fromBufferAttribute(e,t),am.fromBufferAttribute(e,i),lm.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(om,r.x),o.addScaledVector(am,r.y),o.addScaledVector(lm,r.z),o}static isFrontFacing(e,t,i,s){return eo.subVectors(i,t),ea.subVectors(e,t),eo.cross(ea).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return eo.subVectors(this.c,this.b),ea.subVectors(this.a,this.b),eo.cross(ea).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,l;Sc.subVectors(s,i),Mc.subVectors(r,i),im.subVectors(e,i);let a=Sc.dot(im),u=Mc.dot(im);if(a<=0&&u<=0)return t.copy(i);sm.subVectors(e,s);let g=Sc.dot(sm),m=Mc.dot(sm);if(g>=0&&m<=g)return t.copy(s);let d=a*m-g*u;if(d<=0&&a>=0&&g<=0&&a-g>0)return o=a/(a-g),t.copy(i).addScaledVector(Sc,o);rm.subVectors(e,r);let y=Sc.dot(rm),_=Mc.dot(rm);if(_>=0&&y<=_)return t.copy(r);let T=y*u-a*_;if(T<=0&&u>=0&&_<=0)return l=u/(u-_),t.copy(i).addScaledVector(Mc,l);let h=g*_-y*m;if(h<=0&&m-g>=0&&y-_>=0)return _x.subVectors(r,s),l=(m-g)/(m-g+(y-_)),t.copy(s).addScaledVector(_x,l);let f=1/(h+T+d);return o=T*f,l=d*f,t.copy(i).addScaledVector(Sc,o).addScaledVector(Mc,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Br=class{constructor(e=new he(1/0,1/0,1/0),t=new he(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(to.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(to.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=to.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,to):to.fromBufferAttribute(r,o),to.applyMatrix4(e.matrixWorld),this.expandByPoint(to);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cf.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Cf.copy(i.boundingBox)),Cf.applyMatrix4(e.matrixWorld),this.union(Cf)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,to),to.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Uu),If.subVectors(this.max,Uu),Ec.subVectors(e.a,Uu),Tc.subVectors(e.b,Uu),Ac.subVectors(e.c,Uu),!cm(B2,Ec,Tc,Ac,If)))return!1;Da.subVectors(Tc,Ec),Na.subVectors(Ac,Tc),xl.subVectors(Ec,Ac);let t=[0,-Da.z,Da.y,0,-Na.z,Na.y,0,-xl.z,xl.y,Da.z,0,-Da.x,Na.z,0,-Na.x,xl.z,0,-xl.x,-Da.y,Da.x,0,-Na.y,Na.x,0,-xl.y,xl.x,0];return cm(t,Ec,Tc,Ac,If)?(Pf.crossVectors(Da,Na),t=[Pf.x,Pf.y,Pf.z],cm(t,Ec,Tc,Ac,If)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,to).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(to).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(na[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),na[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),na[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),na[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),na[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),na[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),na[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),na[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(na),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},na=[new he,new he,new he,new he,new he,new he,new he,new he],to=new he,Cf=new Br,Ec=new he,Tc=new he,Ac=new he,Da=new he,Na=new he,xl=new he,Uu=new he,If=new he,Pf=new he,yl=new he,B2=[1,0,0,0,1,0,0,0,1];function cm(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){yl.fromArray(n,r);let l=s.x*Math.abs(yl.x)+s.y*Math.abs(yl.y)+s.z*Math.abs(yl.z),a=e.dot(yl),u=t.dot(yl),g=i.dot(yl);if(Math.max(-Math.max(a,u,g),Math.min(a,u,g))>l)return!1}return!0}var $i=new he,Lf=new On,H2=0,oi=class extends Ao{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=uy,this.updateRanges=[],this.gpuType=wr,this.version=0,this._normalizationScale=e!==void 0?Jm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Lf.fromBufferAttribute(this,t),Lf.applyMatrix3(e),this.setXY(t,Lf.x,Lf.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$i.fromBufferAttribute(this,t),$i.applyMatrix3(e),this.setXYZ(t,$i.x,$i.y,$i.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$i.fromBufferAttribute(this,t),$i.applyMatrix4(e),this.setXYZ(t,$i.x,$i.y,$i.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$i.fromBufferAttribute(this,t),$i.applyNormalMatrix(e),this.setXYZ(t,$i.x,$i.y,$i.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$i.fromBufferAttribute(this,t),$i.transformDirection(e),this.setXYZ(t,$i.x,$i.y,$i.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):R2(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):C2(e,this.array)}};var Xu=class extends oi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Yu=class extends oi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Xi=class extends oi{constructor(e,t,i){super(new Float32Array(e),t,i)}},V2=new Br,ku=new he,um=new he,Fa=class{constructor(e=new he,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):V2.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ku.subVectors(e,this.center);let t=ku.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ku,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(um.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ku.copy(e.center).add(um)),this.expandByPoint(ku.copy(e.center).sub(um))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},W2=0,Fr=new Dn,hm=new zr,Rc=new he,xr=new Br,Fu=new Br,wo=new he,Df=new he,Nf=new he,Ni=class n extends Ao{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W2++}),this.uuid=ph(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(M2(e)?Yu:Xu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Rn().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fr.makeRotationFromQuaternion(e),this.applyMatrix4(Fr),this}rotateX(e){return Fr.makeRotationX(e),this.applyMatrix4(Fr),this}rotateY(e){return Fr.makeRotationY(e),this.applyMatrix4(Fr),this}rotateZ(e){return Fr.makeRotationZ(e),this.applyMatrix4(Fr),this}translate(e,t,i){return Fr.makeTranslation(e,t,i),this.applyMatrix4(Fr),this}scale(e,t,i){return Fr.makeScale(e,t,i),this.applyMatrix4(Fr),this}lookAt(e){return hm.lookAt(e),hm.updateMatrix(),this.applyMatrix4(hm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rc).negate(),this.translate(Rc.x,Rc.y,Rc.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xi(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Mn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Br);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Sn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new he(-1/0,-1/0,-1/0),new he(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];xr.setFromBufferAttribute(r),this.morphTargetsRelative?(Df.addVectors(this.boundingBox.min,xr.min),Nf.addVectors(this.boundingBox.max,xr.max),this.boundingBox.expandByPoint(Df),this.boundingBox.expandByPoint(Nf)):(this.boundingBox.expandByPoint(xr.min),this.boundingBox.expandByPoint(xr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Sn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Sn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new he,1/0);return}if(e){let i=this.boundingSphere.center;if(xr.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];Fu.setFromBufferAttribute(l),this.morphTargetsRelative?(Df.addVectors(xr.min,Fu.min),Nf.addVectors(xr.max,Fu.max),xr.expandByPoint(Df),xr.expandByPoint(Nf)):(xr.expandByPoint(Fu.min),xr.expandByPoint(Fu.max))}xr.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)wo.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(wo));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let u=0,g=l.count;u<g;u++)wo.fromBufferAttribute(l,u),a&&(Rc.fromBufferAttribute(e,u),wo.add(Rc)),s=Math.max(s,i.distanceToSquared(wo))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Sn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Sn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new oi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let l=[],a=[],u=new Uint8Array(i.count);for(let D=0;D<i.count;D++)l[D]=new he,a[D]=new he;let g=new he,m=new he,d=new he,y=new On,_=new On,T=new On,h=new he,f=new he;function v(D,R,P){u[D]=u[R]=u[P]=1,g.fromBufferAttribute(i,D),m.fromBufferAttribute(i,R),d.fromBufferAttribute(i,P),y.fromBufferAttribute(r,D),_.fromBufferAttribute(r,R),T.fromBufferAttribute(r,P),m.sub(g),d.sub(g),_.sub(y),T.sub(y);let F=1/(_.x*T.y-T.x*_.y);isFinite(F)&&(h.copy(m).multiplyScalar(T.y).addScaledVector(d,-_.y).multiplyScalar(F),f.copy(d).multiplyScalar(_.x).addScaledVector(m,-T.x).multiplyScalar(F),l[D].add(h),l[R].add(h),l[P].add(h),a[D].add(f),a[R].add(f),a[P].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let D=0,R=b.length;D<R;++D){let P=b[D],F=P.start,L=P.count;for(let I=F,O=Math.min(e.count,F+L);I<O;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let w=new he,A=new he,M=new he,p=new he;function E(D){M.fromBufferAttribute(s,D),p.copy(M);let R=l[D];w.copy(R),w.sub(M.multiplyScalar(M.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(p.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(p,w).normalize()),A.crossVectors(p,R);let F=A.dot(a[D])<0?-1:1;o.setXYZW(D,w.x,w.y,w.z,F)}for(let D=0,R=i.count;D<R;++D)u[D]&&E(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new oi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,y=i.count;d<y;d++)i.setXYZ(d,0,0,0);let s=new he,r=new he,o=new he,l=new he,a=new he,u=new he,g=new he,m=new he;if(e)for(let d=0,y=e.count;d<y;d+=3){let _=e.getX(d+0),T=e.getX(d+1),h=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,T),o.fromBufferAttribute(t,h),g.subVectors(o,r),m.subVectors(s,r),g.cross(m),l.fromBufferAttribute(i,_),a.fromBufferAttribute(i,T),u.fromBufferAttribute(i,h),l.add(g),a.add(g),u.add(g),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(T,a.x,a.y,a.z),i.setXYZ(h,u.x,u.y,u.z)}else for(let d=0,y=t.count;d<y;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),g.subVectors(o,r),m.subVectors(s,r),g.cross(m),i.setXYZ(d+0,g.x,g.y,g.z),i.setXYZ(d+1,g.x,g.y,g.z),i.setXYZ(d+2,g.x,g.y,g.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wo.fromBufferAttribute(e,t),wo.normalize(),e.setXYZ(t,wo.x,wo.y,wo.z)}toNonIndexed(){function e(l,a){let u=l.array,g=l.itemSize,m=l.normalized,d=new u.constructor(a.length*g),y=0,_=0;for(let T=0,h=a.length;T<h;T++){l.isInterleavedBufferAttribute?y=a[T]*l.data.stride+l.offset:y=a[T]*g;for(let f=0;f<g;f++)d[_++]=u[y++]}return new oi(d,g,m)}if(this.index===null)return Mn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let a=s[l],u=e(a,i);t.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let a=[],u=r[l];for(let g=0,m=u.length;g<m;g++){let d=u[g],y=e(d,i);a.push(y)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let u=o[l];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let u in a)a[u]!==void 0&&(e[u]=a[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let a in i){let u=i[a];e.data.attributes[a]=u.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let u=this.morphAttributes[a],g=[];for(let m=0,d=u.length;m<d;m++){let y=u[m];g.push(y.toJSON(e.data))}g.length>0&&(s[a]=g,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let u in s){let g=s[u];this.setAttribute(u,g.clone(t))}let r=e.morphAttributes;for(let u in r){let g=[],m=r[u];for(let d=0,y=m.length;d<y;d++)g.push(m[d].clone(t));this.morphAttributes[u]=g}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let u=0,g=o.length;u<g;u++){let m=o[u];this.addGroup(m.start,m.count,m.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var fm=new he,G2=new he,q2=new Rn,no=class{constructor(e=new he(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=fm.subVectors(i,t).cross(G2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(fm),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||q2.getNormalMatrix(e),s=this.coplanarPoint(fm).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},X2=0,wl=class extends Ao{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:X2++}),this.uuid=ph(),this.name="",this.type="Material",this.blending=Gc,this.side=Ha,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Em,this.blendDst=Tm,this.blendEquation=Tl,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ii(0,0,0),this.blendAlpha=0,this.depthFunc=Uc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ed,this.stencilZFail=ed,this.stencilZPass=ed,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Mn(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Mn(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ii().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new no().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new On().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new On().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ia=new he,dm=new he,Uf=new he,kf=new he,md=class{constructor(e=new he,t=new he(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ia)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ia.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ia.copy(this.origin).addScaledVector(this.direction,t),ia.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){dm.copy(e).add(t).multiplyScalar(.5),Uf.copy(t).sub(e).normalize(),kf.copy(this.origin).sub(dm);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Uf),l=kf.dot(this.direction),a=-kf.dot(Uf),u=kf.lengthSq(),g=Math.abs(1-o*o),m,d,y,_;if(g>0)if(m=o*a-l,d=o*l-a,_=r*g,m>=0)if(d>=-_)if(d<=_){let T=1/g;m*=T,d*=T,y=m*(m+o*d+2*l)+d*(o*m+d+2*a)+u}else d=r,m=Math.max(0,-(o*d+l)),y=-m*m+d*(d+2*a)+u;else d=-r,m=Math.max(0,-(o*d+l)),y=-m*m+d*(d+2*a)+u;else d<=-_?(m=Math.max(0,-(-o*r+l)),d=m>0?-r:Math.min(Math.max(-r,-a),r),y=-m*m+d*(d+2*a)+u):d<=_?(m=0,d=Math.min(Math.max(-r,-a),r),y=d*(d+2*a)+u):(m=Math.max(0,-(o*r+l)),d=m>0?r:Math.min(Math.max(-r,-a),r),y=-m*m+d*(d+2*a)+u);else d=o>0?-r:r,m=Math.max(0,-(o*d+l)),y=-m*m+d*(d+2*a)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(dm).addScaledVector(Uf,d),y}intersectSphere(e,t){if(e.radius<0)return null;ia.subVectors(e.center,this.origin);let i=ia.dot(this.direction),s=ia.dot(ia)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=i-o,a=i+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,l,a,u=1/this.direction.x,g=1/this.direction.y,m=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),g>=0?(r=(e.min.y-d.y)*g,o=(e.max.y-d.y)*g):(r=(e.max.y-d.y)*g,o=(e.min.y-d.y)*g),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),m>=0?(l=(e.min.z-d.z)*m,a=(e.max.z-d.z)*m):(l=(e.max.z-d.z)*m,a=(e.min.z-d.z)*m),i>a||l>s)||((l>i||i!==i)&&(i=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ia)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,l=this.direction,a=l.x,u=l.y,g=l.z,m=e.x-o.x,d=e.y-o.y,y=e.z-o.z,_=t.x-o.x,T=t.y-o.y,h=t.z-o.z,f=i.x-o.x,v=i.y-o.y,b=i.z-o.z,w=Math.abs(a),A=Math.abs(u),M=Math.abs(g),p,E,D,R,P,F,L,I,O,V,B,K;if(w>=A&&w>=M?(D=a,F=m,O=_,K=f,a>=0?(p=u,E=g,R=d,P=y,L=T,I=h,V=v,B=b):(p=g,E=u,R=y,P=d,L=h,I=T,V=b,B=v)):A>=M?(D=u,F=d,O=T,K=v,u>=0?(p=g,E=a,R=y,P=m,L=h,I=_,V=b,B=f):(p=a,E=g,R=m,P=y,L=_,I=h,V=f,B=b)):(D=g,F=y,O=h,K=b,g>=0?(p=a,E=u,R=m,P=d,L=_,I=T,V=f,B=v):(p=u,E=a,R=d,P=m,L=T,I=_,V=v,B=f)),D===0)return null;let z=p/D,k=E/D,q=1/D,Q=R-z*F,X=P-k*F,x=L-z*O,oe=I-k*O,ue=V-z*K,xe=B-k*K,te=ue*oe-xe*x,Ve=Q*xe-X*ue,je=x*X-oe*Q;if(s){if(te<0||Ve<0||je<0)return null}else if((te<0||Ve<0||je<0)&&(te>0||Ve>0||je>0))return null;let Je=te+Ve+je;if(Je===0)return null;let zt=q*(te*F+Ve*O+je*K);return(Je>0?zt<0:zt>0)?null:this.at(zt/Je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gd=class extends wl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ii(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ls,this.combine=Am,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bx=new Dn,vl=new md,Ff=new Fa,wx=new he,Of=new he,zf=new he,Bf=new he,Sx=new he,Mx=new he,Ex=new he,Hf=new On,Vf=new On,Wf=new On,pm=new yi,Gf=new yi,Tx=new he,qf=new he,St=class extends zr{constructor(e=new Ni,t=new gd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],l=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){Gf.setScalar(0);for(let u=0,g=o.length;u<g;u++){let m=a[u];m!==0&&(pm.fromBufferAttribute(o[u],t),l?Gf.addScaledVector(pm,m):Gf.addScaledVector(pm.sub(i),m))}i.add(Gf)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ff.copy(i.boundingSphere),Ff.applyMatrix4(r),vl.copy(e.ray).recast(e.near),!(Ff.containsPoint(vl.origin)===!1&&(vl.intersectSphere(Ff,wx)===null||vl.origin.distanceToSquared(wx)>(e.far-e.near)**2))&&(bx.copy(r).invert(),vl.copy(e.ray).applyMatrix4(bx),!(i.boundingBox!==null&&vl.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vl)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,u=r.attributes.uv,g=r.attributes.uv1,m=r.attributes.normal,d=r.groups,y=r.drawRange;if(l!==null)if(Array.isArray(o))for(let _=0,T=d.length;_<T;_++){let h=d[_],f=o[h.materialIndex],v=Math.max(h.start,y.start),b=Math.min(l.count,Math.min(h.start+h.count,y.start+y.count));for(let w=v,A=b;w<A;w+=3){let M=l.getX(w),p=l.getX(w+1),E=l.getX(w+2);s=Xf(this,f,e,i,u,g,m,M,p,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let _=Math.max(0,y.start),T=Math.min(l.count,y.start+y.count);for(let h=_,f=T;h<f;h+=3){let v=l.getX(h),b=l.getX(h+1),w=l.getX(h+2);s=Xf(this,o,e,i,u,g,m,v,b,w),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let _=0,T=d.length;_<T;_++){let h=d[_],f=o[h.materialIndex],v=Math.max(h.start,y.start),b=Math.min(a.count,Math.min(h.start+h.count,y.start+y.count));for(let w=v,A=b;w<A;w+=3){let M=w,p=w+1,E=w+2;s=Xf(this,f,e,i,u,g,m,M,p,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let _=Math.max(0,y.start),T=Math.min(a.count,y.start+y.count);for(let h=_,f=T;h<f;h+=3){let v=h,b=h+1,w=h+2;s=Xf(this,o,e,i,u,g,m,v,b,w),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}}};function Y2(n,e,t,i,s,r,o,l){let a;if(e.side===Ts?a=i.intersectTriangle(o,r,s,!0,l):a=i.intersectTriangle(s,r,o,e.side===Ha,l),a===null)return null;qf.copy(l),qf.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(qf);return u<t.near||u>t.far?null:{distance:u,point:qf.clone(),object:n}}function Xf(n,e,t,i,s,r,o,l,a,u){n.getVertexAttribute("position",l,Of),n.getVertexAttribute("position",a,zf),n.getVertexAttribute("position",u,Bf);let g=Y2(n,e,t,i,Of,zf,Bf,Tx);if(g){let m=new he;qu.getBarycoord(Tx,Of,zf,Bf,m),s&&(n.getVertexAttribute("uv",l,Hf),n.getVertexAttribute("uv",a,Vf),n.getVertexAttribute("uv",u,Wf),g.uv=new On().addScaledVector(Hf,m.x).addScaledVector(Vf,m.y).addScaledVector(Wf,m.z)),r&&(n.getVertexAttribute("uv1",l,Hf),n.getVertexAttribute("uv1",a,Vf),n.getVertexAttribute("uv1",u,Wf),g.uv1=new On().addScaledVector(Hf,m.x).addScaledVector(Vf,m.y).addScaledVector(Wf,m.z)),o&&(n.getVertexAttribute("normal",l,Sx),n.getVertexAttribute("normal",a,Mx),n.getVertexAttribute("normal",u,Ex),g.normal=new he().addScaledVector(Sx,m.x).addScaledVector(Mx,m.y).addScaledVector(Ex,m.z),g.normal.dot(i.direction)>0&&g.normal.multiplyScalar(-1));let d={a:l,b:a,c:u,normal:new he,materialIndex:0};qu.getNormal(Of,zf,Bf,d.normal),g.face=d,g.barycoord=m}return g}var vr=class extends $s{constructor(e=null,t=1,i=1,s,r,o,l,a,u=wi,g=wi,m,d){super(null,o,l,a,u,g,s,r,m,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sl=class extends oi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cc=new Dn,Ax=new Dn,Yf=[],Rx=new Br,$2=new Dn,Ou=new St,zu=new Fa,Ji=class extends St{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,$2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Br),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cc),Rx.copy(e.boundingBox).applyMatrix4(Cc),this.boundingBox.union(Rx)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cc),zu.copy(e.boundingSphere).applyMatrix4(Cc),this.boundingSphere.union(zu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[o+l]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ou.geometry=this.geometry,Ou.material=this.material,Ou.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zu.copy(this.boundingSphere),zu.applyMatrix4(i),e.ray.intersectsSphere(zu)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cc),Ax.multiplyMatrices(i,Cc),Ou.matrixWorld=Ax,Ou.raycast(e,Yf);for(let o=0,l=Yf.length;o<l;o++){let a=Yf[o];a.instanceId=r,a.object=this,t.push(a)}Yf.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Sl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new vr(new Float32Array(s*this.count),s,this.count,Xc,wr));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<i.length;u++)o+=i[u];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(i,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_l=new Fa,J2=new On(.5,.5),$f=new he,Ml=class{constructor(e=new no,t=new no,i=new no,s=new no,r=new no,o=new no){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Or,i=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],u=r[3],g=r[4],m=r[5],d=r[6],y=r[7],_=r[8],T=r[9],h=r[10],f=r[11],v=r[12],b=r[13],w=r[14],A=r[15];if(s[0].setComponents(u-o,y-g,f-_,A-v).normalize(),s[1].setComponents(u+o,y+g,f+_,A+v).normalize(),s[2].setComponents(u+l,y+m,f+T,A+b).normalize(),s[3].setComponents(u-l,y-m,f-T,A-b).normalize(),i)s[4].setComponents(a,d,h,w).normalize(),s[5].setComponents(u-a,y-d,f-h,A-w).normalize();else if(s[4].setComponents(u-a,y-d,f-h,A-w).normalize(),t===Or)s[5].setComponents(u+a,y+d,f+h,A+w).normalize();else if(t===Vu)s[5].setComponents(a,d,h,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_l.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_l.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_l)}intersectsSprite(e){_l.center.set(0,0,0);let t=J2.distanceTo(e.center);return _l.radius=.7071067811865476+t,_l.applyMatrix4(e.matrixWorld),this.intersectsSphere(_l)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if($f.x=s.normal.x>0?e.max.x:e.min.x,$f.y=s.normal.y>0?e.max.y:e.min.y,$f.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($f)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cx=new Dn,xd=class n{constructor(){this.coordinateSystem=Or,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Cx.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ml),i[s].setFromProjectionMatrix(Cx,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ml),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var $u=class extends $s{constructor(e=[],t=aa,i,s,r,o,l,a,u,g){super(e,t,i,s,r,o,l,a,u,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var oa=class extends $s{constructor(e,t,i=io,s,r,o,l=wi,a=wi,u,g=To,m=1){if(g!==To&&g!==Io)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:m};super(d,s,r,o,l,a,g,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ju=class extends oa{constructor(e,t=io,i=aa,s,r,o=wi,l=wi,a,u=To){let g={width:e,height:e,depth:1},m=[g,g,g,g,g,g];super(e,e,t,i,s,r,o,l,a,u),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Zu=class extends $s{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bc=class n extends Ni{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],u=[],g=[],m=[],d=0,y=0;_("z","y","x",-1,-1,i,t,e,o,r,0),_("z","y","x",1,-1,i,t,-e,o,r,1),_("x","z","y",1,1,e,i,t,s,o,2),_("x","z","y",1,-1,e,i,-t,s,o,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(a),this.setAttribute("position",new Xi(u,3)),this.setAttribute("normal",new Xi(g,3)),this.setAttribute("uv",new Xi(m,2));function _(T,h,f,v,b,w,A,M,p,E,D){let R=w/p,P=A/E,F=w/2,L=A/2,I=M/2,O=p+1,V=E+1,B=0,K=0,z=new he;for(let k=0;k<V;k++){let q=k*P-L;for(let Q=0;Q<O;Q++){let X=Q*R-F;z[T]=X*v,z[h]=q*b,z[f]=I,u.push(z.x,z.y,z.z),z[T]=0,z[h]=0,z[f]=M>0?1:-1,g.push(z.x,z.y,z.z),m.push(Q/p),m.push(1-k/E),B+=1}}for(let k=0;k<E;k++)for(let q=0;q<p;q++){let Q=d+q+O*k,X=d+q+O*(k+1),x=d+(q+1)+O*(k+1),oe=d+(q+1)+O*k;a.push(Q,X,oe),a.push(X,x,oe),K+=6}l.addGroup(y,K,D),y+=K,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ku=class n extends Ni{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],l=[],a=[],u=new he,g=new On;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let m=0,d=3;m<=t;m++,d+=3){let y=i+m/t*s;u.x=e*Math.cos(y),u.y=e*Math.sin(y),o.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(o[d]/e+1)/2,g.y=(o[d+1]/e+1)/2,a.push(g.x,g.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Xi(o,3)),this.setAttribute("normal",new Xi(l,3)),this.setAttribute("uv",new Xi(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var yd=class n extends Ni{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];l(s),u(i),g(),this.setAttribute("position",new Xi(r,3)),this.setAttribute("normal",new Xi(r.slice(),3)),this.setAttribute("uv",new Xi(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(v){let b=new he,w=new he,A=new he;for(let M=0;M<t.length;M+=3)y(t[M+0],b),y(t[M+1],w),y(t[M+2],A),a(b,w,A,v)}function a(v,b,w,A){let M=A+1,p=[];for(let E=0;E<=M;E++){p[E]=[];let D=v.clone().lerp(w,E/M),R=b.clone().lerp(w,E/M),P=M-E;for(let F=0;F<=P;F++)F===0&&E===M?p[E][F]=D:p[E][F]=D.clone().lerp(R,F/P)}for(let E=0;E<M;E++)for(let D=0;D<2*(M-E)-1;D++){let R=Math.floor(D/2);D%2===0?(d(p[E][R+1]),d(p[E+1][R]),d(p[E][R])):(d(p[E][R+1]),d(p[E+1][R+1]),d(p[E+1][R]))}}function u(v){let b=new he;for(let w=0;w<r.length;w+=3)b.x=r[w+0],b.y=r[w+1],b.z=r[w+2],b.normalize().multiplyScalar(v),r[w+0]=b.x,r[w+1]=b.y,r[w+2]=b.z}function g(){let v=new he;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let w=h(v)/2/Math.PI+.5,A=f(v)/Math.PI+.5;o.push(w,1-A)}_(),m()}function m(){for(let v=0;v<o.length;v+=6){let b=o[v+0],w=o[v+2],A=o[v+4],M=Math.max(b,w,A),p=Math.min(b,w,A);M>.9&&p<.1&&(b<.2&&(o[v+0]+=1),w<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function y(v,b){let w=v*3;b.x=e[w+0],b.y=e[w+1],b.z=e[w+2]}function _(){let v=new he,b=new he,w=new he,A=new he,M=new On,p=new On,E=new On;for(let D=0,R=0;D<r.length;D+=9,R+=6){v.set(r[D+0],r[D+1],r[D+2]),b.set(r[D+3],r[D+4],r[D+5]),w.set(r[D+6],r[D+7],r[D+8]),M.set(o[R+0],o[R+1]),p.set(o[R+2],o[R+3]),E.set(o[R+4],o[R+5]),A.copy(v).add(b).add(w).divideScalar(3);let P=h(A);T(M,R+0,v,P),T(p,R+2,b,P),T(E,R+4,w,P)}}function T(v,b,w,A){A<0&&v.x===1&&(o[b]=v.x-1),w.x===0&&w.z===0&&(o[b]=A/2/Math.PI+.5)}function h(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var ju=class n extends yd{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ii=class n extends Ni{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(i),a=Math.floor(s),u=l+1,g=a+1,m=e/l,d=t/a,y=[],_=[],T=[],h=[];for(let f=0;f<g;f++){let v=f*d-o;for(let b=0;b<u;b++){let w=b*m-r;_.push(w,-v,0),T.push(0,0,1),h.push(b/l),h.push(1-f/a)}}for(let f=0;f<a;f++)for(let v=0;v<l;v++){let b=v+u*f,w=v+u*(f+1),A=v+1+u*(f+1),M=v+1+u*f;y.push(b,w,M),y.push(w,A,M)}this.setIndex(y),this.setAttribute("position",new Xi(_,3)),this.setAttribute("normal",new Xi(T,3)),this.setAttribute("uv",new Xi(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Qu=class n extends Ni{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let a=Math.min(o+l,Math.PI),u=0,g=[],m=new he,d=new he,y=[],_=[],T=[],h=[];for(let f=0;f<=i;f++){let v=[],b=f/i,w=o+b*l,A=e*Math.cos(w),M=Math.sqrt(e*e-A*A),p=0;f===0&&o===0?p=.5/t:f===i&&a===Math.PI&&(p=-.5/t);for(let E=0;E<=t;E++){let D=E/t,R=s+D*r;m.x=-M*Math.cos(R),m.y=A,m.z=M*Math.sin(R),_.push(m.x,m.y,m.z),d.copy(m).normalize(),T.push(d.x,d.y,d.z),h.push(D+p,1-b),v.push(u++)}g.push(v)}for(let f=0;f<i;f++)for(let v=0;v<t;v++){let b=g[f][v+1],w=g[f][v],A=g[f+1][v],M=g[f+1][v+1];(f!==0||o>0)&&y.push(b,w,M),(f!==i-1||a<Math.PI)&&y.push(w,A,M)}this.setIndex(y),this.setAttribute("position",new Xi(_,3)),this.setAttribute("normal",new Xi(T,3)),this.setAttribute("uv",new Xi(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Cl(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Ix(s))s.isRenderTargetTexture?(Mn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Ix(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Fs(n){let e={};for(let t=0;t<n.length;t++){let i=Cl(n[t]);for(let s in i)e[s]=i[s]}return e}function Ix(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Z2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Kn.workingColorSpace}var gy={clone:Cl,merge:Fs},K2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yi=class extends wl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K2,this.fragmentShader=j2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cl(e.uniforms),this.uniformsGroups=Z2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ii().setHex(s.value);break;case"v2":this.uniforms[i].value=new On().fromArray(s.value);break;case"v3":this.uniforms[i].value=new he().fromArray(s.value);break;case"v4":this.uniforms[i].value=new yi().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Rn().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Dn().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vd=class extends Yi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var _d=class extends wl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ny,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bd=class extends wl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ic(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Jf(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Oa=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let a=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let l=i+o>>>1;e<t[l]?o=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wd=class extends Oa{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gm,endingEnd:gm}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case xm:r=e,l=2*t-i;break;case ym:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(a===void 0)switch(this.getSettings_().endingEnd){case xm:o=e,a=2*i-t;break;case ym:o=1,a=i+s[1]-s[0];break;default:o=e-1,a=t}let u=(i-t)*.5,g=this.valueSize;this._weightPrev=u/(t-l),this._weightNext=u/(a-i),this._offsetPrev=r*g,this._offsetNext=o*g}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,u=a-l,g=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,y=this._weightNext,_=(i-t)/(s-t),T=_*_,h=T*_,f=-d*h+2*d*T-d*_,v=(1+d)*h+(-1.5-2*d)*T+(-.5+d)*_+1,b=(-1-y)*h+(1.5+y)*T+.5*_,w=y*h-y*T;for(let A=0;A!==l;++A)r[A]=f*o[g+A]+v*o[u+A]+b*o[a+A]+w*o[m+A];return r}},Sd=class extends Oa{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,u=a-l,g=(i-t)/(s-t),m=1-g;for(let d=0;d!==l;++d)r[d]=o[u+d]*m+o[a+d]*g;return r}},Md=class extends Oa{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ed=class extends Oa{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,u=a-l,g=this.inTangents,m=this.outTangents;if(!g||!m){let _=(i-t)/(s-t),T=1-_;for(let h=0;h!==l;++h)r[h]=o[u+h]*T+o[a+h]*_;return r}let d=l*2,y=e-1;for(let _=0;_!==l;++_){let T=o[u+_],h=o[a+_],f=y*d+_*2,v=m[f],b=m[f+1],w=e*d+_*2,A=g[w],M=g[w+1],p=eb(i,t,v,A,s);r[_]=xy(p,T,b,M,h)}return r}};function xy(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Q2(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function eb(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let l=xy(r,e,t,i,s)-n;if(Math.abs(l)<1e-10)break;let a=Q2(r,e,t,i,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var _r=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ic(t,this.TimeBufferType),this.values=Ic(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ic(e.times,Array),values:Ic(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Jf(e.settings)&&(i.settings={inTangents:Ic(e.settings.inTangents,Array),outTangents:Ic(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Md(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ed(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Bu:t=this.InterpolantFactoryMethodDiscrete;break;case ud:t=this.InterpolantFactoryMethodLinear;break;case Qf:t=this.InterpolantFactoryMethodSmooth;break;case mm:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Mn("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bu;case this.InterpolantFactoryMethodLinear:return ud;case this.InterpolantFactoryMethodSmooth:return Qf;case this.InterpolantFactoryMethodBezier:return mm}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Jf(this.settings)&&(Px(this.settings.inTangents,e),Px(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Jf(this.settings)&&(Lx(this.settings.inTangents,e),Lx(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Sn("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Sn("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=i[l];if(typeof a=="number"&&isNaN(a)){Sn("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){Sn("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&T2(s))for(let l=0,a=s.length;l!==a;++l){let u=s[l];if(isNaN(u)){Sn("KeyframeTrack: Value is not a valid number.",this,l,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Qf,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,u=e[l],g=e[l+1];if(u!==g&&(l!==1||u!==e[0]))if(s)a=!0;else{let m=l*i,d=m-i,y=m+i;for(let _=0;_!==i;++_){let T=t[m+_];if(T!==t[d+_]||T!==t[y+_]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let m=l*i,d=o*i;for(let y=0;y!==i;++y)t[d+y]=t[m+y]}++o}}if(r>0){e[o]=e[r];for(let l=r*i,a=o*i,u=0;u!==i;++u)t[a+u]=t[l+u];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Jf(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Px(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Lx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}_r.prototype.ValueTypeName="";_r.prototype.TimeBufferType=Float32Array;_r.prototype.ValueBufferType=Float32Array;_r.prototype.DefaultInterpolation=ud;var za=class extends _r{constructor(e,t,i){super(e,t,i)}};za.prototype.ValueTypeName="bool";za.prototype.ValueBufferType=Array;za.prototype.DefaultInterpolation=Bu;za.prototype.InterpolantFactoryMethodLinear=void 0;za.prototype.InterpolantFactoryMethodSmooth=void 0;var Td=class extends _r{constructor(e,t,i,s){super(e,t,i,s)}};Td.prototype.ValueTypeName="color";var Ad=class extends _r{constructor(e,t,i,s){super(e,t,i,s)}};Ad.prototype.ValueTypeName="number";var Rd=class extends Oa{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(i-t)/(s-t),u=e*l;for(let g=u+l;u!==g;u+=4)ni.slerpFlat(r,0,o,u-l,o,u,a);return r}},eh=class extends _r{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Rd(this.times,this.values,this.getValueSize(),e)}};eh.prototype.ValueTypeName="quaternion";eh.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends _r{constructor(e,t,i){super(e,t,i)}};Ba.prototype.ValueTypeName="string";Ba.prototype.ValueBufferType=Array;Ba.prototype.DefaultInterpolation=Bu;Ba.prototype.InterpolantFactoryMethodLinear=void 0;Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Cd=class extends _r{constructor(e,t,i,s){super(e,t,i,s)}};Cd.prototype.ValueTypeName="vector";var td={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Dx(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Dx(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Dx(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Id=class{constructor(e,t,i){let s=this,r=!1,o=0,l=0,a,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(g){l++,r===!1&&s.onStart!==void 0&&s.onStart(g,o,l),r=!0},this.itemEnd=function(g){o++,s.onProgress!==void 0&&s.onProgress(g,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(g){s.onError!==void 0&&s.onError(g)},this.resolveURL=function(g){return g=g.normalize("NFC"),a?a(g):g},this.setURLModifier=function(g){return a=g,this},this.addHandler=function(g,m){return u.push(g,m),this},this.removeHandler=function(g){let m=u.indexOf(g);return m!==-1&&u.splice(m,2),this},this.getHandler=function(g){for(let m=0,d=u.length;m<d;m+=2){let y=u[m],_=u[m+1];if(y.global&&(y.lastIndex=0),y.test(g))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yy=new Id,Hc=class{constructor(e){this.manager=e!==void 0?e:yy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pc=new WeakMap,Pd=class extends Hc{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=td.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let m=Pc.get(o);m===void 0&&(m=[],Pc.set(o,m)),m.push({onLoad:t,onError:s})}return o}let l=kc("img");function a(){g(),t&&t(this);let m=Pc.get(this)||[];for(let d=0;d<m.length;d++){let y=m[d];y.onLoad&&y.onLoad(this)}Pc.delete(this),r.manager.itemEnd(e)}function u(m){g(),s&&s(m),td.remove(`image:${e}`);let d=Pc.get(this)||[];for(let y=0;y<d.length;y++){let _=d[y];_.onError&&_.onError(m)}Pc.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function g(){l.removeEventListener("load",a,!1),l.removeEventListener("error",u,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),td.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var th=class extends Hc{constructor(e){super(e)}load(e,t,i,s){let r=new $s,o=new Pd(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var Zf=new he,Kf=new ni,So=new he,nh=class extends zr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dn,this.projectionMatrix=new Dn,this.projectionMatrixInverse=new Dn,this.coordinateSystem=Or,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zf,Kf,So),So.x===1&&So.y===1&&So.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zf,Kf,So.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Zf,Kf,So),So.x===1&&So.y===1&&So.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zf,Kf,So.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ua=new he,Nx=new On,Ux=new On,as=class extends nh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hd*2*Math.atan(Math.tan(Xp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ua.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ua.x,Ua.y).multiplyScalar(-e/Ua.z),Ua.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ua.x,Ua.y).multiplyScalar(-e/Ua.z)}getViewSize(e,t){return this.getViewBounds(e,Nx,Ux),t.subVectors(Ux,Nx)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xp*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*i/u,s*=o.width/a,i*=o.height/u}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ld=class extends nh{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,l-=g*this.view.offsetY,a=l-g*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ih=class extends Ni{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Lc=-90,Dc=1,Vc=class extends zr{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new as(Lc,Dc,e,t);s.layers=this.layers,this.add(s);let r=new as(Lc,Dc,e,t);r.layers=this.layers,this.add(r);let o=new as(Lc,Dc,e,t);o.layers=this.layers,this.add(o);let l=new as(Lc,Dc,e,t);l.layers=this.layers,this.add(l);let a=new as(Lc,Dc,e,t);a.layers=this.layers,this.add(a);let u=new as(Lc,Dc,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,l,a]=t;for(let u of t)this.remove(u);if(e===Or)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Vu)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,u,g]=this.children,m=e.getRenderTarget(),d=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let T=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let h=!1;e.isWebGLRenderer===!0?h=e.state.buffers.depth.getReversed():h=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,4,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=T,e.setRenderTarget(i,5,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(m,d,y),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Dd=class extends as{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Km="\\[\\]\\.:\\/",tb=new RegExp("["+Km+"]","g"),jm="[^"+Km+"]",nb="[^"+Km.replace("\\.","")+"]",ib=/((?:WC+[\/:])*)/.source.replace("WC",jm),sb=/(WCOD+)?/.source.replace("WCOD",nb),rb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jm),ob=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jm),ab=new RegExp("^"+ib+sb+rb+ob+"$"),lb=["material","materials","bones","map"],jf=["__proto__","constructor","prototype"],vm=class{constructor(e,t,i){let s=i||Di.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Di=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tb,"")}static parseTrackName(e){let t=ab.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);lb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=i(l.children);if(a)return a}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Mn("PropertyBinding: No target node found for track: "+this.path+".");return}if(jf.includes(i)||jf.includes(t.objectIndex)||jf.includes(s)||jf.includes(r)){Sn("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){Sn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Sn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Sn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let g=0;g<e.length;g++)if(e[g].name===u){u=g;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Sn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Sn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Sn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){Sn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let o=e[s];if(o===void 0){let u=t.nodeName;Sn("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Sn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Sn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Sn("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Di.Composite=vm;Di.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Di.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Di.prototype.GetterByBindingType=[Di.prototype._getValue_direct,Di.prototype._getValue_array,Di.prototype._getValue_arrayElement,Di.prototype._getValue_toArray];Di.prototype.SetterByBindingTypeAndVersioning=[[Di.prototype._setValue_direct,Di.prototype._setValue_direct_setNeedsUpdate,Di.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Di.prototype._setValue_array,Di.prototype._setValue_array_setNeedsUpdate,Di.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Di.prototype._setValue_arrayElement,Di.prototype._setValue_arrayElement_setNeedsUpdate,Di.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Di.prototype._setValue_fromArray,Di.prototype._setValue_fromArray_setNeedsUpdate,Di.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var UT=new Float32Array(1);var sg=class sg{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};sg.prototype.isMatrix2=!0;var _m=sg;function Qm(n,e,t,i){let s=cb(i);switch(t){case Hm:return n*e;case Xc:return n*e/s.components*s.byteLength;case Vd:return n*e/s.components*s.byteLength;case Wa:return n*e*2/s.components*s.byteLength;case Wd:return n*e*2/s.components*s.byteLength;case Vm:return n*e*3/s.components*s.byteLength;case Js:return n*e*4/s.components*s.byteLength;case Gd:return n*e*4/s.components*s.byteLength;case lh:case ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uh:case hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xd:case $d:return Math.max(n,16)*Math.max(e,8)/4;case qd:case Yd:return Math.max(n,8)*Math.max(e,8)/2;case Jd:case Zd:case jd:case Qd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Kd:case fh:case e0:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case t0:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case n0:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case i0:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case s0:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case r0:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case o0:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case a0:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case l0:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case c0:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case u0:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case h0:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case f0:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case d0:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case p0:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case m0:case g0:case x0:return Math.ceil(n/4)*Math.ceil(e/4)*16;case y0:case v0:return Math.ceil(n/4)*Math.ceil(e/4)*8;case dh:case _0:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cb(n){switch(n){case br:case Fm:return{byteLength:1,components:1};case qc:case Om:case so:return{byteLength:2,components:1};case Bd:case Hd:return{byteLength:2,components:4};case io:case zd:case wr:return{byteLength:4,components:1};case zm:case Bm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Mn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function By(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function hb(n){let e=new WeakMap;function t(a,u){let g=a.array,m=a.usage,d=g.byteLength,y=n.createBuffer();n.bindBuffer(u,y),n.bufferData(u,g,m),a.onUploadCallback();let _;if(g instanceof Float32Array)_=n.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)_=n.HALF_FLOAT;else if(g instanceof Uint16Array)_=n.UNSIGNED_SHORT;else if(g instanceof Int16Array)_=n.SHORT;else if(g instanceof Uint32Array)_=n.UNSIGNED_INT;else if(g instanceof Int32Array)_=n.INT;else if(g instanceof Int8Array)_=n.BYTE;else if(g instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:y,type:_,bytesPerElement:g.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,u,g){let m=u.array,d=u.updateRanges;if(n.bindBuffer(g,a),d.length===0)n.bufferSubData(g,0,m);else{d.sort(s);let y=0;for(let _=1;_<d.length;_++){let T=d[y],h=d[_];h.start<=T.start+T.count+1?T.count=Math.max(T.count,h.start+h.count-T.start):(++y,d[y]=h)}d.length=y+1;for(let _=0,T=d.length;_<T;_++){let h=d[_];n.bufferSubData(g,h.start*m.BYTES_PER_ELEMENT,m,h.start,h.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(a,u){return a.start-u.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let u=e.get(a);u&&(n.deleteBuffer(u.buffer),e.delete(a))}function l(a,u){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let m=e.get(a);(!m||m.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let g=e.get(a);if(g===void 0)e.set(a,t(a,u));else if(g.version<a.version){if(g.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(g.buffer,a,u),g.version=a.version}}return{get:r,remove:o,update:l}}var fb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,db=`#ifdef USE_ALPHAHASH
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
#endif`,pb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yb=`#ifdef USE_AOMAP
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
#endif`,vb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_b=`#ifdef USE_BATCHING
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
#endif`,bb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Eb=`#ifdef USE_IRIDESCENCE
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
#endif`,Tb=`#ifdef USE_BUMPMAP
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
#endif`,Ab=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ib=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Db=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ub=`#define PI 3.141592653589793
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
} // validated`,kb=`vec3 transformedNormal = objectNormal;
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
#endif`,Fb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ob=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wb=`#ifdef USE_ENVMAP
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
#endif`,Gb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qb=`#ifdef USE_ENVMAP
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
#endif`,Xb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yb=`#ifdef USE_ENVMAP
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
#endif`,$b=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jb=`#ifdef USE_GRADIENTMAP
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
}`,Qb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ew=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,iw=`#ifdef USE_ANISOTROPY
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
#endif`,sw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ow=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,aw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lw=`PhysicalMaterial material;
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
#endif`,cw=`uniform sampler2D dfgLUT;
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
}`,uw=`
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
#endif`,hw=`#if defined( RE_IndirectDiffuse )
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
#endif`,fw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_w=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bw=`#if defined( USE_POINTS_UV )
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
#endif`,ww=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ew=`#if defined( USE_MORPHCOLORS )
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
#endif`,Tw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Aw=`#ifdef USE_MORPHTARGETS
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
#endif`,Rw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Iw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nw=`#ifdef USE_NORMALMAP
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
#endif`,Uw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ow=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ww=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$w=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zw=`float getShadowMask() {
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
}`,Kw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jw=`#ifdef USE_SKINNING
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
#endif`,Qw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eS=`#ifdef USE_SKINNING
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
#endif`,tS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rS=`#ifdef USE_TRANSMISSION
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
#endif`,oS=`#ifdef USE_TRANSMISSION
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
#endif`,aS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fS=`uniform sampler2D t2D;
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
}`,dS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pS=`uniform float backgroundBlurriness;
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
}`,mS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xS=`#include <common>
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
}`,yS=`#if DEPTH_PACKING == 3200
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
}`,vS=`#define DISTANCE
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
}`,_S=`#define DISTANCE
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
}`,bS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SS=`uniform float scale;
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
}`,MS=`uniform vec3 diffuse;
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
}`,ES=`#include <common>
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
}`,TS=`uniform vec3 diffuse;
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
}`,AS=`#define LAMBERT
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
}`,RS=`#define LAMBERT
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
}`,CS=`#define MATCAP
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
}`,IS=`#define MATCAP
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
}`,PS=`#define NORMAL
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
}`,LS=`#define NORMAL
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
}`,DS=`#define PHONG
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
}`,NS=`#define PHONG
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
}`,US=`#define STANDARD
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
}`,kS=`#define STANDARD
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
}`,FS=`#define TOON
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
}`,OS=`#define TOON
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
}`,zS=`uniform float size;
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
}`,BS=`uniform vec3 diffuse;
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
}`,HS=`#include <common>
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
}`,VS=`uniform vec3 color;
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
}`,WS=`uniform float rotation;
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
}`,GS=`uniform vec3 diffuse;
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
}`,zn={alphahash_fragment:fb,alphahash_pars_fragment:db,alphamap_fragment:pb,alphamap_pars_fragment:mb,alphatest_fragment:gb,alphatest_pars_fragment:xb,aomap_fragment:yb,aomap_pars_fragment:vb,batching_pars_vertex:_b,batching_vertex:bb,begin_vertex:wb,beginnormal_vertex:Sb,bsdfs:Mb,iridescence_fragment:Eb,bumpmap_pars_fragment:Tb,clipping_planes_fragment:Ab,clipping_planes_pars_fragment:Rb,clipping_planes_pars_vertex:Cb,clipping_planes_vertex:Ib,color_fragment:Pb,color_pars_fragment:Lb,color_pars_vertex:Db,color_vertex:Nb,common:Ub,defaultnormal_vertex:kb,displacementmap_pars_vertex:Fb,displacementmap_vertex:Ob,emissivemap_fragment:zb,emissivemap_pars_fragment:Bb,colorspace_fragment:Hb,colorspace_pars_fragment:Vb,envmap_fragment:Wb,envmap_common_pars_fragment:Gb,envmap_pars_fragment:qb,envmap_pars_vertex:Xb,envmap_physical_pars_fragment:iw,envmap_vertex:Yb,fog_vertex:$b,fog_pars_vertex:Jb,fog_fragment:Zb,fog_pars_fragment:Kb,gradientmap_pars_fragment:jb,lightmap_pars_fragment:Qb,lights_lambert_fragment:ew,lights_lambert_pars_fragment:tw,lights_pars_begin:nw,lights_toon_fragment:sw,lights_toon_pars_fragment:rw,lights_phong_fragment:ow,lights_phong_pars_fragment:aw,lights_physical_fragment:lw,lights_physical_pars_fragment:cw,lights_fragment_begin:uw,lights_fragment_maps:hw,lights_fragment_end:fw,lightprobes_pars_fragment:dw,logdepthbuf_fragment:pw,logdepthbuf_pars_fragment:mw,logdepthbuf_pars_vertex:gw,logdepthbuf_vertex:xw,map_fragment:yw,map_pars_fragment:vw,map_particle_fragment:_w,map_particle_pars_fragment:bw,metalnessmap_fragment:ww,metalnessmap_pars_fragment:Sw,morphinstance_vertex:Mw,morphcolor_vertex:Ew,morphnormal_vertex:Tw,morphtarget_pars_vertex:Aw,morphtarget_vertex:Rw,normal_fragment_begin:Cw,normal_fragment_maps:Iw,normal_pars_fragment:Pw,normal_pars_vertex:Lw,normal_vertex:Dw,normalmap_pars_fragment:Nw,clearcoat_normal_fragment_begin:Uw,clearcoat_normal_fragment_maps:kw,clearcoat_pars_fragment:Fw,iridescence_pars_fragment:Ow,opaque_fragment:zw,packing:Bw,premultiplied_alpha_fragment:Hw,project_vertex:Vw,dithering_fragment:Ww,dithering_pars_fragment:Gw,roughnessmap_fragment:qw,roughnessmap_pars_fragment:Xw,shadowmap_pars_fragment:Yw,shadowmap_pars_vertex:$w,shadowmap_vertex:Jw,shadowmask_pars_fragment:Zw,skinbase_vertex:Kw,skinning_pars_vertex:jw,skinning_vertex:Qw,skinnormal_vertex:eS,specularmap_fragment:tS,specularmap_pars_fragment:nS,tonemapping_fragment:iS,tonemapping_pars_fragment:sS,transmission_fragment:rS,transmission_pars_fragment:oS,uv_pars_fragment:aS,uv_pars_vertex:lS,uv_vertex:cS,worldpos_vertex:uS,background_vert:hS,background_frag:fS,backgroundCube_vert:dS,backgroundCube_frag:pS,cube_vert:mS,cube_frag:gS,depth_vert:xS,depth_frag:yS,distance_vert:vS,distance_frag:_S,equirect_vert:bS,equirect_frag:wS,linedashed_vert:SS,linedashed_frag:MS,meshbasic_vert:ES,meshbasic_frag:TS,meshlambert_vert:AS,meshlambert_frag:RS,meshmatcap_vert:CS,meshmatcap_frag:IS,meshnormal_vert:PS,meshnormal_frag:LS,meshphong_vert:DS,meshphong_frag:NS,meshphysical_vert:US,meshphysical_frag:kS,meshtoon_vert:FS,meshtoon_frag:OS,points_vert:zS,points_frag:BS,shadow_vert:HS,shadow_frag:VS,sprite_vert:WS,sprite_frag:GS},xh=class extends Es{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new $u(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bc(5,5,5),r=new Yi({name:"CubemapFromEquirect",uniforms:Cl(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ts,blending:El});r.uniforms.tEquirect.value=t;let o=new St(s,r),l=t.minFilter;return t.minFilter===Hr&&(t.minFilter=Bi),new Vc(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},M0=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Vc(1,10,null),this._boxMesh=new St(new Bc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===aa||e.mapping===Va?(this._cubemapMaterial===null&&(this._cubemapMaterial=_y(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vy(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_y(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vy(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function E0(n,e,t){return new xh(n,{minFilter:Hr,generateMipmaps:e,type:so,colorSpace:bl,depthBuffer:t})}function $c(n,e,t){return new Yi({name:n,uniforms:e,vertexShader:zn.cube_vert,fragmentShader:t,side:Ts,blending:El,depthTest:!1,depthWrite:!1})}function vy(n){return $c(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _y(n){return $c(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qS=256,by=256,XS=512,ag=class{constructor(e){this._cubeMapGenerator=new M0(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(b0(6/r),16),qS),l=Math.min(2*o,by),a=2/l,u=2/o,g=Math.max(Math.sqrt(Math.max(r*r-u*u/3-a*a/6,0)),.25*u);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=E0(o,!1,!1),i.texture.minFilter=Bi);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=YS());let d=this._blurMaterial.uniforms;return d.envMap.value=m.texture,d.falloff.value=-.5/(g*g),d.level.value=Math.log2(m.width/l),d.sourceSize.value=l,d.radius.value=o>16?Math.ceil(4*g/a):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===aa||e.mapping===Va?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(b0(s),by),XS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=E0(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function YS(){return $c("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Gt={common:{diffuse:{value:new ii(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rn},alphaMap:{value:null},alphaMapTransform:{value:new Rn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rn}},envmap:{envMap:{value:null},envMapRotation:{value:new Rn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rn},normalScale:{value:new On(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ii(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ii(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rn},alphaTest:{value:0},uvTransform:{value:new Rn}},sprite:{diffuse:{value:new ii(16777215)},opacity:{value:1},center:{value:new On(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rn},alphaMap:{value:null},alphaMapTransform:{value:new Rn},alphaTest:{value:0}}},Lo={basic:{uniforms:Fs([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:zn.meshbasic_vert,fragmentShader:zn.meshbasic_frag},lambert:{uniforms:Fs([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new ii(0)},envMapIntensity:{value:1}}]),vertexShader:zn.meshlambert_vert,fragmentShader:zn.meshlambert_frag},phong:{uniforms:Fs([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new ii(0)},specular:{value:new ii(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zn.meshphong_vert,fragmentShader:zn.meshphong_frag},standard:{uniforms:Fs([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new ii(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zn.meshphysical_vert,fragmentShader:zn.meshphysical_frag},toon:{uniforms:Fs([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new ii(0)}}]),vertexShader:zn.meshtoon_vert,fragmentShader:zn.meshtoon_frag},matcap:{uniforms:Fs([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:zn.meshmatcap_vert,fragmentShader:zn.meshmatcap_frag},points:{uniforms:Fs([Gt.points,Gt.fog]),vertexShader:zn.points_vert,fragmentShader:zn.points_frag},dashed:{uniforms:Fs([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zn.linedashed_vert,fragmentShader:zn.linedashed_frag},depth:{uniforms:Fs([Gt.common,Gt.displacementmap]),vertexShader:zn.depth_vert,fragmentShader:zn.depth_frag},normal:{uniforms:Fs([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:zn.meshnormal_vert,fragmentShader:zn.meshnormal_frag},sprite:{uniforms:Fs([Gt.sprite,Gt.fog]),vertexShader:zn.sprite_vert,fragmentShader:zn.sprite_frag},background:{uniforms:{uvTransform:{value:new Rn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zn.background_vert,fragmentShader:zn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rn}},vertexShader:zn.backgroundCube_vert,fragmentShader:zn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zn.cube_vert,fragmentShader:zn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zn.equirect_vert,fragmentShader:zn.equirect_frag},distance:{uniforms:Fs([Gt.common,Gt.displacementmap,{referencePosition:{value:new he},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zn.distance_vert,fragmentShader:zn.distance_frag},shadow:{uniforms:Fs([Gt.lights,Gt.fog,{color:{value:new ii(0)},opacity:{value:1}}]),vertexShader:zn.shadow_vert,fragmentShader:zn.shadow_frag}};Lo.physical={uniforms:Fs([Lo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rn},clearcoatNormalScale:{value:new On(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Rn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rn},sheen:{value:0},sheenColor:{value:new ii(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rn},transmissionSamplerSize:{value:new On},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rn},attenuationDistance:{value:0},attenuationColor:{value:new ii(0)},specularColor:{value:new ii(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rn},anisotropyVector:{value:new On},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rn}}]),vertexShader:zn.meshphysical_vert,fragmentShader:zn.meshphysical_frag};var w0={r:0,b:0,g:0},$S=new Dn,Hy=new Rn;Hy.set(-1,0,0,0,1,0,0,0,1);function JS(n,e,t,i,s,r){let o=new ii(0),l=s===!0?0:1,a,u,g=null,m=0,d=null,y=new WeakMap,_=null;function T(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let p=M.mapping;(p===aa||p===Va||p===oh||p===ah)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=h(A):M=e.get(M)}return M}function h(A){let M=A.background,p=y.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},y.set(A,p));let E=A.backgroundBlurriness;if(p.texture!==M||p.version!==M.pmremVersion||p.blurriness!==E){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;_===null&&(_=new ag(n)),p.renderTarget=_.fromTexture(M,E,p.renderTarget),p.texture!==M&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),M.addEventListener("dispose",p.onTextureDispose),p.texture=M),p.version=M.pmremVersion,p.blurriness=E}return p.renderTarget.texture}function f(A){let M=!1,p=T(A);p===null?b(o,l):p&&p.isColor&&(b(p,1),M=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(A,M){let p=T(M);p&&p.isCubeTexture?(u===void 0&&(u=new St(new Bc(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:Cl(Lo.backgroundCube.uniforms),vertexShader:Lo.backgroundCube.vertexShader,fragmentShader:Lo.backgroundCube.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=p,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4($S.makeRotationFromEuler(M.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Hy),u.material.toneMapped=Kn.getTransfer(p.colorSpace)!==_i,(g!==p||m!==p.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,g=p,m=p.version,d=n.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):p&&p.isTexture&&(a===void 0&&(a=new St(new Ii(2,2),new Yi({name:"BackgroundMaterial",uniforms:Cl(Lo.background.uniforms),vertexShader:Lo.background.vertexShader,fragmentShader:Lo.background.fragmentShader,side:Ha,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=p,a.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,a.material.toneMapped=Kn.getTransfer(p.colorSpace)!==_i,p.matrixAutoUpdate===!0&&p.updateMatrix(),a.material.uniforms.uvTransform.value.copy(p.matrix),(g!==p||m!==p.version||d!==n.toneMapping)&&(a.material.needsUpdate=!0,g=p,m=p.version,d=n.toneMapping),a.layers.enableAll(),A.unshift(a,a.geometry,a.material,0,0,null))}function b(A,M){A.getRGB(w0,Zm(n)),t.buffers.color.setClear(w0.r,w0.g,w0.b,M,r)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),y=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),l=M,b(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,b(o,l)},render:f,addToRenderList:v,dispose:w}}function ZS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function l(P,F,L,I,O){let V=!1,B=m(P,I,L,F);r!==B&&(r=B,u(r.object)),V=y(P,I,L,O),V&&_(P,I,L,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,w(P,F,L,I),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function a(){return n.createVertexArray()}function u(P){return n.bindVertexArray(P)}function g(P){return n.deleteVertexArray(P)}function m(P,F,L,I){let O=I.wireframe===!0,V=i[F.id];V===void 0&&(V={},i[F.id]=V);let B=P.isInstancedMesh===!0?P.id:0,K=V[B];K===void 0&&(K={},V[B]=K);let z=K[L.id];z===void 0&&(z={},K[L.id]=z);let k=z[O];return k===void 0&&(k=d(a()),z[O]=k),k}function d(P){let F=[],L=[],I=[];for(let O=0;O<t;O++)F[O]=0,L[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:I,object:P,attributes:{},index:null}}function y(P,F,L,I){let O=r.attributes,V=F.attributes,B=0,K=L.getAttributes();for(let z in K)if(K[z].location>=0){let q=O[z],Q=V[z];if(Q===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),q===void 0||q.attribute!==Q||Q&&q.data!==Q.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function _(P,F,L,I){let O={},V=F.attributes,B=0,K=L.getAttributes();for(let z in K)if(K[z].location>=0){let q=V[z];q===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(q=P.instanceColor));let Q={};Q.attribute=q,q&&q.data&&(Q.data=q.data),O[z]=Q,B++}r.attributes=O,r.attributesNum=B,r.index=I}function T(){let P=r.newAttributes;for(let F=0,L=P.length;F<L;F++)P[F]=0}function h(P){f(P,0)}function f(P,F){let L=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;L[P]=1,I[P]===0&&(n.enableVertexAttribArray(P),I[P]=1),O[P]!==F&&(n.vertexAttribDivisor(P,F),O[P]=F)}function v(){let P=r.newAttributes,F=r.enabledAttributes;for(let L=0,I=F.length;L<I;L++)F[L]!==P[L]&&(n.disableVertexAttribArray(L),F[L]=0)}function b(P,F,L,I,O,V,B){B===!0?n.vertexAttribIPointer(P,F,L,O,V):n.vertexAttribPointer(P,F,L,I,O,V)}function w(P,F,L,I){T();let O=I.attributes,V=L.getAttributes(),B=F.defaultAttributeValues;for(let K in V){let z=V[K];if(z.location>=0){let k=O[K];if(k===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(k=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(k=P.instanceColor)),k!==void 0){let q=k.normalized,Q=k.itemSize,X=e.get(k);if(X===void 0)continue;let x=X.buffer,oe=X.type,ue=X.bytesPerElement,xe=oe===n.INT||oe===n.UNSIGNED_INT||k.gpuType===zd;if(k.isInterleavedBufferAttribute){let te=k.data,Ve=te.isInterleavedBuffer===!0?te.stride:te.itemSize,je=k.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let Je=0;Je<z.locationSize;Je++)f(z.location+Je,te.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Je=0;Je<z.locationSize;Je++)h(z.location+Je);n.bindBuffer(n.ARRAY_BUFFER,x);for(let Je=0;Je<z.locationSize;Je++)b(z.location+Je,Q/z.locationSize,oe,q,Ve*ue,(je+Q/z.locationSize*Je)*ue,xe)}else{if(k.isInstancedBufferAttribute){for(let te=0;te<z.locationSize;te++)f(z.location+te,k.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let te=0;te<z.locationSize;te++)h(z.location+te);n.bindBuffer(n.ARRAY_BUFFER,x);for(let te=0;te<z.locationSize;te++)b(z.location+te,Q/z.locationSize,oe,q,Q*ue,Q/z.locationSize*te*ue,xe)}}else if(B!==void 0){let q=B[K];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(z.location,q);break;case 3:n.vertexAttrib3fv(z.location,q);break;case 4:n.vertexAttrib4fv(z.location,q);break;default:n.vertexAttrib1fv(z.location,q)}}}}v()}function A(){D();for(let P in i){let F=i[P];for(let L in F){let I=F[L];for(let O in I){let V=I[O];for(let B in V)g(V[B].object),delete V[B];delete I[O]}}delete i[P]}}function M(P){if(i[P.id]===void 0)return;let F=i[P.id];for(let L in F){let I=F[L];for(let O in I){let V=I[O];for(let B in V)g(V[B].object),delete V[B];delete I[O]}}delete i[P.id]}function p(P){for(let F in i){let L=i[F];for(let I in L){let O=L[I];if(O[P.id]===void 0)continue;let V=O[P.id];for(let B in V)g(V[B].object),delete V[B];delete O[P.id]}}}function E(P){for(let F in i){let L=i[F],I=P.isInstancedMesh===!0?P.id:0,O=L[I];if(O!==void 0){for(let V in O){let B=O[V];for(let K in B)g(B[K].object),delete B[K];delete O[V]}delete L[I],Object.keys(L).length===0&&delete i[F]}}}function D(){R(),o=!0,r!==s&&(r=s,u(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:p,initAttributes:T,enableAttribute:h,disableUnusedAttributes:v}}function KS(n,e,t){let i;function s(a){i=a}function r(a,u){n.drawArrays(i,a,u),t.update(u,i,1)}function o(a,u,g){g!==0&&(n.drawArraysInstanced(i,a,u,g),t.update(u,i,g))}function l(a,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,u,0,g);let d=0;for(let y=0;y<g;y++)d+=u[y];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function jS(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==Js&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(p){let E=p===so&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==br&&p!==wr&&!E&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function a(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",g=a(u);g!==u&&(Mn("WebGLRenderer:",u,"not supported, using",g,"instead."),u=g);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&Mn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&Mn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let y=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=n.getParameter(n.MAX_TEXTURE_SIZE),h=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:y,maxVertexTextures:_,maxTextureSize:T,maxCubemapSize:h,maxAttributes:f,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:w,maxSamples:A,samples:M}}function QS(n){let e=this,t=null,i=0,s=!1,r=!1,o=new no,l=new Rn,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let y=m.length!==0||d||i!==0||s;return s=d,i=m.length,y},this.beginShadows=function(){r=!0,g(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){t=g(m,d,0)},this.setState=function(m,d,y){let _=m.clippingPlanes,T=m.clipIntersection,h=m.clipShadows,f=n.get(m);if(!s||_===null||_.length===0||r&&!h)r?g(null):u();else{let v=r?0:i,b=v*4,w=f.clippingState||null;a.value=w,w=g(_,d,b,y);for(let A=0;A!==b;++A)w[A]=t[A];f.clippingState=w,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=v}};function u(){a.value!==t&&(a.value=t,a.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function g(m,d,y,_){let T=m!==null?m.length:0,h=null;if(T!==0){if(h=a.value,_!==!0||h===null){let f=y+T*4,v=d.matrixWorldInverse;l.getNormalMatrix(v),(h===null||h.length<f)&&(h=new Float32Array(f));for(let b=0,w=y;b!==T;++b,w+=4)o.copy(m[b]).applyMatrix4(v,l),o.normal.toArray(h,w),h[w+3]=o.constant}a.value=h,a.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,h}}var wy=256,eM=3,tM=20,Vy=256,Wy=16,nM=3,iM=new he,sM=new ii,T0=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new M0(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:l=iM}=r,a=this._renderer;this._setSize(o);let u=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);let m=a.autoClear,d=a.autoClearColor,y=a.autoClearDepth,_=a.autoClearStencil,T=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,T===null&&(e.background=a.getClearColor(sM));let h=new Vc(i,s,g);return h.position.copy(l),h.update(a,e),a.autoClear=m,a.autoClearColor=d,a.autoClearDepth=y,a.autoClearStencil=_,e.background=T,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wy,b0(e))}_fromTexture(e,t){e.mapping===aa||e.mapping===Va?this._setSize(e.image.length===0?wy:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=E0(e,!1,!1),i=Math.log2(e)-eM;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=E0(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=rM(),this._integrationMaterial=oM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wy);for(let o=0;o<=i;o++){let l=n.lodToRoughness(o,i);if(o>i-nM)r.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=l>0?Math.log2(t)+.5*Math.log2(6/(Vy*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=aM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function rM(){return $c("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vy}u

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
	`)}function oM(){return $c("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wy}},`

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
	`)}function aM(){return $c("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tM}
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
	`)}function lM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,y=!1){return d==null?null:y?o(d):r(d)}function r(d){if(d&&d.isTexture){let y=d.mapping;if(y===oh||y===ah)if(e.has(d)){let _=e.get(d).texture;return l(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let T=new xh(_.height);return T.fromEquirectangularTexture(n,d),e.set(d,T),d.addEventListener("dispose",u),l(T.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let y=d.mapping,_=y===oh||y===ah,T=y===aa||y===Va;if(_||T){let h=t.get(d),f=h!==void 0?h.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new T0(n)),h=_?i.fromEquirectangular(d,h):i.fromCubemap(d,h),h.texture.pmremVersion=d.pmremVersion,t.set(d,h),h.texture;if(h!==void 0)return h.texture;{let v=d.image;return _&&v&&v.height>0||T&&v&&a(v)?(i===null&&(i=new T0(n)),h=_?i.fromEquirectangular(d):i.fromCubemap(d),h.texture.pmremVersion=d.pmremVersion,t.set(d,h),d.addEventListener("dispose",g),h.texture):null}}}return d}function l(d,y){return y===oh?d.mapping=aa:y===ah&&(d.mapping=Va),d}function a(d){let y=0,_=6;for(let T=0;T<_;T++)d[T]!==void 0&&y++;return y===_}function u(d){let y=d.target;y.removeEventListener("dispose",u);let _=e.get(y);_!==void 0&&(e.delete(y),_.dispose())}function g(d){let y=d.target;y.removeEventListener("dispose",g);let _=t.get(y);_!==void 0&&(t.delete(y),_.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function cM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Eo("WebGLRenderer: "+i+" extension not supported."),s}}}function uM(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function l(_){a(_.target)}function a(_){_.index!==null&&e.remove(_.index);for(let h in _.attributes)e.remove(_.attributes[h]);_.removeEventListener("dispose",l),delete s[_.id],o.unregister(_);let T=r.get(_);T&&(e.remove(T),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function u(_,T){return s[T.id]!==void 0||(T.addEventListener("dispose",l),s[T.id]=new WeakRef(T),o.register(T,T.id,T),t.memory.geometries++),T}function g(_){let T=_.attributes;for(let h in T)e.update(T[h],n.ARRAY_BUFFER)}function m(_){let T=_.index,h=_.attributes.position,f=0;if(h===void 0)return;let v=T!==null?T.count:h.count-1,b=h.count>=65535?Yu:Xu,w=new b(Math.ceil(v/3)*6,1),A=w.array;if(T!==null){let p=T.array;f=T.version;for(let E=0,D=0;E<v;E+=3){let R=p[E+0],P=p[E+1],F=p[E+2];A[D++]=R,A[D++]=P,A[D++]=P,A[D++]=F,A[D++]=F,A[D++]=R}}else{f=h.version;for(let p=0,E=0;p<v;p+=3){let D=p+0,R=p+1,P=p+2;A[E++]=D,A[E++]=R,A[E++]=R,A[E++]=P,A[E++]=P,A[E++]=D}}w.version=f;let M=r.get(_);M&&e.remove(M),r.set(_,w)}function d(_){let T=r.get(_);if(T){let h=_.index;h!==null&&T.version<h.version&&m(_)}else m(_);return r.get(_)}function y(){for(let _ in s){let T=s[_].deref();T!==void 0&&a(T)}}return{get:u,update:g,getWireframeAttribute:d,dispose:y}}function hM(n,e,t){let i;function s(m){i=m}let r,o;function l(m){r=m.type,o=m.bytesPerElement}function a(m,d){n.drawElements(i,d,r,m*o),t.update(d,i,1)}function u(m,d,y){y!==0&&(n.drawElementsInstanced(i,d,r,m*o,y),t.update(d,i,y))}function g(m,d,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,m,0,y);let T=0;for(let h=0;h<y;h++)T+=d[h];t.update(T,i,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=u,this.renderMultiDraw=g}function fM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:Sn("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function dM(n,e,t){let i=new WeakMap,s=new yi;function r(o,l,a){let u=o.morphTargetInfluences,g=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=g!==void 0?g.length:0,d=i.get(l);if(d===void 0||d.count!==m){let D=function(){p.dispose(),i.delete(l),l.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let y=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,T=l.morphAttributes.color!==void 0,h=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],b=0;y===!0&&(b=1),_===!0&&(b=2),T===!0&&(b=3);let w=l.attributes.position.count*b,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let M=new Float32Array(w*A*4*m),p=new Wu(M,w,A,m);p.type=wr,p.needsUpdate=!0;let E=b*4;for(let R=0;R<m;R++){let P=h[R],F=f[R],L=v[R],I=w*A*4*R;for(let O=0;O<P.count;O++){let V=O*E;y===!0&&(s.fromBufferAttribute(P,O),M[I+V+0]=s.x,M[I+V+1]=s.y,M[I+V+2]=s.z,M[I+V+3]=0),_===!0&&(s.fromBufferAttribute(F,O),M[I+V+4]=s.x,M[I+V+5]=s.y,M[I+V+6]=s.z,M[I+V+7]=0),T===!0&&(s.fromBufferAttribute(L,O),M[I+V+8]=s.x,M[I+V+9]=s.y,M[I+V+10]=s.z,M[I+V+11]=L.itemSize===4?s.w:1)}}d={count:m,texture:p,size:new On(w,A)},i.set(l,d),l.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let y=0;for(let T=0;T<u.length;T++)y+=u[T];let _=l.morphTargetsRelative?1:1-y;a.getUniforms().setValue(n,"morphTargetBaseInfluence",_),a.getUniforms().setValue(n,"morphTargetInfluences",u)}a.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function pM(n,e,t,i,s){let r=new WeakMap;function o(u){let g=s.render.frame,m=u.geometry,d=e.get(u,m);if(r.get(d)!==g&&(e.update(d),r.set(d,g)),u.isInstancedMesh&&(u.hasEventListener("dispose",a)===!1&&u.addEventListener("dispose",a),r.get(u)!==g&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,g))),u.isSkinnedMesh){let y=u.skeleton;r.get(y)!==g&&(y.update(),r.set(y,g))}return d}function l(){r=new WeakMap}function a(u){let g=u.target;g.removeEventListener("dispose",a),i.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:o,dispose:l}}var mM={[Rm]:"LINEAR_TONE_MAPPING",[Cm]:"REINHARD_TONE_MAPPING",[Im]:"CINEON_TONE_MAPPING",[Pm]:"ACES_FILMIC_TONE_MAPPING",[Dm]:"AGX_TONE_MAPPING",[Nm]:"NEUTRAL_TONE_MAPPING",[Lm]:"CUSTOM_TONE_MAPPING"};function gM(n,e,t,i,s,r){let o=new Es(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,u=null,g=new Ni;g.setAttribute("position",new Xi([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new Xi([0,2,0,0,2,0],2));let m=new vd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new St(g,m),y=new Ld(-1,1,1,-1,0,1),_=null,T=null,h=!1,f,v=null,b=[],w=!1,A=performance.now();this.setSize=function(M,p){o.setSize(M,p),l!==null&&l.setSize(M,p),a!==null&&a.setSize(M,p);for(let E=0;E<b.length;E++){let D=b[E];D.setSize&&D.setSize(M,p)}},this.setEffects=function(M){b=M,w=b.length>0&&b[0].isRenderPass===!0;let p=o.width,E=o.height;b.length>0&&l===null&&(l=new Es(p,E,{type:so,depthBuffer:!1,stencilBuffer:!1}),a=new Es(p,E,{type:so,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&b.some(R=>R.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&u===null&&(u=new oa(p,E),r===!0&&(u.format=Io,u.type=Al)),o.dispose(),o.depthTexture=D?u:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let R=0;R<b.length;R++){let P=b[R];P.setSize&&P.setSize(p,E),D&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(u)}},this.begin=function(M,p){if(h||M.toneMapping===Co&&b.length===0)return!1;if(v=p,p!==null){let E=p.width,D=p.height;(o.width!==E||o.height!==D)&&this.setSize(E,D)}return w===!1&&M.setRenderTarget(o),f=M.toneMapping,M.toneMapping=Co,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=f,h=!0;let p=performance.now(),E=(p-A)/1e3;A=p;let D=o,R=l;for(let P=0;P<b.length;P++){let F=b[P];F.enabled!==!1&&(F.render(M,R,D,E),F.needsSwap!==!1&&(D=R,R=R===l?a:l))}if(_!==M.outputColorSpace||T!==M.toneMapping){_=M.outputColorSpace,T=M.toneMapping,m.defines={},Kn.getTransfer(_)===_i&&(m.defines.SRGB_TRANSFER="");let P=mM[T];P&&(m.defines[P]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(v),M.render(d,y),v=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),u!==null&&u.dispose(),g.dispose(),m.dispose()}}var Gy=new $s,qy=new oa(1,1),Xy=new Ju(1),Yy=new Wu,$y=new pd,Jy=new $u,Sy=[],My=[],Ey=new Float32Array(16),Ty=new Float32Array(9),Ay=new Float32Array(4);function Jc(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Sy[s];if(r===void 0&&(r=new Float32Array(s),Sy[s]=r),e!==0){i.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,n[o].toArray(r,l)}return r}function cs(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function us(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function R0(n,e){let t=My[e];t===void 0&&(t=new Int32Array(e),My[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function xM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function yM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cs(t,e))return;n.uniform2fv(this.addr,e),us(t,e)}}function vM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cs(t,e))return;n.uniform3fv(this.addr,e),us(t,e)}}function _M(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cs(t,e))return;n.uniform4fv(this.addr,e),us(t,e)}}function bM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cs(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),us(t,e)}else{if(cs(t,i))return;Ay.set(i),n.uniformMatrix2fv(this.addr,!1,Ay),us(t,i)}}function wM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cs(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),us(t,e)}else{if(cs(t,i))return;Ty.set(i),n.uniformMatrix3fv(this.addr,!1,Ty),us(t,i)}}function SM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cs(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),us(t,e)}else{if(cs(t,i))return;Ey.set(i),n.uniformMatrix4fv(this.addr,!1,Ey),us(t,i)}}function MM(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function EM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cs(t,e))return;n.uniform2iv(this.addr,e),us(t,e)}}function TM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cs(t,e))return;n.uniform3iv(this.addr,e),us(t,e)}}function AM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cs(t,e))return;n.uniform4iv(this.addr,e),us(t,e)}}function RM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function CM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cs(t,e))return;n.uniform2uiv(this.addr,e),us(t,e)}}function IM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cs(t,e))return;n.uniform3uiv(this.addr,e),us(t,e)}}function PM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cs(t,e))return;n.uniform4uiv(this.addr,e),us(t,e)}}function C0(n){return n.version===0&&(n.compareFunction=Xm,n.needsUpdate=!0),n}function LM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=C0(qy):r=Gy,t.setTexture2D(e||r,s)}function DM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||$y,s)}function NM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=C0(Xy):r=Jy,t.setTextureCube(e||r,s)}function UM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Yy,s)}function kM(n){switch(n){case 5126:return xM;case 35664:return yM;case 35665:return vM;case 35666:return _M;case 35674:return bM;case 35675:return wM;case 35676:return SM;case 5124:case 35670:return MM;case 35667:case 35671:return EM;case 35668:case 35672:return TM;case 35669:case 35673:return AM;case 5125:return RM;case 36294:return CM;case 36295:return IM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return LM;case 35679:case 36299:case 36307:return DM;case 35680:case 36300:case 36308:case 36293:return NM;case 36289:case 36303:case 36311:case 36292:return UM}}function FM(n,e){n.uniform1fv(this.addr,e)}function OM(n,e){let t=Jc(e,this.size,2);n.uniform2fv(this.addr,t)}function zM(n,e){let t=Jc(e,this.size,3);n.uniform3fv(this.addr,t)}function BM(n,e){let t=Jc(e,this.size,4);n.uniform4fv(this.addr,t)}function HM(n,e){let t=Jc(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function VM(n,e){let t=Jc(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function WM(n,e){let t=Jc(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function GM(n,e){n.uniform1iv(this.addr,e)}function qM(n,e){n.uniform2iv(this.addr,e)}function XM(n,e){n.uniform3iv(this.addr,e)}function YM(n,e){n.uniform4iv(this.addr,e)}function $M(n,e){n.uniform1uiv(this.addr,e)}function JM(n,e){n.uniform2uiv(this.addr,e)}function ZM(n,e){n.uniform3uiv(this.addr,e)}function KM(n,e){n.uniform4uiv(this.addr,e)}function jM(n,e,t){let i=this.cache,s=e.length,r=R0(t,s);cs(i,r)||(n.uniform1iv(this.addr,r),us(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=C0(qy):o=Gy;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function QM(n,e,t){let i=this.cache,s=e.length,r=R0(t,s);cs(i,r)||(n.uniform1iv(this.addr,r),us(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||$y,r[o])}function e3(n,e,t){let i=this.cache,s=e.length,r=R0(t,s);cs(i,r)||(n.uniform1iv(this.addr,r),us(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=C0(Xy):o=Jy;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function t3(n,e,t){let i=this.cache,s=e.length,r=R0(t,s);cs(i,r)||(n.uniform1iv(this.addr,r),us(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Yy,r[o])}function n3(n){switch(n){case 5126:return FM;case 35664:return OM;case 35665:return zM;case 35666:return BM;case 35674:return HM;case 35675:return VM;case 35676:return WM;case 5124:case 35670:return GM;case 35667:case 35671:return qM;case 35668:case 35672:return XM;case 35669:case 35673:return YM;case 5125:return $M;case 36294:return JM;case 36295:return ZM;case 36296:return KM;case 35678:case 36198:case 36298:case 36306:case 35682:return jM;case 35679:case 36299:case 36307:return QM;case 35680:case 36300:case 36308:case 36293:return e3;case 36289:case 36303:case 36311:case 36292:return t3}}var lg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=kM(t.type)}},cg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=n3(t.type)}},ug=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},rg=/(\w+)(\])?(\[|\.)?/g;function Ry(n,e){n.seq.push(e),n.map[e.id]=e}function i3(n,e,t){let i=n.name,s=i.length;for(rg.lastIndex=0;;){let r=rg.exec(i),o=rg.lastIndex,l=r[1],a=r[2]==="]",u=r[3];if(a&&(l=l|0),u===void 0||u==="["&&o+2===s){Ry(t,u===void 0?new lg(l,n,e):new cg(l,n,e));break}else{let m=t.map[l];m===void 0&&(m=new ug(l),Ry(t,m)),t=m}}}var Yc=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);i3(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=i[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Cy(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var s3=37297,r3=0;function o3(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;i.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}var Iy=new Rn;function a3(n){Kn._getMatrix(Iy,Kn.workingColorSpace,n);let e=`mat3( ${Iy.elements.map(t=>t.toFixed(4))} )`;switch(Kn.getTransfer(n)){case Hu:return[e,"LinearTransferOETF"];case _i:return[e,"sRGBTransferOETF"];default:return Mn("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Py(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+o3(n.getShaderSource(e),l)}else return r}function l3(n,e){let t=a3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var c3={[Rm]:"Linear",[Cm]:"Reinhard",[Im]:"Cineon",[Pm]:"ACESFilmic",[Dm]:"AgX",[Nm]:"Neutral",[Lm]:"Custom"};function u3(n,e){let t=c3[e];return t===void 0?(Mn("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var S0=new he;function h3(){Kn.getLuminanceCoefficients(S0);let n=S0.x.toFixed(4),e=S0.y.toFixed(4),t=S0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gh).join(`
`)}function d3(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function p3(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:l}}return t}function gh(n){return n!==""}function Ly(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dy(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var m3=/^[ \t]*#include +<([\w\d./]+)>/gm;function hg(n){return n.replace(m3,g3)}function g3(n,e){let t=zn[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hg(t)}var x3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ny(n){return n.replace(x3,y3)}function y3(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uy(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var v3={[sh]:"SHADOWMAP_TYPE_PCF",[Wc]:"SHADOWMAP_TYPE_VSM"};function _3(n){return v3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var b3={[Va]:"ENVMAP_MODE_REFRACTION"};function w3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":b3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var S3={[Am]:"ENVMAP_BLENDING_MULTIPLY",[Qx]:"ENVMAP_BLENDING_MIX",[ey]:"ENVMAP_BLENDING_ADD"};function M3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":S3[n.combine]||"ENVMAP_BLENDING_NONE"}function E3(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=_3(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=w3(t),m=M3(t),d=f3(t),y=d3(r),_=s.createProgram(),T,h,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(gh).join(`
`),T.length>0&&(T+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(gh).join(`
`),h.length>0&&(h+=`
`)):(T=[Uy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gh).join(`
`),h=[Uy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+g:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Co?"#define TONE_MAPPING":"",t.toneMapping!==Co?zn.tonemapping_pars_fragment:"",t.toneMapping!==Co?u3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",zn.colorspace_pars_fragment,l3("linearToOutputTexel",t.outputColorSpace),h3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gh).join(`
`)),o=hg(o),o=Ly(o,t),o=Dy(o,t),l=hg(l),l=Ly(l,t),l=Dy(l,t),o=Ny(o),l=Ny(l),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,T=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,h=["#define varying in",t.glslVersion===Ym?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ym?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let v=f+T+o,b=f+h+l,w=Cy(s,s.VERTEX_SHADER,v),A=Cy(s,s.FRAGMENT_SHADER,b);s.attachShader(_,w),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function M(R){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(w)||"",L=s.getShaderInfoLog(A)||"",I=P.trim(),O=F.trim(),V=L.trim(),B=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,A);else{let z=Py(s,w,"vertex"),k=Py(s,A,"fragment");Sn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+z+`
`+k)}else I!==""?Mn("WebGLProgram: Program Info Log:",I):(O===""||V==="")&&(K=!1);K&&(R.diagnostics={runnable:B,programLog:I,vertexShader:{log:O,prefix:T},fragmentShader:{log:V,prefix:h}})}s.deleteShader(w),s.deleteShader(A),p=new Yc(s,_),E=p3(s,_)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,s3)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=r3++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}var T3=0,fg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new dg(e),t.set(e,i)),i}},dg=class{constructor(e){this.id=T3++,this.code=e,this.usedTimes=0}};function A3(n){return n===Wa||n===fh||n===dh}function R3(n,e,t,i,s,r){let o=new Gu,l=new fg,a=new Set,u=[],g=new Map,m=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(p){return a.add(p),p===0?"uv":`uv${p}`}function _(p,E,D,R,P,F){let L=R.fog,I=P.geometry,O=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,B=e.get(p.envMap||O,V),K=d[p.type],z=i.precision;p.precision!==null&&(z=i.getMaxPrecision(p.precision),z!==p.precision&&Mn("WebGLProgram.getParameters:",p.precision,"not supported, using",z,"instead."));let k=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,q=k!==void 0?k.length:0,Q=0;I.morphAttributes.position!==void 0&&(Q=1),I.morphAttributes.normal!==void 0&&(Q=2),I.morphAttributes.color!==void 0&&(Q=3);let X,x,oe,ue;if(K){let gt=Lo[K];X=gt.vertexShader,x=gt.fragmentShader}else{X=p.vertexShader,x=p.fragmentShader;let gt=l.getVertexShaderStage(p),on=l.getFragmentShaderStage(p);l.update(p,gt,on),oe=gt.id,ue=on.id}let xe=n.getRenderTarget(),te=n.state.buffers.depth.getReversed(),Ve=P.isInstancedMesh===!0,je=P.isBatchedMesh===!0,Je=!!p.map,zt=!!p.matcap,wt=!!B,mt=wt&&B.isPMREMTexture===!0,It=!!p.aoMap,qe=!!p.lightMap,Le=!!p.bumpMap&&p.wireframe===!1,Ne=!!p.normalMap,rt=!!p.displacementMap,He=!!p.emissiveMap,Ee=!!p.metalnessMap,Be=!!p.roughnessMap,ee=p.anisotropy>0,H=p.clearcoat>0,Xe=p.diffuseRoughness>0,ct=p.dispersion>0,$e=p.retroreflectivity>0,ie=p.iridescence>0,be=p.sheen>0,le=p.transmission>0,c=ee&&!!p.anisotropyMap,N=H&&!!p.clearcoatMap,C=H&&!!p.clearcoatNormalMap,j=H&&!!p.clearcoatRoughnessMap,fe=Xe&&!!p.diffuseRoughnessMap,de=ie&&!!p.iridescenceMap,ve=ie&&!!p.iridescenceThicknessMap,_e=be&&!!p.sheenColorMap,se=be&&!!p.sheenRoughnessMap,Pe=!!p.specularMap,re=!!p.specularColorMap,st=!!p.specularIntensityMap,Z=le&&!!p.transmissionMap,Oe=le&&!!p.thicknessMap,ot=!!p.gradientMap,et=!!p.alphaMap,yt=p.alphaTest>0,dt=!!p.alphaHash,Lt=!!p.extensions,tt=Co;p.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(tt=n.toneMapping);let jt=mt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ke={shaderID:K,shaderType:p.type,shaderName:p.name,vertexShader:X,fragmentShader:x,defines:p.defines,customVertexShaderID:oe,customFragmentShaderID:ue,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:z,batching:je,batchingColor:je&&P._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&P.instanceColor!==null,instancingMorph:Ve&&P.morphTexture!==null,outputColorSpace:xe===null?n.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Kn.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Je,matcap:zt,envMap:wt,envMapMode:wt&&B.mapping,envMapPMREM:mt,envMapMaxLod:mt?jt.length-1:null,envMapSize:mt?jt[0].width:null,aoMap:It,lightMap:qe,bumpMap:Le,normalMap:Ne,displacementMap:rt,emissiveMap:He,normalMapObjectSpace:Ne&&p.normalMapType===iy,normalMapTangentSpace:Ne&&p.normalMapType===Wm,packedNormalMap:Ne&&p.normalMapType===Wm&&A3(p.normalMap.format),metalnessMap:Ee,roughnessMap:Be,anisotropy:ee,anisotropyMap:c,clearcoat:H,clearcoatMap:N,clearcoatNormalMap:C,clearcoatRoughnessMap:j,diffuseRoughness:Xe,diffuseRoughnessMap:fe,dispersion:ct,retroreflection:$e,iridescence:ie,iridescenceMap:de,iridescenceThicknessMap:ve,sheen:be,sheenColorMap:_e,sheenRoughnessMap:se,specularMap:Pe,specularColorMap:re,specularIntensityMap:st,transmission:le,transmissionMap:Z,thicknessMap:Oe,gradientMap:ot,opaque:p.transparent===!1&&p.blending===Gc&&p.alphaToCoverage===!1,alphaMap:et,alphaTest:yt,alphaHash:dt,combine:p.combine,mapUv:Je&&y(p.map.channel),aoMapUv:It&&y(p.aoMap.channel),lightMapUv:qe&&y(p.lightMap.channel),bumpMapUv:Le&&y(p.bumpMap.channel),normalMapUv:Ne&&y(p.normalMap.channel),displacementMapUv:rt&&y(p.displacementMap.channel),emissiveMapUv:He&&y(p.emissiveMap.channel),metalnessMapUv:Ee&&y(p.metalnessMap.channel),roughnessMapUv:Be&&y(p.roughnessMap.channel),anisotropyMapUv:c&&y(p.anisotropyMap.channel),clearcoatMapUv:N&&y(p.clearcoatMap.channel),clearcoatNormalMapUv:C&&y(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&y(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&y(p.diffuseRoughnessMap.channel),iridescenceMapUv:de&&y(p.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&y(p.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&y(p.sheenColorMap.channel),sheenRoughnessMapUv:se&&y(p.sheenRoughnessMap.channel),specularMapUv:Pe&&y(p.specularMap.channel),specularColorMapUv:re&&y(p.specularColorMap.channel),specularIntensityMapUv:st&&y(p.specularIntensityMap.channel),transmissionMapUv:Z&&y(p.transmissionMap.channel),thicknessMapUv:Oe&&y(p.thicknessMap.channel),alphaMapUv:et&&y(p.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ne||ee),vertexNormals:!!I.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(Je||et),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||I.attributes.normal===void 0&&Ne===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:te,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Q,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:tt,decodeVideoTexture:Je&&p.map.isVideoTexture===!0&&Kn.getTransfer(p.map.colorSpace)===_i,decodeVideoTextureEmissive:He&&p.emissiveMap.isVideoTexture===!0&&Kn.getTransfer(p.emissiveMap.colorSpace)===_i,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ro,flipSided:p.side===Ts,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Lt&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&p.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ke.vertexUv1s=a.has(1),Ke.vertexUv2s=a.has(2),Ke.vertexUv3s=a.has(3),a.clear(),Ke}function T(p){let E=[];if(p.shaderID?E.push(p.shaderID):(E.push(p.customVertexShaderID),E.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)E.push(D),E.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(h(E,p),f(E,p)),E.push(p.customProgramCacheKey),E.join()}function h(p,E){p.push(E.precision),p.push(E.outputColorSpace),p.push(E.envMapMode),p.push(E.envMapPMREM),p.push(E.envMapMaxLod),p.push(E.envMapSize),p.push(E.mapUv),p.push(E.alphaMapUv),p.push(E.lightMapUv),p.push(E.aoMapUv),p.push(E.bumpMapUv),p.push(E.normalMapUv),p.push(E.displacementMapUv),p.push(E.emissiveMapUv),p.push(E.metalnessMapUv),p.push(E.roughnessMapUv),p.push(E.anisotropyMapUv),p.push(E.clearcoatMapUv),p.push(E.clearcoatNormalMapUv),p.push(E.clearcoatRoughnessMapUv),p.push(E.diffuseRoughnessMapUv),p.push(E.iridescenceMapUv),p.push(E.iridescenceThicknessMapUv),p.push(E.sheenColorMapUv),p.push(E.sheenRoughnessMapUv),p.push(E.specularMapUv),p.push(E.specularColorMapUv),p.push(E.specularIntensityMapUv),p.push(E.transmissionMapUv),p.push(E.thicknessMapUv),p.push(E.combine),p.push(E.fogExp2),p.push(E.sizeAttenuation),p.push(E.morphTargetsCount),p.push(E.numSunLights),p.push(E.numDirLights),p.push(E.numPointLights),p.push(E.numSpotLights),p.push(E.numSpotLightMaps),p.push(E.numHemiLights),p.push(E.numRectAreaLights),p.push(E.numSunLightShadows),p.push(E.numDirLightShadows),p.push(E.numPointLightShadows),p.push(E.numSpotLightShadows),p.push(E.numSpotLightShadowsWithMaps),p.push(E.numLightProbeGrids),p.push(E.shadowMapType),p.push(E.toneMapping),p.push(E.numClippingPlanes),p.push(E.numClipIntersection),p.push(E.depthPacking)}function f(p,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function v(p){let E=d[p.type],D;if(E){let R=Lo[E];D=gy.clone(R.uniforms)}else D=p.uniforms;return D}function b(p,E){let D=g.get(E);return D!==void 0?++D.usedTimes:(D=new E3(n,E,p,s),u.push(D),g.set(E,D)),D}function w(p){if(--p.usedTimes===0){let E=u.indexOf(p);u[E]=u[u.length-1],u.pop(),g.delete(p.cacheKey),p.destroy()}}function A(p){l.remove(p)}function M(){l.dispose()}return{getParameters:_,getProgramCacheKey:T,getUniforms:v,acquireProgram:b,releaseProgram:w,releaseShaderCache:A,programs:u,dispose:M}}function C3(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function s(o,l,a){n.get(o)[l]=a}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function I3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ky(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Fy(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let y=0;return d.isInstancedMesh&&(y+=2),d.isSkinnedMesh&&(y+=1),y}function l(d,y,_,T,h,f){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:y,material:_,materialVariant:o(d),groupOrder:T,renderOrder:d.renderOrder,z:h,group:f},n[e]=v):(v.id=d.id,v.object=d,v.geometry=y,v.material=_,v.materialVariant=o(d),v.groupOrder=T,v.renderOrder=d.renderOrder,v.z=h,v.group=f),e++,v}function a(d,y,_,T,h,f,v){v.reversedDepth===!0&&(h=-h);let b=l(d,y,_,T,h,f);_.transmission>0?i.push(b):_.transparent===!0?s.push(b):t.push(b)}function u(d,y,_,T,h,f){let v=l(d,y,_,T,h,f);_.transmission>0?i.unshift(v):_.transparent===!0?s.unshift(v):t.unshift(v)}function g(d,y){t.length>1&&t.sort(d||I3),i.length>1&&i.sort(y||ky),s.length>1&&s.sort(y||ky)}function m(){for(let d=e,y=n.length;d<y;d++){let _=n[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:u,finish:m,sort:g}}function P3(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Fy,n.set(i,[o])):s>=r.length?(o=new Fy,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function L3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new he,color:new ii};break;case"SpotLight":t={position:new he,direction:new he,color:new ii,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new he,color:new ii,distance:0,decay:0};break;case"HemisphereLight":t={direction:new he,skyColor:new ii,groundColor:new ii};break;case"RectAreaLight":t={color:new ii,position:new he,halfWidth:new he,halfHeight:new he};break}return n[e.id]=t,t}}}function D3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new On};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new On};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new On,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var N3=0;function U3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function k3(n){let e=new L3,t=D3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new he,r=new Dn,o=new Dn;function l(u){let g=0,m=0,d=0,y=0,_=0,T=0,h=0,f=0,v=0,b=0,w=0,A=0,M=0,p=0,E=0,D=0;u.sort(U3);for(let P=0,F=u.length;P<F;P++){let L=u[P],I=L.color,O=L.intensity,V=L.distance,B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Wa?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)g+=I.r*O,m+=I.g*O,d+=I.b*O;else if(L.isSunLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,k=t.get(L);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[_]=k,i.sunShadowMap[_]=B;let q=z.getViewportCount();for(let Q=0;Q<q;Q++)i.sunShadowMatrix[T+Q]=z.getMatrix(Q),i.sunShadowCascade[T+Q]=z._cascadeData[Q];T+=q,_++}i.sun[y]=K,y++}else if(L.isDirectionalLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,k=t.get(L);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,i.directionalShadow[h]=k,i.directionalShadowMap[h]=B,i.directionalShadowMatrix[h]=L.shadow.matrix,A++}i.directional[h]=K,h++}else if(L.isSpotLight){let K=e.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(I).multiplyScalar(O),K.distance=V,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,i.spot[v]=K;let z=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,z.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[v]=z.matrix,L.castShadow){let k=t.get(L);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,i.spotShadow[v]=k,i.spotShadowMap[v]=B,p++}v++}else if(L.isRectAreaLight){let K=e.get(L);K.color.copy(I).multiplyScalar(O),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),i.rectArea[b]=K,b++}else if(L.isPointLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let z=L.shadow,k=t.get(L);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,k.shadowCameraNear=z.camera.near,k.shadowCameraFar=z.camera.far,i.pointShadow[f]=k,i.pointShadowMap[f]=B,i.pointShadowMatrix[f]=L.shadow.matrix,M++}i.point[f]=K,f++}else if(L.isHemisphereLight){let K=e.get(L);K.skyColor.copy(L.color).multiplyScalar(O),K.groundColor.copy(L.groundColor).multiplyScalar(O),i.hemi[w]=K,w++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Gt.LTC_FLOAT_1,i.rectAreaLTC2=Gt.LTC_FLOAT_2):(i.rectAreaLTC1=Gt.LTC_HALF_1,i.rectAreaLTC2=Gt.LTC_HALF_2)),i.ambient[0]=g,i.ambient[1]=m,i.ambient[2]=d;let R=i.hash;(R.sunLength!==y||R.directionalLength!==h||R.pointLength!==f||R.spotLength!==v||R.rectAreaLength!==b||R.hemiLength!==w||R.numSunShadows!==_||R.numDirectionalShadows!==A||R.numPointShadows!==M||R.numSpotShadows!==p||R.numSpotMaps!==E)&&(i.sun.length=y,i.directional.length=h,i.spot.length=v,i.rectArea.length=b,i.point.length=f,i.hemi.length=w,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=T,i.sunShadowCascade.length=T,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+E-D,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=D,R.sunLength=y,R.directionalLength=h,R.pointLength=f,R.spotLength=v,R.rectAreaLength=b,R.hemiLength=w,R.numSunShadows=_,R.numDirectionalShadows=A,R.numPointShadows=M,R.numSpotShadows=p,R.numSpotMaps=E,i.version=N3++)}function a(u,g){let m=0,d=0,y=0,_=0,T=0,h=0,f=g.matrixWorldInverse;for(let v=0,b=u.length;v<b;v++){let w=u[v];if(w.isSunLight){let A=i.sun[m];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(f),m++}else if(w.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),d++}else if(w.isSpotLight){let A=i.spot[_];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),_++}else if(w.isRectAreaLight){let A=i.rectArea[T];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(f),o.identity(),r.copy(w.matrixWorld),r.premultiply(f),o.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),T++}else if(w.isPointLight){let A=i.point[y];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(f),y++}else if(w.isHemisphereLight){let A=i.hemi[h];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(f),h++}}}return{setup:l,setupView:a,state:i}}function Oy(n){let e=new k3(n),t=[],i=[],s=[];function r(m){g.camera=m,t.length=0,i.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):t.push(m)}function l(m){i.push(m)}function a(){e.setup(t),s.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function u(m){e.setupView(t,m)}let g={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:g,setupLights:a,setupLightsView:u,pushLight:o,pushShadow:l}}function F3(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new Oy(n),e.set(s,[l])):r>=o.length?(l=new Oy(n),o.push(l)):l=o[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var O3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z3=`uniform sampler2D shadow_pass;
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
}`,B3=[new he(1,0,0),new he(-1,0,0),new he(0,1,0),new he(0,-1,0),new he(0,0,1),new he(0,0,-1)],H3=[new he(0,-1,0),new he(0,-1,0),new he(0,0,1),new he(0,0,-1),new he(0,-1,0),new he(0,-1,0)],zy=new Dn,mh=new he,og=new he;function V3(n,e,t){let i=new Ml,s=new On,r=new On,o=new yi,l=new _d,a=new bd,u={},g=t.maxTextureSize,m={[Ha]:Ts,[Ts]:Ha,[Ro]:Ro},d=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new On},radius:{value:4}},vertexShader:O3,fragmentShader:z3}),y=d.clone();y.defines.HORIZONTAL_PASS=1;let _=new Ni;_.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new St(_,d),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sh;let f=this.type;this.render=function(M,p,E){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||M.length===0)return;this.type===Ox&&(Mn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sh);let D=n.getRenderTarget(),R=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),F=n.state;F.setBlending(El),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=f!==this.type;L&&p.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=M.length;I<O;I++){let V=M[I],B=V.shadow;if(B===void 0){Mn("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let K=B.getFrameExtents();s.multiply(K),r.copy(B.mapSize),(s.x>g||s.y>g)&&(s.x>g&&(r.x=Math.floor(g/K.x),s.x=r.x*K.x,B.mapSize.x=r.x),s.y>g&&(r.y=Math.floor(g/K.y),s.y=r.y*K.y,B.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=z,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Wc){if(V.isPointLight){Mn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Es(s.x,s.y,{format:Wa,type:so,minFilter:Bi,magFilter:Bi,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new oa(s.x,s.y,wr),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=To,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=wi,B.map.depthTexture.magFilter=wi}else V.isPointLight?(B.map=new xh(s.x),B.map.depthTexture=new Ju(s.x,io)):(B.map=new Es(s.x,s.y),B.map.depthTexture=new oa(s.x,s.y,io)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=To,this.type===sh?(B.map.depthTexture.compareFunction=z?qm:Gm,B.map.depthTexture.minFilter=Bi,B.map.depthTexture.magFilter=Bi):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=wi,B.map.depthTexture.magFilter=wi);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let k=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,E);let q=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:E.layers;for(let Q=0;Q<k;Q++){let X=B.getCamera(Q);if(V.isPointLight){let x=B.camera,oe=B.matrix,ue=V.distance||x.far;ue!==x.far&&(x.far=ue,x.updateProjectionMatrix()),mh.setFromMatrixPosition(V.matrixWorld),x.position.copy(mh),og.copy(x.position),og.add(B3[Q]),x.up.copy(H3[Q]),x.lookAt(og),x.updateMatrixWorld(),oe.makeTranslation(-mh.x,-mh.y,-mh.z),zy.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),B._frustum.setFromProjectionMatrix(zy,x.coordinateSystem,x.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,Q),n.clear();else{Q===0&&(n.setRenderTarget(B.map),n.clear());let x=B.getViewport(Q);o.set(r.x*x.x,r.y*x.y,r.x*x.z,r.y*x.w),F.viewport(o)}i=B.getFrustum(Q),w(p,E,X,V,q,this.type)}B.isPointLightShadow!==!0&&this.type===Wc&&v(B,E),B.needsUpdate=!1}f=this.type,h.needsUpdate=!1,n.setRenderTarget(D,R,P)};function v(M,p){let E=e.update(T);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,y.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,y.needsUpdate=!0),M.mapPass===null?M.mapPass=new Es(s.x,s.y,{format:Wa,type:so}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(p,null,E,d,T,null),y.uniforms.shadow_pass.value=M.mapPass.texture,y.uniforms.resolution.value.set(M.map.width,M.map.height),y.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(p,null,E,y,T,null)}function b(M,p,E,D){let R=null,P=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)R=P;else if(R=E.isPointLight===!0?a:l,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let F=R.uuid,L=p.uuid,I=u[F];I===void 0&&(I={},u[F]=I);let O=I[L];O===void 0&&(O=R.clone(),I[L]=O,p.addEventListener("dispose",A)),R=O}if(R.visible=p.visible,R.wireframe=p.wireframe,D===Wc?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:m[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=n.properties.get(R);F.light=E}return R}function w(M,p,E,D,R,P){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===Wc)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let I=e.update(M),O=M.material;if(Array.isArray(O)){let V=I.groups;for(let B=0,K=V.length;B<K;B++){let z=V[B],k=O[z.materialIndex];if(k&&k.visible){let q=b(M,k,D,P);M.onBeforeShadow(n,M,p,E,I,q,z),n.renderBufferDirect(E,null,I,q,M,z),M.onAfterShadow(n,M,p,E,I,q,z)}}}else if(O.visible){let V=b(M,O,D,P);M.onBeforeShadow(n,M,p,E,I,V,null),n.renderBufferDirect(E,null,I,V,M,null),M.onAfterShadow(n,M,p,E,I,V,null)}}let L=M.children;for(let I=0,O=L.length;I<O;I++)w(L[I],p,E,D,R,P)}function A(M){M.target.removeEventListener("dispose",A);for(let E in u){let D=u[E],R=M.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function W3(n,e){function t(){let Z=!1,Oe=new yi,ot=null,et=new yi(0,0,0,0);return{setMask:function(yt){ot!==yt&&!Z&&(n.colorMask(yt,yt,yt,yt),ot=yt)},setLocked:function(yt){Z=yt},setClear:function(yt,dt,Lt,tt,jt){jt===!0&&(yt*=tt,dt*=tt,Lt*=tt),Oe.set(yt,dt,Lt,tt),et.equals(Oe)===!1&&(n.clearColor(yt,dt,Lt,tt),et.copy(Oe))},reset:function(){Z=!1,ot=null,et.set(-1,0,0,0)}}}function i(){let Z=!1,Oe=!1,ot=null,et=null,yt=null;return{setReversed:function(dt){if(Oe!==dt){let Lt=e.get("EXT_clip_control");dt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),Oe=dt;let tt=yt;yt=null,this.setClear(tt)}},getReversed:function(){return Oe},setTest:function(dt){dt?te(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(dt){ot!==dt&&!Z&&(n.depthMask(dt),ot=dt)},setFunc:function(dt){if(Oe&&(dt=py[dt]),et!==dt){switch(dt){case nd:n.depthFunc(n.NEVER);break;case id:n.depthFunc(n.ALWAYS);break;case sd:n.depthFunc(n.LESS);break;case Uc:n.depthFunc(n.LEQUAL);break;case rd:n.depthFunc(n.EQUAL);break;case od:n.depthFunc(n.GEQUAL);break;case ad:n.depthFunc(n.GREATER);break;case ld:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}et=dt}},setLocked:function(dt){Z=dt},setClear:function(dt){yt!==dt&&(yt=dt,Oe&&(dt=1-dt),n.clearDepth(dt))},reset:function(){Z=!1,ot=null,et=null,yt=null,Oe=!1}}}function s(){let Z=!1,Oe=null,ot=null,et=null,yt=null,dt=null,Lt=null,tt=null,jt=null;return{setTest:function(Ke){Z||(Ke?te(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(Ke){Oe!==Ke&&!Z&&(n.stencilMask(Ke),Oe=Ke)},setFunc:function(Ke,gt,on){(ot!==Ke||et!==gt||yt!==on)&&(n.stencilFunc(Ke,gt,on),ot=Ke,et=gt,yt=on)},setOp:function(Ke,gt,on){(dt!==Ke||Lt!==gt||tt!==on)&&(n.stencilOp(Ke,gt,on),dt=Ke,Lt=gt,tt=on)},setLocked:function(Ke){Z=Ke},setClear:function(Ke){jt!==Ke&&(n.clearStencil(Ke),jt=Ke)},reset:function(){Z=!1,Oe=null,ot=null,et=null,yt=null,dt=null,Lt=null,tt=null,jt=null}}}let r=new t,o=new i,l=new s,a={},u=new WeakMap,g={},m={},d={},y=new WeakMap,_=[],T=null,h=!1,f=null,v=null,b=null,w=null,A=null,M=null,p=null,E=new ii(0,0,0),D=0,R=!1,P=null,F=null,L=null,I=null,O=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=K>=1):z.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=K>=2);let k=null,q={},Q=n.getParameter(n.SCISSOR_BOX),X=n.getParameter(n.VIEWPORT),x=new yi().fromArray(Q),oe=new yi().fromArray(X);function ue(Z,Oe,ot,et){let yt=new Uint8Array(4),dt=n.createTexture();n.bindTexture(Z,dt),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Lt=0;Lt<ot;Lt++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(Oe,0,n.RGBA,1,1,et,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(Oe+Lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return dt}let xe={};xe[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),xe[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xe[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),te(n.DEPTH_TEST),o.setFunc(Uc),Ne(!1),rt(bm),te(n.CULL_FACE),qe(El);function te(Z){g[Z]!==!0&&(n.enable(Z),g[Z]=!0)}function Ve(Z){g[Z]!==!1&&(n.disable(Z),g[Z]=!1)}function je(Z,Oe){return Z===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===Oe&&d[n.READ_FRAMEBUFFER]===Oe?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Oe),d[n.DRAW_FRAMEBUFFER]=Oe,d[n.READ_FRAMEBUFFER]=Oe,!0):d[Z]===Oe?!1:(n.bindFramebuffer(Z,Oe),d[Z]=Oe,!0)}function Je(Z){return Z===n.FRAMEBUFFER&&(Z=n.DRAW_FRAMEBUFFER),d[Z]||null}function zt(Z,Oe){let ot=_,et=!1;if(Z){ot=y.get(Oe),ot===void 0&&(ot=[],y.set(Oe,ot));let yt=Z.textures;if(ot.length!==yt.length||ot[0]!==n.COLOR_ATTACHMENT0){for(let dt=0,Lt=yt.length;dt<Lt;dt++)ot[dt]=n.COLOR_ATTACHMENT0+dt;ot.length=yt.length,et=!0}}else ot[0]!==n.BACK&&(ot[0]=n.BACK,et=!0);et&&n.drawBuffers(ot)}function wt(Z){return T!==Z?(n.useProgram(Z),T=Z,!0):!1}let mt={[Tl]:n.FUNC_ADD,[zx]:n.FUNC_SUBTRACT,[Bx]:n.FUNC_REVERSE_SUBTRACT};mt[Hx]=n.MIN,mt[Vx]=n.MAX;let It={[rh]:n.ZERO,[kd]:n.ONE,[Fd]:n.SRC_COLOR,[Em]:n.SRC_ALPHA,[$x]:n.SRC_ALPHA_SATURATE,[Xx]:n.DST_COLOR,[Gx]:n.DST_ALPHA,[Wx]:n.ONE_MINUS_SRC_COLOR,[Tm]:n.ONE_MINUS_SRC_ALPHA,[Yx]:n.ONE_MINUS_DST_COLOR,[qx]:n.ONE_MINUS_DST_ALPHA,[Jx]:n.CONSTANT_COLOR,[Zx]:n.ONE_MINUS_CONSTANT_COLOR,[Kx]:n.CONSTANT_ALPHA,[jx]:n.ONE_MINUS_CONSTANT_ALPHA};function qe(Z,Oe,ot,et,yt,dt,Lt,tt,jt,Ke){if(Z===El){h===!0&&(Ve(n.BLEND),h=!1);return}if(h===!1&&(te(n.BLEND),h=!0),Z!==Ud){if(Z!==f||Ke!==R){if((v!==Tl||A!==Tl)&&(n.blendEquation(n.FUNC_ADD),v=Tl,A=Tl),Ke)switch(Z){case Gc:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wm:n.blendFunc(n.ONE,n.ONE);break;case Sm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Sn("WebGLState: Invalid blending: ",Z);break}else switch(Z){case Gc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wm:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sm:Sn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mm:Sn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Sn("WebGLState: Invalid blending: ",Z);break}b=null,w=null,M=null,p=null,E.set(0,0,0),D=0,f=Z,R=Ke}return}yt=yt||Oe,dt=dt||ot,Lt=Lt||et,(Oe!==v||yt!==A)&&(n.blendEquationSeparate(mt[Oe],mt[yt]),v=Oe,A=yt),(ot!==b||et!==w||dt!==M||Lt!==p)&&(n.blendFuncSeparate(It[ot],It[et],It[dt],It[Lt]),b=ot,w=et,M=dt,p=Lt),(tt.equals(E)===!1||jt!==D)&&(n.blendColor(tt.r,tt.g,tt.b,jt),E.copy(tt),D=jt),f=Z,R=!1}function Le(Z,Oe){Z.side===Ro?Ve(n.CULL_FACE):te(n.CULL_FACE);let ot=Z.side===Ts;Oe&&(ot=!ot),Ne(ot),Z.blending===Gc&&Z.transparent===!1?qe(El):qe(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let et=Z.stencilWrite;l.setTest(et),et&&(l.setMask(Z.stencilWriteMask),l.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),l.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Ee(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(Z){P!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),P=Z)}function rt(Z){Z!==kx?(te(n.CULL_FACE),Z!==F&&(Z===bm?n.cullFace(n.BACK):Z===Fx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),F=Z}function He(Z){Z!==L&&(B&&n.lineWidth(Z),L=Z)}function Ee(Z,Oe,ot){Z?(te(n.POLYGON_OFFSET_FILL),(I!==Oe||O!==ot)&&(I=Oe,O=ot,o.getReversed()&&(Oe=-Oe,ot=-ot),n.polygonOffset(Oe,ot))):Ve(n.POLYGON_OFFSET_FILL)}function Be(Z){Z?te(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function ee(Z){Z===void 0&&(Z=n.TEXTURE0+V-1),k!==Z&&(n.activeTexture(Z),k=Z)}function H(Z,Oe,ot){ot===void 0&&(k===null?ot=n.TEXTURE0+V-1:ot=k);let et=q[ot];et===void 0&&(et={type:void 0,texture:void 0},q[ot]=et),(et.type!==Z||et.texture!==Oe)&&(k!==ot&&(n.activeTexture(ot),k=ot),n.bindTexture(Z,Oe||xe[Z]),et.type=Z,et.texture=Oe)}function Xe(){let Z=q[k];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function ct(){try{n.compressedTexImage2D(...arguments)}catch(Z){Sn("WebGLState:",Z)}}function $e(){try{n.compressedTexImage3D(...arguments)}catch(Z){Sn("WebGLState:",Z)}}function ie(){try{n.texSubImage2D(...arguments)}catch(Z){Sn("WebGLState:",Z)}}function be(){try{n.texSubImage3D(...arguments)}catch(Z){Sn("WebGLState:",Z)}}function le(){try{n.compressedTexSubImage2D(...arguments)}catch(Z){Sn("WebGLState:",Z)}}function c(){try{n.compressedTexSubImage3D(...arguments)}catch(Z){Sn("WebGLState:",Z)}}function N(){try{n.texStorage2D(...arguments)}catch(Z){Sn("WebGLState:",Z)}}function C(){try{n.texStorage3D(...arguments)}catch(Z){Sn("WebGLState:",Z)}}function j(){try{n.texImage2D(...arguments)}catch(Z){Sn("WebGLState:",Z)}}function fe(){try{n.texImage3D(...arguments)}catch(Z){Sn("WebGLState:",Z)}}function de(Z){return m[Z]!==void 0?m[Z]:n.getParameter(Z)}function ve(Z,Oe){m[Z]!==Oe&&(n.pixelStorei(Z,Oe),m[Z]=Oe)}function _e(Z){x.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),x.copy(Z))}function se(Z){oe.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),oe.copy(Z))}function Pe(Z,Oe){let ot=u.get(Oe);ot===void 0&&(ot=new WeakMap,u.set(Oe,ot));let et=ot.get(Z);et===void 0&&(et=n.getUniformBlockIndex(Oe,Z.name),n.uniformBlockBinding(Oe,et,et),ot.set(Z,et))}function re(Z,Oe,ot){let yt=u.get(Oe).get(Z);a[yt]!==ot&&(n.bindBufferBase(n.UNIFORM_BUFFER,yt,ot),a[yt]=ot)}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),g={},m={},k=null,q={},d={},a={},y=new WeakMap,_=[],T=null,h=!1,f=null,v=null,b=null,w=null,A=null,M=null,p=null,E=new ii(0,0,0),D=0,R=!1,P=null,F=null,L=null,I=null,O=null,x.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:te,disable:Ve,bindFramebuffer:je,getBoundFramebuffer:Je,drawBuffers:zt,useProgram:wt,setBlending:qe,setMaterial:Le,setFlipSided:Ne,setCullFace:rt,setLineWidth:He,setPolygonOffset:Ee,setScissorTest:Be,activeTexture:ee,bindTexture:H,unbindTexture:Xe,compressedTexImage2D:ct,compressedTexImage3D:$e,texImage2D:j,texImage3D:fe,pixelStorei:ve,getParameter:de,updateUBOMapping:Pe,uniformBlockBinding:re,texStorage2D:N,texStorage3D:C,texSubImage2D:ie,texSubImage3D:be,compressedTexSubImage2D:le,compressedTexSubImage3D:c,scissor:_e,viewport:se,reset:st}}function G3(n,e,t,i,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new On,g=new WeakMap,m=new Set,d,y=new WeakMap,_=new Set,T=new FinalizationRegistry(N=>_.delete(N)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(N,C){return h?new OffscreenCanvas(N,C):kc("canvas")}function v(N,C,j){let fe=1,de=c(N);if((de.width>j||de.height>j)&&(fe=j/Math.max(de.width,de.height)),fe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ve=Math.floor(fe*de.width),_e=Math.floor(fe*de.height);d===void 0&&(d=f(ve,_e));let se=C?f(ve,_e):d;return se.width=ve,se.height=_e,se.getContext("2d").drawImage(N,0,0,ve,_e),Mn("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ve+"x"+_e+")."),se}else return"data"in N&&Mn("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),N;return N}function b(N){return N.type===wr&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function w(N){n.generateMipmap(N)}function A(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(N,C,j,fe,de,ve=!1){if(N!==null){if(n[N]!==void 0)return n[N];Mn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let _e;fe&&(_e=e.get("EXT_texture_norm16"),_e||Mn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=C;if(C===n.RED&&(j===n.FLOAT&&(se=n.R32F),j===n.HALF_FLOAT&&(se=n.R16F),j===n.UNSIGNED_BYTE&&(se=n.R8),j===n.UNSIGNED_SHORT&&_e&&(se=_e.R16_EXT),j===n.SHORT&&_e&&(se=_e.R16_SNORM_EXT)),C===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(se=n.R8UI),j===n.UNSIGNED_SHORT&&(se=n.R16UI),j===n.UNSIGNED_INT&&(se=n.R32UI),j===n.BYTE&&(se=n.R8I),j===n.SHORT&&(se=n.R16I),j===n.INT&&(se=n.R32I)),C===n.RG&&(j===n.FLOAT&&(se=n.RG32F),j===n.HALF_FLOAT&&(se=n.RG16F),j===n.UNSIGNED_BYTE&&(se=n.RG8),j===n.UNSIGNED_SHORT&&_e&&(se=_e.RG16_EXT),j===n.SHORT&&_e&&(se=_e.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(se=n.RG8UI),j===n.UNSIGNED_SHORT&&(se=n.RG16UI),j===n.UNSIGNED_INT&&(se=n.RG32UI),j===n.BYTE&&(se=n.RG8I),j===n.SHORT&&(se=n.RG16I),j===n.INT&&(se=n.RG32I)),C===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(se=n.RGB8UI),j===n.UNSIGNED_SHORT&&(se=n.RGB16UI),j===n.UNSIGNED_INT&&(se=n.RGB32UI),j===n.BYTE&&(se=n.RGB8I),j===n.SHORT&&(se=n.RGB16I),j===n.INT&&(se=n.RGB32I)),C===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),j===n.UNSIGNED_INT&&(se=n.RGBA32UI),j===n.BYTE&&(se=n.RGBA8I),j===n.SHORT&&(se=n.RGBA16I),j===n.INT&&(se=n.RGBA32I)),C===n.RGB&&(j===n.UNSIGNED_SHORT&&_e&&(se=_e.RGB16_EXT),j===n.SHORT&&_e&&(se=_e.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),C===n.RGBA){let Pe=ve?Hu:Kn.getTransfer(de);j===n.FLOAT&&(se=n.RGBA32F),j===n.HALF_FLOAT&&(se=n.RGBA16F),j===n.UNSIGNED_BYTE&&(se=Pe===_i?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&_e&&(se=_e.RGBA16_EXT),j===n.SHORT&&_e&&(se=_e.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function p(N,C){let j;return N?C===null||C===io||C===Al?j=n.DEPTH24_STENCIL8:C===wr?j=n.DEPTH32F_STENCIL8:C===qc&&(j=n.DEPTH24_STENCIL8,Mn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===io||C===Al?j=n.DEPTH_COMPONENT24:C===wr?j=n.DEPTH_COMPONENT32F:C===qc&&(j=n.DEPTH_COMPONENT16),j}function E(N,C){return b(N)===!0||N.isFramebufferTexture&&N.minFilter!==wi&&N.minFilter!==Bi?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function D(N){let C=new WeakRef(N);i.get(N).__ref=C,_.add(C),T.register(N,C,C)}function R(N){let C=i.get(N).__ref;C!==void 0&&(_.delete(C),T.unregister(C))}function P(N){L(N.target)}function F(N){I(N.target)}function L(N){N.removeEventListener("dispose",P),R(N),V(N),N.isVideoTexture&&g.delete(N),N.isHTMLTexture&&m.delete(N)}function I(N){N.removeEventListener("dispose",F),R(N),K(N)}function O(){for(let N of _){let C=N.deref();C!==void 0&&(C.isRenderTarget===!0?I(C):L(C))}_.clear(),m.clear()}function V(N){let C=i.get(N);if(C.__webglInit===void 0)return;let j=N.source,fe=y.get(j);if(fe){let de=fe[C.__cacheKey];de.usedTimes--,de.usedTimes===0&&B(N),Object.keys(fe).length===0&&y.delete(j)}i.remove(N)}function B(N){let C=i.get(N);n.deleteTexture(C.__webglTexture);let j=N.source,fe=y.get(j);delete fe[C.__cacheKey],o.memory.textures--}function K(N){let C=i.get(N);C.__depthDisposeCallback&&C.__depthDisposeCallback();let j=N.depthTexture;if(j&&j.renderTarget===N&&L(j),N.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(C.__webglFramebuffer[de]))for(let ve=0;ve<C.__webglFramebuffer[de].length;ve++)n.deleteFramebuffer(C.__webglFramebuffer[de][ve]);else n.deleteFramebuffer(C.__webglFramebuffer[de]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[de])}else{if(Array.isArray(C.__webglFramebuffer))for(let de=0;de<C.__webglFramebuffer.length;de++)n.deleteFramebuffer(C.__webglFramebuffer[de]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let de=0;de<C.__webglColorRenderbuffer.length;de++)C.__webglColorRenderbuffer[de]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[de]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let fe=N.textures;for(let de=0,ve=fe.length;de<ve;de++){let _e=i.get(fe[de]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),o.memory.textures--),i.remove(fe[de])}i.remove(N)}let z=0;function k(){z=0}function q(){return z}function Q(N){z=N}function X(){let N=z;return N>=s.maxTextures&&Mn("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,N}function x(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.mipmapsAutoUpdate),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function oe(N,C){let j=i.get(N);if(N.isVideoTexture&&be(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&j.__version!==N.version){let fe=N.image;if(fe===null)Mn("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)Mn("WebGLRenderer: Texture marked for update but image is incomplete");else{qe(j,N,C);return}}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+C)}function ue(N,C){let j=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){qe(j,N,C);return}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+C)}function xe(N,C){let j=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){qe(j,N,C);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+C)}function te(N,C){let j=i.get(N);if(N.version>0&&j.__version!==N.version){Le(j,N,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+C)}let Ve={[ka]:n.REPEAT,[Mo]:n.CLAMP_TO_EDGE,[cd]:n.MIRRORED_REPEAT},je={[wi]:n.NEAREST,[Od]:n.NEAREST_MIPMAP_NEAREST,[km]:n.NEAREST_MIPMAP_LINEAR,[Bi]:n.LINEAR,[ty]:n.LINEAR_MIPMAP_NEAREST,[Hr]:n.LINEAR_MIPMAP_LINEAR},Je={[ry]:n.NEVER,[Xm]:n.ALWAYS,[oy]:n.LESS,[Gm]:n.LEQUAL,[ay]:n.EQUAL,[qm]:n.GEQUAL,[ly]:n.GREATER,[cy]:n.NOTEQUAL};function zt(N,C){let j=C.magFilter,fe=C.minFilter;if(C.type===wr&&C.format!==To&&C.format!==Io&&e.has("OES_texture_float_linear")===!1&&((j!==wi||fe!==wi&&fe!==Od)&&Eo("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=wi,fe=fe!==wi&&fe!==Bi&&C.mipmaps.length>0?Od:wi),n.texParameteri(N,n.TEXTURE_WRAP_S,Ve[C.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Ve[C.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Ve[C.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,je[j]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,je[fe]),C.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Je[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===wi||C.minFilter!==km&&C.minFilter!==Hr||C.type===wr&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let de=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function wt(N,C){let j=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",P),D(C));let fe=C.source,de=y.get(fe);de===void 0&&(de={},y.set(fe,de));let ve=x(C);if(ve!==N.__cacheKey){de[ve]===void 0&&(de[ve]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),de[ve].usedTimes++;let _e=de[N.__cacheKey];_e!==void 0&&(de[N.__cacheKey].usedTimes--,_e.usedTimes===0&&B(C)),N.__cacheKey=ve,N.__webglTexture=de[ve].texture}return j}function mt(N,C,j){return Math.floor(Math.floor(N/j)/C)}function It(N,C,j,fe){let ve=N.updateRanges;if(ve.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,j,fe,C.data);else{ve.sort((st,Z)=>st.start-Z.start);let _e=0;for(let st=1;st<ve.length;st++){let Z=ve[_e],Oe=ve[st],ot=Z.start+Z.count,et=mt(Oe.start,C.width,4),yt=mt(Z.start,C.width,4);Oe.start<=ot+1&&et===yt&&mt(Oe.start+Oe.count-1,C.width,4)===et?Z.count=Math.max(Z.count,Oe.start+Oe.count-Z.start):(++_e,ve[_e]=Oe)}ve.length=_e+1;let se=t.getParameter(n.UNPACK_ROW_LENGTH),Pe=t.getParameter(n.UNPACK_SKIP_PIXELS),re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let st=0,Z=ve.length;st<Z;st++){let Oe=ve[st],ot=Math.floor(Oe.start/4),et=Math.ceil(Oe.count/4),yt=ot%C.width,dt=Math.floor(ot/C.width),Lt=et,tt=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),t.pixelStorei(n.UNPACK_SKIP_ROWS,dt),t.texSubImage2D(n.TEXTURE_2D,0,yt,dt,Lt,tt,j,fe,C.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,re)}}function qe(N,C,j){let fe=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(fe=n.TEXTURE_3D);let de=wt(N,C),ve=C.source;t.bindTexture(fe,N.__webglTexture,n.TEXTURE0+j);let _e=i.get(ve);if(ve.version!==_e.__version||de===!0){if(t.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let tt=Kn.getPrimaries(Kn.workingColorSpace),jt=C.colorSpace===la?null:Kn.getPrimaries(C.colorSpace),Ke=C.colorSpace===la||tt===jt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let Pe=v(C.image,!1,s.maxTextureSize);Pe=le(C,Pe);let re=r.convert(C.format,C.colorSpace),st=r.convert(C.type),Z=M(C.internalFormat,re,st,C.normalized,C.colorSpace,C.isVideoTexture);zt(fe,C);let Oe,ot=C.mipmaps,et=C.isVideoTexture!==!0,yt=_e.__version===void 0||de===!0,dt=ve.dataReady,Lt=E(C,Pe);if(C.isDepthTexture)Z=p(C.format===Io,C.type),yt&&(et?t.texStorage2D(n.TEXTURE_2D,1,Z,Pe.width,Pe.height):t.texImage2D(n.TEXTURE_2D,0,Z,Pe.width,Pe.height,0,re,st,null));else if(C.isDataTexture)if(ot.length>0){et&&yt&&t.texStorage2D(n.TEXTURE_2D,Lt,Z,ot[0].width,ot[0].height);for(let tt=0,jt=ot.length;tt<jt;tt++)Oe=ot[tt],et?dt&&t.texSubImage2D(n.TEXTURE_2D,tt,0,0,Oe.width,Oe.height,re,st,Oe.data):t.texImage2D(n.TEXTURE_2D,tt,Z,Oe.width,Oe.height,0,re,st,Oe.data);C.generateMipmaps=!1}else et?(yt&&t.texStorage2D(n.TEXTURE_2D,Lt,Z,Pe.width,Pe.height),dt&&It(C,Pe,re,st)):t.texImage2D(n.TEXTURE_2D,0,Z,Pe.width,Pe.height,0,re,st,Pe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){et&&yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,Z,ot[0].width,ot[0].height,Pe.depth);for(let tt=0,jt=ot.length;tt<jt;tt++)if(Oe=ot[tt],C.format!==Js)if(re!==null)if(et){if(dt)if(C.layerUpdates.size>0){let Ke=Qm(Oe.width,Oe.height,C.format,C.type);for(let gt of C.layerUpdates){let on=Oe.data.subarray(gt*Ke/Oe.data.BYTES_PER_ELEMENT,(gt+1)*Ke/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,gt,Oe.width,Oe.height,1,re,on)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,Oe.width,Oe.height,Pe.depth,re,Oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,tt,Z,Oe.width,Oe.height,Pe.depth,0,Oe.data,0,0);else Mn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?dt&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,Oe.width,Oe.height,Pe.depth,re,st,Oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,tt,Z,Oe.width,Oe.height,Pe.depth,0,re,st,Oe.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{et&&yt&&t.texStorage2D(n.TEXTURE_2D,Lt,Z,ot[0].width,ot[0].height);for(let tt=0,jt=ot.length;tt<jt;tt++)Oe=ot[tt],C.format!==Js?re!==null?et?dt&&t.compressedTexSubImage2D(n.TEXTURE_2D,tt,0,0,Oe.width,Oe.height,re,Oe.data):t.compressedTexImage2D(n.TEXTURE_2D,tt,Z,Oe.width,Oe.height,0,Oe.data):Mn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?dt&&t.texSubImage2D(n.TEXTURE_2D,tt,0,0,Oe.width,Oe.height,re,st,Oe.data):t.texImage2D(n.TEXTURE_2D,tt,Z,Oe.width,Oe.height,0,re,st,Oe.data)}else if(C.isDataArrayTexture)if(et){if(yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,Z,Pe.width,Pe.height,Pe.depth),dt)if(C.layerUpdates.size>0){let tt=Qm(Pe.width,Pe.height,C.format,C.type);for(let jt of C.layerUpdates){let Ke=Pe.data.subarray(jt*tt/Pe.data.BYTES_PER_ELEMENT,(jt+1)*tt/Pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,jt,Pe.width,Pe.height,1,re,st,Ke)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Pe.width,Pe.height,Pe.depth,re,st,Pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Z,Pe.width,Pe.height,Pe.depth,0,re,st,Pe.data);else if(C.isData3DTexture)et?(yt&&t.texStorage3D(n.TEXTURE_3D,Lt,Z,Pe.width,Pe.height,Pe.depth),dt&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Pe.width,Pe.height,Pe.depth,re,st,Pe.data)):t.texImage3D(n.TEXTURE_3D,0,Z,Pe.width,Pe.height,Pe.depth,0,re,st,Pe.data);else if(C.isFramebufferTexture){if(yt)if(et)t.texStorage2D(n.TEXTURE_2D,Lt,Z,Pe.width,Pe.height);else{let tt=Pe.width,jt=Pe.height;for(let Ke=0;Ke<Lt;Ke++)t.texImage2D(n.TEXTURE_2D,Ke,Z,tt,jt,0,re,st,null),tt>>=1,jt>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let tt=n.canvas;if(tt.getAttribute("content")!=="drawable"&&tt.setAttribute("content","drawable"),Pe.hasAttribute("drawable")||Pe.setAttribute("drawable",""),Pe.parentNode!==tt){tt.appendChild(Pe),m.add(C),tt.onpaint=on=>{let Ln=on.changedElements;for(let Qt of m)Ln.includes(Qt.image)&&(Qt.needsUpdate=!0)},tt.requestPaint();return}let jt;try{jt=tt.getElementImageDefaultSize(Pe)}catch(on){if(on.name!=="InvalidStateError")throw on;tt.requestPaint();return}let Ke=Math.ceil(jt.width),gt=Math.ceil(jt.height);if(Ke===0||gt===0)return;(yt||N.__width!==Ke||N.__height!==gt)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ke,gt,0,n.RGBA,n.UNSIGNED_BYTE,null),N.__width=Ke,N.__height=gt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Pe,{width:Ke,height:gt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ot.length>0){if(et&&yt){let tt=c(ot[0]);t.texStorage2D(n.TEXTURE_2D,Lt,Z,tt.width,tt.height)}for(let tt=0,jt=ot.length;tt<jt;tt++)Oe=ot[tt],et?dt&&t.texSubImage2D(n.TEXTURE_2D,tt,0,0,re,st,Oe):t.texImage2D(n.TEXTURE_2D,tt,Z,re,st,Oe);C.generateMipmaps=!1}else if(et){if(yt){let tt=c(Pe);t.texStorage2D(n.TEXTURE_2D,Lt,Z,tt.width,tt.height)}dt&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re,st,Pe)}else t.texImage2D(n.TEXTURE_2D,0,Z,re,st,Pe);b(C)&&C.mipmapsAutoUpdate===!0&&w(fe),_e.__version=ve.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function Le(N,C,j){if(C.image.length!==6)return;let fe=wt(N,C),de=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+j);let ve=i.get(de);if(de.version!==ve.__version||fe===!0){t.activeTexture(n.TEXTURE0+j);let _e=Kn.getPrimaries(Kn.workingColorSpace),se=C.colorSpace===la?null:Kn.getPrimaries(C.colorSpace),Pe=C.colorSpace===la||_e===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let re=C.isCompressedTexture||C.image[0].isCompressedTexture,st=C.image[0]&&C.image[0].isDataTexture,Z=[];for(let gt=0;gt<6;gt++)!re&&!st?Z[gt]=v(C.image[gt],!0,s.maxCubemapSize):Z[gt]=st?C.image[gt].image:C.image[gt],Z[gt]=le(C,Z[gt]);let Oe=Z[0],ot=r.convert(C.format,C.colorSpace),et=r.convert(C.type),yt=M(C.internalFormat,ot,et,C.normalized,C.colorSpace),dt=C.isVideoTexture!==!0,Lt=ve.__version===void 0||fe===!0,tt=de.dataReady,jt=E(C,Oe);zt(n.TEXTURE_CUBE_MAP,C);let Ke;if(C.isDepthTexture){if(yt=p(C.format===Io,C.type),Lt)if(dt)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,yt,Oe.width,Oe.height);else for(let gt=0;gt<6;gt++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,yt,Oe.width,Oe.height,0,ot,et,null)}else if(re){dt&&Lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,jt,yt,Oe.width,Oe.height);for(let gt=0;gt<6;gt++){Ke=Z[gt].mipmaps;for(let on=0;on<Ke.length;on++){let Ln=Ke[on];C.format!==Js?ot!==null?dt?tt&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,on,0,0,Ln.width,Ln.height,ot,Ln.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,on,yt,Ln.width,Ln.height,0,Ln.data):Mn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?tt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,on,0,0,Ln.width,Ln.height,ot,et,Ln.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,on,yt,Ln.width,Ln.height,0,ot,et,Ln.data)}}}else{if(Ke=C.mipmaps,dt&&Lt){Ke.length>0&&jt++;let gt=c(Z[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,jt,yt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(st){dt?tt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Z[gt].width,Z[gt].height,ot,et,Z[gt].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,yt,Z[gt].width,Z[gt].height,0,ot,et,Z[gt].data);for(let on=0;on<Ke.length;on++){let Qt=Ke[on].image[gt].image;dt?tt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,on+1,0,0,Qt.width,Qt.height,ot,et,Qt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,on+1,yt,Qt.width,Qt.height,0,ot,et,Qt.data)}}else{dt?tt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ot,et,Z[gt]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,yt,ot,et,Z[gt]);for(let on=0;on<Ke.length;on++){let Ln=Ke[on];dt?tt&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,on+1,0,0,ot,et,Ln.image[gt]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,on+1,yt,ot,et,Ln.image[gt])}}}b(C)&&C.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),ve.__version=de.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function Ne(N,C,j,fe,de,ve){let _e=r.convert(j.format,j.colorSpace),se=r.convert(j.type),Pe=M(j.internalFormat,_e,se,j.normalized,j.colorSpace),re=i.get(C),st=i.get(j);if(st.__renderTarget=C,!re.__hasExternalTextures){let Z=Math.max(1,C.width>>ve),Oe=Math.max(1,C.height>>ve);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,ve,Pe,Z,Oe,C.depth,0,_e,se,null):t.texImage2D(de,ve,Pe,Z,Oe,0,_e,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),ie(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,de,st.__webglTexture,0,$e(C)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,de,st.__webglTexture,ve),t.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(N,C,j){if(n.bindRenderbuffer(n.RENDERBUFFER,N),C.depthBuffer){let fe=C.depthTexture,de=fe&&fe.isDepthTexture?fe.type:null,ve=p(C.stencilBuffer,de),_e=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ie(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$e(C),ve,C.width,C.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,$e(C),ve,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,ve,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,N)}else{let fe=C.textures;for(let de=0;de<fe.length;de++){let ve=fe[de],_e=r.convert(ve.format,ve.colorSpace),se=r.convert(ve.type),Pe=M(ve.internalFormat,_e,se,ve.normalized,ve.colorSpace);ie(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$e(C),Pe,C.width,C.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,$e(C),Pe,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(N,C,j){let fe=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=i.get(C.depthTexture);de.__renderTarget=C;let ve=fe?C.depthTexture.image[0]:C.depthTexture.image;(!de.__webglTexture||ve.width!==C.width||ve.height!==C.height)&&(ve.width=C.width,ve.height=C.height,C.depthTexture.needsUpdate=!0),fe?te(C.depthTexture,0):oe(C.depthTexture,0);let _e=de.__webglTexture,se=$e(C),Pe=fe?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,re=C.depthTexture.format===Io?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===To)ie(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,Pe,_e,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,re,Pe,_e,0);else if(C.depthTexture.format===Io)ie(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,Pe,_e,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,re,Pe,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ee(N){let C=i.get(N),j=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let fe=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),fe){let de=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,fe.removeEventListener("dispose",de)};fe.addEventListener("dispose",de),C.__depthDisposeCallback=de}C.__boundDepthTexture=fe}if(N.depthTexture&&!C.__autoAllocateDepthBuffer)if(j)for(let fe=0;fe<6;fe++)He(C.__webglFramebuffer[fe],N,fe);else N.texture.mipmaps.length>0?He(C.__webglFramebuffer[0],N,0):He(C.__webglFramebuffer,N,0);else if(j){C.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[fe]),C.__webglDepthbuffer[fe]===void 0)C.__webglDepthbuffer[fe]=n.createRenderbuffer(),rt(C.__webglDepthbuffer[fe],N,!1);else{let de=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=C.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,ve)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),rt(C.__webglDepthbuffer,N,!1);else{let de=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,ve)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(N,C,j){let fe=i.get(N);C!==void 0&&Ne(fe.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Ee(N)}function ee(N){let C=N.texture,j=i.get(N),fe=i.get(C);N.addEventListener("dispose",F),D(N);let de=N.textures,ve=N.isWebGLCubeRenderTarget===!0,_e=de.length>1;if(_e||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=C.version,o.memory.textures++),ve){j.__webglFramebuffer=[];for(let se=0;se<6;se++)if(C.mipmaps.length>0){j.__webglFramebuffer[se]=[];for(let Pe=0;Pe<C.mipmaps.length;Pe++)j.__webglFramebuffer[se][Pe]=n.createFramebuffer()}else j.__webglFramebuffer[se]=n.createFramebuffer()}else{if(C.mipmaps.length>0){j.__webglFramebuffer=[];for(let se=0;se<C.mipmaps.length;se++)j.__webglFramebuffer[se]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(_e)for(let se=0,Pe=de.length;se<Pe;se++){let re=i.get(de[se]);re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&ie(N)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let se=0;se<de.length;se++){let Pe=de[se];j.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[se]);let re=r.convert(Pe.format,Pe.colorSpace),st=r.convert(Pe.type),Z=M(Pe.internalFormat,re,st,Pe.normalized,Pe.colorSpace,N.isXRRenderTarget===!0),Oe=$e(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,Z,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,j.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(j.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ve){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),zt(n.TEXTURE_CUBE_MAP,C);for(let se=0;se<6;se++)if(C.mipmaps.length>0)for(let Pe=0;Pe<C.mipmaps.length;Pe++)Ne(j.__webglFramebuffer[se][Pe],N,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe);else Ne(j.__webglFramebuffer[se],N,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);b(C)?w(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let se=0,Pe=de.length;se<Pe;se++){let re=de[se],st=i.get(re),Z=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Z=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,st.__webglTexture),zt(Z,re),Ne(j.__webglFramebuffer,N,re,n.COLOR_ATTACHMENT0+se,Z,0),b(re)&&w(Z)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(se=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,fe.__webglTexture),zt(se,C),C.mipmaps.length>0)for(let Pe=0;Pe<C.mipmaps.length;Pe++)Ne(j.__webglFramebuffer[Pe],N,C,n.COLOR_ATTACHMENT0,se,Pe);else Ne(j.__webglFramebuffer,N,C,n.COLOR_ATTACHMENT0,se,0);b(C)?w(se):C.mipmaps.length>0&&n.texParameteri(se,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Ee(N)}function H(N){let C=N.textures;for(let j=0,fe=C.length;j<fe;j++){let de=C[j];if(b(de)&&de.mipmapsAutoUpdate===!0){let ve=A(N),_e=i.get(de).__webglTexture;t.bindTexture(ve,_e),w(ve),t.unbindTexture()}}}let Xe=[];function ct(N){if(N.samples>0){if(ie(N)===!1){let C=N.textures,j=N.width,fe=N.height,de=n.COLOR_BUFFER_BIT,ve=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(N),se=C.length>1;if(se)for(let re=0;re<C.length;re++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let re=0;re<C.length;re++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[re]);let st=i.get(C[re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,j,fe,0,0,j,fe,de,n.NEAREST),a===!0&&(Xe.length=0,Xe.push(n.COLOR_ATTACHMENT0+re),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Xe.push(ve),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let re=0;re<C.length;re++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,_e.__webglColorRenderbuffer[re]);let st=i.get(C[re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,st,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&a){let C=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function $e(N){return Math.min(s.maxSamples,N.samples)}function ie(N){let C=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function be(N){let C=o.render.frame;g.get(N)!==C&&(g.set(N,C),N.update())}function le(N,C){let j=N.colorSpace,fe=N.format,de=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||j!==bl&&j!==la&&(Kn.getTransfer(j)===_i?(fe!==Js||de!==br)&&Mn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Sn("WebGLTextures: Unsupported texture color space:",j)),C}function c(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(u.width=N.naturalWidth||N.width,u.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(u.width=N.displayWidth,u.height=N.displayHeight):(u.width=N.width,u.height=N.height),u}this.allocateTextureUnit=X,this.resetTextureUnits=k,this.getTextureUnits=q,this.setTextureUnits=Q,this.setTexture2D=oe,this.setTexture2DArray=ue,this.setTexture3D=xe,this.setTextureCube=te,this.rebindTextures=Be,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=ie,this.dispose=O}function q3(n,e){function t(i,s=la){let r,o=Kn.getTransfer(s);if(i===br)return n.UNSIGNED_BYTE;if(i===Bd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fm)return n.BYTE;if(i===Om)return n.SHORT;if(i===qc)return n.UNSIGNED_SHORT;if(i===zd)return n.INT;if(i===io)return n.UNSIGNED_INT;if(i===wr)return n.FLOAT;if(i===so)return n.HALF_FLOAT;if(i===Hm)return n.ALPHA;if(i===Vm)return n.RGB;if(i===Js)return n.RGBA;if(i===To)return n.DEPTH_COMPONENT;if(i===Io)return n.DEPTH_STENCIL;if(i===Xc)return n.RED;if(i===Vd)return n.RED_INTEGER;if(i===Wa)return n.RG;if(i===Wd)return n.RG_INTEGER;if(i===Gd)return n.RGBA_INTEGER;if(i===lh||i===ch||i===uh||i===hh)if(o===_i)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===lh)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ch)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===uh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===hh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===lh)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ch)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===uh)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===hh)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qd||i===Xd||i===Yd||i===$d)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$d)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jd||i===Zd||i===Kd||i===jd||i===Qd||i===fh||i===e0)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Jd||i===Zd)return o===_i?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kd)return o===_i?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===jd)return r.COMPRESSED_R11_EAC;if(i===Qd)return r.COMPRESSED_SIGNED_R11_EAC;if(i===fh)return r.COMPRESSED_RG11_EAC;if(i===e0)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===t0||i===n0||i===i0||i===s0||i===r0||i===o0||i===a0||i===l0||i===c0||i===u0||i===h0||i===f0||i===d0||i===p0)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===t0)return o===_i?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===n0)return o===_i?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===i0)return o===_i?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===s0)return o===_i?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===r0)return o===_i?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===o0)return o===_i?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===a0)return o===_i?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===l0)return o===_i?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===c0)return o===_i?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===u0)return o===_i?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===h0)return o===_i?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===f0)return o===_i?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===d0)return o===_i?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===p0)return o===_i?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===m0||i===g0||i===x0)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===m0)return o===_i?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===g0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===x0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===y0||i===v0||i===dh||i===_0)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===y0)return r.COMPRESSED_RED_RGTC1_EXT;if(i===v0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Al?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var X3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y3=`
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

}`,pg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Zu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Yi({vertexShader:X3,fragmentShader:Y3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new Ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mg=class extends Ao{constructor(e,t){super();let i=this,s=null,r=1,o=null,l="local-floor",a=1,u=null,g=null,m=null,d=null,y=null,_=null,T=typeof XRWebGLBinding<"u",h=new pg,f={},v=t.getContextAttributes(),b=null,w=null,A=[],M=[],p=new On,E=null,D=null,R=new as;R.viewport=new yi;let P=new as;P.viewport=new yi;let F=[R,P],L=new Dd,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(x){let oe=A[x];return oe===void 0&&(oe=new zc,A[x]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(x){let oe=A[x];return oe===void 0&&(oe=new zc,A[x]=oe),oe.getGripSpace()},this.getHand=function(x){let oe=A[x];return oe===void 0&&(oe=new zc,A[x]=oe),oe.getHandSpace()};function V(x){let oe=M.indexOf(x.inputSource);if(oe===-1)return;let ue=A[oe];ue!==void 0&&(ue.update(x.inputSource,x.frame,u||o),ue.dispatchEvent({type:x.type,data:x.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",K);for(let x=0;x<A.length;x++){let oe=M[x];oe!==null&&(M[x]=null,A[x].disconnect(oe))}I=null,O=null,h.reset();for(let x in f)delete f[x];if(e.setRenderTarget(b),y=null,d=null,m=null,s=null,w=null,X.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(p.width,p.height,!1),D!==null){let x=D.camera;x.fov=D.fov,x.zoom=D.zoom,x.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(x){r=x,i.isPresenting===!0&&Mn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(x){l=x,i.isPresenting===!0&&Mn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(x){u=x},this.getBaseLayer=function(){return d!==null?d:y},this.getBinding=function(){return m===null&&T&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(x){if(s=x,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(p),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,xe=null,te=null;v.depth&&(te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=v.stencil?Io:To,xe=v.stencil?Al:io);let Ve={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};m=this.getBinding(),d=m.createProjectionLayer(Ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Es(d.textureWidth,d.textureHeight,{format:Js,type:br,depthTexture:new oa(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ue={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};y=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),w=new Es(y.framebufferWidth,y.framebufferHeight,{format:Js,type:br,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(a),u=null,o=await s.requestReferenceSpace(l),X.setContext(s),X.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function K(x){for(let oe=0;oe<x.removed.length;oe++){let ue=x.removed[oe],xe=M.indexOf(ue);xe>=0&&(M[xe]=null,A[xe].disconnect(ue))}for(let oe=0;oe<x.added.length;oe++){let ue=x.added[oe],xe=M.indexOf(ue);if(xe===-1){for(let Ve=0;Ve<A.length;Ve++)if(Ve>=M.length){M.push(ue),xe=Ve;break}else if(M[Ve]===null){M[Ve]=ue,xe=Ve;break}if(xe===-1)break}let te=A[xe];te&&te.connect(ue)}}function z(x,oe){oe===null?x.matrixWorld.copy(x.matrix):x.matrixWorld.multiplyMatrices(oe.matrixWorld,x.matrix),x.matrixWorldInverse.copy(x.matrixWorld).invert()}this.updateCamera=function(x){if(s===null)return;let oe=x.near,ue=x.far;h.texture!==null&&(h.depthNear>0&&(oe=h.depthNear),h.depthFar>0&&(ue=h.depthFar)),L.near=P.near=R.near=oe,L.far=P.far=R.far=ue,(I!==L.near||O!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,O=L.far),L.layers.mask=x.layers.mask|6,R.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let xe=x.parent,te=L.cameras;z(L,xe);for(let Ve=0;Ve<te.length;Ve++)z(te[Ve],xe);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&x.isPerspectiveCamera&&(D={camera:x,fov:x.fov,zoom:x.zoom}),k(x,L,xe)};function k(x,oe,ue){ue===null?x.matrix.copy(oe.matrixWorld):(x.matrix.copy(ue.matrixWorld),x.matrix.invert(),x.matrix.multiply(oe.matrixWorld)),x.matrix.decompose(x.position,x.quaternion,x.scale),x.updateMatrixWorld(!0),x.projectionMatrix.copy(oe.projectionMatrix),x.projectionMatrixInverse.copy(oe.projectionMatrixInverse),x.isPerspectiveCamera&&(x.fov=hd*2*Math.atan(1/x.projectionMatrix.elements[5]),x.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&y===null))return a},this.setFoveation=function(x){a=x,d!==null&&(d.fixedFoveation=x),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=x)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(L)},this.getCameraTexture=function(x){return f[x]};let q=null;function Q(x,oe){if(g=oe.getViewerPose(u||o),_=oe,g!==null){let ue=g.views;y!==null&&(e.setRenderTargetFramebuffer(w,y.framebuffer),e.setRenderTarget(w));let xe=!1;ue.length!==L.cameras.length&&(L.cameras.length=0,xe=!0);for(let Je=0;Je<ue.length;Je++){let zt=ue[Je],wt=null;if(y!==null)wt=y.getViewport(zt);else{let It=m.getViewSubImage(d,zt);wt=It.viewport,Je===0&&(e.setRenderTargetTextures(w,It.colorTexture,It.depthStencilTexture),e.setRenderTarget(w))}let mt=F[Je];mt===void 0&&(mt=new as,mt.layers.enable(Je),mt.viewport=new yi,F[Je]=mt),mt.matrix.fromArray(zt.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(zt.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(wt.x,wt.y,wt.width,wt.height),Je===0&&(L.matrix.copy(mt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),xe===!0&&L.cameras.push(mt)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){m=i.getBinding();let Je=m.getDepthInformation(ue[0]);Je&&Je.isValid&&Je.texture&&h.init(Je,s.renderState)}if(te&&te.includes("camera-access")&&T){e.state.unbindTexture(),m=i.getBinding();for(let Je=0;Je<ue.length;Je++){let zt=ue[Je].camera;if(zt){let wt=f[zt];wt||(wt=new Zu,f[zt]=wt);let mt=m.getCameraImage(zt);wt.sourceTexture=mt}}}}for(let ue=0;ue<A.length;ue++){let xe=M[ue],te=A[ue];xe!==null&&te!==void 0&&te.update(xe,oe,u||o)}q&&q(x,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),_=null}let X=new By;X.setAnimationLoop(Q),this.setAnimationLoop=function(x){q=x},this.dispose=function(){}}},$3=new Dn,Zy=new Rn;Zy.set(-1,0,0,0,1,0,0,0,1);function J3(n,e){function t(h,f){h.matrixAutoUpdate===!0&&h.updateMatrix(),f.value.copy(h.matrix)}function i(h,f){f.color.getRGB(h.fogColor.value,Zm(n)),f.isFog?(h.fogNear.value=f.near,h.fogFar.value=f.far):f.isFogExp2&&(h.fogDensity.value=f.density)}function s(h,f,v,b,w){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(h,f):f.isMeshLambertMaterial?(r(h,f),f.envMap&&(h.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(h,f),m(h,f)):f.isMeshPhongMaterial?(r(h,f),g(h,f),f.envMap&&(h.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(h,f),d(h,f),f.isMeshPhysicalMaterial&&y(h,f,w)):f.isMeshMatcapMaterial?(r(h,f),_(h,f)):f.isMeshDepthMaterial?r(h,f):f.isMeshDistanceMaterial?(r(h,f),T(h,f)):f.isMeshNormalMaterial?r(h,f):f.isLineBasicMaterial?(o(h,f),f.isLineDashedMaterial&&l(h,f)):f.isPointsMaterial?a(h,f,v,b):f.isSpriteMaterial?u(h,f):f.isShadowMaterial?(h.color.value.copy(f.color),h.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(h,f){h.opacity.value=f.opacity,f.color&&h.diffuse.value.copy(f.color),f.emissive&&h.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(h.map.value=f.map,t(f.map,h.mapTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,t(f.alphaMap,h.alphaMapTransform)),f.bumpMap&&(h.bumpMap.value=f.bumpMap,t(f.bumpMap,h.bumpMapTransform),h.bumpScale.value=f.bumpScale,f.side===Ts&&(h.bumpScale.value*=-1)),f.normalMap&&(h.normalMap.value=f.normalMap,t(f.normalMap,h.normalMapTransform),h.normalScale.value.copy(f.normalScale),f.side===Ts&&h.normalScale.value.negate()),f.displacementMap&&(h.displacementMap.value=f.displacementMap,t(f.displacementMap,h.displacementMapTransform),h.displacementScale.value=f.displacementScale,h.displacementBias.value=f.displacementBias),f.emissiveMap&&(h.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,h.emissiveMapTransform)),f.specularMap&&(h.specularMap.value=f.specularMap,t(f.specularMap,h.specularMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest);let v=e.get(f),b=v.envMap,w=v.envMapRotation;b&&(h.envMap.value=b,h.envMapRotation.value.setFromMatrix4($3.makeRotationFromEuler(w)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(Zy),h.reflectivity.value=f.reflectivity,h.ior.value=f.ior,h.refractionRatio.value=f.refractionRatio),f.lightMap&&(h.lightMap.value=f.lightMap,h.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,h.lightMapTransform)),f.aoMap&&(h.aoMap.value=f.aoMap,h.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,h.aoMapTransform))}function o(h,f){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,f.map&&(h.map.value=f.map,t(f.map,h.mapTransform))}function l(h,f){h.dashSize.value=f.dashSize,h.totalSize.value=f.dashSize+f.gapSize,h.scale.value=f.scale}function a(h,f,v,b){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,h.size.value=f.size*v,h.scale.value=b*.5,f.map&&(h.map.value=f.map,t(f.map,h.uvTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,t(f.alphaMap,h.alphaMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest)}function u(h,f){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,h.rotation.value=f.rotation,f.map&&(h.map.value=f.map,t(f.map,h.mapTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,t(f.alphaMap,h.alphaMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest)}function g(h,f){h.specular.value.copy(f.specular),h.shininess.value=Math.max(f.shininess,1e-4)}function m(h,f){f.gradientMap&&(h.gradientMap.value=f.gradientMap)}function d(h,f){h.metalness.value=f.metalness,f.metalnessMap&&(h.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,h.metalnessMapTransform)),h.roughness.value=f.roughness,f.roughnessMap&&(h.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,h.roughnessMapTransform)),f.envMap&&(h.envMapIntensity.value=f.envMapIntensity)}function y(h,f,v){h.ior.value=f.ior,f.diffuseRoughness>0&&(h.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),f.sheen>0&&(h.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),h.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(h.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,h.sheenColorMapTransform)),f.sheenRoughnessMap&&(h.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,h.sheenRoughnessMapTransform))),f.clearcoat>0&&(h.clearcoat.value=f.clearcoat,h.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(h.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,h.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(h.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ts&&h.clearcoatNormalScale.value.negate())),f.dispersion>0&&(h.dispersion.value=f.dispersion),f.retroreflectivity>0&&(h.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(h.iridescence.value=f.iridescence,h.iridescenceIOR.value=f.iridescenceIOR,h.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(h.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,h.iridescenceMapTransform)),f.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),f.transmission>0&&(h.transmission.value=f.transmission,h.transmissionSamplerMap.value=v.texture,h.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(h.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,h.transmissionMapTransform)),h.thickness.value=f.thickness,f.thicknessMap&&(h.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=f.attenuationDistance,h.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(h.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(h.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=f.specularIntensity,h.specularColor.value.copy(f.specularColor),f.specularColorMap&&(h.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,h.specularColorMapTransform)),f.specularIntensityMap&&(h.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,h.specularIntensityMapTransform))}function _(h,f){f.matcap&&(h.matcap.value=f.matcap)}function T(h,f){let v=e.get(f).light;h.referencePosition.value.setFromMatrixPosition(v.matrixWorld),h.nearDistance.value=v.shadow.camera.near,h.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Z3(n,e,t,i){let s={},r={};function o(v,b){let w=b.program;i.uniformBlockBinding(v,w,s[v.id])}function l(v,b){let w=s[v.id];w===void 0&&(_(v),w=a(v),s[v.id]=w,v.addEventListener("dispose",h));let A=b.program;i.updateUBOMapping(v,A);let M=e.render.frame;r[v.id]!==M&&(u(v),r[v.id]=M)}function a(v){let b=n.createBuffer(),w=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function u(v){let b=s[v.id],w=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let M=0,p=w.length;M<p;M++){let E=w[M];if(Array.isArray(E))for(let D=0,R=E.length;D<R;D++)g(E[D],M,D,A);else g(E,M,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(v,b,w,A){if(d(v,b,w,A)===!0){let M=v.__offset,p=v.value;if(Array.isArray(p)){let E=0;for(let D=0;D<p.length;D++){let R=p[D],P=T(R,!0);m(R,v.__data,E),E+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else m(p,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function m(v,b,w){typeof v=="number"||typeof v=="boolean"?b[w]=v:v.isMatrix3?(b[w]=v.elements[0],b[w+1]=v.elements[1],b[w+2]=v.elements[2],b[w+3]=0,b[w+4]=v.elements[3],b[w+5]=v.elements[4],b[w+6]=v.elements[5],b[w+7]=0,b[w+8]=v.elements[6],b[w+9]=v.elements[7],b[w+10]=v.elements[8],b[w+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-w),w):v.toArray(b,w)}function d(v,b,w,A){let M=v.value,p=b+"_"+w;if(Array.isArray(M)){A[p]===void 0&&(A[p]=[]);let E=A[p],D=!1;for(let R=0;R<M.length;R++)y(M[R],E,R)===!0&&(D=!0);return D}return y(M,A,p)}function y(v,b,w){if(b[w]===void 0)return typeof v=="number"||typeof v=="boolean"?b[w]=v:ArrayBuffer.isView(v)?b[w]=v.slice():b[w]=v.clone(),!0;{let A=b[w];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return b[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function _(v){let b=v.uniforms,w=0,A=16;for(let p=0,E=b.length;p<E;p++){let D=Array.isArray(b[p])?b[p]:[b[p]];for(let R=0,P=D.length;R<P;R++){let F=D[R],L=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(b[p])||Array.isArray(F.value),O=w;for(let B=0,K=L.length;B<K;B++){let z=L[B],k=T(z,I),q=w%A,Q=q%k.boundary,X=q+Q;w+=Q,X!==0&&A-X<k.storage&&(w+=A-X),B===0&&(O=w),w+=k.storage}let V=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new V((w-O)/Float32Array.BYTES_PER_ELEMENT),F.__offset=O}}let M=w%A;return M>0&&(w+=A-M),v.__size=w,v.__cache={},this}function T(v,b){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?Mn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):Mn("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function h(v){let b=v.target;b.removeEventListener("dispose",h),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:l,dispose:f}}var K3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Po=null;function j3(){return Po===null&&(Po=new vr(K3,16,16,Wa,so),Po.name="DFG_LUT",Po.minFilter=Bi,Po.magFilter=Bi,Po.wrapS=Mo,Po.wrapT=Mo,Po.generateMipmaps=!1,Po.needsUpdate=!0),Po}var A0=class{constructor(e={}){let{canvas:t=hy(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:u=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:y=br}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;let T=y,h=new Set([Gd,Wd,Vd]),f=new Set([br,io,qc,Al,Bd,Hd]),v=new Uint32Array(4),b=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,p=[],E=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Co,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,F=null,L=null,I=null,O=null;this._outputColorSpace=yr;let V=0,B=0,K=null,z=-1,k=null,q=new yi,Q=new yi,X=null,x=new ii(0),oe=0,ue=t.width,xe=t.height,te=1,Ve=null,je=null,Je=new yi(0,0,ue,xe),zt=new yi(0,0,ue,xe),wt=!1,mt=new Ml,It=new xd,qe=!1,Le=!1,Ne=new Dn,rt=new he,He=new yi,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function ee(){return K===null?te:1}let H=i;function Xe(U,ce){return t.getContext(U,ce)}let ct,$e,ie,be,le,c,N,C,j,fe,de,ve,_e,se,Pe,re,st,Z,Oe,ot,et,yt,dt;try{let U={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:u,powerPreference:g,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",jt,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",gt,!1),H===null){let ce="webgl2";if(H=Xe(ce,U),H===null)throw Xe(ce)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Lt()}catch(U){throw t.removeEventListener("webglcontextlost",jt,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",gt,!1),Sn("WebGLRenderer: "+U.message),U}function Lt(){ct=new cM(H),ct.init(),et=new q3(H,ct),$e=new jS(H,ct,e,et),ie=new W3(H,ct),$e.reversedDepthBuffer&&d&&ie.buffers.depth.setReversed(!0),L=H.createFramebuffer(),I=H.createFramebuffer(),O=H.createFramebuffer(),be=new fM(H),le=new C3,c=new G3(H,ct,ie,le,$e,et,be),N=new lM(R),C=new hb(H),yt=new ZS(H,C),j=new uM(H,C,be,yt),fe=new pM(H,j,C,yt,be),Z=new dM(H,$e,c),Pe=new QS(le),de=new R3(R,N,ct,$e,yt,Pe),ve=new J3(R,le),_e=new P3,se=new F3(ct),st=new JS(R,N,ie,fe,_,a),re=new V3(R,fe,$e),dt=new Z3(H,be,$e,ie),Oe=new KS(H,ct,be),ot=new hM(H,ct,be),be.programs=de.programs,R.capabilities=$e,R.extensions=ct,R.properties=le,R.renderLists=_e,R.shadowMap=re,R.state=ie,R.info=be}T!==br&&(D=new gM(T,t.width,t.height,l,s,r));let tt=new mg(R,H);this.xr=tt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let U=ct.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=ct.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(U){U===void 0||U===te||(te=U,this.setSize(ue,xe,!1))},this.getSize=function(U){return U.set(ue,xe)},this.setSize=function(U,ce,Ie=!0){if(tt.isPresenting){Mn("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=U,xe=ce,t.width=Math.floor(U*te),t.height=Math.floor(ce*te),Ie===!0&&(t.style.width=U+"px",t.style.height=ce+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,U,ce)},this.getDrawingBufferSize=function(U){return U.set(ue*te,xe*te).floor()},this.setDrawingBufferSize=function(U,ce,Ie){ue=U,xe=ce,te=Ie,t.width=Math.floor(U*Ie),t.height=Math.floor(ce*Ie),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,U,ce)},this.setEffects=function(U){if(T===br){Sn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let ce=0;ce<U.length;ce++)if(U[ce].isOutputPass===!0){Mn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(q)},this.getViewport=function(U){return U.copy(Je)},this.setViewport=function(U,ce,Ie,Ae){U.isVector4?Je.set(U.x,U.y,U.z,U.w):Je.set(U,ce,Ie,Ae),ie.viewport(q.copy(Je).multiplyScalar(ee()).round())},this.getScissor=function(U){return U.copy(zt)},this.setScissor=function(U,ce,Ie,Ae){U.isVector4?zt.set(U.x,U.y,U.z,U.w):zt.set(U,ce,Ie,Ae),ie.scissor(Q.copy(zt).multiplyScalar(ee()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(U){ie.setScissorTest(wt=U)},this.setOpaqueSort=function(U){Ve=U},this.setTransparentSort=function(U){je=U},this.getClearColor=function(U){return U.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(U=!0,ce=!0,Ie=!0){let Ae=0;if(U){let Ce=!1;if(K!==null){let Ye=K.texture.format;Ce=h.has(Ye)}if(Ce){let Ye=K.texture.type,Ct=f.has(Ye),Fe=st.getClearColor(),Dt=st.getClearAlpha(),W=Fe.r,pe=Fe.g,De=Fe.b;Ct?(v[0]=W,v[1]=pe,v[2]=De,v[3]=Dt,H.clearBufferuiv(H.COLOR,0,v)):(b[0]=W,b[1]=pe,b[2]=De,b[3]=Dt,H.clearBufferiv(H.COLOR,0,b))}else Ae|=H.COLOR_BUFFER_BIT}ce&&(Ae|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Ie&&(Ae|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Ae!==0&&H.clear(Ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),F=U},this.dispose=function(){t.removeEventListener("webglcontextlost",jt,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",gt,!1),D!==null&&D.dispose(),st.dispose(),_e.dispose(),se.dispose(),c.dispose(),le.dispose(),N.dispose(),fe.dispose(),j.dispose(),yt.dispose(),dt.dispose(),de.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",at),tt.removeEventListener("sessionend",bt),Ut.stop()};function jt(U){U.preventDefault(),$m("WebGLRenderer: Context Lost."),P=!0}function Ke(){$m("WebGLRenderer: Context Restored."),P=!1;let U=be.autoReset,ce=re.enabled,Ie=re.autoUpdate,Ae=re.needsUpdate,Ce=re.type;Lt(),be.autoReset=U,re.enabled=ce,re.autoUpdate=Ie,re.needsUpdate=Ae,re.type=Ce}function gt(U){Sn("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function on(U){let ce=U.target;ce.removeEventListener("dispose",on),Ln(ce)}function Ln(U){Qt(U),le.remove(U)}function Qt(U){let ce=le.get(U).programs;ce!==void 0&&(ce.forEach(function(Ie){de.releaseProgram(Ie)}),(U.isShaderMaterial||U.isNodeMaterial)&&de.releaseShaderCache(U))}this.renderBufferDirect=function(U,ce,Ie,Ae,Ce,Ye){ce===null&&(ce=Ee);let Ct=Ce.isMesh&&Ce.matrixWorld.determinantAffine()<0,Fe=Bn(U,ce,Ie,Ae,Ce);ie.setMaterial(Ae,Ct);let Dt=Ie.index,W=1;if(Ae.wireframe===!0){if(Dt=j.getWireframeAttribute(Ie),Dt===void 0)return;W=2}let pe=Ie.drawRange,De=Ie.attributes.position,Re=pe.start*W,ft=(pe.start+pe.count)*W;Ye!==null&&(Re=Math.max(Re,Ye.start*W),ft=Math.min(ft,(Ye.start+Ye.count)*W)),Dt!==null?(Re=Math.max(Re,0),ft=Math.min(ft,Dt.count)):De!=null&&(Re=Math.max(Re,0),ft=Math.min(ft,De.count));let lt=ft-Re;if(lt<0||lt===1/0)return;yt.setup(Ce,Ae,Fe,Ie,Dt);let vt,At=Oe;if(Dt!==null&&(vt=C.get(Dt),At=ot,At.setIndex(vt)),Ce.isMesh)Ae.wireframe===!0?(ie.setLineWidth(Ae.wireframeLinewidth*ee()),At.setMode(H.LINES)):At.setMode(H.TRIANGLES);else if(Ce.isLine){let ze=Ae.linewidth;ze===void 0&&(ze=1),ie.setLineWidth(ze*ee()),Ce.isLineSegments?At.setMode(H.LINES):Ce.isLineLoop?At.setMode(H.LINE_LOOP):At.setMode(H.LINE_STRIP)}else Ce.isPoints?At.setMode(H.POINTS):Ce.isSprite&&At.setMode(H.TRIANGLES);if(Ce.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))At.renderMultiDraw(Ce._multiDrawStarts,Ce._multiDrawCounts,Ce._multiDrawCount);else{let ze=Ce._multiDrawStarts,Me=Ce._multiDrawCounts,Zt=Ce._multiDrawCount,Te=Dt?C.get(Dt).bytesPerElement:1,Wt=le.get(Ae).currentProgram.getUniforms();for(let ln=0;ln<Zt;ln++)Wt.setValue(H,"_gl_DrawID",ln),At.render(ze[ln]/Te,Me[ln])}else if(Ce.isInstancedMesh)At.renderInstances(Re,lt,Ce.count);else if(Ie.isInstancedBufferGeometry){let ze=Ie._maxInstanceCount!==void 0?Ie._maxInstanceCount:1/0,Me=Math.min(Ie.instanceCount,ze);At.renderInstances(Re,lt,Me)}else At.render(Re,lt)};function ye(U,ce,Ie,Ae){F!==null&&U.isNodeMaterial&&F.setObject(Ae,U),qe===!0&&Pe.setState(U,Ie,!1),U.transparent===!0&&U.side===Ro&&U.forceSinglePass===!1?(U.side=Ts,U.needsUpdate=!0,fn(U,ce,Ae),U.side=Ha,U.needsUpdate=!0,fn(U,ce,Ae),U.side=Ro):fn(U,ce,Ae)}this.compile=function(U,ce,Ie=null){Ie===null&&(Ie=U),F!==null&&F.renderStart(U,ce,Ie),M=se.get(Ie),M.init(ce),E.push(M),Ie.traverseVisible(function(Ce){Ce.isLight&&Ce.layers.test(ce.layers)&&(M.pushLight(Ce),Ce.castShadow&&M.pushShadow(Ce))}),U!==Ie&&U.traverseVisible(function(Ce){Ce.isLight&&Ce.layers.test(ce.layers)&&(M.pushLight(Ce),Ce.castShadow&&M.pushShadow(Ce))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),Le=this.localClippingEnabled,qe=Pe.init(this.clippingPlanes,Le),qe===!0&&Pe.setGlobalState(this.clippingPlanes,ce),F!==null&&re.render(M.state.shadowsArray,Ie,ce);let Ae=new Set;return U.traverse(function(Ce){if(!(Ce.isMesh||Ce.isPoints||Ce.isLine||Ce.isSprite))return;let Ye=Ce.material;if(Ye)if(Array.isArray(Ye))for(let Ct=0;Ct<Ye.length;Ct++){let Fe=Ye[Ct];ye(Fe,Ie,ce,Ce),Ae.add(Fe)}else ye(Ye,Ie,ce,Ce),Ae.add(Ye)}),M=E.pop(),F!==null&&F.renderEnd(),Ae},this.compileAsync=function(U,ce,Ie=null){let Ae=this.compile(U,ce,Ie);return new Promise(Ce=>{function Ye(){if(Ae.forEach(function(Ct){let Dt=le.get(Ct).currentProgram;(Dt===void 0||Dt.isReady())&&Ae.delete(Ct)}),Ae.size===0){Ce(U);return}setTimeout(Ye,10)}ct.get("KHR_parallel_shader_compile")!==null?Ye():setTimeout(Ye,10)})};let Qe=null;function Ue(U){Qe&&Qe(U)}function at(){Ut.stop()}function bt(){Ut.start()}let Ut=new By;Ut.setAnimationLoop(Ue),typeof self<"u"&&Ut.setContext(self),this.setAnimationLoop=function(U){Qe=U,tt.setAnimationLoop(U),U===null?Ut.stop():Ut.start()},tt.addEventListener("sessionstart",at),tt.addEventListener("sessionend",bt),this.render=function(U,ce){if(ce!==void 0&&ce.isCamera!==!0){Sn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(U,ce);let Ie=tt.enabled===!0&&tt.isPresenting===!0,Ae=D!==null&&(K===null||Ie)&&D.begin(R,K);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ce.parent===null&&ce.matrixWorldAutoUpdate===!0&&ce.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(ce),ce=tt.getCamera()),U.isScene===!0&&U.onBeforeRender(R,U,ce,K),M=se.get(U,E.length),M.init(ce),M.state.textureUnits=c.getTextureUnits(),E.push(M),Ne.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),ce.isArrayCamera?It.setFromArrayCamera(ce):mt.setFromProjectionMatrix(Ne,Or,ce.reversedDepth),Le=this.localClippingEnabled,qe=Pe.init(this.clippingPlanes,Le),A=_e.get(U,p.length),A.init(),p.push(A),this.info.render.frame++,tt.enabled===!0&&tt.isPresenting===!0){let Ct=R.xr.getDepthSensingMesh();Ct!==null&&Vt(Ct,ce,-1/0,R.sortObjects)}Vt(U,ce,0,R.sortObjects),A.finish(),F!==null&&F.updateLights(M.state.lightsArray),R.sortObjects===!0&&A.sort(Ve,je),Be=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Be&&st.addToRenderList(A,U),this.info.autoReset===!0&&this.info.reset(),qe===!0&&Pe.beginShadows();let Ce=M.state.shadowsArray;if(re.render(Ce,U,ce),qe===!0&&Pe.endShadows(),(Ae&&D.hasRenderPass())===!1){let Ct=A.opaque,Fe=A.transmissive;if(M.setupLights(),ce.isArrayCamera){let Dt=ce.cameras;if(Fe.length>0)for(let W=0,pe=Dt.length;W<pe;W++){let De=Dt[W];kt(Ct,Fe,U,De)}Be&&st.render(U);for(let W=0,pe=Dt.length;W<pe;W++){let De=Dt[W];Ot(A,U,De,De.viewport)}}else Fe.length>0&&kt(Ct,Fe,U,ce),Be&&st.render(U),Ot(A,U,ce)}K!==null&&B===0&&(c.updateMultisampleRenderTarget(K),c.updateRenderTargetMipmap(K)),Ae&&D.end(R),U.isScene===!0&&U.onAfterRender(R,U,ce),yt.resetDefaultState(),z=-1,k=null,E.pop(),E.length>0?(M=E[E.length-1],c.setTextureUnits(M.state.textureUnits),qe===!0&&Pe.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,F!==null&&F.renderEnd()};function Vt(U,ce,Ie,Ae){if(U.visible===!1)return;if(U.layers.test(ce.layers)){if(U.isGroup)Ie=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(ce);else if(U.isLight)M.pushLight(U),U.castShadow&&M.pushShadow(U);else if(U.isSprite){let Ct=ce.isArrayCamera?It:mt;if(!U.frustumCulled||U.intersectsFrustum(Ct)){Ae&&He.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Ne);let Fe=fe.update(U),Dt=U.material;Dt.visible&&A.push(U,Fe,Dt,Ie,He.z,null,ce)}}else if(U.isMesh||U.isLine||U.isPoints){let Ct=ce.isArrayCamera?It:mt;if(!U.frustumCulled||U.intersectsFrustum(Ct)){let Fe=fe.update(U),Dt=U.material;if(Ae&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),He.copy(U.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),He.copy(Fe.boundingSphere.center)),He.applyMatrix4(U.matrixWorld).applyMatrix4(Ne)),Array.isArray(Dt)){let W=Fe.groups;for(let pe=0,De=W.length;pe<De;pe++){let Re=W[pe],ft=Dt[Re.materialIndex];ft&&ft.visible&&A.push(U,Fe,ft,Ie,He.z,Re,ce)}}else Dt.visible&&A.push(U,Fe,Dt,Ie,He.z,null,ce)}}}let Ye=U.children;for(let Ct=0,Fe=Ye.length;Ct<Fe;Ct++)Vt(Ye[Ct],ce,Ie,Ae)}function Ot(U,ce,Ie,Ae){let{opaque:Ce,transmissive:Ye,transparent:Ct}=U;M.setupLightsView(Ie),qe===!0&&Pe.setGlobalState(R.clippingPlanes,Ie),Ae&&ie.viewport(q.copy(Ae)),Ce.length>0&&Ft(Ce,ce,Ie),Ye.length>0&&Ft(Ye,ce,Ie),Ct.length>0&&Ft(Ct,ce,Ie),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function kt(U,ce,Ie,Ae){if((Ie.isScene===!0?Ie.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Ae.id]===void 0){let Re=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Ae.id]=new Es(1,1,{generateMipmaps:!0,type:Re?so:br,minFilter:Hr,samples:Math.max(4,$e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kn.workingColorSpace})}let Ye=M.state.transmissionRenderTarget[Ae.id],Ct=Ae.viewport||q;Ye.setSize(Ct.z*R.transmissionResolutionScale,Ct.w*R.transmissionResolutionScale);let Fe=R.getRenderTarget(),Dt=R.getActiveCubeFace(),W=R.getActiveMipmapLevel();R.setRenderTarget(Ye),R.getClearColor(x),oe=R.getClearAlpha(),oe<1&&R.setClearColor(16777215,.5),R.clear(),Be&&st.render(Ie);let pe=R.toneMapping;R.toneMapping=Co;let De=Ae.viewport;if(Ae.viewport!==void 0&&(Ae.viewport=void 0),M.setupLightsView(Ae),qe===!0&&Pe.setGlobalState(R.clippingPlanes,Ae),Ft(U,Ie,Ae),c.updateMultisampleRenderTarget(Ye),c.updateRenderTargetMipmap(Ye),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let ft=0,lt=ce.length;ft<lt;ft++){let vt=ce[ft],{object:At,geometry:ze,material:Me,group:Zt}=vt;if(Me.side===Ro&&At.layers.test(Ae.layers)){let Te=Me.side;Me.side=Ts,Me.needsUpdate=!0,_n(At,Ie,Ae,ze,Me,Zt),Me.side=Te,Me.needsUpdate=!0,Re=!0}}Re===!0&&(c.updateMultisampleRenderTarget(Ye),c.updateRenderTargetMipmap(Ye))}R.setRenderTarget(Fe,Dt,W),R.setClearColor(x,oe),De!==void 0&&(Ae.viewport=De),R.toneMapping=pe}function Ft(U,ce,Ie){let Ae=ce.isScene===!0?ce.overrideMaterial:null;for(let Ce=0,Ye=U.length;Ce<Ye;Ce++){let Ct=U[Ce],{object:Fe,geometry:Dt,group:W}=Ct,pe=Ct.material;pe.allowOverride===!0&&Ae!==null&&(pe=Ae),Fe.layers.test(Ie.layers)&&_n(Fe,ce,Ie,Dt,pe,W)}}function _n(U,ce,Ie,Ae,Ce,Ye){F!==null&&Ce.isNodeMaterial&&F.setObject(U,Ce),U.onBeforeRender(R,ce,Ie,Ae,Ce,Ye),U.modelViewMatrix.multiplyMatrices(Ie.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),Ce.onBeforeRender(R,ce,Ie,Ae,U,Ye),Ce.transparent===!0&&Ce.side===Ro&&Ce.forceSinglePass===!1?(Ce.side=Ts,Ce.needsUpdate=!0,R.renderBufferDirect(Ie,ce,Ae,Ce,U,Ye),Ce.side=Ha,Ce.needsUpdate=!0,R.renderBufferDirect(Ie,ce,Ae,Ce,U,Ye),Ce.side=Ro):R.renderBufferDirect(Ie,ce,Ae,Ce,U,Ye),U.onAfterRender(R,ce,Ie,Ae,Ce,Ye)}function Ht(U){let ce=0;for(let Ie of U)Ie.texture!==null&&ce++;return ce}function fn(U,ce,Ie){ce.isScene!==!0&&(ce=Ee);let Ae=le.get(U),Ce=M.state.lights,Ye=M.state.shadowsArray,Ct=Ce.state.version,Fe=de.getParameters(U,Ce.state,Ye,ce,Ie,M.state.lightProbeGridArray),Dt=de.getProgramCacheKey(Fe),W=Ae.programs;Ae.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?ce.environment:null,Ae.fog=ce.fog;let pe=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;Ae.envMap=N.get(U.envMap||Ae.environment,pe),Ae.envMapRotation=Ae.environment!==null&&U.envMap===null?ce.environmentRotation:U.envMapRotation,W===void 0&&(U.addEventListener("dispose",on),W=new Map,Ae.programs=W,Ae.programVariants=new Map);let De=W.get(Dt);if(De!==void 0){if(Ae.currentProgram===De&&Ae.lightsStateVersion===Ct)return ci(U,Fe),De}else Fe.uniforms=de.getUniforms(U),F!==null&&U.isNodeMaterial&&F.build(U,Ie,Fe),U.onBeforeCompile(Fe,R),De=de.acquireProgram(Fe,Dt),W.set(Dt,De),Ae.uniforms=Fe.uniforms;let Re=Ae.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Re.clippingPlanes=Pe.uniform),ci(U,Fe),Ae.needsLights=Ti(U),Ae.lightsStateVersion=Ct,Ae.needsLights&&(Re.ambientLightColor.value=Ce.state.ambient,Re.sunLights.value=Ce.state.sun,Re.sunLightShadows.value=Ce.state.sunShadow,Re.directionalLights.value=Ce.state.directional,Re.directionalLightShadows.value=Ce.state.directionalShadow,Re.spotLights.value=Ce.state.spot,Re.spotLightShadows.value=Ce.state.spotShadow,Re.rectAreaLights.value=Ce.state.rectArea,Re.ltc_1.value=Ce.state.rectAreaLTC1,Re.ltc_2.value=Ce.state.rectAreaLTC2,Re.pointLights.value=Ce.state.point,Re.pointLightShadows.value=Ce.state.pointShadow,Re.hemisphereLights.value=Ce.state.hemi,Re.sunShadowMatrix.value=Ce.state.sunShadowMatrix,Re.sunShadowCascade.value=Ce.state.sunShadowCascade,Re.directionalShadowMatrix.value=Ce.state.directionalShadowMatrix,Re.spotLightMatrix.value=Ce.state.spotLightMatrix,Re.spotLightMap.value=Ce.state.spotLightMap,Re.pointShadowMatrix.value=Ce.state.pointShadowMatrix),Ae.numLightProbeGrids=Ht(M.state.lightProbeGridArray),Ae.currentProgram=De,Ae.uniformsList=null,De}function En(U,ce,Ie,Ae,Ce){let Ye=le.get(U),Ct=Ye.currentProgram.id+","+Ae+","+Ce,Fe=Ye.programVariants.get(Ct);return Fe===void 0?(Fe=fn(U,ce,Ie),Ye.programVariants.set(Ct,Fe)):(Ye.currentProgram=Fe,Ye.uniformsList=null,Ye.outputColorSpace=Ae,Ye.toneMapping=Ce),Fe}function Rt(U){if(U.uniformsList===null){let ce=U.currentProgram.getUniforms();U.uniformsList=Yc.seqWithValue(ce.seq,U.uniforms)}return U.uniformsList}function ci(U,ce){let Ie=le.get(U);Ie.outputColorSpace=ce.outputColorSpace,Ie.batching=ce.batching,Ie.batchingColor=ce.batchingColor,Ie.instancing=ce.instancing,Ie.instancingColor=ce.instancingColor,Ie.instancingMorph=ce.instancingMorph,Ie.skinning=ce.skinning,Ie.morphTargets=ce.morphTargets,Ie.morphNormals=ce.morphNormals,Ie.morphColors=ce.morphColors,Ie.morphTargetsCount=ce.morphTargetsCount,Ie.numClippingPlanes=ce.numClippingPlanes,Ie.numIntersection=ce.numClipIntersection,Ie.vertexAlphas=ce.vertexAlphas,Ie.vertexTangents=ce.vertexTangents,Ie.toneMapping=ce.toneMapping}function Bn(U,ce,Ie,Ae,Ce){ce.isScene!==!0&&(ce=Ee),c.resetTextureUnits();let Ye=ce.fog,Ct=Ae.isMeshStandardMaterial||Ae.isMeshLambertMaterial||Ae.isMeshPhongMaterial?ce.environment:null,Fe=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Kn.workingColorSpace,Dt=Ae.isMeshStandardMaterial||Ae.isMeshLambertMaterial&&!Ae.envMap||Ae.isMeshPhongMaterial&&!Ae.envMap,W=N.get(Ae.envMap||Ct,Dt),pe=Ae.vertexColors===!0&&!!Ie.attributes.color&&Ie.attributes.color.itemSize===4,De=!!Ie.attributes.tangent&&(!!Ae.normalMap||Ae.anisotropy>0),Re=!!Ie.morphAttributes.position,ft=!!Ie.morphAttributes.normal,lt=!!Ie.morphAttributes.color,vt=Co;Ae.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(vt=R.toneMapping);let At=Ie.morphAttributes.position||Ie.morphAttributes.normal||Ie.morphAttributes.color,ze=At!==void 0?At.length:0,Me=le.get(Ae),Zt=M.state.lights;if(qe===!0&&(Le===!0||U!==k)){let sn=U===k&&Ae.id===z;Pe.setState(Ae,U,sn)}let Te=!1,Wt=!1;Ae.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==Zt.state.version||Ce.isBatchedMesh&&Me.batching===!1||!Ce.isBatchedMesh&&Me.batching===!0||Ce.isBatchedMesh&&Me.batchingColor===!0&&Ce._colorsTexture===null||Ce.isBatchedMesh&&Me.batchingColor===!1&&Ce._colorsTexture!==null||Ce.isInstancedMesh&&Me.instancing===!1||!Ce.isInstancedMesh&&Me.instancing===!0||Ce.isSkinnedMesh&&Me.skinning===!1||!Ce.isSkinnedMesh&&Me.skinning===!0||Ce.isInstancedMesh&&Me.instancingColor===!0&&Ce.instanceColor===null||Ce.isInstancedMesh&&Me.instancingColor===!1&&Ce.instanceColor!==null||Ce.isInstancedMesh&&Me.instancingMorph===!0&&Ce.morphTexture===null||Ce.isInstancedMesh&&Me.instancingMorph===!1&&Ce.morphTexture!==null||Me.envMap!==W||Ae.fog===!0&&Me.fog!==Ye||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==Pe.numPlanes||Me.numIntersection!==Pe.numIntersection)||Me.vertexAlphas!==pe||Me.vertexTangents!==De||Me.morphTargets!==Re||Me.morphNormals!==ft||Me.morphColors!==lt||Me.morphTargetsCount!==ze||Me.numLightProbeGrids!==Ht(M.state.lightProbeGridArray)?Te=!0:(Me.outputColorSpace!==Fe||Me.toneMapping!==vt)&&(Wt=!0):(Te=!0,Me.__version=Ae.version);let ln=Me.currentProgram;(Te===!0||Wt===!0)&&(ln=Wt===!0?En(Ae,ce,Ce,Fe,vt):fn(Ae,ce,Ce),F&&Ae.isNodeMaterial&&F.onUpdateProgram(Ae,ln,Me));let ui=!1,Hn=!1,ti=!1,qt=ln.getUniforms(),dn=Me.uniforms;if(ie.useProgram(ln.program)&&(ui=!0,Hn=!0,ti=!0),Ae.id!==z&&(z=Ae.id,Hn=!0),ui||k!==U){ie.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),qt.setValue(H,"projectionMatrix",U.projectionMatrix),qt.setValue(H,"viewMatrix",U.matrixWorldInverse);let In=qt.map.cameraPosition;In!==void 0&&In.setValue(H,rt.setFromMatrixPosition(U.matrixWorld)),$e.logarithmicDepthBuffer&&qt.setValue(H,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(Ae.isMeshPhongMaterial||Ae.isMeshToonMaterial||Ae.isMeshLambertMaterial||Ae.isMeshBasicMaterial||Ae.isMeshStandardMaterial||Ae.isShaderMaterial)&&qt.setValue(H,"isOrthographic",U.isOrthographicCamera===!0),k!==U&&(k=U,Hn=!0,ti=!0)}if(Me.needsLights&&(Zt.state.sunShadowMap.length>0&&qt.setValue(H,"sunShadowMap",Zt.state.sunShadowMap,c),Zt.state.directionalShadowMap.length>0&&qt.setValue(H,"directionalShadowMap",Zt.state.directionalShadowMap,c),Zt.state.spotShadowMap.length>0&&qt.setValue(H,"spotShadowMap",Zt.state.spotShadowMap,c),Zt.state.pointShadowMap.length>0&&qt.setValue(H,"pointShadowMap",Zt.state.pointShadowMap,c)),Ce.isSkinnedMesh){qt.setOptional(H,Ce,"bindMatrix"),qt.setOptional(H,Ce,"bindMatrixInverse");let sn=Ce.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),qt.setValue(H,"boneTexture",sn.boneTexture,c))}Ce.isBatchedMesh&&(qt.setOptional(H,Ce,"batchingTexture"),qt.setValue(H,"batchingTexture",Ce._matricesTexture,c),qt.setOptional(H,Ce,"batchingIdTexture"),qt.setValue(H,"batchingIdTexture",Ce._indirectTexture,c),qt.setOptional(H,Ce,"batchingColorTexture"),Ce._colorsTexture!==null&&qt.setValue(H,"batchingColorTexture",Ce._colorsTexture,c));let Fn=Ie.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&Z.update(Ce,Ie,ln),(Hn||Me.receiveShadow!==Ce.receiveShadow)&&(Me.receiveShadow=Ce.receiveShadow,qt.setValue(H,"receiveShadow",Ce.receiveShadow)),(Ae.isMeshStandardMaterial||Ae.isMeshLambertMaterial||Ae.isMeshPhongMaterial)&&Ae.envMap===null&&ce.environment!==null&&(dn.envMapIntensity.value=ce.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=j3()),Hn){if(qt.setValue(H,"toneMappingExposure",R.toneMappingExposure),Me.needsLights&&Vi(dn,ti),Ye&&Ae.fog===!0&&ve.refreshFogUniforms(dn,Ye),ve.refreshMaterialUniforms(dn,Ae,te,xe,M.state.transmissionRenderTarget[U.id]),Me.needsLights&&Me.numLightProbeGrids>0){let sn=w,In=0;for(let ki of M.state.lightProbeGridArray)ki.texture!==null&&(sn.textures[In]=ki.texture,sn.min[In]=ki.boundingBox.min,sn.max[In]=ki.boundingBox.max,sn.resolution[In]=ki.resolution,sn.intensity[In]=ki.intensity,In++);for(let ki in sn)sn[ki].length=In;dn.probesSH.value=sn.textures,dn.probesMin.value=sn.min,dn.probesMax.value=sn.max,dn.probesResolution.value=sn.resolution,dn.probesIntensity.value=sn.intensity}Yc.upload(H,Rt(Me),dn,c)}if(Ae.isShaderMaterial&&Ae.uniformsNeedUpdate===!0&&(Yc.upload(H,Rt(Me),dn,c),Ae.uniformsNeedUpdate=!1),Ae.isSpriteMaterial&&qt.setValue(H,"center",Ce.center),qt.setValue(H,"modelViewMatrix",Ce.modelViewMatrix),qt.setValue(H,"normalMatrix",Ce.normalMatrix),qt.setValue(H,"modelMatrix",Ce.matrixWorld),Ae.uniformsGroups!==void 0){let sn=Ae.uniformsGroups;for(let In=0,ki=sn.length;In<ki;In++){let Ds=sn[In];dt.update(Ds,ln),dt.bind(Ds,ln)}}return ln}function Vi(U,ce){U.ambientLightColor.needsUpdate=ce,U.sunLights.needsUpdate=ce,U.sunLightShadows.needsUpdate=ce,U.directionalLights.needsUpdate=ce,U.directionalLightShadows.needsUpdate=ce,U.pointLights.needsUpdate=ce,U.pointLightShadows.needsUpdate=ce,U.spotLights.needsUpdate=ce,U.spotLightShadows.needsUpdate=ce,U.rectAreaLights.needsUpdate=ce,U.hemisphereLights.needsUpdate=ce}function Ti(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(U,ce,Ie){let Ae=le.get(U);Ae.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,Ae.__autoAllocateDepthBuffer===!1&&(Ae.__useRenderToTexture=!1),le.get(U.texture).__webglTexture=ce,le.get(U.depthTexture).__webglTexture=Ae.__autoAllocateDepthBuffer?void 0:Ie,Ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,ce){let Ie=le.get(U);Ie.__webglFramebuffer=ce,Ie.__useDefaultFramebuffer=ce===void 0},this.setRenderTarget=function(U,ce=0,Ie=0){K=U,V=ce,B=Ie;let Ae=null,Ce=!1,Ye=!1;if(U){let Fe=le.get(U);if(Fe.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer(H.FRAMEBUFFER,Fe.__webglFramebuffer),q.copy(U.viewport),Q.copy(U.scissor),X=U.scissorTest,ie.viewport(q),ie.scissor(Q),ie.setScissorTest(X),z=-1;return}else if(Fe.__webglFramebuffer===void 0)c.setupRenderTarget(U);else if(Fe.__hasExternalTextures)c.rebindTextures(U,le.get(U.texture).__webglTexture,le.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let pe=U.depthTexture;if(Fe.__boundDepthTexture!==pe){if(pe!==null&&le.has(pe)&&(U.width!==pe.image.width||U.height!==pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");c.setupDepthRenderbuffer(U)}}let Dt=U.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(Ye=!0);let W=le.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(W[ce])?Ae=W[ce][Ie]:Ae=W[ce],Ce=!0):U.samples>0&&c.useMultisampledRTT(U)===!1?Ae=le.get(U).__webglMultisampledFramebuffer:Array.isArray(W)?Ae=W[Ie]:Ae=W,q.copy(U.viewport),Q.copy(U.scissor),X=U.scissorTest}else q.copy(Je).multiplyScalar(te).round(),Q.copy(zt).multiplyScalar(te).round(),X=wt;if(Ie!==0&&(Ae=L),ie.bindFramebuffer(H.FRAMEBUFFER,Ae)&&ie.drawBuffers(U,Ae),ie.viewport(q),ie.scissor(Q),ie.setScissorTest(X),Ce){let Fe=le.get(U.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Fe.__webglTexture,Ie)}else if(Ye){let Fe=ce;for(let Dt=0;Dt<U.textures.length;Dt++){let W=le.get(U.textures[Dt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Dt,W.__webglTexture,Ie,Fe)}}else if(U!==null&&Ie!==0){let Fe=le.get(U.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Fe.__webglTexture,Ie)}z=-1};function pi(U){let ce=le.get(U);return(ce.__readFormat!==U.format||ce.__readType!==U.type)&&(ce.__readFormat=U.format,ce.__readType=U.type,ce.__formatReadable=$e.textureFormatReadable(U.format),ce.__typeReadable=$e.textureTypeReadable(U.type)),ce}this.readRenderTargetPixels=function(U,ce,Ie,Ae,Ce,Ye,Ct,Fe=0){if(!(U&&U.isWebGLRenderTarget)){Sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=le.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ct!==void 0&&(Dt=Dt[Ct]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let W=ie.getBoundFramebuffer(H.READ_FRAMEBUFFER);ie.bindFramebuffer(H.READ_FRAMEBUFFER,Dt);try{let pe=U.textures[Fe],De=pe.format,Re=pe.type;U.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Fe);let ft=pi(pe);if(ft.__formatReadable===!1){Sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){Sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ce>=0&&ce<=U.width-Ae&&Ie>=0&&Ie<=U.height-Ce&&H.readPixels(ce,Ie,Ae,Ce,et.convert(De),et.convert(Re),Ye)}finally{ie.bindFramebuffer(H.READ_FRAMEBUFFER,W)}}},this.readRenderTargetPixelsAsync=async function(U,ce,Ie,Ae,Ce,Ye,Ct,Fe=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=le.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ct!==void 0&&(Dt=Dt[Ct]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if(ce>=0&&ce<=U.width-Ae&&Ie>=0&&Ie<=U.height-Ce){let W=ie.getBoundFramebuffer(H.READ_FRAMEBUFFER);ie.bindFramebuffer(H.READ_FRAMEBUFFER,Dt);let pe=U.textures[Fe],De=pe.format,Re=pe.type;U.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Fe);let ft=pi(pe);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,lt),H.bufferData(H.PIXEL_PACK_BUFFER,Ye.byteLength,H.STREAM_READ),H.readPixels(ce,Ie,Ae,Ce,et.convert(De),et.convert(Re),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),ie.bindFramebuffer(H.READ_FRAMEBUFFER,W);let vt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await dy(H,vt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,lt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ye),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(lt),H.deleteSync(vt),Ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,ce=null,Ie=0){let Ae=Math.pow(2,-Ie),Ce=Math.floor(U.image.width*Ae),Ye=Math.floor(U.image.height*Ae),Ct=ce!==null?ce.x:0,Fe=ce!==null?ce.y:0;c.setTexture2D(U,0),ie.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,Ie,0,0,Ct,Fe,Ce,Ye),ie.unbindTexture()},this.copyTextureToTexture=function(U,ce,Ie=null,Ae=null,Ce=0,Ye=0){let Ct,Fe,Dt,W,pe,De,Re,ft,lt,vt=U.isCompressedTexture?U.mipmaps[Ye]:U.image;if(Ie!==null)Ct=Ie.max.x-Ie.min.x,Fe=Ie.max.y-Ie.min.y,Dt=Ie.isBox3?Ie.max.z-Ie.min.z:1,W=Ie.min.x,pe=Ie.min.y,De=Ie.isBox3?Ie.min.z:0;else{let qt=Math.pow(2,-Ce);Ct=Math.floor(U.width*qt),Fe=Math.floor(U.height*qt),U.isDataArrayTexture?Dt=vt.depth:U.isData3DTexture?Dt=Math.floor(vt.depth*qt):Dt=1,W=0,pe=0,De=0}Ae!==null?(Re=Ae.x,ft=Ae.y,lt=Ae.z):(Re=0,ft=0,lt=0);let At=et.convert(ce.format),ze=et.convert(ce.type),Me;ce.isData3DTexture?(c.setTexture3D(ce,0),Me=H.TEXTURE_3D):ce.isDataArrayTexture||ce.isCompressedArrayTexture?(c.setTexture2DArray(ce,0),Me=H.TEXTURE_2D_ARRAY):(c.setTexture2D(ce,0),Me=H.TEXTURE_2D),ie.activeTexture(H.TEXTURE0),ie.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,ce.flipY),ie.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),ie.pixelStorei(H.UNPACK_ALIGNMENT,ce.unpackAlignment);let Zt=ie.getParameter(H.UNPACK_ROW_LENGTH),Te=ie.getParameter(H.UNPACK_IMAGE_HEIGHT),Wt=ie.getParameter(H.UNPACK_SKIP_PIXELS),ln=ie.getParameter(H.UNPACK_SKIP_ROWS),ui=ie.getParameter(H.UNPACK_SKIP_IMAGES);ie.pixelStorei(H.UNPACK_ROW_LENGTH,vt.width),ie.pixelStorei(H.UNPACK_IMAGE_HEIGHT,vt.height),ie.pixelStorei(H.UNPACK_SKIP_PIXELS,W),ie.pixelStorei(H.UNPACK_SKIP_ROWS,pe),ie.pixelStorei(H.UNPACK_SKIP_IMAGES,De);let Hn=U.isDataArrayTexture||U.isData3DTexture,ti=ce.isDataArrayTexture||ce.isData3DTexture;if(U.isDepthTexture){let qt=le.get(U),dn=le.get(ce),Fn=le.get(qt.__renderTarget),sn=le.get(dn.__renderTarget);ie.bindFramebuffer(H.READ_FRAMEBUFFER,Fn.__webglFramebuffer),ie.bindFramebuffer(H.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let In=0;In<Dt;In++)Hn&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,le.get(U).__webglTexture,Ce,De+In),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,le.get(ce).__webglTexture,Ye,lt+In)),H.blitFramebuffer(W,pe,W+Ct,pe+Fe,Re,ft,Re+Ct,ft+Fe,H.DEPTH_BUFFER_BIT,H.NEAREST);ie.bindFramebuffer(H.READ_FRAMEBUFFER,null),ie.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Ce!==0||U.isRenderTargetTexture||le.has(U)){let qt=le.get(U),dn=le.get(ce);ie.bindFramebuffer(H.READ_FRAMEBUFFER,I),ie.bindFramebuffer(H.DRAW_FRAMEBUFFER,O);for(let Fn=0;Fn<Dt;Fn++)Hn?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.__webglTexture,Ce,De+Fn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,qt.__webglTexture,Ce),ti?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,dn.__webglTexture,Ye,lt+Fn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,dn.__webglTexture,Ye),Ce!==0?H.blitFramebuffer(W,pe,W+Ct,pe+Fe,Re,ft,Re+Ct,ft+Fe,H.COLOR_BUFFER_BIT,H.NEAREST):ti?H.copyTexSubImage3D(Me,Ye,Re,ft,lt+Fn,W,pe,Ct,Fe):H.copyTexSubImage2D(Me,Ye,Re,ft,W,pe,Ct,Fe);ie.bindFramebuffer(H.READ_FRAMEBUFFER,null),ie.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ti?U.isDataTexture||U.isData3DTexture?H.texSubImage3D(Me,Ye,Re,ft,lt,Ct,Fe,Dt,At,ze,vt.data):ce.isCompressedArrayTexture?H.compressedTexSubImage3D(Me,Ye,Re,ft,lt,vt.width,vt.height,Dt,At,vt.data):H.texSubImage3D(Me,Ye,Re,ft,lt,Ct,Fe,Dt,At,ze,vt):U.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ye,Re,ft,Ct,Fe,At,ze,vt.data):U.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ye,Re,ft,vt.width,vt.height,At,vt.data):H.texSubImage2D(H.TEXTURE_2D,Ye,Re,ft,Ct,Fe,At,ze,vt);ie.pixelStorei(H.UNPACK_ROW_LENGTH,Zt),ie.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Te),ie.pixelStorei(H.UNPACK_SKIP_PIXELS,Wt),ie.pixelStorei(H.UNPACK_SKIP_ROWS,ln),ie.pixelStorei(H.UNPACK_SKIP_IMAGES,ui),Ye===0&&ce.generateMipmaps===!0&&ce.mipmapsAutoUpdate===!0&&H.generateMipmap(Me),ie.unbindTexture()},this.initRenderTarget=function(U){le.get(U).__webglFramebuffer===void 0&&c.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?c.setTextureCube(U,0):U.isData3DTexture?c.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?c.setTexture2DArray(U,0):c.setTexture2D(U,0),ie.unbindTexture()},this.resetState=function(){V=0,B=0,K=null,ie.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Or}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Kn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Kn._getUnpackColorSpace()}};var Pn=[.6101936608636911,.7086119932610606,.3543059966305303],I0=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],Do=[-.42,1.06,1.3],Ga={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},qa={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2,robot:7.5,baby:2.6,signDino:17},yh={daisy:12.5,bloom:10.5,tulip:10,wattle:12,brush:12,toadstool:6,tuft:5,clover:3.2,ladybird:2,can:9,snapPot:8.5,signBee:17},Il={fig:14,fanpalm:12,treefern:8.5,bigleaf:5,fern:2.6,hibiscus:4,scute:2.8,walker:9,crocFace:24,thicket:8,banana:6.5,signCroc:17},Pl={sheep:2.4,graze:2.4,doze:2,turbine:20,shed:15,fence:4.6,bale:2.8,pine:12,homestead:10,signpost:9,bigBody:26,swing:20,posy:1.7,spike:1.8,snowman:4.6,welcome:13,gum1:11,gum2:11,gum3:8,rock1:1.9,cow:3.8,cowGraze:3.8},vh={ute:[-.766,-.828,.453,.719],gum1:[-.938,-.68,.195,.195],gum2:[-.992,-.688,.203,.203],gum3:[-.961,-.664,.273,.273],spinifex:[-.992,-.984,.992,.977],rock1:[-.945,-.953,.992,.945],rock2:[-.984,-.93,1,.953],mound:[-.695,-.57,.656,.563],dune:[-.93,-.492,.945,.531],daisy:[-1,-.797,.195,.172],bloom:[-1,-.797,.328,.203],tulip:[-.977,-.906,.289,.367],wattle:[-.977,-.867,.211,.18],brush:[-1,-.836,.203,.18],toadstool:[-.914,-.703,.422,.359],tuft:[-.891,-.594,.43,.438],clover:[-.93,-.711,.93,.82],ladybird:[-.977,-.977,.977,.984],can:[-.852,-.57,.398,.398],snapPot:[-.938,-.75,.352,.344],signBee:[-1,-.906,.578,.148],fig:[-.938,-.68,.313,.336],fanpalm:[-.922,-.664,.227,.211],treefern:[-.93,-.672,.305,.297],bigleaf:[-1,-.852,.594,.633],fern:[-1,-.992,1,1],hibiscus:[-.992,-.82,.828,.766],scute:[-.867,-.961,.883,.953],walker:[-.992,-.742,.297,.289],crocFace:[-.75,-.75,.5,.813],thicket:[-1,-.727,.875,.578],banana:[-1,-1,.344,.406],signCroc:[-1,-.703,.625,.172],sheep:[-.875,-.914,.766,.859],graze:[-.859,-.977,.859,.859],doze:[-.938,-.992,.938,.977],turbine:[-.969,-.711,.188,.188],shed:[-.906,-.961,.531,.547],fence:[-1,-.352,.938,.344],bale:[-1,-.797,.781,.789],pine:[-.961,-.672,.195,.195],homestead:[-.813,-.586,.852,.477],signpost:[-1,-.602,.273,.25],bigBody:[-1,-.672,.375,.211],swing:[-.969,-.711,.188,.188],posy:[-.992,-.992,1,1],spike:[-1,-.969,.969,.961],snowman:[-1,-.797,.617,.594],welcome:[-1,-.719,.742,.188],cow:[-1,-1,.516,.68],cowGraze:[-.789,-.953,.594,.813]},Ky=[2.073639537722758,-2.073639537722758],jy={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},Zs={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#c4875a",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#e58f8a",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#cfa56c",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc",bread:"#f6dfb2",crust:"#c9843f",snag:"#a4502b",sauce:"#d92b20",fish:"#ff8f3a",fishFin:"#f4682a",stem:"#5a9c3c",stemDark:"#4f8c34",leafy:"#86bf48",petalWhite:"#fbf3e8",petal:"#f37fb4",tulip:"#ea4a5e",wattle:"#fbd02a",wattleLeaf:"#7ea25a",brush:"#df2a3b",brushTip:"#ffb84a",toad:"#e2382d",stalk:"#f3e4cc",blade:"#6fb23f",bladeTip:"#b7dc66",tin:"#c9523a",tinRim:"#9ad4e8",terra:"#c9683c",terraRim:"#dc8150",soil:"#5b3b2b",snap:"#64b53d",snapDark:"#3f8e37",snapPink:"#f0638e",bee:"#ffc41f",beeDark:"#3b2a31",wing:"#e2f1f6",grub:"#9ad14d",grubFoot:"#f5a42d",jungle:"#46a04a",jungleVein:"#8fcf62",picket:"#f8efe1",flutter:"#f58cc2",croc:"#6fa552",crocDark:"#3f7d49",crocPale:"#b9d27e",bark2:"#94604f",bark2Pale:"#bd8465",canopy:"#2f9d62",canopyLight:"#6cc258",palm:"#3fb163",palmDark:"#1f8157",frond:"#7ccb52",frondDark:"#2f9455",vine:"#4c9b45",hib:"#ff7fbe",hibDeep:"#d8488f",moon:"#fbe7ae",moonDent:"#c9a570",moonPink:"#ff9db6",ink:"#3b2a4a",star:"#ffe27a",eyeGold:"#ffc936",iris:"#58c27a",wool:"#fbf4e6",woolDark:"#4a3a44",gust:"#e4eefb",zed:"#f2ecff",fleece:"#fbf3e2",fleeceShade:"#e9dcc4",face:"#e8bd9c",faceLight:"#f4d6bd",hoof:"#6b4a3c",horn2:"#a87a48",skyBoard:"#6fb7e6",grassBoard:"#69ab3c",white2:"#f7f5f0",steel2:"#cfd8e2",tinPale:"#dc6f50",timber:"#b98250",timberDark:"#8c5a35",rail:"#cfa878",railDark:"#a67c50",straw:"#eac25a",strawDark:"#cf9e3c",pine:"#2f7d4d",pinePale:"#4fa35f",down:"#7dbb45",downPale:"#a5d160",downGold:"#dccb5a",downDark:"#5da041",creamWall:"#f4e6c8",tray2:"#f2efe6",posy:"#f48fc0",snow:"#f4f7fc",snowBlue:"#dbe6f5",carrot:"#f2852e",scarf:"#e2453a",cowWhite:"#f8f1e4",cowBlack:"#3b3436",cowBrown:"#a4552f",cowBrown2:"#8a4426",muzzle:"#eda79c",roo2:"#a86d44",rooBelly:"#ecd0ab",rooDark:"#5f4232",joey:"#d69c6c",wombat:"#8f6b53",wombat2:"#6f513e",wombatPale:"#c9a88a",wombatNose:"#3d2c2b",wagonBody:"#dfc08c",wagonRoof:"#f6f1e6",swag:"#5f7f4a",jerry:"#d8402c",taxiBody:"#f8c51f",taxiSign:"#ff9d2e",limoBody:"#f7f3ee",limoRoof:"#ece5da",busTop:"#f7f4ec",busBlue:"#2f7fd0",busGold:"#f9c32b",signRed:"#dd3127",farmRed:"#d92f22",dumpYellow:"#f2a713",dumpDark:"#c47f0c",ore:"#b8482a",oreLight:"#cf6238",digOrange:"#f0781c",digDark:"#4a4453",postRed:"#dc2c22",crate:"#3b8fd8",crateDark:"#2c74b8",whip:"#ff8a1e",hoverRed:"#e23222",hoverYellow:"#fccb22",skirting:"#3a3548",hull:"#6fa8dc",hullPale:"#dfe9f2",shipRed:"#e8402e",starGold:"#ffd23c",hideWhite:"#f8f3e8",hideBlack:"#36303a",cowPink:"#f0a79a",horsey:"#fbf7f2",horseyShade:"#eadff0",maneBlue:"#7cc4ee",manePurple:"#b48be6",manePink:"#f79cc8",maneGold:"#ffd76a",hornGold:"#f8bf2c",camelTan:"#d49a5a",camelLight:"#e8bd84",camelTuft:"#a56a36",rugBlue:"#3a7fc4",rugRed:"#cf3b2c",rugCream:"#f4e2bf",lash:"#4a3226",dodgemPink:"#ef4a95",dodgemGold:"#ffc928",dodgemSeat:"#3f9fd8",totBlue:"#2f9fe0",raceGreen:"#1f8f4c",raceGold:"#ffc61a",quadBlue:"#2f80dc",monsterPurple:"#8a4fd0",monsterLime:"#a6dc2c",spring:"#ffcf2a",vanRed:"#e2281f",parcel:"#cf9d62",parcelBlue:"#6fb6e8",string:"#f3e6cf",engineRed:"#d9241c",checkYellow:"#fbd02a",checkWhite:"#fbf6ea",hose:"#ffd23c",amboWhite:"#fbf7f0",amboOrange:"#f2672a",heart:"#e8303a",plaster:"#eeb98d",plasterPad:"#f8dcc0",lampBlue:"#2f8df2",bullHide:"#9c4a28",bullDark:"#6d2f1c",bullNose:"#5a3430",bullHorn:"#f4e6c6",bullRope:"#f4d9a0",policeWhite:"#fbf8f4",policeBlue:"#2152c4",craneBlue:"#22a6d6",craneGold:"#ffbe1e",hookRed:"#e6382c"};var{sin:P0,cos:Qy,abs:Q3,PI:wh}=Math,ca=(n,e,t)=>{let i=t<=n?0:t>=e?1:(t-n)/(e-n);return i*i*(3-2*i)},eE=480,Xa=2*wh/eE,or=[[8,1,.9],[2.6,3,2.2]],ev=34,_h=[180,330],bh=[870,1020],L0=204;var tv=5.6,qn=n=>n<=_h[0]||n>=bh[1]?0:ev*(ca(_h[0],_h[1],n)-ca(bh[0],bh[1],n)),ai=n=>or[0][0]*P0(or[0][1]*Xa*n+or[0][2])+or[1][0]*P0(or[1][1]*Xa*n+or[1][2]),Ll=(n,e)=>ai(n)+e*qn(n),xt={on:!1,shift:0,m:0,lane:0};function Vr(n,e){let t=xt.on&&n>330&&n<870,i=xt.on?qn(n):0,s=Q3(e)-i,r=0;if(t&&(r=ca(0,.9,.5+.5*Qy((n-375)/90*2*wh))*tv*(1-ca(-22,-3,e))*(1-ca(34,106,s))+(.5-.5*Qy((n-330)/60*2*wh))*.9*ca(3,22,e)*(1-ca(30,70,s))),s>15&&s<104){let o=e<0?0:2.1;r+=ca(15,58,s)*(1-ca(62,104,s))*(5.2+3.1*P0(n*Xa*3+o)+1.5*P0(n*Xa*7+o*2.3))}return r}var zs=(n,e)=>{let t=xt.shift-e;return Vr(t,n-ai(t))},Os=n=>{let e=n.toFixed(9).replace(/0+$/,"");return e.endsWith(".")?e+"0":e},nv=`
uniform vec2 uHills; /* 0: no hills here. 1: a farm road without the split. 2: with it. And how far run is ahead of the loop */
float hillMid(float s) { return ${Os(or[0][0])} * sin(${Os(or[0][1]*Xa)} * s + ${Os(or[0][2])}) + ${Os(or[1][0])} * sin(${Os(or[1][1]*Xa)} * s + ${Os(or[1][2])}); }
float hill(vec2 p) {
  float run = uHills.y - p.y, u = p.x - hillMid(run), on = uHills.x > 1.5 ? 1.0 : 0.0, g = on * ${Os(ev)} * (smoothstep(${Os(_h[0])}, ${Os(_h[1])}, run) - smoothstep(${Os(bh[0])}, ${Os(bh[1])}, run)), inside = on * step(330.0, run) * step(run, 870.0), e = abs(u) - g, side = u < 0.0 ? 0.0 : 2.1;
  float big = smoothstep(0.0, 0.9, 0.5 + 0.5 * cos((run - 375.0) * ${Os(2*wh/90)})), low = 0.5 - 0.5 * cos((run - 330.0) * ${Os(2*wh/60)});
  return inside * (big * ${Os(tv)} * (1.0 - smoothstep(-22.0, -3.0, u)) * (1.0 - smoothstep(34.0, 106.0, e)) + low * 0.9 * smoothstep(3.0, 22.0, u) * (1.0 - smoothstep(30.0, 70.0, e))) + smoothstep(15.0, 58.0, e) * (1.0 - smoothstep(62.0, 104.0, e)) * (5.2 + 3.1 * sin(run * ${Os(Xa*3)} + side) + 1.5 * sin(run * ${Os(Xa*7)} + side * 2.3));
}
`;var ua=n=>{let e=[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255);return new he(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var Dl=new he(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),tE="#f2b067",Tn=(...n)=>new he(...n),Bs=[{sky:[Tn(.957,.694,.396),Tn(.892,.7,.462),Tn(.725,.69,.625),Tn(.44,.655,.735),Tn(.285,.615,.755),Tn(1,.885,.63)],light:{uSunC:Tn(1.12,.9,.66),uSkyC:Tn(.4,.42,.56),uGndC:Tn(.46,.24,.16),uRimC:Tn(1,.55,.22),uFogC:ua(tE)},dust:[.8,.29,.12]},{sky:[Tn(.985,.8,.765),Tn(.955,.795,.8),Tn(.825,.79,.86),Tn(.555,.745,.9),Tn(.36,.665,.88),Tn(1,.945,.84)],light:{uSunC:Tn(1.1,.97,.8),uSkyC:Tn(.44,.47,.6),uGndC:Tn(.3,.34,.17),uRimC:Tn(.95,.66,.46),uFogC:ua("#f3cbbd")},dust:[.5,.25,.12]},{sky:[Tn(.975,.62,.66),Tn(.83,.525,.73),Tn(.56,.415,.76),Tn(.34,.335,.69),Tn(.185,.215,.53),Tn(.9,.7,.86)],light:{uSunC:Tn(1,.93,.98),uSkyC:Tn(.46,.46,.76),uGndC:Tn(.27,.27,.34),uRimC:Tn(.85,.66,1),uFogC:ua("#c08fc4")},mist:ua("#d3bfdb"),dust:[.42,.21,.17]},{sky:[Tn(.975,.93,.815),Tn(.9,.915,.87),Tn(.745,.865,.92),Tn(.455,.725,.925),Tn(.255,.59,.88),Tn(1,.965,.84)],light:{uSunC:Tn(1.13,1.02,.82),uSkyC:Tn(.43,.5,.62),uGndC:Tn(.31,.36,.18),uRimC:Tn(.95,.8,.54),uFogC:ua("#dfe5d6")},dust:[.56,.33,.16],dusk:[.36,.26,.34],snow:[Tn(.93,.925,.945),Tn(.89,.905,.94),Tn(.825,.865,.93),Tn(.69,.775,.89),Tn(.56,.675,.84),Tn(.985,.96,.945)]}],Tt={uL:{value:new he(...Pn)},uSunDir:{value:Dl.clone()},uSunC:{value:Bs[0].light.uSunC.clone()},uSkyC:{value:Bs[0].light.uSkyC.clone()},uGndC:{value:Bs[0].light.uGndC.clone()},uRimC:{value:Bs[0].light.uRimC.clone()},uFogC:{value:Bs[0].light.uFogC.clone()},uTex:{value:null},uDent:{value:null},uBend:{value:0},uHeave:{value:new yi},uHills:{value:new On},uSnow:{value:0},uSoft:{value:null},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uDusk:{value:Tn(.36,.15,.27)},uMoon:{value:0},uWet:{value:0},uMist:{value:0},uSky:{value:Bs[0].sky}};function sv(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],i=new Float32Array(4096),s=7;for(let a=0;a<4096;a++)s=s*16807%2147483647,i[a]=s/2147483647;let r=(a,u,g)=>i[a*57+u*911+g*1733+a*u%13*71&4095],o=new Float32Array(256*256*4);for(let[a,u]of t)for(let g=0;g<256;g++){let m=g/256*a,d=Math.floor(m),y=(d+1)%a,_=m-d;_=_*_*(3-2*_);for(let T=0;T<256;T++){let h=T/256*a,f=Math.floor(h),v=(f+1)%a,b=h-f;b=b*b*(3-2*b);for(let w=0;w<4;w++){let A=r(f,d,w+a),M=r(v,d,w+a),p=r(f,y,w+a),E=r(v,y,w+a),D=A+(M-A)*b;o[(g*256+T)*4+w]+=u*(D+(p+(E-p)*b-D)*_)}}}for(let a=0;a<o.length;a++)e[a]=Math.max(0,Math.min(255,o[a]*255));let l=new vr(e,256,256,Js);return l.wrapS=l.wrapT=ka,l.magFilter=Bi,l.minFilter=Hr,l.generateMipmaps=!0,l.anisotropy=2,l.needsUpdate=!0,l}var gg=n=>n<0?0:n>1?1:n*n*(3-2*n);function rv(){let t=new Float32Array(262144),i=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,l=(T,h,f)=>{let v=Float32Array.from({length:h*h},o);for(let b=0;b<512;b++){let w=b/512*h,A=w|0,M=(A+1)%h,p=w-A;p=p*p*(3-2*p);for(let E=0;E<512;E++){let D=E/512*h,R=D|0,P=(R+1)%h,F=D-R;F=F*F*(3-2*F);let L=v[A*h+R],I=v[A*h+P],O=v[M*h+R],V=v[M*h+P],B=L+(I-L)*F;T[b*512+E]+=f*(B+(O+(V-O)*F-B)*p-.5)}}};l(i,5,.75),l(i,13,.45),l(t,7,9),l(t,19,2.2);let a=Array.from({length:6},()=>o()*9);for(let T=0;T<120;T++){let h=o()*6.283,f=Math.cos(h),v=Math.sin(h),b=T%9===2,w=b?48+o()*30:24+o()*30,A=b?19+o()*9:w*(.6+o()*.3),M=Math.floor(o()*512),p=Math.floor(o()*512),E=2.3+o()*2.4,D=(o()-.5)*2.6,R=o()*9,P=T%11===3,F=Math.ceil(w*1.35),L=t[p*512+M];for(let I=-F;I<=F;I++)for(let O=-F;O<=F;O++){let V=(O*f+I*v)/w,B=(I*f-O*v)/A,K=1+.1*Math.sin(Math.atan2(B,V)*2+R)+.06*Math.sin(Math.atan2(B,V)*3+R*2),z=Math.sqrt(V*V+B*B)/K;if(z>1.34)continue;let k=(p+I&511)*512+(M+O&511),q=gg((1.12-z)/.62)*.82,Q=Math.exp(-(z-1.06)*(z-1.06)*26);t[k]+=(L-E*(1-z*z*.8)+D*V-t[k])*q+.42*Q,P&&z<.7&&(t[k]+=.17*gg((.7-z)/.4)*Math.sin(I*1.15+5*Math.exp(-O*O/160)+Math.sin(O*.2+a[T%6])*1.4)*gg(.5+.7*Math.sin(O*.31+R)+.6*Math.sin(I*.23+R*2)))}}for(let T=0;T<16;T++){let h=o()*512,f=o()*512,v=o()*6.283,b=(o()-.5)*.12,w=7+o()*16;for(let A=0;A<w;A++){v+=b,h+=Math.cos(v),f+=Math.sin(v);let M=Math.sin((A+.5)/w*Math.PI);for(let p=-4;p<=4;p++)for(let E=-4;E<=4;E++){let D=Math.round(h)+E-h,R=Math.round(f)+p-f,P=D*D+R*R;t[(Math.round(f)+p&511)*512+(Math.round(h)+E&511)]-=.16*M*Math.exp(-P/2.6)}}}l(t,59,.4),l(t,101,.16);let u=T=>T/(1+Math.abs(T)*1.7),g=T=>Math.max(0,Math.min(255,Math.round(T*255)));for(let T=0;T<512;T++)for(let h=0;h<512;h++){let f=T*512+h,v=t[T*512+(h+1&511)]-t[T*512+(h-1&511)],b=t[(T+1&511)*512+h]-t[(T-1&511)*512+h];s[f*4]=g(.5+u(v*.44)),s[f*4+1]=g(.5+u(b*.44)),s[f*4+2]=g(.55+t[f]*.045),s[f*4+3]=g(.5+i[f])}let m=new vr(s,512,512,Js);m.wrapS=m.wrapT=ka,m.magFilter=Bi,m.minFilter=Hr,m.generateMipmaps=!0,m.anisotropy=2,m.needsUpdate=!0;let d=512/4,y=new Uint8Array(d*d*4);for(let T=0;T<d;T++)for(let h=0;h<d;h++)for(let f=0;f<4;f++){let v=0;for(let b=-2;b<6;b++)for(let w=-2;w<6;w++)v+=s[((T*4+b&511)*512+(h*4+w&511))*4+f];y[(T*d+h)*4+f]=Math.round(v/64)}let _=new vr(y,d,d,Js);return _.wrapS=_.wrapT=ka,_.magFilter=_.minFilter=Bi,_.needsUpdate=!0,Tt.uSoft.value=_,m}var ov=25,xg=36e-5,nE=(n,e,t)=>xg*Math.max(0,Math.hypot(n-t.x,e-t.z)-ov)**2,Ya=44,av=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${Ya}.0, d)); }`,lv=12*Math.PI/480,Mh=n=>{let e=Tt.uHeave.value;return e.x*(.5-.5*Math.cos(n*lv+e.y))},yg=(n,e,t)=>Mh(e)+(Tt.uHills.value.x?zs(n,e):0)-Tt.uHeave.value.z*Math.min(50,Math.max(0,Math.abs(n-t.x)-14))**2,Zc=(n,e,t)=>yg(n,e,t)-nE(n,e,t),N0=`uniform float uBend; uniform vec4 uHeave; ${nv}
#ifdef HIGH
attribute float high;
#endif
vec3 bend(vec3 w, float hang) {
  vec2 q = w.xz - cameraPosition.xz; float r = length(q), d = max(r - ${ov}.0, 0.0), e = clamp(abs(q.x) - 14.0, 0.0, 50.0);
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
  w.y += uHeave.x * (0.5 - 0.5 * cos(w.z * ${lv.toFixed(8)} + uHeave.y)) * (1.0 - smoothstep(170.0, 235.0, r)) - uBend * d * d - uHeave.z * e * e; return w;
}
vec3 bend(vec3 w) { return bend(w, 0.0); }
`,iE=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${av}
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
${N0}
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
}`,sE=`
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
}`;function Mt({tint:n=[1,1,1],lump:e=.5,freq:t=.62,glow:i=0,ground:s=!1,water:r=!1,neck:o=null,paint:l=!1,coat:a=!1,round:u=l,backdrop:g=!1,up:m=!1,haze:d=.3,tracks:y=!1,foam:_=!1,melt:T=!1,baked:h=!1,stiff:f=!1,snowy:v=!1,high:b=!1}={}){let w=new Yi({vertexShader:iE,fragmentShader:sE,defines:{},uniforms:{...Tt,uTint:{value:new he(...n)},uLump:{value:e},uFreq:{value:t},uGlow:{value:i},uHaze:{value:d}}});return(s||r)&&(w.defines.GROUND=1),r&&(w.defines.WATER=1),o&&(w.defines.NECK=1,w.uniforms.uP={value:o}),(l||a)&&(w.defines.PAINT=1,w.uniforms.uKind={value:0}),a&&(w.defines.COAT=1),u&&(w.defines.ROUND=1),g&&(w.defines.BACKDROP=1),m&&(w.defines.UP=1),y&&(w.defines.TRACKS=1),_&&(w.defines.FOAM=1),h&&(w.defines.BAKED=1),f&&(w.defines.STIFF=1),v&&(w.defines.SNOWY=1),b&&(w.defines.HIGH=1),T&&(w.defines.MELT=1,w.uniforms.uMelt={value:new he(...T)}),w}function si(n,e=.62,t=!1){return new Yi({defines:t?{BAKED:1,STIFF:1}:{},blending:Ud,blendSrc:rh,blendDst:Fd,blendSrcAlpha:rh,blendDstAlpha:kd,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:n},k:{value:e},uShade:Tt.uShade,uDusk:Tt.uDusk,uBend:Tt.uBend,uHeave:Tt.uHeave,uHills:Tt.uHills,uMist:Tt.uMist},vertexShader:`varying vec3 vT; ${N0} ${av}
    void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); if (uHills.x > 0.5) { vec3 c = cameraPosition - w.xyz; float l = length(c); w.xyz += c * min(0.5, (0.25 + 0.035 * l) / l); } /* among hills a shadow can be hidden behind one, so its depth counts, but it's held a little towards you, clear of the grass */ gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; uniform vec3 uDusk; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), uDusk, texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function cv(){let n=new St(new Qu(1,48,20,0,Math.PI*2,0,Math.PI*.6),new Yi({side:Ts,depthWrite:!1,uniforms:{uSoft:Tt.uSoft,uSunDir:Tt.uSunDir,uFogC:Tt.uFogC,uStorm:Tt.uStorm,uFlash:Tt.uFlash,uMist:Tt.uMist,uSky:Tt.uSky,uMoon:Tt.uMoon},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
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
      }`}));return n.frustumCulled=!1,n.renderOrder=-10,n}function Eh(n){let e=new Uint32Array(n,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e))),i=4+e,s={};for(let r in t){if(r==="_spots")continue;let o=t[r],l=new Int16Array(n,i+o.p,o.n*4),a=new Float32Array(o.n*3),u=o.s/32767;for(let g=0;g<o.n;g++)a[g*3]=l[g*4]*u,a[g*3+1]=l[g*4+1]*u,a[g*3+2]=l[g*4+2]*u;s[r]={n:o.n,pos:a,nrm:new Int8Array(n,i+o.r,o.n*4),col:new Uint8Array(n,i+o.c,o.n*4),idx:new Uint16Array(n,i+o.i,o.t)}}return s}function Xt(n){let e=new Ni;return e.setAttribute("position",new oi(n.pos,3)),e.setAttribute("nrm",new oi(n.nrm,4,!0)),e.setAttribute("col",new oi(n.col,4,!0)),n.high&&e.setAttribute("high",new oi(n.high,1,!0)),e.setIndex(new oi(n.idx,1)),e.computeBoundingSphere(),e}function Ui(n){let e=0,t=0;for(let o of n)e+=o.m.n,t+=o.m.idx.length;let i={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)};n.some(o=>o.foot!==void 0)&&(i.high=new Uint16Array(e));let s=0,r=0;for(let{m:o,x:l=0,y:a=0,z:u=0,s:g=1,r:m=0,tint:d=1,foot:y=0}of n){let _=Math.cos(m)*g,T=Math.sin(m)*g,h=Math.cos(m),f=Math.sin(m);for(let v=0;v<o.n;v++){let b=s+v,w=o.pos[v*3],A=o.pos[v*3+2],M=o.nrm[v*4],p=o.nrm[v*4+2];i.pos[b*3]=w*_+A*T+l,i.pos[b*3+1]=o.pos[v*3+1]*g+a,i.pos[b*3+2]=A*_-w*T+u,i.high&&(i.high[b]=Math.max(0,Math.min(1,(i.pos[b*3+1]-y)/16))*65535),i.nrm[b*4]=M*h+p*f,i.nrm[b*4+1]=o.nrm[v*4+1],i.nrm[b*4+2]=p*h-M*f,i.nrm[b*4+3]=o.nrm[v*4+3];for(let E=0;E<3;E++)i.col[b*4+E]=Math.min(255,o.col[v*4+E]*d);i.col[b*4+3]=o.col[v*4+3]}for(let v=0;v<o.idx.length;v++)i.idx[r+v]=o.idx[v]+s;s+=o.n,r+=o.idx.length}return i}function U0(n){let e=n.slice().sort((a,u)=>(u.key??u.z??0)-(a.key??a.z??0)),t=Ui(e),i=e.length,s={z0:new Float32Array(i),z1:new Float32Array(i),x0:new Float32Array(i),x1:new Float32Array(i),at:new Uint32Array(i+1)},r=0,o=0;e.forEach(({m:a},u)=>{let g=1e9,m=-1e9,d=1e9,y=-1e9;for(let _=r;_<r+a.n;_++){let T=t.pos[_*3],h=t.pos[_*3+2];h<g&&(g=h),h>m&&(m=h),T<d&&(d=T),T>y&&(y=T)}s.x0[u]=d,s.x1[u]=y,s.z0[u]=g,s.z1[u]=m,r+=a.n,s.at[u+1]=o+=a.idx.length});let l=Xt(t);return l.marks=s,l}function k0(n,e=3){let t=n.idx.length/3,i=new Int16Array(t),s=new Float32Array(t),r=1e9,o=-1e9;for(let d=0;d<t;d++){let[y,_,T]=[0,1,2].map(h=>n.pos[n.idx[d*3+h]*3+2]);s[d]=Math.min(y,_,T),i[d]=Math.floor(-Math.max(y,_,T)/e),r=Math.min(r,i[d]),o=Math.max(o,i[d])}let l=o-r+1,a={z0:new Float32Array(l).fill(1e9),z1:new Float32Array(l),at:new Uint32Array(l+1)},u=new n.idx.constructor(n.idx.length);for(let d=0;d<t;d++)a.at[i[d]-r+1]+=3;for(let d=0;d<l;d++)a.at[d+1]+=a.at[d];let g=a.at.slice();for(let d=0;d<t;d++){let y=i[d]-r;u.set(n.idx.subarray(d*3,d*3+3),g[y]),g[y]+=3,a.z0[y]=Math.min(a.z0[y],s[d])}for(let d=0;d<l;d++)a.z1[d]=-(d+r)*e;let m=Xt({...n,idx:u});return m.marks=a,m}var ro=[0,0],Sh=({z0:n,z1:e},t,i,s=0,r=n.length)=>{for(;s<r&&(n[s]>i||e[s]<t);)s++;for(;r>s&&(n[r-1]>i||e[r-1]<t);)r--;return ro[0]=s,ro[1]=r,r>s},iv=({x0:n,x1:e,z0:t,z1:i},s,r,o)=>{for(let[l,a,u]of o)if(l*(l>0?e[s]:n[s])+a*((a>0?i[s]:t[s])+r)+u<-2.5)return!1;return!0},rE=(n,e,{sides:t})=>{let[i,s]=ro;for(;i<s&&!iv(n,i,e,t);)i++;for(;s>i&&!iv(n,s-1,e,t);)s--;return ro[0]=i,ro[1]=s,s>i},No=new he,D0=new he;function uv(n,e,t){let i=n.position.z,s=i,r=i;n.updateMatrixWorld(),n.getWorldDirection(D0);for(let a of[-1,1])for(let u of[-1,1]){No.set(a,u,.5).unproject(n).sub(n.position);let g=i+No.z*e/No.dot(D0);s=Math.min(s,g),r=Math.max(r,g)}t.lo=s-3,t.hi=r+3,t.z=i;let{x:o,y:l}=n.position;for(let a of[0,1]){let u=0,g=0,m=-1e9;for(let y of[-1,1]){No.set(a?1:-1,y,.5).unproject(n).sub(n.position);let _=Math.hypot(No.x,No.z),T=(a?No.z:-No.z)/_,h=(a?-No.x:No.x)/_,f=T*D0.x+h*D0.z;f>m&&(m=f,u=T,g=h)}let d=t.sides[a];d[0]=u,d[1]=g,d[2]=-(u*o+g*i)}return t}function hv(n,e,{lo:t,hi:i}){if(Sh(n.geometry.marks,t-e,i-e)){let{at:s}=n.geometry.marks;n.geometry.setDrawRange(s[ro[0]],s[ro[1]]-s[ro[0]]),n.visible=!0}else n.visible=!1}function F0(n,e,t,i,s,r,o,l){let a=n.geometry,u=a.marks,g=t.z-e,m=Math.max(t.lo-e,s&&!i?g+s:g-r),d=Math.min(t.hi-e,s&&i?g-s:g+r);if(!Sh(u,m,d)||!rE(u,e,t)){n.visible=!1;return}let[y,_]=ro,T=_,h=_,f=_,v=_;o&&Sh(u,i?g-o[1]:-1e9,i?1e9:g+o[1],y,_)&&([T,h]=ro),l&&(i?Sh(u,-1e9,g-l[0],y,_):Sh(u,g+l[0],1e9,y,_))&&([f,v]=ro);let b=n.pool||=Array.from({length:5},()=>({start:0,count:0,materialIndex:0})),w=a.groups,A=0,M=y;for(w.length=0;M<_&&A<5;){let p=M>=T&&M<h,E=!p&&M>=f&&M<v,D=p?1:E?n.material.length>2?2:1:0,R=_;for(let F of[T,h,f,v])F>M&&F<R&&(R=F);let P=b[A];A&&b[A-1].materialIndex===D?b[A-1].count+=u.at[R]-u.at[M]:(P.start=u.at[M],P.count=u.at[R]-u.at[M],P.materialIndex=D,w.push(P),A++),M=R}n.visible=!0}var mn=480,Bt=60,Qn=4.7,ar=450,dv=8,Nl=205,Za=275,Sr=160,Ks=62,fv=(n,e)=>(n=(n%mn+mn)%mn,Math.abs(n-ar)<17||Math.abs(n-Ks)<5&&Math.abs(e)<17||Math.abs(n-Nl)<17&&Math.abs(e)<24||Math.abs(n-Za)<14&&e>2&&e<15||Math.abs(n-Sr)<14&&Math.abs(e)<9),ha=Math.PI*2/mn,pv=[[[15,1,0],[6,3,1]],[[9,2,.6],[4.5,3,2.4]],[[12,2,.5236],[4,5,.5236]],or],[$a,Ja]=pv[0],oo=n=>{[$a,Ja]=pv[n]},vn=n=>$a[0]*Math.sin($a[1]*ha*n+$a[2])+Ja[0]*Math.sin(Ja[1]*ha*n+Ja[2])+(xt.m?xt.m*qn(n+xt.shift):0),Hs=n=>$a[0]*$a[1]*ha*Math.cos($a[1]*ha*n+$a[2])+Ja[0]*Ja[1]*ha*Math.cos(Ja[1]*ha*n+Ja[2])+(xt.m?xt.m*(qn(n+xt.shift+.5)-qn(n+xt.shift-.5)):0),Ki=n=>()=>(n=n*16807%2147483647,n/2147483647),Kc=(n,e)=>.22*Math.sin(ha*17*n+e)+.14*Math.sin(ha*41*n+e*2.3)+.075*Math.sin(ha*97*n+e*5.1),Xn=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),wg=Xn("#ff9d5c"),mv=Xn("#c45f40"),oE=Xn("#ad4f36"),aE=Xn("#db7a50"),lE=[wg,mv,oE,aE],Sg=([n,e,t,i])=>[[-Qn-.16,0,.15,n,1],[-Qn-.03,.02,1.1,n,1],[-Qn,.05,1.5,i,1],[-Qn+.14,.13,.55,i,1],[-Qn+.36,.15,-.1,e,1],[-Qn+.68,.07,-.32,e,1],[-Qn+1.15,0,-.04,e,1],[-1.62,.02,.1,e],[-1.42,.02,-.55,e,0,.3],[-1.28,0,-.2,t,0,1],[-.68,0,.2,t,0,1],[-.54,.02,.55,e,0,.3],[-.34,.02,-.1,e],[.34,.02,.1,e],[.54,.02,-.55,e,0,.3],[.68,0,-.2,t,0,1],[1.28,0,.2,t,0,1],[1.42,.02,.55,e,0,.3],[1.62,.02,-.1,e],[Qn-1.15,0,.04,e,2],[Qn-.68,.07,.32,e,2],[Qn-.36,.15,.1,e,2],[Qn-.14,.13,-.55,i,2],[Qn,.05,-1.5,i,2],[Qn+.03,.02,-1.1,n,2],[Qn+.16,0,-.15,n,2]];function Th(n,e,t=lE,i=!0,s=[75,52,32,14]){let r=t[0],o=[...s.map(y=>[-y,0,0,r]),...Sg(t),...s.slice().reverse().map(y=>[y,0,0,r])],l=(e+1)*o.length,a=new Float32Array(l*3),u=new Int8Array(l*4),g=new Uint8Array(l*4),m=[],d=0;for(let y=0;y<=e;y++)for(let _=0;_<o.length;_++,d++){let T=n*Bt+y/e*Bt,[h,f,v,b,w,A=0]=o[_],M=i?Math.min(1,Math.max(0,(Math.abs((T%mn+mn)%mn-ar)-9.6)/3)):1,p=f*M,E=v*M;a.set([vn(T)+h+(w?Kc(T,w):0),p,-y/e*Bt],d*3);let D=Math.hypot(E,1);if(u.set([-E/D*127,127/D,0,127-32*A],d*4),g.set([b[0],b[1],b[2],255],d*4),y<e&&_<o.length-1){let R=d,P=d+o.length;m.push(R,R+1,P,P,R+1,P+1)}}return{n:l,pos:a,nrm:u,col:g,idx:new Uint16Array(m)}}function Ah(){let i=mn/.25,s=new Uint8Array(93*i),r=(o,l)=>l<-46||l>46?0:s[(o%i+i)%i*93+l+46];return{press(o,l){let a=o.attributes.position.array,u=o.index.array;for(let g=0;g<u.length;g+=3){let m=u[g]*3,d=u[g+1]*3,y=u[g+2]*3,_=a[m+1],T=a[d+1],h=a[y+1];if(Math.max(_,T,h)<.012)continue;let f=a[m],v=a[d],b=a[y],w=-a[m+2],A=-a[d+2],M=-a[y+2],p=(A-M)*(f-b)+(b-v)*(w-M);if(!(Math.abs(p)<1e-9))for(let E=Math.ceil(Math.min(w,A,M)/.25);E<=Math.max(w,A,M)/.25;E++){let D=E*.25,R=vn(l*Bt+D);for(let P=Math.max(-46,Math.ceil((Math.min(f,v,b)-R)/.25));P<=Math.min(46,(Math.max(f,v,b)-R)/.25);P++){let F=R+P*.25,L=((A-M)*(F-b)+(b-v)*(D-M))/p,I=((M-w)*(F-b)+(f-b)*(D-M))/p;if(L<-.001||I<-.001||L+I>1.001)continue;let O=Math.round((L*_+I*T+(1-L-I)*h)*500),V=((E+l*Bt/.25)%i+i)%i*93+P+46;O>s[V]&&(s[V]=Math.min(255,O))}}}},at(o,l){let a=o/.25,u=l/.25,g=Math.floor(a),m=Math.floor(u),d=a-g,y=u-m;return((r(g,m)*(1-y)+r(g,m+1)*y)*(1-d)+(r(g+1,m)*(1-y)+r(g+1,m+1)*y)*d)/500}}}var vg=n=>ar+6*Math.sin(n*.03)*Math.min(1,Math.abs(n)/14),_g=n=>dv+1.4*Math.sin(n*.06+1)*Math.min(1,Math.abs(n)/10);function cE(n){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,Qn+.01,Qn,3,1.5],t=[...e.map(h=>-h),0,...e.slice().reverse()],i=Xn("#c98350"),s=Xn("#9c4a30"),r=Xn("#3f9fd8"),o=Xn("#2f86c6"),l=vg,a=_g,u=[],g=[],m=[],d=[],y=(h,f,v,b,w)=>{let A=Math.abs(f)<Qn+.1&&Math.abs(f)>Qn-.1;u.push(vn(h)+f+(A?Kc(h,f<0?1:2):0),v,-(h-420));let M=Math.hypot(1,b);g.push(0,127/M,b/M*127,127),m.push(...w,255)},_=h=>{let f=u.length/3;h.forEach((v,b)=>t.forEach((w,A)=>{if(v(w),b&&A){let M=f+b*t.length+A,p=M-t.length,E=u[M*3+2]<u[p*3+2];d.push(...E?[p-1,p,M-1,p,M,M-1]:[p-1,M-1,p,p,M-1,M])}}))},T=h=>Math.abs(h)<=Qn;if(n)_([-1,-.6,0,.6,1].map(h=>f=>y(l(f)+h*(a(f)-.1),f,.075,0,Math.abs(h)===1?r:o)));else for(let h of[-1,1])_([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([f,v,b],w)=>A=>y(l(A)+h*(a(A)+f),A,v<0?v:v*(T(A)?.45:1),b*h*(T(A)?.5:1),T(A)?w>2?s:mv:w>2?i:wg)));return{n:u.length/3,pos:new Float32Array(u),nrm:new Int8Array(g),col:new Uint8Array(m),idx:new Uint16Array(d)}}function bg(n,e,t,i,s,r){let o=(t+1)*i,l={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(i-1)*6)},a=Xn(s),u=Xn(r),g=(m,d)=>{let y=Math.min(1,Math.max(0,m/t)),_=n(y),T=n(Math.min(1,y+.01)),h=n(Math.max(0,y-.01)),f=T[0]-h[0],v=T[1]-h[1],b=Math.hypot(f,v)||1,w=-.25+d/(i-1)*(Math.PI+.5),A=e(y,w);return[_[0]-v/b*Math.cos(w)*A,Math.sin(w)*A*.82,_[1]+f/b*Math.cos(w)*A]};for(let m=0,d=0,y=0;m<=t;m++)for(let _=0;_<i;_++,d++){let T=g(m,_),h=g(Math.max(0,m-.3),_),f=g(Math.min(t,m+.3),_),v=g(m,_-.3),b=g(m,_+.3),w=f.map((D,R)=>D-h[R]),A=b.map((D,R)=>D-v[R]),M=[w[1]*A[2]-w[2]*A[1],w[2]*A[0]-w[0]*A[2],w[0]*A[1]-w[1]*A[0]],p=Math.hypot(...M)||1;M=M.map(D=>D/p),M[1]<0&&_>0&&_<i-1&&(M=M.map(D=>-D));let E=Math.min(1,Math.max(0,1.15-T[1]/(e(.5,1.5)*.6)));l.pos.set(T,d*3),l.nrm.set([M[0]*127,M[1]*127,M[2]*127,127-E*45],d*4),l.col.set([...a.map((D,R)=>D+(u[R]-D)*E),255-E*105],d*4),m&&_&&(l.idx.set([d-i-1,d-1,d-i,d-i,d-1,d],y),y+=6)}return l}function uE(){let n=Ki(77),e=[];for(let t=0;t<4;t++)for(let i=-64+n()*5;i<64;i+=6.4+n()*3.6){let s=vg(i)+((t-1.5)/1.9+(n()-.5)*.12)*(_g(i)-.6),r=1.5+n()*1.5,o=n()*9,l=(n()-.5)*.22,a=.2+n()*.1,u=Math.abs(i)<36,g=m=>.3*Math.sin((m*2-1)*2.4+o);for(let m of[0,1]){let d=r*(m?.78:1),y=m?-.3-a*.5:0;e.push({m:bg(_=>[-Math.cos(_*Math.PI)*d+y*.7,g(.5-.5*Math.cos(_*Math.PI))+y],(_,T)=>a*(m?1.05:1)*Math.sqrt(Math.sin(_*Math.PI))*(1-.25*Math.cos(_*Math.PI)**2)*(1+.13*Math.sin(_*9+o)+.08*Math.sin(_*17+T*2+o))+.004,u?11:7,u?6:5,m?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:vn(s)+i,y:.075,z:-(s-420),r:l})}}for(let t of[-1,1])e.push({m:bg(i=>{let s=-66+i*132,r=vg(s)+t*(_g(s)+.04+.07*Math.sin(s*1.7+t));return[vn(r)+s,-(r-420)]},(i,s)=>{let r=-66+i*132;return .25*(1+.16*Math.sin(r*2.1+t)+.12*Math.sin(r*3.3+t*2+s)+.06*Math.sin(r*.7))*Math.min(1,(66.3-Math.abs(r))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return Ui(e)}function hE(){let n=[];for(let e of[-1,1])for(let t of[-1,1]){let i=dv+.35,s=15,r=bg(o=>{let l=ar+t*fE(i,s,o);return[vn(l)+e*(Qn-.3)+Kc(l,e<0?1:2),-(l-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;n.push({m:r,y:-.13})}return n}var fE=(n,e,t)=>n+(e-n)*t;function Uo(n,e,t,i=e,s=!1){let r=Ki(n*7919+13),o=[2,3,5].map(T=>[T,r()*6.283,.13/Math.sqrt(T)*(.6+.8*r())]),l=s?9:18,a=s?[[1,.2,.5]]:[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],u=[],g=[],m=[],d=[];a.forEach(([T,h,f],v)=>{for(let b=0;b<=l;b++){let w=b/l*Math.PI*2,A=T*o.reduce((p,[E,D,R])=>p+R*Math.sin(E*w+D),1),M=Math.hypot(1,f);if(u.push(Math.cos(w)*A,h*t,Math.sin(w)*A*.8),g.push(Math.cos(w)*f/M*127,127/M,Math.sin(w)*f/M*127,127),m.push(...v<2?i:e,v?255:190),v&&b<l){let p=v*(l+1)+b,E=p-l-1;d.push(E,p,E+1,E+1,p,p+1)}}});let y=u.length/3,_=(a.length-1)*(l+1);u.push(0,t*.92,0),g.push(0,127,0,127),m.push(...e,255);for(let T=0;T<l;T++)d.push(_+T,y,_+T+1);return{n:y+1,pos:new Float32Array(u),nrm:new Int8Array(g),col:new Uint8Array(m),idx:new Uint16Array(d)}}function Mg(n,e,t=Ga,i=1){if(i>1)return dE(n,e,t,i);let s=n.length,r=new Float32Array(s*12),o=new Float32Array(s*8),l=new Uint16Array(s*6);n.forEach(({name:u,x:g,z:m,s:d},y)=>{let _=t[u]*d,T=e.indexOf(u),h=T%4/4,f=1-(T>>2)/4,[v,b,w,A]=vh[u];[[v,b],[w,b],[w,A],[v,A]].forEach(([M,p],E)=>{r.set([g+M*_,.02,m+p*_],(y*4+E)*3),o.set([h+(M+1)/8,f-(p+1)/8],(y*4+E)*2)}),l.set([0,2,1,0,3,2].map(M=>M+y*4),y*6)});let a=new Ni;return a.setAttribute("position",new oi(r,3)),a.setAttribute("uv",new oi(o,2)),a.setIndex(new oi(l,1)),a.computeBoundingSphere(),a}function dE(n,e,t,i){let s=[],r=[],o=[];for(let{name:a,x:u,z:g,s:m}of n){let d=t[a]*m,y=e.indexOf(a),_=s.length/3,[T,h,f,v]=vh[a],b=d*(f-T)>7?i:d>4?2:1;for(let w=0;w<=b;w++)for(let A=0;A<=b;A++){let M=T+A/b*(f-T),p=h+w/b*(v-h);if(s.push(u+M*d,.02,g+p*d),r.push(y%4/4+(M+1)/8,1-(y>>2)/4-(p+1)/8),A<b&&w<b){let E=_+w*(b+1)+A,D=E+b+1;o.push(E,D,E+1,E+1,D,D+1)}}}let l=new Ni;return l.setAttribute("position",new oi(new Float32Array(s),3)),l.setAttribute("uv",new oi(new Float32Array(r),2)),l.setIndex(s.length/3>65535?new oi(new Uint32Array(o),1):new oi(new Uint16Array(o),1)),l.computeBoundingSphere(),l}function Ul(n,e){let i=[],s=[],r=[],o=[],l=[30,50,70,90,110,130,155,190,240,320];l.forEach((u,g)=>{for(let m=0;m<=40;m++){let d=m/40*Math.PI*2;if(i.push(Math.sin(d)*u,-.3,-Math.cos(d)*u),s.push(0,127,0,127),r.push(...n,255),g<l.length-1&&m<40){let y=g*41+m,_=y+40+1;o.push(y,y+1,_,_,y+1,_+1)}}});let a=new St(Xt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),e);return a.frustumCulled=!1,a.renderOrder=-8,a}function gv(n,e,t){let i=Ah(),s={ground:Mt({ground:!0,lump:.5}),floor:Mt({ground:!0,tracks:!0,lump:.5}),dunes:Mt({round:!0,lump:.55,freq:.085}),stuff:Mt({lump:.5,freq:.24}),back:Mt({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:Mt({foam:!0,round:!0,lump:.6,freq:.3}),shade:si(t,.6)};s.shade.depthTest=!1,s.dunes.uniforms.uTint=s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=new Pt;n.add(r);let o=Mt({water:!0,lump:.5}),l=Mt({ground:!0,lump:.4}),a=Object.keys(Ga),u=[],g=[],m=null,d=Xn("#3f97cc"),y=Xn("#7cc3e6");for(let M=0;M<mn/Bt;M++){let p=Ki(1e3+M*77),E=[],D=[],R=[],P=[],F=[],L=Ki(500+M*131),I=(q,Q,X,x,oe,ue,xe=.25)=>{for(let te=0;te<12;te++){let Ve=p()*Bt,je=M*Bt+Ve,Je=Q*(X+(x-X)*Math.pow(p(),1.4)),zt=oe+(ue-oe)*p(),wt=vn(je)+Je,mt=-Ve,It=(q.startsWith("gum")?5.5:1.6)*zt;if(!(fv(je,Je)||Math.abs(Je)-Math.abs(Hs(je))*2<X-.5||E.some(qe=>Math.hypot(qe.x-wt,qe.z-mt)<It+qe.room))){E.push({n:q,x:wt,z:mt,s:zt,r:(p()-.5)*xe*2,tint:.94+p()*.1,room:It*.6}),Ga[q]&&D.push({name:q,x:wt,z:mt,s:zt});return}}},O=()=>p()<.5?-1:1,V=q=>q[Math.floor(p()*q.length)];for(let q of[-1,1])if(L()<.75){let Q=L()*Bt,X=M*Bt+Q,x=q*(34+L()*22),oe=.8+L()*.6;if(Math.abs((X%mn+mn)%mn-ar)<32)continue;let ue=vn(X)+x;E.push({x:ue,z:-Q,room:11*oe}),P.push({x:ue,z:-Q,s:oe,r:(L()-.5)*.9}),D.push({name:"dune",x:ue,z:-Q,s:oe})}for(let q=0;q<13;q++){let Q=L()*Bt,X=M*Bt+Q,x=1.6+L()*L()*5,oe=L()<.5?-1:1,ue=oe*(Qn+3.6+x*1.3+L()*34);if(Math.abs((X%mn+mn)%mn-ar)<14+x*1.3||Math.abs(ue)-Math.abs(Hs(X))*x<Qn+x*1.3)continue;let xe=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(L()*4)];R.push({m:Uo(M*20+q,xe,.15/x),x:vn(X)+ue,z:-Q,s:x,r:L()*6})}for(let q=0;q<5;q++){let Q=(q+.2+L()*.6)*Bt/5,X=M*Bt+Q,x=.7+L()*.9,oe=(L()-.5)*2*(q%2?9:3.6);fv(X,oe)||(F.push({m:Uo(M*9+q+700,d,.06/x,y),x:vn(X)+oe,z:-Q,s:x,r:L()*6,y:.012}),g.push({s:X,o:oe,r:x}))}for(let q=0;q<6;q++)I(V(["gum1","gum2","gum3"]),q%2?1:-1,12,52,.85,1.2);for(let q=0;q<13;q++)I("spinifex",O(),11,34,.8,1.45,3);for(let q=0;q<4;q++)I(V(["rock1","rock2"]),q%2?1:-1,12.8,28,.7,1.7);I("mound",O(),13,26,.9,1.3);for(let q=0;q<26;q++){let Q=p()*Bt,X=M*Bt+Q,x=O(),oe=x*(Qn+.5+p()*p()*6.5),ue=.12+p()*.24,xe=p()<.5?[205,98,62]:[240,188,138];Math.abs(X-ar)<13||E.push({n:"crumb",c:xe,x:vn(X)+oe,y:ue*.25,z:-Q,s:ue,r:p()*6,room:0})}let B=new Pt,K=["","Far"].map(q=>{let Q=new Pt,X=new St(Xt(Ui([{m:Th(M,q?24:60)},...R,...M===Math.floor(ar/Bt)?hE():[]])),s.floor);if(X.renderOrder=-7,q||i.press(X.geometry,M),Q.add(X,new St(Xt(Ui(E.filter(x=>x.n).map(({n:x,c:oe,...ue})=>{let xe=e[x+q];return{...ue,m:oe?{...xe,col:xe.col.map((te,Ve)=>(Ve&3)===3?te:oe[Ve&3])}:xe}}))),s.stuff)),P.length){let x=new St(Xt(Ui(P.map(oe=>({...oe,m:e["dune"+q]})))),s.dunes);x.renderOrder=-1,Q.add(x)}return B.add(Q),Q}),z=new St(Mg(D,a),s.shade);if(z.renderOrder=-4,B.add(z),M===Math.floor(ar/Bt)&&(m=new St(Xt(uE()),s.foam),m.frustumCulled=!1,B.add(m)),M===Math.floor(ar/Bt))for(let q of[!1,!0]){let Q=new St(Xt(cE(q)),q?o:s.ground);Q.renderOrder=q?-5:-6,B.add(Q)}let k=new St(Xt(Ui(F)),l);k.renderOrder=-5,k.visible=!1,B.add(k),r.add(B),u.push({g:B,detail:K,pool:k})}let _=Ki(5),T=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([M,p,E])=>T.push({m:e["hill"+p],x:Math.sin(M)*265,z:-Math.cos(M)*265,y:5,s:E,r:-M}));let h=new Pt;for(let M of T){let p=new St(Xt(Ui([M])),s.back);p.renderOrder=-9,h.add(p)}let f=[];for(let M=0;M<11;M++){let p=M/11*6.283+_()*.3-.2,E=(M%3?30:48)+_()*20;f.push({m:e[M%2?"cloud1":"cloud2"],x:Math.sin(p)*270,y:E,z:-Math.cos(p)*270,s:1.5+_()*1,r:-p})}let v=new St(Xt(Ui(f)),Mt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));v.frustumCulled=!1;let b=Ul(wg,s.ground),w=!1,A=!1;return v.renderOrder=-9,r.add(h,v,b),{root:r,ground:s.ground,clouds:v.material,pools:g,under:i,foggy(M){A=M,h.visible=v.visible=!M},rainy(M){for(let p of u)p.pool.visible=w||M},update(M,p,E,D=!1,R=!1){let P=D?380:130,F=D?-240:-Bt-40,L=D?-360:-Bt-18;for(let O=0;O<u.length;O++){let V=R?M-(O+1)*Bt:O*Bt-M;V-=Math.floor((V+P)/mn)*mn;let B=u[O],K=V>62||V<F;B.g.position.z=R?V+Bt-M:-(M+V),B.g.visible=w||(A?V<Ya+8&&V>L:V<300&&V>L),B.detail[0].visible=w||!K,B.detail[1].visible=w||K}let I=m.parent.position.z-p.z;m.visible=w||(D||R?I>-62&&I<220:I>-220&&I<62),h.position.set(p.x*.85,0,p.z),b.position.set(p.x,0,p.z),v.position.copy(h.position),v.rotation.y=E*.002},showAll(M){w=M,M&&(h.visible=v.visible=!0);for(let p of u)p.pool.visible=M;for(let p of u)p.g.traverse(E=>{E.frustumCulled=!M})}}}var xv=[250,244,250,246,244,234,250,245,251,247,249,235,252,243,247,245],yv=[293,289,243,278,291,311,258,272,267,298,284,258,271,293,261,271],vv=[999,999,339,307,295,308,282,370,321,372,299,370,312,274,341,999,195,225,255,285,243,293,339,265,290,263,339,291,300,284,340,302,290,238,340,313,328,259,320,371,297,306,258,371];var{sin:Rh,cos:Ch,abs:lr,min:IC,max:PC,floor:O0,PI:Eg,hypot:_v}=Math;var Sv=Xn("#8cc04c"),pE=[Sv,Xn("#a86d47"),Xn("#93593a"),Xn("#c18a5c")],Mv=[[120,178,66],[160,207,92],[110,168,62],[172,214,104]],kl=[{at:120,side:1},{at:475,side:-1},{at:860,side:1}],fa=[{at:370,dir:1},{at:590,dir:-1},{at:950,dir:1}],jc=(n,e)=>{let t=lr(((n-e)%mn+mn)%mn);return Math.min(t,mn-t)},bv=(n,e)=>jc(n,Ks)<5&&lr(e)<13||jc(n,Nl)<17&&lr(e)<24||jc(n,Za)<14&&e>2&&e<15||jc(n,Sr)<14&&lr(e)<9||fa.some(t=>jc(n,t.at)<5&&lr(e)<19)||kl.some(t=>jc(n,t.at)<7&&lr(e)<14),Mr=(n,e,t)=>{let i=Xn(Zs[e]),s=Xn(t),r=n.col.slice();for(let o=0;o<r.length;o+=4)lr(r[o]-i[0])+lr(r[o+1]-i[1])+lr(r[o+2]-i[2])<24&&(r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2]);return{...n,col:r}},mE="#f37fb4",gE="#a67be2",xE="#5ea9ee",yE=24,vE={bloom:["petal",mE,gE,xE,"#ff9d4d"],tulip:["tulip","#ea4a5e","#ffca3c","#f58cc2","#8f6fe0"],toadstool:["toad","#e2382d","#9b62d2","#f08a3c"],daisy:["petalWhite","#fbf3e8","#ffd9ea"]},wv=(n,e)=>({...n,col:n.col.map((t,i)=>(i&3)===3?t:e[i&3])});function Tg(n,{k:e,under:t,mats:i,models:s,kinds:r,shadows:o,blue:l,items:a,dark:u,pads:g,humps:m=[],wet:d,ground:y,cut:_}){let T=new Pt,h=["","Far","Dot"].map(w=>{let A=w&&"Far",M=new Pt,p=new St(k0(Ui([{m:y(w?24:60)},...typeof g=="function"?g(w):g])),i.floor);if(p.renderOrder=-7,w||t.press(p.geometry,e),M.add(p),m.length){let E=new St(Xt(Ui(m.map(D=>({...D,m:wv(s["dune"+A],Mv[1])})))),i.dunes);E.renderOrder=-1,M.add(E)}return T.add(M),M}),f=[0,1].map(w=>["","Far","Dot"].map(A=>{let M=new St(U0(a.filter(p=>p.n&&-p.z>=Bt/2==!!w).map(({n:p,c:E,v:D,away:R,...P})=>({...P,m:E?wv(s[p+(A&&"Far")],E):r[p+(A||(R?"Far":""))][D]}))),i.stuff);return T.add(M),M})),v=new St(Mg(u,Object.keys(o),o,_),i.shade);v.renderOrder=-4,T.add(v);let b=new St(Xt(Ui(d)),l);return b.renderOrder=-5,b.visible=!1,T.add(b),n.add(T),{g:T,detail:h,halves:f,pool:b}}function Ev(n,e,t){oo(1);let i=Ah(),s=new Pt;n.add(s);let r={ground:Mt({ground:!0,lump:.5}),floor:Mt({ground:!0,tracks:!0,lump:.5}),dunes:Mt({round:!0,lump:.55,freq:.085}),stuff:Mt({lump:.5,freq:.24}),back:Mt({backdrop:!0,lump:.6,freq:.02,haze:.1}),shade:si(t,.6),melt:[0,1,2,3].map(()=>Mt({lump:.5,freq:.24,melt:[0,1,1]}))};r.shade.depthTest=!1,r.dunes.uniforms.uTint=r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=Mt({ground:!0,lump:.4}),l=[],a=[],u=Xn("#3f97cc"),g=Xn("#7cc3e6"),m={};for(let w of["daisy","bloom","tulip","wattle","brush","toadstool","tuft","clover","ladybird","can"])for(let A of["","Far","Dot"]){let M=vE[w];m[w+A]=M?M.slice(1).map(p=>Mr(e[w+A],M[0],p)):[e[w+A]]}for(let w=0;w<mn/Bt;w++){let A=Ki(3100+w*91),M=Ki(900+w*137),p=[],E=[],D=[],R=[],P=[],F=()=>A()<.5?-1:1,L=(O,V,B,K,z,k,q,Q)=>{for(let X=0;X<14;X++){let x=A()*Bt,oe=w*Bt+x,ue=V*(B+(K-B)*Math.pow(A(),1.35)),xe=z+(k-z)*A(),te=vn(oe)+ue,Ve=-x,je=q*xe;if(!(bv(oe,ue)||lr(ue)-lr(Hs(oe))*2<B-.5||p.some(Je=>_v(Je.x-te,Je.z-Ve)<je+Je.room))){p.push({n:O,away:lr(ue)>yE,v:O0(A()*m[O].length),x:te,z:Ve,s:xe,r:Q===void 0?A()*6.28:(A()-.5)*Q+(A()<.3?Eg:0),tint:.95+A()*.08,room:je*.6}),E.push({name:O,x:te,z:Ve,s:xe});return}}};if(w===5){let O=w*Bt+26,V=-23,B=vn(O)+V;p.push({n:"can",v:0,x:B,z:-26,s:1.5,r:.5,tint:1,room:8}),E.push({name:"can",x:B,z:-26,s:1.5})}for(let O of[-1,1])if(M()<.8){let V=M()*Bt,B=w*Bt+V,K=O*(36+M()*22),z=.8+M()*.6,k=vn(B)+K;if(p.some(q=>_v(q.x-k,q.z+V)<18))continue;R.push({x:k,z:-V,s:z,r:(M()-.5)*.9,tint:.97+M()*.06}),p.push({x:k,z:-V,room:10*z})}for(let O=0;O<13;O++){let V=M()*Bt,B=w*Bt+V,K=1.6+M()*M()*5,z=(M()<.5?-1:1)*(Qn+3.6+K*1.3+M()*34);lr(z)-lr(Hs(B))*K<Qn+K*1.3||D.push({m:Uo(w*20+O+400,Mv[O0(M()*4)],.15/K),x:vn(B)+z,z:-V,s:K,r:M()*6})}for(let O=0;O<5;O++){let V=(O+.2+M()*.6)*Bt/5,B=w*Bt+V,K=.7+M()*.9,z=(M()-.5)*2*(O%2?9:3.6);bv(B,z)||(P.push({m:Uo(w*9+O+900,u,.06/K,g),x:vn(B)+z,z:-V,s:K,r:M()*6,y:.012}),a.push({s:B,o:z,r:K}))}let I=["daisy","bloom","tulip","bloom","wattle","daisy","brush","tulip"];for(let O=0;O<14;O++)L(I[(O*3+w)%8],O%2?1:-1,O<9?12:24,O<9?24:56,.88,1.2,O<9?2.9:3.6,1);for(let O=0;O<2;O++)L("toadstool",O%2?1:-1,13.5,30,.6,1.25,3);for(let O=0;O<8;O++)L("tuft",F(),12.2,38,.8,1.4,1.5);for(let O=0;O<5;O++)L("clover",F(),11.5,24,.75,1.25,1.4,1.4);w%2&&L("ladybird",F(),12,15.5,1.1,1.5,1.4);for(let O=0;O<16;O++){let V=A()*Bt,B=w*Bt+V,K=F()*(Qn+.5+A()*A()*5.5),z=.14+A()*.26;p.push({n:"crumb",c:[[214,200,184],[186,170,160],[236,222,200]][O0(A()*3)],x:vn(B)+K,y:z*.25,z:-V,s:z,r:A()*6,room:0})}l.push(Tg(s,{k:w,under:i,mats:r,models:e,kinds:m,shadows:yh,blue:o,items:p,dark:E,pads:D,humps:R,wet:P,ground:O=>Th(w,O,pE,!1)}))}oo(0);let d=Ki(8),y=new Pt,_=18,T=2*Eg,h=(w,A,M)=>{let p=[],E=[],D=[],R=[];for(let L=0;L<=4;L++){let I=w+(A-w)*L/4;[[M-2,.2],[M-1.4,0],[M+1.4,0],[M+2,-.6]].forEach(([O,V],B)=>{if(p.push(Rh(I)*268,O,-Ch(I)*268),E.push(-Rh(I)*120,-V*127,Ch(I)*120,90),D.push(248,239,225,B?235:190),L&&B){let K=L*4+B,z=K-4;R.push(z-1,K-1,z,z,K-1,K)}})}return{n:p.length/3,pos:new Float32Array(p),nrm:new Int8Array(E),col:new Uint8Array(D),idx:new Uint16Array(R)}};for(let w=0;w<_;w++){let A=T/_,M=-A/2,p=A/2,E=[{m:h(M,p,13)},{m:h(M,p,27)}];for(let R=0;R<6;R++){let P=M+(R+.5)/6*(p-M);E.push({m:e.picket,x:Rh(P)*266,z:-Ch(P)*266,y:-4+d()*1.2,s:1.95+d()*.1,r:-P+(d()-.5)*.06})}for(let R=0;R<2;R++){let P=M+(R+.5)/2*(p-M),F=238+R%2*11,L=1.85+d()*.45;E.push({m:e.hedge,x:Rh(P)*F,z:-Ch(P)*F,y:1+d()*2,s:L,r:-P+(d()<.5?Eg:0)+(d()-.5)*.12,tint:.92+d()*.1})}let D=new St(Xt(Ui(E)),r.back);D.renderOrder=-9,D.rotation.y=-(w+.5)*A,y.add(D)}let f=[];for(let w=0;w<11;w++){let A=w/11*6.283+d()*.3,M=(w%3?36:54)+d()*20;f.push({m:e[w%2?"cloud1":"cloud2"],x:Rh(A)*275,y:M,z:-Ch(A)*275,s:1.5+d()*1,r:-A})}let v=new St(Xt(Ui(f)),Mt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.12}));v.frustumCulled=!1,v.renderOrder=-8.9;let b=Ul(Sv,r.ground);return s.add(y,v,b),Ih({root:s,under:i,mats:r,chunks:l,pools:a,back:y,clouds:v,plain:b,seen:xv})}function Ih({root:n,under:e,mats:t,chunks:i,pools:s,back:r,clouds:o,plain:l,at:a=null,aside:u=null,sky:g=null,snug:m=!1,height:d=M=>M.y,bands:[y,_,T,h]=[30,32,78,81],lod:[f,v,b]=[330,-240,-370],seen:w=[],low:A=6}){let M=!1,p=!1,E=!1,D=!1,R={lo:0,hi:0,z:0,sides:[[0,0,0],[0,0,0]]},P=[y,_],F=[T,h],L=t.melt;L[0].uniforms.uMelt.value.set(y,_,1),L[1].uniforms.uMelt.value.set(y,_,0),L[2].uniforms.uMelt.value.set(T,h,1),L[3].uniforms.uMelt.value.set(T,h,0);for(let I of i)I.halves.forEach(O=>{O[0].material=[t.stuff,L[0]],O[1].material=[t.stuff,L[1],L[2]],O[2].material=[t.dots||t.stuff,L[3]]}),I.strips=I.detail.map(O=>O.children.filter(V=>V.geometry.marks));return{chunks:i,root:n,ground:t.ground,clouds:o.material,pools:s,under:e,foggy(I){p=I,r.visible=o.visible=!I,g&&I&&(g.visible=!1)},rainy(I){for(let O of i)O.pool.visible=M||I;g&&(g.visible=M||!I)},update(I,O,V,B=!1,K=!1){E=B||K||d(O)>A;let z=B?380:130,k=B?v:-Bt-40,q=B?b:-Bt-18;for(let Q=0;Q<i.length;Q++){let X=i[Q],x=K?I-(Q+1)*Bt:Q*Bt-I;x-=O0((x+z)/mn)*mn,a&&(x=a(X,I,K,x));let oe=x>140||x<k-60?2:x>50||x<k?1:0;X.g.position.z=K?x+Bt-I:-(I+x),X.g.visible=M||(p?x<Ya+8&&x>q:x<f&&x>q),X.detail.forEach((ue,xe)=>{ue.visible=M||xe===oe})}r.position.set(O.x*.85,0,O.z),l.visible=M||!m||O.y>12,l.position.x=O.x,l.position.z=O.z,o.position.copy(r.position),o.rotation.y=V*.002,g&&g.position.copy(r.position)},focus(I,O){if(M||!n.visible)return;if(uv(I,f+40,R),O){R.lo=-1e6,R.hi=1e6;for(let B of R.sides)B.fill(0)}let V=p?Ya+20:1e9;for(let B=0;B<i.length;B++){let K=i[B];if(!K.g.visible)continue;let z=K.g.position.z;K.strips.forEach((k,q)=>{if(K.detail[q].visible)for(let Q of k)hv(Q,z,R)}),K.halves.forEach((k,q)=>{let Q=z-Bt*((q&1)+.5)/2<R.z,X=!!u&&u(K,q);X?k[0].visible=!1:F0(k[0],z,R,Q,0,_,null,P),F0(k[1],z,R,Q,X?0:y,h,X?null:P,F),Q&&!E&&!D&&!O&&R.z-(z-(q&1)*Bt/2)>(w[B*2+(q&1)]??1e9)?k[2].visible=!1:F0(k[2],z,R,Q,T,V,F,null)})}},beyond(I){D=I},showAll(I){if(M=I,I)for(let O of i){for(let V of O.halves)for(let B of V){let K=B.geometry;K.groups.length=0,(O===i[0]?B.material:[0]).forEach((z,k)=>K.addGroup(0,1e9,k)),B.visible=!0}for(let V of O.strips)for(let B of V)B.geometry.setDrawRange(0,1/0)}I&&(r.visible=o.visible=!0),g&&I&&(g.visible=!0);for(let O of i)O.pool.visible=I;for(let O of[...i.map(V=>V.g),r])O.traverse(V=>{V.frustumCulled=!I})}}}var{sin:js,cos:Fl,abs:da,max:_E,floor:z0,PI:Tv,hypot:Av}=Math,bE=Xn("#4d8a5c"),wE=[bE,Xn("#b0705f"),Xn("#965a50"),Xn("#c98b74")],SE=["#6cab61","#7cb863","#5c9d5d","#8ac26b","#66a874"].map(Xn),ME=[75,62,52,44,37,31,25,20,15,10.5],Ol=[{at:120,dir:1},{at:370,dir:-1},{at:590,dir:1},{at:880,dir:-1}],Lh=[{at:205},{at:685}],zl=[{at:450,side:1},{at:812,side:-1},{at:985,side:1}],Rg=13.8,Cg=[84,104,146,228,318,408,432],Ph=(n,e)=>{let t=da(((n-e)%mn+mn)%mn);return Math.min(t,mn-t)},EE=Sr+Rg+3,Ag=(n,e)=>Ph(n,Ks)<6&&da(e)<14||Ph(n,Za)<14&&e>2&&e<15||Ph(n,EE)<25&&da(e)<14||Ol.some(t=>Ph(n,t.at)<6&&da(e)<20)||zl.some(t=>Ph(n,t.at)<7&&e*t.side>0&&da(e)<26),TE={hibiscus:["hib","#ff7fbe","#a77bf2","#62aef8","#ff7fbe"]};function AE(n,e,t,i){let s=Ki(n*6151+7),r=[2,3].map(_=>[_,s()*6.283,.05]),o=t>9?[[1,-.02,1.5],[.93,.8,.7]]:[[1,.1,.9]],l=[],a=[],u=[],g=[],m=e.map(_=>_*.86);o.forEach(([_,T,h],f)=>{for(let v=0;v<=t;v++){let b=v/t*Tv*2,w=_*(1+.05*Fl(6*b)+r.reduce((M,[p,E,D])=>M+D*js(p*b+E),0)),A=Av(1,h);if(l.push(Fl(b)*w,T*i,js(b)*w*.87),a.push(Fl(b)*h/A*127,127/A,js(b)*h/A*127,127),u.push(...f||t<10?e:m,f||t<10?255:170),f&&v<t){let M=f*(t+1)+v,p=M-t-1;g.push(p,M,p+1,p+1,M,M+1)}}});let d=l.length/3,y=(o.length-1)*(t+1);l.push(0,i*1.25,0),a.push(0,127,0,127),u.push(...e,255);for(let _=0;_<t;_++)g.push(y+_,d,y+_+1);return{n:d+1,pos:new Float32Array(l),nrm:new Int8Array(a),col:new Uint8Array(u),idx:new Uint16Array(g)}}function Rv(n,e,t){oo(2);let i=Ah(),s=new Pt;n.add(s);let r={ground:Mt({ground:!0,lump:.5}),floor:Mt({ground:!0,tracks:!0,lump:.5}),dunes:Mt({round:!0,lump:.55,freq:.085}),stuff:Mt({lump:.5,freq:.24}),shade:si(t,.6),melt:[0,1,2,3].map(()=>Mt({lump:.5,freq:.24,melt:[0,1,1]}))};r.shade.depthTest=!1,r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=Mt({ground:!0,lump:.4}),l=[],a=[],u=Xn("#3f7fcc"),g=Xn("#86a8ea"),m={};for(let b of["fig","fanpalm","treefern","bigleaf","fern","hibiscus","scute","thicket","garland","banana"])for(let w of["","Far","Dot"]){let A=TE[b];m[b+w]=A?A.slice(1).map(M=>Mr(e[b+w],A[0],M)):[e[b+w]]}for(let b of["","Far","Dot"])m["garland"+b]=m["garland"+b].map(w=>{let A=w.nrm.slice();for(let M=3;M<A.length;M+=4)A[M]=-_E(1,A[M]);return{...w,nrm:A}});for(let b=0;b<mn/Bt;b++){let w=Ki(5200+b*97),A=Ki(1700+b*149),M=[],p=[],E=[],D=()=>w()<.5?-1:1,R=(O,V,B,K,z,k,q,Q)=>{for(let X=0;X<14;X++){let x=w()*Bt,oe=b*Bt+x,ue=V*(B+(K-B)*Math.pow(w(),1.3)),xe=z+(k-z)*w(),te=vn(oe)+ue,Ve=-x,je=q*xe;if(!(Ag(oe,ue)||da(ue)-da(Hs(oe))*2<B-.5||M.some(Je=>Av(Je.x-te,Je.z-Ve)<je+Je.room))){M.push({n:O,away:da(ue)>24,v:z0(w()*m[O].length),x:te,z:Ve,s:xe,r:Q===void 0?w()*6.28:(w()-.5)*Q,tint:.95+w()*.08,room:je*.6}),da(ue)<22&&p.push({name:O,x:te,z:Ve,s:xe});return}}};for(let O of[-1,1])for(let V=0;V<12;V++){let B=(V+.5+(O>0?.25:-.1))*5,K=b*Bt+B,z=O*(11.6+.25*js(V*2.1+b)),k=.98+.26*js(V*1.9+b*2+O);Ag(K,z)||(M.push({n:"scute",v:0,x:vn(K)+z,z:-B,s:k,r:-Math.atan(Hs(K))+.1*js(V*3.3),tint:.96+.06*js(V*2.7),room:.7}),p.push({name:"scute",x:vn(K)+z,z:-B,s:k}))}let P=O=>{let V=[],B=O==="Dot"?2:O?3:5,K=O==="Dot"?5:O?6:10;for(let z=0;z<18;z++)for(let k of[-1,1])for(let q=0;q<B;q++){let Q=Ki(b*5e3+z*40+q*2+(k>0?1:0)+3),X=(z+.25+q%2*.5)*Bt/18,x=b*Bt+X,oe=1.72+.2*Q(),ue=k*(7.5+q*3.15+.2*Q());V.push({m:AE(z*31+q*7+b,SE[z0(Q()*5)],K,.17/oe),x:vn(x)+ue,z:-X,s:oe,r:(Q()-.5)*.3})}return V};for(let O=0;O<5;O++){let V=(O+.2+A()*.6)*Bt/5,B=b*Bt+V,K=.7+A()*.9,z=(A()-.5)*2*3.6;Ag(B,z)||(E.push({m:Uo(b*9+O+1100,u,.06/K,g),x:vn(B)+z,z:-V,s:K,r:A()*6,y:.012}),a.push({s:B,o:z,r:K}))}let F=(O,V,B,K,z,k=0,q=!0)=>{let Q=vn(V)+B,X=-(V-b*Bt);M.push({n:O,away:!1,v:0,x:Q,z:X,s:K,r:z-Math.atan(Hs(V)),tint:.95+w()*.08,room:k}),q&&p.push({name:O,x:Q,z:X,s:K})},L=Cg.filter(O=>z0(O/Bt)===b);for(let O of L){F("garland",O,0,1,0,0,!1);for(let V of[-1,1])F("fig",O,V*(15.4+.4*js(O)),1.12+.08*js(O*V),V+O,2.6)}for(let O of[-1,1])for(let V=0;V<7;V++){let B=b*Bt+(V+.5)*Bt/7;F("thicket",B,O*(21.8+.9*js(V*2.4+b+O)),1.04+.16*js(V*1.7+b*3+O),-O*Tv/2+.12*js(V*3.1),0)}let I=["fig","fanpalm","treefern","banana","fanpalm","treefern","banana"];for(let O=0;O<12-L.length*2;O++)R(I[(O*2+b)%7],O%2?1:-1,13.9,18.2,.95,1.25,2.3,1.2);for(let O=0;O<4;O++)R(["fig","fanpalm","fig"][O%3],O%2?1:-1,25,33,1.1,1.4,2.6,1.2);for(let O=0;O<6;O++)R("bigleaf",O%2?1:-1,13.2,18.6,.9,1.35,1.5,1);for(let O=0;O<4;O++)R("hibiscus",O%2?1:-1,13.2,17,.8,1.15,1.5,.9);for(let O=0;O<8;O++)R("fern",D(),13,18.5,.8,1.35,1.1);for(let O=0;O<14;O++){let V=w()*Bt,B=b*Bt+V,K=D()*(Qn+.4+w()*w()*4.5),z=.14+w()*.22;M.push({n:"crumb",c:[[214,176,200],[170,140,180],[232,205,214]][z0(w()*3)],x:vn(B)+K,y:z*.25,z:-V,s:z,r:w()*6,room:0})}l.push(Tg(s,{k:b,under:i,mats:r,models:e,kinds:m,shadows:Il,blue:o,items:M,dark:p,pads:P,wet:E,cut:4,ground:O=>Th(b,O,wE,!1,ME)}))}oo(0);let d=Ki(15),y=new Pt,_=[],T=[];for(let b=0;b<9;b++){let w=b/9*6.283+d()*.3,A=(b%3?34:56)+d()*18;_.push({m:e[b%2?"cloud1":"cloud2"],x:js(w)*285,y:A,z:-Fl(w)*285,s:1.2+d()*.8,r:-w,tint:1})}for(let b of _)b.m={...b.m,col:b.m.col.map((w,A)=>w*[.93,.7,.9,1][A&3])};for(let b=0;b<64;b++){let w=b*2.39996,A=.055+.62*Math.pow(d(),1.5),M=330;T.push({m:e.star,x:js(w)*Fl(A)*M,y:js(A)*M,z:-Fl(w)*Fl(A)*M,s:1.5+d()*1.7,r:-w})}let h=new St(Xt(Ui(_)),Mt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));h.frustumCulled=!1,h.renderOrder=-8.9;let f=new St(Xt(Ui(T)),Mt({backdrop:!0,up:!0,round:!0,lump:.4,freq:.3,haze:0,glow:.42}));f.frustumCulled=!1,f.renderOrder=-9.6;let v=Ul(Xn("#3f7d63"),r.ground);return v.position.y=-2.4,s.add(y,h,f,v),Ih({root:s,under:i,mats:r,chunks:l,pools:a,back:y,clouds:h,plain:v,sky:f,snug:!0,bands:[21,23,54,57],seen:yv,low:8.4,lod:[262,-70,-262]})}var{sin:ko,cos:Qc,abs:hs,min:V0,max:Fh,floor:Er,ceil:Pg,PI:RE,hypot:Nh}=Math,pa=2*RE,Uh=(n,e,t)=>n+(e-n)*t,ao=44,vs=122,Hl=232,Hi={at:570,lane:1},Vl=[{at:412,lane:1},{at:846,lane:1}],Ka=[{at:465,lane:-1},{at:825,lane:-1}],Ng=[{at:555,lane:-1},{at:655,lane:1}],eu=[{at:76},{at:735,lane:-1},{at:748,lane:1}],Iv=[{at:172},{at:512,lane:-1},{at:690,lane:-1},{at:482,lane:1},{at:800,lane:1},{at:1042}],Pv=[{at:205},{at:345,lane:-1},{at:600,lane:-1},{at:775,lane:-1},{at:345,lane:1},{at:610,lane:1},{at:1076}],Ug=[],ma=300,tu=698,ja={from:886,to:1030,off:7.6},Lv=[375,645],G0=Xn("#83b84a"),CE=[G0,Xn("#b3835a"),Xn("#9a6c48"),Xn("#c99c6e")],Lg=["#83b84a","#9cc957","#74a944","#adcf62","#8fbf4e"].map(Xn),Cv=[112,96,80,66,54,44,35,27,20,14,8.5],kh=Qn+.16,B0=7,Bl=Sg(CE),Dg=n=>{if(n<=Bl[0][0]||n>=Bl[Bl.length-1][0])return[0,0,G0,0];let e=1;for(;Bl[e][0]<n;)e++;let t=Bl[e-1],i=Bl[e],s=(n-t[0])/(i[0]-t[0]);return[Uh(t[1],i[1],s),Uh(t[2],i[2],s),t[3].map((r,o)=>Uh(r,i[3][o],s)),Uh(t[5]||0,i[5]||0,s)]},IE=(n,e)=>{let t=.5+.3*ko(n*pa/480*9+e*.055)+.26*ko(n*pa/480*23-e*.09+1)+.14*ko(e*.21+n*pa/480*5),i=Fh(0,V0(3.999,t*4)),s=Er(i);return Lg[s].map((r,o)=>Uh(r,Lg[s+1][o],i-s))};function PE(n,e){let i=[],s=[],r=[],[o,l,a]=[1,2,4].map(m=>Array.from({length:40/m},()=>[]));for(let m of e?[-1,1]:[0]){let d=[...m<=0?Cv.map(h=>({out:-h})):[],...m>0?Array.from({length:B0},(h,f)=>({f:1-f/B0})):[],...Bl.map(h=>({p:h})),...m<0?Array.from({length:B0},(h,f)=>({f:(f+1)/B0})):[],...m>=0?Cv.slice().reverse().map(h=>({out:h})):[]],y=d.length,_=i.length/3;for(let h=0;h<=40;h++){let f=n+h/40*Bt,v=e?qn(f):0,b=ai(f),w=ai(f+.5);for(let A of d){let M,p=0,E=0,D=null,R=0;if(A.out)M=m*v+A.out;else if(A.p){let[B,,,,K]=A.p,z=B+(K?Kc(f,K):0);M=m*v+z,[,p,E,D,,R=0]=A.p,m&&M*m<0&&(M=0,[p,E,D,R]=Dg(-m*v))}else{let B=V0(kh+A.f*Fh(0,v-kh),v);M=m*(v-B),v<=kh&&([p,E,D,R]=Dg(-m*v))}let P=Vr(f,M),F=b+M,L=(Vr(f,M+.5)-P)*2,I=(Vr(f+.5,F-w)-P)*2,O=E+L,V=Nh(O,1,I);(!D||D===G0)&&(D=IE(f,M)),i.push(F,P+p,-(f-n)),s.push(-O/V*127,127/V,I/V*127,127-32*R),r.push(D[0],D[1],D[2],255)}}let T=(h,f)=>{for(let v=40-f;v>=0;v-=f)for(let b=0;b<y-1;b++){let w=_+v*y+b,A=w+f*y;h[40/f-1-v/f].push(w,w+1,A,A,w+1,A+1)}};T(o,1),T(l,2),T(a,4)}let u=Xt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o.flat())}),g=m=>{let d=new Ni;for(let y of["position","nrm","col"])d.setAttribute(y,u.attributes[y]);return d.setIndex(new oi(new Uint16Array(m.flat()),1)),d.boundingSphere=u.boundingSphere,d};return[u,g(l),g(a)].map((m,d)=>{let y=[o,l,a][d],_=y.length,T=Bt/_,h=new Uint32Array(_+1);return y.forEach((f,v)=>{h[v+1]=h[v]+f.length}),m.marks={z0:Float32Array.from({length:_},(f,v)=>-(_-v)*T),z1:Float32Array.from({length:_},(f,v)=>-(_-v-1)*T),at:h},m})}var Ig=({m:n,x:e,z:t,s:i=1,r:s=0,tint:r},o)=>{let l=Qc(s)*i,a=ko(s)*i,u=new Float32Array(n.n*3),g=n.nrm.slice(),m=Qc(s),d=ko(s);for(let y=0;y<n.n;y++){let _=n.pos[y*3],T=n.pos[y*3+2],h=_*l+T*a+e,f=T*l-_*a+t,v=o-f;u[y*3]=h,u[y*3+1]=n.pos[y*3+1]*i+Vr(v,h-ai(v)),u[y*3+2]=f;let b=n.nrm[y*4],w=n.nrm[y*4+2];g[y*4]=b*m+w*d,g[y*4+2]=w*m-b*d}return{m:{...n,pos:u,nrm:g},tint:r}},Dv=Object.keys(Pl),LE=Pg(Dv.length/4);function DE(n,e){let t=[],i=[],s=[];for(let{name:o,x:l,z:a,s:u}of n){let g=Pl[o]*u,m=Dv.indexOf(o),[d,y,_,T]=vh[o],h=Fh(1,Pg(g*(_-d)/3.6)),f=Fh(1,Pg(g*(T-y)/3.6)),v=t.length/3;for(let b=0;b<=f;b++)for(let w=0;w<=h;w++){let A=d+w/h*(_-d),M=y+b/f*(T-y),p=l+A*g,E=a+M*g,D=e-E;if(t.push(p,.04+Vr(D,p-ai(D)),E),i.push((m%4+(A+1)/2)/4,1-(Er(m/4)+(M+1)/2)/LE),w<h&&b<f){let R=v+b*(h+1)+w,P=R+h+1;s.push(R,P,R+1,R+1,P,P+1)}}}let r=new Ni;return r.setAttribute("position",new oi(new Float32Array(t),3)),r.setAttribute("uv",new oi(new Float32Array(i),2)),r.setIndex(new oi(t.length/3>65535?new Uint32Array(s):new Uint16Array(s),1)),r.computeBoundingSphere(),r}var H0=(n,e,t)=>t-(n.lane||0)*qn(e),W0=(n,e)=>hs(n-ao)<5&&hs(e)<10.5||eu.some(t=>{let i=H0(t,n,e);return hs(n-t.at)<14&&i>2&&i<15.5})||hs(n-vs)<13&&hs(e)<13||hs(n-Hl)<7&&hs(e)<9||Vl.some(t=>hs(n-t.at)<21&&hs(H0(t,n,e))<15)||hs(n-Hi.at)<15&&hs(H0(Hi,n,e))<18||Ka.some(t=>{let i=H0(t,n,e);return hs(n-t.at)<20&&i>-14&&i<7.5})||hs(n-(mn*2+Sr))<15&&hs(e)<11,Dh={posy:["posy","#ff7fb8","#ffd23f","#fff4ea","#a987ee","#ff8f5a","#6fb2f5"],spike:["posy","#8a6fe8","#e85fa6","#5a9df0","#f7f0ff"]};function Nv(n,e,t){oo(3);let i=new Pt;n.add(i);let s={baked:!0,snowy:!0},r={...s,stiff:!0},o={lump:.5,freq:.24,...s},l={ground:Mt({ground:!0,lump:.5,...r}),floor:Mt({ground:!0,tracks:!0,lump:.5,...r}),stuff:Mt({...o,high:!0}),stiff:Mt({...o,stiff:!0}),back:Mt({backdrop:!0,round:!0,lump:.6,freq:.03,haze:.14,...r}),shade:si(t,.6,!0),melt:[0,1,2,3].map(z=>Mt({...o,high:z<3,stiff:z>2,melt:[0,1,1]}))};l.dots=l.stiff,l.floor.uniforms.uTint=l.ground.uniforms.uTint;let a=Mt({ground:!0,lump:.4,...r}),u=[],g=[],m=Xn("#3f97cc"),d=Xn("#7cc3e6"),y={},_=[],T=(z,k)=>e[z+k]||e[z+"Far"]||e[z];for(let z of["posy","spike","sheep","graze","doze","cow","cowGraze","fence","bale","pine","homestead","turbine","gum1","gum2","gum3","rock1","snowman"])for(let k of["","Far","Dot",...Dh[z]?["Low"]:[]]){let q=Dh[z],Q=T(z,k);y[z+k]=q?q.slice(1).map(X=>Mr(Q,q[0],X)):[Q]}let h=["turbine","homestead","rock1","bale","fence"],f=[...Array.from({length:mn/Bt},(z,k)=>({k,base:k*Bt,split:!1})),...Array.from({length:14},(z,k)=>({k:k%8,base:180+k*Bt,split:!0}))];for(let{k:z,base:k,split:q}of f){xt.on=q;let Q=k+(q?7e3:0),X=Ki(5100+Q*13),x=Ki(2300+Q*7),oe=[],ue=[],xe=[],te=[],Ve=[],je=[],Je=q?[-1,1]:[0],zt=(be,le)=>{let c=q?qn(be):0;return V0(hs(le+c),hs(le-c))},wt=(be,le)=>W0(be,le)||!q&&W0(be+mn*2,le),mt=(be,le,c,N,C,j=0,fe=0,de={})=>{let ve=ai(le)+c,_e=-(le-k);return oe.push({n:be,v:fe,x:ve,z:_e,s:N,r:C,tint:.95+X()*.08,room:j,away:zt(le,c)>21,...de}),Pl[be]&&ue.push({name:be,x:ve,z:_e,s:N}),oe[oe.length-1]},It=(be,le,c)=>{for(let N=0;N<12;N++){let C=k+X()*Bt,j=Je[Er(X()*Je.length)],fe=q?qn(C):0,de=be+(le-be)*Math.pow(X(),1.25),ve=j?X()<.42?-j:j:X()<.5?-1:1,_e=j*fe+ve*de;if(zt(C,_e)<be-.1||wt(C,_e))continue;let se=ai(C)+_e,Pe=-(C-k);if(!oe.some(re=>Nh(re.x-se,re.z-Pe)<c+re.room))return{run:C,u:_e,e:zt(C,_e)}}return null};for(let be of Je)for(let le of[-1,1])for(let c=0;c<10;c++){let N=k+(c+.5)*6,C=fe=>ai(fe)+be*(q?qn(fe):0)+le*12.3,j=C(N)-ai(N);zt(N,j)<12||wt(N,j)||oe.push({n:"fence",v:0,x:C(N),z:-(N-k),s:1,r:Math.atan2(1,(C(N+3)-C(N-3))/6),tint:.94+X()*.1,room:1.4,away:!1,drape:!0})}let qe=q?[...k>=300&&k<840?[[-1,27+6*X(),1.15]]:[],[z%2?1:-1,56+6*X(),1.5]]:[[z%2?1:-1,55+7*X(),1.5],...z%3===1?[[z%2?-1:1,60,1.35]]:[]];for(let[be,le,c]of qe){let N=k+12+X()*36,C=be*((q?qn(N):0)+le);if(wt(N,C))continue;let j=-be*.25+(X()-.5)*.5,fe=mt("turbine",N,C,c,j,5*c);fe.away=le>40,_.push({c:u.length,x:fe.x,y:Vr(N,C)+15*c,z:fe.z,s:c,yaw:j,turn:X()*pa,pace:.8+X()*.4})}if(k===600&&q){mt("homestead",622,2,1.5,.4,13);for(let[be,le]of[[606,-6],[602,4],[640,9],[643,-2]])mt("pine",be,le,1+.2*X(),X()*6,2.4)}!q&&z===5&&mt("homestead",k+30,-33,1.4,.5,13);for(let be=0;be<5;be++){let le=It(16,52,3.4);le&&mt("gum"+(1+Er(X()*3)),le.run,le.u,.95+X()*.45,(X()-.5)*1.2,2.4)}if(x()<.7){let be=It(24,46,5);if(be)for(let le=-2;le<=2;le++){let c=be.run+le*4.4,N=be.u+le*1.1;c>k&&c<k+Bt&&zt(c,N)>17&&!wt(c,N)&&mt("pine",c,N,.85+X()*.3,X()*6,1.8)}}for(let be=0;be<4;be++){let le=It(15.5,40,3.2);if(!le)continue;let c=3+Er(X()*4);for(let N=0;N<c;N++){let C=N*2.4+be,j=1.5+.9*N**.7,fe=le.run+j*Qc(C),de=le.u+j*ko(C);fe<k+.5||fe>k+Bt-.5||zt(fe,de)<14||wt(fe,de)||mt(["graze","sheep","graze","doze"][Er(X()*4)],fe,de,.95+X()*.25,X()*pa,.6)}}if(q?z%2===0||z===5:z%3!==2){let be=It(18,34,5);if(be)for(let le=0,c=2+Er(x()*3);le<c;le++){let N=le*2.1+x(),C=le?3.4+x():0,j=be.run+C*Qc(N),fe=be.u+C*ko(N);j<k+2||j>k+Bt-2||zt(j,fe)<15.5||wt(j,fe)||mt(le%2?"cowGraze":"cow",j,fe,1+x()*.15,x()*pa,1.8,0,{away:!0})}}if(x()<.6){let be=It(15.5,30,3);if(be)for(let le=0;le<3;le++)mt("bale",be.run+le*2.3,be.u+.5*ko(le*2),1,.3+le*.2,1.1)}let Le=(be,le,c,N,C,j,fe,de)=>{for(let ve=0;ve<C;ve++){let _e=c+(X()+X()-1)*fe,se=N+(X()+X()-1)*j,Pe=zt(_e,se);_e<k+.3||_e>k+Bt-.3||Pe<9.7||hs(Pe-12.3)<.75||wt(_e,se)||mt(be,_e,se,.62+X()*.5,X()*pa,de,le,{away:Pe>21?2:Pe>14?1:0})}};for(let be of Je)for(let le of[-1,1])for(let c=0;c<(q?3:4);c++){let N=k+(c+.2+.6*X())*Bt/(q?3:4),C=X()<.62?"posy":"spike";Le(C,Er(X()*y[C].length),N,be*(q?qn(N):0)+le*10.6,5,1,5.5,0)}for(let be=0;be<(q?9:7);be++){let le=It(16,46,1.4),c=X()<.7?"posy":"spike";le&&Le(c,Er(X()*y[c].length),le.run,le.u,8,3.6,3.6,0)}for(let be=0;be<2;be++){let le=It(14.5,34,2);le&&mt("rock1",le.run,le.u,1+X(),X()*6,1)}for(let be of Je)for(let le=0;le<12;le++){let c=k+X()*Bt,N=be*(q?qn(c):0)+(X()<.5?-1:1)*(Qn+.5+X()*X()*4),C=.13+X()*.2;zt(c,N)<Qn+.4||oe.push({n:"crumb",c:[[222,204,176],[178,158,134],[240,228,206]][Er(X()*3)],x:ai(c)+N,y:C*.25,z:-(c-k),s:C,r:X()*6,room:0})}if(q?z%3===1:z%4===1){let be=It(10.2,11,1.2)||It(14,17,1.2);if(be){let le=ai(be.run)+be.u,c=q?Math.sign(be.u)||1:0,N=be.u-c*(q?qn(be.run):0);je.push({m:e.snowman,x:le,y:Vr(be.run,be.u),z:-(be.run-k),s:1.05,r:-Math.sign(N)*.5}),oe.push({x:le,z:-(be.run-k),room:2})}}for(let be=0;be<16;be++){let le=k+x()*Bt,c=1.8+x()*x()*5,N=Je[Er(x()*Je.length)],C=N*(q?qn(le):0)+(x()<.5?-1:1)*(11+c+x()*38);if(zt(le,C)<10+c||le-k<c||k+Bt-le<c)continue;let j=Lg[Er(x()*5)],fe={x:ai(le)+C,z:-(le-k),s:c,r:x()*6};[te,Ve].forEach((de,ve)=>de.push(Ig({...fe,m:Uo(Q+be+40,j,.14/c,j,!!ve)},k)))}for(let be of Je)for(let le=0;le<4;le++){let c=k+(le+.2+x()*.6)*Bt/4,N=.7+x()*.8,C=(x()-.5)*6.8,j=be*(q?qn(c):0)+C;wt(c,j)||q&&qn(c)<9||xe.push(Ig({m:Uo(Q+le+900+be*9,m,.06/N,d),x:ai(c)+j,z:-(c-k),s:N,r:x()*6},k))}{let be=Ki(900+Q*3);for(let le=0,c=0;le<90&&c<2;le++){let N=k+5+be()*(Bt-10),C=Je[Er(be()*Je.length)],j=C*(q?qn(N):0)+(C?be()<.25?-C:C:be()<.5?-1:1)*(15.6+be()*3.4),fe=ai(N)+j,de=-(N-k),ve=Math.sign(j-C*(q?qn(N):0));if(!(zt(N,j)<15.4||wt(N,j)||oe.some(_e=>_e.n!=="crumb"&&_e.n!=="fence"&&(Nh(_e.x-fe,_e.z-de)<2.9+_e.room||Nh(_e.x-fe-ve*3.3,_e.z-de+.4)<1.6+_e.room)))){c++;for(let _e of q?[N]:[N,N+mn*2])(q||_e>25&&_e<205||_e>1045&&_e<1100)&&Ug.push({at:_e,u:j,split:q})}}}let Ne=new Pt,rt=PE(k,q).map(be=>{let le=new St(be,l.floor);return le.renderOrder=-7,le}),He=te.length?[te,Ve].map(be=>k0(Ui(be))):null,Ee=({x:be,z:le,y:c=0})=>c+Vr(k-le,be-ai(k-le))-.03,Be=({n:be,c:le,v:c,away:N,room:C,drape:j,...fe},de)=>{let ve=le?{...T(be,de&&"Far"),col:T(be,de&&"Far").col.map((_e,se)=>(se&3)===3?_e:le[se&3])}:y[be+(de||(N?Dh[be]&&N<2?"Low":"Far":""))][c];return j?{...Ig({...fe,m:ve},k),key:fe.z,foot:1e6}:{...fe,m:ve,y:Ee(fe),foot:h.includes(be)?1e6:Ee(fe)-(fe.y||0)+.03}},ee=["","Far","Dot"].map((be,le)=>{let c=new Pt;if(c.add(rt[le]),c.children[0].renderOrder=-7,He){let N=new St(He[le?1:0],l.floor);N.renderOrder=-6.8,c.add(N)}return Ne.add(c),c}),H=be=>be.x<ai(k-be.z),Xe=(q?[0,1,2,3]:[0,1]).map(be=>{let le=oe.filter(c=>c.n&&-c.z>=Bt/2==!!(be&1)&&(!q||H(c)===be<2));return["","Far","Dot"].map(c=>{let N=new St(U0(le.filter((C,j)=>c!=="Dot"||C.n!=="crumb"&&!(Dh[C.n]&&j%2)).map(C=>Be(c==="Dot"&&Dh[C.n]?{...C,s:C.s*1.3}:C,c))),l.stuff);return Ne.add(N),N})}),ct=new St(DE(ue,k),l.shade);ct.renderOrder=-4,Ne.add(ct);let $e=new St(Xt(Ui(xe)),a);$e.renderOrder=-5,$e.visible=!1,Ne.add($e);let ie=je.length?new St(Xt(Ui(je)),l.stiff):null;ie&&(ie.visible=!1,Ne.add(ie)),i.add(Ne),u.push({g:Ne,detail:ee,halves:Xe,pool:$e,snow:ie,run:q?k:void 0,base:k})}oo(0),xt.on=!1;let v=[["rotor",6],["rotorFar",14],["rotorDot",26]].map(([z,k])=>{let q=new Ji(Xt(e[z]),Mt({lump:.5,freq:.24,baked:!0,stiff:!0}),k);return q.frustumCulled=!1,i.add(q),q}),b=new Dn,w=new Dn,A=new Dn,M=new he,p=Ki(27),E=new Pt;for(let z=0;z<11;z++){let k=z/11*pa+p()*.2-.2,q=1.55+p()*.5,Q=new St(Xt(e[z%2?"down1":"down2"]),l.back);Q.position.set(ko(k)*268,-6,-Qc(k)*268),Q.rotation.y=-k,Q.scale.setScalar(q),Q.renderOrder=-9,E.add(Q)}let D=[];for(let z=0;z<12;z++){let k=z/12*pa+p()*.3,q=(z%3?40:62)+p()*22;D.push({m:e[z%2?"cloud1":"cloud2"],x:ko(k)*285,y:q,z:-Qc(k)*285,s:1.4+p()*1.1,r:-k})}let R=new St(Xt(Ui(D)),Mt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.16,stiff:!0}));R.frustumCulled=!1,R.renderOrder=-8.9;let P=Ul(G0,l.ground);i.add(E,R,P);let I=Ih({root:i,under:{at(z,k){let q=0,Q=0,X=z;if(xt.on){X=z+xt.shift,Q=qn(X);let oe=xt.m*Q+k;q=oe<0?-1:1,k=oe-q*Q,Q<kh&&k*q<-Q&&(k=-q*Q)}let x=hs(k);return x>kh+.5?0:Dg(x>3.4?k-Kc(X,k<0?1:2):k)[0]}},mats:l,chunks:u,pools:g,back:E,clouds:R,plain:P,at:(z,k,q,Q)=>{if(!xt.on)return z.run===void 0?Q:999;let X=k+xt.shift,x=oe=>q?X-oe-Bt:oe-X;if(z.run!==void 0)return x(z.run);for(let oe of[-1,0,2,3]){let ue=z.base+oe*mn;if(ue>=180&&ue<1020)continue;let xe=x(ue);if(xe>-150&&xe<345)return xe}return 999},snug:!0,aside:(z,k)=>z.run!==void 0&&k<2!=xt.m<0&&qn(z.run+(k&1?45:15))>9,bands:[21,23,54,57],height:z=>z.y-zs(z.x,z.z),seen:vv,lod:[318,-70,-330]}),O=0,V=.7,B=!1,K=!1;return{...I,windy(z){V=.7+2.1*z},snowy(z){B=z;for(let k of u)k.snow&&(k.snow.visible=K||z)},update(z,k,q,Q,X){I.update(z,k,q,Q,X);let x=[0,0,0],oe=V0(.1,Fh(0,q-O));O=q;for(let ue of u)if(ue.g.visible){let xe=hs(ue.g.position.z-Bt/2+z);for(let te of ue.detail)te.children[0].renderOrder=-7-xe*4e-4,te.children[1]&&te.children[1].renderOrder<-6&&(te.children[1].renderOrder=-6.8-xe*4e-4)}for(let ue of _){ue.turn-=oe*V*ue.pace;let xe=u[ue.c];if(!xe.g.visible)continue;let te=ue.z+xe.g.position.z,Ve=Nh(ue.x-k.x,te-k.z),je=Ve>130?2:Ve>50?1:0,Je=v[je];x[je]>=[6,14,26][je]||(b.makeTranslation(ue.x,ue.y,te).multiply(w.makeRotationY(ue.yaw)).multiply(A.makeRotationZ(ue.turn)).scale(M.setScalar(ue.s)),b.multiply(A.makeTranslation(0,0,2.6)),Je.setMatrixAt(x[je]++,b))}v.forEach((ue,xe)=>{ue.count=K?1:x[xe],ue.instanceMatrix.needsUpdate=!0})},showAll(z){K=z,I.showAll(z);for(let k of v)k.count=1,k.visible=!0;for(let k of u)k.snow&&(k.snow.visible=z||B)}}}var{PI:lo}=Math,co=(n,e,t,i,s=1,r="wheelRoad",o)=>[[-n,e,i,s,r,1,o],[n,e,i,s,r,1,o],[-n,t,i,s,r,0,o],[n,t,i,s,r,0,o]],uo=[{id:"ute",name:"The ute",cut:0,engine:"ute",voice:"toot"},{id:"wagon",name:"A four-wheel drive",coat:["wagonBody"],like:"teal",mate:[-.34,2.36,.95],driver:[.44,.72,-.42],small:.8,dim:!0,wheels:co(.92,-1.62,1.42,.52,1,"wheel"),cut:.02,shade:5.4,tall:.55,engine:"ute",voice:"toot",perch:[0,null,-2.1],toys:{surf:[.46,2.73,.45],duck:[0,null,-1.95],teddy:[0,1.12,-2.94],horns:[0,1.52,-2.86],cat:[-.14,null,-.46,{turn:lo/2,size:.85,level:!0,sink:.05}],sunnies:[0,1.74,-1.3,{tip:.12}],dog:[-.4,null,1.72],flag:[-.84,2.48,-.9],pinwheel:[.84,2.48,-.58],balloons:[-.84,2.48,2.08],rockets:[1.3,1.15,0],flowers:{y:1.3,side:[-.72,-.05,.62,1.3,1.98],back:[[.44,1.3],[.74,1.3],[-.74,1.3]],size:.85}}},{id:"taxi",name:"A taxi",coat:["taxiBody"],like:"yellow",mate:[-.4,1.3,.78],driver:[.42,.42,-.02],small:.8,dim:!0,wheels:co(.88,-1.62,1.52,.46),cut:.28,shade:5,tall:0,engine:"car",voice:"beep",perch:[0,null,-1.9],toys:{surf:[.6,2.16,.55,{tip:.2}],duck:[-.46,null,-1.78],teddy:[0,.98,-2.7],horns:[0,1.1,-2.44],cat:[.52,null,-1.62],sunnies:[0,1.55,-.98,{tip:.15}],dog:[.3,null,2.28],flag:[-.78,1.93,-.18],pinwheel:[.88,1.06,2.56],balloons:[-.88,1.06,2.36],rockets:[1.28,.74,-.04],flowers:{y:1,side:[-.74,-.08,.58],top:[[-.55,2.44],[-.1,2.62],[.62,2.62]],size:.8}}},{id:"limo",name:"A limousine",zoom:1.08,coat:["limoBody"],like:"white",mate:[-.36,1.3,1.45],driver:[.42,.42,-.92],small:.8,dim:!0,wheels:co(.88,-2.52,2.42,.46),cut:.3,shade:6.2,tall:.25,engine:"car",voice:"posh",perch:[0,null,-2.6],toys:{surf:[.44,.85,{}],duck:[0,null,-2.72],teddy:[0,.98,-3.58],horns:[0,1.12,-3.34],cat:[-.36,null,-.42],sunnies:[0,1.55,-1.88,{tip:.15}],dog:[.42,null,3.04],flag:[-.78,1.93,-1.08],pinwheel:[.78,1.93,-1.08],balloons:[-.88,1.06,3.22],rockets:[1.28,.74,-.05],flowers:{y:.98,side:[-1.5,-.75,0,.75,1.5],top:[[-.55,3.3],[-.1,3.32],[.35,3.3]],size:.8}}},{id:"bus",name:"A school bus",zoom:1.1,coat:["busBlue"],like:"blue",mate:[-.3,2.5,.55],driver:[.5,.98,-1.95],small:.8,dim:!0,wheels:co(.9,-1.85,1.85,.5),cut:.1,shade:6,tall:.75,engine:"bus",voice:"bus",perch:[0,null,-1.9],toys:{surf:[.46,.4,{}],duck:[.36,null,-2.18],teddy:[0,.78,-3.18],horns:[0,2.5,-2.9],cat:[-.46,null,-1.36],sunnies:[0,1.8,-3.12,{size:1.05}],dog:[.4,null,2.42],flag:[-.92,2.54,-.95],pinwheel:[.92,2.54,-.6],balloons:[-.92,2.54,1.9],rockets:[1.36,.92,0],flowers:{y:1.06,side:[-.9,-.3,.3,.9,2.76],back:[[.02,1.14],[.44,1.14]],size:.9}}},{id:"van",name:"A post van",coat:["vanRed"],like:"red",mate:[-.38,1.46,.92],driver:[.42,.62,-.42],small:.8,dim:!0,wheels:co(.84,-1.42,1.38,.44),cut:.24,shade:5,tall:.2,engine:"van",voice:"ding",perch:[0,null,-1.75],toys:{surf:[.52,1.62,2.32,{tip:lo/2-.04,size:.82}],duck:[.34,null,-.44,{size:.8}],teddy:[0,.86,-2.3,{size:.85}],horns:[0,1.1,-2.1,{size:.8}],cat:[-.36,null,-.3,{size:.85}],sunnies:[0,1.74,-1.2,{size:.9}],dog:[-.4,null,1.76,{size:.8}],flag:[-.8,2.24,.24],pinwheel:[.8,2.24,.66],balloons:[-.84,2.2,1.7],rockets:[1.28,.86,-.1],flowers:{y:.92,side:[-.7,-.16,.38],back:[[-.4,1.1],[.36,1.1]],size:.8}}},{id:"fire",name:"A fire engine",zoom:1.12,coat:["engineRed"],like:"red",mate:[-.42,2.04,.62],driver:[.5,.98,-1.98],small:.8,dim:!0,wheels:co(.92,-1.9,1.75,.54,1.1),cut:-.92,shade:6,tall:.75,engine:"truck",voice:"siren",perch:[0,null,-1.5],toys:{surf:[0,-1.42,{turn:lo/2,size:.9}],duck:[0,null,-2.4,{size:.8}],teddy:[0,.72,-3.12],horns:[0,2.44,-2.76],cat:[-.42,null,1.86],sunnies:[0,1.8,-3.06,{size:1}],dog:[-.42,null,2.4,{size:.9}],flag:[-.98,2.4,-.4],pinwheel:[.98,2.4,-.4],balloons:[-.98,2.4,2.6],rockets:[1.28,1.86,.9],flowers:{y:1.36,wave:0,side:[-1.16,.94,1.38,1.82],back:[[-.62,.86],[.02,.86]],size:.85}}},{id:"ambo",name:"An ambulance",zoom:1.06,coat:["amboWhite"],like:"white",mate:[-.38,1.64,1.05],driver:[.42,.74,-.72],small:.8,dim:!0,wheels:co(.9,-1.72,1.66,.48),cut:.16,shade:5.6,tall:.4,engine:"car",voice:"yelp",perch:[0,null,-2.1],toys:{surf:[.5,.9,{}],duck:[.36,null,-2.06,{size:.8}],teddy:[0,.8,-2.78],horns:[0,1.2,-2.48],cat:[-.36,null,.04,{size:.78}],sunnies:[0,1.88,-1.46,{size:.95}],dog:[-.42,null,2.02,{size:.85}],flag:[-.92,2.46,.26],pinwheel:[.92,2.46,-.3],balloons:[-.92,2.46,2.1],rockets:[1.36,.92,-.1],flowers:{y:1,side:[-.86,-.28,.3,.88],back:[[-.5,1.48],[0,1.48],[.5,1.48]],size:.8}}},{id:"police",name:"A police car",coat:["policeWhite"],like:"white",mate:[-.4,1.3,.78],driver:[.42,.42,-.02],small:.8,dim:!0,wheels:co(.88,-1.62,1.52,.46),cut:.28,shade:5.2,tall:0,engine:"car",voice:"whoop",perch:[0,null,-1.9],toys:{surf:[.2,1.92,2.1,{tip:lo/2-.12,size:.85}],duck:[-.46,null,-1.78],teddy:[0,1.06,-2.88,{size:.9}],horns:[0,1.1,-2.44],cat:[.52,null,-1.62],sunnies:[0,1.55,-.9,{tip:.15}],dog:[.42,null,.72,{size:.8}],flag:[-.78,1.93,.02],pinwheel:[.88,1.06,2.4],balloons:[-.88,1.06,2.36],rockets:[1.28,.74,-.04],flowers:{y:1.1,side:[-.7,.86],back:[[-.62,.72],[.62,.72]],size:.8}}},{id:"racer",name:"A racing car",coat:["raceGreen"],like:"green",trim:"raceGold",rows:[-.62,1.98,1.95,.95],mate:[0,1.01,1.28],driver:[0,.4,-.16],small:.8,wheels:[[-1.02,-1.72,.46,1.6,"wheelRoad",1],[1.02,-1.72,.46,1.6,"wheelRoad",1],[-1.02,1.55,.54,2,"wheelRoad",0],[1.02,1.55,.54,2,"wheelRoad",0]],cut:.58,shade:5.2,tall:0,engine:"racer",voice:"vroom",fast:1.95,perch:[0,null,-1.5],toys:{surf:[.6,.1,{size:.8}],duck:[0,null,-1.7,{size:.55}],teddy:[0,.62,-2.62,{size:.7}],horns:[0,.78,-1.98,{size:.55}],cat:[-.62,null,.16,{size:.6}],sunnies:[0,.98,-.92,{size:.5}],dog:[0,null,2.3,{size:.7}],flag:[-.83,1.52,2.2],pinwheel:[.83,1.52,2.2],balloons:[-.83,1.52,2.56],rockets:[1.1,.62,.3,{size:.8}],flowers:{y:.62,wave:0,side:[-.3,.2,.7],top:[[-.22,.78],[.22,.78],[-.6,-2.58],[.6,-2.58]],size:.7}}},{id:"monster",name:"A monster truck",zoom:1.12,coat:["monsterPurple"],like:"purple",mate:[-.36,1.7,1.46],driver:[.42,1.3,-.04],small:.8,dim:!0,wheels:co(1.02,-1.55,1.5,.92,1.2,"wheel","monsterLime"),rims:[166,220,44],cut:.74,shade:6,tall:.75,engine:"monster",voice:"roar",perch:[0,null,-1.6],toys:{surf:[.5,2.86,2,{tip:lo/2-.1,size:.88}],duck:[0,null,-1.74,{size:.85}],teddy:[0,1.56,-2.56],horns:[0,2.86,-.42],cat:[-.26,null,.2,{size:.8}],sunnies:[0,2.4,-.9,{size:.95}],dog:[.4,1.68,1.36,{size:.85}],flag:[-.92,2.02,1],pinwheel:[.92,2.02,1],balloons:[-.9,2.02,2.1],rockets:[1.2,2.18,.1],flowers:{y:1.86,side:[-.5,.05,.6,1.15],back:[[-.4,1.8],[0,1.8],[.4,1.8]],size:.9}}},{id:"dodgem",name:"A dodgem car",coat:["dodgemPink"],like:"pink",mate:[-.42,1.18,1.1],driver:[.38,.52,.22],small:.9,legs:"sit",wheels:[],cut:.72,shade:4.6,tall:0,engine:"dodgem",voice:"boing",loose:1,perch:[0,null,-1.1],toys:{surf:[.4,1.62,1.64,{tip:lo/2-.1,size:.8}],duck:[.4,null,-1.1,{size:.7}],teddy:[0,.72,-1.92,{size:.85}],horns:[0,1.02,-1.52,{size:.75}],cat:[-.36,null,-1.02,{size:.7}],sunnies:[0,1.12,-1.28,{size:.7}],dog:[.44,null,1.12,{size:.75}],flag:[-.62,1.52,1.46],pinwheel:[.86,.88,.66,{size:.9}],balloons:[-.62,1.5,1.46],rockets:[1.4,.66,.5,{size:.85}],flowers:{y:.46,wave:0,side:[-1,-.4,.2,.8],back:[[-.5,.46],[0,.46],[.5,.46]],size:.8}}},{id:"quad",name:"A quad bike",coat:["quadBlue"],like:"blue",mate:[0,1.26,1.16],driver:[0,.98,.1],small:.92,legs:"ride",wheels:[[-.8,-1.02,.46,1.45,"wheel",1],[.8,-1.02,.46,1.45,"wheel",1],[-.8,1.02,.48,1.6,"wheel",0],[.8,1.02,.48,1.6,"wheel",0]],cut:.62,shade:4.4,tall:0,engine:"quad",voice:"rev",bank:1.2,perch:[0,null,-1.1],toys:{surf:[0,.1,{side:1,y:1.24,size:.8,flat:!0,out:.1}],duck:[0,1.3,-1.12,{size:.6}],teddy:[0,1.02,-1.66,{size:.7}],horns:[0,1.52,-.6,{size:.5}],cat:[-.3,1.3,-1.1,{size:.55}],sunnies:[0,1.1,-1.46,{size:.55}],dog:[.32,1.28,-1.1,{size:.5}],flag:[.56,1.6,1.6],pinwheel:[-.56,1.5,-.34,{size:.7}],balloons:[-.56,1.6,1.6],rockets:[.82,1.3,1.12,{size:.62}],flowers:{y:.98,wave:0,side:[-1.2,-.8,.8,1.2],back:[[-.2,1],[.2,1]],size:.75}}},{id:"bike",name:"A motorbike",coat:["postRed"],like:"red",mate:[0,1.12,.98],driver:[0,1,-.02],small:.92,legs:"ride",wheels:[[0,-1.42,.52,1,"wheelBike",1],[0,1.18,.52,1,"wheelBike",0]],cut:.52,shade:4.2,tall:0,engine:"bike",voice:"meep",bank:4.5,perch:[0,null,-1.5],toys:{surf:[0,.52,{side:1,y:1.2,size:.8,flat:!0,out:.12}],duck:[0,1.32,-.8,{size:.5}],teddy:[0,1.36,1.47,{turn:lo,size:.7}],horns:[0,1.44,-1.16,{size:.5}],cat:[-.366,null,1,{size:.45,level:!0,sink:.08}],sunnies:[0,1.28,-1.32,{size:.42}],dog:[0,1.16,-1.62,{size:.6}],flag:[.42,1.55,1.42],pinwheel:[-.56,1.4,-.68,{size:.7}],balloons:[-.42,1.55,1.42],rockets:[.36,.66,1.18,{size:.65}],flowers:{y:1.34,wave:0,side:[.75,1.23],back:[[-.27,1.34],[.27,1.34]],size:.75}}},{id:"tractor",name:"A tractor",coat:["farmRed"],like:"red",mate:[-.36,.98,2.26],driver:[0,1.18,.52],small:.9,legs:"sit",wheels:[[-.72,-1.72,.52,.9,"wheel",1,"cream"],[.72,-1.72,.52,.9,"wheel",1,"cream"],[-.98,.62,.98,1.35,"wheel",0,"cream"],[.98,.62,.98,1.35,"wheel",0,"cream"]],cut:-.3,shade:5.2,tall:.2,engine:"tractor",voice:"putt",perch:[0,null,-1.5],toys:{surf:[.6,2.2,1.4,{tip:lo/2-.36,size:.85}],duck:[0,null,-1.5,{size:.75}],teddy:[0,1.06,-2.44,{size:.8}],horns:[0,1.74,-2.12,{size:.8}],cat:[-.08,null,-.86,{size:.85}],sunnies:[0,1.44,-2.42,{size:.72}],dog:[.42,null,2.42],flag:[-.54,2.74,1.12],pinwheel:[-.96,1.22,1.96],balloons:[-.9,1.22,2.82],rockets:[.7,1.34,-.95,{size:.9}],flowers:{y:1.2,wave:0,side:[1.9,2.3,2.7],back:[[-.6,.92],[0,.92],[.6,.92]],size:.8}}},{id:"dumper",name:"A dump truck",coat:["dumpYellow"],like:"yellow",mate:[-.38,2.1,1.1],driver:[.62,1.52,-1.35],small:.82,dim:!0,wheels:co(.94,-1.45,1.35,.8,1.35,"wheel","dumpYellow"),cut:-.55,shade:5.6,tall:.6,rims:[242,167,19],engine:"truck",voice:"airhorn",perch:[-.44,null,-1.6],toys:{surf:[.62,.8,{}],duck:[.6,3.02,-1.1,{size:.8}],teddy:[0,1.1,-2.56],horns:[0,1.52,-2.36],cat:[-.46,null,-1.55],sunnies:[.6,2.42,-2.04,{size:.55}],dog:[-.36,null,2.02],flag:[1.16,2.68,-.7],pinwheel:[-1.16,2.68,-.7],balloons:[-1.16,2.66,2.4],rockets:[1.44,1.88,.7],flowers:{y:2.4,side:[-.22,.42,1.08,1.72],size:.95}}},{id:"digger",name:"An excavator",nose:1.9,coat:["digOrange"],like:"teal",mate:[-.4,1.86,.88],driver:[-.5,1.02,-.42],small:.8,dim:!0,wheels:[],cut:.3,shade:5.6,tall:.45,engine:"truck",voice:"backing",perch:[-.5,null,-.6],toys:{surf:[0,1.46,{turn:lo/2}],duck:[.44,null,-.12,{size:.65}],teddy:[-.5,1.24,-1.28,{size:.75}],horns:[-.5,2.5,-1,{size:.6}],cat:[-.52,null,-.46,{turn:-lo/2,size:.72,level:!0}],sunnies:[-.5,1.92,-1.2,{size:.46}],dog:[.36,null,.66,{size:.85}],flag:[.92,2.04,.42],pinwheel:[.92,2.04,1.04],balloons:[-.9,2.4,-.8],rockets:[1.28,1.04,.9],flowers:{y:1.38,side:[.55,1,1.45],back:[[-.66,1.52],[-.16,1.62],[.8,1.56]],size:.95}}},{id:"crane",name:"A crane",nose:.35,coat:["craneBlue"],like:"blue",mate:[.4,1.22,.72],driver:[.48,1.06,-1.08],small:.8,dim:!0,wheels:co(.92,-1.42,1.36,.62,1.25,"wheel","craneGold"),rims:[255,190,30],cut:.02,shade:6,tall:.6,engine:"truck",voice:"winch",perch:[-.46,null,-.9],toys:{surf:[0,.4,{side:1,y:1.36,size:.8,flat:!0,out:.08}],duck:[.26,null,1.88,{size:.7}],teddy:[.36,.94,-2.62,{size:.85}],horns:[.48,2.5,-1.62,{size:.6}],cat:[.48,null,-1.06,{size:.72}],sunnies:[.48,1.94,-1.98,{size:.48}],dog:[-.5,null,.3,{size:.7}],flag:[.92,1.62,1.34],pinwheel:[.92,1.62,-.16,{size:.9}],balloons:[-.62,1.98,2.1],rockets:[1.36,1.14,.1],flowers:{y:1.06,wave:0,side:[-.66,-.22,.22,.66],back:[[-.1,1.16],[.36,1.12]],size:.85}}},{id:"hover",name:"A hovercraft",coat:["hoverRed"],like:"red",mate:[-.4,.82,.55],driver:[.42,.88,-.34],small:.9,legs:"sit",wheels:[],shade:5,tall:0,engine:"fan",voice:"whoosh",float:.1,slip:.35,bank:-.6,perch:[-.3,null,-1.5],toys:{surf:[-1.1,-.4,{}],duck:[-.32,null,-1.5,{size:.7}],teddy:[.86,.98,-2.3],horns:[0,1.06,-1.8],cat:[.48,null,.8],sunnies:[0,1.04,-2.46,{size:.8}],dog:[-.42,null,-.4],flag:[.98,.98,1.5],pinwheel:[.98,.98,-1.5],balloons:[-.98,.98,1.5],rockets:[1.44,.72,.5],flowers:{y:.86,wave:0,side:[-1.8,-.85,.2,1.3],back:[[-.5,.86],[0,.86],[.5,.86]],size:.9}}},{id:"ship",name:"A space ship",coat:["hull","hullPale"],like:"teal",mate:[0,1.48,1.1],driver:[0,.92,-.55],small:.9,wheels:[],shade:5.2,tall:.3,engine:"ship",voice:"zap",float:.42,bank:2.2,perch:[0,null,-1.5],toys:{surf:[0,2.06,{turn:lo/2}],duck:[-.92,null,.95,{size:.7}],teddy:[0,.95,-2.4,{size:.75}],horns:[0,1.3,-1.72,{size:.6}],cat:[.09,null,-1.56,{size:.72,level:!0,lean:.3}],sunnies:[0,1.1,-2.14,{size:.42}],dog:[0,null,.3,{size:.7}],flag:[.56,1.84,1.7],pinwheel:[-.92,1.16,.2],balloons:[-.56,1.84,1.7],rockets:[1.52,.55,.9,{size:.8}],flowers:{y:.7,wave:0,side:[.55,1,1.45],back:[[0,1.24],[-.34,.95],[.34,.95],[0,.66]],size:.85}}},{id:"cow",name:"A cow",coat:["hideWhite"],like:"white",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"moo",walks:!0,perch:[0,null,1.1],toys:{surf:[0,.34,{side:1,y:1.64,size:.8}],duck:[0,null,-1.44,{on:"head",size:.36}],teddy:[0,1.18,-1.12,{size:.8}],horns:[0,null,-.66,{on:"head",size:.6}],cat:[.05,null,-1.06,{on:"head",size:.45,level:!0,sink:.08,lean:.35}],sunnies:[0,.76,-1.2,{on:"head",size:.44}],dog:[0,null,1.26,{size:.7}],flag:[.46,null,.98,{size:.9}],pinwheel:[.4,null,1.5,{size:.8}],balloons:[-.42,null,1.42],rockets:[.83,1.24,.34,{size:.8,board:!0}],flowers:{y:1.52,side:[-.62,.02,.46,.9],back:[[-.3,1.5],[.3,1.5]],size:.8}}},{id:"bull",name:"A bucking bull",coat:["bullHide"],like:"red",mate:[0,2.04,.88],driver:[0,1.82,.02],small:.9,legs:"ride",wheels:[],shade:4.6,tall:.35,voice:"snort",walks:!0,perch:[0,null,1.2],toys:{surf:[0,.6,{side:1,y:1.6,size:.8}],duck:[0,null,-1.5,{on:"head",size:.36}],teddy:[0,1.16,-1.2,{size:.8}],horns:[0,.98,-.72,{on:"head",size:.55}],cat:[.05,null,-.8,{on:"head",size:.45,level:!0,sink:.08,lean:.35}],sunnies:[0,.6,-1.24,{on:"head",size:.46}],dog:[0,null,1.32,{size:.65}],flag:[.46,null,.98,{size:.9}],pinwheel:[.4,null,1.46,{size:.8}],balloons:[-.42,null,1.42],rockets:[.84,1.24,.46,{size:.8,board:!0}],flowers:{y:1.52,side:[.42,.78,1.1],back:[[-.3,1.5],[.3,1.5]],size:.8}}},{id:"unicorn",name:"A unicorn",coat:["horsey"],like:"white",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"neigh",walks:!0,perch:[0,null,1],toys:{surf:[0,.3,{side:1,y:1.66,size:.8}],duck:[0,null,-1.02,{on:"head",size:.34}],teddy:[0,1.22,-1.06,{size:.75}],horns:[0,1.3,-.52,{on:"head",size:.5}],cat:[.045,null,-.32,{on:"head",size:.37,level:!0,sink:.12}],sunnies:[0,1.04,-.78,{on:"head",size:.44}],dog:[.04,null,1.16,{size:.62}],flag:[.38,null,.92,{size:.9}],pinwheel:[.32,null,1.38,{size:.8}],balloons:[-.4,null,1.3],rockets:[.74,1.32,.26,{size:.76,board:!0}],flowers:{y:1.56,side:[-.52,.08,.5,.9],back:[[-.25,1.5],[.25,1.5]],size:.8}}},{id:"camel",name:"A camel",coat:["camelTan","camelLight","camelTuft"],like:"teal",climb:{"":[1.1,.95,.75],Leg:[.24,1.1,4,0,0],Head:[1.52,1.15,6,-.34,-.95],Tail:[1.14,.62,2,.08,0]},mate:[0,2.12,1.02],driver:[0,1.8,-.72],small:.9,legs:"ride",wheels:[],shade:5,tall:.45,voice:"grumble",walks:!0,perch:[0,null,.2],toys:{surf:[0,.26,{side:1,y:1.78,size:.8}],duck:[0,null,-1.56,{on:"head",size:.34}],teddy:[0,1.32,-1.14,{size:.7}],horns:[0,2.36,-1.04,{size:.55}],cat:[.06,null,-1.1,{on:"head",size:.46,level:!0,sink:.34,lean:.12}],sunnies:[0,1.17,-1.4,{on:"head",size:.38}],dog:[0,null,.16,{size:.8}],flag:[.42,2,1.36,{size:.9}],pinwheel:[.44,1.7,1.62,{size:.8}],balloons:[-.5,2,1.62],rockets:[.8,1.36,.28,{size:.8,board:!0}],flowers:{y:1.68,side:[.62,1,1.36],size:.85}}},{id:"dino",name:"A dinosaur",zoom:1.12,coat:["dino","dinoDark"],like:"green",voice:"rumble",tall:1,walks:!0,toys:{surf:[0,.5,{side:1,y:2.88}],duck:[0,null,-1.5,{on:"head",size:.7}],teddy:[0,2.35,-1.15],horns:[0,.8,-.2,{on:"head",size:.95}],cat:[0,null,-.5,{on:"head",size:.55}],sunnies:[0,.42,-.95,{on:"head",size:.95}],dog:[0,null,1.98],flag:[.62,null,1.5],pinwheel:[-.62,null,1.5],balloons:[-.3,null,2.5],rockets:[null,1.6,.7],flowers:{y:2.02,side:[-.4,.2,.8,1.4],back:[],size:1}}}],Qa=n=>uo.find(e=>e.id===n)||uo[0];var ru=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],Wl=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],ql=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],cr={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},Xl=Object.values(cr).filter(n=>n.m).map(n=>n.m),Uv=n=>Object.values(cr).find(e=>e.m===n)||{},nu={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},Gl={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},iu={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},ou=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(n=>({...n,wear:n.wear||{hat:n.id,top:n.id,legs:n.id}})),Fg=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],Vs=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),kg=n=>n[0]<<16|n[1]<<8|n[2],NE=(n,e)=>Vs(n).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function Og(n){for(let y in n)if(y.startsWith("hat")){let _=n[y];if(!_.lit){_.lit=!0;for(let T=3;T<_.col.length;T+=4)_.col[T]=Math.max(_.col[T],118),_.nrm[T]=Math.sign(_.nrm[T]||1)*Math.max(Math.abs(_.nrm[T]),34)}}let e={},t=new Map,i=y=>e[y]||(e[y]=Xt(n[y])),s={},r=56,o=.76,l=y=>Math.floor((y/o+1)*r/2),a=y=>{if(s[y])return s[y];let{pos:_,idx:T}=n[y],h=s[y]=new Float32Array(r*r).fill(9);for(let f=0;f<T.length;f+=3){let[v,b,w]=[T[f]*3,T[f+1]*3,T[f+2]*3],A=(p,E)=>Math.hypot(_[p]-_[E],_[p+2]-_[E+2]),M=Math.min(24,Math.ceil(Math.max(A(v,b),A(b,w),A(w,v))/(o/r)));for(let p=0;p<=M;p++)for(let E=0;E<=M-p;E++){let D=p/M,R=E/M,P=1-D-R,F=l(_[v]*P+_[b]*D+_[w]*R),L=l(_[v+2]*P+_[b+2]*D+_[w+2]*R);F>=0&&L>=0&&F<r&&L<r&&(h[L*r+F]=Math.min(h[L*r+F],_[v+1]*P+_[b+1]*D+_[w+1]*R))}}return h},u={hatCap:[.455,.47,.34],hatPirate:[.44,.44,.28]},g=(y,_)=>{let T=`${y}<${_}`;if(e[T])return e[T];let h=n[y.slice(0,-3)],f=h.pos.slice(),[v,b,w]=u[_],A=y==="hairBunHat"?1:y==="hairMohawkHat"?.56:b;for(let M=0;M<f.length;M+=3){let p=f[M+1],E=Math.hypot(f[M],f[M+2]);if(!(p<=v))if(E<A){let D=Math.min(1,w/E);f[M]*=D,f[M+2]*=D,f[M+1]=Math.min(p,v+.05)}else f[M+1]=v+.09*Math.tanh((p-v)/.09)}return e[T]=Xt({...h,pos:d(f,y)})},m=(y,_)=>{if(u[_])return g(y,_);let T=`${y}<${_}`;if(e[T])return e[T];let h=a(_),f=n[y].pos.slice();for(let v=0;v<f.length;v+=3){let b=l(f[v]*1.015),w=l(f[v+2]*1.015);if(b<0||w<0||b>=r||w>=r)continue;let A=9;for(let M=-1;M<2;M++)for(let p=-1;p<2;p++)b+M>=0&&w+p>=0&&b+M<r&&w+p<r&&(A=Math.min(A,h[(w+p)*r+b+M]));f[v+1]=Math.min(f[v+1],A-.012)}return e[T]=Xt({...n[y],pos:d(f,y)})},d=(y,_)=>{let T=_==="hairCurlyHat"?1.05:1.5;for(let h=0;h<y.length;h+=3){let f=y[h]/.34,v=(y[h+1]-.3)/.32,b=y[h+2]/.32,w=Math.hypot(f,v,b);if(w>T||w<.5||v<-.1||b>-.27*w)continue;let A=Math.min(1,.9/w);y[h]*=A,y[h+1]=.3+v*.32*A,y[h+2]*=A}return y};return{has:y=>!!n[y],get(y,_,T){let h=_?Object.keys(_):[];if(!h.length)return i(y);let f=y+JSON.stringify(_)+(T||""),v=t.get(f);if(v)return v;let b=T?m(y,T):i(y),w=new Map(h.map(M=>[kg(Vs(Zs[M])),_[M]])),A=new Uint8Array(n[u[T]?y.slice(0,-3):y].col);for(let M=0;M<A.length;M+=4){let p=w.get(A[M]<<16|A[M+1]<<8|A[M+2]);p&&(A[M]=p[0],A[M+1]=p[1],A[M+2]=p[2])}return v=new Ni,v.setAttribute("position",b.attributes.position),v.setAttribute("nrm",b.attributes.nrm),v.setAttribute("col",new oi(A,4,!0)),v.setIndex(b.index),v.boundingSphere=b.boundingSphere,t.set(f,v),v}}}var Oh=(n,e)=>{let t={};for(let i in n.paint||{})t[i]=Vs(Zs[n.paint[i]]);if(e)for(let i in n.dye||{})t[i]=NE(e,n.dye[i]);return t},q0=(n,e)=>{let t=cr[e.hat];return t&&t.m?n.get(t.m,Oh(t,ql[e.dye])):null},UE=(n,e,t)=>{let i=Oh(n,e),s=(...o)=>{for(let l of o)if(i[l])return i[l]},r=s("navy","dino","skirt","robe")||Vs(Zs[n.m==="legsPaws"?"dino":n.m==="legsSkirt"?"skirt":n.m==="legsRobe"?"robe":"navy"]);return{navy:r,cuff:n.bare?t:r,boot:s("boot")||(n.m==="legsPaws"?r:Vs(Zs[n.m==="legsSkirt"?"shoe":"boot"]))}};function zh(n,e,{seated:t=!1}={}){let i=new Pt,s=new Pt,r=new Pt,o=new Pt,l=f=>{let v=new St(n.get("face"),e);return v.frustumCulled=!1,f.add(v),v},a=l(i);i.add(s);let u=l(s);s.add(r,o),r.position.y=.98;let g=l(r),m=l(r),d=l(r),y=l(o),_=[-1,1].map(f=>{let v=l(s);return v.position.set(f*.27,.9,0),v});a.visible=!t,m.scale.set(1.015,1,1.015);let T=null,h={astride(f){T=f,a.visible=!t||!!f},root:i,chest:s,head:r,legs:a,arms:_,back:o,hat:d,look:null,kind:null,wear(f,v){h.look=f;let b=Gl[f.top]||Gl.tee,w=iu[f.legs]||iu.pants,A=ql[f.dye],M=Oh(b,A),p=Vs(ru[f.skin]);u.geometry=n.get(b.m,M),a.geometry=T?n.get(T==="sit"?"legsSit":"legsRide",UE(w,A,p)):n.get(w.m,w.bare?{...Oh(w,A),skin:p}:Oh(w,A));let[E,D]=b.arm,R=P=>M[P]||Vs(Zs[P]);_.forEach(P=>{P.geometry=n.get("arm",{shirt:R(E),skin:D?R(D):p})}),g.geometry=n.get("face",{skin:p,cheek:p.map((P,F)=>Math.round(P*[.98,.76,.83][F]))}),h.kind=b.back||null,y.visible=!!b.back&&!t,y.visible&&(y.geometry=n.get("back"+b.back[0].toUpperCase()+b.back.slice(1),b.back==="cape"?{}:M),o.position.set(...jy[b.back])),h.setHat(v?null:q0(n,f),(cr[f.hat]||{}).over,(cr[f.hat]||{}).m)},air(f,v){if(!d.visible)return;let b=f>.02;if(d.position.y=.66*f+(b?.025*Math.sin(v*3)*f:0),d.rotation.set(.1*f,0,.1*f*Math.sin(v*2.1)),b===h.up)return;h.up=b;let w=nu[h.look.hair],A=b?null:(cr[h.look.hat]||{}).over;m.visible=!!w&&A!=="all",m.visible&&(m.geometry=n.get(A==="top"?w+"Hat":w,{hair:Vs(Wl[h.look.tint])},A==="top"&&cr[h.look.hat].m))},setHat(f,v,b){h.up=!1,d.visible=!!f,f&&(d.geometry=f);let w=nu[h.look.hair],A=f?v:null;if(m.visible=!!w&&A!=="all",m.visible&&(m.geometry=n.get(A==="top"?w+"Hat":w,{hair:Vs(Wl[h.look.tint])},A==="top"&&b)),t&&f&&h.open)d.scale.y=1,d.position.y=0;else if(t&&f){let M=f.boundingBox||(f.computeBoundingBox(),f.boundingBox),p=M.max.y>.76?.31/(M.max.y-.45):1;d.scale.y=p,d.position.y=.45*(1-p)}},sway(f,v){y.visible&&(h.kind==="cape"?o.rotation.set(-.02-v*.022-.05*Math.sin(f*9),0,.03*Math.sin(f*5)):h.kind!=="pack"?o.rotation.set(.05*Math.sin(f*7),.28*Math.sin(f*5),0):o.rotation.set(0,0,0))}};return h}var Tr=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(n=>({id:n})),Yl=100,Bh=20,Qs=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function su(n,e,t,i,s=n.get(t)){let r=kg(Vs(Zs[i])),o=e[t].col,l=[],a=[],u=s.index.array;for(let g=0;g<u.length;g+=3){let m=u[g]*4;(kg([o[m],o[m+1],o[m+2]])===r?l:a).push(u[g],u[g+1],u[g+2])}return[l,a].map(g=>{let m=new Ni;for(let d of["position","nrm","col"])m.setAttribute(d,s.attributes[d]);return m.setIndex(g),m})}function kv(n,e){let[t,i]=su(n,e,"uteFront","teal"),[s,r]=su(n,e,"uteBack","tray");return{panels:t,front:i,tray:s,back:r}}function Fv(){let n=["teal","tray"].map(t=>{let i=Mt({lump:.45,freq:.36,paint:!0});return i.userData.own=Vs(Zs[t]).map(s=>s/255),i}),e=t=>{let i=Qs.find(r=>r.id===t)||Qs[0],s=Vs(i.c).map(r=>r/255);n.forEach((r,o)=>{let l=o===1&&!i.kind,a=l?r.userData.own:s;r.uniforms.uTint.value.set(...a.map((u,g)=>(u/r.userData.own[g])**2)),r.uniforms.uKind.value=l?0:i.kind||0})};return e("teal"),{mats:n,set:e}}var Ov="outback-treasure-hunt",zv=()=>4+Math.floor(Math.random()*3),zg=()=>11+Math.floor(Math.random()*2),_t={coins:0,owned:[],looks:Fg.map(n=>({...n})),ute:"teal",dry:4,mist:zg(),snow:3,car:"ute",paints:{},won:[],toys:[],bare:1,found:0,place:0,robot:0},ga=(n,e)=>Number.isInteger(n)&&n>=0&&n<e?n:0,kE=(n,e)=>{n=n&&typeof n=="object"?n:{};let t=(i,s)=>Object.prototype.hasOwnProperty.call(s,n[i])?n[i]:e[i];return{hat:t("hat",cr),hair:t("hair",nu),top:t("top",Gl),legs:t("legs",iu),skin:ga(n.skin,ru.length),tint:ga(n.tint,Wl.length),dye:n.dye===void 0?e.dye:ga(n.dye,ql.length)}};try{let n=JSON.parse(localStorage.getItem(Ov));if(n&&typeof n=="object"){_t.coins=Number.isInteger(n.coins)&&n.coins>=0?Math.min(n.coins,Yl):0;let e=[...ou,...Qs].filter(i=>i.price).map(i=>i.id);_t.owned=Array.isArray(n.owned)?e.filter(i=>n.owned.includes(i)):[],_t.found=ga(n.found,4),_t.place=ga(n.place,_t.found+1),_t.robot=ga(n.robot,3),n.dry!==void 0&&(_t.dry=ga(n.dry,6)),Number.isInteger(n.mist)&&(_t.mist=ga(n.mist,13)),Number.isInteger(n.snow)&&(_t.snow=ga(n.snow,7)),uo.some(i=>i.id===n.car)&&(_t.car=n.car);let t=i=>Array.isArray(i)?Tr.map(s=>s.id).filter(s=>i.includes(s)):[];if(_t.won=t(n.won),_t.toys=n.bare===1?t(n.toys).filter(i=>_t.won.includes(i)):[],_t.looks=Fg.map((i,s)=>kE(Array.isArray(n.looks)?n.looks[s]:null,i)),Qs.some(i=>i.id===n.ute&&(!i.price||_t.owned.includes(i.id)))&&(_t.ute=n.ute),n.paints&&typeof n.paints=="object")for(let{id:i}of uo)i!=="ute"&&Qs.some(s=>s.id===n.paints[i]&&(!s.price||_t.owned.includes(s.id)))&&(_t.paints[i]=n.paints[i])}}catch{}var au=n=>n==="ute"?_t.ute:_t.paints[n]||"own",Bv=(n,e)=>{n==="ute"?_t.ute=e:e==="own"?delete _t.paints[n]:_t.paints[n]=e},X0=0,$l=()=>{clearTimeout(X0),X0=0;try{localStorage.setItem(Ov,JSON.stringify(_t))}catch{}},Fo=()=>{X0||(X0=setTimeout($l,1500))};addEventListener("pagehide",$l);document.addEventListener("visibilitychange",()=>{document.hidden&&$l()});var ba={};S2(ba,{ah:()=>e1,baa:()=>Gs,beep:()=>r1,boing:()=>_s,bonk:()=>BE,buzz:()=>hu,chomp:()=>$0,choo:()=>t1,chug:()=>Kg,clap:()=>jh,click:()=>qr,clonk:()=>h1,clop:()=>u1,cow:()=>Jl,crack:()=>GE,creak:()=>Kl,dig:()=>qg,ding:()=>lu,drop:()=>Zg,drum:()=>$g,flap:()=>qE,giggle:()=>Ar,gulp:()=>il,gust:()=>np,hooray:()=>Oo,hop:()=>jl,horn:()=>Qh,isSiren:()=>rp,jets:()=>Xh,moo:()=>Yh,motor:()=>Y0,munch:()=>J0,nibble:()=>WE,oops:()=>zo,pat:()=>XE,patter:()=>c1,pay:()=>$h,pop:()=>fu,present:()=>Jh,rain:()=>cu,ratchet:()=>s1,saw:()=>Z0,scatter:()=>Gg,servo:()=>Xg,shears:()=>l1,shutter:()=>f1,siren:()=>sp,skate:()=>a1,skid:()=>jg,sleep:()=>Vg,snore:()=>j0,snuffle:()=>ip,sparkle:()=>va,splash:()=>uu,squeak:()=>VE,squeal:()=>Qg,squelch:()=>Zl,step:()=>Yg,stomp:()=>o1,stretch:()=>n1,swipe:()=>ya,swoosh:()=>Q0,tend:()=>Hg,thud:()=>fs,thunder:()=>Wg,toot:()=>K0,toss:()=>Zh,twang:()=>zE,unfold:()=>tp,voice:()=>op,wake:()=>Gr,whee:()=>_a,whistle:()=>i1,wind:()=>du,wink:()=>ep,yum:()=>Kh,zoom:()=>Jg});var Et,Ws,nl;function Gr(){if(Et){Et.state==="suspended"&&Et.resume().catch(()=>{});return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{Et=new n({latencyHint:.05})}catch{Et=new n}Ws=Et.createGain(),Ws.gain.value=.5,Ws.connect(Et.destination);let e=Et.createOscillator(),t=Et.createOscillator(),i=Et.createBiquadFilter(),s=Et.createGain(),r=Et.createOscillator(),o=Et.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,i.type="lowpass",i.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(i),t.connect(i),i.connect(s),s.connect(Ws),e.start(),t.start(),r.start(),nl={o1:e,o2:t,g:s,putt:r,pg:o,f:i}}var Hv={ute:[50,16,260,12,.075,.025],car:[62,20,230,19,.06,.012],bus:[38,9,210,9,.09,.03],truck:[33,8,240,8,.095,.034],tractor:[44,7,330,6.2,.08,.052],bike:[74,40,420,21,.055,.026],fan:[118,26,520,33,.04,.016],ship:[146,60,620,5,.03,.012],van:[66,20,300,15,.055,.02],racer:[104,96,640,36,.042,.01],quad:[68,34,400,18,.055,.028],monster:[30,12,300,7,.1,.046],dodgem:[88,40,560,44,.036,.018]};function Y0(n,e,t="ute"){if(!Et)return;let i=Et.currentTime,[s,r,o,l,a,u]=Hv[t]||Hv.ute;nl.g.gain.setTargetAtTime(n?a:0,i,.2),nl.pg.gain.setTargetAtTime(n?u:0,i,.2),nl.f.frequency.setTargetAtTime(o,i,.2),nl.o1.frequency.setTargetAtTime(s+e*r,i,.12),nl.o2.frequency.setTargetAtTime((s+e*r)*2,i,.12),nl.putt.frequency.setTargetAtTime(l*(1+e*.42),i,.12)}var er={t:0,was:-1,stuck:0,again:0};function Hg(n){if(!Et||document.hidden||(er.t+=n)<.5)return er.again;let e=Et.state==="running"&&Et.currentTime>er.was;if(er.was=Et.currentTime,er.stuck=e?0:er.stuck+er.t,er.t=0,er.stuck>.9&&Et.state!=="running"&&Et.resume().catch(()=>{}),er.stuck>2.4){let t=Et;Et=Ws=nl=Vh=el=xa=tl=Wr=void 0,Wh=0,er.stuck=er.again<5?-2:-40,er.was=-1,er.again++,t.close().catch(()=>{}),Gr()}return er.again}var Wh=0,FE=26,Wv=n=>Wh<FE||n>.25,Gh=n=>{Wh++,n.onended=()=>{Wh=Math.max(0,Wh-1)}};function Ze(n,e,t,i,s="sine",r=1){if(!Et||!Wv(i))return;let o=Et.currentTime+e,l=Et.createOscillator(),a=Et.createGain();l.type=s,l.frequency.setValueAtTime(n,o),r!==1&&l.frequency.exponentialRampToValueAtTime(n*r,o+t),a.gain.setValueAtTime(1e-4,o),a.gain.exponentialRampToValueAtTime(i,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+t),l.connect(a),a.connect(Ws),l.start(o),l.stop(o+t+.02),Gh(l)}var OE=[523,587,659,784,880,1047,1175,1319,1568,1760],lu=n=>{let e=OE[n%10];Ze(e,0,.12,.3,"triangle"),Ze(e*1.5,.07,.35,.28,"triangle"),Ze(e*3,.07,.25,.06)},ya=()=>Ze(260,0,.12,.16,"sine",2.2),fs=()=>Ze(150,0,.12,.2,"sine",.6),qr=()=>{Ze(420,0,.09,.3,"triangle",1.5),Ze(840,.06,.16,.2,"triangle")},Oo=()=>[523,659,784,1047,784,1047,1319].forEach((n,e)=>{Ze(n,.18+e*.1,e===6?.6:.16,.24,"triangle"),Ze(n/2,.18+e*.1,.16,.12,"square")}),Vg=n=>{Et&&(n?Et.suspend():Et.resume()).catch(()=>{})},Vh,el,qh=()=>{if(!Vh){Vh=Et.createBuffer(1,Et.sampleRate,Et.sampleRate);let e=Vh.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let n=Et.createBufferSource();return n.buffer=Vh,n.loop=!0,n};function cu(n){if(!Et||!el&&n<.01)return;if(!el){let i=qh(),s=Et.createBiquadFilter(),r=Et.createBiquadFilter(),o=Et.createGain();r.type="highpass",r.frequency.value=260,s.type="lowpass",s.frequency.value=1500,s.Q.value=.2,o.gain.value=0,i.connect(r),r.connect(s),s.connect(o),o.connect(Ws),i.start(),el={g:o,v:0}}if(Math.abs(n-el.v)<.02&&(n>0||el.v===0))return;el.v=n;let e=el.g.gain,t=Et.currentTime;e.cancelScheduledValues(t),e.setTargetAtTime(n*.055,t,.4),n>0&&e.setTargetAtTime(n*.016,t+4,2.5)}function Wg(n=1){if(!Et)return;let e=Et.currentTime,t=qh(),i=Et.createBiquadFilter(),s=Et.createGain();t.playbackRate.value=.5,i.type="lowpass",i.frequency.setValueAtTime(260,e),i.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*n),e+r)),t.connect(i),i.connect(s),s.connect(Ws),t.start(e,Math.random()*.5),t.stop(e+3.4)}function gn(n,e,t,i,s,r=1){if(!Et||!Wv(t))return;let o=Et.currentTime+n,l=qh(),a=Et.createBiquadFilter(),u=Et.createGain();a.type="bandpass",a.Q.value=r,a.frequency.setValueAtTime(i,o),a.frequency.exponentialRampToValueAtTime(s,o+e),u.gain.setValueAtTime(1e-4,o),u.gain.exponentialRampToValueAtTime(t,o+.015),u.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(a),a.connect(u),u.connect(Ws),l.start(o,Math.random()*.5),l.stop(o+e+.02),Gh(l)}var Hh=null;function Xh(n){if(!Et)return;let e=Et.currentTime;if(Hh&&(Hh.gain.cancelScheduledValues(e),Hh.gain.setTargetAtTime(1e-4,e,.12),Hh=null),!n)return;let t=qh(),i=Et.createBiquadFilter(),s=Et.createGain();i.type="lowpass",i.Q.value=.8,i.frequency.setValueAtTime(300,e),i.frequency.exponentialRampToValueAtTime(1500,e+.5),i.frequency.exponentialRampToValueAtTime(420,e+n),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.3,e+.18),s.gain.setTargetAtTime(.17,e+.5,.4),s.gain.setTargetAtTime(1e-4,e+n-.3,.25),t.connect(i),i.connect(s),s.connect(Ws),t.start(e,Math.random()*.5),t.stop(e+n+1.4),Gh(t),Hh=s,Ze(130,0,.7,.14,"sawtooth",2.6),Ze(392,.05,.5,.1,"triangle",2)}var uu=()=>{gn(0,.7,.5,1800,500,.7),gn(.08,.5,.25,3500,1200,.8)},Yh=()=>{Ze(150,0,.55,.3,"sawtooth",.7),Ze(226,.02,.5,.14,"triangle",.7)},$0=()=>{gn(0,.12,.7,900,300,2),Ze(120,0,.14,.4,"triangle",.5),gn(.14,.08,.4,700,300,2)},J0=()=>{for(let n=0;n<4;n++)gn(.45+n*.32,.12,.35,650,350,2)},Z0=()=>{for(let n=0;n<6;n++)gn(n*.07,.07,.35,n%2?2600:1700,n%2?1800:2600,5)},Zl=()=>{gn(0,.25,.4,400,1500,3),Ze(180,.02,.2,.35,"sine",2.6),Ze(520,.2,.12,.25,"triangle",1.5)},zo=()=>{Ze(440,0,.16,.22,"triangle",.8),Ze(330,.15,.3,.22,"triangle",.7)},Gg=n=>{for(let e=0;e<n;e++)Ze(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},$h=n=>{for(let e=0;e<n;e++)Ze(1100-e*60,e*.11,.12,.2,"triangle");Ze(1320,n*.11+.05,.4,.25,"triangle"),Ze(1980,n*.11+.05,.35,.12)},qg=()=>{gn(0,.28,.42,260,900,1.2),Ze(92,0,.18,.28,"sine",.6),gn(.34,.34,.2,1300,500,1)},Xg=n=>{Ze(n?150:210,0,.42,.05,"sawtooth",n?1.5:.66),gn(0,.4,.05,500,700,4)},Kl=()=>{Ze(190,0,.6,.12,"sawtooth",1.7),gn(0,.5,.12,500,900,6)},va=()=>[1047,1319,1568,2093,2637,3136].forEach((n,e)=>Ze(n,.35+e*.07,.5,.13)),_a=()=>{Ze(300,0,1.1,.25,"triangle",4),Ze(303,0,1.1,.15,"sine",4)},Yg=n=>{Ze(n?74:86,0,.13,.42,"sine",.55),gn(0,.06,.1,420,200,1)},$g=()=>{for(let n=0;n<11;n++)Ze(170+n*9,n*.085,.07,.1+n*.018,"triangle",.7)},Jh=()=>{gn(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((n,e)=>Ze(n,.04+e*.055,.5,.15,"triangle"))},xa;function hu(n){if(!(!Et||!xa&&n<.02)){if(!xa){let e=Et.createOscillator(),t=Et.createOscillator(),i=Et.createGain(),s=Et.createBiquadFilter(),r=Et.createGain();e.type="sawtooth",e.frequency.value=128,t.frequency.value=7,i.gain.value=9,t.connect(i),i.connect(e.frequency),s.type="lowpass",s.frequency.value=620,r.gain.value=0,e.connect(s),s.connect(r),r.connect(Ws),e.start(),t.start(),xa={o:e,g:r,v:0}}Math.abs(n-xa.v)<.015&&(n>0||xa.v===0)||(xa.v=n,xa.g.gain.setTargetAtTime(n*.075,Et.currentTime,.08),xa.o.frequency.setTargetAtTime(118+n*52,Et.currentTime,.1))}}var Jg=()=>{Ze(190,0,.5,.16,"sawtooth",1.9),Ze(196,.02,.5,.12,"triangle",1.9)},Ar=()=>[620,740,660,800,700,900].forEach((n,e)=>Ze(n,.18+e*.075,.09,.14,"triangle",1.25)),il=()=>{Ze(120,0,.4,.26,"sawtooth",1.8),Ze(300,.3,.22,.2,"triangle",.6),Ze(180,.46,.25,.22,"triangle",1.7)},Zg=()=>Ze(900,0,.75,.2,"triangle",.3),Kg=n=>{Ze(n%2?74:66,0,.09,.2,"square",.7),gn(0,.05,.1,500,260,1.5)},K0=()=>{Ze(440,0,.12,.2,"square"),Ze(554,0,.12,.14,"square"),Ze(440,.18,.28,.2,"square"),Ze(554,.18,.28,.14,"square")},jl=()=>Ze(330,0,.22,.24,"triangle",2.1),fu=()=>{gn(0,.07,.6,1600,500,1),Ze(700,0,.09,.3,"triangle",.4)},Zh=()=>{Ze(380,0,.35,.2,"sine",1.9),gn(0,.2,.12,900,2200,1)},Kh=()=>{J0(),Ze(294,.5,.28,.22,"triangle",1.25),Ze(392,.85,.5,.24,"triangle",.85)},jg=()=>{gn(0,.9,.35,1500,420,1.6),Ze(250,0,.6,.12,"sawtooth",.6)},zE=(n=1)=>{Ze(190*n,0,.17,.16,"triangle",2.3),Ze(300*n,.05,.12,.06,"sine",1.7)},BE=(n=1)=>{Ze(120,0,.16,.3*n,"sine",.55),Ze(260,.01,.22,.2*n,"triangle",1.9),gn(0,.09,.22*n,1800,500,1.2)},Qg=()=>{gn(0,.42,.11,2100,1300,5),Ze(760,0,.36,.035,"sawtooth",.82)},_s=()=>{Ze(210,0,.32,.3,"triangle",2.4),Ze(330,.16,.22,.2,"sine",1.7)};function HE(n){if(!Et)return;let e=Et.currentTime+.15,t=Et.createOscillator(),i=Et.createGain();t.type="sawtooth",i.gain.setValueAtTime(1e-4,Et.currentTime);for(let s=0;s<12;s++){let r=e+s*.17,o=50+s*1.2;t.frequency.setValueAtTime(o,r),t.frequency.exponentialRampToValueAtTime(o*.85,r+.15),i.gain.setValueAtTime(1e-4,r),i.gain.exponentialRampToValueAtTime(.15*n,r+.008),i.gain.exponentialRampToValueAtTime(1e-4,r+.15)}t.connect(i),i.connect(Ws),t.start(e),t.stop(e+2.1),Gh(t)}var j0=(n,e)=>{n?(gn(0,2.5,.2*e,130,240,2.5),HE(e)):(gn(0,1.7,.14*e,640,230,1.2),Ze(420,.1,1.2,.025*e,"sine",.6))},e1=n=>{gn(0,.5+.1*n,.1+.07*n,380+90*n,800+260*n,2.2),Ze(130+26*n,0,.45+.1*n,.07+.035*n,"sawtooth",1.45)},t1=()=>{gn(0,.1,.45,2600,3800,1.5),gn(.1,1.5,.75,1500,210,.7),Ze(210,.1,.55,.3,"sawtooth",.4),Ze(105,.12,.7,.3,"triangle",.45)},Q0=n=>gn(0,.45,.34*n,300,1500,1.1),jh=()=>{gn(0,.07,.7,1500,900,.9),Ze(520,.05,.12,.2,"triangle",1.6)},n1=()=>{Ze(150,0,.7,.13,"sawtooth",1.9),Ze(230,.55,.3,.16,"triangle",1.5)},ep=()=>{Ze(880,0,.12,.2,"triangle",1.3),Ze(1320,.11,.4,.22,"triangle")};function Gs(n=1,e=1,t=0){if(!Et)return;let i=Et.currentTime+t,s=.5+.35/n*.5,r=Et.createOscillator(),o=Et.createBiquadFilter(),l=Et.createGain(),a=Et.createOscillator(),u=Et.createGain(),g=Et.createGain();r.type="sawtooth",r.frequency.setValueAtTime(330*n,i),r.frequency.linearRampToValueAtTime(385*n,i+.09),r.frequency.linearRampToValueAtTime(290*n,i+s),o.type="bandpass",o.Q.value=1.1,o.frequency.value=950*Math.sqrt(n),a.frequency.value=8.5*Math.sqrt(n),u.gain.value=.42,g.gain.value=.58,a.connect(u),u.connect(g.gain),l.gain.setValueAtTime(1e-4,i),l.gain.exponentialRampToValueAtTime(.42*e,i+.05),l.gain.setValueAtTime(.42*e,i+s*.6),l.gain.exponentialRampToValueAtTime(1e-4,i+s),r.connect(o),o.connect(g),g.connect(l),l.connect(Ws),r.start(i),a.start(i),r.stop(i+s+.03),a.stop(i+s+.03)}var i1=()=>{Ze(1500,0,.16,.2,"sine",1.5),Ze(2250,.17,.12,.16,"sine",.72),Ze(1500,.32,.34,.22,"sine",1.75)},s1=(n=0)=>{gn(0,.05,.5,2600,1300,3),Ze(300+n*34,0,.09,.26,"triangle",.8),Ze(620+n*60,.05,.08,.12,"square",.9)},tp=n=>{(n?[196,247,294,370,440,587]:[587,440,370,294,247,196]).forEach((t,i)=>{Ze(t,i*.13,.15,.16,"square",n?1.25:.8),Ze(t/2,i*.13,.16,.24,"triangle",n?1.3:.75),gn(i*.13,.08,.35,n?500+i*260:1800-i*220,n?1400+i*300:700,2)})},r1=()=>[[880,0],[1175,.13],[988,.26],[1568,.42]].forEach(([n,e],t)=>Ze(n,e,t===3?.3:.1,.13,"square",t===3?1.2:1)),o1=()=>{Ze(92,0,.32,.6,"sine",.45),gn(0,.16,.4,420,120,1)},a1=n=>gn(0,.34,.13,n?900:1050,n?1700:1500,1.2),Qh=()=>{for(let n of[0,.24])Ze(392,n,.17,.14,"square"),Ze(494,n,.17,.12,"square")},l1=()=>{for(let n=0;n<9;n++)gn(n*.1,.05,.2,3200,5200,4),gn(n*.1+.05,.04,.16,5200,3e3,4)},np=(n,e)=>{gn(0,e,.34*n,260,900,1.4),gn(e*.3,e,.26*n,700,240,1.2)},tl;function du(n){if(!(!Et||!tl&&n<.01)){if(!tl){let e=qh(),t=Et.createBiquadFilter(),i=Et.createGain(),s=Et.createOscillator(),r=Et.createGain();t.type="bandpass",t.frequency.value=420,t.Q.value=.9,s.frequency.value=.23,r.gain.value=170,s.connect(r),r.connect(t.frequency),i.gain.value=0,e.connect(t),t.connect(i),i.connect(Ws),e.start(),s.start(),tl={g:i,v:0}}Math.abs(n-tl.v)<.03&&(n>0||tl.v===0)||(tl.v=n,tl.g.gain.setTargetAtTime(n*.1,Et.currentTime,.4))}}function Jl(n=1,e=1){if(!Et)return;let t=Et.currentTime,i=1.25,s=Et.createOscillator(),r=Et.createBiquadFilter(),o=Et.createGain();s.type="sawtooth",s.frequency.setValueAtTime(128*n,t),s.frequency.linearRampToValueAtTime(172*n,t+.35),s.frequency.linearRampToValueAtTime(140*n,t+i),r.type="lowpass",r.Q.value=3,r.frequency.setValueAtTime(260,t),r.frequency.linearRampToValueAtTime(760,t+.4),r.frequency.linearRampToValueAtTime(420,t+i),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.22*e,t+.14),o.gain.setValueAtTime(.22*e,t+i*.6),o.gain.exponentialRampToValueAtTime(1e-4,t+i),s.connect(r),r.connect(o),o.connect(Ws),s.start(t),s.stop(t+i+.05)}var VE=(n=0)=>{let e=[620,760,560,880][n%4];Ze(e,0,.11,.17,"triangle",1.7),Ze(e*1.55,.09,.16,.15,"triangle",n%4===2?1.35:.72),Ze(e*.5,0,.13,.08,"sawtooth",1.5)},WE=()=>{Ze(300,0,.09,.2,"sine",1.9),Ze(190,.08,.1,.2,"sine",.6)},GE=()=>{gn(0,.05,.6,2600,1500,3),gn(.07,.05,.5,3e3,1700,3),gn(.13,.16,.6,2200,700,1.4)},qE=()=>{gn(0,.16,.1,500,180,1)},XE=()=>{Ze(210,0,.09,.2,"sine",.6)},ip=(n=1)=>{for(let[e,t]of[[0,130],[.17,112],[.4,148]])Ze(t*n,e,.12,.2,"sawtooth",.72),gn(e,.1,.12,620,300,1.6)},c1=n=>{Ze(n?250:285,0,.045,.05,"sine",.6)},u1=n=>{Ze(n?330:392,0,.05,.16,"triangle",.6),gn(0,.035,.12,900,500,2)},Gv={siren:[690,760,.3,"sine"],yelp:[830,260,.92,"square"],whoop:[800,640,2.3,"sawtooth"]},Wr;function qv(n){let[e,t,i,s]=Gv[n],r=Et.createOscillator(),o=Et.createOscillator(),l=Et.createBiquadFilter(),a=Et.createGain(),u=Et.createOscillator(),g=Et.createGain(),m=Et.createGain();r.type="triangle",o.type="sawtooth",r.frequency.value=o.frequency.value=e,m.gain.value=.16,l.type="lowpass",l.frequency.value=1500,a.gain.value=0,u.type=s,u.frequency.value=i,g.gain.value=t,u.connect(g),g.connect(r.detune),g.connect(o.detune),r.connect(l),o.connect(m),m.connect(l),l.connect(a),a.connect(Ws);for(let d of[r,o,u])d.start();return{kind:n,g:a,v:0,end(d){for(let y of[r,o,u])y.stop(d);Gh(r)}}}function sp(n,e){if(!Et||!Wr&&e<.01)return;let t=Et.currentTime;Wr&&(e<.01||Wr.kind!==n)&&(Wr.g.gain.setTargetAtTime(0,t,.12),Wr.end(t+.8),Wr=null,e<.01)||(Wr||(Wr=qv(n)),Math.abs(e-Wr.v)>.02&&(Wr.v=e,Wr.g.gain.setTargetAtTime(.075*e,t,.1)))}var Bg=(n,e)=>{if(!Et)return;let t=Et.currentTime,i=qv(n);i.g.gain.setTargetAtTime(.1,t,.05),i.g.gain.setTargetAtTime(0,t+e,.14),i.end(t+e+.9)},Vv={toot(){for(let n of[0,.22])Ze(349,n,.16,.15,"square"),Ze(440,n,.16,.11,"square")},beep(){for(let n of[0,.13,.26])Ze(587,n,.08,.13,"square"),Ze(740,n,.08,.1,"square")},posh(){[784,988,1175,1568].forEach((n,e)=>{Ze(n,e*.15,.9,.16,"triangle"),Ze(n*2.76,e*.15,.5,.03),Ze(n/2,e*.15,.5,.08)})},bus(){gn(0,.55,.34,5200,2400,.8);for(let n of[233,294])Ze(n,.34,.42,.14,"square")},meep(){for(let n of[0,.15])Ze(880,n,.09,.12,"square"),Ze(1109,n,.09,.06,"square")},putt(){for(let n=0;n<7;n++)Ze(88,n*.1,.08,.34,"sawtooth",.6),gn(n*.1,.05,.22,700,200,1);Ze(262,.72,.3,.14,"square"),Ze(330,.72,.3,.1,"square")},airhorn(){for(let n of[139,175,208])Ze(n,0,.32,.15,"sawtooth"),Ze(n,.36,.7,.15,"sawtooth")},backing(){for(let n of[0,.42,.84])Ze(1245,n,.22,.09,"square");gn(0,1.1,.1,240,520,2)},whoosh(){gn(0,1.1,.42,300,2100,.9),Ze(120,0,.9,.12,"sawtooth",2.1)},zap(){Ze(220,0,.55,.13,"sawtooth",5.2),Ze(1760,.16,.5,.1,"triangle",.28),[1319,1568,2093,2637].forEach((n,e)=>Ze(n,.5+e*.07,.16,.09,"triangle"))},moo(){Jl(.95,1.1)},ding(){for(let n of[0,.16,.32,.48])Ze(2093,n,.24,.1,"triangle"),Ze(2637,n,.2,.05,"triangle");for(let n of[.8,1])Ze(392,n,.14,.12,"square"),Ze(494,n,.14,.08,"square")},siren(){Bg("siren",3.2)},yelp(){Bg("yelp",2.2)},whoop(){Bg("whoop",1.8)},winch(){for(let n=0;n<8;n++)Ze(150+n*9,n*.075,.06,.13,"square",1.1),gn(n*.075,.035,.16,2200,1200,3);Ze(120,0,.62,.1,"sawtooth",1.5),gn(.66,.06,.5,2600,1400,3),Ze(1180,.66,.42,.1,"triangle",.98),Ze(1770,.66,.26,.05,"triangle",.98)},vroom(){let n=0;for(let[e,t]of[[130,.42],[165,.42],[196,.75]])Ze(e,n,t,.13,"sawtooth",1.9),Ze(e*2,n,t,.05,"square",1.9),gn(n,t,.08,700,2200,1),n+=t},rev(){for(let[n,e]of[[0,.32],[.36,.32],[.72,.62]])Ze(84,n,e,.24,"sawtooth",1.7),Ze(168,n,e,.07,"square",1.7)},roar(){for(let n=0;n<12;n++)Ze(58+22*Math.sin(n*.5),n*.085,.1,.28,"sawtooth",n%2?.8:1.2);gn(0,1,.24,240,800,.8),Ze(110,.95,.5,.16,"sawtooth",.6)},boing(){Ze(220,0,.3,.24,"triangle",2.4),Ze(520,.22,.34,.14,"triangle",.45);for(let n=0;n<5;n++)gn(.55+n*.07,.04,.16,5200,3600,3);[523,659,784].forEach((n,e)=>Ze(n,.6+e*.12,.16,.09,"square"))},snort(){gn(0,.24,.34,520,260,1.4),gn(.32,.3,.38,560,240,1.4),Jl(.7,1)},neigh(){for(let n=0;n<9;n++)Ze(980-n*62+n%2*90,n*.075,.1,.11,"sawtooth",.86);gn(.62,.35,.2,900,420,1.2),[1568,1976,2349,3136].forEach((n,e)=>Ze(n,.25+e*.09,.3,.06,"triangle"))},grumble(){for(let n=0;n<13;n++)Ze(96+26*Math.sin(n*.55),n*.075,.085,.24,"sawtooth",n%2?.8:1.15);Ze(210,.2,.7,.1,"triangle",.55)},rumble(){Yh()}},rp=n=>n in Gv,h1=()=>{Ze(620,0,.3,.16,"triangle",.97),Ze(1130,0,.2,.09,"triangle",.97),Ze(150,0,.12,.3,"sine",.6)},op=n=>(Vv[n]||Vv.toot)(),f1=()=>{for(let n=0;n<9;n++)gn(n*.055,.05,.2,1500+n*130,700,2.2),Ze(150+n*14,n*.055,.04,.09,"square");Ze(420,.52,.12,.14,"triangle",1.5)};var{min:Xv,max:ur,abs:Rr,sin:li,cos:d1,exp:m1,floor:Yv,atan2:YE,PI:bs}=Math,Xr=(n,e,t)=>n<e?e:n>t?t:n,pu=(n,e,t)=>n+(e-n)*t,p1=(n,e)=>1-m1(-n*e),Bo=n=>(n=Xr(n,0,1),n*n*(3-2*n)),Ql=(n=0,e=0,t=0)=>new he(n,e,t);function $v({scene:n,M:e,blob:t,G:i,act:s,X:r,Z:o,seen:l,camera:a,next:u,onward:g,met:m}){let d=new Pt;n.add(d);let y=Mt({lump:.55,freq:.45,round:!0}),_=Mt({lump:.4,freq:.6,round:!0}),T=(He,Ee,Be)=>{let ee=new St(He,Ee);return ee.frustumCulled=!1,Be.add(ee),ee},h=new Ii(1,1);h.rotateX(-bs/2);let f=He=>{let Ee=T(h,si(t,He),d);return Ee.renderOrder=-3,Ee.position.y=.07,Ee},v=1.3,b=4.5,w=new Pt;w.rotation.order="YXZ",w.scale.setScalar(v),d.add(w),T(Xt(e.beeBody),y,w).name="bee";let A=Xt(e.beeWing),M=[0,1].map(He=>{let Ee=T(A,_,w);return Ee.position.set(He?-.42:.42,.74,0),Ee}),p=f(.95),E=Ql(),D=Ql(),R=Ql(),P=Ql(),F=Ql(),L=null;function I(He){let Ee=r(i.run)+i.o,Be=o(i.run)+.3,ee=E.x-Ee,H=E.z-Be,Xe=Math.hypot(ee,H)||1,ct=3.9,$e=i.y+8.4;Xe>ct||E.y>$e||E.y<i.y-1||(E.x=Ee+ee/Xe*ct,E.z=Be+H/Xe*ct,L.how||(m.add(He),Object.assign(L,{how:"bonk",t:0,lock:ee<0?-1:1,high:Xr(E.y,3.5,6.5)}),_s(),Ar(.2),s.count("beebonk")))}function O(He,Ee){let Be=i.mode==="title",ee=Be?kl[0]:u(kl,30);if(w.visible=p.visible=!!ee&&(Be||Rr(ee.at-i.run)<l()),!w.visible)return L=null,0;(!L||L.b!==ee)&&(L={b:ee,lock:null,how:null,t:0,said:!1},E.set(r(ee.at)+ee.side*7,5,o(ee.at+1))),R.copy(E);let H=ee.side,Xe=ee.at-i.run,ct=(Xe-b)/ur(i.speed,4),$e=3.5,ie=bs,be=0,le=0;if(Be)P.set(.64+.03*li(Ee*.7),.36+.05*li(Ee*1.9),.5).unproject(a).sub(a.position).normalize().multiplyScalar(17).add(a.position),P.distanceTo(E)>8&&E.copy(P),$e=7,ie=YE(E.x-a.position.x,E.z-a.position.z)+.35*li(Ee*.8),be=.14*li(Ee*2.6);else if(L.how){let ve=L.t+=He;if(L.how==="bonk"&&ve<1.7){let _e=Bo(ve/.5);P.set(r(i.run+5*_e)+i.o+L.lock*(4.2+2.6*_e),L.high+1.6*li(Xv(1,ve/.7)*bs)-1*_e,o(i.run+3+6*_e)),$e=12,ie=bs+ve*11*(1-.5*_e),be=.9*li(ve*15)*(1-ve/1.7),le=.4*li(ve*12)}else if(L.how==="fed"&&ve<2.6){let _e=ve-L.wait,se=ur(i.run+9,ee.at-14);P.set(r(se)+H*3.2+(_e>0?1.7*li(_e*5.2):0),4.4+(_e>0?1.4*(1-d1(_e*5.2)):0),o(se)),$e=_e>0?9:6,be=_e>0?.4*li(_e*11):0}else if(L.how==="hit"&&ve<1.9){let _e=Bo(ve/.7),se=i.run+b+.2+8.3*_e;P.set(r(se)+pu(L.lock,i.o*.4+3.4*li(ve*4.4),_e),2+2.8*Bo(ve/.45)+.6*_e*li(ve*8),o(se+1.5*_e*d1(ve*4.4))),$e=60,be=.55*li(ve*4.4+1.5)}else if(L.how==="miss"&&ve<.8){let _e=L.lock-i.o;P.set(r(ee.at)+L.lock+(_e<0?-1:1)*ur(0,2.75-Rr(_e)),1.15,o(ee.at)),$e=14,ie=bs+ve*9,be=.4*li(ve*20)}else P.set(r(ur(ee.at,i.run+16))+H*26,15,o(ur(ee.at,i.run+16))),$e=1.7,ie=H>0?-bs/2:bs/2}else if(i.tall||!g()||m.has(ee)){L.lock=null,L.said=!1;let ve=Bo((26-Xe)/14);P.set(r(ee.at)+H*pu(6.6,4.6,ve)+.6*li(Ee*3),5+.5*ve+.4*li(Ee*2.3),o(ee.at+1)),be=.3*ve*li(Ee*7)}else if(ct>2.5)P.set(r(ee.at)+H*(6.4+.9*li(Ee*.9)),5+.45*li(Ee*2),o(ee.at+1));else if(ct>.95){L.said||(L.said=!0,Jg());let ve=Bo((2.5-ct)/.9);P.set(r(ee.at)+pu(H*6.4,i.o*.7+H*1.6,ve),5.2+1.7*ve+.25*li(Ee*9),o(ee.at+1)),$e=5,be=.28*ve*li(Ee*13),le=-.25*ve}else{L.lock===null&&(L.lock=Xr(i.o+i.vo*.12,-6.5,6.5),F.copy(E),F.z-=o(ee.at));let ve=Xr((.95-ct)/.95,0,1),_e=ve*ve*(2.2-1.2*ve);if(P.set(pu(F.x,r(ee.at)+L.lock,Bo(ve*1.15)),pu(F.y,2,_e),o(ee.at)+pu(F.z,0,ve)),$e=60,le=-.75*li(Xv(1,ve*1.2)*bs),Xe<b+.1){let se=Rr(i.o-L.lock)<2.3?"hit":"miss";m.add(ee),L.how=se,L.t=0,se==="hit"?(s.spill(),s.hop(3),i.shock=.9,s.slow(8,.4),s.count("bee")):(s.puffs(P.set(r(ee.at)+L.lock,.3,o(ee.at)),7),fs(),s.count("beemiss")),P.copy(E)}}E.lerp(P,p1($e,He)),i.tall&&!Be&&I(ee);let c=Xr((E.x-R.x)/ur(He,.001)*.05,-.6,.6);w.position.copy(E);let N=(ie-w.rotation.y)%(2*bs);N>bs&&(N-=2*bs),N<-bs&&(N+=2*bs);let C=p1(8,He);w.rotation.y+=N*C,w.rotation.z+=(be+c-w.rotation.z)*C,w.rotation.x+=(le-w.rotation.x)*C;let j=.3+.62*li(Ee*47);M[0].rotation.z=j,M[1].rotation.z=bs-j;let fe=E.y/Pn[1],de=Xr(4.4-E.y*.3,1.6,3.8);return p.position.x=E.x-Pn[0]*fe*.5,p.position.z=E.z-Pn[2]*fe*.5,p.scale.set(de,1,de),Be?0:Xr(1.15-Rr(Xe)/34,0,1)*(L.lock!==null&&!L.how?1.4:1)}let V=8,B=1.16,K=1.12,z=new Pt;d.add(z);let k=["#f58cc2","#a67be2","#5ea9ee"].map(He=>Xt(Mr(e.grubSeg,"grub",He))),q=Object.assign(T(Xt(Mr(e.grubHead,"grub","#f58cc2")),_,z),{name:"grubHead"}),Q=(He,Ee,Be)=>{let ee=new Ji(He,Ee,Be);return ee.frustumCulled=!1,z.add(ee),ee};q.rotation.order="YXZ";let X=k.map(He=>Object.assign(Q(He,_,3),{name:"grubSeg"})),x=Q(h,si(t,.8),V+1),oe=Array.from({length:V+1},(He,Ee)=>({row:Ee?X[Ee%3]:null,at:Yv((Ee-1)/3),sq:0,v:0,x:0,y:0})),ue=new Dn,xe=new ni,te=Ql(),Ve=Ql(0,1,0);x.renderOrder=-3,X.forEach((He,Ee)=>{He.count=oe.filter(Be=>Be.row===He).length});let je=null,Je=.7,zt=He=>{He.v+=11,je&&!je.t&&(je.t=.001)};function wt(He,Ee){let Be=i.mode==="title",ee=Be?null:u(fa,24);if(z.visible=!!ee&&Rr(ee.at-i.run)<l(),!z.visible){je=null;return}if(!je||je.g!==ee){je={g:ee,o:-8.5,over:null,t:0,shy:0,f:i.f};for(let de of oe)de.sq=de.v=0}let H=ee.dir,Xe=(i.run-ee.at)*i.f,ct=-Xe/ur(i.speed,4);je.f!==i.f&&!(i.turn>0)&&(je.f=i.f,Rr(Xe)>5&&(je.over=null,je.t=0));let $e=fa.indexOf(ee),ie=0;i.f<0?ie=Xe>8||je.o>Je+.4?1.6:0:Xe<-9?ie=Xr((Je-je.o)/ur(ct-.7,.15),0,2.4):Xe>8&&(ie=1.6),je.o+=ie*He,je.over===null&&Xe>-4.6&&(je.over=!i.tall&&H*i.o<je.o+2&&H*i.o>je.o-11,je.over||s.count("dodge")),je.over&&je.t===0?Xe<-2.2?(i.y=ur(i.y,.75*Bo((Xe+4.6)/2.4)),i.vy=0,i.nose=.42):(je.t=.001,i.y=ur(i.y,.75),i.vy=6.6,i.nose=0,s.party(1.1),_s(),Ar(),s.count("bounce")):je.t>0&&(je.t+=He);let be=je.over===!1&&Xe>-8&&Xe<5?ur(0,je.o+2.1-H*i.o):0;je.shy+=(be-je.shy)*p1(14,He);let le=Ee*5.2,c=Xr(ie,0,1),N=je.t>0?m1(-je.t*1.6):0,C=o(ee.at),j=r(ee.at);oe.forEach((de,ve)=>{let _e=je.o-je.shy*m1(-ve*.5)-(ve?1.36+(ve-1)*B:0)-.1*li(le-ve*.8)*c,se=j+H*_e,Pe=i.tall&&Rr(Xe)<3.6&&Rr(H*_e-i.o)<2.8?.36*Bo((3.6-Rr(Xe))/1.2):je.over&&Xe>-3.4&&Xe<2.8&&Rr(H*_e-i.o)<1.7?.42*Bo((Xe+3.4)/1.6):0;de.v+=((Pe-de.sq)*260-de.v*11)*He,de.sq+=de.v*He;let re=Xr(de.sq,-.25,.5),st=C+.45*li(ve*.75+.6)*(ve?1:0),Z=.16*ur(0,li(le-ve*.8))*c+N*.3*Rr(li(je.t*13-ve*.7));de.x=se,de.y=Z,de.z=st,te.set(K*(1+re*.55),K*(1-re),K*(1+re*.55)),de.row?de.row.setMatrixAt(de.at,ue.compose(D.set(se,Z,st),xe.setFromAxisAngle(Ve,-H*bs/2),te)):(q.position.set(se,Z,st),q.scale.copy(te)),x.setMatrixAt(ve,ue.compose(D.set(se-.35,.07,st-.2),xe.identity(),te.set(ve?2.5:2.9,1,ve?2.4:2.8)))});for(let de of[...X,x])de.instanceMatrix.needsUpdate=!0;let fe=Bo((Xe+24)/12)*(Xe<6?1:0);q.rotation.y=-H*bs/2*(1-fe)+-H*bs*.92*fe,q.rotation.x=.1*li(Ee*2.3)*c,q.rotation.z=N*.25*li(je.t*12),!(!i.tall||Xe<-3||Xe>3||je.t)&&(je.t=.001,Ar())}let mt=58,It=["#f58cc2","#5ea9ee","#ffb04a"].map(He=>Xt(Mr(e.flutter,"flutter",He))),qe=Xt(e.flutterBody),Le=[0,1,2].map(He=>{let Ee=new Pt,Be=[0,1].map(()=>T(It[He%3],_,Ee));return T(qe,_,Ee),Ee.rotation.order="YXZ",d.add(Ee),Be[0].position.x=.05,Be[1].position.x=-.05,{g:Ee,w:Be,shade:f(.6)}}),Ne=(He,Ee)=>{let Be=li(He*91.7+Ee*47.3)*9301.7;return Be-Yv(Be)};function rt(He,Ee){let Be=i.mode==="title"||i.back?130:8,ee=Math.ceil((i.s-Be)/mt),H=Tt.uWet.value>0;Le.forEach((Xe,ct)=>{let $e=ee+((ct-ee)%3+3)%3,ie=($e%11+11)%11,be=$e*mt;if(Xe.g.visible=Xe.shade.visible=!H&&Rr(be-i.s)<l(),!Xe.g.visible)return;let le=Ee*.7+ie*2,c=$e%2?1:-1,N=vn(be)+c*(8.6+1.2*Ne(ie,1))+1.7*li(le),C=3.4+1.6*Ne(ie,2)+.7*li(le*2.1)+.12*li(Ee*15+ct),j=-be+1.7*d1(le*.8),fe=.95*Rr(li(Ee*8.5+ct*1.3))+.12;Xe.g.position.set(N,C,j),Xe.g.rotation.set(.5,le*.6+ie,.2*li(le)),Xe.g.scale.setScalar(1.15),Xe.w[0].rotation.z=fe,Xe.w[1].rotation.z=bs-fe,Xe.shade.position.set(N-Pn[0]*C*.6,.07,j-Pn[2]*C*.6),Xe.shade.scale.set(1.5,1,1.5)})}return{root:d,step(He,Ee){let Be=O(He,Ee);wt(He,Ee),rt(He,Ee),hu(Be)},fresh(){L=je=null,hu(0)},solids(He){w.visible&&L&&i.mode!=="title"&&He(E.x,E.z,1.6,E.y-1.1,E.y+1.1,()=>{E.y=ur(1.2,E.y-.7)},null),z.visible&&oe.forEach((Ee,Be)=>He(Ee.x,Ee.z,Be?.9:1.02,Ee.y,Ee.y+(Be?1.66:2.32)*(1-Xr(Ee.sq,-.2,.4)),zt,Ee))},hungry(He){let Ee=L&&!L.how&&!m.has(L.b)&&w.visible?L.b:null,Be=Ee?(Ee.at-i.run-b)/ur(i.speed,4):9;return Be<He&&Be>.12?Ee:null},feed(He){L.how="fed",L.t=0,L.wait=He},mouth(He){return He.set(E.x,E.y-.5,E.z)},shift(He){E.z+=He},drift(He){return fa.forEach((Ee,Be)=>{let ee=Ee.at-i.run;ee<34&&ee>-5&&(He=i.plan.grub===Be?Xr(He,-1,0)*Ee.dir:Ee.dir*5.6)}),kl.forEach(Ee=>{let Be=Ee.at-i.run;Be<24&&Be>-3&&(He=0)}),He},showAll(He){for(let Ee of d.children)Ee.visible=He},test:{get fly(){return L},get walk(){return je},bee:w,parts:oe,p:E}}}var{min:ec,max:tr,abs:qs,sin:fi,cos:Ho,exp:x1,floor:g1,atan2:Jv,PI:sl,random:ji,hypot:Zv}=Math,tc=mn*2+Sr,Wo=(n,e,t)=>n<e?e:n>t?t:n,Vo=(n,e,t)=>n+(e-n)*t,ho=(n,e)=>1-x1(-n*e),fo=n=>(n=Wo(n,0,1),n*n*(3-2*n)),rl=(n=0,e=0,t=0)=>new he(n,e,t),y1=2.1;function Kv({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:l,Z:a,seen:u,camera:g,next:m,onward:d,met:y}){let _=new Pt;n.add(_);let T=Mt({lump:.42,freq:.55,round:!0}),h=Mt({lump:.5,freq:.13,round:!0}),f=(ye,Qe,Ue)=>{let at=new St(typeof ye=="string"?Xt(e[ye]):ye,Qe);return typeof ye=="string"&&(at.name=ye),at.frustumCulled=!1,Ue.add(at),at},v=new Ii(1,1);v.rotateX(-sl/2);let b=(ye,Qe,Ue,at=_)=>{let bt=new Ji(ye,Qe,Ue);return bt.frustumCulled=!1,at.add(bt),bt},w=ye=>{let Qe=Il[ye],Ue=12,at=new Ii(Qe*2,Qe*2,Ue,Ue),bt=Object.keys(Il).indexOf(ye),Ut=at.attributes.uv;at.rotateX(-sl/2);for(let Ot=0;Ot<Ut.count;Ot++)Ut.setXY(Ot,(bt%4+Ut.getX(Ot))/4,(3-g1(bt/4)+Ut.getY(Ot))/4);let Vt=f(at,si(i,.6),_);return Vt.position.y=.06,Vt.renderOrder=-4,Vt},A=new Dn,M=new ni,p=new ls,E=rl(),D=rl(),R=rl(),P=()=>r.mode==="collect",F=(ye,Qe)=>{let Ue=fi(ye*91.7+Qe*47.3)*9301.7;return Ue-g1(Ue)},L=(ye,Qe,Ue,at,bt,Ut,Vt=0,Ot=0,kt=0)=>ye.setMatrixAt(Qe,A.compose(D.set(Ue,at,bt),M.setFromEuler(p.set(Vt,Ot,kt)),E.set(Ut,Ut,Ut))),I=44,O=["#46a04a","#7dc84c"].map(ye=>b(Xt(Mr(e.jungleLeafFar,"jungle",ye)),T,I/2)),V=Array.from({length:I},()=>({t:9,life:1}));function B(ye,Qe,Ue,at,bt,Ut,Vt=0){for(let Ot of V){if(!ye)break;if(Ot.t<Ot.life)continue;ye--;let kt=ji()*6.283;Object.assign(Ot,{t:0,life:1.1+ji()*.8,x:Qe+(ji()-.5)*bt,y:Ue+(ji()-.5)*bt*.6,z:at+(ji()-.5)*2,vx:Ho(kt)*Ut,vy:Ut*(.3+ji()*.7),vz:fi(kt)*Ut+Vt,r:ji()*6,w:(ji()-.5)*12,k:.32+ji()*.3,fall:Vt?1.5:7})}}function K(ye){let Qe=[0,0];V.forEach((Ue,at)=>{if(Ue.t+=ye,Ue.t>=Ue.life)return;Ue.vy-=Ue.fall*ye,Ue.vx*=x1(-.8*ye),Ue.x+=Ue.vx*ye,Ue.y=tr(.1,Ue.y+Ue.vy*ye),Ue.z+=Ue.vz*ye,Ue.r+=Ue.w*ye;let bt=at%2;L(O[bt],Qe[bt]++,Ue.x,Ue.y,Ue.z,Ue.k*ec(1,Ue.t*8,(Ue.life-Ue.t)*4),Ue.r,Ue.r*.7,Ue.r*.4)}),O.forEach((Ue,at)=>{Ue.count=Qe[at],Ue.visible=Qe[at]>0,Ue.instanceMatrix.needsUpdate=!0})}let z={p:0,swell:0,wind:0},k=null;function q(ye){let Qe=z.p%1;z.p+=ye/6.8;let Ue=z.p%1,at=Ue<.42?fo(Ue/.42):1-fo((Ue-.5)/.42),bt=tc-r.run,Ut=r.mode==="title"?.35:fo((170-bt)/95),Vt=r.mode==="title"?.35:.35+.65*fo((190-bt)/150);!(k&&k.big>0)&&le.wake<.2&&(Ue<Qe&&j0(!0,Vt),Qe<.5&&Ue>=.5&&j0(!1,Vt));let Ot=k?k.big:0;z.swell+=(Ot-z.swell)*ho(Ot>z.swell?3:9,ye),z.wind+=((k?k.wind:0)-z.wind)*ho(k&&k.wind>0?14:3,ye),Tt.uHeave.value.set((.75+1.75*at)*(1-.8*Ut)+1.5*z.swell,0,.0028,z.wind*(1+.13*fi(Tt.uTime.value*11)))}let Q=1.12,X=-1.7,x=(ye,Qe)=>{let Ue=new Pt,at=new Pt;_.add(Ue),Ue.scale.setScalar(ye),Ue.add(at);let bt=(En,Rt)=>f(Xt(Qe?Qe(e[En]):e[En]),T,Rt),Ut=[bt("walker",at)],Vt=[bt("walkerFar",at)],Ot=new Pt;Ot.position.set(0,2.9,.93),at.add(Ot);let kt=f("walkerEyes",T,Ot),Ft=f("walkerLids",T,Ot),_n=f("walkerLidsFar",T,Ot),Ht=[-.5,.5].map(En=>{let Rt=f("walkerLeg",T,Ue);return Rt.position.x=En,Rt}),fn=[-1,1].map(En=>{let Rt=new Pt;return at.add(Rt),Ut.push(bt("walkerArm",Rt)),Vt.push(bt("walkerArmFar",Rt)),Rt.position.set(En*.82,2.95,.15),Rt.rotation.y=En<0?sl:0,Rt});return{g:Ue,body:at,eyes:kt,lids:Ft,lids2:_n,legs:Ht,arms:fn,whole:Ut,rough:Vt,size:ye,shade:w("walker"),up:0,vu:0,eye:0,raise:[0,0]}},oe=ye=>{let Qe=ye.col.slice();for(let Ue=0;Ue<Qe.length;Ue+=4){let[at,bt,Ut]=[Qe[Ue],Qe[Ue+1],Qe[Ue+2]];if(bt>at*1.15&&bt>110){let Vt=Wo((at-40)/75,0,1);Qe[Ue]=Vo(214,255,Vt),Qe[Ue+1]=Vo(96,146,Vt),Qe[Ue+2]=Vo(190,214,Vt)}}return{...ye,col:Qe}},ue=x(Q,null),xe=x(.52,oe),te=null,Ve=new Pt,je=Mt({lump:.5,freq:.62,glow:.1});_.add(Ve),[[0,.52,0],[-.52,.12,.16],[.52,.12,.1]].forEach(([ye,Qe,Ue],at)=>{let bt=f(s.coin,je,Ve);bt.position.set(ye,Qe,Ue),bt.rotation.z=[0,.35,-.35][at]});let Je=0;function zt(ye,Qe,Ue,at,bt,Ut,Vt,Ot,kt,Ft,_n){ye.vu+=(((Ot?1:0)-ye.up)*150-ye.vu*11)*kt,ye.up+=ye.vu*kt,ye.eye+=((Ot?1:0)-ye.eye)*ho(11,kt);let Ht=Wo(ye.vu*.035,-.12,.12),fn=fi(Ft*.9+ye.size*9)>.988;ye.g.position.set(Qe,at,Ue),ye.g.rotation.y=bt,ye.body.position.y=ye.up+.1*qs(fi(Vt))*Ut,ye.body.rotation.z=.09*fi(Vt)*Ut+.02*fi(Ft*1.1),ye.body.scale.set(1-Ht*.5,1+Ht,1-Ht*.5),ye.eyes.visible=ye.eye>.15&&!fn,ye.eyes.scale.set(1,tr(.12,ye.eye),1),ye.lids2.visible=!ye.eyes.visible&&ye.far,ye.lids.visible=!ye.eyes.visible&&!ye.far;for(let En of ye.whole)En.visible=!ye.far;for(let En of ye.rough)En.visible=ye.far;ye.legs.forEach((En,Rt)=>{let ci=Vt+Rt*sl;En.position.y=ye.up+tr(0,Ho(ci))*.22*Ut,En.rotation.x=fi(ci)*.55*Ut,En.visible=ye.up>.05}),ye.arms.forEach((En,Rt)=>{let ci=_n&&_n[0]===(Rt?1:-1)?_n[1]:0;ye.raise[Rt]+=(ci-ye.raise[Rt])*ho(12,kt),En.rotation.z=-1.25+.25*fi(Vt+Rt*sl)*Ut+ye.raise[Rt]}),ye.shade.position.set(Qe,.06,Ue),ye.shade.scale.setScalar(ye.size*(1-ec(.5,at*.08)))}function wt(ye,Qe){let Ue=r.mode==="title"?null:m(Ol,26),at=!!Ue&&qs(Ue.at-r.run)<u();for(let Ie of[ue,xe])Ie.g.visible=Ie.shade.visible=at;if(!at){te=null,Je=0,Ve.visible=!1;return}if(!te||te.g!==Ue){te={g:Ue,o:-11,y:0,vy:0,how:null,five:!1,said:!1,stride:0,f:r.f,calm:0,aside:0};for(let Ie of[ue,xe])Ie.up=Ie.vu=Ie.eye=0}let bt=Ue.dir,Ut=(r.run-Ue.at)*r.f,Vt=-Ut/tr(r.speed,4),Ot=Ut>-54||te.said;Ot&&!te.said&&(te.said=!0,n1()),te.f!==r.f&&!(r.turn>0)&&(te.f=r.f,qs(Ut)>7&&(te.how=null,te.five=!1));let kt=0;te.how==="bump"?kt=Wo((te.aside-te.o)*9,-15,15):ue.up>.8&&(kt=r.f<0||Ut>6?te.o<12.5?2.4:0:Ut<-6.5?Wo((X-te.o)/tr(Vt-.6,.15),0,3.6):0),te.o+=kt*ye,te.stride+=(2+ec(9,qs(kt))*2.2)*ye*(qs(kt)>.05?1:0);let Ft=bt*r.o,_n=Ft>te.o+2.3||Ft<te.o-5.6,Ht=d()&&!r.tall&&(!y.has(Ue)||te.five);te.calm=tr(0,(te.calm||0)-ye),!te.how&&Ut>-5&&(te.how="pass",_n&&Ht&&!te.five&&o.count("dodge")),!P()&&te.how==="pass"&&_n&&Ht&&!te.five&&Ut<-1&&(te.five=!0,y.add(Ue)),Ot&&[[0,0,r.tall?2.7:2.15],[-3.5,1.1,r.tall?2.3:1.7]].forEach(([Ie,Ae,Ce])=>{let Ye=Ft-(te.o+Ie),Ct=-3.6-Ae*r.f-(r.tall?.6:0),Fe=Ye<0?-1:1;if(!(qs(Ye)>=Ce||te.y>2||Ut<Ct||Ut>2.4)){if(Ut>-1.6){r.o+=bt*Fe*(Ce-qs(Ye))*ho(16,ye),r.vo*bt*Fe<0&&(r.vo=0);return}te.calm>0||(te.calm=.7,te.how="bump",te.five=!1,te.aside=r.f<0?tr(te.o,Ft+8):ec(te.o-2,Ft-4.6),te.vy=7.5,ue.vu-=7,xe.vu-=7,o.bump(),B(16,l(Ue.at)+bt*te.o,4.6,a(Ue.at)+1.5*r.f,4,4),y.has(Ue)||o.spill(),y.add(Ue),Ar(),o.count("bump"))}}),(te.vy||te.y>0)&&(te.vy-=25*ye,te.y+=te.vy*ye,te.y<=0&&(te.y=te.vy=0,ue.vu-=5,xe.vu-=5,fs())),te.five&&!te.done&&Ut>-.8&&(te.done=!0,o.hand(R),B(9,R.x,R.y,R.z,.8,3.4),jh(),o.treat(Ve.position,3),o.party(1.1),o.count("five"),ue.vu+=6,xe.vu+=7),ue.far=xe.far=qs(Ut)>58;let fn=Wo(qs(kt),0,1),En=fo((Ut+26)/16)*(Ut<5?1:0),Rt=bt*Vo(.95,.12,En)*(fn||En?1:.3),ci=Ot&&ue.up>.6&&Ut<1.6&&!r.tall&&d()&&te.how!=="bump",Bn=ci?[bt,te.five&&Ut>-3.4?.36:1.15+.12*fi(Qe*8)]:Ut>0&&Ut<14?[bt,1.7+.35*fi(Qe*9)]:null,Vi=l(Ue.at)+bt*te.o,Ti=a(Ue.at);zt(ue,Vi,Ti,te.y,Rt,fn,te.stride,Ot,ye,Qe,Bn);let pi=ci&&!te.done&&(te.five||!y.has(Ue));if(Je+=((pi?1:0)-Je)*ho(pi?9:30,ye),Ve.visible=Je>.03,Ve.visible){let Ie=ue.arms[bt>0?1:0];Ie.updateWorldMatrix(!0,!1),Ie.localToWorld(Ve.position.set(2,1.25,0)),Ve.position.y+=.35,Ve.position.z+=.65,Ve.rotation.set(0,.5*fi(Qe*2.2),.05*fi(Qe*3)),Ve.scale.setScalar(1.5*Je)}let U=te.o-3.5,ce=te.o>-10.9?fn:0;zt(xe,l(Ue.at)+bt*U,Ti+1.1,te.y*.8+.22*qs(fi(te.stride*1.9))*ce,Rt,ce,te.stride*1.9,Ot&&Ut>-48,ye,Qe+1,Ut>-20&&Ut<14?[bt,1.6+.4*fi(Qe*11)]:null)}let mt=ye=>{ye.vu-=7,B(5,ye.g.position.x,4.6*ye.size,ye.g.position.z+1,3*ye.size,3)},It=Array.from({length:9},()=>({x:0,y:0,z:0})),qe=[rl(),rl(),rl(),rl()],Le=new Pt;_.add(Le),f("crocTail",Mt({lump:.5,freq:.3,round:!0,neck:qe}),Le);let Ne=9,rt=b(v,si(t,.62),Ne);rt.renderOrder=-3;let He=17.5,Ee=null,Be=rl();function ee(ye,Qe){let Ue=r.mode==="title"?null:m(zl,26),at=!!Ue&&qs(Ue.at-r.run)<u();if(Le.visible=rt.visible=at,!at){Ee=null;return}(!Ee||Ee.q!==Ue)&&(Ee={q:Ue,how:null,phi:1.1,h:1.2,jump:!1,n:0});let bt=Ue.side,Ut=(r.run-Ue.at)*r.f,Vt=-Ut/tr(r.speed,4),Ot=d()&&!Ee.how&&!y.has(Ue),kt=.55,Ft=17.8;Ee.jump&&Ot&&o.hang(Vt);let _n=(Ee.how?-1:1)*(1.1+.1*fi(Qe*1.3)),Ht=1.1+.45*fi(Qe*1.9),fn=4,En=3.2,Rt=bt*r.o>-1.7;if(Ot&&Vt<3.6&&Vt>kt){let Ti=(3.6-Vt)*2.75;_n=1-.42*(.5-.5*Ho(Ti)),Ht=5+.5*fi(Ti),En=6.4,fn=7;let pi=g1(Ti/sl);pi>Ee.n&&(Ee.n=pi,pi%2&&Q0(.5))}else if((Ot||Ee.how)&&Vt<=kt&&Vt>-kt){Ee.sung||(Ee.sung=!0,Q0(1));let Ti=(kt-Vt)/(2*kt);_n=Vo(1,-1,fo(Ti)),Ht=Vo(4.4,r.tall?.9:P()&&(Rt||Ee.jump)?2.75:1.35,fo(Ti*2.6)),En=4.6,fn=40}Ot&&r.tall&&Vt<.36&&(Ee.leap||(Ee.leap=!0,o.hop(6.6))),Ot&&Vt<.03&&(y.add(Ue),r.tall?Ee.how="over":Ee.jump?(Ee.how="over",o.mateHead(R),o.treat(R.setY(R.y-1),3),o.party(1.2),o.count("over")):Rt?(Ee.how="swish",r.whirl=1.5,o.spill(),o.hop(4.6),o.slow(5,1),r.shock=1.3,_s(),_a(),o.count("swish")):(Ee.how="miss",o.count("missed")));let ci=ho(fn,ye);Ee.phi+=(_n-Ee.phi)*ci,Ee.h+=(Ht-Ee.h)*ci,Ee.arch=(Ee.arch??En)+(En-(Ee.arch??En))*ho(fn,ye);let Bn=Ee.phi,Vi=.1*fi(Qe*2.1);Le.position.set(l(Ue.at)+bt*He,0,a(Ue.at)),Le.rotation.y=bt*sl/2,qe[0].set(0,-.2,0),qe[1].set(bt*fi(Bn*.35)*Ft*.3,Ee.arch,-Ho(Bn*.35)*Ft*.3),qe[2].set(bt*fi(Bn*.75+Vi)*Ft*.72,Ee.arch*.75+Ee.h*.4,-Ho(Bn*.75+Vi)*Ft*.72),qe[3].set(bt*fi(Bn)*Ft,Ee.h,-Ho(Bn)*Ft);for(let Ti=0;Ti<Ne;Ti++){let pi=(Ti+.5)/Ne,U=1-pi,ce=It[Ti];Be.set(0,0,0).addScaledVector(qe[0],U*U*U).addScaledVector(qe[1],3*U*U*pi).addScaledVector(qe[2],3*U*pi*pi).addScaledVector(qe[3],pi*pi*pi);let Ie=Le.position.x+bt*Be.z,Ae=Le.position.z-bt*Be.x,Ce=Be.y/Pn[1],Ye=Vo(4.2,2,pi)*(1+Be.y*.05);ce.x=Ie,ce.y=Be.y,ce.z=Ae,rt.setMatrixAt(Ti,A.compose(D.set(Ie-Pn[0]*Ce*.6,.075,Ae-Pn[2]*Ce*.6),M.identity(),E.set(Ye,1,Ye)))}rt.instanceMatrix.needsUpdate=!0}let H=new Pt;_.add(H);let Xe=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([ye,Qe,Ue])=>{let at=f("curl",Mt({lump:.4,freq:.6,round:!0,glow:.16}),H);return at.position.set(ye,Qe,0),at.scale.setScalar(Ue),at}),ct=f(v,si(t,.7),_);ct.renderOrder=-3,ct.position.y=.07;let $e=f(s.hatBush,T,_),ie={t:9};function be(ye,Qe){let Ue=r.mode==="title"?null:m(Lh,24);if($e.visible=ie.t<2,$e.visible){let Ft=ie.t+=ye,_n=ec(1,Ft/1.7);$e.position.set(ie.x+ie.s*4.5*_n,ie.y+5.5*Ft-2.2*Ft*Ft,ie.z+(4+9*Ft)*Ft),$e.rotation.set(Ft*5,Ft*7,Ft*3),$e.scale.setScalar(ec(1,(2-Ft)*4))}if(!Ue||qs(Ue.at-r.run)>110){k=null,H.visible=ct.visible=!1;return}(!k||k.q!==Ue)&&(k={q:Ue,n:0,big:0,wind:0,how:null,held:!1,lock:null,t:0});let at=k,bt=(Ue.at-r.run)/tr(r.speed,4);if(d()&&!at.how&&!y.has(Ue)){for(let[Ft,_n,Ht]of[[1,5,.35],[2,3.9,.65],[3,2.8,1]])bt<_n&&at.n<Ft&&(at.n=Ft,at.big=Ht,at.wind=-.35*Ft,e1(Ft));bt<1.55&&at.n===3&&(at.n=4,at.big=0,at.wind=1.5,at.t=0,r.quake=1,t1(),st.wake=3,at.lock=Wo(r.o+r.vo*.15,-6,6)),at.n<4&&at.n>1&&ji()<ye*9*at.n&&B(1,l(r.run+8)+(ji()-.5)*22,2+ji()*4,a(r.run+4+ji()*16),1,.6,-13),at.n===4&&bt<.02&&(at.how=r.tall?"pass":qs(r.o-at.lock)>2.7?"miss":at.held?"held":"blown",y.add(Ue),at.how==="held"?(o.mateHead(R),o.treat(R.setY(R.y+.8),3),o.party(1.2),Ar(),o.count("held")):at.how==="blown"?(o.mateHead(R),r.shock=1.4,o.slow(5,.9),B(8,R.x,R.y,R.z,2,3),zo(),r.hat?($e.geometry=s[r.hat],Object.assign(ie,{t:0,x:R.x,y:R.y,z:R.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat")):o.count("blown")):o.count("miss"))}else!at.how&&at.n<4&&(at.n=0,at.big=at.wind=0);if(at.n===4&&(at.t+=ye,at.wind=1.5*x1(-tr(0,at.t-.9)*2.4),at.t<1.5)){for(let Ft=0;Ft<2;Ft++)if(ji()<.55){let _n=34+ji()*14;B(1,l(r.run+_n)+(ji()-.5)*26,1+ji()*5,a(r.run+_n),1,1.2,30+ji()*10)}}let Vt=at.n===4?at.how?at.t0=(at.t0??0)-ye*34:bt*(tr(r.speed,4)+24):99;if(H.visible=ct.visible=at.n===4&&Vt>-22&&Vt<60&&at.lock!==null,!H.visible)return;let Ot=r.run+Vt,kt=ec(1,at.t*5);H.position.set(l(Ot)+at.lock,1.75+.15*fi(Qe*17),a(Ot)),H.scale.setScalar(1.25*kt),Xe.forEach((Ft,_n)=>{Ft.rotation.z=-Qe*(9+_n*2)+_n}),ct.position.x=H.position.x,ct.position.z=H.position.z,ct.scale.set(5*kt,1,3.4*kt),ji()<ye*26&&B(1,H.position.x,1.6,H.position.z,3,2,20)}let le={wake:0,look:[0,0],lids:[.42,.42]},c=new Pt;_.add(c);let N=f("crocFace",h,c),C=f("crocFaceFar",h,c),j=w("crocFace"),fe=.46,de=Mt({lump:.18,freq:.3,round:!0,glow:.06}),ve=["crocEye","crocLid","crocEyeFar","crocLidFar"].map(ye=>Xt(e[ye])),_e=[-5.1,5.1].map(ye=>{let Qe=new Pt;Qe.position.set(ye,6.7,-4.6),c.add(Qe);let Ue=f("crocEye",de,Qe),at=f("crocLid",h,Qe);return Ue.rotation.order="YXZ",{g:Qe,ball:Ue,lid:at,open:0,v:0}}),se=b(Xt(e.zed),Mt({lump:.4,freq:.6,round:!0,glow:.22}),3);function Pe(ye,Qe){let Ue=tc-r.run,at=r.mode!=="title"&&Ue<u();if(c.visible=j.visible=se.visible=at,!at){le.wake=0;return}let bt=l(tc),Ut=a(tc)-Rg,Vt=r.chestT||0,Ot=r.stage;N.visible=Ue<90,C.visible=!N.visible;for(let Ht of _e)Ht.ball.geometry=ve[N.visible?0:2],Ht.lid.geometry=ve[N.visible?1:3];c.position.set(bt,0,Ut),j.position.set(bt,.06,Ut),c.scale.set(1,1+.018*fi(z.p*2*sl-.6),1);let kt=0,Ft=0;if(Ot==="go")kt=Ue<46&&Ue>27?.34:0;else if(Ot==="chest")kt=Vt>2&&Vt%4>2.9?.3:0;else if(Ot==="open")kt=Vt<.8?0:1,Vt>2.05&&Vt<2.4&&(kt=0),Vt>.8&&Vt<.8+ye*1.5&&Kl(),Vt>2.05&&Vt<2.05+ye*1.5&&ep();else if(Ot==="end"){let Ht=(Vt+.6)%5;kt=Ht>4.4&&Ht<4.7?0:.85,Ht>4.4&&Ht-ye<=4.4&&ep()}else Ot==="leap"&&(kt=Vt<2.7?1:0,Ft=Vt<2.6?1:0);let _n=Ot==="open"?Vt>.7:Ot==="end"||Ot==="leap"&&Vt<2.7;le.wake+=((_n?1:0)-le.wake)*ho(5,ye),Ot==="open"&&Vt>.6&&!le.told&&(le.told=!0,st.wake=6),Ot==="go"&&(le.told=!1),R.set(l(r.run)+r.o,1.6,a(r.run)),_e.forEach((Ht,fn)=>{let En=fn?kt:Ft;Ht.v+=((En-Ht.open)*190-Ht.v*22)*ye,Ht.open+=Ht.v*ye,Ht.lid.rotation.x=Vo(fe,-.72,Wo(Ht.open,0,1.1));let Rt=R.x-(bt+Ht.g.position.x),ci=R.y-6.7,Bn=R.z-(Ut-4.6),Vi=Wo(Jv(Rt,Bn),-.45,.45),Ti=Wo(-Jv(ci,Zv(Rt,Bn)),-.2,.26),pi=ho(6,ye);Ht.ball.rotation.y+=(Vi-Ht.ball.rotation.y)*pi,Ht.ball.rotation.x+=(Ti-Ht.ball.rotation.x)*pi});for(let Ht=0;Ht<3;Ht++){let fn=(Qe/5.4+Ht/3)%1,En=fo(fn*5)*fo((1-fn)*4)*(1-le.wake)*(.8+1.7*fn);L(se,Ht,bt+8.6+3.2*fn+.7*fi(fn*9+Ht),9.4+9*fn,Ut-3+2*fn,En,0,.25*fi(Qe+Ht),.22*fi(Qe*1.4+Ht*2))}se.instanceMatrix.needsUpdate=!0}let re=Mt({backdrop:!0,up:!0,round:!0,lump:.07,freq:.3,haze:0,glow:.13}),st={wake:0,next:9,flick:0},Z=new Pt;_.add(Z);let Oe=["moonCat","moonShut","moonOpen","moonTail"].map(ye=>{let Qe=f(ye,re,Z);return Qe.renderOrder=-9.5,Qe}),[,ot,et,yt]=Oe;yt.position.set(2.7,-4,-.6);let dt=[.05,.088,4.9],Lt=[-1.925,.034,3.3];Z.rotation.order="YXZ";function tt(ye,Qe){Z.visible=Tt.uStorm.value<.3&&!Tt.uMist.value,Tt.uMoon.value=Z.visible?1:0;let[Ue,at,bt]=r.mode==="title"?Lt:dt;R.set(fi(Ue)*Ho(at),fi(at),-Ho(Ue)*Ho(at)),Tt.uSunDir.value.copy(R),Z.position.copy(g.position).addScaledVector(R,300),Z.rotation.set(at,-Ue,0),Z.scale.setScalar(bt),st.wake=tr(0,st.wake-ye),(st.next-=ye)<0&&(st.next=13+ji()*10,st.wake=tr(st.wake,1.8));let Ut=st.wake>0;st.flick+=((Ut?1:0)-st.flick)*ho(4,ye),et.visible=Ut,ot.visible=!Ut,yt.rotation.z=.16*st.flick*fi(Qe*2.6)}let jt=24,Ke=3.4,gt=b(Xt(e.crumbFar),Mt({lump:.4,freq:.6,round:!0,glow:.62,tint:[1,.8,.3]}),jt);function on(ye){if(gt.visible=Tt.uWet.value===0,!gt.visible)return;let Qe=Math.ceil((r.s-(r.mode==="title"||r.back?72:8))/Ke);for(let Ue=0;Ue<jt;Ue++){let at=Qe+((Ue-Qe)%jt+jt)%jt,bt=(at%141+141)%141,Ut=at*Ke,Vt=ye*(.5+.3*F(bt,3))+bt,Ot=vn(Ut)+(bt%2?1:-1)*(6.4+5*F(bt,1))+1.3*fi(Vt),kt=fo((qs(Ut-r.s)<72?72-qs(Ut-r.s):0)/14)*fo((Zv(Ot-g.position.x,-Ut-g.position.z)-4)/4);L(gt,Ue,Ot,1.2+2.6*F(bt,2)+.6*fi(Vt*1.7),-Ut+1.2*Ho(Vt*.9),(.2+.09*fi(ye*2.2+bt*2))*kt)}gt.instanceMatrix.needsUpdate=!0}function Ln(){if(!d()||r.stage!=="go"||!P()||r.tall)return null;let ye=tr(r.speed,4);if(Ee&&!Ee.how&&!Ee.jump&&!y.has(Ee.q)&&Le.visible){let Qe=(Ee.q.at-r.run)/ye;if(Qe<1.7&&Qe>.08&&Ee.q.side*r.o>-2.4)return{kind:"jump",tb:Qe}}if(k&&!k.how&&!k.held&&!y.has(k.q)&&k.n>2)return{kind:"hold"};if(te&&!te.how&&!te.five&&!y.has(te.g)){let Qe=r.run-te.g.at,Ue=-Qe/ye;if(Ue<2.2&&Ue>.1&&te.g.dir*r.o>te.o+2.3)return{kind:"five"}}return null}function Qt(){let ye=Ln();return ye?(o.count("fed"),ye.kind==="jump"?(Ee.jump=!0,o.leap(tr(0,ye.tb-.45)),"jump"):ye.kind==="hold"?(k.held=!0,il(),"hold"):(te.five=!0,y.add(te.g),Zh(),"five")):!1}return{root:_,step(ye,Qe){q(ye),wt(ye,Qe),ee(ye,Qe),be(ye,Qe),Pe(ye,Qe),tt(ye,Qe),on(Qe),K(ye)},fresh(){te=Ee=k=null,ie.t=9,$e.visible=!1;for(let ye of V)ye.t=9;for(let ye of _e)ye.open=ye.v=0;le.wake=0,st.wake=0,z.swell=z.wind=0,_.visible=r.place===2,r.place!==2&&(Tt.uHeave.value.set(0,0,0,0),Tt.uSunDir.value.copy(Dl),Tt.uMoon.value=0)},solids(ye){if(te)for(let Qe of[ue,xe])Qe.up>.3&&ye(Qe.g.position.x,Qe.g.position.z,Qe===ue?1.28:.72,Qe.g.position.y,Qe.g.position.y+5.6*Qe.size,mt,Qe,!0);if(c.visible&&tc-r.run<40)for(let Qe of[-5,-2.5,0,2.5,5])ye(l(tc-1.3)+Qe,a(tc-1.3),2.2,0,3.2,null,null,!0)},whip(ye){if(!Ee||Ee.how&&qs(Ee.phi)>.98)return null;for(let Qe=1;Qe<Ne;Qe++){let Ue=It[Qe-1],at=It[Qe];if((Ue.x-ye)*(at.x-ye)>0)continue;let bt=(ye-Ue.x)/(at.x-Ue.x||1);return{z:Vo(Ue.z,at.z,bt),y:Vo(Ue.y,at.y,bt)}}return null},shift(ye){for(let Qe of V)Qe.z+=ye;ie.z+=ye},meal:Ln,press:Qt,get five(){let ye=Ln();return ye&&ye.kind==="five"||te&&te.five&&r.run-te.g.at<.8?-te.g.dir:0},get holding(){return!!k&&k.held&&!k.how},drift(ye){return Ol.forEach(Qe=>{let Ue=Qe.at-r.run;Ue<36&&Ue>-5&&(ye=Qe.dir*1.5)}),zl.forEach(Qe=>{let Ue=Qe.at-r.run;Ue<32&&Ue>-4&&(ye=Qe.side*1.2)}),Lh.forEach(Qe=>{let Ue=Qe.at-r.run;Ue<30&&Ue>-4&&(ye=0)}),ye},coinAt(ye){let Qe=Ol.find(at=>ye>at.at-28&&ye<at.at+10);if(Qe)return Qe.dir*3.6;let Ue=zl.find(at=>ye>at.at-28&&ye<at.at+9);return Ue?-Ue.side*3.6:0},showAll(ye){for(let Qe of _.children)Qe.visible=ye;ye&&(_.visible=et.visible=ot.visible=!0)},test:{get walk(){return te},get lash(){return Ee},get blow(){return k},face:le,moon:st,mum:ue,kid:xe,tail:Le,head:c,eyes:_e,cat:Z,lungs:z,leaves:V,puff:H,hat:$e}}}var{min:ds,max:hr,abs:nn,sin:Kt,cos:Ei,exp:Ma,floor:mu,atan2:po,PI:gi,random:ei,hypot:ap}=Math,wa=2*gi,$E=mn*2+Sr,Cr=(n,e,t)=>n<e?e:n>t?t:n,v1=(n,e,t)=>n+(e-n)*t,mo=(n,e)=>1-Ma(-n*e),Sa=n=>(n=Cr(n,0,1),n*n*(3-2*n)),gu=(n=0,e=0,t=0)=>new he(n,e,t),jv=1.12;function Qv({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:l,Z:a,seen:u,camera:g,onward:m,met:d}){let y=new Pt;n.add(y),y.visible=!1;let _=Mt({lump:.42,freq:.55,round:!0}),T=Mt({lump:.45,freq:.3,round:!0,snowy:!0,stiff:!0}),h=Mt({lump:.5,freq:.13,round:!0,snowy:!0,stiff:!0}),f=Mt({lump:.5,freq:.24,round:!0,snowy:!0,stiff:!0,baked:!0}),v=Mt({lump:.5,freq:.62,glow:.1,baked:!0,stiff:!0}),b=(Y,me,J=y)=>{let ke=new St(typeof Y=="string"?Xt(e[Y]):Y,me);return typeof Y=="string"&&(ke.name=Y),ke.frustumCulled=!1,J.add(ke),ke},w=[],A=Y=>(Y.geometry.boundingSphere.radius+=18,w.push(Y),Y),M=(Y=y)=>{let me=new Pt;return Y.add(me),me},p=new Ii(1,1);p.rotateX(-gi/2);let E=(Y,me,J)=>{let ke=new Ji(typeof Y=="string"?Xt(e[Y]):Y,me,J);return ke.frustumCulled=!1,ke.instanceMatrix.setUsage(Rl),y.add(ke),ke},D=Object.keys(Pl),R=Math.max(4,Math.ceil(D.length/4)),P=(Y,me=1)=>{let J=Pl[Y]*me,ke=12,ae=new Ii(J*2,J*2,ke,ke),ut=D.indexOf(Y),pt=ae.attributes.uv;ae.rotateX(-gi/2);for(let cn=0;cn<pt.count;cn++)pt.setXY(cn,(ut%4+pt.getX(cn))/4,(R-1-mu(ut/4)+pt.getY(cn))/R);let Ge=b(ae,si(i,.6));return Ge.position.y=.06,Ge.renderOrder=-4,Ge},F=new Dn,L=new ni,I=new ls(0,0,0,"YXZ"),O=gu(),V=gu(),B=gu(),K=()=>r.mode==="collect",z=(Y,me)=>{let J=Kt(Y*91.7+me*47.3)*9301.7;return J-mu(J)},k=(Y,me,J,ke,ae,ut,pt=ut,Ge=ut,cn=0,$t=0,tn=0)=>Y.setMatrixAt(me,F.compose(V.set(J,ke,ae),L.setFromEuler(I.set(cn,$t,tn)),O.set(ut,pt,Ge))),q=Y=>Y.lane&&xt.on?Ll(Y.at,Y.lane):l(Y.at),Q=Y=>!Y.lane||Y.lane===xt.lane,X=()=>r.mode!=="title",x=()=>r.tall&&r.car!=="dino",oe=(Y,me)=>{let J=Y.filter(Q);return r.back?J.findLast(ke=>ke.at<r.run+me):J.find(ke=>r.run<ke.at+me)},ue=Y=>Y.reduce((me,J)=>!me||nn(J.at-r.run)<nn(me.at-r.run)?J:me,null),xe=()=>hr(r.speed,4),te=Y=>X()&&nn(Y-r.run)<u(),Ve=60,je=E("woolTuft",_,Ve),Je=Array.from({length:Ve},()=>({t:9,life:1}));function zt(Y,me,J,ke,ae,ut,pt=0){for(let Ge of Je){if(!Y)break;if(Ge.t<Ge.life)continue;Y--;let cn=ei()*wa;Object.assign(Ge,{t:0,life:1.3+ei()*1,x:me+(ei()-.5)*ae,y:J+(ei()-.5)*ae*.5,z:ke+(ei()-.5)*ae,vx:Ei(cn)*ut,vy:ut*(.3+ei()*.7),vz:Kt(cn)*ut+pt,r:ei()*6,w:(ei()-.5)*7,k:.5+ei()*.55})}}function wt(Y){let me=0;for(let J of Je)J.t+=Y,!(J.t>=J.life)&&(J.vy-=5*Y,J.vx*=Ma(-.9*Y),J.x+=J.vx*Y,J.y=hr(.15,J.y+J.vy*Y),J.z+=J.vz*Y,J.r+=J.w*Y,k(je,me++,J.x,J.y,J.z,J.k*ds(1,J.t*8,(J.life-J.t)*4,hr(0,ap(J.x-g.position.x,J.z-g.position.z)-1.5)/4),void 0,void 0,J.r,J.r*.7,J.r*.4));je.count=me,je.visible=me>0,je.instanceMatrix.needsUpdate=!0}let mt=[["sheepFine",10],["sheep",22],["sheepFar",26],["sheepDot",26]].map(([Y,me])=>Object.assign(E(Y,_,me),{name:"sheep"})),It=E(p,si(t,.62),60),qe=[0,0,0,0],Le=0;It.renderOrder=-3;let Ne=(Y,me,J,ke,{pitch:ae=0,k:ut=1,squash:pt=0,fine:Ge=!1,top:cn=0}={})=>{let $t=ap(Y-g.position.x,J-g.position.z),tn=Ge?0:$t<36?1:$t<105?2:3,bn=mt[tn];if(qe[tn]<bn.instanceMatrix.count&&k(bn,qe[tn]++,Y,me,J,ut*(1+pt*.5),ut*(1-pt),ut*(1+pt*.5),ae,ke),cn||Le>=60||$t>170)return;let wn=hr(0,me)/Pn[1]*.7,We=(2.5+me*.12)*ut;k(It,Le++,Y-Pn[0]*wn,.05,J-Pn[2]*wn,We,1,We)},rt=19,He={said:0,next:0,moo:8};function Ee(Y,me){He.next-=Y,He.moo-=Y,He.moo<0&&X()&&(He.moo=14+ei()*14,Jl(.9+ei()*.25,.35+ei()*.3));let J=X()?r.run:r.s,ke=X()&&!r.back?24:150,ae=Math.ceil((J-(r.back?280:ke))/rt),ut=mu((J+(r.back?24:X()?285:60))/rt);for(let pt=ae;pt<=ut&&pt<ae+24;pt++){let Ge=pt*rt+6*z(pt,1),cn=xt.on?qn(Ge):0,$t=cn?pt%2?1:-1:0,tn=$t&&cn<26?$t:z(pt,2)<.5?-1:1,bn=$t*cn+tn*(10.3+.7*z(pt,3));if(z(pt,5)<.22||W0(Ge,bn)||X()&&Ge>$E-20)continue;let wn=ai(Ge)+bn,We=X()?a(Ge):-Ge,yn=Ge-J,Nn=nn(yn)<24&&(!$t||$t===xt.lane||!xt.lane),Un=Nn?Sa((24-nn(yn))/8):0,pn=me*8.5+pt*2,Gn=nn(Kt(pn))*Un*.95,is=po(-(l(r.run)+r.o-wn),-(-r.s-We)),ms=z(pt,4)*wa;Ne(wn,Gn,We,ms+po(Kt(is-ms),Ei(is-ms))*Un,{k:1.08,pitch:.16*Ei(pn)*Un,squash:.1*Un*(nn(Kt(pn))<.25?1:-.4)}),Nn&&He.said!==pt&&He.next<0&&yn<16&&X()&&(He.said=pt,He.next=6+ei()*6,Gs(.9+.35*z(pt,6),.5))}}let Be=[["lamb",6],["lambFar",8],["lambDot",10]].map(([Y,me])=>Object.assign(E(Y,_,me),{name:"lamb"})),ee=[0,0,0],H=[],Xe=0,ct=()=>{let Y=[];for(let me of Ug)ei()<.22&&!Y.some(J=>nn(J.at-me.at)<18&&nn(J.u-me.u)<14)&&Y.push(me);H=Y.map((me,J)=>({q:me,a:ei()*wa,v:0,k:ei()*7,kids:[0,1].map(ke=>({j:ke,x:0,z:0,yaw:0,step:ei(),hop:0}))}))};function $e(Y,me){if(ee.fill(0),Xe-=Y,X())for(let J of H){let{q:ke}=J,ae=ke.at-r.run;if(!te(ke.at)||!!ke.split!==xt.on)continue;let ut=ai(ke.at)+ke.u,pt=a(ke.at),Ge=Math.sign(ke.u-(ke.split?Math.sign(ke.u)*qn(ke.at):0))||1,cn=nn(ae)<34;J.k=(J.k+Y)%7.5;let $t=J.k<4.4;J.v+=(($t?4.1:0)-J.v)*mo($t?3:2.2,Y),J.a+=J.v/1.55*Y,Ne(ut+Ge*3.3,0,pt-.4,Ge*1.2+.3*Kt(me*.4+ke.at),{k:1.05}),cn&&Xe<0&&!$t&&(Xe=5+ei()*5,Gs(1.75,.34),Gs(1.9,.26,.35));for(let tn of J.kids){let bn=J.a-tn.j*1.05,wn=ds(1,J.v/2.4),We=ut+1.55*Ei(bn),yn=pt+1.75*Kt(bn),Nn=po(-(l(r.run)+r.o-We),-(-r.s-yn)),Un=wn>.35?po(1.55*Kt(bn),-1.75*Ei(bn)):Nn;tn.yaw+=po(Kt(Un-tn.yaw),Ei(Un-tn.yaw))*mo(9,Y),tn.step+=Y*(wn>.35?2.5:1.9);let pn=tn.step%1,Gn=wn>.35||Kt(me*.9+tn.j*2.4+ke.at)>.1?1:0;tn.hop+=(Gn-tn.hop)*mo(6,Y);let is=4*pn*(1-pn)*tn.hop,ms=is*(wn>.35?.42:.62),yo=tn.hop*(wn>.35?.42:.1)*Ei(pn*gi),Yo=.13*tn.hop*Ma(-pn*9),$o=ap(We-g.position.x,yn-g.position.z),Jr=$o<34?0:$o<90?1:2,Jo=Be[Jr];ee[Jr]<Jo.instanceMatrix.count&&k(Jo,ee[Jr]++,We,ms,yn,1+Yo*.5,1-Yo,1+Yo*.5,yo,tn.yaw+(tn.j&&Gn&&wn<.35?.5*Kt(me*1.9):0)),Le<60&&$o<150&&k(It,Le++,We-Pn[0]*ms,.05,yn-Pn[2]*ms,1.35,1,1.35)}}Be.forEach((J,ke)=>{J.count=ee[ke],J.visible=ee[ke]>0,J.instanceMatrix.needsUpdate=!0})}let ie=A(b("welcome",T)),be=P("welcome"),le=A(b("signpost",T)),c=P("signpost",1.25);le.scale.setScalar(1.25);function N(Y){if(ie.visible=be.visible=te(ao),ie.visible){let me=ai(ao),J=a(ao),ke=Sa((26-nn(ao-r.run))/10);ie.position.set(me,0,J),be.position.set(me,.06,J),[[-4.6,.5],[5.2,-.4]].forEach(([ae,ut],pt)=>{let Ge=Y*8+pt*1.7;Ne(me+ae,11.46+nn(Kt(Ge))*.6*ke,J,gi+ut,{k:.95,pitch:.12*Ei(Ge)*ke,top:1})})}le.visible=c.visible=te(Hl),le.visible&&(le.position.set(ai(Hl),0,a(Hl)),c.position.set(ai(Hl),.06,a(Hl)))}let C=["shed","shedFar","shedDot"].map(Y=>{let me=A(b(Y,T));return me.scale.setScalar(jv),me}),j=P("shed",jv),fe={cut:!1,done:!1};function de(Y){let me=vs-r.run,J=te(vs),ke=nn(me)<62?0:nn(me)<150?1:2;C.forEach((ae,ut)=>{ae.visible=J&&ut===ke,ae.position.set(ai(vs),0,a(vs))}),j.visible=J,j.position.set(ai(vs),.06,a(vs)),!(!J||!m())&&(!fe.cut&&me<11&&me>0&&(fe.cut=!0,l1()),fe.cut&&!fe.done&&me>-8&&ei()<Y*26&&zt(1,l(r.run)+r.o+(ei()-.5)*3,1.2+ei()*2.4,a(r.run+2),1,2.4),!fe.done&&me<.5&&me>-20&&(fe.done=!0,x()||(o.wool(!0),o.party(1.5),o.count("woolly")),zt(24,l(r.run)+r.o,2,a(r.run),2.6,4.4,-r.speed*.6),Gs(.75,1)))}let ve=8,_e=1.15,se=null,Pe=0;function re(Y,me){let J=X()?oe(Vl,26)||ue(Vl):null;if(!J||!xt.on||nn(J.at-r.run)>u()){se=null;return}(!se||se.q!==J)&&(se={q:J,how:null,wait:0,said:!1,crew:Array.from({length:ve},(Ge,cn)=>({i:cn,run:J.at-11+cn*3.1,o:-10.6-2.4*z(cn,1),y:0,t:-1,done:!1,yaw:0,paid:!1}))});let ke=Q(J)&&xt.lane&&m()&&!d.has(J),ae=J.at-r.run;ke&&ae<74&&!se.said&&(se.said=!0,Gs(.8,.9),Gs(1.1,.7,.25)),ke&&!se.how&&(!K()&&ae<30?Z():r.speed<1.2&&ae<22&&(se.wait+=Y,se.wait>3.2&&(se.how="shoo",d.add(J),Qh(),o.count("shoo")))),se.how==="leap"&&ae<-16&&d.add(J),ke&&(o.mateHead(B),se.top=ds(se.top??9,B.y));let ut=r.tall?7.6:Cr(((se.top??3)+1.3)/.88,5,7.6),pt=ds(-6.3,r.o-5.2);for(let Ge of se.crew){let cn=q(J)-ai(J.at),$t=()=>ai(Ge.run)+J.lane*qn(Ge.run)+Ge.o,tn=a(Ge.run),bn=Ge.o,wn=5.2,We=0,yn=0,Nn=gi/2*.2*(Ge.i%3-1),Un=0;if(Ge.t>=0){Ge.t+=Y/_e;let pn=ds(1,Ge.t);pn<.62&&(Ge.mid+=Cr(r.o-Ge.mid,-8*Y,8*Y),Ge.to=2*Ge.mid-Ge.from),Ge.o=v1(Ge.from,Ge.to,pn),Ge.y=ut*4*pn*(1-pn),We=.75*(.5-pn),Nn=-gi/2,yn=-.1,!Ge.paid&&pn>.5&&(Ge.paid=!0,Ge.i%2&&o.treat(B.set($t(),Ge.y,tn),1)),pn>=1&&(Ge.t=-1,Ge.y=0,Ge.done=!0,Ge.land=0,fs())}else{if(se.how==="leap"&&!Ge.done){bn=pt,wn=13;let Gn=ke&&Ge.run-r.run<xe()*_e*.5+3.6&&Ge.run>r.run-3;Gn&&r.o-Ge.o<4.4?Ge.done=Ge.stay=!0:Gn&&(Ge.t=0,Ge.from=Ge.o,Ge.mid=r.o,Ge.to=2*r.o-Ge.o,jl(),Gs(.9+Ge.i*.07,.6),o.count("leaps"))}else se.how==="shoo"?(bn=9.2+2*z(Ge.i,2),wn=6):Ge.stay?(bn=ds(Ge.o,pt-.4),wn=13):Ge.done?(bn=hr(Ge.o,8.4+2*z(Ge.i,2)),wn=3):ke&&ae<66&&(bn=(Ge.i%3-1)*2.7+.8*z(Ge.i,3));let pn=Cr((bn-Ge.o)*6,-wn,wn);Ge.o+=pn*Y,Un=ds(1,nn(pn)/2),Un>.2?Nn=pn>0?-gi/2:gi/2:Ge.done?Nn=-gi/2+1.2*z(Ge.i,4):Nn=gi+.5*Kt(Ge.i*2),Ge.y=nn(Kt(me*11+Ge.i))*.42*Un,We=.1*Kt(me*11+Ge.i)*Un,Ge.land=(Ge.land??9)+Y,Ge.land<.5&&(yn=.22*Ma(-Ge.land*8)*Ei(Ge.land*24))}{let pn=Ge.run-r.run,Gn=Ge.o-r.o;if(J.lane===xt.lane&&pn>-r.reach[1]-.6&&pn<r.reach[0]+.8&&Ge.y<(se.top??3)+.5&&nn(Gn)<1.95){let is=(Gn<0?-1.95:1.95)-Gn;Ge.o+=is,Ge.t>=0&&(Ge.from+=is,Ge.to+=is,Ge.mid+=is)}}Ge.yaw+=po(Kt(Nn-Ge.yaw),Ei(Nn-Ge.yaw))*mo(12,Y),Ne($t(),Ge.y,tn,Ge.yaw,{pitch:We,squash:yn,fine:Ge.t>=0||nn(Ge.run-r.run)<9&&se.how==="leap",k:1.12})}}let st=Y=>{Y.t>=0||(Y.land=0),Gs(1.2,.5)},Z=()=>{se.how="leap",i1(),o.party(.9),o.count("whistle")},Oe=[0,1,2].map(Y=>{let me=M(),J=M(me),ke=Y>1,ae=b(p,si(t,.66));if(me.rotation.order="YXZ",ae.renderOrder=-3,ke){J.position.y=.86;let Ge=M(J);return Ge.position.y=-.86,b("wombat",_,Ge),{g:me,body:J,sh:ae,wom:ke,q:null,step:0,feet:[[-.36,-.52],[.36,-.52],[-.4,.72],[.4,.72]].map(([cn,$t])=>{let tn=b("wombatLeg",_,Ge);return tn.position.set(cn,.5,$t),tn})}}let ut=b("rooLegs",_,J),pt=b("rooTail",_,J);return b("rooBody",_,J),ut.position.set(0,1.1,.18),pt.position.set(0,.95,.62),{g:me,body:J,legs:ut,tail:pt,sh:ae,wom:ke,q:null}}),ot=.56,et=[],yt=(Y,me)=>{Y.how==="over"||Y.how==="away"||(Y.how="over",Y.hop=.02,Y.dir=Y.g.position.x<me?-1:1)},dt=()=>{et=Iv.filter(()=>ei()<.38).map(Y=>({...Y,side:ei()<.5?-1:1,early:1.75+ei()*.75,stops:ei()<.4})).concat(Pv.filter(()=>ei()<.5).map(Y=>({...Y,wom:!0,side:ei()<.5?-1:1,early:2.5+ei()*.8,stops:ei()<.4})))},Lt={z:0,x:0,dx:0,a:0};function tt(Y,me){if(!X()||r.fly&&r.fly.on||Y.y>2.2||r.y>(Y.wom?1.5:2.6)||!Q(Y.q)||Y.q.lane&&!xt.lane)return!1;let J=x(),[ke,ae,ut]=J?[1.2,1.2,1.4]:r.body,pt=r.facing,Ge=Ei(pt),cn=Kt(pt),$t=Ei(Y.yaw),tn=Kt(Y.yaw),bn=Y.wom?1.36:1.05,wn=Y.wom?.6:.56,We=(ke+ae)/2,yn=(ke-ae)/2;Lt.dx=q(Y.q)+Y.o-l(r.run)-r.o;let Nn=Lt.dx+cn*yn,Un=-me+(me>0?.022*r.speed:0)+Ge*yn,pn=nn(Ei(pt-Y.yaw)),Gn=nn(Kt(pt-Y.yaw)),is=-Nn*cn-Un*Ge;return Lt.a=is,Lt.z=We+pn*bn+Gn*wn-nn(is),Lt.x=ut+Gn*bn+pn*wn-nn(Nn*Ge-Un*cn),Lt.x>0&&Lt.z>0&&pn*We+Gn*ut+bn>nn(Nn*tn+Un*$t)&&Gn*We+pn*ut+wn>nn(Nn*$t-Un*tn)}function jt(Y,me){let J=Lt.dx<0?-1:1,ke=Lt.a>0&&Lt.z<Lt.x;if(Y.how==="over"){Y.o+=J*(ke?ds(Lt.x,.12):Lt.x);return}let ae=!d.has(Y.q);d.add(Y.q),Y.how="over",Y.hop=.02,Y.dir=J,ke&&r.stage==="go"?(o.bump(),ae&&o.spill()):(Y.o+=J*Lt.x,r.vo=-J*3.4,_s()),Y.wom&&ip(1.25),ae&&(Ar(.4),o.count(Y.wom?"wombat":"roo"))}function Ke(Y,me){let J=(ae,ut)=>X()?et.filter(pt=>!!pt.wom===ae&&xt.on&&nn(pt.at-r.run)<u()&&(pt.at>r.run-40||r.back)).sort((pt,Ge)=>nn(pt.at-r.run)-nn(Ge.at-r.run)).slice(0,ut):[],ke=[...J(!1,2),...J(!0,1)];for(let ae of Oe)if(!ke.includes(ae.q)){let ut=ke.find(pt=>!!pt.wom===ae.wom&&!Oe.some(Ge=>Ge.q===pt));ae.q=null,ut&&Object.assign(ae,{q:ut,dir:0,stopped:!1,o:ut.side*11.4,y:0,k:0,how:null,wait:0,yaw:-ut.side*.6,hop:0,land:9,calm:0})}for(let ae of Oe){if(ae.g.visible=ae.sh.visible=!!ae.q,!ae.q)continue;let ut=ae.q,pt=ut.at-r.run,Ge=pt/xe(),cn=Q(ut)&&m()&&!d.has(ut)&&(ut.lane?!!xt.lane:!0),$t=0,tn=.95,bn=-ut.side*.6+.3*Kt(me*.7);cn&&!ae.how&&Ge<ut.early&&pt>3&&(ae.how="go",ae.wom?ip():_s()),cn&&ae.how==="go"&&ut.stops&&!ae.stopped&&nn(ae.o)<1.4&&ae.hop===0&&pt>2&&(ae.stopped=!0,ae.how="stare"),ae.how==="stare"&&(ae.wait+=Y,(ae.wait>1.5||pt<-4)&&(ae.how="go")),ae.how&&(ae.calm-=Y,pt<-10&&d.add(ut)),ae.wom?ae.how==="go"?$t=4.3:ae.how==="away"?$t=6.2:ae.how==="over"&&($t=7.4,tn=.8):ae.how==="go"?$t=6.4:ae.how==="away"?($t=8.6,tn=1.7):ae.how==="over"&&($t=9.5,tn=4.2);let wn=ae.dir||-ut.side,We=ae.o*wn>13.5;if(ae.wom&&$t&&!We&&ae.how!=="over"){ae.o+=wn*$t*Y,ae.y=0,bn=wn>0?-gi/2:gi/2;let ms=mu(ae.step*2);ae.step+=Y*$t*.62,mu(ae.step*2)!==ms&&nn(pt)<40&&c1(mu(ae.step*2)%2)}else if($t&&!We){let ms=ae.how==="over"?.95:ae.how==="away"?.72:ot;ae.hop+=Y/ms,ae.o+=wn*$t*Y,ae.y=tn*4*ae.hop*(1-ae.hop),bn=wn>0?-gi/2:gi/2,ae.hop>=1&&(ae.hop=0,ae.y=0,ae.land=0,nn(pt)<40&&!ae.wom&&jl(),ae.how!=="go"&&(ae.how="away"))}else ae.hop>0?(ae.hop=ds(1,ae.hop+Y/ot),ae.y=tn*4*ae.hop*(1-ae.hop),ae.hop>=1&&(ae.hop=0,ae.land=0)):(ae.y=0,ae.how==="stare"?bn=gi:We&&(bn=wn>0?-2.4:2.4));tt(ae,pt)?jt(ae,cn):cn&&ae.how&&pt<-r.body[1]-1&&(d.add(ut),o.count(ae.wom?"wombatPast":"rooPast")),ae.land+=Y,ae.yaw+=po(Kt(bn-ae.yaw),Ei(bn-ae.yaw))*mo(10,Y);let yn=ae.hop,Nn=yn>0?Kt(yn*gi):0,Un=.16*Ma(-ae.land*7)*Ei(ae.land*22),pn=q(ut)+ae.o,Gn=a(ut.at);if(ae.g.position.set(pn,ae.y,Gn),ae.g.rotation.y=ae.yaw,ae.g.scale.set(1+Un*.5,1-Un,1+Un*.5),ae.wom){let ms=ae.how==="over"||!$t||We?0:1,yo=ae.how==="over";ae.body.rotation.set(yo?-2*gi*yn*yn*(3-2*yn):0,0,ms*.085*Kt(ae.step*2*gi)),ae.body.position.y=.86+ms*.05*nn(Kt(ae.step*2*gi)),ae.feet.forEach(($o,Jr)=>{let Jo=(ae.step+(Jr===0||Jr===3?0:.5))*2*gi;$o.rotation.x=yo?Jr<2?1.1:-1.1:ms*.62*Kt(Jo),$o.position.y=.5+ms*.1*hr(0,Ei(Jo))});let Yo=ae.y/Pn[1]*.7;ae.sh.position.set(pn-Pn[0]*Yo,.06,Gn-Pn[2]*Yo),ae.sh.scale.set(2.3,1,2.3);continue}ae.body.rotation.x=-.42*Nn+.03*Kt(me*1.7),ae.legs.rotation.x=yn>0?(yn<.6?-1*Kt(yn/.6*gi*.5):v1(-1,.45,(yn-.6)/.4))+.42*Nn:0,ae.tail.rotation.x=yn>0?-.45*Nn+.42*Nn:0;let is=ae.y/Pn[1]*.7;ae.sh.position.set(pn-Pn[0]*is,.06,Gn-Pn[2]*is),ae.sh.scale.set(2.9+ae.y*.2,1,2.9+ae.y*.2)}}let gt=()=>xt.lane||1,on=[],Ln=["bale","baleFar"].map(Y=>{let me=Xt(e[Y]);return me.computeBoundingBox(),on.push(me.boundingBox.max.y),E(me,T,3)}),Qt=[0,1,2].map(Y=>({k:Y*.37,n:Y,land:9})),ye=!1;function Qe(Y,me){let J=te(ma)&&xt.on,ke=ma-r.run,ae=nn(ke)>60?1:0;Ln.forEach((ut,pt)=>{ut.visible=J&&pt===ae}),J&&(Qt.forEach((ut,pt)=>{let Ge=ma+(pt-1)*3.9,cn=gt()*(qn(Ge)+8.5),$t=ai(Ge)+cn,tn=a(Ge),bn=2.6+.7*z(ut.n,2);ut.k+=Y/(.92+.1*bn),ut.land+=Y,ut.k>=1&&(ut.k-=1,ut.n++,ut.land=0,nn(ke)<26&&!pt&&_s());let wn=Ma(-ut.land*7),We=on[0]*(1-.26*wn*Ei(ut.land*16))-.06+bn*4*ut.k*(1-ut.k),yn=ut.n%2?wa*Sa((ut.k-.12)/.76):0,Nn=gt()*.9+.7*Kt(ut.n*2.1+pt),Un=.95;k(Ln[ae],pt,$t,0,tn,1.05*(1+.1*wn),1-.26*wn*Ei(ut.land*16),1.05*(1+.1*wn),0,.5+pt*.4);let pn=yn+.1*Kt(ut.k*wa),Gn=Un*Kt(pn);Ne($t-Gn*Kt(Nn),We+Un-Un*Ei(pn),tn-Gn*Ei(Nn),Nn,{pitch:pn,squash:ut.land<.4?.22*wn*Ei(ut.land*22):0,k:1}),k(It,Le++,$t,.05,tn,3.1,1,3.1)}),Ln[ae].instanceMatrix.needsUpdate=!0,!ye&&m()&&ke<3&&(ye=!0,o.treat(B.set(q({at:ma,lane:xt.lane})+gt()*8,4.5,a(ma)),2),o.party(1.1),Gs(1.15,.8),Ar(.3),o.count("bales")))}let Ue=M(),at=["cow","cowFar","cowDot"].map(Y=>b(Y,_,Ue)),bt=[[0,.1,0],[.12,1.3,2.4],[-.1,.8,4.4]].flatMap(([Y,me,J],ke)=>["balloons","bunchFar"].map(ae=>{let ut=b(ae,_,Ue);return ut.position.set(Y,2.2,me-.5),ut.scale.setScalar(1.75),ut.rotation.y=J,ut.i=ke,ut.far=ae==="bunchFar",ut})),Ut=0;Ue.rotation.order="YXZ";function Vt(Y){let me=tu-r.run;if(!(Ue.visible=te(tu)&&xt.on&&!!xt.lane))return;let ke=ai(tu)+xt.lane*qn(tu)-7.4-Cr(me,-40,110)*.1+.9*Kt(Y*.37),ae=5.6+.6*Kt(Y*.8),ut=a(tu),pt=nn(me)<26?0:nn(me)<80?1:2;at.forEach((Ge,cn)=>{Ge.visible=cn===pt}),Ue.position.set(ke,ae,ut),Ue.rotation.set(.1*Kt(Y*.9),-1.15+.25*Kt(Y*.31),.13*Kt(Y*.7));for(let Ge of bt)Ge.visible=Ge.far===nn(me)>34,Ge.rotation.z=.06*Kt(Y*1.3+Ge.i*2)-.08*Kt(Y*.7);k(It,Le++,ke-Pn[0]*4,.05,ut-Pn[2]*4,4.6,1,4.6),m()&&me<48&&Ut<1&&(Ut=1,Jl(.85,.8)),m()&&me<5&&Ut<2&&(Ut=2,Jl(1.2,.9),o.treat(B.set(ke,ae+.6,ut),3),o.party(1.1),o.count("daisy"))}let Ot=M(),kt=["","Far"],Ft=kt.map(Y=>b("tractor"+Y,_,Ot)),_n=M(Ot),Ht=kt.map(Y=>b("cart"+Y,_,_n)),fn=M(Ot),En=kt.map(Y=>b("farmer"+Y,_,fn)),Rt=1.28;Ot.rotation.order="YXZ",_n.position.set(0,0,Rt);for(let Y of Ht)Y.position.z=-Rt;fn.position.set(0,.98,.62);let ci=[[-.8,.8,.52,1.54],[.8,.8,.52,1.54],[-.66,.42,-1.32,.8],[.66,.42,-1.32,.8]].map(([Y,me,J,ke])=>{let ae=b("wheel",_,Ot);return ae.position.set(Y,me,J),ae.scale.setScalar(ke),ae.k=ke,ae}).concat([-.9,.9].map(Y=>{let me=b("wheel",_,_n);return me.position.set(Y,.46,2.45-Rt),me.scale.setScalar(.88),me.k=.88,me})),Bn={run:ja.from,v:0,next:0,left:7,rear:9,beat:0,roll:0,met:!1,bye:!1};function Vi(Y,me){let J=Bn,ke=J.run-r.run;if(!(Ot.visible=te(J.run)&&xt.on&&!!xt.lane))return;let ut=m()&&r.stage==="go"&&ke<34&&ke>-6&&J.run<ja.to-.3,pt=ut?Cr(r.speed+(9.5-ke)*.9,ke>14?3.5:0,19):0;pt=ds(pt,(ja.to-J.run)*1.3),J.v+=(pt-J.v)*mo(pt>J.v?2.2:4,Y),J.run+=hr(0,J.v)*Y,J.rear+=Y;let Ge=yn=>ai(yn)+xt.lane*(qn(yn)+ja.off+.35*Kt(yn*.16)),cn=Ge(J.run),$t=po(-(Ge(J.run+1.5)-Ge(J.run-1.5)),3),tn=ds(1,J.v/9),bn=J.rear<1.3?.42*Kt(ds(1,J.rear/1.3)*gi):0,wn=nn(ke)<34?0:1,We=nn(Kt(me*13))*.05*tn+(J.v<1&&nn(ke)<30?.12*nn(Kt(me*6)):0);Ot.position.set(cn,.8*(1-Ei(bn))+.03*tn*Kt(me*29)-.02,a(J.run)),Ot.rotation.set(bn,$t,.03*tn*Kt(me*11)),_n.rotation.x=-bn+.02*tn*Kt(me*9),_n.rotation.y=.5*(po(-(Ge(J.run-1.4)-Ge(J.run-4.4)),3)-$t),fn.position.y=.98+We,fn.rotation.y=J.v<1&&nn(ke)<30?.3*Kt(me*1.4):0;for(let yn of[Ft,Ht,En])yn.forEach((Nn,Un)=>{Nn.visible=Un===wn});J.roll-=J.v*Y;for(let yn of ci)yn.visible=!wn,yn.rotation.x=J.roll/(.52*yn.k);for(let[yn,Nn]of[[0,4],[2.5,3.2]])k(It,Le++,cn-Pn[0]*.6+Kt($t)*yn,.05,a(J.run)-Pn[2]*.6+Ei($t)*yn,Nn,1,Nn*1.1);J.v>1&&nn(ke)<45&&(J.beat+=Y*(5+J.v*.35),J.beat>=1&&(J.beat-=1,J.n=(J.n||0)+1,Kg(J.n),J.n%4===0&&o.puffs(B.set(cn,0,a(J.run)+1),1))),ut&&(!J.met&&ke<20&&(J.met=!0,K0(),Gs(1.1,.7,.5),o.count("tractor")),J.met&&!K()&&J.rear>9&&J.run>(ja.from+ja.to)/2&&!J.tooted&&Ti(),(J.next-=Y)<0&&ke<15&&J.left>0&&J.v>3&&(J.left--,J.next=.95,o.treat(B.set(cn+Kt($t)*2.4,1.7,a(J.run)+2.4),1),fu(),o.count("spill2")))}let Ti=()=>{Bn.tooted=!0,Bn.rear=0,K0(),Gs(1.3,.8,.4),o.party(1.2),o.treat(B.set(l(Bn.run),2.6,a(Bn.run)),2),o.count("wheelie")},pi=()=>Oe.find(Y=>Y.q&&Q(Y.q)&&m()&&!d.has(Y.q)&&(Y.how==="go"||Y.how==="stare")&&Y.q.at-r.run>3&&(Y.q.at-r.run)/xe()<1.9&&nn(Y.o)<6),U=M(),ce=["bigBody","bigBodyFar"].map(Y=>b(Y,h,U)),Ie=M(U),Ae=[b("bigHead",h,Ie),b("bigEyes",_,Ie),b("bigLids",h,Ie),b("bigHeadFar",h,Ie)],Ce=b("bigTail",h,U),Ye=P("bigBody");Ie.position.set(-10.8,14.6,1.6),Ce.position.set(9,14,0),Ie.rotation.order="YXZ";let Ct={shake:9,said:!1,tickle:!1};function Fe(Y,me){let J=Hi.at-r.run,ke=xt.on&&te(Hi.at);if(U.visible=Ye.visible=ke,!ke)return;let ae=q(Hi),ut=a(Hi.at),pt=Q(Hi)&&xt.lane&&m()&&!d.has(Hi),Ge=Sa((26-nn(J))/14)*(xt.lane===1?1:0);Ct.shake+=Y;let cn=Ma(-Ct.shake*1.4)*Kt(Ct.shake*17);U.position.set(ae,0,ut),U.rotation.z=.022*cn,U.scale.set(1,1+.008*Kt(me*1.2)+.02*cn,1),Ye.position.set(ae,.06,ut),ce.forEach((Un,pn)=>{Un.visible=nn(J)>95==!!pn}),Ae[0].visible=nn(J)<=95,Ae[3].visible=!Ae[0].visible,pt&&J<62&&!Ct.said&&(Ct.said=!0,Gs(.42,1)),o.mateHead(B);let $t=B.x-(ae-10.8),tn=B.y-14.6,bn=B.z-(ut+1.6),wn=Cr(po($t,nn(bn)+6),-.85,1),We=Cr(-po(tn,ap($t,bn)),-.2,.62),yn=mo(3.5,Y);Ie.rotation.y+=((J>-4?wn:.2)-Ie.rotation.y)*yn,Ie.rotation.x+=((J>-4?We*v1(.5,1,Ge):0)-Ie.rotation.x)*yn,Ie.rotation.z=.05*Kt(me*1.1)+.05*cn;let Nn=Kt(me*.8)>.985||Ct.shake<.9;if(Ae[1].visible=!Nn,Ae[2].visible=Nn,Ce.rotation.z=(.1+.32*Ma(-Ct.shake*.6))*Kt(me*(Ct.shake<4?11:3)),pt&&J<.4){d.add(Hi);let Un=Ct.tickle||!K();Ct.shake=Un?0:2,Un?(o.treat(B.set(l(r.run)+r.o,6.6,a(r.run)-1),4),o.party(1.6),Ar(),Gs(.5,1,.35),zt(14,l(r.run)+r.o,6.6,a(r.run+1),4,1.6,-r.speed*.7),o.count("tickle")):(Gs(.42,.8),o.count("under"))}}let Dt=14.6,W=15,pe=8.75,De=.42,Re=6.4,ft=b("swing",f),lt=b("bigRotor",f),vt=b("dish",f),At=P("swing"),ze=b(p,si(t,.7));lt.rotation.order="YXZ",ze.renderOrder=-3;let Me=[55,115,180,245,305],Zt=E(s.coin,v,Me.length),Te={q:null,a:0,t:-1,got:0},Wt=gu();function ln(Y,me){let J=X()?oe(Ka,60)||ue(Ka):null,ke=!!J&&xt.on&&nn(J.at-r.run)<u();for(let Un of[ft,lt,vt,At,ze,Zt])Un.visible=ke;if(!ke){Te.q=null,r.fly=null;return}Te.q!==J&&(Te={q:J,a:xt.lane?0:1,t:-1,got:0});let ae=q(J),ut=a(J.at),pt=Vr(J.at,J.lane*qn(J.at)),Ge=J.at-r.run,cn=ui(J),$t=null;if(Te.t>=0){let Un=Te.a;Te.t+=Y;let pn=ds(1,Te.t/Re);for(Te.a=wa*(pn-.85*Kt(wa*pn)/wa),Un<.35&&Te.a>=.35&&_a(),Un<gi&&Te.a>=gi&&(va(),o.party(1.6));Te.got<Me.length&&Te.a>Me[Te.got]*gi/180;){let Gn=Me[Te.got++]*gi/180;o.treat(B.set(ae,pt+W-(Dt-4.6)*Ei(Gn),ut-(Dt-4.6)*Kt(Gn)),1)}pn>=1&&(Te.t=-1,Te.a=0,Te.done=!0,d.add(J),fs(),o.count("ride"))}else cn?(Te.a+=(.035*Kt(me*1.4)*Sa((nn(Ge)-9)/6)-Te.a)*mo(2.5,Y),Ge<.14&&Ge>-2&&nn(Te.a)<.05&&(Te.t=0,Kl(),o.party(1.2))):xt.lane!==J.lane?Te.a=(Te.a+Y*.45)%wa:(Ge<-5.5||Ge>9||!Te.done)&&(Te.a+=(gi-Te.a)*mo(1.8,Y));let tn=Te.a,bn=ae,wn=pt+W-Dt*Ei(tn),We=ut-Dt*Kt(tn);ft.position.set(ae-pe,pt,ut),ft.rotation.y=gi/2,lt.position.set(ae-pe+6,pt+W,ut),lt.rotation.set(0,gi/2,gi+tn),vt.position.set(bn,wn,We);let yn=Math.min(1.16,(hr(...r.reach)-.1)/2.5);vt.scale.set(yn,1,yn),vt.rotation.set(.04*Kt(me*2.3),tn,.05*Kt(me*1.7)*(Te.t>=0?1:.3)),At.position.set(ae-pe,.06,ut);let Nn=wn-pt-.4;ze.position.set(bn-Pn[0]*Nn*.35,.07,We-Pn[2]*Nn*.35),ze.scale.set(7.2+Nn*.05,1,7.2+Nn*.05),Zt.visible=!d.has(J)&&xt.lane===J.lane&&!x(),Me.forEach((Un,pn)=>{let Gn=Un*gi/180,is=pn<Te.got;k(Zt,pn,ae,pt+W-(Dt-4.6)*Ei(Gn),ut-(Dt-4.6)*Kt(Gn),is?0:1.1,void 0,void 0,0,me*2+pn)}),Zt.instanceMatrix.needsUpdate=!0,Q(J)&&xt.lane&&(Te.t>=0||Te.done||cn)&&nn(Ge)<6&&($t={y:Te.t>=0?Dt*(1-Ei(tn))+De:De*Sa((4.9-nn(Ge))/1.3),z:Te.t>=0?-Dt*Kt(tn):0,on:Te.t>=0,flat:Te.t>=0?1:Sa((4.9-nn(Ge))/1.3),lean:Wt.set(0,1,0).applyQuaternion(vt.quaternion)}),r.fly=$t}let ui=Y=>Q(Y)&&!!xt.lane&&m()&&!x()&&!d.has(Y)&&r.stage==="go",Hn=M(),ti=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([Y,me,J])=>{let ke=b("curl",Mt({lump:.4,freq:.6,round:!0,glow:.16,stiff:!0}),Hn);return ke.position.set(Y,me,0),ke.scale.setScalar(J),ke}),qt=b(p,si(t,.7));qt.renderOrder=-3,qt.position.y=.07;let dn=b(s.hatBush,_),Fn={t:9},sn=null,In=0;function ki(Y,me){if(dn.visible=Fn.t<2,dn.visible){let pt=Fn.t+=Y,Ge=ds(1,pt/1.7);dn.position.set(Fn.x+Fn.s*4.5*Ge,Fn.y+5.5*pt-2.2*pt*pt,Fn.z+(4+9*pt)*pt),dn.rotation.set(pt*5,pt*7,pt*3),dn.scale.setScalar(ds(1,(2-pt)*4))}let J=o.sky().wind||0,ke=X()&&xt.on&&xt.lane?oe(Ng,24):null,ae=ke&&nn(ke.at-r.run)<100?sn&&sn.q===ke?sn:sn={q:ke,big:0,n:0,how:null,held:!1,lock:null,t:0}:sn=null,ut=J*(.42+.2*Kt(me*1.3)+.12*Kt(me*3.1))-.05*Kt(me*.9);if(Hn.visible=qt.visible=!1,ae){let pt=(ke.at-r.run)/xe();if(m()&&!ae.how&&!d.has(ke)){if(pt<3.6&&ae.n<1&&(ae.n=1,ae.big=.55,np(.5,2.6)),pt<1.6&&ae.n===1&&(ae.n=2,ae.big=1.7,ae.t=0,ae.lock=Cr(r.o+r.vo*.15,-6,6),np(1,2)),ae.n===2&&pt<.02){d.add(ke),o.mateHead(B);let cn=nn(r.o-ae.lock)<2.9;o.woolly()&&(o.wool(!1),zt(46,l(r.run)+r.o,2,a(r.run),3.2,4.6,9),fu(),o.count("fleeced")),ae.how=x()?"pass":ae.held?"held":cn?"blown":"miss",ae.how==="held"?(o.treat(B.setY(B.y+.8),3),o.party(1.2),Ar(),o.count("held")):ae.how==="blown"?(r.shock=1.3,o.slow(5.5,.9),zo(),r.hat&&(dn.geometry=s[r.hat],Object.assign(Fn,{t:0,x:B.x,y:B.y,z:B.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat"))):o.count("miss")}}else ae.how||(ae.n=0,ae.big=0);if(ae.n===2){ae.t+=Y,ae.big=1.7*Ma(-hr(0,ae.t-1.7)*2.2),ae.t<2.2&&ei()<Y*14&&zt(1,l(r.run+20+ei()*20)+(ei()-.5)*22,1+ei()*4,a(r.run+24+ei()*14),1,1.2,26+ei()*10);let cn=ae.how?ae.d0=(ae.d0??0)-Y*34:pt*(xe()+22);Hn.visible=qt.visible=cn>-22&&cn<60;let $t=r.run+cn,tn=ds(1,ae.t*5);Hn.position.set(l($t)+ae.lock,1.75+.15*Kt(me*17),a($t)),Hn.scale.setScalar(1.3*tn),ti.forEach((bn,wn)=>{bn.rotation.z=-me*(9+wn*2)+wn}),qt.position.x=Hn.position.x,qt.position.z=Hn.position.z,qt.scale.set(5*tn,1,3.4*tn),ei()<Y*20&&zt(1,Hn.position.x,1.6,Hn.position.z,3,2,18)}ut=hr(ut,ae.big*(1+.12*Kt(me*11)))}In+=(ut-In)*mo(ut>In?5:2.2,Y),Tt.uHeave.value.set(0,0,0,In),o.mills(Cr(hr(J*.7,In*.8),0,1.4)),du(X()?Cr(J*.6+(ae?ae.big*.35:0),0,1):0)}let Ds=null;function ps(){let Y=Lv.find(me=>r.run>me+2&&r.run<me+7);Y&&Y!==Ds&&xt.lane===-1&&m()&&r.stage==="go"&&r.speed>6&&r.y<.05&&(Ds=Y,o.hop(4.4),_s(),o.party(.7),o.count("hop"))}function vi(){if(!m()||r.stage!=="go"||!K())return null;if(se&&!se.how&&Q(se.q)&&xt.lane&&!d.has(se.q)){let Y=se.q.at-r.run;if(Y<44&&Y>8)return{kind:"whistle"}}if(Bn.met&&!Bn.tooted&&Bn.v>3&&nn(Bn.run-r.run)<16)return{kind:"toot"};if(pi())return{kind:"horn"};if(!Ct.tickle&&Q(Hi)&&xt.lane&&!d.has(Hi)){let Y=(Hi.at-r.run)/xe();if(Y<1.9&&Y>.1)return{kind:"tickle",tb:Y}}return sn&&!sn.how&&!sn.held&&sn.n>0&&!x()&&!d.has(sn.q)?{kind:"hold"}:null}function go(){let Y=vi();if(!Y)return!1;if(o.count("fed"),Y.kind==="whistle")Z();else if(Y.kind==="toot")Qh(),Ti();else if(Y.kind==="horn"){let me=pi();d.add(me.q),me.how="over",me.hop=hr(me.hop,.02),me.dir=me.o-r.o<0?-1:1,Qh(),o.party(1),o.treat(B.set(q(me.q)+me.o,2.4,a(me.q.at)),2),o.count("toot")}else Y.kind==="tickle"?(Ct.tickle=!0,o.leap(hr(.1,Y.tb))):(sn.held=!0,il());return Y.kind}let Gi=()=>Te.t>=0,xo={on:!1,p:gu(),l:gu()};return{root:y,meal:vi,press:go,lead:ln,step(Y,me){qe.fill(0),Le=0,N(me),de(Y),re(Y,me),Ke(Y,me),Qe(Y,me),Vt(me),Vi(Y,me),Fe(Y,me),ki(Y,me),ps(),Ee(Y,me),$e(Y,me),wt(Y),mt.forEach((J,ke)=>{J.count=qe[ke],J.visible=qe[ke]>0,J.instanceMatrix.needsUpdate=!0}),It.count=Le,It.visible=Le>0,It.instanceMatrix.needsUpdate=!0},fresh(){y.visible=r.place===3,se=sn=Ds=null,dt(),ct();for(let Y of Oe)Y.q=null;ye=!1,Ut=0,Bn={run:ja.from,v:0,next:0,left:7,rear:9.5,beat:0,roll:0,met:!1},Ct={shake:9,said:!1,tickle:!1},Te={q:null,a:0,t:-1,got:0},fe={cut:!1,done:!1},Fn.t=9,dn.visible=!1,In=0,r.fly=null,o.wool(!1);for(let Y of Je)Y.t=9;r.place===3?Tt.uHeave.value.set(0,0,0,0):du(0)},solids(Y){if(se)for(let me of se.crew)Y(ai(me.run)+se.q.lane*qn(me.run)+me.o,a(me.run),.8,me.y,me.y+1.62,st,me);for(let me of Oe)me.q&&Y(me.g.position.x,me.g.position.z,me.wom?.95:.72,me.y,me.y+(me.wom?1.5:3.3),yt,me,!0);if(Ot.visible){let{x:me,z:J}=Ot.position,ke=Ot.rotation.y;Y(me,J,1.35,0,3.4,null,null,!0),Y(me+Kt(ke)*2.6,J+Ei(ke)*2.6,1.15,0,2.6,null,null,!0)}},shift(Y){for(let me of Je)me.z+=Y;Fn.z+=Y},five:0,get holding(){return!!sn&&sn.held&&!sn.how},get tied(){return Gi()||!!Te.q&&ui(Te.q)&&nn(Te.q.at-r.run)<9},speed(Y){if(Gi())return 0;let me=J=>{let ke=J-r.run;ke>-2&&(Y=ds(Y,hr(ke*1.5,ke<.12?0:.8)))};if(Te.q&&ui(Te.q)&&me(nn(Te.a)<.12||Te.q.at-r.run<6?Te.q.at:Te.q.at-9),se&&Q(se.q)&&xt.lane&&m()){let J=se.q.at-r.run;!se.how&&!d.has(se.q)&&J<60?me(se.q.at-17):se.how==="leap"&&J<20&&J>-14?Y=ds(Y,7.2):se.how==="shoo"&&J>4&&se.crew.some(ke=>ke.o<5)&&(Y=ds(Y,1.5))}return Y},edge(Y,me,J){if(J(ao,4,r.tall?4:4.8),J(vs,8,3.3),me===xt.lane&&(J(ma,7,5.4),J(Bn.run,4,5)),xt.lane===1&&J(Hi.at,8,3.8),xt.lane===-1)for(let ke of Ka)me<0&&J(ke.at,5,4.4);return Y},inner(Y,me){let J=qn(me);return xt.lane&&Y===-xt.lane&&J>.8?Cr(J-7,1.4,8.8):8.8},drift(Y){return Te.q&&ui(Te.q)&&Te.q.at-r.run<24?0:r.run>vs-20&&r.run<vs+10?Cr(Y,-2.6,2.6):Y},wander(Y){return Y*.8},gaze(Y){let me=se&&se.how==="leap"&&se.q.at+12>r.run||X()&&xt.lane===1&&!r.back&&r.run>Hi.at-75&&r.run<Hi.at-6;return Pe+=((me?1:0)-Pe)*mo(2,Y),Pe},headroom(){let Y=(me,J,ke)=>me-r.run<J&&me-r.run>-ke;return Y(vs,24,10)||Y(ao,14,3)||xt.lane&&(Y(Hi.at,20,12)&&Hi.lane===xt.lane||Vl.some(me=>me.lane===xt.lane&&Y(me.at,44,14)))?0:1},low(){return Sa((r.run-vs+12)/8)*Sa((vs+24-r.run)/8)},busy(Y,me){return nn(Y-vs)<16||[Hi,...Vl,...Ng].some(J=>J.lane===me&&Y>J.at-46&&Y<J.at+18)||et.some(J=>(J.lane||0)===me&&Y>J.at-24&&Y<J.at+8)},tight(Y,me){return nn(Y-vs)<11||nn(Y-ao)<3||[Hi,...Ka].some(J=>J.lane===me&&nn(Y-J.at)<11)||Vl.some(J=>J.lane===me&&Y>J.at-18&&Y<J.at+17)},camera(Y,me){if(!Gi()&&!(xo.on&&Te.done&&Te.q.at-r.run>-3))return xo.on=!1,!1;xo.on=!0;let J=r.fly||{y:0,z:0},ke=q(Te.q),ae=a(Te.q.at);return Y.set(ke+18.5,5.4+.62*J.y,ae+15.5+.35*J.z),me.set(ke-1.5,2.6+.8*J.y,ae-1+.7*J.z),!0},showAll(Y){for(let me of y.children)me.visible=Y;for(let me of w)me.frustumCulled=!Y;if(Y){y.visible=!0;for(let me of[...mt,...Be,It,je,Zt])me.count=1}},test:{roos:Oe,get twins(){return H},set twins(Y){H=Y},get leaps(){return et},set leaps(Y){et=Y},get mob(){return se},get huge(){return Ct},get wheel(){return Te},get blow(){return sn},get shorn(){return fe},get air(){return In}}}}var di=mn*2+Sr,ic=[{at:Nl,side:-1},{at:Nl+mn,side:1}],ol=[{at:ar,sharks:1},{at:ar+mn,sharks:2}],cp=[{at:Za},{at:Za+mn}],sc=n=>n.place===3?eu.filter(e=>!e.lane||e.lane===xt.lane):cp,rc=n=>n.place?[]:ol,e_=di-8.5,lp=1.7,t_=1,JE=8.5,ef=2.5,ZE=5,{min:Go,max:Oi,abs:Pi,sin:hn,cos:Ea,exp:s_,atan2:KE,asin:jE,floor:tf,PI:Qi,random:fr,sign:QE}=Math,es=(n,e,t)=>n<e?e:n>t?t:n,Ta=(n,e,t)=>n+(e-n)*t,qo=(n,e)=>1-s_(-n*e),nr=n=>(n=es(n,0,1),n*n*(3-2*n)),Wi=(n=0,e=0,t=0)=>new he(n,e,t),n_=[[ic[0],{...ic[0],at:Nl-mn}],[ol[0],{...ol[0],at:ar-mn}]],i_=(n,e,t)=>n<e&&n>-t,nc=()=>Tt.uMist.value?Ya+12:290;function r_({scene:n,M:e,geo:t,bigShadow:i,greenShadow:s,wildShadow:r,farmShadow:o,blob:l,G:a,ptr:u,camera:g,act:m}){let d=(W,pe,De)=>{let Re=new St(t[W]||(t[W]=Xt(e[W])),pe);return Re.name=W,Re.frustumCulled=!1,De.add(Re),Re},y=(W,pe=1,De=qa,Re=i,ft=2)=>{let lt=De[W]*pe,vt=new Ii(lt*2,lt*2,6,6),At=Object.keys(De).indexOf(W),ze=vt.attributes.uv;vt.rotateX(-Qi/2);for(let Zt=0;Zt<ze.count;Zt++)ze.setXY(Zt,(At%4+ze.getX(Zt))/4,(ft-1-tf(At/4)+ze.getY(Zt))/ft);let Me=new St(vt,si(Re,.66));return Me.position.y=.06,Me.renderOrder=-4,Me.frustumCulled=!1,n.add(Me),Me},_=(W,pe)=>a.back?W.findLast(De=>De.at<a.run+pe):W.find(De=>a.run<De.at+pe),T=W=>Pi(W.at-a.run)<nc(),h=()=>a.f>0&&!(a.turn>0),f=new Set,v=W=>vn(a.s+W-a.run),b=W=>-(a.s+W-a.run),w=W=>W.lane&&xt.on?Ll(W.at,W.lane):v(W.at),A=()=>a.place===3?Ht:_n,M=Mt({lump:.5,freq:.2,round:!0}),p=Mt({lump:.4,freq:.6,round:!0}),E=(W,pe,De,Re,ft,lt,vt)=>{let At=new Pt,ze=new Pt,Me=[Wi(),Wi(),Wi(),Wi()];n.add(At),d(W,M,At),d(pe,Mt({lump:.5,freq:.2,round:!0,neck:Me}),At),ze.rotation.order="YXZ",ze.scale.setScalar(lt),At.add(ze),d(De,p,ze);let Zt=d(Re,p,ze),Te=d("hatBush",p,ze);return Zt.position.set(...ft),Te.visible=!1,{root:At,head:ze,jaw:Zt,snack:Te,bend:Me,shades:vt}},D=y("snapPot",1,yh,s,4),R=[E("dinoBody","dinoNeck","dinoHead","dinoJaw",[0,-.08,0],1,[y("dinoLeft"),y("dinoRight")]),E("snapPot","snapStalk","snapHead","snapJaw",[0,-.04,-.1],1.18,[D,D])],P=new Ii(1,1);P.rotateX(-Qi/2);let F=new St(P,si(l,.85));F.renderOrder=-3,F.frustumCulled=!1,n.add(F);let L=Wi(),I=Wi(),O=Wi(),V=Wi(),B=Wi(),K=null,z=Mt({lump:.45,freq:.3,round:!0,stiff:!0}),k=[["signDino",qa,i,2],["signBee",yh,s,4],["signCroc",Il,r,4]].map(([W,pe,De,Re])=>{let ft=d(W,z,n);return ft.geometry.boundingSphere.radius+=18,[ft,y(W,1,pe,De,Re)]}),q=()=>k.forEach((W,pe)=>{let De=pe===a.place&&Pi(Ks-a.run)<nc();for(let Re of W)Re.visible=De,De&&(Re.position.x=v(Ks),Re.position.z=b(Ks))});function Q(W,pe){if(a.place>1){for(let J of R){J.root.visible=!1;for(let ke of J.shades)ke.visible=!1}F.visible=!1,K=null;return}let De=a.place===1,Re=R[a.place],ft=Re.root,lt=Re.head,{jaw:vt,snack:At,bend:ze}=Re,Me=R[1-a.place];Me.root.visible=!1;for(let J of Me.shades)J.visible=!1;let Zt=a.mode==="title",Te=Zt?n_[0].find(J=>i_(J.at-a.run,80,nc())):_(ic,34);ft.visible=!!Te&&T(Te);let Wt=!Zt&&!a.tall&&h()&&!(Te&&f.has(Te));if(Re.shades.forEach((J,ke)=>{J.visible=ft.visible&&(De||(Te.side<0?ke===0:ke===1))}),F.visible=ft.visible,!ft.visible){K=null;return}let ln=Te.side,ui=v(Te.at)+ln*10.6,Hn=b(Te.at+2.6),ti=v(Te.at);(!K||K.d!==Te)&&(K={d:Te,t:99,how:null,lock:null},L.set(ti+ln*6.5,7.2,b(Te.at-1)),At.visible=!1),ft.position.set(ui,De?0:.06*hn(pe*1.7),Hn),ft.rotation.y=Ky[ln>0?0:1],Re.shades.forEach(J=>{J.position.x=ui,J.position.z=Hn});let qt=(Te.at+1.3-a.run)/Oi(a.speed,4);m.mateHead(B);let dn=3,Fn=De?.16+.14*Oi(0,hn(pe*2.2)):.08+.05*hn(pe*2),sn=De?.1*hn(pe*1.6):0;if(I.set(ti+ln*(6.2+.7*hn(pe*.9)),7.1+.35*hn(pe*1.3),b(Te.at-1)),O.copy(B),!Zt&&a.bot.up&&qt<.45&&qt>-.5&&!K.high&&(K.high=!0,m.five(ln),m.treat(L,3),m.party(1.2),m.count("high5")),!Zt&&a.tall){let J=nr((26-(Te.at-a.run))/14)*nr((a.run-Te.at+24)/6+1);qt<2.6&&!K.said&&(K.said=!0,(De?il:Yh)()),O.set(v(a.run+3)+a.o,4,b(a.run+3));let ke=ln*(v(a.run)+a.o-ti),ae=nr((ke-.4)/4);I.lerp(V.set(ti+ln*Oi(5.6,ke+5.6),4.9+.25*hn(pe*5)+2.4*ae,b(Te.at-1)),J),dn=4.5,Fn+=.3*J*Pi(hn(pe*6)),sn=.12*J*hn(pe*7)}else if(!Wt&&!K.how)K.lock=null,K.said=!1,!Zt&&Pi(Te.at-a.run)<30&&(Fn+=.12*Oi(0,hn(pe*5)),sn+=.1*hn(pe*3));else if(!K.how){let J=ke=>ln*es(ln*ke,0,4.5);if(qt<2.7&&qt>.72)K.said||(K.said=!0,(De?il:Yh)()),I.set(ti+J(a.o)+ln*.5,5.3+.2*hn(pe*6),b(Te.at-.6)),dn=4.5,Fn=.35+.15*hn(pe*7);else if(qt<=.72){K.lock===null&&(K.lock=J(a.o+a.vo*.12),K.rear=0),K.rear+=W,Fn=.85;let ke=Pi(a.o-K.lock),ae=De&&a.hat?ke<2.9?"hat":"miss":ke<1.3?"hit":ke<2.9&&a.hat?"hat":"miss";qt>.42?(I.set(ti+K.lock+ln*.8,6.4,b(Te.at-.2)),dn=9):(dn=13,qt>.14||ae==="miss"?I.set(ti+K.lock,ae==="miss"?1.9:4.6,b(Te.at)-.5):(I.copy(B),I.x+=ln*.5,I.y+=ae==="hat"?1.75:2,I.z-=.7),O.set(I.x,I.y-3,I.z+1.2)),ae==="hat"&&qt<.26&&L.lerp(V.copy(B).add(X[a.place]),nr(1-qt/.26)),qt<.09&&ae==="hat"&&(Fn=.1),qt<=0&&x(Te,ae)}}if(K.how){K.t+=W;let J=K.t;if(K.how==="hat"&&J<2.3){I.set(ti+ln*Ta(1.5,3.2,nr(J)),Ta(4.2,5.4,nr(J*1.4)),b(Go(Te.at+5.5,a.run+1.5+J*1.6))),dn=6,O.copy(g.position),Fn=J<.35?.1:.25+.25*hn(J*20),sn=.12*hn(J*10);let ke=J<1.6?1-tf(Oi(0,J-.4)/.32)*.16:Oi(0,1-(J-1.6)*5);At.visible=ke>.02,At.scale.setScalar(Oi(ke,.01));let ae=-1.15+.2*hn(J*20),ut=.8*ke;At.position.set(0,-.2-ut*Ea(ae),-1.75-.35*ke-ut*hn(ae)),At.rotation.set(ae,0,0)}else if(K.how==="fed"&&J<3.6){let ke=J-K.wait;I.set(ti+ln*4.2,5.1+(ke>0?.25*hn(ke*9):0),b(Te.at+.4)),dn=7,O.copy(ke<0&&Rt?Rt.p:B),Fn=ke<0?.95:ke<.18?.06:ke<2?.22+.24*hn(ke*20):.16,sn=ke>2?.22*hn(ke*10):.06*hn(ke*10),ke>=0&&!K.ate&&(K.ate=!0,m.treat(L,3),m.party(1.2));let ae=ke<0?0:1-tf(Oi(0,ke-.25)/.36)*.24;At.visible=ae>.05,At.scale.setScalar(Oi(ae,.01)*1.05),At.position.set(0,-.14,-1.42),At.rotation.set(.1,0,.1*hn(ke*20))}else K.how==="miss"&&J<1.2?(I.set(ti+K.lock+ln*.4*nr(J*2),J<.45?1.8:3.4,b(Te.at)-.5),dn=8,O.set(I.x,J<.45?-1.5:1.5,I.z+2),sn=J>.45?.5*hn(J*24):0,Fn=.05+(J>.45?.2:0)):K.how==="hit"&&J<1.2?(I.set(ti+ln*3,5.6,b(Te.at+2)),dn=7,Fn=.2+.2*Pi(hn(J*14))):At.visible=!1}if(L.lerp(I,qo(dn,W)),L.y=Oi(L.y,.7),!Zt&&a.tall&&Pi(L.z-b(a.run))<6.5){let J=v(a.run)+a.o+ln*5.2;ln*(L.x-J)<0&&(L.x=J)}ft.updateMatrixWorld(),V.copy(L),ft.worldToLocal(V),lt.position.copy(V);let In=V.x,ki=V.y,Ds=V.z;V.copy(O),ft.worldToLocal(V),V.x-=In,V.y-=ki,V.z-=Ds,V.normalize();let ps=es(KE(-V.x,-V.z),-1.5,1.5)*.8,vi=es(jE(es(V.y,-1,1)),-1.2,.4),go=qo(10,W);lt.rotation.y+=(ps+sn-lt.rotation.y)*go,lt.rotation.x+=(vi-lt.rotation.x)*go,lt.rotation.z=sn*.6,vt.rotation.x+=(-Fn-vt.rotation.x)*qo(22,W),ze[0].set(0,De?2.7:3.55,De?0:.1),ze[3].set(In,ki,Ds);let Gi=lt.rotation.y,xo=lt.rotation.x;ze[2].set(In+hn(Gi)*2.2*Ea(xo),ki+Oi(.5,-hn(xo)*2.4+.5),Ds+Ea(Gi)*2.2*Ea(xo)),De?ze[1].set(In*.05+.35*hn(pe*1.3),7.2,Ds*.05):ze[1].set(In*.12,Oi(6.6,Ta(6.6,ki+.6,.35)),-2.9);let Y=L.y/Pn[1]*.6,me=es(3.8-L.y*.2,1.8,3.6);F.position.set(L.x-Pn[0]*Y,.07,L.z-Pn[2]*Y),F.scale.set(me,1,me)}let X=[Wi(0,1.75,-.7),Wi(0,1.75,-.7)];function x(W,pe){f.add(W),K.how=pe,K.t=0,$0(),pe==="hat"?(R[a.place].snack.geometry=t[a.hat],a.hat=null,a.lost=!0,a.shock=2,m.slow(2.6,1.9),J0(),m.count("hat")):pe==="hit"?(m.hop(5),a.shock=1.2,m.slow(6,.7),m.spill(),m.count("hit")):(m.puffs(V.set(v(W.at)+K.lock,.3,b(W.at)),9),fs(),m.count("miss"))}let oe=-3.4,ue=Mt({lump:.6,freq:.5,round:!0}),xe=Mt({lump:.5,freq:.35,round:!0}),te=[0,1].map(()=>{let W=new Pt;d("shark",xe,W),n.add(W);let pe=d("foam",ue,n);return W.rotation.order="YXZ",{g:W,f:pe,o:4,dir:1,y:oe,vy:0,v:0,turn:-Qi/2,pitch:0,froth:0,duck:null,duckT:0}}),Ve=2.25,je=1.75,Je=.02,zt=-.16,wt=null,mt=new Set;function It(W,pe){if(a.place){for(let ze of te)ze.g.visible&&(ze.g.visible=ze.f.visible=!1,ze.y=oe,ze.vy=ze.froth=ze.pitch=0,ze.duck=null);return!1}let De=a.mode==="title",Re=De?n_[1].find(ze=>i_(ze.at-a.run,100,170)):_(ol,26),ft=ol.indexOf(Re),lt=Re&&Pi(Re.at-a.run)<100,vt=Re&&f.has(Re)?Re.side||1:0,At=!1;if(te.forEach((ze,Me)=>{if(ze.g.visible=!!lt&&Me<Re.sharks,ze.f.visible=ze.g.visible,!ze.g.visible){ze.y=oe,ze.vy=ze.froth=ze.pitch=0,ze.duck=null;return}let Zt=Re.sharks>1?Me?1.7:-5.6:-5.2,Te=Re.sharks>1?Me?5.6:-1.7:5.2,Wt=(Re.at-a.run)*a.f,ln=wt&&wt.k===ze,ui=Ta(Zt,Te,.5+.5*hn(pe*.8+Me*2.2)),Hn=3.4;Wt<-3&&(ui=es(ui,Zt,Te)),vt?(ui=vt*(Re.sharks>1&&vt>0==(Me===0)?5.2:7.9),Hn=7.5):!De&&Wt<40&&Wt>-1&&(a.mode==="collect"?ui=a.plan.cut===ft&&Me===0?es(a.o,Zt,Te):Re.sharks>1?Me?Te:Zt:a.dodge>0?Zt+1:Te-1:(ui=es(a.o,Zt,Te),Hn=Re.sharks>1?2:2.4));let ti=es((ui-ze.o)*3,-Hn,Hn);ze.v+=(ti-ze.v)*qo(5,W),ln||(ze.o+=ze.v*W),Pi(ze.v)>.7&&(ze.dir=QE(ze.v)),!De&&!ze.duck&&!(vt&&Pi(ze.o-a.o)>2.7)&&Wt>-2&&(Wt<9||(Wt-2.6)/Oi(a.speed,4)<1.15)?(ze.duck=Re,ze.duckT=0):ze.duck&&(ze.duck!==Re||Wt<-12||vt&&Pi(ze.o-a.o)>3.2)&&(ze.duck=null);let qt=Re.at,dn=0,Fn=ze.y;if(ln){let vi=wt.t;dn=nr((vi-.12)/.6)*(1-nr((vi-1.6)/.55)),ze.y=Ta(oe,zt+.05*hn(vi*21),dn),ze.vy=0,qt=a.run+Je,ze.dir=1,ze.turn=-Qi/2,ze.v=0,ze.o=a.o-.2+.45*dn*hn(vi*10.5)}else{let vi=ze.duckT;ze.duck&&(ze.duckT+=W);let go=ze.duck?vi<.18?-.6:oe:vt?-1+.8*Pi(hn(pe*5+Me*1.4)):-1.45+.65*hn(pe*3.2+Me*2.6);ze.vy+=((go-ze.y)*42-13*ze.vy)*W,ze.y+=ze.vy*W}let sn=-2.75,In=v(qt)+ze.o;(Fn-sn)*(ze.y-sn)<0&&m.drops(V.set(In,.2,b(qt)),9,2.4),ze.pitch+=(es((ze.y-Fn)/Oi(W,.001)*.1,-.55,.4)+dn*(.07+.045*hn(wt?wt.t*10.5+1.2:0))-ze.pitch)*qo(9,W);let ki=ze.dir>0?-Qi/2:Qi/2;ze.turn+=es((ki-ze.turn)*6,-4.5,4.5)*W,ze.g.position.set(In,ze.y,b(qt)),ze.g.rotation.set(ze.pitch,ze.turn+(ln?0:.12*hn(pe*7+Me)),ln?0:.08*hn(pe*3.1));let Ds=ln?dn>.1?1:0:ze.duck?ze.duckT<.3?1.15:Wt>4.5?.55:0:1;ze.froth+=(Ds-ze.froth)*qo(ln?7:9,W);let ps=ze.froth;if(ze.f.visible=ps>.02,ze.f.position.set(In,.06,b(qt)),ze.f.rotation.y=ze.turn,ze.f.scale.set(ps*(1+.08*hn(pe*9)),ps*(1+.25*hn(pe*7+Me)),ps*(1+.05*hn(pe*8+1))),ze.drip=(ze.drip||0)-W,ze.drip<0&&ze.y>-2.2&&(ze.drip=.07,m.drops(V.set(In+(fr()-.5)*1.4,.15,b(qt)+(fr()-.5)*.5),1,1.6,!0)),!De&&!wt&&!mt.has(ft)&&h()&&a.run>=Re.at-.25&&Me===Re.sharks-1){mt.add(ft);let vi=!vt&&a.run<Re.at+3&&te.slice(0,Re.sharks).find(go=>Pi(go.o-a.o)<1.65);vi&&!a.tall&&!a.whole?(wt={k:vi,t:0},Z0(),m.slow(1.3,2.4),a.shock=2.6,m.count("cut")):m.count("swim")}}),Re&&Pi(Re.at-a.run)<10&&(At=!0),wt){let ze=wt.t;wt.t+=W;let Me=wt.t;for(let Zt of[.65,1.1,1.55])ze<Zt&&Me>=Zt&&Z0();ze<.7&&Me>=.7&&m.spill(),ze<Ve&&Me>=Ve&&Zl(),a.gap=Me<Ve?je*nr((Me-.02)/.3)+.03*hn(Me*40):je*(1-nr((Me-Ve)/.16))-.14*hn(es((Me-Ve-.16)/.3,0,1)*Qi),ze<Ve+.16&&Me>=Ve+.16&&(m.hop(3.6),m.drops(V.set(v(a.run)+a.o,.3,b(a.run)),14,4)),Me>Ve+.6&&(wt=null,a.gap=0)}return At}let qe=new Pt;n.add(qe);let Le=Mt({lump:.45,freq:.4,round:!0}),Ne=["stall","stallFar"].map(W=>{let pe=d(W,Le,qe);return pe.scale.setScalar(t_),pe});for(let W of Xl)t[W+"Far"]=Xt(e[W+"Far"]);let rt=y("stall",t_),He=1.382,Ee=-.16,Be=new WeakMap,ee=["hatBush","hatCow"],H=(W,pe)=>{if(Be.has(W))return Be.get(W);let De=W.attributes.position,Re=Ea(Ee),ft=hn(Ee),lt=9,vt=-9,At=0;for(let Me of new Set(W.index.array)){let Zt=De.getX(Me),Te=De.getY(Me),Wt=De.getZ(Me);if(vt=Oi(vt,Te),At=Oi(At,Pi(Zt),Pi(Wt)),!(pe&&Math.hypot(Zt,Wt)<.62))for(let ln of[Qi-.2,Qi,Qi+.2])lt=Go(lt,Te*Re-(Wt*Ea(ln)-Zt*hn(ln))*ft)}let ze={low:lt,wide:At,mid:(lt+vt)/2,up:es(.98-(vt-lt),.05,.3)};return Be.set(W,ze),ze},Xe=new WeakMap,ct=W=>{let pe=t[W];if(W!=="hatPirate")return pe;if(Xe.has(pe))return Xe.get(pe);let De=pe.attributes.position,Re=pe.attributes.col,ft=pe.index.array,lt=ze=>De.getY(ze)<.53&&Re.getX(ze)<.32&&Re.getY(ze)<.32,vt=[];for(let ze=0;ze<ft.length;ze+=3)lt(ft[ze])&&lt(ft[ze+1])&&lt(ft[ze+2])||vt.push(ft[ze],ft[ze+1],ft[ze+2]);let At=pe.clone();return At.setIndex(vt),Xe.set(pe,At),At},$e=Xl.slice(0,3).map((W,pe)=>{let De=d(W,p,qe);De.renderOrder=2;let Re=new St(P,si(l,.62));return Re.renderOrder=1,Re.frustumCulled=!1,qe.add(Re),{n:W,m:De,dark:Re,up:0,x:(pe-1)*1.42}}),ie=null,be=null,le=()=>{let W=$e.map(De=>De.n),pe=Xl.filter(De=>!W.includes(De)&&De!==a.hat);$e.forEach(De=>{De.n=pe.splice(tf(fr()*pe.length),1)[0]})},c=d("hatBush",p,n);c.visible=!1;function N(W,pe){let De=_(sc(a),30);if(De!==be&&(be=De,De&&le()),qe.visible=rt.visible=a.mode!=="title"&&!!De&&T(De),!qe.visible)return;qe.position.set(w(De)+JE,0,b(De.at)),rt.position.x=qe.position.x,rt.position.z=qe.position.z;let Re=Pi(De.at-a.run)>60;Ne.forEach((lt,vt)=>{lt.visible=Re===!!vt}),a.stage==="go"&&a.lost&&!ie&&h()&&De.at+1-a.run<.4&&De.at+1-a.run>-3&&(ie={q:De,t:0,pick:1,done:-1,cost:Go(ZE,_t.coins)},a.stage="shop",document.body.classList.add("shop"),m.price(ie.cost));let ft=ie&&ie.done<0;if(ie&&(ie.t+=W),ft&&u.seen){let lt=C();lt>=0&&(ie.pick=lt)}if($e.forEach((lt,vt)=>{let At=ft&&ie.pick===vt;lt.up+=((At?1:0)-lt.up)*qo(12,W);let ze=H(lt.m.geometry=ct(lt.n),ee.includes(lt.n));lt.low=He-ze.low,lt.mid=ze.mid;let Me=ze.wide*2.5*(1-.35*lt.up);lt.dark.position.set(lt.x+.05,He+.01,.1),lt.dark.scale.set(Me,1,Me*.9),lt.dark.visible=lt.m.visible=!(ie&&ie.done>=0&&ie.pick===vt),Re&&(lt.m.geometry=t[lt.n+"Far"]),lt.m.position.set(lt.x,lt.low+lt.up*ze.up*(1+.45*Pi(hn(pe*5))),.12+lt.up*.4),lt.m.rotation.set(Ee,Qi+Ta(.2*hn(pe+vt),.55*hn(pe*3),lt.up),0)}),ie&&ie.done>=0){let lt=ie.done;ie.done+=W;let vt=es((ie.done-.35)/.7,0,1);m.mateHead(B,!0);let At=$e[ie.pick];vt<1?(c.visible=!0,V.set(qe.position.x+At.x,1.3,qe.position.z+.12).lerp(B,nr(vt)),V.y+=hn(vt*Qi)*2.6,c.position.copy(V),c.rotation.set(0,Qi+nr(vt)*Qi*5,0)):(c.visible=!1,a.hat||(a.hat=At.n,a.lost=!1,m.party(1.4),lu(6))),ie.done>1.9&&(ie=null,a.stage="go",document.body.classList.remove("shop"))}}let C=()=>{let W=-1,pe=.34;return $e.forEach((De,Re)=>{De.m.getWorldPosition(V),V.y+=(De.mid||.6)+Zc(V.x,V.z,g.position),V.project(g);let ft=Math.hypot((V.x-u.x)*g.aspect,V.y-u.y);ft<pe&&(pe=ft,W=Re)}),W},j=new Pt,fe=new Pt;n.add(j),j.scale.setScalar(lp),j.add(fe),fe.position.set(0,1.4,-1);let de=d("chestBase",Mt({lump:.45,freq:.5,round:!0}),j);de.geometry.computeBoundingBox();let ve=de.geometry.boundingBox.max.x*lp,_e=de.geometry.boundingBox.max.z*lp;d("chestLid",de.material,fe);let se=d("chestBaseFar",de.material,j),Pe=d("chestLidFar",de.material,fe),re=fe.children[0],st=y("chest",lp),Z=["#46a04a","#7dbb3c","#2f8a6b"],Oe=[["flowerPink","flowerPurple","flowerBlue"].map(W=>Xt(e[W])),Z.map(W=>Xt(Mr(e.jungleLeaf,"jungle",W))),[0,1,2].map(()=>Xt(e.lamb)),[0,1,2].map(()=>Xt(e.cog))],ot=9,et=9,yt=Oe[0].map(W=>{let pe=new Ji(W,Mt({lump:.4,freq:.8,glow:.05}),et);return pe.frustumCulled=!1,n.add(pe),pe}),dt=new Ji(P,si(l,.78),et*3);dt.renderOrder=-3,dt.frustumCulled=!1,n.add(dt);let Lt=[-1.35,-1.35,0,-1.48],tt=[e.flowerPink,e.jungleLeaf,null,e.cog].map((W,pe)=>W&&Array.from({length:9},(De,Re)=>{let ft=Ea(Lt[pe]*Re/8),lt=hn(Lt[pe]*Re/8),vt=0;for(let At=0;At<W.n;At++)vt=Oi(vt,Math.hypot(W.pos[At*3],W.pos[At*3+1])*ft+W.pos[At*3+2]*lt);return vt})),jt=W=>{let pe=es(W,0,1)*8,De=Go(7,tf(pe));return Ta(tt[a.place][De],tt[a.place][De+1],pe-De)},Ke=[],gt=W=>{let pe=.7*W.k;return Oi(...[[0,0],[pe,0],[-pe,0],[0,pe],[0,-pe]].map(([De,Re])=>m.under(di-W.z-Re,v(di)+W.x+De)))},on=(W,pe)=>{if(a.place!==2)return 0;let De=Oi(Pi(W)/5.4,pe/2.9);return y1*(1-nr((De-.82)/.26))},Ln=9,Qt={t:0,lid:0,vl:0,hopT:9},ye=new Dn,Qe=new ni,Ue=new ls,at=Wi();function bt(W,pe){for(let De=0;De<W;De++)Ke.push({yaw:Qi+(fr()-.5)*2.4,x:(fr()-.5)*2.6,y:2.4+a.high,z:(fr()-.5)*1.2,vx:(fr()-.5)*8,vy:pe+fr()*4.5,vz:(fr()-.35)*6,r:fr()*6,w:(fr()-.5)*9,k:(.55+fr()*.45)*(a.place===2?1.5:1),t:0});for(;Ke.length>et*3;)Ke.shift()}function Ut(W,pe){let De=a.mode!=="title"&&di-a.run<nc();j.visible=st.visible=De;for(let Me of[...yt,dt])Me.visible=De&&Ke.length>0;if(!De)return;se.visible=Pe.visible=di-a.run>70,de.visible=re.visible=!se.visible,a.stage==="gone"&&m.travel();let Re=v(di),ft=b(di);Qt.t+=W,Qt.hopT+=W,Ln+=W,a.chestT=Qt.t;let lt=a.place===2;a.stage==="go"&&a.run>=e_-.4&&(a.stage="chest",Qt.t=0,document.body.classList.add("chest"),va());let vt=0,At=0,ze=0;if(a.stage==="chest"){let Me=Qt.t%1.5;At=Me<.5?.45*hn(Me/.5*Qi):0,ze=Me<.5?.05*hn(Me*38):0,vt=Me<.5?.12*hn(Me/.5*Qi):0}if(a.stage==="open"&&(vt=1.95,Qt.t>(lt?3.3:Qt.show||1.5)&&(a.stage="end",Qt.t=0,document.body.classList.remove("chest"),document.body.classList.add("end"),m.ended())),a.stage==="end"&&(vt=1.95),a.stage==="leap"&&(vt=Qt.t>ef+.05?0:1.95,Qt.t>ef*.6&&!Qt.stuck&&(Qt.stuck=!0,Zl(),m.party(.9)),Qt.t>ef+.05&&!Qt.shut&&(Qt.shut=!0,Qt.hopT=0,fs(),va(),bt(lt?3:12,5)),Qt.t>ef+1.4)){a.stage="gone";return}Qt.hopT<.45&&(At=.7*hn(Qt.hopT/.45*Qi),ze=.07*hn(Qt.hopT*40)),Qt.vl+=((vt-Qt.lid)*160-Qt.vl*13)*W,Qt.lid=Oi(0,Qt.lid+Qt.vl*W),fe.rotation.x=-Qt.lid,j.position.set(Re,At+a.high,ft),j.rotation.z=ze,st.position.set(Re,.06+a.high,ft),st.scale.setScalar(lt?.62:1),Ke.forEach(Me=>{Me.t+=W,Me.bed=lt?0:gt(Me);let Zt=Me.low=lt?on(Me.x,Me.z):Me.bed+jt(1)*Me.k;Me.y<Zt&&!Me.vy&&(Me.y=Zt),lt&&Me.y<=Zt+.01&&Me.vy<=0&&fr()<W*.55&&(Me.vy=3.4,Me.turn=(fr()-.5)*2),Me.turn&&(Me.yaw+=Me.turn*W*2,Me.y<=Zt&&(Me.turn=0)),(Me.y>Zt||Me.vy>0)&&(Me.vy-=12*W,Me.x+=Me.vx*W,Me.y+=Me.vy*W,Me.z+=Me.vz*W,Me.r+=Me.w*W,Me.y<Zt&&(Me.y=Zt,Me.vy=Me.vy<-3?-Me.vy*.35:0,Me.vx*=.5,Me.vz*=.5,Me.vy||(Me.vx=Me.vz=0)))}),Ke.forEach((Me,Zt)=>{if(Me.vy>0)return;let Te=.8*Me.k,Wt=qo(7,W);for(let Hn=0;Hn<Zt;Hn++){let ti=Ke[Hn];if(ti.vy>0)continue;let qt=Me.x-ti.x,dn=Me.z-ti.z,Fn=Te+.8*ti.k,sn=Math.hypot(qt,dn)||.01;if(sn>=Fn)continue;let In=(Fn-sn)/sn*.5*Wt;qt=(qt||.01)*In,dn*=In,Me.x+=qt,Me.z+=dn,ti.x-=qt,ti.z-=dn}let ln=ve+Te-Pi(Me.x),ui=_e+Te-Pi(Me.z);if(ln>0&&ui>0&&(ln<ui?Me.x+=(Me.x<0?-ln:ln)*Wt*1.6:Me.z+=(Me.z<0?-ui:ui)*Wt*1.6),lt&&a.stage!=="leap"){let Hn=Me.x-a.o,ti=Me.z-(di-a.run),qt=1.3+Te-Pi(Hn),dn=3+Te-Pi(ti);qt>0&&dn>0&&(Me.x+=(Hn<0?-qt:qt)*Wt*1.6)}}),yt.forEach((Me,Zt)=>{for(let Te=0;Te<et;Te++){let Wt=Ke[Te*3+Zt];if(!Wt)ye.makeScale(0,0,0);else{let Hn=lt?Wt.landed=Wt.landed||Wt.y<on(Wt.x,Wt.z)+.02:Wt.vy<=0&&Wt.y<Wt.low+.9*Wt.k?1:0;Wt.flat=(Wt.flat||0)+(Hn-(Wt.flat||0))*qo(8,W),ye.compose(V.set(Re+Wt.x,lt?Wt.y:Oi(Wt.y,Wt.bed+jt(Wt.flat)*Wt.k),ft+Wt.z),lt?Qe.setFromEuler(Ue.set(hn(Wt.r)*.9*(1-Wt.flat),Wt.yaw,Ea(Wt.r)*.9*(1-Wt.flat))):Qe.setFromEuler(Ue.set(Lt[a.place]*Wt.flat,0,Wt.r)),at.setScalar(Wt.k*Go(1,Wt.t*6)))}Me.setMatrixAt(Te,ye);let ln=Wt&&!lt?es(1-(V.y-Wt.bed-.3)/3,0,1):0,ui=ln*(Wt?Wt.k*(2.4+1.9*ln):0);ye.makeScale(ui,1,ui),ln&&ye.setPosition(Re+Wt.x-.14*Wt.k,Wt.bed+.03,ft+Wt.z+.06),dt.setMatrixAt(Te*3+Zt,ye)}Me.instanceMatrix.needsUpdate=!0}),dt.instanceMatrix.needsUpdate=!0}let Vt=[[Wi(4.4,8.4,24),Wi(0,3.5,-4)],[Wi(7.4,7,8.5),Wi(3.9,5.7,-18)],[Wi(7.6,8.4,30),Wi(-.6,4.3,-2)]],Ot={on:!1,p:Wi(),l:Wi()},kt=0,Ft=$v({scene:n,M:e,blob:l,G:a,act:m,X:v,Z:b,seen:nc,camera:g,next:_,onward:h,met:f}),_n=Kv({scene:n,M:e,blob:l,sheet:r,geo:t,G:a,act:m,X:v,Z:b,seen:nc,camera:g,next:_,onward:h,met:f}),Ht=Qv({scene:n,M:e,blob:l,sheet:o,geo:t,G:a,act:m,X:v,Z:b,seen:nc,camera:g,onward:h,met:f}),fn={snag:d("snag",p,n),fish:d("fish",p,n),flower:d("flowerPink",p,n)},En=3.2;for(let W in fn)fn[W].visible=!1;let Rt=null,ci=0,Bn=null,Vi=Wi(),Ti=Wi(),pi=()=>{if(a.place>1||!h()||a.stage!=="go"||a.mode!=="collect"||a.tall||wt||Rt)return null;let W=Oi(a.speed,4),pe=K&&!K.how&&!f.has(K.d)&&R[a.place].root.visible?K.d:null,De=pe?(pe.at+1.3-a.run)/W:9;if(De<En&&De>.1)return{food:"snag",long:Go(.55,Oi(.12,De*.7)),who:pe};if(a.place){let lt=Ft.hungry(En);return lt?{food:"flower",long:.5,who:lt}:null}let Re=ol.find(lt=>a.run<lt.at),ft=Re?(Re.at-a.run)/W:9;return Re&&!f.has(Re)&&ft<En+.4&&ft>.35?{food:"fish",long:.75,who:Re}:null};function U(){if(a.place>1)return A().press();let W=pi();return W?(m.hand(Vi),Rt={...W,t:0,from:Vi.clone(),p:Vi.clone(),done:!1},f.add(W.who),Zh(),m.count("fed"),W.food==="snag"?(K.how="fed",K.t=0,K.ate=!1,K.wait=W.long,R[a.place].snack.geometry=t.snag):W.food==="flower"?Ft.feed(W.long):W.who.side=a.o>0?-1:1,!0):!1}function ce(W,pe){let De=pi();ci+=((De?1:0)-ci)*qo(14,W),a.hold=!!De,a.five=a.place>1?A().five:0,a.brace=a.place>1&&A().holding,De&&(Bn=De.food);for(let vt in fn)fn[vt].visible=!1;if(m.hand(Vi),Bn&&ci>.03&&!Rt){let vt=fn[Bn];vt.visible=!0,vt.scale.setScalar(.72*ci),vt.position.set(Vi.x,Vi.y+(Bn==="flower"?.5:Bn==="fish"?.42:.22)*ci+.06*hn(pe*9),Vi.z),vt.rotation.set(Bn==="fish"?1.2:0,Bn==="fish"?0:.3,(Bn==="fish"?.35:.16)*hn(pe*(Bn==="fish"?24:9)))}if(!Rt)return;let Re=fn[Rt.food],ft=R[a.place].head;Rt.t+=W;let lt=Go(1,Rt.t/Rt.long);Rt.food==="snag"?(I.set(0,-.14,-1.42),ft.updateWorldMatrix(!0,!1),ft.localToWorld(I)):Rt.food==="flower"?Ft.mouth(I):I.set(v(Rt.who.at)+Rt.who.side*7,.1,b(Rt.who.at)),Rt.done||(Ti.copy(Rt.p),Rt.p.lerpVectors(Rt.from,I,lt),Rt.p.y+=hn(lt*Qi)*(Rt.food==="fish"?3:1.5),Re.visible=!0,Re.scale.setScalar(Ta(.72,1.05,lt)),Re.position.copy(Rt.p),Re.rotation.set(Rt.t*9,Rt.food==="fish"?Qi/2*-Rt.who.side:0,0)),lt>=1&&!Rt.done&&(Rt.done=!0,Rt.food==="snag"?($0(),Kh()):Rt.food==="fish"?(uu(),Kh(),m.drops(I,16,4),m.treat(V.copy(I).setY(1),3),m.party(1.2)):(Kh(),m.treat(I,3),m.party(1.2))),Rt.done&&Rt.food==="flower"&&Ft.root.visible&&Rt.t<5?(Re.visible=!0,Re.scale.setScalar(1),Re.position.copy(I),Re.position.y-=.35,Re.rotation.set(.5,0,.3*hn(pe*6))):Rt.done&&(Rt=null)}function Ie(W){if(a.stage==="shop"&&ie&&ie.done<0&&ie.t>.5){if(W){let De=C();if(De<0)return!0;ie.pick=De}let pe=ie.cost;return ie.done=0,c.geometry=t[$e[ie.pick].n],m.pay(pe,V.set(qe.position.x,2.4,qe.position.z)),$h(pe),m.price(0),!0}return a.stage==="chest"&&Qt.t>.4?(a.stage="open",Qt.t=0,Qt.vl=6,Kl(),va(),a.place===3?Qt.show=m.reveal():Oo(),bt(a.place===2?ot:et*3,6),m.burst(V.set(v(di),2.6+a.high,b(di)),26,6),a.place!==3&&m.party(2),!0):(a.stage==="open"&&(Ln=0),a.stage!=="go")}let Ae=Array.from({length:40},()=>({})),Ce=[],Ye=0,Ct=(W,pe,De,Re,ft,lt=null,vt=null,At=!1)=>{Ye<Ae.length&&Ce.push(Object.assign(Ae[Ye++],{x:W,z:pe,r:De,low:Re,top:ft,hit:lt,who:vt,tall:At}))},Fe=W=>{W.vy-=7,m.drops(V.copy(W.g.position).setY(.2),8,2.6)};function Dt(){if(Ce.length=Ye=0,a.place===1?Ft.solids(Ct):a.place>1&&A().solids(Ct),a.place<2&&R[a.place].root.visible){let W=R[a.place].head.getWorldDirection(I);for(let pe of a.place?[.5,1.6]:[.2,1.2])Ct(L.x-W.x*pe,L.z-W.z*pe,a.place?1.15:.75,L.y-W.y*pe-(a.place?1.1+.5*pe:.6+.4*pe),L.y+1,null,null,!0)}for(let W of te)W.g.visible&&W.y>-2.6&&Ct(W.g.position.x-hn(W.turn)*-.5,W.g.position.z+Ea(W.turn)*.5,.95,-1,W.y+2.5,Fe,W);if(j.visible&&a.place!==2)for(let W of[-1.45,0,1.45])Ct(v(di)+W,b(di),1.95,0,2.6,null,null,!0);return Ce}return{solid:Dt,whip:W=>a.place===2?_n.whip(W):null,press:Ie,skipShop(){ie&&ie.done<0&&(ie=null,a.stage="go",document.body.classList.remove("shop"),m.price(0))},pick(W){ie&&ie.done<0&&(u.seen=!1,ie.pick=es(ie.pick+W,0,2),ya())},fresh(){yt.forEach((W,pe)=>{W.geometry=Oe[a.place][pe]}),a.high=a.place===2?y1:0,Ft.root.visible=a.place===1,Ft.fresh(),_n.fresh(),Ht.fresh(),f.clear(),Rt=null,ci=0,Bn=null,a.hold=!1;for(let W in fn)fn[W].visible=!1;K=null,wt=null,mt.clear(),ie=be=null,c.visible=R[0].snack.visible=R[1].snack.visible=!1,Ke.length=0,Qt={t:0,lid:0,vl:0,hopT:9};for(let W of te)W.o=4,W.y=oe,W.v=W.vy=W.froth=W.pitch=0,W.duck=null;a.gap=0},speed(W){if(a.stage!=="go")return 0;if(a.f<0)return W;let pe=De=>{let Re=De-a.run;Re>-3&&(W=Go(W,Oi(Re*1.5,.8)))};if(a.place===3&&(W=Ht.speed(W)),a.lost)for(let De of sc(a))a.run<De.at+1.5&&pe(De.at+1.2);return a.run>di-60&&pe(e_+.2),W},edge(W,pe){let De=pe??a.run,Re=a.tall&&pe===void 0?1:0,ft=8.8,lt=(vt,At,ze)=>{let Me=Pi(vt-De)-At;Me<28&&(ft=Go(ft,Ta(ze,8.8,nr(es(Me/28,0,1)))))};for(let vt of sc(a))W>0&&lt(vt.at,5+Re,5-1.7*Re);if(a.place<3&&lt(Ks,4+Re,4.7-.7*Re),a.place===3)return Ht.edge(ft,W,lt),Go(ft,Ht.inner(W,De));if(a.place<2)for(let vt of ic)vt.side===W&&lt(vt.at,9+3*Re,7.2-2.7*Re);for(let vt of rc(a))lt(vt.at,9,7.2);return ft},drift(W){if(a.f<0)return W;if(a.run>di-45)return 0;if(a.lost){for(let pe of sc(a))if(Pi(pe.at-6-a.run)<16)return 3.3}return a.place===3?Ht.drift(a.mode==="collect"?Ht.wander(W):W):a.mode!=="collect"?W:a.place>1?_n.drift(W):(ic.forEach(pe=>{pe.at-a.run<36&&a.run<pe.at+3&&(W=-pe.side*2)}),a.place?Ft.drift(W):(ol.forEach((pe,De)=>{let Re=pe.at-a.run;Re<40&&Re>-4&&(Re>38&&(a.dodge=te[0].o>0?-1:1),W=a.plan.cut===De?te[0].o:pe.sharks>1?0:3.3*a.dodge)}),W))},get lookAtStall(){return!!ie},get friend(){return a.f>0&&a.place<2&&R[a.place].root.visible&&L.z<b(a.run-6)?L:null},get cutting(){return!!wt},get tied(){return a.place===3&&Ht.tied},coinAt(W){if(a.place===3)return 0;if(a.place>1)return _n.coinAt(W);let pe=ic.find(Re=>W>Re.at-30&&W<Re.at+10);if(pe)return-pe.side*3.3;if(!a.place)return 0;let De=fa.find(Re=>W>Re.at-26&&W<Re.at+9);return De?De.dir*4.4:0},get hungry(){return!!(a.place>1?A().meal():pi())},feed:U,shift(W){L.z+=W,Ft.shift(W),_n.shift(W),Ht.shift(W),Rt&&(Rt.from.z+=W,Rt.p.z+=W)},busy(W,pe){return a.place===3?Ht.busy(W,pe):(a.place>1?[...Ol,...zl,...Lh]:[...ic,...a.place?kl:ol]).some(De=>W>De.at-42&&W<De.at+14)},lead(W,pe){a.place===3&&Ht.lead(W,pe)},step(W,pe){kt=W,ce(W,pe),q(),Q(W,pe),a.place===1&&Ft.step(W,pe),a.place===2&&_n.step(W,pe),a.place===3&&Ht.step(W,pe);let De=It(W,pe);return N(W,pe),Ut(W,pe),De},leap(){return a.stage==="leap"?es(Qt.t/ef,0,1):a.stage==="gone"?1:-1},get choosing(){return a.stage==="end"&&Qt.t>.4&&Ln>.7},poke(){Ln=0},dive(){this.choosing&&(a.stage="leap",Qt.t=0,m.fold(),document.body.classList.remove("end"),document.body.classList.add("chest"),_a())},camera(W,pe){if(ie)return W.set(w(ie.q)+5.9,3.1,b(ie.q.at)+7.6),pe.set(w(ie.q)+6.5,1.95,b(ie.q.at)),!0;if(wt&&wt.t<Ve+.15)return W.set(v(a.run)+a.o+8.2,4.2,b(a.run)+6.2),pe.set(v(a.run)+a.o-.3,1.2,b(a.run)+.2),!0;if(a.place===3&&Ht.camera(W,pe))return!0;if(a.stage!=="go"&&a.stage!=="shop"&&a.place===2){let De=v(di),Re=b(di),ft=a.stage==="end"?Vt[2]:a.stage==="open"&&Qt.t>.75&&Qt.t<2.85?Vt[1]:Vt[0],lt=Ot.on?1-s_(-3.4*kt):1;return Ot.on=!0,Ot.p.lerp(ft[0],lt),Ot.l.lerp(ft[1],lt),W.set(De,0,Re).add(Ot.p),pe.set(De,0,Re).add(Ot.l),!0}if(Ot.on=!1,a.stage!=="go"&&a.stage!=="shop"){let De=v(di),Re=b(di);return a.stage==="end"?(W.set(De+11.6,6,Re+20.6),pe.set(De-1.3,1.5,Re+3.4)):(W.set(De+9.6,5,Re+16.2),pe.set(De-1.2,2.3,Re+3)),!0}return!1},hint(W){return a.stage==="chest"&&Qt.t>1?(W.set(v(di)+.4,1.2+a.high,b(di)+1.6),!0):ie&&ie.done<0&&ie.t>2.5&&!u.seen?($e[ie.pick].m.getWorldPosition(W),W.y+=.4,!0):!1},showAll(W){for(let[pe]of k)pe.frustumCulled=!W;Ft.showAll(W),_n.showAll(W),Ht.showAll(W),W&&(Ft.root.visible=!0);for(let pe of[F,...R.flatMap(De=>[De.root,De.snack,...De.shades]),...te.flatMap(De=>[De.g,De.f]),qe,rt,c,...Object.values(fn),j,st,...yt,dt,...k.flat()])pe.visible=W;W&&Ke.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},gaze:W=>a.place===3?Ht.gaze(W):0,tight:(W,pe)=>a.place===3&&Ht.tight(W,pe)||a.place<3&&Pi(W-Ks)<3,headroom:()=>a.mode==="title"?1:a.place===3?Ht.headroom():Ks-a.run<15&&Ks-a.run>-3?0:1,low:()=>a.place===3&&a.mode!=="title"?Ht.low():0,test:{sharks:te,critters:Ft,wild:_n,flock:Ht,met:f,FOOD:fn,hp:L,SIP:X,BEASTS:R,get toss(){return Rt},get bite(){return K},get shop(){return ie},get chest(){return Qt},petals:Ke,hats:$e}}}var{sin:As,cos:eT,max:oc,min:o_,abs:_1,exp:a_,PI:nf}=Math,M1=(n,e,t)=>n<e?e:n>t?t:n,zi=(n,e,t)=>n+(e-n)*t,up=(n,e)=>1-a_(-n*e),tT=n=>(n=M1(n,0,1),n*n*(3-2*n)),b1=n=>(n=M1(n,0,1)-1,1+2.4*n*n*n+1.4*n*n),xu=.53,hp=3.4,w1=.72,al=-.3,S1=.88,fp=[0,1.36,2.66],dp=.78;function l_(n,e,t,i,s){let r=new Pt,o=new Pt,l=[...Do];r.visible=!1,r.add(o);let a=(p,E,D)=>{let R=new St(p,E);return R.frustumCulled=!1,D.add(R),R},u=p=>{let E=new Pt;return p.add(E),E},g={},m=(p,E,D,R=i)=>{let[P,F]=g[p]||(g[p]=su(n,e,p,E));return a(P,t.mats[E==="teal"?0:1],D),a(F,R,D),D},d=m("botCab","teal",u(o)),y=m("botNose","teal",u(o)),_=a(n.get("botHips"),i,o),T=m("botHead","teal",u(o),s);T.rotation.order="YXZ";let h=[-1,1].map(p=>{let E=m("botArm","teal",u(o),s),D=u(E);a(g.botFore?g.botFore[0]:(g.botFore=su(n,e,"botFore","tray"))[0],t.mats[1],D);let R=g.botCuff||(g.botCuff=su(n,e,"botFore","teal",g.botFore[1]));return a(R[0],t.mats[0],D),a(R[1],s,D),D.position.y=-1.02,{g:E,fore:D,s:p,x:0,z:.2,b:.5}}),f=[-1,1].map((p,E)=>{let D=u(r),R=m(E?"botLegR":"botLegL","tray",u(D)),P=m("botBoot","teal",u(D)),F=[E,E+2].map(L=>({m:a(n.get("wheel"),s,D),from:I0[L],z:L<2?-.6:.6}));return{g:D,tray:R,boot:P,wheels:F,s:p,x:0,z:0}}),v=a(n.get("key"),s,o),b=0,w=0,A=0,M=0;return{root:r,torso:o,head:T,seat:l,key:v,land(p){w=o_(1,p)},step(p,E,{k:D,speed:R,steer:P=0,lean:F=0,up:L=0,party:I=!1,five:O=0,face:V=0,look:B=0,spin:K=0,roll:z=0,still:k=!1}){let q=(qe,Le)=>tT((D-qe)/(Le-qe)),Q=b1(q(.08,.66)),X=q(.1,.6),x=q(.3,.66),oe=b1((D-.48)/.34),ue=b1((D-.7)/.3),xe=o_(1,R/9)*q(.8,1),te=Math.floor(b*2);b+=p*(R>.5?.55+.35*xe:0);let Ve=As(b*2*nf)*xe,je=L>.5&&D>.8?1:0;w*=a_(-5*p),M+=(je-M)*up(12,p);let Je=w*eT(w*9)*.16;r.scale.set(zi(1,S1,Q)*(1+Je*.4),zi(1,S1,Q)*(1-Je),zi(1,S1,Q)*(1+Je*.4)),A+=(V-A)*up(5,p),r.rotation.set(0,A,0),r.position.x=.24*Ve*q(.8,1);let zt=k?.05*_1(As(E*5.2))+(I?.22*_1(As(E*7)):0):.1*_1(Ve),wt=zi(xu,hp,Q);o.position.set(0,wt+(zt-.16*q(0,.1)*(1-q(.1,.3)))*(D<1?D:1),al),o.rotation.set((.1*xe-.16*M)*q(.7,1),-.16*Ve,(-F*1.4-.1*Ve+(k?(I?.1:.03)*As(E*(I?7:2.1)):0))*q(.6,1),"YXZ"),d.position.set(0,-xu,-al),y.position.set(0,-xu,-al+.95*q(.34,.74)),_.scale.setScalar(oc(.01,x)),T.position.set(0,zi(.9,1.77,ue),-.34),T.scale.setScalar(oc(.01,ue)),T.rotation.set(-.1*xe+.05*As(E*2.3)+.12*M,M1(B-P*1.2,-1,1),.07*As(E*1.7)+.1*Ve),h.forEach(qe=>{let Le=qe.s*Ve,Ne=.75*Le,rt=.3+.12*xe,He=.75+.35*Le;M>.5?(Ne=-.2,rt=2.35+.18*As(E*17+qe.s),He=.25):O===qe.s?(Ne=.55,rt=1.75+.1*As(E*9),He=.35):I?(Ne=.2,rt=qe.s>0?2.45+.35*As(E*9):1.5+.35*As(E*7),He=qe.s>0?.35+.3*As(E*9):.9):k&&(Ne=.08*As(E*2.1),rt=.28+.05*As(E*2.1+qe.s),He=.45);let Ee=up(11,p);qe.x+=(Ne-qe.x)*Ee,qe.z+=(rt-qe.z)*Ee,qe.b+=(He-qe.b)*Ee,qe.g.position.set(qe.s*zi(.5,1.42,oe),zi(.9,1.47,oe),zi(0,-.25,oe)),qe.g.scale.setScalar(oc(.01,oe)),qe.g.rotation.set(qe.x,0,qe.s*qe.z*q(.5,.95)),qe.fore.rotation.set(qe.b,0,0)}),f.forEach(qe=>{let Le=oc(0,-qe.s*Ve),Ne=oc(0,qe.s*Ve),rt=M*qe.s,He=-.42*Le+.16*Ne,Ee=.26*Le;M>.01&&(He=zi(He,.75*rt,M),Ee=zi(Ee,.1,M)),k&&I&&(He=0,Ee=.1*oc(0,qe.s*As(E*7)));let Be=up(je?10:16,p),ee=q(.7,1);qe.x+=(He-qe.x)*Be,qe.z+=(Ee-qe.z)*Be,qe.g.position.set(qe.s*w1,wt,al),qe.g.rotation.set(qe.x*ee,-qe.s*.3*Le*ee,qe.s*qe.z*ee),qe.tray.position.set(-qe.s*zi(w1,.6,X),zi(-xu,.1,X),zi(-al,-1.05,X)),qe.tray.rotation.x=nf/2*X,qe.tray.scale.z=zi(1,.77,X),qe.boot.position.set(0,-hp,-.05),qe.boot.scale.setScalar(oc(.01,x)),x<1&&(qe.boot.position.y=zi(-wt+.5,-hp,x)),qe.wheels.forEach(H=>{let Xe=q(.12,.6);H.m.position.set(zi(H.from[0]-qe.s*w1,0,Xe),zi(H.from[1]-wt,.52-hp,Xe)+.5*As(Xe*nf),zi(H.from[2]-al,H.z-.05,Xe)),H.m.rotation.x=z})});let mt=q(.2,.62);v.position.set(0,zi(fp[1]-xu,.7,mt)+.6*As(mt*nf),zi(fp[2]-al,.52,mt)),v.rotation.z=K,v.scale.setScalar(zi(dp,1.15,mt));let It=q(.18,.78);return l[0]=zi(Do[0],-1.42,It),l[1]=zi(Do[1]-xu,1.84,It)+1.3*As(It*nf),l[2]=zi(Do[2]-al,-.25,It),xe>.2&&!je&&Math.floor(b*2)!==te}}}var{sin:Xs,cos:sf,exp:nT,max:vu,min:yu,abs:_u,hypot:p_,floor:iT,PI:m_}=Math,mp={surf:[.62,2.29,-.55,0],duck:[0,1.52,-1.9,0],teddy:[0,1.29,-2.8,0],horns:[0,1.62,-2.9,0],cat:[-.3,2.32,-.55,0],sunnies:[0,1.86,-1.4,0],flowers:[0,0,0,1],dog:[.5,1.07,1.72,1],flag:[-1,2.44,.14,1],balloons:[-1.08,1.5,2.5,1],pinwheel:[.96,2.44,.14,1],rocketL:[-1.36,1.18,1.18,1],rocketR:[1.36,1.18,1.18,1]},pp=Object.keys(mp),g_=(n,e)=>{let t=new Map,i=[],s=[],r=[],o=[];for(let l=0;l<n.idx.length;l+=3){let a=[n.idx[l],n.idx[l+1],n.idx[l+2]];if(a.every(u=>e(n.pos[u*3],n.pos[u*3+1],n.pos[u*3+2])))for(let u of a){let g=t.get(u);g===void 0&&(g=i.length/3,t.set(u,g),i.push(...n.pos.slice(u*3,u*3+3)),s.push(...n.nrm.slice(u*4,u*4+4)),r.push(...n.col.slice(u*4,u*4+4))),o.push(g)}}return{pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}};function Aa(n,e,t,i=1e9){let{pos:s,idx:r}=n,[o,l,a]=e,[u,g,m]=t,d=i,y=-1;for(let A=0;A<r.length;A+=3){let M=r[A]*3,p=r[A+1]*3,E=r[A+2]*3,D=s[p]-s[M],R=s[p+1]-s[M+1],P=s[p+2]-s[M+2],F=s[E]-s[M],L=s[E+1]-s[M+1],I=s[E+2]-s[M+2],O=g*I-m*L,V=m*F-u*I,B=u*L-g*F,K=D*O+R*V+P*B;if(_u(K)<1e-12)continue;let z=o-s[M],k=l-s[M+1],q=a-s[M+2],Q=(z*O+k*V+q*B)/K;if(Q<0||Q>1)continue;let X=k*P-q*R,x=q*D-z*P,oe=z*R-k*D,ue=(u*X+g*x+m*oe)/K;if(ue<0||Q+ue>1)continue;let xe=(F*X+L*x+I*oe)/K;xe>1e-4&&xe<d&&(d=xe,y=A)}if(y<0)return null;let[_,T,h]=[r[y]*3,r[y+1]*3,r[y+2]*3],f=[0,1,2].map(A=>s[T+A]-s[_+A]),v=[0,1,2].map(A=>s[h+A]-s[_+A]),b=[f[1]*v[2]-f[2]*v[1],f[2]*v[0]-f[0]*v[2],f[0]*v[1]-f[1]*v[0]],w=p_(...b)||1;return{p:[o+u*d,l+g*d,a+m*d],n:b.map(A=>A/w),d}}var x_=(n,e)=>{let t=0,i=0;for(let{m}of n)t+=m.pos.length/3,i+=m.idx.length;let s=new Float32Array(t*3),r=new Int8Array(t*4),o=new Uint8Array(t*4),l=new Uint16Array(i),a=new he,u=0,g=0;for(let{m,at:d,q:y,size:_}of n){let T=m.pos.length/3;for(let h=0;h<T;h++)a.fromArray(m.pos,h*3).multiplyScalar(_).applyQuaternion(y).add(d).toArray(s,(u+h)*3),a.set(m.nrm[h*4],m.nrm[h*4+1],m.nrm[h*4+2]).applyQuaternion(y),r[(u+h)*4]=a.x,r[(u+h)*4+1]=a.y,r[(u+h)*4+2]=a.z,r[(u+h)*4+3]=m.nrm[h*4+3];o.set(m.col,u*4);for(let h=0;h<m.idx.length;h++)l[g+h]=m.idx[h]+u;u+=T,g+=m.idx.length}return e({pos:s,nrm:r,col:o,idx:l})},c_=null,u_=new he(0,0,1),h_=new he(0,1,0);function sT(n,e,t){c_||=[-.72,-.24,.24].map(r=>{let o=g_(n.toyGarland,(a,u,g)=>_u(a-r)<.235&&g>2.62),l=o.pos.slice();for(let a=0;a<l.length;a+=3)l[a]-=r,l[a+1]-=1.33+.05*Xs((r+.72)/.48*2),l[a+2]-=2.745;return{...o,pos:l}});let i=[],s=(r,o)=>{let l=Aa(e,r,o);if(!l)return;let a=i.length,u=new he(...l.n);u.dot(new he(...o))>0&&u.negate(),i.push({m:c_[a%3],at:new he(...l.p),q:new ni().setFromUnitVectors(u_,u).multiply(new ni().setFromAxisAngle(u_,a*1.3)),size:t.size||1})};(t.side||[]).forEach((r,o)=>{for(let l of[-1,1])s([l*4,t.y+(t.wave??.05)*Xs(o*2.2+l),r],[-l,0,0])});for(let[r,o]of t.back||[])s([r,o,6],[0,0,-1]);for(let[r,o]of t.top||[])s([r,6,o],[0,-1,0]);return x_(i,Xt)}function gp(n,e,{low:t=.9,n:i=42,keep:s=[],size:r=1}){let{pos:o,idx:l}=e,a=[],u=0,g=7,m=()=>(g=g*16807%2147483647)/2147483647,d=[],y=new he,_=new he,T=new he,h=new he,f=new he,v=new he;for(let b=0;b<l.length;b+=3)h.fromArray(o,l[b]*3),f.fromArray(o,l[b+1]*3),v.fromArray(o,l[b+2]*3),u+=_.subVectors(f,h).cross(T.subVectors(v,h)).length(),a.push(u);for(let b=0;b<i*9&&d.length<i;b++){let w=m()*u,A=0,M=a.length-1;for(;A<M;){let P=A+M>>1;a[P]<w?A=P+1:M=P}let p=A*3;h.fromArray(o,l[p]*3),f.fromArray(o,l[p+1]*3),v.fromArray(o,l[p+2]*3);let E=m(),D=m();E+D>1&&(E=1-E,D=1-D),_.subVectors(f,h),T.subVectors(v,h);let R=_.clone().cross(T).normalize();y.copy(h).addScaledVector(_,E).addScaledVector(T,D),!(y.y<t||R.y<-.25||s.some(([P,F,L,I=.62])=>p_(y.x-P,(y.y-F)*.5,y.z-L)<I)||d.some(P=>P.at.distanceToSquared(y)<.2*r*r))&&(Aa(e,[y.x+R.x*.02,y.y+R.y*.02,y.z+R.z*.02],[R.x,R.y,R.z],2.4)||d.push({m:n.woolTuft,at:y.clone(),q:new ni().setFromUnitVectors(h_,R).multiply(new ni().setFromAxisAngle(h_,m()*6)),size:r*(.62+m()*.42)}))}return x_(d,Xt)}var rT=[.62,2.39,-.455],f_=[-.595,.595],E1=new ls(0,0,0,"YXZ"),d_=new ni;function oT(n,[e,t,i]){let s=i.size||1,r=i.turn||0,o=i.side||0,l=i.tip||0,a=[],u=[],g=new he,m=(p,E,D)=>d_.setFromEuler(E1.set(p,E,D,"YXZ")),d=(p,E)=>{let D;if(o){let R=i.y-E*sf(l)-p*Xs(l),P=t+p*sf(l)-E*Xs(l),F=Aa(n,[o*9,R,P],[-o,0,0]);D=F&&F.p[0]*o>0?[F.p[0],R,P]:null}else{let R=e+Xs(r)*p+sf(r)*E,P=t+sf(r)*p-Xs(r)*E,F=Aa(n,[R,9,P],[0,-1,0]);D=F?[R,F.p[1],P]:null}return D&&{l:p,a:E,q:D,up:o?D[0]*o:D[1]}};for(let p of f_)for(let E of[-.24,0,.24])for(let D of[-.1,0,.1]){let R=d((p+D)*s,E*s);R&&a.push(R)}for(let p=-1.44;p<1.46;p+=.12)for(let E of[-.18,0,.18]){let D=d(p*s,E*s*(_u(p)>1.1?.5:1)),R=(p+.095)/1.6;D&&u.push({q:D.q,u:(.155-(R<0?.17:.06)*R*R)*s})}let y=p=>vu(-9,...a.filter(p).map(E=>E.up)),_=y(p=>p.l<0),T=y(p=>p.l>0),h=f_[1]*2*s,f=!i.flat&&_>-9&&T>-9?(_-T)/h:0,v=o&&!i.flat&&a.length?(y(p=>p.a<-.1*s)-y(p=>p.a>.1*s))/(.48*s):0;o?m(l,-Math.atan(f)*o,o*(-m_/2+uT(Math.atan(v),.6))):m(Math.atan(f),r,0);let b=E1.clone(),w=new he(0,1,0).applyQuaternion(d_),A=new he(e,o?i.y:0,t),M=-1e9;for(let{q:p,u:E=0}of[...a,...u])M=vu(M,g.set(...p).sub(A).dot(w)-E);return A.addScaledVector(w,M-.025+(i.out||0)),{at:[A.x,A.y,A.z],tip:b.x,turn:b.y,roll:b.z,size:s}}var aT=null,lT=(n,[e,t,i])=>{let s=new Map;for(let r=0;r<n.pos.length;r+=3){let o=n.pos[r+1]-t;if(o>.13)continue;let l=n.pos[r]-e,a=n.pos[r+2]-i,u=`${Math.round(l/.09)},${Math.round(a/.09)}`,g=s.get(u);(!g||o<g[1])&&s.set(u,[l,o,a])}return[...s.values()]};function cT(n,e,[t,,i,s={}]){let r=s.size||1,o=.75*r,{pos:l,idx:a}=n,u=[],g=new ls(0,0,0,"YXZ"),m=new he,d=new Map;for(let h=0;h<a.length;h+=3){let[f,v,b]=[a[h]*3,a[h+1]*3,a[h+2]*3];yu(l[f],l[v],l[b])<t+o&&vu(l[f],l[v],l[b])>t-o&&yu(l[f+2],l[v+2],l[b+2])<i+o&&vu(l[f+2],l[v+2],l[b+2])>i-o&&u.push(a[h],a[h+1],a[h+2])}let y=(h,f)=>{let v=Math.round(h/.04),b=Math.round(f/.04),w=v*4096+b;if(!d.has(w)){let A=Aa({pos:l,idx:u},[v*.04+.003,9,b*.04+.003],[0,-1,0]);d.set(w,A?A.p[1]:-9)}return d.get(w)},_=s.lean??.5,T=null;for(let h=-_;h<_+.01;h+=_/5||1)for(let f of s.level?[0]:[-.2,-.1,0,.1,.2]){g.set(h,s.turn||0,f);let v=e.map(A=>(m.set(...A).multiplyScalar(r).applyEuler(g),m.y-y(t+m.x,i+m.z))),b=yu(...v),w=0;for(let A of v)w+=yu(A-b,.3*r);w=w/v.length+.02*r*(_u(h)+_u(f)),(!T||w<T.air)&&(T={air:w,y:-b,tip:h,roll:f})}return{...s,at:[t,T.y-(s.sink??.03)*r,i],tip:T.tip,turn:s.turn||0,roll:T.roll,size:r}}var uT=(n,e)=>vu(-e,yu(e,n));function y_(n,e,t){let i=Mt({lump:.4,freq:.7,round:!0}),s={},r=(R,P,F)=>{let L=new St(R,i);return F&&L.position.set(...F),L.frustumCulled=!1,P.add(L),L},o=(R,P,F)=>r(n.get(R),P,F);for(let R of pp){let P=new Pt,F=new Pt;P.rotation.order="YXZ",P.add(F),F.visible=!1,s[R]={seat:P,g:F,t:9}}let l=(R,P,F)=>r(F||n.get(R),s[P].g,mp[P].slice(0,3).map(L=>-L)),a=[l("toySurf","surf"),r(n.get("toyBoard"),s.surf.g,rT.map(R=>-R))];l("toyDuck","duck"),l("toyTeddy","teddy"),l("toyHorns","horns"),l("toyPuss","cat"),l("toySunnies","sunnies");let u=l("toyGarland","flowers"),g=u.geometry,m=s.dog.g,d=o("pup",m),y=o("pupHead",m,[0,.78,-.06]),_=o("pupTail",m,[0,.2,.33]),T=s.flag.g,h=s.balloons.g;o("toyFlag",T),o("balloons",h);let f=s.pinwheel.g;o("pinStick",f);let v=o("pinWheel",f,[0,.9,.07]),b=["rocketL","rocketR"].map((R,P)=>(l("",R,Xt(g_(e.toyRockets,F=>P?F>0:F<0))),o("flame",s[R].g,[0,0,.92]))),w=R=>R==="rockets"?[s.rocketL,s.rocketR]:[s[R]],A=new Map,M=R=>{let P=R.c.toys,F={};for(let L of pp){if(L==="flowers"){F[L]=R.id==="ute"?{to:t[1],at:[0,0,0],geo:g}:P.flowers?{to:R.seatFor(P.flowers.on,1),at:[0,0,0],geo:sT(e,R.surface(P.flowers.on),P.flowers)}:null;continue}let I=R.id==="ute"?mp[L]:L==="rocketL"&&P.rockets?[P.rockets[0]&&-P.rockets[0],...P.rockets.slice(1)]:L==="rocketR"?P.rockets:P[L];if(!I){F[L]=null;continue}let[O,V,B,K={}]=I;if(R.id==="ute"){F[L]={to:t[K],at:[O,V,B],turn:L==="dog"?-.25:0};continue}if(L==="surf"&&typeof B=="object"){F[L]={to:R.seatFor(B.on,V),...oT(R.surface(B.on),I)};continue}if(O===null){let z=L==="rocketL"?-1:1,k=Aa(R.surface(K.on),[z*6,V,B],[-z,0,0]);O=k?k.p[0]-z*.02:z}if(V===null&&L==="cat"){F[L]={to:R.seatFor(K.on,B),...cT(R.surface(K.on),aT||=lT(e.toyPuss,mp.cat),I)};continue}if(V===null){let z=Aa(R.surface(K.on),[O,9,B],[0,-1,0]);V=z?z.p[1]:1}F[L]={to:R.seatFor(K.on,B),at:[O,V,B],...K}}if(P&&F.surf&&((P.rockets||[])[3]||{}).board){let{at:L,tip:I,turn:O,roll:V,size:B}=F.surf,K=new he(0,1,0).applyEuler(E1.set(I,O,V,"YXZ")).multiplyScalar(.13*B+.2*P.rockets[3].size);F.rocketB=[L[0]+K.x,L[1]+K.y,P.rockets[2]+.1]}return A.set(R,F),F},p=null,E=[],D=()=>{let R=p&&A.get(p);R&&R.rocketB&&s.rocketR.seat.position.set(...E.includes("surf")?R.rocketB:R.rocketR.at)};return{all:s,fit(R){if(p===R)return;p=R;let P=A.get(R)||M(R);a.forEach((F,L)=>{F.visible=R.id==="ute"==!L});for(let F of pp){let{seat:L}=s[F],I=P[F];if(!I){L.removeFromParent();continue}I.to.add(L),L.position.set(...I.at),L.rotation.set(I.tip||0,I.turn||0,I.roll||0),L.scale.setScalar(I.size||1),I.geo&&(u.geometry=I.geo)}D()},show(R){E=R;for(let{id:P}of Tr)for(let F of w(P))F.g.visible=R.includes(P);D()},pop(R){for(let P of w(R))P.g.visible=!0,P.t=0},boost:0,get flames(){return b},get lit(){return s.rocketL.g.visible},step(R,P,F,L,I){let O=yu(1,F/9),V=.2+.8*O;for(let B of pp){let K=s[B];K.t>1.2||(K.t+=R,K.g.scale.setScalar(K.t>1.2?1:vu(.01,1-nT(-K.t*6)*sf(K.t*15))))}m.visible&&(y.rotation.set(.1*Xs(P*2.3),I*.8,.1*Xs(P*1.3)),_.rotation.z=.7*Xs(P*13),d.rotation.z=-L*.25,m.position.y=.03*_u(Xs(P*9))*O),T.visible&&T.rotation.set(.1*V+.05*Xs(P*7),.35*Xs(P*6)*V,.07*Xs(P*5)-L*.4),h.visible&&h.rotation.set(.32*V+.08*Xs(P*2.7),0,.12*Xs(P*2.1)-L*.6+.12),f.visible&&(v.rotation.z-=R*(1.2+F*1.1)),s.rocketL.g.visible&&b.forEach((B,K)=>{let z=this.boost,k=1+.55*z;B.scale.set(k,k,.45+.75*O+1.5*z+(.18+.22*z)*Xs(P*31+K*2)),B.rotation.z=iT(P*12+K)*1.3%(m_*2)})}}}var ac="own",__=n=>n.map(e=>(e/255)**2),T1=n=>{let[e,t,i]=__(n);return .3*e+.55*t+.15*i};function bu(n,e,t){let i=e.map(g=>typeof g=="string"?Vs(Zs[g]):g),s=T1(i[0]),r=n.attributes.col.array,o=r.length/4,l=new Uint8Array(o*2),a=new Map(i.map(g=>[g.join(),[255,v_(T1(g)/s)]]));t&&a.set(Vs(Zs[t]).join(),[118,128]);for(let g=0;g<o;g++){let m=[r[g*4],r[g*4+1],r[g*4+2]],d=m.join(),y=a.get(d);y||a.set(d,y=hT(m,i)?[255,v_(T1(m)/s)]:[0,128]),l[g*2]=y[0],l[g*2+1]=y[1]}let u=new Ni;for(let g in n.attributes)u.setAttribute(g,n.attributes[g]);return u.setAttribute("coat",new oi(l,2,!0)),u.setIndex(n.index),u.boundingSphere=n.boundingSphere,u}var v_=n=>Math.round(Math.max(.35,Math.min(1.35,n))/2*255),hT=(n,e)=>e.some((t,i)=>e.some((s,r)=>{if(r<=i)return!1;let o=s.map((a,u)=>a-t[u]),l=Math.max(0,Math.min(1,o.reduce((a,u,g)=>a+u*(n[g]-t[g]),0)/o.reduce((a,u)=>a+u*u,0)));return t.every((a,u)=>Math.abs(a+o[u]*l-n[u])<5)}));function xp({front:n=2.8,back:e=2.8,low:t=.6,high:i=1.3,rows:s=[0,0,0,0],trim:r}={}){let o={uCoat:{value:new he(1,1,1)},uKind:{value:0},uBare:{value:1},uShape:{value:new yi(-n,(n+e)*.8,t,i)},uRows:{value:new yi(...s)},uTrim:{value:r?1:0}},l={id:ac,mat(a,[u,g,m]=[0,0,0],d=1,[y,_,T,...h]=[0,0,0]){let f=Mt({round:!0,...a,coat:!0});return Object.assign(f.uniforms,o,{uAt:{value:new yi(u,g,m,d)},uClimb:{value:new he(y,_,T)},uWrap:{value:new he(h[0]||0,h[1]||0,h.length)}}),f},set(a){let u=Qs.find(g=>g.id===a);l.id=u?a:ac,o.uBare.value=u?0:1,o.uKind.value=u&&u.kind||0,u&&o.uCoat.value.set(...__(Vs(u.c)))}};return l}var{sin:Yn,cos:vp,max:Lr,min:wu,abs:C1,exp:fT,floor:rf,atan2:dT,PI:ts}=Math,ir=(n,e)=>1-fT(-n*e),Pr=(n,e,t)=>n+(e-n)*t,Ir=(n,e,t)=>n<e?e:n>t?t:n,ll=n=>(n=Ir(n,0,1),n*n*(3-2*n)),pT=n=>"car"+n[0].toUpperCase()+n.slice(1);function mT(n,e,t){let{pos:i,nrm:s,col:r,idx:o}=n,l=[],a=[],u=[],g=[],m=new Map,d=T=>(i[T*3+2]-e)*t,y=T=>{let h=m.get(T);if(h===void 0){h=l.length/3,m.set(T,h),l.push(i[T*3],i[T*3+1],i[T*3+2]);for(let f=0;f<4;f++)a.push(s[T*4+f]),u.push(r[T*4+f])}return h},_=(T,h)=>{let f=T<h?`${T},${h}`:`${h},${T}`,v=m.get(f);if(v===void 0){let b=d(T)/(d(T)-d(h));v=l.length/3,m.set(f,v);for(let w=0;w<3;w++)l.push(Pr(i[T*3+w],i[h*3+w],b));for(let w=0;w<4;w++)a.push(Math.round(Pr(s[T*4+w],s[h*4+w],b))),u.push(Math.round(Pr(r[T*4+w],r[h*4+w],b)))}return v};for(let T=0;T<o.length;T+=3){let h=[o[T],o[T+1],o[T+2]],f=[];for(let v=0;v<3;v++){let b=h[v],w=h[(v+1)%3];d(b)>=0&&f.push(y(b)),d(b)>=0!=d(w)>=0&&f.push(_(b,w))}for(let v=2;v<f.length;v++)g.push(f[0],f[v-1],f[v])}return Xt({pos:new Float32Array(l),nrm:new Int8Array(a),col:new Uint8Array(u),idx:l.length/3>65535?new Uint32Array(g):new Uint16Array(g)})}function T_({kit:n,M:e,ute:t,scene:i,fetchFile:s}){let r={lump:.45,freq:.36},o={lump:.4,freq:.7},l=Mt({lump:.4,freq:.7,round:!0}),a={},u={},g=(h,f,v=l,b)=>{let w=new St(n.get(h,b),v);return w.frustumCulled=!1,f.add(w),w},m=(h,f)=>{let v=new Pt;return f&&v.position.set(...f),h.add(v),v},d=new Ii(2,2,5,5);d.rotateX(-ts/2);{let h=d.attributes.uv;for(let f=0;f<h.count;f++)h.setY(f,1-h.getY(f))}let y=new St(d,si(null,.66));y.renderOrder=-3,y.material.depthTest=!1,y.frustumCulled=!1,y.visible=!1,y.position.y=.055,i.add(y);function _(h,f){let v=Qa(h),b=pT(h),w=m(t);w.visible=!1;let A=(v.cut===void 0?[0]:[0,1]).map(()=>{let q=m(w);return{g:q,shell:m(q)}}),M=A[A.length-1],p=q=>v.cut===void 0||q<v.cut?A[0]:M,E=v.walks||v.float!==void 0?m(A[0].shell):A[0].shell,D=e[b].pos.reduce((q,Q,X)=>X%3===2?Lr(q,-Q):q,0),R=e[b].pos.reduce((q,Q,X)=>X%3===2?Lr(q,Q):q,0),P=xp({front:D,back:R,low:v.walks?1.1:.55,high:v.walks?1:1.3,rows:v.rows,trim:v.trim}),F=P.mat(r,void 0,1,v.climb&&v.climb[""]),L=(q,Q,X,x,oe=v.coat)=>{let ue=n.get(q,x),xe=new St(bu(ue,oe),P.mat(o,X,1,v.climb&&v.climb[q.slice(b.length)]));return xe.frustumCulled=!1,Q.add(xe),xe},I=new St(bu(n.get(b),v.coat,v.trim),F),O=(v.wheels||[]).map(([q,Q,X,x,oe,ue,xe])=>{let te=p(Q),Ve=m(te.g,[q,X,Q]),je=v.rims?L(oe,Ve,[q,X,Q],{hub:v.rims},[v.rims]):g(oe,Ve,l),Je=X/(oe==="wheel"?.52:.5);return je.scale.set(Je*x,Je,Je),{hub:Ve,w:je,x:q,y:X,z:Q,r:X,up:0,steers:ue}});I.frustumCulled=!1,E.add(I);let V=null,B={id:h,c:v,coat:P,root:w,halves:A,wheels:O,body:E,mate:v.mate,driver:v.driver,mateIn:v.walks||v.float!==void 0?E:p(v.mate[2]).shell,driverIn:v.walks||v.float!==void 0?E:p(v.driver[2]).shell,shadow:f,move:()=>!1,fleece:null,head:null,perch:null,front:0,back:0,seatFor:(q,Q)=>q==="head"?B.head:v.walks||v.float!==void 0?E:p(Q).shell,surface:q=>e[q==="head"?b+"Head":b],part(q){if(!(v.cut===void 0||q===!I.visible)&&(I.visible=!q,q&&!V&&(V=[-1,1].map((Q,X)=>{let x=A[X].shell,oe=new St(bu(mT(e[b],v.cut,Q),v.coat,v.trim),F),ue=L(b+"Cut",x);return oe.frustumCulled=!1,x.add(oe),ue.position.z=v.cut+Q*.059,[oe,ue]})),V))for(let Q of V)for(let X of Q)X.visible=q}};E_[h]&&(B.move=E_[h]({car:B,c:v,own:b,add:g,dab:L,group:m,fine:l,kit:n,body:E,root:w}));let[K,z,k]=v.perch;return B.front=D,B.back=R,B.wide=wu(1.5,Lr(.75,e[b].pos.reduce((q,Q,X)=>X%3?q:Lr(q,C1(Q)),0),...(v.wheels||[]).map(q=>C1(q[0])+Lr(.28,.48*q[2])))),B.perch=[K,z??(Aa(e[b],[K,9,k],[0,-1,0])||{p:[0,1.4]}).p[1],k],B.fleece=new St(gp(e,e[b],{low:.95,keep:[v.mate,[v.driver[0],v.driver[1]+.6,v.driver[2]]]}),l),B.fleece.frustumCulled=!1,B.fleece.visible=!1,E.add(B.fleece),B}function T(h){return a[h]?Promise.resolve(a[h]):u[h]||=s(`rides/${h}.bin`).then(f=>{for(let[b,w]of Object.entries(Eh(f)))e[b]||(e[b]=w);let v=new vr(new Uint8Array(f,f.byteLength-65536,65536),256,256,Xc);return v.magFilter=Bi,v.minFilter=Hr,v.generateMipmaps=!0,v.anisotropy=4,v.needsUpdate=!0,a[h]=_(h,v)}).catch(f=>{throw delete u[h],f})}return{load:T,made:a,shade:y,dress(h){y.material.uniforms.map.value=h.shadow,y.scale.set(h.c.shade,1,h.c.shade)}}}var yp=({hip:n,front:e,wide:t,back:i,neck:s,tail:r,beat:o,stride:l=.5,brisk:a=1,wild:u=0})=>({own:g,dab:m,group:d,body:y,car:_})=>{let T=[[-t,e],[t,e],[-t,i],[t,i]].map(([R,P])=>{let F=d(_.halves[0].shell,[R,n,P]);return m(g+"Leg",F,[R,n,P]),F}),h=d(y,s),f=d(y,r);m(g+"Head",h,s),m(g+"Tail",f,r),h.rotation.order="YXZ",_.head=h;let v=0,b=0,w=0,A=0,M=-1,p=1,E=2.2,D=0;return(R,P,F)=>{let L=F.brace?0:wu(1,F.speed/9),I=F.speed>.4&&!F.brace?(1.1+L*1.9)*a:0,O=rf(v*2),V=F.up>.4&&!F.brace,B=F.fun>0&&!u?Yn((1.6-F.fun)/1.6*ts):0;v+=I*R;let K=0,z=0,k=0;if(u){let ue=F.brace||V||F.dive>.05||F.shock;F.fun>D+.5&&!ue&&(M=0,p=1.45),D=F.fun,M>=0?(M+=R/(.95*p),(M>1||ue)&&(M=-1,E=2.4+2.2*Math.random())):I&&L>.4&&!ue&&(E-=R)<0&&(M=0,p=.85+.25*Math.random()),M>=0&&(K=Yn(ts*Ir(M/.4,0,1)),z=Yn(ts*Ir((M-.3)/.62,0,1)),k=Yn(ts*M)*p)}let q=(.24*K-.42*z)*p,Q=vp(q),X=Yn(q);T.forEach((ue,xe)=>{let te=(v+o[xe])*2*ts,Ve=F.brace?(xe<2?.13:-.13)+.035*Yn(P*2.3+xe%2*ts):V?xe<2?Pr(.8,1.4,F.dive):-.8:z>.02&&xe>1?Pr(Yn(te)*.4,-1.45,z):K>.02&&xe<2?1.15*K:B&&xe<2&&A?1.1*B+.25*Yn(P*14+xe*3):I?Yn(te)*(.14+l*L):0;if(ue.rotation.x+=(Ve-ue.rotation.x)*ir(V?9:30,R),ue.position.y=n+(V||!I?0:Lr(0,vp(te))*.16*L),u){let je=xe<2?e:i,Je=n*Q-je*X+.32*k-n;ue.position.z=n*X+je*Q,ue.position.y+=Lr(xe<2?-.16:0,Je)}});let x=I?C1(Yn(v*2*ts+.6)):0;A=a>1?1:0,y.position.y=x*.12*L+.02*Yn(P*2.1)+.3*B*A+.32*k,y.rotation.set((I?.03*L*Yn(v*4*ts):0)+.2*B*A+q,0,F.brace?.035*Yn(P*2.3):.022*L*Yn(v*2*ts));let oe=.5*Yn(P*.7)*Lr(0,Yn(P*.23));return b+=((F.look!==null?Ir(F.look,-.8,.8):-F.steer*1.1+oe)*(1-F.dive)-b)*ir(4,R),w+=((F.shock?.35:.05*Yn(P*1.5)+.07*Yn(v*4*ts+1)*L+.42*B*(1-A))-.5*F.dive+.3*K-.45*z-w)*ir(9,R),h.rotation.set(w,b,.04*Yn(P*1.9)),f.rotation.set(-.35*L-.1*Yn(P*2.3)-1.3*z,0,.42*Yn(P*3.1)*(.5+.5*Yn(P*.9))),!!I&&!V&&rf(v*2)!==O}},A1=({own:n,add:e,car:t,group:i},[s,r,o])=>{let l=[-.44,.44].map((g,m)=>{let d=i(t.halves[o<t.c.cut?0:1].shell,[s+g,r,o]),y=Mt({lump:.4,freq:.7,round:!0});return e(n+"Lamp",d,y,m?void 0:{lampBlue:[236,52,40]}),{g:d,lit:y}}),a=0,u=0;return(g,m,d)=>(u+=((d.siren||d.party?1:0)-u)*ir(6,g),a+=g*(1.1+.7*u),l.forEach(({g:y,lit:_},T)=>{let h=Yn((a+T*.5)*2*ts),f=Lr(0,h)*(.45+.55*u);y.scale.set(1+.26*f,.86+.5*f,1+.26*f),_.uniforms.uGlow.value=u*ll(h*2.4+.2)*.85}),!1)},gT=[-.42,2.02,1.72],b_=[-.42,1.28,1.02],w_=[[.13,2.05,.62],[.36,1.5,2.35],[.72,1.25,4.3]],R1=[.46,1.46,-.72],S_=[0,1.78,-1.62],xT=[0,-1.42,0],M_=[[.62,.02,.02],[-.1,.36,.3],[-.34,1.72,1.7]],yT=n=>{let e=Ir(n,-1,1),t=e<0?0:1,i=e<0?e+1:e;return M_[t].map((s,r)=>Pr(s,M_[t+1][r],i))},E_={cow:yp({hip:1.16,front:-.66,wide:.38,back:.98,neck:[0,1.66,-.86],tail:[0,1.8,1.36],beat:[0,.5,.55,.05]}),unicorn:yp({hip:1.28,front:-.62,wide:.29,back:.84,neck:[0,1.72,-.72],tail:[0,1.82,1.22],beat:[0,.5,.55,.05],stride:.62,brisk:1.12}),camel:yp({hip:1.36,front:-.66,wide:.3,back:.88,neck:[0,1.74,-.92],tail:[0,1.8,1.18],beat:[0,.5,.08,.58],stride:.46,brisk:.86}),bull:yp({hip:1.16,front:-.68,wide:.4,back:.98,neck:[0,1.62,-.92],tail:[0,1.8,1.36],beat:[0,.5,.55,.05],stride:.56,brisk:1,wild:1}),dodgem({own:n,add:e,car:t,group:i}){let s=i(t.halves[1].shell,[0,3.66,1]),r=e(n+"Spark",s);return(o,l,a)=>{let u=rf(l*11),g=Yn(u*12.9898)*43758.5453,m=g-rf(g),d=a.fun>0||a.speed>1&&m<.42+.5*wu(1,a.slide||0);return s.visible=d,d&&(s.rotation.set(m*7,m*40,0),s.scale.setScalar(.55+.75*m+(a.fun>0?.5:0)),r.position.y=.03),!1}},fire(n){let e=A1(n,[0,2.5,-1.94]),t=n.group(n.car.halves[1].shell,[.52,2.44,2.62]);n.add(n.own+"Ladder",t);let i=0;return(s,r,o)=>(e(s,r,o),i+=((o.fun>0?1:o.party?.55+.35*Yn(r*2.4):0)-i)*ir(4.5,s),t.rotation.x=(.95*i+.004*Yn(r*17)*wu(1,o.speed/9))*(1-o.dive),!1)},ambo:n=>A1(n,[0,2.59,-.62]),police:n=>A1(n,[0,2.06,-.06]),crane({own:n,add:e,group:t,car:i}){let s=i.halves[1].shell,r=t(s,gT),o=t(r),l=t(s),a=t(l),u=t(a),g=t(a),m=t(s,b_),d=t(s,b_);r.rotation.order="YXZ",a.rotation.order="ZXY",e(n+"Boom",r),e(n+"Tip",o),e(n+"Hook",u),e(n+"Rope",g),e(n+"Tube",m),e(n+"Ram",d),i.arm=r,i.bucket=u;let y=0,_=0,T=.3,h=1,f=2.2,v=0,b=0,w=0,A=0,M=0,p=0,E=new he,D=new he;return(R,P,F)=>{let L=F.fun>0?1-F.fun/1.6:0,I=L?ll(L/.28)*(1-ll((L-.52)/.46)):0,O=F.party&&!L?.45+.45*Yn(P*5):F.lift||0;y+=(O-y)*ir(4.5,R);let V=Ir(y,-1,1),B=V<0?0:1,K=V<0?V+1:V,[z,k,q]=w_[B].map((te,Ve)=>Pr(te,w_[B+1][Ve],K)),Q=F.dive;T+=(Pr(Pr(z,.16,I),.05,Q)+.008*Yn(P*1.4)-T)*ir(7,R),h+=(Pr(f<1.85||I>0?2.05:k,.35,Q)-h)*ir(8,R),f+=(Lr(Pr(Pr(q,.8,I),2.1,Q),2.05*(1-ll((h-1.55)/.35)))-f)*ir(9,R);let X=Ir(-.4*(F.swing||0)-.1*F.steer,Ir(-(T-.16)*1.8,-.4,0),.4);_+=(X*(1-Q)-_)*ir(4,R),r.rotation.set(T,_,0),o.position.z=-2.4-h,E.set(0,-.02,-2.56-h).applyEuler(r.rotation).add(r.position),l.position.copy(E);let x=Lr(.3,E.y-.16-f),oe=Ir((F.steer-M)/Lr(R,.004),-6,6),ue=Ir((F.speed-p)/Lr(R,.004),-14,14);M=F.steer,p=F.speed,A+=(-(9/(.7+x))*b-1.1*A+.3*oe+.5*Yn(P*1.9))*R,w+=(-(9/(.7+x))*v-1.1*w+.1*ue+.3*Yn(P*1.3))*R,b=Ir(b+A*R,-.45,.45)*(1-.8*Q),v=Ir(v+w*R,f<2?-.03:-.35,.3)*(1-.8*Q),a.rotation.set(v,0,b),g.scale.y=x,u.position.y=-x,D.set(0,-.16,-1.15).applyEuler(r.rotation).add(r.position).sub(m.position);let xe=D.length();for(let te of[m,d])te.rotation.set(Math.asin(Ir(D.y/xe,-1,1)),dT(-D.x,-D.z),0,"YXZ");return d.scale.z=xe,!1}},hover({own:n,add:e,group:t,body:i}){let s=[-.6,.6].map(o=>{let l=t(i,[o,1.52,2]);return e(n+"Fan",l),l}),r=0;return(o,l,a)=>(r+=o*(9+a.speed*1.6+(a.fun>0?14:0)),s.forEach((u,g)=>{u.rotation.z=g?r:-r}),!1)},ship({add:n,group:e,body:t}){let i=[-.92,.92].map(s=>{let r=e(t,[s,.7,1.9]);return n("flame",r).scale.setScalar(1.35),r});return(s,r,o)=>{let l=wu(1,o.speed/9)+(o.fun>0?.8:0);return i.forEach((a,u)=>{a.scale.set(1,1,.45+.75*l+.18*Yn(r*31+u*2)),a.rotation.z=rf(r*12+u)*1.3%(ts*2)}),!1}},digger({c:n,own:e,add:t,dab:i,group:s,fine:r,root:o,car:l}){let a=s(l.halves[0].shell,R1),u=s(a,S_),g=s(u,xT);i(e+"Boom",a,R1),i(e+"Dipper",u,R1.map((E,D)=>E+S_[D])),t(e+"Bucket",g);let m=0,d=0,y=0,_=0,T=0,h=0;l.arm=a,l.bucket=g;let f=26,v=1.32,b=.345,w=2*ts*b+4*v,A=t(e+"Pad",o).geometry;o.children.pop();let M=[0,1].map(E=>{let D=new Ji(A,r,f*2);return D.frustumCulled=!1,D.instanceMatrix.setUsage(Rl),l.halves[E].g.add(D),D}),p=new zr;return(E,D,R)=>{h+=R.speed*E;let P=wu(1,R.speed/9),F=R.dive,L=R.fun>0?1-R.fun/1.6:0,I=L?ll(L/.26)*(1-ll((L-.56)/.4)):0,O=L?ll((L-.28)/.3)*(1-ll((L-.86)/.14)):0,V=ir(9,E),B=R.party&&!L?.5+.5*Yn(D*6):R.lift||0;m+=(B-m)*ir(5.5,E),d+=((R.swing||0)-d)*ir(5,E);let[K,z,k]=yT(Pr(m,-1,I)*(1-F));y+=(K+.03*Yn(D*1.3)+.02*P*Yn(D*9)+.3*F-y)*ir(14,E),_+=(z+.04*Yn(D*1.3+1)+.5*F-_)*ir(14,E),T+=(k+.04*Yn(D*1.7)+.95*O-T)*V,a.rotation.set(-y,-R.steer*.35-.42*d,0),u.rotation.x=_,g.rotation.x=-T;let q=[0,0];for(let Q=0;Q<f*2;Q++){let X=(Q%f/f*w-h)%w;X<0&&(X+=w);let x,oe,ue;if(X<2*v)x=2*b,oe=v-X,ue=0;else if(X<2*v+ts*b){let te=(X-2*v)/b;x=b+b*vp(te),oe=-v-b*Yn(te),ue=te}else if(X<4*v+ts*b)x=0,oe=-v+X-2*v-ts*b,ue=ts;else{let te=(X-4*v-ts*b)/b;x=b-b*vp(te),oe=v+b*Yn(te),ue=ts+te}let xe=oe<n.cut?0:1;p.position.set(Q<f?-.82:.82,x+.075,oe),p.rotation.set(ue,0,0),p.updateMatrix(),M[xe].setMatrixAt(q[xe]++,p.matrix)}return M.forEach((Q,X)=>{Q.count=q[X],Q.instanceMatrix.needsUpdate=!0}),!1}}};var{sin:Rs,cos:A_,max:R_,min:vT,abs:C_,exp:_T,PI:lc}=Math,of=(n=0,e=0,t=0)=>new he(n,e,t),af=(n,e)=>1-_T(-n*e),lf=(n,e,t)=>n+(e-n)*t,cf=.55,uf={mate:[0,2.76,.86],driver:[0,2.66,-.22]},bT=[[-1,-.9],[1,-.9],[-1,2],[1,2]],wT=[0,.5,.55,.05];function I_(n){let e=new Pt,t=new Pt,i=new Pt,s=new Pt,r=[of(),of(),of(),of()],{coat:o}=Qa("dino"),l=xp({front:3.4,back:3.2,low:1.2,high:1.6}),a={lump:.5,freq:.2},u={lump:.4,freq:.6},g=(w,A,M,p=[0,0,0])=>{let E=new St(bu(n.get(w),o),l.mat(A,p.map(D=>D*cf),cf));return E.frustumCulled=!1,M.add(E),E},m=(w,A,M)=>{let p=new St(n.get(w),A);return p.frustumCulled=!1,M.add(p),p};e.add(t,s),t.scale.setScalar(cf),t.add(i),g("rideBody",a,i),g("dinoNeck",{...a,neck:r},i,[0,2,-3]);let d=new Pt;d.rotation.order="YXZ",i.add(d),g("dinoHead",u,d,[0,8.3,-4.9]);let y=m("dinoJaw",Mt({...u,round:!0}),d);y.position.y=-.08;let _=bT.map(([w,A])=>{let M=new Pt;return M.position.set(w,3,A),g("rideLeg",a,M,[w,3,A]),t.add(M),M}),T=m("saddle",Mt({lump:.4,freq:.5,round:!0}),s),h=of(0,8.3,-4.9),f=0,v=0,b=0;return e.visible=!1,{root:e,deck:s,head:d,coat:l,hide(w){let A=w.rideBody,M=w.saddle,p=A.pos.length/3;return{pos:new Float32Array([...A.pos.map(E=>E*cf),...M.pos]),idx:new Uint32Array([...A.idx,...[...M.idx].map(E=>E+p)])}},colour(w){T.geometry=n.get("saddle",{blanket:w})},step(w,A,{speed:M,steer:p,up:E,brace:D,shock:R,party:P,look:F,dive:L=0,low:I=!1}){let O=D?0:vT(1,M/9),V=M>.4&&!D?.9+O*1.75:0,B=Math.floor(f*2);f+=V*w;let K=.12+.46*O,z=E>.4&&!D;_.forEach((oe,ue)=>{let xe=(f+wT[ue])*2*lc,te=D?(ue<2?.1:-.1)+.03*Rs(A*2.3+ue%2*lc):z?ue<2?lf(.75,1.5,L):-.75:V?Rs(xe)*K:0;oe.rotation.x+=(te-oe.rotation.x)*af(z?9:30,w),oe.position.y=3+(z||!V?0:R_(0,A_(xe))*.42*O)});let k=V?C_(Rs(f*2*lc+.6)):0,q=k*.34*O+.05*Rs(A*2.1);i.position.y=q,i.rotation.set(V?.035*O*Rs(f*4*lc):0,0,.03*O*Rs(f*2*lc)),s.position.y=q*cf,s.rotation.set(i.rotation.x*.8,0,i.rotation.z*.8);let Q=.55*Rs(A*.7)*R_(0,Rs(A*.23)),X=F!==null?F:-p*1.5+Q;b+=(X-b)*af(4,w),h.x+=(-Rs(b)*2.6-h.x)*af(5,w),h.y+=((R?9:(I?6.6:8.3)+.35*Rs(f*4*lc)*O+.15*Rs(A*1.4))-h.y)*af(8,w),h.z=lf(I?-5.3:-4.9,-4.2,C_(Rs(b))),L&&(h.x*=1-L,h.y=lf(h.y,3.7,L),h.z=lf(h.z,-7.2,L),b*=1-L),d.position.copy(h);let x=R?.35:-.12+.1*Rs(f*4*lc+1)*O;return d.rotation.set(x,b*.9,.06*Rs(A*1.9)),v+=((R||P?.55+.2*Rs(A*14):.1+.05*Rs(A*2.4))-v)*af(14,w),y.rotation.x=-v,r[0].set(0,3.55,.1),r[3].copy(h),r[2].set(h.x+Rs(b)*1.9,h.y+.7*(1-L),h.z+A_(b)*2.2),r[1].set(h.x*.12,lf(I?5.9:6.6,3.7,L),-2.7),V&&!z&&Math.floor(f*2)!==B}}}var{sin:An,cos:sr,max:Wn,min:Dr,abs:Ri,exp:L_,sign:Yr,hypot:Su,atan2:cc,asin:D_,random:wp,floor:_p,PI:ns}=Math,Xo=(n=0,e=0,t=0)=>new he(n,e,t),bi=(n,e,t)=>n<e?e:n>t?t:n,Cs=(n,e)=>1-L_(-n*e),Nr=(n,e,t)=>n+(e-n)*t,dr=n=>(n=bi(n,0,1),n*n*(3-2*n)),cl={hip:[.27,.6,.04],arm:[.36,1.02,-.2],tail:[0,.72,.3],neck:[0,1.22,-.06],jaw:[0,.2,-.14]},bp=1.12,I1=Xo(0,.5,-.05),P1=Xo(0,-.52,-.95),ST=Xo(0,-.47,-.57),P_=[D_(-.52/P1.length()),P1.length()],MT=new ni().setFromAxisAngle(Xo(1,0,0),-ns/2);function ET(n){let e=Mt({lump:.4,freq:.6,round:!0}),t=new Pt,i=new Pt,s=(R,P)=>{let F=new Pt;return F.position.set(...R),P.add(F),F},r=(R,P,F)=>{let L=new St(n.get(R),e);return L.frustumCulled=!1,F&&(L.scale.x=-1),P.add(L),L};t.scale.setScalar(bp),t.add(i),r("babyBody",i);let o=s(cl.tail,i),l=s(cl.neck,i),a=s(cl.jaw,l);r("babyTail",o),r("babyHead",l),r("babyJaw",a);let u=r("babyLids",l);o.rotation.order=l.rotation.order="YXZ";let g=r("eggTop",l);g.scale.setScalar(.66),g.position.set(.04,.34,.1),g.rotation.set(-.12,.4,-.1);let m={babyPuffer:"babyBeanie",babyCoat:"babyHood"},d=(R,[P,F,L],I)=>[-1,1].map(O=>{let V=s([O*P,F,L],I);return r(R,V,O<0),V}),y=d("babyLeg",cl.hip,t),_=d("babyArm",cl.arm,i),T=d("babyWing",[.17,1.16,.2],i),h=Object.keys(m).map(R=>[r(R,i),r(m[R],l),...[0,1].map(P=>r(R+"Arm",_[P],!P))]),f=0,v=0,b=0,w=0,A=2,M=0,p=0,E=0,D=Xo();return{root:t,head:l,cap:g,mouth:D,skin:e,wear(R){h.forEach((P,F)=>P.forEach((L,I)=>{L.visible=F===R&&(I!==1||!g.visible)}))},land(R=1){w=R},step(R,P,{speed:F,up:L,rise:I=0,trick:O=0,kind:V=0,swim:B=0,want:K=0,look:z=[0,0],glad:k=!1,steer:q=0,eating:Q=!1,fly:X=0,hold:x=0,sit:oe=0}){let ue=_p(f);f+=(2.7+.12*Wn(0,I))*R*(X>.02?1:0),T.forEach((qe,Le)=>{let Ne=Le?1:-1,rt=An(f*2*ns);if(qe.visible=X>.02,!qe.visible)return;let He=1.32*dr(X)*(1+.25*An(Dr(1,X)*ns));qe.scale.setScalar(Wn(.01,He)),qe.rotation.set(.1+.22*sr(f*2*ns),0,Ne*(.3+.78*rt)*X+Ne*1.2*(1-X))});let xe=Dr(1,F/7),te=L>.12&&!B&&x<.5&&oe<.5,Ve=B?2:F>.4?1.7+xe*2:0,je=_p(v*2);v+=Ve*R;let Je=v*2*ns,zt=1-xe;w*=L_(-6*R);let wt=w*sr(w*9)*.22+(te?-bi(I*.02,-.1,.12):0)-.02*An(P*2.6)*zt,mt=te||B?0:Ri(An(Je))*.13*xe+(k?Ri(An(P*8))*.2:0);t.scale.set(bp*(1+wt*.55),bp*(1-wt),bp*(1+wt*.55)),i.position.y=mt;let It=te?-.1:-.2*xe-.09*Wn(x,oe);return i.rotation.set(Nr(It,.5,B),0,.07*An(Je)*xe-q*.16+(k?.1*An(P*8):0)),y.forEach((qe,Le)=>{let Ne=Je+Le*ns,rt=B?An(Ne)*.7+.5:te?Nr(Le?.7:-.5,-.55+.28*An(P*7+Le*ns),X):Ve?An(Ne)*.95*xe:0;qe.rotation.x+=(rt*(1-Wn(x,oe))-qe.rotation.x)*Cs(te?12:40,R),qe.position.y=cl.hip[1]+(te||B||!Ve?mt*.8:Wn(0,sr(Ne))*.2*xe),qe.position.z=cl.hip[2]+(te?0:.03)}),_.forEach((qe,Le)=>{let Ne=Le?1:-1,rt=Q?0:k?2.5+.35*An(P*13+Le):te?Nr(1.9,1.5+.15*An(P*5+Le),X):0,He=rt||(x>.5?.74:oe>.5?.36+.22*Ne*q:B?1+.7*An(Je+Le*ns):.35+.45*An(Je+Le*ns)*xe+.08*An(P*2.2+Le));qe.rotation.x+=(He-qe.rotation.x)*Cs(Q?34:16,R),qe.rotation.z+=((rt?Ne*.55:x>.5?0:oe>.5?Ne*-.52:Ne*.22)-qe.rotation.z)*Cs(12,R)}),E+=(k?9:2.6+5*xe)*R,o.rotation.set(-.1+(te?Nr(-.35,.34,X):0)+.1*An(Je*2)*xe,(.22+.16*xe+(k?.3:0))*An(E)+q*.35,0),M+=(bi(z[0],-1.1,1.1)-M)*Cs(7,R),p+=(bi(z[1],-.5,.6)-p)*Cs(7,R),l.position.y=cl.neck[1]+mt*.12,l.rotation.set(-i.rotation.x*.85+p+.06*An(Je*2+.8)*xe+(k?.16:0),M-q*.2,.09*An(P*1.7)*zt-i.rotation.z*.7),b+=(Wn(K,k?.55:.07+.05*An(P*2.4))-b)*Cs(22,R),a.rotation.x=-b,(A-=R)<0&&(A=1.6+wp()*3.2),u.visible=A<.12,i.updateWorldMatrix(!0,!0),D.set(0,.22,-.62).applyMatrix4(l.matrixWorld),X>.5&&_p(f)!==ue?"flap":!te&&!B&&!!Ve&&_p(v*2)!==je}}}function N_(n,{G:e,ute:t,scene:i,shade:s,camera:r,coins:o,coinX:l,coinS:a,ours:u,ahead:g,roadX:m,roadSlope:d,gap:y,fork:_,act:T,sound:h,level:f,rivers:v,FOLLOW:b,END:w}){let A=ET(n),{root:M}=A,p=(ee,H=i)=>{let Xe=new St(n.get(ee),A.skin);return Xe.frustumCulled=!1,Xe.visible=!1,H.add(Xe),Xe},E=new Pt,D=new Pt;i.add(E),E.add(D),D.add(M),E.visible=!1;let R=p("eggWhole"),P=[p("eggTop"),p("eggBottom")].map(ee=>({m:ee,t:9,v:Xo(),r:Xo()})),F=Xo(),L=Xo(),I=.66,O=[.3,.12],V=new Pt,B=new Pt,K=null;D.add(V,B),V.visible=B.visible=!1;let z=(ee,H)=>{if(ee.children.length)return!0;if(!H.every(Xe=>n.has(Xe)))return!1;for(let Xe of H){let ct=new St(n.get(Xe),A.skin);ct.frustumCulled=!1,ee.add(ct)}return!0},k=ee=>Wn(.001,ee*(1+.35*An(Dr(1,ee)*ns))),q=12,Q=1.5,X=12,x={on:!1,player:!1,idle:99,x:0,y:0,press:0,wing:!1,fly:0,up:!1,spring:!1,po:0,hops:!1,dip:0,big:!1,kart:0,slide:0,slew:0,spun:0,way:1,bang:0,ram:0,next:0,run:6,o:-3,vs:0,vo:0,h:0,vh:0,yaw:0,kind:0,air:0,long:.85,twist:0,eat:0,chew:0,hatch:-1,capT:0,swim:0,wet:!1,happy:0,side:-1,target:null,leapt:null,squeak:0,ride:0,bump:0,held:0,whip:null,mouth:A.mouth,root:E,tot:A,egg:R,fresh(ee,H){Object.assign(x,{on:ee,idle:x.player?0:99,vs:0,vo:0,h:H?13:0,vh:H?-1:0,yaw:0,twist:0,eat:0,chew:0,swim:0,wet:!1,happy:H?1.6:0,side:-1,run:e.run+5.5,o:e.mode==="title"?0:-3.2,target:null,leapt:null,ride:0,bump:0,held:0,whip:null,fly:0,up:!1,po:0,hops:!1,dip:0,big:!1,slide:0,slew:0,spun:0,bang:1,ram:0,next:e.time+9,kart:H&&e.car==="dodgem"&&e.mode!=="title"?1:0,hatch:ee&&!H&&e.mode!=="title"?0:-1,press:0,air:H?.01:0,long:1.2,kind:0}),A.cap.visible=x.hatch>=0,x.capT=0;for(let Xe of P)Xe.t=9;R.visible=!1,E.visible=ee&&x.hatch<0,s.visible=!1},join(){x.on||e.stage!=="go"||(x.fresh(!0,!1),x.side=e.o>0?-1:1,x.run=e.run+7*e.f,x.o=bi(e.o+x.side*3.4,-6,6),x.hatch=-.55,h.whee())},takes(ee,H,Xe,ct){if(!x.on||x.leapt||e.stage!=="go"&&e.stage!=="shop")return!1;let $e=x.hatch>-.9,ie=$e?R.position:E.position,be=Ri(H-ie.x),le=Ri(Xe+ie.z),c=ie.y;return $e?x.hatch>-.15&&ee.kind!=="loon"&&be<1.4&&le<1.4&&ct<2.7:ee.kind==="loon"?ee.low&&be<1.9&&le<1.9&&x.h>.35||be<1&&le<1.3&&c+2.8>ct-1.9&&c<ct+.8:ee.kind==="high"||x.ride>.3?be<1.4&&le<1.4&&c+2.8>ct-.85&&c<ct+1.1:be<1.5&&le<1.5&&c<ct+(x.up||x.hops?2.6:1.1)},bite(ee,H,Xe,ct){A.head.worldToLocal(L.copy(H)).sub(I1);let $e=Wn(.01,L.length());ee.big=Xe,ee.way=[cc(L.x,-L.z),D_(bi(L.y/$e,-1,1)),$e],ee.turned=(ee.turned||new ni).setFromEuler(ct)},gulp(ee,H,Xe,ct){let $e=dr(H/.72),ie=bi((H-.72)/.28,0,1),be=Nr(Nr(ee.big,.45,$e),.16,ie),le=.54*be,[c,N,C]=ee.way,j=c*(1-$e),fe=Nr(N,P_[0],$e);H<.92&&(x.eat=.05);let de=Wn(Nr(C,P_[1],$e),.64+le+.21*Wn(0,sr(j)*sr(fe+.22))**3+.4*Wn(0,An(fe))**4),ve=de*An(fe),_e=Wn(de*sr(fe),(.54+le)*dr((ve+2.25)/.35)*dr((-.35-ve)/.3));return A.head.localToWorld(Xe.set(_e*An(j),ve,-_e*sr(j)).lerp(ST,ie).add(I1)),A.head.getWorldQuaternion(ct).multiply(MT),ct.slerp(ee.turned,1-$e),be},over:(ee,H,Xe,ct,$e)=>x.on&&E.visible?Wn(H,Nr(H,E.position.y+2.95+.62*ct,dr((2.5-Su(ee-E.position.x,Xe-E.position.z))/1.2)*dr($e*5))):H,lips:ee=>A.head.localToWorld(ee.copy(P1).add(I1)),out:Xo(0,0,-1),ate(){x.eat=0,x.chew=.42,x.happy=Wn(x.happy,0),h.nibble()},hop(ee=1){if(x.on){if(x.hatch>=0){x.hatch=Wn(x.hatch,.9);return}if(x.squeak<=0&&(h.squeak(x.kind),x.squeak=.16),x.hops){x.big=!0,x.eat=Wn(x.eat,.2);return}x.h<.05||x.swim>.5?(x.vh=7.4*ee,x.h=Wn(x.h,.01),x.air=.001,x.long=2*x.vh/17,x.kind=(x.kind+1)%4,x.swim>.5&&T.drops(F.copy(E.position).setY(.2),9,2.6),x.capT>1.5&&A.cap.visible&&rt()):x.twist<=0&&(x.twist=.5),x.eat=Wn(x.eat,.2)}},step(ee,H){if(!x.on)return;let Xe=e.mode!=="title",ct=e.back?-1:1,$e=(x.run-e.run)*e.f,ie=x.o-e.o;for(x.squeak-=ee,x.idle+=ee,(Ri(x.x)>.25||Ri(x.y)>.25||x.press||x.wing||x.spring)&&(x.idle=0);x.press>0;)x.press--,x.hop();for(let Ke of P)He(Ke,ee);if(x.hatch>-.9&&(Ee(ee,H,$e),x.hatch>=0||R.visible))return;let be=x.player&&x.idle<X,le=e.stage==="chest"||e.stage==="open"||e.stage==="end",c=f().cutting,N=e.stage==="shop",C=0,j=0,fe=e.stage!=="go"||c;be&&Xe&&!le&&!c?(C=x.x*ct,j=-x.y*ct*e.f):Xe&&!fe&&([C,j]=wt($e));{let Ke=x.up;x.up=be&&Xe&&!le&&!c&&!N&&x.wing&&x.ride<=0&&!x.leapt&&e.stage==="go"&&(x.h>.02||x.vh>0),x.up&&!Ke&&(h.whee(),T.count("fly"),x.capT>.8&&A.cap.visible&&rt())}{let Ke=x.hops;x.hops=be&&Xe&&!le&&!c&&!N&&x.spring&&!x.up&&x.ride<=0&&!x.leapt&&e.stage==="go"&&x.swim<.5&&!(x.wet&&x.h<.05)&&z(V,["pogo","pogoSpring"]),x.hops&&!Ke&&(x.dip=0,x.big=!1,x.h<.05&&Ve(7.4),h.twang(1.3),T.count("pogo"),x.capT>.8&&A.cap.visible&&rt())}let de=x.leapt?x.kart>.5:Xe&&e.car==="dodgem"&&x.ride<=0&&!x.hops&&x.po<.4&&z(B,["carDodgemTot"]);de&&x.kart<.02&&!B.visible&&h.pop(),x.kart+=bi((de?1:0)-x.kart,-ee/.22,ee/.32),x.spun=Wn(0,x.spun-ee),x.bang-=ee;let ve=x.kart>.5;if(!Xe){mt(ee,H,0,e.speed);return}if(x.leapt||e.stage==="leap"||e.stage==="gone"){Be(ee,H);return}if(le||c||N){let Ke=le?[e.place===2?4.2:Ne[0],Ne[1]]:N?[9.5,5.4]:[8.4,-2.6],gt=Ke[1]+(be&&le?x.x*.8:0),on=gt-x.o,Ln=Ke[0]-$e,Qt=Su(on,Ln),ye=Dr(7,Qt*4);x.vs+=((Qt>.05?Ln/Qt*ye*e.f:0)-x.vs)*Cs(10,ee),x.vo+=((Qt>.05?on/Qt*ye:0)-x.vo)*Cs(10,ee),x.run+=x.vs*ee,x.o+=x.vo*ee,zt(ee,-8,8),mt(ee,H,x.vo,x.vs);return}let _e=e.f*e.speed*(e.turn>0?sr(e.spin)*e.f:1),se=Dr(q,(w-3.4-e.run)*e.f>0&&e.f>0?Wn(Q,w-(e.place===2?4.4:3.6)-e.run):q),Pe=e.tall,re=Pe?13:7.6,st=_e+j*7*e.f,Z=C*8.4,Oe=$e;x.spun>.35&&(st=Nr(st,_e,.8),Z*=.2);let ot=bi(Oe,ve?-.3:Q,se)-Oe;ot&&(st=_e+e.f*bi(ot*5,-14,16)+(Yr(ot)===Yr(j)?j*3*e.f:0));let et=Wn(3.4,r.aspect*.4245*(Wn(Oe,0)+8.6)-1.5),yt=b*e.o,dt=Wn(-Dr(7,f().edge(-1,x.run)+.4),e.peek>.3?-9:yt-et),Lt=Dr(Dr(7,f().edge(1,x.run)+.4),e.peek>.3?9:yt+et),tt=Pe?2.5:2.1,jt=!ve&&Oe<re&&Oe>-e.reach[1]-.8;if(jt&&Ri(ie)<tt){let Ke=Ri(C)>.3?Yr(C):ie?Yr(ie):x.side;(Ke>0?Lt-e.o<tt+.1:e.o-dt<tt+.1)&&(Ke=-Ke),Ke*ie<0&&Oe<e.reach[0]+.8?(st=_e+e.f*9,Z=-Ke*Wn(0,1.9-Ri(ie))*6):Z=Ke*Wn(Ri(Z),6.5+(e.vo*Ke>0?Ri(e.vo):0))}x.o<dt?Z=Wn(Z,Dr(9,(dt-x.o)*5)):x.o>Lt?Z=Dr(Z,Wn(-9,(Lt-x.o)*5)):Z=bi(Z,(dt-x.o)*6,(Lt-x.o)*6),jt&&Ri(ie)<tt&&(x.o<=dt+.2||x.o>=Lt-.2)&&(st=_e+e.f*9);{let Ke=ve?bi((Z-x.vo)*.1*e.f,-.75,.75):0;x.slew+=(70*(Ke-x.slide)-7.5*x.slew)*ee,x.slide+=x.slew*ee}if(x.vs+=(st-x.vs)*Cs(ve?4:9,ee),x.vo+=(Z-x.vo)*Cs(ve?3.4:11,ee),x.run+=x.vs*ee,x.o+=x.vo*ee,ve&&(x.o<dt-.2||x.o>Lt+.2)){let Ke=x.o<dt?1:-1;x.o=Ke>0?dt-.2:Lt+.2,x.vo*Ke<0&&(x.vo*Ke<-3.5&&h.bonk(.4),x.vo*=-.55)}if(Ri(ie)>1&&(x.side=Yr(ie)),ve)ue(ee,dt,Lt);else{let Ke=(x.run-e.run)*e.f,gt=x.o-e.o;if(Ke>-e.reach[1]&&Ke<e.reach[0]&&Ri(gt)<1.65)if(x.o>Lt-.3&&gt>0||x.o<dt+.3&&gt<0)x.run+=e.f*(e.reach[0]-Ke)*Cs(12,ee);else{let on=Yr(gt||x.side)*1.65-gt;x.o+=Ri(on)<.5?on:on*Cs(16,ee)}}x.ride>0||zt(ee,dt,Lt),mt(ee,H,x.vo,x.vs)},showAll(ee){E.visible=R.visible=s.visible=A.cap.visible=ee;for(let H of P)H.m.visible=ee;V.visible=ee&&z(V,["pogo","pogoSpring"]),ee&&V.scale.setScalar(1)}},oe=(ee,H,Xe)=>{let ct=Ri(sr(ee)),$e=Ri(An(ee)),ie=(ct+$e-1)*.75;return[ct*Xe+$e*H-ie,ct*H+$e*Xe-ie]};function ue(ee,H,Xe){let ct=e.s+x.run-e.run,$e=x.o-e.o,ie=(x.run-e.run)*e.f,[be,le]=oe(t.rotation.y+Math.atan(d(e.s)),1.94,1.3),[c,N]=oe(E.rotation.y+Math.atan(d(ct)),1.38,1.04),C=be+c-Ri($e),j=le+N-Ri(ie);if(C<=0||j<=0||e.turn>0)return;let fe=Yr($e)||x.side,de=Yr(ie)||1,ve=C<j,_e=Dr(ve?C:j,14*ee),se=ve?(e.vo-x.vo)*fe:(e.speed-x.vs*e.f)*de;if(ve?(fe>0?x.o>Xe-.2:x.o<H+.2)?T.shove(-fe*_e,0):x.o+=fe*_e:x.run+=de*e.f*_e,se>3&&x.bang<=0){let Pe=bi(se,5,12),re=se>8.5?2:1,st=ve?Yr(ie||.1)*fe:Yr($e||.1)*de;x.bang=1.8,x.ram=0,x.spun=1.25,x.way=st*re,x.happy=.9,ve?(x.vo=fe*(Pe*.75+2),T.knock(-fe*(Pe*.5+1.5),.88)):(x.vs=e.f*(e.speed+de*(Pe*.7+4)),T.knock(-(Yr($e)||1)*1.5,de>0?.5:1.1)),T.spinOut(-st*re),F.copy(E.position).lerp(t.position,.45).setY(.75),T.burst(F,18,6),T.puffs(F,5),h.bonk(1),h.giggle(.25),h.squeak(3),T.count("bang");return}if(se>0)if(ve){let Pe=(e.vo+x.vo)/2;x.vo=Pe+fe*1.4,T.shove(0,Pe-fe*1-e.vo)}else x.vs=e.f*(e.speed+de*1.5)}let xe=2.3,te=.72,Ve=ee=>{x.swim>.5&&T.drops(F.copy(E.position).setY(.2),9,2.6),x.vh=ee,x.h=Wn(x.h,.01),x.air=.001,x.long=2*ee/17,x.kind=(x.kind+1)%4},je=(ee,H)=>bi((ee+8.5*H*H)/H,5,10.8),Je=Ve;function zt(ee,H,Xe){let ct=e.s+x.run-e.run,$e=m(ct)+x.o,ie=-ct,be=!1,le=()=>x.h<.05&&x.vh<=0,c=(j,fe)=>{$e+=j,ie+=fe,x.o+=j,x.run-=fe};x.bump=Wn(0,x.bump-ee);for(let j of f().solid()){let fe=$e-j.x,de=ie-j.z,ve=Su(fe,de),_e=j.r+.5+.45*x.kart;if(ve>14)continue;if(!j.tall&&j.low<1&&j.top>.3){if(ve<j.r+.25&&x.vh<0&&x.h>j.top-1.1&&x.h<j.top+.1){x.h=j.top,Ve(7.2),x.happy=Wn(x.happy,.3),j.hit&&j.hit(j.who),h.boing(),x.bump<=0&&(h.giggle(),x.bump=1.2),T.count("tot");continue}if(le()){let Oe=-x.vs,ot=x.vo*x.vo+Oe*Oe,et=ot>1?-(fe*x.vo+de*Oe)/ot:9;if(et>.1&&et<te&&Su(fe+x.vo*et,de+Oe*et)<j.r){Ve(je(j.top+.12,et));continue}ve<_e&&Ve(9.6)}}if(ve>=_e||x.h>j.top-(j.tall?.15:.5)||x.h+1.7<j.low)continue;ve<.02&&(fe=.02,de=0,ve=.02);let se=fe/ve,Pe=de/ve,re=x.vo*se-x.vs*Pe,st=_e-ve<.4?1:Cs(30,ee);be=!0,c(se*(_e-ve)*st,Pe*(_e-ve)*st),re<0&&(x.vo-=re*se,x.vs+=re*Pe);let Z=x.o>Xe-.7?-1:x.o<H+.7?1:Ri(se)>.12?Yr(se):x.o>e.o?1:-1;c(Z*8*ee*(1-Ri(se)),0),j.tall&&re<-3&&x.bump<=0&&(x.bump=.6,le()&&Ve(4.4),x.vo+=se*5,h.boing(),h.squeak(1),j.hit&&j.hit(j.who,$e),T.count("totBump"))}x.held=be?x.held+ee:Wn(0,x.held-ee*2),x.held>.75&&x.h<1&&e.stage==="go"&&(x.held=0,Ve(15.5),h.whee());let N=f().whip($e),C=x.whip;if(x.duck=N&&x.up&&Ri(N.z-ie)<7?Wn(0,N.y+1.1-xe):0,x.whip=N?N.z-ie:null,N&&C!==null&&le()){let j=(x.whip-C)/Wn(ee,.001),fe=j?-x.whip/j:9;fe>.08&&fe<.6&&N.y<3.4&&(Ve(bi((N.y+.9+8.5*fe*fe)/fe,7,12.5)),h.giggle(),T.count("totOver"))}}let wt=ee=>{if(x.kart>.9&&!x.wet&&!e.wet&&!f().tied&&(e.time>x.next&&(x.next=e.time+11+wp()*8,x.ram=2.2,h.squeak(3)),x.ram>0))return x.ram-=e.time-(x.last||e.time),x.last=e.time,[bi((e.o-x.o)*.8,-1,1),bi((.4-ee)*.5,-1,1)];x.last=e.time;let H=null,Xe=1e9;for(let ie of o){if(ie.gone||ie.fly>=0||ie.pay>=0||ie.drop<1||!u(ie)||ie.kind==="high"||ie.kind==="loon"&&!ie.low)continue;let be=g(ie)-ee;if(be<-.5||be>26)continue;let le=be+(ie.baby?0:9)+Ri(ie.o-x.o)*.7;le<Xe&&(Xe=le,H=ie)}H&&H.kind==="loon"&&g(H)-ee<2.6&&x.h<.05&&Ri(H.o-x.o)<1.6?x.hop():x.h<.05&&e.time>(x.again||0)&&(x.again&&x.hop(.85),x.again=e.time+5+wp()*6);let ct=H?H.o:e.o+x.side*3.4;for(let ie of f().solid()){let be=e.s+x.run-e.run,le=(-be-ie.z)*e.f,c=ie.x-m(be);ie.tall&&le>0&&le<8&&ie.low<1.6&&Ri(ct-c)<ie.r+1&&(ct=c+(x.o>c?1:-1)*(ie.r+1.2))}let $e=5.2+1.6*An(e.time*.6);return[bi((ct-x.o)*.7,-.85,.85),bi(($e-ee)*.4,-.8,.8)*1]};function mt(ee,H,Xe,ct){let $e=T.sky();A.wear($e.snow?0:$e.wet?1:-1);let ie=e.s+x.run-e.run,be=e.mode!=="title",le=be&&v(e).some(Ke=>Ri(x.run-Ke.at)<4.6),c=e.stage!=="go"&&be;be||(x.run=e.run+Le[0],x.o=Le[1]),le!==x.wet&&(x.wet=le,h.splash(),T.drops(F.copy(E.position).setY(.2),12,3));let N=le&&x.h<.3&&x.kart<.5?1:0;if(x.swim+=(N-x.swim)*Cs(10,ee),le&&(x.drip=(x.drip||0)-ee)<0&&(x.drip=.06,T.drops(F.set(E.position.x+(wp()-.5)*.9,.12,E.position.z+.4),1,1.4,!0)),x.fly+=((x.up?1:0)-x.fly)*Cs(x.up?8:6,ee),x.fly<.02&&!x.up&&(x.fly=0),x.up)x.vh+=(bi((xe+(x.duck||0)+.18*An(H*3.1)-x.h)*4.5,-5,7.5)-x.vh)*Cs(7,ee),x.h=Wn(.03,x.h+x.vh*ee),x.air+=ee;else if(x.hops)x.vh>0&&x.h>.02&&(x.dip=0),x.dip>0?(x.h=x.vh=0,(x.dip-=ee)<=0&&(x.dip=0,h.twang(x.big?1.5:1+.12*(x.kind%3)),Je(x.big?10.4:8.6),x.big=!1)):(x.vh-=17*ee,x.h+=x.vh*ee,x.air+=ee,x.h<=0&&(x.h=x.vh=0,x.air=0,x.dip=.17,h.pat(),T.puffs(F.copy(E.position),2)));else if((x.h>0||x.vh>0)&&(x.vh-=17*(1-.45*x.fly)*ee,x.h+=x.vh*ee,x.air+=ee,x.h<=0)){let Ke=-x.vh;x.h=x.vh=0,x.air=0,A.land(Dr(1,Ke/7)),le?(T.drops(F.copy(E.position).setY(.2),10,2.8),h.splash()):(h.pat(),T.puffs(F.copy(E.position),3))}let C=m(ie)+x.o,j=d(ie),fe=Su(ct,Xe),de=be&&(e.party>0||x.happy>0||x.ride>.9)&&x.h<.05&&!x.hops;x.po+=bi((x.hops?1:0)-x.po,-ee/.2,ee/.22),x.happy-=ee,x.eat-=ee,x.chew-=ee,x.twist=Wn(0,x.twist-ee),A.cap.visible&&(x.capT+=ee);let ve=be?fe>1.2?cc(-(j*ct+Xe),ct):c||e.speed<.5?cc(-(r.position.x-C),-(r.position.z+ie)):x.yaw:.12*An(H*.8);x.yaw+=cc(An(ve-x.yaw),sr(ve-x.yaw))*Cs(fe>1.2?12:6,ee);let _e=x.air>0?bi(x.air/x.long,0,1):0,se=x.kind===1&&_e?-2*ns*dr((_e-.1)/.8):0,Pe=(x.kind===2&&_e?2*ns*dr((_e-.05)/.85):0)+(x.twist>0?2*ns*dr(1-x.twist/.5):0);E.position.set(C,x.h-.72*x.swim+.07*x.swim*An(H*5),-ie),E.rotation.set(0,x.yaw+Pe-x.slide*x.kart+(x.spun>0?x.way*2*ns*(1-(x.spun/1.25)**2.2):0),0),x.out.set(-An(x.yaw),0,-sr(x.yaw));let re=se-.42*x.fly*(x.up?1:x.fly)+.05*x.fly*An(H*3.1);D.position.y=.95*(1-sr(re)),D.position.z=-.95*An(re),D.rotation.x=re,D.rotation.z=-(.28*x.fly+.2*x.po)*bi(Xe/8,-1,1)*e.f+.1*x.kart*bi(x.slide,-.6,.6),E.visible=!0;let st=x.dip>0?.3*An(ns*(1-x.dip/.17)):0,Z=k(x.po),Oe=dr(x.kart);if(M.position.set(0,O[0]*Oe+I*Dr(1,Z)-st,O[1]*Oe),V.visible=x.po>.01,V.visible){V.scale.setScalar(Z);let[Ke,gt]=V.children;Ke.position.y=-st/Z,gt.scale.y=1-st/.52}B.visible=x.kart>.01,B.visible&&(B.scale.setScalar(k(x.kart)),B.rotation.set(.012*An(H*23),0,.016*An(H*17)));let ot=e.fly&&e.fly.on?1:0;if(x.ride+=bi(ot-x.ride,-ee/.5,ee/.35),x.ride>0){L.set(...e.perch).applyMatrix4(t.matrixWorld);let Ke=dr(x.ride);E.position.lerp(L,Ke),E.position.y+=1.6*An(Ke*ns),x.h=0}let et=null,yt=9;if(be&&!c)for(let Ke of o){if(Ke.gone||Ke.fly>=0||!u(Ke)||Ke.kind==="high")continue;let gt=Su(a(Ke)-ie,Ke.o-x.o);gt<yt&&(a(Ke)-ie)*e.f>-.5&&(yt=gt,et=Ke)}let dt=.5*An(H*.9)*Wn(0,An(H*.31)),Lt=0;if(et){L.set(l(et)-C,0,ie-a(et));let Ke=cc(-L.x,-L.z)-x.yaw;dt=cc(An(Ke),sr(Ke)),Lt=et.kind==="loon"?.35:0}be||(dt=-.75+.2*An(H*.7),Lt=.05);let tt=A.step(ee,H,{fly:x.fly,hold:x.po,sit:x.kart,speed:fe*(1-Wn(x.po,x.kart)),up:x.h,rise:x.vh,swim:x.swim,want:x.eat>0?.72:et&&yt<(x.chew>0?2.4:4)?.5:x.chew>0?.3*Ri(An(x.chew*15)):0,look:[dt,Lt],glad:de,steer:bi(Xe/9,-1,1)*e.f,eating:x.eat>0||!!et&&yt<2.3});tt&&be&&(tt==="flap"?h.flap():h.patter(x.foot=!x.foot));let jt=Wn(0,x.h);s.visible=x.swim<.4&&x.ride<.3,s.position.set(C+It*jt,.056,-ie+qe*jt),s.rotation.y=x.yaw,s.scale.setScalar(bi(1-jt*.1,.6,1)*(1+.42*x.kart))}let It=0,qe=0;x.light=ee=>{It=-ee[0]*.6,qe=-ee[2]*.6};let Le=[5.3,-.5],Ne=[4.6,3.9];function rt(){A.cap.visible=!1;let ee=P[0];A.cap.getWorldPosition(ee.m.position),Object.assign(ee,{t:0,k:.74}),ee.v.set(x.side*2.4,5.5,-e.speed*e.f*.9),ee.r.set(5,2,-4),ee.m.rotation.set(0,0,0),ee.m.visible=!0}function He(ee,H){if(ee.t>2.4){ee.m.visible=!1;return}ee.t+=H,ee.v.y-=15*H,ee.m.position.addScaledVector(ee.v,H),ee.m.position.y<.1&&ee.v.y<0&&(ee.m.position.y=.1,ee.v.set(ee.v.x*.6,-ee.v.y*.4,ee.v.z*.55),ee.r.multiplyScalar(.5)),ee.m.rotation.x+=ee.r.x*H,ee.m.rotation.y+=ee.r.y*H,ee.m.rotation.z+=ee.r.z*H,ee.m.scale.setScalar(ee.k*bi((2.4-ee.t)*2.5,.001,1))}function Ee(ee,H,Xe){let ct=x.hatch;x.hatch+=ee;let $e=x.hatch,ie=1.12,be=e.speed*e.f;x.run+=(be+bi(5.5-Xe,-3,3)*e.f)*ee;let le=e.s+x.run-e.run,c=m(le)+x.o,N=$e<0?40*$e*$e:0,C=$e>0&&$e<.3?.7*An($e/.3*ns):0;ct<0&&$e>=0&&(h.thud(),T.puffs(F.set(c,0,-le),5)),x.roll=(x.roll||0)-be*ee/.9;let j=$e>.35?.22*An($e*38):0;R.visible=!0,R.scale.setScalar(ie),R.rotation.set(0,d(le)*-1,j);let fe=.8*ie;if(R.rotation.x=$e<1?x.roll%(2*ns):0,R.position.set(c,N+C+fe-fe*sr(R.rotation.x),-le-fe*An(R.rotation.x)),E.visible=!1,s.visible=$e>-.1,s.position.set(c,.056,-le),s.scale.setScalar(.72),s.rotation.y=0,$e>1.25){R.visible=!1,x.hatch=-1,x.idle=x.player?0:99,x.vs=be,x.happy=1.2,x.vh=7.4,x.h=.1,x.air=.001,x.long=.87,x.kind=0,x.yaw=d(le)*-1;let de=P[1];de.m.position.set(c,.2,-le),Object.assign(de,{t:0,k:ie}),de.v.set(-x.side*1.6,3.2,-be*.7),de.r.set(-3,1,3),de.m.rotation.set(0,0,0),de.m.visible=!0,A.cap.visible=!0,x.capT=0,h.crack(),h.squeak(0),T.burst(F.set(c,1.2,-le),12,5),T.count("hatch")}}function Be(ee,H){x.leapt||(x.leapt={t:0,o:x.o,run:x.run});let Xe=x.leapt,ct=Xe.t;Xe.t+=ee;let $e=bi((Xe.t-.05)/.85,0,1);if(ct||h.squeak(2),$e>=1){E.visible=s.visible=!1;return}let ie=Nr(Xe.run,w-.1,dr($e)),be=Nr(Xe.o,0,dr($e));x.run=ie,x.o=be;let le=e.s+ie-e.run;x.h=0;let c=$e<.55?(e.high+4.6)*An($e/.55*ns/2):Nr(e.high+4.6,e.high+.4,(($e-.55)/.45)**2);E.position.set(m(le)+be,c,-le),E.rotation.set(0,cc(-(0-Xe.o),Wn(.5,w-Xe.run)),0),D.rotation.x=-2*ns*dr(($e-.15)/.7),D.position.set(0,.95*(1-sr(D.rotation.x)),-.95*An(D.rotation.x)),s.visible=!1,A.step(ee,H,{speed:0,up:2,rise:2,want:.6,sit:x.kart})}return x}var hf=[287,252];function U_(n){let[e,t]=hf,i=new ra,s=new as(17,e/t,10,80),r={uHeave:[0,0,0,0],uHills:[0,0]};return function({things:l,hide:a=[],list:u,set:g,turn:m=.86}){let d=Math.min(4,u.length),y=Math.ceil(u.length/d),_=new Es(e*d,t*y,{samples:4,minFilter:wi,magFilter:wi});n.properties.get(_).__useRenderToTexture=!1;let T=l.map(Q=>[Q,Q.parent,Q.position.clone(),Q.quaternion.clone(),Q.visible]),h=a.map(Q=>[Q,Q.visible]),f={};for(let Q in r)f[Q]=Tt[Q].value.clone(),Tt[Q].value.set(...r[Q]);let v=Tt.uSunDir.value.clone(),b=Tt.uMist.value,w=Tt.uStorm.value,A=Tt.uSnow.value;Tt.uSunDir.value.copy(Dl),Tt.uMist.value=Tt.uStorm.value=Tt.uSnow.value=0;for(let Q of l)i.add(Q),Q.position.set(0,0,0),Q.rotation.set(0,0,0),Q.visible=!0;for(let Q of a)Q.visible=!1;let M=Math.PI+m,p=.26,E=new he(-Math.sin(M)*Math.cos(p),Math.sin(p),Math.cos(M)*Math.cos(p)),D=new he(0,1,0).cross(E).normalize(),R=E.clone().cross(D),P=[9,-9,9,-9],F=new Br,L=new he;i.updateMatrixWorld(!0),i.traverseVisible(Q=>{if(!(!Q.isMesh||Q.material.uniforms.uP)){Q.geometry.boundingBox||Q.geometry.computeBoundingBox(),F.copy(Q.geometry.boundingBox);for(let X=0;X<8;X++){L.set(X&1?F.max.x:F.min.x,X&2?F.max.y:F.min.y,X&4?F.max.z:F.min.z).applyMatrix4(Q.matrixWorld);let x=L.dot(D),oe=L.dot(R);P[0]=Math.min(P[0],x),P[1]=Math.max(P[1],x),P[2]=Math.min(P[2],oe),P[3]=Math.max(P[3],oe)}}});let I=Math.max((P[1]-P[0])*t/e,P[3]-P[2])*1.06,O=I/2/Math.tan(8.5*Math.PI/180),V=D.clone().multiplyScalar((P[0]+P[1])/2).addScaledVector(R,(P[2]+P[3])/2);s.position.copy(V).addScaledVector(E,O),s.lookAt(V),s.near=O*.6,s.far=O*1.5,s.updateProjectionMatrix();let B=n.getClearColor(new ii),K=n.getClearAlpha(),z=n.autoClear,k=n.getRenderTarget();n.setClearColor(0,0),n.autoClear=!1,_.scissorTest=!0,u.forEach((Q,X)=>{g(Q);let x=X%d*e,oe=Math.floor(X/d)*t;_.viewport.set(x,oe,e,t),_.scissor.set(x,oe,e,t),n.setRenderTarget(_),n.clear(),n.render(i,s)}),n.setRenderTarget(k),n.setClearColor(B,K),n.autoClear=z;for(let[Q,X,x,oe,ue]of T)X.add(Q),Q.position.copy(x),Q.quaternion.copy(oe),Q.visible=ue;for(let[Q,X]of h)Q.visible=X;for(let Q in f)Tt[Q].value.copy(f[Q]);Tt.uSunDir.value.copy(v),Tt.uMist.value=b,Tt.uStorm.value=w,Tt.uSnow.value=A;let q=new Uint8Array(e*d*t*y*4);return n.readRenderTargetPixelsAsync(_,0,0,e*d,t*y,q).then(()=>(_.dispose(),u.map((Q,X)=>{let x=document.createElement("canvas");x.width=e,x.height=t;let oe=x.getContext("2d"),ue=oe.createImageData(e,t),xe=X%d*e,te=Math.floor(X/d)*t,Ve=ue.data;for(let je=0;je<t;je++)for(let Je=0;Je<e;Je++){let zt=((te+t-1-je)*e*d+xe+Je)*4,wt=(je*e+Je)*4,mt=q[zt+3];if(!mt)continue;let It=255/mt;Ve[wt]=q[zt]*It,Ve[wt+1]=q[zt+1]*It,Ve[wt+2]=q[zt+2]*It,Ve[wt+3]=mt}return oe.putImageData(ue,0,0),x})))}}var TT=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],uc=(n,e)=>{let t=String(e);n.dataset.n!==t&&(n.dataset.n=t,n.setAttribute("aria-label",t),n.setAttribute("role","img"),n.replaceChildren(...[...t].map(i=>{let s=document.createElement("i"),r=TT[i];return s.className="digit",s.style.backgroundPosition=`${i*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var ws=n=>document.getElementById(n),{sin:Is,cos:Sp,PI:hc,min:Mp,max:k_,exp:O_,abs:F_}=Math,L1=(n,e)=>1-O_(-n*e),Ep=["hat","hair","top","legs"],AT={hat:cr,hair:nu,top:Gl,legs:iu};function z_({kit:n,near:e,blob:t,ute:i,ride:s,pose:r,recolour:o,photos:l,portrait:a,shadow:u,toys:g,onDone:m,onCoins:d,worn:y}){let _=new ra,T=new as(17,16/9,1,200),h=ws("builder"),f=new St(new Ii(2,2),new Yi({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:Tt.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));f.renderOrder=-10,f.frustumCulled=!1,_.add(f);let v=Mt({lump:.4,freq:.7,round:!0}),b=zh(e,v),w=new St(n.get("stand"),Mt({lump:.4,freq:.4,round:!0}));_.add(b.root,w);let A=new Ii(1,1);A.rotateX(-hc/2);let M=new St(A,si(t,.8));M.position.y=.012,M.renderOrder=-4,w.renderOrder=-8,_.add(M);let p=new Ku(3.7,40);p.rotateX(-hc/2);let E=new St(p,si(null,.8));E.renderOrder=-4,_.add(E);let D=()=>{let{map:Le,half:Ne,cell:[rt,He,Ee,Be]}=u(),ee=p.attributes.position,H=I.zoom;E.material.uniforms.map.value=Le;for(let Xe=0;Xe<ee.count;Xe++)p.attributes.uv.setXY(Xe,rt+Ee*(ee.getX(Xe)*H/Ne+1)/2,He+Be*(ee.getZ(Xe)*H/Ne+1)/2);p.attributes.uv.needsUpdate=!0},R=new he(0,-1,0),P=new he,F=new ni,L=new he,I={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,paint:"teal",turn:0,box:!1,back:!1,zoom:1,shot:""},O=(Le,Ne)=>{let rt=document.createElement("div");rt.innerHTML=Le;let He=rt.firstElementChild;return Ne.appendChild(He),He},V=Ep.flatMap((Le,Ne)=>[-1,1].map(rt=>{let He=O(`<button class="arr r${Ne} ${rt<0?"l":""}" aria-label="${rt<0?"previous":"next"} ${Le}"><img src="${h.dataset.arrow}" alt=""></button>`,h);return He.onclick=()=>zt(Le,rt),He}));Ep.forEach((Le,Ne)=>{let rt=O(`<img class="what r${Ne}" src="${h.dataset[Le]}" alt="">`,h);rt.onclick=()=>zt(Le,1)});let B=Array.from({length:12},(Le,Ne)=>{let rt=O(`<button class="tile"><i></i><canvas width="${hf[0]}" height="${hf[1]}"></canvas><span></span></button>`,ws("shelf"));return rt.onclick=()=>mt(Ne),rt}),z=["skin","tint","dye"].map(Le=>{let Ne=ws("pot-"+Le);return Ne.onclick=()=>It(Le),Ne}).map(Le=>{let Ne=Le.querySelector("canvas"),rt=Ne.getContext("2d"),He=new Image,Ee="#fff",Be=()=>{if(!He.naturalWidth)return;let[ee,H]=[Ne.width,Ne.height];rt.globalCompositeOperation="source-over",rt.clearRect(0,0,ee,H),rt.drawImage(He,0,0,ee,H),rt.globalCompositeOperation="multiply",rt.fillStyle=Ee,rt.fillRect(0,0,ee,H),rt.globalCompositeOperation="destination-in",rt.drawImage(He,0,0,ee,H)};return He.onload=Be,He.src=Ne.dataset.pot,ee=>{ee!==Ee&&(Ee=ee,Be())}}),k=[0,1,2].map(Le=>{let Ne=ws("who"+Le);return Ne.onclick=()=>{I.who!==Le&&(ue(),te(Le),qr())},Ne});ws("done").onclick=()=>{ue(),xe(),m()},ws("buy").onclick=qe,ws("tabpaint").onclick=()=>q(!1),ws("tabtoys").onclick=()=>q(!0);let q=Le=>{I.box!==Le&&(ue(),I.box=Le,I.back=!1,qr(),je())},Q=Le=>!Le.price||_t.owned.includes(Le.id),X=Le=>ou.find(Ne=>Ne.id===Le&&!Q(Ne)),x=()=>{let{id:Le,like:Ne}=s().c;return Le==="ute"?Qs:[{id:ac},...Qs.filter(rt=>rt.id!==Ne)]},oe=()=>I.who===2?Qs.find(Le=>Le.id===I.paint&&!Q(Le)):I.look&&["hat","top","legs"].map(Le=>X(I.look[Le])).find(Boolean);function ue(){if(I.who===2){let{id:Le}=s();oe()&&(I.paint=au(Le)),Bv(Le,I.paint),o(I.paint)}else if(I.look){for(let Le of["hat","top","legs"])X(I.look[Le])&&(I.look[Le]=I.before[Le]);_t.looks[I.who]=I.look}}let xe=()=>$l();function te(Le){I.who=Le,I.paint=au(s().id),I.back=!1,Le<2?(I.look={..._t.looks[Le]},I.before={...I.look},b.wear(I.look)):(I.look=null,o(I.paint)),b.root.visible=Le<2,i.visible=Le===2,I.pop=0,h.classList.toggle("car",Le===2),k.forEach((Ne,rt)=>Ne.classList.toggle("on",rt===Le)),je()}let Ve=()=>{let{id:Le}=s();if(Le==="ute"||I.shot===Le)return;I.shot=Le;let Ne=x().map(rt=>rt.id);B.forEach(rt=>rt.children[1].getContext("2d").clearRect(0,0,...hf)),l(Ne).then(rt=>{I.shot===Le&&rt.forEach((He,Ee)=>B[Ee].children[1].getContext("2d").drawImage(He,0,0))},()=>{I.shot=""})};function je(){let Le=I.who===2&&!I.box&&s().id!=="ute",Ne=I.who===2?x():ou,rt=oe(),He=I.who===2&&I.box;if(ws("tabpaint").classList.toggle("on",!I.box),ws("tabtoys").classList.toggle("on",I.box),a(ws("who2").lastChild,s().id,I.who===2?I.paint:void 0),Le&&Ve(),B.forEach((Ee,Be)=>{if(Ee.classList.toggle("snap",Le),Ee.classList.toggle("toy",He),Ee.classList.toggle("shut",He&&!_t.won.includes(Tr[Be].id)),He){let{id:ct}=Tr[Be],$e=_t.won.includes(ct),ie=$e?Be:12;Ee.firstChild.style.backgroundPosition=`${ie%7*100/6}% ${Math.floor(ie/7)*100}%, center`,Ee.classList.toggle("on",$e&&y().includes(ct)),Ee.lastChild.textContent="",delete Ee.lastChild.dataset.n,Ee.setAttribute("aria-label",$e?ct:"a present still to win");return}let ee=Ne[Be],H=Be+(I.who===2?12:0),Xe=I.who===2?I.paint===ee.id:Ep.every(ct=>ct==="hair"||I.look[ct]===ee.wear[ct]);Ee.firstChild.style.backgroundPosition=Le?"":`${H%6*20}% ${Math.floor(H/6)*100/3}%`,Ee.classList.toggle("on",Xe),Q(ee)?(Ee.lastChild.textContent="",delete Ee.lastChild.dataset.n):uc(Ee.lastChild,ee.price),Ee.setAttribute("aria-label",ee.id)}),I.look){let Ee=Gl[I.look.top],Be=Zs[Object.keys(Ee.dye)[0]];[ru[I.look.skin],Wl[I.look.tint],ql[I.look.dye]||Be].forEach((ee,H)=>z[H](ee))}ws("buy").style.display=rt?"":"none",rt&&(uc(ws("cost2"),rt.price),ws("buy").classList.toggle("poor",_t.coins<rt.price)),uc(ws("jar"),_t.coins),ws("heap2").style.transform=`translateY(${(100-96*Mp(1,_t.coins/Yl)**.9).toFixed(1)}%)`}let Je=()=>{I.look?b.wear(I.look):o(I.paint),I.pop=0,je()};function zt(Le,Ne){{let rt=Object.keys(AT[Le]).filter(Ee=>!X(Ee)),He=rt.indexOf(I.look[Le]);I.look[Le]=rt[(He+Ne+rt.length)%rt.length]}I.air=Le==="hair"?4:0,ya(),Je()}let wt=["dog","flag","balloons","pinwheel","rockets","flowers"];function mt(Le){if(I.who===2&&I.box){let{id:Ne}=Tr[Le];if(!_t.won.includes(Ne)){fs();let He=B[Le];He.classList.remove("no"),He.offsetWidth,He.classList.add("no");return}let rt=y().indexOf(Ne);for(let He of new Set([_t.toys,y()])){let Ee=He.indexOf(Ne);rt<0&&Ee<0?He.push(Ne):rt>=0&&Ee>=0&&He.splice(Ee,1)}g.show(y()),I.back=wt.includes(Ne),rt<0?(g.pop(Ne),_s()):ya(),$l(),I.pop=0,je();return}if(I.who===2){let Ne=x()[Le];if(I.paint===Ne.id&&!Q(Ne))return qe();I.paint=Ne.id}else{let Ne=ou[Le];if(!Q(Ne)&&Ep.every(rt=>rt==="hair"||I.look[rt]===Ne.wear[rt]))return qe();Object.assign(I.look,Ne.wear,{dye:Le?0:I.look.dye})}I.air=0,Zl(),Je()}function It(Le){let Ne={skin:ru,tint:Wl,dye:ql}[Le].length;I.air=Le==="tint"?4:0,Le==="tint"&&I.look.hair==="bald"?I.look.hair="short":I.look[Le]=(I.look[Le]+1)%Ne,Zl(),Je()}function qe(){let Le=oe();if(!Le)return;let Ne=rt=>{rt.classList.remove("no"),rt.offsetWidth,rt.classList.add("no")};if(_t.coins<Le.price){zo(),Ne(ws("buy")),Ne(ws("jar").parentNode);return}_t.coins-=Le.price,_t.owned.push(Le.id),d(),$h(Mp(8,Le.price)),Oo(),I.party=2.2,I.pop=0,ue(),$l(),je()}return{S:I,scene:_,camera:T,redress(){I.look&&b.wear(I.look)},open(Le=0){I.on=!0,Le===2&&(I.box=!1),I.zoom=s().c.zoom||1,D(),I.t=0,I.air=I.up=0,I.home=i.parent,_.add(i),i.matrixAutoUpdate=!0,i.position.set(0,0,0),i.rotation.set(0,0,0),i.scale.set(1,1,1);for(let Ne of i.children)Ne.position.z=0,Ne.rotation.x=0;document.body.classList.add("build"),te(Le)},close(){I.on=!1,I.home.add(i),i.visible=!0,document.body.classList.remove("build")},step(Le){I.t+=Le,I.pop+=Le,I.party=k_(0,I.party-Le);let Ne=I.t,rt=I.who===2,He=innerHeight,Ee=Mp(He/100,innerWidth/178),Be=rt?I.zoom:1,ee=rt?8.4*Be:3.3,H=rt?28.7*Be:11.3;Tt.uTime.value=Ne;let Xe=I.pop<.55?Is(I.pop/.55*hc):0,ct=I.pop<.9?.1*Is(I.pop*16)*O_(-I.pop*4):0;if(rt)i.position.y=.22*Xe+(I.party>0?.2*F_(Is(Ne*9)):0),i.scale.set(1-ct*.3,1+ct*.7,1-ct*.3),I.turn+=((I.back?1.75:0)-I.turn)*L1(3.5,Le),r(Le,Ne,I.party>0),g.step(Le,Ne,3,0,.6*Is(Ne*.8));else{let de=Mp(1,I.pop/.75),ve=(1-(1-de)*(1-de))*hc*2,_e=I.party>0;b.root.rotation.y=hc+.35+.42*Is(Ne*.6)+(I.pop<.75?ve:0),b.root.position.y=.24*Xe+(_e?.18*F_(Is(Ne*9)):0),b.root.scale.set(1-ct*.5,1+ct,1-ct*.5),b.head.rotation.set(0,.1*Is(Ne*.9),.05*Is(Ne*1.7)),b.legs.rotation.y=0,b.sway(Ne,3+4*Xe),I.air=k_(0,I.air-Le),I.up+=((I.air>0?1:0)-I.up)*L1(I.air>0?9:12,Le),!I.air&&I.up<.02&&(I.up=0),b.air(I.up,Ne),b.arms.forEach((se,Pe)=>{let re=Pe?1:-1;_e||I.pop<.5?P.set(re*(.6+.2*Is(Ne*16)),1,.1):Pe&&Ne%9<1.6?P.set(.7+.3*Is(Ne*9),1,-.15):P.set(re*.62,-.8+.05*Is(Ne*2.2),-.05),F.setFromUnitVectors(R,P.normalize()),se.quaternion.slerp(F,L1(12,Le))})}let $e=rt?3.75*Be:.86;w.scale.set($e,rt?1.6:1,$e),E.scale.set(Be,1,Be),M.scale.set(1.35,1,1.35),M.position.y=.014,M.visible=!rt,E.visible=rt,E.position.set(-Pn[0]*i.position.y*.6,.03,-Pn[2]*i.position.y*.6);let ie=rt?hc+.8+I.turn+(.55-.1*I.turn)*Is(Ne*.45):.35,be=43.5/100*ee,le=rt?.3:.12,c=Sp(ie),N=rt?Is(ie):-Is(ie),C=rt?-Is(ie):Is(ie),j=Sp(ie),fe=rt?1.75*Be:1.3;T.aspect=innerWidth/He,T.fov=2*Math.atan(ee/2*(He/(100*Ee))/H)*180/hc,T.near=H*.7,T.far=H*1.5,T.updateProjectionMatrix(),f.material.uniforms.a.value=T.aspect,L.set(c*be,fe,N*be),T.position.set(L.x+C*H*Sp(le),fe+Is(le)*H,L.z+j*H*Sp(le)),T.lookAt(L)}}}var{min:fI,max:RT,sin:ff,cos:B_,random:Ra}=Math,CT=n=>n<0?0:n>1?1:n,Tp=n=>(n=CT(n),n*n*(3-2*n)),Ys=(...n)=>new he(...n),H_={uSunC:Ys(.56,.52,.54),uSkyC:Ys(.46,.48,.58),uGndC:Ys(.36,.25,.22),uRimC:Ys(.34,.33,.42),uFogC:ua("#ad948f")},D1={uSunC:Ys(.5,.46,.45),uSkyC:Ys(.6,.59,.62),uGndC:Ys(.46,.39,.36),uRimC:Ys(.4,.38,.4),uFogC:ua("#dccdbb")},IT={uSunC:Ys(.88,.88,.92),uSkyC:Ys(.56,.62,.76),uGndC:Ys(.46,.5,.6),uRimC:Ys(.7,.76,.95),uFogC:ua("#e3e8ef")},V_=Bs[0].light,PT=D1.uFogC,W_=40;function Mu(n,e,t,i="vec3(0.055, 0.21, 0.44)",s="vec3(0.13, 0.36, 0.58)"){let r=Xt(n),o=new ih;o.index=r.index,o.setAttribute("position",r.attributes.position),o.setAttribute("nrm",r.attributes.nrm),o.instanceCount=e;let l=new Float32Array(e*4),a=11;for(let g=0;g<l.length;g++)a=a*16807%2147483647,l[g]=g%4===3?((g-3)/4+.5)/e:a/2147483647;o.setAttribute("seed",new Sl(l,4));let u=new St(o,new Yi({uniforms:{uTime:Tt.uTime,uL:Tt.uL,uSunC:Tt.uSunC,uSkyC:Tt.uSkyC,uGndC:Tt.uGndC,uFogC:Tt.uFogC,uDent:Tt.uDent,uBend:Tt.uBend,uHeave:Tt.uHeave,uHills:Tt.uHills,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${N0}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${W_}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(${i}, ${s}, shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return u.frustumCulled=!1,u.visible=!1,u}function G_({scene:n,M:e,world:t,camera:i}){let s=(X,x,oe,ue)=>`float big = fract(seed.x * 53.0); vec2 q = ${X===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${X}.0 - cameraPosition.x, ${X}.0) - ${X/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${x}.0 - uTime * (14.0 + 5.0 * big), ${x}.0);
    float k = smoothstep(${oe}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${ue}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y, q.y) + p * k;`,r=Mu(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=Mu(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),l=Mu(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${W_}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),a=(X,x,oe)=>`float big = fract(seed.x * 53.0); vec2 q = ${X===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${X}.0 - cameraPosition.x, ${X}.0) - ${X/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float high = ${X===40?"15.0":"30.0"}, y = mod(seed.y * high - uTime * (1.7 + 1.1 * big), high), a = uTime * (0.7 + 0.5 * big) + seed.y * 40.0;
    float k = smoothstep(${x}, distance(q, cameraPosition.xz)) * (0.7 + 0.6 * big) * ${oe}; vec3 p = position * vec3(0.17, 0.15, 0.17); mat2 spin = turn(a * 0.8), tip = turn(seed.x * 30.0 + a * 0.5); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + 0.7 * sin(a), y, q.y + 0.6 * cos(a * 0.8)) + p * k;`,u=new ju(.55).attributes.position,g={n:u.count,pos:u.array,nrm:Int8Array.from({length:u.count*4},(X,x)=>x%4===3?127:u.array[(x>>2)*3+x%4]*254),col:new Uint8Array(u.count*4).fill(255),idx:Uint16Array.from({length:u.count},(X,x)=>x)},m=["vec3(0.74, 0.80, 0.92)","vec3(0.94, 0.96, 1.0)"],d=[Mu(e.crumbFar,200,a(40,"2.0, 5.0","1.0"),...m),Mu(g,420,a(120,"28.0, 40.0","1.2"),...m)],y=Mu(e.jungleLeafDot,34,"vec2 q = around(vec2(seed.x * 40.0 + uTime * (4.5 + 3.0 * seed.y), seed.z * 40.0 + uTime * 2.2)); float a = uTime * (2.4 + 2.0 * seed.y) + seed.x * 40.0, y = 0.5 + 3.6 * seed.y + 0.7 * sin(a * 0.6); vec3 p = position * (0.17 + 0.10 * fract(seed.x * 31.0)) * smoothstep(3.0, 7.0, distance(q, cameraPosition.xz)); mat2 spin = turn(a), tip = turn(a * 0.7 + seed.z * 9.0); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x, y, q.y) + p;","vec3(0.90, 0.28, 0.46)","vec3(1.0, 0.80, 0.36)"),_=new Pt,T=Mt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),h=[],f=7,v=()=>(f=f*16807%2147483647)/2147483647;for(let[X,x,oe,ue]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let xe=-1.75+v()*.1;xe<1.75;xe+=ue*(.85+.3*v())){let te=X+v()*14,Ve=x+(v()-.5)*5;h.push({m:e[v()<.5?"cloud1Far":"cloud2Far"],x:ff(xe)*te,y:Ve,z:-B_(xe)*te,s:oe*(.85+.4*v()),r:-xe+(v()-.5)*.5,tint:.8+v()*.2})}let b=new St(Xt(Ui(h)),T);b.frustumCulled=!1;let w={uDown:{value:0}},A=["bolt1","bolt2"].map(X=>new St(Xt(e[X]),new Yi({uniforms:w,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),M=[r,o,l],p=new Pt;p.add(...A),p.visible=!1,_.add(b,p),_.visible=!1,n.add(...M,...d,y,_);for(let X of[...d,y])X.renderOrder=8;for(let X of A)X.frustumCulled=!1;A.forEach(X=>{X.renderOrder=-8.4}),b.renderOrder=-8.3,l.renderOrder=-2,r.renderOrder=o.renderOrder=8;let E=12,D=6,R=Mt({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),P=new Ji(Xt(e.cloud1Far),R,E);P.frustumCulled=!1,P.visible=!1,n.add(P);let F=new Dn,L=Ys(),I=Ys(),O=new ni,V=Ys(0,1,0),B=(X,x)=>{let oe=ff(X*127.1+x*311.7)*43758.5;return oe-Math.floor(oe)},K=X=>{let x=Math.floor(-i.position.z/D)-1;for(let oe=0;oe<E;oe++){let ue=x+oe,xe=(ue%80+80)%80,te=ue%2?1:-1,Ve=ue*D,je=te*(11+9*B(xe,1))+1.8*ff(X*.16+xe),Je=.22+.13*B(xe,2);P.setMatrixAt(oe,F.compose(L.set(vn(Ve)+je,Je*3.1+.2*ff(X*.3+xe*2)+yg(vn(Ve)+je,-Ve,i.position),-Ve),O.setFromAxisAngle(V,B(xe,3)*6.28),I.set(Je*1.15,Je*1.45,Je*1.5)))}P.instanceMatrix.needsUpdate=!0},z=Ys(),k={kind:"sun",cloud:0,wet:0,mist:0,snow:0,wind:0,place:0,next:0,flash:9,boom:0},q=(X,x,oe,ue=0)=>{for(let Ve in H_)Tt[Ve].value.lerpVectors(V_[Ve],H_[Ve],X),ue&&Tt[Ve].value.lerp(D1[Ve],ue),k.snow&&Tt[Ve].value.lerp(IT[Ve],k.snow);Tt.uMist.value=ue,Tt.uSkyC.value.addScalar(x*.3),Tt.uSunC.value.addScalar(x*.16),Tt.uStorm.value=X,Tt.uFlash.value=x,Tt.uShade.value=(1-.55*X)*(1-.45*ue),Tt.uWet.value=oe,T.uniforms.uGlow.value=.03+.22*x;let xe=1-.3*oe;t.ground.uniforms.uTint.value.set(xe,xe*.99,1-.24*oe);let te=1-.5*X;t.clouds.uniforms.uTint.value.set(te,te,te*1.04)},Q=X=>{k.kind=X,k.mist=X==="fog"?1:0,k.wet=X==="rain"||X==="storm"?1:0,k.cloud=k.wet?X==="storm"?1:.78:0,k.snow=X==="snow"?1:0,k.wind=X==="wind"?1:0,Tt.uSnow.value=k.snow,Tt.uSky.value=k.snow&&Bs[k.place].snow||Bs[k.place].sky,t.snowy(k.snow>0),k.next=3,k.flash=9,k.boom=0,t.rainy(k.wet>0),t.foggy(k.mist>0)};return{S:k,plan(X){if(!X)return Q("sun");let x=te=>_t[te]>0?(_t[te]--,!1):!0,oe=x("dry"),ue=x("mist");k.place===3&&x("snow")?(_t.snow=zv(),Q("snow")):ue?(_t.mist=zg(),Q("fog")):oe?(_t.dry=Ra()<.5?4:5,Q(Ra()<.55?"rain":"storm")):k.place===3&&Ra()<.22?Q("wind"):Q("sun"),Fo()},go(X){k.place=X,V_=Bs[X].light,D1.uFogC=Bs[X].mist||PT,Tt.uSky.value=Bs[X].sky},force:Q,clear(){let X=k.snow;k.snow=0,q(0,0,0),k.snow=X,cu(0)},step(X){if(k.flash+=X,k.kind==="storm"&&(k.next-=X)<=0){k.next=8+Ra()*7,k.flash=0,k.boom=.9+Ra()*.9,i.getWorldDirection(z);let te=Math.atan2(z.x,-z.z)+(Ra()-.5)*.75,Ve=36,je=176,Je=Ve*(1.15+Ra()*.3),zt=Ra()<.5;p.position.set(ff(te)*je,-.075*je,-B_(te)*je),p.rotation.y=-te,p.scale.set(Ra()<.5?-Je:Je,Ve+.075*je-1,Je),A.forEach((wt,mt)=>{wt.visible=mt===0===zt})}k.boom>0&&(k.boom-=X)<=0&&Wg(.9);let x=k.flash,oe=x<.12?Tp(x/.12):Math.exp(-(x-.12)*4.2);w.uDown.value=Tp(x/.13)*(x<.5?1.1:RT(0,1.1*(1-Tp((x-.5)/.3)))),q(Tp(k.cloud),x<2?oe:0,k.wet,k.mist),P.visible=k.mist>0,k.mist&&K(Tt.uTime.value);let ue=k.wet>0,xe=k.kind==="storm"?1:ue?.7:0;for(let te of M)te.visible=ue,te.material.uniforms.uRain.value=xe;cu(xe);for(let te of d)te.visible=k.snow>0;y.visible=k.wind>0,_.visible=ue,ue&&_.position.set(i.position.x,0,i.position.z),p.visible=x<1.6},get wet(){return k.wet},get slip(){return k.wet||k.snow*.6},showAll(X){for(let x of[...M,...d,y,P,_,p,...A])x.visible=X}}}var q_=[.36,.15,.27],Jt=n=>document.getElementById(n),X_=n=>window.ASSETS&&window.ASSETS[n]||`${n}?v=${38}`,{min:Si,max:Cn,abs:Yt,sin:en,cos:Ps,exp:pc,atan2:fc,floor:$r,PI:Ci,hypot:dc,random:Mi}=Math,kn=(n,e,t)=>n<e?e:n>t?t:n,Jn=(n,e,t)=>n+(e-n)*t,Ls=(n,e)=>1-pc(-n*e),pr=(n=0,e=0,t=0)=>new he(n,e,t),N1=n=>{Jt("problem").textContent||(Jt("problem").textContent=`problem: ${n} \xB7 v${38}`)};window.addEventListener("error",n=>N1(n.message));window.addEventListener("unhandledrejection",n=>N1(n.reason&&n.reason.message||n.reason));async function LT(){let n=Jt("view"),e;try{e=new A0({canvas:n,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{Jt("loading").classList.add("no"),Jt("stats").textContent=`no 3D \xB7 v${38} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=bl,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new ra,i=new as(46,16/9,.5,700);Tt.uTex.value=sv(),Tt.uDent.value=rv(),Tt.uBend.value=xg;let s=async S=>{if(window.ASSETS){if(!window.ASSETS[S])throw new Error(S);return Uint8Array.from(atob(window.ASSETS[S].split(",")[1]),G=>G.charCodeAt(0)).buffer}for(let G=1;;G++){let $=new AbortController,we=0,Se=()=>{clearTimeout(we),we=setTimeout(()=>$.abort(),3e4)};try{Se();let ge=await fetch(X_(S),{signal:$.signal});if(!ge.ok)throw new Error(ge.status);let ht=ge.body.getReader(),nt=[];for(;;){let{done:it,value:Nt}=await ht.read();if(it)break;Se(),nt.push(Nt)}return await new Blob(nt).arrayBuffer()}catch(ge){if(G===3)throw new Error(`${S} didn't arrive (${ge.message})`)}finally{clearTimeout(we)}await new Promise(ge=>{setTimeout(ge,G*1e3)})}},r=async S=>Eh(await s(S)),o=async S=>{let G=URL.createObjectURL(new Blob([await s(S)],{type:"image/png"}));try{return await new th().loadAsync(G)}catch{throw new Error(`${S} can't be read`)}finally{URL.revokeObjectURL(G)}},[l,a,u,g,m,d,y,_,T]=await Promise.all([r("models.bin"),r("garden.bin"),r("jungle.bin"),r("farm.bin"),o("shadows.png"),o("shadows2.png"),o("shadows3.png"),o("shadows4.png"),o("shadows5.png")]),h={...l,...a,...u,...g},f={};for(let S of["coin","coinFar","puff","loon"])f[S]=Xt(h[S]);let v=Og(h);for(let S of Xl)f[S]=v.get(S);let b=[gv(t,h,m),Ev(t,h,y),Rv(t,h,_),Nv(t,h,T)],w=b[0];t.onBeforeRender=(S,G,$)=>{var we;return(we=w.focus)==null?void 0:we.call(w,$)},t.add(cv());let A=G_({scene:t,M:h,camera:i,world:{get ground(){return w.ground},get clouds(){return w.clouds},rainy:S=>w.rainy(S),foggy:S=>w.foggy(S),snowy:S=>{w.snowy&&w.snowy(S)}}}),M=Mt({lump:.45,freq:.36,round:!0}),p=Mt({lump:.4,freq:.7,round:!0}),E=new Pt;E.name="ute",t.add(E);let D=kv(v,h),R=Fv();R.set(_t.ute);let P=[["panels","front"],["tray","back"]].map((S,G)=>{let $=new Pt,we=new Pt;return we.add(new St(D[S[0]],R.mats[G]),new St(D[S[1]],M)),$.add(we),E.add($),{g:$,shell:we}}),F=P[1].shell,L=I0.map(([S,G,$],we)=>{let Se=new Pt,ge=new St(v.get("wheel"),p);return Se.position.set(S,G,$),Se.add(ge),P[we<2?0:1].g.add(Se),{hub:Se,w:ge,x:S,y:G,z:$,up:0}}),I={y:0,pitch:0,roll:0},O=(S,G,$)=>{let we=0;for(let Se of[-.24,0,.24,$])for(let ge of[-.11,.11])we=Cn(we,w.under.at(Se-G,S+ge-vn(Se-G))-(Yt(Se)===.24?.05:0));return we},V=[[-.8,-1.3],[.8,-1.3],[-.8,1.3],[.8,1.3]].map(([S,G])=>({x:S,y:0,z:G,up:0})),B=new Dn,K=new Dn,z=new ni,k=new he(0,1,0),q=S=>{if(E.matrixAutoUpdate=!S||!S.flat,E.matrixAutoUpdate)return;let{x:G,y:$,z:we}=E.position,Se=S.flat,ge=1.1,ht=Se*(zs(G+ge,we)-zs(G-ge,we))/(2*ge),nt=Se*(zs(G,we+ge)-zs(G,we-ge))/(2*ge);E.updateMatrix(),z.setFromUnitVectors(k,Ko.copy(k).lerp(S.lean,Se).normalize()),B.makeRotationFromQuaternion(z),E.matrix.setPosition(0,0,0).premultiply(B).premultiply(K.set(1,0,0,0,-ht,1,-nt,0,0,0,1,0,0,0,0,1)).setPosition(G,$,we),E.matrixWorldNeedsUpdate=!0},Q=(S,G,$,we,Se)=>{let ge=Be.wheels.length?Be.wheels:V,ht=Ps($),nt=en($),it=c.speed*.045*(Ps(c.spin)<0?-1:1);for(let mi of ge){let Iu=we*O(S+mi.x*ht+mi.z*nt,G-mi.x*nt+mi.z*ht,it);mi.up+=(Iu-mi.up)*Ls(Iu>mi.up?30:12,Se)}let Nt=0,Vn=0,ss=0,Ai=0,xs=0,an=0;for(let mi of ge)Nt+=mi.up/ge.length,Vn+=mi.z/ge.length,ss+=mi.x*mi.up,Ai+=mi.x*mi.x;for(let mi of ge)xs+=(mi.z-Vn)*mi.up,an+=(mi.z-Vn)**2;let hi=Ai?ss/Ai:0,Kr=xs/an,vo=Nt-Vn*Kr;if(I.y=vo,I.roll=.6*hi,I.pitch=-.6*Kr,Be.wheels.length)for(let mi of ge)mi.hub.position.y=mi.y+kn(mi.up-vo-.6*(hi*mi.x+Kr*mi.z),-.14,.14)},X=null,x=!1,oe={get:(S,G)=>(x&&X?X:v).get(S,G)},ue=zh(oe,p),{root:xe,chest:te,head:Ve,arms:je}=ue;xe.position.set(...Do),F.add(xe);let Je=[.74,.7,.72],zt=Mt({lump:.4,freq:.7,round:!0,tint:Je}),wt=zh(v,zt,{seated:!0}),mt=y_(v,h,[P[0].shell,F]),It=I_(v);E.add(It.root);let qe=T_({kit:v,M:h,ute:E,scene:t,fetchFile:s}),Le={id:"ute",c:Qa("ute"),halves:P,wheels:L,mate:Do,driver:[.44,.85,-.5],mateIn:F,driverIn:P[0].shell,coat:R,small:.82,dim:!0,front:2.8,back:2.8,perch:[0,1.42,-1.75],fleece:null},Ne={id:"dino",c:Qa("dino"),halves:[],wheels:[],mate:uf.mate,driver:uf.driver,mateIn:It.deck,driverIn:It.deck,coat:It.coat,small:1,dim:!1,front:3,back:3,perch:[0,3,1.6],fleece:null,head:It.head,seatFor:S=>S==="head"?It.head:It.deck,surface:S=>S==="head"?h.dinoHead:Ne.hide||=It.hide(h)};Ne.fleece=new St(gp(h,It.hide(h),{low:1.5,n:60,size:1.35,keep:[uf.mate,uf.driver,[0,2.7,.3,1]]}),p),Ne.fleece.frustumCulled=Ne.fleece.visible=!1,It.deck.add(Ne.fleece);let rt=S=>S==="dino"?Promise.resolve(Ne):S==="ute"?Promise.resolve(Le):qe.load(S),He=S=>S==="dino"?Ne:qe.made[S]||Le,Ee,Be=Le,ee=Do,H=!1,Xe=()=>c.mode==="title"?_t.toys:c.toys,ct=()=>{},$e=S=>{let G=(Qs.find($=>$.id===S)||Qs[0]).c;It.colour([1,3,5].map($=>parseInt((S==="rainbow"?"#f07db0":G).slice($,$+2),16)))},ie=(S=au(Be.id))=>{Be.coat.set(S),S===ac&&(S=_t.ute),R.set(S),$e(S===It.coat.id?S==="yellow"?"red":"yellow":S)},be=S=>{let G=S.c;ct(),Be.fleece&&(Be.fleece.visible=!1),Be=S,c.car=S.id,c.whole=S.c.cut===void 0,c.reach=[S.front+.6,S.back+.4],c.body=[S.front+(G.walks&&S!==Ne?1:G.nose||0),S.back,S.wide||1.25],c.perch=S.perch,mt.fit(S),H=S!==Le;let $=S.c,we=S.dim??$.dim;P.forEach(Se=>{Se.g.visible=!H}),It.root.visible=S===Ne;for(let Se in qe.made)qe.made[Se].root.visible=qe.made[Se]===S;S.shadow&&qe.dress(S),ie(),ee=S.mate,S.mateIn.add(xe),S.driverIn.add(wt.root),xe.position.set(...ee),wt.root.position.set(...S.driver),wt.root.scale.setScalar(S.small??$.small),zt.uniforms.uTint.value.set(...we?Je:[1,1,1]),wt.open=!we,wt.astride($.legs?$.legs:null),wt.look&&wt.wear(wt.look)},le=()=>c.place===3?ao:Ks,c={stage:"go",run:20,hat:null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},toys:[],mode:"title",s:20,o:0,vo:0,skid:0,drift:0,place:0,nose:0,tilt:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,grab:0,party:0,view:0,time:0,camYaw:Hs(20),puffT:0,face:.5,fly:null,f:1,turn:0,spin:0,look:0,from0:0,swing:1,tapped:-9,whirl:0,quake:0,high:0,brace:!1,five:0,bump:0,asked:0,roam:0,slew:0,bang:0,bangWay:1,squeal:0,facing:0,siren:0};be(Le);let N=S=>{if(S=S&&!!X,S!==x){x=S;for(let G of Xl)f[G]=oe.get(G);f.mine=q0(oe,_t.looks[0]),ue.wear(_t.looks[0]),Ee=void 0}},C=()=>{f.mine=q0(oe,_t.looks[0]),ue.wear(_t.looks[0]),wt.wear(_t.looks[1]),wt.arms.forEach((S,G)=>{let $=G?1:-1;S.quaternion.setFromUnitVectors(pr(0,-1,0),pr(-$*.06,-.16,-1).normalize())}),ie(),mt.show(Xe()),Ee=void 0};C();let j=(()=>{let S=new Ii(Ga.ute*2,Ga.ute*2,5,5);S.rotateX(-Ci/2);let G=S.attributes.uv;for(let we=0;we<G.count;we++)G.setXY(we,G.getX(we)/4,.75+G.getY(we)/4);let $=new St(S,si(m,.66));return $.position.y=.055,$.renderOrder=-3,$.material.depthTest=!1,$.frustumCulled=!1,t.add($),$})(),[fe,de,ve]=["ride","robot","baby"].map(S=>{let G=qa[S],$=new Ii(G*2,G*2,5,5),we=Object.keys(qa).indexOf(S),Se=$.attributes.uv;$.rotateX(-Ci/2);for(let ht=0;ht<Se.count;ht++)Se.setXY(ht,(we%4+Se.getX(ht))/4,(1-$r(we/4)+Se.getY(ht))/2);let ge=new St($,si(d,.66));return ge.position.y=.055,ge.renderOrder=-3,ge.material.depthTest=!1,ge.frustumCulled=!1,ge.visible=!1,t.add(ge),ge}),_e=new St(Xt(h.woolly),p);_e.visible=!1,_e.t=9,P[0].shell.add(_e),Le.fleece=_e;let se=new St(v.get("gift"),p);se.visible=!1,E.add(se);let Pe=l_(v,h,R,M,p),re={k:0,to:0,left:0,wind:1,rate:1,show:-1,clicks:0,spin:0,dash:0,quake:0,five:0,fiveT:0,face:0,wiggle:0,up:!1};E.add(Pe.root),c.bot=re,Object.defineProperty(c,"tall",{get:()=>Be===Ne||re.k>.5});let st=new St(v.get("key"),p);st.position.set(...fp),st.scale.setScalar(dp),st.visible=!1,F.add(st);let Z=new St(st.geometry,p);Z.visible=!1,Z.frustumCulled=!1,t.add(Z);let Oe=S=>{if(S!==re.up&&(re.up=S,Pe.root.visible=S,P.forEach(G=>{G.g.visible=!S}),(S?Pe.torso:F).add(xe),(S?Pe.torso:P[0].shell).add(wt.root),ee=S?Pe.seat:Do,xe.position.set(...ee),wt.root.position.set(.44,S?.32:.85,S?-.2:-.5),!S)){mt.show(Xe());for(let G of Xe())mt.pop(G)}};ct=()=>{re.k=re.to=re.dash=re.face=0,re.show=-1,Z.visible=!1,Oe(!1)};for(let S of[E])S.traverse(G=>{G.frustumCulled=!1});let ot=14,et=48,yt=56,dt=40,Lt=56,tt=(S,G,$)=>{let we=new Ji(S,G,$);return we.frustumCulled=!1,we.instanceMatrix.setUsage(Rl),t.add(we),we},jt=tt(f.coin,Mt({lump:.5,freq:.62,glow:.07}),et),Ke=tt(f.coinFar,jt.material,et),gt=Mt({lump:.4,freq:.4,round:!0}),on=["loon","loonFar"].flatMap(S=>[null,[150,104,214],[84,156,226]].map(G=>tt(v.get(S,G?{pink:G}:void 0),gt,6))),Ln=tt(f.puff,Mt({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),yt),Qt=tt(Xt(h.crumb),Mt({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12}),dt),ye=(()=>{let G=new Uint8Array(4096);for(let we=0;we<1024;we++){let Se=dc(we%32-15.5,$r(we/32)-15.5)/15.5;G[we*4]=255*kn(1-Se,0,1)**1.3*1,G[we*4+3]=255}let $=new vr(G,32,32);return $.magFilter=$.minFilter=Bi,$.needsUpdate=!0,$})(),Qe=new Ii(1,1);Qe.rotateX(-Ci/2);let Ue=tt(Qe,si(ye,.7),et);Ue.position.y=.07,Ue.renderOrder=-3,Ue.material.depthTest=!1;let at=tt(Xt(h.crumb),Mt({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),Lt),bt=[],Ut=[],Vt=[],Ot=[];for(let S=0;S<Lt;S++)Ot.push({t:9,life:1});for(let S=0;S<yt;S++)Ut.push({t:9,life:1});for(let S=0;S<dt;S++)Vt.push({t:9,life:1});c.hat=f.mine?"mine":null;let kt={x:0,y:0,seen:!1},Ft={l:0,r:0},_n=S=>Object.assign(S,{fly:-1,big:1,drop:1,pay:-1,dur:0,wait:0,by:0,gone:!!S.extra}),Ht=S=>c.s+S.run-c.run,fn=S=>(S.lane?Ll(S.run,S.lane):vn(Ht(S)))+S.o,En=S=>!S.lane||!xt.lane||S.lane===xt.lane,Rt=S=>(S.run-c.run)*c.f,ci=S=>!S.low&&(S.kind==="high"||S.kind==="loon");function Bn(){bt.length=0;for(let ge=0;ge<ot;ge++)bt.push(_n({extra:!0,i:ge,run:0,o:0,y:1.35}));if(c.mode==="title")return;let S=0,G=ee[1]+3.5,$=(ge,ht,nt,it)=>bt.push(_n({i:bt.length,run:ge,o:ht,y:nt,kind:it,lane:S})),we=(ge,ht=ge)=>!un.tight(ge,S)&&!un.tight(ht,S)&&!rc(c).some(nt=>ge<nt.at+13&&ht>nt.at-13)&&!(c.place===3?eu.filter(nt=>!nt.lane||nt.lane===S):cp).some(nt=>ge<nt.at+8&&ht>nt.at-8),Se=(ge,ht)=>un.coinAt(ge)||3.4*en(ht*.95)+.9*en(ht*2.3);for(let[ge,ht,nt]of c.place===3?[[0,34,208],[-1,214,1004],[1,214,1004],[0,1012,di-26]]:[[0,34,di-26]]){S=ge;for(let it=ht,Nt=0,Vn=0;it<nt;Nt++){if(!we(it)){it+=3,Nt--;continue}if(c.mode!=="collect"){if(Be.bucket&&Nt%4===2&&!un.busy(it,S)&&we(it,it+6)){let xs=.6*Se(it,Nt);[-.15,.15,-.15].forEach((an,hi)=>$(it+hi*2.2,xs,4.35+an,"high")),it+=4.4+15;continue}$(it,Se(it,Nt),1.35,"road"),it+=17;continue}let ss="ccaccl"[Vn%6],Ai=!un.busy(it,S)&&we(it,it+6);Vn++,ss==="a"&&Ai?([-.2,.15,-.2].forEach((xs,an)=>$(it+an*2.7,.25*(an-1),G+xs,"high")),it+=5.4+14):ss==="l"&&Ai?($(it,.3*en(Nt),G+1.15,"loon"),it+=15):($(it,(Nt%2?1:-1)*(3.3+2.9*Yt(en(Nt*1.7))),1.9+1.7*Yt(en(Nt*2.9+1)),"side"),it+=13)}}Fe.on&&Vi(0)}function Vi(S){for(let[G,$,we]of c.place===3?[[0,30,200],[-1,262,940],[1,262,940],[0,1036,di-30]]:[[0,30,di-30]])for(let Se=$,ge=0;Se<we;Se+=15,ge++){if(Se<S||un.tight(Se,G)||un.coinAt(Se)||rc(c).some(Nt=>Yt(Se-Nt.at)<13)||(c.place===3?eu.filter(Nt=>!Nt.lane||Nt.lane===G):cp).some(Nt=>Yt(Se-Nt.at)<10)||Yt(Se-le())<8||c.place===3&&Yt(Se-ma)<14)continue;let ht=ge%2?1:-1,nt=4.5+1.3*Yt(en(ge*1.9)),it=(Nt,Vn,ss,Ai)=>bt.push(_n({i:bt.length,run:Nt,o:Vn,y:ss,kind:Ai,lane:G,baby:!0,low:Ai==="loon"}));ge%3===1?it(Se,ht*nt,3,"loon"):ge%3===2?(it(Se,ht*(nt-.4),1.15,"road"),it(Se+2.4,ht*nt,1.15,"road")):it(Se,ht*nt,1.15,"road")}}let Ti=Mi()<.5?1:-1;function pi(S){let G=c.place===3;if(xt.on=G&&c.mode!=="title",xt.shift=c.run-c.s,Tt.uHills.value.set(G?xt.on?2:1:0,xt.shift),!xt.on){xt.m=xt.lane=0;return}let $=qn(c.run),we=xt.m*$+c.o,Se=c.mode!=="collect";if(c.run<L0-14)xt.lane=0;else if(c.run>=L0&&c.run<1020&&(!xt.lane||Se&&c.run<L0+10&&we*xt.lane<-.5)){let ht=xt.lane;xt.lane=Se&&Yt(we)>.6?Math.sign(we):ht||c.plan.lane,ht||(Ti=-xt.lane)}let ge=xt.m+kn(xt.lane-xt.m,-S/.6,S/.6);c.o-=(ge-xt.m)*$,Fe.o-=(ge-xt.m)*qn(Fe.run),xt.m=ge}function U(S){c.place=S,oo(S),w=b[S],b.forEach($=>{$.root.visible=$===w}),A.go(S),Tt.uDusk.value.set(...Bs[S].dusk||q_),Ln.material.uniforms.uTint.value.set(...Bs[S].dust);for(let $ of[j,fe,de,ve,Ue])$.material.depthTest=S===3;let G=document.documentElement.classList;b.forEach(($,we)=>G.toggle("in"+we,we===S))}function ce(S,G=!1){let{hat:$,lost:we}=c,Se=G&&c.place<b.length-1;G&&(_t.place=Se?c.place+1:0,_t.found=Cn(_t.found,_t.place),Fo()),U(_t.place),c.paused=!1,c.mode=S,c.stage="go",document.body.className=S;let ge=S!=="title",ht=He(_t.car);ht!==Be&&be(ht),ct(),Object.assign(ri,{t:0,k:0,cool:0,auto:0,due:0}),re.wind=1,re.dash=re.quake=re.think=0,c.gift&&(c.gift=null,se.visible=!1),Jt("prize").className="",Jt("counter").classList.remove("full"),Ds(),Se||(c.toys=[..._t.toys]),mt.show(Xe()),Object.assign(c,{s:ge?0:20,run:ge?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,nose:0,tilt:0,f:1,turn:0,spin:0,look:0,tapped:-9,whirl:0,quake:0,bump:0,asked:0,roam:0,slew:0,bang:0,squeal:0,siren:6,brace:!1,chestT:0,target:null,hat:f.mine?"mine":null,lost:!1,view:ge?1:0,speed:ge?2:8,tally:{},plan:{hat:Mi()<.6?0:1,cut:Mi()<.4?0:1,bee:$r(Mi()*3),grub:$r(Mi()*3),lane:Ti},fly:null}),Se&&Object.assign(c,{hat:$,lost:we}),G&&(Object.assign(c,{y:10.5,vy:-1,party:1.6}),Zg()),xt.m=xt.lane=0,pi(0),c.camYaw=Hs(c.s),ge&&c.next?A.force(c.next):A.plan(ge),A.S.snow&&Ln.material.uniforms.uTint.value.set(.86,.9,.98),ge&&(c.next=null,ki());for(let nt of[Ut,Vt,Ot])for(let it of nt)it.t=9;un&&un.fresh(),Ye.price(0),Te.t=-1,Te.long=Wt,ge||(Fe.player=!1,Jr=!1),Fe.fresh(S==="both"||(ge?Jr:We.on),G),Ce(Se?c.count:0,!0),Bn(),Zo.fresh(),kt.x=0,kt.seen=!1,kt.steer=At!=="pad",vt=null,E.visible=!0}let Ie=(S,G,$)=>{S.style.transform=`translateY(${(100-96*Si(1,G/$)**.9).toFixed(1)}%)`},Ae=S=>{_t.coins=kn(_t.coins+S,0,Yl),Fo(),Ie(Jt("heap2"),_t.coins,Yl)},Ce=(S,G)=>{c.count=S,c.gift&&c.gift.t<1.3&&(S=Bh),uc(Jt("count"),S),Ie(Jt("heap"),S,Bh);let $=Jt("counter");$.classList.remove("bump"),$.offsetWidth,S&&!G&&$.classList.add("bump")},Ye={under(S,G){let $=c.s+S-c.run;return w.under.at($,G-vn($))},travel(){vi(()=>ce(c.mode,!0),!0)},mateHead(S,G){Ve.updateWorldMatrix(!0,!1),S.set(0,G?0:.3,0).applyMatrix4(Ve.matrixWorld)},leap(S){Te.t=0,Te.got=!0,Te.kind=0,Te.long=kn(S+Wt/2,Wt,1.9),jl(),Ye.count("jump")},hang(S){Te.t>=0&&(Te.long=Cn(Te.long,Te.t+S+Wt/2))},bump(){c.bump=14,c.speed=0,c.vy=3.4,c.y=Cn(c.y,.01),c.nose=.1,c.shock=.9,_s()},slow(S,G){c.slowV=S,c.slowT=G},shove(S,G){c.o+=S,c.vo=kn(c.vo+G,-11,11)},knock(S,G){let $=Cn(0,un.edge(Math.sign(S))-Yt(c.o)*(c.o*S>0?1:-1));c.vo=kn(S,-$*3,$*3),c.speed*=G},spinOut(S){c.bang=1.25,c.bangWay=S,c.shock=.9,Ye.slow(Cn(6.5,c.speed*.75),.4)},hop(S){c.vy=S,c.y=Cn(c.y,.01)},party(S){c.party=S},count(S){c.tally[S]=(c.tally[S]||0)+1},price(S){Jt("price").style.display=S?"":"none",uc(Jt("cost"),S)},spill(){let S=Si(5,c.count);if(!S){zo();return}let G=0;Ye.mateHead(Ko);for(let $ of Dt(S))Object.assign(_n($),{gone:!1,run:c.run+14+G*5,o:kn(c.o*.5+(G%2?1:-1)*(.6+Mi()*2.4),-4,4),y:1.35,drop:0,wait:G*.05,from:Ko.clone()}),G++;Ce(c.count-G),Ae(-G),zo(),Gg(G)},pay(S,G){let $=0;Ye.mateHead(Ko);for(let we of Dt(S))Object.assign(_n(we),{gone:!1,pay:0,wait:$*.11,from:Ko.clone(),to:G.clone()}),$++;Ce(Cn(0,c.count-S)),Ae(-S)},treat(S,G,$=0){let we=0;for(let Se of Dt(G))Object.assign(_n(Se),{by:$,gone:!1,run:c.run,fly:0,dur:.45+we*.16,from:pr(S.x+(we-(G-1)/2)*($?.8:.5),S.y+.3*(we%2),S.z)}),$&&Fe.bite(Se,Se.from,.6,Cp.set(0,-c.camYaw,0)),we++},puffs(S,G){for(let $ of Ut){if(!G)break;if($.t<$.life)continue;G--;let we=Mi()*6.283;Object.assign($,{t:0,life:.7+Mi()*.4,x:S.x+Ps(we)*.4,y:.25,z:S.z+en(we)*.4,vx:Ps(we)*3,vy:.8+Mi(),vz:en(we)*3,size:.45+Mi()*.4,r:Mi()*6})}},drops(S,G,$,we){for(let Se of Ot){if(!G)break;if(Se.t<Se.life)continue;G--;let ge=Mi()*6.283,ht=.4+Mi()*.6;Object.assign(Se,{t:0,life:we?.45:.8,x:S.x,y:S.y,z:S.z,vx:Ps(ge)*$*ht,vz:en(ge)*$*ht,vy:(we?1.6:3)+Mi()*$,size:(we?.1:.16)+Mi()*.14})}},wool(S){_e.t=S?0:9,Be.fleece&&(Be.fleece.visible=S)},woolly:()=>!!Be.fleece&&Be.fleece.visible,sky:()=>A.S,mills:S=>{w.windy&&w.windy(S)},reveal(){return re.show=0,_t.robot||(_t.robot=1,Fo()),H?4.4:i2},fold(){re.show=-1,re.face=0,Cu=0,c.party=0,Z.visible=!1,re.up&&xf(.45)},five(S){re.five=S,re.fiveT=1.1,jh()},burst:(...S)=>ft(...S),hand:S=>S.copy(Ca),ended(){let S=Jt("won");S.innerHTML="",c.toys.forEach(G=>{let $=Tr.findIndex(Se=>Se.id===G),we=document.createElement("i");we.style.backgroundPosition=`${$%7*100/6}% ${$r($/7)*100}%`,S.appendChild(we)}),Jt("end").classList.toggle("loot",c.toys.length>0)}},Ct=.5,Fe=N_(v,{G:c,ute:E,scene:t,shade:ve,camera:i,coins:bt,coinX:fn,coinS:Ht,ours:En,ahead:Rt,roadX:vn,roadSlope:Hs,gap:qn,fork:xt,act:Ye,sound:ba,level:()=>un,rivers:rc,FOLLOW:Ct,END:di});Fe.light(Pn);let Dt=S=>{let G=bt.filter($=>$.extra&&$.fly<0&&$.pay<0&&$.drop>=1);return[...G.filter($=>$.gone),...G.filter($=>!$.gone&&Rt($)<-14)].slice(0,S)};function W(S,G,$=0){if(S.gone||S.fly>=0||S.drop<1)return;let we=Ht(S);if(ci(S)&&Ye.count("high"),S.kind==="loon"){S.gone=!0,xn.set(fn(S),S.y,-we),ft(xn,16,5,$?Fe.out:null),fu(),Ye.treat(xn.setY(S.y-($?.4:1.2)),2,$),Ye.count("pop"),$&&(Fe.happy=.8);return}if(S.fly=0,S.dur=$?.24:0,S.from=pr(fn(S),S.y,-we),S.by=$,$){Ye.count("baby");return}c.grab=.45,c.target=S,G||ya()}function pe(){let S=Tr.map(ge=>ge.id),G=S.filter(ge=>!c.toys.includes(ge)),$=G.filter(ge=>!_t.won.includes(ge)),we=$.length&&Mi()<.6?$:G.length?G:S,Se=we[$r(Mi()*we.length)];_t.won.includes(Se)||_t.won.push(Se),c.toys.includes(Se)||c.toys.push(Se),c.gift={id:Se,t:0},Ce(Cn(0,c.count-Bh),!0),Fo(),$g(),Jt("counter").classList.add("full")}function De(S,G){let $=c.gift;if(!$)return;let we=$.t;$.t+=S;let Se=$.t,ge=ee[1]+2.65,ht=nt=>we<nt&&Se>=nt;if(ht(1.3)&&(Jt("counter").classList.remove("full"),Ce(c.count,!0),Ye.party(3.2)),se.visible=Se>1&&Se<2.5,se.visible){let nt=Si(1,(Se-1)/.45),it=Cn(0,Se-1.45),Nt=.22*pc(-it*6)*Ps(it*24)*(Se>1.45?1:0),Vn=Se>2.25?1+(Se-2.25)*1.6:1;se.position.set(0,Jn(ge+7,ge,nt*nt),.6),se.scale.set(Vn*(1+Nt*.6),Vn*(1-Nt),Vn*(1+Nt*.6)),se.rotation.set(0,.5,Se>1.6?.13*en((Se-1.6)*34)*Si(1,(Se-1.6)*2):0)}if(ht(1.45)&&fs(),ht(2.5)){se.getWorldPosition(Ko),Ye.burst(Ko.clone(),40,8),Jh(),Oo(),mt.show(Xe()),mt.pop($.id);let nt=Tr.findIndex(it=>it.id===$.id);Jt("prize").firstElementChild.style.backgroundPosition=`${nt%7*100/6}% ${$r(nt/7)*100}%`,Jt("prize").className="on"}ht(2.7)&&(_s(),$.id==="rockets"&&(ri.due=9)),Se>5.4&&(Jt("prize").className="",c.gift=null)}function Re(S,G){Ce(c.count+1),Ae(1),lu(c.count-1),S.gone=!0;let $=S.by?Fe.out:null;ft(G,7,3,$),c.count>=Bh&&!c.gift?pe():c.count%10===0&&(c.party=2.2,Oo(),ft(G,26,6,$))}function ft(S,G,$,we){for(let Se of Vt){if(!G)break;if(Se.t<Se.life)continue;G--;let ge=Mi()*6.283,ht=Mi();if(Se.t=0,Se.life=.6+Mi()*.5,Se.x=S.x,Se.y=S.y,Se.z=S.z,Se.vx=Ps(ge)*$*ht,Se.vz=en(ge)*$*ht,we){let nt=Se.vx*we.x+Se.vz*we.z;nt<.5&&(Se.vx+=we.x*(.5-2*nt),Se.vz+=we.z*(.5-2*nt))}Se.vz-=c.speed*c.f*(we?1:.8),Se.vy=2+Mi()*$,Se.size=(.12+Mi()*.14)*(we?.7:1)}}let lt=()=>{let S=null,G=1,$=pr(),we=i.aspect;for(let Se of bt){if(Se.gone||Se.fly>=0||Se.drop<1||!En(Se))continue;let ge=Rt(Se),ht=Ht(Se),nt=fn(Se);if(ge>(A.S.mist?40:62)||ge<-9||($.set(nt,Se.y+Zc(nt,-ht,i.position),-ht).project(i),$.z>1||Yt($.x)>1.1))continue;let it=dc(i.position.x-nt,i.position.z+ht),Nt=.6/(it*.4245),Vn=dc(($.x-kt.x)*we,$.y-kt.y)/Cn(.17,Nt*1.7);Vn<G&&(G=Vn,S=Se)}return S},vt=null,At="remote",ze={t:0,sum:0},Me=(S,G)=>{if(Ap())return;let $=S.clientX/innerWidth*2-1,we=1-S.clientY/innerHeight*2;if(G!==!0&&We.on&&kt.steer===!1&&(c.mode==="drive"||c.mode==="both")&&!xi.S.on){let Se=performance.now(),ge=Math.hypot($-kt.x,we-kt.y);if(Se-ze.t>500?ze.sum=0:ze.sum+=ge,ze.t=Se,kt.x=$,kt.y=we,$t()||c.stage!=="go"){At="remote",kt.seen=!0;return}if(ze.sum<1.8||We.t-We.drove<2.5)return}At="remote",kt.x=$,kt.y=we,kt.seen=kt.steer=!0,Ft.l=Ft.r=0},Zt=window.PointerEvent?"pointer":"mouse";addEventListener(Zt+"move",Me,{passive:!0}),addEventListener(Zt+"down",S=>{Me(S,!0),Gr(),!(xi.S.on||c.paused||Ap())&&(S.target.closest&&S.target.closest("button")||un.press(!0)||ui("pointer"))});let Te={t:-1,kind:3,land:9,got:!1},Wt=.9,ln=1.55;function ui(S){if(!(c.mode==="title"||c.stage!=="go"||c.paused||xi.S.on||c.tapBy!==S&&c.time-c.tapped<.3)){if(c.tapped=c.time,c.tapBy=S,_t.robot&&!H&&(c.mode!=="collect"||S==="driver")){if(W1()||S==="driver")return}else if((c.mode!=="collect"||S==="driver")&&(Ru(),c.fun>0||(c.fun=1.6,rp(Be.c.voice)?c.siren=c.siren>0?0:12:op(Be.c.voice)),S==="driver"))return;if(c.mode==="both"&&!Fe.player&&Fe.press++,un.feed(Ca)){c.grab=.35,c.target=null;return}if(S==="pointer"&&c.mode==="collect"){let G=lt();if(G&&!ci(G)){W(G);return}}Te.t<0&&(Te.t=0,Te.got=!1,Te.long=Wt,Te.kind=(Te.kind+1)%4,jl(),Ye.count("jump"))}}let Hn=1.5,ti=()=>bt.some(S=>!S.gone&&En(S)&&S.fly<0&&Rt(S)<-5&&Rt(S)>-170),qt=()=>c.mode!=="title"&&c.stage==="go"&&!c.paused&&!(c.turn>0)&&c.y<.2&&c.run<di-58&&!un.cutting&&!un.tied&&(c.f<0||c.run>14),dn=()=>{c.turn>0||(c.asked=1.6,Fn())},Fn=()=>{if(qt()){let S=c.f>0;c.asked=0,sn(),c.roam=S&&!ti()?7:0}};function sn(){qt()&&(c.turn=Hn,c.from0=c.spin,c.swing=c.o*c.f>0?1:-1,kt.steer=!1,kt.x=0,jg(),Ye.count("turn"))}Jt("bot").onclick=()=>{ui("driver"),Jt("bot").blur()},Jt("turn").onclick=()=>{dn(),Jt("turn").blur()};let In="",ki=()=>{Jt("about").textContent=c.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",wind:"windy",snow:"snow"}[c.next]}`:In};Jt("corner").onclick=()=>{if(c.mode!=="title"||ps)return;let S=[null,"fog","rain","storm",...c.place===3?["wind","snow"]:[]];c.next=S[(S.indexOf(c.next||null)+1)%S.length],Gr(),qr(),ki()};let Ds=()=>{let S=c.mode!=="title"&&We.on;Jt("tip").className=S?"on":"",c.tip=S?8:0},ps=!1,vi=(S,G)=>{ps||(ps=!0,G||(Gr(),qr(),S!=="title"&&go()),Jt("wipe").className="on",setTimeout(()=>{typeof S=="function"?S():ce(S),setTimeout(()=>{Jt("wipe").className="",ps=!1},90)},230))},go=()=>{try{if(!document.fullscreenElement){let S=document.documentElement.requestFullscreen();S&&S.catch(()=>{})}}catch{}};Jt("drive").onclick=()=>vi("drive"),Jt("collect").onclick=()=>vi("collect"),Jt("both").onclick=()=>vi("both"),Jt("build").onclick=Jt("me").onclick=()=>vi(()=>xi.open(c.mode==="drive"?1:0)),Jt("home").onclick=()=>vi("title"),Jt("again").onclick=()=>{un.choosing?vi(c.mode):un.poke()},Jt("next").onclick=()=>{if(!un.choosing||ps){un.poke();return}qr(),un.dive(),Jt("next").blur()},b.forEach((S,G)=>{Jt("to"+G).onclick=()=>{G===c.place?(Gr(),_s(),c.party=1.2):vi(()=>{_t.place=G,_t.found=Cn(_t.found,G),Fo(),ce("title")})}}),Jt("pads").onclick=()=>{Gr(),qr(),setTimeout(()=>{location.href=`pads.html?v=${38}`},150)};let Gi={on:!1},xo=S=>`${S%7*100/6}% ${$r(S/7)*100/3}%, center`,Y=uo.map((S,G)=>{let $=document.createElement("button"),we=document.createElement("i");return $.className="tile",$.setAttribute("aria-label",S.name),we.style.backgroundPosition=xo(G),$.appendChild(we),$.onclick=()=>Ge(S.id,$),Jt("garage").insertBefore($,Jt("shut")),$}),me=()=>{Y.forEach((S,G)=>S.classList.toggle("on",uo[G].id===_t.car)),ut(Jt("cars").lastElementChild,_t.car)},J=U_(e),ke=new Map,ae=(S,G,$)=>{let we=S.coat.id,Se=[xe,wt.root,se,_e,S.fleece,Pe.root,...Object.values(mt.all).map(ht=>ht.seat)].filter(Boolean);if(S.move)S.move(.5,1,{speed:0,steer:0,lean:0,up:0,look:null,dive:0,fun:0});else if(S===Ne)for(let ht=0;ht<60;ht++)It.step(.05,1,{speed:0,steer:0,up:0,look:null});let ge=J({things:S===Le?P.map(ht=>ht.g):S===Ne?[It.root]:[S.root],hide:Se,list:G,turn:$,set:ht=>S.coat.set(ht)});return S.coat.set(we),ge};function ut(S,G=_t.car,$=au(G)){let we=Cn(0,uo.findIndex(nt=>nt.id===G)),Se=G+$,ge=nt=>{let it=S.firstChild;it||(it=document.createElement("canvas"),[it.width,it.height]=[nt.width,nt.height],S.appendChild(it));let Nt=it.getContext("2d");Nt.clearRect(0,0,nt.width,nt.height),Nt.drawImage(nt,0,0),S.classList.add("snapped")};if(S.style.backgroundPosition=xo(we),S.dataset.of=Se,S.classList.remove("snapped"),$===ac||G==="ute"&&$==="teal")return;let ht=He(G);if(ke.has(Se))return ge(ke.get(Se));ht.id===G&&ae(ht,[$],-.86).then(([nt])=>{ke.set(Se,nt),S.dataset.of===Se&&ge(nt)},()=>{})}let pt=S=>{Gi.on=S,document.body.classList.toggle("garage",S),document.activeElement&&document.activeElement.blur(),S&&(tn(),me(),Gi.all?uo.forEach((G,$)=>{He(G.id).id===G.id&&ut(Y[$].firstChild,G.id)}):Gi.all=uo.reduce((G,$,we)=>G.then(()=>rt($.id)).then(()=>{ut(Y[we].firstChild,$.id)}).catch(()=>{}),Promise.resolve()))};async function Ge(S,G){if(!(ps||Gi.wait)){Gi.wait=!0,Gr(),qr(),op(Qa(S).voice),G.classList.remove("picked"),G.offsetWidth,G.classList.add("picked"),Y.forEach($=>$.classList.toggle("on",$===G));try{await Promise.all([rt(S),new Promise($=>{setTimeout($,750)})]),_t.car=S,Fo(),vi(()=>{pt(!1),ce("title"),Gi.fresh=!0,xi.open(2)},!0)}catch{fs(),me()}Gi.wait=!1}}Jt("cars").onclick=()=>{Gr(),f1(),vi(()=>pt(!0),!0)},Jt("shut").onclick=()=>vi(()=>pt(!1)),me();let cn={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},$t=()=>xi.S.on||c.paused||c.mode==="title"||c.stage==="end",tn=()=>{sp(null,0),Xh(0),Y0(!1,0),cu(0),hu(0),du(0)},bn=S=>{S===!!c.paused||S&&(ps||xi.S.on||c.mode==="title"||c.stage==="end")||(c.paused=S,document.body.classList.toggle("paused",S),S?(tn(),Ft.l=Ft.r=0):(kt.seen=!1,kt.steer=At!=="pad",document.activeElement&&document.activeElement.blur()),qr())};Jt("onward").onclick=()=>bn(!1),Jt("home3").onclick=()=>vi("title"),Jt("halt").onclick=()=>bn(!0),Jt("me3").onclick=Jt("me").onclick,addEventListener("keydown",S=>{if(Ap()){S.preventDefault();return}let G=cn[S.key];if(S.key==="Enter"&&!$t()&&!(document.activeElement&&document.activeElement.closest("button"))&&!S.repeat){S.preventDefault(),un.press(!1)||ui("key");return}if(G){if(G[1]>0&&!$t()&&!S.repeat&&!(We.on&&Yt(We.y)>.3)&&dn(),S.preventDefault(),$t()){At="pad",S.repeat||wn(...G);return}!G[0]||We.on&&performance.now()-We.at<1500||(Ft.t=performance.now(),G[0]<0?Ft.l=1:Ft.r=1,S.repeat||un.pick(G[0]))}});function wn(S,G){let $=document.activeElement,we=[...document.querySelectorAll("button")].filter(Nt=>Nt.offsetWidth&&getComputedStyle(Nt).visibility!=="hidden"),Se=Nt=>{let Vn=Nt.getBoundingClientRect();return[Vn.left+Vn.width/2,Vn.top+Vn.height/2]};if(!we.includes($)){(Gi.on?Y.find(Vn=>Vn.classList.contains("on")):xi.S.on?Jt("shelf").querySelector(".on")||Jt("shelf").firstChild:c.paused?Jt("onward"):c.stage==="end"?Jt("next"):S>0?Jt("collect"):Jt("drive")).focus({focusVisible:!0});return}let[ge,ht]=Se($),nt=null,it=1e9;for(let Nt of we){if(Nt===$)continue;let[Vn,ss]=Se(Nt),Ai=(Vn-ge)*S+(ss-ht)*G,xs=Yt((Vn-ge)*G)+Yt((ss-ht)*S);if(Ai<8||xs>Ai*2.2)continue;let an=Ai*(xs<(S?$.offsetHeight:$.offsetWidth)*.4?.4:1)+xs*1.8;an<it&&(it=an,nt=Nt)}nt&&(nt.focus({focusVisible:!0}),ya())}let We={x:0,y:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0,lead:null,gone:0,t:0,last:0,kid:0,used:-99,hold:0,told:!1,boss:null,lost:0,drove:-99,two:!1,at:-1e9,pull:0},yn=()=>{let S=document.activeElement&&document.activeElement.closest("button");return S&&S.offsetWidth&&getComputedStyle(S).visibility!=="hidden"?S:null},Nn=!1,Un=()=>{let S=At==="pad"&&$t();if(S!==Nn&&(Nn=S,document.documentElement.classList.toggle("steer",S)),S&&!ps&&!yn()){let G=Gi.on?Y.find($=>$.classList.contains("on")):xi.S.on?Jt("shelf").querySelector(".on")||Jt("shelf").firstChild:c.paused?Jt("onward"):c.stage==="end"?Jt("next"):Jt("drive");G&&G.focus({focusVisible:!0})}},pn=new Map,Gn=(S,G)=>G==null?void 0:S.find($=>$.i===G);function is(S,G){let $=S.n.mid||(S.n.mid={v:[0,0],at:[0,0],t:[0,0]});["x","y"].forEach((we,Se)=>{let ge=S[we];Yt(ge)>.3||Yt(ge-$.at[Se])>.03?($.at[Se]=ge,$.t[Se]=0):($.t[Se]+=G)>1.6&&($.v[Se]+=($.at[Se]-$.v[Se])*Ls(3,G));let ht=$.v[Se];Yt(ge)<1&&(S[we]=kn((ge-ht)/(1-ht*Math.sign(ge-ht)),-1,1))})}function ms(S,G){let $=We.t;for(let ge of pn.keys())Gn(S,ge)||pn.delete(ge);let we=(ge,ht)=>{let nt=pn.get(ht.i);nt.ghost=!0,nt.was=ht.i===We.lead?"lead":ht.i===Fe.pad?"pal":"",nt.was==="lead"?(We.lead=ge.i,We.used=$,Fe.pad===ge.i&&(Fe.pad=null)):nt.was&&(Fe.pad=ge.i),We.lost++};for(let ge of S){let ht=0;for(let it of ge.q.axes)ht=ht*1.37+it;for(let it of ge.q.buttons)ht=ht*1.37+it.value+(it.pressed?1:0);let nt=pn.get(ge.i);nt||pn.set(ge.i,nt={born:$,at:$,sum:ht,ghost:!1,was:"",push:ge.push}),ge.n=nt,ge.held=ge.push||ge.back||Yt(ge.x)>.5||Yt(ge.y)>.5,ge.fresh=ge.push&&!nt.push,nt.push=ge.push,ht!==nt.sum&&(nt.sum=ht,nt.at=$,nt.ghost&&ge.held&&(nt.ghost=!1,nt.was==="lead"?(Fe.pad===null&&(Fe.pad=We.lead),We.lead=ge.i):nt.was==="pal"&&(Fe.pad=ge.i)))}let Se=S.filter(ge=>!ge.n.ghost);Fe.pad===null||Gn(Se,Fe.pad)?We.kid=$:$-We.kid>10&&(Fe.pad=null),G&&!Gn(Se,We.lead)&&!Gn(Se,Fe.pad)&&We.lead!==null&&We.gone>1&&(We.lead=Fe.pad=null,Fe.player=!1);for(let ge of Se){if(!ge.held||ge.n.ghost)continue;for(let Nt of Se)Nt!==ge&&!Nt.n.ghost&&Nt.held&&Nt.n.at<ge.n.born&&we(ge,Nt);if(!G||We.lead===null||ge.i===We.lead||ge.i===Fe.pad)continue;let ht=Gn(Se,We.lead),nt=Gn(Se,Fe.pad),it=Nt=>Nt&&!Nt.n.ghost&&Nt.n.at<ge.n.born&&Nt.n.at>ge.n.born-25;ht?Fe.pad!==null&&!nt?Fe.pad=ge.i:(it(ht)||it(nt))&&($-ge.n.born<1.2?ge.n.soon=!0:we(ge,it(ht)?ht:nt)):(Fe.pad!==null||!ge.n.born)&&(We.lead=ge.i,We.used=$)}for(let ge of Se)ge.n.soon&&($-ge.n.born>1.2||ge.i===We.lead||ge.i===Fe.pad)&&(ge.n.soon=!1);return Se.filter(ge=>!ge.n.ghost)}function yo(S){if(We.t+=S,Un(),(We.wait-=S)>0)return;let G=[],$=c.mode!=="title"&&!xi.S.on,we=We.t-We.last;We.last=We.t;let Se=0,ge=0,ht=!1,nt=!1;try{for(let an of navigator.getGamepads?navigator.getGamepads():[])if(an&&an.connected&&an.axes.length>1&&an.buttons.length){let hi=mi=>!!(an.buttons[mi]&&an.buttons[mi].pressed),Kr=(hi(15)?1:0)-(hi(14)?1:0)||an.axes[0],vo=(hi(13)?1:0)-(hi(12)?1:0)||an.axes[1];G.push({q:an,i:an.index,x:Kr,y:vo,push:hi(0)||hi(1)||hi(2)||hi(3),back:hi(8)||hi(9)||hi(16)||hi(17)||hi(4)&&hi(5),menu:hi(8)||hi(9)||hi(16)||hi(17)})}G=ms(G,$);for(let an of G)is(an,we)}catch{G=[]}!!G.length!==We.on&&(We.on=!!G.length,document.documentElement.classList.toggle("pad",We.on),Ds(),c.mode==="title"&&Fe.fresh(We.on)),G.length>1!==We.two&&(We.two=G.length>1,document.documentElement.classList.toggle("duo",We.two)),We.lead!==null&&!Gn(G,We.lead)?(c.paused||(We.gone+=we),We.gone>1&&$&&!We.told&&We.t-We.used<25&&(bn(!0),c.paused&&(We.told=!0,We.lost++,At="pad")),We.gone>15&&(We.lead=Fe.pad=null,Fe.player=!1)):(We.gone=0,We.told=!1);for(let an of G){let hi=an.push||Yt(an.x)>.5||Yt(an.y)>.5;hi&&(We.at=performance.now()),($?We.lead===null&&($t()?an.push:hi)&&an.i!==Fe.pad:an.fresh)&&(We.lead=an.i),hi&&an.i===We.lead&&(We.used=We.t)}$t()||(We.boss=null);let it=null,Nt=Gn(G,We.lead);for(let an of G){if($&&We.lead!==null&&an.i!==We.lead&&!($t()&&(!Nt||an.i===We.boss))){if(an.n.soon){nt=nt||an.menu;continue}(!it||an.i===Fe.pad)&&(it=an);continue}Yt(an.x)>Yt(Se)&&(Se=an.x),Yt(an.y)>Yt(ge)&&(ge=an.y),ht=ht||an.push,nt=nt||an.back}We.rx=We.ry=0;for(let an of G)if(an!==it&&an.q.mapping==="standard"){let[,,hi=0,Kr=0]=an.q.axes;Yt(hi)>Yt(We.rx)&&(We.rx=hi),Yt(Kr)>Yt(We.ry)&&(We.ry=Kr)}if(it&&it.menu&&!$t()?(We.hold+=we)>.8&&(bn(!0),c.paused&&(We.boss=it.i,We.back=nt=!0,At="pad")):We.hold=0,Y_(it),!G.length){We.wait=.5,We.x=We.y=0;return}We.y=ge;let Vn=At==="pad";(ht||nt||Yt(Se)>.5||Yt(ge)>.5)&&(At="pad"),We.x=Yt(Se)<.18?0:(Se-.18*Math.sign(Se))/.82,We.x&&(We.drove=We.t);let ss=Yt(ge)>Yt(Se)&&Yt(ge)>.6?Math.sign(ge):0,Ai=ss?0:Se>.6?1:Se<-.6?-1:0,xs=(Ai||ss)&&(Ai!==We.side||ss!==We.tilt);if(xs?We.again=.45:(Ai||ss)&&$t()&&(We.again-=S)<=0&&(We.again=.17,xs=!0),xs&&($t()?Vn&&yn()&&wn(Ai,ss):Ai&&c.stage!=="go"&&un.pick(Ai)),We.side=Ai,We.tilt=ss,ge>.5&&ge>Yt(Se)*.85&&!$t()){let an=We.pull;We.pull+=S,an<.13&&We.pull>=.13&&dn()}else ge<.35&&(We.pull=0);if(ht&&!We.down)if(Gr(),$t()){let an=yn();an&&Nn&&an.click()}else un.press(!1)||ui("pad");We.down=ht,nt&&!We.back&&(Gi.on?Jt("shut").click():xi.S.on?Jt("done").click():c.stage==="end"?vi("title"):bn(!c.paused)),We.back=nt,Un()}let Yo=5,$o=4,Jr=!1,Jo=0;function Y_(S){if(!S){Fe.x=Fe.y=0,Fe.wing=Fe.spring=!1,Jo=0;return}let[G,$]=[0,1].map(ht=>{let nt=ht?S.y:S.x,it=S.q.axes[ht+2]||0,Nt=Yt(it)>Yt(nt)?it:nt;return Yt(Nt)<.18?0:kn(Nt*1.15,-1,1)}),we=0,Se=0;if(S.q.buttons.forEach((ht,nt)=>{nt>11&&nt<16||ht&&(ht.pressed||ht.value>.4)&&(we|=1<<nt,!(Jo&1<<nt)&&(nt!==Yo&&nt!==$o||Fe.h<.05&&!Fe.hops||Fe.swim>.5)&&(Se=1))}),Jo=we,c.paused||ps){Fe.x=Fe.y=0,Fe.wing=Fe.spring=!1;return}if(Fe.wing=!!(we&1<<Yo),Fe.spring=!!(we&1<<$o),Fe.x=G,Fe.y=$,!Se&&!Fe.wing&&!Fe.spring&&Yt(G)<.5&&Yt($)<.5)return;Gr(),Fe.pad=S.i;let ge=Fe.on;!ge&&c.stage!=="go"||(Fe.player=!0,ge?Fe.press=Si(2,Fe.press+Se):(Jr=!0,Vi(c.run+45),Fe.join()))}let Ap=()=>We.two&&c.mode!=="title"&&!xi.S.on&&performance.now()-We.at<1500;Jt("swap").onclick=()=>{let S=[...navigator.getGamepads()].filter($=>$&&$.connected&&$.index!==We.lead&&!(pn.get($.index)||{}).ghost),G=S.find($=>$.index===Fe.pad)||S[0];G&&(Fe.pad=We.lead,We.lead=G.index,Fe.on&&(Fe.player=!0)),bn(!1)},addEventListener("keyup",S=>{S.key==="ArrowLeft"&&(Ft.l=0),S.key==="ArrowRight"&&(Ft.r=0)}),addEventListener("contextmenu",S=>S.preventDefault());let df=[720,810,900,990,1080],$_=[24,25,30,48,50,60,72,75,90,100,120,144,165],U1=+new URLSearchParams(location.search).get("q")||0,pf=!1,Zo={size:df.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],away:0,rest(){this.n=this.t0=this.work=0,this.gaps.length=0,this.skip=2},fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,mc())},to(S){this.size=S,this.slow=this.sum=this.good=0,this.skip=1,mc()},tick(S,G=0){if(!this.t0){this.t0=this.last=S;return}if(S-this.last>400){!document.hidden&&c.mode!=="title"&&c.run>2&&this.away++,this.rest(),this.t0=this.last=S;return}this.gaps.push(S-this.last),this.last=S,this.work+=G,this.n++;let $=S-this.t0;if($<1e3)return;k1(),this.fps=this.n*1e3/$;let we=this.work/this.n,Se=this.gaps.sort((nt,it)=>nt-it),ge=1e3/Se[$r(Se.length*.25)],ht=$_.find(nt=>Yt(nt-ge)<nt*.03);this.hz=ht||Math.round(ge),this.n=0,this.t0=S,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!U1&&!pf&&this.judge(this.fps)),Jt("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${n.height}p \xB7 screen ${this.hz} \xB7 work ${we.toFixed(1)} \xB7 v${38}${this.sound?` \xB7 sound restarted ${this.sound}`:""}${We.lost?` \xB7 controller lost ${We.lost}`:""}${this.away?` \xB7 interrupted ${this.away}`:""}`},judge(S){this.hold--;let G=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let $=this.trial;if($.sum+=S,++$.n<2)return;this.trial=null,$.sum/2>$.before+2.5?(this.need=Si(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=Si(600,this.wait*4),this.to($.from))}else S<G*.9?(this.good=0,this.sum+=S,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(Cn(0,this.size-(this.size===df.length-1?2:1))))):(this.slow=this.sum=0,S>G*.95&&++this.good>=this.need&&this.size<df.length-1&&this.to(this.size+1))}};function mc(){let S=innerWidth/innerHeight,G=Math.round(innerHeight*(devicePixelRatio||1)),$=U1||Si(pf?1440:df[Zo.size],G);e.setSize(Math.round($*S),$,!1),i.aspect=S,i.fov=S<1.4?62:46,i.updateProjectionMatrix()}addEventListener("resize",mc),mc();let Zr=null;function k1(){let S=c.mode!=="title"&&!document.hidden;try{S&&!Zr&&navigator.wakeLock?(Zr="asked",navigator.wakeLock.request("screen").then(G=>{Zr=G,G.addEventListener("release",()=>{Zr=null}),c.mode==="title"&&G.release()},()=>{Zr="no"})):!S&&Zr&&Zr.release&&Zr.release()}catch{Zr="no"}}document.addEventListener("visibilitychange",()=>{Vg(document.hidden),document.hidden?(Zo.away++,Zr==="no"&&(Zr=null)):k1(),Zo.rest()});let xi=z_({kit:v,near:{get:(S,G,$)=>(X||v).get(S,G,$)},blob:ye,ute:E,toys:mt,worn:Xe,recolour:ie,portrait:ut,ride:()=>Be,photos:S=>ae(Be,S),onCoins:()=>Ae(0),shadow:()=>{let S=Object.keys(qa).indexOf("ride");return Be===Le?{map:m,half:Ga.ute,cell:[0,1,.25,-.25]}:Be===Ne?{map:d,half:qa.ride,cell:[S%4/4,1-$r(S/4)/2,.25,-.5]}:{map:Be.shadow,half:Be.c.shade,cell:[0,0,1,1]}},pose:(S,G,$)=>{let we={speed:0,steer:0,lean:0,up:0,brace:!1,shock:!1,party:$,look:null,dive:0,low:!1,fun:0};if(Be!==Le){if(Be===Ne){It.root.rotation.z=It.root.position.y=0,It.step(S,G,we);return}Be.root.rotation.z=0;for(let Se of Be.halves)Se.shell.rotation.set(0,0,0),Se.shell.position.y=(Be.c.float||0)*(1+.35*en(G*2.3));Be.move(S,G,we)}},onDone:()=>vi(()=>{let S=xi.S.hatWas,G=_t.looks[0];xi.close(),pf=!1,mr&&(mr.dispose(),mr=null),Zo.fresh(),mc(),C();let $=G.hat+G.dye;((c.mode==="title"||!c.lost)&&(c.hat==="mine"||!c.hat)||$!==S)&&(c.hat=f.mine?"mine":null,c.lost=!1,un.skipShop()),Ce(c.count,!0),Be!==He(_t.car)&&be(He(_t.car)),c.paused&&(gc(1e-4),tn()),kt.seen=!1,Ft.l=Ft.r=0,Dp=performance.now(),me(),Gi.fresh&&(Gi.fresh=!1,c.party=1.6,c.fun=1.6)})}),mr=null,Rp=new St(new Ii(2,2),new Yi({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));Rp.frustumCulled=!1,xi.paint=()=>{let S=n.width,G=n.height;mr?(mr.width!==S||mr.height!==G)&&mr.setSize(S,G):(mr=new Es(S,G,{samples:4,minFilter:wi,magFilter:wi}),e.properties.get(mr).__useRenderToTexture=!1),e.setRenderTarget(mr),e.render(xi.scene,xi.camera),e.setRenderTarget(null),Rp.material.uniforms.map.value=mr.texture,e.render(Rp,xi.camera)};let F1=xi.open;xi.open=S=>{xi.S.hatWas=_t.looks[0].hat+_t.looks[0].dye,tn(),A.clear(),Tt.uHeave.value.set(0,0,0,0),Tt.uHills.value.set(0,0),Tt.uDusk.value.set(...q_),Tt.uSunDir.value.copy(Dl),ct(),Be!==He(_t.car)&&be(He(_t.car)),fe.visible=de.visible=qe.shade.visible=!1,F1(S),pf=!0,Zo.fresh(),mc()};let un=r_({scene:t,M:h,geo:f,bigShadow:d,greenShadow:y,wildShadow:_,farmShadow:T,blob:ye,G:c,ptr:kt,camera:i,act:Ye}),O1=new Dn,J_=new ni,mf=new ni,Cp=new ls,Ko=pr(),z1=pr(),Ca=pr(),Ss=pr(),Z_=pr(0,-1,0),rr=pr(),B1=pr(),H1=pr(),xn=pr(),ul=(S,G,$,we,Se,ge,ht,nt,it=0,Nt=0,Vn=0)=>{S.setMatrixAt(G,O1.compose(Ko.set($,we,Se),J_.setFromEuler(Cp.set(it,Nt,Vn)),z1.set(ge,ht,nt)))},Ns=S=>(S=kn(S,0,1),S*S*(3-2*S)),K_=S=>{let G=kn((S-.6)/.2,0,1),$=en(G*Ci);return{along:Ns(S/.46),y:S<.3?5.7*en(S/.3*Ci/2):S<.6?Jn(5.7,2.3,((S-.3)/.3)**2):S<.8?2.3+.1*en(G*38)*$:Jn(2.3,-5.2,((S-.8)/.2)**2),pitch:S<.14?.5*Ns(S/.14):Jn(.5,-Ci/2,Ns((S-.14)/.38)),roll:.13*en(G*32)*$}},Tu=S=>{let G=($,we,Se)=>S>$-we&&S<$+Se;return S>di-62||G(le(),24,4)||c.place===3&&(G(vs,28,14)||Ka.some($=>$.lane===xt.lane&&G($.at,38,10)))||c.lost&&sc(c).some($=>G($.at,34,6))},Au=()=>!!_t.robot&&!H&&!re.up&&re.wind>=1&&c.mode!=="title"&&c.stage==="go"&&!(c.turn>0)&&!un.cutting&&!un.tied&&!c.fly&&c.y<.3&&c.run>6&&[0,15,30,45].every(S=>!Tu(c.run+S*c.f));function gf(S=1.25){Oe(!0),Object.assign(re,{to:1,k:0,rate:S,wind:0,left:c.mode==="collect"?8:14,clicks:0}),c.stage==="go"&&(c.vy=2.8,c.y=Cn(c.y,.01)),tp(!0),Ye.count("robot"),_e.visible&&(Ye.wool(!1),Ye.puffs(E.position,12)),E.getWorldPosition(xn),Ye.burst(xn.setY(xn.y+1.4).clone(),22,6)}let xf=(S=.95)=>{re.to&&(re.to=0,re.rate=S,tp(!1))},j_=()=>c.place===2?Cg.some(S=>{let G=Yt(S-c.s)%mn;return Si(G,mn-G)<17}):c.place===3&&xt.lane===1&&Yt(Hi.at-c.run)<24,Ip=S=>{c.y>.02||(c.vy=j_()?Si(S,4.6):S,c.y=.01,_s(),Ye.count("bound"))};function Q_(){Pe.land(1),re.quake=1,o1(),Ye.puffs(xn.set(vn(c.s)+c.o,0,-c.s-.5),12);for(let S of bt)!S.gone&&S.fly<0&&S.pay<0&&S.drop>=1&&En(S)&&!ci(S)&&Rt(S)>-7&&Rt(S)<13&&W(S,!0)}let ri={t:0,k:0,cool:0,auto:0,due:0},V1=()=>mt.lit&&!re.up&&c.mode!=="title"&&c.stage==="go"&&!c.paused&&!(c.turn>0)&&!c.wet&&!(c.slowT>0)&&!(c.bump>0)&&!un.cutting&&!un.tied&&!(c.fly&&c.fly.on)&&c.run<di-80&&!(c.lost&&sc(c).some(S=>S.at-c.run>-4&&S.at-c.run<45));function Ru(S){return ri.t>0||ri.cool>0||!V1()?!1:(ri.t=S?5:3,ri.cool=ri.t+2.5,ri.auto=ri.t+11,ri.due=0,Xh(ri.t),S&&(Ye.party(2),_a()),c.vy=Cn(c.vy,2.2),c.y=Cn(c.y,.01),Ye.count("boost"),!0)}function e2(S){ri.cool=Cn(0,ri.cool-S),ri.auto=Cn(0,ri.auto-S),ri.t>0&&(ri.t-=S)>0&&!V1()&&(ri.t=0,Xh(0)),ri.due>0&&(ri.due-=S)<3?Ru(!0):!ri.t&&!ri.due&&!ri.auto&&!c.gift&&mt.lit&&[0,15,30,45].every(G=>!Tu(c.run+G*c.f)&&!un.busy(c.run+G*c.f,xt.lane))&&Ru(!1),ri.k+=((ri.t>0?1:0)-ri.k)*Ls(ri.t>0?5:2.2,S),ri.k<.002&&(ri.k=0),mt.boost=ri.k}function W1(){return re.up?(re.to&&re.k>.85&&!(c.turn>0)&&Ip(9.4),!0):Au()?(gf(),_t.robot<2&&(_t.robot=2,Fo()),!0):Ru()?!0:(re.wiggle=.5,!1)}function t2(S){if(re.show>=0)s2(S);else if(re.up){let G=rc(c).find($=>($.at-c.run)*c.f>-12&&($.at-c.run)*c.f<44);if(re.to&&re.k>=1&&(re.left-=S,re.left<=0&&c.y<=0&&!G&&!(c.turn>0)&&xf()),re.to&&(Tu(c.run)||c.stage!=="go")&&xf(.8),re.to&&re.k>.9&&c.y<=0&&!(c.turn>0)){let $=G?(G.at-c.run)*c.f:99;if($<12.5&&$>-9.5){let we=($+12.5)/15.5;$<9&&(uu(),Ye.puffs(xn.set(vn(c.s)+c.o,0,-c.s),6)),Ip(Cn(5,8.5*we)),re.dash=we,c.speed=Cn(c.speed,15.5),Ye.count("river")}else c.place===1&&fa.some(we=>(we.at-c.run)*c.f<6.5&&(we.at-c.run)*c.f>2)&&Ip(9.4)}}else if(_t.robot&&c.mode!=="title"&&!H&&c.stage==="go"){if(re.wind<1&&c.speed>1){let G=$r(re.wind*12);re.wind=Si(1,re.wind+S/(c.mode==="collect"?20:9)),$r(re.wind*12)>G&&(re.turnTo=(re.turnTo||0)-Ci/3),re.wind>=1&&(lu(7),st.getWorldPosition(xn),Ye.burst(xn.clone(),8,3))}if(c.mode==="collect"&&(re.think=(re.think||0)-S)<=0){re.think=.4;let G=rc(c)[1],$=G?G.at-c.run:0;c.f>0&&Au()&&($>44&&$<58||!($>-10&&$<260)&&[0,12,24,36,48,60,72].every(we=>!Tu(c.run+we)&&!un.busy(c.run+we,xt.lane)))&&gf()}}re.up&&(re.k=kn(re.k+(re.to?S:-S)/re.rate,0,1),!re.to&&re.k<=0&&Oe(!1)),re.fiveT=Cn(0,re.fiveT-S),re.wiggle=Cn(0,re.wiggle-S),st.visible=!!_t.robot&&!Z.visible&&!re.up,re.spin+=((re.turnTo||0)-re.spin)*Ls(14,S),re.up&&re.to&&re.show<0&&(re.turnTo=(re.turnTo||0)+S*2.4),st.rotation.z=re.spin+.4*re.wiggle*en(c.time*40)}function n2(S,G,$,we){if(!re.up)return;let Se=un.friend,ge=0;Se&&(ge=kn(fc(-(Se.x-E.position.x),-(Se.z-E.position.z)),-1,1)),Pe.step(S,G,{k:re.k,speed:we>=0?0:c.speed,steer:c.steer,lean:c.lean,up:$,party:c.party>0&&(c.stage!=="go"||c.speed<1),five:re.fiveT>0?re.five:0,face:re.face,look:ge,spin:re.spin,roll:c.wheel,still:c.speed<.6})&&(re.foot=!re.foot,a1(re.foot))}let hl=2.5,Pp=4.3,Lp=6.3,i2=9.2;function s2(S){let G=re.show;re.show+=S;let $=re.show,we=it=>G<it&&$>=it,Se=di-c.run,ge=vn(c.s+Se),ht=-(c.s+Se),nt=zs(ge,ht);if(H){Z.visible=$>.4&&$<3.4;let it=Ns(($-.4)/.9),Nt=Ns(($-1.7)/1);Ye.mateHead(xn),Z.position.set(Jn(ge,xn.x,Nt),Jn(nt+Jn(1.6,5.8,it),xn.y+2.4,Nt),Jn(ht,xn.z,Nt)),Z.rotation.set(0,$*5,0),Z.scale.setScalar(1.5*it),we(.45)&&Jh(),we(3.4)&&(Ye.burst(Z.position.clone(),40,8),Oo(),Ye.party(3),re.show=-1);return}if(Z.visible=$>.4&&$<hl,Z.visible){let it=Ns(($-.4)/.8),Nt=Ns(($-1.3)/(hl-1.3)),Vn=Nt*Nt;st.getWorldPosition(xn),Z.position.set(Jn(ge,xn.x,Nt)+2.6*en(Nt*Ci),Jn(nt+Jn(1.6,5.4,it),xn.y,Vn)+1.8*en(Nt*Ci),Jn(ht,xn.z+1.4*en(Nt*Ci),Nt)),Z.rotation.set(0,(1-Nt)*$*6,0),Z.scale.setScalar(Jn(2.1*it+.01,dp,Vn))}we(.45)&&Jh(),we(hl)&&(fs(),qr(),re.turnTo=re.spin=0,c.vy=1.6,c.y=Cn(c.y,.01),st.getWorldPosition(xn),Ye.burst(xn.clone(),14,4));for(let it=0;it<6;it++)we(hl+.25+it*.27)&&(s1(it),re.turnTo-=Ci*.72,re.quake=.3+it*.08);if($>hl&&$<Pp&&!re.up?Cu=.05*(($-hl)/(Pp-hl)):Cu=0,we(Pp)&&(gf(1.9),re.turnTo=0),we(Lp-.4)){let it=i.position.x-E.position.x,Nt=i.position.z-E.position.z;re.face=fc(-it,-Nt)+c.yaw}we(Lp)&&(r1(),re.quake=.5),we(Lp+.55)&&(Ye.party(1e3),Oo(),E.getWorldPosition(xn),Ye.burst(xn.setY(xn.y+5).clone(),40,8))}let Cu=0,gs={up:0,wait:0,dug:-99,fun:0,at:new he};function r2(S,G,$){let we=0,Se=0;if($)if(kt.seen&&kt.steer!==!1)we=kn((Yt(kt.y)<.1?0:kt.y-.1*Math.sign(kt.y))/.42,-1,1);else{let ht=kn((-We.y-.25)/.6,0,1),nt=Yt(We.ry||0)>.15?-We.ry:0;we=Yt(nt)>ht?kn(nt*1.1,-1,1):ht,Se=Yt(We.rx||0)>.15?We.rx:0,!we&&!Se&&c.run>4&&c.run<30&&(we=.9*en((c.run-4)/26*2*Ci))}else c.mode==="collect"&&(we=.35*en(G*.7));let ge=un.headroom();return we=Si(we,ge||(Be.c.id==="crane"?-.5:0)),gs.wait-=S,$&&Yt(we-gs.up)>.45&&gs.wait<0&&(Xg(we>gs.up),gs.up=we,gs.wait=.45),{lift:we,swing:Se}}function o2(S){Be.bucket.updateWorldMatrix(!0,!1),gs.at.set(0,-.36,0).applyMatrix4(Be.bucket.matrixWorld),S&&(c.scoop=gs.at);let G=gs.fun>1.08&&c.fun<=1.08;gs.fun=c.fun,!(!G||c.stage!=="go"||c.wet)&&(Be.c.id==="crane"?h1():qg(),Ye.puffs(xn.set(gs.at.x,0,gs.at.z),6),Ye.count("scoop"),gs.dug>c.run&&(gs.dug=-99),c.run-gs.dug>45&&(c.tally.dig||0)<6&&(gs.dug=c.run,Ye.count("dig"),Ye.treat(xn.set(gs.at.x,.3,gs.at.z),1+(c.tally.dig%3===0)),va()))}let G1=(S,G,$,we)=>{let Se=c.scoop;return!!Se&&dc(G-Se.x,($-Se.y)*.9,we-Se.z)<(ci(S)?1.8:1.3)};function gc(S){c.time+=S,Tt.uTime.value=c.time,yo(S),t2(S);let G=c.mode!=="title",$=c.mode==="drive"||c.mode==="both",we=un.leap(),Se=G&&Be.c.fast||1,ge=(c.mode==="drive"?13:c.mode==="both"?10:c.mode==="collect"?8.5:8)*Se;c.slowT=Cn(0,c.slowT-S),c.shock=Cn(0,c.shock-S),e2(S),ge*=1+(c.mode==="collect"?.3:.5)*ri.k*(Se>1?.5:1),c.siren=Cn(0,c.siren-S),c.wet&&!re.up&&(ge=Si(ge,8.5)),c.slowT>0&&(ge=Si(ge,c.slowV));let ht=ge;G&&(ge=un.speed(ge)),re.dash>0&&(re.dash-=S,ge=Cn(ge,15.5));let nt=c.turn>0;nt&&(ge=Si(ge,4.2)),c.speed+=(ge-c.speed)*Ls(c.slowT>0||ge<ht?7:ri.t>0?3:1.7,S),ge===0&&c.speed<.05&&(c.speed=0),c.bump>0&&(c.speed=0,c.bump=c.bump<.6?0:c.bump*pc(-4.6*S),c.bump||(c.nose=0)),we>=0&&(c.speed=0);let it=we>=0?K_(we):null;it?c.from||(c.from={o:c.o,run:c.run}):c.from=null,it&&(c.vo=0,c.o=Jn(c.from.o,0,it.along));let Nt=1.2*en(c.time*.5),Vn=null;$&&((Ft.l||Ft.r)&&We.on&&performance.now()-(Ft.t||0)>1300&&(Ft.l=Ft.r=0),(Ft.l||Ft.r)&&c.stage==="go"&&(kt.x=kn(kt.x+(Ft.r-Ft.l)*S*1.4,-.75,.75),kt.seen=kt.steer=!0),We.x?(Vn=c.f*Math.sign(We.x)*Math.pow(Yt(We.x),1.4),Nt=c.o+Vn*3,kt.steer=!1):kt.seen&&kt.steer!==!1?Nt=c.f*kt.x*i.aspect*.4245*10.5/(1-Ct):(Nt=We.on?c.o:0,We.on&&(Vn=0)),Nt=kn(Nt,-un.edge(-1),un.edge(1)));let ss=Nt;G&&(Nt=un.drift(Nt));let Ai=$&&c.stage==="go"&&Nt===ss,xs=G&&Ai&&Be.c.loose||0,an=Math.sign(c.vo),hi=G&&Ai?Cn(A.slip,xs):0,Kr=an&&c.o*an>un.edge(an)-.6?1:(1-.62*hi-.08*xs)*(c.bang>.4?.35:1),vo;if(Ai&&Vn!==null){let ne=kn(Vn*(Se>1?9:6.5),(-un.edge(-1)-c.o)*3,(un.edge(1)-c.o)*3);vo=(ne-c.vo)*(Yt(ne)<Yt(c.vo)?8:5)*Kr,c.skid=ne-c.vo}else{let ne=Ai?4.4:$&&c.stage==="go"?6.5:2.4,rn=(Nt-c.o)*ne/2;vo=((Ai?kn(rn,-7.5,7.5):rn)-c.vo)*2*ne*Kr,c.skid=kn(rn,-7.5,7.5)-c.vo}let mi=c.f;nt&&(c.turn=Cn(0,c.turn-S),c.spin=c.from0+c.swing*Ci*Ns(1-c.turn/Hn),mi=Ps(c.spin),c.f=mi<0?-1:1,vo=0,c.skid=0,c.vo=-en(c.spin)*c.speed,Nt=c.o,!c.turn&&Yt(c.spin)>4&&(c.look-=c.spin,c.spin=0)),c.asked>0&&(c.asked-=S,Fn()),c.look+=(c.spin-c.look)*Ls(nt?3.2:4.5,S),c.back=G&&Ps(c.look)<0,c.f<0&&!nt&&(c.run<14||!bt.some(ne=>!ne.gone&&En(ne)&&Rt(ne)>-3&&Rt(ne)<170)&&!((c.roam-=S)>0))?(c.done1=(c.done1||0)+S)>.35&&(c.done1=0,sn()):c.done1=0,xs?(c.slew+=(62*(kn(c.skid*c.f*.125,-.75,.75)-c.drift)-6.5*c.slew)*S,c.drift+=c.slew*S,c.squeal-=S,Yt(c.drift)>.34&&c.speed>5&&c.y<.05&&c.squeal<0&&(c.squeal=.09,xn.set(vn(c.s)+c.o+1.6*en(c.drift),.1,-c.s+1.7*c.f),Ye.puffs(xn,1),c.time>(c.squeak||0)&&(c.squeak=c.time+1.7,Qg()))):(c.slew=0,c.drift+=(kn(c.skid*c.f*.055,-.26,.26)*hi-c.drift)*Ls(6,S)),c.bang=Cn(0,c.bang-S),c.vo=kn(c.vo+vo*S,-11,11),c.stage==="go"||we>=0?c.o+=c.vo*S:c.vo=0;{let ne=(c.speed*mi-c.bump*c.f)*S;c.s+=ne,c.run+=ne}let Iu=c.s>mn?1:c.s<0?-1:0;if(Iu){let ne=Iu*mn;c.s-=ne,G||(c.run-=ne);for(let rn of bt)rn.from&&(rn.from.z+=ne),rn.to&&(rn.to.z+=ne);for(let rn of[Ut,Vt,Ot])for(let $n of rn)$n.z+=ne;un.shift(ne)}pi(S),(c.y>0||c.vy>0)&&(c.vy-=17*S,c.y+=c.vy*S,c.y<=0&&(c.y=0,re.up&&c.vy<-5?(c.vy=0,Q_()):c.vy<-2.4?(c.vy*=-.38,c.y=.01,fs(),Yt(c.o)<Qn&&!c.wet&&Ye.puffs(xn.set(vn(c.s)+c.o,0,-c.s+1),5)):c.vy=0));let Z1=Hs(c.s),_o=vn(c.s)+c.o,bo=-c.s,l2=fc(Z1*Cn(c.speed,1)+(nt?0:c.f*c.vo),Cn(c.speed,1));c.yaw+=(l2-c.yaw)*Ls(16,S),c.steer+=((nt?-.55*c.swing:kn(c.f*(Nt-c.o)*.16+(Hs(c.s+6*c.f)-Z1)*1.2,-.55,.55))-c.steer)*Ls(18,S),c.lean+=((nt?.08*c.swing*en(Ci*c.turn/Hn):kn(-vo*c.f*.0016,-.09,.09))-c.lean)*Ls(9,S);let K1=Yt(c.o)<Qn-.6,Np=K1?.012:.03,Zn=c.time;un.lead(S,Zn);let rs=it?null:c.fly,Pu=it?it.y+c.high*it.along:c.y+(rs?rs.y+(rs.z?zs(_o,bo)-zs(_o,bo+rs.z):0):0),yf=it?bo-it.along*(di-1.5-c.from.run):bo+(rs?rs.z:0),vf=it?Jn(_o,vn(c.s+di-c.run),it.along):_o;E.visible=we<1,c.whirl=Cn(0,c.whirl-S);let fl=(c.spin-c.yaw-c.drift+4*Ci*(c.whirl>0?Ns(1-c.whirl/1.5):0)+(c.bang>0?c.bangWay*2*Ci*(1-(c.bang/1.25)**2.2):0))*(it?1-it.along:1);c.facing=fl,Q(vf,yf,fl,it?1-it.along:rs&&rs.on?0:1,S),E.position.set(vf,Pu+I.y,yf),it?E.rotation.set(it.pitch,fl,it.roll,"YXZ"):(c.tilt+=((c.y>.02?c.nose:0)-c.tilt)*Ls(11,S),E.rotation.set(kn(c.vy*.02,-.12,.12)+c.tilt+(c.tall||Be.c.walks?0:I.pitch),fl,c.tall||Be.c.walks?0:I.roll,"YXZ")),q(rs),j.position.set(vf-Pn[0]*Pu*.6,.055,yf-Pn[2]*Pu*.6),j.rotation.y=fe.rotation.y=qe.shade.rotation.y=fl-(Ps(c.spin)<0?Ci:0),fe.position.copy(j.position),qe.shade.position.copy(j.position),qe.shade.visible=we<.36&&!!Be.shadow&&!(rs&&rs.on),de.position.copy(j.position),de.rotation.y=fe.rotation.y+re.face,de.visible=we<.36&&re.k>.4,de.scale.setScalar(kn(re.k*1.4-.4,.1,1)),j.visible=we<.36&&!H&&re.k<=.4&&!(rs&&rs.on),fe.visible=we<.36&&Be===Ne&&!(rs&&rs.on),_e.t<1.5&&Be.fleece&&(_e.t+=S,Be.fleece.scale.setScalar(Cn(.4,1-pc(-_e.t*5)*Ps(_e.t*16)*.5)));let Up=Si(1,c.speed/6),c2=Np*(en(Zn*21)+en(Zn*33.7))*Up+.006*en(Zn*40)+.012,{c:dl}=Be,u2=dl.walks||dl.float!==void 0;for(let ne of Be.halves)u2?(ne.shell.rotation.set(0,0,dl.bank?0:-c.lean*1.2),ne.shell.position.y=(dl.float||0)*(1+.35*en(Zn*2.3))*(it?1-it.along:1)):(ne.shell.rotation.set(Np*.35*en(Zn*17)*Up,0,-c.lean*(dl.bank?0:1)+Np*.4*en(Zn*13.3)*Up),ne.shell.position.y=c2+.9*Yt(ne.shell.rotation.z)+1.7*Yt(ne.shell.rotation.x));if(dl.bank&&(Be.root.rotation.z=c.lean*dl.bank*(it?1-it.along:1)),Cu)for(let ne of P)ne.shell.rotation.z+=Cu*en(Zn*47);if(Be.halves.length>1){let[ne,rn]=Be.halves;ne.g.position.z=-c.gap,rn.g.position.z=c.gap*.85,ne.g.rotation.x=kn(c.gap,-.2,1.3)*.14,rn.g.rotation.x=-kn(c.gap,-.2,1.3)*.12,Be.part&&Be.part(c.gap>.01)}if(E.scale.z=c.gap<0?1+c.gap:1,c.wheel-=c.speed*S/.52,Be.wheels.forEach((ne,rn)=>{ne.w.rotation.x=c.wheel*.52/(ne.r||.52),ne.hub.rotation.y=(H?ne.steers:rn<2)?-c.steer:0}),c.fun=Cn(0,(c.fun||0)-S),H){let ne=un.friend,rn=null;if(ne){let qi=fc(-(ne.x-vf),-(ne.z-yf));rn=kn(fc(en(qi-fl),Ps(qi-fl)),-1.25,1.25)}let $n={speed:c.speed,steer:c.steer,lean:c.lean,up:Pu-(rs?rs.y:0),brace:!!(rs&&rs.on),shock:c.shock>0,party:c.party>0,look:rn,dive:it?it.along:0,low:!G,fun:c.fun,slide:Yt(c.drift)+(c.bang>0?1:0),siren:G&&c.siren>0,...Be.bucket?r2(S,Zn,$&&c.stage==="go"&&!it):null};Be===Ne&&(It.root.rotation.z=-c.lean*1.2,It.root.position.y=it?-.9*it.along:0),(Be===Ne?It.step(S,Zn,$n):Be.move(S,Zn,$n))&&G&&(Be===Ne?Yg:u1)(c.foot=!c.foot),c.scoop=null,Be.bucket&&G&&!it&&o2($&&c.stage==="go")}re.up||mt.step(S,Zn,c.speed,c.steer,kn(-c.face,-1.2,1.2)),n2(S,Zn,it?0:Pu,we),De(S,Zn),c.tip>0&&(c.tip-=S)<=0&&(Jt("tip").className="");let xc=c.grab>0&&c.target?c.target:null,j1=1e9;if(!xc&&G)for(let ne of bt){let rn=Rt(ne);!ne.gone&&!ne.low&&En(ne)&&ne.fly<0&&ne.pay<0&&ne.drop>=1&&rn>-2&&rn<26&&rn<j1&&(j1=rn,xc=ne)}c.grab=Cn(0,c.grab-S),c.party=Cn(0,c.party-S),E.updateMatrixWorld();let yc=.35*en(Zn*.6),_f=0,Lu=0,h2=0;if(xc){let ne=Ht(xc);Ss.set(fn(xc),xc.y,-ne),xe.worldToLocal(Ss),yc=kn(fc(Ss.x,-Ss.z+1.5)*1.15,-1.7,1.7),Lu=kn(1-(dc(Ss.x,Ss.z)-3)/14,.25,1),_f=kn((Ss.y-1)*.12,0,.5)}c.mode==="title"&&(yc=en(Zn*.7)*.5),un.lookAtStall?(yc=1.25,_f=.15,Lu=0):(c.stage==="chest"||c.stage==="open"||c.stage==="end")&&(yc=0,Lu=0),c.party>0&&(yc=c.party>.5?Ci-.35:0),N(c.stage==="shop"),c.hat!==Ee&&(Ee=c.hat,ue.setHat(c.hat?f[c.hat]:null,c.hat==="mine"?(cr[_t.looks[0].hat]||{}).over:Uv(c.hat).over,c.hat==="mine"?(cr[_t.looks[0].hat]||{}).m:c.hat)),ue.sway(Zn,c.speed*.5),wt.head.rotation.y=kn(-c.steer*.7,-.4,.4),c.face+=(yc-c.face)*Ls(c.party?7:8,S),te.rotation.y=-c.face,Ve.rotation.set(-_f*.6,0,.05*en(Zn*3)),ue.legs.rotation.y=-c.face*.75;let Q1=0,pl=0;Te.t>=0&&(Te.t+=S,pl=Si(1,Te.t/Te.long),Q1=(ln+.9*(Te.long-Wt))*(1-Math.pow(Yt(2*pl-1),2+2.4*(Te.long-Wt))),pl>=1&&(Te.t=-1,Te.land=0,fs())),Te.land+=S,(c.party>0||c.stage!=="go")&&(Te.land=9);let kp=Te.t>=0&&Te.kind===1?-2*Ci*Ns((pl-.12)/.72):0,f2=Te.t>=0&&Te.kind===2?2*Ci*Ns((pl-.08)/.8):0,ex=Te.t>=0&&Te.kind===3?en(pl*Ci):0,Fp=Te.t>=0?-.1*en(Si(1,pl*3)*Ci)-.2*ex:Te.land<.6?.2*pc(-Te.land*7)*Ps(Te.land*22):0;xe.rotation.set(kp,f2,.35*ex*en(Zn*20)),xe.scale.set(1+Fp*.5,1-Fp,1+Fp*.5),xe.position.x=ee[0],xe.position.z=ee[2]-1*en(kp),xe.position.y=ee[1]+Q1+1*(1-Ps(kp))+(c.party>0&&Te.t<0?Yt(en(Zn*9))*.28:0)+(H||re.up?0:Cn(0,F.position.y));let bf=c.grab>0;je.forEach((ne,rn)=>{let $n=rn?1:-1,qi=rn===1;h2=qi,c.shock>0?Ss.set($n*(.35+.1*en(Zn*30)),1,-.1):Te.t>=0?Ss.set($n*(Te.kind===0?1.1:Te.kind===3?.25:.45),Te.kind===3?.2:1,Te.kind===3?-.9:-.1):c.brace?Ss.set($n*.16,1,.02):c.five===$n?Ss.set($n*.95,.85+.12*en(Zn*9),-.35):c.hold&&qi?Ss.set(.42+.22*en(Zn*9),1,-.25):c.party>0?Ss.set($n*(.55+.25*en(Zn*16)),1,.1):c.mode==="title"&&qi?Ss.set(.75+.35*en(Zn*7),1,-.2):qi&&(Lu>0||bf)?Ss.set(.25,Jn(-.1,.75,bf?1:Lu)+_f,bf?-1.1:-.75):Ss.set($n*.85,-.75+.08*en(Zn*5),.15),mf.setFromUnitVectors(Z_,Ss.normalize()),ne.quaternion.slerp(mf,Ls(bf?26:9,S))}),je[1].updateWorldMatrix(!0,!1),Ca.set(0,-.55,0).applyMatrix4(je[1].matrixWorld),Fe.step(S,Zn);let tx=(ne,rn,$n,qi,Ia,Fi)=>{ne.drop=1,W(ne,!0,1),!(ne.fly<0)&&(xn.set(rn,$n,qi),Fe.hatch>=-.9?(ne.fly=-1,ne.dur=0,Re(ne,xn)):Fe.bite(ne,xn,ne.big,Cp.set(0,Ia,Fi)))};vt=c.mode==="collect"&&kt.seen&&c.stage==="go"?lt():null;let Du=c.camYaw-c.look,d2=nt||Yt(c.spin-c.look)>.3,Op=[0,0,0,0,0,0],Ur=0,zp=0,nx=0;if(bt.forEach(ne=>{if(ne.gone)return;let rn=Rt(ne);if(ne.fly<0&&ne.pay<0&&ne.drop>=1&&(rn>95||rn<(d2?-95:-12)))return;let $n=Ht(ne),qi=.22*en(ne.i*2.3),Ia=1+.045*en(ne.i*3.7),Fi=fn(ne),ys=ne.y+(ci(ne)?3.4*Ns(re.k):0)+.12*en(Zn*2.6+ne.i),Ms=-$n,Li=1,Pa=.55*en(Zn*2.1+ne.i*.8);if(ne.pay>=0){ne.wait-=S,ne.wait<0&&(ne.pay+=S/.55);let os=Si(1,ne.pay);Fi=Jn(ne.from.x,ne.to.x,os),ys=Jn(ne.from.y,ne.to.y,os)+en(os*Ci)*1.6,Ms=Jn(ne.from.z,ne.to.z,os),Li=ne.pay>0?.75:0,Pa=os*10,ne.pay>=1&&(ne.pay=-1,ne.gone=!0,Li=0)}else if(ne.drop<1){ne.wait-=S,ne.wait<0&&(ne.drop=Si(1,ne.drop+S/.75));let os=ne.drop;Fi=Jn(ne.from.x,Fi,os),Ms=Jn(ne.from.z,Ms,os),ys=Jn(ne.from.y,ne.y,os)+en(os*Ci)*3,Li=ne.wait<0?Si(1,os*8):0,Pa=os*12,os>.12&&os<1&&Fe.takes(ne,Fi,-Ms,ys)&&tx(ne,Fi,ys,Ms,Pa-Du,qi)}else if(ne.fly<0){let os=Te.t>=0&&c.stage==="go",jo=Yt(Fi-_o);if(Fe.takes(ne,Fi,$n,ys)?tx(ne,Fi,ys,Ms,Pa-Du,qi):ne.low||((ci(ne)?os&&Yt(rn)<3.2&&jo<4.2||G1(ne,Fi,ys,Ms):$&&c.stage==="go"&&Yt(rn-.6)<2.3&&jo<2.7+1.3*re.k||G1(ne,Fi,ys,Ms))?W(ne,!0):os&&c.mode==="collect"&&!ci(ne)&&En(ne)&&!Te.got&&rn>-3&&rn<10&&(Te.got=!0,W(ne))),ne.gone)return;ne.fly<0&&(ne.big+=((ne===vt?1.4:c.mode==="collect"?1.12:1)-ne.big)*Ls(14,S)),Li=c.mode==="title"?0:ne.big*kn((95-Yt(rn))/15,0,1)}if(ne.gone)return;if(ne.fly>=0&&ne.by){if(ne.fly+=S/ne.dur,Li=Fe.gulp(ne,Si(1,ne.fly),xn,mf),Fi=xn.x,ys=xn.y,Ms=xn.z,ne.fly>=1){ne.fly=-1,ne.dur=0,Fe.ate(),Re(ne,Fe.lips(xn));return}}else if(ne.fly>=0){let os=ne.from.distanceTo(Ca);ne.dur=ne.dur&&ne.fly>0?ne.dur:kn(os*.018,.2,.5),ne.fly+=S/ne.dur;let jo=Si(1,ne.fly),Tf=jo*jo*(3-2*jo);Fi=Jn(ne.from.x,Ca.x,Tf),ys=Jn(ne.from.y,Ca.y+.35,Tf)+en(jo*Ci)*.8,Ms=Jn(ne.from.z,Ca.z,Tf),Li=Jn(ne.big,.55,Tf),Pa=jo*9,ys=Fe.over(Fi,ys,Ms,Li,jo),c.grab=Cn(c.grab,.1),c.target=ne,ne.fly>=1&&(ne.fly=-1,ne.dur=0,Re(ne,Ca),Li=0)}if(rn<0&&Li>0&&(Li*=kn((dc(i.position.x-Fi,i.position.y-ys,i.position.z-Ms)-1.6)/3,0,1)),Li<.01||ne.gone||Ur>=et)return;let b2=Ur++,qp=ne.i%3+(Yt(rn)>24?3:0);ne.kind==="loon"?Op[qp]<6&&ul(on[qp],Op[qp]++,Fi,ys,Ms,Li,Li,Li,.05*en(Zn*1.7+ne.i),Pa*.6-Du,.1*en(Zn*1.3+ne.i*2)):ne.fly>=0&&ne.by?jt.setMatrixAt(zp++,O1.compose(Ko.set(Fi,ys,Ms),mf,z1.set(Li,Li*Ia,Li))):ne.fly<0&&Yt(rn)>24?ul(Ke,nx++,Fi,ys,Ms,Li,Li*Ia,Li,0,-Du+Pa,qi):ul(jt,zp++,Fi,ys,Ms,Li,Li*Ia,Li,0,-Du+Pa,qi);let lx=ys/Pn[1];ul(Ue,b2,Fi-Pn[0]*lx,0,Ms-Pn[2]*lx,1.5*Li,1,1.15*Li)}),on.forEach((ne,rn)=>{ne.count=Op[rn],ne.instanceMatrix.needsUpdate=!0}),Ue.count=Ur,jt.count=zp,Ke.count=nx,Ke.instanceMatrix.needsUpdate=jt.instanceMatrix.needsUpdate=Ue.instanceMatrix.needsUpdate=!0,c.puffT-=S,c.puffT<=0&&A.wet>.35&&!c.wet&&c.speed>3&&c.y<.1&&we<0){c.puffT=.11-.07*Si(1,Yt(c.drift)*4),c.side=!c.side;let ne=c.side?1:-1;Ye.drops(xn.set(_o+ne*1,.12,bo+1.7*c.f),1,.9,!0)}if(c.puffT<=0&&K1&&!c.wet&&c.speed>1&&c.y<.1&&we<0){c.puffT=(nt?.14:.34)/c.speed,c.side=!c.side;let ne=Ut.find(rn=>rn.t>=rn.life);if(ne){let rn=c.side?1:-1,$n=Ps(c.yaw-c.spin),qi=en(c.yaw-c.spin),Ia=rn*.98,Fi=1.75+Mi()*.3;Object.assign(ne,{t:0,life:.75+Mi()*.5,x:_o+Ia*$n-Fi*qi,y:.16,z:bo+Fi*$n+Ia*qi,vx:rn*(.9+Mi()*1.9)+c.vo*.4,vy:.5+Mi()*1,vz:-c.speed*mi*.8,size:.3+Mi()*.32,r:Mi()*6})}}Ur=0,Ut.forEach(ne=>{if(ne.t+=S,ne.t>=ne.life)return;let rn=Ur++,$n=ne.t/ne.life,qi=ne.size*Si(1,$n*5)*(.45+$n*1.5)*Si(1,(1-$n)*2.2);ne.vz*=pc(-1.5*S),ne.vx*=pc(-1.2*S),ne.x+=ne.vx*S,ne.y+=ne.vy*S,ne.z+=ne.vz*S,ul(Ln,rn,ne.x,ne.y,ne.z,qi,qi*.86,qi,ne.r+$n*1.5,ne.r,$n)}),Ln.count=Ur,Ln.instanceMatrix.needsUpdate=!0,Ur=0,Vt.forEach(ne=>{if(ne.t+=S,ne.t>=ne.life)return;let rn=Ur++;ne.vy-=9*S,ne.x+=ne.vx*S,ne.y+=ne.vy*S,ne.z+=ne.vz*S;let $n=ne.size*Si(1,(1-ne.t/ne.life)*3);ul(Qt,rn,ne.x,ne.y,ne.z,$n*1.25,$n*(.75+rn%3*.15),$n,ne.t*7,ne.t*5,rn)}),Qt.count=Ur,Qt.instanceMatrix.needsUpdate=!0,Ur=0,Ot.forEach(ne=>{if(ne.t+=S,ne.t>=ne.life||ne.y<0){ne.t=9;return}let rn=Ur++;ne.vy-=12*S,ne.x+=ne.vx*S,ne.y+=ne.vy*S,ne.z+=ne.vz*S;let $n=ne.size*Si(1,(1-ne.t/ne.life)*3);ul(at,rn,ne.x,ne.y,ne.z,$n,$n*1.25,$n,ne.t*4,0,0)}),at.count=Ur,at.instanceMatrix.needsUpdate=!0;let Bp=un.step(S,Zn);if(Bp&&!c.wet&&G&&uu(),c.wet=Bp&&!(re.up&&c.y>.6),Bp&&c.speed>1&&(c.sprayT=(c.sprayT||0)-S)<0){c.sprayT=.045,c.side=!c.side;let ne=c.side?1:-1;Ye.drops(xn.set(_o+ne*1.05,.15,bo+(Mi()-.4)*3),1,1.8)}let p2=(c.place!==2?1:G?.55:0)*fc(c.f*(vn(c.s+16*c.f)-vn(c.s)),16);c.camYaw+=(p2-c.camYaw)*Ls(3,S),c.view+=((G?1:0)-c.view)*Ls(2.6,S),Yt(c.view-(G?1:0))<.002&&(c.view=G?1:0);let kr=c.view,ml=Cn(Be.c.tall||0,1.25*Ns(re.k)),m2=Jn(Ci+.86+(c.place===2?0:.1*en(Zn*.25)),0,kr),g2=Jn(10.4+2.6*ml,9.3+2.4*ml+1.1*Cn(0,Be.back-2.95),kr)+en(kr*Ci)*2.5,x2=Jn(2.3+.5*ml,4.7+2.1*ml,kr),y2=Jn(1,Ct,kr),ix=(c.run-Hi.at)*c.f,v2=G&&c.place===3&&xt.lane===1?Ns((ix+14)/10)*Ns((32-ix)/9):0,sx=vn(c.s)+y2*c.o,Hp=c.camYaw-c.look,rx=Hp+m2,ox=g2+1.5*Cn(ri.k,.7*Ns((c.speed-15)/9))*kr;i.position.set(sx-en(rx)*ox,x2+.8*en(c.look)**2-un.low()*Jn(.7,2,Be.c.tall||0)-v2*2.1*ml,bo+Ps(rx)*ox);let ax=Jn(0,7,kr);rr.set(sx+en(Hp)*ax,Jn(.1+1.1*ml,1.15+.3*ml,kr),bo-Ps(Hp)*ax),i.lookAt(rr);let Vp=G&&un.camera(B1,H1);if(c.peek+=((Vp?1:0)-c.peek)*Ls(un.cutting?6:Vp?2.6:3.2,S),!Vp&&c.peek<.003&&(c.peek=0),c.peek>0){let ne=c.peek*c.peek*(3-2*c.peek);i.position.lerp(B1,ne),rr.lerp(H1,ne)}if(c.place===2&&(c.quake=Cn(0,c.quake-S*1.6),i.position.y+=Mh(i.position.z)+.1*c.quake*en(Zn*38),rr.y+=Mh(rr.z)+.55*kr*(1-c.peek)),c.place===3){let ne=zs(_o,bo),rn=zs(i.position.x,i.position.z);i.position.y+=Jn(Cn(Jn(ne,rn,.45),rn-1.4),ne,c.peek),rr.y+=Jn(Jn(ne,zs(rr.x,rr.z),.5),ne,c.peek)+1.1*un.gaze(S)*(1-c.peek)}if(re.up&&c.y>0&&!it&&(i.position.y+=.5*c.y*(1-c.peek),rr.y+=.62*c.y*(1-c.peek)),re.quake>0&&(re.quake=Cn(0,re.quake-S*2.6),i.position.y+=.16*re.quake*en(Zn*40)),kr<1){let ne=rr.x-i.position.x,rn=rr.z-i.position.z,$n=dc(ne,rn);rr.x+=rn/$n*1.15*(1-kr),rr.z-=ne/$n*1.15*(1-kr)}i.lookAt(rr),i.updateMatrixWorld();let wf=Jt("hint"),Sf=G&&un.hint(xn);Sf&&(xn.y+=Zc(xn.x,xn.z,i.position),xn.project(i),wf.style.transform=`translate(${((xn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-xn.y)/2*innerHeight).toFixed(1)}px)`),Sf!==wf.on&&(wf.on=Sf,wf.style.display=Sf?"block":"none");let _2=c.mode==="collect",Mf=$&&_t.robot===1&&Au()||G&&_2&&c.stage==="go"&&c.f>0&&!nt&&Te.t<0&&(un.hungry||(c.tally.high||0)<5&&bt.some(ne=>!ne.gone&&ci(ne)&&ne.fly<0&&Rt(ne)>-1&&Rt(ne)<9&&En(ne)&&Yt(fn(ne)-_o)<4.2)),Ef=Jt("tap");Mf&&(Ye.mateHead(xn),xn.y+=Zc(xn.x,xn.z,i.position),xn.project(i),Ef.style.transform=`translate(${((xn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-xn.y)/2*innerHeight).toFixed(1)}px)`),Mf!==Ef.on&&(Ef.on=Mf,Ef.className=Mf?"on":"");let Wp=$&&Au();Wp!==re.shown&&(re.shown=Wp,document.body.classList.toggle("botready",Wp));let Gp=G&&c.stage==="go"&&c.run<di-58&&!un.cutting&&!un.tied&&(c.f<0||nt||c.run>14&&ti());Gp!==c.able&&(c.able=Gp,document.body.classList.toggle("turnable",Gp)),w.update(c.s,i.position,Zn,!G,c.back),A.step(S),Y0(G&&we<0&&!!Be.c.engine&&!re.up,kn(Yt(c.vo)/8+(Se>1?.7*Si(1,c.speed/26):0),0,1),Be.c.engine),sp(Be.c.voice,G&&rp(Be.c.voice)&&c.stage==="go"&&c.siren>0?.85:0)}let a2=function(){this.array=null};for(let S of b)S.root.traverse(G=>{if(G.geometry&&G.geometry.boundingSphere)for(let $ of[...Object.values(G.geometry.attributes),G.geometry.index])$&&$.onUpload(a2)});n.addEventListener("webglcontextlost",()=>location.reload()),_t.car!=="ute"&&_t.car!=="dino"&&await qe.load(_t.car).catch(()=>{_t.car="ute"});for(let S of b)S.showAll(!0);be(Ne),It.colour([24,154,148]),se.visible=!0,mt.show(Tr.map(S=>S.id)),gc(.016),P.forEach(S=>{S.g.visible=!0}),fe.visible=qe.shade.visible=de.visible=Pe.root.visible=Z.visible=st.visible=se.visible=_e.visible=!0,Fe.showAll(!0),un.showAll(!0),A.showAll(!0);for(let S of[jt,Ke,Ue,...on,Ln,Qt,at])S.count=1;e.compile(t,i),e.render(t,i),F1(0),xi.step(.016),E.visible=!0,e.compile(xi.scene,xi.camera),xi.paint(),xi.close(),mr.dispose(),mr=null,A.showAll(!1),qe.shade.visible=de.visible=Pe.root.visible=Z.visible=st.visible=!1,Fe.showAll(!1),be(He(_t.car)),se.visible=_e.visible=!1,C(),Ae(0),Ce(0,!0),gc(.016);for(let S of b)S.showAll(!1);un.showAll(!1),U(_t.place),c.camYaw=Hs(c.s),un.fresh(),A.force("sun"),gc(.016),me(),document.body.className="title",Jt("loading").remove();let Dp=performance.now(),q1=0;window.ASSETS||fetch(X_("people.bin")).then(S=>S.ok?S.arrayBuffer():Promise.reject(S.status)).then(S=>{X=Og(Eh(S)),xi.redress()}).catch(()=>{});function X1(S){requestAnimationFrame(X1);let G=kn((S-Dp)/1e3,.001,.05);Dp=S;let $=performance.now();Zo.sound=Hg(G),Zo.tick(S,q1),Gi.on?yo(G):xi.S.on?(yo(G),xi.step(G),xi.paint()):(c.paused?yo(G):gc(G),e.render(t,i)),q1=performance.now()-$}requestAnimationFrame(X1);let Y1=e.getContext(),$1=Y1.getExtension("WEBGL_debug_renderer_info"),J1=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);In=`${J1?"Chromium "+J1[1]:"browser ?"} \xB7 ${$1?Y1.getParameter($1.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,ki(),window.__game={jets:ri,fire:Ru,yard:Gi,pad:yo,bot:Pe,B:re,canStand:Au,noRoom:Tu,standUp:gf,foldUp:xf,robotPress:W1,tailKey:st,flyKey:Z,fork:xt,gap:qn,mid:ai,laneX:Ll,hillAt:zs,split:pi,wool:_e,coinX:fn,layCoins:Bn,heave:Mh,ute:E,roadX:vn,settle:U,lands:b,mount:be,ride:It,garage:qe,bring:rt,quick:He,get car(){return Be},pal:Fe,treats:Vi,toys:mt,spring:Te,tap:ui,turnRound:sn,grabCoin:W,coinS:Ht,ahead:Rt,full:pe,gift:se,about:ki,get riding(){return H},G:c,coins:bt,renderer:e,stats:Zo,ptr:kt,camera:i,step:gc,scene:t,level:un,go:ce,act:Ye,choose:vi,stick:We,builder:xi,saved:_t,dress:C,buddy:ue,driver:wt,weather:A},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(S=>S.json()).then(({version:S})=>{S!==38&&new URLSearchParams(location.search).get("v")!==String(S)&&location.replace(`?v=${S}`)}).catch(()=>{})}LT().catch(n=>{N1(n&&n.message||n),Jt("loading")&&window.stuck()});})();
